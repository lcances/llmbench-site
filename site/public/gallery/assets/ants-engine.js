// Ant colony benchmark engine: rules, scent, surprises, checks, and score.
// No graphics here — runs identically in headless Chromium (Playwright) and Node.
(function () {
  const AIR = 0, GRASS = 1, DIRT = 2, STONE = 3, SAND = 4, MOSS = 5, WATER = 6,
    BLADE = 7, BLADE2 = 8, TIP = 9, PEBBLE = 10, WOOD = 11, PETAL = 12,
    YELLOW = 13, RED = 14, CREAM = 15, CLOVER = 16;
  const B = {
    AIR, GRASS, DIRT, STONE, SAND, MOSS, WATER, BLADE, BLADE2, TIP,
    PEBBLE, WOOD, PETAL, YELLOW, RED, CREAM, CLOVER,
  };
  const MAX_BLOCK_ID = CLOVER;
  const H = 96;

  // Limits for automated checks on model-generated parts.
  const LIMITS = {
    LAND_MIN_REACHABLE_SHARE: 0.60,
    THINGS_MAX_OBJECTS: 4000,
    THINGS_MAX_BLOCKS_PER_THING: 2500,
    THINGS_MAX_TOTAL_BLOCKS: 150000,
    THINGS_MAX_EXTENT: 64,
    FOODS_MIN: 1,
    FOODS_MAX: 3,
    ANT_MAX_CUBES: 120,
    ANT_MAX_COORD: 16,
    ANT_MAX_SIZE: 16,
    ANT_MIN_LEGS_PER_GROUP: 3,
  };

  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function validBlock(b, fallback) {
    const v = b | 0;
    return v >= 0 && v <= MAX_BLOCK_ID ? v : fallback;
  }

  // Build a world from makeLand(N, seed) and optional separate makeThings(N, seed, query).
  // If makeThings is omitted and land.things exists, uses land.things (backwards compatible).
  function buildWorld(N, seed, makeLand, makeThings) {
    const land = makeLand(N, seed);
    if (!land || typeof land.column !== 'function') {
      throw new Error('makeLand must return an object with a column(x, z) function');
    }
    const vox = new Uint8Array(N * N * H);
    const top = new Uint8Array(N * N);
    const wet = new Uint8Array(N * N);
    const tree = new Uint8Array(N * N);
    const surfaceBlock = new Uint8Array(N * N);
    let dryCells = 0;

    for (let z = 0; z < N; z++) {
      for (let x = 0; x < N; x++) {
        const c = land.column(x, z);
        if (!c || typeof c !== 'object') {
          throw new Error(`column(${x}, ${z}) did not return an object`);
        }
        const i = x + z * N;
        const h = Math.max(1, Math.min(H - 12, Number.isFinite(c.height) ? (c.height | 0) : 16));
        const blk = validBlock(c.block, DIRT) || DIRT;
        top[i] = h;
        surfaceBlock[i] = blk;
        for (let y = 0; y < h; y++) {
          vox[i + y * N * N] = y === h - 1 ? blk : (y > h - 4 && blk !== STONE ? DIRT : STONE);
        }
        const waterVal = Number.isFinite(c.water) ? (c.water | 0) : 0;
        if (waterVal > h) {
          const wv = Math.min(H - 12, waterVal);
          wet[i] = wv;
          for (let y = h; y < wv; y++) vox[i + y * N * N] = WATER;
        } else {
          dryCells++;
        }
      }
    }

    const w = { N, H, seed, vox, top, wet, tree, surfaceBlock, dryCells, things: 0, foodDefs: null };
    placeSites(w);
    w.bareReached = w.distBare ? w.distBare.reached : 0;

    let thingsList = [];
    if (typeof makeThings === 'function') {
      const query = Object.freeze({
        N,
        height: (x, z) => {
          const xi = Math.max(0, Math.min(N - 1, x | 0));
          const zi = Math.max(0, Math.min(N - 1, z | 0));
          return top[xi + zi * N];
        },
        water: (x, z) => {
          const xi = Math.max(0, Math.min(N - 1, x | 0));
          const zi = Math.max(0, Math.min(N - 1, z | 0));
          return wet[xi + zi * N];
        },
        block: (x, z) => {
          const xi = Math.max(0, Math.min(N - 1, x | 0));
          const zi = Math.max(0, Math.min(N - 1, z | 0));
          return surfaceBlock[xi + zi * N];
        },
      });
      const res = makeThings(N, seed, query);
      if (res && Array.isArray(res.things)) thingsList = res.things;
      if (res && Array.isArray(res.foods)) w.foodDefs = res.foods;
    } else if (Array.isArray(land.things)) {
      thingsList = land.things;
    }

    const bare = vox.slice();
    w.thingsDroppedForReachability = false;
    for (const t of thingsList) place(w, t);
    w.dist = flood(w, w.nest.x, w.nest.z);
    if (w.foods.some(f => w.dist[f.x + f.z * N] < 0)) {
      vox.set(bare);
      tree.fill(0);
      w.things = 0;
      w.thingsDroppedForReachability = true;
      w.dist = flood(w, w.nest.x, w.nest.z);
    }
    w.unreachable = w.foods.filter(f => w.dist[f.x + f.z * N] < 0).length;
    return w;
  }

  function place(w, t) {
    if (!t || !Array.isArray(t.blocks)) return;
    const { N, vox, top, wet, tree } = w;
    const bx = t.x | 0, bz = t.z | 0;
    const sites = [w.nest, ...w.foods];
    if (bx < 3 || bz < 3 || bx > N - 4 || bz > N - 4 || wet[bx + bz * N]) return;
    const h = top[bx + bz * N], cells = [];
    for (const blk of t.blocks) {
      if (!Array.isArray(blk) || blk.length < 4) continue;
      const dx = blk[0] | 0, dy = blk[1] | 0, dz = blk[2] | 0, b = validBlock(blk[3], WOOD);
      const x = bx + dx, y = h + dy, z = bz + dz;
      if (x < 1 || z < 1 || y < 0 || x > N - 2 || z > N - 2 || y >= H) continue;
      const i = x + z * N;
      if (y < top[i]) continue;
      if (y <= top[i] + 1 && sites.some(s => Math.hypot(s.x - x, s.z - z) < 7)) return;
      cells.push([i, y, b]);
    }
    for (const [i, y, b] of cells) {
      if (vox[i + y * N * N] === AIR) vox[i + y * N * N] = b;
      if (y <= top[i] + 1) tree[i] = 1;
    }
    w.things++;
  }

  const canStep = (w, a, b) => !w.wet[b] && !w.tree[b] && Math.abs(w.top[a] - w.top[b]) <= 1;

  function flood(w, sx, sz) {
    const N = w.N, d = new Int32Array(N * N).fill(-1), q = new Int32Array(N * N);
    let a = 0, b = 0;
    const start = sx + sz * N;
    if (sx < 0 || sz < 0 || sx >= N || sz >= N || w.wet[start] || w.tree[start]) {
      d.reached = 0;
      return d;
    }
    q[b++] = start;
    d[start] = 0;
    while (a < b) {
      const i = q[a++], x = i % N, z = (i / N) | 0;
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const X = x + dx, Z = z + dz;
        if (X < 1 || Z < 1 || X >= N - 1 || Z >= N - 1) continue;
        const j = X + Z * N;
        if (d[j] < 0 && canStep(w, i, j)) {
          d[j] = d[i] + 1;
          q[b++] = j;
        }
      }
    }
    d.reached = b;
    return d;
  }

  function placeSites(w) {
    const { N } = w, r = rng(w.seed * 7919 + 1);
    let best = null;
    for (let k = 0; k < 60 && !(best && best.d.reached > N * N * 0.35); k++) {
      const s = N * (0.05 + 0.3 * k / 60);
      const x = Math.max(2, Math.min(N - 3, (N / 2 + (r() - 0.5) * 2 * s) | 0));
      const z = Math.max(2, Math.min(N - 3, (N / 2 + (r() - 0.5) * 2 * s) | 0));
      if (w.wet[x + z * N]) continue;
      const d = flood(w, x, z);
      if (!best || d.reached > best.d.reached) best = { x, z, d };
    }
    if (!best) {
      // Completely flooded world — fall back to center with 0 reachability.
      w.nest = { x: (N / 2) | 0, z: (N / 2) | 0 };
      w.distBare = new Int32Array(N * N).fill(-1);
      w.distBare.reached = 0;
      w.foods = [];
      return;
    }
    w.nest = { x: best.x, z: best.z };
    w.distBare = best.d;
    w.foods = [];
    for (let type = 0; type < 3; type++) {
      const lo = 55 + type * 25;
      let pick = null;
      for (let k = 0; k < 4000 && !pick; k++) {
        const x = 6 + (r() * (N - 12)) | 0;
        const z = 6 + (r() * (N - 12)) | 0;
        const dd = best.d[x + z * N];
        if (dd < lo || dd > lo + 40) continue;
        if (w.foods.some(f => Math.hypot(f.x - x, f.z - z) < 45)) continue;
        pick = { x, z, type, amount: 1500, start: 1500 };
      }
      if (pick) w.foods.push(pick);
    }
    const smells = [0, 1, 2].sort(() => r() - 0.5);
    const bad = w.foods.length > 1 ? (r() * w.foods.length) | 0 : -1;
    w.foods.forEach((f, i) => { f.smell = smells[i]; f.bad = i === bad; });
  }

  const SPEED = 0.5, SENSE = 4, SIGHT = 7, PICK = 3.5, FADE = 0.9985, SLIP = 0.06;
  const STEPS_PER_RUN = 9000;
  const STEPS_PER_MINUTE = 1800;

  class Sim {
    constructor(world, makeBrain, { count = 200, surprises = true, decisionBudgetMs = 2.0 } = {}) {
      const N = world.N;
      const r = this.r = rng(world.seed + 99);
      const e = rng(world.seed * 31 + 5);
      this.g = { ...world, tree: world.tree.slice() };
      this.w = world;
      this.A = new Float32Array(N * N);
      this.B = new Float32Array(N * N);
      this.steps = new Float32Array(N * N);
      this.foods = world.foods.map(f => ({ ...f }));
      this.decisionBudgetMs = decisionBudgetMs;

      this.t = 0;
      this.good = 0;
      this.bad = 0;
      this.pickups = 0;
      this.carryingSteps = 0;
      this.distSum = 0;
      this.distSamples = 0;
      this.maxDistFromNest = 0;
      this.scentADeposits = 0;
      this.scentBDeposits = 0;
      this.errors = 0;
      this.refused = 0;
      this.slowDecisions = 0;
      this.totalDecisions = 0;
      this.totalDecisionMs = 0;
      this.scentWiped = 0;
      this.rainEvents = 0;
      this.rain = null;
      this.twig = null;
      this.minuteGood = [0, 0, 0, 0, 0];
      this.minuteBad = [0, 0, 0, 0, 0];

      const around = () => {
        const a = e() * 6.2832;
        const d = N * (0.1 + e() * 0.12);
        return {
          x: world.nest.x + Math.cos(a) * d,
          z: world.nest.z + Math.sin(a) * d,
          r: N * 0.16,
        };
      };
      this.plan = surprises
        ? {
            rain: [
              { at: (1800 + e() * 1800) | 0, ...around() },
              { at: (5000 + e() * 2500) | 0, ...around() },
            ],
            twig: (3000 + e() * 2500) | 0,
          }
        : { rain: [], twig: -1 };

      this.ants = Array.from({ length: count }, (_, i) => {
        let brainFn = null;
        try {
          brainFn = makeBrain(i);
        } catch {
          this.errors++;
        }
        return {
          x: world.nest.x + 0.5,
          z: world.nest.z + 0.5,
          dir: (i / count) * 6.2832,
          load: null,
          brain: typeof brainFn === 'function' ? brainFn : null,
          mem: Object.create(null),
          moved: true,
          picked: false,
        };
      });
    }

    get score() { return this.good - this.bad; }

    smell(g, x, z) {
      const N = this.w.N;
      let m = 0;
      x |= 0;
      z |= 0;
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          const X = x + dx, Z = z + dz;
          if (X >= 0 && Z >= 0 && X < N && Z < N) {
            const v = g[X + Z * N];
            if (v > m) m = v;
          }
        }
      }
      return m;
    }

    free(x, z, X, Z) {
      const N = this.w.N;
      X |= 0;
      Z |= 0;
      if (X < 1 || Z < 1 || X >= N - 1 || Z >= N - 1) return false;
      const a = (x | 0) + (z | 0) * N;
      const b = X + Z * N;
      return a === b || canStep(this.g, a, b);
    }

    surprise() {
      const N = this.w.N;
      for (const p of this.plan.rain) {
        if (this.t === p.at) {
          this.rain = { ...p, until: p.at + 300 };
          this.rainEvents++;
        }
      }
      if (this.rain) {
        const { x, z, r, until } = this.rain;
        for (let Z = Math.max(0, (z - r) | 0); Z < Math.min(N, z + r); Z++) {
          for (let X = Math.max(0, (x - r) | 0); X < Math.min(N, x + r); X++) {
            if (Math.hypot(X - x, Z - z) < r) {
              const idx = X + Z * N;
              this.scentWiped += this.A[idx] + this.B[idx];
              this.A[idx] = 0;
              this.B[idx] = 0;
            }
          }
        }
        if (this.t >= until) this.rain = null;
      }
      if (this.t === this.plan.twig) this.dropTwig();
    }

    dropTwig() {
      const { N, nest } = this.w;
      const sites = [nest, ...this.foods];
      const order = [];
      for (let i = 0; i < N * N; i++) if (this.steps[i] > 0.5) order.push(i);
      order.sort((p, q) => this.steps[q] - this.steps[p]);
      for (const i of order.slice(0, 400)) {
        const x = i % N, z = (i / N) | 0;
        if (sites.some(s => Math.hypot(s.x - x, s.z - z) < 16)) continue;
        const a = Math.atan2(nest.z - z, nest.x - x) + Math.PI / 2;
        const tree = this.g.tree.slice();
        const cells = [];
        for (let d = -16; d <= 16; d += 0.5) {
          for (let o = -1; o <= 1; o++) {
            const X = Math.round(x + Math.cos(a) * d - Math.sin(a) * o);
            const Z = Math.round(z + Math.sin(a) * d + Math.cos(a) * o);
            if (X > 0 && Z > 0 && X < N - 1 && Z < N - 1) {
              tree[X + Z * N] = 1;
              cells.push(X + Z * N);
            }
          }
        }
        const g = { ...this.g, tree };
        const d = flood(g, nest.x, nest.z);
        if (this.foods.some(f => d[f.x + f.z * N] < 0) || sites.some(s => cells.includes(s.x + s.z * N))) continue;
        this.g = g;
        this.twig = { x, z, a, at: this.t };
        return;
      }
    }

    step() {
      const { w } = this, N = w.N, nest = w.nest;
      const minuteIdx = Math.min(4, (this.t / STEPS_PER_MINUTE) | 0);
      this.surprise();
      const budget = this.decisionBudgetMs;
      const hasPerf = typeof performance !== 'undefined' && typeof performance.now === 'function';

      for (const a of this.ants) {
        const sa = [0, 0, 0];
        const sb = [0, 0, 0];
        const blocked = [false, false, false];
        for (let k = 0; k < 3; k++) {
          const d = a.dir + (k - 1) * 0.6;
          const c = Math.cos(d), e = Math.sin(d);
          sa[k] = this.smell(this.A, a.x + c * SENSE, a.z + e * SENSE);
          sb[k] = this.smell(this.B, a.x + c * SENSE, a.z + e * SENSE);
          blocked[k] = !this.free(a.x, a.z, a.x + c, a.z + e);
        }
        const rel = (x, z) => {
          const d = Math.atan2(z - a.z, x - a.x) - a.dir;
          return Math.atan2(Math.sin(d), Math.cos(d));
        };
        const dn = Math.hypot(nest.x + 0.5 - a.x, nest.z + 0.5 - a.z);
        if (this.t % 20 === 0) {
          this.distSum += dn;
          this.distSamples++;
          if (dn > this.maxDistFromNest) this.maxDistFromNest = dn;
        }
        if (a.load) this.carryingSteps++;
        const nestDir = dn < SIGHT ? rel(nest.x + 0.5, nest.z + 0.5) : null;
        const atNest = dn < PICK;
        let foodInfo = null;
        let atFood = false;
        let near = null;
        for (const f of this.foods) {
          if (f.amount > 0) {
            const d = Math.hypot(f.x + 0.5 - a.x, f.z + 0.5 - a.z);
            if (d < SIGHT) {
              foodInfo = Object.freeze({ dir: rel(f.x + 0.5, f.z + 0.5), smell: f.smell });
              near = f;
              atFood = d < PICK;
            }
          }
        }
        let delivered = 0;
        if (a.load && atNest) {
          if (a.load.bad) {
            this.bad++;
            this.minuteBad[minuteIdx]++;
            delivered = -1;
          } else {
            this.good++;
            this.minuteGood[minuteIdx]++;
            delivered = 1;
          }
          a.load = null;
          a.dir += Math.PI;
        }
        const carrying = a.load ? a.load.smell : -1;
        const picked = !!a.picked;
        a.picked = false;

        // Fresh frozen senses object per ant decision so ants cannot pass data via senses.
        const s = Object.freeze({
          carrying,
          a: Object.freeze(sa),
          b: Object.freeze(sb),
          blocked: Object.freeze(blocked),
          food: foodInfo,
          nest: nestDir,
          atNest,
          atFood,
          moved: a.moved,
          picked,
          delivered,
          random: this.r,
        });

        let out = null;
        if (a.brain) {
          const t0 = hasPerf ? performance.now() : 0;
          try {
            out = a.brain(s, a.mem);
          } catch {
            this.errors++;
            out = null;
          }
          if (hasPerf) {
            const dt = performance.now() - t0;
            this.totalDecisionMs += dt;
            this.totalDecisions++;
            if (budget > 0 && dt > budget) {
              this.slowDecisions++;
              out = null; // slow decisions count as "do nothing"
            }
          }
        }

        const num = v => (Number.isFinite(v) ? v : 0);
        const i = (a.x | 0) + (a.z | 0) * N;
        if (out && typeof out === 'object') {
          a.dir += Math.max(-0.7, Math.min(0.7, num(out.turn)));
          const va = num(out.a), vb = num(out.b);
          if (va > 0.001) this.scentADeposits++;
          if (vb > 0.001) this.scentBDeposits++;
          if (va > this.A[i]) this.A[i] = Math.min(1, va);
          if (vb > this.B[i]) this.B[i] = Math.min(1, vb);
          if (out.take && !a.load && atFood && near) {
            near.amount--;
            a.load = near;
            a.picked = true;
            this.pickups++;
            a.dir += Math.PI;
          }
        }
        a.dir += (this.r() - 0.5) * SLIP;
        this.steps[i]++;
        const X = a.x + Math.cos(a.dir) * SPEED;
        const Z = a.z + Math.sin(a.dir) * SPEED;
        if (this.free(a.x, a.z, X, Z)) {
          a.x = X;
          a.z = Z;
          a.moved = true;
        } else {
          a.moved = false;
          this.refused++;
        }
      }

      if (++this.t % 4 === 0) {
        const f = FADE ** 4;
        for (let i = 0; i < N * N; i++) {
          this.A[i] *= f;
          this.B[i] *= f;
          this.steps[i] *= f;
        }
      }
    }

    summary() {
      const totalSteps = Math.max(1, this.t * this.ants.length);
      return {
        seed: this.w.seed,
        steps: this.t,
        score: this.score,
        good: this.good,
        bad: this.bad,
        pickups: this.pickups,
        carrying_pct: Math.round((this.carryingSteps / totalSteps) * 10000) / 100,
        avg_dist_from_nest: this.distSamples > 0
          ? Math.round((this.distSum / this.distSamples) * 10) / 10
          : 0,
        max_dist_from_nest: Math.round(this.maxDistFromNest * 10) / 10,
        scent_a_deposits: this.scentADeposits,
        scent_b_deposits: this.scentBDeposits,
        minute_good: this.minuteGood.slice(),
        minute_bad: this.minuteBad.slice(),
        refused: this.refused,
        stuck_pct: Math.round((this.refused / totalSteps) * 10000) / 100,
        scent_wiped: Math.round(this.scentWiped * 10) / 10,
        rain_events: this.rainEvents,
        twig_dropped: !!this.twig,
        twig_at: this.twig ? this.twig.at : null,
        errors: this.errors,
        slow_decisions: this.slowDecisions,
        avg_decision_us: this.totalDecisions > 0
          ? Math.round((this.totalDecisionMs / this.totalDecisions) * 10000) / 10
          : 0,
      };
    }
  }

  // ---- Sandbox isolation helpers ----
  // Freeze shared JS prototypes so ants cannot pass messages by mutating Object.prototype, etc.
  function freezeSharedBuiltins() {
    const targets = [
      Object.prototype, Array.prototype, Function.prototype,
      Number.prototype, String.prototype, Boolean.prototype,
      RegExp.prototype, Date.prototype, Error.prototype,
      Map.prototype, Set.prototype, WeakMap.prototype, WeakSet.prototype,
      Float32Array.prototype, Int32Array.prototype, Uint8Array.prototype,
      Math, JSON,
    ];
    for (const obj of targets) {
      try { Object.freeze(obj); } catch {}
    }
  }

  // Compile model brain source into a factory that creates an independent compiled
  // closure per ant with shared globals shadowed to undefined.
  const SHADOW_GLOBALS = [
    'window', 'self', 'globalThis', 'global', 'document', 'location', 'navigator',
    'localStorage', 'sessionStorage', 'indexedDB', 'BroadcastChannel', 'MessageChannel',
    'Worker', 'SharedWorker', 'ServiceWorker', 'fetch', 'XMLHttpRequest', 'WebSocket',
    'EventSource', 'Function', 'setTimeout', 'setInterval', 'clearTimeout',
    'clearInterval', 'requestAnimationFrame', 'queueMicrotask', 'console',
    'Ants', 'THREE', 'process', 'require', 'module', 'exports', 'Buffer',
  ];

  function compileIsolatedBrainFactory(sourceCode) {
    const wrappedBody =
      '"use strict";\n' +
      sourceCode +
      '\n; if (typeof makeBrain === "function") return makeBrain();' +
      '\n; if (typeof brain === "function") return brain;' +
      '\n; throw new Error("Brain code must define function makeBrain() or function brain(senses, memory)");';

    // Validate syntax once up front.
    const builder = new Function(...SHADOW_GLOBALS, wrappedBody);
    const undefs = new Array(SHADOW_GLOBALS.length).fill(undefined);

    return function makeIsolatedAntBrain() {
      // Each ant gets its own invocation of builder() — any top-level `let`/`const`
      // or closure variables declared in sourceCode are freshly created per ant!
      const fn = builder.apply(undefined, undefs);
      if (typeof fn !== 'function') {
        throw new Error('makeBrain() must return a function (senses, memory) => { turn, a, b, take }');
      }
      return fn;
    };
  }

  function compileIsolatedFunction(sourceCode, fnName) {
    const wrappedBody =
      '"use strict";\n' +
      sourceCode +
      `\n; if (typeof ${fnName} === "function") return ${fnName};` +
      `\n; throw new Error("Code must define function ${fnName}(...)");`;
    const builder = new Function('rng', 'B', ...SHADOW_GLOBALS, wrappedBody);
    const undefs = new Array(SHADOW_GLOBALS.length).fill(undefined);
    return builder.apply(undefined, [rng, Object.freeze({ ...B }), ...undefs]);
  }

  // ---- Automated mechanical checks for Land, Things, Ant ----
  function checkLand(makeLand, seeds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], N = 256) {
    const failures = [];
    const signatures = new Set();
    const perSeed = [];
    let minReachable = 1.0;

    for (const seed of seeds) {
      try {
        const w = buildWorld(N, seed, makeLand);
        const share = w.dryCells > 0 ? (w.bareReached / w.dryCells) : 0;
        if (share < minReachable) minReachable = share;
        if (share < LIMITS.LAND_MIN_REACHABLE_SHARE) {
          failures.push(`seed ${seed}: reachable dry share ${(share * 100).toFixed(1)}% < 60%`);
        }
        if (w.foods.length === 0) {
          failures.push(`seed ${seed}: no food sites could be placed`);
        }
        // Sample 64 deterministic points to verify worlds differ across seeds.
        const sample = [];
        for (let k = 0; k < 64; k++) {
          const x = ((k * 37) % N);
          const z = ((k * 53) % N);
          const idx = x + z * N;
          sample.push(`${w.top[idx]}:${w.wet[idx]}:${w.surfaceBlock[idx]}`);
        }
        signatures.add(sample.join(','));
        perSeed.push({
          seed,
          dry_cells: w.dryCells,
          reachable_cells: w.bareReached,
          reachable_share: Math.round(share * 10000) / 10000,
          foods_placed: w.foods.length,
        });
      } catch (err) {
        failures.push(`seed ${seed}: ${err && err.message ? err.message : String(err)}`);
        perSeed.push({ seed, error: String(err) });
      }
    }

    if (seeds.length > 1 && signatures.size < 2) {
      failures.push('worlds do not differ across seeds');
    }

    return {
      passed: failures.length === 0,
      seeds_tested: seeds.length,
      distinct_worlds: signatures.size,
      min_reachable_share: Math.round(minReachable * 10000) / 10000,
      failures,
      per_seed: perSeed,
    };
  }

  function checkThings(makeThings, referenceMakeLand, seeds = [1, 2, 3], N = 256) {
    const failures = [];
    let totalThings = 0;
    let totalBlocks = 0;
    let foodsCount = 0;
    const foodNames = [];

    for (const seed of seeds) {
      try {
        const wBare = buildWorld(N, seed, referenceMakeLand);
        const query = Object.freeze({
          N,
          height: (x, z) => wBare.top[Math.max(0, Math.min(N - 1, x | 0)) + Math.max(0, Math.min(N - 1, z | 0)) * N],
          water: (x, z) => wBare.wet[Math.max(0, Math.min(N - 1, x | 0)) + Math.max(0, Math.min(N - 1, z | 0)) * N],
          block: (x, z) => wBare.surfaceBlock[Math.max(0, Math.min(N - 1, x | 0)) + Math.max(0, Math.min(N - 1, z | 0)) * N],
        });
        const res = makeThings(N, seed, query);
        if (!res || typeof res !== 'object') {
          failures.push(`seed ${seed}: makeThings must return { things, foods }`);
          continue;
        }
        if (!Array.isArray(res.things)) {
          failures.push(`seed ${seed}: res.things must be an array`);
          continue;
        }
        if (res.things.length > LIMITS.THINGS_MAX_OBJECTS) {
          failures.push(`seed ${seed}: ${res.things.length} things exceeds limit ${LIMITS.THINGS_MAX_OBJECTS}`);
        }
        let seedBlocks = 0;
        let extentBad = 0;
        for (const t of res.things) {
          if (!t || !Array.isArray(t.blocks)) continue;
          if (t.blocks.length > LIMITS.THINGS_MAX_BLOCKS_PER_THING) {
            failures.push(`seed ${seed}: thing has ${t.blocks.length} blocks > ${LIMITS.THINGS_MAX_BLOCKS_PER_THING}`);
            break;
          }
          seedBlocks += t.blocks.length;
          for (const b of t.blocks) {
            if (!Array.isArray(b) || b.length < 4) continue;
            if (Math.abs(b[0]) > LIMITS.THINGS_MAX_EXTENT || Math.abs(b[2]) > LIMITS.THINGS_MAX_EXTENT || b[1] < -8 || b[1] > LIMITS.THINGS_MAX_EXTENT) {
              extentBad++;
            }
          }
        }
        if (seedBlocks > LIMITS.THINGS_MAX_TOTAL_BLOCKS) {
          failures.push(`seed ${seed}: total blocks ${seedBlocks} > ${LIMITS.THINGS_MAX_TOTAL_BLOCKS}`);
        }
        if (extentBad > 0) {
          failures.push(`seed ${seed}: ${extentBad} voxel offsets outside extent limit (${LIMITS.THINGS_MAX_EXTENT})`);
        }
        if (!Array.isArray(res.foods) || res.foods.length < LIMITS.FOODS_MIN || res.foods.length > LIMITS.FOODS_MAX) {
          failures.push(`seed ${seed}: foods must have ${LIMITS.FOODS_MIN}..${LIMITS.FOODS_MAX} entries`);
        } else {
          foodsCount = res.foods.length;
          for (const f of res.foods) {
            if (!f || typeof f.name !== 'string' || !f.name.trim()) {
              failures.push(`seed ${seed}: food entry missing non-empty name`);
            } else if (seed === seeds[0]) {
              foodNames.push(f.name.trim());
            }
            const col = f && f.color;
            const validHex = (typeof col === 'number' && Number.isFinite(col) && col >= 0 && col <= 0xffffff) ||
              (typeof col === 'string' && /^#?[0-9a-fA-F]{6}$/.test(col));
            if (!validHex) {
              failures.push(`seed ${seed}: food entry has invalid color ${JSON.stringify(col)}`);
            }
          }
        }

        // Verify nest and all foods remain reachable with things placed.
        const w = buildWorld(N, seed, referenceMakeLand, makeThings);
        if (w.thingsDroppedForReachability) {
          failures.push(`seed ${seed}: placed things blocked path between nest and food`);
        }
        if (w.unreachable > 0) {
          failures.push(`seed ${seed}: ${w.unreachable} food pile(s) unreachable`);
        }
        totalThings = res.things.length;
        totalBlocks = seedBlocks;
      } catch (err) {
        failures.push(`seed ${seed}: ${err && err.message ? err.message : String(err)}`);
      }
    }

    return {
      passed: failures.length === 0,
      seeds_tested: seeds.length,
      things_count: totalThings,
      blocks_count: totalBlocks,
      foods_count: foodsCount,
      food_names: foodNames,
      failures,
    };
  }

  function checkAnt(makeAnt) {
    const failures = [];
    let bodyCount = 0, legsACount = 0, legsBCount = 0;
    let legsDetected = 0;
    try {
      const ant = makeAnt();
      if (!ant || typeof ant !== 'object') {
        return { passed: false, failures: ['makeAnt() must return { body, legsA, legsB }'] };
      }
      for (const key of ['body', 'legsA', 'legsB']) {
        if (!Array.isArray(ant[key]) || ant[key].length === 0) {
          failures.push(`${key} must be a non-empty array of cubes`);
        }
      }
      if (failures.length > 0) return { passed: false, failures };

      bodyCount = ant.body.length;
      legsACount = ant.legsA.length;
      legsBCount = ant.legsB.length;
      const totalCubes = bodyCount + legsACount + legsBCount;
      if (totalCubes > LIMITS.ANT_MAX_CUBES) {
        failures.push(`total cubes ${totalCubes} exceeds limit ${LIMITS.ANT_MAX_CUBES}`);
      }

      const validateCubes = (arr, label) => {
        for (let idx = 0; idx < arr.length; idx++) {
          const c = arr[idx];
          if (!Array.isArray(c) || c.length < 7) {
            failures.push(`${label}[${idx}] must be [x, y, z, sx, sy, sz, color]`);
            return;
          }
          const [x, y, z, sx, sy, sz, color] = c;
          if (![x, y, z, sx, sy, sz].every(Number.isFinite)) {
            failures.push(`${label}[${idx}] has non-finite geometry`);
            return;
          }
          if (Math.abs(x) > LIMITS.ANT_MAX_COORD || y < -2 || y > LIMITS.ANT_MAX_COORD || Math.abs(z) > LIMITS.ANT_MAX_COORD) {
            failures.push(`${label}[${idx}] coordinate out of bounds (max ${LIMITS.ANT_MAX_COORD})`);
            return;
          }
          if (sx <= 0 || sy <= 0 || sz <= 0 || sx > LIMITS.ANT_MAX_SIZE || sy > LIMITS.ANT_MAX_SIZE || sz > LIMITS.ANT_MAX_SIZE) {
            failures.push(`${label}[${idx}] size out of bounds (0 < s <= ${LIMITS.ANT_MAX_SIZE})`);
            return;
          }
          const validColor = (typeof color === 'number' && Number.isFinite(color) && color >= 0 && color <= 0xffffff) ||
            (typeof color === 'string' && /^#?[0-9a-fA-F]{6}$/.test(color));
          if (!validColor) {
            failures.push(`${label}[${idx}] invalid color ${JSON.stringify(color)}`);
            return;
          }
        }
      };

      validateCubes(ant.body, 'body');
      validateCubes(ant.legsA, 'legsA');
      validateCubes(ant.legsB, 'legsB');

      // Check six legs: count connected components (3D touching/near cubes) across legsA and legsB.
      // Each tripod group should have 3 distinct legs (6 legs total, with both left z<0 and right z>0).
      const countComponents = (cubes) => {
        const n = cubes.length;
        const visited = new Uint8Array(n);
        let comps = 0;
        const touching = (a, b) => {
          const gap = 0.6;
          return Math.abs(a[0] - b[0]) <= (a[3] + b[3]) / 2 + gap &&
            Math.abs(a[1] - b[1]) <= (a[4] + b[4]) / 2 + gap &&
            Math.abs(a[2] - b[2]) <= (a[5] + b[5]) / 2 + gap;
        };
        for (let i = 0; i < n; i++) {
          if (visited[i]) continue;
          comps++;
          const stack = [i];
          visited[i] = 1;
          while (stack.length) {
            const cur = stack.pop();
            for (let j = 0; j < n; j++) {
              if (!visited[j] && touching(cubes[cur], cubes[j])) {
                visited[j] = 1;
                stack.push(j);
              }
            }
          }
        }
        return comps;
      };

      const compA = countComponents(ant.legsA);
      const compB = countComponents(ant.legsB);
      legsDetected = compA + compB;
      if (compA !== 3 || compB !== 3) {
        failures.push(`expected 3 legs in legsA and 3 in legsB (6 legs total), found ${compA} + ${compB} = ${legsDetected}`);
      }
      const allLegs = [...ant.legsA, ...ant.legsB];
      const hasLeft = allLegs.some(c => c[2] < -0.5);
      const hasRight = allLegs.some(c => c[2] > 0.5);
      if (!hasLeft || !hasRight) {
        failures.push('legs must appear on both sides of the body (z < 0 and z > 0)');
      }
    } catch (err) {
      failures.push(err && err.message ? err.message : String(err));
    }

    return {
      passed: failures.length === 0,
      body_cubes: bodyCount,
      legs_a_cubes: legsACount,
      legs_b_cubes: legsBCount,
      legs_detected: legsDetected,
      failures,
    };
  }

  globalThis.Ants = {
    buildWorld,
    Sim,
    rng,
    H,
    B,
    LIMITS,
    STEPS_PER_RUN,
    freezeSharedBuiltins,
    compileIsolatedBrainFactory,
    compileIsolatedFunction,
    checkLand,
    checkThings,
    checkAnt,
  };
})();

// Reference parts for the ant colony benchmark:
//   - referenceLand, referenceThings, referenceAnt: fallbacks & hidden world terrain
//   - referenceBrain (100 score), randomBrain (0 score), textbookBrain (gate check)
(function () {
  const { rng, B } = Ants;

  function referenceLand(N, seed) {
    const r = rng(seed);
    const P = new Float32Array(65536);
    for (let i = 0; i < P.length; i++) P[i] = r();
    const at = (x, z, o) => P[((x * 374761 + z * 668265 + o * 9176) >>> 0) & 65535];
    const sm = t => t * t * (3 - 2 * t);
    const noise = (x, z, o) => {
      const X = Math.floor(x), Z = Math.floor(z), u = sm(x - X), v = sm(z - Z);
      return (at(X, Z, o) * (1 - u) + at(X + 1, Z, o) * u) * (1 - v) +
        (at(X, Z + 1, o) * (1 - u) + at(X + 1, Z + 1, o) * u) * v;
    };
    const WATER = 14;
    const lakes = [];
    const a0 = r() * 6.2832;
    const count = r() < 0.5 ? 1 : 2;
    for (let k = 0; k < count; k++) {
      const a = a0 + k * (2.4 + r() * 1.4);
      const d = N * (0.22 + r() * 0.08);
      lakes.push({ x: N / 2 + Math.cos(a) * d, z: N / 2 + Math.sin(a) * d, r: N * (0.075 + r() * 0.04) });
    }
    const column = (x, z) => {
      let h = 15 + 7 * noise(x / 48, z / 48, 1) + 4 * noise(x / 18, z / 18, 2) + 1.5 * noise(x / 6, z / 6, 3);
      h = Math.max(h, WATER + 2);
      for (const l of lakes) {
        const e = Math.hypot(x - l.x, z - l.z) / (l.r * (0.75 + 0.5 * noise(x / 22, z / 22, 8)));
        if (e < 1) h = WATER - 1 - 6 * (1 - e);
        else if (e < 2.6) h = WATER + 1 + (h - WATER - 1) * sm((e - 1) / 1.6);
      }
      const height = Math.round(h);
      const moss = noise(x / 26, z / 26, 6) + 0.25 * noise(x / 5, z / 5, 9);
      return {
        height,
        water: WATER,
        block: height <= WATER ? B.SAND : moss > 0.68 ? B.MOSS : at(x, z, 10) > 0.985 ? B.STONE : B.DIRT,
      };
    };
    return { column };
  }

  function referenceThings(N, seed, query) {
    const r = rng(seed + 1337);
    const P = new Float32Array(16384);
    for (let i = 0; i < P.length; i++) P[i] = r();
    const at = (x, z, o) => P[((x * 374761 + z * 668265 + o * 9176) >>> 0) & 16383];
    const sm = t => t * t * (3 - 2 * t);
    const noise = (x, z, o) => {
      const X = Math.floor(x), Z = Math.floor(z), u = sm(x - X), v = sm(z - Z);
      return (at(X, Z, o) * (1 - u) + at(X + 1, Z, o) * u) * (1 - v) +
        (at(X, Z + 1, o) * (1 - u) + at(X + 1, Z + 1, o) * u) * v;
    };
    const things = [];
    const area = (N * N) / 65536;
    const spot = () => [r() * N, r() * N];
    const many = (n, f) => { for (let k = 0; k < n * area; k++) f(); };
    const ball = (o, cx, cy, cz, rx, ry, rz, b) => {
      for (let y = -Math.ceil(ry); y <= ry; y++) {
        for (let z = -Math.ceil(rz); z <= rz; z++) {
          for (let x = -Math.ceil(rx); x <= rx; x++) {
            if ((x / rx) ** 2 + (y / ry) ** 2 + (z / rz) ** 2 <= 1) {
              o.push([Math.round(cx + x), Math.round(cy + y), Math.round(cz + z), typeof b === 'function' ? b(x, y, z) : b]);
            }
          }
        }
      }
    };
    const stem = (len, bend, a, wide, pick) => {
      const o = [];
      let px = 0, pz = 0;
      len = Math.round(len);
      for (let y = 0; y < len; y++) {
        const t = y / len, d = bend * t * t;
        const X = Math.round(Math.cos(a) * d), Z = Math.round(Math.sin(a) * d);
        const w = t < 0.6 ? wide : 1;
        for (let k = 0; k < w; k++) {
          const kx = Math.abs(Math.sin(a)) > 0.7 ? k : 0;
          const kz = kx || w === 1 ? 0 : k;
          o.push([X + kx, y, Z + kz, pick(t)]);
          if (X !== px || Z !== pz) o.push([px + kx, y, pz + kz, pick(t)]);
        }
        px = X; pz = Z;
      }
      o.tip = [px, len, pz];
      return o;
    };

    many(1300, () => {
      const [x, z] = spot();
      if (query && query.water(x, z) > 0) return;
      if (noise(x / 34, z / 34, 11) < 0.47 + r() * 0.25) return;
      const dark = r() < 0.5;
      things.push({
        x, z,
        blocks: stem(22 + r() * 28, 4 + r() * 16, r() * 6.2832, r() < 0.6 ? 2 : 1,
          t => (t > 0.85 ? B.TIP : dark ? B.BLADE2 : B.BLADE)),
      });
    });
    many(16, () => {
      const [x, z] = spot(), s = 2 + r() * r() * 6, o = [];
      ball(o, 0, s * 0.3, 0, s * (0.9 + r() * 0.5), s * 0.75, s, B.PEBBLE);
      things.push({ x, z, blocks: o });
    });
    many(4, () => {
      const [x, z] = spot(), a = r() * 6.2832, len = 26 + r() * 26, o = [];
      for (let t = 0; t < len; t++) ball(o, Math.cos(a) * t, 1, Math.sin(a) * t, 1.5, 1.5, 1.5, B.WOOD);
      things.push({ x, z, blocks: o });
    });
    many(7, () => {
      const [x, z] = spot();
      const o = stem(30 + r() * 14, 5, r() * 6.2832, 1, () => B.BLADE);
      const [X, Y, Z] = o.tip;
      for (let p = 0; p < 10; p++) {
        for (let d = 2; d < 8; d++) {
          const a = p * 0.6283;
          o.push([Math.round(X + Math.cos(a) * d), Y + (d > 5 ? 1 : 0), Math.round(Z + Math.sin(a) * d), B.PETAL]);
        }
      }
      ball(o, X, Y + 0.5, Z, 2.4, 1.2, 2.4, B.YELLOW);
      things.push({ x, z, blocks: o });
    });
    many(26, () => {
      const [x, z] = spot();
      const o = stem(9 + r() * 9, 3, r() * 6.2832, 1, () => B.CLOVER);
      const [X, Y, Z] = o.tip, a0 = r() * 6;
      for (let k = 0; k < 3; k++) {
        ball(o, X + Math.cos(a0 + k * 2.094) * 3, Y, Z + Math.sin(a0 + k * 2.094) * 3, 2.7, 0.6, 2.7, B.CLOVER);
      }
      things.push({ x, z, blocks: o });
    });
    many(4, () => {
      const [x, z] = spot(), hgt = 9 + r() * 10, R = 5 + r() * 4, o = [];
      for (let y = 0; y < hgt; y++) ball(o, 0, y, 0, 1.6, 0.5, 1.6, B.CREAM);
      ball(o, 0, hgt, 0, R, R * 0.7, R, (x, y, z) => ((x * 5 + z * 3 + y * 7) % 11 === 0 ? B.CREAM : B.RED));
      things.push({ x, z, blocks: o.filter(b => b[3] !== B.RED || b[1] >= hgt) });
    });

    const foods = [
      { name: 'berry bits', color: 0xe0413a },
      { name: 'seeds', color: 0xf2b632 },
      { name: 'petals', color: 0xa45be0 },
    ];
    return { things, foods };
  }

  function referenceAnt() {
    const ant = { body: [], legsA: [], legsB: [] };
    const D = 0x2a1512, M = 0x4a2018, L = 0x6b2f20;
    ant.body.push(
      [-5, 3, 0, 4, 3, 4, D], [-7.5, 3, 0, 2, 2, 3, D], [-5, 4.6, 0, 3, 1, 3, M],
      [-2.5, 2.5, 0, 1, 1, 1, M], [0, 2.7, 0, 4, 2, 2, M], [0.5, 3.8, 0, 2, 1, 1, L],
      [4, 3, 0, 3, 3, 3, D], [4.6, 3.6, 1.6, 1, 1, 0.6, 0xe8e0c8], [4.6, 3.6, -1.6, 1, 1, 0.6, 0xe8e0c8],
      [6, 2, 0.9, 1.6, 0.6, 0.6, L], [6, 2, -0.9, 1.6, 0.6, 0.6, L],
      [5.8, 5, 1.2, 0.5, 2, 0.5, L], [5.8, 5, -1.2, 0.5, 2, 0.5, L],
      [6.8, 6, 1.5, 2, 0.5, 0.5, L], [6.8, 6, -1.5, 2, 0.5, 0.5, L]
    );
    [[-1.6, 1], [0, -1], [1.6, 1], [-1.6, -1], [0, 1], [1.6, -1]].forEach(([x, side], i) => {
      const g = i < 3 ? ant.legsA : ant.legsB, lean = x * 0.5;
      g.push(
        [x, 3, side * 1.8, 0.6, 0.6, 1.8, L],
        [x + lean * 0.6, 2.6, side * 3.2, 0.6, 1.6, 0.8, L],
        [x + lean, 1, side * 4, 0.6, 2.4, 0.6, L]
      );
    });
    return ant;
  }

  const avoid = (s, m) => {
    const [bl, bc, br] = s.blocked;
    if (bc) {
      if (!m.side) m.side = s.random() < 0.5 ? -1 : 1;
      if (bl && !br) m.side = 1;
      if (br && !bl) m.side = -1;
      m.hug = 6;
      return 0.7 * m.side;
    }
    if (m.hug > 0) { m.hug--; return (s.random() - 0.5) * 0.2; }
    m.side = 0;
    return null;
  };
  const wander = (s, m) => (m.drift = (m.drift || 0) * 0.95 + (s.random() - 0.5) * 0.08) + (s.random() - 0.5) * 0.15;
  const uphill = (g, s) => {
    const best = Math.max(g[0], g[1], g[2]);
    return (g[1] >= best * 0.999 ? 0 : g[0] > g[2] ? -0.35 : 0.35) + (s.random() - 0.5) * 0.25;
  };

  function textbookBrain() {
    return (s, m) => {
      const full = s.carrying >= 0;
      if (m.age === undefined || s.picked || s.delivered || (s.atNest && !full)) m.age = 0;
      const strength = Math.exp(-(++m.age) * 0.004);
      const out = { turn: 0, a: full ? 0 : strength, b: full ? strength : 0, take: true };
      const dodge = avoid(s, m);
      if (dodge !== null) { out.turn = dodge; return out; }
      const see = full ? s.nest : s.food && s.food.dir;
      if (see !== null) { out.turn = see; return out; }
      const g = full ? s.a : s.b, best = Math.max(g[0], g[1], g[2]);
      if (m.bored > 0) m.bored--;
      else if (best > 0.02) {
        if (!full && best > 0.9 && ++m.stale > 25) { m.bored = 400; m.stale = 0; }
        m.stale = m.stale || 0;
        out.turn = uphill(g, s);
        return out;
      }
      out.turn = wander(s, m);
      return out;
    };
  }

  function referenceBrain() {
    return (s, m) => {
      const full = s.carrying >= 0;
      if (m.age === undefined) Object.assign(m, { age: 0, x: 0, z: 0, h: 0, turn: 0, know: {}, spot: null, stale: 0 });
      m.h += m.turn;
      if (s.picked || s.delivered) m.h += Math.PI;
      if (s.moved) { m.x += Math.cos(m.h) * 0.5; m.z += Math.sin(m.h) * 0.5; }
      if (s.delivered) { m.know[m.smell] = s.delivered; if (s.delivered < 0) m.spot = null; }
      if (s.picked) { m.smell = s.carrying; m.spot = [m.x, m.z]; }
      if (s.delivered || (s.atNest && !full)) {
        if (m.spot && s.delivered) { m.spot[0] -= m.x; m.spot[1] -= m.z; }
        if (s.delivered) m.x = m.z = 0;
        m.age = 0;
      }
      if (s.picked) m.age = 0;
      const strength = Math.exp(-(++m.age) * 0.004);
      const sure = full && m.know[s.carrying] > 0;
      const out = { turn: 0, a: full ? 0 : strength, b: sure ? strength : 0, take: !!s.food && !(m.know[s.food.smell] < 0) };
      const toward = (x, z) => {
        const d = Math.atan2(z - m.z, x - m.x) - m.h;
        return Math.max(-0.4, Math.min(0.4, Math.atan2(Math.sin(d), Math.cos(d)))) + (s.random() - 0.5) * 0.2;
      };
      const pick = () => {
        const dodge = avoid(s, m);
        if (dodge !== null) return dodge;
        if (full) {
          if (s.nest !== null) return s.nest;
          if (Math.max(...s.a) > 0.02) return uphill(s.a, s);
          return Math.hypot(m.x, m.z) > 12 ? toward(0, 0) : wander(s, m);
        }
        if (s.food && out.take) return s.food.dir;
        if (m.bored > 0) { m.bored--; return wander(s, m); }
        if (Math.max(...s.b) > 0.02) {
          if (Math.max(...s.b) > 0.9 && ++m.stale > 25) { m.bored = 400; m.stale = 0; }
          return uphill(s.b, s);
        }
        if (m.spot) {
          if (Math.hypot(m.spot[0] - m.x, m.spot[1] - m.z) > 8) return toward(...m.spot);
          m.spot = null;
        }
        return wander(s, m);
      };
      out.turn = m.turn = Math.max(-0.7, Math.min(0.7, pick()));
      return out;
    };
  }

  function randomBrain() {
    return (s, m) => {
      const see = s.carrying >= 0 ? s.nest : s.food && s.food.dir;
      const dodge = avoid(s, m);
      return { turn: dodge !== null ? dodge : see !== null ? see : wander(s, m), take: true };
    };
  }

  Ants.reference = {
    makeLand: referenceLand,
    makeThings: referenceThings,
    makeAnt: referenceAnt,
    brains: {
      reference: referenceBrain,
      textbook: textbookBrain,
      random: randomBrain,
    },
  };
})();

// Interactive 3D Ant Colony Viewer for sandboxed gallery iframes.
// Reads `#ant-source` JSON (model code + fallback flags), runs the model's own
// land, things, ant, and best brain in Three.js, falling back to Ants.reference
// for any part that failed its automated check.
(function () {
  const { H, B } = Ants;
  const T = THREE;
  T.ColorManagement.legacyMode = false;
  T.ColorManagement.enabled = true;

  const srcEl = document.getElementById("ant-source");
  const hud = document.getElementById("hud");
  const cv = document.getElementById("c");
  const bundle = JSON.parse(srcEl.textContent);

  const COLOR = {
    [B.GRASS]: 0x6fa04a, [B.DIRT]: 0x8f6844, [B.STONE]: 0xa08f7c, [B.SAND]: 0xb08d5f,
    [B.MOSS]: 0x7d8a3e, [B.BLADE]: 0x6fae3f, [B.BLADE2]: 0x4f9138, [B.TIP]: 0xa9cf5a,
    [B.PEBBLE]: 0x9a9a9c, [B.WOOD]: 0x6b4a33, [B.PETAL]: 0xfbf7f0, [B.YELLOW]: 0xf3bd2e,
    [B.RED]: 0xc93a2b, [B.CREAM]: 0xefe3cc, [B.CLOVER]: 0x3f8a4c,
  };
  const DEFAULT_FOODS = [
    { name: "berry bits", color: 0xe0413a },
    { name: "seeds", color: 0xf2b632 },
    { name: "petals", color: 0xa45be0 },
  ];

  // Compile model parts with safe fallback to Ants.reference.*
  const usedParts = { ...bundle.parts };
  let makeLand = Ants.reference.makeLand;
  let makeThings = Ants.reference.makeThings;
  let makeAnt = Ants.reference.makeAnt;
  let makeBrain = Ants.reference.brains.reference;

  if (bundle.code.land) {
    try { makeLand = Ants.compileIsolatedFunction(bundle.code.land, "makeLand"); }
    catch { usedParts.land = "reference"; }
  }
  if (bundle.code.things) {
    try { makeThings = Ants.compileIsolatedFunction(bundle.code.things, "makeThings"); }
    catch { usedParts.things = "reference"; }
  }
  if (bundle.code.ant) {
    try { makeAnt = Ants.compileIsolatedFunction(bundle.code.ant, "makeAnt"); }
    catch { usedParts.ant = "reference"; }
  }
  if (bundle.code.brain) {
    try {
      Ants.freezeSharedBuiltins();
      makeBrain = Ants.compileIsolatedBrainFactory(bundle.code.brain);
    } catch { usedParts.brain = "reference"; }
  }

  const renderer = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new T.Scene();
  scene.background = new T.Color(0xbfdcec);
  const cam = new T.PerspectiveCamera(45, 1, 1, 3000);
  scene.add(new T.HemisphereLight(0xdcefff, 0x8a7a60, 0.95));
  const sun = new T.DirectionalLight(0xfff0d0, 1.5);
  sun.castShadow = true;
  scene.add(sun, sun.target);

  const scentOn = { value: 1 }, scentTex = { value: null }, worldN = { value: bundle.world_size || 256 };
  const ground = new T.MeshLambertMaterial({ vertexColors: true });
  ground.onBeforeCompile = s => {
    Object.assign(s.uniforms, { scentOn, scentTex, worldN });
    s.vertexShader = "varying vec3 vP; varying float vUp;\n" +
      s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvP = position; vUp = normal.y;");
    s.fragmentShader = "varying vec3 vP; varying float vUp; uniform float scentOn, worldN; uniform sampler2D scentTex;\n" +
      s.fragmentShader.replace("#include <color_fragment>",
        "#include <color_fragment>\nvec4 g = texture2D(scentTex, vP.xz / worldN); " +
        "if (scentOn > 0.5 && vUp > 0.5 && abs(vP.y - g.b * 255.0) < 1.6) { " +
        "diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03, 0.2, 0.8), g.r * g.r * 0.35); " +
        "diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.22, 0.0), g.g * g.g * 0.6); }");
  };
  const waterMat = new T.MeshLambertMaterial({ color: 0x3b8fc4, transparent: true, opacity: 0.72 });
  const plain = new T.MeshLambertMaterial({ vertexColors: true });

  const F = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
  const AX = [[1,2],[1,2],[2,0],[2,0],[0,1],[0,1]];

  function meshWorld(w) {
    const N = w.N, NN = N * N, v = w.vox, group = new T.Group();
    const solid = (x, y, z) => {
      if (x < 0 || z < 0 || x >= N || z >= N || y >= H) return 0;
      if (y < 0) return 1;
      const b = v[x + z * N + y * NN];
      return b && b !== B.WATER ? 1 : 0;
    };
    const col = {};
    for (const k in COLOR) { const c = new T.Color(COLOR[k]); col[k] = [c.r, c.g, c.b]; }
    for (let tz = 0; tz < N; tz += 32) {
      for (let tx = 0; tx < N; tx += 32) {
        const P = [], C = [], Nn = [], I = [];
        for (let y = 0; y < H; y++) {
          for (let z = tz; z < tz + 32; z++) {
            for (let x = tx; x < tx + 32; x++) {
              const b = v[x + z * N + y * NN];
              if (!b || b === B.WATER) continue;
              const c = col[b] || col[B.DIRT];
              for (let f = 0; f < 6; f++) {
                const d = F[f];
                if (solid(x + d[0], y + d[1], z + d[2])) continue;
                const [u, t] = AX[f], base = P.length / 3, ao = [];
                const j = 0.94 + 0.12 * (((x * 73 ^ y * 179 ^ z * 283) & 15) / 15);
                const s = d[0] + d[1] + d[2] > 0 ? 1 : 0;
                const cs = s ? [[0,0],[1,0],[1,1],[0,1]] : [[0,0],[0,1],[1,1],[1,0]];
                for (const [cu, ct] of cs) {
                  const p = [x, y, z]; p[(f / 2) | 0] += s; p[u] += cu; p[t] += ct;
                  P.push(p[0], p[1], p[2]); Nn.push(d[0], d[1], d[2]);
                  const o = [x + d[0], y + d[1], z + d[2]], a1 = o.slice(), a2 = o.slice(), a3 = o.slice();
                  const du = cu ? 1 : -1, dt = ct ? 1 : -1;
                  a1[u] += du; a2[t] += dt; a3[u] += du; a3[t] += dt;
                  const A = solid(...a1), E = solid(...a2), k = A && E ? 0 : 3 - A - E - solid(...a3);
                  ao.push(k);
                  const m = j * [0.55, 0.72, 0.87, 1][k];
                  C.push(c[0] * m, c[1] * m, c[2] * m);
                }
                if (ao[0] + ao[2] > ao[1] + ao[3]) I.push(base, base+1, base+2, base, base+2, base+3);
                else I.push(base+1, base+2, base+3, base+1, base+3, base);
              }
            }
          }
        }
        if (!I.length) continue;
        const g = new T.BufferGeometry();
        g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
        g.setAttribute("normal", new T.Float32BufferAttribute(Nn, 3));
        g.setAttribute("color", new T.Float32BufferAttribute(C, 3));
        g.setIndex(I);
        const m = new T.Mesh(g, ground);
        m.castShadow = m.receiveShadow = true;
        group.add(m);
      }
    }
    const P = [], I = [], Nn = [];
    for (let i = 0; i < NN; i++) {
      if (w.wet[i]) {
        const x = i % N, z = (i / N) | 0, y = w.wet[i] - 0.25, b = P.length / 3;
        P.push(x, y, z, x, y, z + 1, x + 1, y, z + 1, x + 1, y, z);
        Nn.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
        I.push(b, b + 1, b + 2, b, b + 2, b + 3);
      }
    }
    if (I.length) {
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
      g.setAttribute("normal", new T.Float32BufferAttribute(Nn, 3));
      g.setIndex(I);
      const m = new T.Mesh(g, waterMat);
      m.receiveShadow = true;
      group.add(m);
    }
    return group;
  }

  function cubes(list) {
    const P = [], C = [], Nn = [], I = [];
    for (const [x, y, z, a, b, c, hex] of list) {
      const g = new T.BoxGeometry(a, b, c).translate(x, y, z);
      const k = new T.Color(hex), o = P.length / 3;
      P.push(...g.attributes.position.array);
      Nn.push(...g.attributes.normal.array);
      I.push(...Array.from(g.index.array, i => i + o));
      for (let i = 0; i < 24; i++) C.push(k.r, k.g, k.b);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(Nn, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(C, 3));
    g.setIndex(I);
    return g;
  }
  const inst = (geo, n, mat = plain) => {
    const m = new T.InstancedMesh(geo, mat, n);
    m.frustumCulled = false;
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    return m;
  };

  const st = {
    seed: bundle.seed || 3,
    N: bundle.world_size || 256,
    count: bundle.ant_count || 200,
    speed: 2,
    paused: false,
  };
  let w, sim, root, body, legA, legB, load, tex, pose, foodColors, acc = 0;
  const view = { yaw: 0.7, pitch: 0.9, dist: st.N * 1.25, at: new T.Vector3(st.N / 2, 14, st.N / 2) };

  function buildScene() {
    if (root) {
      scene.remove(root);
      root.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); });
      if (tex) tex.dispose();
    }
    try {
      w = Ants.buildWorld(st.N, st.seed, makeLand, makeThings);
    } catch {
      usedParts.land = "reference";
      usedParts.things = "reference";
      w = Ants.buildWorld(st.N, st.seed, Ants.reference.makeLand, Ants.reference.makeThings);
    }
    const defs = (w.foodDefs && w.foodDefs.length) ? w.foodDefs : DEFAULT_FOODS;
    foodColors = [0, 1, 2].map(i => {
      const f = defs[i % defs.length];
      return new T.Color(f.color).getHex();
    });

    root = new T.Group();
    root.add(meshWorld(w));
    scene.add(root);

    sim = new Ants.Sim(w, makeBrain, { count: st.count, surprises: true });
    let A;
    try { A = makeAnt(); } catch { usedParts.ant = "reference"; A = Ants.reference.makeAnt(); }
    body = inst(cubes(A.body), st.count);
    legA = inst(cubes(A.legsA), st.count);
    legB = inst(cubes(A.legsB), st.count);
    load = inst(new T.BoxGeometry(3, 3, 3), st.count, new T.MeshLambertMaterial());
    for (let i = 0; i < st.count; i++) load.setColorAt(i, new T.Color(1, 1, 1));
    root.add(body, legA, legB, load);

    pose = sim.ants.map(a => ({
      x: a.x, z: a.z, y: w.top[(a.x | 0) + (a.z | 0) * st.N], d: a.dir, p: 0, walk: Math.random() * 6,
    }));

    w.foods.forEach(f => {
      const r = Ants.rng(f.x * 31 + f.z), spots = [];
      for (let y = 0; y < 5; y++) for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++)
        if (Math.hypot(x, z) < 4.4 - y) spots.push([x * 0.9 + (r() - 0.5) * 0.4, y * 0.9 + 0.4, z * 0.9 + (r() - 0.5) * 0.4]);
      const m = inst(new T.BoxGeometry(0.85, 0.85, 0.85), spots.length, new T.MeshLambertMaterial({ color: foodColors[f.type] }));
      const k = new T.Matrix4();
      spots.forEach((s, i) => m.setMatrixAt(i, k.makeTranslation(f.x + 0.5 + s[0], w.top[f.x + f.z * st.N] + s[1], f.z + 0.5 + s[2])));
      root.add(m);
    });

    const hill = [];
    for (let y = 0; y < 3; y++) for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) {
      const d = Math.hypot(x, z);
      if (d < 4.6 - y && d > 1.3) hill.push([x, y + 0.5, z, 1, 1, 1, (x + y + z) & 1 ? 0xa9794c : 0x9a6b40]);
      else if (d <= 1.3 && y === 0) hill.push([x, 0.1, z, 1, 0.2, 1, 0x1a0f08]);
    }
    const n = new T.Mesh(cubes(hill), plain);
    n.position.set(w.nest.x + 0.5, w.top[w.nest.x + w.nest.z * st.N], w.nest.z + 0.5);
    n.castShadow = n.receiveShadow = true;
    root.add(n);

    tex = new T.DataTexture(new Uint8Array(st.N * st.N * 4), st.N, st.N);
    tex.magFilter = T.LinearFilter;
    scentTex.value = tex;
    worldN.value = st.N;

    const R = st.N * 0.75;
    sun.position.set(st.N / 2 + R * 0.7, R, st.N / 2 + R * 0.35);
    sun.target.position.set(st.N / 2, 10, st.N / 2);
    Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: R * 3 });
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.5;
    renderer.shadowMap.needsUpdate = true;
    scene.fog = new T.Fog(0xbfdcec, st.N * 1.6, st.N * 4);
    view.at.set(st.N / 2, 12, st.N / 2);
    view.dist = st.N * 1.25;
    acc = 0;
  }

  function renderHud() {
    hud.textContent = "";
    const h1 = document.createElement("h1");
    h1.textContent = bundle.label || "Ant Colony";
    hud.append(h1);

    const pills = document.createElement("div");
    for (const k of ["land", "things", "ant", "brain"]) {
      const sp = document.createElement("span");
      const own = usedParts[k] === "model";
      sp.className = "part-pill " + (own ? "part-own" : "part-ref");
      sp.textContent = own ? k : `${k}: ref`;
      pills.append(sp);
    }
    hud.append(pills);

    const stats = document.createElement("div");
    stats.className = "hud-stats";
    stats.id = "hud-stats";
    stats.textContent = "step 0 / 9000 · net 0 (+0 / -0)";
    hud.append(stats);

    const row = document.createElement("div");
    row.className = "hud-row";
    const pauseBtn = document.createElement("button");
    pauseBtn.textContent = "Pause";
    pauseBtn.addEventListener("click", () => {
      st.paused = !st.paused;
      pauseBtn.textContent = st.paused ? "Play" : "Pause";
      pauseBtn.setAttribute("aria-pressed", String(st.paused));
    });

    const spdBtn = document.createElement("button");
    spdBtn.textContent = "2x";
    spdBtn.addEventListener("click", () => {
      st.speed = st.speed === 1 ? 2 : st.speed === 2 ? 5 : 1;
      spdBtn.textContent = `${st.speed}x`;
    });

    const scentBtn = document.createElement("button");
    scentBtn.textContent = "Scent";
    scentBtn.setAttribute("aria-pressed", "true");
    scentBtn.addEventListener("click", () => {
      scentOn.value = scentOn.value > 0.5 ? 0 : 1;
      scentBtn.setAttribute("aria-pressed", String(scentOn.value > 0.5));
    });

    const resetBtn = document.createElement("button");
    resetBtn.textContent = "New seed";
    resetBtn.addEventListener("click", () => {
      st.seed += 1;
      buildScene();
    });

    row.append(pauseBtn, spdBtn, scentBtn, resetBtn);
    hud.append(row);

    const meta = document.createElement("div");
    meta.className = "hud-meta";
    meta.textContent = "Drag: orbit · Right-drag / Shift: pan · Wheel: zoom";
    hud.append(meta);
  }

  const M = new T.Matrix4(), Q = new T.Quaternion(), Q2 = new T.Quaternion();
  const V = new T.Vector3(), S = new T.Vector3(), E = new T.Euler(0, 0, 0, "YZX"), Y = new T.Vector3(0, 1, 0), K = new T.Color();
  const SIZE = 0.18;

  function drawAnts(dt) {
    const N = st.N, ease = 1 - Math.exp(-dt * 14 * Math.max(1, st.speed / 2));
    sim.ants.forEach((a, i) => {
      const p = pose[i], px = p.x, pz = p.z;
      p.x += (a.x - p.x) * ease;
      p.z += (a.z - p.z) * ease;
      let dd = a.dir - p.d;
      dd = Math.atan2(Math.sin(dd), Math.cos(dd));
      p.d += dd * ease * 0.6;
      const h = (x, z) => w.top[Math.max(0, Math.min(N - 1, x | 0)) + Math.max(0, Math.min(N - 1, z | 0)) * N];
      const c = Math.cos(p.d), e = Math.sin(p.d);
      const f = h(p.x + c * 1.1, p.z + e * 1.1), b = h(p.x - c * 1.1, p.z - e * 1.1);
      const want = Math.max((f + b) / 2 + Math.abs(f - b) * 0.3, h(p.x, p.z));
      p.y += (want - p.y) * (want > p.y ? Math.min(1, ease * 2) : ease * 0.7);
      p.p += (Math.atan2(Math.max(-2, Math.min(2, f - b)), 2.2) - p.p) * ease * 0.5;
      p.walk += Math.hypot(p.x - px, p.z - pz) * 5;
      Q.setFromEuler(E.set(0, -p.d, p.p));
      V.set(p.x, p.y, p.z);
      S.setScalar(SIZE);
      M.compose(V, Q, S);
      body.setMatrixAt(i, M);
      const sw = Math.sin(p.walk) * 0.22;
      M.compose(V, Q2.setFromAxisAngle(Y, sw).premultiply(Q), S); legA.setMatrixAt(i, M);
      M.compose(V, Q2.setFromAxisAngle(Y, -sw).premultiply(Q), S); legB.setMatrixAt(i, M);
      if (a.load) {
        V.set(8.2, 3.4, 0).multiplyScalar(SIZE).applyQuaternion(Q);
        V.x += p.x; V.y += p.y; V.z += p.z;
        load.setColorAt(i, K.setHex(foodColors[a.load.type]));
      } else {
        S.setScalar(0);
      }
      M.compose(V, Q, S);
      load.setMatrixAt(i, M);
    });
    for (const m of [body, legA, legB, load]) m.instanceMatrix.needsUpdate = true;
    load.instanceColor.needsUpdate = true;
  }

  function drawScent() {
    const d = tex.image.data;
    for (let i = 0, j = 0; i < sim.A.length; i++, j += 4) {
      d[j] = Math.min(255, sim.A[i] * 255);
      d[j + 1] = Math.min(255, sim.B[i] * 255);
      d[j + 2] = w.top[i];
      d[j + 3] = 255;
    }
    tex.needsUpdate = true;
  }

  function placeCam() {
    const c = Math.cos(view.pitch);
    cam.position.set(
      view.at.x + Math.cos(view.yaw) * c * view.dist,
      view.at.y + Math.sin(view.pitch) * view.dist,
      view.at.z + Math.sin(view.yaw) * c * view.dist
    );
    const x = cam.position.x | 0, z = cam.position.z | 0;
    if (x >= 0 && z >= 0 && x < st.N && z < st.N) {
      cam.position.y = Math.max(cam.position.y, w.top[x + z * st.N] + 4);
    }
    cam.lookAt(view.at);
  }

  function resize() {
    const W = innerWidth, h = innerHeight;
    renderer.setSize(W, h, false);
    cam.aspect = W / h;
    cam.updateProjectionMatrix();
  }

  const ptr = new Map();
  let pinch = 0;
  cv.addEventListener("pointerdown", e => { ptr.set(e.pointerId, e); cv.setPointerCapture(e.pointerId); pinch = 0; });
  for (const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, e => { ptr.delete(e.pointerId); pinch = 0; });
  cv.addEventListener("pointermove", e => {
    const o = ptr.get(e.pointerId);
    if (!o) return;
    const dx = e.clientX - o.clientX, dy = e.clientY - o.clientY;
    ptr.set(e.pointerId, e);
    if (ptr.size === 2) {
      const [a, b] = [...ptr.values()];
      const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      if (pinch) view.dist = Math.max(10, Math.min(st.N * 2.2, view.dist * pinch / d));
      pinch = d;
      return;
    }
    if (e.buttons & 2 || e.shiftKey) {
      const k = view.dist / innerHeight, s = Math.sin(view.yaw), c = Math.cos(view.yaw);
      view.at.x += (s * dx - c * dy) * k;
      view.at.z += (-c * dx - s * dy) * k;
    } else {
      view.yaw += dx * 0.005;
      view.pitch = Math.max(0.12, Math.min(1.5, view.pitch + dy * 0.005));
    }
  });
  cv.addEventListener("contextmenu", e => e.preventDefault());
  cv.addEventListener("wheel", e => {
    e.preventDefault();
    view.dist = Math.max(10, Math.min(st.N * 2.2, view.dist * Math.exp(e.deltaY * 0.001)));
  }, { passive: false });
  addEventListener("resize", resize);

  buildScene();
  renderHud();
  resize();

  let last = performance.now(), frame = 0;
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!st.paused && sim.t < Ants.STEPS_PER_RUN) {
      acc += dt * 30 * st.speed;
      const steps = Math.min(12, acc | 0);
      acc -= steps;
      for (let i = 0; i < steps && sim.t < Ants.STEPS_PER_RUN; i++) sim.step();
    }
    drawAnts(dt);
    if (++frame % 6 === 0) {
      drawScent();
      const sEl = document.getElementById("hud-stats");
      if (sEl) sEl.textContent = `step ${sim.t} / ${Ants.STEPS_PER_RUN} · net ${sim.score} (+${sim.good} / -${sim.bad})`;
    }
    placeCam();
    renderer.render(scene, cam);
  }
  requestAnimationFrame(tick);
})();

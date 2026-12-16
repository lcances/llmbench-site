function build(v) {
  // ================= deterministic helpers =================
  const hash3 = (x, y, z) => {
    const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const cl = (t, lo, hi) => (t < lo ? lo : t > hi ? hi : t);
  const sstep = (t) => t * t * (3 - 2 * t);

  function vnoise(x, z) {
    const xi = Math.floor(x), zi = Math.floor(z);
    const xf = x - xi, zf = z - zi;
    const u = sstep(xf), w = sstep(zf);
    const a = hash3(xi, 7.3, zi), b = hash3(xi + 1, 7.3, zi);
    const c = hash3(xi, 7.3, zi + 1), d = hash3(xi + 1, 7.3, zi + 1);
    return lerp(lerp(a, b, u), lerp(c, d, u), w) * 2 - 1;
  }
  function fbm(x, z) {
    let f = 0, a = 1, fr = 0.085, tot = 0;
    for (let i = 0; i < 4; i++) { f += a * vnoise(x * fr, z * fr); tot += a; a *= 0.5; fr *= 2.07; }
    return f / tot;
  }

  // ================= palette =================
  const SEA = ["#073b56", "#0b5573", "#11759a", "#1b98b3"];
  const FOAM = "#e7f5f8", FOAM2 = "#ffffff";
  const STONE_L = "#9a9184", STONE_M = "#7c7466", STONE_D = "#5d5850";
  const GRASS = ["#49702f", "#568335", "#6a9340", "#7d9c46"];
  const RED = "#cf3a2b", RED_D = "#a52a1e", WHITE = "#f5f0e4", WHITE_D = "#e0d9c8";
  const WOOD = "#6d4c2c", WOOD_D = "#513723", WOOD_L = "#8a6740";
  const METAL = "#3f444e", METAL_D = "#2b2f36", STEEL = "#8d949e", BRASS = "#c49b3d";
  const GLASSW = "#9fdcec";
  const SLATE = ["#4b5260", "#414855", "#373d48"];
  const BEACON = "#ffcb55", BEACON_HOT = "#fff4c4";

  // ================= terrain definition =================
  const CCX = 3, CCZ = 1, PLAT = 27;
  const FLATS = [
    { x: 2, z: -3, r: 8.0, h: 26.0, w: 4.0 },
    { x: 16, z: 8, r: 5.5, h: 24.0, w: 4.0 },
    { x: -12, z: 9, r: 4.5, h: 3.0, w: 5.0 }
  ];
  const STACKS = [
    { x: -28, z: -17, r: 4.0, h: 13 },
    { x: 27, z: 17, r: 3.2, h: 8.5 },
    { x: 33, z: -9, r: 2.6, h: 6 },
    { x: -7, z: -26, r: 2.4, h: 5 }
  ];
  const HMAP = new Map();
  const key = (x, z) => (x + 300) * 2000 + (z + 300);
  const rockAt = (x, z) => (HMAP.get(key(x, z)) || -9) >= 0;

  function coastRadius(ang) {
    return 18.5 + 4.2 * Math.sin(ang * 2 + 0.7) + 3.4 * Math.sin(ang * 3 - 1.2) +
      2.3 * Math.sin(ang * 5 + 2.4) + 1.5 * Math.sin(ang * 7 - 0.4);
  }
  function cliffH(x, z) {
    const dx = x - CCX, dz = z - CCZ;
    const r = Math.hypot(dx, dz);
    const ang = Math.atan2(dz, dx);
    const rad = coastRadius(ang);
    if (r > rad + 1.3) return -9;
    const t = r / rad;
    const crag = fbm(x + 40, z - 25) * 3.6 + fbm(x * 0.45 + 5, z * 0.45 + 9) * 2.4;
    let h;
    if (t < 0.62) h = PLAT + crag * 0.75;
    else {
      const u = cl((t - 0.62) / 0.38, 0, 1);
      h = PLAT * Math.pow(1 - u, 0.6) + crag * 0.95 * (1 - u);
    }
    h *= 1 - 0.11 * Math.sin(ang);
    for (let i = 0; i < FLATS.length; i++) {
      const p = FLATS[i];
      const d = Math.hypot(x - p.x, z - p.z);
      if (d < p.r + p.w) {
        const b = 1 - sstep(cl((d - p.r) / p.w, 0, 1));
        h = lerp(h, p.h, b);
      }
    }
    return h;
  }
  function stackH(x, z) {
    let h = -9;
    for (let i = 0; i < STACKS.length; i++) {
      const s = STACKS[i];
      const d = Math.hypot(x - s.x, z - s.z);
      if (d < s.r) {
        const hs = s.h * (1 - Math.pow(d / s.r, 1.5)) + fbm(x + 3, z + 7) * 1.6;
        if (hs > h) h = hs;
      }
    }
    return h;
  }
  const groundAt = (x, z) => Math.max(cliffH(x, z), stackH(x, z));

  function circle(cx, cy, cz, rad, thick, colFn, mat) {
    const inner = thick > 0 ? Math.max(0, rad - thick) : 0;
    for (let x = Math.floor(cx - rad); x <= Math.ceil(cx + rad); x++) {
      for (let z = Math.floor(cz - rad); z <= Math.ceil(cz + rad); z++) {
        const d = Math.hypot(x - cx, z - cz);
        if (d > rad + 1e-6 || d < inner - 1e-6) continue;
        v.set(x, cy, z, colFn(x, z, d), mat);
      }
    }
  }

  // ================= OCEAN =================
  const W = 42;
  for (let x = -W; x <= W; x++) {
    for (let z = -W; z <= W; z++) {
      if (Math.floor(groundAt(x, z)) >= 0) continue;
      for (let y = -3; y <= 0; y++) {
        const n = hash3(x, y * 2 + 1, z);
        let c = SEA[y + 3];
        if (n > 0.94) c = "#2fb8c9";
        else if (n < 0.05) c = "#073048";
        v.set(x, y, z, c, "glass");
      }
      const s = Math.sin(x * 0.22 + z * 0.31) * 0.6 + fbm(x * 1.6, z * 1.6) * 0.95;
      if (s > 0.78) v.set(x, 1, z, FOAM, "matte");
      else if (s > 0.64) v.set(x, 0, z, "#8fd4de", "matte");
    }
  }

  // ================= CLIFF =================
  for (let x = -30; x <= 36; x++) {
    for (let z = -32; z <= 34; z++) {
      const g = groundAt(x, z);
      const top = Math.floor(g);
      if (top < 0) continue;
      HMAP.set(key(x, z), top);
      const strata = Math.floor(fbm(x * 0.6 + 3, z * 0.6 - 4) * 2);
      for (let y = -2; y <= top; y++) {
        const t = y / Math.max(1, top);
        const n = hash3(x, y, z);
        let c;
        if (y <= 0) c = n > 0.5 ? "#1f242b" : "#272d34";
        else if (y < 5) c = n > 0.6 ? "#2c323a" : "#353c44";
        else if (t < 0.45) c = n > 0.8 ? "#4a4a52" : (n > 0.35 ? "#5b5850" : "#67614f");
        else c = n > 0.82 ? "#5f5b52" : (n > 0.33 ? "#7a7264" : "#8a8171");
        if (y > 1 && ((y + strata) % 6) === 0) c = n > 0.5 ? "#4b4841" : "#585247";
        v.set(x, y, z, c, "matte");
      }
      if (top >= 17) {
        const d1 = Math.floor(groundAt(x + 1, z)), d2 = Math.floor(groundAt(x - 1, z));
        const d3 = Math.floor(groundAt(x, z + 1)), d4 = Math.floor(groundAt(x, z - 1));
        const sl = Math.max(Math.abs(d1 - top), Math.abs(d2 - top), Math.abs(d3 - top), Math.abs(d4 - top));
        if (sl <= 2) {
          const rr = hash3(x, 5.5, z);
          const gc = rr > 0.86 ? GRASS[3] : (rr > 0.5 ? GRASS[2] : (rr > 0.2 ? GRASS[1] : GRASS[0]));
          v.set(x, top, z, gc, "matte");
          if (sl === 0 && rr > 0.72) v.set(x, top - 1, z, gc, "matte");
        }
      }
    }
  }

  // ================= SEA STACKS =================
  for (let i = 0; i < STACKS.length; i++) {
    const s = STACKS[i];
    const r0 = Math.ceil(s.r) + 1;
    for (let x = s.x - r0; x <= s.x + r0; x++) {
      for (let z = s.z - r0; z <= s.z + r0; z++) {
        const top = Math.floor(stackH(x, z));
        if (top < 0) continue;
        HMAP.set(key(x, z), top);
        for (let y = -2; y <= top; y++) {
          const n = hash3(x, y, z);
          let c = n > 0.72 ? "#4c4c54" : (n > 0.32 ? "#605c53" : "#6f695d");
          if (y <= 0) c = "#252b32";
          v.set(x, y, z, c, "matte");
        }
        const gt = Math.floor(groundAt(x, z));
        if (gt >= 3 && hash3(x, 9, z) > 0.55) v.set(x, gt, z, GRASS[1], "matte");
      }
    }
  }

  // ================= FOAM =================
  for (let x = -W - 3; x <= W + 3; x++) {
    for (let z = -W - 3; z <= W + 3; z++) {
      if (rockAt(x, z)) continue;
      const near = rockAt(x + 1, z) || rockAt(x - 1, z) || rockAt(x, z + 1) || rockAt(x, z - 1) ||
        rockAt(x + 1, z + 1) || rockAt(x - 1, z - 1) || rockAt(x + 1, z - 1) || rockAt(x - 1, z + 1);
      if (!near) continue;
      const rr = hash3(x, 11.5, z);
      if (rr > 0.2) v.set(x, 0, z, FOAM, "matte");
      if (rr > 0.68) v.set(x, 1, z, FOAM2, "matte");
      if (rr < 0.12) v.set(x, 0, z, "#bfe6ee", "matte");
    }
  }

  // ================= LIGHTHOUSE =================
  const TX = 2, TZ = -3, GY = 26;
  for (let y = GY - 2; y <= GY + 2; y++) {
    const rad = y <= GY ? 8.2 : 7.2;
    circle(TX, y, TZ, rad, 0, (x, z, d) => {
      const n = hash3(x, y, z);
      let c = d > rad - 0.8 ? (n > 0.5 ? "#6f695e" : "#7f7869") : (n > 0.82 ? STONE_L : (n > 0.4 ? STONE_M : STONE_D));
      return c;
    }, "matte");
  }
  const SHAFT_Y0 = GY + 3, SHAFT_H = 28, RB = 5.35, RT = 3.75;
  const shaftR = (y) => lerp(RB, RT, (y - SHAFT_Y0) / (SHAFT_H - 1));

  for (let y = SHAFT_Y0; y < SHAFT_Y0 + SHAFT_H; y++) {
    const rad = shaftR(y);
    const isRed = Math.floor((y - SHAFT_Y0) / 4) % 2 === 0;
    for (let x = Math.floor(TX - rad); x <= Math.ceil(TX + rad); x++) {
      for (let z = Math.floor(TZ - rad); z <= Math.ceil(TZ + rad); z++) {
        const d = Math.hypot(x - TX, z - TZ);
        if (d > rad || d < rad - 1.45) continue;
        const n = hash3(x, y, z);
        let c = isRed ? (n > 0.88 ? RED_D : (n > 0.12 ? RED : RED_D)) : (n > 0.88 ? WHITE_D : WHITE);
        const sh = (x - TX) * 0.6 + (z - TZ) * 0.38;
        if (sh < -2.4) c = isRed ? "#9c2b1e" : "#d5cdbb";
        if (sh < -4.2) c = isRed ? "#82231a" : "#c2baa8";
        v.set(x, y, z, c, "matte");
      }
    }
  }

  // windows
  function tp(y, dir, lat) {
    const rad = shaftR(y);
    const n = Math.floor(Math.sqrt(Math.max(0, rad * rad - lat * lat)));
    if (dir === 0) return [TX + lat, y, TZ + n];
    if (dir === 1) return [TX + n, y, TZ + lat];
    if (dir === 2) return [TX + lat, y, TZ - n];
    return [TX - n, y, TZ + lat];
  }
  const winDefs = [
    { y: SHAFT_Y0 + 7, dirs: [0, 1, 3] },
    { y: SHAFT_Y0 + 14, dirs: [0, 2] },
    { y: SHAFT_Y0 + 21, dirs: [0, 1, 2, 3] }
  ];
  for (let i = 0; i < winDefs.length; i++) {
    const w = winDefs[i];
    for (let j = 0; j < w.dirs.length; j++) {
      const d = w.dirs[j];
      const p = tp(w.y, d, 0);
      v.set(p[0], p[1], p[2], GLASSW, "glass");
      for (const lat of [-1, 1]) {
        const f = tp(w.y, d, lat);
        v.set(f[0], f[1], f[2], METAL_D, "matte");
      }
      const s = tp(w.y - 1, d, 0);
      v.set(s[0], s[1], s[2], "#cdc5b2", "matte");
      const l2 = tp(w.y + 1, d, 0);
      v.set(l2[0], l2[1], l2[2], "#cdc5b2", "matte");
    }
  }

  // recessed doorway
  const doorY0 = SHAFT_Y0, doorY1 = SHAFT_Y0 + 5;
  for (let y = doorY0; y <= doorY1; y++) {
    const rad = shaftR(y);
    for (let dx = -1; dx <= 1; dx++) {
      if (y === doorY1 && dx !== 0) continue;
      const n = Math.floor(Math.sqrt(Math.max(0, rad * rad - dx * dx)));
      v.clear(TX + dx, y, TZ + n);
      v.clear(TX + dx, y, TZ + n - 1);
    }
  }
  for (let y = doorY0; y < doorY1; y++) {
    const rad = shaftR(y);
    for (let dx = -1; dx <= 1; dx++) {
      const n = Math.floor(Math.sqrt(Math.max(0, rad * rad - dx * dx)));
      const x = TX + dx, z = TZ + n - 1;
      const rr = hash3(x, y, z);
      v.set(x, y, z, rr > 0.62 ? WOOD : (rr > 0.28 ? WOOD_D : WOOD_L), "matte");
    }
  }
  v.set(TX + 1, doorY0 + 2, TZ + Math.floor(Math.sqrt(Math.max(0, shaftR(doorY0 + 2) ** 2 - 1))) - 1, BRASS, "metal");
  for (let y = doorY0; y <= doorY1; y++) {
    const rad = shaftR(y);
    for (const dx of [-2, 2]) {
      const n = Math.floor(Math.sqrt(Math.max(0, rad * rad - dx * dx)));
      if (n >= 1) v.set(TX + dx, y, TZ + n, "#cbc3b0", "matte");
    }
  }
  const kn = Math.floor(Math.sqrt(Math.max(0, shaftR(doorY1 + 1) ** 2)));
  v.set(TX, doorY1 + 1, TZ + kn, "#e0d8c4", "matte");

  // gallery
  const GAL_Y = SHAFT_Y0 + SHAFT_H;
  const rG = RT;
  circle(TX, GAL_Y - 1, TZ, rG + 1.1, 1.9, () => METAL, "metal");
  circle(TX, GAL_Y, TZ, rG + 2.3, 0, (x, z, d) => {
    const n = hash3(x, GAL_Y, z);
    return d > rG + 1.7 ? (n > 0.5 ? "#565b64" : METAL_D) : (n > 0.5 ? "#4a4f58" : METAL);
  }, "metal");
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const px = Math.round(TX + (rG + 1.95) * Math.cos(a));
    const pz = Math.round(TZ + (rG + 1.95) * Math.sin(a));
    v.set(px, GAL_Y + 1, pz, METAL_D, "metal");
    v.set(px, GAL_Y + 2, pz, METAL_D, "metal");
  }
  circle(TX, GAL_Y + 1, TZ, rG + 2.0, 0.55, () => BRASS, "metal");
  circle(TX, GAL_Y + 2, TZ, rG + 2.0, 0.6, () => STEEL, "metal");

  // lantern room
  const L0 = GAL_Y + 1, LR = 3.45;
  for (let y = L0; y <= L0 + 4; y++) {
    circle(TX, y, TZ, LR, 0.55, (x, z) => (hash3(x, y, z) > 0.7 ? "#b6e4f0" : "#a5dcec"), "glass");
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const px = Math.round(TX + LR * Math.cos(a));
    const pz = Math.round(TZ + LR * Math.sin(a));
    for (let y = L0; y <= L0 + 4; y++) v.set(px, y, pz, METAL, "metal");
  }
  circle(TX, L0 + 2, TZ, LR + 0.05, 0.6, () => METAL, "metal");

  // beacon
  v.sphere(TX, L0 + 2, TZ, 1.75, BEACON, "emissive");
  v.sphere(TX, L0 + 2, TZ, 0.95, BEACON_HOT, "emissive");
  for (let i = 1; i <= 8; i++) {
    const c = i <= 3 ? "#fff0b8" : (i <= 6 ? "#ffe08c" : "#ffd06e");
    v.set(TX + i, L0 + 2, TZ, c, "emissive");
    v.set(TX - i, L0 + 2, TZ, c, "emissive");
    if (i <= 3) {
      v.set(TX + i, L0 + 1, TZ, "#ffe6a0", "emissive");
      v.set(TX - i, L0 + 1, TZ, "#ffe6a0", "emissive");
    }
  }

  // cap
  circle(TX, L0 + 5, TZ, 4.15, 0, (x, z, d) => (hash3(x, L0 + 5, z) > 0.7 ? "#464b55" : METAL_D), "metal");
  circle(TX, L0 + 6, TZ, 3.2, 0, () => METAL_D, "metal");
  circle(TX, L0 + 7, TZ, 2.15, 0, () => METAL, "metal");
  v.sphere(TX, L0 + 8, TZ, 1.0, BRASS, "metal");
  v.line(TX, L0 + 9, TZ, TX, L0 + 11, TZ, BRASS, "metal");

  // interior floor + helical stair
  circle(TX, SHAFT_Y0, TZ, 4.0, 0, (x, z) => (hash3(x, SHAFT_Y0, z) > 0.5 ? "#6b6255" : "#5b5348"), "matte");
  for (let i = 0; i <= 74; i++) {
    const t = i / 74;
    const a = t * Math.PI * 4.2;
    const y = SHAFT_Y0 + 1 + Math.floor(t * 24);
    for (const rr2 of [2.5, 3.3]) {
      const px = Math.round(TX + rr2 * Math.cos(a));
      const pz = Math.round(TZ + rr2 * Math.sin(a));
      v.set(px, y, pz, i % 3 === 0 ? "#7a7264" : "#6a6255", "matte");
    }
  }

  // ================= KEEPER'S COTTAGE =================
  const CX0 = 12, CX1 = 20, CZ0 = 5, CZ1 = 11, CY0 = 24, CY1 = 28;
  v.hollowBox(CX0, CY0, CZ0, CX1, CY1, CZ1, STONE_M, "matte");
  for (let x = CX0; x <= CX1; x++) {
    for (const z of [CZ0, CZ1]) {
      for (let y = CY0; y <= CY1; y++) {
        const n = hash3(x, y, z);
        if (n > 0.78) v.set(x, y, z, STONE_L, "matte");
        else if (n < 0.22) v.set(x, y, z, "#6e685c", "matte");
      }
    }
  }
  for (let z = CZ0 + 1; z <= CZ1 - 1; z++) {
    for (const x of [CX0, CX1]) {
      for (let y = CY0; y <= CY1; y++) {
        const n = hash3(x, y, z);
        if (n > 0.78) v.set(x, y, z, STONE_L, "matte");
        else if (n < 0.22) v.set(x, y, z, "#6e685c", "matte");
      }
    }
  }
  for (const x of [CX0, CX1]) for (const z of [CZ0, CZ1]) v.box(x, CY0, z, x, CY1, z, WOOD_D, "matte");
  v.hollowBox(CX0, CY1, CZ0, CX1, CY1, CZ1, WOOD, "matte");
  for (const x of [14, 18]) { v.set(x, CY0 + 1, CZ0, WOOD, "matte"); v.set(x, CY0 + 2, CZ0, WOOD, "matte"); }

  // pitched roof
  for (let i = 0; i <= 4; i++) {
    const y = CY1 + 1 + i;
    const z0 = CZ0 - 1 + i, z1 = CZ1 + 1 - i;
    if (z0 > z1) break;
    for (let x = CX0 - 1; x <= CX1 + 1; x++) {
      for (let z = z0; z <= z1; z++) {
        const n = hash3(x, y, z);
        v.set(x, y, z, n > 0.82 ? SLATE[0] : (n > 0.4 ? SLATE[1] : SLATE[2]), "matte");
      }
    }
  }
  for (const x of [CX0, CX1]) {
    for (let i = 0; i <= 4; i++) {
      const y = CY1 + 1 + i;
      const z0 = CZ0 - 1 + i, z1 = CZ1 + 1 - i;
      for (let z = z0; z <= z1; z++) v.set(x, y, z, STONE_M, "matte");
    }
  }
  for (let x = CX0 - 1; x <= CX1 + 1; x++) v.set(x, CY1 + 5, 8, "#2c313a", "matte");

  // chimney
  v.box(16, CY1 + 2, 7, 17, CY1 + 13, 8, STONE_D, "matte");
  for (let y = CY1 + 2; y <= CY1 + 13; y++) {
    for (const x of [16, 17]) for (const z of [7, 8]) {
      const n = hash3(x, y, z);
      if (n > 0.8) v.set(x, y, z, "#6f695e", "matte");
    }
  }
  v.box(16, CY1 + 14, 7, 17, CY1 + 14, 8, METAL_D, "matte");
  v.set(16, CY1 + 15, 7, "#15171b", "matte");
  v.set(17, CY1 + 15, 8, "#15171b", "matte");

  // door + porch
  for (let x = 15; x <= 17; x++) for (let y = CY0; y <= CY0 + 2; y++) v.clear(x, y, CZ1);
  for (let x = 15; x <= 17; x++) {
    for (let y = CY0; y <= CY0 + 2; y++) {
      const n = hash3(x, y, CZ1);
      v.set(x, y, CZ1, n > 0.6 ? WOOD : (n > 0.25 ? WOOD_D : WOOD_L), "matte");
    }
  }
  v.set(17, CY0 + 1, CZ1, BRASS, "metal");
  for (const x of [14, 18]) for (let y = CY0; y <= CY0 + 3; y++) v.set(x, y, CZ1, WOOD, "matte");
  for (let x = 15; x <= 17; x++) v.set(x, CY0 + 3, CZ1, "#cbc3b0", "matte");
  v.box(14, CY0, 12, 18, CY0, 13, "#a89b83", "matte");
  for (const x of [14, 18]) for (let y = CY0 + 1; y <= CY0 + 3; y++) v.set(x, y, 13, WOOD_D, "matte");
  for (let x = 13; x <= 19; x++) for (let z = 12; z <= 14; z++) {
    const n = hash3(x, CY0 + 4, z);
    v.set(x, CY0 + 4, z, n > 0.5 ? SLATE[1] : SLATE[2], "matte");
  }

  // windows
  const litW = (x, y, z) => {
    v.set(x, y, z, "#ffc46a", "emissive");
    for (const dx of [-1, 1]) v.set(x + dx, y, z, WOOD_D, "matte");
    v.set(x, y + 1, z, WOOD, "matte");
    v.set(x, y - 1, z, WOOD, "matte");
  };
  litW(13, CY0 + 2, CZ1);
  litW(19, CY0 + 2, CZ1);
  v.set(CX0, CY0 + 2, 8, GLASSW, "glass");
  for (const dz of [-1, 1]) v.set(CX0, CY0 + 2, 8 + dz, WOOD_D, "matte");
  v.set(16, CY0 + 2, CZ0, GLASSW, "glass");
  for (const dx of [-1, 1]) v.set(16 + dx, CY0 + 2, CZ0, WOOD_D, "matte");

  // garden + flowers
  for (let x = 22; x <= 25; x++) {
    for (let z = 6; z <= 10; z++) {
      const g = Math.floor(groundAt(x, z));
      if (g < 0) continue;
      v.set(x, g, z, "#4a3626", "matte");
      if ((x + z) % 2 === 0) v.set(x, g + 1, z, GRASS[1], "matte");
      else v.set(x, g + 1, z, (x * 3 + z) % 2 ? "#d8534f" : "#e6c34a", "matte");
    }
  }

  // ================= JETTY =================
  const JX0 = -13, JZ0 = 9, JX1 = -36, JZ1 = 22, DECK_Y = 4;
  const jdx = JX1 - JX0, jdz = JZ1 - JZ0;
  const jlen = Math.hypot(jdx, jdz);
  const jux = jdx / jlen, juz = jdz / jlen;
  const ppx = -juz, ppz = jux;
  for (let i = 0; i <= jlen; i++) {
    const bx = Math.round(JX0 + jux * i), bz = Math.round(JZ0 + juz * i);
    const wide = i > jlen - 5;
    const wlim = wide ? 2 : 1;
    for (let w = -wlim; w <= wlim; w++) {
      const xx = bx + Math.round(ppx * w), zz = bz + Math.round(ppz * w);
      const n = hash3(xx, DECK_Y, zz);
      if (i % 5 === 4 && n > 0.3) continue;
      const c = n > 0.7 ? "#7d6446" : (n > 0.33 ? "#6b5237" : "#5a452d");
      v.set(xx, DECK_Y, zz, c, "matte");
      if (Math.abs(w) === 1) v.set(xx, DECK_Y - 1, zz, WOOD_D, "matte");
    }
    if (Math.round(i) % 4 === 0) {
      for (const w of [-1, 1]) {
        const xx = bx + Math.round(ppx * w), zz = bz + Math.round(ppz * w);
        for (let y = -2; y <= DECK_Y - 1; y++) {
          const n = hash3(xx, y, zz);
          v.set(xx, y, zz, n > 0.6 ? "#4b3a29" : "#3d2f21", "matte");
        }
      }
      for (let w = -1; w <= 1; w++) v.set(bx + Math.round(ppx * w), DECK_Y - 2, bz + Math.round(ppz * w), "#463524", "matte");
    }
  }
  for (let i = 2; i <= jlen - 6; i += 6) {
    const bx = Math.round(JX0 + jux * i) + Math.round(ppx * 1.4);
    const bz = Math.round(JZ0 + juz * i) + Math.round(ppz * 1.4);
    for (let y = DECK_Y + 1; y <= DECK_Y + 2; y++) v.set(bx, y, bz, "#5a452d", "matte");
  }
  {
    const bx = Math.round(JX0 + jux * (jlen - 2)) + Math.round(ppx * 2);
    const bz = Math.round(JZ0 + juz * (jlen - 2)) + Math.round(ppz * 2);
    for (let y = DECK_Y + 1; y <= DECK_Y + 3; y++) v.set(bx, y, bz, "#463524", "matte");
    v.set(bx, DECK_Y + 4, bz, "#6b5237", "matte");
  }

  // shore crates & barrel
  v.box(-12, 4, 6, -11, 5, 7, WOOD, "matte");
  v.box(-12, 5, 6, -11, 5, 7, WOOD_L, "matte");
  v.box(-14, 4, 12, -13, 5, 13, WOOD_D, "matte");
  v.cylinder(-11, 4, 9, 1.1, 3, WOOD_D, "matte");
  v.cylinder(-11, 4, 9, 1.35, 1, "#3f3a32", "matte");

  // rowboat
  {
    const bx = -39, bz = 24;
    for (let i = -3; i <= 3; i++) {
      const w = Math.round(1.5 - Math.abs(i) * 0.35);
      for (let j = -w; j <= w; j++) {
        v.set(bx + i, 1, bz + j, WOOD_D, "matte");
        v.set(bx + i, 2, bz + j, WOOD, "matte");
        if (Math.abs(i) === 3 || Math.abs(j) === w) v.set(bx + i, 3, bz + j, WOOD_L, "matte");
      }
    }
    v.set(bx, 2, bz, "#8a7358", "matte");
    v.set(bx + 1, 2, bz, "#8a7358", "matte");
  }

  // ================= PATH =================
  const poly = [[17, 13], [13, 15], [9, 11], [5, 7], [3, 5]];
  for (let s = 0; s < poly.length - 1; s++) {
    const a = poly[s], b = poly[s + 1];
    const n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = Math.round(lerp(a[0], b[0], t)), z = Math.round(lerp(a[1], b[1], t));
      const g = Math.floor(groundAt(x, z));
      if (g < 1) continue;
      const nv = hash3(x, 21, z);
      v.set(x, g, z, nv > 0.6 ? "#c3b394" : (nv > 0.25 ? "#b0a086" : "#9c8e77"), "matte");
      if (nv > 0.86) v.set(x + 1, g, z, "#8a8171", "matte");
    }
  }

  // ================= PLATEAU DRESSING =================
  for (let a = 3.5; a < 5.9; a += 0.05) {
    const rr = coastRadius(a) * 0.84;
    const x = Math.round(CCX + rr * Math.cos(a));
    const z = Math.round(CCZ + rr * Math.sin(a));
    if (Math.hypot(x - 16, z - 8) < 9 || Math.hypot(x - TX, z - TZ) < 11) continue;
    const g = Math.floor(groundAt(x, z));
    if (g < 18) continue;
    const n = hash3(x, 31, z);
    if (n > 0.88) continue;
    v.set(x, g, z, n > 0.45 ? "#7f7869" : "#6b6459", "matte");
    if (n < 0.62) v.set(x, g + 1, z, n > 0.3 ? "#8a8171" : "#736c60", "matte");
  }
  let planted = 0;
  for (let i = 0; i < 600 && planted < 52; i++) {
    const x = -22 + Math.floor(hash3(i, 1.7, 2.3) * 50);
    const z = -24 + Math.floor(hash3(i, 3.1, 4.9) * 46);
    const g = Math.floor(groundAt(x, z));
    if (g < 20) continue;
    if (x > 9 && x < 27 && z > 2 && z < 17) continue;
    if (Math.hypot(x - TX, z - TZ) < 11) continue;
    if (hash3(x, g, z) > 0.55) continue;
    planted++;
    const gc = GRASS[Math.floor(hash3(x, 2, z) * 4)];
    v.set(x, g + 1, z, gc, "matte");
    if (hash3(x, 6, z) > 0.55) v.set(x, g + 2, z, GRASS[0], "matte");
    if (hash3(x, 8, z) > 0.82) v.set(x, g + 1, z, hash3(x, 9, z) > 0.5 ? "#d8534f" : "#e8cf55", "matte");
  }
  for (let i = 0; i < 14; i++) {
    const x = -20 + Math.floor(hash3(i, 12.1, 5.5) * 44);
    const z = -22 + Math.floor(hash3(i, 14.3, 7.7) * 44);
    const g = Math.floor(groundAt(x, z));
    if (g < 20) continue;
    if (x > 9 && x < 27 && z > 2 && z < 17) continue;
    if (Math.hypot(x - TX, z - TZ) < 11) continue;
    v.sphere(x, g + 1, z, 1.1, hash3(x, 3, z) > 0.5 ? "#6b6459" : "#5d5850", "matte");
  }
}
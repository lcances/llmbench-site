function build(v) {
  /* ================= utils ================= */
  const fr = (n) => n - Math.floor(n);
  const h2 = (x, z, s) => fr(Math.sin(x * 127.1 + z * 311.7 + (s || 0) * 74.7) * 43758.5453);
  const cl = (a, lo, hi) => (a < lo ? lo : a > hi ? hi : a);
  const lp = (a, b, t) => a + (b - a) * t;
  const rgbOf = (s) => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
  const toHex = (a) => "#" + a.map((n) => cl(Math.round(n), 0, 255).toString(16).padStart(2, "0")).join("");
  const mix = (a, b, t) => { const A = rgbOf(a), B = rgbOf(b); return toHex([lp(A[0], B[0], t), lp(A[1], B[1], t), lp(A[2], B[2], t)]); };

  const P = {
    deep: "#0e4763", mid: "#1a6f8c", shal: "#3aa8ac", abyss: "#07202e",
    foam: "#f1f9fa", foam2: "#cfe6ea",
    wet: "#232a30", dark: "#333a41", mid2: "#4a5158", lite: "#63615a", warm: "#7e7466",
    stone: "#7f7d75", stoneD: "#5b5953", slab: "#8f8c82",
    grass: "#4c7a37", grass2: "#609040", grass3: "#3b6830", dry: "#8b9b4d",
    red: "#c2382a", redD: "#8e2418", white: "#f4eee2", whiteS: "#e4ddcd",
    wood: "#6d5339", woodD: "#483526", woodL: "#8b6d4a",
    slate: "#38404a", slateD: "#272d35",
    metal: "#3d434c", metalD: "#282c33", brass: "#b8912f", gold: "#e6bb4c",
    glass: "#bcdcea", warmGlass: "#ffcd6e", beacon: "#ffcf63", beaconH: "#fff7d6",
  };

  /* ================= terrain field ================= */
  const LIM = 62, N = LIM * 2 + 1;
  const HI = (x, z) => (x + LIM) * N + (z + LIM);
  const heights = new Int16Array(N * N);
  const H = (x, z) => (x < -LIM || x > LIM || z < -LIM || z > LIM) ? 0 : heights[HI(x, z)];

  const rocks = [
    { cx: 2, cz: 0, rx: 20, rz: 15, h: 19 },
    { cx: -14, cz: -5, rx: 5.5, rz: 5.5, h: 26 },
    { cx: 8, cz: -10, rx: 6, rz: 4.5, h: 22 },
    { cx: -12, cz: 8, rx: 5, rz: 4.5, h: 11 },
    { cx: 16, cz: 3, rx: 6, rz: 6, h: 13 },
    { cx: 9, cz: 13, rx: 8, rz: 6, h: 7 },
    { cx: -29, cz: -12, rx: 5, rz: 4.5, h: 14 },
    { cx: 29, cz: 17, rx: 4, rz: 3.5, h: 3 },
  ];

  const rawRock = (x, z) => {
    let best = 0;
    for (const m of rocks) {
      const dx = (x - m.cx) / m.rx, dz = (z - m.cz) / m.rz;
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d >= 1) continue;
      const hh = m.h * cl((1 - d) / 0.3, 0, 1);
      if (hh > best) best = hh;
    }
    return best;
  };

  for (let z = -LIM; z <= LIM; z++) {
    for (let x = -LIM; x <= LIM; x++) {
      const r = rawRock(x, z);
      if (r <= 0) continue;
      let h = r + (h2(x, z, 1) - 0.5) * 3.0 * cl(r / 7, 0, 1);
      const t = h2(x >> 1, z >> 1, 7);
      if (t > 0.8) h += 1.5; else if (t < 0.12) h -= 1.7;
      if (h2(x, z, 21) < 0.05 && r > 4 && r < 20) h = Math.max(1, h - 5);
      heights[HI(x, z)] = cl(Math.round(h), 1, 40);
    }
  }

  /* distance from land (for shallow water tint) */
  const dist = new Uint8Array(N * N);
  for (let i = 0; i < N * N; i++) dist[i] = heights[i] > 0 ? 0 : 200;
  const Dget = (x, z) => (x < -LIM || x > LIM || z < -LIM || z > LIM) ? 200 : dist[HI(x, z)];
  for (let p = 0; p < 5; p++) {
    const src = dist.slice();
    for (let z = -LIM; z <= LIM; z++) for (let x = -LIM; x <= LIM; x++) {
      if (src[HI(x, z)] === 0) continue;
      let m = 200;
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
        const c = Dget(x + dx, z + dz) === 200 ? 200 : src[HI(x + dx, z + dz)];
        if (c < m) m = c;
      }
      if (m < 200) dist[HI(x, z)] = m + 1;
    }
  }
  const D = (x, z) => cl(Dget(x, z), 0, 6);

  /* ================= ocean ================= */
  for (let z = -LIM; z <= LIM; z++) {
    for (let x = -LIM; x <= LIM; x++) {
      if (heights[HI(x, z)] > 0) continue;
      const d = D(x, z);
      const sh = cl((5 - d) / 5, 0, 1);
      let c = mix(P.deep, P.shal, sh * sh);
      const w = Math.sin(x * 0.28 + z * 0.19) * 0.5 + 0.5;
      c = mix(c, P.mid, w * 0.4);
      v.set(x, 0, z, c, "glass");
      v.set(x, -1, z, mix(c, P.deep, 0.5), "glass");
      v.set(x, -2, z, mix(c, P.abyss, 0.65), "glass");
      const f = h2(x, z, 5);
      if (d <= 1 && f > 0.42) {
        v.set(x, 0, z, P.foam, "matte");
        v.set(x, 1, z, mix(P.foam, P.foam2, h2(x, z, 9)), "matte");
        if (d <= 1 && f > 0.82) v.set(x, 2, z, P.foam2, "matte");
      } else if (d <= 2 && f > 0.9) {
        v.set(x, 0, z, P.foam2, "matte");
        v.set(x, 1, z, P.foam, "matte");
      } else if (d >= 2) {
        const band = Math.sin(z * 0.62 + Math.sin(x * 0.16) * 1.6);
        if (band > 0.9 && h2(x, z, 3) > 0.5) v.set(x, 0, z, mix(P.foam, P.foam2, h2(x, z, 13)), "matte");
      }
    }
  }

  /* ================= cliff rock ================= */
  const rockCol = (x, y, z, h) => {
    const basalt = h2((x / 3) | 0, (z / 3) | 0, 11) > 0.66;
    let c;
    if (y <= 2) c = P.wet;
    else if (y <= 5) c = mix(P.wet, P.dark, (y - 2) / 3);
    else c = basalt ? P.dark : P.mid2;
    if (y >= 13) c = basalt ? mix(P.dark, P.mid2, cl((y - 13) / 10, 0, 1)) : mix(P.mid2, P.lite, cl((y - 13) / 9, 0, 1));
    const r = h2(x * 1.7, y * 3.1 + z, 31);
    if (r > 0.94) c = mix(c, "#171b1f", 0.75);
    if (r < 0.04) c = mix(c, P.warm, 0.8);
    if (h2((x / 2) | 0, (z / 2) | 0, 41) > 0.93 && y > 2) c = mix(c, "#1d2126", 0.4);
    return c;
  };

  for (let z = -LIM; z <= LIM; z++) {
    for (let x = -LIM; x <= LIM; x++) {
      const h = heights[HI(x, z)];
      if (h <= 0) continue;
      for (let y = 1; y <= h; y++) v.set(x, y, z, rockCol(x, y, z, h), "matte");
      const steep = Math.max(Math.abs(h - H(x + 1, z)), Math.abs(h - H(x - 1, z)), Math.abs(h - H(x, z + 1)), Math.abs(h - H(x, z - 1)));
      if (h >= 4) {
        const g = h2(x, z, 17);
        if (steep <= 1 && g > 0.2) {
          v.set(x, h, z, g > 0.75 ? P.grass2 : g > 0.45 ? P.grass : P.grass3, "matte");
          if (g > 0.94) v.set(x, h + 1, z, P.dry, "matte");
          else if (g > 0.985) v.set(x, h + 1, z, g > 0.995 ? "#d8c85c" : "#c0596a", "matte");
        }
      }
    }
  }

  /* ================= flattened ground ================= */
  const LVL = 19;
  const flattenRect = (x0, x1, z0, z1, lvl, top) => {
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
      const h = H(x, z);
      if (h > lvl) { for (let y = lvl + 1; y <= h + 2; y++) v.clear(x, y, z); }
      else if (h < lvl) { for (let y = Math.max(1, h - 1); y <= lvl; y++) v.set(x, y, z, rockCol(x, y, z, h), "matte"); }
      v.set(x, lvl, z, top(x, z), "matte");
    }
  };

  const LX = -3, LZ = 1, PLAZA = 9;
  const grassTop = (x, z) => { const g = h2(x, z, 55); return g > 0.7 ? P.grass2 : g > 0.35 ? P.grass : P.grass3; };
  for (let dz = -PLAZA; dz <= PLAZA; dz++) for (let dx = -PLAZA; dx <= PLAZA; dx++) {
    const d = Math.hypot(dx, dz);
    if (d > PLAZA) continue;
    const x = LX + dx, z = LZ + dz, h = H(x, z);
    if (h > LVL) { for (let y = LVL + 1; y <= h + 2; y++) v.clear(x, y, z); }
    else if (h < LVL) { for (let y = Math.max(1, h - 1); y <= LVL; y++) v.set(x, y, z, rockCol(x, y, z, h), "matte"); }
    const s = h2(x, z, 61);
    v.set(x, LVL, z, d < 8.2 ? mix(P.slab, P.stoneD, s * 0.5) : grassTop(x, z), "matte");
  }
  flattenRect(4, 6, -1, 2, LVL, (x, z) => mix(P.slab, P.stone, h2(x, z, 63) * 0.6));
  flattenRect(7, 15, -5, 2, LVL, (x, z) => (z === 2 ? mix(P.slab, P.stoneD, h2(x, z, 65) * 0.5) : grassTop(x, z)));

  const SHORE = 7;
  flattenRect(6, 12, 11, 17, SHORE, (x, z) => { const s = h2(x, z, 71); return s > 0.6 ? "#8d8779" : s > 0.3 ? "#7a7466" : "#6a6558"; });

  /* ================= lighthouse ================= */
  const TB = LVL + 1;
  const bodyR = (y) => 5.7 - 2.0 * Math.pow(cl((y - TB - 2) / 23, 0, 1), 0.8);
  const discFill = (cx, cz, y, r, col, mat, shell) => {
    const ri = Math.ceil(r);
    for (let dz = -ri; dz <= ri; dz++) for (let dx = -ri; dx <= ri; dx++) {
      const d = Math.hypot(dx, dz);
      if (d > r) continue;
      if (shell && d < r - 1.15) continue;
      v.set(cx + dx, y, cz + dz, col, mat);
    }
  };

  for (let y = TB; y <= TB + 1; y++) discFill(LX, LZ, y, 6.4, y === TB ? P.stoneD : P.stone, "matte", false);
  for (let y = TB + 2; y <= TB + 25; y++) {
    const b = Math.floor((y - TB - 2) / 4) % 2;
    const r = bodyR(y);
    const base = b === 0 ? P.white : P.red;
    discFill(LX, LZ, y, r, (x, z) => base, "matte", false);
  }
  /* stripe colouring pass (per-voxel tint) */
  for (let y = TB + 2; y <= TB + 25; y++) {
    const b = Math.floor((y - TB - 2) / 4) % 2;
    const r = bodyR(y);
    for (let dz = -6; dz <= 6; dz++) for (let dx = -6; dx <= 6; dx++) {
      if (Math.hypot(dx, dz) > r) continue;
      const n = h2(LX + dx, LZ + dz + y * 7, 81);
      let c = b === 0 ? mix(P.white, P.whiteS, n * 0.5) : mix(P.red, P.redD, n * 0.45);
      v.set(LX + dx, y, LZ + dz, c, "matte");
    }
  }

  /* doorway (recessed, facing camera) */
  for (let y = TB; y <= TB + 5; y++) for (let x = LX - 1; x <= LX + 1; x++) for (let z = LZ + 2; z <= LZ + 9; z++) v.clear(x, y, z);
  for (let y = TB; y <= TB + 4; y++) v.set(LX, y, LZ + 4, y === TB + 4 ? P.woodD : P.wood, "matte");
  v.set(LX, TB + 5, LZ + 4, P.stoneD, "matte");
  for (const x of [LX - 1, LX + 1]) for (let y = TB; y <= TB + 4; y++) v.set(x, y, LZ + 4, P.stoneD, "matte");
  for (let x = LX - 2; x <= LX + 2; x++) v.set(x, TB + 6, LZ + 5, P.stoneD, "matte");
  for (let x = LX - 1; x <= LX + 1; x++) for (let z = LZ + 6; z <= LZ + 8; z++) v.set(x, LVL, z, P.slab, "matte");
  for (let x = LX - 1; x <= LX + 1; x++) v.set(x, LVL + 1, LZ + 6, P.stone, "matte");

  /* tower windows */
  const tWin = (y, ang) => {
    const r = bodyR(y) + 0.15;
    const wx = Math.round(LX + Math.cos(ang) * r), wz = Math.round(LZ + Math.sin(ang) * r);
    const ix = Math.round(LX + Math.cos(ang) * (r - 1.6)), iz = Math.round(LZ + Math.sin(ang) * (r - 1.6));
    v.clear(ix, y, iz); v.clear(ix, y + 1, iz);
    v.set(wx, y, wz, P.glass, "glass");
    v.set(wx, y + 1, wz, mix(P.glass, "#7fa8bd", 0.4), "glass");
    v.set(wx, y - 1, wz, P.stoneD, "matte");
    v.set(wx, y + 2, wz, P.stoneD, "matte");
  };
  tWin(TB + 7, Math.PI / 2); tWin(TB + 13, 0); tWin(TB + 18, Math.PI); tWin(TB + 21, Math.PI / 2);
  tWin(TB + 10, -Math.PI / 2); tWin(TB + 16, -Math.PI / 2);

  /* gallery */
  const GY = TB + 26;
  for (let dz = -6; dz <= 6; dz++) for (let dx = -6; dx <= 6; dx++) {
    const d = Math.hypot(dx, dz);
    if (d <= 5.9) v.set(LX + dx, GY, LZ + dz, mix(P.metal, P.metalD, h2(LX + dx, LZ + dz, 91) * 0.6), "matte");
    if (d <= 5.0 && d > 4.2 && (Math.round(Math.atan2(dz, dx) / (Math.PI / 8)) % 2 === 0)) v.set(LX + dx, GY - 1, LZ + dz, P.stoneD, "matte");
  }
  for (let a = 0; a < 24; a++) {
    const ang = (a / 24) * Math.PI * 2;
    const px = Math.round(LX + Math.cos(ang) * 5.5), pz = Math.round(LZ + Math.sin(ang) * 5.5);
    for (let y = GY + 1; y <= GY + 3; y++) v.set(px, y, pz, P.metalD, "metal");
    if (a % 2 === 0) for (let y = GY + 1; y <= GY + 2; y++) v.set(Math.round(LX + Math.cos(ang) * 4.6), y, Math.round(LZ + Math.sin(ang) * 4.6), P.metal, "metal");
  }
  for (let a = 0; a < 48; a++) {
    const ang = (a / 48) * Math.PI * 2;
    v.set(Math.round(LX + Math.cos(ang) * 5.5), GY + 3, Math.round(LZ + Math.sin(ang) * 5.5), P.metalD, "metal");
  }
  v.set(LX, GY + 1, LZ + 4, P.metalD, "metal");

  /* lantern room */
  const LY0 = GY + 4, LY1 = GY + 8;
  discFill(LX, LZ, LY0, 3.9, P.metalD, "metal", false);
  for (let y = LY0 + 1; y <= LY1; y++) discFill(LX, LZ, y, 3.5, mix(P.glass, "#dff0f7", h2(y, 3, 95) * 0.4), "glass", true);
  for (let a = 0; a < 8; a++) {
    const ang = (a / 8) * Math.PI * 2;
    const px = Math.round(LX + Math.cos(ang) * 3.4), pz = Math.round(LZ + Math.sin(ang) * 3.4);
    for (let y = LY0 + 1; y <= LY1; y++) v.set(px, y, pz, P.metalD, "metal");
  }
  discFill(LX, LZ, LY1, 3.8, P.metalD, "metal", true);
  discFill(LX, LZ, LY0 + 1, 2.6, P.brass, "metal", false);
  v.sphere(LX, LY0 + 2, LZ, 1.1, P.beaconH, "emissive");
  v.sphere(LX, LY0 + 2, LZ, 1.8, P.beacon, "emissive");
  discFill(LX, LZ, LY0 + 3, 2.4, P.brass, "metal", true);

  /* cap + finial */
  for (let i = 0; i < 5; i++) {
    const r = 4.4 - i * 0.95;
    discFill(LX, LZ, LY1 + 1 + i, r, mix(P.metalD, P.slate, i / 6), "metal", false);
  }
  v.sphere(LX, LY1 + 6, LZ, 0.9, P.gold, "metal");
  v.line(LX, LY1 + 6, LZ, LX, LY1 + 9, LZ, P.metalD, "metal");
  v.line(LX - 1, LY1 + 8, LZ, LX + 1, LY1 + 8, LZ, P.gold, "metal");

  /* ================= keeper's cottage ================= */
  const CX0 = 8, CX1 = 14, CZ0 = -4, CZ1 = 1, CY0 = 20, CY1 = 24;
  const roofY = (z) => 28 - Math.round(Math.abs(z + 1.5));
  for (let y = CY0; y <= CY1; y++) for (let z = CZ0; z <= CZ1; z++) for (let x = CX0; x <= CX1; x++) {
    const n = h2(x * 1.3, z * 1.7 + y, 101);
    let c = y === CY0 ? P.stoneD : mix(P.stone, P.stoneD, n * 0.6);
    if (n > 0.94) c = mix(c, P.warm, 0.5);
    v.set(x, y, z, c, "matte");
  }
  for (const [px, pz] of [[CX0, CZ0], [CX0, CZ1], [CX1, CZ0], [CX1, CZ1], [11, CZ0], [11, CZ1]])
    for (let y = CY0; y <= CY1; y++) v.set(px, y, pz, P.woodD, "matte");
  for (let x = CX0; x <= CX1; x++) { v.set(x, CY1, CZ0, P.woodD, "matte"); v.set(x, CY1, CZ1, P.woodD, "matte"); }
  for (let z = CZ0; z <= CZ1; z++) { v.set(CX0, CY1, z, P.woodD, "matte"); v.set(CX1, CY1, z, P.woodD, "matte"); }

  for (let x = CX0 - 1; x <= CX1 + 1; x++) for (let z = CZ0 - 1; z <= CZ1 + 1; z++) {
    const ry = roofY(z), gable = (x === CX0 || x === CX1);
    for (let y = 25; y <= ry; y++) {
      const n = h2(x * 2.1, z * 1.1 + y, 111);
      v.set(x, y, z, y === ry ? mix(P.slate, P.slateD, n * 0.7) : (gable ? P.whiteS : P.woodD), "matte");
    }
  }
  /* chimney */
  for (let y = CY0; y <= 28; y++) for (let z = -3; z <= -2; z++) for (let x = 12; x <= 13; x++) v.set(x, y, z, mix(P.stoneD, P.slateD, h2(x, z + y, 121) * 0.6), "matte");
  for (let z = -3; z <= -2; z++) for (let x = 12; x <= 13; x++) v.set(x, 29, z, P.slateD, "matte");
  v.set(12, 28, -2, "#15181b", "matte");
  const smoke = [[13, 31, -2], [14, 32, -2], [14, 33, -3], [15, 34, -3], [16, 35, -4]];
  smoke.forEach((s, i) => v.set(s[0], s[1], s[2], mix("#b9bfc4", P.foam2, i / 6), "matte"));

  /* cottage door + lit windows */
  for (let y = CY0; y <= CY0 + 3; y++) v.set(11, y, CZ1, P.wood, "matte");
  for (let y = CY0; y <= CY0 + 4; y++) { v.set(10, y, CZ1, P.woodD, "matte"); v.set(12, y, CZ1, P.woodD, "matte"); }
  v.set(11, CY0 + 4, CZ1, P.woodD, "matte");
  const cWin = (x, y, z, axis) => {
    v.set(x, y, z, P.warmGlass, "glass");
    v.set(x, y + 1, z, P.warmGlass, "glass");
    if (axis === "z") { v.set(x - 1, y, z, P.woodD, "matte"); v.set(x + 1, y, z, P.woodD, "matte"); v.set(x, y + 2, z, P.woodD, "matte"); }
    else { v.set(x, y, z - 1, P.woodD, "matte"); v.set(x, y, z + 1, P.woodD, "matte"); v.set(x, y + 2, z, P.woodD, "matte"); }
  };
  cWin(9, CY0 + 1, CZ1, "z"); cWin(13, CY0 + 1, CZ1, "z"); cWin(CX1, CY0 + 1, -1, "x"); cWin(CX0, CY0 + 1, -2, "x");
  for (let x = 10; x <= 12; x++) v.set(x, LVL, 2, P.slab, "matte");

  /* props */
  for (let y = CY0; y <= CY0 + 1; y++) for (let z = 1; z <= 2; z++) for (let x = 14; x <= 15; x++) v.set(x, y, z, mix(P.wood, P.woodL, h2(x, z, 131)), "matte");
  for (let y = CY0; y <= CY0 + 1; y++) for (let z = -4; z <= -3; z++) for (let x = 14; x <= 15; x++) v.set(x, y, z, mix(P.woodD, P.wood, h2(x, z + y, 133)), "matte");
  for (let x = 15; x <= 15; x++) for (let z = -5; z <= 2; z++) if (h2(x, z, 137) > 0.35) v.set(x, CY0, z, P.stoneD, "matte");

  /* ================= jetty, stairs, boathouse ================= */
  const planks = [P.wood, P.woodL, "#5e4934", "#7d6247"];
  for (let z = 19; z <= 34; z++) for (let x = 6; x <= 11; x++) v.set(x, 3, z, mix(planks[(z + (x % 2)) % 4], "#3a2c1f", h2(x, z, 141) * 0.35), "matte");
  for (const z of [19, 22, 25, 28, 31, 34]) for (const x of [6, 11]) {
    for (let y = -2; y <= 2; y++) v.set(x, y, z, mix(P.woodD, "#2f2a22", cl((y + 2) / 8, 0, 1)), "matte");
    if (z === 19 || z === 34) for (let y = 4; y <= 6; y++) v.set(x, y, z, P.woodD, "matte");
  }
  for (let x = 6; x <= 11; x++) v.set(x, 3, 34, P.woodD, "matte");
  for (let x = 8; x <= 10; x++) { for (let y = -1; y <= 5; y++) v.set(x, y, 18, y >= 4 ? P.wood : mix(P.woodD, "#2f2a22", 0.4), "matte"); }
  for (let x = 8; x <= 10; x++) v.set(x, 6, 17, P.wood, "matte");

  for (let y = 8; y <= 10; y++) for (let z = 11; z <= 13; z++) for (let x = 10; x <= 12; x++) v.set(x, y, z, mix(P.wood, P.woodD, h2(x, z + y, 151) * 0.6), "matte");
  for (let z = 10; z <= 14; z++) for (let x = 9; x <= 13; x++) v.set(x, 11, z, mix(P.slate, P.slateD, h2(x, z, 153) * 0.7), "matte");
  for (let y = 8; y <= 9; y++) v.set(11, y, 13, P.woodD, "matte");
  v.set(12, 9, 13, P.warmGlass, "glass");

  /* gulls */
  const gull = (x, y, z) => { v.set(x, y, z, "#eef2f4", "matte"); v.set(x - 1, y + 1, z, "#eef2f4", "matte"); v.set(x + 1, y + 1, z, "#dfe5e8", "matte"); };
  gull(14, 40, 14); gull(-18, 46, 8); gull(24, 37, -6);
}
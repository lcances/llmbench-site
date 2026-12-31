function build(v) {
  /* ============================ palette ============================ */
  const SNOW = "#f3f7fc", SNOW_HI = "#ffffff", SNOW_LO = "#dbe6f3", SNOW_SH = "#c3d4e6";
  const ROCK = "#6d6a68", ROCK_D = "#54514f", ROCK_L = "#84807c", SOIL = "#4b4440";
  const STONE = "#7b7367", STONE_D = "#5d564e", STONE_L = "#948b7d";
  const TIM = "#43301f", TIM_D = "#2a1d12", TIM_L = "#5b4431";
  const WOOD = "#8a5c34", WOOD_D = "#6a4425", WOOD_L = "#a97d4c";
  const CREAM = "#f0dcaf", CREAM2 = "#e3c893", CREAM3 = "#d1b282";
  const SH = "#393037", SH_D = "#292128", SH_L = "#4a3d46";
  const GLOW = "#ffc96f", GLOW_HI = "#ffe4ae", GLOW_D = "#e0a053";
  const SHUT = "#3c5a46", SHUT_D = "#2a4233";
  const GREEN = "#2a4932", GREEN_D = "#1b3324", GREEN_L = "#3c6142";
  const RED = "#b2342b", RED_L = "#cf5140";
  const ICICLE = "#cfe7f4", SMOKE = "#c3cad2", SMOKE_L = "#dfe5ec";
  const LOG1 = "#5f4630", LOG2 = "#71563b", LOG3 = "#7f6449", LOG_END = "#a5825c";

  /* ============================ terrain ============================ */
  const GR = 44;
  const pad = (x, z) =>
    (Math.abs(x) < 21 && Math.abs(z) < 18) ||
    (Math.abs(x) < 9 && z >= 18 && z <= 27);

  function gTop(x, z) {
    if (pad(x, z)) return 0;
    const d = Math.hypot(x, z);
    if (d > GR) return -999;
    let b = Math.sin(x * 0.23) * 1.1 + Math.cos(z * 0.19) * 1.1 +
            Math.sin((x + z) * 0.09) * 1.3 + Math.cos((x - z) * 0.12) * 0.7;
    let h = Math.round(b * 0.5);
    if (h > 3) h = 3;
    if (h < -1) h = -1;
    if (d > GR - 7) h -= 1;
    if (d > GR - 3) h -= 1;
    return h;
  }
  const gH = (x, z) => { const h = gTop(x, z); return h < -100 ? 0 : h; };

  for (let x = -GR; x <= GR; x++) {
    for (let z = -GR; z <= GR; z++) {
      const h = gTop(x, z);
      if (h < -100) continue;
      const d = Math.hypot(x, z);
      const sheltered = Math.abs(x) < 27 && Math.abs(z) < 25;
      for (let y = h; y >= h - 1; y--) {
        const r = Math.random();
        let col = r < 0.15 ? SNOW_LO : (r < 0.23 ? SNOW_HI : SNOW);
        if (sheltered && y === h && r < 0.45) col = SNOW_SH;
        v.set(x, y, z, col, "matte");
      }
      for (let y = h - 2; y >= -4; y--) {
        const r = Math.random();
        let col = r < 0.34 ? ROCK : (r < 0.62 ? ROCK_D : (r < 0.85 ? ROCK_L : SOIL));
        if (y <= -3) col = r < 0.5 ? ROCK_D : SOIL;
        if (d > GR - 6 && y > -3) col = r < 0.5 ? ROCK : STONE_D;
        v.set(x, y, z, col, "matte");
      }
    }
  }

  /* snow bumps */
  for (let i = 0; i < 230; i++) {
    const a = Math.random() * Math.PI * 2;
    const rr = 8 + Math.random() * 34;
    const cx = Math.round(Math.cos(a) * rr), cz = Math.round(Math.sin(a) * rr);
    if (pad(cx, cz)) continue;
    if (Math.abs(cx) < 5 && cz > 17 && cz < 39) continue;
    const gy = gTop(cx, cz);
    if (gy < -100) continue;
    const r = 1 + ((Math.random() * 2) | 0);
    for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
      if (dx * dx + dz * dz > r * r + r) continue;
      const hh = Math.random() < 0.3 ? 2 : 1;
      for (let k = 0; k <= hh; k++)
        v.set(cx + dx, gy + k, cz + dz, Math.random() < 0.16 ? SNOW_LO : SNOW, "matte");
    }
  }

  /* ============================ roof math ============================ */
  const RIDGE = 44, EAVE = 22, RUN = 17;
  const roofY = (az) => Math.round(RIDGE - (RIDGE - EAVE) * az / RUN);
  const XW = 16, ZW = 12;

  /* ============================ stone foundation ============================ */
  function stoneSet(x, y, z) {
    const r = Math.random();
    v.set(x, y, z, r < 0.3 ? STONE_D : (r < 0.66 ? STONE : STONE_L), "matte");
  }
  for (let x = -20; x <= 20; x++) for (let z = -16; z <= 16; z++)
    for (let y = 0; y <= 1; y++) stoneSet(x, y, z);
  for (let x = -18; x <= 18; x++) for (let z = -14; z <= 14; z++) stoneSet(x, 2, z);
  for (let x = -16; x <= 16; x++) for (let z = -12; z <= 12; z++) stoneSet(x, 3, z);
  /* snow fringe on the ledges */
  for (const s of [1, -1]) {
    for (let x = -20; x <= 20; x++) {
      if (s > 0 && Math.abs(x) < 8) continue;
      if (Math.random() < 0.55) v.set(x, 2, s * 16, Math.random() < 0.2 ? SNOW_HI : SNOW, "matte");
      if (Math.random() < 0.45) v.set(x, 3, s * 14, SNOW, "matte");
    }
    for (let z = -14; z <= 14; z++) {
      if (Math.random() < 0.55) v.set(s * 20, 2, z, SNOW, "matte");
      if (Math.random() < 0.45) v.set(s * 18, 3, z, SNOW, "matte");
    }
  }

  /* front wooden steps */
  v.box(-7, 0, 17, 7, 1, 18, WOOD_D, "matte");
  v.box(-7, 0, 15, 7, 2, 16, WOOD, "matte");
  v.box(-7, 0, 13, 7, 3, 14, WOOD_D, "matte");
  v.box(-8, 0, 13, -8, 3, 18, TIM, "matte");
  v.box(8, 0, 13, 8, 3, 18, TIM, "matte");
  for (const z of [14, 16, 18]) for (let x = -6; x <= 6; x++)
    if (Math.random() < 0.42) v.set(x, (z === 14 ? 4 : z === 16 ? 3 : 2), z, SNOW, "matte");
  v.set(-8, 4, 13, SNOW, "matte"); v.set(8, 4, 13, SNOW, "matte");

  /* ============================ walls ============================ */
  function wallCol(y) {
    if (y <= 6) {
      const r = Math.random();
      if (y === 6 && r < 0.25) return STONE_L;
      return r < 0.3 ? STONE_D : (r < 0.64 ? STONE : STONE_L);
    }
    if (y === 7 || y === 13 || y === 21 || y === 25) return y === 25 ? TIM_L : TIM;
    const p = Math.random();
    if (p < 0.10) return CREAM3;
    if (p < 0.36) return CREAM2;
    return CREAM;
  }
  for (const s of [1, -1]) {
    for (let x = -XW; x <= XW; x++) for (let y = 4; y <= 25; y++) {
      v.set(x, y, s * ZW, wallCol(y), "matte");
      v.set(x, y, s * (ZW - 1), wallCol(y), "matte");
    }
  }
  for (const s of [1, -1]) {
    for (let z = -ZW; z <= ZW; z++) {
      const top = roofY(Math.abs(z)) - 2;
      for (let y = 4; y <= top; y++) {
        v.set(s * XW, y, z, y === top ? TIM : wallCol(y), "matte");
        v.set(s * (XW - 1), y, z, wallCol(y), "matte");
      }
    }
  }

  /* corner log framing with notched protruding ends */
  for (const sx of [1, -1]) for (const sz of [1, -1]) {
    for (let y = 4; y <= 21; y++) {
      v.set(sx * XW, y, sz * ZW, y % 2 ? TIM : TIM_D, "matte");
      v.set(sx * (XW - 1), y, sz * (ZW - 1), TIM_L, "matte");
      if (y >= 7) {
        if (y % 2 === 0) { v.set(sx * XW, y, sz * (ZW + 1), TIM, "matte"); if (Math.random() < 0.5) v.set(sx * XW, y + 1, sz * (ZW + 1), SNOW, "matte"); }
        else { v.set(sx * (XW + 1), y, sz * ZW, TIM, "matte"); if (Math.random() < 0.5) v.set(sx * (XW + 1), y + 1, sz * ZW, SNOW, "matte"); }
      }
    }
  }

  /* ============================ windows / doors ============================ */
  function winZ(x0, x1, y0, y1, z, dir, o) {
    o = o || {};
    const zo = z, zi = z - dir;
    const mx = (x0 + x1) >> 1, my = (y0 + y1) >> 1;
    const mull = (x1 - x0) >= 4 && (y1 - y0) >= 4;
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
      const frame = x === x0 || x === x1 || y === y0 || y === y1;
      if (frame) { v.set(x, y, zo, TIM, "matte"); v.set(x, y, zi, TIM_D, "matte"); continue; }
      if (mull && (x === mx || y === my)) { v.set(x, y, zo, TIM_D, "matte"); v.set(x, y, zi, TIM_D, "matte"); continue; }
      const r = Math.random();
      v.set(x, y, zo, r < 0.16 ? GLOW_HI : (r < 0.82 ? GLOW : GLOW_D), "emissive");
      v.set(x, y, zi, GLOW_D, "emissive");
    }
    if (o.sill !== false) {
      const ys = y0 - 1;
      for (let x = x0 - 1; x <= x1 + 1; x++) {
        v.set(x, ys, zo, WOOD_D, "matte"); v.set(x, ys, z, WOOD_D, "matte");
        if (Math.random() < 0.88) v.set(x, ys + 1, z + dir, Math.random() < 0.22 ? SNOW_HI : SNOW, "matte");
      }
    }
    for (let x = x0 - 1; x <= x1 + 1; x++) v.set(x, y1 + 1, zo, TIM, "matte");
    if (o.shutters) for (const sx of [x0 - 2, x1 + 2]) for (let y = y0; y <= y1; y++) {
      const r = Math.random();
      v.set(sx, y, z + dir, r < 0.35 ? SHUT_D : SHUT, "matte");
    }
    for (let x = x0 - 1; x <= x1 + 1; x++)
      if (Math.random() < 0.82) v.set(x, y1 + 2, z + dir, SNOW, "matte");
  }

  function winX(z0, z1, y0, y1, x, dir, o) {
    o = o || {};
    const xo = x, xi = x - dir;
    const mz = (z0 + z1) >> 1, my = (y0 + y1) >> 1;
    const mull = (z1 - z0) >= 4 && (y1 - y0) >= 4;
    for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) {
      const frame = z === z0 || z === z1 || y === y0 || y === y1;
      if (frame) { v.set(xo, y, z, TIM, "matte"); v.set(xi, y, z, TIM_D, "matte"); continue; }
      if (mull && (z === mz || y === my)) { v.set(xo, y, z, TIM_D, "matte"); v.set(xi, y, z, TIM_D, "matte"); continue; }
      const r = Math.random();
      v.set(xo, y, z, r < 0.16 ? GLOW_HI : (r < 0.82 ? GLOW : GLOW_D), "emissive");
      v.set(xi, y, z, GLOW_D, "emissive");
    }
    if (o.sill !== false) {
      const ys = y0 - 1;
      for (let z = z0 - 1; z <= z1 + 1; z++) {
        v.set(xo, ys, z, WOOD_D, "matte");
        if (Math.random() < 0.88) v.set(x + dir, ys + 1, z, SNOW, "matte");
      }
    }
    for (let z = z0 - 1; z <= z1 + 1; z++) v.set(xo, y1 + 1, z, TIM, "matte");
    if (o.shutters) for (const sz of [z0 - 2, z1 + 2]) for (let y = y0; y <= y1; y++)
      v.set(x + dir, y, sz, Math.random() < 0.35 ? SHUT_D : SHUT, "matte");
    for (let z = z0 - 1; z <= z1 + 1; z++)
      if (Math.random() < 0.82) v.set(x + dir, y1 + 2, z, SNOW, "matte");
  }

  /* glowing doorway */
  function doorZ(x0, x1, y0, y1, z, dir) {
    const zo = z, zi = z - dir;
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
      if (y === y1 && (x === x0 || x === x1)) continue; /* arched top */
      if (x === x0 || x === x1) { v.set(x, y, zo, TIM, "matte"); v.set(x, y, zi, TIM_D, "matte"); }
      else if (x0 !== x1 && x >> 1 === (x0 + x1) >> 1 && y < y1 - 1) { v.set(x, y, zo, TIM, "matte"); v.set(x, y, zi, TIM_D, "matte"); }
      else {
        const t = (y - y0) / (y1 - y0);
        v.set(x, y, zo, t < 0.45 ? GLOW_HI : (t < 0.75 ? GLOW : GLOW_D), "emissive");
        v.set(x, y, zi, GLOW_D, "emissive");
      }
    }
    for (let x = x0 - 3; x <= x1 + 3; x++) {
      v.set(x, y1 + 1, zo, TIM, "matte"); v.set(x, y1 + 1, zi, TIM_D, "matte");
      if (Math.random() < 0.8) v.set(x, y1 + 2, zo + dir, SNOW, "matte");
    }
  }

  /* front (+z) */
  winZ(-13, -9, 6, 10, ZW, 1, { shutters: true });
  winZ(9, 13, 6, 10, ZW, 1, { shutters: true });
  winZ(-13, -9, 16, 20, ZW, 1, { shutters: true });
  winZ(9, 13, 16, 20, ZW, 1, { shutters: true });
  winZ(-8, -6, 22, 24, ZW, 1, {});
  winZ(-1, 1, 22, 24, ZW, 1, {});
  winZ(6, 8, 22, 24, ZW, 1, {});
  doorZ(-2, 2, 4, 11, ZW, 1);
  winZ(-2, 2, 13, 18, ZW, 1, { sill: false });

  /* half-timber braces on the front facade */
  for (const s of [1, -1]) {
    for (let y = 13; y <= 21; y++) { v.set(3 * s, y, ZW, TIM, "matte"); v.set(-3 * s, y, ZW, TIM, "matte"); }
    v.line(-8, 14, ZW, -3, 20, ZW, TIM, "matte");
    v.line(8, 14, ZW, 3, 20, ZW, TIM, "matte");
  }

  /* back (-z) */
  winZ(-12, -8, 6, 10, -ZW, -1, { shutters: true });
  winZ(8, 12, 6, 10, -ZW, -1, { shutters: true });
  winZ(-12, -8, 16, 20, -ZW, -1, { shutters: true });
  winZ(8, 12, 16, 20, -ZW, -1, { shutters: true });
  winZ(-8, -6, 22, 24, -ZW, -1, {});
  winZ(-1, 1, 22, 24, -ZW, -1, {});
  winZ(6, 8, 22, 24, -ZW, -1, {});
  doorZ(-2, 2, 4, 11, -ZW, -1);
  for (const s of [1, -1]) {
    for (let y = 13; y <= 21; y++) { v.set(3 * s, y, -ZW, TIM, "matte"); v.set(-3 * s, y, -ZW, TIM, "matte"); }
    v.line(-8, 14, -ZW, -3, 20, -ZW, TIM, "matte");
    v.line(8, 14, -ZW, 3, 20, -ZW, TIM, "matte");
  }

  /* side facades + gable glazing */
  for (const s of [1, -1]) {
    winX(-9, -5, 6, 10, s * XW, s, { shutters: true });
    winX(5, 9, 6, 10, s * XW, s, { shutters: true });
    winX(-9, -5, 16, 20, s * XW, s, { shutters: true });
    winX(5, 9, 16, 20, s * XW, s, { shutters: true });
    winX(-7, -5, 22, 24, s * XW, s, {});
    winX(5, 7, 22, 24, s * XW, s, {});
    /* diamond attic window */
    for (let dy = -3; dy <= 3; dy++) for (let dz = -3; dz <= 3; dz++) {
      const ad = Math.abs(dy) + Math.abs(dz);
      if (ad <= 2) {
        v.set(s * XW, 33 + dy, dz, Math.random() < 0.2 ? GLOW_HI : GLOW, "emissive");
        v.set(s * (XW - 1), 33 + dy, dz, GLOW_D, "emissive");
      } else if (ad === 3) {
        v.set(s * XW, 33 + dy, dz, TIM, "matte");
        if (dy < 0) v.set(s * XW, 34 + dy, dz, SNOW, "matte");
      }
    }
    /* gable timber work */
    const gx = s * XW;
    v.box(gx, 30, -8, gx, 30, 8, TIM, "matte");
    v.line(gx, 30, -8, gx, 38, 0, TIM, "matte");
    v.line(gx, 30, 8, gx, 38, 0, TIM, "matte");
    v.line(gx, 24, -12, gx, 29, -8, TIM, "matte");
    v.line(gx, 24, 12, gx, 29, 8, TIM, "matte");
    v.line(gx, 30, 0, gx, 37, 0, TIM, "matte");
  }

  /* wall lanterns beside the front door */
  for (const s of [1, -1]) {
    v.set(5 * s, 9, 13, TIM_D, "matte");
    v.set(5 * s, 10, 13, GLOW_HI, "emissive");
    v.set(5 * s, 11, 13, TIM_D, "matte");
  }

  /* ============================ balconies ============================ */
  /* front balcony */
  for (let x = -15; x <= 15; x++) for (let z = 13; z <= 17; z++)
    v.set(x, 12, z, (z % 2 === 0) ? WOOD_D : WOOD, "matte");
  for (const s of [1, -1]) v.box(s * 16, 12, 13, s * 16, 12, 17, TIM, "matte");
  v.box(-16, 13, 17, 16, 13, 17, WOOD_D, "matte");
  for (let x = -15; x <= 15; x++) {
    if (Math.abs(x) === 8) {
      for (let y = 13; y <= 16; y++) v.set(x, y, 17, TIM, "matte");
      v.set(x, 17, 17, CREAM, "matte");
    } else {
      v.set(x, 14, 17, WOOD_L, "matte");
      if (x % 2 === 0) { v.set(x, 13, 17, WOOD_D, "matte"); v.set(x, 15, 17, WOOD_L, "matte"); }
      else { v.set(x, 15, 17, WOOD_D, "matte"); v.set(x, 13, 17, WOOD_L, "matte"); }
    }
  }
  v.box(-16, 16, 17, 16, 16, 17, WOOD, "matte");
  for (const s of [1, -1]) {
    v.box(s * 16, 16, 13, s * 16, 16, 17, WOOD, "matte");
    for (let z = 13; z <= 17; z++) v.set(s * 16, 13, z, WOOD_D, "matte");
    for (let z = 13; z <= 17; z += 1) { v.set(s * 16, 14, z, WOOD_L, "matte"); v.set(s * 16, 15, z, WOOD_D, "matte"); }
    if (Math.random() < 0.7) v.set(s * 16, 17, 15, SNOW, "matte");
  }
  for (let x = -16; x <= 16; x++) {
    if (Math.abs(x) === 8) continue;
    if (Math.random() < 0.93) v.set(x, 17, 17, Math.random() < 0.22 ? SNOW_HI : SNOW, "matte");
  }
  for (const s of [1, -1]) for (let z = 13; z <= 17; z++) v.set(s * 16, 17, z, SNOW, "matte");
  for (let x = -15; x <= 15; x++) for (let z = 13; z <= 16; z++)
    if (Math.random() < 0.36) v.set(x, 13, z, Math.random() < 0.25 ? SNOW_LO : SNOW, "matte");
  /* corbels & braces under the deck */
  for (let x = -15; x <= 15; x += 2) {
    v.set(x, 11, 13, WOOD_D, "matte");
    if (Math.random() < 0.55) v.set(x, 10, 13, WOOD, "matte");
  }
  for (const s of [1, -1]) {
    v.line(s * 16, 9, 12, s * 16, 12, 15, TIM, "matte");
    v.line(s * 7, 9, 12, s * 7, 12, 15, TIM, "matte");
  }
  for (const x of [-10, -4, 4, 10]) {
    v.set(x, 11, 15, TIM_D, "matte");
    v.set(x, 10, 15, GLOW, "emissive");
    v.set(x, 9, 15, TIM_D, "matte");
  }
  /* geranium boxes on the railing */
  for (const x0 of [-13, 11]) for (let x = x0; x < x0 + 3; x++) {
    v.set(x, 14, 18, "#6b4a2e", "matte");
    v.set(x, 15, 18, Math.random() < 0.55 ? RED : RED_L, "matte");
    v.set(x, 16, 18, GREEN, "matte");
  }

  /* back porch */
  for (let x = -12; x <= 12; x++) for (let z = -13; z >= -16; z--)
    v.set(x, 12, z, (z % 2 === 0) ? WOOD : WOOD_D, "matte");
  for (const s of [1, -1]) for (let y = 2; y <= 11; y++) v.set(s * 11, y, -15, TIM, "matte");
  v.box(-12, 13, -16, 12, 13, -16, WOOD_D, "matte");
  v.box(-12, 16, -16, 12, 16, -16, WOOD, "matte");
  for (let x = -11; x <= 11; x++) { v.set(x, 14, -16, WOOD_L, "matte"); if (x % 2 === 0) v.set(x, 15, -16, WOOD_D, "matte"); else v.set(x, 13, -16, WOOD_D, "matte"); }
  for (const s of [1, -1]) { v.box(s * 12, 16, -16, s * 12, 16, -13, WOOD, "matte"); for (let z = -13; z >= -16; z--) v.set(s * 12, 14, z, WOOD_L, "matte"); }
  for (let x = -12; x <= 12; x++) if (Math.random() < 0.9) v.set(x, 17, -16, SNOW, "matte");
  for (const s of [1, -1]) for (let z = -13; z >= -16; z--) v.set(s * 12, 17, z, SNOW, "matte");
  for (let x = -12; x <= 12; x++) for (let z = -13; z >= -15; z--)
    if (Math.random() < 0.33) v.set(x, 13, z, SNOW, "matte");
  v.box(-6, 0, -18, 6, 1, -17, WOOD_D, "matte");
  v.box(-6, 0, -16, 6, 2, -15, WOOD, "matte");
  v.box(-6, 0, -14, 6, 3, -13, WOOD_D, "matte");

  /* ============================ firewood ============================ */
  function logPile(x0, x1, z0, z1, yBase) {
    for (let iy = 0; iy < 4; iy++) {
      const y = yBase + iy, ins = iy % 2;
      for (let x = x0 + ins; x <= x1 - ins; x++) {
        if (Math.random() < 0.12) continue;
        for (let z = z0; z <= z1; z++) {
          const r = Math.random();
          v.set(x, y, z, r < 0.32 ? LOG1 : (r < 0.7 ? LOG2 : LOG3), "matte");
        }
        v.set(x, y, z1, Math.random() < 0.55 ? LOG_END : "#8b6b45", "matte");
      }
    }
    for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++)
      if (Math.random() < 0.7) v.set(x, yBase + 4, z, SNOW, "matte");
  }
  logPile(11, 16, 15, 16, 2);
  logPile(-16, -12, -16, -15, 2);
  for (let i = 0; i < 5; i++) v.set(9 + i, 2, 19, Math.random() < 0.5 ? LOG2 : LOG1, "matte");
  v.set(10, 3, 19, LOG3, "matte"); v.set(11, 3, 19, LOG_END, "matte");

  /* drifts hugging the chalet */
  for (let x = -16; x <= 16; x++) {
    if (Math.abs(x) < 8) continue;
    for (const s of [1, -1]) {
      if (Math.random() < 0.9) v.set(x, 3, s * 13, SNOW, "matte");
      if (Math.random() < 0.55) v.set(x, 4, s * 13, SNOW, "matte");
      if (Math.random() < 0.75) v.set(x, 3, s * 14, SNOW, "matte");
      if (Math.random() < 0.32) v.set(x, 4, s * 14, SNOW_LO, "matte");
      if (Math.random() < 0.5) v.set(x, 2, s * 15, SNOW, "matte");
    }
  }
  for (const s of [1, -1]) for (let z = -11; z <= 11; z++) {
    if (Math.random() < 0.85) v.set(s * 17, 3, z, SNOW, "matte");
    if (Math.random() < 0.45) v.set(s * 17, 4, z, SNOW, "matte");
    if (Math.random() < 0.6) v.set(s * 18, 3, z, SNOW_LO, "matte");
    if (Math.random() < 0.4) v.set(s * 19, 2, z, SNOW, "matte");
  }

  /* ============================ roof ============================ */
  for (let x = -21; x <= 21; x++) {
    for (let z = -17; z <= 17; z++) {
      const az = Math.abs(z), yt = roofY(az);
      for (let y = yt - 2; y <= yt; y++) {
        const c = ((z * 3 + y * 2) % 4 === 0) ? SH_D : (Math.random() < 0.17 ? SH_L : SH);
        v.set(x, y, z, c, "matte");
      }
      let st = 2;
      if (az <= 2) st = 4;
      else if (az <= 5) st = 3;
      else if (az >= 14) st = 3;
      const n = Math.sin(x * 0.55 + z * 0.3) + Math.cos(z * 0.8 + x * 0.2) + Math.sin(x * 0.13 + z * 0.19);
      if (n > 1.0) st += 1;
      if (Math.random() < 0.05) st = 0;
      for (let y = yt + 1; y <= yt + st; y++) {
        const r = Math.random();
        v.set(x, y, z, r < 0.13 ? SNOW_LO : (r < 0.21 ? SNOW_HI : SNOW), "matte");
      }
      if (az === 17) {
        const s = z > 0 ? 1 : -1;
        if (Math.random() < 0.78) v.set(x, yt - 1, s * 18, SNOW, "matte");
        if (Math.random() < 0.32) v.set(x, yt - 2, s * 18, SNOW_LO, "matte");
      }
    }
  }
  /* eave fascia + icicles */
  for (const s of [1, -1]) {
    v.box(-21, 19, s * 17, 21, 19, s * 17, WOOD_D, "matte");
    for (let x = -21; x <= 21; x++) {
      if (Math.random() < 0.45) {
        const h = 1 + ((Math.random() * 3) | 0);
        for (let k = 0; k < h; k++) v.set(x, 18 - k, s * 17, ICICLE, "glass");
      }
    }
  }
  /* rake boards on the gable ends */
  for (const s of [1, -1]) for (let z = -17; z <= 17; z++) {
    const yt = roofY(Math.abs(z));
    v.set(s * 22, yt - 2, z, WOOD_D, "matte");
    v.set(s * 22, yt - 1, z, WOOD, "matte");
    if (Math.random() < 0.8) v.set(s * 22, yt, z, SNOW, "matte");
    if (Math.random() < 0.22) {
      const h = 1 + ((Math.random() * 2) | 0);
      for (let k = 0; k < h; k++) v.set(s * 22, yt - 3 - k, z, ICICLE, "glass");
    }
  }

  /* ============================ chimney + smoke ============================ */
  const CHX = 8, CHZ = 2;
  for (let y = 26; y <= 54; y++) {
    for (let x = CHX; x <= CHX + 4; x++) for (let z = CHZ; z <= CHZ + 4; z++) {
      if (x === CHX || x === CHX + 4 || z === CHZ || z === CHZ + 4) {
        let col = Math.random() < 0.34 ? STONE_D : (Math.random() < 0.7 ? STONE : STONE_L);
        if (y % 6 === 0) col = STONE_D;
        if (y > 44 && Math.random() < 0.15 && x < CHX + 2) col = SNOW;
        v.set(x, y, z, col, "matte");
      } else if (y > 46 && y < 53) {
        v.set(x, y, z, "#241a12", "matte");
      }
    }
  }
  v.box(CHX - 1, 46, CHZ - 1, CHX + 5, 46, CHZ + 5, STONE_D, "matte");
  v.box(CHX, 55, CHZ, CHX + 4, 55, CHZ + 4, STONE_D, "matte");
  for (let x = CHX - 1; x <= CHX + 5; x++) for (let z = CHZ - 1; z <= CHZ + 5; z++)
    if (Math.random() < 0.82) v.set(x, 56, z, Math.random() < 0.2 ? SNOW_HI : SNOW, "matte");
  v.set(CHX + 1, 57, CHZ + 1, "#6e3a2c", "matte");
  v.set(CHX + 3, 57, CHZ + 3, "#6e3a2c", "matte");

  for (let t = 0; t < 46; t++) {
    const y = 58 + Math.round(t * 0.62);
    const wob = Math.sin(t * 0.38) * (0.8 + t * 0.12);
    const px = Math.round(CHX + 2 + wob + t * 0.22);
    const pz = Math.round(CHZ + 2 + Math.cos(t * 0.31) * (0.8 + t * 0.09));
    const grow = t < 8 ? 1 : 1 + ((Math.random() * (t / 16)) | 0);
    const col = t > 28 ? SMOKE_L : (Math.random() < 0.4 ? SMOKE_L : SMOKE);
    for (let dx = 0; dx < grow; dx++) for (let dz = 0; dz < grow; dz++)
      if (Math.random() < 0.84) v.set(px + dx, y, pz + dz, col, "matte");
    if (Math.random() < 0.4) v.set(px, y + 1, pz, SMOKE_L, "matte");
  }

  /* ============================ pines ============================ */
  function pine(cx, cz, r0, layers) {
    const gy = gTop(cx, cz);
    if (gy < -100) return;
    for (let y = gy; y <= gy + 3 + layers; y++) {
      v.set(cx, y, cz, Math.random() < 0.3 ? "#3d2a19" : "#4a3320", "matte");
      if (Math.random() < 0.45) v.set(cx + 1, y, cz, "#3d2a19", "matte");
      if (Math.random() < 0.45) v.set(cx, y, cz + 1, "#4a3320", "matte");
    }
    for (let i = 0; i < layers; i++) {
      const r = r0 - i;
      if (r < 1) break;
      const yy = gy + 3 + i * 2;
      for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
        const d2 = dx * dx + dz * dz;
        if (d2 > r * r + r) continue;
        const edge = d2 > (r - 1) * (r - 1) + (r - 1);
        v.set(cx + dx, yy, cz + dz, edge ? GREEN_D : (Math.random() < 0.32 ? GREEN_D : GREEN), "matte");
      }
      if (r > 1) for (let dx = -r + 1; dx <= r - 1; dx++) for (let dz = -r + 1; dz <= r - 1; dz++) {
        const d2 = dx * dx + dz * dz;
        if (d2 > (r - 1) * (r - 1) + (r - 1)) continue;
        v.set(cx + dx, yy + 1, cz + dz, Math.random() < 0.24 ? GREEN_L : GREEN, "matte");
        if (Math.random() < 0.45 + 0.11 * i)
          v.set(cx + dx, yy + 2, cz + dz, Math.random() < 0.22 ? SNOW_HI : SNOW, "matte");
      }
    }
    const ty = gy + 3 + (layers - 1) * 2 + 1;
    v.set(cx, ty, cz, GREEN_D, "matte");
    v.set(cx, ty + 1, cz, SNOW, "matte");
    if (Math.random() < 0.85) v.set(cx, ty + 2, cz, SNOW_HI, "matte");
    for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++)
      if (Math.random() < 0.25) v.set(cx + dx, gy, cz + dz, SNOW, "matte");
  }
  const TREES = [
    [-27, 24, 5, 6], [-33, 15, 4, 5], [-36, -6, 6, 7], [-30, -18, 4, 5],
    [27, 22, 5, 6], [34, 12, 4, 5], [37, -4, 6, 7], [30, -20, 5, 6],
    [-16, -32, 6, 7], [10, -34, 5, 6], [22, -26, 4, 5], [0, -39, 5, 6],
    [-22, 33, 3, 4], [18, 34, 4, 5]
  ];
  for (const t of TREES) pine(t[0], t[1], t[2], t[3]);

  /* ============================ path, lanterns, boulders, snowman ============================ */
  for (let z = 19; z <= 36; z++) {
    const w = 3 + Math.round(Math.sin(z * 0.55) * 1.5);
    for (let x = -w; x <= w; x++) {
      if (Math.random() < 0.6) {
        const y = gTop(x, z);
        if (y < -100) continue;
        const r = Math.random();
        v.set(x, y, z, r < 0.4 ? STONE_D : (r < 0.75 ? STONE : STONE_L), "matte");
        if (Math.random() < 0.22) v.set(x, y + 1, z, SNOW_LO, "matte");
      }
    }
  }
  function boulder(cx, cz, r) {
    const gy = gTop(cx, cz);
    if (gy < -100) return;
    for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) for (let dz = -r; dz <= r; dz++) {
      if (dx * dx + dy * dy + dz * dz > r * r + r) continue;
      const y = gy + r - 1 + dy;
      if (y < -30) continue;
      let col = Math.random() < 0.4 ? ROCK_D : (Math.random() < 0.65 ? ROCK : ROCK_L);
      if (dy > 0 && Math.random() < 0.78) col = Math.random() < 0.2 ? SNOW_HI : SNOW;
      v.set(cx + dx, y, cz + dz, col, "matte");
    }
  }
  boulder(-14, 27, 2); boulder(15, 25, 2); boulder(-29, 4, 3);
  boulder(24, -8, 2); boulder(-21, -25, 3); boulder(28, 28, 2);

  function lanternPost(cx, cz) {
    const gy = gTop(cx, cz);
    if (gy < -100) return;
    for (let y = gy; y <= gy + 6; y++) v.set(cx, y, cz, Math.random() < 0.32 ? TIM_D : TIM, "matte");
    v.set(cx - 1, gy + 7, cz, GLOW, "emissive");
    v.set(cx, gy + 7, cz, GLOW_HI, "emissive");
    v.set(cx + 1, gy + 7, cz, GLOW, "emissive");
    v.box(cx - 1, gy + 8, cz - 1, cx + 1, gy + 8, cz + 1, TIM_D, "matte");
    v.box(cx - 1, gy + 9, cz - 1, cx + 1, gy + 9, cz + 1, SNOW, "matte");
  }
  lanternPost(-9, 27); lanternPost(9, 24); lanternPost(-16, 17); lanternPost(16, 17);

  function snowman(cx, cz) {
    const gy = gTop(cx, cz);
    if (gy < -100) return;
    v.sphere(cx, gy + 3, cz, 3, SNOW, "matte");
    v.sphere(cx, gy + 6, cz, 2, SNOW, "matte");
    v.sphere(cx, gy + 8, cz, 1, SNOW, "matte");
    v.set(cx - 1, gy + 8, cz + 1, "#2b2b2b", "matte");
    v.set(cx + 1, gy + 8, cz + 1, "#2b2b2b", "matte");
    v.set(cx, gy + 8, cz + 2, "#d97a2e", "matte");
    v.set(cx, gy + 5, cz + 2, "#2b2b2b", "matte");
    v.set(cx, gy + 6, cz + 2, "#2b2b2b", "matte");
    for (let dx = -2; dx <= 2; dx++) v.set(cx + dx, gy + 7, cz, RED, "matte");
    v.set(cx + 2, gy + 6, cz, RED_L, "matte");
    v.set(cx + 2, gy + 5, cz, RED, "matte");
    v.box(cx - 1, gy + 9, cz - 1, cx + 1, gy + 9, cz + 1, "#26262b", "matte");
    v.box(cx - 1, gy + 10, cz - 1, cx + 1, gy + 10, cz + 1, "#32323a", "matte");
    v.set(cx, gy + 11, cz, SNOW, "matte");
    v.line(cx - 3, gy + 6, cz, cx - 6, gy + 7, cz - 1, "#5b4230", "matte");
    v.line(cx + 3, gy + 6, cz, cx + 6, gy + 8, cz + 1, "#5b4230", "matte");
  }
  snowman(-17, 23);

  /* short snow-capped fence along the approach */
  for (const s of [1, -1]) {
    for (let z = 22; z <= 34; z += 4) {
      const x = s * 12;
      const gy = gH(x, z);
      for (let y = gy; y <= gy + 3; y++) v.set(x, y, z, Math.random() < 0.3 ? TIM_D : TIM, "matte");
      v.set(x, gy + 4, z, SNOW, "matte");
      if (z + 4 <= 34) {
        v.line(x, gy + 3, z, x, gy + 3, z + 4, WOOD_D, "matte");
        v.line(x, gy + 2, z, x, gy + 2, z + 4, WOOD, "matte");
      }
    }
  }
}
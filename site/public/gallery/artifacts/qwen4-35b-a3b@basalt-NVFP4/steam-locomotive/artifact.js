function build(v) {
  const R = Math.random;
  const pick = (a) => a[(R() * a.length) | 0];

  /* ============================ PALETTE ============================ */
  const C = {
    earth: ["#4c4436", "#564d3d", "#433c30", "#5e5443"],
    grass: ["#4d5c2e", "#415026", "#5d6c36", "#374420"],
    shrub: ["#2f4a24", "#3a5a2c", "#26401d"],
    rock: ["#6b6559", "#7a7365", "#5b5549"],
    gravel: ["#7d7568", "#8b8274", "#6d6559", "#958c7e", "#61594e"],
    gravelD: ["#4b453c", "#575046", "#403a32", "#665e52"],
    tie: ["#6b4a2c", "#5b3d22", "#77522f", "#4e341c"],
    railTop: "#dbe2e9",
    railMid: "#aeb6bf",
    railWeb: "#4d545d",
    iron: "#2a2a32",
    ironHi: "#40404c",
    ironDk: "#16161b",
    boiler: ["#1d1d23", "#25252d", "#191920"],
    boilerHi: "#33333e",
    smoke: ["#15151a", "#1b1b21", "#101015"],
    brass: "#c9a227",
    brassHi: "#f2d769",
    brassDk: "#8a6a18",
    red: "#a5232c",
    redDk: "#78161d",
    green: "#17452f",
    greenHi: "#225f42",
    greenDk: "#0d2b1e",
    cream: "#e8dcb4",
    gold: "#d9b24c",
    glass: "#8ec6de",
    lamp: "#ffc766",
    lampHot: "#fff4cd",
    fire: "#ff8b2d",
    fireHot: "#ffd693",
    coal: ["#131316", "#1a1a1f", "#222228", "#0e0e11", "#292930"],
    coalHi: "#3d3d47",
    steam: ["#ffffff", "#f4f4f4", "#e7e7e7", "#d6d6d6", "#c4c4c4", "#b1b1b1"],
    roof: "#24242b",
    steel: "#9aa2ab",
    steelDk: "#5d656e",
  };

  function boxS(a, b, y0, y1, z0, z1, col, mat) {
    v.box(Math.min(a, b), y0, z0, Math.max(a, b), y1, z1, col, mat);
  }

  /* ==================== GROUND, BALLAST & TRACK ==================== */
  for (let z = -64; z <= 64; z++) {
    const edge = 20 + Math.round(3 * Math.sin(z * 0.11) + 2.5 * Math.sin(z * 0.27 + 1.3));
    for (let x = -edge; x <= edge; x++) {
      const ax = Math.abs(x);
      if (ax <= 8) {
        v.set(x, 0, z, pick(C.gravel));
        v.set(x, -1, z, pick(C.gravelD));
      } else if (ax <= 11) {
        v.set(x, 0, z, pick(C.gravel));
      } else if (ax <= 13) {
        if (R() < 0.82) v.set(x, 0, z, pick(C.gravelD));
      } else {
        v.set(x, 0, z, pick(C.earth));
      }
    }
    for (let k = 0; k < 3; k++) {
      const sx = (R() < 0.5 ? -1 : 1) * (9 + ((R() * 4) | 0));
      v.set(sx, 1, z, pick(C.gravel));
    }
  }
  for (let i = 0; i < 520; i++) {
    const x = Math.round((R() * 2 - 1) * 19);
    const z = Math.round(R() * 128 - 64);
    if (Math.abs(x) > 14) {
      v.set(x, 1, z, pick(C.grass));
      if (R() < 0.35) v.set(x, 2, z, pick(C.grass));
    }
  }
  for (let i = 0; i < 14; i++) {
    const sx = (R() < 0.5 ? -1 : 1) * (15 + ((R() * 8) | 0));
    const sz = Math.round(R() * 118 - 59);
    const r = 1.6 + R() * 1.5;
    if (R() < 0.62) {
      v.sphere(sx, 1 + r * 0.6, sz, r, pick(C.shrub), "matte");
      v.sphere(sx + 1, 1 + r * 0.35, sz + 1, r * 0.65, pick(C.shrub), "matte");
    } else {
      v.sphere(sx, 0.7, sz, r * 0.75, pick(C.rock), "matte");
    }
  }

  // wooden crossties / sleepers
  for (let z = -63; z <= 63; z += 4) {
    for (let x = -7; x <= 7; x++) {
      for (let zz = z; zz <= z + 1; zz++) v.set(x, 1, zz, pick(C.tie));
    }
  }
  // twin steel rails along Z
  for (let z = -64; z <= 64; z++) {
    for (const s of [-1, 1]) {
      v.set(s * 4, 2, z, C.railWeb, "metal");
      v.set(s * 5, 2, z, C.railWeb, "metal");
      v.set(s * 4, 3, z, C.railTop, "metal");
      v.set(s * 5, 3, z, C.railMid, "metal");
    }
  }

  /* ======================= CHASSIS / FRAME ======================= */
  v.box(-5, 11, -10, 5, 13, 31, C.iron, "metal");
  for (const s of [-1, 1]) v.box(s * 6, 13, -10, s * 6, 13, 31, C.ironHi, "metal");
  // leading truck beam
  v.box(-4, 8, 22, 4, 10, 32, C.iron, "metal");
  v.box(-5, 8, 22, -4, 10, 32, C.ironHi, "metal");
  v.box(4, 8, 22, 5, 10, 32, C.ironHi, "metal");
  // brake rigging hints
  for (const s of [-1, 1]) {
    for (let z = -4; z <= 18; z++) v.set(s * 3, 10, z, C.steelDk, "metal");
  }

  /* =================== FRONT: BEAM, PILOT, LAMP =================== */
  v.box(-5, 11, 32, 5, 15, 33, C.iron, "metal");
  v.box(-5, 15, 32, 5, 15, 33, C.ironHi, "metal");
  v.box(-5, 14, 33, 5, 14, 33, C.gold, "matte");
  for (const s of [-1, 1]) {
    const bx = s * 4;
    v.box(bx - 1, 12, 34, bx + 1, 14, 35, C.ironHi, "metal");
    for (let x = bx - 1; x <= bx + 1; x++)
      for (let y = 12; y <= 14; y++)
        if (Math.hypot(x - bx, y - 13) <= 1.5) v.set(x, y, 36, C.steel, "metal");
  }
  // angled cowcatcher
  for (let z = 34; z <= 40; z++) {
    const t = (z - 34) / 6;
    const yTop = Math.round(14 - t * 10);
    for (let x = -5; x <= 5; x++) v.set(x, yTop, z, C.ironHi, "metal");
    for (let x = -4; x <= 4; x++) v.set(x, 4, z, C.ironHi, "metal");
    for (const x of [-5, -3, -1, 1, 3, 5])
      for (let y = 4; y <= yTop; y++) v.set(x, y, z, C.iron, "metal");
  }
  v.box(-1, 6, 34, 1, 8, 36, C.ironDk, "metal");
  v.box(-1, 9, 34, 1, 10, 35, C.ironHi, "metal");

  // headlamp
  v.box(-2, 23, 32, 2, 28, 35, C.boiler[0], "matte");
  v.box(-2, 28, 32, 2, 28, 35, C.brass, "metal");
  v.box(-2, 23, 32, 2, 23, 35, C.brassDk, "metal");
  for (const x of [-2, 2]) for (let y = 24; y <= 27; y++) v.set(x, y, 33, C.brassDk, "metal");
  for (let x = -1; x <= 1; x++)
    for (let y = 24; y <= 27; y++) v.set(x, y, 35, C.lamp, "emissive");
  v.set(0, 25, 35, C.lampHot, "emissive");
  v.set(0, 26, 35, C.lampHot, "emissive");
  for (const s of [-1, 1]) for (let y = 24; y <= 27; y++) v.set(s * 2, y, 34, C.lamp, "emissive");
  // warm spill on the pilot
  for (let z = 37; z <= 40; z++)
    for (let x = -2; x <= 2; x++)
      for (let y = 5; y <= 9; y++)
        if (Math.hypot(x, y - 7) < (z - 35) * 0.7 && R() < 0.32) v.set(x, y, z, C.lamp, "emissive");

  /* ==================== BOILER & SMOKEBOX ==================== */
  const BY = 19, BR = 6;
  for (let z = 4; z <= 24; z++) {
    for (let x = -BR; x <= BR; x++) {
      for (let y = BY - BR; y <= BY + BR; y++) {
        const d = Math.hypot(x, y - BY);
        if (d > BR + 1e-6) continue;
        const t = (y - (BY - BR)) / (2 * BR);
        let col;
        if (d > BR - 0.9) col = t > 0.78 ? C.boilerHi : (t < 0.18 ? C.smoke[2] : pick(C.boiler));
        else col = pick(C.boiler);
        v.set(x, y, z, col, "matte");
      }
    }
  }
  for (const z of [6, 11, 16, 21]) {
    for (let x = -BR; x <= BR; x++)
      for (let y = BY - BR; y <= BY + BR; y++)
        if (Math.hypot(x, y - BY) <= BR + 1e-6) v.set(x, y, z, C.brass, "metal");
  }
  // smokebox
  for (let z = 24; z <= 31; z++) {
    for (let x = -7; x <= 7; x++) {
      for (let y = 12; y <= 26; y++) {
        const d = Math.hypot(x, y - BY);
        if (d > 6.5 + 1e-6) continue;
        const t = (y - 12.5) / 13;
        v.set(x, y, z, d > 5.7 && t > 0.78 ? "#26262e" : pick(C.smoke), "matte");
      }
    }
  }
  // smokebox door ring
  for (let x = -7; x <= 7; x++)
    for (let y = 12; y <= 26; y++) {
      const d = Math.hypot(x, y - BY);
      if (d > 6.5 + 1e-6) continue;
      let col = C.smoke[0];
      if (d > 5.3) col = C.brassDk;
      else if (Math.abs(x) <= 2 && Math.abs(y - BY) <= 2) col = C.brassDk;
      v.set(x, y, 31, col, d > 5.3 ? "metal" : "matte");
    }
  for (const s of [-1, 1]) for (let y = 17; y <= 21; y++) v.set(s * 4, y, 31, C.brass, "metal");
  v.box(-1, BY - 1, 31, 1, BY + 1, 31, C.brass, "metal");
  v.set(0, BY, 31, C.brassHi, "metal");

  /* ============== SMOKESTACK, DOMES, BELL, FITTINGS ============== */
  v.cylinder(0, 24, 27, 3, 4, C.ironDk, "metal");
  v.cylinder(0, 28, 27, 2, 3, C.ironDk, "metal");
  v.cylinder(0, 31, 27, 3, 1, C.iron, "metal");
  v.cylinder(0, 32, 27, 4, 1, C.iron, "metal");
  v.cylinder(0, 33, 27, 4, 1, C.brass, "metal");
  for (let x = -4; x <= 4; x++)
    for (let z = 23; z <= 31; z++)
      if (Math.hypot(x, z - 27) <= 2.2) { v.clear(x, 33, z); v.clear(x, 32, z); }

  v.cylinder(0, 25, 17, 3, 1, C.brassDk, "metal");
  v.cylinder(0, 25, 17, 3, 2, C.brass, "metal");
  v.sphere(0, 27, 17, 3, C.brass, "metal");
  v.cylinder(0, 25, 11, 2, 2, C.brassDk, "metal");
  v.sphere(0, 26, 11, 2, C.brass, "metal");

  // bell on yoke
  for (const s of [-1, 1]) for (let y = 25; y <= 29; y++) v.set(s * 2, y, 21, C.ironHi, "metal");
  v.box(-2, 29, 21, 2, 29, 21, C.ironHi, "metal");
  v.cylinder(0, 26, 21, 2, 2, C.brass, "metal");
  v.cylinder(0, 28, 21, 1, 1, C.brassHi, "metal");
  v.set(0, 25, 21, C.brassDk, "metal");

  // handrails & pipework
  for (const s of [-1, 1]) {
    for (let z = 5; z <= 23; z++) v.set(s * 6, 21, z, C.brass, "metal");
    for (const z of [6, 12, 18, 23]) v.set(s * 6, 20, z, C.brassDk, "metal");
    for (let z = 4; z <= 24; z++) v.set(s * 6, 16, z, C.brassDk, "metal");
    for (let y = 14; y <= 20; y++) v.set(s * 6, y, 23, C.brass, "metal");
  }

  /* ============================ CAB ============================ */
  v.hollowBox(-6, 13, -10, 6, 27, 3, C.green, "matte");
  for (let x = -5; x <= 5; x++) for (let z = -9; z <= 2; z++) v.set(x, 13, z, C.ironHi, "metal");

  // side windows + doors
  for (const s of [-1, 1]) {
    for (let z = -5; z <= 2; z++)
      for (let y = 20; y <= 26; y++) {
        const border = z === -5 || z === 2 || y === 20 || y === 26;
        v.set(s * 6, y, z, border ? C.gold : C.glass, border ? "matte" : "glass");
      }
    for (let z = -9; z <= -7; z++)
      for (let y = 14; y <= 25; y++) {
        const border = z === -9 || z === -7 || y === 14 || y === 25;
        v.set(s * 6, y, z, border ? C.gold : C.greenHi, "matte");
      }
    v.set(s * 6, 19, -8, C.brassHi, "metal");
    boxS(s * 6, s * 8, 10, 10, -9, -7, C.ironHi, "metal");
    boxS(s * 7, s * 8, 8, 8, -9, -7, C.iron, "metal");
    for (let y = 14; y <= 19; y++) v.set(s * 6, y, -6, C.gold, "matte");
  }
  // rear window
  for (let x = -3; x <= 3; x++)
    for (let y = 20; y <= 26; y++) {
      const border = x === -3 || x === 3 || y === 20 || y === 26;
      v.set(x, y, -10, border ? C.gold : C.glass, border ? "matte" : "glass");
    }
  // glowing firebox door
  for (let x = -2; x <= 2; x++)
    for (let y = 15; y <= 19; y++) {
      const border = x === -2 || x === 2 || y === 15 || y === 19;
      if (border) v.set(x, y, -10, C.brassDk, "metal");
      else v.set(x, y, -10, Math.abs(x) <= 1 ? C.fireHot : C.fire, "emissive");
    }
  // front spectacle sheets
  for (const s of [-1, 1]) {
    for (let k = 3; k <= 5; k++)
      for (let y = 22; y <= 25; y++) {
        const border = k === 3 || k === 5 || y === 22 || y === 25;
        v.set(s * k, y, 3, border ? C.gold : C.glass, border ? "matte" : "glass");
      }
  }
  // cab interior
  v.box(-3, 14, -9, 3, 21, -8, C.iron, "metal");
  v.box(-3, 21, -9, 3, 21, -8, C.ironHi, "metal");
  v.box(-3, 14, 2, 3, 18, 2, C.iron, "metal");
  v.box(-3, 18, 2, 3, 18, 2, C.ironHi, "metal");
  for (const x of [-2, 0, 2]) {
    v.set(x, 19, 2, C.brass, "metal");
    v.set(x, 20, 2, C.brassHi, "metal");
  }
  // arched roof
  for (let z = -11; z <= 4; z++) {
    for (let x = -7; x <= 7; x++) {
      const t = Math.abs(x) / 7;
      const h = Math.max(1, Math.round(3.3 * Math.sqrt(Math.max(0, 1 - t * t))));
      for (let y = 28; y <= 28 + h; y++) {
        let col = C.roof;
        if (Math.abs(x) === 7) col = C.gold;
        else if (y === 28 + h && Math.abs(x) >= 4) col = C.greenDk;
        v.set(x, y, z, col, "matte");
      }
    }
  }
  v.line(-7, 29, -3, 7, 29, -3, C.brassDk, "metal");

  /* ==================== COUPLING LOCO -> TENDER ==================== */
  v.box(-1, 11, -14, 1, 12, -10, C.iron, "metal");
  v.box(-2, 10, -13, 2, 11, -12, C.ironHi, "metal");
  v.set(0, 11, -12, C.brassHi, "metal");

  /* ============================ TENDER ============================ */
  v.box(-6, 9, -40, 6, 10, -14, C.iron, "metal");
  v.hollowBox(-7, 11, -40, 7, 20, -14, C.green, "matte");
  for (let x = -6; x <= 6; x++)
    for (let z = -39; z <= -15; z++) v.clear(x, 20, z);
  for (let x = -6; x <= 6; x++)
    for (let z = -39; z <= -15; z++) v.set(x, 11, z, C.greenDk, "matte");
  for (let x = -7; x <= 7; x++) { v.set(x, 20, -40, C.gold, "matte"); v.set(x, 20, -14, C.gold, "matte"); }
  for (let z = -40; z <= -14; z++) { v.set(-7, 20, z, C.gold, "matte"); v.set(7, 20, z, C.gold, "matte"); }
  for (const s of [-1, 1]) {
    for (let z = -39; z <= -15; z++) { v.set(s * 7, 18, z, C.gold, "matte"); v.set(s * 7, 13, z, C.gold, "matte"); }
    for (let z = -31; z <= -25; z++)
      for (let y = 14; y <= 17; y++) {
        const border = z === -31 || z === -25 || y === 14 || y === 17;
        v.set(s * 7, y, z, border ? C.brass : C.cream, "matte");
      }
    for (const z of [-30, -28, -26]) { v.set(s * 7, 15, z, C.greenDk, "matte"); v.set(s * 7, 16, z, C.greenDk, "matte"); }
  }
  for (let x = -6; x <= 6; x++) {
    for (const z of [-40, -14]) { v.set(x, 18, z, C.gold, "matte"); v.set(x, 13, z, C.gold, "matte"); }
  }
  // rear beam & buffers
  v.box(-6, 11, -42, 6, 14, -41, C.iron, "metal");
  v.box(-6, 14, -42, 6, 14, -41, C.gold, "matte");
  for (const s of [-1, 1]) {
    const bx = s * 4;
    v.box(bx - 1, 12, -43, bx + 1, 14, -43, C.ironHi, "metal");
  }
  // heaped coal
  for (let z = -39; z <= -15; z++) {
    for (let x = -6; x <= 6; x++) {
      const dx = x / 6.5, dz = (z + 27) / 13.5;
      const dd = dx * dx + dz * dz;
      let top = 14 + Math.round(7 * Math.max(0, 1 - dd)) + (R() < 0.5 ? 0 : 1);
      if (top < 12) top = 12;
      for (let y = 12; y <= top; y++) v.set(x, y, z, pick(C.coal), "matte");
      if (R() < 0.22) v.set(x, top, z, C.coalHi, "matte");
    }
  }

  /* ============================ WHEELS ============================ */
  function wheel(x0, x1, cy, cz, r, o) {
    o = o || {};
    const tire = o.tire || C.ironDk;
    const rim = o.rim || C.red;
    const spoke = o.spoke || C.redDk;
    const hub = o.hub || C.brass;
    const nSp = o.spokes || 0;
    const tireW = o.tireW === undefined ? 1.0 : o.tireW;
    const rimIn = o.rimIn === undefined ? r - 2.4 : o.rimIn;
    const hubR = o.hubR === undefined ? 1.3 : o.hubR;
    for (let x = x0; x <= x1; x++) {
      for (let dz = -r; dz <= r; dz++) {
        for (let dy = -r; dy <= r; dy++) {
          const d = Math.hypot(dz, dy);
          if (d > r + 1e-6) continue;
          let col, mat = "matte";
          if (d > r - tireW) { col = tire; mat = "metal"; }
          else if (d <= hubR) { col = hub; mat = "metal"; }
          else if (d > rimIn) { col = rim; }
          else if (nSp > 0) {
            const ang = Math.atan2(dy, dz);
            const perp = Math.abs(Math.sin((nSp / 2) * (ang - Math.PI / nSp))) * d;
            col = perp < 0.58 ? spoke : null;
          } else col = rim;
          if (col) v.set(x, cy + dy, cz + dz, col, mat);
        }
      }
    }
  }
  const bigWheel = { spokes: 8, rimIn: 2.6, hubR: 1.3, tireW: 1.0 };
  const smallWheel = { spokes: 0, rimIn: 1.2, hubR: 1.0, tireW: 0.9 };
  for (const cz of [8, 19]) {
    wheel(5, 7, 8, cz, 5, bigWheel);
    wheel(-7, -5, 8, cz, 5, bigWheel);
  }
  for (const cz of [25, 31]) {
    wheel(5, 7, 6, cz, 3, smallWheel);
    wheel(-7, -5, 6, cz, 3, smallWheel);
  }
  for (const cz of [-18, -23, -32, -37]) {
    wheel(5, 7, 6, cz, 3, smallWheel);
    wheel(-7, -5, 6, cz, 3, smallWheel);
  }

  /* ======================= SIDE RODS & GEAR ======================= */
  for (const s of [-1, 1]) {
    const x = s * 8;
    for (let z = 8; z <= 19; z++) {
      for (let y = 4; y <= 6; y++) v.set(x, y, z, C.steel, "metal");
      v.set(x, 4, z, C.steelDk, "metal");
    }
    for (const cz of [8, 19]) {
      for (let dz = -1; dz <= 1; dz++)
        for (let dy = -1; dy <= 1; dy++)
          v.set(x, 5 + dy, cz + dz, dy === 0 && dz === 0 ? C.brassHi : C.brass, "metal");
    }
    for (let z = 10; z <= 26; z++) v.set(x, 9, z, C.ironHi, "metal");
    for (let y = 6; y <= 9; y++) v.set(x, y, 19, C.ironHi, "metal");
    for (let y = 7; y <= 9; y++) v.set(x, y, 25, C.steelDk, "metal");
  }

  /* ========================= STEAM PLUME ========================= */
  const puffN = 26;
  for (let i = 0; i < puffN; i++) {
    const t = i / (puffN - 1);
    const cz = 27 - t * 42 - R() * 2;
    const cy = 34 + t * 32 + R() * 1.5;
    const cx = Math.sin(t * 4.2) * 2.5 - t * 3 + (R() * 2 - 1) * 1.2;
    const r = 1.4 + t * 5.0 + R() * 1.2;
    const ci = Math.min(C.steam.length - 1, Math.max(0, Math.round(t * 3.2 + (R() * 2 - 1))));
    v.sphere(Math.round(cx), Math.round(cy), Math.round(cz), Math.max(1, Math.round(r)), C.steam[ci], "matte");
    if (i % 2 === 0) {
      const r2 = Math.max(1, Math.round(r * 0.45));
      v.sphere(
        Math.round(cx + (R() * 6 - 3)),
        Math.round(cy + R() * 3),
        Math.round(cz - 2 - R() * 3),
        r2,
        C.steam[Math.min(C.steam.length - 1, ci + 1)],
        "matte"
      );
    }
  }
  for (let i = 0; i < 8; i++) {
    const t = i / 8;
    v.sphere(
      Math.round(R() * 4 - 2),
      Math.round(34 + t * 7),
      Math.round(27 - t * 5),
      1 + ((R() * 2) | 0),
      i < 3 ? "#9c9c9c" : "#c8c8c8",
      "matte"
    );
  }
}
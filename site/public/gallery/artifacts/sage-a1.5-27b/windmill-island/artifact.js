function build(v) {
  const P = {
    grass: "#4fa83e",
    grassDark: "#3a8a2f",
    grassLight: "#63b84c",
    dirt: "#7d5a38",
    rock: "#807566",
    rockDark: "#665c4f",
    rockLight: "#918779",
    stone: "#a99f8d",
    stoneDark: "#8b8272",
    stoneLight: "#b8b0a1",
    wood: "#5d3c25",
    darkWood: "#3d2718",
    canvas: "#efe7d3",
    canvasDark: "#e4dbc7",
    roof: "#8a4b34",
    roofDark: "#6f3a27",
    glass: "#55b7e6",
    glassDark: "#3f9dc9",
    foam: "#ffffff",
    emit: "#ffd28a",
    path: "#a59d8d",
    pathDark: "#8a8375",
    pathLight: "#b8b1a3",
    vine: "#3f8f31",
    vineLight: "#5aa746",
    root: "#6b523a",
    metal: "#c8c8c8",
  };

  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  // ---------- irregular rocky underside ----------
  for (let y = -20; y < 0; y++) {
    const t = (y + 20) / 20;
    const baseR = 3 + 32 * Math.pow(t, 0.85);
    for (let x = -40; x <= 40; x++) {
      for (let z = -40; z <= 40; z++) {
        const r = Math.hypot(x, z);
        const n = 1
          + 0.09 * Math.sin(x * 0.37 + y * 0.81)
          + 0.07 * Math.cos(z * 0.31 - y * 0.63)
          + 0.05 * Math.sin((x + z) * 0.21 + y * 0.47);
        if (r <= baseR * n) {
          let col = P.rock;
          if (y > -7 && Math.random() < 0.2) col = P.rockLight;
          if (y < -12 && Math.random() < 0.3) col = P.rockDark;
          if (Math.random() < 0.03) col = P.stoneDark;
          v.set(x, y, z, col, "matte");
        }
      }
    }
  }

  // ---------- terraced grassy top ----------
  for (let x = -40; x <= 40; x++) {
    for (let z = -40; z <= 40; z++) {
      const r = Math.hypot(x, z);
      if (r <= 38) {
        const c = Math.random() < 0.22 ? P.grassDark : (Math.random() < 0.2 ? P.grassLight : P.grass);
        v.set(x, -1, z, c, "matte");
      }
      if (r <= 33) {
        const c = Math.random() < 0.18 ? P.grassDark : (Math.random() < 0.18 ? P.grassLight : P.grass);
        v.set(x, 0, z, c, "matte");
      }
      if (r <= 28) {
        const c = Math.random() < 0.15 ? P.grassDark : (Math.random() < 0.15 ? P.grassLight : P.grass);
        v.set(x, 1, z, c, "matte");
      }
    }
  }

  // soil patches
  for (let x = -40; x <= 40; x++) {
    for (let z = -40; z <= 40; z++) {
      const r = Math.hypot(x, z);
      if (r <= 38 && Math.random() < 0.04) v.set(x, -1, z, P.dirt, "matte");
      if (r <= 33 && Math.random() < 0.03) v.set(x, 0, z, P.dirt, "matte");
      if (r <= 28 && Math.random() < 0.025) v.set(x, 1, z, P.dirt, "matte");
    }
  }

  // terrace edges
  for (let x = -40; x <= 40; x++) {
    for (let z = -40; z <= 40; z++) {
      const r = Math.hypot(x, z);
      if (r > 36 && r <= 38) v.set(x, -1, z, P.grassDark, "matte");
      if (r > 31 && r <= 33) v.set(x, 0, z, P.grassDark, "matte");
      if (r > 26 && r <= 28) v.set(x, 1, z, P.grassDark, "matte");
    }
  }

  // ---------- cobblestone path ----------
  function cobble(x0, y0, z0, x1, y1, z1) {
    for (let x = x0; x <= x1; x++) {
      for (let y = y0; y <= y1; y++) {
        for (let z = z0; z <= z1; z++) {
          const c = Math.random() < 0.55 ? P.path : (Math.random() < 0.5 ? P.pathDark : P.pathLight);
          v.set(x, y, z, c, "matte");
        }
      }
    }
  }
  cobble(-9, 1, -2, -3, 1, 10);
  cobble(-10, 0, 11, -2, 0, 17);
  cobble(-11, -1, 18, -1, -1, 32);

  // steps at the terrace drops
  v.box(-9, 0, 10, -3, 0, 10, P.pathDark, "matte");
  v.box(-10, -1, 17, -2, -1, 17, P.pathDark, "matte");

  // a little path lantern
  v.box(-13, 1, 14, -13, 4, 14, P.darkWood, "matte");
  v.set(-13, 5, 14, P.emit, "emissive");
  v.set(-13, 4, 14, P.metal, "metal");

  // ---------- pool, stream, waterfall ----------
  const px = 16, pz = 12;

  // carve the basin
  for (let x = px - 8; x <= px + 8; x++) {
    for (let z = pz - 8; z <= pz + 8; z++) {
      const r = Math.hypot(x - px, z - pz);
      if (r <= 6) v.clear(x, 1, z);
      if (r <= 5) v.clear(x, 0, z);
    }
  }

  // water
  for (let x = px - 7; x <= px + 7; x++) {
    for (let z = pz - 7; z <= pz + 7; z++) {
      const r = Math.hypot(x - px, z - pz);
      if (r <= 5) v.set(x, 0, z, P.glass, "glass");
      if (r <= 4) v.set(x, -1, z, P.glassDark, "glass");
    }
  }

  // stone rim + spring stone
  for (let x = px - 8; x <= px + 8; x++) {
    for (let z = pz - 8; z <= pz + 8; z++) {
      const r = Math.hypot(x - px, z - pz);
      if (r > 5 && r <= 7) v.set(x, 1, z, P.stone, "matte");
    }
  }
  v.sphere(px, 0, pz, 1.5, P.stoneDark, "matte");

  // foam flecks on the pool
  for (let i = 0; i < 8; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 4 + Math.random();
    const x = Math.round(px + r * Math.cos(a));
    const z = Math.round(pz + r * Math.sin(a));
    v.set(x, 0, z, P.foam, "matte");
  }

  // stream from pool to cliff lip
  for (let t = 0; t <= 1.000001; t += 0.05) {
    const x = Math.round(16 + 14 * t);
    const z = Math.round(12 + 10 * t);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        v.set(x + dx, 0, z + dz, P.glass, "glass");
      }
    }
  }

  // clear the lip so water spills over the cliff
  for (let x = 28; x <= 32; x++) {
    for (let z = 20; z <= 24; z++) {
      if (Math.hypot(x - 30, z - 22) <= 2) v.clear(x, -1, z);
    }
  }

  // cascading glass waterfall
  for (let y = 0; y >= -18; y--) {
    const w = 2 + Math.floor((0 - y) / 5);
    for (let dx = -w; dx <= w; dx++) {
      for (let dz = -w; dz <= w; dz++) {
        if (dx * dx + dz * dz <= w * w) {
          if (y >= -1 && Math.random() < 0.45) v.set(30 + dx, y, 22 + dz, P.foam, "matte");
          else v.set(30 + dx, y, 22 + dz, Math.random() < 0.5 ? P.glass : P.glassDark, "glass");
        }
      }
    }
  }

  // foam at the lip
  for (let dx = -3; dx <= 3; dx++) {
    for (let dz = -3; dz <= 3; dz++) {
      if (Math.hypot(dx, dz) <= 3 && Math.random() < 0.6) v.set(30 + dx, 0, 22 + dz, P.foam, "matte");
    }
  }

  // mist / foam at the bottom
  for (let y = -16; y >= -20; y--) {
    for (let dx = -4; dx <= 4; dx++) {
      for (let dz = -4; dz <= 4; dz++) {
        if (Math.hypot(dx, dz) <= 3 && Math.random() < 0.3) {
          if (Math.random() < 0.5) v.set(30 + dx, y, 22 + dz, P.foam, "matte");
          else v.set(30 + dx, y, 22 + dz, P.glass, "glass");
        }
      }
    }
  }
  v.sphere(30, -18, 22, 2, P.foam, "matte");

  // ---------- windmill tower ----------
  v.box(-13, 0, -13, 1, 0, -1, P.stoneDark, "matte"); // foundation
  v.box(-12, 1, -12, 0, 7, -2, P.stone, "matte");
  v.box(-11, 8, -11, -1, 13, -2, P.stone, "matte");
  v.box(-10, 14, -10, -2, 20, -2, P.stone, "matte");

  function stoneSection(x0, y0, z0, x1, y1, z1) {
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        for (let z = z0; z <= z1; z++) {
          if (x === x0 || x === x1 || z === z0 || z === z1) {
            if (Math.random() < 0.12) v.set(x, y, z, pick([P.stoneDark, P.stoneLight]), "matte");
          }
        }
      }
    }
  }
  stoneSection(-12, 1, -12, 0, 7, -2);
  stoneSection(-11, 8, -11, -1, 13, -2);
  stoneSection(-10, 14, -10, -2, 20, -2);

  // timber framing
  v.box(-12, 1, -2, -10, 20, -1, P.darkWood, "matte");
  v.box(0, 1, -2, 1, 20, -1, P.darkWood, "matte");
  v.box(-12, 1, -12, -10, 20, -11, P.darkWood, "matte");
  v.box(0, 1, -12, 1, 20, -11, P.darkWood, "matte");
  v.box(-12, 7, -2, 1, 8, -1, P.darkWood, "matte");
  v.box(-12, 13, -2, 1, 14, -1, P.darkWood, "matte");
  v.box(-12, 19, -2, 1, 20, -1, P.darkWood, "matte");
  v.box(-12, 1, -12, 1, 2, -11, P.darkWood, "matte");

  // eave
  v.box(-13, 20, -13, 1, 20, -1, P.darkWood, "matte");

  // conical shingled roof
  v.cylinder(-6, 21, -7, 7, 2, P.roof, "matte");
  v.cylinder(-6, 23, -7, 5, 2, P.roof, "matte");
  v.cylinder(-6, 25, -7, 3, 2, P.roof, "matte");
  v.cylinder(-6, 27, -7, 1, 2, P.roof, "matte");
  for (let y = 21; y <= 28; y++) {
    const r = y <= 22 ? 7 : (y <= 24 ? 5 : (y <= 26 ? 3 : 1));
    for (let x = -14; x <= 2; x++) {
      for (let z = -14; z <= 1; z++) {
        if (Math.hypot(x + 6, z + 7) <= r && Math.random() < 0.08) v.set(x, y, z, P.roofDark, "matte");
      }
    }
  }
  v.set(-6, 29, -7, P.metal, "metal");

  // ---------- doorway and arched windows ----------
  // door opening
  for (let x = -8; x <= -4; x++) {
    for (let y = 1; y <= 3; y++) v.clear(x, y, -2);
  }
  for (let x = -7; x <= -5; x++) v.clear(x, 4, -2);

  // warm emissive door
  for (let x = -8; x <= -4; x++) {
    for (let y = 1; y <= 3; y++) v.set(x, y, -3, P.emit, "emissive");
  }
  for (let x = -7; x <= -5; x++) v.set(x, 4, -3, P.emit, "emissive");

  // door frame
  for (let x = -9; x <= -3; x++) v.set(x, 5, -2, P.darkWood, "matte");
  for (let y = 1; y <= 4; y++) {
    v.set(-9, y, -2, P.darkWood, "matte");
    v.set(-3, y, -2, P.darkWood, "matte");
  }
  for (let x = -7; x <= -5; x++) v.set(x, 5, -2, P.darkWood, "matte");

  // arched windows on the front
  const frontWindows = [
    { x0: -9, y0: 9, x1: -6, y1: 11, ax0: -8, ax1: -7 },
    { x0: -4, y0: 9, x1: -1, y1: 11, ax0: -3, ax1: -2 },
    { x0: -8, y0: 16, x1: -5, y1: 18, ax0: -7, ax1: -6 },
  ];

  function makeArchWindow(w) {
    for (let x = w.x0; x <= w.x1; x++) {
      for (let y = w.y0; y <= w.y1; y++) v.clear(x, y, -2);
    }
    for (let x = w.ax0; x <= w.ax1; x++) v.clear(x, w.y1 + 1, -2);

    for (let x = w.x0; x <= w.x1; x++) {
      for (let y = w.y0; y <= w.y1; y++) v.set(x, y, -3, P.emit, "emissive");
    }
    for (let x = w.ax0; x <= w.ax1; x++) v.set(x, w.y1 + 1, -3, P.emit, "emissive");

    const topY = w.y1 + 2;
    for (let x = w.x0 - 1; x <= w.x1 + 1; x++) {
      if (x >= -12 && x <= 1) {
        if (w.y0 - 1 >= 1) v.set(x, w.y0 - 1, -2, P.darkWood, "matte");
        v.set(x, topY, -2, P.darkWood, "matte");
      }
    }
    for (let y = w.y0 - 1; y <= w.y1 + 1; y++) {
      if (w.x0 - 1 >= -12 && w.x0 - 1 <= 1) v.set(w.x0 - 1, y, -2, P.darkWood, "matte");
      if (w.x1 + 1 >= -12 && w.x1 + 1 <= 1) v.set(w.x1 + 1, y, -2, P.darkWood, "matte");
    }
    for (let x = w.ax0; x <= w.ax1; x++) v.set(x, topY, -2, P.darkWood, "matte");
  }

  for (const w of frontWindows) makeArchWindow(w);

  // left side window
  for (let z = -9; z <= -6; z++) {
    for (let y = 9; y <= 11; y++) v.clear(-12, y, z);
  }
  for (let z = -8; z <= -7; z++) v.clear(-12, 12, z);
  for (let z = -9; z <= -6; z++) {
    for (let y = 9; y <= 11; y++) v.set(-11, y, z, P.emit, "emissive");
  }
  for (let z = -8; z <= -7; z++) v.set(-11, 12, z, P.emit, "emissive");
  for (let z = -10; z <= -5; z++) {
    v.set(-12, 8, z, P.darkWood, "matte");
    v.set(-12, 13, z, P.darkWood, "matte");
  }
  for (let y = 8; y <= 12; y++) {
    v.set(-12, y, -10, P.darkWood, "matte");
    v.set(-12, y, -5, P.darkWood, "matte");
  }

  // right side window
  for (let z = -9; z <= -6; z++) {
    for (let y = 9; y <= 11; y++) v.clear(0, y, z);
  }
  for (let z = -8; z <= -7; z++) v.clear(0, 12, z);
  for (let z = -9; z <= -6; z++) {
    for (let y = 9; y <= 11; y++) v.set(-1, y, z, P.emit, "emissive");
  }
  for (let z = -8; z <= -7; z++) v.set(-1, 12, z, P.emit, "emissive");
  for (let z = -10; z <= -5; z++) {
    v.set(0, 8, z, P.darkWood, "matte");
    v.set(0, 13, z, P.darkWood, "matte");
  }
  for (let y = 8; y <= 12; y++) {
    v.set(0, y, -10, P.darkWood, "matte");
    v.set(0, y, -5, P.darkWood, "matte");
  }

  // back window
  for (let x = -7; x <= -4; x++) {
    for (let y = 9; y <= 11; y++) v.clear(x, y, -12);
  }
  for (let x = -6; x <= -5; x++) v.clear(x, 12, -12);
  for (let x = -7; x <= -4; x++) {
    for (let y = 9; y <= 11; y++) v.set(x, y, -11, P.emit, "emissive");
  }
  for (let x = -6; x <= -5; x++) v.set(x, 12, -11, P.emit, "emissive");
  for (let x = -8; x <= -3; x++) {
    v.set(x, 8, -12, P.darkWood, "matte");
    v.set(x, 13, -12, P.darkWood, "matte");
  }
  for (let y = 8; y <= 12; y++) {
    v.set(-8, y, -12, P.darkWood, "matte");
    v.set(-3, y, -12, P.darkWood, "matte");
  }

  // ---------- hub and four angled sails ----------
  v.box(-8, 19, -1, -4, 23, 2, P.darkWood, "matte");
  v.sphere(-6, 21, 2, 2, P.darkWood, "matte");
  v.box(-7, 20, -2, -5, 22, -1, P.darkWood, "matte");
  v.set(-6, 21, -2, P.metal, "metal");

  const hubX = -6, hubY = 21, hubZ = 4;
  const bladeAngles = [
    Math.PI / 6,
    Math.PI / 6 + Math.PI / 2,
    Math.PI / 6 + Math.PI,
    Math.PI / 6 + 3 * Math.PI / 2,
  ];
  const bl = 20, bw = 5, br = 3;

  for (const a of bladeAngles) {
    const ca = Math.cos(a), sa = Math.sin(a);
    const corners = [
      [hubX + ca * br - sa * (bw / 2), hubY + sa * br + ca * (bw / 2)],
      [hubX + ca * br + sa * (bw / 2), hubY + sa * br - ca * (bw / 2)],
      [hubX + ca * (br + bl) - sa * (bw / 2), hubY + sa * (br + bl) + ca * (bw / 2)],
      [hubX + ca * (br + bl) + sa * (bw / 2), hubY + sa * (br + bl) - ca * (bw / 2)],
    ];
    const minX = Math.floor(Math.min(...corners.map(c => c[0])));
    const maxX = Math.ceil(Math.max(...corners.map(c => c[0])));
    const minY = Math.floor(Math.min(...corners.map(c => c[1])));
    const maxY = Math.ceil(Math.max(...corners.map(c => c[1])));

    for (let gx = minX; gx <= maxX; gx++) {
      for (let gy = minY; gy <= maxY; gy++) {
        const dx = gx - hubX, dy = gy - hubY;
        const t = dx * ca + dy * sa;
        const w = -dx * sa + dy * ca;
        if (t >= br && t <= br + bl && w >= -bw / 2 && w <= bw / 2) {
          const t2 = t - br;
          const z = hubZ + Math.round(t2 * 0.15);
          const edge = (t2 < 0.5 || t2 > bl - 0.5 || w < -0.5 || w > bw / 2 - 0.5);
          const lattice = (Math.floor(t2) % 3 === 0 || Math.abs(w) < 0.6);
          const col = (edge || lattice) ? P.darkWood : (Math.random() < 0.15 ? P.canvasDark : P.canvas);
          v.set(gx, gy, z, col, "matte");
          v.set(gx, gy, z + 1, col, "matte");
        }
      }
    }

    // spoke connecting hub to blade root
    for (let r = 0; r <= br; r++) {
      const gx = Math.round(hubX + ca * r);
      const gy = Math.round(hubY + sa * r);
      v.set(gx, gy, hubZ, P.darkWood, "matte");
      v.set(gx, gy, hubZ + 1, P.darkWood, "matte");
    }
  }

  // ---------- foliage ----------
  // tree 1
  v.box(-23, 1, 13, -21, 6, 15, P.wood, "matte");
  v.line(-22, 6, 14, -26, 9, 12, P.wood, "matte");
  v.line(-22, 6, 14, -18, 9, 16, P.wood, "matte");
  v.sphere(-22, 8, 14, 5, P.grass, "matte");
  v.sphere(-24, 10, 13, 3, P.grassDark, "matte");
  v.sphere(-20, 9, 15, 3, P.grassLight, "matte");
  v.sphere(-22, 11, 14, 3, P.grassDark, "matte");

  // tree 2
  v.box(17, 1, -21, 19, 6, -19, P.wood, "matte");
  v.line(18, 6, -20, 14, 9, -22, P.wood, "matte");
  v.line(18, 6, -20, 22, 9, -18, P.wood, "matte");
  v.sphere(18, 8, -20, 4, P.grass, "matte");
  v.sphere(16, 9, -22, 3, P.grassDark, "matte");
  v.sphere(20, 9, -18, 3, P.grassLight, "matte");

  // tree 3
  v.box(-9, 1, -27, -7, 5, -25, P.wood, "matte");
  v.sphere(-8, 7, -26, 3.5, P.grass, "matte");
  v.sphere(-10, 8, -26, 2, P.grassDark, "matte");

  // shrubs
  const shrubs = [
    [-14, 24], [2, 26], [14, 24], [-26, 8], [24, 2],
    [-14, 30], [0, -28], [30, -6], [-32, -2],
  ];
  for (const [sx, sz] of shrubs) {
    const r = Math.hypot(sx, sz);
    const y = r <= 28 ? 1 : (r <= 33 ? 0 : -1);
    v.sphere(sx, y, sz, 2.5, P.grassDark, "matte");
    v.sphere(sx, y + 1, sz, 1.5, P.grassLight, "matte");
  }

  // rocks
  v.sphere(8, -1, -26, 3, P.rock, "matte");
  v.sphere(-30, 0, 6, 3, P.rock, "matte");
  v.sphere(28, -1, 8, 2.5, P.stoneDark, "matte");
  v.sphere(34, 0, -4, 2, P.rock, "matte");
  v.sphere(-20, -1, 30, 2.5, P.stone, "matte");

  // flowers and grass tufts
  const flowerCols = ["#ff77aa", "#ffcc33", "#ff5533", "#ff88dd"];
  for (let i = 0; i < 50; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * 30;
    const x = Math.round(r * Math.cos(a));
    const z = Math.round(r * Math.sin(a));
    if (Math.hypot(x, z) > 36) continue;
    if (x >= -11 && x <= 1 && z >= -2 && z <= 32) continue;
    if (x >= -13 && x <= 1 && z >= -13 && z <= -2) continue;
    if (Math.hypot(x - px, z - pz) <= 8) continue;
    const y = r <= 28 ? 1 : (r <= 33 ? 0 : -1);
    v.set(x, y + 1, z, pick(flowerCols), "matte");
  }

  for (let i = 0; i < 80; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * 32;
    const x = Math.round(r * Math.cos(a));
    const z = Math.round(r * Math.sin(a));
    if (Math.hypot(x, z) > 36) continue;
    if (x >= -11 && x <= 1 && z >= -2 && z <= 32) continue;
    if (x >= -13 && x <= 1 && z >= -13 && z <= -2) continue;
    if (Math.hypot(x - px, z - pz) <= 8) continue;
    const y = r <= 28 ? 1 : (r <= 33 ? 0 : -1);
    v.set(x, y + 1, z, P.grassLight, "matte");
  }

  // ---------- trailing roots and hanging vines ----------
  const roots = [
    [-6, -4], [-9, 2], [3, -7], [7, -2],
    [-2, 7], [9, 4], [-10, 5], [1, 9],
  ];
  for (const [sx, sz] of roots) {
    const start = -16 - ((sx + sz) % 3 + 3) % 3;
    const end = -27 - ((sx - sz) % 3 + 3) % 3;
    for (let i = 0; i < 2; i++) {
      const ox = i === 0 ? 0 : 1;
      const oz = i === 0 ? 1 : -1;
      const col = i === 0 ? P.root : P.vine;
      v.line(sx + ox, start, sz + oz, sx + ox, end, sz + oz, col, "matte");
    }
  }

  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + 0.35;
    const rx = Math.round(35 * Math.cos(a));
    const rz = Math.round(35 * Math.sin(a));
    const len = 4 + Math.floor(Math.random() * 4);
    for (let y = -1; y >= -1 - len; y--) {
      v.set(rx, y, rz, pick([P.vine, P.vineLight]), "matte");
      if (Math.random() < 0.3) v.set(rx + (Math.random() < 0.5 ? 1 : -1), y, rz, P.vineLight, "matte");
    }
  }
}
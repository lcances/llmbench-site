function build(v) {
  const C = {
    snow: "#f7fbff",
    snowSoft: "#e9f3fb",
    earth: "#4a3a2c",
    stoneDark: "#6f6459",
    stone: "#7a6e62",
    stoneLight: "#8a7d70",
    timber: "#3a2a1f",
    timberLight: "#5a4534",
    wall: "#f5e6c8",
    roofDark: "#2f2a33",
    roofLight: "#3a3440",
    glow: "#ffbf73",
    pine: "#2f5d3a",
    pineDark: "#295434",
    pineLight: "#356841",
    bark: "#4a3324",
    wood: "#8a6a4a",
    woodDark: "#6a4e37",
    smoke: "#d9d9d9",
    smokeDark: "#c4c4c4",
    ice: "#cfefff",
    metal: "#5a5a5a",
  };

  // ---------- helpers ----------
  function box(x0, y0, z0, x1, y1, z1, c, m) {
    v.box(x0, y0, z0, x1, y1, z1, c, m || "matte");
  }
  function clearBox(x0, y0, z0, x1, y1, z1) {
    for (let x = x0; x <= x1; x++)
      for (let y = y0; y <= y1; y++)
        for (let z = z0; z <= z1; z++) v.clear(x, y, z);
  }
  function paintNoise(x0, y0, z0, x1, y1, z1, palette, mat) {
    for (let x = x0; x <= x1; x++)
      for (let y = y0; y <= y1; y++)
        for (let z = z0; z <= z1; z++) {
          if (x === x0 || x === x1 || y === y0 || y === y1 || z === z0 || z === z1) {
            v.set(x, y, z, palette[Math.floor(Math.random() * palette.length)], mat || "matte");
          }
        }
  }
  function circle(cx, y, cz, r, c, m) {
    for (let dx = -r; dx <= r; dx++)
      for (let dz = -r; dz <= r; dz++)
        if (dx * dx + dz * dz <= r * r) v.set(cx + dx, y, cz + dz, c, m || "matte");
  }
  function randInt(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function choose(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // ---------- terrain ----------
  for (let x = -26; x <= 26; x++) {
    for (let z = -26; z <= 26; z++) {
      v.set(x, -1, z, C.earth, "matte");
      v.set(x, 0, z, Math.random() < 0.5 ? C.snow : C.snowSoft, "matte");
    }
  }

  // snow drifts
  for (let i = 0; i < 14; i++) {
    const cx = randInt(-22, 22);
    const cz = randInt(-22, 22);
    if (Math.abs(cx) < 14 && Math.abs(cz) < 11) continue;
    v.sphere(cx, 0, cz, randInt(2, 3), C.snow, "matte");
  }

  // alpine rocks
  const rocks = [ [-18, -20], [20, 18], [-20, 16], [18, -16], [23, 2], [-23, 4] ];
  for (const [rx, rz] of rocks) {
    v.sphere(rx, 0, rz, randInt(1, 2), C.stoneDark, "matte");
    v.sphere(rx, 0, rz, 1, C.snow, "matte");
  }

  // packed path to the entrance
  box(-2, 0, 9, 2, 0, 26, C.snowSoft, "matte");
  for (let z = 10; z <= 24; z += 3) v.set(randInt(-1, 1), 0, z, "#d8e8f5", "matte");

  // ---------- stepped stone foundation ----------
  box(-13, 1, -9, 13, 1, 11, C.stoneDark, "matte");
  box(-12, 2, -8, 12, 2, 10, C.stone, "matte");
  paintNoise(-13, 1, -9, 13, 1, 11, [C.stoneDark, C.stone, C.stoneLight], "matte");
  paintNoise(-12, 2, -8, 12, 2, 10, [C.stone, C.stoneLight, C.stoneDark], "matte");

  // ---------- two-story chalet walls ----------
  box(-9, 3, -5, 9, 12, 7, C.wall, "matte");
  clearBox(-7, 4, -3, 7, 11, 5);

  // stone base course on the outer walls
  for (let x = -9; x <= 9; x++) {
    v.set(x, 3, 7, C.stone, "matte");
    v.set(x, 3, -5, C.stone, "matte");
  }
  for (let z = -5; z <= 7; z++) {
    v.set(-9, 3, z, C.stone, "matte");
    v.set(9, 3, z, C.stone, "matte");
  }

  // ---------- timber framing ----------
  const frameX = [-9, -6, -2, 2, 6, 9];
  const frameZ = [-5, -1, 3, 7];
  const frameY = [7, 12];

  for (const z of [7, -5]) {
    for (const x of frameX) {
      for (let y = 3; y <= 12; y++) v.set(x, y, z, C.timber, "matte");
    }
    for (const y of frameY) {
      for (let x = -9; x <= 9; x++) v.set(x, y, z, C.timber, "matte");
    }
    v.line(-9, 3, z, -6, 7, z, C.timber, "matte");
    v.line(9, 3, z, 6, 7, z, C.timber, "matte");
  }
  for (const x of [-9, 9]) {
    for (const z of frameZ) {
      for (let y = 3; y <= 12; y++) v.set(x, y, z, C.timber, "matte");
    }
    for (const y of frameY) {
      for (let z = -5; z <= 7; z++) v.set(x, y, z, C.timber, "matte");
    }
    v.line(x, 3, -5, x, 7, 5, C.timber, "matte");
    v.line(x, 3, 7, x, 7, -1, C.timber, "matte");
  }

  // ---------- paned windows ----------
  function makeWindow(axis, outerCoord, u0, v0, u1, v1, glow) {
    const sign = outerCoord >= 0 ? 1 : -1;
    const innerCoord = outerCoord - sign;
    const wood = C.timber;

    // carve through the 2-voxel wall
    for (let u = u0; u <= u1; u++) {
      for (let vv = v0; vv <= v1; vv++) {
        if (axis === "z") {
          v.clear(u, vv, outerCoord);
          v.clear(u, vv, innerCoord);
        } else {
          v.clear(outerCoord, vv, u);
          v.clear(innerCoord, vv, u);
        }
      }
    }

    // recessed warm-glow pane
    for (let u = u0; u <= u1; u++) {
      for (let vv = v0; vv <= v1; vv++) {
        if (axis === "z") v.set(u, vv, innerCoord, glow, "emissive");
        else v.set(innerCoord, vv, u, glow, "emissive");
      }
    }

    // wooden frame on the outer face
    function setOuter(u, vv) {
      if (axis === "z") v.set(u, vv, outerCoord, wood, "matte");
      else v.set(outerCoord, vv, u, wood, "matte");
    }
    for (let u = u0 - 1; u <= u1 + 1; u++) {
      setOuter(u, v0 - 1);
      setOuter(u, v1 + 1);
    }
    for (let vv = v0; vv <= v1; vv++) {
      setOuter(u0 - 1, vv);
      setOuter(u1 + 1, vv);
    }

    // muntins (panes)
    const midU = Math.round((u0 + u1) / 2);
    const midV = Math.round((v0 + v1) / 2);
    for (let vv = v0; vv <= v1; vv++) setOuter(midU, vv);
    for (let u = u0; u <= u1; u++) setOuter(u, midV);

    // projecting wooden sill
    if (axis === "z") {
      for (let u = u0 - 1; u <= u1 + 1; u++) v.set(u, v0 - 1, outerCoord + sign, wood, "matte");
    } else {
      for (let u = u0 - 1; u <= u1 + 1; u++) v.set(outerCoord + sign, v0 - 1, u, wood, "matte");
    }
  }

  // front facade
  makeWindow("z", 7, -7, 4, -4, 6, C.glow);
  makeWindow("z", 7, 4, 4, 7, 6, C.glow);
  makeWindow("z", 7, -3, 9, 3, 11, C.glow);
  // back facade
  makeWindow("z", -5, -7, 4, -4, 6, C.glow);
  makeWindow("z", -5, 4, 4, 7, 6, C.glow);
  makeWindow("z", -5, -3, 9, 3, 11, C.glow);
  // side facades
  makeWindow("x", -9, -3, 4, -1, 6, C.glow);
  makeWindow("x", -9, 2, 4, 4, 6, C.glow);
  makeWindow("x", -9, 0, 9, 2, 11, C.glow);
  makeWindow("x", 9, -3, 4, -1, 6, C.glow);
  makeWindow("x", 9, 2, 4, 4, 6, C.glow);
  makeWindow("x", 9, 0, 9, 2, 11, C.glow);

  // ---------- glowing doorway, awning and lantern ----------
  clearBox(-1, 4, 6, 1, 7, 7);
  for (let x = -1; x <= 1; x++)
    for (let y = 4; y <= 7; y++) v.set(x, y, 5, C.glow, "emissive");

  const doorFrame = C.timber;
  for (let x = -2; x <= 2; x++) {
    v.set(x, 3, 7, doorFrame, "matte");
    v.set(x, 8, 7, doorFrame, "matte");
  }
  for (let y = 4; y <= 7; y++) {
    v.set(-2, y, 7, doorFrame, "matte");
    v.set(2, y, 7, doorFrame, "matte");
  }
  box(-3, 8, 8, 3, 8, 9, doorFrame, "matte");
  v.line(-2, 8, 8, -2, 6, 8, doorFrame, "matte");
  v.line(2, 8, 8, 2, 6, 8, doorFrame, "matte");

  // wall lantern beside the door
  for (let y = 0; y <= 6; y++) v.set(3, y, 8, doorFrame, "matte");
  v.set(3, 7, 8, C.glow, "emissive");
  box(2, 8, 7, 4, 8, 9, doorFrame, "matte");

  // ---------- carved upper balcony ----------
  box(-5, 7, 8, 5, 8, 10, C.woodDark, "matte");
  for (const x of [-5, -2, 2, 5]) {
    v.line(x, 7, 7, x, 5, 9, C.timber, "matte");
  }
  // railings
  box(-5, 11, 10, 5, 11, 10, C.timber, "matte");
  box(-5, 9, 10, 5, 9, 10, C.timber, "matte");
  box(-5, 9, 8, -5, 11, 10, C.timber, "matte");
  box(5, 9, 8, 5, 11, 10, C.timber, "matte");
  for (const x of [-5, -3, -1, 1, 3, 5]) {
    box(x, 9, 10, x, 11, 10, C.timber, "matte");
    v.set(x, 12, 10, C.timber, "matte");
  }
  // carved notches in the top rail
  for (let x = -4; x <= 4; x += 2) v.clear(x, 11, 10);
  // carved notches on the slab face
  for (let x = -4; x <= 4; x += 2) v.clear(x, 7, 8);
  // snow on deck and rails
  box(-5, 8, 8, 5, 8, 10, C.snow, "matte");
  box(-5, 12, 10, 5, 12, 10, C.snow, "matte");
  box(-5, 12, 8, -5, 12, 10, C.snow, "matte");
  box(5, 12, 8, 5, 12, 10, C.snow, "matte");

  // ---------- steep gabled roof ----------
  function ridgeY(x) {
    return 18 - Math.round((Math.abs(x) * 6) / 11);
  }

  for (let x = -11; x <= 11; x++) {
    for (let z = -7; z <= 9; z++) {
      const top = ridgeY(x);
      for (let y = 12; y <= top; y++) {
        const col = ((y + x) % 2 === 0) ? C.roofDark : C.roofLight;
        v.set(x, y, z, col, "matte");
      }
    }
  }

  // ridge beam and eave fascia
  box(0, 18, -7, 0, 18, 9, C.timber, "matte");
  for (let x = -11; x <= 11; x++) {
    v.set(x, 12, 9, C.timber, "matte");
    v.set(x, 12, -7, C.timber, "matte");
  }
  for (let z = -7; z <= 9; z++) {
    v.set(-11, 12, z, C.timber, "matte");
    v.set(11, 12, z, C.timber, "matte");
  }
  // gable outlines
  v.line(-11, 12, 9, 0, 18, 9, C.timber, "matte");
  v.line(11, 12, 9, 0, 18, 9, C.timber, "matte");
  v.line(-11, 12, -7, 0, 18, -7, C.timber, "matte");
  v.line(11, 12, -7, 0, 18, -7, C.timber, "matte");

  // ---------- thick drifted snow blanket ----------
  for (let x = -11; x <= 11; x++) {
    for (let z = -7; z <= 9; z++) {
      const top = ridgeY(x);
      if (Math.abs(x) < 11) {
        const thick = Math.min(2, Math.max(1, top - 12));
        for (let y = top - thick + 1; y <= top; y++) v.set(x, y, z, C.snow, "matte");
      }
      let drift = 1 + Math.floor(Math.random() * 2);
      if (Math.abs(x) <= 3) drift += 1;
      for (let y = top + 1; y <= top + drift; y++) v.set(x, y, z, C.snow, "matte");
    }
  }

  // snow rim around the eaves
  for (let z = -7; z <= 9; z++) {
    v.set(11, 13, z, C.snow, "matte");
    v.set(-11, 13, z, C.snow, "matte");
  }
  for (let x = -9; x <= 9; x++) {
    v.set(x, 13, 9, C.snow, "matte");
    v.set(x, 13, -7, C.snow, "matte");
  }

  // extra ridge drift
  for (let z = -7; z <= 9; z++) {
    v.set(0, 19, z, C.snow, "matte");
    v.set(0, 20, z, C.snow, "matte");
    v.set(1, 19, z, C.snow, "matte");
    v.set(-1, 19, z, C.snow, "matte");
  }
  // random roof drifts
  for (let i = 0; i < 12; i++) {
    const x = randInt(-9, 9);
    const z = randInt(-5, 7);
    const y = ridgeY(x) + 2 + Math.floor(Math.random() * 2);
    v.sphere(x, y, z, 1, C.snow, "matte");
  }

  // ---------- attic windows on the gables ----------
  function makeAtticWindow(zOut) {
    const x0 = -1, x1 = 1, y0 = 15, y1 = 16;
    const zInner = zOut + (zOut > 0 ? -1 : 1);
    for (let x = x0; x <= x1; x++) {
      for (let y = y0; y <= y1; y++) {
        v.clear(x, y, zOut);
        v.clear(x, y, zInner);
      }
    }
    for (let x = x0; x <= x1; x++)
      for (let y = y0; y <= y1; y++) v.set(x, y, zInner, C.glow, "emissive");

    const f = C.timber;
    for (let x = x0 - 1; x <= x1 + 1; x++) {
      v.set(x, y0 - 1, zOut, f, "matte");
      v.set(x, y1 + 1, zOut, f, "matte");
    }
    for (let y = y0; y <= y1; y++) {
      v.set(x0 - 1, y, zOut, f, "matte");
      v.set(x1 + 1, y, zOut, f, "matte");
    }
    v.set(0, y0, zOut, f, "matte");
    v.set(0, y1, zOut, f, "matte");
    v.set(-1, 15, zOut, f, "matte");
    v.set(1, 15, zOut, f, "matte");
  }
  makeAtticWindow(9);
  makeAtticWindow(-7);

  // ---------- stone chimney rising through the roof ----------
  const cx0 = 6, cx1 = 8, cz0 = 0, cz1 = 2, cy1 = 22;
  box(cx0, 12, cz0, cx1, cy1, cz1, C.stoneDark, "matte");
  paintNoise(cx0, 12, cz0, cx1, cy1, cz1, [C.stoneDark, C.stone, C.stoneLight], "matte");
  box(cx0 - 1, cy1, cz0 - 1, cx1 + 1, cy1, cz1 + 1, C.stoneLight, "matte");
  paintNoise(cx0 - 1, cy1, cz0 - 1, cx1 + 1, cy1, cz1 + 1, [C.stoneLight, C.stone], "matte");
  box(cx0, cy1 + 1, cz0, cx1, cy1 + 1, cz1, C.metal, "metal");
  box(cx0, cy1 + 2, cz0, cx1, cy1 + 2, cz1, C.snow, "matte");

  // snow collar around the chimney base
  for (let x = 4; x <= 10; x++) {
    for (let z = -2; z <= 4; z++) {
      if (x >= cx0 && x <= cx1 && z >= cz0 && z <= cz1) continue;
      const top = ridgeY(x);
      if (top >= 15) {
        v.set(x, 15, z, C.snow, "matte");
        v.set(x, 16, z, C.snow, "matte");
      }
    }
  }

  // ---------- icicles along every eave ----------
  for (let z = -7; z <= 9; z++) {
    if (z % 2 === 0) {
      const len = 1 + Math.floor(Math.random() * 3);
      for (let i = 1; i <= len; i++) {
        v.set(-11, 12 - i, z, C.ice, "glass");
        v.set(11, 12 - i, z, C.ice, "glass");
      }
    }
  }
  for (let x = -11; x <= 11; x++) {
    if (x % 2 === 0) {
      const len = 1 + Math.floor(Math.random() * 3);
      for (let i = 1; i <= len; i++) {
        v.set(x, 12 - i, 9, C.ice, "glass");
        v.set(x, 12 - i, -7, C.ice, "glass");
      }
    }
  }

  // ---------- curling chimney smoke ----------
  let sx = 7, sz = 1;
  for (let i = 0; i < 16; i++) {
    const y = 25 + i;
    const ang = i * 0.7;
    const rad = 0.8 + i * 0.05;
    sx = Math.round(7 + rad * Math.cos(ang) + i * 0.12);
    sz = Math.round(1 + rad * Math.sin(ang) - i * 0.05);
    const col = i % 2 === 0 ? C.smoke : C.smokeDark;
    if (i < 8) {
      v.sphere(sx, y, sz, 1, col, "matte");
      v.set(sx + 1, y, sz, col, "matte");
      v.set(sx, y + 1, sz, col, "matte");
    } else {
      v.set(sx, y, sz, col, "matte");
      v.set(sx + 1, y, sz, col, "matte");
      v.set(sx, y + 1, sz, col, "matte");
      v.set(sx + randInt(-1, 1), y + 1, sz + randInt(-1, 1), C.smoke, "matte");
    }
  }

  // ---------- snow-dusted pines ----------
  function drawPine(cx, cz, variant) {
    const greens = [C.pine, C.pineDark, C.pineLight];
    for (let y = 0; y <= 4; y++) v.set(cx, y, cz, C.bark, "matte");

    let layers;
    if (variant === "small") {
      layers = [
        { y: 3, r: 5, h: 2 },
        { y: 5, r: 4, h: 2 },
        { y: 7, r: 3, h: 2 },
        { y: 8, r: 2, h: 2 },
        { y: 9, r: 1, h: 2 },
      ];
    } else {
      layers = [
        { y: 4, r: 6, h: 3 },
        { y: 6, r: 5, h: 3 },
        { y: 8, r: 4, h: 3 },
        { y: 10, r: 3, h: 2 },
        { y: 11, r: 2, h: 2 },
        { y: 12, r: 1, h: 2 },
      ];
    }

    for (const L of layers) {
      const green = choose(greens);
      for (let dy = 0; dy < L.h; dy++) circle(cx, L.y + dy, cz, L.r, green, "matte");
      // snow cap on the top face of each tier
      circle(cx, L.y + L.h - 1, cz, L.r, C.snow, "matte");
      // dusted snow on the outer rim
      for (let dx = -L.r; dx <= L.r; dx++) {
        for (let dz = -L.r; dz <= L.r; dz++) {
          const d2 = dx * dx + dz * dz;
          if (d2 >= (L.r - 1) * (L.r - 1) && d2 <= L.r * L.r && Math.random() < 0.35) {
            v.set(cx + dx, L.y + Math.floor(Math.random() * L.h), cz + dz, C.snow, "matte");
          }
        }
      }
    }
    const last = layers[layers.length - 1];
    v.sphere(cx, last.y + last.h, cz, 1, C.snow, "matte");
    v.sphere(cx, 0, cz, 2, C.snow, "matte");
  }

  drawPine(-14, 10, "large");
  drawPine(15, 10, "large");
  drawPine(-15, -10, "large");
  drawPine(15, -10, "large");
  drawPine(-17, 1, "small");
  drawPine(17, 1, "small");
  drawPine(-20, 20, "small");
  drawPine(20, 20, "small");

  // ---------- front wooden steps ----------
  box(-2, 1, 10, 2, 2, 12, C.wood, "matte");
  box(-2, 0, 13, 2, 1, 15, C.wood, "matte");
  box(-2, 0, 16, 2, 0, 18, C.wood, "matte");
  box(-2, 2, 10, 2, 2, 12, C.snow, "matte");
  box(-2, 1, 13, 2, 1, 15, C.snow, "matte");
  box(-2, 0, 16, 2, 0, 18, C.snow, "matte");
  for (let z = 10; z <= 12; z++) v.set(-2, 1, z, C.woodDark, "matte");
  for (let z = 13; z <= 15; z++) v.set(-2, 0, z, C.woodDark, "matte");
  for (let z = 16; z <= 18; z++) v.set(-2, 0, z, C.woodDark, "matte");

  // ---------- firewood stack ----------
  function drawLog(x0, x1, y0, z0) {
    for (let x = x0; x <= x1; x++) {
      for (let dy = 0; dy <= 1; dy++) {
        for (let dz = 0; dz <= 1; dz++) {
          const col = (x === x0 || x === x1) ? "#d8bb90" : C.woodDark;
          v.set(x, y0 + dy, z0 + dz, col, "matte");
        }
      }
    }
    v.set(x0, y0, z0, C.timber, "matte");
    v.set(x1, y0 + 1, z0 + 1, C.timber, "matte");
  }
  drawLog(4, 8, 1, 10);
  drawLog(4, 8, 1, 12);
  drawLog(4, 8, 1, 14);
  drawLog(5, 7, 3, 11);
  box(5, 5, 11, 7, 5, 12, C.snow, "matte");
  v.set(4, 2, 10, C.snow, "matte");
  v.set(8, 2, 10, C.snow, "matte");
  v.set(4, 2, 15, C.snow, "matte");
  v.set(8, 2, 15, C.snow, "matte");
  for (let i = 0; i < 8; i++) {
    const x = randInt(4, 8), y = randInt(1, 4), z = randInt(10, 15);
    if (Math.random() < 0.5) v.set(x, y, z, C.snow, "matte");
  }

  // ---------- final snow details ----------
  for (let x = -12; x <= 12; x++) {
    v.set(x, 2, -8, C.snow, "matte");
    v.set(x, 2, 10, C.snow, "matte");
  }
  for (let z = -8; z <= 10; z++) {
    v.set(-12, 2, z, C.snow, "matte");
    v.set(12, 2, z, C.snow, "matte");
  }
  for (let i = 0; i < 20; i++) {
    const x = randInt(-12, 12);
    const z = randInt(-8, 10);
    if (x >= -9 && x <= 9 && z >= -5 && z <= 7) continue;
    v.set(x, 2, z, C.snow, "matte");
  }
}
function build(v) {
  const rnd = Math.random;

  /* ---------------- palette ---------------- */
  const SNOW   = "#f7fbff";
  const SNOW_S = "#e8f0fa";
  const SNOW_D = "#d6e3f1";
  const DIRT   = "#6d5b45";
  const DIRT_D = "#55463a";
  const ROCK   = "#847d70";
  const ROCK_L = "#9d9685";
  const ROCK_D = "#665f52";
  const PATH   = "#b6bcc4";
  const WOOD_D = "#4a3527";
  const WOOD_D2= "#372818";
  const WOOD_M = "#8b6440";
  const WOOD_L = "#c9a26b";
  const LOGEND = "#dcb98a";
  const WALL   = "#f2e4c8";
  const WALL2  = "#e7d5b1";
  const SHING  = "#4b4038";
  const SHING_D= "#3a302a";
  const GLOW   = "#ffc96e";
  const GLOW_L = "#ffe3a6";
  const PINE   = "#2f6b3f";
  const PINE_D = "#244f31";
  const TRUNK  = "#5c4030";
  const ICE    = "#d4ecf8";
  const IRON   = "#494952";
  const FLOWER = "#c9384f";
  const SMOKE  = "#c7ccd4";
  const SMOKE_L= "#dfe3e9";

  /* ---------------- terrain ---------------- */
  const GR = 40;
  function groundH(x, z) {
    if (Math.abs(x) <= 19 && Math.abs(z) <= 16) return 0;
    const d = Math.hypot(x, z);
    let h = 1.4 * Math.sin(x * 0.17 + 0.6) + 1.2 * Math.cos(z * 0.14 - 0.3)
          + 0.9 * Math.sin((x + z) * 0.08);
    h = Math.round(h);
    if (d > 33) h -= Math.round((d - 33) * 1.3);
    return Math.max(-3, Math.min(3, h));
  }
  for (let x = -GR; x <= GR; x++) {
    for (let z = -GR; z <= GR; z++) {
      if (Math.hypot(x, z) > GR) continue;
      const h = groundH(x, z);
      for (let y = -3; y <= h; y++) {
        let c;
        if (y === h) c = (rnd() < 0.10 ? SNOW_S : SNOW);
        else if (y === h - 1) c = DIRT;
        else if (y === h - 2) c = DIRT_D;
        else c = ROCK;
        v.set(x, y, z, c);
      }
    }
  }
  /* wind drifts + bumps */
  for (let x = -GR; x <= GR; x++) {
    for (let z = -GR; z <= GR; z++) {
      if (Math.hypot(x, z) > GR - 1) continue;
      const near = Math.max(Math.abs(x), Math.abs(z));
      if (near <= 18) continue;
      const h = groundH(x, z);
      const n = Math.sin(x * 0.33 + 1.1) * Math.cos(z * 0.29 - 0.4);
      if (n > 0.45) v.set(x, h + 1, z, SNOW);
      if (n > 0.9) v.set(x, h + 2, z, SNOW_S);
      if (rnd() < 0.012) v.set(x, h + 1, z, SNOW_D);
    }
  }
  /* stepping-stone path down the slope */
  for (let z = 18; z <= 34; z++) {
    const w = 2 + (z % 6 === 0 ? 1 : 0);
    for (let x = -w; x <= w; x++) {
      const h = groundH(x, z);
      v.set(x, h, z, rnd() < 0.3 ? SNOW_S : PATH);
    }
  }

  /* ---------------- stone foundation ---------------- */
  function stoneBox(x0, y0, z0, x1, y1, z1) {
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++)
        for (let z = z0; z <= z1; z++) {
          const r = rnd();
          v.set(x, y, z, r < 0.13 ? ROCK_L : (r < 0.34 ? ROCK_D : ROCK));
        }
  }
  stoneBox(-17, 1, -14, 17, 1, 14);
  stoneBox(-15, 2, -12, 15, 3, 12);
  /* snow dusting on the exposed lower step */
  for (let x = -17; x <= 17; x++)
    for (let z = -14; z <= 14; z++) {
      if (Math.abs(x) <= 15 && Math.abs(z) <= 12) continue;
      if (rnd() < 0.32) v.set(x, 2, z, SNOW);
    }
  /* snow banks hugging the foundation */
  for (let x = -18; x <= 18; x += 3) {
    v.sphere(x, 1, 16, 1.1 + rnd() * 0.8, SNOW);
    v.sphere(x, 1, -16, 1.1 + rnd() * 0.8, SNOW);
  }
  for (let z = -14; z <= 14; z += 4) {
    v.sphere(19, 1, z, 1.0 + rnd() * 0.8, SNOW);
    v.sphere(-19, 1, z, 1.0 + rnd() * 0.8, SNOW);
  }

  /* ---------------- front steps + lantern posts ---------------- */
  for (let i = 0; i < 3; i++) {
    const top = 1 + i;
    const z0 = 16 - 2 * i;
    const z1 = (i < 2 ? 17 - 2 * i : 13);
    for (let x = -5; x <= 5; x++)
      for (let z = z0; z <= z1; z++)
        for (let y = 1; y <= top; y++)
          v.set(x, y, z, (y === top) ? ((x % 3 === 0) ? WOOD_M : WOOD_L) : WOOD_D);
  }
  for (const sx of [-6, 6]) {
    for (let y = 1; y <= 6; y++) v.set(sx, y, 17, WOOD_D2);
    v.set(sx, 7, 17, GLOW_L, "emissive");
    for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1]]) v.set(sx + d[0], 7, 17 + d[1], IRON);
    v.set(sx, 8, 17, IRON);
  }

  /* ---------------- porch deck + firewood ---------------- */
  for (let x = -11; x <= 11; x++)
    for (let z = 11; z <= 15; z++)
      v.set(x, 3, z, (x % 2 === 0) ? WOOD_L : WOOD_M);
  for (let x = 6; x <= 10; x++)
    for (let y = 4; y <= 6; y++)
      for (let z = 11; z <= 12; z++)
        v.set(x, y, z, ((x + y + z) % 2 === 0) ? WOOD_L : WOOD_D);
  for (let x = 6; x <= 10; x++)
    for (let y = 4; y <= 6; y++)
      v.set(x, y, 13, ((x * 3 + y) % 2 === 0) ? LOGEND : WOOD_M);
  for (let x = 6; x <= 10; x++) if (rnd() < 0.7) v.set(x, 7, 11 + ((rnd() * 2) | 0), SNOW);

  /* ---------------- chalet walls ---------------- */
  v.hollowBox(-13, 4, -10, 13, 12, 10, WALL);
  v.hollowBox(-13, 13, -10, 13, 22, 10, WALL2);

  /* ---------------- windows ---------------- */
  function paneZ(x0, x1, y0, y1, z, face) {
    const inner = (x0 + x1) >> 1;
    const midy = (y0 + y1) >> 1;
    for (let x = x0; x <= x1; x++)
      for (let y = y0; y <= y1; y++) {
        const edge = (x === x0 || x === x1 || y === y0 || y === y1);
        const mull = (x === inner && x !== x0 && x !== x1) || (y === midy && y !== y0 && y !== y1);
        if (edge || mull) v.set(x, y, z, WOOD_D);
        else v.set(x, y, z, (y > midy ? GLOW_L : GLOW), "emissive");
      }
    for (let x = x0; x <= x1; x++) {
      v.set(x, y1 + 1, z, WOOD_D);
      v.set(x, y0 - 1, z, WOOD_D);
    }
    const sz = face * 1;
    for (let x = x0 - 1; x <= x1 + 1; x++) v.set(x, y0 - 1, z + sz, WOOD_D);
    for (let y = y0; y <= y1; y++) { v.set(x0 - 1, y, z + sz, WOOD_D); v.set(x1 + 1, y, z + sz, WOOD_D); }
  }
  function paneX(z0, z1, y0, y1, x, face) {
    const inner = (z0 + z1) >> 1;
    const midy = (y0 + y1) >> 1;
    for (let z = z0; z <= z1; z++)
      for (let y = y0; y <= y1; y++) {
        const edge = (z === z0 || z === z1 || y === y0 || y === y1);
        const mull = (z === inner) || (y === midy);
        if (edge || mull) v.set(x, y, z, WOOD_D);
        else v.set(x, y, z, (y > midy ? GLOW_L : GLOW), "emissive");
      }
    const sx = face * 1;
    for (let z = z0 - 1; z <= z1 + 1; z++) v.set(x + sx, y1 + 1, z, WOOD_D);
    for (let z = z0 - 1; z <= z1 + 1; z++) v.set(x + sx, y0 - 1, z, WOOD_D);
    for (let y = y0; y <= y1; y++) { v.set(x + sx, y, z0 - 1, WOOD_D); v.set(x + sx, y, z1 + 1, WOOD_D); }
  }
  /* first floor */
  paneZ(-10, -6, 6, 10, 10, 1);
  paneZ(6, 10, 6, 10, 10, 1);
  paneZ(-10, -6, 6, 10, -10, -1);
  paneZ(6, 10, 6, 10, -10, -1);
  paneX(-6, -2, 6, 10, 13, 1);
  paneX(2, 6, 6, 10, 13, 1);
  paneX(-6, -2, 6, 10, -13, -1);
  paneX(2, 6, 6, 10, -13, -1);
  /* second floor (front pair opens on the balcony) */
  paneZ(-7, -3, 15, 19, 10, 1);
  paneZ(3, 7, 15, 19, 10, 1);
  paneZ(-7, -3, 15, 19, -10, -1);
  paneZ(3, 7, 15, 19, -10, -1);
  paneX(-5, -1, 15, 19, 13, 1);
  paneX(1, 5, 15, 19, 13, 1);
  paneX(-5, -1, 15, 19, -13, -1);
  paneX(1, 5, 15, 19, -13, -1);

  /* ---------------- doorway (glowing, paned) ---------------- */
  for (let x = -2; x <= 2; x++)
    for (let y = 4; y <= 10; y++)
      for (let z = 9; z <= 11; z++) v.clear(x, y, z);
  for (let x = -2; x <= 2; x++) {
    v.set(x, 4, 10, WOOD_D);
    v.set(x, 10, 10, (x === 0 || Math.abs(x) === 2) ? WOOD_D : GLOW_L, (x === 0 || Math.abs(x) === 2) ? "matte" : "emissive");
  }
  for (let y = 5; y <= 9; y++) { v.set(-2, y, 10, WOOD_D); v.set(2, y, 10, WOOD_D); }
  for (let y = 5; y <= 9; y++)
    for (let x = -1; x <= 1; x++)
      v.set(x, y, 10, ((x + y) % 2 === 0) ? WOOD_M : WOOD_D);
  v.set(-1, 7, 10, GLOW_L, "emissive");
  v.set(1, 7, 10, GLOW_L, "emissive");
  v.set(-1, 8, 10, GLOW, "emissive");
  v.set(1, 8, 10, GLOW, "emissive");
  v.set(0, 9, 10, IRON);
  /* door surround */
  for (let y = 4; y <= 11; y++) { v.set(-3, y, 10, WOOD_D); v.set(3, y, 10, WOOD_D); }
  for (let x = -3; x <= 3; x++) v.set(x, 11, 10, WOOD_D);
  for (let x = -2; x <= 2; x++) v.set(x, 12, 10, WOOD_D);
  /* bracket lantern beside the door */
  v.line(4, 9, 11, 4, 9, 13, IRON, "metal");
  v.set(4, 8, 13, GLOW_L, "emissive");
  for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1]]) v.set(4 + d[0], 8, 13 + d[1], IRON, "metal");
  v.set(4, 9, 13, IRON, "metal");

  /* ---------------- timber frame ---------------- */
  for (const z of [10, -10]) {
    for (let x = -13; x <= 13; x++) {
      v.set(x, 4, z, WOOD_D);
      v.set(x, 12, z, WOOD_D);
      v.set(x, 13, z, WOOD_D);
      v.set(x, 17, z, WOOD_D);
      v.set(x, 22, z, WOOD_D);
      if (Math.abs(x) % 5 === 0) {
        for (let y = 5; y <= 11; y++) v.set(x, y, z, WOOD_D);
        for (let y = 14; y <= 21; y++) v.set(x, y, z, WOOD_D);
      }
    }
    for (const x of [-13, 13]) for (let y = 4; y <= 22; y++) v.set(x, y, z, WOOD_D);
  }
  for (const x of [13, -13]) {
    for (let z = -10; z <= 10; z++) {
      v.set(x, 4, z, WOOD_D);
      v.set(x, 12, z, WOOD_D);
      v.set(x, 13, z, WOOD_D);
      v.set(x, 17, z, WOOD_D);
      v.set(x, 22, z, WOOD_D);
    }
    for (const z of [-10, 10]) for (let y = 4; y <= 22; y++) v.set(x, y, z, WOOD_D);
    for (let z = -9; z <= 9; z += 6) {
      for (let y = 5; y <= 11; y++) v.set(x, y, z, WOOD_D);
      for (let y = 14; y <= 21; y++) v.set(x, y, z, WOOD_D);
    }
    v.line(x, 5, -9, x, 11, -3, WOOD_D);
    v.line(x, 11, -9, x, 5, -3, WOOD_D);
    v.line(x, 5, 3, x, 11, 9, WOOD_D);
    v.line(x, 11, 3, x, 5, 9, WOOD_D);
  }

  /* ---------------- balcony ---------------- */
  for (let x = -11; x <= 11; x++)
    for (let z = 11; z <= 15; z++)
      v.set(x, 13, z, (z % 2 === 0) ? WOOD_L : WOOD_M);
  for (let z = 11; z <= 15; z++) { v.set(-11, 13, z, WOOD_D); v.set(11, 13, z, WOOD_D); }
  /* railing */
  for (let x = -11; x <= 11; x++) { v.set(x, 16, 15, WOOD_D); v.set(x, 14, 15, WOOD_D2); }
  for (let x = -11; x <= 11; x += 2) v.set(x, 15, 15, WOOD_L);
  for (let z = 11; z <= 15; z++) { v.set(-11, 16, z, WOOD_D); v.set(11, 16, z, WOOD_D); v.set(-11, 14, z, WOOD_D2); v.set(11, 14, z, WOOD_D2); }
  for (let z = 12; z <= 14; z += 2) { v.set(-11, 15, z, WOOD_L); v.set(11, 15, z, WOOD_L); }
  /* corner + support posts and braces */
  for (const px of [-10, 10]) {
    for (let y = 4; y <= 12; y++) v.set(px, y, 14, WOOD_D);
    v.line(px, 11, 14, px, 5, 10, WOOD_D);
  }
  for (const px of [-11, 11]) for (let y = 14; y <= 16; y++) v.set(px, y, 15, WOOD_D);
  /* geranium boxes */
  for (const bx of [-9, 9]) {
    for (let x = bx - 2; x <= bx + 2; x++) {
      v.set(x, 14, 15, WOOD_M);
      v.set(x, 15, 15, WOOD_D2);
      for (let k = 0; k < 2; k++) {
        v.set(x, 16, 15, rnd() < 0.55 ? FLOWER : PINE);
        if (rnd() < 0.6) v.set(x, 17, 15, rnd() < 0.4 ? FLOWER : PINE_D);
      }
    }
  }

  /* ---------------- roof ---------------- */
  const HALF = 17, EAVE = 23;
  const yr = (x) => EAVE + (HALF - Math.abs(x));
  for (let x = -HALF; x <= HALF; x++) {
    const y0 = yr(x);
    for (let z = -13; z <= 13; z++) {
      v.set(x, y0, z, SHING);
      v.set(x, y0 - 1, z, SHING_D);
      if (Math.abs(x) <= 15 && Math.abs(z) <= 11) {
        v.set(x, y0 + 1, z, (rnd() < 0.18 ? SNOW_S : SNOW));
        v.set(x, y0 + 2, z, SNOW_S);
        if (Math.abs(x) <= 4 && rnd() < 0.6) v.set(x, y0 + 3, z, SNOW);
      }
    }
    /* soffit under the overhang */
    if (Math.abs(x) > 13) for (let z = -13; z <= 13; z++) v.set(x, y0 - 2, z, WOOD_D2);
  }
  /* ridge cap */
  for (let z = -14; z <= 14; z++) {
    v.set(0, 40, z, SHING_D);
    v.set(0, 41, z, SNOW);
    if (Math.abs(z) <= 12) v.set(0, 42, z, SNOW_S);
  }

  /* ---------------- gables ---------------- */
  function gable(z, face) {
    for (let x = -13; x <= 13; x++) {
      const top = yr(x) - 2;
      for (let y = 23; y <= top; y++) v.set(x, y, z, WALL2);
    }
    for (let x = -13; x <= 13; x++) v.set(x, 23, z, WOOD_D);
    const zf = z + face;
    for (let y = 23; y <= 37; y++) { v.set(0, y, zf, WOOD_D); }
    v.line(-9, 24, zf, 0, 34, zf, WOOD_D);
    v.line(9, 24, zf, 0, 34, zf, WOOD_D);
    v.line(-6, 24, zf, -6, 30, zf, WOOD_D);
    v.line(6, 24, zf, 6, 30, zf, WOOD_D);
    /* attic window */
    for (let x = -1; x <= 1; x++)
      for (let y = 30; y <= 32; y++)
        v.set(x, y, zf, (x === 0 || y === 31) ? GLOW : WOOD_D, (x === 0 || y === 31) ? "emissive" : "matte");
    for (let x = -2; x <= 2; x++) { v.set(x, 33, zf, WOOD_D); v.set(x, 29, zf, WOOD_D); }
    v.set(-2, 31, zf, WOOD_D); v.set(2, 31, zf, WOOD_D);
  }
  gable(10, 1);
  gable(-10, -1);

  /* knee-wall band where the roof springs above the side walls */
  for (const x of [13, -13])
    for (let z = -10; z <= 10; z++)
      for (let y = 23; y <= yr(13) - 2; y++) v.set(x, y, z, WALL2);
  for (const x of [13, -13])
    for (let z = -10; z <= 10; z += 5)
      for (let y = 23; y <= yr(13) - 2; y++) v.set(x, y, z, WOOD_D);

  /* ---------------- icicles ---------------- */
  for (let z = -13; z <= 13; z++) {
    if (z % 2 !== 0) continue;
    const len = 1 + ((rnd() * 4) | 0);
    for (let k = 0; k < len; k++) {
      v.set(18, 20 - k, z, ICE, "glass");
      v.set(-18, 20 - k, z, ICE, "glass");
    }
  }
  for (let x = -14; x <= 14; x += 2) {
    const len = 1 + ((rnd() * 3) | 0);
    for (let k = 0; k < len; k++) {
      v.set(x, yr(x) - 3 - k, 13, ICE, "glass");
      v.set(x, yr(x) - 3 - k, -13, ICE, "glass");
    }
  }

  /* ---------------- chimney + smoke ---------------- */
  const CX0 = 4, CX1 = 8, CZ0 = -5, CZ1 = -1;
  for (let y = 12; y <= 46; y++)
    for (let x = CX0; x <= CX1; x++)
      for (let z = CZ0; z <= CZ1; z++) {
        const edge = (x === CX0 || x === CX1 || z === CZ0 || z === CZ1);
        if (!edge) continue;
        const r = rnd();
        v.set(x, y, z, r < 0.15 ? ROCK_L : (r < 0.35 ? ROCK_D : ROCK));
      }
  for (let x = CX0; x <= CX1; x++)
    for (let z = CZ0; z <= CZ1; z++) {
      v.set(x, 47, z, ROCK_L);
      if (x > CX0 && x < CX1 && z > CZ0 && z < CZ1) v.set(x, 47, z, SHING_D);
    }
  for (let x = CX0 - 1; x <= CX1 + 1; x++)
    for (let z = CZ0 - 1; z <= CZ1 + 1; z++)
      v.set(x, 48, z, rnd() < 0.2 ? ROCK_D : ROCK_L);
  for (let x = 6; x <= 7; x++) for (let z = -4; z <= -2; z++) v.set(x, 48, z, SHING_D);
  for (let x = CX0 - 1; x <= CX1 + 1; x++) if (rnd() < 0.7) v.set(x, 49, CZ0, SNOW);

  /* curling smoke */
  for (let i = 0; i < 26; i++) {
    const t = i / 25;
    const cx = 6.5 + Math.sin(i * 0.36) * 2.0 + i * 0.30;
    const cy = 51 + i * 1.6;
    const cz = -3 + Math.cos(i * 0.30) * 1.7 - i * 0.10;
    const r = 0.9 + t * 2.6;
    const ri = Math.ceil(r);
    for (let dx = -ri; dx <= ri; dx++)
      for (let dy = -ri; dy <= ri; dy++)
        for (let dz = -ri; dz <= ri; dz++) {
          const d2 = dx * dx + dy * dy * 1.4 + dz * dz;
          if (d2 > r * r) continue;
          if (rnd() > 0.92 - t * 0.45) continue;
          v.set(Math.round(cx + dx), Math.round(cy + dy), Math.round(cz + dz),
                (rnd() < 0.35 ? SMOKE_L : SMOKE));
        }
  }

  /* ---------------- snow-dusted pines ---------------- */
  function pine(cx, cz, h) {
    const by = groundH(cx, cz);
    const trunk = Math.max(3, Math.round(h * 0.20));
    for (let y = by - 1; y < by + trunk; y++) v.set(cx, y, cz, TRUNK);
    v.sphere(cx, by, cz, 1.6, SNOW);
    const y0 = by + trunk - 1;
    const y1 = by + h;
    const maxR = Math.max(2, Math.round(h * 0.32));
    const rad = [];
    for (let y = y0; y <= y1; y++) {
      const t = (y - y0) / Math.max(1, (y1 - y0));
      let r = Math.round(maxR * (1 - t) * 0.95 + 0.4);
      r = Math.max(1, Math.min(maxR, r));
      rad.push(r);
    }
    for (let i = 0; i < rad.length; i++) {
      const y = y0 + i, r = rad[i];
      const rn = (i + 1 < rad.length) ? rad[i + 1] : 0;
      for (let dx = -r; dx <= r; dx++)
        for (let dz = -r; dz <= r; dz++) {
          const d2 = dx * dx + dz * dz;
          if (d2 > r * r) continue;
          let c;
          if (d2 > rn * rn || i === rad.length - 1) c = (rnd() < 0.18 ? SNOW_S : SNOW);
          else if (rnd() < 0.10) c = SNOW_S;
          else c = (rnd() < 0.22 ? PINE_D : PINE);
          v.set(cx + dx, y, cz + dz, c);
        }
    }
    v.set(cx, y1 + 1, cz, SNOW);
  }
  const trees = [
    [-26, -4, 21], [-30, 8, 15], [-21, 14, 11], [25, -6, 22], [29, 7, 16], [20, 16, 10],
    [-23, -18, 18], [22, -17, 17], [0, -25, 20], [-11, -24, 13], [12, -23, 12],
    [-34, -14, 12], [33, -13, 11]
  ];
  for (const t of trees) pine(t[0], t[1], t[2]);

  /* snow drifts at tree bases + a few stray boulders */
  for (const t of trees) {
    if (rnd() < 0.7) v.sphere(t[0] + 2, groundH(t[0] + 2, t[1] + 1), t[1] + 1, 1.2, SNOW);
  }
  for (const b of [[-15, 22], [17, 20], [-30, 20], [28, 20]]) {
    const by = groundH(b[0], b[1]);
    v.sphere(b[0], by + 1, b[1], 1.4, ROCK);
    v.set(b[0], by + 2, b[1], SNOW);
  }
}
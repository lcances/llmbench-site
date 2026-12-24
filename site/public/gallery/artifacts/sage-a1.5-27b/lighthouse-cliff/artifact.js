function build(v) {
  const LX = -4, LZ = -2, OCEAN = 52;

  /* ---------------- deterministic helpers ---------------- */
  function h2(x, z) {
    let h = (Math.imul(x, 374761393) + Math.imul(z, 668265263)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967295;
  }
  function n2(x, z) {
    const xi = Math.floor(x), zi = Math.floor(z);
    const xf = x - xi, zf = z - zi;
    const u = xf * xf * (3 - 2 * xf), w = zf * zf * (3 - 2 * zf);
    const a = h2(xi, zi), b = h2(xi + 1, zi), c = h2(xi, zi + 1), d = h2(xi + 1, zi + 1);
    return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
  }
  function fall(d, a, b) {
    if (d <= a) return 1;
    if (d >= b) return 0;
    return Math.pow(1 - (d - a) / (b - a), 1.2);
  }
  function key(x, z) { return x + "," + z; }

  /* ---------------- cliff height field ---------------- */
  const H = {};
  for (let x = -34; x <= 34; x++) {
    for (let z = -34; z <= 34; z++) {
      const d0 = Math.hypot(x + 4, z + 2);
      const d1 = Math.hypot(x - 12, z - 8);
      const d2 = Math.hypot(x + 15, z + 11);
      const d3 = Math.hypot(x + 2, z - 15);
      const d4 = Math.hypot(x - 10, z - 14);
      let h = Math.max(
        21 * fall(d0, 8, 20),
        18 * fall(d1, 4, 15),
        14 * fall(d2, 2, 10),
        13 * fall(d3, 2, 9),
        13 * fall(d4, 2, 9)
      );
      const amp = Math.min(1, Math.max(0, d0 - 6) / 6) * 5;
      h += (n2(x * 0.22, z * 0.22) - 0.5) * amp;
      h += (n2(x * 0.7, z * 0.7) - 0.5) * amp * 0.25;
      if (d0 <= 10) h = Math.min(h, 18);
      if (x >= 7 && x <= 17 && z >= 3 && z <= 13) h = Math.min(h, 18);
      H[key(x, z)] = h < 0.25 ? -1 : Math.min(h, 24);
    }
  }

  /* ---------------- palettes ---------------- */
  const ROCK_C = ["#191b20", "#202228", "#2a2c32", "#34363c", "#3f4147", "#4a4c52", "#56585e", "#63656b", "#707278", "#7d7f85"];
  const WATER_C = ["#0d5c7a", "#12779a", "#1f92b0", "#39a9c4"];
  const GRASS_C = ["#3f6b2e", "#4d7d37", "#5c8c40", "#6b9c49", "#7fa856"];
  const WOOD_C = ["#7a6a52", "#6b5c47", "#83735f", "#756650"];

  function rockColor(y, basalt, j) {
    let idx = Math.floor((y + 5) / 2.4);
    if (basalt) idx = Math.max(0, idx - 2);
    if (j > 0.9) idx++;
    else if (j < 0.1) idx--;
    return ROCK_C[Math.max(0, Math.min(9, idx))];
  }

  /* ---------------- ocean, seabed and cliff rock ---------------- */
  for (let x = -OCEAN; x <= OCEAN; x++) {
    for (let z = -OCEAN; z <= OCEAN; z++) {
      const h = H[key(x, z)];
      if (h !== undefined && h >= 0) {
        const top = Math.floor(h);
        const basalt = h2(x, z) > 0.74;
        for (let y = -5; y <= top; y++) {
          v.set(x, y, z, rockColor(y, basalt, h2(x * 7 + y, z * 5 - y)), "matte");
        }
      } else {
        const sh = h2(x * 3 + 7, z * 3 + 1);
        const dark = sh > 0.9;
        v.set(x, -5, z, dark ? "#a89871" : (sh > 0.5 ? "#c6b78f" : "#b6a67f"), "matte");
        v.set(x, -4, z, dark ? "#8f8568" : (sh > 0.4 ? "#cdbf98" : "#c2b28a"), "matte");
        const wv = h2(x * 5 + 3, z * 5 + 7);
        for (let y = -3; y <= 0; y++) {
          let c = WATER_C[y + 3];
          if (y === 0) c = wv > 0.7 ? "#45b2cc" : (wv > 0.35 ? "#39a9c4" : "#2fa3c0");
          v.set(x, y, z, c, "glass");
        }
      }
    }
  }

  /* ---------------- coastal grass ---------------- */
  for (let x = -34; x <= 34; x++) {
    for (let z = -34; z <= 34; z++) {
      const h = H[key(x, z)];
      if (h === undefined || h < 0.25) continue;
      const top = Math.floor(h);
      if (top < 13) continue;
      if (x >= LX - 9 && x <= LX + 9 && z >= LZ - 9 && z <= LZ + 9) continue;
      if (x >= 7 && x <= 17 && z >= 3 && z <= 13) continue;
      if (h2(x * 7 + 3, z * 5 + 11) < 0.4) continue;
      const gi = Math.floor(h2(x * 3 + 1, z * 3 + 2) * GRASS_C.length) % GRASS_C.length;
      const gc = GRASS_C[gi];
      v.set(x, top, z, gc, "matte");
      if (h2(x * 11 + 5, z * 7 + 3) > 0.6) v.set(x, top + 1, z, gc, "matte");
      if (h2(x * 13 + 7, z * 11 + 9) > 0.8) {
        const gc2 = GRASS_C[(gi + 1) % GRASS_C.length];
        v.set(x + 1, top, z, gc2, "matte");
        v.set(x, top, z + 1, gc2, "matte");
      }
    }
  }

  /* ---------------- boulders ---------------- */
  function addBoulder(x, z, r, c, water) {
    const hh = H[key(x, z)];
    const by = !water && hh !== undefined && hh >= 0.25 ? Math.floor(hh) : 0;
    v.sphere(x, by, z, r, c, "matte");
  }
  for (let i = 0; i < 30; i++) {
    const a = h2(i, 17) * Math.PI * 2;
    const rr = 9 + h2(i, 23) * 13;
    const bx = Math.round(LX + Math.cos(a) * rr);
    const bz = Math.round(LZ + Math.sin(a) * rr);
    const bb = H[key(bx, bz)];
    if (bx >= 7 && bx <= 17 && bz >= 3 && bz <= 13) continue;
    if (bx >= LX - 10 && bx <= LX + 10 && bz >= LZ - 10 && bz <= LZ + 10) continue;
    if (bx >= 17 && bz >= 8 && bx <= 40 && bz <= 27) continue;
    const rB = 1.5 + h2(i, 29) * 2.3;
    const col = h2(i, 33) > 0.5 ? "#26282e" : "#3b3d44";
    addBoulder(bx, bz, rB, col, bb === undefined || bb < 0.25);
  }
  addBoulder(-13, 4, 2.2, "#3b3d44", false);
  addBoulder(5, 9, 1.8, "#26282e", false);
  addBoulder(6, -10, 2.0, "#3b3d44", false);
  addBoulder(-13, -9, 1.6, "#26282e", false);
  addBoulder(11, 2, 2.0, "#3b3d44", false);

  /* ---------------- sea foam & wave crests ---------------- */
  const FOAM = "#f4fbfb", FOAM2 = "#e6f5f5";
  for (let x = -34; x <= 34; x++) {
    for (let z = -34; z <= 34; z++) {
      const h = H[key(x, z)];
      if (h === undefined) continue;
      let adjRock = false, adjWater = false;
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          if (dx === 0 && dz === 0) continue;
          const nh = H[key(x + dx, z + dz)];
          if (nh === undefined) adjWater = true;
          else if (nh >= 0.25) adjRock = true;
          else adjWater = true;
        }
      }
      if (h >= 0.25) {
        if (adjWater) {
          v.set(x, 0, z, FOAM, "matte");
          if (h2(x * 3 + 1, z * 3 + 2) > 0.4) v.set(x, 1, z, FOAM, "matte");
        }
      } else if (adjRock && h2(x * 5 + 3, z * 5 + 7) > 0.3) {
        v.set(x, 0, z, FOAM2, "matte");
        if (h2(x * 7 + 5, z * 7 + 11) > 0.7) v.set(x, 1, z, FOAM2, "matte");
      }
    }
  }
  for (let i = 0; i < 34; i++) {
    const a = h2(i, 47) * Math.PI * 2;
    const r = 15 + h2(i, 53) * 30;
    const px = Math.round(LX + Math.cos(a) * r);
    const pz = Math.round(LZ + Math.sin(a) * r);
    if (Math.abs(px) > OCEAN - 2 || Math.abs(pz) > OCEAN - 2) continue;
    if (H[key(px, pz)] !== undefined && H[key(px, pz)] >= 0.25) continue;
    v.set(px, 0, pz, "#eaf7f7", "matte");
    if (h2(i, 59) > 0.5) {
      v.set(px + 1, 0, pz, "#eaf7f7", "matte");
      v.set(px, 0, pz + 1, "#eaf7f7", "matte");
    }
    if (h2(i, 61) > 0.72) v.set(px, 1, pz, "#eaf7f7", "matte");
  }

  /* ---------------- lighthouse ---------------- */
  const WHITE = "#f4f1e8";
  const RED = "#c1272d";
  const METAL = "#2f333a";
  const METAL_D = "#23262c";
  const WOOD_D = "#5a4632";

  // stone plinth and projecting front porch
  v.box(LX - 7, 12, LZ - 7, LX + 7, 18, LZ + 7, "#77756f", "matte");
  v.box(LX - 4, 12, LZ + 4, LX + 4, 18, LZ + 9, "#77756f", "matte");
  v.cylinder(LX, 18, LZ, 7, 1, "#6f6d68", "matte");

  // recessed doorway
  for (let y = 14; y <= 17; y++) {
    v.clear(LX - 1, y, LZ + 9);
    v.clear(LX, y, LZ + 9);
  }
  v.box(LX - 1, 14, LZ + 7, LX, 17, LZ + 7, "#6b4a2f", "matte");
  v.box(LX - 2, 18, LZ + 7, LX + 1, 18, LZ + 9, WOOD_D, "matte");
  v.box(LX - 2, 19, LZ + 8, LX + 1, 19, LZ + 10, WOOD_D, "matte");
  v.set(LX + 1, 16, LZ + 7, "#c9a24a", "metal");

  // bold red-and-white striped cylindrical tower
  const bands = [
    [19, 22, WHITE], [23, 26, RED], [27, 30, WHITE], [31, 34, RED],
    [35, 38, WHITE], [39, 42, RED], [43, 46, WHITE], [47, 50, RED]
  ];
  for (const [y0, y1, col] of bands) v.cylinder(LX, y0, LZ, 5, y1 - y0 + 1, col, "matte");

  // small recessed glass porthole windows
  for (const y of [25, 33, 41, 49]) {
    for (const [dx, dz] of [[0, 5], [5, 0], [0, -5], [-5, 0]]) {
      v.clear(LX + dx, y, LZ + dz);
      v.clear(LX + dx, y + 1, LZ + dz);
      v.set(LX + Math.round(dx * 0.8), y, LZ + Math.round(dz * 0.8), "#bfdce8", "glass");
      v.set(LX + Math.round(dx * 0.8), y + 1, LZ + Math.round(dz * 0.8), "#bfdce8", "glass");
    }
  }

  // railed observation gallery
  v.cylinder(LX, 51, LZ, 7, 2, "#3b3f46", "metal");
  v.cylinder(LX, 52, LZ, 7, 1, "#2b2e35", "metal");
  for (let a = 0; a < 8; a++) {
    const ang = (a / 8) * Math.PI * 2;
    const px = Math.round(LX + 6.5 * Math.cos(ang));
    const pz = Math.round(LZ + 6.5 * Math.sin(ang));
    v.box(px, 53, pz, px, 56, pz, METAL, "metal");
  }
  for (let a = 0; a < 48; a++) {
    const ang = (a / 48) * Math.PI * 2;
    const rx = Math.round(LX + 6.5 * Math.cos(ang));
    const rz = Math.round(LZ + 6.5 * Math.sin(ang));
    v.set(rx, 56, rz, METAL, "metal");
    v.set(rx, 54, rz, METAL, "metal");
  }

  // glass lantern room, dark metal cap and warm beacon core
  v.cylinder(LX, 53, LZ, 4, 2, METAL, "metal");
  v.cylinder(LX, 55, LZ, 4, 5, "#bfe3ee", "glass");
  for (const [dx, dz] of [[2, 2], [2, -2], [-2, 2], [-2, -2]]) {
    v.box(LX + dx, 55, LZ + dz, LX + dx, 59, LZ + dz, METAL, "metal");
  }
  v.cylinder(LX, 60, LZ, 5, 1, METAL, "metal");
  v.cylinder(LX, 61, LZ, 3, 1, METAL_D, "metal");
  v.cylinder(LX, 62, LZ, 1, 1, METAL_D, "metal");
  v.sphere(LX, 63, LZ, 1.2, METAL_D, "metal");
  v.line(LX, 63, LZ, LX, 67, LZ, METAL_D, "metal");
  v.sphere(LX, 57, LZ, 2.0, "#ffbf5e", "emissive");
  v.sphere(LX, 57, LZ, 1.1, "#fff3cf", "emissive");

  /* ---------------- keeper's cottage ---------------- */
  const STONE = "#9b958b";
  const TIMBER = "#5a4330";
  const WARM = "#ffd98c";
  const CX0 = 8, CX1 = 16, CZ0 = 4, CZ1 = 12, C0 = 19, C1 = 26;

  // stone terrace and stone walls
  v.box(CX0, 15, CZ0, CX1, 18, CZ1, "#77756f", "matte");
  v.box(CX0, C0, CZ0, CX1, C1, CZ0, STONE, "matte");
  v.box(CX0, C0, CZ1, CX1, C1, CZ1, STONE, "matte");
  v.box(CX0, C0, CZ0, CX0, C1, CZ1, STONE, "matte");
  v.box(CX1, C0, CZ0, CX1, C1, CZ1, STONE, "matte");
  v.box(CX0 + 1, C0, CZ0 + 1, CX1 - 1, C1 - 1, CZ1 - 1, "#3d3833", "matte");

  // timber framing
  v.box(CX0, C0, CZ0, CX0, C1, CZ0, TIMBER, "matte");
  v.box(CX1, C0, CZ0, CX1, C1, CZ0, TIMBER, "matte");
  v.box(CX0, C0, CZ1, CX0, C1, CZ1, TIMBER, "matte");
  v.box(CX1, C0, CZ1, CX1, C1, CZ1, TIMBER, "matte");
  v.box(CX0, C1, CZ0, CX1, C1, CZ1, TIMBER, "matte");
  v.box(CX0, C0, CZ0, CX1, C0, CZ1, TIMBER, "matte");
  v.box(12, C0, CZ0, 12, C1, CZ0, TIMBER, "matte");
  v.box(12, C0, CZ1, 12, C1, CZ1, TIMBER, "matte");

  // recessed door
  for (let y = 20; y <= 23; y++) {
    v.clear(13, y, CZ1);
    v.clear(14, y, CZ1);
  }
  v.box(13, 20, CZ1 - 1, 14, 23, CZ1 - 1, "#6b4a2f", "matte");
  v.box(12, 24, CZ1, 15, 24, CZ1, TIMBER, "matte");
  v.set(14, 21, CZ1 - 1, "#c9a24a", "metal");

  // warm lit front window with timber frame
  v.set(9, 21, CZ1, WARM, "emissive");
  v.set(10, 21, CZ1, WARM, "emissive");
  v.set(9, 22, CZ1, WARM, "emissive");
  v.set(10, 22, CZ1, WARM, "emissive");
  v.box(8, 20, CZ1, 11, 20, CZ1, TIMBER, "matte");
  v.box(8, 23, CZ1, 11, 23, CZ1, TIMBER, "matte");
  v.set(8, 21, CZ1, TIMBER, "matte");
  v.set(8, 22, CZ1, TIMBER, "matte");
  v.set(11, 21, CZ1, TIMBER, "matte");
  v.set(11, 22, CZ1, TIMBER, "matte");

  // warm lit side window
  v.set(8, 21, 8, WARM, "emissive");
  v.set(8, 22, 8, WARM, "emissive");
  v.set(8, 21, 7, TIMBER, "matte");
  v.set(8, 22, 7, TIMBER, "matte");
  v.set(8, 21, 9, TIMBER, "matte");
  v.set(8, 22, 9, TIMBER, "matte");
  v.set(8, 20, 8, TIMBER, "matte");
  v.set(8, 23, 8, TIMBER, "matte");

  // pitched gable roof
  for (let y = 27; y <= 32; y++) {
    const d = y - 26;
    const z0 = CZ0 - 1 + d;
    const z1 = CZ1 + 1 - d;
    if (z0 > z1) continue;
    v.box(CX0 - 1, y, z0, CX1 + 1, y, z1, d === 6 ? "#7a3f2f" : (d % 2 ? "#8a4a37" : "#844634"), "matte");
  }

  // chimney
  v.box(13, 27, 8, 15, 34, 10, "#5b5750", "matte");
  v.box(13, 34, 8, 15, 34, 10, "#3a3733", "matte");

  /* ---------------- weathered wooden jetty ---------------- */
  const JX0 = 19, JZ0 = 11, JX1 = 38, JZ1 = 25;
  const JLEN = Math.hypot(JX1 - JX0, JZ1 - JZ0);
  const JNX = -(JZ1 - JZ0) / JLEN;
  const JNZ = (JX1 - JX0) / JLEN;
  const NP = Math.max(1, Math.round(JLEN));

  // planks
  for (let i = 0; i <= NP; i++) {
    const cx = JX0 + (JX1 - JX0) * i / NP;
    const cz = JZ0 + (JZ1 - JZ0) * i / NP;
    for (let a = -2; a <= 2; a++) {
      for (let b = -2; b <= 2; b++) {
        if (Math.hypot(a, b) > 1.8) continue;
        v.set(Math.round(cx + a), 0, Math.round(cz + b), WOOD_C[(i + a + 4) % WOOD_C.length], "matte");
      }
    }
  }

  // posts sunk into the sea
  for (let i = 0; i <= NP; i += 5) {
    const cx = JX0 + (JX1 - JX0) * i / NP;
    const cz = JZ0 + (JZ1 - JZ0) * i / NP;
    for (const s of [-1.1, 1.1]) {
      const px = Math.round(cx + JNX * s);
      const pz = Math.round(cz + JNZ * s);
      for (let y = 0; y >= -5; y--) v.set(px, y, pz, "#4a3a2a", "matte");
    }
  }

  // mooring post at the end
  v.line(JX1, 0, JZ1, JX1, 3, JZ1, "#4a3a2a", "metal");
  v.set(JX1, 3, JZ1, "#8f7a5f", "matte");
}
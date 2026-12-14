function build(v) {
  const rnd = Math.random;
  const h = (c) => "#" + c;
  const pm = (n, m) => ((n % m) + m) % m;

  const SNOW = h("ffffff"), SNOW2 = h("eef5fc");
  const STONE = h("949ca6"), STONE_D = h("7a828c"), STONE_L = h("aab1ba"), STONE_R = h("8b939c");
  const T_D = h("39281a"), T_M = h("6d4a2c"), T_L = h("8a6134");
  const WALL = h("f0dfbd"), WALL2 = h("e9d6ae");
  const SH = h("383029"), SH_D = h("2c2620");
  const ICE = h("cfeaf8"), ICE2 = h("bfe4f6");
  const GLOW = [h("ffb95e"), h("ffc36b"), h("ffb04a"), h("ffc978")];
  const WOOD = [h("b07f4c"), h("a57543"), h("bb8a55"), h("bd915c"), h("97713f")];
  const PINE = [h("26523a"), h("2b5c40"), h("224933")];
  const TRUNK = h("4a3626");
  const SMOKE = [h("a9b2bd"), h("b7c0ca"), h("c7cfd8"), h("d8dfe8"), h("e9eef4")];
  const BRASS = h("d9a94a");
  const BASE1 = h("6e5d49"), BASE2 = h("565c65"), BASE3 = h("484d55");

  // ---------- snowy terrain ----------
  const RX = 27, RZ = 24;
  for (let x = -RX; x <= RX; x++) for (let z = -RZ; z <= RZ; z++) {
    const e = (x * x) / (RX * RX) + (z * z) / (RZ * RZ);
    if (e > 1) continue;
    if (x >= -13 && x <= 13 && z >= -10 && z <= 10) continue; // house footprint
    v.set(x, 0, z, rnd() < 0.14 ? SNOW2 : SNOW);
    v.set(x, -1, z, e > 0.85 ? STONE_D : BASE1);
    v.set(x, -2, z, BASE2);
    if (e > 0.72) v.set(x, -3, z, BASE3);
    if ((((x * 31 + z * 17) & 17) === 0)) v.set(x, 1, z, SNOW2); // drift speckle
  }
  const mounds = [[11, 19], [-17, -13], [20, 15], [-25, 5], [0, 21]];
  for (const [mx, mz] of mounds) v.sphere(mx, 0, mz, 2, SNOW);
  v.box(15, 1, 17, 17, 1, 19, STONE_R); v.box(15, 2, 17, 16, 2, 18, SNOW);
  v.box(-21, 1, 7, -20, 2, 8, STONE_D); v.set(-20, 3, 7, SNOW);
  v.set(9, 1, -13, STONE_R);
  v.box(-1, 1, 14, 0, 1, 14, STONE_R); v.box(0, 1, 16, 1, 1, 16, STONE_R); v.box(-1, 1, 18, 0, 1, 18, STONE_R);
  v.box(-14, 0, 10, 14, 0, 12, SNOW); // snow under steps

  // ---------- stepped stone foundation ----------
  v.box(-13, 1, -10, 13, 1, 10, STONE_L);
  v.box(-12, 2, -9, 12, 3, 9, STONE);
  for (let x = -12; x <= 12; x++) for (let y = 2; y <= 3; y++) {
    if ((x * 5 + y * 7) % 13 === 0) v.set(x, y, 9, STONE_D);
    if ((x * 7 + y * 5) % 11 === 0) v.set(x, y, -9, STONE_D);
  }
  for (let z = -8; z <= 8; z++) for (let y = 2; y <= 3; y++)
    if ((z * 5 + y * 3) % 9 === 0) { v.set(-12, y, z, STONE_D); v.set(12, y, z, STONE_D); }
  for (const [cx, cz] of [[-12, -9], [12, -9], [-12, 9], [12, 9]]) for (let y = 2; y <= 3; y++) v.set(cx, y, cz, STONE_D);
  v.box(-12, 3, 9, 12, 3, 9, SNOW); v.box(-12, 3, -9, 12, 3, -9, SNOW);
  v.box(-12, 3, -8, -12, 3, 8, SNOW); v.box(12, 3, -8, 12, 3, 8, SNOW);

  // ---------- front wooden steps ----------
  v.box(-2, 1, 12, 2, 1, 12, T_M); v.box(-2, 2, 11, 2, 2, 11, T_M); v.box(-2, 3, 10, 2, 3, 10, T_M);
  v.line(-3, 3, 10, -3, 1, 12, T_D); v.line(3, 3, 10, 3, 1, 12, T_D);

  // ---------- two-story walls (cream plaster) ----------
  v.box(-10, 4, 8, 10, 19, 8, WALL); v.box(-10, 4, -8, 10, 19, -8, WALL);
  v.box(-10, 4, -7, -10, 19, 7, WALL); v.box(10, 4, -7, 10, 19, 7, WALL);
  for (let x = -9; x <= 9; x++) for (let y = 5; y <= 18; y++) {
    if ((x * 7 + y * 3) % 23 === 0) v.set(x, y, 8, WALL2);
    if ((x * 5 + y * 7) % 19 === 0) v.set(x, y, -8, WALL2);
  }
  for (let z = -6; z <= 6; z++) for (let y = 5; y <= 18; y++)
    if ((z * 7 + y * 5) % 21 === 0) { v.set(-10, y, z, WALL2); v.set(10, y, z, WALL2); }

  // dark timber log framing
  for (let y = 4; y <= 19; y++) for (const [px, pz] of [[-10, -8], [-10, 8], [10, -8], [10, 8]]) v.set(px, y, pz, T_D);
  for (const by of [4, 11]) {
    v.box(-10, by, 8, 10, by, 8, T_D); v.box(-10, by, -8, 10, by, -8, T_D);
    v.box(-10, by, -7, -10, by, 7, T_D); v.box(10, by, -7, 10, by, 7, T_D);
  }
  for (const by of [7, 15, 18]) {
    v.box(-10, by, 8, 10, by, 8, T_M); v.box(-10, by, -8, 10, by, -8, T_M);
    v.box(-10, by, -7, -10, by, 7, T_M); v.box(10, by, -7, 10, by, 7, T_M);
  }
  // overhanging eave beam frame
  v.box(-11, 19, 9, 11, 19, 9, T_D); v.box(-11, 19, -9, 11, 19, -9, T_D);
  v.box(-11, 19, -9, -11, 19, 9, T_D); v.box(11, 19, -9, 11, 19, 9, T_D);

  // ---------- attic / gable ends (sides) ----------
  for (let z = -8; z <= 8; z++) v.box(-10, 20, z, 10, 30 - Math.abs(z), z, WALL);
  for (const sx of [-10, 10]) {
    v.box(sx, 20, -8, sx, 20, 8, T_D);
    for (let y = 21; y <= 27; y++) v.set(sx, y, 0, T_D);
    v.line(sx, 21, -6, sx, 26, -2, T_D);
    v.line(sx, 21, 6, sx, 26, 2, T_D);
  }

  // ---------- steep gabled shingle roof ----------
  for (let z = -11; z <= 11; z++) {
    const a = Math.abs(z), base = (a & 1) ? SH : SH_D, acc = (a & 1) ? SH_D : SH;
    v.box(-11, 31 - a, z, 11, 32 - a, z, base);
    for (let k = 0; k < 2; k++) v.set(-11 + pm(z * 13 + k * 37, 23), 31 - a, z, acc);
  }
  v.box(-11, 20, 9, 11, 21, 10, T_M); v.box(-11, 20, -10, 11, 21, -9, T_M); // undersoof
  // thick snow blanket + ridges + drifts
  for (let z = -11; z <= 11; z++) {
    const a = Math.abs(z);
    v.box(-11, 33 - a, z, 11, 33 - a, z, SNOW);
    v.set(-11 + pm(z * 7, 23), 33 - a, z, SNOW2);
  }
  for (let x = -11; x <= 11; x += 2) v.set(x, 34, 0, SNOW2);
  for (let z = -4; z <= 4; z++) for (let x = -11; x <= 11; x++)
    if ((((x * 3 + z * 5 + 3) & 3) === 0)) v.set(x, 34 - Math.abs(z), z, SNOW2);
  // deep eave lips + icicles
  v.box(-11, 20, 12, 11, 21, 12, SNOW); v.box(-11, 20, -12, 11, 21, -12, SNOW);
  const icF = [[-10, 3], [-6, 2], [-2, 4], [2, 2], [6, 3], [10, 2]], icB = [[-8, 2], [-3, 3], [3, 1], [8, 2]];
  for (const [x, n] of icF) for (let i = 0; i < n; i++) v.set(x, 19 - i, 12, rnd() < 0.5 ? ICE : ICE2, "glass");
  for (const [x, n] of icB) for (let i = 0; i < n; i++) v.set(x, 19 - i, -12, rnd() < 0.5 ? ICE : ICE2, "glass");

  // ---------- stone chimney + curling smoke ----------
  v.box(6, 24, -2, 8, 37, 0, STONE);
  for (let y = 24; y <= 37; y++) {
    for (let x = 6; x <= 8; x++) if ((x * 3 + y * 7) % 5 === 0) v.set(x, y, 0, STONE_D);
    if (y % 4 === 1) v.set(8, y, -1, STONE_D);
    if (y % 5 === 2) v.set(7, y, -2, STONE_D);
  }
  v.box(5, 38, -3, 9, 38, 1, STONE_D);
  v.box(6, 39, -2, 8, 39, 0, h("22262c"));
  v.box(5, 39, -3, 5, 39, 1, SNOW); v.box(9, 39, -3, 9, 39, 1, SNOW); v.box(6, 39, 1, 8, 39, 1, SNOW);
  const SM = [[7, 40, -1], [7, 41, 0], [8, 42, 0], [8, 43, 1], [7, 44, 1], [6, 45, 2], [5, 46, 2], [5, 47, 3], [4, 48, 4], [3, 49, 4], [3, 50, 5], [2, 51, 6], [1, 52, 6], [1, 53, 7], [0, 54, 7]];
  for (let k = 0; k < SM.length; k++) {
    const [x, y, z] = SM[k], c = Math.min(4, k >> 1);
    v.set(x, y, z, SMOKE[c]);
    if (k % 3 === 0) v.set(x + 1, y, z, SMOKE[c]);
    if (k % 4 === 2) v.set(x, y, z + 1, SMOKE[Math.min(4, c + 1)]);
  }

  // ---------- glowing paned windows ----------
  function winZ(x0, y0, z, dir) {
    for (let x = x0; x <= x0 + 4; x++) for (let y = y0; y <= y0 + 4; y++)
      if (x === x0 || x === x0 + 4 || y === y0 || y === y0 + 4) v.set(x, y, z, T_D);
    for (let x = x0 + 1; x <= x0 + 3; x++) for (let y = y0 + 1; y <= y0 + 3; y++)
      if (x === x0 + 2 || y === y0 + 2) v.set(x, y, z, T_D);
      else v.set(x, y, z, GLOW[((x * 3 + y * 5) & 3)], "emissive");
    v.box(x0 - 1, y0 - 1, z + dir, x0 + 5, y0 - 1, z + dir, SNOW); // snowed sill
  }
  function winX(z0, y0, x, dir) {
    for (let z = z0; z <= z0 + 4; z++) for (let y = y0; y <= y0 + 4; y++)
      if (z === z0 || z === z0 + 4 || y === y0 || y === y0 + 4) v.set(x, y, z, T_D);
    for (let z = z0 + 1; z <= z0 + 3; z++) for (let y = y0 + 1; y <= y0 + 3; y++)
      if (z === z0 + 2 || y === y0 + 2) v.set(x, y, z, T_D);
      else v.set(x, y, z, GLOW[((z * 5 + y * 3) & 3)], "emissive");
    v.box(x + dir, y0 - 1, z0 - 1, x + dir, y0 - 1, z0 + 5, SNOW);
  }
  winZ(-9, 5, 8, 1); winZ(5, 5, 8, 1); winZ(-9, 13, 8, 1); winZ(5, 13, 8, 1);
  winZ(-8, 5, -8, -1); winZ(4, 5, -8, -1); winZ(-8, 13, -8, -1); winZ(4, 13, -8, -1);
  winX(-2, 5, -10, -1); winX(-2, 13, -10, -1); winX(-2, 5, 10, 1); winX(-2, 13, 10, 1);

  // main door with glowing transom + wall lanterns
  for (let y = 4; y <= 10; y++) { v.set(-2, y, 8, T_D); v.set(2, y, 8, T_D); }
  for (let x = -1; x <= 1; x++) v.set(x, 10, 8, GLOW[2], "emissive");
  for (let y = 4; y <= 9; y++) { v.set(-1, y, 8, T_M); v.set(1, y, 8, T_M); v.set(0, y, 8, T_D); }
  v.set(-1, 6, 8, GLOW[3], "emissive"); v.set(1, 6, 8, GLOW[0], "emissive");
  v.set(1, 5, 9, BRASS, "metal");
  for (const lx of [-3, 3]) {
    v.set(lx, 8, 8, T_D); v.set(lx, 8, 9, T_D);
    v.set(lx, 9, 9, GLOW[1], "emissive"); v.set(lx, 10, 9, T_D);
  }

  // ---------- upper balcony with carved railing ----------
  v.box(-8, 1, 12, -8, 10, 12, T_D); v.box(8, 1, 12, 8, 10, 12, T_D);
  v.box(-8, 11, 9, 8, 11, 12, T_M);
  for (let x = -8; x <= 8; x++) v.set(x, 11, 12, (x & 1) ? T_D : T_L); // carved edge
  v.box(-8, 10, 9, 8, 10, 11, T_D);
  for (const [px, pz] of [[-8, 10], [8, 10]]) for (let y = 12; y <= 14; y++) v.set(px, y, pz, T_D);
  for (const x of [-8, -4, 0, 4, 8]) v.box(x, 12, 12, x, 15, 12, T_D);
  v.box(-8, 15, 12, 8, 15, 12, T_D);
  for (let x = -8; x <= 8; x++) v.set(x, 14, 12, (((x + 8) & 3) === 0) ? T_D : T_M);
  for (let x = -8; x <= 8; x++) v.set(x, 13, 12, (((x + 8) & 3) === 0) ? T_D : ((x & 1) ? T_M : T_L));
  v.box(-8, 15, 9, -8, 15, 11, T_D); v.box(8, 15, 9, 8, 15, 11, T_D);
  v.box(-8, 13, 9, -8, 13, 11, T_M); v.box(8, 13, 9, 8, 13, 11, T_M);
  v.box(-8, 16, 12, 8, 16, 12, SNOW);
  v.box(-8, 12, 9, 8, 12, 10, SNOW); v.box(-8, 12, 11, -5, 12, 11, SNOW); v.box(5, 12, 11, 8, 12, 11, SNOW);
  v.set(-5, 10, 12, ICE, "glass"); v.set(0, 10, 12, ICE, "glass"); v.set(5, 10, 12, ICE, "glass");
  // balcony door
  for (let x = -2; x <= 2; x++) { v.set(x, 12, 8, T_D); v.set(x, 17, 8, T_D); }
  for (let y = 12; y <= 17; y++) { v.set(-2, y, 8, T_D); v.set(2, y, 8, T_D); v.set(0, y, 8, T_D); }
  for (let y = 13; y <= 16; y++) {
    if (y === 14 || y === 15) { v.set(-1, y, 8, GLOW[1], "emissive"); v.set(1, y, 8, GLOW[3], "emissive"); }
    else { v.set(-1, y, 8, T_M); v.set(1, y, 8, T_M); }
  }

  // ---------- gable windows (side faces) ----------
  for (const sx of [-10, 10]) {
    for (let z = -1; z <= 1; z++) for (let y = 28; y <= 30; y++)
      if (z === -1 || z === 1 || y === 28 || y === 30) v.set(sx, y, z, T_D);
    v.set(sx, 29, 0, GLOW[0], "emissive");
    v.box(sx, 27, -2, sx, 27, 2, STONE_L);
    v.set(sx, 27, -2, SNOW); v.set(sx, 27, 2, SNOW);
  }

  // ---------- firewood stack by the entrance ----------
  const logs = [[1, -18, -17, -16, -15], [2, -17, -16, -15], [3, -16, -15]];
  for (const [ly, ...xs] of logs) for (const lx of xs) {
    v.set(lx, ly, 6, WOOD[(lx + ly * 2 + 40) & 3]);
    v.set(lx, ly, 7, WOOD[(lx + ly * 2 + 41) & 3]);
    v.set(lx, ly, 8, WOOD[4]);
  }
  v.set(-18, 2, 5, T_D); v.set(-18, 3, 5, T_D); v.set(-14, 2, 5, T_D); v.set(-14, 3, 5, T_D);
  v.box(-18, 4, 5, -14, 4, 5, T_D);

  // ---------- snow-dusted pines ----------
  function pine(cx, cz, th, rMax, seed) {
    v.box(cx, 0, cz, cx + 1, th, cz + 1, TRUNK);
    let y = th + 1;
    for (let i = 0; i < 6; i++) {
      const r = rMax - i; if (r < 1) break;
      const col = PINE[(i + seed) % 3];
      for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
        if (dx * dx + dz * dz > r * r + (r > 1 ? 1 : 0)) continue;
        const px = cx + dx, pz = cz + dz;
        v.set(px, y, pz, col);
        if ((((dx * 13 + dz * 5 + seed) & 7) === 0)) v.set(px, y, pz, SNOW2);
      }
      for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
        if (dx * dx + dz * dz > r * r + (r > 1 ? 1 : 0)) continue;
        const px = cx + dx, pz = cz + dz;
        v.set(px, y + 1, pz, col);
        if ((((dx * 5 + dz * 7 + seed * 3) & 3) === 0) || rnd() < 0.12)
          v.set(px, y + 1, pz, rnd() < 0.5 ? SNOW : SNOW2);
      }
      y += 2;
    }
    v.set(cx, y, cz, SNOW); // snowy tip
  }
  pine(-16, 3, 5, 4, 0); pine(-21, 10, 4, 3, 1); pine(-23, -4, 3, 3, 2); pine(-17, -9, 4, 4, 3);
  pine(16, 5, 5, 4, 1); pine(22, -2, 4, 3, 2); pine(10, -17, 3, 3, 0); pine(4, -19, 5, 4, 1);

  // ---------- small log wood-store behind the chalet ----------
  v.box(14, 1, -16, 19, 3, -11, STONE_D);
  for (let y = 4; y <= 9; y++) v.box(14, y, -16, 19, y, -11, (y & 1) ? h("7c552f") : T_L);
  for (let y = 4; y <= 9; y++) for (const [sx, sz] of [[14, -16], [14, -11], [19, -16], [19, -11]]) v.set(sx, y, sz, T_D);
  for (let z = -14; z <= -11; z++) for (let y = 5; y <= 8; y++)
    if (z === -14 || z === -11 || y === 5 || y === 8) v.set(19, y, z, T_D);
    else v.set(19, y, z, T_M);
  v.set(20, 6, -12, BRASS, "metal");
  v.box(13, 10, -17, 20, 10, -10, SH);
  v.box(13, 11, -16, 19, 11, -11, SNOW);
  v.box(13, 11, -10, 20, 11, -10, SNOW); v.box(13, 11, -17, 20, 11, -17, SNOW); v.box(20, 11, -16, 20, 11, -11, SNOW);
  v.set(16, 9, -10, ICE, "glass"); v.set(18, 9, -10, ICE, "glass"); v.set(18, 8, -10, ICE2, "glass");
}
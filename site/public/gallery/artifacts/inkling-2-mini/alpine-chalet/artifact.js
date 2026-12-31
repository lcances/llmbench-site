function build(v) {
  // ---------- palette ----------
  const SNOW = ['#f4f7fa', '#edf1f6', '#f7fafc', '#e9eef4'];
  const EARTH = ['#6a5643', '#5d4a38', '#71604d'];
  const TIMBER = ['#4a3320', '#543a24', '#45301d'];
  const FRAME_DARK = '#33241a';
  const CREAM = ['#e7d5ac', '#e2cfa0', '#ecdcb6'];
  const STONE = ['#7b766a', '#847e72', '#6f6a5f', '#8a8478'];
  const SHINGLE = ['#3b3230', '#43362e', '#372d29', '#463a31'];
  const WOOD = ['#7a5230', '#6e4a2b', '#83582f'];
  const GREEN = ['#2c5a36', '#275030', '#2f6240', '#27492b'];
  const WARM = ['#ffc266', '#ffae52', '#ffcf7d', '#ffb85a'];
  const SMOKE = ['#d5d5d8', '#c9c9cd', '#e0e0e2'];
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- snow-covered island terrain ----------
  const RX = 36, RZ = 30;
  for (let y = -6; y <= 0; y++) {
    const s = y === 0 ? 1 : Math.max(0.74, 1 + y * 0.045);
    for (let x = -RX; x <= RX; x++)
      for (let z = -RZ; z <= RZ; z++)
        if ((x * x) / (RX * RX) + (z * z) / (RZ * RZ) <= s * s)
          v.set(x, y, z, y === 0 ? pick(SNOW) : pick(EARTH));

  // ---------- stepped stone foundation ----------
  for (let x = -14; x <= 14; x++)
    for (let z = -10; z <= 10; z++)
      v.set(x, 1, z, pick(STONE));
  for (let x = -13; x <= 13; x++)
    for (let z = -9; z <= 9; z++)
      for (let y = 2; y <= 3; y++)
        v.set(x, y, z, pick(STONE));

  // ---------- wooden steps (front, +z) ----------
  const stepBox = (x0, y0, z0, x1, y1, z1) => {
    for (let x = x0; x <= x1; x++)
      for (let y = y0; y <= y1; y++)
        for (let z = z0; z <= z1; z++)
          v.set(x, y, z, pick(WOOD));
  };
  stepBox(-3, 1, 14, 3, 1, 15);
  stepBox(-3, 1, 12, 3, 2, 13);
  stepBox(-3, 1, 10, 3, 3, 11);

  // stone path stones
  v.set(0, 0, 17, '#8d887c');
  v.set(0, 0, 19, '#7f7a6e');
  v.set(1, 0, 21, '#8d887c');
  v.set(-1, 0, 23, '#88837a');

  // ---------- two-story timber & cream walls ----------
  for (let y = 4; y <= 14; y++) {
    for (let x = -12; x <= 12; x++) {
      v.set(x, y, 8, pick(CREAM));
      v.set(x, y, -8, pick(CREAM));
    }
    for (let z = -7; z <= 7; z++) {
      v.set(-12, y, z, pick(CREAM));
      v.set(12, y, z, pick(CREAM));
    }
  }
  // horizontal timber beams (base, mid-band, top plate)
  for (const y of [4, 9, 10, 14]) {
    for (let x = -12; x <= 12; x++) {
      v.set(x, y, 8, '#3d2c1c');
      v.set(x, y, -8, '#3d2c1c');
    }
    for (let z = -7; z <= 7; z++) {
      v.set(-12, y, z, '#3d2c1c');
      v.set(12, y, z, '#3d2c1c');
    }
  }
  // corner posts + vertical studs
  for (let y = 4; y <= 14; y++) {
    v.set(-12, y, 8, pick(TIMBER)); v.set(-11, y, 8, pick(TIMBER)); v.set(-12, y, 7, pick(TIMBER));
    v.set(12, y, 8, pick(TIMBER)); v.set(11, y, 8, pick(TIMBER)); v.set(12, y, 7, pick(TIMBER));
    v.set(-12, y, -8, pick(TIMBER)); v.set(-11, y, -8, pick(TIMBER)); v.set(-12, y, -7, pick(TIMBER));
    v.set(12, y, -8, pick(TIMBER)); v.set(11, y, -8, pick(TIMBER)); v.set(12, y, -7, pick(TIMBER));
    for (const x of [-8, -4, 4, 8]) {
      v.set(x, y, 8, pick(TIMBER));
      v.set(x, y, -8, pick(TIMBER));
    }
    for (const z of [-6, 4]) {
      v.set(-12, y, z, pick(TIMBER));
      v.set(12, y, z, pick(TIMBER));
    }
  }

  // ---------- windows (emissive panes, timber frames) ----------
  function winX(x0, y0, z, w, h) {
    for (let i = 0; i < w; i++)
      for (let j = 0; j < h; j++) {
        const x = x0 + i, y = y0 + j;
        if (i === 0 || i === w - 1 || j === 0 || j === h - 1) v.set(x, y, z, FRAME_DARK);
        else if (i === Math.floor(w / 2)) v.set(x, y, z, FRAME_DARK);
        else v.set(x, y, z, pick(WARM), 'emissive');
      }
  }
  function winZ(z0, y0, xface, w, h) {
    for (let i = 0; i < w; i++)
      for (let j = 0; j < h; j++) {
        const z = z0 + i, y = y0 + j;
        if (i === 0 || i === w - 1 || j === 0 || j === h - 1) v.set(xface, y, z, FRAME_DARK);
        else if (i === Math.floor(w / 2)) v.set(xface, y, z, FRAME_DARK);
        else v.set(xface, y, z, pick(WARM), 'emissive');
      }
  }
  winX(-11, 5, 8, 5, 4); winX(6, 5, 8, 5, 4);
  winX(-11, 11, 8, 5, 3); winX(6, 11, 8, 5, 3);
  winX(-9, 5, -8, 5, 4); winX(5, 5, -8, 5, 4);
  winX(-9, 11, -8, 5, 3); winX(5, 11, -8, 5, 3);
  winZ(-3, 5, 12, 5, 4); winZ(-3, 5, -12, 5, 4);
  winZ(-3, 11, 12, 5, 3); winZ(-3, 11, -12, 5, 3);

  // ---------- doors (warm glowing doorway) ----------
  function doorX(x0, y0, z) {
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 5; j++) {
        const x = x0 + i, y = y0 + j;
        if (i === 0 || i === 4 || j === 0 || j === 4) v.set(x, y, z, FRAME_DARK);
        else if (i === 2) v.set(x, y, z, FRAME_DARK);
        else v.set(x, y, z, pick(WARM), 'emissive');
      }
  }
  doorX(-2, 4, 8);   // front door
  doorX(-2, 4, -8);  // back door
  doorX(-2, 10, 8);  // balcony door (upper)

  // ---------- gable triangles (plaster + timber rib) ----------
  function roofTop(z) {
    return Math.round(15 + (11 - Math.abs(z)) * (10 / 11));
  }
  for (const sx of [-12, 12]) {
    for (let z = -8; z <= 8; z++) {
      const yr = roofTop(z);
      for (let y = 15; y <= yr - 2; y++) {
        v.set(sx, y, z, z === 0 ? pick(TIMBER) : pick(CREAM));
      }
    }
  }

  // ---------- steep shingle roof + drifting snow ----------
  for (let z = -11; z <= 11; z++) {
    const yr = roofTop(z);
    for (let x = -14; x <= 14; x++) {
      v.set(x, yr - 1, z, pick(SHINGLE));
      v.set(x, yr, z, pick(SHINGLE));
      v.set(x, yr + 1, z, pick(SNOW));
      if (Math.random() < 0.28) v.set(x, yr + 2, z, pick(SNOW));
    }
  }
  // snow drifted over the eaves
  for (let x = -14; x <= 14; x++) {
    if (Math.random() < 0.9) v.set(x, roofTop(11) + 1, 12, pick(SNOW));
    if (Math.random() < 0.9) v.set(x, roofTop(-11) + 1, -12, pick(SNOW));
  }

  // ---------- icicles along both eaves ----------
  for (let x = -13; x <= 13; x += 2) {
    if (Math.random() < 0.72) {
      const len = 2 + Math.floor(Math.random() * 3);
      for (let j = 1; j <= len; j++) {
        v.set(x, 14 - j, 11, '#cfe8f0', 'glass');
        v.set(x, 14 - j, -11, '#cfe8f0', 'glass');
      }
    }
  }

  // ---------- stone chimney ----------
  for (let y = 19; y <= 29; y++)
    for (let x = 5; x <= 6; x++)
      for (let z = 2; z <= 3; z++)
        v.set(x, y, z, pick(STONE));
  for (let x = 4; x <= 7; x++)
    for (let z = 1; z <= 4; z++)
      v.set(x, 30, z, '#5c534a');
  v.box(5, 31, 2, 6, 31, 3, '#453a33');

  // ---------- curling smoke trail ----------
  for (let i = 1; i <= 16; i++) {
    const px = Math.round(5.5 - i * 0.55 + Math.sin(i * 0.9) * 0.9);
    const py = 32 + Math.round(i * 1.15);
    const pz = Math.round(2.5 + i * 0.3 + Math.cos(i * 0.7) * 0.9);
    v.set(px, py, pz, pick(SMOKE));
    if (i >= 4) v.set(px + (Math.random() < 0.5 ? 1 : -1), py + 1, pz, pick(SMOKE));
    if (i >= 9) v.set(px, py, pz + (Math.random() < 0.5 ? 1 : -1), pick(SMOKE));
  }

  // ---------- carved upper balcony ----------
  for (let x = -6; x <= 6; x++)
    for (let z = 9; z <= 12; z++)
      v.set(x, 9, z, pick(WOOD));
  for (const cx of [-5, -3, 3, 5]) {  // carved corbels
    v.set(cx, 8, 10, pick(WOOD));
    v.set(cx, 8, 11, pick(WOOD));
    v.set(cx, 7, 11, pick(WOOD));
  }
  for (let x = -6; x <= 6; x++) {     // front posts + pickets
    for (let y = 10; y <= 12; y++)
      v.set(x, y, 12, x % 2 === 0 ? '#3f2c1b' : pick(TIMBER));
  }
  for (let x = -6; x <= 6; x++) {     // top rail + snow
    v.set(x, 13, 12, '#4a3320');
    v.set(x, 14, 12, pick(SNOW));
  }
  for (let z = 9; z <= 12; z++) {     // side rails
    const isPost = (z === 10 || z === 12);
    for (let y = 10; y <= 12; y++) {
      v.set(-6, y, z, isPost ? '#3f2c1b' : pick(TIMBER));
      v.set(6, y, z, isPost ? '#3f2c1b' : pick(TIMBER));
    }
    v.set(-6, 13, z, '#4a3320');
    v.set(6, 13, z, '#4a3320');
    v.set(-6, 14, z, pick(SNOW));
    v.set(6, 14, z, pick(SNOW));
  }

  // ---------- firewood stack beside the entrance ----------
  function log(x, y, z0, z1) {
    for (let z = z0; z <= z1; z++) v.set(x, y, z, pick(WOOD));
    v.set(x, y, z1, '#c9a06a');
  }
  for (const x of [6, 7, 8, 9]) log(x, 1, 13, 16);
  for (const x of [6, 7, 8]) log(x, 2, 13, 16);
  for (const x of [6, 7]) log(x, 3, 13, 16);
  for (let x = 6; x <= 7; x++)
    for (let z = 13; z <= 16; z++)
      v.set(x, 4, z, pick(SNOW));

  // ---------- entrance lanterns ----------
  function lantern(x, z) {
    v.set(x, 1, z, '#3d2b18');
    v.set(x, 2, z, '#3d2b18');
    v.set(x, 3, z, '#3d2b18');
    v.set(x, 4, z, '#ffd27a', 'emissive');
    v.set(x, 5, z, '#2c2013');
  }
  lantern(-5, 13);
  lantern(5, 13);

  // ---------- snow-dusted pines ----------
  function pine(px, pz, size) {
    const trunkH = size === 'big' ? 4 : 3;
    const tiers = size === 'big'
      ? [[5, 3, 4], [3, 8, 4], [2, 13, 3]]
      : size === 'med'
        ? [[4, 3, 3], [3, 7, 3], [2, 11, 2]]
        : [[3, 2, 3], [2, 6, 2], [1, 9, 2]];
    v.cylinder(px, 0, pz, 1, trunkH, '#6b4a2c');
    for (const [half, y0, h] of tiers) {
      for (let x = px - half; x <= px + half; x++)
        for (let z = pz - half; z <= pz + half; z++)
          for (let y = y0; y < y0 + h; y++)
            v.set(x, y, z, pick(GREEN));
      for (let x = px - half; x <= px + half; x++)
        for (let z = pz - half; z <= pz + half; z++)
          v.set(x, y0 + h, z, pick(SNOW));
    }
    v.set(px, size === 'big' ? 17 : size === 'med' ? 14 : 12, pz, pick(SNOW));
  }
  pine(-21, 5, 'big');
  pine(23, 2, 'big');
  pine(-18, -12, 'med');
  pine(19, -13, 'med');
  pine(-27, -5, 'small');
  pine(27, -3, 'small');
  pine(2, -19, 'small');

  // ---------- rocks ----------
  v.sphere(12, 1, 14, 1, pick(STONE));
  v.sphere(-14, 1, 14, 1, pick(STONE));
  v.sphere(18, 1, -16, 2, pick(STONE));

  // ---------- snow drifts on open ground ----------
  const pinePts = [[-21, 5], [23, 2], [-18, -12], [19, -13], [-27, -5], [27, -3], [2, -19]];
  const rockPts = [[12, 14], [-14, 14], [18, -16]];
  let placed = 0;
  for (let i = 0; i < 70 && placed < 22; i++) {
    const x = Math.floor(Math.random() * 70) - 35;
    const z = Math.floor(Math.random() * 58) - 29;
    if ((x * x) / (34 * 34) + (z * z) / (28 * 28) > 0.98) continue;
    if (Math.abs(x) < 15.5 && Math.abs(z) < 12.5) continue;
    if (Math.abs(x) <= 6 && z >= 12 && z <= 26) continue;
    let blocked = false;
    for (const p of pinePts)
      if (Math.abs(x - p[0]) < 7 && Math.abs(z - p[1]) < 7) { blocked = true; break; }
    if (!blocked)
      for (const r of rockPts)
        if (Math.abs(x - r[0]) <= 2 && Math.abs(z - r[1]) <= 2) { blocked = true; break; }
    if (blocked) continue;
    v.set(x, 1, z, pick(SNOW));
    placed++;
  }
}
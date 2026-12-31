function build(v) {
  const rnd = Math.random;
  const rand = (a, b) => a + rnd() * (b - a);
  const pick = arr => arr[Math.floor(rnd() * arr.length)];

  // Ocean base and wave patches
  v.box(-64, 0, -64, 64, 0, 64, '#155e6e', 'glass');
  for (let z = -64; z <= 64; z++) {
    for (let x = -64; x <= 64; x++) {
      const w = Math.sin(x * 0.19 + z * 0.13) + Math.cos(z * 0.23 - x * 0.09) + (rnd() - 0.5) * 0.85;
      if (w > 1.02) {
        v.set(x, 1, z, pick(['#2aa0a8', '#43b7a9', '#1f7b86', '#2bb1a5']), 'glass');
      }
    }
  }

  const cliffX = -3, cliffZ = -4, crest = 26;

  // Sea foam cresting around the rocks
  for (let i = 0; i < 340; i++) {
    const a = rand(0, Math.PI * 2), rr = rand(22, 38);
    const x = Math.round(cliffX + Math.cos(a) * rr);
    const z = Math.round(cliffZ + Math.sin(a) * rr);
    if (x < -64 || x > 64 || z < -64 || z > 64) continue;
    const y = rnd() < 0.65 ? 1 : 2;
    v.set(x, y, z, pick(['#ffffff', '#eef7f3', '#dcefe8']), 'matte');
  }
  for (let x = -48; x <= 48; x += 3) {
    const z = 24 + Math.round(Math.sin(x * 0.15) * 5 + rand(-2, 2));
    v.set(x, 1, z, '#ffffff', 'matte');
    if (rnd() < 0.65) v.set(x + 1, 1, z + 1, '#e9f6ef', 'matte');
  }

  // Craggy rocky cliff
  for (let y = 1; y <= crest; y++) {
    const t = (y - 1) / (crest - 1);
    const r = Math.round(27 - 8 * t + Math.sin(y * 0.63) * 2.4 + (rnd() - 0.5) * 2.0);
    const cx = Math.round(cliffX + Math.sin(y * 0.41) * 2.6 + (rnd() - 0.5) * 1.7);
    const cz = Math.round(cliffZ + Math.cos(y * 0.36) * 2.3 + (rnd() - 0.5) * 1.5);
    const col = y < 6
      ? (rnd() < 0.45 ? '#333842' : '#4d525d')
      : (rnd() < 0.28 ? '#5b554d' : (rnd() < 0.55 ? '#7b7166' : '#626a75'));
    v.cylinder(cx, y, cz, Math.max(7, r), 1, col, 'matte');
  }

  // Dark basalt inclusions and craggy ledges
  for (let i = 0; i < 120; i++) {
    const a = rand(0, Math.PI * 2), rr = rand(9, 28);
    const y = 1 + Math.floor(rand(0, crest - 1));
    const x = Math.round(cliffX + Math.cos(a) * rr);
    const z = Math.round(cliffZ + Math.sin(a) * rr);
    if (x < -64 || x > 64 || z < -64 || z > 64) continue;
    v.set(x, y, z, pick(['#303540', '#4c525e', '#7c7164', '#2b303a']), 'matte');
  }
  v.box(cliffX - 24, 12, cliffZ - 3, cliffX - 11, 16, cliffZ + 6, pick(['#4a4f5b', '#5d6472']), 'matte');
  v.box(cliffX + 12, 9, cliffZ + 1, cliffX + 21, 13, cliffZ + 12, pick(['#464b55', '#3b414c']), 'matte');

  // Coastal grass on the crest
  v.cylinder(cliffX, crest + 1, cliffZ, 18, 1, '#3f7a3a', 'matte');
  for (let i = 0; i < 120; i++) {
    const a = rand(0, Math.PI * 2), rr = rand(0, 17);
    const x = Math.round(cliffX + Math.cos(a) * rr);
    const z = Math.round(cliffZ + Math.sin(a) * rr);
    v.set(x, crest + 1, z, pick(['#4b8a42', '#2f5f34', '#5c9a4b', '#31451f']), 'matte');
  }

  // Striped lighthouse tower
  const towerX = cliffX - 2, towerZ = cliffZ - 5;
  const towerStart = 28, towerEnd = 62;

  function towerRadiusAt(y) {
    const t = (y - towerStart) / (towerEnd - towerStart);
    return Math.max(5, 7 - Math.floor(t * 2));
  }

  v.cylinder(towerX, crest + 1, towerZ, 9, 1, '#4b4038', 'matte');
  for (let y = towerStart; y <= towerEnd; y++) {
    const stripe = Math.floor((y - towerStart) / 4) % 2 === 0;
    v.cylinder(towerX, y, towerZ, towerRadiusAt(y), 1, stripe ? '#d84834' : '#f6efe2', 'matte');
  }

  // Recessed arched doorway
  const doorY0 = 29;
  for (let i = 0; i < 6; i++) {
    const y = doorY0 + i;
    const r = towerRadiusAt(y);
    const front = towerZ + r;
    const half = i < 2 ? 2 : (i < 4 ? 1 : 0);
    for (let dx = -2; dx <= 2; dx++) {
      v.set(towerX + dx, y, front - 1, '#2f241e', 'matte');
      if (Math.abs(dx) <= half) v.clear(towerX + dx, y, front);
    }
    if (i < 5) {
      v.set(towerX - 3, y, front, '#443a32', 'matte');
      v.set(towerX + 3, y, front, '#443a32', 'matte');
    }
  }
  const doorTopR = towerRadiusAt(doorY0 + 6);
  v.box(towerX - 3, doorY0 + 6, towerZ + doorTopR, towerX + 3, doorY0 + 6, towerZ + doorTopR, '#443a32', 'matte');

  // Glass windows, front and back
  for (const wy of [41, 49]) {
    const r = towerRadiusAt(wy);
    const front = towerZ + r;
    for (const dx of [-2, 2]) {
      v.set(towerX + dx, wy, front - 1, '#dff5ff', 'glass');
      v.clear(towerX + dx, wy, front);
      v.set(towerX + dx, wy + 1, front, '#443a32', 'matte');
      v.set(towerX + dx, wy - 1, front, '#443a32', 'matte');
    }
  }
  const backR = towerRadiusAt(45);
  for (const dx of [-2, 0, 2]) v.set(towerX + dx, 45, towerZ - backR, '#dff5ff', 'glass');
  const sideR = towerRadiusAt(52);
  v.set(towerX + sideR, 52, towerZ, '#dff5ff', 'glass');
  v.set(towerX - sideR, 52, towerZ, '#dff5ff', 'glass');

  // Railed observation gallery
  v.cylinder(towerX, 63, towerZ, 9, 1, '#403933', 'matte');
  for (let k = 0; k < 28; k++) {
    const a = (k / 28) * Math.PI * 2;
    const x = Math.round(towerX + Math.cos(a) * 8);
    const z = Math.round(towerZ + Math.sin(a) * 8);
    for (let y = 64; y <= 66; y++) v.set(x, y, z, '#2c2f35', 'metal');
    v.set(x, 67, z, '#1f232a', 'metal');
  }

  // Glass lantern room and warm beacon
  const lanternY = 68, lanternH = 6, lanternR = 5;
  v.cylinder(towerX, lanternY, towerZ, lanternR, lanternH, '#bfe8ff', 'glass');
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + 0.3;
    const x = Math.round(towerX + Math.cos(a) * lanternR);
    const z = Math.round(towerZ + Math.sin(a) * lanternR);
    for (let y = lanternY; y < lanternY + lanternH; y++) v.set(x, y, z, '#343a43', 'metal');
  }
  v.sphere(towerX, lanternY + 2, towerZ, 2, '#ffc15e', 'emissive');
  v.sphere(towerX, lanternY + 2, towerZ, 1, '#fff1a8', 'emissive');
  v.cylinder(towerX, lanternY + lanternH, towerZ, 6, 1, '#272c33', 'metal');
  v.cylinder(towerX, lanternY + lanternH + 1, towerZ, 4, 1, '#272c33', 'metal');
  v.sphere(towerX, lanternY + lanternH + 2, towerZ, 1, '#272c33', 'metal');
  v.sphere(towerX, lanternY + lanternH + 3, towerZ, 1, '#ffd27a', 'emissive');

  // Keeper's cottage with pitched roof
  v.box(7, 27, -3, 18, 27, 8, '#4b4038', 'matte');
  v.box(8, 28, -2, 17, 32, 7, '#837765', 'matte');

  for (const px of [8, 17]) {
    for (const cz of [-2, 7]) v.box(px, 28, cz, px, 32, cz, '#5d402e', 'matte');
  }
  v.box(8, 31, 7, 17, 31, 7, '#5d402e', 'matte');
  v.box(8, 30, -2, 17, 30, -2, '#5d402e', 'matte');

  // Warm lit window
  for (const x of [9, 10, 11]) {
    for (const y of [29, 30]) {
      v.set(x, y, 6, '#ffd58a', 'emissive');
      v.clear(x, y, 7);
    }
  }
  v.box(8, 28, 7, 12, 28, 7, '#4a3226', 'matte');

  // Dark cottage door
  for (const x of [13, 14]) {
    for (const y of [28, 29, 30]) {
      v.set(x, y, 6, '#241a14', 'matte');
      v.clear(x, y, 7);
    }
  }

  const roofRows = [
    [33, -4, 9],
    [34, -3, 8],
    [35, -2, 7],
    [36, -1, 6],
    [37, 0, 5]
  ];
  for (const [y, z0, z1] of roofRows) {
    v.box(7, y, z0, 18, y, z1, pick(['#333b46', '#39414e', '#2f3742']), 'matte');
  }
  v.box(7, 38, 1, 18, 38, 4, '#5d402e', 'matte');

  // Chimney and faint smoke
  v.box(14, 38, 1, 15, 40, 2, '#6f655a', 'matte');
  v.box(14, 41, 1, 15, 41, 2, '#2e2c2a', 'matte');
  v.set(15, 42, 1, '#6f6a62', 'matte');
  v.set(15, 43, 2, '#7b766d', 'matte');
  v.set(16, 44, 2, '#8a857c', 'matte');

  // Weathered wooden jetty
  const jX0 = 11, jX1 = 17, jZ0 = 18, jZ1 = 46;
  v.box(jX0, 4, jZ0, jX1, 4, jZ1, '#795a3e', 'matte');
  for (let z = jZ0 + 1; z <= jZ1; z += 5) v.box(jX0, 4, z, jX1, 4, z, '#5e4632', 'matte');

  for (let i = 0; i < 35; i++) {
    const x = jX0 + Math.floor(rand(0, jX1 - jX0 + 1));
    const z = jZ0 + Math.floor(rand(0, jZ1 - jZ0 + 1));
    v.set(x, 4, z, pick(['#86664a', '#4f3a2c', '#8a6b4c']), 'matte');
  }

  v.box(jX0, 6, jZ0, jX0, 6, jZ1, '#4e3828', 'matte');
  v.box(jX1, 6, jZ0, jX1, 6, jZ1, '#4e3828', 'matte');
  for (let z = jZ0 + 1; z <= jZ1; z += 6) {
    for (const x of [jX0, jX1]) v.box(x, 5, z, x, 6, z, '#4e3828', 'matte');
  }
  for (let z = jZ0 + 3; z <= jZ1; z += 7) {
    for (const x of [jX0 + 1, jX1 - 1]) v.box(x, 1, z, x, 3, z, '#463322', 'matte');
  }
}
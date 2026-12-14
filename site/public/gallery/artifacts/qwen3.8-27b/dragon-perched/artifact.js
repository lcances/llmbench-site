function build(v) {
  // ---------- color & voxel utilities ----------
  const CP = {};
  function rgbc(h) {
    let c = CP[h];
    if (!c) {
      h = h.slice(1);
      c = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
      CP[h] = c;
    }
    return c;
  }
  function shd(h, f) {
    const c = rgbc(h);
    const r = Math.max(0, Math.min(255, Math.round(c[0] * f)));
    const g = Math.max(0, Math.min(255, Math.round(c[1] * f)));
    const b = Math.max(0, Math.min(255, Math.round(c[2] * f)));
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }
  function ell(cx, cy, cz, rx, ry, rz, col, mat) {
    const x0 = Math.ceil(cx - rx), x1 = Math.floor(cx + rx);
    const y0 = Math.ceil(cy - ry), y1 = Math.floor(cy + ry);
    const z0 = Math.ceil(cz - rz), z1 = Math.floor(cz + rz);
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry, dz = (z - cz) / rz;
      if (dx * dx + dy * dy + dz * dz <= 1) v.set(x, y, z, shd(col, 0.93 + Math.random() * 0.14), mat || 'matte');
    }
  }
  function disc(px, py, pz, dx, dy, dz, r, col, mat, fb) {
    const dl = Math.hypot(dx, dy, dz);
    if (dl < 1e-6) { dx = 0; dy = 1; dz = 0; } else { dx /= dl; dy /= dl; dz /= dl; }
    let ux = -dz, uy = 0, uz = dx, ul = Math.hypot(ux, uy, uz);
    if (ul < 0.25) { ux = 0; uy = dz; uz = -dy; ul = Math.hypot(ux, uy, uz) || 1; }
    ux /= ul; uz /= ul;
    const vx = uy * dz - uz * dy, vy = uz * dx - ux * dz, vz = ux * dy - uy * dx;
    const n = Math.ceil(r * 2);
    for (let i = -n; i <= n; i++) {
      const a = i * 0.5, aa = a * a;
      if (aa > r * r) continue;
      for (let j = -n; j <= n; j++) {
        const b = j * 0.5;
        if (aa + b * b > r * r) continue;
        v.set(Math.round(px + a * ux + b * vx), Math.round(py + a * uy + b * vy), Math.round(pz + a * uz + b * vz),
          shd(col, (fb || 1) * (0.95 + Math.random() * 0.1)), mat || 'matte');
      }
    }
  }
  function tube(pts, rs, col, mat, band) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
      const st = Math.max(1, Math.ceil(Math.hypot(dx, dy, dz) / 0.9));
      const r0 = rs[i] || 1, r1 = rs[i + 1] === undefined ? r0 : rs[i + 1];
      for (let s2 = 0; s2 <= st; s2++) {
        const t = s2 / st, r = r0 + (r1 - r0) * t;
        if (r < 0.45) continue;
        disc(a[0] + dx * t, a[1] + dy * t, a[2] + dz * t, dx, dy, dz, r, col, mat, (band && i % 2 === 1) ? 0.85 : 1);
      }
    }
  }
  function inN(x, z) { return x <= -3 && x >= -8 && z <= -2 && z >= -8; }

  // ---------- palette ----------
  const ST = '#87898b', ST2 = '#74777a', ST3 = '#9b9d9f', GND = '#6d7265';
  const MOSS = '#55724a', MOSS2 = '#48623c', VINE = '#3c6630', VINE2 = '#5f9147';
  const SC = '#2e4d43', SC2 = '#3b6154', ARM = '#cdc09a', BELLY = '#b3a073';
  const MEM = '#4e2c3a', RIB = '#ddd2b4', CLAW = '#3a2d1f', HORN = '#e3d7b2', RIDGE = '#1d362e', GUL = '#171008';
  const F1 = '#fff3ae', F2 = '#ffc93c', F3 = '#ff8c1f', F4 = '#dd4d18', EYE = '#ffc63a';

  // ---------- ground ----------
  for (let x = -14; x <= 14; x++) for (let z = -14; z <= 14; z++) {
    if (x * x + z * z > 196) continue;
    v.set(x, 0, z, shd(Math.random() < 0.1 ? MOSS : GND, 0.88 + Math.random() * 0.2));
  }

  // ---------- tower shaft ----------
  for (let y = 0; y <= 26; y++) {
    const cs = (y % 4 === 0) ? 0.9 : 1, lo = y < 5 ? 0.87 : 1;
    for (let x = -8; x <= 8; x++) {
      const xx = x * x; if (xx > 64) continue;
      for (let z = -8; z <= 8; z++) {
        if (xx + z * z > 64) continue;
        v.set(x, y, z, shd(ST, cs * lo * (0.93 + Math.random() * 0.13)));
      }
    }
  }
  // buttresses
  const BP = [[9, 0], [6, 6], [0, 9], [-6, 6], [-9, 0], [-6, -6], [0, -9], [6, -6]];
  for (let b = 0; b < BP.length; b++) for (let y = 1; y <= 25; y++)
    v.set(BP[b][0], y, BP[b][1], shd(ST3, 0.9 + Math.random() * 0.15));
  // moss patches
  for (let i = 0; i < 30; i++) {
    const a = Math.random() * Math.PI * 2, y = 1 + Math.floor(Math.random() * 11);
    let x = Math.round(8 * Math.cos(a)), z = Math.round(8 * Math.sin(a));
    if (x * x + z * z > 64) { x = Math.round(7.3 * Math.cos(a)); z = Math.round(7.3 * Math.sin(a)); }
    if (inN(x, z) && y >= 6) continue;
    v.set(x, y, z, shd(Math.random() < 0.5 ? MOSS : MOSS2, 0.9 + Math.random() * 0.2));
    if (Math.random() < 0.5 && y < 25) v.set(x, y + 1, z, shd(MOSS, 0.9 + Math.random() * 0.2));
  }
  // protruding stones
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, y = 2 + Math.floor(Math.random() * 23);
    const x = Math.round(8.5 * Math.cos(a)), z = Math.round(8.5 * Math.sin(a));
    const r2 = x * x + z * z;
    if (r2 <= 64 || r2 > 90) continue;
    if (inN(x, z) && y >= 6) continue;
    if (z > 4 && Math.abs(x) < 4 && y <= 12) continue;
    if ((x === 7 && z === 3) || (x === -6 && z === -3)) continue;
    v.set(x, y, z, shd(ST2, 0.88 + Math.random() * 0.18));
  }
  // creeping vines
  function vine(th, len) {
    for (let s = 0; s < len; s++) {
      const y = 2 + s, th2 = th + s * 0.045, rr = 8 + (s % 3 === 0 ? 0.55 : 0.15);
      let x = Math.round(rr * Math.cos(th2)), z = Math.round(rr * Math.sin(th2));
      if (x * x + z * z > 66) { x = Math.round(7.3 * Math.cos(th2)); z = Math.round(7.3 * Math.sin(th2)); }
      if (inN(x, z) && y >= 6) break;
      v.set(x, y, z, shd(s % 2 ? VINE : VINE2, 0.9 + Math.random() * 0.18));
      if (s % 4 === 2) {
        const lx = Math.round((rr + 1.15) * Math.cos(th2 + 0.14)), lz = Math.round((rr + 1.15) * Math.sin(th2 + 0.14));
        if (lx * lx + lz * lz <= 92) v.set(lx, y + (s % 8 === 6 ? 1 : 0), lz, shd(VINE2, 0.9 + Math.random() * 0.2));
      }
    }
  }
  vine(25 * Math.PI / 180, 15);
  vine(115 * Math.PI / 180, 18);
  vine(205 * Math.PI / 180, 12);
  vine(295 * Math.PI / 180, 14);

  // ---------- top ledge & broken crenellations ----------
  for (let x = -10; x <= 10; x++) for (let z = -10; z <= 10; z++) {
    const r2 = x * x + z * z;
    if (r2 > 100) continue;
    v.set(x, 27, z, shd(ST, (r2 >= 92 ? 1.03 : 0.93) * (0.93 + Math.random() * 0.11)));
  }
  function merlon(cx, cz, y0, y1) {
    for (let x = cx - 1; x <= cx + 1; x++) for (let y = y0; y <= y1; y++) for (let z = cz - 1; z <= cz + 1; z++) {
      if (x * x + z * z > 100) continue;
      v.set(x, y, z, shd(ST, 0.88 + Math.random() * 0.16));
    }
  }
  merlon(8, 0, 28, 30); merlon(-8, 0, 28, 30); merlon(0, -8, 28, 30); merlon(5, -5, 28, 29);
  v.set(6, 30, -5, shd(ST2, 0.9));
  v.box(7, 28, 3, 8, 29, 4, shd(ST2, 0.9));
  v.set(-7, 28, -6, shd(ST2, 0.9)); v.set(-8, 28, -5, shd(ST, 0.9));
  v.clear(7, 30, 0); v.clear(-9, 30, 0); v.clear(0, 30, -8);
  v.clear(9, 27, 4); v.clear(4, 27, -9); v.clear(0, 27, 10);
  v.set(7, 28, 7, shd(ST2, 0.85)); v.set(-6, 28, 7, shd(ST2, 0.85)); v.set(2, 28, -8, shd(ST2, 0.85));

  // ---------- arched doorway (front) ----------
  for (let y = 1; y <= 9; y++) for (let x = -2; x <= 2; x++) for (let z = 6; z <= 8; z++) v.clear(x, y, z);
  for (let x = -1; x <= 1; x++) for (let z = 6; z <= 8; z++) v.clear(x, 10, z);
  for (let y = 1; y <= 10; y++) for (let x = -1; x <= 1; x++) v.set(x, y, 7, shd(GUL, 1));
  for (let y = 1; y <= 10; y++) {
    v.set(-3, y, 6, shd(ST3, 0.95)); v.set(-3, y, 7, shd(ST2, 0.95));
    v.set(3, y, 6, shd(ST3, 0.95)); v.set(3, y, 7, shd(ST2, 0.95));
  }
  for (let x = -2; x <= 2; x++) { v.set(x, 10, 7, shd(ST3, 0.95)); v.set(x, 11, 7, shd(ST3, 0.95)); }
  v.box(-2, 1, 8, 2, 1, 11, shd(ST3, 0.88));
  // slit windows
  for (let y = 15; y <= 17; y++) v.set(7, y, 3, shd('#14161a', 1));
  for (let y = 10; y <= 12; y++) v.set(-6, y, -3, shd('#14161a', 1));
  v.set(7, 14, 3, shd(ST2, 0.75)); v.set(-6, 9, -3, shd(ST2, 0.75));

  // ---------- shattered back-left wall section ----------
  for (let x = -8; x <= -5; x++) for (let y = 6; y <= 15; y++) for (let z = -8; z <= -5; z++) v.clear(x, y, z);
  for (let x = -7; x <= -4; x++) for (let y = 14; y <= 22; y++) for (let z = -6; z <= -3; z++) v.clear(x, y, z);
  for (let x = -6; x <= -3; x++) for (let y = 20; y <= 27; y++) for (let z = -7; z <= -2; z++) v.clear(x, y, z);
  // rubble cascading inside the break
  v.set(-6, 6, -5, ST2); v.set(-5, 6, -5, shd(ST, 0.85)); v.set(-6, 7, -5, shd(ST, 0.88));
  v.set(-5, 7, -5, ST2); v.set(-6, 8, -5, shd(ST, 0.9));
  v.set(-5, 14, -4, ST2); v.set(-5, 15, -4, shd(ST, 0.85)); v.set(-4, 15, -4, shd(ST2, 0.9));
  v.set(-5, 16, -3, shd(ST, 0.88)); v.set(-5, 17, -3, ST2); v.set(-5, 18, -3, shd(ST, 0.86));
  v.set(-5, 19, -3, ST2); v.set(-5, 20, -3, shd(ST, 0.9)); v.set(-5, 20, -2, ST2); v.set(-4, 20, -2, shd(ST, 0.88));

  // ---------- scattered base rubble & grass ----------
  for (let i = 0; i < 13; i++) {
    const a = Math.random() * Math.PI * 2, rr = 10.5 + Math.random() * 5.5;
    const x = Math.round(Math.cos(a) * rr), z = Math.round(Math.sin(a) * rr);
    if (x * x + z * z > 196) continue;
    const w = Math.floor(Math.random() * 3), d = Math.floor(Math.random() * 3);
    const h = 1 + Math.floor(Math.random() * 2);
    const cc = Math.random() < 0.5 ? ST2 : ST;
    v.box(x, 0, z, x + w, h - 1, z + d, shd(cc, 0.85 + Math.random() * 0.2));
    if (h > 1 && Math.random() < 0.6)
      v.set(x + (w > 0 ? Math.floor(w / 2) : 0), h - 1, z + (d > 0 ? Math.floor(d / 2) : 0), shd(MOSS, 0.9 + Math.random() * 0.2));
  }
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * Math.PI * 2, rr = 11 + Math.random() * 7;
    const x = Math.round(Math.cos(a) * rr), z = Math.round(Math.sin(a) * rr);
    if (x * x + z * z > 196) continue;
    v.set(x, 1, z, shd(VINE2, 0.85 + Math.random() * 0.3));
    if (Math.random() < 0.5) v.set(x + 1, 1, z, shd(VINE2, 0.85 + Math.random() * 0.3));
  }

  // ================= DRAGON =================
  // ---------- coiled tail (wraps the tower) ----------
  const TP = [[0, 30.2, -5], [1, 29, -9.5], [5.5, 27.5, -10.2], [9.3, 25, -7], [10.4, 22, -2],
    [9.8, 19, 3.2], [7, 16.5, 8], [2.6, 14, 9.9], [-2.8, 11.5, 9.7], [-7, 9, 7],
    [-9.6, 6.5, 2.5], [-9.5, 4.5, -3], [-7.5, 3.4, -7.5], [-4, 3.2, -10], [0, 3.6, -11]];
  const TR = [1.7, 1.55, 1.45, 1.32, 1.24, 1.14, 1.04, 0.95, 0.88, 0.8, 0.72, 0.64, 0.56, 0.5, 0.45];
  tube(TP, TR, SC2, 'matte', true);
  // tail dorsal spikes
  v.set(1, 30, -10, RIDGE); v.set(1, 31, -10, RIDGE); v.set(9, 27, -7, RIDGE);
  v.set(7, 18, 8, RIDGE); v.set(3, 15, 10, RIDGE); v.set(-7, 10, 7, RIDGE);
  v.set(-9, 5, -3, RIDGE); v.set(-9, 6, -3, RIDGE);
  // spade tail-tip flick
  ell(0, 4.9, -11.4, 0.8, 1.1, 0.9, SC2);
  v.set(0, 6, -11, RIDGE);

  // ---------- hind feet ----------
  v.box(5, 27, -4, 7, 28, 1, shd(SC, 0.95)); v.box(-7, 27, -4, -5, 28, 1, shd(SC, 0.95));
  v.set(5, 27, 2, CLAW); v.set(6, 27, 2, CLAW); v.set(7, 27, 2, CLAW);
  v.set(-5, 27, 2, CLAW); v.set(-6, 27, 2, CLAW); v.set(-7, 27, 2, CLAW);

  // ---------- segmented torso, chest armor, belly, haunches ----------
  ell(0, 33.5, 2.6, 3.4, 3.1, 3.8, SC);
  ell(0, 30.3, -3.6, 3.6, 3.3, 3.4, SC);
  ell(2.9, 30.4, -3.2, 2.8, 3.0, 3.0, SC2);
  ell(-2.9, 30.4, -3.2, 2.8, 3.0, 3.0, SC2);
  ell(0, 31.8, 4.8, 2.3, 2.4, 1.9, BELLY);
  ell(0, 34.4, 4.4, 2.6, 2.2, 1.9, ARM);
  for (let x = -2; x <= 2; x++) v.set(x, 34, 6, shd(ARM, 0.5));
  v.set(-1, 36, 6, shd(ARM, 0.55)); v.set(0, 36, 6, shd(ARM, 0.55)); v.set(1, 36, 6, shd(ARM, 0.55));
  ell(3.3, 34.9, 2.0, 1.6, 1.6, 1.7, ARM);
  ell(-3.3, 34.9, 2.0, 1.6, 1.6, 1.7, ARM);

  // ---------- front legs gripping the rampart, clawed feet ----------
  ell(4.4, 32.4, 3.6, 1.8, 2.0, 2.0, SC2);
  ell(-4.4, 32.4, 3.6, 1.8, 2.0, 2.0, SC2);
  ell(5.6, 30.6, 4.6, 1.5, 1.7, 1.6, SC2);
  ell(-5.6, 30.6, 4.6, 1.5, 1.7, 1.6, SC2);
  ell(6.0, 29.0, 5.3, 1.3, 1.5, 1.5, SC2);
  ell(-6.0, 29.0, 5.3, 1.3, 1.5, 1.5, SC2);
  v.box(4, 27, 4, 7, 28, 6, shd(SC, 0.95)); v.box(-7, 27, 4, -4, 28, 6, shd(SC, 0.95));
  v.box(4, 27, 7, 4, 28, 9, shd(SC, 0.95)); v.box(5, 27, 7, 6, 28, 10, shd(SC, 0.95)); v.box(7, 27, 7, 7, 28, 9, shd(SC, 0.95));
  v.box(-7, 27, 7, -7, 28, 9, shd(SC, 0.95)); v.box(-6, 27, 7, -5, 28, 10, shd(SC, 0.95)); v.box(-4, 27, 7, -4, 28, 9, shd(SC, 0.95));
  v.set(4, 27, 10, CLAW); v.set(5, 27, 11, CLAW); v.set(6, 27, 11, CLAW); v.set(7, 27, 10, CLAW);
  v.set(-4, 27, 10, CLAW); v.set(-5, 27, 11, CLAW); v.set(-6, 27, 11, CLAW); v.set(-7, 27, 10, CLAW);

  // ---------- spinal ridges ----------
  v.set(0, 37, 3, RIDGE); v.set(0, 36, 1, RIDGE); v.set(0, 35, -1, RIDGE);
  v.set(0, 34, -2, RIDGE); v.set(0, 34, -4, RIDGE); v.set(0, 33, -5, RIDGE);

  // ---------- arched neck ----------
  tube([[0, 35.6, 3], [0.5, 37.2, 4.2], [0.9, 38.8, 4.8], [0.5, 40.2, 5], [0, 41.4, 5.4]],
    [1.7, 1.6, 1.5, 1.35, 1.2], SC2, 'matte', false);
  v.set(0, 38, 3, RIDGE); v.set(1, 39, 3, RIDGE);

  // ---------- head: skull, snout, jaws, teeth, horns, glowing eyes ----------
  ell(0, 43, 5.8, 2.8, 2.3, 3.2, SC);
  ell(0, 44.6, 5.4, 1.7, 1.1, 1.9, SC2);
  v.set(0, 45, 4, RIDGE); v.set(0, 46, 4, RIDGE);
  v.box(-2, 44, 8, 2, 45, 10, shd(SC2, 0.95));
  v.box(-1, 44, 10, 1, 45, 11, shd(SC2, 0.95));
  v.box(-2, 41, 8, 2, 42, 10, shd(SC, 0.95));
  v.box(-1, 41, 10, 1, 42, 11, shd(SC, 0.95));
  for (let x = -1; x <= 1; x++) for (let z = 8; z <= 11; z++) v.set(x, 43, z, shd(GUL, 1));
  v.set(0, 43, 11, F3, 'emissive'); v.set(0, 43, 9, F3, 'emissive');
  v.set(-1, 43, 9, shd(RIB, 1)); v.set(1, 43, 9, shd(RIB, 1)); v.set(0, 43, 10, shd(RIB, 1));
  v.set(-1, 43, 11, shd(RIB, 1)); v.set(1, 43, 11, shd(RIB, 1));
  v.set(-1, 45, 11, shd(GUL, 1)); v.set(1, 45, 11, shd(GUL, 1));
  v.set(-1, 45, 7, shd(HORN, 0.95)); v.set(1, 45, 7, shd(HORN, 0.95));
  v.set(2, 43, 8, EYE, 'emissive'); v.set(2, 44, 8, EYE, 'emissive');
  v.set(-2, 43, 8, EYE, 'emissive'); v.set(-2, 44, 8, EYE, 'emissive');
  // curved horns
  tube([[1.6, 45, 4.6], [2.3, 46.2, 3.2], [2.7, 46.8, 1.6], [2.5, 46.4, -0.2], [2.1, 45.3, -2.2], [1.7, 44.4, -3.6]],
    [1.0, 0.85, 0.75, 0.62, 0.5, 0.45], HORN, 'matte', false);
  tube([[-1.6, 45, 4.6], [-2.3, 46.2, 3.2], [-2.7, 46.8, 1.6], [-2.5, 46.4, -0.2], [-2.1, 45.3, -2.2], [-1.7, 44.4, -3.6]],
    [1.0, 0.85, 0.75, 0.62, 0.5, 0.45], HORN, 'matte', false);

  // ---------- wings: asymmetric, ribbed bat-like fan ----------
  function wing(s, lift) {
    const Wx = 8.5 * s, Wy = 39.5 + lift, Wz = 1.0;
    const Sx = 4.6 * s, Sy = 34.6 + lift * 0.8, Sz = 2.3;
    const T0 = 40.2 + lift, B0 = 30.3 + lift * 0.85, DIP = 2.1;
    const tips = lift > 0
      ? [[18, 16, 42.5], [48, 17, 37.5], [78, 15.5, 34.5], [108, 11, 32.5]]
      : [[18, 15, 37], [48, 16, 32], [78, 14.5, 29], [109, 10, 27]];
    const A0 = tips[0][0], A1 = tips[tips.length - 1][0], STP = 26;
    for (let k = 0; k <= STP; k++) {
      const ta = A0 + (A1 - A0) * k / STP;
      let seg = 0;
      for (let q = 0; q < tips.length - 1; q++) if (ta >= tips[q][0] && ta <= tips[q + 1][0]) { seg = q; break; }
      const tt = (ta - tips[seg][0]) / (tips[seg + 1][0] - tips[seg][0]);
      const R = tips[seg][1] + (tips[seg + 1][1] - tips[seg][1]) * tt - DIP * Math.sin(Math.PI * tt);
      const ty = tips[seg][2] + (tips[seg + 1][2] - tips[seg][2]) * tt;
      const rad = ta * Math.PI / 180, dX = s * Math.cos(rad), dZ = -Math.sin(rad);
      for (let u = 2.3; u <= R; u += 0.85) {
        const f2 = u / R;
        const yLo = Math.ceil(B0 + (ty - B0) * f2 - 0.5), yHi = Math.floor(T0 + (ty - T0) * f2 + 0.5);
        const Xp = Math.round(Wx + u * dX), Zp = Math.round(Wz + u * dZ);
        const sh = (1 - 0.38 * f2) * (0.94 + Math.random() * 0.12);
        for (let y = yLo; y <= yHi; y++) v.set(Xp, y, Zp, shd(MEM, sh));
      }
    }
    // base membrane strands
    const con = [[5.5, 36.0, 2.0, 5.0, 31.2, 1.2], [6.3, 36.8, 1.1, 5.7, 31.0, 0.2], [7.2, 37.5, 0.2, 6.4, 30.7, -0.8]];
    for (let c = 0; c < con.length; c++)
      v.line(Math.round(con[c][0] * s), Math.round(con[c][1] + lift), Math.round(con[c][2]),
        Math.round(con[c][3] * s), Math.round(con[c][4] + lift * 0.9), Math.round(con[c][5]), MEM);
    // bone ribs + fingertip claws
    for (let t = 0; t < tips.length; t++) {
      const rad = tips[t][0] * Math.PI / 180;
      v.line(Math.round(Wx), Math.round(Wy), Math.round(Wz),
        Math.round(Wx + tips[t][1] * s * Math.cos(rad)), Math.round(tips[t][2]), Math.round(Wz - tips[t][1] * Math.sin(rad)), RIB);
      v.set(Math.round(Wx + (tips[t][1] + 1.5) * s * Math.cos(rad)), Math.round(tips[t][2] - 0.5),
        Math.round(Wz - (tips[t][1] + 1.5) * Math.sin(rad)), CLAW);
    }
    // arm
    v.line(Math.round(Sx), Math.round(Sy), Math.round(Sz), Math.round(Wx), Math.round(Wy), Math.round(Wz), RIB);
    v.line(Math.round(Sx), Math.round(Sy) + 1, Math.round(Sz), Math.round(Wx), Math.round(Wy), Math.round(Wz), RIB);
  }
  wing(-1, 5.5);  // left wing raised high
  wing(1, 0);     // right wing lower

  // ---------- fiery breath from the jaws ----------
  const FXD = 0.3, FYD = -0.55, FZD = 0.78;
  for (let i = 0; i <= 11; i++) {
    const t = i / 11, px = FXD * 1.15 * i, py = 43 + FYD * 1.15 * i, pz = 11.2 + FZD * 1.15 * i;
    const r = 0.7 + 1.9 * Math.sin(Math.min(1, t * 1.2) * Math.PI * 0.85);
    disc(px, py, pz, FXD, FYD, FZD, r, F3, 'emissive', 1);
    disc(px, py, pz, FXD, FYD, FZD, r * 0.6, F2, 'emissive', 1);
    if (t < 0.5) disc(px, py, pz, FXD, FYD, FZD, r * 0.3, F1, 'emissive', 1);
    if (Math.random() < 0.55)
      v.set(Math.round(px + (Math.random() * 2 - 1) * (r + 1.3)),
        Math.round(py + (Math.random() * 2 - 1) * (r + 0.9) - 1.4),
        Math.round(pz + (Math.random() * 2 - 1) * (r + 1.5)), shd(F4, 1), 'emissive');
  }
  disc(1.4, 42.3, 11.4, 0.42, -0.7, 0.56, 1.2, F2, 'emissive', 1);
  disc(-1.4, 42.3, 11.4, -0.42, -0.7, 0.56, 1.2, F2, 'emissive', 1);
}
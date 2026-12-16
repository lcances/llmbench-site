function build(v) {
  const D2R = Math.PI / 180;
  const lerp = (a, b, t) => a + (b - a) * t;
  const ri = Math.round;
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const pick = (a, h) => a[((h * a.length) | 0) % a.length];

  const STONE = ["#8d8d85", "#7f7e76", "#9c9c93", "#6f6f67"];
  const MOSS = ["#4e6d3a", "#3c5a2d", "#5f7e42"];
  const LEAF = ["#3f6b30", "#54803a", "#2e5326"];
  const CRACK = "#5b5b53";
  const DRG = "#8f2f28", DRG_HI = "#b14332", DRG_DK = "#651e1d", BAND = "#9c3627";
  const BELLY = "#d9a54f", BELLY_DK = "#ac7c2f";
  const BONE = "#ede1ba", BONE_DK = "#c7b583", CLAW = "#f4ead0";
  const MEM = "#68212c", MEM_HI = "#842c36", MEM_DK = "#47131b";
  const EYE = "#ffc437";

  /* ============ primitives ============ */
  function disc(y, r1, colFn, r0) {
    const lo = r0 || 0, lim = Math.ceil(r1);
    for (let x = -lim; x <= lim; x++) for (let z = -lim; z <= lim; z++) {
      const d = Math.sqrt(x * x + z * z);
      if (d > r1 || d < lo) continue;
      v.set(x, y, z, colFn(x, y, z), "matte");
    }
  }
  function ring(y, r0, r1, colFn) { disc(y, r1, colFn, r0); }

  function ball(cx, cy, cz, r, colFn, mat = "matte") {
    const R = Math.ceil(r), bx = ri(cx), by = ri(cy), bz = ri(cz);
    for (let dx = -R; dx <= R; dx++) for (let dy = -R; dy <= R; dy++) for (let dz = -R; dz <= R; dz++) {
      if (dx * dx + dy * dy + dz * dz > r * r) continue;
      v.set(bx + dx, by + dy, bz + dz, colFn(bx + dx, by + dy, bz + dz), mat);
    }
  }
  function path(pts, n) {
    const segs = pts.length - 1, out = [];
    for (let i = 0; i < n; i++) {
      const t = (i / (n - 1)) * segs;
      const s = Math.min(segs - 1, Math.floor(t)), f = t - s;
      const a = pts[Math.max(0, s - 1)], b = pts[s], c = pts[s + 1], d = pts[Math.min(segs, s + 2)];
      const cr = (k) => 0.5 * (2 * b[k] + (-a[k] + c[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (-a[k] + 3 * b[k] - 3 * c[k] + d[k]) * f * f * f);
      out.push([cr(0), cr(1), cr(2)]);
    }
    return out;
  }
  function prof(t, keys) {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 0; i < keys.length - 1; i++) if (t <= keys[i + 1][0])
      return lerp(keys[i][1], keys[i + 1][1], (t - keys[i][0]) / (keys[i + 1][0] - keys[i][0]));
    return keys[keys.length - 1][1];
  }
  function tri(A, B, C, colFn, mat, step) {
    const st = step || 0.026;
    for (let i = 0; i * st <= 1.0001; i++) {
      const t = i * st;
      for (let j = 0; j * st <= 1 - t + 0.0001; j++) {
        const s = j * st;
        const x = A[0] + (B[0] - A[0]) * t + (C[0] - A[0]) * s;
        const y = A[1] + (B[1] - A[1]) * t + (C[1] - A[1]) * s;
        const z = A[2] + (B[2] - A[2]) * t + (C[2] - A[2]) * s;
        v.set(ri(x), ri(y), ri(z), colFn(x, y, z), mat);
      }
    }
  }

  /* ============ stone surface ============ */
  function stoneAt(x, y, z) {
    let c = pick(STONE, hash(x * 7.7 + y * 1.31 + z * 5.9));
    if (y % 5 === 0 && hash(x * 0.91 + z * 1.73 + y * 2.31) < 0.45) c = "#736f68";
    if (y < 21 && hash(x * 0.83 + z * 1.31 + y * 0.57) < 0.12 + (21 - y) * 0.014) c = pick(MOSS, hash(x * 3.1 + z * 0.7));
    if (hash(x * 2.13 + y * 3.37 + z * 4.71) < 0.035) c = CRACK;
    return c;
  }

  /* ============ ground ============ */
  for (let x = -34; x <= 34; x++) for (let z = -34; z <= 34; z++) {
    const d = Math.sqrt(x * x + z * z), a = Math.atan2(z, x);
    const edge = 30.5 + 3.2 * Math.sin(a * 3 + 1.1) + 2.1 * Math.cos(a * 5 - 0.4);
    if (d > edge) continue;
    const h = hash(x * 1.31 + z * 2.17);
    let c = h < 0.3 ? pick(MOSS, hash(x * 3.7 + z)) : h < 0.74 ? "#6c5b42" : "#7b694a";
    if (d < 19.5) c = hash(x * 2.9 + z * 1.13) < 0.45 ? "#7d6b4c" : "#6a5940";
    v.set(x, 0, z, c, "matte");
    if (d < 26 && hash(x * 0.77 - z * 1.93) > 0.3) v.set(x, -1, z, "#574936", "matte");
  }

  /* ============ turret ============ */
  const RW = 14, RIN = 10.5;
  for (let y = 0; y <= 5; y++) disc(y, y <= 1 ? 19 : 18, stoneAt, 0);      // plinth
  for (let y = 6; y <= 37; y++) ring(y, RIN, RW, stoneAt);                 // shaft
  for (let y = 38; y <= 40; y++) ring(y, RIN, 15.2 + (y - 38) * 0.7, stoneAt); // corbel
  for (let y = 41; y <= 44; y++) disc(y, 16.5, stoneAt, 0);                // walkway floor

  // broken crenellations
  for (let a = 0; a < 360; a += 0.5) {
    const k = Math.floor(a / 20);
    if (k % 2) continue;
    const hv = hash(k * 12.9898 + 4.2);
    let h = hv < 0.18 ? 0 : hv < 0.36 ? 1 + ((hash(k * 3.17) * 2) | 0) : 4 + ((hash(k * 6.71) * 3) | 0);
    if (k === 0 || k === 8) h = 0;
    if (k === 2) h = 2;
    if (k === 14) h = 2;
    if (k === 4 || k === 10 || k === 16) h = 5 + ((hash(k * 2.3) * 2) | 0);
    if (!h) continue;
    for (let r = 13.2; r <= 16.6; r += 0.7) {
      const x = ri(r * Math.cos(a * D2R)), z = ri(r * Math.sin(a * D2R));
      for (let y = 45; y < 45 + h; y++) v.set(x, y, z, stoneAt(x, y, z), "matte");
    }
  }

  // arched doorway (front)
  for (let x = -5; x <= 5; x++) for (let y = 0; y <= 12; y++) for (let z = 8; z <= 18; z++) {
    const open = y <= 7 || (x * x + (y - 7) * (y - 7) <= 17);
    if (open && Math.sqrt(x * x + z * z) < 15.2) v.clear(x, y, z);
  }
  // shattered wall section (back-left)
  for (let x = -19; x <= 1; x++) for (let z = -19; z <= 2; z++) for (let y = 15; y <= 32; y++) {
    const d = Math.sqrt(x * x + z * z);
    if (d < 9.4 || d > 15.6) continue;
    const dd = Math.sqrt((x + 11) * (x + 11) + (y - 23) * (y - 23) * 1.44 + (z + 7) * (z + 7));
    if (dd < 7.3 - hash(x * 1.7 + y * 2.3 + z * 3.9) * 2.1) v.clear(x, y, z);
  }
  // collapsed rim sector (right side, jagged)
  for (let a = 8; a <= 62; a += 0.6) for (let r = 11; r <= 17.2; r += 0.7) {
    const x = ri(r * Math.cos(a * D2R)), z = ri(r * Math.sin(a * D2R));
    const lim = 44 - ri(3 + hash(a * 3.31) * 6);
    for (let y = 38; y <= 44; y++) if (y > lim) v.clear(x, y, z);
  }
  // lancet window (front upper)
  for (let y = 28; y <= 37; y++) {
    const hw = y < 33 ? 2.4 : 2.4 * Math.sqrt(Math.max(0, 1 - Math.pow((y - 33) / 4.4, 2)));
    for (let x = -ri(hw); x <= ri(hw); x++) for (let z = 8; z <= 16; z++) {
      const d = Math.sqrt(x * x + z * z);
      if (d > 10.2 && d < 14.8) v.clear(x, y, z);
    }
  }
  // arrow slits
  for (const sl of [[35, 25, 33], [150, 23, 31], [305, 27, 35], [200, 30, 36]]) {
    for (let y = sl[1]; y <= sl[2]; y++) for (let a = sl[0] - 2.4; a <= sl[0] + 2.4; a += 0.4) {
      v.clear(ri(12.6 * Math.cos(a * D2R)), y, ri(12.6 * Math.sin(a * D2R)));
    }
  }

  /* ============ rubble & fallen masonry ============ */
  for (let i = 0; i < 85; i++) {
    const a = Math.random() * 360, rr = 18.5 + Math.random() * 11;
    const cx = ri(rr * Math.cos(a * D2R)), cz = ri(rr * Math.sin(a * D2R));
    const s = 1.2 + Math.random() * 2.9;
    for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) for (let dy = 0; dy <= 3; dy++) {
      if (Math.sqrt(dx * dx + dz * dz + dy * dy * 1.9) > s) continue;
      if (hash((cx + dx) * 3.1 + (cz + dz) * 1.7 + dy * 0.73) < 0.28) continue;
      v.set(cx + dx, dy, cz + dz, stoneAt(cx + dx, dy, cz + dz), "matte");
    }
  }
  for (let i = 0; i < 9; i++) {
    const a = 25 + i * 40 + hash(i * 3.3) * 22, rr = 20 + hash(i * 7.1) * 8;
    const cx = ri(rr * Math.cos(a * D2R)), cz = ri(rr * Math.sin(a * D2R));
    const w = 2 + ((hash(i * 5.5) * 3) | 0), h = 1 + ((hash(i * 2.2) * 3) | 0);
    for (let dx = -w; dx <= w; dx++) for (let dz = -w; dz <= w; dz++) for (let dy = 0; dy <= h; dy++) {
      if (hash((cx + dx) * 1.9 + (cz + dz) * 2.7 + dy * 4.1) < 0.16) continue;
      v.set(cx + dx, dy, cz + dz, stoneAt(cx + dx, dy, cz + dz), "matte");
    }
  }
  // toppled column drums
  for (const cdr of [[215, 23], [300, 25]]) {
    for (let i = 0; i <= 9; i++) {
      const a = cdr[0] * D2R, rr = cdr[1] + i * 2.6;
      ball(rr * Math.cos(a), 1.8 + (i > 6 ? 0.6 : 0), rr * Math.sin(a), 2.1 - i * 0.06, stoneAt, "matte");
    }
  }
  // ruined wall stubs
  for (const st of [[215, 24, 6], [252, 21, 8], [330, 26, 5], [70, 24, 7]]) {
    for (let t = -7; t <= 7; t += 0.4) {
      const aa = (st[0] + t) * D2R;
      const h = Math.max(1, st[2] + ((hash(t * 3.3 + st[0]) * 3) | 0) - 1);
      for (let r2 = st[1] - 1.7; r2 <= st[1] + 1.7; r2 += 0.7) {
        const xx = ri(r2 * Math.cos(aa)), zz = ri(r2 * Math.sin(aa));
        for (let y = 0; y <= h; y++) v.set(xx, y, zz, stoneAt(xx, y, zz), "matte");
      }
    }
  }

  /* ============ vines ============ */
  function vine(a0, y0, y1) {
    let a = a0;
    for (let y = y0; y <= y1; y++) {
      a += (hash(y * 0.83 + a0 * 2.7) - 0.5) * 5;
      const rad = 14.7 + 0.6 * Math.sin(y * 0.33 + a0);
      const x = ri(rad * Math.cos(a * D2R)), z = ri(rad * Math.sin(a * D2R));
      v.set(x, y, z, pick(LEAF, hash(x * 1.7 + y * 0.9 + z)), "matte");
      if (hash(y * 2.9 + a0 * 1.7) < 0.5)
        ball(x + ri(2 * Math.cos(a + 1.2)), y, z + ri(2 * Math.sin(a + 1.2)), 1.2, (X, Y, Z) => pick(LEAF, hash(X * 2.3 + Z * 1.1 + Y)), "matte");
      if (hash(y * 4.1 + a0) < 0.25)
        v.line(x, y, z, ri(x + 2.4 * Math.cos(a + 2.4)), ri(y - 1), ri(z + 2.4 * Math.sin(a + 2.4)), pick(MOSS, hash(y * 1.3)), "matte");
    }
  }
  for (const a of [15, 60, 130, 165, 205, 250, 300, 340]) vine(a, 1, 34 + ((hash(a) * 8) | 0));
  for (let i = 0; i < 12; i++) {
    const a = (12 + i * 30 + hash(i * 5.1) * 14) * D2R;
    const len = 6 + ((hash(i * 3.7) * 12) | 0);
    for (let k = 0; k < len; k++) {
      const rr = 16.6 + k * 0.12;
      v.set(ri(rr * Math.cos(a)), 44 - k, ri(rr * Math.sin(a)), pick(LEAF, hash(k + i)), "matte");
    }
  }

  /* ============ dragon ============ */
  const scaleCol = (x, y, z) => {
    const h = hash(x * 2.71 + y * 1.37 + z * 4.13);
    return h < 0.13 ? DRG_HI : h < 0.22 ? DRG_DK : DRG;
  };
  const bandCol = (x, y, z) => {
    const h = hash(x * 3.31 + y * 1.13 + z * 2.77);
    return h < 0.18 ? "#a83d2b" : h < 0.34 ? "#7c2820" : BAND;
  };
  const bellyAt = (x, y, z) => (hash(x * 1.9 + z * 3.3 + y * 0.71) < 0.5 ? BELLY : BELLY_DK);
  const flesh = (cy, r, band) => (x, y, z) => (y <= cy - r * 0.28 ? bellyAt(x, y, z) : band ? bandCol(x, y, z) : scaleCol(x, y, z));

  // --- torso ---
  const spine = path([[0, 53.4, -10.5], [0, 54.6, -5], [0, 55.6, 0.5], [0, 56.2, 5.5], [0, 56.6, 9.5]], 20);
  const spineR = (t) => prof(t, [[0, 4.4], [0.35, 7.0], [0.72, 6.6], [1, 4.8]]);
  for (let i = 0; i < spine.length; i++) {
    const t = i / (spine.length - 1), p = spine[i], r = spineR(t);
    ball(p[0], p[1], p[2], r, flesh(p[1], r, (i % 4) < 2), "matte");
    if (i % 3 === 0) for (const s of [-1, 1])
      v.line(ri(s * r * 0.5), ri(p[1] - r * 0.5), ri(p[2] - 1.5), ri(s * r * 0.92), ri(p[1] - r * 0.05), ri(p[2] + 1.6), BELLY_DK, "matte");
  }
  // spinal ridges
  for (let i = 0; i < spine.length - 1; i += 2) {
    const t = i / (spine.length - 1), p = spine[i], r = spineR(t), h = lerp(2.8, 1.5, t);
    v.line(ri(p[0]), ri(p[1] + r * 0.85), ri(p[2]), ri(p[0]), ri(p[1] + r + h), ri(p[2] - 1.3), BONE, "matte");
    v.set(ri(p[0]), ri(p[1] + r * 0.9), ri(p[2] - 2), BONE_DK, "matte");
    if (i % 6 === 0) for (const s of [-1, 1])
      v.line(ri(s * r * 0.85), ri(p[1] + r * 0.2), ri(p[2]), ri(s * (r + 1.6)), ri(p[1] + r * 0.7), ri(p[2] - 1.4), BONE_DK, "matte");
  }

  // --- neck ---
  const neck = path([[0, 56.4, 9], [0, 60, 11.8], [0, 64.4, 13.2], [0, 68.8, 15.6], [0, 71.4, 19.6]], 16);
  const neckR = (t) => prof(t, [[0, 5.0], [0.5, 3.9], [1, 3.2]]);
  for (let i = 0; i < neck.length; i++) {
    const t = i / (neck.length - 1), p = neck[i], r = neckR(t);
    ball(p[0], p[1], p[2], r, flesh(p[1], r, i % 5 === 0), "matte");
    if (i % 2 === 0) for (const s of [-1, 1])
      v.line(ri(s * r * 0.6), ri(p[1] - r * 0.35), ri(p[2] + r * 0.3), ri(s * r * 0.25), ri(p[1] - r * 0.9), ri(p[2] + r * 0.7), BELLY_DK, "matte");
    if (i % 3 === 0) {
      const h = lerp(2.0, 1.2, t);
      v.line(ri(p[0]), ri(p[1] + r * 0.85), ri(p[2]), ri(p[0]), ri(p[1] + r + h), ri(p[2] - 0.8), BONE, "matte");
    }
  }

  // --- legs & claws ---
  function leg(pts, keys) {
    const pp = path(pts, 11);
    for (let i = 0; i < pp.length; i++) {
      const t = i / (pp.length - 1), p = pp[i], r = prof(t, keys);
      ball(p[0], p[1], p[2], r, flesh(p[1], r, false), "matte");
    }
  }
  function foot(fx, fy, fz, toes) {
    ball(fx, fy, fz, 1.9, flesh(fy, 1.9, false), "matte");
    for (const to of toes) {
      v.line(ri(fx), ri(fy), ri(fz), ri(to[0]), ri(to[1]), ri(to[2]), BONE_DK, "matte");
      const dx = to[0] - fx, dz = to[2] - fz, L = Math.sqrt(dx * dx + dz * dz) || 1;
      v.line(ri(to[0]), ri(to[1]), ri(to[2]), ri(to[0] + (dx / L) * 2), ri(to[1] + 1.7), ri(to[2] + (dz / L) * 2), CLAW, "matte");
      v.set(ri(to[0] + (dx / L) * 2.6), ri(to[1] + 2.4), ri(to[2] + (dz / L) * 2.6), CLAW, "matte");
    }
  }
  for (const s of [-1, 1]) {
    leg([[s * 5, 56.5, 5.5], [s * 7.6, 52, 8], [s * 6.6, 47.5, 9.6], [s * 5.6, 45.6, 10.2]], [[0, 3.3], [0.55, 2.4], [1, 1.8]]);
    foot(s * 5.6, 45.4, 10.2, [[s * 3.0, 45, 13.6], [s * 5.8, 45, 14.6], [s * 8.4, 45, 12.4], [s * 6.6, 45, 7.2]]);
    leg([[s * 5.6, 53.2, -7.5], [s * 9.4, 50, -10], [s * 8.2, 46.6, -7.4], [s * 7.2, 45.4, -8.8]], [[0, 3.6], [0.55, 2.5], [1, 1.8]]);
    foot(s * 7.2, 45.2, -8.8, [[s * 4.6, 45, -11.8], [s * 7.6, 45, -12.6], [s * 10, 45, -10.4], [s * 7, 45, -5.8]]);
  }

  // --- tail coiling around the turret ---
  function tailPoint(t) {
    if (t < 0.2) {
      const u = t / 0.2;
      return { x: 1.2 * Math.sin(u * 3.1), y: lerp(54.0, 49.6, u), z: lerp(-9.5, -19.0, u), r: lerp(4.6, 3.5, u) };
    }
    const u = (t - 0.2) / 0.8;
    const a = (-90 - 395 * u) * D2R;
    const rad = lerp(19.0, 15.2, u) + 0.7 * Math.sin(u * 6.5);
    return { x: rad * Math.cos(a), y: lerp(49.6, 9.5, u), z: rad * Math.sin(a), r: lerp(3.5, 0.8, u) };
  }
  for (let i = 0; i <= 132; i++) {
    const t = i / 132, p = tailPoint(t);
    ball(p.x, p.y, p.z, p.r, flesh(p.y, p.r, i % 5 < 2), "matte");
    if (i % 3 === 0 && i < 126) {
      const L = Math.sqrt(p.x * p.x + p.z * p.z) || 1;
      const sh = lerp(2.2, 0.7, t);
      const nx = p.x / L, nz = p.z / L;
      v.line(ri(p.x + nx * p.r * 0.8), ri(p.y + p.r * 0.55), ri(p.z + nz * p.r * 0.8),
        ri(p.x + nx * (p.r + sh)), ri(p.y + p.r * 0.55 + sh * 0.8), ri(p.z + nz * (p.r + sh)), BONE_DK, "matte");
    }
  }
  const tip = tailPoint(1), ta = Math.atan2(tip.z, tip.x);
  for (let i = -2; i <= 2; i++) {
    const a2 = ta + i * 13 * D2R;
    v.line(ri(tip.x), ri(tip.y), ri(tip.z), ri(tip.x + 3.6 * Math.cos(a2)), ri(tip.y + 1.8), ri(tip.z + 3.6 * Math.sin(a2)), BONE_DK, "matte");
  }

  // --- head ---
  ball(0, 72.4, 21.6, 3.6, scaleCol, "matte");
  for (let z = 23; z <= 30; z++) {
    const u = (z - 23) / 7, hw = lerp(2.9, 1.5, u);
    for (let x = -ri(hw); x <= ri(hw); x++) for (let y = 72; y <= 73; y++) v.set(x, y, z, scaleCol(x, y, z), "matte");
  }
  v.set(-2, 74, 29, DRG_DK, "matte"); v.set(2, 74, 29, DRG_DK, "matte");
  for (let z = 23; z <= 28; z++) {
    const u = (z - 23) / 5, hw = lerp(2.6, 1.4, u);
    for (let x = -ri(hw); x <= ri(hw); x++) for (let y = 69; y <= 70; y++)
      v.set(x, y, z, y <= 69 ? bellyAt(x, y, z) : scaleCol(x, y, z), "matte");
  }
  for (const z of [24, 26, 28]) { v.set(-2, 71, z, "#f7f1dd", "matte"); v.set(2, 71, z, "#f7f1dd", "matte"); }
  for (let x = -1; x <= 1; x++) for (let z = 24; z <= 29; z++) v.set(x, 71, z, "#ff7a18", "emissive");
  for (const s of [-1, 1]) {
    v.box(s * 3, 73, 22, s * 3, 74, 23, "#1e0f0c", "matte");
    v.set(s * 3, 73, 22, EYE, "emissive"); v.set(s * 3, 74, 22, "#fff2bb", "emissive");
    v.set(s * 3, 73, 23, "#ffab17", "emissive"); v.set(s * 3, 74, 23, EYE, "emissive");
    const horn = path([[s * 2.6, 75.2, 20.6], [s * 4.6, 77.6, 18.2], [s * 6.4, 79.6, 14.6], [s * 7.2, 80.4, 11.4]], 12);
    for (let i = 0; i < horn.length; i++) ball(horn[i][0], horn[i][1], horn[i][2], lerp(1.3, 0.4, i / 11), (x, y, z) => (hash(x * 2.1 + y * 3.3 + z * 1.7) < 0.22 ? BONE_DK : BONE), "matte");
    const h2 = path([[s * 3.4, 73.4, 19.2], [s * 5.4, 75.2, 17.2], [s * 6.4, 75.6, 14.8]], 8);
    for (let i = 0; i < h2.length; i++) ball(h2[i][0], h2[i][1], h2[i][2], lerp(0.9, 0.3, i / 7), BONE, "matte");
    for (let i = 0; i < 3; i++)
      v.line(s * 3.2, 71.6 - i, 20.2, s * (5.4 + i * 0.7), 70.4 - i * 1.4, 17.6 - i * 0.8, BONE_DK, "matte");
  }

  // --- wings ---
  const memCol = (x, y, z) => {
    const h = hash(x * 1.37 + y * 2.19 + z * 3.11);
    return h < 0.09 ? MEM_DK : h < 0.2 ? MEM_HI : MEM;
  };
  function wing(side, cfg) {
    const S = [side * 5.4, 57.6, -1.6], E = [side * 18.5, cfg.elbowY, -5.5], W = [side * 28, cfg.wristY, -9.5];
    const H = [side * 3.5, 50.5, -9], T = [];
    ball(S[0], S[1], S[2], 3.3, scaleCol, "matte");
    for (let i = 0; i < 4; i++) {
      const a = cfg.ang[i] * D2R, L = cfg.len[i];
      T.push([W[0] + side * Math.cos(a) * L, W[1] + Math.sin(a) * L, W[2] + cfg.zf[i]]);
    }
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      ball(lerp(S[0], E[0], u), lerp(S[1], E[1], u), lerp(S[2], E[2], u), lerp(2.7, 2.0, u), scaleCol, "matte");
      ball(lerp(E[0], W[0], u), lerp(E[1], W[1], u), lerp(E[2], W[2], u), lerp(2.0, 1.4, u), scaleCol, "matte");
    }
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j <= 12; j++) {
        const u = j / 12;
        ball(lerp(W[0], T[i][0], u), lerp(W[1], T[i][1], u), lerp(W[2], T[i][2], u), lerp(1.5, 0.6, u), scaleCol, "matte");
      }
      v.line(ri(T[i][0]), ri(T[i][1]), ri(T[i][2]), ri(T[i][0] + side * 1.7), ri(T[i][1] + 1.4), ri(T[i][2] + 1.5), CLAW, "matte");
      if (i < 3) {
        const A = T[i], Bq = T[i + 1];
        const mx = (A[0] + Bq[0]) / 2 - side * 1.8, my = (A[1] + Bq[1]) / 2 - 1.9, mz = (A[2] + Bq[2]) / 2;
        for (let j = 0; j <= 12; j++) {
          const u = j / 12, iu = 1 - u;
          ball(iu * iu * A[0] + 2 * iu * u * mx + u * u * Bq[0], iu * iu * A[1] + 2 * iu * u * my + u * u * Bq[1],
            iu * iu * A[2] + 2 * iu * u * mz + u * u * Bq[2], 0.9, memCol, "matte");
        }
      }
    }
    tri(S, W, T[0], memCol, "matte");
    tri(W, T[0], T[1], memCol, "matte");
    tri(W, T[1], T[2], memCol, "matte");
    tri(W, T[2], T[3], memCol, "matte");
    tri(W, T[3], H, memCol, "matte");
    tri(S, W, H, memCol, "matte");
  }
  wing(-1, { elbowY: 66.5, wristY: 74, ang: [12, 34, 56, 80], len: [18, 22, 21, 15], zf: [2.5, 0, -2.5, -5.5] });
  wing(1, { elbowY: 59, wristY: 63, ang: [-26, -6, 16, 40], len: [16, 20, 21, 16], zf: [-3, -1, 1.5, 3.5] });

  /* ============ fiery breath ============ */
  const FY = 71.2;
  for (let i = 0; i <= 36; i++) {
    const t = i / 36;
    const cx = Math.sin(t * 6.2) * 0.9 + (hash(i * 3.7) - 0.5) * 1.8 * t;
    const cy = lerp(FY, 62.5, t) + Math.sin(t * 4.5) * 1.2;
    const cz = lerp(29.5, 51, t);
    const rr = 1.0 + 1.7 * t + 5.2 * t * t;
    ball(cx, cy, cz, rr, (x, y, z) => {
      const d = Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy) + (z - cz) * (z - cz));
      const h = hash(x * 1.7 + y * 2.9 + z * 1.3);
      return d > rr * 0.72 ? (h < 0.5 ? "#ff4a0c" : "#ff6a14") : (h < 0.45 ? "#ff8c1e" : "#ffa82c");
    }, "emissive");
    const ri2 = rr * 0.5;
    ball(cx, cy, cz, ri2, (x, y, z) => {
      const d = Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy) + (z - cz) * (z - cz));
      const h = hash(x * 2.3 + y * 1.7 + z * 5.1);
      return d < ri2 * 0.36 ? (h < 0.5 ? "#fff7d2" : "#ffefb2") : "#ffd467";
    }, "emissive");
    if (i > 3 && i % 4 === 0) {
      const lx = cx + (hash(i * 7.1) - 0.5) * 5 * t;
      v.line(ri(cx), ri(cy), ri(cz), ri(lx), ri(cy + rr + 2), ri(cz + 1.6), "#ffb22c", "emissive");
      v.line(ri(lx), ri(cy + rr + 2), ri(cz + 1.6), ri(lx + 1), ri(cy + rr + 4), ri(cz + 3), "#ff6f12", "emissive");
    }
  }
  for (let i = 0; i < 30; i++) {
    const t = 0.15 + Math.random() * 0.9;
    const px = ri((Math.random() - 0.5) * 12 * t), py = ri(lerp(FY, 61, t) + (Math.random() - 0.5) * 9 * t), pz = ri(lerp(31, 54, t));
    v.set(px, py, pz, hash(i * 3.3) < 0.5 ? "#ffd45e" : "#ff8a1c", "emissive");
  }
  for (let x = -1; x <= 1; x++) for (let y = 70; y <= 72; y++) v.set(x, y, 30, "#fff3c0", "emissive");
}
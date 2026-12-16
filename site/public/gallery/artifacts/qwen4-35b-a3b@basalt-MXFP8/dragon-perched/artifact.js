function build(v) {
  const R = Math.random;
  const TAU = Math.PI * 2;

  /* ---------------- helpers ---------------- */
  function noise(x, y, z) {
    const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
    return s - Math.floor(s);
  }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function ball(cx, cy, cz, r, col, mat) {
    const x0 = Math.floor(cx - r), x1 = Math.ceil(cx + r);
    const y0 = Math.floor(cy - r), y1 = Math.ceil(cy + r);
    const z0 = Math.floor(cz - r), z1 = Math.ceil(cz + r);
    for (let x = x0; x <= x1; x++)
      for (let y = y0; y <= y1; y++)
        for (let z = z0; z <= z1; z++)
          if ((x - cx) * (x - cx) + (y - cy) * (y - cy) + (z - cz) * (z - cz) <= r * r)
            v.set(x, y, z, col, mat);
  }

  function seg(ax, ay, az, bx, by, bz, r0, r1, col, mat) {
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay, bz - az) * 1.8));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      ball(lerp(ax, bx, t), lerp(ay, by, t), lerp(az, bz, t), lerp(r0, r1, t), col, mat);
    }
  }

  function tri(ax, ay, az, bx, by, bz, cx, cy, cz, colFn, mat) {
    const N = 16;
    const ux = bx - ax, uy = by - ay, uz = bz - az;
    const wx = cx - ax, wy = cy - ay, wz = cz - az;
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
    const L = Math.hypot(nx, ny, nz) || 1;
    nx /= L; ny /= L; nz /= L;
    const ox = Math.round(nx * 1.5), oy = Math.round(ny * 1.5), oz = Math.round(nz * 1.5);
    const offs = [[0, 0, 0]];
    if (ox || oy || oz) { offs.push([ox, oy, oz]); offs.push([-ox, -oy, -oz]); }
    const seen = new Set();
    for (let i = 0; i <= N; i++) {
      for (let j = 0; i + j <= N; j++) {
        const u = i / N, w = j / N;
        const px = ax + ux * u + wx * w;
        const py = ay + uy * u + wy * w;
        const pz = az + uz * u + wz * w;
        for (let k = 0; k < offs.length; k++) {
          const x = Math.round(px) + offs[k][0];
          const y = Math.round(py) + offs[k][1];
          const z = Math.round(pz) + offs[k][2];
          const key = x + "," + y + "," + z;
          if (seen.has(key)) continue;
          seen.add(key);
          v.set(x, y, z, colFn(px, py, pz, u, w), mat);
        }
      }
    }
  }

  /* ---------------- palette ---------------- */
  const STONE = ["#8b8d84", "#7c7f76", "#6d7168", "#94978c", "#5f6459", "#84897c"];
  const MOSS = ["#4e6b39", "#3f5b2e", "#5c7a41"];
  const VINE = ["#3d6b2c", "#4a7c33", "#2f5423"];
  const DARK = "#474c44";
  const SCALE = ["#8e2a20", "#9c3323", "#7d2419", "#a63b26", "#87291d"];
  const BELLY = ["#d8a24a", "#c99340", "#e2b661"];
  const BONE = "#e8dfc6";
  const RIDGE = "#3f1512";

  /* ---------------- ground ---------------- */
  for (let x = -36; x <= 36; x++) {
    for (let z = -36; z <= 36; z++) {
      const d = Math.hypot(x, z);
      const edge = 30 + noise(x, 0, z) * 5;
      if (d > edge) continue;
      const h = Math.max(0, Math.round(2 - d / 20) + (noise(x, 7, z) < 0.25 ? 1 : 0));
      for (let y = 0; y <= h; y++) {
        const c = (y === h) ? (noise(x, 3, z) < 0.55 ? MOSS[(R() * 3) | 0] : "#5a4a32") : "#4a3e2b";
        v.set(x, y, z, c);
      }
    }
  }

  /* ---------------- tower ---------------- */
  const TR = 16, TOP = 52;

  function shattered(x, y, z) {
    if (x > 4 && z > 3) {
      const lim = 23 + (x - 4) * 1.15 + Math.sin(z * 0.8) * 2.2 + noise(x, y, z) * 3.2;
      if (y > lim) return true;
    }
    return false;
  }

  for (let y = 0; y <= TOP; y++) {
    for (let x = -19; x <= 19; x++) {
      for (let z = -19; z <= 19; z++) {
        const d = Math.hypot(x, z);
        let rr = TR;
        if (y <= 2) rr = TR + 2; else if (y === 3) rr = TR + 1;
        else if (y === 26 || y === 27) rr = TR + 1.6;
        if (d > rr || d < TR - 2.4) continue;
        if (shattered(x, y, z)) continue;
        const n = noise(x, y, z), n2 = noise(x + 31, y + 17, z + 11);
        if (y > TOP - 6 && n > 0.70) continue;
        if (y > 8 && y < TOP - 6 && n2 > 0.986) continue;
        let c;
        if (y < 12 && n2 < 0.34) c = MOSS[(R() * 3) | 0];
        else if (n2 > 0.94) c = MOSS[(R() * 3) | 0];
        else if (n < 0.07) c = DARK;
        else if (y % 5 === 0 && d > TR - 1.3) c = "#5b5f56";
        else c = STONE[(R() * 6) | 0];
        v.set(x, y, z, c);
      }
    }
  }

  /* interior floors */
  for (let x = -15; x <= 15; x++)
    for (let z = -15; z <= 15; z++) {
      const d = Math.hypot(x, z);
      if (d <= TR - 2.4) { v.set(x, 1, z, "#43463f"); v.set(x, 2, z, "#50534a"); }
      if (d <= 13.4 && noise(x, 40, z) > 0.12) v.set(x, 40, z, noise(x, 41, z) > 0.5 ? "#5b4a33" : "#4c3d2a");
    }

  /* arched doorway */
  for (let x = -7; x <= 7; x++)
    for (let y = 0; y <= 19; y++)
      for (let z = 9; z <= 20; z++) {
        const dx = x, dy = y - 12;
        if (Math.abs(x) <= 4 && y <= 12) v.clear(x, y, z);
        else if (y <= 17 && dx * dx + dy * dy <= 17) v.clear(x, y, z);
      }
  for (let x = -7; x <= 7; x++)
    for (let y = 10; y <= 20; y++)
      for (let z = 9; z <= 20; z++) {
        const d = Math.hypot(x, z);
        if (d > TR || d < TR - 2.4) continue;
        const rad = Math.hypot(x, y - 12);
        if (rad > 4.2 && rad <= 6.4 && y >= 10) v.set(x, y, z, noise(x, y, z) > 0.4 ? "#a3a598" : "#93958a");
      }

  /* arrow-slit windows with inner glow */
  [[0, 31], [-11, 24], [9, 36]].forEach(function (s) {
    for (let y = s[1]; y < s[1] + 8; y++)
      for (let x = s[0] - 1; x <= s[0] + 1; x++)
        for (let z = 8; z <= 20; z++) v.clear(x, y, z);
    for (let y = s[1] + 2; y < s[1] + 5; y++) v.set(s[0], y, 13, "#ffb03a", "emissive");
  });

  /* crenellations */
  const MERL = [7, 6, 0, 7, 5, 7, 3, 6];
  for (let y = TOP + 1; y <= TOP + 7; y++) {
    for (let x = -19; x <= 19; x++) {
      for (let z = -19; z <= 19; z++) {
        const d = Math.hypot(x, z);
        if (d > TR || d < TR - 3.4) continue;
        const a = Math.atan2(z, x) + Math.PI;
        const sec = Math.floor(a / (Math.PI / 8));
        if (sec % 2) continue;
        const h = MERL[sec / 2];
        if (h <= 0 || y > TOP + h) continue;
        if (shattered(x, y, z)) continue;
        const n = noise(x, y, z);
        if (n < 0.10 + Math.max(0, y - (TOP + h - 2)) * 0.28) continue;
        let c = (n > 0.9) ? MOSS[(R() * 3) | 0] : STONE[(R() * 6) | 0];
        v.set(x, y, z, c);
      }
    }
  }

  /* rubble */
  for (let i = 0; i < 80; i++) {
    const a = R() * TAU, rad = 17 + R() * 16;
    const x = Math.round(Math.cos(a) * rad), z = Math.round(Math.sin(a) * rad);
    const s = 1 + R() * 2.4;
    ball(x, Math.round(s * 0.5) + (R() < 0.25 ? 1 : 0), z, s, STONE[(R() * 6) | 0]);
  }
  for (let i = 0; i < 10; i++) {
    const a = 0.2 + R() * 1.4, rad = 19 + R() * 10;
    const x = Math.round(Math.cos(a) * rad), z = Math.round(Math.sin(a) * rad);
    const w = 2 + ((R() * 3) | 0), h = 1 + ((R() * 3) | 0);
    v.box(x - w, 1, z - w, x + w, 1 + h, z + w, STONE[(R() * 6) | 0]);
  }
  seg(20, 1, 14, 26, 9, 18, 2.4, 2.0, "#7c7f76");
  ball(26, 10, 18, 2.6, "#94978c");

  /* vines */
  function vine(a0, len, hang) {
    let a = a0, r = TR + 1.1;
    for (let i = 0; i < len; i++) {
      const y = hang ? (TOP - 1 - i) : i;
      a += (R() - 0.5) * 0.14;
      r = TR + 1.0 + Math.sin(i * 0.35) * 0.9;
      const x = Math.round(Math.cos(a) * r), z = Math.round(Math.sin(a) * r);
      v.set(x, y, z, VINE[(R() * 3) | 0]);
      if (i % 3 === 0) ball(x, y, z, 1.3, MOSS[(R() * 3) | 0]);
      if (i % 7 === 3) v.set(x + ((R() * 3) | 0) - 1, y - 1, z, VINE[(R() * 3) | 0]);
    }
  }
  [0.4, 1.5, 2.4, 3.4, 4.3, 5.2, 6.0].forEach(function (a) { vine(a, 16 + ((R() * 22) | 0), false); });
  [0.9, 2.0, 3.0, 4.8, 5.7].forEach(function (a) { vine(a, 8 + ((R() * 16) | 0), true); });

  /* ---------------- dragon ---------------- */
  const SP = [
    [1, 59.5, -13], [1, 60, -9], [1, 61, -4], [1, 62.5, 0],
    [1, 64, 4], [1, 66, 8], [0, 68.5, 10.5], [0, 72, 13.5], [0, 75, 17], [0, 76.5, 20]
  ];
  function spineAt(t) {
    const f = t * (SP.length - 1);
    const i = Math.min(SP.length - 2, Math.floor(f));
    const u = f - i;
    return [lerp(SP[i][0], SP[i + 1][0], u), lerp(SP[i][1], SP[i + 1][1], u), lerp(SP[i][2], SP[i + 1][2], u)];
  }
  function bodyR(t) {
    if (t < 0.45) return 4.0 + (t / 0.45) * 2.9;
    if (t < 0.62) return 6.9;
    return 6.9 - ((t - 0.62) / 0.38) * 3.7;
  }

  const NS = 110;
  for (let i = 0; i <= NS; i++) {
    const t = i / NS;
    const p = spineAt(t), r = bodyR(t);
    const cx = p[0], cy = p[1], cz = p[2];
    const x0 = Math.floor(cx - r), x1 = Math.ceil(cx + r);
    const y0 = Math.floor(cy - r), y1 = Math.ceil(cy + r);
    const z0 = Math.floor(cz - r), z1 = Math.ceil(cz + r);
    for (let x = x0; x <= x1; x++)
      for (let y = y0; y <= y1; y++)
        for (let z = z0; z <= z1; z++) {
          const dx = x - cx, dy = y - cy, dz = z - cz;
          const q = dx * dx + dy * dy + dz * dz;
          if (q > r * r) continue;
          const n = noise(x, y, z);
          let c;
          if (dy < -r * 0.55) c = BELLY[(R() * 3) | 0];
          else if (n < 0.2) c = "#7a2318";
          else if (n < 0.45) c = SCALE[(R() * 5) | 0];
          else c = "#8f2c1f";
          v.set(x, y, z, c);
        }
    if (i % 2 === 0) {
      const h = 1.4 + r * 0.4;
      seg(cx, cy + r * 0.82, cz, cx, cy + r * 0.82 + h, cz - 1.3, 1.0, 0.25, RIDGE);
    }
    if (i % 3 === 0) {
      const yb = Math.round(cy - r + 0.7);
      v.box(Math.round(cx) - 2, yb, Math.round(cz) - 1, Math.round(cx) + 2, yb, Math.round(cz) + 1, BELLY[(R() * 3) | 0]);
    }
    if (i % 5 === 0) {
      ball(cx - r * 0.88, cy + 0.5, cz, 0.9, RIDGE);
      ball(cx + r * 0.88, cy + 0.5, cz, 0.9, RIDGE);
    }
  }

  /* head */
  ball(0, 76.5, 20, 3.9, SCALE[1]);
  ball(0, 77.5, 18.5, 3.0, SCALE[0]);
  seg(0, 75.5, 22, 0, 74.5, 27.5, 2.7, 1.5, SCALE[2]);
  ball(0, 74.6, 27.6, 1.6, SCALE[0]);
  seg(0, 72.6, 21.5, 0, 70.8, 26.5, 2.2, 1.1, "#7a2318");
  ball(0, 72.9, 24, 1.9, "#ff7a1a", "emissive");
  [-2, -1, 0, 1, 2].forEach(function (x) {
    v.set(x, 73, 24, BONE); v.set(x, 73, 26, BONE); v.set(x, 72, 27, BONE);
    v.set(x, 72, 22, BONE); v.set(x, 72, 25, BONE);
  });
  [-1, 1].forEach(function (s) {
    ball(s * 2.4, 78.2, 22.6, 1.7, "#3a1210");
    ball(s * 2.6, 78.4, 23.4, 1.15, "#ffd23f", "emissive");
    ball(s * 2.9, 78.4, 23.9, 0.55, "#fff3b0", "emissive");
    seg(s * 2.6, 79.6, 18.6, s * 4.8, 83.5, 14.5, 1.35, 0.85, BONE);
    seg(s * 4.8, 83.5, 14.5, s * 5.2, 84.5, 10.5, 0.85, 0.3, BONE);
    seg(s * 3.2, 79.4, 20.4, s * 4.4, 81.6, 18.0, 0.8, 0.3, BONE);
    seg(s * 2.2, 74.4, 19.6, s * 3.6, 73.4, 17.6, 0.7, 0.25, BONE);
    tri(s * 3.6, 77.5, 19.5, s * 6.4, 79.5, 17.0, s * 4.2, 74.5, 17.5,
      function (px, py, pz) { return noise(px, py, pz) > 0.5 ? "#6d2320" : "#571a18"; });
  });

  /* legs + clawed feet gripping the ramparts */
  function leg(hx, hy, hz, kx, ky, kz, fx, fy, fz) {
    seg(hx, hy, hz, kx, ky, kz, 2.8, 1.9, SCALE[0]);
    seg(kx, ky, kz, fx, fy, fz, 1.9, 1.5, SCALE[2]);
    ball(fx, fy, fz, 1.9, SCALE[1]);
    for (let i = -1; i <= 1; i++) {
      const tx = fx + i * 2.2, tz = fz + 3.4 - Math.abs(i) * 0.6;
      seg(fx, fy - 0.6, fz, tx, fy - 1.4, tz, 1.0, 0.6, SCALE[2]);
      seg(tx, fy - 1.4, tz, tx + i * 0.5, fy - 2.6, tz + 1.4, 0.65, 0.2, BONE);
    }
    seg(fx, fy - 0.4, fz - 1.2, fx, fy - 1.4, fz - 2.8, 0.8, 0.25, BONE);
  }
  leg(-5, 61, 4, -8.5, 56.5, 8, -10, 53.6, 11);
  leg(6, 61, 4, 9.5, 56.5, 8, 10.5, 53.6, 11);
  leg(-5, 59.5, -8, -8.5, 55.5, -12, -7, 53.2, -14.5);
  leg(6, 59.5, -8, 9.5, 55.5, -12, 8, 53.2, -14.5);

  /* wings */
  function wing(S, E, W, tips, B) {
    seg(S[0], S[1], S[2], E[0], E[1], E[2], 2.0, 1.5, "#3a1613");
    seg(E[0], E[1], E[2], W[0], W[1], W[2], 1.5, 1.2, "#3a1613");
    ball(E[0], E[1], E[2], 1.9, "#48201a");
    ball(W[0], W[1], W[2], 1.7, "#48201a");
    const memb = function (px, py, pz) {
      const n = noise(px, py, pz);
      if (n < 0.16) return "#5a1c19";
      if (n < 0.42) return "#6d2320";
      if (n < 0.85) return "#7c2a23";
      return "#8b352a";
    };
    tri(S[0], S[1], S[2], W[0], W[1], W[2], tips[0][0], tips[0][1], tips[0][2], memb);
    for (let i = 0; i < tips.length - 1; i++)
      tri(W[0], W[1], W[2], tips[i][0], tips[i][1], tips[i][2], tips[i + 1][0], tips[i + 1][1], tips[i + 1][2], memb);
    tri(W[0], W[1], W[2], tips[tips.length - 1][0], tips[tips.length - 1][1], tips[tips.length - 1][2], B[0], B[1], B[2], memb);
    tri(W[0], W[1], W[2], B[0], B[1], B[2], S[0], S[1], S[2], memb);
    for (let i = 0; i < tips.length; i++) {
      const p = tips[i];
      seg(W[0], W[1], W[2], p[0], p[1], p[2], 1.05, 0.55, "#331310");
      const dx = p[0] - W[0], dy = p[1] - W[1], dz = p[2] - W[2];
      const L = Math.hypot(dx, dy, dz) || 1;
      seg(p[0], p[1], p[2], p[0] + dx / L * 3, p[1] + dy / L * 3 + 0.6, p[2] + dz / L * 3, 0.7, 0.2, BONE);
    }
    seg(W[0], W[1], W[2], W[0] - 1.5, W[1] + 2.5, W[2] + 1.5, 0.8, 0.2, BONE);
  }
  wing([-4, 66, 6], [-16, 74, 2], [-26, 82, -2],
    [[-48, 88, -6], [-46, 79, 3], [-41, 70, 10], [-33, 63, 13], [-22, 60, 7]], [-5, 60, -3]);
  wing([6, 66, 6], [17, 72, 10], [26, 76, 12],
    [[44, 74, 4], [46, 66, 14], [42, 58, 22], [33, 52, 26], [22, 50, 18]], [6, 60, 1]);

  /* tail coiling around the stonework */
  for (let i = 0; i <= 170; i++) {
    const t = i / 170;
    const a = -1.25 - t * 8.3;
    const rad = 12 + 7.2 * Math.min(1, t / 0.14) + Math.sin(t * 7) * 0.7;
    const y = 59 - t * 40 + Math.sin(t * 4) * 1.2;
    const r = 3.3 * (1 - t * 0.78) + 0.5;
    ball(Math.cos(a) * rad, y, Math.sin(a) * rad, r,
      noise(Math.cos(a) * rad, y, Math.sin(a) * rad) < 0.3 ? "#7a2318" : SCALE[(R() * 5) | 0]);
    if (i % 5 === 0) {
      const hx = Math.cos(a) * (rad + r * 0.9), hz = Math.sin(a) * (rad + r * 0.9);
      seg(hx, y, hz, hx + Math.cos(a) * 1.6, y + 1.2 + r * 0.4, hz + Math.sin(a) * 1.6, 0.8, 0.2, RIDGE);
    }
  }
  (function () {
    const a = -1.25 - 8.3, rad = 19.2, y = 19;
    const px = Math.cos(a) * rad, pz = Math.sin(a) * rad;
    const tx = Math.cos(a) * (rad + 6), tz = Math.sin(a) * (rad + 6);
    seg(px, y, pz, tx, y + 1, tz, 1.2, 0.6, SCALE[0]);
    tri(tx, y + 1, tz, tx + Math.cos(a) * 3, y + 5, tz + Math.sin(a) * 3,
      tx - Math.sin(a) * 4, y - 1, tz + Math.cos(a) * 4,
      function (qx, qy, qz) { return noise(qx, qy, qz) > 0.5 ? "#6d2320" : "#8e2a20"; });
    tri(tx, y + 1, tz, tx + Math.cos(a) * 3, y + 5, tz + Math.sin(a) * 3,
      tx + Math.sin(a) * 4, y - 1, tz - Math.cos(a) * 4,
      function (qx, qy, qz) { return noise(qx, qy, qz) > 0.5 ? "#6d2320" : "#8e2a20"; });
  })();

  /* ---------------- fiery breath ---------------- */
  for (let i = 0; i <= 48; i++) {
    const t = i / 48;
    const cz = 27 + t * 26;
    const cy = 73 - t * 15 + Math.sin(t * 6) * 0.7;
    const rad = 1.3 + t * 7.4;
    const ri = Math.ceil(rad);
    for (let dx = -ri; dx <= ri; dx++)
      for (let dy = -ri; dy <= ri; dy++)
        for (let dz = -ri; dz <= ri; dz++) {
          const d = Math.hypot(dx, dy, dz);
          if (d > rad) continue;
          const x = Math.round(cz === cz ? (dx) : 0), y = Math.round(cy + dy), z = Math.round(cz + dz);
          const n = noise(x, y, z);
          const f = d / rad;
          if (n < f * f * 0.72) continue;
          let c;
          if (f < 0.32) c = "#fff6c2";
          else if (f < 0.6) c = "#ffd23f";
          else if (f < 0.82) c = "#ff9b18";
          else c = "#f2600c";
          if (n > 0.94) c = "#e03a06";
          v.set(x, y, z, c, "emissive");
        }
  }
  for (let i = 0; i < 40; i++) {
    const t = 0.35 + R() * 0.75;
    const a = R() * TAU;
    const cz = 27 + t * 26, cy = 73 - t * 15, rad = 1.3 + t * 7.4;
    const x = Math.round(cz === cz ? (Math.cos(a) * rad * 1.2) : 0);
    v.set(Math.round((R() - 0.5) * 2 * rad) + 0, Math.round(cy + Math.sin(a) * rad), Math.round(cz + (R() - 0.5) * 4), "#ffb03a", "emissive");
  }
}
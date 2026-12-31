function build(v) {
  /* ================= helpers ================= */
  const clamp = (n) => (n < 0 ? 0 : n > 255 ? 255 : n | 0);
  const shade = (hex, d) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return "#" + ((1 << 24) | (clamp(r + d) << 16) | (clamp(g + d) << 8) | clamp(b + d)).toString(16).slice(1);
  };
  const hash = (x, y, z) => {
    let n = ((x | 0) * 374761393 + (y | 0) * 668265263 + (z | 0) * 1274126177) | 0;
    n = (n ^ (n >> 13)) | 0;
    n = (n * 1274126177) | 0;
    return ((n ^ (n >> 16)) >>> 0) / 4294967295;
  };
  const jit = (hex, amt, x, y, z) => shade(hex, Math.round((hash(x, y, z) - 0.5) * 2 * amt));
  const pick = (arr, x, y, z) => arr[Math.floor(hash(x, y, z) * arr.length) % arr.length];

  const disc = (cx, y, cz, r, col, mat) => {
    const r2 = r * r;
    for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
      for (let z = Math.floor(cz - r); z <= Math.ceil(cz + r); z++) {
        const dx = x - cx, dz = z - cz;
        if (dx * dx + dz * dz > r2) continue;
        const c = typeof col === "function" ? col(x, y, z) : col;
        if (c) v.set(x, y, z, c, mat);
      }
    }
  };
  const blob = (cx, cy, cz, r, cols, mat) => {
    for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++)
      for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++)
        for (let z = Math.floor(cz - r); z <= Math.ceil(cz + r); z++) {
          const d = (x - cx) * (x - cx) + (y - cy) * (y - cy) + (z - cz) * (z - cz);
          if (d > r * r * (0.66 + 0.62 * hash(x * 3 + 1, y * 5 + 7, z * 2 + 11))) continue;
          v.set(x, y, z, jit(pick(cols, x, y, z), 18, x, y, z), mat || "matte");
        }
  };

  /* ================= palette ================= */
  const GRASS = ["#4f8f3c", "#579a41", "#61a848", "#457f35", "#6ab04c"];
  const DIRT = ["#6b4a2f", "#7a5738", "#5d4028"];
  const ROCK = ["#857f75", "#8e8a80", "#787268", "#6d675e"];
  const WALL = ["#9b958a", "#8b857a", "#a7a195"];
  const WOOD = ["#5a3c22", "#6a4a28", "#4d3218"];
  const SHINGLE = ["#5b3a24", "#472e1b", "#6d4529"];
  const LEAF = ["#3f7a34", "#4d8b3c", "#5f9b44", "#376b2c"];
  const GOLD = ["#c98b2e", "#e0a83a", "#a86b25"];
  const WATER = ["#5fb3e0", "#74c6ea", "#4f9fca"];
  const FOAM = "#eef7fb";

  /* ================= island geometry ================= */
  const edgeR = (x, z) => {
    const a = Math.atan2(z, x);
    return 25 + 2.2 * Math.sin(a * 3 + 0.7) + 1.5 * Math.sin(a * 5.3 + 2.1) + 0.9 * Math.sin(a * 9.1 + 4.2);
  };
  const grassTop = (x, z) => {
    const r = Math.hypot(x, z);
    if (r > edgeR(x, z)) return -999;
    if (r < 8.5) return 4;
    if (r < 15) return 2;
    if (r < 21) return 1;
    return 0;
  };
  const bottomY = (x, z) => {
    const r = Math.hypot(x, z);
    const t = Math.max(0, 1 - r / (edgeR(x, z) + 1));
    let d = 21 * Math.pow(t, 1.35) + 2.2;
    d *= 0.62 + 0.85 * hash(x * 2 + 1, 5, z * 2 + 3);
    d += 4 * Math.pow(Math.max(0, Math.sin(x * 0.42 + z * 0.31) * Math.sin(z * 0.55 - x * 0.22)), 5);
    return -Math.max(1, Math.min(25, Math.round(d)));
  };

  /* --- main island body --- */
  for (let x = -30; x <= 30; x++) {
    for (let z = -30; z <= 30; z++) {
      const top = grassTop(x, z);
      if (top < -900) continue;
      const b = bottomY(x, z);
      for (let y = b; y <= top; y++) {
        let c;
        if (y === top) c = shade(pick(GRASS, x * 3 + 2, 1, z * 3 + 5), Math.round((hash(x, y, z) - 0.5) * 26));
        else if (y >= top - 2) c = shade(pick(DIRT, x, 7, z), Math.round((hash(x, y, z) - 0.5) * 22));
        else {
          c = shade(pick(ROCK, x, 11, z), Math.round((hash(x, y, z) - 0.5) * 24));
          if (y <= b + 1) c = shade(c, -34);
        }
        v.set(x, y, z, c, "matte");
      }
    }
  }

  /* --- carve a couple of underside grottoes --- */
  const grottoes = [[8, -5, 10, 3.2], [-9, -5, -4, 3.0], [1, -13, 2, 3.6], [-4, -9, 9, 2.6]];
  for (const g of grottoes) {
    for (let x = Math.floor(g[0] - g[3]); x <= Math.ceil(g[0] + g[3]); x++)
      for (let y = Math.floor(g[1] - g[3]); y <= Math.ceil(g[1] + g[3]); y++)
        for (let z = Math.floor(g[2] - g[3]); z <= Math.ceil(g[2] + g[3]); z++) {
          const d = (x - g[0]) * (x - g[0]) + (y - g[1]) * (y - g[1]) + (z - g[2]) * (z - g[2]);
          if (d <= g[3] * g[3]) v.clear(x, y, z);
        }
  }

  /* ================= spring pond, stream bed & waterfall ================= */
  const PC = [9, 6];
  const ua = Math.atan2(PC[1], PC[0]);
  const ux = Math.cos(ua), uz = Math.sin(ua);
  const wx = -uz, wz = ux;

  for (let x = PC[0] - 5; x <= PC[0] + 5; x++) {
    for (let z = PC[1] - 5; z <= PC[1] + 5; z++) {
      const d = Math.hypot(x - PC[0], z - PC[1]);
      if (d > 4.3) continue;
      for (let y = -2; y <= 3; y++) v.clear(x, y, z);
      v.set(x, -3, z, jit("#6d675e", 12, x, -3, z), "matte");
      if (d > 3.3) v.set(x, -2, z, jit("#8b857a", 12, x, -2, z), "matte");
      if (d <= 3.6) for (let y = -1; y <= 2; y++) v.set(x, y, y === 2 ? pick(WATER, x, y, z) : jit("#3f8ec0", 14, x, y, z), "glass");
    }
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const bx = PC[0] + Math.cos(a) * 4.4, bz = PC[1] + Math.sin(a) * 4.4;
    const gy = grassTop(Math.round(bx), Math.round(bz));
    if (gy > -900) {
      v.set(Math.round(bx), gy, Math.round(bz), jit("#9b958a", 16, Math.round(bx), gy, Math.round(bz)), "matte");
      if (i % 4 === 0) v.set(Math.round(bx), gy + 1, Math.round(bz), jit("#8b857a", 14, Math.round(bx), gy + 1, Math.round(bz)), "matte");
    }
  }

  const path = [];
  for (let t = 0; t <= 24; t++) path.push([Math.round(2.6 * Math.sin(t * 0.16 + 0.4)), 7 + t]);
  const nearPath = (x, z) => {
    for (const p of path) if (Math.abs(x - p[0]) <= 2 && Math.abs(z - p[1]) <= 2) return true;
    return false;
  };
  const nearChannel = (x, z) => {
    const t = (x - PC[0]) * ux + (z - PC[1]) * uz;
    const c = Math.abs((x - PC[0]) * wx + (z - PC[1]) * wz);
    return t > 3 && t < 30 && c < 2.6;
  };
  const nearPond = (x, z) => Math.hypot(x - PC[0], z - PC[1]) < 6.5;

  let lastX = PC[0], lastZ = PC[1], lastY = 2, lipY = 2;
  for (let t = 3.8; t <= 31; t += 0.5) {
    const bx = PC[0] + ux * t, bz = PC[1] + uz * t;
    for (let w = -1; w <= 1; w++) {
      const x = Math.round(bx + wx * w * 0.8), z = Math.round(bz + wz * w * 0.8);
      const gy = grassTop(x, z);
      if (gy < -900) continue;
      if (gy < lipY) lipY = gy;
      for (let y = gy + 1; y <= gy + 3; y++) v.clear(x, y, z);
      v.set(x, gy - 1, z, jit("#6f685e", 12, x, gy - 1, z), "matte");
      v.set(x, gy, z, w === 0 ? pick(WATER, x, gy, z) : jit("#4f9fca", 14, x, gy, z), "glass");
      if (lastY > gy + 1) {
        for (let m = gy + 1; m < lastY; m++) v.set(x, m, z, FOAM, "glass");
        v.set(x, gy, z, FOAM, "glass");
      }
      lastX = x; lastZ = z; lastY = gy;
    }
  }

  for (let i = 0; i <= 30; i++) {
    const y = -i;
    const out = 0.6 + 0.42 * i + Math.sin(i * 0.7) * 0.4;
    const spread = 2 + i * 0.05;
    const wob = Math.sin(i * 0.55) * 0.9;
    for (let w = -Math.round(spread); w <= Math.round(spread); w++) {
      let px2 = 0, pz2 = 0, ok = false;
      for (let tryo = 0; tryo <= 5; tryo++) {
        const rx = lastX + ux * (out + tryo) + wx * (w + wob);
        const rz = lastZ + uz * (out + tryo) + wz * (w + wob);
        const X = Math.round(rx), Z = Math.round(rz);
        if (Math.hypot(X, Z) > edgeR(X, Z) || y > bottomY(X, Z)) { px2 = X; pz2 = Z; ok = true; break; }
      }
      if (!ok) continue;
      for (let dr = -1; dr <= 0; dr++) {
        const X = px2 + Math.round(ux * dr), Z = pz2 + Math.round(uz * dr);
        let c = i < 3 ? FOAM : pick(WATER, X, y, Z);
        if (i >= 3 && Math.abs(w) === Math.round(spread)) c = jit("#9adcf4", 10, X, y, Z);
        v.set(X, y, Z, c, "glass");
      }
      if (hash(px2, y, pz2) > 0.82) {
        const X = px2 + Math.round(ux * 1 + wx * Math.sign(w) * 2), Z = pz2 + Math.round(uz * 1 + wz * Math.sign(w) * 2);
        v.set(X, y, Z, jit("#b9e7f6", 8, X, y, Z), "glass");
      }
    }
  }
  for (let i = 0; i < 70; i++) {
    const yy = -18 - hash(i, 4, i * 2) * 14;
    const off = (hash(i * 3, 2, i) - 0.5) * 12;
    const d = 1 + hash(i, 9, i * 5) * 6;
    v.set(Math.round(lastX + ux * (4 + d) + wx * off), Math.round(yy), Math.round(lastZ + uz * (4 + d) + wz * off),
      pick(["#cdeef9", "#a9e0f4", "#e9f8fd"], i, 1, i), "glass");
  }

  /* ================= cobble path ================= */
  let prevY = null;
  for (const p of path) {
    const gy = grassTop(p[0], p[1]);
    if (gy < -900) continue;
    const lo = prevY === null ? gy : Math.min(gy, prevY), hi = prevY === null ? gy : Math.max(gy, prevY);
    for (let y = lo; y <= hi; y++) v.set(p[0], y, p[1], jit("#8d8779", 18, p[0], y, p[1]), "matte");
    for (let w = -1; w <= 1; w++) {
      if (Math.abs(w) === 1 && hash(p[0], w, p[1]) < 0.55) continue;
      const x = p[0] + w, z = p[1];
      const g2 = grassTop(x, z);
      if (g2 < -900) continue;
      v.set(x, g2, z, jit("#9a9488", 16, x, g2, z), "matte");
    }
    prevY = gy;
  }

  /* ================= terrace retaining walls ================= */
  for (const WR of [8.5, 21]) {
    const steps = Math.max(48, Math.ceil(WR * Math.PI * 2 / 0.9));
    for (let s = 0; s < steps; s++) {
      const a = (s / steps) * Math.PI * 2;
      if (hash(Math.round(a * 100), Math.round(WR * 10), 7) < 0.14) continue;
      const wob = 0.7 * Math.sin(a * 7 + WR);
      const x = Math.round(Math.cos(a) * (WR + wob)), z = Math.round(Math.sin(a) * (WR + wob));
      const gy = grassTop(x, z);
      if (gy < -900) continue;
      if (nearPath(x, z) || nearChannel(x, z) || nearPond(x, z)) continue;
      const h = hash(x, 1, z) > 0.78 ? 2 : 1;
      for (let k = 1; k <= h; k++) v.set(x, gy + k, z, jit(pick(WALL, x, k, z), 14, x, gy + k, z), "matte");
    }
  }

  /* ================= windmill tower ================= */
  const T0 = 5, T1 = 30;
  const towerR = (y) => {
    const t = (Math.min(Math.max(y, T0), T1) - T0) / (T1 - T0);
    return 6.0 - 2.4 * t;
  };
  const BANDS = [9, 14, 19, 24];

  for (let y = T0; y <= T1; y++) {
    const r = towerR(y), ri = r - 1.3;
    const band = BANDS.indexOf(y) >= 0;
    disc(0, y, 0, r, (x, yy, z) => {
      const rr = Math.hypot(x, z);
      if (yy > T0 && rr <= ri) return null;
      if (band && rr > r - 1.15) return jit("#4a3018", 14, x, yy, z);
      return jit(pick(ROCK, x, Math.floor(y / 2), z), 16, x, yy, z);
    }, "matte");
  }
  disc(0, T1 + 1, 0, 4.9, (x, yy, z) => jit("#4a3018", 12, x, yy, z), "matte");

  /* warm hearth glow visible through the door */
  for (let y = 6; y <= 11; y++) {
    for (let x = -3; x <= 3; x++) for (let z = -4; z <= 1; z++) {
      const rr = Math.hypot(x, z);
      if (rr <= towerR(y) - 1.3 && z < -0.5) v.set(x, y, z, y < 9 ? "#ff8c3a" : "#e07a34", "emissive");
    }
  }
  for (let z = -3; z <= 2; z++) v.set(0, 14, z, "#ffd27a", "emissive");
  v.set(0, 15, 0, "#c9a83a", "metal");

  /* arched timber windows on all four faces */
  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  for (const d of dirs) {
    for (const y0 of [17, 23]) {
      for (let dy = 0; dy <= (y0 === 17 ? 3 : 2); dy++) {
        const yy = y0 + dy;
        const r = towerR(yy);
        const px = Math.round(d[0] * r), pz = Math.round(d[1] * r);
        const lx = d[1], lz = -d[0];
        v.clear(px, yy, pz);
        v.set(px, yy, pz, "#ffd27a", "emissive");
        for (const s of [-1, 1]) v.set(px + lx * s, yy, pz + lz * s, jit("#3f2a17", 10, px, yy, pz), "matte");
        if (dy === 0) for (let s = -1; s <= 1; s++) v.set(px + lx * s, yy - 1, pz + lz * s, jit("#8b857a", 12, px, yy, pz), "matte");
        if (dy === (y0 === 17 ? 3 : 2)) for (let s = -1; s <= 1; s++) v.set(px + lx * s, yy, pz + lz * s, jit("#3f2a17", 10, px, yy, pz), "matte");
      }
    }
  }

  /* emissive doorway */
  for (let y = 5; y <= 10; y++) {
    for (let z = 3; z <= 10; z++) {
      for (let x = -1; x <= 1; x++) {
        if (x === 0) continue;
        if (y >= 10) continue;
        v.clear(x, y, z);
      }
    }
    v.clear(0, y, z - 1 + 1);
    for (let z = 3; z <= 10; z++) v.clear(0, y, z);
  }
  for (let z = 7; z <= 10; z++) { v.set(-1, 10, z, "#3f2a17", "matte"); v.set(1, 10, z, "#3f2a17", "matte"); }
  for (let x = -2; x <= 2; x++) v.set(x, 11, 9, "#3f2a17", "matte");
  for (let z = 7; z <= 10; z++) { v.set(-2, 5, z, "#5a3c22", "matte"); v.set(2, 5, z, "#5a3c22", "matte"); }
  for (let x = -1; x <= 1; x++) { v.set(x, 5, 7, "#a9631f", "metal"); v.set(x, 7, 7, "#a9631f", "metal"); }
  for (let z = 4; z <= 9; z++) v.set(0, 6, z, "#ffb152", "emissive");
  for (let z = 5; z <= 9; z++) { v.set(-1, 8, z, "#ffcf7a", "emissive"); v.set(1, 8, z, "#ffcf7a", "emissive"); }
  for (let x = -2; x <= 2; x++) v.set(x, 4, 9, jit("#9b958a", 14, x, 4, 9), "matte");

  /* balcony gallery */
  const BY = 13;
  const br = towerR(BY);
  for (let x = -8; x <= 8; x++) for (let z = -8; z <= 8; z++) {
    const rr = Math.hypot(x, z);
    if (rr > br + 1.2 && rr <= br + 2.4) v.set(x, BY, z, jit("#5a3c22", 12, x, BY, z), "matte");
  }
  for (let s = 0; s < 4; s++) {
    const a = s * Math.PI / 2 + Math.PI / 4;
    v.line(Math.round(Math.cos(a) * br), BY - 4, Math.round(Math.sin(a) * br),
      Math.round(Math.cos(a) * (br + 2.2)), BY, Math.round(Math.sin(a) * (br + 2.2)), "#4a3018", "matte");
  }
  for (let a = 0; a < 32; a++) {
    const th = (a / 32) * Math.PI * 2;
    const rx = Math.round(Math.cos(th) * (br + 2.2)), rz = Math.round(Math.sin(th) * (br + 2.2));
    if (a % 3 === 0) { v.set(rx, BY + 1, rz, "#5a3c22", "matte"); v.set(rx, BY + 2, rz, "#5a3c22", "matte"); }
    else v.set(rx, BY + 2, rz, "#6a4a28", "matte");
  }

  /* conical shingled roof */
  for (let k = 0; k <= 8; k++) {
    const yy = 31 + k;
    disc(0, yy, 0, 6.5 - 6.2 * (k / 8), (x, y2, z) => jit(pick(SHINGLE, x, Math.floor((y2 - 31) / 1) % 3, z), 12, x, y2, z), "matte");
  }
  for (let y = 40; y <= 42; y++) v.set(0, y, 0, "#b98a2e", "metal");
  v.set(0, 43, 0, "#d9b04a", "metal");
  v.line(-3, 42, 0, 3, 42, 0, "#b98a2e", "metal");
  for (let x = -3; x <= 3; x++) v.set(x, 44 - Math.abs(x), 0, "#c24a3a", "matte");

  /* hub shaft */
  const HX = 0, HY = 26, HZ = 8;
  for (let z = 2; z <= 8; z++) {
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
      if (dx * dx + dy * dy > 1.2) continue;
      v.set(HX + dx, HY + dy, z, jit("#b98a2e", 12, dx, dy, z), "metal");
    }
  }
  disc(HX, HY, 9, 1.8, () => "#c9a83a", "metal");
  disc(HX, HY, 10, 1.2, () => "#8a6a20", "metal");

  /* ================= four angled lattice sails ================= */
  for (const ang of [45, 135, 225, 315]) {
    const th = ang * Math.PI / 180;
    const dx = Math.cos(th), dy = Math.sin(th);
    const px = -Math.sin(th), py = Math.cos(th);
    const span = (u) => 0.16 * (u - 2);
    const P = (u, w) => {
      const a = dx * u - dy * span(u), b = dy * u + dx * span(u);
      return [Math.round(HX + a + px * w), Math.round(HY + b + py * w), HZ - 1 + Math.round(0.55 * span(u))];
    };
    for (let u = 0; u <= 14; u++) {
      const z = HZ - (u <= 8 ? 1 : 2);
      const ax = Math.round(HX + dx * u), ay = Math.round(HY + dy * u);
      v.set(ax, ay, z, jit("#3a2417", 10, ax, ay, z), "matte");
      if (u <= 4) { v.set(ax + Math.round(px), ay + Math.round(py), z, "#3a2417", "matte"); v.set(ax - Math.round(px), ay - Math.round(py), z, "#3a2417", "matte"); }
    }
    for (let u = 2; u <= 14; u++) {
      const slat = (u - 2) % 3 === 0;
      for (let w = 0; w <= 5; w++) {
        const q = P(u, w);
        if (w === 0 || w === 5) v.set(q[0], q[1], q[2], jit("#3a2417", 10, q[0], q[1], q[2]), "matte");
        else if (slat) v.set(q[0], q[1], q[2], jit("#4a3018", 10, q[0], q[1], q[2]), "matte");
        else if (u <= 10) v.set(q[0], q[1], q[2], jit(pick(["#efe3c4", "#e4d6b2", "#f5ecd3"], q[0], q[1], q[2]), 12, q[0], q[1], q[2]), "matte");
      }
    }
    const c1 = P(14, 0), c2 = P(14, 5), c3 = P(5, 0), c4 = P(5, 5);
    v.line(c1[0], c1[1], c1[2], c2[0], c2[1], c2[2], "#3a2417", "matte");
    v.line(c3[0], c3[1], c3[2], c4[0], c4[1], c4[2], "#4a3018", "matte");
  }

  /* ================= path furniture ================= */
  for (const sx of [-3, 3]) {
    const gy = grassTop(sx, 8);
    if (gy < -900) continue;
    for (let h = 1; h <= 4; h++) v.set(sx, gy + h, 8, jit("#5a3c22", 10, sx, gy + h, 8), "matte");
    v.set(sx, gy + 5, 8, "#8a6a20", "metal");
    v.set(sx, gy + 6, 8, "#ffb152", "emissive");
    v.set(sx, gy + 7, 8, "#8a6a20", "metal");
  }
  for (let i = 0; i < path.length; i++) {
    if (i < 11 || i % 4 !== 0) continue;
    const p = path[i], q = path[Math.min(i + 4, path.length - 1)];
    const fx = p[0] + 2, fz = p[1], gx = q[0] + 2, gz = q[1];
    const gy = grassTop(fx, fz), ggy = grassTop(gx, gz);
    if (gy < -900) continue;
    for (let h = 1; h <= 2; h++) v.set(fx, gy + h, fz, jit("#5a3c22", 10, fx, gy + h, fz), "matte");
    if (ggy > -900) v.line(fx, gy + 2, fz, gx, ggy + 2, gz, "#6a4a28", "matte");
  }
  /* woodpile */
  {
    const wx0 = -8, wz0 = 9, wy0 = grassTop(wx0, wz0);
    for (let layer = 0; layer < 3; layer++) {
      for (let i = 0; i <= 3 - layer; i++) {
        const cx = wx0 + i * 2 + layer, cy = wy0 + 1 + layer * 2;
        for (let dz = 0; dz <= 3; dz++) for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
          if (dx * dx + dy * dy > 1) continue;
          const end = dz === 0 || dz === 3;
          v.set(cx + dx, cy + dy, wz0 + dz, end ? jit("#c9a86a", 12, cx, cy, wz0 + dz) : jit("#6a4a28", 12, cx, cy, wz0 + dz), "matte");
        }
      }
    }
  }
  /* haystack */
  {
    const hx = -6, hz = -6, hy = grassTop(hx, hz);
    v.cylinder(hx, hy, hz, 2.4, 3, "#d4b45a", "matte");
    v.sphere(hx, hy + 3, hz, 2.2, "#c9a84a", "matte");
    v.line(hx - 1, hy + 1, hz - 2, hx + 1, hy + 4, hz + 1, "#a98b3a", "matte");
  }
  /* barrels */
  for (const b of [[-4, 6], [3, 11]]) {
    const by = grassTop(b[0], b[1]);
    if (by < -900) continue;
    v.cylinder(b[0], by, b[1], 1.3, 3, "#6a4a28", "matte");
    v.set(b[0] + 1, by + 1, b[1], "#8a6a20", "metal");
    v.set(b[0] - 1, by + 1, b[1], "#8a6a20", "metal");
    v.set(b[0], by + 1, b[1] + 1, "#8a6a20", "metal");
    v.set(b[0], by + 1, b[1] - 1, "#8a6a20", "metal");
  }
  /* stone well near the spring */
  {
    const ex = 1, ez = 13;
    const ey = grassTop(ex, ez);
    for (let x = ex - 2; x <= ex + 2; x++) for (let z = ez - 2; z <= ez + 2; z++) {
      const rr = Math.hypot(x - ex, z - ez);
      if (rr <= 2 && rr > 0.8) for (let y = ey + 1; y <= ey + 2; y++) v.set(x, y, z, jit(pick(WALL, x, y, z), 14, x, y, z), "matte");
    }
    for (let y = ey + 3; y <= ey + 6; y++) { v.set(ex - 2, y, ez, "#5a3c22", "matte"); v.set(ex + 2, y, ez, "#5a3c22", "matte"); }
    for (let x = ex - 2; x <= ex + 2; x++) for (let z = ez - 2; z <= ez + 2; z++) {
      const rr = Math.hypot(x - ex, z - ez);
      if (rr <= 2.6) v.set(x, ey + 7 - Math.round(Math.abs(z - ez)), z, jit("#472e1b", 12, x, ey + 7, z), "matte");
    }
    v.set(ex, ey + 5, ez, "#6a4a28", "matte");
    v.line(ex, ey + 6, ez, ex, ey + 3, ez + 1, "#3a2417", "matte");
    v.box(ex - 1, ey + 3, ez, ex + 1, ey + 4, ez + 1, "#5a3c22", "matte");
  }

  /* ================= foliage ================= */
  const treeSpots = [[-13, 8, 6, 4.4, LEAF], [-11, -11, 8, 4.0, GOLD], [16, -10, 5, 3.6, LEAF], [4, -15, 4, 3.0, GOLD], [-17, -2, 5, 3.8, LEAF]];
  const treeFree = (x, z) => {
    for (const t of treeSpots) if (Math.hypot(x - t[0], z - t[1]) < 6) return false;
    return true;
  };
  const tree = (x, z, h, cr, cols) => {
    const gy = grassTop(x, z);
    if (gy < -900) return;
    for (let y = gy; y <= gy + h; y++) {
      const lean = Math.round(Math.sin((y - gy) * 0.4) * 0.8);
      const w = y < gy + 2 ? 1 : 0;
      for (let dx = -w; dx <= w; dx++) for (let dz = -w; dz <= w; dz++)
        if (Math.abs(dx) + Math.abs(dz) <= 1 + w) v.set(x + dx + (y > gy + 3 ? lean : 0), y, z + dz, jit(pick(WOOD, x, y, z), 12, x, y, z), "matte");
    }
    const cy = gy + h + 2;
    blob(x, cy, z, cr, cols);
    blob(x + cr * 0.8, cy - cr * 0.35, z - cr * 0.3, cr * 0.72, cols);
    blob(x - cr * 0.7, cy - cr * 0.3, z + cr * 0.5, cr * 0.7, cols);
    blob(x + cr * 0.2, cy + cr * 0.65, z - cr * 0.4, cr * 0.62, cols);
  };
  for (const t of treeSpots) tree(t[0], t[1], t[2], t[3], t[4]);

  for (let i = 0; i < 46; i++) {
    const a = hash(i, 1, 3) * Math.PI * 2, rr = 9 + hash(i, 5, 7) * 15;
    const x = Math.round(Math.cos(a) * rr), z = Math.round(Math.sin(a) * rr);
    const gy = grassTop(x, z);
    if (gy < -900) continue;
    if (nearPath(x, z) || nearChannel(x, z) || nearPond(x, z) || !treeFree(x, z)) continue;
    v.set(x, gy + 1, z, pick(["#e8e8f0", "#e05a4e", "#e8c94a", "#c87ac0"], x, 1, z), "matte");
    if (hash(x, 2, z) > 0.6) v.set(x, gy + 1, z + 1, "#6ab04c", "matte");
  }
  for (let i = 0; i < 240; i++) {
    const a = hash(i, 11, 2) * Math.PI * 2, rr = 8 + hash(i, 1, 13) * 17;
    const x = Math.round(Math.cos(a) * rr), z = Math.round(Math.sin(a) * rr);
    const gy = grassTop(x, z);
    if (gy < -900) continue;
    if (nearPath(x, z) || nearChannel(x, z)) continue;
    const d = 2 * (Math.hypot(x - PC[0], z - PC[1]) < 5 ? 1.4 : 0);
    if (d && Math.hypot(x, z) > 10) continue;
    v.set(x, gy + 1, z, pick(["#5ea23f", "#6ab04c", "#78bd55"], x, 1, z), "matte");
  }
  for (let i = 0; i < 12; i++) {
    const a = hash(i, 21, 4) * Math.PI * 2, rr = 9 + hash(i, 3, 17) * 14;
    const x = Math.round(Math.cos(a) * rr), z = Math.round(Math.sin(a) * rr);
    const gy = grassTop(x, z);
    if (gy < -900) continue;
    if (nearPath(x, z) || nearChannel(x, z) || nearPond(x, z) || !treeFree(x, z)) continue;
    if (Math.random() > 0.5) blob(x, gy + 2, z, 1.6, LEAF);
    else blob(x, gy + 2, z, 1.7, ["#78726a", "#8a857c", "#6f6a62"]);
  }
  for (const b of [[19, 3, 1.6], [20, -3, 1.4], [-19, 12, 1.8], [-6, 19, 1.5], [18, -15, 1.6]]) {
    const gy = grassTop(b[0], b[1]);
    if (gy < -900) continue;
    blob(b[0], gy + 2, b[1], b[2], ["#78726a", "#8a857c", "#6f6a62"]);
    blob(b[0] + 1, gy + 2, b[1] - 1, b[2] * 0.7, ["#6b8f4a", "#7fa055"]);
  }
  /* ivy climbing the tower */
  for (let i = 0; i < 120; i++) {
    const a = 2.2 + hash(i, 7, 2) * 0.7;
    const y = 6 + Math.floor(hash(i, 1, 5) * 19);
    const r = towerR(y) + 0.2;
    const x = Math.round(Math.cos(a) * r), z = Math.round(Math.sin(a) * r);
    if (v.set) v.set(x, y, z, pick(["#3f7a34", "#4d8b3c", "#5f9b44"], x, y, z), "matte");
  }

  /* ================= hanging vines & trailing roots ================= */
  for (let k = 0; k < 54; k++) {
    const a = (k / 54) * Math.PI * 2 + 0.17;
    const e = 25 + 2.2 * Math.sin(a * 3 + 0.7) + 1.5 * Math.sin(a * 5.3 + 2.1) + 0.9 * Math.sin(a * 9.1 + 4.2);
    const x0 = Math.round(Math.cos(a) * (e - 1.2)), z0 = Math.round(Math.sin(a) * (e - 1.2));
    const gy = grassTop(x0, z0);
    if (gy < -900) continue;
    const len = 5 + Math.floor(hash(x0, 5, z0) * 16);
    for (let i = 0; i <= len; i++) {
      const y = gy - i;
      if (y < -30) break;
      const x = x0 + Math.round(Math.sin(i * 0.7 + k) * 1.1);
      const z = z0 + Math.round(Math.cos(i * 0.6 + k * 1.7) * 1.1);
      v.set(x, y, z, jit("#2e5e2a", 12, x, y, z), "matte");
      if (i % 3 === 1) {
        v.set(x + 1, y, z, jit("#4f8f3c", 14, x + 1, y, z), "matte");
        if (hash(x, y, z) > 0.6) v.set(x, y - 1, z + 1, jit("#5ea23f", 14, x, y - 1, z + 1), "matte");
      }
      if (hash(x, y, z) > 0.94) v.set(x, y - 1, z + 1, pick(["#e8e8f0", "#e05a4e", "#e8c94a"], x, y, z), "matte");
    }
  }
  for (let k = 0; k < 26; k++) {
    const a = (k / 26) * Math.PI * 2 + 0.31;
    const e = 25 + 2.2 * Math.sin(a * 3 + 0.7) + 1.5 * Math.sin(a * 5.3 + 2.1) + 0.9 * Math.sin(a * 9.1 + 4.2);
    let x = Math.cos(a) * (e - 2), z = Math.sin(a) * (e - 2);
    const start = Math.max(-4, bottomY(Math.round(x), Math.round(z)) + 1);
    const len = 12 + Math.floor(hash(Math.round(x), 2, Math.round(z)) * 18);
    for (let i = 0; i <= len; i++) {
      const f = i / len;
      const X = Math.round(x * (1 - 0.6 * f) + Math.sin(i * 0.9 + k) * 0.8);
      const Z = Math.round(z * (1 - 0.6 * f) + Math.cos(i * 0.8 + k * 2) * 0.8);
      const Y = Math.round(start - i * 0.95);
      if (Y < -30) break;
      v.set(X, Y, Z, jit("#3f2a18", 12, X, Y, Z), "matte");
      if (i < len * 0.4 && hash(X, Y, Z) > 0.5) v.set(X + 1, Y, Z, jit("#4a3320", 12, X + 1, Y, Z), "matte");
      if (i > len * 0.3 && hash(X, Y, Z) > 0.9) v.set(X, Y, Z + 1, jit("#2e5e2a", 10, X, Y, Z + 1), "matte");
    }
  }
  /* glowing crystals under the keel */
  const crys = [[0, -17, 0, 4], [5, -11, 4, 3], [-6, -12, -3, 3]];
  for (const c of crys) {
    for (let i = 0; i < c[3]; i++) {
      const bx = c[0] + Math.round((hash(i, c[0], c[1]) - 0.5) * 4), bz = c[2] + Math.round((hash(i, c[1], c[2]) - 0.5) * 4);
      const h = 1 + Math.floor(hash(i, 3, c[0]) * 3);
      for (let y = 0; y <= h; y++) v.set(bx, c[1] - y, bz, y === h ? "#9ff0d4" : "#5fd0b0", "emissive");
    }
  }
  /* a few stalactites */
  for (let i = 0; i < 30; i++) {
    const a = hash(i, 31, 1) * Math.PI * 2, rr = 3 + hash(i, 2, 9) * 16;
    const x = Math.round(Math.cos(a) * rr), z = Math.round(Math.sin(a) * rr);
    const b = bottomY(x, z);
    const h = 1 + Math.floor(hash(i, 5, 5) * 4);
    for (let y = 0; y <= h; y++) v.set(x, b - y, z, jit("#6d675e", 16, x, b - y, z), "matte");
  }

  /* ================= floating islets ================= */
  const islet = (cx, cy, cz, rad, opts) => {
    for (let dx = -rad - 1; dx <= rad + 1; dx++) {
      for (let dz = -rad - 1; dz <= rad + 1; dz++) {
        const d = Math.hypot(dx, dz);
        if (d > rad) continue;
        const gy = cy + Math.round((1 - d / (rad + 2)) * 1.4);
        const bot = cy - Math.max(1, Math.round((rad * 0.78) * Math.pow(1 - d / (rad + 2), 1.3) + 1));
        for (let y = bot; y <= gy; y++) {
          const x = cx + dx, z = cz + dz;
          let c;
          if (y === gy) c = jit(pick(GRASS, x, 2, z), 18, x, y, z);
          else if (y >= gy - 1) c = jit(pick(DIRT, x, 8, z), 14, x, y, z);
          else c = jit(pick(ROCK, x, 12, z), 16, x, y, z);
          v.set(x, y, z, c, "matte");
        }
      }
    }
    if (opts.tree) {
      const gy = cy + 1;
      for (let y = gy; y <= gy + 3; y++) v.set(cx, y, cz, jit("#5a3c22", 10, cx, y, cz), "matte");
      blob(cx, gy + 5, cz, 2.3, opts.gold ? GOLD : LEAF);
    }
    if (opts.rock) blob(cx + 2, cy + 2, cz - 2, 1.4, ["#78726a", "#8a857c"]);
    if (opts.vine) {
      for (let i = 0; i <= 8; i++) {
        const x = cx + 3 + Math.round(Math.sin(i * 0.8) * 1.2), z = cz + 1;
        v.set(x, cy - i, z, jit("#2e5e2a", 10, x, cy - i, z), "matte");
        if (i % 3 === 1) v.set(x + 1, cy - i, z, jit("#4f8f3c", 12, x + 1, cy - i, z), "matte");
      }
    }
  };
  islet(34, -4, 15, 5, { tree: true, rock: true, vine: true });
  islet(-30, 10, -18, 6, { tree: true, rock: true, vine: false, gold: true });
  islet(-24, 26, 24, 4, { tree: false, rock: true, vine: true });
  islet(22, 18, -30, 3, { tree: false, rock: true, vine: false });

  /* ================= distant clouds ================= */
  for (const c of [[44, 54, -22], [-48, 46, 12], [10, 62, 44]]) {
    blob(c[0], c[1], c[2], 5, ["#f4f8fb", "#e8eef4", "#ffffff"]);
    blob(c[0] + 5, c[1] - 1, c[2] + 3, 4, ["#f4f8fb", "#e8eef4"]);
    blob(c[0] - 4, c[1] - 2, c[2] - 3, 3.5, ["#eef4f9", "#ffffff"]);
  }
}
function build(v) {
  // ---------- deterministic noise ----------
  function hash(a, b, c) {
    const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
    return s - Math.floor(s);
  }
  function vnoise(x, z) {
    const xi = Math.floor(x), zi = Math.floor(z);
    const xf = x - xi, zf = z - zi;
    const u = xf * xf * (3 - 2 * xf), w = zf * zf * (3 - 2 * zf);
    const a = hash(xi, zi, 0), b = hash(xi + 1, zi, 0), c = hash(xi, zi + 1, 0), d = hash(xi + 1, zi + 1, 0);
    return a * (1 - u) * (1 - w) + b * u * (1 - w) + c * (1 - u) * w + d * u * w;
  }
  function pick(arr, x, y, z) {
    return arr[Math.floor(hash(x, y, z) * arr.length) % arr.length];
  }

  // ---------- palettes ----------
  const grasses = ["#5aa832", "#63b53a", "#54a02e", "#6fbf3f", "#4c9a2a"];
  const dirts = ["#7a5a3a", "#6e4f33", "#836140"];
  const rocks = ["#8d8d8d", "#7c7c7c", "#6f6f6f", "#8a8378", "#9a938a"];
  const darkrock = ["#5f5a52", "#544f47"];
  const wood = ["#5a3a1e", "#4a2f18", "#63411f"];
  const timber = ["#8a5a2e", "#9a6a3a"];
  const stone = ["#cbb894", "#d8c9a3", "#c2ae86"];
  const shingle = ["#8a4a2a", "#7a3f22", "#95522e"];
  const water = "#3aa0e0";
  const foam = "#eaf6ff";
  const glow = "#ffb347";
  const canvasC = "#efe6cf";
  const cobbles = ["#9a9a9a", "#8a8a8a", "#a5a5a5", "#7f7f7f"];

  // ---------- island top (terraced) ----------
  const R = 33;
  function topY(x, z) {
    const d = Math.sqrt(x * x + z * z);
    const n = vnoise(x * 0.18 + 5, z * 0.18 + 5);
    const edge = R + (n - 0.5) * 7;
    if (d > edge) return null;
    const dn = d + (n - 0.5) * 4;
    if (dn < 12) return 2;
    if (dn < 21) return 1;
    return 0;
  }
  for (let x = -R - 6; x <= R + 6; x++) {
    for (let z = -R - 6; z <= R + 6; z++) {
      const h = topY(x, z);
      if (h === null) continue;
      v.set(x, h, z, pick(grasses, x, h, z));
      for (let y = h - 1; y >= -1; y--) {
        v.set(x, y, z, y >= h - 2 ? pick(dirts, x, y, z) : pick(rocks, x, y, z));
      }
    }
  }

  // ---------- rocky underside ----------
  for (let y = -2; y >= -20; y--) {
    const t = (-y) / 22;
    const baseR = 33 * (1 - t) + 3 * t;
    const cx = Math.round((vnoise(y * 0.3, 0) - 0.5) * 6);
    const cz = Math.round((vnoise(0, y * 0.3) - 0.5) * 6);
    for (let x = -40; x <= 40; x++) {
      for (let z = -40; z <= 40; z++) {
        const dx = x - cx, dz = z - cz;
        const d = Math.sqrt(dx * dx + dz * dz);
        const ang = Math.atan2(dz, dx);
        const rn = baseR + (vnoise(Math.cos(ang) * 3 + y, Math.sin(ang) * 3) - 0.5) * 6;
        if (d <= rn) {
          v.set(x, y, z, hash(x, y, z) > 0.7 ? pick(darkrock, x, y, z) : pick(rocks, x, y, z));
        }
      }
    }
  }

  // ---------- trailing roots & hanging vines ----------
  for (let i = 0; i < 26; i++) {
    const a = hash(i, 1, 2) * Math.PI * 2;
    const r = 18 + hash(i, 2, 3) * 13;
    const x = Math.round(Math.cos(a) * r), z = Math.round(Math.sin(a) * r);
    const len = 4 + Math.floor(hash(i, 3, 4) * 9);
    const ty = -2 - Math.floor(hash(i, 4, 5) * 6);
    const green = hash(i, 5, 6) > 0.45;
    for (let k = 0; k < len; k++) {
      const wob = Math.round((vnoise(k * 0.5 + i, i) - 0.5) * 2);
      v.set(x + wob, ty - k, z, green ? (k % 3 === 0 ? "#6fbf3f" : "#4c7a2a") : "#6b4a2a");
    }
  }

  // ---------- flowers ----------
  for (let i = 0; i < 130; i++) {
    const a = hash(i, 11, 1) * Math.PI * 2, r = hash(i, 12, 2) * 30;
    const x = Math.round(Math.cos(a) * r), z = Math.round(Math.sin(a) * r);
    const ty = topY(x, z);
    if (ty !== null && hash(i, 13, 3) > 0.5) {
      v.set(x, ty + 1, z, pick(["#e05a5a", "#e8c84a", "#d87ad8", "#ffffff", "#f08a3a"], x, 0, z));
    }
  }

  // ---------- windmill tower ----------
  const tx = 6, tz = -4, baseY = 3, H = 22;
  const topBaseY = baseY + H;
  function halfAt(i) { return Math.max(2, Math.round(5 - 2.5 * i / H)); }
  for (let i = 0; i <= H; i++) {
    const y = baseY + i, h = halfAt(i);
    for (let x = tx - h; x <= tx + h; x++) {
      for (let z = tz - h; z <= tz + h; z++) {
        const edge = (Math.abs(x - tx) === h) || (Math.abs(z - tz) === h);
        if (!edge) continue;
        let col = pick(stone, x, y, z);
        if (Math.abs(x - tx) === h && Math.abs(z - tz) === h) col = pick(wood, x, y, z);
        if (i % 6 === 0) col = pick(timber, x, y, z);
        v.set(x, y, z, col);
      }
    }
    if (i === 0) {
      for (let x = tx - h; x <= tx + h; x++)
        for (let z = tz - h; z <= tz + h; z++)
          v.set(x, y, z, pick(stone, x, y, z));
    }
  }

  // ---------- doorway (emissive, arched) ----------
  const doorZ = tz + halfAt(0);
  for (let x = tx - 1; x <= tx + 1; x++)
    for (let y = baseY; y <= baseY + 4; y++) v.clear(x, y, doorZ);
  v.clear(tx, baseY + 5, doorZ);
  for (let x = tx - 1; x <= tx + 1; x++)
    for (let y = baseY; y <= baseY + 5; y++) v.set(x, y, doorZ - 1, glow, "emissive");
  // door frame + lintel
  for (let y = baseY; y <= baseY + 5; y++) {
    v.set(tx - 2, y, doorZ, pick(wood, tx - 2, y, 0));
    v.set(tx + 2, y, doorZ, pick(wood, tx + 2, y, 0));
  }
  for (let x = tx - 2; x <= tx + 2; x++) v.set(x, baseY + 6, doorZ, pick(wood, x, 0, 1));
  // sconces
  v.set(tx - 3, baseY + 4, doorZ, glow, "emissive");
  v.set(tx + 3, baseY + 4, doorZ, glow, "emissive");
  // step stone
  v.set(tx, baseY - 1, doorZ + 1, pick(cobbles, tx, 0, 1));

  // ---------- arched windows ----------
  (function () {
    const i = 12, y = baseY + i, fz = tz + halfAt(i);
    v.clear(tx, y, fz); v.clear(tx, y + 1, fz);
    v.set(tx, y, fz - 1, glow, "emissive"); v.set(tx, y + 1, fz - 1, glow, "emissive");
    v.set(tx - 1, y + 2, fz, pick(timber, 0, 0, 0)); v.set(tx + 1, y + 2, fz, pick(timber, 1, 0, 0));
  })();
  (function () {
    const i = 8, y = baseY + i, rx = tx + halfAt(i);
    v.clear(rx, y, tz); v.clear(rx, y + 1, tz);
    v.set(rx - 1, y, tz, glow, "emissive"); v.set(rx - 1, y + 1, tz, glow, "emissive");
  })();
  (function () {
    const i = 8, y = baseY + i, lx = tx - halfAt(i);
    v.clear(lx, y, tz); v.clear(lx, y + 1, tz);
    v.set(lx + 1, y, tz, glow, "emissive"); v.set(lx + 1, y + 1, tz, glow, "emissive");
  })();

  // ---------- conical shingled roof ----------
  const roofY0 = topBaseY + 1, roofH = 9;
  for (let i = 0; i <= roofH; i++) {
    const y = roofY0 + i;
    const r = Math.max(0, Math.round((roofH - i) / roofH * (halfAt(H) + 2)));
    for (let x = tx - r; x <= tx + r; x++)
      for (let z = tz - r; z <= tz + r; z++) {
        const d = Math.sqrt((x - tx) * (x - tx) + (z - tz) * (z - tz));
        if (d <= r + 0.3) v.set(x, y, z, pick(shingle, x, y, z));
      }
  }
  v.line(tx, roofY0 + roofH, tz, tx, roofY0 + roofH + 3, tz, "#4a2f18");
  v.sphere(tx, roofY0 + roofH + 4, tz, 1, "#d4af37", "metal");

  // ---------- hub & four angled lattice sails ----------
  const hubY = baseY + 16;
  const hubZ = tz + halfAt(16) + 6;
  v.line(tx, hubY, tz + halfAt(16), tx, hubY, hubZ, "#4a2f18");
  v.sphere(tx, hubY, hubZ, 1, "#5a3a1e");
  function sail(nx, ny) {
    const len = Math.sqrt(nx * nx + ny * ny); nx /= len; ny /= len;
    const L = 16, W = 2, px = -ny, py = nx;
    for (let t = 2; t <= L; t++) {
      for (let w = -W; w <= W; w++) {
        const sx = tx + Math.round(nx * t + px * w);
        const sy = hubY + Math.round(ny * t + py * w);
        let col;
        if (t === L || Math.abs(w) === W) col = pick(wood, sx, sy, w);
        else if (t % 3 === 0 || w === 0) col = pick(wood, sx, sy, t);
        else col = canvasC;
        v.set(sx, sy, hubZ, col);
      }
    }
  }
  sail(1, 1); sail(-1, 1); sail(1, -1); sail(-1, -1);

  // ---------- foliage: trees ----------
  function tree(bx, bz, scale) {
    const gy = topY(bx, bz);
    if (gy === null) return;
    const th = Math.round((6 + hash(bx, bz, 1) * 3) * scale);
    for (let y = gy + 1; y <= gy + th; y++) v.set(bx, y, bz, pick(wood, bx, y, bz));
    const cy = gy + th + Math.round(2 * scale);
    const r = Math.round((4 + hash(bx, bz, 2) * 2) * scale);
    for (let x = -r; x <= r; x++)
      for (let y = -r; y <= r; y++)
        for (let z = -r; z <= r; z++) {
          if (x * x + y * y + z * z <= r * r) {
            v.set(bx + x, cy + y, bz + z, hash(bx + x, cy + y, bz + z) > 0.8 ? "#3f7a22" : pick(grasses, bx + x, cy + y, bz + z));
          }
        }
  }
  tree(-15, 9, 1);
  tree(-10, -16, 0.7);

  // ---------- shrubs & rocks ----------
  function shrub(bx, bz) {
    const gy = topY(bx, bz); if (gy === null) return;
    const r = 1 + Math.floor(hash(bx, bz, 7) * 2);
    for (let x = -r; x <= r; x++)
      for (let y = 0; y <= r; y++)
        for (let z = -r; z <= r; z++)
          if (x * x + y * y + z * z <= r * r + 1)
            v.set(bx + x, gy + 1 + y, bz + z, pick(grasses, bx + x, gy + y, bz + z));
  }
  function rockStack(bx, bz) {
    const gy = topY(bx, bz); if (gy === null) return;
    const r = 1 + Math.floor(hash(bx, bz, 9) * 2);
    for (let x = -r; x <= r; x++)
      for (let y = 0; y <= r; y++)
        for (let z = -r; z <= r; z++)
          if (x * x + y * y + z * z <= r * r)
            v.set(bx + x, gy + y, bz + z, pick(rocks, bx + x, gy + y, bz + z));
  }
  shrub(12, 14); shrub(-4, 18); shrub(20, -2); shrub(-18, 0);
  rockStack(26, 10); rockStack(-20, 2); rockStack(8, 20); rockStack(24, -8);

  // ---------- cobblestone path to door ----------
  for (let z = 2; z <= 26; z++) {
    for (let dx = -1; dx <= 1; dx++) {
      const x = tx + dx;
      const ty = topY(x, z);
      if (ty !== null) v.set(x, ty, z, pick(cobbles, x, 0, z));
    }
  }

  // ---------- spring pool, stream & waterfall ----------
  for (let x = -3; x <= 3; x++)
    for (let z = -3; z <= 3; z++)
      if (x * x + z * z <= 10) {
        const px = 18 + x, pz = 6 + z, ty = topY(px, pz);
        if (ty !== null) v.set(px, ty, pz, water, "glass");
      }
  for (let x = 20; x <= 32; x++)
    for (let z = 5; z <= 7; z++) {
      if (Math.abs(z - 6) > (x < 23 ? 2 : 0)) continue;
      const ty = topY(x, z);
      if (ty !== null) v.set(x, ty, z, water, "glass");
    }
  v.set(32, 0, 6, foam, "glass"); v.set(32, 0, 5, foam, "glass"); v.set(32, 0, 7, foam, "glass");
  for (let y = 0; y >= -20; y--) {
    const prog = (-y) / 20;
    const fx = 33 + Math.round(prog * 5);
    const wob = Math.round((vnoise(y * 0.5, 2) - 0.5) * 2);
    const width = 1 + Math.round(prog);
    for (let w = -width; w <= width; w++) {
      v.set(fx + w, y, 6 + wob, (y > -3 && hash(y, w, 5) > 0.4) ? foam : water, "glass");
    }
  }
  for (let w = -2; w <= 2; w++)
    for (let d = -1; d <= 1; d++)
      v.set(38 + w, -20, 6 + d, foam, "glass");
}
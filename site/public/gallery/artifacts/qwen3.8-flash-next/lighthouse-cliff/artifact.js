function build(v) {
  /* ================= helpers ================= */
  const cl = (lo, hi, x) => (x < lo ? lo : x > hi ? hi : x);
  const lp = (a, b, t) => a + (b - a) * t;
  const sm = (e0, e1, x) => { const t = cl(0, 1, (x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };
  const sgn = n => (n < 0 ? -1 : 1);
  const H = (x, y, z) => {
    let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(z | 0, 1274126177);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    n = Math.imul(n ^ (n >>> 11), 15731);
    return ((n ^ (n >>> 15)) >>> 0) / 4294967295;
  };
  const N2 = (x, z, s) => {
    const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi;
    const u = fx * fx * (3 - 2 * fx), w = fz * fz * (3 - 2 * fz);
    return lp(lp(H(xi, s, zi), H(xi + 1, s, zi), u), lp(H(xi, s, zi + 1), H(xi + 1, s, zi + 1), u), w);
  };
  const fbm = (x, z, o, s) => {
    let r = 0, a = 0.5, f = 1, t = 0;
    for (let i = 0; i < o; i++) { r += a * N2(x * f, z * f, s + i * 13); t += a; a *= 0.5; f *= 2; }
    return r / t;
  };
  const pick = (a, r) => a[cl(0, a.length - 1, (r * a.length) | 0)];
  const disc = (cx, cy, cz, r, fn) => {
    for (let x = -r; x <= r; x++) for (let z = -r; z <= r; z++) {
      const d = Math.hypot(x, z);
      if (d <= r + 0.35) fn(cx + x, cy, cz + z, d);
    }
  };
  const ringPts = (cx, cz, r) => {
    const o = [];
    for (let x = -r - 1; x <= r + 1; x++) for (let z = -r - 1; z <= r + 1; z++) {
      const d = Math.hypot(x, z);
      if (d <= r + 0.34 && d >= r - 0.34) o.push([cx + x, cz + z]);
    }
    return o;
  };

  /* ================= palettes ================= */
  const WET = ["#252730", "#2e303a", "#202229"];
  const BAS = ["#3b3c46", "#44454f", "#343540", "#4a4b56"];
  const BSD = ["#2b2c33", "#33343c"];
  const STN = ["#6c6659", "#787163", "#605b51", "#80796b"];
  const STD = ["#565147", "#4c4840"];
  const WRM = ["#8b806c", "#978d78", "#a3977d", "#7f7562"];
  const WRD = ["#736955", "#6a604d"];
  const ERT = ["#6c5339", "#785a3f", "#5f4831"];
  const GRS = ["#4d7b34", "#58883b", "#446f2c", "#609242", "#527f36"];
  const FOM = ["#eaf6f3", "#f4fbf9", "#dbebee"];
  const WOD = ["#6d4c30", "#5e4228", "#7b5839", "#66482c"];
  const SLT = ["#4b515c", "#575d68", "#414651", "#535964"];
  const CST = ["#90877a", "#9b9285", "#867d70", "#a49b8d"];
  const TMB = ["#4a3426", "#3f2c20", "#54402e"];
  const DEE = ["#0a2c40", "#0c3349", "#092839"];
  const MID = ["#10506a", "#145871", "#0e4560"];
  const SHL = ["#187084", "#1d7d90", "#156a7e"];
  const SRF = ["#208c9d", "#279cac", "#1c8191"];

  /* ================= offshore rocks / sea stacks ================= */
  const BLD = [
    { cx: -36, cz: -16, r: 6, h: 20, s: 7 },
    { cx: 34, cz: -24, r: 4, h: 13, s: 9 },
    { cx: -24, cz: 25, r: 4, h: 11, s: 11 },
    { cx: 19, cz: 31, r: 3, h: 6, s: 13 },
    { cx: 24, cz: 16, r: 2, h: 4, s: 17 },
    { cx: -14, cz: -26, r: 5, h: 13, s: 19 },
    { cx: -43, cz: 8, r: 3, h: 9, s: 23 }
  ];
  function boulderTop(x, z) {
    for (const b of BLD) {
      const d = Math.hypot(x - b.cx, z - b.cz) / b.r;
      if (d <= 1) {
        const h = 1 + b.h * Math.pow(1 - d, 0.7) + (fbm(x * 0.22, z * 0.22, 3, b.s) - 0.5) * b.h * 0.4;
        return Math.max(1, Math.round(h));
      }
    }
    return undefined;
  }

  /* ================= cliff height field ================= */
  const PADS = [
    { cx: -13, cz: 5, rx: 9, rz: 7, h: 32 },   // cottage
    { cx: 0, cz: 0, rx: 11, rz: 11, h: 32 },   // lighthouse knoll
    { cx: -17, cz: -3, rx: 4, rz: 3.5, h: 32 } // shed
  ];
  function computeTop(x, z) {
    const b = boulderTop(x, z);
    if (b !== undefined) return b;
    const pd = Math.hypot((x + 3) / 15, (z - 2) / 11);
    const e = pd - 1 + (fbm(x * 0.09, z * 0.09, 4, 5) - 0.5) * 0.18;
    const ang = Math.atan2(z - 2, x + 3);
    const skirt = 0.60 + 0.28 * Math.cos(ang + 0.5) + 0.20 * Math.sin(2 * ang + 1.4) + 0.10 * Math.cos(3 * ang);
    if (e >= skirt) return undefined;
    const s = 1 - e / skirt;
    let h = 2 + 30 * Math.pow(s, 0.42);
    h += (fbm(x * 0.16, z * 0.16, 3, 11) - 0.5) * 8 * sm(0.02, 0.30, s) * (1 - sm(0.55, 0.92, s));
    h += (fbm(x * 0.24, z * 0.24, 2, 23) - 0.5) * 1.4 * sm(0.95, 0.5, s);
    const cr = H(x, 7, z);
    if (cr > 0.958 && s < 0.5) h += 3 + 8 * cr;          // pinnacles
    if (cr < 0.014 && s > 0.15 && s < 0.62) h -= 3 + 6 * cr; // alcoves
    for (const p of PADS) {
      const d = Math.max(Math.abs((x - p.cx) / p.rx), Math.abs((z - p.cz) / p.rz));
      if (d < 1.7) h = lp(h, p.h, 1 - sm(0.8, 1.7, d));
    }
    if (h < 0.6) return undefined;
    return Math.round(h);
  }
  const cache = new Map();
  function top(x, z) {
    const k = (x + 200) * 500 + (z + 200);
    let t = cache.get(k);
    if (t === undefined) { t = computeTop(x, z); if (t === undefined) t = -999; cache.set(k, t); }
    return t === -999 ? undefined : t;
  }

  function fillColumn(x, z, h, ch) {
    for (let y = -6; y <= h; y++) {
      let c;
      if (y <= 1) c = pick(WET, H(x, y, z) * 0.6 + ch * 0.4);
      else if (y <= 10) c = (((y + ((ch * 5) | 0)) % 7) === 0) ? pick(BSD, ch) : pick(BAS, H(x, (y / 2) | 0, z));
      else if (y <= 20) c = (((y + ((ch * 3) | 0)) % 6) === 0) ? pick(STD, ch) : pick(STN, H(x, (y / 3) | 0, z));
      else if (y <= 27) c = (((y + ((ch * 4) | 0)) % 7) === 0) ? pick(WRD, ch) : pick(WRM, H(x, (y / 2) | 0, z));
      else c = pick(ERT, ch);
      if (y > 1 && y <= 3 && H(x, y, z) > 0.75) c = pick(BSD, ch); // damp tide-line band
      v.set(x, y, z, c, "matte");
    }
  }

  /* ================= build cliff ================= */
  const cols = [];
  for (let x = -50; x <= 44; x++) {
    for (let z = -40; z <= 42; z++) {
      const h = top(x, z);
      if (h === undefined) continue;
      cols.push(x, z, h);
      fillColumn(x, z, h, H(x, 0, z));
    }
  }

  /* grass, tufts, flowers, shrubs */
  for (let i = 0; i < cols.length; i += 3) {
    const x = cols[i], z = cols[i + 1], h = cols[i + 2];
    let lo = h;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const t2 = top(x + dx, z + dz);
      if (t2 !== undefined) lo = Math.min(lo, t2);
    }
    const slope = h - lo;
    if (h >= 4 && slope <= 3 && H(x, 12, z) > 0.12) {
      v.set(x, h, z, pick(GRS, H(x, 13, z)), "matte");
      if (slope <= 1 && H(x, 15, z) > 0.935) {
        const th = 2 + ((H(x, 16, z) * 3) | 0);
        for (let k = 1; k <= th; k++) v.set(x, h + k, z, k === th ? "#7fae4e" : pick(GRS, H(x, 17, z)), "matte");
      } else if (H(x, 18, z) > 0.985) {
        v.set(x, h + 1, z, pick(["#e7e1d6", "#d84f48", "#e9c64d"], H(x, 19, z)), "matte");
      } else if (H(x, 20, z) > 0.99 && slope <= 2) {
        disc(x, h + 1, z, 1, (ax, ay, az) => v.set(ax, ay, az, pick(["#3d6328", "#456e2c"], H(ax, az, 21)), "matte"));
      }
    }
  }

  /* ================= ocean ================= */
  const R1 = 46, R2 = 58;
  for (let x = -60; x <= 60; x++) {
    for (let z = -60; z <= 60; z++) {
      const rr = Math.hypot(x, z);
      if (rr > R2) continue;
      const t = (Math.abs(x) < 48 && Math.abs(z) < 46) ? top(x, z) : undefined;
      const y0 = rr < R1 ? -6 : -2;
      for (let y = y0; y <= 0; y++) {
        if (t !== undefined && y <= t) continue;
        let c;
        if (rr >= R1) c = y <= -1 ? pick(["#1b6274", "#215f72"], H(x, y, z)) : pick(["#24808f", "#2a8a96"], H(x, y, z));
        else if (y <= -5) c = pick(DEE, H(x, y, z));
        else if (y <= -3) c = pick(DEE, H(x, y, z));
        else if (y <= -2) c = pick(MID, H(x, y, z));
        else if (y <= -1) c = pick(SHL, H(x, y, z));
        else c = pick(SRF, H(x, y, z));
        v.set(x, y, z, c, "glass");
      }
    }
  }
  /* swells + whitecaps in open water */
  for (let x = -R1; x <= R1; x++) {
    for (let z = -R1; z <= R1; z++) {
      const rr = Math.hypot(x, z);
      if (rr > R1) continue;
      if (top(x, z) !== undefined) continue;
      const sw = fbm(x * 0.11 + 4, z * 0.11 - 2, 3, 41) + 0.10 * Math.sin(x * 0.32 + z * 0.19);
      if (sw > 0.60 && H(x, 31, z) > 0.16) {
        v.set(x, 1, z, pick(["#33aebb", "#2f9fb0", "#3bbcc6"], H(x, 32, z)), "glass");
        if (H(x, 33, z) > 0.88) v.set(x, 1, z, pick(FOM, H(x, 34, z)), "matte");
      }
    }
  }
  /* foam cresting against the rocks */
  function nearRock(x, z) {
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
      if (Math.abs(x + dx) < 48 && Math.abs(z + dz) < 46 && top(x + dx, z + dz) !== undefined) return true;
    }
    return false;
  }
  for (let x = -52; x <= 52; x++) {
    for (let z = -52; z <= 52; z++) {
      if (Math.hypot(x, z) > R1) continue;
      if (top(x, z) !== undefined) continue;
      if (!nearRock(x, z)) continue;
      v.set(x, 0, z, pick(["#5cbfc9", "#49b3c1", "#6ccbd3"], H(x, 35, z)), "glass");
      if (H(x, 36, z) > 0.30) v.set(x, 1, z, pick(FOM, H(x, 37, z)), "matte");
      if (H(x, 38, z) > 0.90) v.set(x, 2, z, "#f2fbf9", "matte");
      if (H(x, 39, z) > 0.98) v.set(x, 3, z, "#e7f4f2", "matte");
    }
  }

  /* ================= lighthouse ================= */
  const TX = 0, TZ = 0, TY0 = 33, TY1 = 78;
  const tR = y => Math.max(5, Math.round(8 - 2.45 * ((y - TY0) / (TY1 - TY0))));
  const INW = [[0, -1], [-1, 0], [0, 1], [1, 0]];

  /* masonry terrace under the tower */
  for (let y = 29; y <= 32; y++) {
    const rr = y === 32 ? 10 : 11;
    disc(TX, y, TZ, rr, (x, yy, z, d) => {
      let c = pick(["#7b7265", "#867d70", "#716a5e"], H(x, yy, z));
      if (y === 32 && d >= rr - 1) c = pick(["#9a9180", "#a49b89"], H(x, yy, z));
      if (y === 29 && d >= rr - 1) c = pick(["#5f5b52", "#6a655b"], H(x, yy, z));
      v.set(x, yy, z, c, "matte");
    });
  }

  /* striped tower body with dark interior core */
  for (let y = TY0; y <= TY1; y++) {
    const r = tR(y);
    const white = Math.floor((y - TY0) / 4) % 2 === 0;
    const course = (y <= TY0 + 1 || y >= TY1 - 1);
    const inner = (r - 1.5) * (r - 1.5);
    disc(TX, y, TZ, r, (x, yy, z, d) => {
      let c;
      if (d * d >= inner) {
        if (course) c = pick(["#8b8375", "#958c7e", "#7f7769"], H(x, yy, z));
        else if (white) c = pick(["#f4eee3", "#e9e3d6", "#faf5ec"], H(x, yy, z));
        else c = pick(["#c8412f", "#b8362a", "#d14e39"], H(x, yy, z));
      } else c = pick(["#25211b", "#1c1914"], H(x, yy, z));
      v.set(x, yy, z, c, "matte");
    });
    if (y === 52 || y === 64) disc(TX, y, TZ, r, (x, yy, z, d) => {
      if (d >= r - 1) v.set(x, yy, z, pick(["#b8923f", "#c7a44f"], H(x, yy, z)), "metal");
    });
  }

  /* recessed doorway (front) */
  for (let y = TY0; y <= TY0 + 5; y++) {
    const w = y <= TY0 + 2 ? 2 : (y === TY0 + 3 ? 1 : 0);
    const r = tR(y);
    for (let a = -w; a <= w; a++) {
      const s = Math.round(Math.sqrt(Math.max(0, r * r - a * a)));
      for (let d = 0; d <= 2; d++) v.clear(TX + a, y, TZ + s - d);
      v.set(TX + a, y, TZ + s - 3, pick(["#3d2a1a", "#47301f"], H(a, y, 3)), "matte");
      if (y === TY0 + 5) v.set(TX + a, y, TZ + s, pick(["#8f8577", "#98907f"], H(a, y, 4)), "matte");
    }
  }
  /* lintel + plaque */
  for (let a = -3; a <= 3; a++) {
    const y = TY0 + 6, r = tR(y), s = Math.round(Math.sqrt(Math.max(0, r * r - a * a)));
    v.set(TX + a, y, TZ + s, pick(["#8f8577", "#98907f", "#7f7668"], H(a, y, 5)), "matte");
  }
  v.set(TX, TY0 + 6, TZ + tR(TY0 + 6), "#b8923f", "metal");

  /* windows on every face */
  const surf = (y, a, dir) => {
    const r = tR(y), s = Math.round(Math.sqrt(Math.max(0, r * r - a * a)));
    if (dir === 0) return [TX + a, y, TZ + s];
    if (dir === 1) return [TX + s, y, TZ + a];
    if (dir === 2) return [TX - a, y, TZ - s];
    return [TX - s, y, TZ - a];
  };
  function towerWin(cy, dir, w, hh) {
    for (let dy = -1; dy <= hh; dy++) {
      for (let a = -w - 1; a <= w + 1; a++) {
        const p = surf(cy + dy, a, dir);
        if (dy === -1 || dy === hh) { v.set(p[0], p[1], p[2], pick(["#8f8577", "#837a6c", "#98907f"], H(p[0], p[1], p[2])), "matte"); continue; }
        if (Math.abs(a) > w) continue;
        v.clear(p[0], p[1], p[2]);
        const iv = INW[dir];
        v.set(p[0] + iv[0], p[1], p[2] + iv[1], pick(["#a6d3e6", "#b6dff0", "#95c8de"], H(p[0], p[1], p[2])), "glass");
      }
    }
  }
  towerWin(46, 0, 1, 3); towerWin(56, 0, 1, 3); towerWin(66, 0, 1, 3);
  towerWin(51, 1, 1, 3); towerWin(63, 1, 1, 3);
  towerWin(49, 2, 1, 3); towerWin(61, 2, 1, 3); towerWin(71, 2, 1, 3);
  towerWin(54, 3, 1, 3); towerWin(68, 3, 1, 3);

  /* service door onto the gallery (rear) */
  for (let y = 74; y <= 78; y++) {
    const r = tR(y);
    for (let a = -1; a <= 1; a++) {
      const s = Math.round(Math.sqrt(Math.max(0, r * r - a * a)));
      v.clear(TX - a, y, TZ - s);
      v.set(TX - a, y, TZ - s + 1, pick(["#3d2a1a", "#47301f"], H(a, y, 6)), "matte");
    }
  }

  /* corbels, gallery deck, railing */
  for (let a = 0; a < 16; a++) {
    const ang = a * Math.PI / 8;
    v.set(TX + Math.round(7 * Math.cos(ang)), 78, TZ + Math.round(7 * Math.sin(ang)), pick(["#8b8375", "#7f7769"], H(a, 78, 0)), "matte");
  }
  disc(0, 79, 0, 7, (x, y, z) => v.set(x, y, z, pick(["#8b8375", "#948c7e", "#7f7769"], H(x, y, z)), "matte"));
  disc(0, 80, 0, 9, (x, y, z, d) => {
    if (d >= 8) v.set(x, y, z, pick(["#3c424a", "#454b54"], H(x, y, z)), "metal");
    else v.set(x, y, z, pick(WOD, H(x, y, z)), "matte");
  });
  const gal = ringPts(0, 0, 9);
  gal.forEach((p, i) => {
    if (i % 2 === 0) { v.set(p[0], 81, p[1], "#343a42", "metal"); v.set(p[0], 82, p[1], "#343a42", "metal"); }
    v.set(p[0], 83, p[1], pick(["#b8923f", "#c6a44f"], H(p[0], 83, p[1])), "metal");
  });
  /* gallery lamp hooks */
  for (let a = 0; a < 8; a++) {
    const ang = a * Math.PI / 4 + 0.2, X = Math.round(9.5 * Math.cos(ang)), Z = Math.round(9.5 * Math.sin(ang));
    v.set(X, 84, Z, "#2f353c", "metal");
    v.set(X, 83, Z, "#ffe0a0", "emissive");
  }

  /* lantern room */
  disc(0, 81, 0, 5, (x, y, z) => v.set(x, y, z, pick(["#2f353c", "#363c44"], H(x, y, z)), "metal"));
  for (let y = 82; y <= 86; y++) {
    ringPts(0, 0, 5).forEach((p, i) => {
      if ((p[0] + 3 * p[1]) % 3 === 0) v.set(p[0], y, p[1], "#2f353c", "metal");
      else v.set(p[0], y, p[1], pick(["#a9d8ea", "#bce2f0", "#98cfe2"], H(p[0], y, p[1])), "glass");
    });
  }
  disc(0, 87, 0, 6, (x, y, z) => v.set(x, y, z, pick(["#333a42", "#3a4149"], H(x, y, z)), "metal"));
  /* beacon */
  v.cylinder(0, 81, 0, 2, 1, "#b8923f", "metal");
  v.sphere(0, 84, 0, 2, "#fff7dc", "emissive");
  v.set(0, 84, 0, "#fffbf0", "emissive");
  for (let a = 0; a < 8; a++) {
    const ang = a * Math.PI / 4;
    v.set(Math.round(4 * Math.cos(ang)), 84, Math.round(4 * Math.sin(ang)), pick(["#ffe9b0", "#fff2c8"], H(a, 84, 0)), "emissive");
  }
  /* iron cap + finial */
  const cap = [[88, 5, "#2c333b"], [89, 4, "#2c333b"], [90, 3, "#252b32"], [91, 2, "#252b32"], [92, 1, "#1f242a"]];
  for (const [y, r, c] of cap) disc(0, y, 0, r, (x, yy, z) => v.set(x, yy, z, c, "metal"));
  v.cylinder(0, 93, 0, 1, 2, "#b8923f", "metal");
  v.line(0, 95, 0, 0, 102, 0, "#b8923f", "metal");
  v.line(-3, 100, 0, 3, 100, 0, "#b8923f", "metal");
  v.set(3, 101, 0, "#b8923f", "metal");

  /* ================= keeper's cottage ================= */
  const CX0 = -17, CX1 = -9, CZ0 = 1, CZ1 = 9;
  v.box(CX0 - 1, 29, CZ0 - 1, CX1 + 1, 32, CZ1 + 1, "#7b7265", "matte");
  for (let y = 33; y <= 39; y++) {
    for (let x = CX0; x <= CX1; x++) for (let z = CZ0; z <= CZ1; z++) {
      if (x === CX0 || x === CX1 || z === CZ0 || z === CZ1) {
        const c = (((y + x) % 5) === 0) ? "#7f7768" : pick(CST, H(x, y, z));
        v.set(x, y, z, c, "matte");
      }
    }
  }
  /* timber frame */
  for (const [x, z] of [[CX0, CZ0], [CX0, CZ1], [CX1, CZ0], [CX1, CZ1]])
    for (let y = 33; y <= 39; y++) v.set(x, y, z, pick(TMB, H(x, y, z)), "matte");
  for (let x = CX0; x <= CX1; x++) { v.set(x, 39, CZ1, "#4a3426", "matte"); v.set(x, 33, CZ1, "#4a3426", "matte"); }
  for (let z = CZ0; z <= CZ1; z++) { v.set(CX1, 39, z, "#4a3426", "matte"); v.set(CX0, 39, z, "#4a3426", "matte"); }
  for (let z = CZ0 + 1; z < CZ1; z++) v.set(CX1, 36, z, "#4a3426", "matte");
  for (let i = 0; i <= 6; i++) v.set(CX0 + i, 34 + i, CZ1, "#4a3426", "matte");
  v.line(CX0, 36, CZ1, CX0 + 4, 39, CZ1, "#4a3426", "matte");

  /* roof (ridge along x) */
  const roofTop = z => 40 + (5 - Math.abs(z - 5));
  for (let x = CX0 - 1; x <= CX1 + 1; x++) for (let z = CZ0 - 1; z <= CZ1 + 1; z++) {
    const rt = roofTop(z);
    for (let y = 38; y <= rt; y++) v.set(x, y, z, pick(SLT, H(x, y, z)), "matte");
  }
  v.line(CX0 - 1, 45, 5, CX1 + 1, 45, 5, "#3a3f47", "matte");
  /* gable ends */
  for (const xe of [CX0, CX1]) for (let z = CZ0; z <= CZ1; z++) {
    const rt = roofTop(z);
    for (let y = 40; y <= rt - 1; y++) v.set(xe, y, z, pick(CST, H(xe, y, z)), "matte");
  }
  /* chimney */
  v.box(-12, 40, 7, -11, 49, 8, "#8a8073", "matte");
  v.box(-12, 50, 7, -11, 50, 8, "#3b3b40", "matte");
  v.set(-10, 52, 7, "#c9c9c9", "glass");
  v.set(-9, 54, 6, "#c9c9c9", "glass");
  v.set(-8, 56, 6, "#d2d2d2", "glass");

  /* cottage door + windows + porch */
  for (let y = 33; y <= 36; y++) for (let a = -16; a <= -15; a++) {
    v.clear(a, y, CZ1);
    v.set(a, y, CZ1 - 1, pick(["#3d2a1a", "#47301f"], H(a, y, 7)), "matte");
  }
  for (let a = -17; a <= -14; a++) v.set(a, 37, CZ1, "#8f8577", "matte");
  v.box(-17, 32, 10, -14, 32, 10, "#9a9180", "matte");
  for (const [wx, wy] of [[[-13, -12], 36], [[-13, -12], 37], [[-10, -9], 36], [[-10, -9], 37]]) {
    for (let x = wx[0]; x <= wx[1]; x++) v.set(x, wy, CZ1, pick(["#ffd28f", "#ffdd9e"], H(x, wy, 8)), "emissive");
  }
  for (let x = -14; x <= -11; x++) { v.set(x, 35, CZ1, "#3b2a1c", "matte"); v.set(x, 38, CZ1, "#3b2a1c", "matte"); }
  v.set(-14, 36, CZ1, "#3b2a1c", "matte"); v.set(-11, 36, CZ1, "#3b2a1c", "matte");
  v.set(-12, 42, CX1, pick(["#ffd28f", "#ffdd9e"], H(1, 42, 9)), "emissive");
  v.set(-12, 43, CX1, "#3b2a1c", "matte");
  for (let x = -17; x <= -14; x++) v.set(x, 37, 11, "#5e4228", "matte");
  for (let y = 33; y <= 37; y++) { v.set(-17, y, 11, "#4a3426", "matte"); v.set(-14, y, 11, "#4a3426", "matte"); }

  /* wood / oil shed */
  v.box(-20, 30, -6, -15, 32, -1, "#7b7265", "matte");
  for (let y = 33; y <= 36; y++) for (let x = -20; x <= -16; x++) for (let z = -5; z <= -2; z++) {
    if (x === -20 || x === -16 || z === -5 || z === -2) v.set(x, y, z, pick(["#5e4228", "#6d4c30", "#543a24"], H(x, y, z)), "matte");
  }
  for (let x = -21; x <= -15; x++) for (let z = -6; z <= -1; z++) {
    const rt = 37 - Math.round(Math.abs(z + 3.5) * 1.6);
    for (let y = 35; y <= rt; y++) v.set(x, y, z, pick(["#4a3426", "#54402e"], H(x, y, z)), "matte");
  }
  for (let y = 33; y <= 35; y++) { v.clear(-18, y, -2); v.set(-18, y, -3, "#3d2a1a", "matte"); }
  for (let i = 0; i < 5; i++) v.box(-14, 33 + (i % 2), 3 + (i % 2), -13, 33 + (i % 2), 4 + (i % 2), pick(WOD, H(i, 33, 0)), "matte");

  /* terrace wall, garden, clothesline, path, flagpole */
  for (let x = -16; x <= 6; x++) {
    const h = top(x, 13);
    if (h === undefined || h > 31) continue;
    for (let y = h - 1; y <= h + 2; y++) v.set(x, y, 13, pick(["#8b8375", "#948c7e", "#7f7769", "#9a9180"], H(x, y, 13)), "matte");
  }
  for (let x = -5; x <= 4; x++) for (let z = 11; z <= 12; z++) {
    const h = top(x, z); if (h === undefined) continue;
    v.set(x, h, z, pick(["#5b4430", "#66492f"], H(x, h, z)), "matte");
    if ((x + z) % 2 === 0) v.set(x, h + 1, z, pick(["#5f8f3a", "#6b9d44"], H(x, h, z)), "matte");
  }
  for (let x = -8; x <= -3; x++) {
    const h = top(x, 10); if (h === undefined) continue;
    v.set(x, h, 10, pick(["#b8ae9c", "#c4bbaa"], H(x, h, 10)), "matte");
  }
  for (let y = 33; y <= 37; y++) { v.set(-8, y, 10, "#4a3426", "matte"); v.set(-3, y, 10, "#4a3426", "matte"); }
  v.line(-8, 37, 10, -3, 37, 10, "#3f2c20", "matte");
  for (const [x, c] of [[-7, "#e7e1d6"], [-6, "#dcd3c4"], [-5, "#e7e1d6"], [-4, "#c9d6d8"]]) {
    v.set(x, 35, 10, c, "matte"); v.set(x, 36, 10, c, "matte");
  }
  for (let y = 33; y <= 45; y++) v.set(12, y, -6, "#5e4228", "matte");
  for (let x = 13; x <= 16; x++) for (let y = 43; y <= 44; y++) v.set(x, y, -6, pick(["#c8412f", "#b8362a"], H(x, y, -6)), "matte");
  v.set(12, 46, -6, "#b8923f", "metal");

  function path(x0, z0, x1, z1) {
    const n = Math.max(1, Math.max(Math.abs(x1 - x0), Math.abs(z1 - z0)));
    for (let i = 0; i <= n; i++) {
      const x = Math.round(lp(x0, x1, i / n)), z = Math.round(lp(z0, z1, i / n));
      const h = top(x, z); if (h === undefined) continue;
      v.set(x, h, z, pick(["#b8ae9c", "#c4bbaa", "#aaa090"], H(x, h, z)), "matte");
      if (H(x, 24, z) > 0.86) v.set(x, h + 1, z, "#c2b9a7", "matte");
    }
  }
  path(-14, 11, -1, 9);
  path(-1, 9, 8, 12);

  /* ================= jetty, ladder, boat ================= */
  const JX0 = 9, JX1 = 14, JZ0 = 17, JZ1 = 46, JY = 2;
  for (let z = JZ0; z <= JZ1; z++) for (let x = JX0; x <= JX1; x++) {
    v.set(x, JY, z, (z % 2 === 0) ? pick(["#543a23", "#4a3320"], H(x, JY, z)) : pick(WOD, H(x, JY, z)), "matte");
  }
  const postZ = [18, 22, 26, 30, 34, 38, 42, 45];
  for (const pz of postZ) for (const px of [JX0, JX1]) {
    for (let y = -8; y <= JY - 1; y++) v.set(px, y, pz, pick(["#4f3722", "#45301e"], H(px, y, pz)), "matte");
    if (y => 0) { }
  }
  v.line(JX0, 0, 18, JX0, 0, 45, "#4f3722", "matte");
  v.line(JX1, 0, 18, JX1, 0, 45, "#4f3722", "matte");
  for (const pz of postZ) v.line(JX0, 1, pz, JX1, 1, pz, "#543a23", "matte");
  /* bollards */
  for (const bz of [21, 27, 33, 39]) for (const bx of [JX0, JX1]) {
    v.box(bx, 3, bz, bx, 4, bz, "#4f3722", "matte");
    v.set(bx, 5, bz, "#b8923f", "metal");
  }
  /* derrick crane */
  for (let y = 3; y <= 8; y++) { v.set(9, y, 23, "#5e4228", "matte"); v.set(14, y, 23, "#5e4228", "matte"); }
  v.line(9, 8, 23, 14, 8, 23, "#4f3722", "matte");
  v.set(9, 9, 23, "#3b434c", "metal"); v.set(14, 9, 23, "#3b434c", "metal");
  for (let y = 4; y <= 7; y++) v.set(11, y, 23, "#b7a274", "matte");
  v.set(11, 3, 23, "#3b434c", "metal");
  /* crates, barrel, rope coil */
  v.box(12, 3, 40, 13, 4, 41, "#6d4c30", "matte");
  v.box(12, 5, 40, 13, 5, 41, "#8a6a45", "matte");
  v.cylinder(10, 3, 44, 1, 2, "#5b4028", "matte");
  v.box(10, 4, 44, 10, 4, 44, "#3b434c", "metal");
  disc(12, 3, 44, 1, (x, y, z, d) => { if (d > 0.4) v.set(x, y, z, "#b7a274", "matte"); });
  /* end lanterns */
  for (const lx of [JX0, JX1]) {
    for (let y = 3; y <= 6; y++) v.set(lx, y, JZ1, "#4f3722", "matte");
    v.set(lx, 7, JZ1, "#3b434c", "metal");
    v.set(lx, 6, JZ1 - 1, "#ffd98f", "emissive");
  }
  v.set(11, 3, 46, "#ffe0a0", "emissive");

  /* ladder down the cliff face to the jetty */
  for (let y = 3; y <= 24; y++) {
    let zBest = null;
    for (let z = 26; z >= 2; z--) { const t = top(11, z); if (t !== undefined && t >= y) { zBest = z; break; } }
    if (zBest === null) continue;
    const zz = zBest + 1;
    if (zz >= JZ0) continue;
    v.set(10, y, zz, "#3b434c", "metal");
    v.set(11, y, zz, "#3b434c", "metal");
  }

  /* rowboat + mooring line */
  for (let x = 16; x <= 20; x++) for (let z = 34; z <= 40; z++) {
    const d = Math.hypot((x - 18) / 2.5, (z - 37) / 3.5);
    if (d > 1) continue;
    v.set(x, 1, z, "#3d2a1a", "matte");
    if (d > 0.55) v.set(x, 2, z, "#6d4c30", "matte");
    else v.set(x, 2, z, "#241a11", "matte");
  }
  v.set(18, 2, 37, "#5e4228", "matte");
  v.set(18, 2, 35, "#5e4228", "matte");
  v.line(18, 3, 34, 14, 4, 33, "#b7a274", "matte");
  v.line(20, 2, 39, 23, 4, 42, "#7b5839", "matte");

  /* marker buoys */
  v.box(-30, -3, 14, -30, 0, 14, "#5e4228", "matte");
  v.box(-30, 1, 14, -30, 2, 14, "#c8412f", "matte");
  v.set(-30, 3, 14, "#ffe0a0", "emissive");
  v.box(32, -3, -13, 32, 0, -13, "#5e4228", "matte");
  v.box(32, 1, -13, 32, 2, -13, "#e7e1d6", "matte");
  v.box(32, 3, -13, 32, 3, -13, "#c8412f", "matte");

  /* grass tufts on the sea stacks */
  for (const b of BLD) {
    for (let i = 0; i < 9; i++) {
      const x = b.cx + Math.round((H(b.cx + i, 1, b.cz) - 0.5) * b.r), z = b.cz + Math.round((H(b.cx, 2, b.cz + i) - 0.5) * b.r);
      const h = top(x, z);
      if (h === undefined || h < 5 || Math.hypot(x - b.cx, z - b.cz) > b.r * 0.5) continue;
      v.set(x, h, z, pick(GRS, H(x, h, z)), "matte");
      v.set(x, h + 1, z, "#7fae4e", "matte");
    }
  }
}
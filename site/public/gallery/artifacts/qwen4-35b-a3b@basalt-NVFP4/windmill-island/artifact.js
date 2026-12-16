function build(v) {
  const R = Math.random;
  const rr = Math.round;
  const pick = (a) => a[(R() * a.length) | 0];

  const grassCols = ["#5aa33e", "#4f9636", "#67b14b", "#54a03a", "#61ab43"];
  const dirtCols = ["#6b4a2f", "#77522f", "#5e4128"];
  const rockCols = ["#7d7a72", "#6e6b64", "#8a8578", "#605e58", "#7a6f63", "#57544e"];
  const stoneCols = ["#9a958a", "#8d887d", "#a5a093", "#827d73"];
  const waterCols = ["#4aa3dd", "#59b7e8", "#3f92cf", "#6fc4ef"];
  const woodD = "#43301e";
  const wood = "#6e4a2a";

  const angDiff = (a, b) => {
    let d = a - b;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    return d;
  };
  const edgeNoise = (a) =>
    0.9 + 0.1 * Math.sin(3 * a + 1.3) + 0.07 * Math.sin(7 * a + 2.1) + 0.05 * Math.sin(13 * a + 0.7);

  // ================= floating island top =================
  for (let x = -33; x <= 33; x++)
    for (let z = -33; z <= 33; z++) {
      const d = Math.hypot(x, z);
      const lim = 30 * edgeNoise(Math.atan2(z, x));
      if (d <= lim) {
        v.set(x, 0, z, pick(grassCols));
        v.set(x, -1, z, pick(dirtCols));
      }
    }

  // ================= rocky tapering underside =================
  const underParams = (y) => {
    const t = (-y - 2) / 18;
    return {
      r: 2.5 + 25.5 * Math.pow(1 - t, 1.35),
      cx: 2.5 * Math.sin(y * 0.4),
      cz: 2.5 * Math.cos(y * 0.33),
    };
  };
  for (let y = -2; y >= -20; y--) {
    const p = underParams(y);
    for (let x = -33; x <= 33; x++)
      for (let z = -33; z <= 33; z++) {
        const d = Math.hypot(x - p.cx, z - p.cz);
        const a = Math.atan2(z, x);
        const en = 0.88 + 0.12 * Math.sin(3 * a + y * 0.35) + 0.08 * Math.sin(7 * a - y * 0.55);
        if (d <= p.r * en) {
          let c = y >= -4 && R() < 0.45 ? pick(dirtCols) : pick(rockCols);
          if (R() < 0.07) c = "#4c473f";
          v.set(x, y, z, c);
        }
      }
  }
  // bottom tip + stalactites
  const bp = underParams(-20);
  v.sphere(rr(bp.cx), -21, rr(bp.cz), 2, "#6e6b64");
  for (const [sx, sy, sz, ey] of [[6, -12, 3, -18], [-8, -10, -6, -16], [0, -13, 6, -19]]) {
    v.line(sx, sy, sz, sx, ey, sz, "#5f5c55");
    v.sphere(sx, ey, sz, 1, "#6e6b64");
  }
  // gold flecks in the rock
  for (let i = 0; i < 8; i++) {
    const a = R() * Math.PI * 2;
    const y = -3 - ((R() * 12) | 0);
    const p = underParams(y);
    const d = p.r * 0.7;
    v.set(rr(p.cx + Math.cos(a) * d), y, rr(p.cz + Math.sin(a) * d), "#e0b34c", "metal");
  }

  // ================= hanging vines & roots =================
  const hang = (x0, y0, z0, len, col) => {
    let x = x0, z = z0;
    for (let k = 0; k < len; k++) {
      v.set(x, y0 - k, z, col);
      if (R() < 0.4) x += R() < 0.5 ? 1 : -1;
      if (R() < 0.3) z += R() < 0.5 ? 1 : -1;
    }
  };
  for (let i = 0; i < 16; i++) {
    const a = R() * Math.PI * 2;
    const y0 = -3 - ((R() * 10) | 0);
    const p = underParams(y0);
    const rad = p.r * (0.7 + 0.25 * R());
    hang(rr(p.cx + Math.cos(a) * rad), y0, rr(p.cz + Math.sin(a) * rad), 3 + ((R() * 6) | 0),
      pick(["#3e7d32", "#4f9636", "#2f6b2a"]));
  }
  for (let i = 0; i < 7; i++) {
    const a = R() * Math.PI * 2;
    const lim = 30 * edgeNoise(a);
    const x = rr(Math.cos(a) * (lim - 1)), z = rr(Math.sin(a) * (lim - 1));
    hang(x, -1, z, 3 + ((R() * 4) | 0), "#5a3d22");
    hang(x + (R() < 0.5 ? 1 : -1), -2, z, 2 + ((R() * 3) | 0), "#6b4a2f");
  }
  for (let i = 0; i < 10; i++) {
    const a = R() * Math.PI * 2;
    const lim = 30 * edgeNoise(a);
    hang(rr(Math.cos(a) * lim), 0, rr(Math.sin(a) * lim), 4 + ((R() * 5) | 0),
      pick(["#3e7d32", "#57a03c"]));
  }

  // ================= grass terraces =================
  const terrace = (tx, tz, r) => {
    for (let x = -10; x <= 10; x++)
      for (let z = -10; z <= 10; z++)
        if (Math.hypot(x, z) <= r - 0.7) v.set(tx + x, 1, tz + z, pick(grassCols));
    for (let a = 0; a < Math.PI * 2; a += 0.1) {
      const x = rr(tx + Math.cos(a) * r), z = rr(tz + Math.sin(a) * r);
      v.set(x, 1, z, pick(stoneCols));
      if (R() < 0.35) v.set(x, 2, z, pick(stoneCols));
    }
  };
  terrace(-18, -14, 7);
  terrace(8, -16, 5);

  // ================= windmill tower =================
  const TX = -4, TZ = -6;
  const towerR = (y) => 6 - (2 * (y - 1)) / 15;

  for (let y = 1; y <= 16; y++) {
    const r = towerR(y);
    for (let x = -11; x <= 3; x++)
      for (let z = -13; z <= 1; z++)
        if (Math.hypot(x - TX, z - TZ) <= r) v.set(x, y, z, pick(stoneCols));
  }
  // timber corner beams
  for (const ang of [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4])
    for (let y = 1; y <= 16; y++) {
      const r = towerR(y) + 0.2;
      v.set(rr(TX + Math.cos(ang) * r), y, rr(TZ + Math.sin(ang) * r), woodD);
    }
  // ring beams
  for (const y of [5, 10, 15]) {
    const r = towerR(y) + 0.3;
    for (let a = 0; a < Math.PI * 2; a += 0.09)
      v.set(rr(TX + Math.cos(a) * r), y, rr(TZ + Math.sin(a) * r), woodD);
  }
  // balcony
  for (let x = -11; x <= 3; x++)
    for (let z = -13; z <= 1; z++)
      if (Math.hypot(x - TX, z - TZ) <= 6.8) v.set(x, 11, z, R() < 0.5 ? "#7a5230" : "#6e4a2a");
  for (const ang of [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4])
    v.line(rr(TX + Math.cos(ang) * 4.4), 9, rr(TZ + Math.sin(ang) * 4.4),
      rr(TX + Math.cos(ang) * 6.4), 11, rr(TZ + Math.sin(ang) * 6.4), woodD);
  for (let a = 0; a < Math.PI * 2; a += 0.12)
    v.set(rr(TX + Math.cos(a) * 6.6), 12, rr(TZ + Math.sin(a) * 6.6), woodD);
  for (let a = 0; a < Math.PI * 2; a += 0.06)
    v.set(rr(TX + Math.cos(a) * 6.8), 13, rr(TZ + Math.sin(a) * 6.8), wood);

  // doorway (carved, arched, glowing)
  for (let x = TX - 1; x <= TX + 1; x++) {
    for (let y = 1; y <= 4; y++)
      for (let z = TZ + 3; z <= TZ + 7; z++) v.clear(x, y, z);
    for (let z = TZ + 3; z <= TZ + 7; z++) v.clear(x, 5, z);
  }
  for (let x = TX - 1; x <= TX + 1; x++)
    for (let y = 1; y <= 4; y++) v.set(x, y, TZ + 3, "#ffb057", "emissive");
  v.set(TX, 5, TZ + 3, "#ffb057", "emissive");
  v.line(TX - 2, 6, -1, TX + 2, 6, -1, woodD); // lintel

  // arched windows (wide sill row + narrow top = arch)
  // front
  for (let x = TX - 1; x <= TX + 1; x++)
    for (let z = TZ + 3; z <= TZ + 6; z++) v.clear(x, 9, z);
  for (let z = TZ + 3; z <= TZ + 6; z++) v.clear(TX, 10, z);
  for (let x = TX - 1; x <= TX + 1; x++) v.set(x, 9, TZ + 3, "#ffd98a", "emissive");
  v.set(TX, 10, TZ + 3, "#ffd98a", "emissive");
  // left (-x)
  for (let z = TZ - 1; z <= TZ + 1; z++)
    for (let x = TX - 6; x <= TX - 4; x++) v.clear(x, 9, z);
  for (let x = TX - 6; x <= TX - 4; x++) v.clear(x, 10, TZ);
  for (let z = TZ - 1; z <= TZ + 1; z++) v.set(TX - 4, 9, z, "#ffd98a", "emissive");
  v.set(TX - 4, 10, TZ, "#ffd98a", "emissive");
  // right (+x)
  for (let z = TZ - 1; z <= TZ + 1; z++)
    for (let x = TX + 3; x <= TX + 5; x++) v.clear(x, 12, z);
  for (let x = TX + 3; x <= TX + 5; x++) v.clear(x, 13, TZ);
  for (let z = TZ - 1; z <= TZ + 1; z++) v.set(TX + 3, 12, z, "#ffd98a", "emissive");
  v.set(TX + 3, 13, TZ, "#ffd98a", "emissive");
  // back
  for (let x = TX - 1; x <= TX + 1; x++)
    for (let z = TZ - 6; z <= TZ - 3; z++) v.clear(x, 12, z);
  for (let z = TZ - 6; z <= TZ - 3; z++) v.clear(TX, 13, z);
  for (let x = TX - 1; x <= TX + 1; x++) v.set(x, 12, TZ - 3, "#ffd98a", "emissive");
  v.set(TX, 13, TZ - 3, "#ffd98a", "emissive");

  // conical shingled roof
  for (let y = 17; y <= 26; y++) {
    const r = 7 * (1 - (y - 17) / 9.5);
    const pal = (y - 17) % 2 === 0 ? ["#7b4a2f", "#8f5836"] : ["#6d3f27", "#7b4a2f"];
    for (let x = -12; x <= 4; x++)
      for (let z = -14; z <= 2; z++)
        if (Math.hypot(x - TX, z - TZ) <= r) v.set(x, y, z, pick(pal));
  }
  for (let a = 0; a < Math.PI * 2; a += 0.08)
    v.set(rr(TX + Math.cos(a) * 7.3), 17, rr(TZ + Math.sin(a) * 7.3), woodD);
  v.sphere(TX, 27, TZ, 1, "#8f5836");
  v.line(TX, 28, TZ, TX, 29, TZ, "#c9a227", "metal");
  v.sphere(TX, 30, TZ, 1, "#e0b34c", "metal");

  // ================= hub and four sails =================
  const HX = TX, HY = 15, ZS = 3;
  v.line(HX, HY, -2, HX, HY, ZS, "#8a8f98", "metal");
  v.box(HX - 1, HY - 1, ZS - 1, HX + 1, HY + 1, ZS + 1, woodD);

  const sail = (angleDeg) => {
    const a = (angleDeg * Math.PI) / 180;
    const dx = Math.cos(a), dy = Math.sin(a), px = -dy, py = dx;
    const P = (r, s) => [rr(HX + dx * r + px * s), rr(HY + dy * r + py * s), ZS];
    const R0 = 3, R1 = 14, W = 2;
    for (let r = R0; r <= R1; r++)
      for (let s = -W; s <= W; s++) {
        const [x, y, z] = P(r, s);
        v.set(x, y, z, R() < 0.3 ? "#e2d7b8" : "#efe6cc");
      }
    const line = (p, q, c) => v.line(p[0], p[1], p[2], q[0], q[1], q[2], c);
    line(P(R0, W), P(R1, W), woodD);
    line(P(R0, -W), P(R1, -W), woodD);
    line(P(R0, 0), P(R1, 0), wood);
    for (let r = R0; r <= R1; r += 2) line(P(r, -W), P(r, W), woodD);
    line(P(R1, -W), P(R1, W), woodD);
  };
  [45, 135, 225, 315].forEach(sail);

  // ================= spring, channel and waterfall =================
  const PCx = 13, PCz = 15, PR = 4;
  const aE = Math.atan2(PCz, PCx);
  const rE = 30 * edgeNoise(aE);
  const ca = Math.cos(aE), sa = Math.sin(aE);

  for (let x = PCx - 6; x <= PCx + 6; x++)
    for (let z = PCz - 6; z <= PCz + 6; z++) {
      const d = Math.hypot(x - PCx, z - PCz);
      if (d <= PR) {
        v.clear(x, 0, z);
        v.set(x, 0, z, pick(waterCols), "glass");
      } else if (d <= PR + 1.4) {
        if (Math.abs(angDiff(Math.atan2(z - PCz, x - PCx), aE)) > 0.5)
          v.set(x, 1, z, pick(rockCols));
      }
    }
  v.sphere(PCx - 3, 1, PCz - 3, 1.5, pick(rockCols)); // springhead rocks
  v.set(PCx + 1, 1, PCz, "#3e7d32"); // lily pads
  v.set(PCx - 1, 1, PCz + 2, "#4f9636");

  const d0 = Math.hypot(PCx, PCz) - PR + 0.5;
  for (let d = d0; d <= rE + 1; d += 0.5) {
    const x = ca * d, z = sa * d;
    for (let o = -1; o <= 1; o++) {
      const xx = rr(x - sa * o), zz = rr(z + ca * o);
      v.clear(xx, 0, zz);
      v.set(xx, 0, zz, pick(waterCols), "glass");
    }
    if (R() < 0.5) {
      v.set(rr(x - sa * 2), 1, rr(z + ca * 2), pick(rockCols));
      v.set(rr(x + sa * 2), 1, rr(z - ca * 2), pick(rockCols));
    }
  }
  // foam at the lip
  for (let o = -2; o <= 2; o++) {
    const xx = rr(ca * (rE - 0.5) - sa * o), zz = rr(sa * (rE - 0.5) + ca * o);
    v.set(xx, 0, zz, "#eaf7ff", "glass");
    v.set(xx, -1, zz, "#cfeafc", "glass");
  }
  // cascading fall
  const fx = ca * (rE + 1), fz = sa * (rE + 1);
  for (let y = -1; y >= -19; y--) {
    const f = -y / 18;
    const cx = fx + ca * 2.2 * f, cz = fz + sa * 2.2 * f;
    const w = 1.3 + 1.3 * f;
    for (let dx = -3; dx <= 3; dx++)
      for (let dz = -3; dz <= 3; dz++) {
        const d = Math.hypot(dx, dz);
        if (d <= w * (0.75 + 0.45 * R())) {
          let c;
          if (R() < 0.16) c = "#eaf7ff";
          else if (d < w * 0.45) c = "#9fdcf8";
          else c = pick(waterCols);
          v.set(rr(cx + dx), y, rr(cz + dz), c, "glass");
        }
      }
  }
  // splash at the bottom
  const bx = fx + ca * 2.4, bz = fz + sa * 2.4;
  for (let i = 0; i < 50; i++) {
    const a = R() * Math.PI * 2, d = R() * 3.5;
    v.set(rr(bx + Math.cos(a) * d), -20 - ((R() * 3) | 0), rr(bz + Math.sin(a) * d),
      R() < 0.5 ? "#eaf7ff" : pick(waterCols), "glass");
  }

  // ================= cobblestone path & lanterns =================
  for (let t = 0; t <= 1; t += 0.012) {
    const x = TX + 7 * t * t + 1;
    const z = 1 + 21 * t;
    for (let o = -1; o <= 1; o++) v.set(rr(x) + o, 1, rr(z), pick(stoneCols));
  }
  const lantern = (x, z) => {
    for (let y = 1; y <= 3; y++) v.set(x, y, z, woodD);
    v.set(x, 4, z, "#ffe08a", "emissive");
    v.set(x, 5, z, woodD);
  };
  lantern(TX - 3, 4);
  lantern(TX + 3, 4);

  // barrel and crate by the door
  v.cylinder(-8, 1, 0, 1, 2, "#6e4a2a");
  for (let a = 0; a < Math.PI * 2; a += 0.5)
    v.set(rr(-8 + Math.cos(a)), 2, rr(0 + Math.sin(a)), "#5a5f66", "metal");
  v.box(0, 1, -2, 1, 2, -1, "#7a5230");

  // ================= foliage & rocks =================
  const tree = (x, z, h, leafR) => {
    v.cylinder(x, 1, z, 1, h, "#5d4024");
    const top = 1 + h;
    v.sphere(x, top + leafR - 1, z, leafR, "#3f8f34");
    v.sphere(x + leafR - 1, top, z + 1, leafR - 1, "#4da03c");
    v.sphere(x - leafR + 1, top - 1, z - 1, leafR - 1, "#357f2c");
  };
  tree(-18, 4, 6, 4);
  tree(16, -11, 4, 3);
  tree(-19, -15, 3, 2);

  for (const [bx2, bz2, br] of [[-24, 8, 2], [-8, 20, 1.5], [20, 2, 2], [24, -14, 2.5],
    [-4, -22, 2], [10, 22, 1.5], [-26, -2, 1.5], [7, -5, 1.5]])
    v.sphere(bx2, 1, bz2, br, pick(["#3e8f33", "#4a9c3a", "#357a2b"]));

  for (const [rx, rz, rk] of [[25, -8, 2], [-25, -8, 2.5], [-12, 24, 1.5], [12, -22, 2], [-2, 24, 1.5]])
    v.sphere(rx, 0, rz, rk, pick(rockCols));

  // wildflowers
  for (let i = 0; i < 30; i++) {
    const a = R() * Math.PI * 2, d = 4 + R() * 22;
    const x = rr(Math.cos(a) * d), z = rr(Math.sin(a) * d);
    if (Math.hypot(x - TX, z - TZ) < 9) continue;
    if (Math.hypot(x - PCx, z - PCz) < 7) continue;
    v.set(x, 1, z, pick(["#e35d5d", "#f2c14e", "#efe9df", "#c86bd8", "#e88f3c"]));
  }

  // ================= small companion floaters =================
  const floater = (fx2, fy, fz2, r) => {
    for (let x = -6; x <= 6; x++)
      for (let z = -6; z <= 6; z++) {
        const d = Math.hypot(x, z);
        if (d <= r) {
          v.set(fx2 + x, fy, fz2 + z, pick(grassCols));
          v.set(fx2 + x, fy - 1, fz2 + z, pick(dirtCols));
        }
      }
    const depth = Math.max(2, (r * 1.6) | 0);
    for (let k = 1; k <= depth; k++) {
      const rad = r * (1 - k / (depth + 1));
      for (let x = -6; x <= 6; x++)
        for (let z = -6; z <= 6; z++)
          if (Math.hypot(x, z) <= rad) v.set(fx2 + x, fy - 1 - k, fz2 + z, pick(rockCols));
    }
  };
  floater(40, 8, -12, 4);
  v.cylinder(40, 9, -12, 1, 2, "#5d4024");
  v.sphere(40, 12, -12, 2, "#4da03c");
  floater(-38, 2, 16, 3);
  floater(30, 22, 16, 2);
}
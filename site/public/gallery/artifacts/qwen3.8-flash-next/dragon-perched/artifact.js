function build(v) {
  const rnd = Math.random;

  const clamp = (c) => Math.max(0, Math.min(255, Math.floor(c)));
  const shade = (hex, amt) => {
    const r = (hex >> 16) & 255;
    const g = (hex >> 8) & 255;
    const b = hex & 255;
    return (clamp(r + amt) << 16) | (clamp(g + amt) << 8) | clamp(b + amt);
  };
  const vary = (hex, amt = 10) => shade(hex, Math.floor((rnd() - 0.5) * 2 * amt));

  const R = Math.round;
  const P = (x, y, z) => ({ x, y, z });
  const add3 = (a, b) => P(a.x + b.x, a.y + b.y, a.z + b.z);
  const sub3 = (a, b) => P(a.x - b.x, a.y - b.y, a.z - b.z);
  const scale3 = (a, k) => P(a.x * k, a.y * k, a.z * k);
  const len3 = (a) => Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
  const norm3 = (a) => {
    const l = len3(a);
    return l > 1e-6 ? P(a.x / l, a.y / l, a.z / l) : P(0, 0, 0);
  };
  const cross = (a, b) =>
    P(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
  const dist3 = (a, b) => len3(sub3(a, b));
  const lerpP = (a, b, t) =>
    P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t);

  const set = (x, y, z, c, m = "matte") => v.set(R(x), R(y), R(z), c, m);

  const box = (x0, y0, z0, x1, y1, z1, c, m = "matte") => {
    let X0 = x0, Y0 = y0, Z0 = z0, X1 = x1, Y1 = y1, Z1 = z1;
    if (X0 > X1) { let t = X0; X0 = X1; X1 = t; }
    if (Y0 > Y1) { let t = Y0; Y0 = Y1; Y1 = t; }
    if (Z0 > Z1) { let t = Z0; Z0 = Z1; Z1 = t; }
    v.box(R(X0), R(Y0), R(Z0), R(X1), R(Y1), R(Z1), c, m);
  };

  function basisFor(dir) {
    const L = len3(dir);
    if (L < 1e-6) return { a: P(1, 0, 0), b: P(0, 0, 1) };
    const d = scale3(dir, 1 / L);
    const up = Math.abs(d.y) > 0.9 ? P(1, 0, 0) : P(0, 1, 0);
    let a = cross(d, up);
    if (len3(a) < 0.1) a = P(1, 0, 0);
    a = norm3(a);
    const b = norm3(cross(d, a));
    return { a, b };
  }

  function addDisc(center, basis, r, color, mat = "matte") {
    const rr = Math.max(0.75, r);
    const lim = Math.ceil(rr);
    const rr2 = rr * rr + rr * 0.65 + 0.2;
    const a = basis.a, b = basis.b;
    for (let i = -lim; i <= lim; i++) {
      for (let j = -lim; j <= lim; j++) {
        if (i * i + j * j <= rr2) {
          set(
            center.x + a.x * i + b.x * j,
            center.y + a.y * i + b.y * j,
            center.z + a.z * i + b.z * j,
            vary(color, 12),
            mat
          );
        }
      }
    }
  }

  function tube(points, radii, color, mat = "matte", ridgeColor = null, ridgeMode = "up") {
    if (points.length < 2) return;
    for (let i = 0; i < points.length - 1; i++) {
      const p = points[i], q = points[i + 1];
      const dir = sub3(q, p);
      const L = len3(dir);

      if (L < 0.01) {
        const rad = Array.isArray(radii) ? radii[i] : radii;
        const basis = basisFor(P(1, 0, 0));
        addDisc(p, basis, Math.max(0.75, rad), color, mat);
        continue;
      }

      const basis = basisFor(dir);
      const steps = Math.max(2, Math.ceil(L * 1.3));
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const c = lerpP(p, q, t);
        const rA = Array.isArray(radii) ? radii[i] : radii;
        const rB = Array.isArray(radii) ? radii[i + 1] : radii;
        const rad = Math.max(0.75, rA + (rB - rA) * t);

        addDisc(c, basis, rad, color, mat);

        if (ridgeColor) {
          if (ridgeMode === "up") {
            const y = c.y + rad + 1.1;
            set(c.x, y, c.z, vary(ridgeColor, 14), "matte");
            if (s % 2 === 0) set(c.x + 1, y, c.z, vary(ridgeColor, 14), "matte");
            else set(c.x, y, c.z + 1, vary(ridgeColor, 14), "matte");
          } else if (ridgeMode === "out") {
            const hr = Math.hypot(c.x, c.z) || 1;
            const ux = c.x / hr;
            const uz = c.z / hr;
            const ox = c.x + ux * (rad + 0.5);
            const oz = c.z + uz * (rad + 0.5);
            set(ox, c.y + 0.5, oz, vary(ridgeColor, 14), "matte");
            set(ox, c.y - 0.5, oz, vary(ridgeColor, 14), "matte");
          }
        }
      }
    }
  }

  function ellipsoid(cx, cy, cz, rx, ry, rz, color, mat = "matte", hollow = false, minY = null, maxY = null) {
    const X = Math.ceil(Math.abs(rx));
    const Y = Math.ceil(Math.abs(ry));
    const Z = Math.ceil(Math.abs(rz));
    const sx = Math.abs(rx) || 1;
    const sy = Math.abs(ry) || 1;
    const sz = Math.abs(rz) || 1;

    for (let x = R(cx) - X; x <= R(cx) + X; x++) {
      for (let y = R(cy) - Y; y <= R(cy) + Y; y++) {
        if (minY !== null && y < minY) continue;
        if (maxY !== null && y > maxY) continue;
        for (let z = R(cz) - Z; z <= R(cz) + Z; z++) {
          const dx = (x - cx) / sx;
          const dy = (y - cy) / sy;
          const dz = (z - cz) / sz;
          const d2 = dx * dx + dy * dy + dz * dz;
          if (d2 > 1) continue;
          if (hollow && d2 < 0.55) continue;
          set(x, y, z, vary(color, 10), mat);
        }
      }
    }
  }

  function normalOffset(a0, a1, b0) {
    const n = cross(sub3(a1, a0), sub3(b0, a0));
    const l = len3(n);
    if (l < 0.1) return P(0, 1, 0);
    const ax = Math.abs(n.x / l);
    const ay = Math.abs(n.y / l);
    const az = Math.abs(n.z / l);
    if (ax >= ay && ax >= az) return P(n.x >= 0 ? 1 : -1, 0, 0);
    if (ay >= ax && ay >= az) return P(0, n.y >= 0 ? 1 : -1, 0);
    return P(0, 0, n.z >= 0 ? 1 : -1);
  }

  function membraneQuad(a0, a1, b0, b1, color) {
    const off = normalOffset(a0, a1, b0);
    const steps1 = Math.max(2, Math.min(28, Math.ceil(Math.max(dist3(a0, a1), dist3(b0, b1)))));
    const steps2 = Math.max(2, Math.min(22, Math.ceil(Math.max(dist3(a0, b0), dist3(a1, b1)) / 1.7)));

    for (let i = 0; i <= steps1; i++) {
      const t1 = i / steps1;
      const top = lerpP(a0, a1, t1);
      const bot = lerpP(b0, b1, t1);
      for (let j = 0; j <= steps2; j++) {
        const t2 = j / steps2;
        const p = lerpP(top, bot, t2);
        const col = vary(color, 18);
        set(p.x, p.y, p.z, col, "matte");
        set(p.x + off.x, p.y + off.y, p.z + off.z, vary(col, 8), "matte");
      }
    }
  }

  function claw(p, dir, color) {
    for (let k = 1; k <= 3; k++) {
      const d = scale3(dir, k * 0.72);
      set(p.x + d.x, p.y + d.y - k * 0.3, p.z + d.z, vary(color, 12), "metal");
    }
  }

  function wing(tips, anchors, wrist, shoulder, memColor, boneColor, clawColor) {
    for (let i = 0; i < tips.length - 1; i++) {
      membraneQuad(tips[i], tips[i + 1], anchors[i], anchors[i + 1], memColor);
    }

    tube([wrist, shoulder], [1.2, 1.5], boneColor, "metal");
    for (let i = 0; i < tips.length; i++) {
      tube([wrist, tips[i]], [1.0, 0.7], boneColor, "metal");
    }
    for (let i = 0; i < anchors.length - 1; i++) {
      tube([anchors[i], anchors[i + 1]], [0.9, 0.9], boneColor, "metal");
    }
    tube([shoulder, anchors[0]], [1.4, 1.1], boneColor, "metal");

    for (let i = 0; i < tips.length; i++) {
      claw(tips[i], norm3(sub3(tips[i], wrist)), clawColor);
    }
  }

  function dragonLeg(hip, knee, foot) {
    tube([hip, knee, foot], [1.9, 1.5, 1.2], vary(0x782235, 10), "matte");
    const f = foot;
    const r = Math.hypot(f.x, f.z) || 1;
    const outward = P(f.x / r, 0, f.z / r);
    const perp = P(-outward.z, 0, outward.x);

    set(f.x, f.y, f.z, vary(0xe3bf7b, 12), "metal");

    for (let s = -1; s <= 1; s++) {
      const dir = norm3(add3(outward, scale3(perp, s * 0.78)));
      const tip = P(f.x + dir.x * 2.3, f.y + 1.3, f.z + dir.z * 2.3);
      tube([P(f.x, f.y, f.z), tip], [1.0, 0.3], vary(0xe3bf7b, 12), "metal");
    }

    const inwardTip = P(f.x - outward.x * 1.5, f.y + 1.0, f.z - outward.z * 1.5);
    tube([P(f.x, f.y, f.z), inwardTip], [0.9, 0.3], vary(0xe3bf7b, 12), "metal");
  }

  // Ground
  for (let x = -42; x <= 42; x++) {
    for (let z = -42; z <= 42; z++) {
      if (x * x + z * z <= 1764) {
        const base = ((x + z) & 1) ? 0x3f5438 : 0x465e3f;
        v.set(x, 0, z, vary(base, 10), "matte");
        if (rnd() < 0.025 && Math.hypot(x, z) > 18) {
          const t = 1 + (rnd() < 0.28 ? 1 : 0);
          for (let y = 1; y <= t; y++) v.set(x, y, z, vary(0x5a7a3c, 15), "matte");
        }
      }
    }
  }

  // Tower colors
  const stone = 0x7d848b;
  const moss = 0x536b38;

  // Base
  v.cylinder(0, 0, 0, 15, 4, vary(stone, 14), "matte");

  // Circular turret wall
  for (let y = 1; y <= 38; y++) {
    const band = y % 5 === 0 ? -18 : y % 4 === 0 ? -6 : 0;
    const baseStone = shade(stone, band);
    for (let x = -15; x <= 15; x++) {
      for (let z = -15; z <= 15; z++) {
        const d = x * x + z * z;
        if (d <= 196 && d >= 100) {
          let c = baseStone;
          if (y < 8 && rnd() < 0.20) c = vary(moss, 12);
          else if (rnd() < 0.07) c = vary(moss, 12);
          else c = vary(c, 12);
          v.set(x, y, z, c, "matte");
        }
      }
    }
  }

  // Arched doorway front (+z)
  for (let y = 1; y <= 8; y++) {
    for (let x = -4; x <= 4; x++) {
      for (let z = 8; z <= 16; z++) v.clear(x, y, z);
    }
  }
  const archHalf = [4, 3, 2, 1, 0];
  for (let y = 9; y <= 13; y++) {
    const hw = archHalf[y - 9];
    for (let x = -hw; x <= hw; x++) {
      for (let z = 8; z <= 16; z++) v.clear(x, y, z);
    }
  }

  // Shattered wall section
  for (let y = 20; y <= 38; y++) {
    const rr = Math.max(1, 15 - (y - 20) * 0.9);
    for (let x = 5; x <= 16; x++) {
      for (let z = -16; z <= -1; z++) {
        const dx = x - 9;
        const dz = z + 7;
        if (dx * dx + dz * dz < rr * rr) v.clear(x, y, z);
      }
    }
  }

  // Painted arrow slits
  for (let i = 0; i < 18; i++) {
    const ang = i * Math.PI / 9;
    const x = R(Math.cos(ang) * 13.6);
    const z = R(Math.sin(ang) * 13.6);
    const d = x * x + z * z;
    if (d < 100 || d > 196) continue;
    if (x > 4 && z < -1) continue;

    for (let y = 16; y <= 20; y++) v.set(x, y, z, 0x111820, "matte");
    if (i % 3 === 0) v.set(x, 18, z, 0xff8f38, "emissive");
  }

  // Torch inside doorway
  set(0, 4, 10, 0x5b3b22, "matte");
  set(0, 5, 10, 0xff9f3c, "emissive");
  set(0, 5, 9, 0xffb347, "emissive");

  // Top floor
  v.cylinder(0, 39, 0, 11, 1, vary(0x828a92, 12), "matte");

  // Strong perch merlons under dragon feet
  const perch = [[9, 9], [9, -9], [-9, 9], [-9, -9]];
  for (const [px, pz] of perch) {
    const x = R(px), z = R(pz);
    box(x - 1, 40, z - 1, x + 1, 44, z + 1, vary(stone, 12), "matte");
    box(x - 1, 44, z - 1, x + 1, 44, z + 1, vary(moss, 12), "matte");
  }

  // Broken crenellations
  for (let i = 0; i < 48; i++) {
    if (rnd() < 0.16) continue;
    const ang = i * Math.PI / 24;
    const x = R(Math.cos(ang) * 13);
    const z = R(Math.sin(ang) * 13);

    let h = 3 + R(rnd() * 3);
    if (rnd() < 0.22) h = 1 + R(rnd() * 2);

    box(x - 1, 40, z - 1, x + 1, 39 + h, z + 1, vary(shade(stone, R(rnd() * 16)), 12), "matte");
    if (rnd() < 0.25) box(x - 1, 39 + h, z - 1, x + 1, 39 + h, z + 1, vary(moss, 12), "matte");
  }

  // Rubble
  for (let i = 0; i < 140; i++) {
    const ang = rnd() * Math.PI * 2;
    const rad = 16 + rnd() * 26;
    const x = R(Math.cos(ang) * rad);
    const z = R(Math.sin(ang) * rad);
    const c = rnd() < 0.2 ? vary(moss, 10) : vary(stone, 14);

    if (rnd() < 0.55) {
      const w = 1 + R(rnd() * 2);
      const h = 1 + R(rnd() * 2);
      box(x, 1, z, x + w, 1 + h, z + w, c, "matte");
    } else {
      const rr = 1 + R(rnd() * 2);
      v.sphere(x, 2 + R(rnd() * 3), z, rr, c, "matte");
    }
  }

  // Vines
  const vine1 = 0x4b7a33;
  const vine2 = 0x698f3d;
  const vine3 = 0x88b04c;
  for (let i = 0; i < 110; i++) {
    let ang = rnd() * Math.PI * 2;
    let y = 1 + R(rnd() * 4);
    const h = 8 + R(rnd() * 24);

    for (let j = 0; j < h && y <= 38; j++) {
      const rr = 14.0 + Math.sin(j * 0.4) * 0.5 + (rnd() - 0.5) * 0.8;
      const x = R(Math.cos(ang) * rr);
      const z = R(Math.sin(ang) * rr);
      const c = vary(rnd() < 0.6 ? vine1 : vine2, 14);
      v.set(x, y, z, c, "matte");

      if (j % 4 === 0) {
        v.set(x + 1, y, z, vary(vine3, 15), "matte");
        v.set(x, y, z + 1, vary(vine3, 15), "matte");
      }

      y++;
      ang += 0.002;
    }
  }

  // Dragon palette
  const dragon = 0x782235;
  const dragonDark = 0x481220;
  const dragonLight = 0xa33d52;
  const armor = 0x9a354e;
  const belly = 0xd6c293;
  const plate = 0xc68f38;
  const clawColor = 0xe3bf7b;
  const horn = 0xc2a672;
  const wingMem = 0x63263e;
  const wingBone = 0x926f3b;
  const eye = 0xffd24d;

  // Tail coiled around the tower
  const tailPts = [P(-10, 45, 0), P(-14, 44, 0), P(-15, 43, 0)];
  const tailR = [3.8, 3.4, 3.0];
  for (let s = 0.05; s <= 1.0001; s += 0.05) {
    const ang = Math.PI + s * 4.65;
    const rad = 15 - 2.2 * s;
    tailPts.push(P(Math.cos(ang) * rad, 43 - 36 * s, Math.sin(ang) * rad));
    tailR.push(Math.max(0.3, 3.0 * (1 - s) + 0.3));
  }
  const tailLast = tailPts[tailPts.length - 1];
  tailPts.push(P(tailLast.x - 3, tailLast.y + 1, tailLast.z - 2));
  tailR.push(0.2);

  tube(tailPts, tailR, vary(dragon, 10), "matte", plate, "out");

  // Clawed feet on the ramparts
  dragonLeg(P(4, 47, 2), P(6, 43, 6), P(9, 40, 9));
  dragonLeg(P(4, 47, -2), P(6, 43, -6), P(9, 40, -9));
  dragonLeg(P(-5, 46, 2), P(-7, 42, 6), P(-9, 40, 9));
  dragonLeg(P(-5, 46, -2), P(-7, 42, -6), P(-9, 40, -9));

  // Segmented armored torso
  const bodyPts = [P(-11, 45, 0), P(-8, 45, 0), P(-3, 46, 0), P(2, 47, 0), P(6, 48, 0)];
  const bodyR = [3.0, 3.6, 4.6, 4.2, 3.0];
  tube(bodyPts, bodyR, vary(dragon, 10), "matte", plate, "up");

  ellipsoid(-9, 46, 0, 4, 3.5, 4, vary(dragon, 12), "matte");
  ellipsoid(-3, 47, 0, 5, 4.2, 5.2, vary(dragon, 12), "matte");
  ellipsoid(3, 48, 0, 4, 4.6, 5.5, vary(dragonLight, 12), "matte");
  ellipsoid(7, 48, 0, 2.5, 3.2, 3.5, vary(dragon, 12), "matte");

  ellipsoid(-1, 47, 0, 6.2, 5.2, 6.4, vary(armor, 12), "matte", true);
  ellipsoid(-8, 46, 0, 4.2, 3.6, 4.4, vary(armor, 12), "matte", true);
  ellipsoid(3, 48, 0, 4.6, 5.0, 5.8, vary(armor, 12), "matte", true);

  ellipsoid(-1, 43, 0, 5.5, 2.3, 4.5, vary(belly, 12), "matte", false, null, 44);

  // Neck
  const neckPts = [P(6, 47, 0), P(9, 49, 0), P(12, 53, 0), P(16, 58, 0)];
  const neckR = [3.1, 2.7, 2.2, 1.8];
  tube(neckPts, neckR, vary(dragon, 10), "matte", plate, "up");

  // Asymmetric dramatically spread wings
  const wristR = P(8, 57, 11);
  const shoulderR = P(2, 49, 3);
  const tipsR = [P(22, 66, 15), P(14, 60, 24), P(2, 51, 28), P(-12, 45, 23)];
  const anchorsR = [P(2, 49, 3), P(-3, 48, 5), P(-8, 46, 7), P(-13, 45, 6)];
  wing(tipsR, anchorsR, wristR, shoulderR, wingMem, wingBone, clawColor);

  const wristL = P(6, 46, -15);
  const shoulderL = P(1, 48, -3);
  const tipsL = [P(16, 52, -26), P(4, 38, -28), P(-8, 42, -25), P(-20, 47, -14)];
  const anchorsL = [P(1, 48, -3), P(-4, 47, -5), P(-9, 45, -6), P(-14, 44, -5)];
  wing(tipsL, anchorsL, wristL, shoulderL, wingMem, wingBone, clawColor);

  // Head, snout, jaws, horns, eyes
  ellipsoid(15, 59, 0, 3.2, 3.5, 3.4, vary(dragonDark, 10), "matte");

  box(13, 58, -3, 16, 60, -2, vary(dragonLight, 12), "matte");
  box(13, 58, 2, 16, 60, 3, vary(dragonLight, 12), "matte");

  ellipsoid(21, 60, 0, 4.2, 1.8, 2.8, vary(dragon, 10), "matte");
  ellipsoid(20, 54, 0, 4.2, 1.3, 2.5, vary(belly, 10), "matte");

  for (let x = 17; x <= 23; x += 2) {
    box(x, 61, -1, x, 62, 1, vary(plate, 12), "metal");
  }

  box(17, 57, -2, 24, 58, 2, 0xff5a1a, "emissive");

  for (let x = 17; x <= 25; x += 2) {
    set(x, 59, 1, 0xf2ead8, "matte");
    set(x, 59, -1, 0xf2ead8, "matte");
    set(x, 56, 1, 0xf2ead8, "matte");
    set(x, 56, -1, 0xf2ead8, "matte");
  }

  for (let xx = 16; xx <= 17; xx++) {
    for (let yy = 59; yy <= 60; yy++) {
      set(xx, yy, -3, eye, "emissive");
      set(xx, yy, 3, eye, "emissive");
    }
  }

  set(24, 61, -1, 0x55e0ff, "emissive");
  set(24, 61, 1, 0x55e0ff, "emissive");

  tube([P(13, 62, -2), P(9, 70, -5), P(2, 72, -7)], [1.8, 1.2, 0.4], vary(horn, 10), "metal");
  tube([P(13, 62, 2), P(9, 70, 5), P(2, 72, 7)], [1.8, 1.2, 0.4], vary(horn, 10), "metal");
  tube([P(17, 62, -1), P(16, 64, -2)], [0.9, 0.3], vary(clawColor, 10), "metal");
  tube([P(17, 62, 1), P(16, 64, 2)], [0.9, 0.3], vary(clawColor, 10), "metal");

  // Fiery breath
  v.sphere(25, 57, 0, 2, vary(0xff9f3c, 20), "emissive");
  for (let i = 0; i < 34; i++) {
    const t = i / 33;
    const x = 26 + i * 0.95;
    const y = 57 + i * 0.45 + Math.sin(t * 11) * 1.8 * t;
    const z = Math.sin(t * 8 + i * 0.3) * 2.4 * t;
    const r = Math.max(1, Math.round(0.8 + 4.6 * Math.sin(Math.PI * Math.min(1, t * 1.1)) * (1 - t * 0.15)));

    let core, edge;
    if (t < 0.15) {
      core = 0xffefca;
      edge = 0xffb449;
    } else if (t < 0.42) {
      core = 0xffd36b;
      edge = 0xff7a18;
    } else if (t < 0.72) {
      core = 0xff9333;
      edge = 0xe83c11;
    } else {
      core = 0xff6a22;
      edge = 0xb01f0f;
    }

    v.sphere(R(x), R(y), R(z), r, vary(edge, 28), "emissive");
    v.sphere(R(x), R(y), R(z), Math.max(1, Math.floor(r * 0.55)), vary(core, 20), "emissive");

    if (rnd() < 0.35) {
      set(
        R(x + (rnd() - 0.5) * r * 1.8),
        R(y + rnd() * r),
        R(z + (rnd() - 0.5) * r * 1.8),
        vary(rnd() < 0.5 ? 0xffc95a : 0xff7012, 25),
        "emissive"
      );
    }
  }
}
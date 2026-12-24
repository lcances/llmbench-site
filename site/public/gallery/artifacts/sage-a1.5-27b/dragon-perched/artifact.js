function build(v) {
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function normalize(a) {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function scale(a, t) { return [a[0] * t, a[1] * t, a[2] * t]; }

  const stoneColors = ["#7b7d76", "#84867f", "#6f726b", "#8a8c84", "#757871"];
  function stoneColor(y) {
    if (y !== undefined && y < 6) return stoneColors[2];
    return stoneColors[Math.floor(Math.random() * stoneColors.length)];
  }

  // Ground disc
  v.cylinder(0, -1, 0, 22, 1, "#565749", "matte");

  // Circular ruined turret wall
  for (let y = 0; y <= 38; y++) {
    for (let x = -12; x <= 12; x++) {
      for (let z = -12; z <= 12; z++) {
        const d2 = x * x + z * z;
        if (d2 <= 144 && d2 >= 81) v.set(x, y, z, stoneColor(y), "matte");
      }
    }
  }

  // Inner floor
  v.cylinder(0, 0, 0, 8, 1, "#5b5d57", "matte");

  // Moss on lower outer stone
  for (let y = 0; y < 18; y++) {
    for (let x = -12; x <= 12; x++) {
      for (let z = -12; z <= 12; z++) {
        const d2 = x * x + z * z;
        if (d2 <= 144 && d2 >= 81 && d2 >= 100 && Math.random() < 0.10) {
          v.set(x, y, z, Math.random() < 0.5 ? "#4f7a3a" : "#5a8a44", "matte");
        }
      }
    }
  }

  // Moss on the rim
  for (let x = -12; x <= 12; x++) {
    for (let z = -12; z <= 12; z++) {
      const d2 = x * x + z * z;
      if (d2 <= 144 && d2 >= 81 && Math.random() < 0.12) v.set(x, 38, z, "#5a8a44", "matte");
    }
  }

  // Darker stone patches
  for (let i = 0; i < 24; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 10 + Math.random() * 1.5;
    const x = Math.round(r * Math.cos(a));
    const z = Math.round(r * Math.sin(a));
    const y = Math.floor(Math.random() * 32);
    v.set(x, y, z, "#5f625c", "matte");
  }

  // Arched doorway at the front
  for (let y = 0; y <= 8; y++) {
    const maxAbs = y <= 5 ? 3 : (y === 6 ? 2 : (y === 7 ? 1 : (y === 8 ? 0 : -1)));
    for (let z = 8; z <= 12; z++) {
      for (let x = -maxAbs; x <= maxAbs; x++) {
        if (maxAbs >= 0) v.clear(x, y, z);
      }
    }
  }
  // Rubble around the doorway
  v.box(-3, 0, 12, -2, 1, 13, stoneColor(), "matte");
  v.box(1, 0, 12, 2, 2, 13, stoneColor(), "matte");

  // Shattered wall section on the left
  for (let y = 8; y <= 24; y++) {
    for (let z = -7; z <= 7; z++) {
      for (let x = -12; x <= -9; x++) {
        const d2 = x * x + z * z;
        if (d2 <= 144 && d2 >= 81) {
          const edge = (x === -12 || x === -9 || z === -7 || z === 7);
          if (Math.random() < (edge ? 0.65 : 0.9)) v.clear(x, y, z);
        }
      }
    }
  }
  // Broken chunks near the shattered wall
  v.box(-14, 0, -8, -12, 2, -5, stoneColor(), "matte");
  v.box(-15, 0, -1, -13, 1, 2, stoneColor(), "matte");
  v.box(-13, 0, 5, -11, 2, 7, stoneColor(), "matte");

  // Broken crenellations
  const skipMerlons = [0, 1, 4, 5, 9, 10, 13, 14];
  for (let i = 0; i < 16; i++) {
    if (skipMerlons.indexOf(i) >= 0) continue;
    const theta = i * Math.PI * 2 / 16;
    const cx = Math.round(11 * Math.cos(theta));
    const cz = Math.round(11 * Math.sin(theta));
    const h = 2 + (i % 2);
    v.box(cx - 1, 39, cz - 1, cx + 1, 38 + h, cz + 1, stoneColor(), "matte");
    const corners = [[cx - 1, 38 + h, cz - 1], [cx + 1, 38 + h, cz - 1], [cx - 1, 38 + h, cz + 1], [cx + 1, 38 + h, cz + 1]];
    for (const c of corners) if (Math.random() < 0.45) v.clear(c[0], c[1], c[2]);
    if (Math.random() < 0.5) v.set(cx, 38 + h, cz, "#5a8a44", "matte");
  }

  // Creeping vines
  function addVine(theta0, y0, steps) {
    let theta = theta0, y = y0;
    const cols = ["#2f6b2a", "#3f7b3a", "#35702f"];
    for (let i = 0; i < steps; i++) {
      theta += (Math.random() - 0.5) * 0.3;
      y += Math.random() < 0.75 ? 1 : (Math.random() < 0.5 ? -1 : 0);
      if (y < 1) y = 1;
      if (y > 37) y = 37;
      const x = Math.round(12 * Math.cos(theta));
      const z = Math.round(12 * Math.sin(theta));
      if (x * x + z * z <= 144 && x * x + z * z >= 81) {
        const col = cols[Math.floor(Math.random() * cols.length)];
        v.set(x, y, z, col, "matte");
        const nx = Math.round(13 * Math.cos(theta));
        const nz = Math.round(13 * Math.sin(theta));
        if (nx * nx + nz * nz > 144) v.set(nx, y, nz, col, "matte");
        if (Math.random() < 0.35) {
          const ly = y + (Math.random() < 0.5 ? 1 : -1);
          v.set(nx, ly, nz, cols[Math.floor(Math.random() * cols.length)], "matte");
        }
      }
    }
  }
  const vineAngles = [0.1, 0.8, 1.5, 2.2, 2.9, 3.6, 4.3, 5.0, 5.7, 6.2];
  for (const a of vineAngles) addVine(a, 2 + Math.floor(Math.random() * 8), 18 + Math.floor(Math.random() * 14));

  // Scattered rubble at the base
  for (let i = 0; i < 34; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 13 + Math.random() * 15;
    const x = Math.round(r * Math.cos(a));
    const z = Math.round(r * Math.sin(a));
    const w = 1 + Math.floor(Math.random() * 2);
    const d = 1 + Math.floor(Math.random() * 2);
    const h = 1 + Math.floor(Math.random() * 2);
    v.box(x - w, 0, z - d, x + w, h, z + d, stoneColor(), "matte");
    if (Math.random() < 0.5) v.set(x, 1, z, "#5a8a44", "matte");
    if (Math.random() < 0.3) v.set(x - w, 1, z - d, "#4f7a3a", "matte");
  }
  for (let i = 0; i < 20; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 12 + Math.random() * 18;
    const x = Math.round(r * Math.cos(a));
    const z = Math.round(r * Math.sin(a));
    v.sphere(x, 0, z, 1, stoneColor(), "matte");
  }
  for (let i = 0; i < 24; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 4 + Math.random() * 18;
    const x = Math.round(r * Math.cos(a));
    const z = Math.round(r * Math.sin(a));
    v.sphere(x, 0, z, 1, "#4f7a3a", "matte");
  }

  // Carve small notches where the dragon's feet will grip
  function carveFoot(x, z) {
    for (let dx = -2; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        v.clear(x + dx, 38, z + dz);
        v.clear(x + dx, 39, z + dz);
        v.clear(x + dx, 40, z + dz);
      }
    }
  }
  carveFoot(5, 10); carveFoot(-5, 10); carveFoot(5, -9); carveFoot(-5, -9);

  // Dragon body
  const bodySpheres = [
    { x: 0, y: 48, z: -8, r: 5 },
    { x: 0, y: 50, z: -3, r: 6 },
    { x: 0, y: 52, z: 2, r: 6 },
    { x: 0, y: 55, z: 6, r: 5 },
    { x: 0, y: 57, z: 10, r: 4 },
    { x: 0, y: 59, z: 13, r: 3 }
  ];
  function bodyAt(x, y, z) {
    for (const s of bodySpheres) {
      const dx = x - s.x, dy = y - s.y, dz = z - s.z;
      if (dx * dx + dy * dy + dz * dz <= s.r * s.r) return true;
    }
    return false;
  }
  function isBodySurface(x, y, z) {
    return !bodyAt(x + 1, y, z) || !bodyAt(x - 1, y, z) || !bodyAt(x, y + 1, z) ||
      !bodyAt(x, y - 1, z) || !bodyAt(x, y, z + 1) || !bodyAt(x, y, z - 1);
  }
  const scaleColors = ["#3f5c46", "#46664e", "#3a543f", "#446149"];
  function scaleColor() { return scaleColors[Math.floor(Math.random() * scaleColors.length)]; }

  for (let y = 42; y <= 64; y++) {
    for (let x = -8; x <= 8; x++) {
      for (let z = -14; z <= 16; z++) {
        if (bodyAt(x, y, z)) v.set(x, y, z, scaleColor(), "matte");
      }
    }
  }

  // Segmented armored torso: dark bands and lighter belly
  const bandYs = [49, 50, 53, 54, 57, 58];
  for (let y = 42; y <= 64; y++) {
    for (let x = -8; x <= 8; x++) {
      for (let z = -14; z <= 16; z++) {
        if (!bodyAt(x, y, z) || !isBodySurface(x, y, z)) continue;
        if (bandYs.indexOf(y) >= 0) v.set(x, y, z, "#2c4233", "matte");
        else if (z > 2 && y < 55) v.set(x, y, z, "#8a9a7a", "matte");
        else if (Math.random() < 0.03) v.set(x, y, z, "#2f4a38", "matte");
      }
    }
  }

  // Chest and armor plates
  v.sphere(0, 53, 7, 4, "#9aa886", "matte");
  v.box(-2, 52, 10, 2, 56, 12, "#6a7a6a", "metal");
  v.box(-7, 49, -4, -5, 52, -1, "#6a7a6a", "metal");
  v.box(5, 49, -4, 7, 52, -1, "#6a7a6a", "metal");
  v.box(-6, 52, 1, -4, 55, 4, "#6a7a6a", "metal");
  v.box(4, 52, 1, 6, 55, 4, "#6a7a6a", "metal");

  // Legs
  function limb(x0, y0, z0, x1, y1, z1, r, col) {
    const dist = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
    const steps = Math.max(1, Math.ceil(dist));
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      v.sphere(Math.round(x0 + (x1 - x0) * f), Math.round(y0 + (y1 - y0) * f), Math.round(z0 + (z1 - z0) * f), r, col, "matte");
    }
  }
  limb(0, 52, 5, 5, 42, 10, 3, "#3f5c46");
  limb(0, 52, 5, -5, 42, 10, 3, "#3f5c46");
  limb(0, 49, -8, 5, 42, -9, 3, "#3a543f");
  limb(0, 49, -8, -5, 42, -9, 3, "#3a543f");
  v.sphere(5, 44, 10, 2, "#3a543f", "matte");
  v.sphere(-5, 44, 10, 2, "#3a543f", "matte");
  v.sphere(5, 45, -8, 3, "#3a543f", "matte");
  v.sphere(-5, 45, -8, 3, "#3a543f", "matte");

  // Clawed feet gripping the ramparts
  function foot(x, z, dir) {
    v.box(x - 2, 39, z - 2, x + 2, 40, z + 2, "#3a543f", "matte");
    for (let i = -1; i <= 1; i++) {
      v.box(x + i, 38, z + dir * 2, x + i, 40, z + dir * 3, "#3a543f", "matte");
      v.set(x + i, 37, z + dir * 3, "#241f1c", "matte");
    }
    v.box(x - 2, 38, z - dir * 2, x - 1, 39, z - dir * 3, "#2f4a38", "matte");
    v.box(x + 1, 38, z - dir * 2, x + 2, 39, z - dir * 3, "#2f4a38", "matte");
  }
  foot(5, 10, 1); foot(-5, 10, 1); foot(5, -9, -1); foot(-5, -9, -1);

  // Shoulders
  v.sphere(-6, 56, 3, 3, "#3a543f", "matte");
  v.sphere(6, 56, 5, 3, "#3a543f", "matte");

  // Long coiled tail wrapped around the tower
  function tailPoint(t) {
    if (t < 0.15) {
      const f = t / 0.15;
      return [0, 48 - 4 * f, -8 - 6 * f];
    }
    const s = (t - 0.15) / 0.85;
    const angle = -Math.PI / 2 + s * Math.PI * 4;
    const radius = 15 + 1.2 * Math.sin(s * Math.PI * 3);
    const y = 44 - 16 * s;
    return [radius * Math.cos(angle), y, radius * Math.sin(angle)];
  }
  const tailCount = 220;
  for (let i = 0; i <= tailCount; i++) {
    const t = i / tailCount;
    const p = tailPoint(t);
    const r = Math.max(1, Math.round(3.2 - 2.4 * t));
    const col = t < 0.33 ? "#3f5c46" : (t < 0.66 ? "#34503e" : "#27382b");
    v.sphere(Math.round(p[0]), Math.round(p[1]), Math.round(p[2]), r, col, "matte");
  }
  // Tail ridges
  for (let i = 0; i <= tailCount; i += 14) {
    const p = tailPoint(i / tailCount);
    const out = normalize([p[0], p[2], 0]);
    v.sphere(Math.round(p[0] + out[0] * 1.5), Math.round(p[1]), Math.round(p[2] + out[2] * 1.5), 1, "#27382b", "matte");
  }
  // Tail fin
  const tip = tailPoint(1);
  v.box(Math.round(tip[0]) - 1, Math.round(tip[1]) - 1, Math.round(tip[2]) - 1,
    Math.round(tip[0]) + 1, Math.round(tip[1]) + 2, Math.round(tip[2]) + 1, "#27382b", "matte");
  v.set(Math.round(tip[0]), Math.round(tip[1]) + 2, Math.round(tip[2]), "#27382b", "matte");

  // Large ribbed bat-like wings
  function addWing(side) {
    const isLeft = side < 0;
    const shoulder = [side * 6, isLeft ? 57 : 55, isLeft ? 2 : 6];
    const spanLen = isLeft ? 40 : 34;
    const s = normalize([side * 1, isLeft ? 0.22 : 0.06, isLeft ? -0.26 : 0.45]);
    const n = normalize([0, 1, isLeft ? 0.12 : -0.12]);
    const c = normalize(cross(s, n));
    const Wbase = isLeft ? 11 : 9;
    const Wtip = 1.5;
    const th = 1.0;

    function wingW(u) {
      const t = Math.min(1, Math.max(0, u / spanLen));
      return Wbase * Math.pow(1 - t, 0.7) + Wtip * t;
    }

    const cA = shoulder;
    const cB = add(shoulder, scale(s, spanLen));
    const cC = add(add(shoulder, scale(s, spanLen)), scale(c, Wbase));
    const cD = add(shoulder, scale(c, Wbase));
    const xs = [cA[0], cB[0], cC[0], cD[0]];
    const ys = [cA[1], cB[1], cC[1], cD[1]];
    const zs = [cA[2], cB[2], cC[2], cD[2]];
    const minX = Math.floor(Math.min(...xs)) - 2;
    const maxX = Math.ceil(Math.max(...xs)) + 2;
    const minY = Math.floor(Math.min(...ys)) - 2;
    const maxY = Math.ceil(Math.max(...ys)) + 2;
    const minZ = Math.floor(Math.min(...zs)) - 2;
    const maxZ = Math.ceil(Math.max(...zs)) + 2;

    // Membrane
    for (let x = minX; x <= maxX; x++) {
      for (let y = minY; y <= maxY; y++) {
        for (let z = minZ; z <= maxZ; z++) {
          const rx = x - shoulder[0], ry = y - shoulder[1], rz = z - shoulder[2];
          const u = rx * s[0] + ry * s[1] + rz * s[2];
          const vv = rx * c[0] + ry * c[1] + rz * c[2];
          const w = rx * n[0] + ry * n[1] + rz * n[2];
          if (u >= -0.1 && u <= spanLen && vv >= -0.1 && vv <= wingW(u) && Math.abs(w) <= th) {
            let col = "#4a3a42";
            if (u < 2) col = "#5a4650";
            else if (Math.random() < 0.08) col = "#3f3038";
            v.set(x, y, z, col, "matte");
          }
        }
      }
    }

    // Leading edge bone
    for (let t = 0; t <= 1.0001; t += 0.02) {
      const u = Math.min(spanLen, t * spanLen);
      const p = add(shoulder, scale(s, u));
      v.sphere(Math.round(p[0]), Math.round(p[1]), Math.round(p[2]), 2, "#a89878", "matte");
    }

    // Finger ribs
    const fingers = [0.22, 0.45, 0.68, 0.9];
    for (const fr of fingers) {
      const u = fr * spanLen;
      const end = add(add(shoulder, scale(s, u)), scale(c, wingW(u) * 0.88));
      const dir = sub(end, shoulder);
      for (let f = 0; f <= 1.0001; f += 0.125) {
        const p = add(shoulder, scale(dir, f));
        v.sphere(Math.round(p[0]), Math.round(p[1]), Math.round(p[2]), Math.max(1, Math.round(2 - f)), "#a89878", "matte");
      }
    }

    // Trailing edge rib
    for (let t = 0; t <= 1.0001; t += 0.03) {
      const u = Math.min(spanLen, t * spanLen);
      const p = add(add(shoulder, scale(s, u)), scale(c, wingW(u)));
      v.sphere(Math.round(p[0]), Math.round(p[1]), Math.round(p[2]), 1, "#8a7a6a", "matte");
    }

    // Wing tip
    const wingTip = add(add(shoulder, scale(s, spanLen)), scale(c, Wtip * 0.5));
    v.sphere(Math.round(wingTip[0]), Math.round(wingTip[1]), Math.round(wingTip[2]), 1, "#8a7a6a", "matte");
  }
  addWing(-1);
  addWing(1);

  // Arched neck and horned head
  v.sphere(0, 58, 14, 3, "#3f5c46", "matte");
  v.sphere(0, 59, 15, 3, "#46664e", "matte");
  v.sphere(0, 60, 16, 3, "#3f5c46", "matte");
  v.sphere(0, 61, 17, 3, "#46664e", "matte");
  v.sphere(0, 62, 18, 3, "#3f5c46", "matte");

  v.sphere(0, 63, 18, 4, "#46664e", "matte");
  // Brow ridges
  v.box(-4, 64, 17, -2, 66, 19, "#3a543f", "matte");
  v.box(2, 64, 17, 4, 66, 19, "#3a543f", "matte");
  // Upper snout and lower jaw
  v.box(-2, 64, 20, 2, 66, 26, "#46664e", "matte");
  v.box(-2, 60, 20, 2, 62, 26, "#3a543f", "matte");
  // Open mouth
  for (let z = 21; z <= 25; z++) {
    for (let x = -1; x <= 1; x++) v.clear(x, 63, z);
  }
  // Jaw hinge and cheek spikes
  v.set(3, 62, 20, "#3a543f", "matte");
  v.set(-3, 62, 20, "#3a543f", "matte");
  v.set(3, 63, 20, "#2c4233", "matte");
  v.set(-3, 63, 20, "#2c4233", "matte");
  // Teeth
  for (let x = -2; x <= 2; x += 2) {
    v.set(x, 63, 25, "#e8e0d0", "matte");
    v.set(x, 63, 26, "#e8e0d0", "matte");
  }
  // Nostrils
  v.set(-1, 65, 26, "#241f1c", "matte");
  v.set(1, 65, 26, "#241f1c", "matte");
  // Glowing emissive eyes
  v.box(3, 64, 21, 3, 65, 21, "#ffcc00", "emissive");
  v.box(-3, 64, 21, -3, 65, 21, "#ffcc00", "emissive");
  v.set(3, 64, 22, "#ffdd44", "emissive");
  v.set(-3, 64, 22, "#ffdd44", "emissive");
  // Brow shadow
  v.set(3, 66, 21, "#2c4233", "matte");
  v.set(-3, 66, 21, "#2c4233", "matte");
  // Horns
  function addHorn(x) {
    const dir = Math.sign(x);
    const pts = [[x, 65, 17], [x + dir, 67, 15], [x + 2 * dir, 70, 12], [x + 2 * dir, 72, 9]];
    const radii = [2, 2, 1, 1];
    for (let i = 0; i < pts.length; i++) {
      v.sphere(pts[i][0], pts[i][1], pts[i][2], radii[i], "#e8dcc0", "matte");
    }
  }
  addHorn(2); addHorn(-2);
  // Head spikes
  v.set(0, 64, 14, "#2c4233", "matte");
  v.set(3, 62, 15, "#2c4233", "matte");
  v.set(-3, 62, 15, "#2c4233", "matte");

  // Spinal ridges along back and neck
  function topY(x, z) {
    for (let y = 70; y >= 30; y--) if (bodyAt(x, y, z)) return y;
    return 30;
  }
  function addSpineSpike(x, z) {
    const y = topY(x, z);
    if (y < 30) return;
    v.box(x - 1, y - 1, z - 1, x + 1, y, z + 1, "#2c4233", "matte");
    v.set(x, y + 1, z, "#233528", "matte");
    v.set(x, y + 2, z, "#233528", "matte");
  }
  for (let z = -8; z <= 14; z += 2) addSpineSpike(0, z);

  // Fiery breath erupting from the jaws
  function flame(x, y, z, r, col) { v.sphere(x, y, z, r, col, "emissive"); }
  flame(0, 63, 26, 3, "#fff288");
  flame(0, 64, 30, 3, "#ffdd44");
  flame(0, 62, 34, 2, "#ffdd44");
  flame(0, 63, 38, 2, "#ff8800");
  flame(0, 64, 42, 1, "#ff8800");
  flame(0, 66, 46, 1, "#ff4400");

  flame(0, 68, 30, 2, "#ffdd44");
  flame(0, 72, 34, 1, "#ff8800");
  flame(0, 76, 38, 1, "#ff4400");

  flame(0, 58, 30, 2, "#ffdd44");
  flame(0, 54, 34, 1, "#ff8800");
  flame(0, 50, 38, 1, "#ff4400");

  flame(-3, 65, 29, 2, "#ffdd44");
  flame(-5, 67, 33, 1, "#ff8800");
  flame(-7, 69, 37, 1, "#ff4400");

  flame(3, 65, 29, 2, "#ffdd44");
  flame(5, 67, 33, 1, "#ff8800");
  flame(7, 69, 37, 1, "#ff4400");

  flame(-2, 62, 28, 1, "#ff8800");
  flame(2, 62, 28, 1, "#ff8800");
  flame(-2, 64, 28, 1, "#ffdd44");
  flame(2, 64, 28, 1, "#ffdd44");

  for (let i = 0; i < 36; i++) {
    const x = Math.round((Math.random() - 0.5) * 10);
    const y = Math.round(58 + Math.random() * 14);
    const z = Math.round(27 + Math.random() * 18);
    v.set(x, y, z, Math.random() < 0.5 ? "#ffdd44" : "#ff8800", "emissive");
  }
}
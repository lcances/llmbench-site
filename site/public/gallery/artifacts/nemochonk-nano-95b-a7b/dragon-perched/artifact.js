function build(v) {
  const TAU = Math.PI * 2;
  const stone = ["#727875", "#646b68", "#828681", "#59615f", "#8b8d85"];
  const moss = ["#3f6338", "#4f7140", "#2f5533", "#668047"];
  const scales = ["#8f2424", "#a52a2a", "#711d28", "#b23a2e"];
  const darkScales = ["#4b1c29", "#5e2030", "#35202c"];
  const belly = ["#c65a3a", "#a9412f", "#d47a4a"];
  const armor = "#292533";
  const armor2 = "#3b3340";
  const brass = "#b08a4f";
  const bone = "#d8c9a8";
  const rib = "#281c2b";
  const membrane = ["#4b233f", "#5b2948", "#3d2941", "#69334e"];
  const membrane2 = ["#35263f", "#472643", "#2f2838", "#51304a"];

  function noise(x, y, z) {
    const n = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
    return n - Math.floor(n);
  }

  function pick(color, x, y, z) {
    if (Array.isArray(color)) {
      return color[Math.floor(noise(x, y, z) * color.length) % color.length];
    }
    return color;
  }

  function ellipsoid(cx, cy, cz, rx, ry, rz, color, mat = "matte") {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
        for (let z = Math.floor(cz - rz); z <= Math.ceil(cz + rz); z++) {
          const dx = (x - cx) / rx;
          const dy = (y - cy) / ry;
          const dz = (z - cz) / rz;
          if (dx * dx + dy * dy + dz * dz <= 1) {
            v.set(x, y, z, pick(color, x, y, z), mat);
          }
        }
      }
    }
  }

  function thickLine(a, b, radius, color, mat = "matte") {
    const steps = Math.max(1, Math.ceil(Math.max(
      Math.abs(b[0] - a[0]),
      Math.abs(b[1] - a[1]),
      Math.abs(b[2] - a[2])
    )));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = Math.round(a[0] + (b[0] - a[0]) * t);
      const y = Math.round(a[1] + (b[1] - a[1]) * t);
      const z = Math.round(a[2] + (b[2] - a[2]) * t);
      if (radius > 0) {
        v.sphere(x, y, z, radius, pick(color, x, y, z), mat);
      } else {
        v.set(x, y, z, pick(color, x, y, z), mat);
      }
    }
  }

  function tapered(a, b, r0, r1, color, mat = "matte") {
    const steps = Math.max(1, Math.ceil(Math.max(
      Math.abs(b[0] - a[0]),
      Math.abs(b[1] - a[1]),
      Math.abs(b[2] - a[2])
    )));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = Math.round(a[0] + (b[0] - a[0]) * t);
      const y = Math.round(a[1] + (b[1] - a[1]) * t);
      const z = Math.round(a[2] + (b[2] - a[2]) * t);
      const r = Math.round(r0 + (r1 - r0) * t);
      if (r > 0) {
        v.sphere(x, y, z, r, pick(color, x, y, z), mat);
      } else {
        v.set(x, y, z, pick(color, x, y, z), mat);
      }
    }
  }

  function triangle(a, b, c, color, mat = "matte") {
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const cross = [
      ab[1] * ac[2] - ab[2] * ac[1],
      ab[2] * ac[0] - ab[0] * ac[2],
      ab[0] * ac[1] - ab[1] * ac[0]
    ];
    let drop = 0;
    if (Math.abs(cross[1]) > Math.abs(cross[drop])) drop = 1;
    if (Math.abs(cross[2]) > Math.abs(cross[drop])) drop = 2;
    const keep = drop === 0 ? [1, 2] : drop === 1 ? [0, 2] : [0, 1];
    const A = [a[keep[0]], a[keep[1]]];
    const B = [b[keep[0]], b[keep[1]]];
    const C = [c[keep[0]], c[keep[1]]];
    const den = (B[0] - A[0]) * (C[1] - A[1]) -
                (B[1] - A[1]) * (C[0] - A[0]);
    if (Math.abs(den) < 0.001) return;

    const minP = Math.floor(Math.min(A[0], B[0], C[0]));
    const maxP = Math.ceil(Math.max(A[0], B[0], C[0]));
    const minQ = Math.floor(Math.min(A[1], B[1], C[1]));
    const maxQ = Math.ceil(Math.max(A[1], B[1], C[1]));

    for (let p = minP; p <= maxP; p++) {
      for (let q = minQ; q <= maxQ; q++) {
        const wb = ((p - A[0]) * (C[1] - A[1]) -
                    (q - A[1]) * (C[0] - A[0])) / den;
        const wc = ((B[0] - A[0]) * (q - A[1]) -
                    (B[1] - A[1]) * (p - A[0])) / den;
        const wa = 1 - wb - wc;
        if (wa < -0.0001 || wb < -0.0001 || wc < -0.0001) continue;

        const out = [0, 0, 0];
        out[keep[0]] = p;
        out[keep[1]] = q;
        out[drop] = Math.round(a[drop] + wb * (b[drop] - a[drop]) +
                              wc * (c[drop] - a[drop]));

        if (noise(p + 13, q + 7, out[drop] + 19) < 0.018) continue;
        v.set(out[0], out[1], out[2], pick(color, out[0], out[1], out[2]), mat);

        if (noise(p + 41, q + 23, out[drop] + 5) > 0.78) {
          out[drop] += 1;
          v.set(out[0], out[1], out[2],
                pick(color, out[0], out[1], out[2]), mat);
        }
      }
    }
  }

  function vine(angle, y0, y1, phase) {
    for (let y = y0; y <= y1; y++) {
      const a = angle + 0.075 * Math.sin(y * 0.32 + phase);
      const x = Math.round(16.2 * Math.cos(a));
      const z = Math.round(16.2 * Math.sin(a));
      v.set(x, y, z, moss[(y + phase) % moss.length]);

      if (y % 3 === 0) {
        const side = ((Math.floor(y / 3) + phase) % 2 === 0) ? 1 : -1;
        const lx = Math.round(x - Math.sin(a) * side);
        const lz = Math.round(z + Math.cos(a) * side);
        v.set(lx, y, lz, moss[(y + phase + 1) % moss.length]);
        v.set(lx, y + 1, lz, moss[(y + phase + 2) % moss.length]);
        if (y % 6 === 0) {
          v.set(Math.round(x + Math.sin(a) * side), y + 1,
                Math.round(z - Math.cos(a) * side),
                moss[(y + phase + 3) % moss.length]);
        }
      }
    }
  }

  function inDoor(x, y, z) {
    if (z < 9 || y > 11) return false;
    let half;
    if (y <= 7) {
      half = 4;
    } else {
      const d = y - 7;
      half = Math.floor(Math.sqrt(Math.max(0, 16 - d * d)));
    }
    return Math.abs(x) <= half;
  }

  // Mossy circular tower with a hollow interior and masonry courses.
  v.cylinder(0, 0, 0, 16, 1, "#59605b");
  for (let y = 0; y <= 39; y++) {
    const r = y < 5 ? 16 : 15;
    const inner = r - 3;
    for (let x = -r; x <= r; x++) {
      for (let z = -r; z <= r; z++) {
        const d2 = x * x + z * z;
        if (d2 > r * r || d2 < inner * inner) continue;
        if (inDoor(x, y, z)) continue;
        if (y > 28 && z < -8 && x < -5 && noise(x + 50, y, z) < 0.16) continue;

        const n = noise(x, y, z);
        let c = stone[Math.floor(n * stone.length)];
        const course = Math.floor(y / 4);
        const joint = Math.floor((Math.atan2(z, x) + Math.PI) * 8 + course * 0.5);
        if (y % 4 === 0) c = "#555d59";
        else if (joint % 5 === 0) c = "#626965";
        if (noise(x + 19, y + 3, z - 7) < 0.11 && (y < 16 || y > 32)) {
          c = moss[Math.floor(noise(x + 7, y, z + 11) * moss.length)];
        }
        v.set(x, y, z, c);
      }
    }
  }

  // Shattered rear-left masonry and narrow arrow slits on both sides.
  for (let y = 25; y <= 35; y++) {
    for (let x = -16; x <= -7; x++) {
      for (let z = -16; z <= -7; z++) {
        const d2 = x * x + z * z;
        if (d2 <= 256 && d2 >= 144 && noise(x + 80, y, z) < 0.42) {
          v.clear(x, y, z);
        }
      }
    }
  }
  for (let y = 18; y <= 24; y++) {
    const half = y === 24 ? 0 : 1;
    for (let x = 12; x <= 16; x++) {
      for (let z = -half; z <= half; z++) {
        v.clear(x, y, z);
        v.clear(-x, y, z);
      }
    }
  }

  // Ruined top platform.
  for (let y = 38; y <= 40; y++) {
    for (let x = -13; x <= 13; x++) {
      for (let z = -13; z <= 13; z++) {
        const d2 = x * x + z * z;
        if (d2 > 169) continue;
        if (y === 40 && d2 > 100 && noise(x, y, z) < 0.08) continue;
        let c = stone[Math.floor(noise(x + 4, y, z - 9) * stone.length)];
        if (noise(x - 8, y + 2, z) < 0.14) c = moss[Math.floor(noise(x, y, z) * moss.length)];
        v.set(x, y, z, c);
      }
    }
  }

  // Broken rampart ring.
  for (let y = 41; y <= 43; y++) {
    for (let x = -15; x <= 15; x++) {
      for (let z = -15; z <= 15; z++) {
        const d2 = x * x + z * z;
        if (d2 > 225 || d2 < 144) continue;
        if (z > 9 && x > -6 && x < 6 && y > 41 && noise(x + 30, y, z) < 0.7) continue;
        if (noise(x - 20, y, z + 8) < 0.05) continue;
        let c = stone[Math.floor(noise(x, y + 9, z) * stone.length)];
        if (noise(x + 3, y, z - 4) < 0.16) c = moss[Math.floor(noise(x, y, z) * moss.length)];
        v.set(x, y, z, c);
      }
    }
  }

  // Uneven merlons, with a few low broken stubs.
  for (let k = 0; k < 16; k++) {
    if (k === 10) continue;
    const a = k * TAU / 16;
    let h = 2 + ((k * 5) % 3);
    if (k === 3 || k === 4) h = 1;
    if (k === 0 || k === 7) h = 1;
    for (let dy = 0; dy < h; dy++) {
      for (let x = -15; x <= 15; x++) {
        for (let z = -15; z <= 15; z++) {
          const d2 = x * x + z * z;
          if (d2 > 225 || d2 < 169) continue;
          const ang = Math.atan2(z, x);
          const diff = Math.abs(Math.atan2(Math.sin(ang - a), Math.cos(ang - a)));
          if (diff < 0.115) {
            let c = stone[Math.floor(noise(x + k, 41 + dy, z) * stone.length)];
            if (dy === h - 1) c = "#8b8d85";
            if (noise(x, dy + k, z) < 0.12) c = moss[Math.floor(noise(x, dy, z) * moss.length)];
            v.set(x, 41 + dy, z, c);
          }
        }
      }
    }
  }

  // Arched doorway surround and dark recess.
  for (const s of [-1, 1]) {
    for (let y = 0; y <= 7; y++) {
      for (let z = 14; z <= 16; z++) {
        v.set(s * 5, y, z, y % 3 === 0 ? "#8f958e" : "#a0a098");
      }
    }
  }
  for (let i = 0; i <= 24; i++) {
    const a = Math.PI * i / 24;
    const x = Math.round(5 * Math.cos(a));
    const y = 7 + Math.round(4 * Math.sin(a));
    v.set(x, y, 15, "#a0a098");
    v.set(x, y, 16, "#8f958e");
  }
  v.box(-3, 1, 5, 3, 8, 5, "#252b29");
  v.box(-4, 0, 6, 4, 0, 11, "#474e49");

  // Fallen blocks, rubble, and sparse grass around the base.
  for (let i = 0; i < 64; i++) {
    const a = Math.random() * TAU;
    const r = 17 + Math.random() * 8;
    const x = Math.round(Math.cos(a) * r);
    const z = Math.round(Math.sin(a) * r);
    const w = 1 + Math.floor(Math.random() * 3);
    const h = 1 + Math.floor(Math.random() * 3);
    const c = stone[Math.floor(Math.random() * stone.length)];
    if (i % 3 === 0) {
      ellipsoid(x, 1, z, w + 1, h + 1, w, c);
    } else {
      v.box(x - w, 0, z - w, x + w, h, z + w, c);
    }
    if (Math.random() < 0.35) {
      v.set(x, h + 1, z, moss[Math.floor(Math.random() * moss.length)]);
    }
  }
  v.box(17, 0, 8, 21, 3, 12, "#6b716c");
  v.box(-20, 0, -5, -17, 2, 1, "#7b7f78");
  v.box(-8, 0, 18, -4, 2, 21, "#646b68");
  v.box(8, 0, -21, 12, 2, -18, "#858681");

  for (let i = 0; i < 36; i++) {
    const a = Math.random() * TAU;
    const r = 18 + Math.random() * 10;
    const x = Math.round(Math.cos(a) * r);
    const z = Math.round(Math.sin(a) * r);
    const c = moss[Math.floor(Math.random() * moss.length)];
    v.set(x, 0, z, c);
    if (Math.random() < 0.45) v.set(x, 1, z, c);
  }

  vine(1.0, 2, 45, 0);
  vine(2.15, 1, 36, 1);
  vine(-0.45, 4, 39, 2);
  vine(3.8, 3, 32, 3);
  vine(1.55, 20, 47, 4);

  // Long tail coiled around the outside of the tower.
  const tailBase = [[0, 52, -5], [-3, 49, -10], [0, 46, -15], [0, 43, -19]];
  for (let i = 0; i < tailBase.length - 1; i++) {
    tapered(tailBase[i], tailBase[i + 1], 4, 4, darkScales);
  }

  const tailPath = [];
  for (let i = 0; i <= 88; i++) {
    const t = i / 88;
    const a = -Math.PI / 2 + t * TAU * 2.4;
    const r = 19 - 2 * t;
    const y = 43 - 25 * t + 1.5 * Math.sin(t * TAU * 2);
    tailPath.push([Math.round(r * Math.cos(a)), Math.round(y), Math.round(r * Math.sin(a))]);
  }

  for (let i = 0; i < tailPath.length; i++) {
    const t = i / 88;
    const p = tailPath[i];
    const r = Math.max(1, Math.round(4 - 3 * t));
    const band = i % 17 === 0 || i % 17 === 1;
    ellipsoid(p[0], p[1], p[2], r, r, r,
              band ? armor : scales, band ? "metal" : "matte");

    if (i > 8 && i % 11 === 0) {
      const a = -Math.PI / 2 + t * TAU * 2.4;
      const dx = Math.cos(a);
      const dz = Math.sin(a);
      const start = [p[0] + dx * (r + 1), p[1] + 1, p[2] + dz * (r + 1)];
      const tip = [p[0] + dx * (r + 4), p[1] + 4, p[2] + dz * (r + 4)];
      tapered(start, tip, 1, 0, darkScales);
      v.set(tip[0], tip[1], tip[2], bone);
    }
  }

  const tailTip = [
    tailPath[tailPath.length - 1],
    [tailPath[tailPath.length - 1][0] + 3, tailPath[tailPath.length - 1][1] + 3, tailPath[tailPath.length - 1][2] + 2],
    [tailPath[tailPath.length - 1][0] + 5, tailPath[tailPath.length - 1][1] + 7, tailPath[tailPath.length - 1][2] + 1],
    [tailPath[tailPath.length - 1][0] + 4, tailPath[tailPath.length - 1][1] + 11, tailPath[tailPath.length - 1][2] - 2]
  ];
  tapered(tailTip[0], tailTip[1], 2, 2, darkScales);
  tapered(tailTip[1], tailTip[2], 2, 1, darkScales);
  tapered(tailTip[2], tailTip[3], 1, 0, bone);
  ellipsoid(tailTip[2][0], tailTip[2][1], tailTip[2][2], 2, 1, 2, armor, "metal");
  v.line(tailTip[2][0], tailTip[2][1], tailTip[2][2],
         tailTip[2][0] - 3, tailTip[2][1] + 2, tailTip[2][2] + 2, bone);
  v.line(tailTip[2][0], tailTip[2][1], tailTip[2][2],
         tailTip[2][0] + 3, tailTip[2][1] + 2, tailTip[2][2] + 2, bone);

  // Segmented dragon torso and shoulders.
  ellipsoid(0, 56, 0, 9, 8, 6, scales);
  ellipsoid(0, 57, 3, 7, 8, 5, scales);
  ellipsoid(-6, 52, -1, 5, 6, 5, darkScales);
  ellipsoid(6, 52, -1, 5, 6, 5, darkScales);
  ellipsoid(-6, 60, 0, 5, 5, 5, scales);
  ellipsoid(6, 60, 0, 5, 5, 5, scales);
  ellipsoid(0, 53, 5, 5, 5, 2, belly);

  // Overlapping metal chest plates with brass rivets.
  for (let row = 0; row < 5; row++) {
    const y = 51 + row * 3;
    const w = 6 - (row % 2);
    const zc = 9 - Math.round(Math.abs(y - 57) * 0.35);
    for (let x = -w; x <= w; x++) {
      const z = zc - Math.floor(Math.abs(x) / 4);
      v.set(x, y, z, armor, "metal");
      v.set(x, y + 1, z, armor2, "metal");
      if (x === -w || x === w) v.set(x, y + 1, z, brass, "metal");
    }
    v.set(0, y + 1, zc + 1, brass, "metal");
  }

  // Dorsal spinal ridges.
  const ridge = [[0, 50, -4], [0, 53, -5], [0, 56, -6], [0, 59, -5], [0, 62, -3]];
  for (const p of ridge) {
    tapered(p, [p[0], p[1] + 3, p[2] - 3], 1, 0, darkScales);
    v.line(p[0], p[1] + 3, p[2] - 3, p[0], p[1] + 5, p[2] - 4, bone);
  }

  // Four clawed feet gripping the ramparts.
  for (const s of [-1, 1]) {
    thickLine([s * 7, 51, 0], [s * 8, 44, 2], 2, darkScales);
    ellipsoid(s * 8, 43, 4, 4, 2, 5, scales);
    thickLine([s * 7, 56, 4], [s * 10, 46, 7], 2, scales);
    ellipsoid(s * 10, 44, 9, 3, 2, 4, darkScales);

    for (let j = -1; j <= 1; j++) {
      const hx = s * 8;
      const hz = 4;
      const tx = hx + j * 2;
      const tz = hz + 5;
      v.line(hx, 42, hz, tx, 41, tz, darkScales[0]);
      v.line(tx, 41, tz, tx + j, 40, tz + 2, bone);
      v.set(tx + j, 40, tz + 3, bone);

      const fx = s * 10;
      const fz = 9;
      const ftx = fx + j * 2;
      const ftz = fz + 4;
      v.line(fx, 43, fz, ftx, 42, ftz, darkScales[0]);
      v.line(ftx, 42, ftz, ftx + j, 41, ftz + 2, bone);
      v.set(ftx + j, 41, ftz + 3, bone);
    }
  }

  function makeWing(root, elbow, wrist, boundary, sign) {
    for (let i = 0; i < boundary.length - 1; i++) {
      triangle(wrist, boundary[i], boundary[i + 1],
               i % 2 ? membrane2 : membrane, "matte");
    }

    thickLine(root, elbow, 2, darkScales);
    thickLine(elbow, wrist, 2, darkScales);
    thickLine(wrist, boundary[0], 2, rib);
    thickLine(wrist, boundary[2], 1, rib);
    thickLine(wrist, boundary[4], 1, rib);
    thickLine(wrist, boundary[6], 1, rib);

    for (let i = 0; i < 7; i++) {
      v.line(boundary[i][0], boundary[i][1], boundary[i][2],
             boundary[i + 1][0], boundary[i + 1][1], boundary[i + 1][2],
             "#2b1d31");
    }

    ellipsoid(elbow[0], elbow[1], elbow[2], 2, 2, 2, armor, "metal");
    ellipsoid(wrist[0], wrist[1], wrist[2], 2, 2, 2, armor, "metal");
    v.set(wrist[0], wrist[1] + 1, wrist[2] + 1, brass, "metal");

    tapered(boundary[0],
            [boundary[0][0] + sign * 3, boundary[0][1] + 4, boundary[0][2] + 2],
            1, 0, bone);
    tapered(wrist,
            [wrist[0] + sign * 2, wrist[1] + 3, wrist[2] + 3],
            1, 0, bone);
  }

  const leftWing = [
    [-58, 105, 1], [-47, 91, 4], [-53, 82, 8], [-38, 77, 10],
    [-39, 66, 13], [-26, 65, 8], [-22, 58, 9], [-5, 58, 0], [-23, 73, -5]
  ];
  const rightWing = [
    [57, 113, -5], [49, 96, 3], [56, 87, 11], [40, 82, 15],
    [46, 69, 18], [29, 72, 13], [29, 60, 8], [5, 58, 0], [23, 77, 4]
  ];
  makeWing([-5, 58, 0], [-23, 73, -5], [-39, 89, -7], leftWing, -1);
  makeWing([5, 58, 0], [23, 77, 4], [39, 96, 2], rightWing, 1);

  for (const s of [-1, 1]) {
    ellipsoid(s * 6, 60, 1, 4, 3, 4, armor, "metal");
    v.set(s * 8, 62, 3, brass, "metal");
  }

  // Arched neck.
  const neckPts = [
    [0, 62, 1, 5],
    [-1, 66, 3, 5],
    [-2, 70, 5, 4],
    [0, 73, 7, 5]
  ];
  for (const p of neckPts) {
    ellipsoid(p[0], p[1], p[2], p[3], p[3] + 1, p[3], scales);
  }

  const neckBands = [[-1, 64, 7], [-1, 68, 9], [0, 72, 11]];
  for (const b of neckBands) {
    for (let x = -3; x <= 3; x++) {
      v.set(b[0] + x, b[1], b[2], armor, "metal");
      v.set(b[0] + x, b[1] + 1, b[2], armor2, "metal");
    }
    v.set(b[0] - 3, b[1] + 1, b[2], brass, "metal");
    v.set(b[0] + 3, b[1] + 1, b[2], brass, "metal");
    v.set(b[0], b[1] + 1, b[2] + 1, brass, "metal");
  }

  const neckRidge = [[-1, 64, -2], [-2, 68, 0], [-1, 72, 2]];
  for (const p of neckRidge) {
    const tip = [p[0] - 1, p[1] + 3, p[2] - 3];
    tapered(p, tip, 1, 0, darkScales);
    v.set(tip[0], tip[1], tip[2], bone);
  }

  // Horned head, open jaws, brow ridges, and glowing eyes.
  ellipsoid(0, 77, 10, 7, 6, 7, scales);
  ellipsoid(-4, 78, 12, 3, 4, 4, darkScales);
  ellipsoid(4, 78, 12, 3, 4, 4, darkScales);
  ellipsoid(0, 72, 18, 4, 1, 4, "#2a1520");
  ellipsoid(0, 76, 17, 5, 3, 6, scales);
  ellipsoid(0, 76, 22, 4, 2, 2, darkScales);
  ellipsoid(0, 69, 16, 5, 2, 6, darkScales);
  ellipsoid(0, 69, 21, 4, 1, 2, darkScales);
  v.box(-3, 71, 21, 3, 73, 22, "#2a1520");

  for (const s of [-1, 1]) {
    ellipsoid(s * 4, 81, 13, 3, 1, 2, darkScales);

    const ex = s * 4;
    v.box(ex - 1, 78, 14, ex + 1, 80, 15, "#21151d");
    v.box(ex - 1, 78, 16, ex + 1, 79, 16, "#ffcf33", "emissive");
    v.set(ex, 79, 17, "#fff28a", "emissive");
    v.set(ex + s, 80, 16, "#ff7a1a", "emissive");

    tapered([s * 5, 81, 9], [s * 8, 86, 6], 2, 2, darkScales);
    tapered([s * 8, 86, 6], [s * 11, 91, 2], 2, 1, bone);
    tapered([s * 11, 91, 2], [s * 13, 95, -1], 1, 0, bone);
    tapered([s * 6, 76, 8], [s * 12, 79, 4], 1, 0, bone);
    tapered([s * 6, 74, 9], [s * 11, 73, 5], 1, 0, darkScales);

    v.set(s * 2, 77, 23, "#1c1820");
    for (const z of [16, 18, 20]) {
      v.set(s * 3, 74, z, bone);
      v.set(s * 4, 71, z, bone);
    }
    v.line(s * 2, 74, 20, s * 2, 72, 22, bone);
    v.line(s * 4, 71, 18, s * 4, 73, 20, bone);
  }

  // Layered emissive flame bursting from the mouth.
  function flameBlob(cx, cy, cz, rx, ry, rz) {
    ellipsoid(cx, cy, cz, rx, ry, rz,
              ["#ff4d1a", "#ff641c", "#ff7b1c"], "emissive");
    ellipsoid(cx - 0.5, cy + 0.5, cz + 1.5,
              Math.max(1, rx * 0.62), Math.max(1, ry * 0.62), Math.max(1, rz * 0.7),
              ["#ffb300", "#ffd54a"], "emissive");
    ellipsoid(cx - 0.5, cy + 0.5, cz + 2.5,
              Math.max(1, rx * 0.3), Math.max(1, ry * 0.35), Math.max(1, rz * 0.4),
              "#fff3a6", "emissive");
  }

  flameBlob(0, 72, 24, 4, 3, 4);
  flameBlob(-2, 74, 28, 4, 4, 5);
  flameBlob(-5, 77, 32, 4, 5, 5);
  flameBlob(-9, 80, 35, 3, 5, 5);
  flameBlob(-12, 84, 37, 2, 4, 4);
  flameBlob(2, 69, 27, 3, 3, 4);
  flameBlob(4, 67, 31, 2, 3, 4);
  flameBlob(-10, 75, 29, 3, 3, 4);
  flameBlob(-5, 83, 31, 2, 4, 4);

  const sparks = [
    [-15, 88, 39, "#ffd54a"],
    [-8, 89, 37, "#fff3a6"],
    [-17, 81, 34, "#ff7b1c"],
    [1, 79, 34, "#ffd54a"],
    [5, 72, 34, "#ff8c1a"],
    [-4, 89, 35, "#fff3a6"],
    [-13, 91, 38, "#ffb300"],
    [-18, 85, 36, "#ff5a1f"],
    [2, 66, 33, "#ffd54a"]
  ];
  for (const s of sparks) {
    v.set(s[0], s[1], s[2], s[3], "emissive");
  }
}
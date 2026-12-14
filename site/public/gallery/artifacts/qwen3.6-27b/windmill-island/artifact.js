function build(v) {
  const R = () => Math.random();
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const hx = (c) => clamp(c, 0, 255).toString(16).padStart(2, '0');
  const rgb = (r, g, b) => '#' + hx(r) + hx(g) + hx(b);
  const vr = (base, range) => base + Math.floor(R() * range);

  const iRX = 30, iRZ = 26;

  // ===== ISLAND TOP: grass surface + dirt layers =====
  for (let y = 0; y >= -2; y--) {
    const sx = (y === -2) ? iRX - 2 : iRX;
    const sz = (y === -2) ? iRZ - 2 : iRZ;
    for (let x = -sx - 1; x <= sx + 1; x++) {
      for (let z = -sz - 1; z <= sz + 1; z++) {
        if ((x * x) / (sx * sx) + (z * z) / (sz * sz) > 1.03) continue;
        if (y === 0) {
          v.set(x, y, z, rgb(vr(28, 30), vr(105, 70), vr(20, 26)), "matte");
        } else {
          v.set(x, y, z, rgb(vr(128, 22), vr(85, 18), vr(34, 10)), "matte");
        }
      }
    }
  }

  // ===== GRASS TUFTS & WILDFLOWERS =====
  for (let i = 0; i < 55; i++) {
    const x = Math.floor(R() * 2 * iRX - iRX);
    const z = Math.floor(R() * 2 * iRZ - iRZ);
    if ((x * x) / (iRX * iRX) + (z * z) / (iRZ * iRZ) > 0.92) continue;
    if (R() < 0.5) {
      v.set(x, 1, z, rgb(vr(20, 24), vr(80, 105), vr(12, 22)), "matte");
    } else {
      const pal = ["#ff4466", "#ffee22", "#f080d8", "#ffffff", "#aa55ee", "#ff9933"];
      v.set(x, 1, z, pal[Math.floor(R() * pal.length)], "matte");
    }
  }

  // ===== ROCKY UNDERSIDE (tapering shell) =====
  for (let y = -3; y >= -22; y--) {
    const t = clamp((-y) / 22, 0, 1);
    const rx = (iRX - 1) * (1.1 - 0.85 * t) + R();
    const rz = (iRZ - 1) * (1.1 - 0.85 * t) + R();
    for (let x = -Math.ceil(rx) - 2; x <= Math.ceil(rx) + 2; x++) {
      for (let z = -Math.ceil(rz) - 2; z <= Math.ceil(rz) + 2; z++) {
        const d2 = (x * x) / (rx * rx + 0.01) + (z * z) / (rz * rz + 0.01);
        if (d2 > 1.05 || d2 < 0.7 + R() * 0.08) continue;
        const s = clamp(Math.floor(60 + (12 - d2 * 10) * 4 + R() * 10), 45, 128);
        v.set(x, y, z, rgb(s, clamp(s - 12, 33, 115), clamp(s - 30, 20, 78)), "matte");
      }
    }
  }

  // ===== BOTTOM POINT =====
  for (let y = -22; y >= -27; y--) {
    const r = Math.max(1, Math.floor(3.5 * (1 - (-y - 22) / 5)));
    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        if (dx * dx + dz * dz > r * r + 0.5) continue;
        const s = vr(68, 30);
        v.set(dx, y, dz, rgb(s, s - 8, clamp(s - 24, 22, 72)), "matte");
      }
    }
  }

  // ===== TRAILING ROOTS =====
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * 2 * Math.PI + R() * 0.5;
    let px = Math.cos(a) * iRX * 0.85;
    let pz = Math.sin(a) * iRZ * 0.85;
    const len = vr(7, 8);
    for (let step = 0; step < len; step++) {
      px += (R() - 0.5) * 2;
      pz += (R() - 0.5) * 2;
      const s = vr(50, 22);
      v.set(Math.round(px), -14 - step, Math.round(pz), rgb(s, s - 10, clamp(s - 22, 10, 48)), "matte");
    }
  }

  // ===== HANGING VINES =====
  for (let i = 0; i < 28; i++) {
    const a = R() * 2 * Math.PI;
    let vx = Math.cos(a) * iRX * clamp(0.86 + R() * 0.12, 0.86, 0.99);
    let vz = Math.sin(a) * iRZ * clamp(0.86 + R() * 0.12, 0.86, 0.99);
    const len = vr(3, 10);
    for (let step = 0; step < len; step++) {
      vx += (R() - 0.5);
      vz += (R() - 0.5);
      v.set(Math.round(vx), -1 - step, Math.round(vz), rgb(vr(14, 28), vr(88, 115), vr(12, 26)), "matte");
    }
  }

  // ===== WATERFALL =====
  const fX = 21, fZ = 1;

  // Pool (y=1)
  for (let px = -5; px <= 4; px++) {
    for (let pz = -3; pz <= 3; pz++) {
      if ((px * px) / 28 + (pz * pz) / 11 <= 1.0) {
        v.set(fX + px, 1, fZ + pz, "#4499cc", "glass");
      }
    }
  }

  // Stone rim
  for (let px = -6; px <= 5; px++) {
    for (let pz = -4; pz <= 4; pz++) {
      const d = (px * px) / 32 + (pz * pz) / 14;
      if (d <= 1.05 && ((px * px) / 30 + (pz * pz) / 12) > 1.1) {
        v.set(fX + px, 1, fZ + pz, rgb(vr(140, 35), vr(135, 30), vr(125, 25)), "matte");
      }
    }
  }

  // Cascading water
  for (let wy = -1; wy >= -12; wy--) {
    const spread = Math.max(0, Math.floor(Math.abs(wy) * 0.25));
    for (let ox = 3; ox <= 5 + spread; ox++) {
      for (let oz = -2 - spread * 0.2; oz <= 2 + spread * 0.2; oz++) {
        const ozc = Math.round(oz);
        if (Math.abs(ozc) > 3) continue;
        if (wy >= -2) {
          v.set(fX + ox, wy, fZ + ozc, rgb(vr(215, 35), vr(225, 30), 255), "glass");
        } else {
          v.set(fX + ox, wy, fZ + ozc, rgb(vr(18, 32), vr(78, 48), vr(168, 52)), "glass");
        }
      }
    }
  }

  // Splash at base
  for (let px = 3; px <= 7; px++) {
    for (let pz = -3; pz <= 3; pz++) {
      if (R() < 0.35) v.set(fX + px, -13, fZ + pz, "#dde8ff", "glass");
      if (R() < 0.2) v.set(fX + px, -12, fZ + pz, "#c0d8ee", "glass");
    }
  }

  // Reeds beside pool
  for (let i = 0; i < 6; i++) {
    const rx = fX - 5 + Math.floor(R() * 4);
    const rz = fZ - 3 + Math.floor(R() * 7);
    const h = 3 + Math.floor(R() * 3);
    for (let ry = 2; ry <= h + 1; ry++) {
      v.set(rx, ry, rz, rgb(vr(22, 28), vr(72, 52), vr(15, 20)), "matte");
    }
    v.set(rx, h + 2, rz, "#6a4a20", "matte");
  }

  // ===== COBBLESTONE PATH =====
  for (let pz = 0; pz <= 7; pz++) {
    const hw = 1 + Math.floor(pz / 4);
    for (let px = -hw; px <= hw; px++) {
      if ((px + pz * 3) % 2 === 0 || R() < 0.55) {
        const s = vr(88, 40);
        v.set(px, 0, -3 + pz, rgb(s, s - 5, clamp(s - 32, 40, 105)), "matte");
      }
    }
  }

  // ===== WINDMILL TOWER =====
  const tmX = 0, tmZ = -10;
  const tower = [
    [0, 6], [1, 6], [2, 5], [3, 5], [4, 5], [5, 4],
    [6, 4], [7, 4], [8, 4], [9, 3], [10, 3], [11, 3],
    [12, 3], [13, 3], [14, 3], [15, 3], [16, 3], [17, 3]
  ];

  for (const [y, r] of tower) {
    const onFront = (dz) => dz === r;
    const onBack = (dz) => dz === -r;
    const onLeft = (dx) => dx === -r;
    const onRight = (dx) => dx === r;
    const isEdge = (dx, dz) => onFront(dz) || onBack(dz) || onLeft(dx) || onRight(dx);

    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        if (dx * dx + dz * dz > r * r + 1) continue;

        // Doorway carving (front face, y=0..3, center columns)
        if (y < 4 && Math.abs(dx) <= 1 && (dz === r || dz === r - 1)) continue;

        // Arched window positions
        if ((y === 5 || y === 10) && isEdge(dx, dz)) {
          const cf = onFront(dz) && Math.abs(dx) <= 1;
          const cb = onBack(dz) && Math.abs(dx) <= 1;
          const cl = onLeft(dx) && Math.abs(dz) <= 1;
          const cr = onRight(dx) && Math.abs(dz) <= 1;
          if (cf || cb || cl || cr) {
            v.set(tmX + dx, y, tmZ + dz, "#ffcc44", "emissive");
            continue;
          }
        }
        // Extra window on front at mid-height
        if (y === 7 && onFront(dz) && Math.abs(dx) <= 1) {
          v.set(tmX + dx, y, tmZ + dz, "#ffbb33", "emissive");
          continue;
        }

        // Timber vs stone
        const isFloorLine = (y === 0 || y === 2 || y === 5 || y === 7 || y === 11 || y === 15);
        const isCorner = (Math.abs(dx) === r && Math.abs(dz) === r);
        const isEdgeV = isEdge(dx, dz);

        if (isFloorLine || isCorner || isEdgeV) {
          v.set(tmX + dx, y, tmZ + dz, rgb(vr(82, 16), vr(54, 12), vr(28, 10)), "matte");
        } else {
          const s = vr(138, 32);
          v.set(tmX + dx, y, tmZ + dz, rgb(s, s - 6, clamp(s - 8, 92, 162)), "matte");
        }
      }
    }
  }

  // Doorway emissive interior (warm glow visible through opening)
  for (let dy = 0; dy <= 3; dy++) {
    const r = dy <= 1 ? 6 : 5;
    const emitZ = tmZ + r - 1;
    for (let dx = -1; dx <= 1; dx++) {
      v.set(tmX + dx, dy, emitZ, "#ffaa22", "emissive");
    }
  }
  // Wood door frame / header
  const hdrZ = tmZ + 5;
  for (let dx = -2; dx <= 2; dx++) v.set(tmX + dx, 4, hdrZ, "#5a3a1e", "matte");
  v.set(tmX - 1, 5, tmZ + 4, "#5a3a1e", "matte");
  v.set(tmX, 5, tmZ + 4, "#ffbb33", "emissive");
  v.set(tmX + 1, 5, tmZ + 4, "#5a3a1e", "matte");

  // ===== CHIMNEY =====
  for (let cy = 24; cy <= 29; cy++) {
    v.set(tmX + 2, cy, tmZ - 2, rgb(vr(118, 18), vr(80, 14), vr(62, 10)), "matte");
    if (cy > 27 && R() < 0.35) {
      v.set(tmX + 3 + Math.round(R() * 2 - 1), cy + 1, tmZ - 2 - Math.round(R()), "#aab", "glass");
    }
  }

  // ===== CONICAL SHINGLED ROOF =====
  for (let y = 18; y <= 27; y++) {
    const t = (y - 18) / 9;
    const rf = Math.max(0.5, 5.5 * (1 - t));
    const ri = Math.ceil(rf) + 1;
    for (let dx = -ri; dx <= ri; dx++) {
      for (let dz = -ri; dz <= ri; dz++) {
        if (dx * dx + dz * dz > rf * rf + 0.8 + R() * 0.3) continue;
        const shade = vr(42, 20);
        v.set(tmX + dx, y, tmZ + dz, rgb(clamp(shade + 16, 40, 90), shade, clamp(shade - 10, 18, 58)), "matte");
      }
    }
  }
  // Roof peak
  v.set(tmX, 28, tmZ, "#2e1a08", "matte");
  v.set(tmX, 29, tmZ, "#3a2010", "matte");

  // ===== WINDMILL SHAFT & HUB =====
  const hubZ = tmZ + 10;
  const hubY = 14;

  // Shaft projecting from tower front toward +z
  for (let sz = tmZ + 6; sz <= hubZ; sz++) {
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        if (dx * dx + dy * dy <= 1.5) {
          v.set(tmX + dx, hubY + dy, sz, "#5a3518", "matte");
        }
      }
    }
  }

  // Hub (bulky center at shaft end)
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      if (dx * dx + dy * dy <= 5) {
        v.set(tmX + dx, hubY + dy, hubZ, "#4a2810", "matte");
      }
    }
  }
  // Hub cap
  v.set(tmX, hubY, hubZ + 1, "#3a1a08", "matte");

  // ===== FOUR ANGLED LATTICE SAILS =====
  // Blades spread in vertical x-y plane at hubZ, angled ~45º (aerodynamic)
  const blades = [[1, 1], [1, -1], [-1, -1], [-1, 1]];

  for (const [sdx, sdy] of blades) {
    for (let step = 1; step <= 9; step++) {
      const bx = tmX + sdx * step;
      const by = hubY + sdy * step;
      // Blade width tapers toward tip
      const hw = Math.max(0, 2 - Math.floor(step / 4));

      for (let w = -hw; w <= hw; w++) {
        // Perpendicular offset in x-y plane
        const px = bx + sdy * w;
        const py = by - sdx * w;

        if (w === -hw || w === hw) {
          v.set(px, py, hubZ, "#3a1a08", "matte"); // dark wood frame rail
        } else if (step > 1 && step <= 8) {
          const cloth = R() < 0.1 ? "#d0c4a8" : "#ece0c4";
          v.set(px, py, hubZ, cloth, "matte"); // pale canvas cloth
        }
      }

      // Cross-bracing lattice (x-pattern in the blade)
      if (step % 2 === 0 && hw >= 1) {
        for (let w = -hw + 1; w < hw; w++) {
          const px = bx + sdy * w;
          const py = by - sdx * w;
          if (R() < 0.3) v.set(px, py, hubZ, "#4a2815", "matte");
        }
      }
    }
    // Blade tip finial
    const tipX = tmX + sdx * 9;
    const tipY = hubY + sdy * 9;
    v.set(tipX, tipY, hubZ, "#2a0a00", "matte");
  }

  // ===== TREES =====
  const trees = [
    { x: -18, z: 11 }, { x: -10, z: -16 },
    { x: 14, z: -14 }, { x: -22, z: -5 }
  ];

  for (const tree of trees) {
    const tx = tree.x, tz = tree.z;
    if ((tx * tx) / (iRX * iRX) + (tz * tz) / (iRZ * iRZ) > 0.85) continue;
    const tH = 6 + Math.floor(R() * 3);

    // Trunk
    for (let ty = 1; ty <= tH; ty++) {
      v.set(tx, ty, tz, rgb(vr(60, 20), vr(38, 12), vr(18, 8)), "matte");
      if (R() < 0.2) v.set(tx + (R() < 0.5 ? 1 : -1), ty, tz, rgb(vr(62, 18), vr(40, 10), vr(20, 8)), "matte");
    }

    // Canopy: clusters of overlapping spheres
    const cR = 3 + Math.floor(R() * 2);
    const clusters = [
      { ox: 0, oy: tH + 2, oz: 0, r: cR },
      { ox: 1, oy: tH + 1, oz: 1, r: cR - 1 },
      { ox: -1, oy: tH + 3, oz: -1, r: cR - 1 }
    ];
    for (const cl of clusters) {
      for (let dx = -cl.r; dx <= cl.r; dx++) {
        for (let dy = -cl.r; dy <= cl.r; dy++) {
          for (let dz = -cl.r; dz <= cl.r; dz++) {
            if (dx * dx + dy * dy + dz * dz > cl.r * cl.r + 0.5) continue;
            const g = vr(75, 95);
            v.set(tx + cl.ox + dx, cl.oy + dy, tz + cl.oz + dz, rgb(vr(18, 25), g, vr(12, 28)), "matte");
          }
        }
      }
    }
  }

  // ===== SHRUBS =====
  const shrubs = [
    [-5, 7], [9, -10], [-20, 3], [12, 14],
    [-14, -13], [19, 7], [-7, -7], [8, 10],
    [-24, 2], [16, -8], [-12, 17], [22, -2],
    [-3, -15], [5, 17], [-16, 16]
  ];

  for (const [sx, sz] of shrubs) {
    if ((sx * sx) / (iRX * iRX) + (sz * sz) / (iRZ * iRZ) > 0.88) continue;
    const r = 1 + Math.floor(R() * 1.5);
    for (let dx = -r; dx <= r; dx++) {
      for (let dy = 0; dy <= r; dy++) {
        for (let dz = -r; dz <= r; dz++) {
          if (dx * dx + dy * dy + dz * dz > r * r + 0.3) continue;
          const g = vr(78, 108);
          v.set(sx + dx, dy, sz + dz, rgb(vr(18, 32), g, vr(14, 30)), "matte");
        }
      }
    }
  }

  // ===== DECORATIVE ROCKS =====
  for (let i = 0; i < 10; i++) {
    const rx = Math.floor(R() * 2 * iRX - iRX);
    const rz = Math.floor(R() * 2 * iRZ - iRZ);
    if ((rx * rx) / (iRX * iRX) + (rz * rz) / (iRZ * iRZ) > 0.82) continue;
    const s = vr(105, 42);
    v.set(rx, 1, rz, rgb(s, s - 5, clamp(s - 14, 68, 132)), "matte");
    if (R() < 0.4) {
      v.set(rx + 1, 1, rz, rgb(clamp(s + 12, 80, 165), s, clamp(s - 8, 68, 132)), "matte");
      if (R() < 0.3) v.set(rx, 2, rz, rgb(clamp(s - 10, 55, 120), s - 12, clamp(s - 20, 58, 122)), "matte");
    }
  }

  // ===== LANTERN POST =====
  const lX = 3, lZ = 5;
  for (let ly = 1; ly <= 3; ly++) v.set(lX, ly, lZ, "#5a4020", "matte");
  v.set(lX, 4, lZ, "#ffdd44", "emissive");
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 0]]) {
    if (dx === 0 && dz === 0) v.set(lX, 5, lZ, "#ffbb22", "emissive");
    else v.set(lX + dx, 4, lZ + dz, "#ffcc33", "emissive");
  }

  // ===== WOODPILE near door =====
  for (let ly = 0; ly <= 1; ly++) {
    for (let lx = -4; lx <= -3; lx++) {
      for (let lz = 5; lz <= 7; lz++) {
        v.set(lx, ly, lz, rgb(vr(68, 18), vr(44, 10), vr(24, 8)), "matte");
      }
    }
  }

  // ===== MUSHROOMS =====
  for (let i = 0; i < 6; i++) {
    const mx = Math.floor(R() * 22 - 11);
    const mz = Math.floor(R() * 22 - 11);
    if ((mx * mx) / (iRX * iRX) + (mz * mz) / (iRZ * iRZ) > 0.7) continue;
    v.set(mx, 1, mz, "#e0d8d0", "matte");
    v.set(mx, 2, mz, "#dd3333", "matte");
    if (R() < 0.4) v.set(mx + 1, 2, mz, "#dd3333", "matte");
    if (R() < 0.3) v.set(mx, 2, mz + 1, "#dd3333", "matte");
  }

  // ===== FENCE POSTS ALONG PATH =====
  for (let pz = 1; pz <= 6; pz++) {
    for (const side of [-2, 2]) {
      v.set(tmX + side * 2, 1, -3 + pz, "#6a4a28", "matte");
      if (pz % 2 === 1) v.set(tmX + side * 2, 2, -3 + pz, "#5a3a20", "matte");
    }
  }
  // Fence rails
  v.line(tmX - 4, 2, -2, tmX - 4, 2, 3, "#6a4a28", "matte");
  v.line(tmX + 4, 2, -2, tmX + 4, 2, 3, "#6a4a28", "matte");
}
function build(v) {
  // =========================================
  // HELPERS
  // =========================================
  function rr() { return Math.random(); }
  function inCircle(x, z, r) { return x * x + z * z <= r * r; }

  // =========================================
  // GROUND & RUINS EMBANKMENT
  // =========================================
  // Earthy ground around tower
  for (let x = -15; x <= 15; x++) {
    for (let z = -15; z <= 15; z++) {
      if (x * x + z * z > 64) {
        let h = Math.max(0, Math.floor((rr() - 0.5) * 2));
        let col = rr() > 0.6 ? "#4a5a3a" : rr() > 0.3 ? "#5a6a3a" : "#6a7a4a";
        v.set(x, h, z, col, "matte");
      }
    }
  }

  // =========================================
  // CASTLE TOWER — main cylindrical body
  // =========================================
  v.cylinder(0, 0, 0, 7, 32, "#6b6b73", "matte");

  // Organic color variation on tower surface
  for (let y = 0; y < 32; y++) {
    for (let a = 0; a < Math.PI * 2; a += 0.4) {
      let rx = Math.round(7 * Math.cos(a));
      let rz = Math.round(7 * Math.sin(a));
      let r = rr();
      let col;
      if (r < 0.08)      col = "#5e5e66";
      else if (r < 0.15) col = "#7a7a82";
      else continue;
      v.set(rx, y, rz, col, "matte");
      // Moss patches lower on tower
      if (y < 15 && r > 0.7) col = "#4a6b3a";
    }
  }

  // Broken wall section (missing chunk on front-right)
  for (let y = 8; y <= 18; y++) {
    for (let x = 3; x <= 7; x++) {
      for (let z = 3; z <= 7; z++) {
        if (inCircle(x, z, 7)) v.clear(x, y, z);
      }
    }
  }
  // Exposed inner layer at broken wall
  for (let y = 9; y <= 17; y++) {
    for (let x = 4; x <= 6; x++) {
      for (let z = 4; z <= 6; z++) {
        if (inCircle(x, z, 5)) v.set(x, y, z, "#5a6a5a", "matte");
      }
    }
  }

  // Arched doorway (front face, z=7)
  for (let y = 0; y <= 11; y++) {
    for (let x = -2; x <= 2; x++) {
      if (y <= 8 || (y <= 10 && Math.abs(x) <= 1)) {
        v.clear(x, y, 7);
        if (y > 0) v.clear(x, y, 6);
      }
    }
  }
  // Doorway frame
  v.set(-3, 5, 7, "#5e5e66", "matte");
  v.set(3, 5, 7, "#5e5e66", "matte");
  v.set(0, 12, 7, "#5e5e66", "matte");
  // Inner darkness
  for (let y = 0; y <= 8; y++) {
    v.set(0, y, 4, "#222", "matte");
  }

  // Window slit on left face
  for (let y = 14; y <= 22; y++) {
    v.clear(-7, y, 0);
    v.clear(-6, y, 0);
    v.set(-6, y, -1, "#1a1a1a", "matte"); // deep interior
  }
  // Window frame top
  v.box(-7, 22, -1, -7, 23, 1, "#5e5e66", "matte");

  // =========================================
  // TOP PLATFORM & CRUMBLED CRENELLATIONS
  // =========================================
  // Wider top platform (collapsed rim)
  for (let x = -9; x <= 9; x++) {
    for (let z = -9; z <= 9; z++) {
      if (x * x + z * z <= 72) {
        let h = 32 + (rr() > 0.4 ? 0 : -1);
        v.set(x, h, z, rr() > 0.5 ? "#6b6b73" : "#5e5e66", "matte");
      }
    }
  }

  // Broken crenellations around the rim
  for (let a = 0; a < Math.PI * 2; a += 0.45) {
    if (rr() > 0.3) {
      let cx = Math.round(8 * Math.cos(a));
      let cz = Math.round(8 * Math.sin(a));
      let h = 33 + Math.floor(rr() * 4);
      v.box(cx, 33, cz, cx, h, cz, "#6b6b73", "matte");
      // Moss cap
      v.set(cx, h, cz, "#4a6b3a", "matte");
    }
  }

  // =========================================
  // RUBBLE AT BASE
  // =========================================
  for (let i = 0; i < 50; i++) {
    let angle = rr() * Math.PI * 2;
    let dist = 8 + rr() * 7;
    let rx = Math.round(Math.cos(angle) * dist);
    let rz = Math.round(Math.sin(angle) * dist);
    let ry = Math.floor(rr() * 3);
    let dx = Math.floor(rr() * 2);
    let dz = Math.floor(rr() * 2);
    let col = rr() > 0.5 ? "#6b6b73" : rr() > 0.5 ? "#5e5e66" : "#7a7a82";
    v.box(rx, ry, rz, rx + dx, ry, rz + dz, col, "matte");
  }

  // Large fallen stone pieces
  v.box(-10, 0, -2, -7, 1, 2, "#6b6b73", "matte");
  v.box(8, 0, -6, 11, 2, -3, "#5e5e66", "matte");
  v.box(6, 0, 9, 9, 1, 11, "#7a7a82", "matte");

  // =========================================
  // CREPING VINES
  // =========================================
  for (let vi = 0; vi < 14; vi++) {
    let sa = rr() * Math.PI * 2;
    let sy = Math.floor(rr() * 28);
    for (let j = 0; j < 6 + Math.floor(rr() * 12); j++) {
      let vy = sy + j;
      let va = sa + (rr() - 0.5) * 0.6;
      let vx = Math.round(7.5 * Math.cos(va));
      let vz = Math.round(7.5 * Math.sin(va));
      v.set(vx, vy, vz, rr() > 0.35 ? "#3a7a2a" : "#2a5a1a", "matte");
      // Occasional leaf clusters
      if (j % 3 === 0 && rr() > 0.5) {
        v.set(vx + 1, vy, vz, "#4a9a3a", "matte");
        v.set(vx, vy + 1, vz + 1, "#4a9a3a", "matte");
      }
    }
  }

  // =========================================
  // DRAGON — perched on tower top
  // =========================================
  const BY = 34;   // body base y
  const BODY = "#2d5a2d";   // dark green base
  const BELLY = "#4a8a4a";  // lighter belly
  const RIDGE = "#1a3a1a";  // dark spine/horns
  const WINGM = "#3a5a3a";  // wing membrane
  const WINGB = "#2a4a2a";  // wing bone
  const SCARLET = "#cc2222"; // accent

  // === TORSO ===
  // Main body mass
  v.box(-4, BY, -3, 4, BY + 12, 6, BODY, "matte");
  v.box(-3, BY + 1, -2, 3, BY + 11, 7, BELLY, "matte");
  // Chest plate (lighter armored front)
  v.box(-2, BY + 3, 5, 2, BY + 9, 7, "#5aaa5a", "matte");
  // Belly segmentation
  for (let y = BY + 2; y <= BY + 10; y += 2) {
    v.box(-2, y, 4, 2, y, 7, "#3a7a3a", "matte");
  }

  // === SPINAL RIDGES (back of body) ===
  for (let y = BY + 1; y <= BY + 12; y++) {
    v.set(0, y, -4, RIDGE, "matte");
    if (y % 2 === 0) {
      v.box(-1, y, -4, 1, y, -4, RIDGE, "matte");
      v.set(0, y + 1, -4, RIDGE, "matte");
    }
  }

  // === CLAWED FEET gripping tower rim ===
  // Left foot
  v.box(-6, 32, -1, -3, 33, 2, BODY, "matte");
  v.set(-7, 31, -1, "#1a3a1a", "matte"); // claw
  v.set(-7, 31, 0, "#1a3a1a", "matte");
  v.set(-7, 31, 1, "#1a3a1a", "matte");
  v.set(-6, 31, 2, "#1a3a1a", "matte");
  // Right foot
  v.box(3, 32, -1, 6, 33, 2, BODY, "matte");
  v.set(7, 31, -1, "#1a3a1a", "matte");
  v.set(7, 31, 0, "#1a3a1a", "matte");
  v.set(7, 31, 1, "#1a3a1a", "matte");
  v.set(6, 31, 2, "#1a3a1a", "matte");

  // === TAIL — coils around tower ===
  // Define tail path from rear, wrapping right side of tower
  const tailPts = [
    { x: 0,  y: BY - 1,  z: -3 },
    { x: 0,  y: BY - 3,  z: -4 },
    { x: 1,  y: BY - 5,  z: -5 },
    { x: 3,  y: BY - 6,  z: -5 },
    { x: 5,  y: BY - 6,  z: -4 },
    { x: 7,  y: BY - 5,  z: -2 },
    { x: 8,  y: BY - 3,  z: 0 },
    { x: 8,  y: BY - 1,  z: 2 },
    { x: 7,  y: BY + 1,  z: 4 },
    { x: 6,  y: BY + 2,  z: 4 },
    { x: 5,  y: BY,      z: 5 },
    { x: 4,  y: BY - 2,  z: 5 },
    { x: 3,  y: BY - 3,  z: 4 },
    { x: 2,  y: BY - 4,  z: 3 },
  ];
  for (let i = 0; i < tailPts.length; i++) {
    let p = tailPts[i];
    let thick = Math.max(1, 2 - Math.floor(i / 5));
    for (let dx = -thick; dx <= thick; dx++) {
      for (let dy = -thick; dy <= thick; dy++) {
        for (let dz = -thick; dz <= thick; dz++) {
          if (dx * dx + dy * dy + dz * dz <= thick * thick + 1) {
            v.set(p.x + dx, p.y + dy, p.z + dz, BODY, "matte");
          }
        }
      }
    }
    // Tail spikes along upper side
    if (i % 2 === 0) {
      v.set(p.x, p.y + thick + 1, p.z, RIDGE, "matte");
    }
    // Belly scales lighter
    if (thick >= 1 && i < tailPts.length - 2) {
      v.set(p.x, p.y - 1, p.z + 1, BELLY, "matte");
    }
  }
  // Tail stinger tip
  let tip = tailPts[tailPts.length - 1];
  v.set(tip.x, tip.y, tip.z - 1, RIDGE, "matte");
  v.set(tip.x, tip.y - 1, tip.z - 1, RIDGE, "matte");

  // === NECK — arches up and forward from body top ===
  // Neck curve: from top of torso (y=BY+12, z~6) up to head area
  const neckPts = [];
  for (let t = 0; t <= 1; t += 0.06) {
    let ny = BY + 12 + t * 14;
    let nz = 6 + t * 10;
    let nx = Math.sin(t * Math.PI * 0.6) * 0.5;
    neckPts.push({ x: Math.round(nx), y: Math.round(ny), z: Math.round(nz) });
  }
  for (let i = 0; i < neckPts.length; i++) {
    let p = neckPts[i];
    let thick = i < 3 ? 2 : i < neckPts.length - 4 ? 2 : 1;
    for (let dx = -thick; dx <= thick; dx++) {
      for (let dy = -thick; dy <= thick; dy++) {
        for (let dz = -thick; dz <= thick; dz++) {
          if (dx * dx + dy * dy + dz * dz <= thick * thick + 1) {
            v.set(p.x + dx, p.y + dy, p.z + dz, BELLY, "matte");
          }
        }
      }
    }
  }

  // === HEAD ===
  let hY = BY + 26; // ~60
  let hZ = 16;

  // Skull / cranium
  v.box(-3, hY, hZ - 1, 3, hY + 3, hZ + 2, BODY, "matte");
  // Forehead ridge
  v.set(0, hY + 3, hZ, RIDGE, "matte");
  v.set(0, hY + 3, hZ + 1, RIDGE, "matte");

  // Snout narrowing forward
  for (let z = hZ + 2; z <= hZ + 9; z++) {
    let w = Math.max(1, 2 - Math.floor((z - hZ - 2) / 3));
    v.box(-w, hY + 1, z, w, hY + 2, z, BODY, "matte"); // upper jaw
    v.box(-w, hY, z, w, hY, z, "#2a4a2a", "matte");     // lower jaw
    // Nostril
    if (z === hZ + 8) {
      v.clear(-1, hY + 2, z);
      v.clear(1, hY + 2, z);
    }
  }

  // Open mouth cavity
  v.clear(-1, hY + 1, hZ + 3);
  v.clear(0, hY + 1, hZ + 3);
  v.clear(1, hY + 1, hZ + 3);
  v.clear(-1, hY + 2, hZ + 3);
  v.clear(1, hY + 2, hZ + 3);

  // Teeth
  v.set(-1, hY + 3, hZ + 3, "#eee", "matte");
  v.set(1, hY + 3, hZ + 3, "#eee", "matte");
  v.set(-1, hY + 3, hZ + 4, "#ddd", "matte");
  v.set(1, hY + 3, hZ + 4, "#ddd", "matte");
  // Lower teeth
  v.set(-1, hY, hZ + 3, "#ddd", "matte");
  v.set(1, hY, hZ + 3, "#ddd", "matte");

  // === HORNS ===
  // Left horn — curving up and back
  for (let i = 0; i < 8; i++) {
    let hx = Math.round(-3 - i * 0.3);
    let hy = hY + 3 + i;
    let hz = Math.round(hZ - 2 - i * 0.5);
    v.set(hx, hy, hz, RIDGE, "matte");
    if (i < 4) v.set(hx + 1, hy, hz, RIDGE, "matte");
  }
  // Right horn
  for (let i = 0; i < 8; i++) {
    let hx = Math.round(3 + i * 0.3);
    let hy = hY + 3 + i;
    let hz = Math.round(hZ - 2 - i * 0.5);
    v.set(hx, hy, hz, RIDGE, "matte");
    if (i < 4) v.set(hx - 1, hy, hz, RIDGE, "matte");
  }
  // Smaller brow horns
  for (let i = 0; i < 5; i++) {
    v.set(-2, hY + 4 + i, hZ, RIDGE, "matte");
    v.set(2, hY + 4 + i, hZ, RIDGE, "matte");
  }

  // Ear / sail frills on sides of head
  v.box(-5, hY + 1, hZ - 3, -4, hY + 5, hZ - 1, BELLY, "matte");
  v.box(4, hY + 1, hZ - 3, 5, hY + 5, hZ - 1, BELLY, "matte");
  // Frill ribs
  for (let y = hY + 2; y <= hY + 4; y++) {
    v.set(-5, y, hZ - 2, BODY, "matte");
    v.set(5, y, hZ - 2, BODY, "matte");
  }

  // === GLOWING EYES (emissive) ===
  v.set(-2, hY + 2, hZ + 3, "#ffdd00", "emissive");
  v.set(2, hY + 2, hZ + 3, "#ffdd00", "emissive");
  v.set(-2, hY + 2, hZ + 4, "#ffee44", "emissive");
  v.set(2, hY + 2, hZ + 4, "#ffee44", "emissive");
  // Eye glow halos
  v.set(-3, hY + 2, hZ + 3, "#ffaa00", "emissive");
  v.set(3, hY + 2, hZ + 3, "#ffaa00", "emissive");
  v.set(-2, hY + 3, hZ + 3, "#ffaa00", "emissive");
  v.set(2, hY + 3, hZ + 3, "#ffaa00", "emissive");
  v.set(-2, hY + 1, hZ + 3, "#ffaa00", "emissive");
  v.set(2, hY + 1, hZ + 3, "#ffaa00", "emissive");

  // === WINGS — large bat-like, spread asymmetrically ===
  // ---- LEFT WING (higher spread) ----
  // Bone arm
  v.line(-3, BY + 9, 2, -12, BY + 18, 8, WINGB, "matte");
  v.line(-12, BY + 18, 8, -20, BY + 22, 3, WINGB, "matte");
  v.line(-12, BY + 18, 8, -24, BY + 19, 12, WINGB, "matte");
  v.line(-12, BY + 18, 8, -22, BY + 13, 14, WINGB, "matte");
  v.line(-12, BY + 18, 8, -16, BY + 10, 16, WINGB, "matte");

  // Wing membrane fill — left wing (swept surface)
  for (let fy = BY + 9; fy <= BY + 22; fy++) {
    let t = (fy - (BY + 9)) / 13;
    for (let fz = 0; fz <= 16; fz++) {
      let maxW = t * 20;
      let minW = Math.abs(fz - 8) * 0.8;
      for (let wx = Math.max(-24, -Math.round(maxW - 2)); wx <= -3; wx++) {
        if (Math.random() > 0.35) {
          let col = rr() > 0.6 ? WINGM : "#2a4a3a";
          v.set(wx, fy, fz, col, "matte");
        }
      }
    }
  }

  // ---- RIGHT WING (asymmetric — slightly lower, more spread outward) ----
  v.line(3, BY + 9, 2, 14, BY + 16, 5, WINGB, "matte");
  v.line(14, BY + 16, 5, 22, BY + 20, 0, WINGB, "matte");
  v.line(14, BY + 16, 5, 26, BY + 17, 10, WINGB, "matte");
  v.line(14, BY + 16, 5, 23, BY + 11, 14, WINGB, "matte");
  v.line(14, BY + 16, 5, 18, BY + 9, 16, WINGB, "matte");

  // Wing membrane fill — right wing
  for (let fy = BY + 9; fy <= BY + 20; fy++) {
    let t = (fy - (BY + 9)) / 11;
    for (let fz = 0; fz <= 16; fz++) {
      for (let wx = 3; wx <= 26 * t + 3; wx++) {
        if (Math.random() > 0.35) {
          let col = rr() > 0.6 ? "#4a6a4a" : "#3a5a3a";
          v.set(wx, fy, fz, col, "matte");
        }
      }
    }
  }

  // Wing webbing detail — thin membrane strands
  for (let wing = -1; wing <= 1; wing += 2) {
    for (let s = 0; s < 8; s++) {
      let sy = BY + 10 + s * 2;
      let sx0 = wing * (4 + s);
      let sx1 = wing * (6 + s * 1.5);
      let sz = 4 + Math.random() * 8;
      v.line(Math.round(sx0), sy, Math.round(sz), Math.round(sx1), sy + 1, Math.round(sz + 1), WINGM, "matte");
    }
  }

  // =========================================
  // FIRE BREATH — erupting from jaws forward
  // =========================================
  const fBaseZ = hZ + 9; // where flame starts

  // Core flame column (brightest, innermost)
  v.box(-1, hY + 1, fBaseZ, 1, hY + 2, fBaseZ + 3, "#fff4cc", "emissive");
  v.box(-2, hY, fBaseZ, 2, hY + 3, fBaseZ + 5, "#ffee44", "emissive");
  v.box(-3, hY - 1, fBaseZ + 2, 3, hY + 4, fBaseZ + 8, "#ffcc00", "emissive");
  v.box(-3, hY - 1, fBaseZ + 4, 3, hY + 4, fBaseZ + 12, "#ff9900", "emissive");
  v.box(-2, hY, fBaseZ + 8, 2, hY + 3, fBaseZ + 16, "#ff6600", "emissive");
  v.box(-1, hY + 1, fBaseZ + 12, 1, hY + 2, fBaseZ + 20, "#ff4400", "emissive");

  // Outer flame glow
  v.box(-4, hY - 2, fBaseZ + 3, 4, hY + 5, fBaseZ + 8, "#ff880066", "emissive");
  v.box(-5, hY - 2, fBaseZ + 6, 5, hY + 5, fBaseZ + 14, "#ff550066", "emissive");

  // Flame up-draft (smoky fire rising)
  for (let i = 0; i < 30; i++) {
    let fx = Math.round((rr() - 0.5) * 10);
    let fy = hY + 2 + Math.floor(rr() * 8);
    let fz = fBaseZ + 2 + Math.floor(rr() * 16);
    let col = rr() > 0.5 ? "#ffaa00" : rr() > 0.3 ? "#ff7700" : "#ff5500";
    v.set(fx, fy, fz, col, "emissive");
  }

  // Heat distortion glow on tower face near flame
  for (let y = 20; y <= 30; y++) {
    if (rr() > 0.6) {
      v.set(rr() > 0.5 ? 3 : -3, y, 7, "#ff660044", "emissive");
    }
  }

  // =========================================
  // ENVIRONMENTAL DETAILS
  // =========================================
  // Tower interior stone rings (visible through broken wall)
  for (let y = 10; y <= 16; y += 2) {
    v.set(5, y, 3, "#5a4a3a", "matte");
    v.set(5, y, 4, "#5a4a3a", "matte");
  }

  // Small stones and debris on tower top
  for (let i = 0; i < 12; i++) {
    let angle = rr() * Math.PI * 2;
    let dist = 3 + rr() * 5;
    let dx = Math.round(Math.cos(angle) * dist);
    let dz = Math.round(Math.sin(angle) * dist);
    v.set(dx, 33, dz, rr() > 0.5 ? "#5e5e66" : "#7a7a82", "matte");
  }

  // Dragon shed scales (subtle scattered pieces at base)
  for (let i = 0; i < 6; i++) {
    let sx = Math.round((rr() - 0.5) * 14);
    let sz = Math.round((rr() - 0.5) * 14);
    v.set(sx, 0, sz, "#3a6a3a", "matte");
  }

  // Small grass tufts around base
  for (let i = 0; i < 20; i++) {
    let gx = Math.round((rr() - 0.5) * 24);
    let gz = Math.round((rr() - 0.5) * 24);
    if (inCircle(gx, gz, 8) || inCircle(gx, gz, 14)) continue;
    v.set(gx, 0, gz, "#3a7a2a", "matte");
    v.set(gx, 1, gz, rr() > 0.5 ? "#4a9a3a" : "#3a7a2a", "matte");
  }

  // Weathered stone arch lintel fragments over doorway
  v.set(-3, 10, 7, "#5e5e66", "matte");
  v.set(3, 10, 7, "#5e5e66", "matte");
  v.set(-3, 9, 7, "#5e5e66", "matte");
  v.set(3, 9, 7, "#5e5e66", "matte");
  // Keystones (broken off)
  v.set(-2, 11, 7, "#5e5e66", "matte");
  // Missing top center (broken arch)
  v.clear(0, 11, 7);
  v.clear(-1, 11, 7);
  v.clear(1, 11, 7);

  // Mossy green top on some crenellations (already set above)
  // Additional moss drips from upper tower
  for (let i = 0; i < 8; i++) {
    let my = 22 + Math.floor(rr() * 7);
    let ma = rr() * Math.PI * 2;
    v.set(Math.round(7.5 * Math.cos(ma)), my, Math.round(7.5 * Math.sin(ma)), "#4a7a3a", "matte");
  }
}
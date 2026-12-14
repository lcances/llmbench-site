function build(v) {
  // === HELPERS ===
  const ballast = "#808070";
  const sleeper = "#6B4226";
  const rail = "#4a4a5a";
  const iron = "#2a2a2a";
  const darkIron = "#1a1a1a";
  const charcoal = "#2d2d2d";
  const brass = "#d4a030";
  const brassLight = "#e8c468";
  const copper = "#b87333";
  const steel = "#7a7a8a";
  const red = "#cc2222";
  const darkRed = "#8b1a1a";
  const glassColor = "#88bbdd";
  const cabWood = "#5c3a1e";
  const cabRoof = "#4a4a4a";
  const coal = "#1a1a1a";
  const coalHighlight = "#2a2a2a";
  const stone = "#888888";
  const ground = "#3d5c3a";

  // === GROUND & RAILWAY BED ===
  // Ground layer
  for (let x = -40; x <= 40; x++) {
    for (let z = -80; z <= 80; z++) {
      v.set(x, -1, z, ground);
    }
  }

  // Gravel ballast bed (wider)
  for (let x = -14; x <= 14; x++) {
    for (let z = -70; z <= 70; z++) {
      if (Math.abs(x) <= 13 && z >= -68 && z <= 68) {
        v.set(x, 0, z, ballast);
      }
    }
  }
  // Ballast depth
  for (let x = -12; x <= 12; x++) {
    for (let z = -68; z <= 68; z++) {
      v.set(x, -1, z, ballast);
    }
  }

  // Wooden crossties/sleepers
  for (let z = -65; z <= 65; z += 3) {
    v.box(-10, 0, z, -5, 0, z, sleeper);
    v.box(5, 0, z, 10, 0, z, sleeper);
  }

  // Twin steel rails
  for (let z = -70; z <= 70; z++) {
    v.set(-7, 1, z, rail, "metal");
    v.set(-6, 1, z, rail, "metal");
    v.set(6, 1, z, rail, "metal");
    v.set(7, 1, z, rail, "metal");
    // Rail head highlight
    if (z % 3 === 0) {
      v.set(-6.5 || -6, 2, z, steel, "metal");
      v.set(6.5 || 6, 2, z, steel, "metal");
    }
  }

  // === LOCOMOTIVE FRAME / CHASSIS ===
  const locoFrontZ = 22;
  const locoBackZ = -28;
  // Main frame rails
  for (let z = locoBackZ; z <= locoFrontZ; z++) {
    v.box(-9, 1, z, -7, 2, z, darkIron);
    v.box(7, 1, z, 9, 2, z, darkIron);
  }
  // Cross beams
  for (let z = -25; z <= 20; z += 5) {
    v.box(-9, 1, z, 9, 1.5, z, iron);
  }

  // === COWCATCHER (front of locomotive) ===
  // Angled front structure
  for (let z = 22; z <= 32; z++) {
    const t = (z - 22) / 10;
    const width = 8 + Math.floor(t * 6);
    const yTop = 2 + Math.floor(t * 1);
    v.box(-width, 0, z, -Math.max(width - 2, 3), yTop, z, iron);
    v.box(Math.min(width, 14), yTop, z, width, 0, z, iron);
    // Cross bars
    if (z % 2 === 0) {
      v.box(-width, 0.5, z, width, 0.5, z, iron);
    }
  }
  // Front wedge
  for (let y = 0; y <= 3; y++) {
    for (let z = 30; z <= 34; z++) {
      const halfW = Math.max(1, 4 + z - 30 - y);
      for (let x = -halfW; x <= halfW; x++) {
        v.set(x, y, z, iron);
      }
    }
  }
  // Front buffer
  v.box(-6, 1, 33, 6, 4, 33, darkIron);
  v.box(-5, 0, 34, 5, 0.5, 34, darkIron);

  // === DRIVING WHEELS (large, behind firebox) ===
  const driverZ1 = 5;
  const driverZ2 = -5;
  const driverRadius = 4;
  const wheelCount = 3;

  for (let side = -1; side <= 1; side += 2) {
    const sx = side * 9;
    // Driving wheel 1
    for (let a = 0; a < 360; a += 5) {
      const rad = a * Math.PI / 180;
      const wx = Math.round(sx + Math.cos(rad) * driverRadius);
      const wy = Math.round(1 + Math.sin(rad) * driverRadius);
      if (Math.abs(Math.cos(rad) * driverRadius) <= driverRadius + 0.5 && Math.abs(Math.sin(rad) * driverRadius) <= driverRadius + 0.5) {
        for (let zr = -1; zr <= 1; zr++) {
          v.set(wx, wy, driverZ1 + zr, red, "metal");
        }
      }
    }
    // Spokes - driving wheel 1
    for (let s = 0; s < 6; s++) {
      const angle = s * Math.PI / 3;
      for (let r = 0; r <= driverRadius; r++) {
        const sx2 = Math.round(sx + Math.cos(angle) * r);
        const sy = Math.round(1 + Math.sin(angle) * r);
        for (let zr = -1; zr <= 1; zr++) {
          v.set(sx2, sy, driverZ1 + zr, red, "metal");
        }
      }
    }
    // Center hub
    v.set(sx, 1, driverZ1, darkRed);
    v.set(sx, 2, driverZ1, darkRed);

    // Driving wheel 2
    for (let a = 0; a < 360; a += 5) {
      const rad = a * Math.PI / 180;
      const wx = Math.round(sx + Math.cos(rad) * driverRadius);
      const wy = Math.round(1 + Math.sin(rad) * driverRadius);
      for (let zr = -1; zr <= 1; zr++) {
        v.set(wx, wy, driverZ2 + zr, red, "metal");
      }
    }
    for (let s = 0; s < 6; s++) {
      const angle = s * Math.PI / 3;
      for (let r = 0; r <= driverRadius; r++) {
        const sx2 = Math.round(sx + Math.cos(angle) * r);
        const sy = Math.round(1 + Math.sin(angle) * r);
        for (let zr = -1; zr <= 1; zr++) {
          v.set(sx2, sy, driverZ2 + zr, red, "metal");
        }
      }
    }
    v.set(sx, 1, driverZ2, darkRed);
    v.set(sx, 2, driverZ2, darkRed);

    // Driving wheel 3
    for (let a = 0; a < 360; a += 5) {
      const rad = a * Math.PI / 180;
      const wx = Math.round(sx + Math.cos(rad) * driverRadius);
      const wy = Math.round(1 + Math.sin(rad) * driverRadius);
      for (let zr = -1; zr <= 1; zr++) {
        v.set(wx, wy, -12 + zr, red, "metal");
      }
    }
    for (let s = 0; s < 6; s++) {
      const angle = s * Math.PI / 3;
      for (let r = 0; r <= driverRadius; r++) {
        const sx2 = Math.round(sx + Math.cos(angle) * r);
        const sy = Math.round(1 + Math.sin(angle) * r);
        for (let zr = -1; zr <= 1; zr++) {
          v.set(sx2, sy, -12 + zr, red, "metal");
        }
      }
    }
  }

  // === FRONT BOGIE (smaller wheels at front) ===
  for (let side = -1; side <= 1; side += 2) {
    const sx = side * 9;
    const smallRadius = 3;
    // Small wheel 1
    for (let a = 0; a < 360; a += 8) {
      const rad = a * Math.PI / 180;
      const wx = Math.round(sx + Math.cos(rad) * smallRadius);
      const wy = Math.round(1 + Math.sin(rad) * smallRadius);
      const r = Math.sqrt(Math.pow(Math.cos(rad) * smallRadius, 2) + Math.pow(Math.sin(rad) * smallRadius, 2));
      if (r <= smallRadius + 0.3) {
        for (let zr = -1; zr <= 1; zr++) {
          v.set(wx, wy, 12 + zr, red, "metal");
        }
      }
    }
    // Small wheel spokes 1
    for (let s = 0; s < 4; s++) {
      const angle = s * Math.PI / 2;
      for (let r = 0; r <= smallRadius; r++) {
        v.set(Math.round(sx + Math.cos(angle) * r), Math.round(1 + Math.sin(angle) * r), 12, red);
      }
    }
    // Small wheel 2
    for (let a = 0; a < 360; a += 8) {
      const rad = a * Math.PI / 180;
      const wx = Math.round(sx + Math.cos(rad) * smallRadius);
      const wy = Math.round(1 + Math.sin(rad) * smallRadius);
      const r = Math.sqrt(Math.pow(Math.cos(rad) * smallRadius, 2) + Math.pow(Math.sin(rad) * smallRadius, 2));
      if (r <= smallRadius + 0.3) {
        for (let zr = -1; zr <= 1; zr++) {
          v.set(wx, wy, 16 + zr, red, "metal");
        }
      }
    }
  }

  // === CONNECTING RODS (metal side rods) ===
  for (let side = -1; side <= 1; side += 2) {
    const sx = side * 10;
    // Main driving rod between wheels
    for (let z = -12; z <= 5; z += 3) {
      const connectY = 3 + Math.round(Math.sin((z + 12) * Math.PI / 17) * 2);
      v.box(sx - 0.5, connectY, z, sx + 0.5, connectY + 0.5, z, steel, "metal");
    }
    // Coupling rod between drivers and front
    for (let z = 5; z <= 12; z += 3) {
      v.set(sx, 3, z, steel, "metal");
      v.set(sx, 4, z, steel, "metal");
    }
  }

  // === MAIN BOILER ===
  // Boiler is a horizontal cylinder along Z axis
  const boilerCenterY = 8;
  const boilerRadius = 5;
  const boilerZ0 = -20;
  const boilerZ1 = 8;

  // Main boiler cylinder
  for (let z = boilerZ0; z <= boilerZ1; z++) {
    for (let a = 0; a < 360; a += 8) {
      const rad = a * Math.PI / 180;
      const bx = Math.round(Math.cos(rad) * boilerRadius);
      const by = Math.round(boilerCenterY + Math.sin(rad) * boilerRadius);
      const r = Math.sqrt(bx * bx + (by - boilerCenterY) * (by - boilerCenterY));
      if (r <= boilerRadius + 0.5) {
        v.set(bx, by, z, charcoal);
      }
    }
  }

  // Boiler front dome (tapered front of boiler)
  for (let z = boilerZ1; z <= 18; z++) {
    const t = (z - boilerZ1) / 10;
    const r = Math.round(boilerRadius * (1 - t * 0.6));
    if (r < 1) break;
    for (let a = 0; a < 360; a += 10) {
      const rad = a * Math.PI / 180;
      const bx = Math.round(Math.cos(rad) * r);
      const by = Math.round(boilerCenterY + Math.sin(rad) * r);
      v.set(bx, by, z, charcoal);
    }
  }

  // Brass bands around boiler
  for (let bandZ = -18; bandZ <= 8; bandZ += 4) {
    for (let a = 0; a < 360; a += 10) {
      const rad = a * Math.PI / 180;
      const bx = Math.round(Math.cos(rad) * (boilerRadius + 0.3));
      const by = Math.round(boilerCenterY + Math.sin(rad) * (boilerRadius + 0.3));
      v.set(bx, by, bandZ, brass, "metal");
    }
  }

  // === STEAM DOME on top of boiler ===
  const domeZ = -5;
  for (let a = 0; a < 360; a += 15) {
    const rad = a * Math.PI / 180;
    for (let r = 0; r <= 3; r++) {
      const rr = 2.5 * (1 - r / 3);
      const dx = Math.round(Math.cos(rad) * rr);
      const dy = Math.round(boilerCenterY + boilerRadius + r);
      for (let dzn = -1; dzn <= 1; dzn++) {
        v.set(dx, dy, domeZ + dzn, brass, "metal");
      }
    }
  }
  // Dome top
  v.set(0, boilerCenterY + boilerRadius + 3, domeZ, brass, "metal");

  // === WHISTLE on dome ===
  v.set(1, boilerCenterY + boilerRadius + 4, domeZ, brass, "metal");
  v.set(1, boilerCenterY + boilerRadius + 5, domeZ, brass, "metal");
  v.set(2, boilerCenterY + boilerRadius + 5, domeZ, brass, "metal");

  // === SMOKESTACK ===
  const stackZ = 10;
  // Stack body - tapered cylinder
  for (let y = boilerCenterY + boilerRadius + 1; y <= boilerCenterY + boilerRadius + 7; y++) {
    const t = (y - (boilerCenterY + boilerRadius + 1)) / 6;
    const sr = Math.round(2 - t * 0.5);
    const fr = Math.round(2.5 + t * 1.5);
    if (sr > 0 && fr <= 5) {
      for (let a = 0; a < 360; a += 12) {
        const rad = a * Math.PI / 180;
        const sx2 = Math.round(Math.cos(rad) * sr);
        const sy2 = Math.round(boilerCenterY + boilerRadius + 1 + (y - (boilerCenterY + boilerRadius + 1)));
        // Lower ring
        v.set(Math.round(Math.cos(rad) * (sr - 1)), y, stackZ, iron);
        // Upper ring
        if (sr > 1) {
          v.set(Math.round(Math.cos(rad) * (sr + 1)), y, stackZ, iron);
        }
        // Fill
        v.set(Math.round(Math.cos(rad) * sr), y, stackZ, iron);
        if (sr > 2) {
          v.set(Math.round(Math.cos(rad) * (sr - 2)), y, stackZ, iron);
        }
      }
    }
  }

  // Stack base ring (brass)
  for (let a = 0; a < 360; a += 12) {
    const rad = a * Math.PI / 180;
    v.set(Math.round(Math.cos(rad) * 2.5), boilerCenterY + boilerRadius + 1, stackZ, brass, "metal");
  }

  // Stack top flared rim
  for (let a = 0; a < 360; a += 10) {
    const rad = a * Math.PI / 180;
    const fr = 3.5 + Math.sin(a * Math.PI / 180) * 0;
    for (let r = 0; r <= 3.5; r += 0.8) {
      v.set(Math.round(Math.cos(rad) * r), boilerCenterY + boilerRadius + 7, stackZ, iron);
    }
  }

  // === EMISSIVE HEADLAMP ===
  const lampY = boilerCenterY + boilerRadius - 1;
  const lampZ = 16;
  // Lamp housing
  for (let a = 0; a < 360; a += 15) {
    const rad = a * Math.PI / 180;
    v.set(Math.round(Math.cos(rad) * 1.5), Math.round(lampY + Math.sin(rad) * 1.5), lampZ, brass, "metal");
  }
  // Lamp front lens (emissive)
  v.sphere(0, Math.round(lampY), Math.round(lampZ + 2), 1.5, "#ffdd44", "emissive");
  // Lamp bracket
  v.box(-1, Math.round(lampY) - 1, lampZ + 1, 1, Math.round(lampY) + 1, lampZ, iron);

  // === SIDE LAMPS ===
  v.set(-8, boilerCenterY + 1, 8, brass, "metal");
  v.set(-8, boilerCenterY + 2, 8, "#ffdd44", "emissive");
  v.set(8, boilerCenterY + 1, 8, brass, "metal");
  v.set(8, boilerCenterY + 2, 8, "#ffdd44", "emissive");

  // === SAFETY VALVES on top ===
  for (let vz = -10; vz <= 0; vz += 5) {
    v.set(0, boilerCenterY + boilerRadius + 1, vz, brass, "metal");
    v.set(0, boilerCenterY + boilerRadius + 2, vz, brass, "metal");
  }

  // === CAB (rear of locomotive) ===
  const cabFrontZ = -17;
  const cabBackZ = -26;
  // Cab walls
  for (let z = cabFrontZ; z >= cabBackZ; z--) {
    // Left wall
    for (let y = 1; y <= 12; y++) {
      v.set(-7, y, z, cabWood);
      v.set(7, y, z, cabWood);
    }
    // Floor
    v.set(-7, 1, z, 7, 1, z, cabWood);
    v.box(-7, 1, z, 7, 1, z, cabWood);
    // Back wall
    if (z >= cabBackZ) {
      for (let y = 1; y <= 12; y++) {
        v.set(-7, y, z, cabWood);
        v.set(7, y, z, cabWood);
      }
    }
    // Front wall (with door)
    if (z <= cabFrontZ) {
      v.set(-7, 1, z, cabWood);
      v.set(-7, 2, z, cabWood);
      v.set(-7, 3, z, cabWood);
      v.set(-4, 3, z, cabWood);
      v.set(-3, 3, z, cabWood);
      v.set(-2, 3, z, cabWood);
      v.set(2, 3, z, cabWood);
      v.set(3, 3, z, cabWood);
      v.set(4, 3, z, cabWood);
      v.set(7, 3, z, cabWood);
      for (let y = 4; y <= 12; y++) {
        v.set(-7, y, z, cabWood);
        v.set(7, y, z, cabWood);
      }
      // Door frame
      v.clear(0, 2, z);
      v.clear(0, 3, z);
    }
  }

  // Cab glass windows
  for (let z = cabFrontZ - 1; z >= cabBackZ + 2; z--) {
    // Side windows
    for (let wx = -5; wx <= -3; wx++) {
      v.set(wx, 5, z, glassColor, "glass");
      v.set(wx, 6, z, glassColor, "glass");
      v.set(wx, 7, z, glassColor, "glass");
    }
    for (let wx = 3; wx <= 5; wx++) {
      v.set(wx, 5, z, glassColor, "glass");
      v.set(wx, 6, z, glassColor, "glass");
      v.set(wx, 7, z, glassColor, "glass");
    }
  }

  // Cab arch roof
  for (let z = cabFrontZ; z >= cabBackZ; z--) {
    for (let x = -7; x <= 7; x++) {
      const cx = Math.abs(x) / 7;
      const roofY = 13 + Math.round((1 - cx * cx) * 3);
      for (let y = 14; y <= roofY + 1; y++) {
        v.set(x, y, z, cabRoof);
      }
    }
    // Roof sides
    v.set(-8, 13, z, cabRoof);
    v.set(8, 13, z, cabRoof);
  }
  // Roof ridge
  for (let z = cabFrontZ; z >= cabBackZ; z--) {
    v.set(0, 17, z, cabRoof);
    v.set(-1, 17, z, cabRoof);
    v.set(1, 17, z, cabRoof);
  }

  // === TENDER (coal tender behind cab) ===
  const tenderFrontZ = -30;
  const tenderBackZ = -52;
  const tenderWidth = 8;

  // Tender sides
  for (let z = tenderFrontZ; z >= tenderBackZ; z--) {
    // Left side
    v.box(-tenderWidth - 1, 1, z, -tenderWidth - 1, 5, z, darkIron);
    // Right side
    v.box(tenderWidth + 1, 1, z, tenderWidth + 1, 5, z, darkIron);
    // Back
    if (z <= tenderBackZ) {
      v.box(-tenderWidth - 1, 1, z, tenderWidth + 1, 5, z, darkIron);
    }
    // Front wall
    if (z <= tenderFrontZ + 1) {
      v.box(-tenderWidth - 1, 1, z, tenderWidth + 1, 4, z, darkIron);
    }
    // Bottom
    v.box(-tenderWidth, 0, z, tenderWidth, 0, z, iron);
    v.box(-tenderWidth, -1, z, tenderWidth, -1, z, iron);
  }

  // Tender top rim
  for (let z = tenderFrontZ; z >= tenderBackZ; z--) {
    v.set(-tenderWidth - 1, 5, z, darkIron);
    v.set(tenderWidth + 1, 5, z, darkIron);
  }

  // Coal heaped in tender
  for (let z = tenderFrontZ - 1; z >= tenderBackZ + 2; z--) {
    const coalHeight = 4 + Math.floor(Math.sin((z - tenderBackZ) / 12 * Math.PI) * 2.5);
    for (let x = -tenderWidth + 1; x <= tenderWidth - 1; x++) {
      const cx = Math.abs(x) / tenderWidth;
      const h = Math.round(coalHeight * (1 - cx * 0.6));
      for (let cy = 1; cy <= h; cy++) {
        const shade = (Math.random() > 0.7) ? coalHighlight : coal;
        v.set(x, cy, z, shade);
        // Random coal texture
        if (cy === h && Math.random() > 0.6) {
          v.set(x, cy + 1, z + (Math.random() > 0.5 ? 1 : -1), coal);
        }
      }
    }
  }
  // Peak of coal heap
  for (let x = -4; x <= 4; x++) {
    const peakH = 5 + Math.floor(Math.cos(x / 5 * Math.PI * 0.5) * 2);
    v.set(x, peakH, -40, coal);
    v.set(x, peakH + 1, -40, coal);
  }

  // === TENDER COUNTERWEIGHT / FRAME ===
  for (let side = -1; side <= 1; side += 2) {
    const tx = side * 10;
    for (let z = -32; z >= -50; z--) {
      v.set(tx, 1, z, iron);
      v.set(tx, 2, z, iron);
      v.set(tx, 3, z, iron);
    }
  }

  // === COUPLING between cab and tender ===
  v.box(-2, 1, tenderFrontZ - 1, 2, 3, tenderFrontZ - 1, iron);
  v.set(-3, 2, tenderFrontZ - 2, iron);
  v.set(3, 2, tenderFrontZ - 2, iron);

  // === BOILER FIREBOX (extended rear of boiler into cab) ===
  for (let z = -20; z >= -28; z--) {
    for (let a = 0; a < 360; a += 12) {
      const rad = a * Math.PI / 180;
      const bx = Math.round(Math.cos(rad) * (boilerRadius + 1));
      const by = Math.round(boilerCenterY + Math.sin(rad) * (boilerRadius + 1));
      v.set(bx, by, z, iron);
    }
  }
  // Firebox door (red glow)
  for (let a = 0; a < 360; a += 15) {
    const rad = a * Math.PI / 180;
    const fx = Math.round(Math.cos(rad) * 2.5);
    const fy = Math.round(boilerCenterY + Math.sin(rad) * 2.5);
    const fr = Math.sqrt(fx * fx + (fy - boilerCenterY) * (fy - boilerCenterY));
    if (fr <= 3) {
      v.set(fx, fy, -28, "#ff6622", "emissive");
    }
  }

  // === EXHAUST STEAM PIPE ===
  for (let z = 0; z <= 10; z++) {
    v.set(0, boilerCenterY + boilerRadius + 0.5 + z, 8, iron);
  }

  // === SAND DOME on top of boiler ===
  const sandDomeZ = 2;
  for (let a = 0; a < 360; a += 15) {
    const rad = a * Math.PI / 180;
    for (let r = 0; r <= 2; r++) {
      v.set(Math.round(Math.cos(rad) * r), Math.round(boilerCenterY + boilerRadius + r), sandDomeZ, brick);
    }
  }

  // === WATER TANK on top of tender ===
  for (let z = tenderFrontZ - 2; z >= -35; z--) {
    for (let a = 0; a < 360; a += 15) {
      const rad = a * Math.PI / 180;
      const tt = 3 * (1 - a * 0);
      // Simplified water tank outline
      if (Math.abs(Math.cos(rad)) > 0.3 || true) {
        const wtX = Math.round(Math.cos(rad) * 3.5);
        const wtY = 6 + Math.round(Math.sin(rad) * 1.5);
        if (wtY <= 8) {
          v.set(wtX, wtY, z, steel);
        }
      }
    }
  }

  // === STEAM PLUME (smoke drifting back and up) ===
  const smokeOriginX = 0;
  const smokeOriginY = boilerCenterY + boilerRadius + 9;
  const smokeOriginZ = stackZ;

  // Generate billowing steam using random seeded variation
  for (let i = 0; i < 800; i++) {
    const t = i / 800;
    const spread = t * 12;
    const driftY = t * 30;
    const driftZ = smokeOriginZ - t * 25 - Math.sin(t * 4) * 8;
    const dx = Math.round(smokeOriginX + (Math.random() - 0.5) * spread * 2);
    const dy = Math.round(smokeOriginY + driftY + (Math.random() - 0.5) * spread * 0.5);
    const dz = Math.round(driftZ + (Math.random() - 0.5) * spread * 0.5);

    // Only place if within bounds and somewhat sparse
    if (dy <= 80 && dy >= -32 && dx >= -64 && dx <= 64 && dz >= -64 && dz <= 64) {
      const density = Math.max(0.1, 1 - t * 0.8);
      if (Math.random() < density) {
        const smokeColor = Math.random() > 0.6 ? "#cccccc" : (Math.random() > 0.5 ? "#ffffff" : "#e8e8e8");
        v.set(dx, dy, dz, smokeColor);
      }
    }
  }

  // Additional steam puffs concentrated at origin
  for (let i = 0; i < 150; i++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.random() * 3;
    const dx = Math.round(smokeOriginX + Math.cos(angle) * r);
    const dy = Math.round(smokeOriginY + Math.random() * 4);
    const dz = Math.round(smokeOriginZ + (Math.random() - 0.5) * 4);
    if (dy <= 80) {
      v.set(dx, dy, dz, Math.random() > 0.5 ? "#f8f8f8" : "#e0e0e0");
    }
  }

  // === BOILER TAP / SPONGE TUBE ===
  v.set(-boilerRadius, boilerCenterY + 2, 5, iron);
  v.set(-boilerRadius - 1, boilerCenterY + 2, 5, iron);

  // === RUNNING BOARD ===
  for (let z = -20; z <= 16; z++) {
    for (let side = -1; side <= 1; side += 2) {
      v.set(side * 7.5, 2, z, cabWood);
    }
  }

  // === HEADLIGHT BRACKETS on front boiler ===
  v.set(-3, boilerCenterY, 17, iron);
  v.set(3, boilerCenterY, 17, iron);

  // === DETAILS - Chimney cap brass ring ===
  for (let a = 0; a < 360; a += 10) {
    const rad = a * Math.PI / 180;
    const fr = 4 + Math.sin(rad * 2) * 0.5;
    v.set(Math.round(Math.cos(rad) * fr), boilerCenterY + boilerRadius + 7, stackZ, brass, "metal");
  }

  // === PIPE WORK under locomotive ===
  for (let z = -15; z <= 8; z++) {
    v.set(-4, 1, z, iron);
    v.set(-5, 1, z, iron);
    v.set(4, 1, z, iron);
    v.set(5, 1, z, iron);
  }

  // === FRONT SPRING BOXES ===
  for (let z = 10; z <= 18; z += 2) {
    v.box(-10, 1, z, -7, 3, z, darkIron);
    v.box(7, 1, z, 10, 3, z, darkIron);
  }

  // === REAR SPRING BOXES ===
  for (let z = -25; z >= -30; z--) {
    v.box(-10, 1, z, -7, 3, z, darkIron);
    v.box(7, 1, z, 10, 3, z, darkIron);
  }

  // === TENDER COUPLING PIN ===
  v.set(0, 2, tenderFrontZ - 1, brass, "metal");
  v.set(0, 3, tenderFrontZ - 2, brass, "metal");
  v.set(0, 4, tenderFrontZ - 3, brass, "metal");
}
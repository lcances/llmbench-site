function build(v) {
  // Color constants
  const colors = {
    gravel: "#6d613b",
    rail: "#1a1a1a",
    sleeper: "#3d2817",
    tire: "#2a1a0a",
    boiler: "#1a1a2a",
    boilerBand: "#b8860b",
    cowcatcher: "#1a1a1a",
    chassis: "#1f1f1f",
    wheel: "#8b0000",
    wheelRim: "#3e2723",
    cabFrame: "#1a1a1a",
    cabWall: "#2a2a2a",
    cabFloor: "#1f1f1f",
    coal: "#1a1510",
    snow: "#e8e4d9",
    steelRod: "#4a4a4a",
    brass: "#cd853f"
  };

  // Railway bed & track (runs along Z axis at x=0)
  function buildTrack(zStart, zEnd, xOffset) {
    const halfWidth = 32;
    
    // Ballast bed
    for (let z = Math.min(zStart, zEnd) - 8; z <= Math.max(zStart, zEnd) + 8; z++) {
      const baseX = xOffset - halfWidth;
      
      // Gravel bed
      for (let x = baseX - 5; x <= xOffset + halfWidth + 5; x++) {
        for (let y = -2; y <= 1; y++) {
          v.set(x, y, z, colors.gravel, "matte");
        }
      }
      
      // Wooden sleepers (every 12 units along Z)
      if ((z - zStart) % 12 === 0) {
        for (let y = 0; y <= 15; y++) {
          for (let x = xOffset - halfWidth; x <= xOffset + halfWidth; x++) {
            v.set(x, y, z, colors.sleeper, "matte");
          }
        }
      }
    }
    
    // Steel rails (twin, on top of sleepers)
    const railX = xOffset - halfWidth + 12;
    const railX2 = xOffset + halfWidth - 12;
    
    for (let z = Math.min(zStart, zEnd) - 6; z <= Math.max(zStart, zEnd) + 6; z++) {
      if ((z - zStart) % 18 === 0) { // Rail ties every 18 units
        // Top of sleeper
        for (let x = railX - 2; x <= railX + 1; x++) {
          v.set(x, 10, z, colors.tire, "matte");
          v.set(x, 10, z, colors.rail, "metal");
        }
        v.set(x = railX2 - 1, 10, z, colors.tire, "matte");
        v.set(x = railX2 - 1, 10, z, colors.rail, "metal");
      }
    }
  }

  // Helper to build wheels
  function buildDrivingWheel(x, y, z, radius, material) {
    const spokes = 8;
    
    // Cylinder for wheel base
    v.cylinder(x, y, z, radius, radius + 2, "#1a1a1a", material);
    
    // Rim
    const rimY = y + radius;
    for (let angle = 0; angle < 360; angle += 5) {
      const ra = angle * Math.PI / 180;
      const rx = Math.round(x + radius * Math.cos(ra) + 1);
      const rz = Math.round(z + 1);
      const rr = Math.round(z + radius * Math.sin(ra));
      
      for (let rad = 0; rad < 360; rad += 10) {
        const ri = rad * Math.PI / 180;
        const irx = Math.round(x + radius * Math.cos(ri));
        const irz = Math.round(z + radius * Math.sin(ri));
        v.set(irx, rimY, irz, colors.wheelRim, material);
      }
      break;
    }
    
    return radius;
  }

  // Main build function
  const centerY = 0;
  const locomotiveX = -128;
  const locomotiveZ = -48;
  const trackX = 0;

  // Build track
  buildTrack(0, 64, trackX);

  // ==================== LOCOMOTIVE ====================
  
  // Base chassis frame (boiler sits on frames)
  v.box(locomotiveX - 32, 32, locomotiveZ - 64, locomotiveX + 32, 45, locomotiveZ + 60,
        colors.chassis, "metal");

  // Cowcatcher (front deflector)
  const cowcatcherStart = locomotiveX + 34;
  for (let i = 0; i < 8; i++) {
    const cz = locomotiveZ + 60 - i * 2;
    const cx = cowcatcherStart + (i - 3) * 12;
    const cy = 36 + (i === 0 ? 0 : -1);
    v.set(cx, cy, cz, colors.cowcatcher, "metal");
  }
  v.box(cowcatcherStart, 34, locomotiveZ + 61, cowcatcherStart + 12, 36, locomotiveZ + 54,
        colors.cowcatcher, "metal");
  v.box(cowcatcherStart, 34, locomotiveZ + 70, cowcatcherStart + 12, 36, locomotiveZ + 66,
        colors.cowcatcher, "metal");
  v.box(cowcatcherStart, 30, locomotiveZ + 62, cowcatcherStart + 14, 32, locomotiveZ + 52,
        colors.cowcatcher, "metal");
  v.box(cowcatcherStart, 30, locomotiveZ + 72, cowcatcherStart + 14, 32, locomotiveZ + 62,
        colors.cowcatcher, "metal");

  // Front bumper beam
  v.box(locomotiveX + 28, 48, locomotiveZ - 60, locomotiveX + 28, 52, locomotiveZ + 68,
        colors.boiler, "metal");

  // Boiler - main cylindrical body
  const boilerBaseX = locomotiveX - 30;
  const boilerStartZ = locomotiveZ - 20;
  const boilerEndZ = locomotiveZ + 20;
  const boilerRadius = 18;
  const boilerHeight = 35;

  v.cylinder(boilerBaseX, 60, (boilerStartZ + boilerEndZ) / 2, 
             boilerRadius, boilerHeight, colors.boiler, "metal");

  // Brass bands around boiler
  for (let y = 73; y < 75; y++) {
    for (let angle = 0; angle < 360; angle += 5) {
      const ra = angle * Math.PI / 180;
      const xx = Math.round(boilerBaseX + boilerRadius * Math.cos(ra));
      const zz = Math.round((boilerStartZ + boilerEndZ) / 2 + boilerRadius * Math.sin(ra));
      if (y === 73) v.set(xx, y, zz, colors.boilerBand, "metal");
      else v.set(xx, y, zz, colors.boiler, "metal");
    }
  }
  v.box(boilerBaseX - 1, 58, boilerStartZ, boilerBaseX + boilerRadius, 60, boilerEndZ,
        colors.boiler, "metal");

  // Front of boiler (headplate)
  v.box(boilerBaseX + boilerRadius, 58, boilerStartZ - 6,
        boilerBaseX + boilerRadius + 2, 75, boilerStartZ + 4,
        colors.boiler, "metal");

  // Front headlamp (emissive warm light)
  v.set(boilerBaseX + boilerRadius + 2, 68, boilerStartZ - 2, "#ffcc00", "emissive");
  v.set(boilerBaseX + boilerRadius + 2, 68, boilerStartZ - 1, "#ffdd00", "emissive");
  v.set(boilerBaseX + boilerRadius + 2, 68, boilerStartZ, "#ffff80", "emissive");
  v.set(boilerBaseX + boilerRadius + 2, 68, boilerStartZ + 1, "#ffddaa", "emissive");

  // Steam dome on top
  v.box(boilerBaseX + 2, 85, boilerStartZ + 6, 
        boilerBaseX + boilerRadius - 4, 90, boilerStartZ - 8,
        colors.boiler, "metal");
  v.box(boilerBaseX + 10, 88, boilerStartZ - 12,
        boilerBaseX + 12, 90, boilerStartZ - 2,
        colors.boilerBand, "metal");

  // Smokestack (chimney) - flared
  const smokestackX = boilerBaseX + boilerRadius - 3;
  const smokestackZ = (boilerStartZ + boilerEndZ) / 2 + 10;
  const smokestackY = 70;

  for (let y = 0; y < 25; y++) {
    let radius = 3;
    if (y > 8) radius = 5;
    if (y > 15) radius = 7;
    if (y > 20) radius = 9;
    
    for (let angle = 0; angle < 360; angle += 10) {
      const ra = angle * Math.PI / 180;
      const xx = smokestackX + radius * Math.cos(ra);
      const zz = smokestackZ - radius * Math.sin(ra);
      v.set(Math.round(xx), smokestackY + y, Math.round(zz), "#3d2817", "metal");
    }
  }

  // Steam plume - billowing 3D cloud behind and above
  for (let i = 0; i < 40; i++) {
    seed(153827);
    let px = boilerBaseX + 5 + seed() * 4 - 1;
    let py = 78 + seed() * 6 - 1;
    let pz = (boilerStartZ + boilerEndZ) / 2 + 12 + seed() * 12 - 5;
    
    for (let j = 0; j < 8 + Math.floor(seed() * 4); j++) {
      seed(153827 + i * 100 + j);
      if (seed() > 0.85) {
        px += seed() * 0.5;
        py += seed() * 0.5;
        pz += seed() * 0.5;
      }
      v.set(Math.round(px), Math.round(py), Math.round(pz), 
            seed() > 0.6 ? "#ffffff" : "#dcdcdc", "matte");
    }
  }
  seed(153827);

  // ==================== CAB ====================
  // Cab body (behind boiler, elevated slightly)
  const cabX = boilerBaseX - 8;
  const cabStartZ = barrelStartZ = 0;
  const cabEndX = boilerBaseX + 8;
  const cabStartY = 75;
  const cabEndY = 86;

  v.box(cabX, cabStartY, locomotiveZ - 30, cabX, cabEndY, locomotiveZ + 10,
        colors.cabFrame, "metal");

  // Cab windows (glass front and sides)
  v.hollowBox(cabX, cabStartY + 2, locomotiveZ - 24, 
              cabX, cabEndY - 1, locomotiveZ + 8,
              null, "glass");

  // Cab roof (arched)
  for (let x = cabX; x <= cabX + 10; x++) {
    let hx = x - cabX;
    let roofY = cabEndY - 1 - Math.pow(hx, 2) / 100;
    v.set(Math.round(x), Math.round(roofY), locomotiveZ - 16, "#4a4a4a", "metal");
  }
  // Top arch
  for (let x = cabX + 15; x <= x - 8; x+= 2) {
    const ax = x % 2;
    v.box(cabX + 15 - ax, cabEndY + 2, locomotiveZ - 18,
          cabX + 8 + ax, cabEndY + 3, locomotiveZ - 12,
          "#3a3a3a", "metal");
  }

  // Cab interior (floor)
  v.box(cabX + 1, cabEndY - 4, locomotiveZ - 22,
        cabX + cabEndY, cabEndY - 2, locomotiveZ + 10,
        colors.cabFrame, "metal");

  // Engineer seat area (simple box)
  v.box(cabX + 25, cabEndY - 12, locomotiveZ - 14,
        cabX + 30, cabEndY - 8, locomotiveZ - 6,
        "#5e4a3a", "matte");

  // Cab door
  v.box(cabX - 1, cabEndY - 2, locomotiveZ - 18,
        cabX + 1, cabEndY, locomotiveZ - 13,
        colors.cabFrame, "metal");

  // Chimney top cap
  v.box(smokestackX - 2, smokestackY + 24, smokestackZ - 8,
        smokestackX + 2, smokestackY + 25, smokestackZ + 8,
        "#5d4037", "metal");

  // ==================== WHEELS & RODS ====================
  // Leading wheels (smaller, front)
  const leadingY = 25;
  
  // Front left leading
  for (let az = -10; az < -5; az++) {
    buildDrivingWheel(locomotiveX - 14, y, locomotiveZ + az, 6, "sides");
    v.set(locomotiveX - 14, leadingY + 6, locomotiveZ + az, "#1a1a1a", "metal");
  }

  // Front right leading
  for (let az = -10; az < -5; az++) {
    buildDrivingWheel(locomotiveX + 14, leadingY, locomotiveZ + az, 6, "right");
    v.set(locomotiveX + 14, leadingY + 6, locomotiveZ + az, "#1a1a1a", "metal");
  }

  // Driving wheels (medium, middle)
  const drivingY = 20;
  const drivingZ = locomotiveZ + 15;
  
  // Left
  buildDrivingWheel(locomotiveX - 14, drivingY, drivingZ - 8, 10, "metal");
  buildDrivingWheel(locomotiveX - 14, drivingY, drivingZ, 10, "metal");
  buildDrivingWheel(locomotiveX - 14, drivingY, drivingZ + 8, 10, "metal");
  buildDrivingWheel(locomotiveX - 14, drivingY, drivingZ + 16, 10, "metal");

  // Right
  buildDrivingWheel(locomotiveX + 14, drivingY, drivingZ - 8, 10, "metal");
  buildDrivingWheel(locomotiveX + 14, drivingY, drivingZ, 10, "metal");
  buildDrivingWheel(locomotiveX + 14, drivingY, drivingZ + 8, 10, "metal");
  buildDrivingWheel(locomotiveX + 14, drivingY, drivingZ + 16, 10, "metal");

  // Connecting rods (metal, on both sides)
  const rodY = 26;
  for (let dz = 0; dz <= 24; dz += 4) {
    // Left side rod
    v.box(locomotiveX - 16, rodY - 2, drivingZ - 4 + dz,
          locomotiveX - 12, rodY + 2, drivingZ - 4 + dz,
          colors.steelRod, "metal");
    // Right side rod
    v.box(locomotiveX + 12, rodY - 2, drivingZ - 4 + dz,
          locomotiveX + 20, rodY + 2, drivingZ - 4 + dz,
          colors.steelRod, "metal");
  }
  // Center pivot
  v.box(locomotiveX + 12, rodY - 2, drivingZ,
        locomotiveX + 14, rodY + 4, drivingZ,
        "#2a1a1a", "metal");

  // Trailing wheels (bogie - smaller, rear)
  const trailingY = 18;
  buildDrivingWheel(locomotiveX - 14, trailingY, locomotiveZ + 64, 7, "metal");
  buildDrivingWheel(locomotiveX + 14, trailingY, locomotiveZ + 64, 7, "metal");

  // ==================== TENDER ====================
  // Coupler between cab and tender
  const cabCouplerZ = locomotiveZ - 20;
  v.box(cabX, cabEndY - 3, cabCouplerZ, cabX + 1, cabEndY + 1, cabCouplerZ + 3,
        "#1a1a1a", "metal");

  // Tender frame
  const tenderX0 = cabEndY;
  const tenderX1 = tenderX0 + 30;
  const tenderZ0 = cabCouplerZ + 4;
  const tenderZ1 = cabCouplerZ + 30;
  const tenderY0 = 22;

  v.box(tenderX0 - 1, tenderY0, tenderZ0, tenderX1 + 1, tenderY0 + 20, tenderZ0,
        colors.boiler, "metal");
  v.box(tenderX0 - 1, tenderY0, tenderZ1, tenderX1 + 1, tenderY0 + 20, tenderZ1,
        colors.boiler, "metal");
  v.box(tenderX0, tenderY0, tenderZ0, tenderX0, tenderY0 + 25, tenderZ0,
        "#2a1a1a", "metal");
  v.box(tenderX1, tenderY0, tenderZ0, tenderX1, tenderY0 + 18, tenderZ1,
        "#2a1a1a", "metal");
  v.cylinder(tenderX0, tenderY0 + 12, (tenderZ0 + tenderZ1) / 2, 20, 20, "#2a1a1a", "metal");

  // Tender sides
  v.box(tenderX0 - 15, tenderY0 - 1, tenderZ0, tenderX1 + 15, tenderY0 + 3, tenderZ1,
        "#3d2817", "matte");
  v.box(tenderX0 - 8, tenderY0 + 3, tenderZ0, tenderX1 + 8, tenderY0 + 10, tenderZ1,
        "#3d2817", "matte");

  // Tender wheels
  buildDrivingWheel(locomotiveX - 14, tenderY0, tenderZ0 + 16, 8, "metal");
  buildDrivingWheel(locomotiveX + 14, tenderY0, tenderZ0 + 16, 8, "metal");
  buildDrivingWheel(locomotiveX - 14, tenderY0, tenderZ1 - 16, 8, "metal");
  buildDrivingWheel(locomotiveX + 14, tenderY0, tenderZ1 - 16, 8, "metal");

  // Coal load (heaped dark coal)
  const coalBaseY = tenderY0 + 5;
  const coalStartZ = tenderZ0 + 5;
  const coalEndZ = tenderZ1 - 5;

  for (let zy = coalBaseY; zy < coalEndY; zy++) {
    for (let x = tenderX0; x <= tenderX1; x++) {
      // Coal pile rises in center
      let height = 8;
      if (x > tenderX0 && x < tenderX1) height += 3;
      if (x == tenderX0 + 15 && zy < 28) {
        let pz = Math.round((coalStartZ + coalEndZ) / 2);
        height += Math.random() * 4;
        for (let pz2 = zy; pz2 < zy + 3; pz2++) {
          v.set(x, pz2, pz, colors.coal, "matte");
          if (Math.random() > 0.7) {
            v.set(x + 1, pz2 + 1, pz + 1, "#150f0b", "matte");
          }
          v.set(x - 1, pz2 - 1, pz + 1, "#150f0b", "matte");
        }
      }
      for (let zz = coalStartZ; zz <= coalEndZ; zz++) {
        if (zy < coalBaseY + 3 + Math.random() * 6) {
          v.set(Math.round(x), zy, Math.round(zz), colors.coal, "matte");
          if (Math.random() > 0.9) {
            v.set(x + 1, zy + 1, zz + 1, colors.coal, "matte");
          }
          if (Math.random() > 0.8) {
            v.set(x - 1, zy - 1, zz - 1, "#18120e", "matte");
          }
        }
      }
    }
  }

  // Tender opening (view into cab)
  v.hollowBox(tenderX0 - 8, tenderY0 + 15, tenderZ0,
              tenderX1 + 8, tenderY0 + 20, tenderZ1,
              "#2a1a1a", "glass");

  // Tender coupling door
  v.box(tenderX1 - 2, tenderY0 + 4, tenderZ0,
        tenderX1, tenderY0 + 8, tenderZ1,
        "#1a1a1a", "metal");

  // Final touches - details
  // Number plate
  v.set(boilerBaseX - 12, 78, locomotiveZ, "#cc3322", "metal");
  v.set(boilerBaseX - 11, 78, locomotiveZ, "#ffffff", "metal");
  v.set(boilerBaseX - 10, 78, locomotiveZ, "#000000", "metal");
  v.set(boilerBaseX - 9, 78, locomotiveZ, "#000000", "metal");
  v.set(boilerBaseX - 8, 78, locomotiveZ, "#ffffff", "metal");
  
  // Brass fittings on boiler
  v.set(boilerBaseX + 6, 76, boilerStartZ - 4, colors.boilerBand, "metal");
  v.set(boilerBaseX + 6, 76, boilerEndZ + 4, colors.boilerBand, "metal");
  v.set(boilerBaseX + 6, 76, boilerStartZ + 8, colors.boilerBand, "metal");
  v.set(boilerBaseX + 6, 76, boilerEndZ - 8, colors.boilerBand, "metal");

  // Brake shaft on tender
  v.line(tenderX1, tenderY0 + 10, tenderZ0, tenderX1, tenderY0 + 8, tenderZ1,
         colors.steelRod, "metal");
  v.set(tenderX1, tenderY0 + 6, (tenderZ0 + tenderZ1) / 2, "#8b7355", "metal");

  // Ladders to cab
  v.box(tenderX0, tenderY0, (tenderZ1 + tenderZ0) / 2,
        tenderX1, tenderY0 + 12, (tenderZ1 + tenderZ0) / 2,
        "#3d2817", "matte");
  v.line(tenderX0, tenderY0 + 12, (tenderZ0 + tenderZ1) / 2,
        tenderX0, tenderY0 + 12, tenderZ1,
        "#3d2817", "metal");
  v.set(tenderX0 - 3, tenderY0 + 4, tenderZ1, #b8860b, "metal");

  // Safety valve on boiler
  v.set(boilerBaseX + 16, 88, boilerStartZ + 10, "#2a1a1a", "metal");
  v.set(boilerBaseX + 17, 88, boilerStartZ + 10, "#1a1a1a", "metal");

  // Final coal scattering
  for (let i = 0; i < 50; i++) {
    seed(4294967296 + i * 37);
    let cx = seed() * 30;
    let cy = coalEndY + seed() * 2 - 2;
    let cz = seed() * 12;
    v.set(cx, Math.round(cy), Math.round(cz), colors.coal, "matte");
    if (seed() > 0.8) v.set(cx + 1, Math.round(cy) - 1, Math.round(cz) + 1, "#0a0806", "matte");
  }
}
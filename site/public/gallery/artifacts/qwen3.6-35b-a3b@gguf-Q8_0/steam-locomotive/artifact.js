function build(v) {
  // === UTILITY HELPERS ===
  function drawWheel(cx, cy, cz, radius, thickness) {
    // Main wheel disc using filled circles at each y layer
    for (let y = -1; y <= 1; y++) {
      for (let a = 0; a < 360; a += 5) {
        const rad = a * Math.PI / 180;
        for (let r = 0; r <= radius; r += 0.5) {
          if (r < 1.5 || r > radius - 1) {
            // Spoke/rim area
            const px = cx + Math.round(r * Math.cos(rad));
            const py = cy + y * 0.5;
            const pz = cz + Math.round(r * Math.sin(rad));
            if (r < 1.5) {
              v.set(px, py, pz, "#1a1a1a", "metal"); // hub area
            } else {
              v.set(px, py, pz, "#8b0000", "metal"); // red spoked wheel
            }
          }
        }
      }
    }
    // Axle
    v.box(cx - thickness, cy, cz - 0.5, cx + thickness, cy, cz + 0.5, "#2a2a2a", "metal");
  }

  // === RAILWAY BED & TRACK ===
  // Gravel ballast bed
  for (let x = -14; x <= 14; x++) {
    for (let z = -40; z <= 120; z++) {
      const shade = 0xe0 + Math.round(Math.random() * 20 - 10);
      const c = `rgb(${shade},${shade - 5},${shade - 10})`;
      v.set(x, 0, z, c, "matte");
      if (Math.random() < 0.3) v.set(x, -1, z, c, "matte");
    }
  }
  // Deeper sub-ballast
  for (let x = -13; x <= 13; x++) {
    for (let z = -40; z <= 120; z++) {
      v.set(x, -2, z, Math.random() < 0.5 ? "#7a7a6a" : "#8a8a7a", "matte");
      v.set(x, -1, z, Math.random() < 0.5 ? "#6a6a5a" : "#7a7a6a", "matte");
    }
  }

  // Wooden crossties/sleepers
  for (let z = -30; z <= 110; z += 2) {
    v.box(-8, 1, z, 8, 1, z, "#6b4423", "matte");
    // Slight variation
    if (Math.random() < 0.3) {
      v.set(-7, 1, z, "#5a3a1a", "matte");
      v.set(7, 1, z, "#5a3a1a", "matte");
    }
  }

  // Steel rails (metal material, twin parallel)
  // Left rail and right rail
  for (let z = -40; z <= 120; z++) {
    // Rail head (top surface)
    v.set(-2, 2, z, "#4a4a4a", "metal");
    v.set(-2, 1, z, "#555555", "metal");
    v.set(2, 2, z, "#4a4a4a", "metal");
    v.set(2, 1, z, "#555555", "metal");
    // Rail base
    v.set(-3, 1, z, "#3d3d3d", "metal");
    v.set(3, 1, z, "#3d3d3d", "metal");
    // Rail side
    v.set(-2, 2, z, "#606060", "metal");
    v.set(2, 2, z, "#606060", "metal");
  }

  // === WHEELS & RUNNING BOARD ===
  // Driving wheels (z=-5, 5, 15)
  const drivingZ = [-5, 5, 15];
  const drivingY = 2;
  for (const z of drivingZ) {
    for (const side of [-1, 1]) {
      const cx = side * 3;
      const cy = drivingY;
      // Large spoked driving wheel
      for (let a = 0; a < 8; a++) {
        const ang = a * Math.PI / 4;
        const px = Math.round(cx + Math.cos(ang) * 1.5);
        const pz = Math.round(z + Math.sin(ang) * 1.5);
        v.set(px, cy, pz, "#8b0000", "metal");
      }
      // Filled wheel face
      for (let a = 0; a < 360; a += 15) {
        const rad = a * Math.PI / 180;
        for (let r = 0.5; r <= 3; r += 0.5) {
          const px = Math.round(cx + r * Math.cos(rad));
          const pz = Math.round(z + r * Math.sin(rad));
          if (r <= 1) v.set(px, cy, pz, "#1a1a1a", "metal");
          else if (r <= 3) v.set(px, cy, pz, "#8b0000", "metal");
        }
      }
      // Cross-spokes
      for (let a = 0; a < 8; a++) {
        const ang = a * Math.PI / 4 + Math.PI / 8;
        for (let r = 0; r <= 3; r += 0.5) {
          const px = Math.round(cx + r * Math.cos(ang));
          const pz = Math.round(z + r * Math.sin(ang));
          v.set(px, cy, pz, "#8b0000", "metal");
        }
      }
      // Outer rim
      for (let a = 0; a < 360; a += 8) {
        const rad = a * Math.PI / 180;
        const px = Math.round(cx + 3.2 * Math.cos(rad));
        const pz = Math.round(z + 3.2 * Math.sin(rad));
        v.set(px, cy, pz, "#2a2a2a", "metal");
      }
      // Axle
      v.box(cx - 1, cy, z - 1, cx + 1, cy, z + 1, "#2a2a2a", "metal");
    }
  }

  // Bogie (front) wheels - smaller
  const bogieZ = -10;
  for (const side of [-1, 1]) {
    const cx = side * 2.5;
    const cy = 1.2;
    for (let a = 0; a < 360; a += 20) {
      const rad = a * Math.PI / 180;
      for (let r = 0.5; r <= 1.8; r += 0.5) {
        const px = Math.round(cx + r * Math.cos(rad));
        const pz = Math.round(bogieZ + r * Math.sin(rad));
        v.set(px, cy, pz, "#2a2a2a", "metal");
      }
    }
    // Spokes for bogie wheels
    for (let a = 0; a < 6; a++) {
      const ang = a * Math.PI / 3;
      for (let r = 0; r <= 1.8; r += 0.5) {
        const px = Math.round(cx + r * Math.cos(ang));
        const pz = Math.round(bogieZ + r * Math.sin(ang));
        v.set(px, cy, pz, "#2a2a2a", "metal");
      }
    }
    // Outer ring
    for (let a = 0; a < 360; a += 12) {
      const rad = a * Math.PI / 180;
      const px = Math.round(cx + 1.9 * Math.cos(rad));
      const pz = Math.round(bogieZ + 1.9 * Math.sin(rad));
      v.set(px, cy, pz, "#333333", "metal");
    }
    v.box(cx - 1, cy, bogieZ - 1, cx + 1, cy, bogieZ + 1, "#2a2a2a", "metal");
  }

  // Rear wheels (tender)
  for (const side of [-1, 1]) {
    for (const z of [56, 68]) {
      const cx = side * 2.5;
      const cy = 1.2;
      for (let a = 0; a < 360; a += 20) {
        const rad = a * Math.PI / 180;
        for (let r = 0.5; r <= 1.6; r += 0.5) {
          const px = Math.round(cx + r * Math.cos(rad));
          const pz = Math.round(z + r * Math.sin(rad));
          v.set(px, cy, pz, "#555555", "metal");
        }
      }
      // Outer ring
      for (let a = 0; a < 360; a += 12) {
        const rad = a * Math.PI / 180;
        const px = Math.round(cx + 1.7 * Math.cos(rad));
        const pz = Math.round(z + 1.7 * Math.sin(rad));
        v.set(px, cy, pz, "#606060", "metal");
      }
      v.box(cx - 1, cy, z - 0.8, cx + 1, cy, z + 0.8, "#2a2a2a", "metal");
    }
  }

  // Running board (narrow platform along side)
  for (const side of [-1, 1]) {
    const cx = side * 3.2;
    for (let x = -2; x <= -0.5; x++) {
      v.set(Math.round(cx), 3.5, x, "#4a4a4a", "matte");
      v.set(Math.round(cx), 3, x, "#3d3d3d", "matte");
    }
  }

  // === CHASSIS & FRAME ===
  // Main frame rails
  for (const side of [-1, 1]) {
    v.box(side * 4, 2, -12, side * 4, 4, 42, "#1a1a1a", "metal");
  }
  // Cross members
  for (let z = -10; z <= 38; z += 4) {
    v.box(-4, 2, z, 4, 2, z, "#2a2a2a", "metal");
  }
  // Bottom frame beam
  v.box(-4, 2.5, -10, 4, 2.5, 40, "#1a1a1a", "metal");

  // === COWCATCHER ===
  // Angled cowcatcher at front
  for (let x = -4; x <= 4; x++) {
    for (let y = 0; y <= 3; y++) {
      const zOffset = Math.round((3 - y) * 1.2);
      v.set(x, y, -12 - zOffset, "#2a2a2a", "metal");
    }
  }
  // Cowcatcher teeth/grate
  for (let x = -3; x <= 3; x += 2) {
    v.line(x, 0, -15, x, 2, -17, "#1a1a1a", "metal");
  }
  // Top bar of cowcatcher
  for (let x = -5; x <= 5; x++) {
    v.set(x, 3, -13 - Math.round((5 - Math.abs(x)) * 0.3), "#2a2a2a", "metal");
  }

  // === FRONT BUFFER BEAM ===
  v.box(-5, 3, -13, 5, 5, -12, "#2a2a2a", "metal");
  // Buffer horns (two buffers)
  for (const side of [-1, 1]) {
    v.set(side * 2.5, 4, -14, "#888888", "metal");
    v.set(side * 2.5, 4, -15, "#777777", "metal");
  }

  // === BOILER ===
  const boilerCenterY = 7;
  const boilerRadius = 4;
  const boilerStartZ = -6;
  const boilerEndZ = 28;

  // Main boiler cylinder
  for (let z = boilerStartZ; z <= boilerEndZ; z++) {
    for (let a = 0; a < 360; a += 5) {
      const rad = a * Math.PI / 180;
      for (let r = boilerRadius - 0.5; r <= boilerRadius; r += 0.3) {
        const px = Math.round(r * Math.cos(rad));
        const py = Math.round(boilerCenterY + r * Math.sin(rad));
        const shade = Math.random() < 0.3 ? "#2a2a28" : "#1e1e1c";
        v.set(px, py, z, shade, "matte");
      }
    }
  }
  // Fill interior of boiler with charcoal color
  for (let z = boilerStartZ; z <= boilerEndZ; z++) {
    for (let x = -3; x <= 3; x++) {
      for (let y = boilerCenterY - 3; y <= boilerCenterY + 3; y++) {
        if (x * x + (y - boilerCenterY) * (y - boilerCenterY) < 11) {
          v.set(x, y, z, "#161614", "matte");
        }
      }
    }
  }

  // Brass boiler bands
  for (const bandZ of [boilerStartZ + 3, 5, 10, 16, 22]) {
    for (let a = 0; a < 360; a += 5) {
      const rad = a * Math.PI / 180;
      for (let r = boilerRadius; r <= boilerRadius + 0.5; r += 0.3) {
        const px = Math.round(r * Math.cos(rad));
        const py = Math.round(boilerCenterY + r * Math.sin(rad));
        const brightness = 0xd4 + Math.round(Math.random() * 20);
        v.set(px, py, bandZ, `rgb(${brightness},${brightness * 0.75 | 0},${brightness * 0.25 | 0})`, "metal");
      }
    }
  }

  // === STEAM DOME ===
  v.box(-2, boilerCenterY + boilerRadius - 1, 8, 2, boilerCenterY + boilerRadius + 3, 12, "#2a2a28", "matte");
  // Dome top
  for (let x = -1; x <= 1; x++) {
    for (let z = 9; z <= 11; z++) {
      if (Math.abs(x) + Math.abs(z - 10) <= 1) {
        v.set(x, boilerCenterY + boilerRadius + 3, z, "#333330", "matte");
      }
    }
  }
  top dome:
  v.set(0, boilerCenterY + boilerRadius + 4, 10, "#2a2a28", "matte");
  // Safety valve (on top of dome)
  v.box(-0.5, boilerCenterY + boilerRadius + 4, 10, 0.5, boilerCenterY + boilerRadius + 6, 10, "#666660", "metal");

  // === CROWN TOOL (steam release) ===
  v.box(-1, boilerCenterY + boilerRadius - 1, boilerStartZ + 2, 1, boilerCenterY + boilerRadius + 1, boilerStartZ + 2, "#4a4a48", "metal");

  // === SMOKESTACK ===
  const stackZ = -4;
  const stackBottomY = boilerCenterY + boilerRadius - 2;
  const stackTopY = stackBottomY + 6;
  // Tapered smokestack
  for (let y = 0; y <= 6; y++) {
    const radius = 1.3 + Math.max(0, (5 - y) * 0.4);
    for (let a = 0; a < 360; a += 8) {
      const rad = a * Math.PI / 180;
      const px = Math.round(radius * Math.cos(rad));
      const py = Math.round(stackBottomY + y);
      v.set(px, py, stackZ, "#1a1a18", "matte");
    }
    // Inner fill
    for (let x = -1; x <= 1; x++) {
      for (let zz = -1; zz <= 1; zz++) {
        if (x === 0 && zz === 0) {
          v.set(x, stackBottomY + y, stackZ, "#222220", "matte");
        }
      }
    }
  }
  // Smokestack collar (brass band)
  for (let a = 0; a < 360; a += 8) {
    const rad = a * Math.PI / 180;
    const px = Math.round(1.6 * Math.cos(rad));
    const py = Math.round(stackBottomY + 1);
    v.set(px, py, stackZ, "#8a7030", "metal");
  }
  // Top ring
  for (let a = 0; a < 360; a += 8) {
    const rad = a * Math.PI / 180;
    const px = Math.round(2.0 * Math.cos(rad));
    const py = Math.round(stackTopY);
    v.set(px, py, stackZ, "#1a1a18", "matte");
  }
  // Spark arrestor mesh on top
  v.set(0, stackTopY + 1, stackZ, "#3a3a38", "matte");

  // === EMISSIVE HEADLAMP ===
  const lampZ = boilerEndZ + 3;
  // Housing
  v.box(-1, boilerCenterY, boilerEndZ, 1, boilerCenterY, lampZ - 1, "#2a2a28", "metal");
  // Lamp face (emissive glow)
  for (let a = 0; a < 360; a += 15) {
    const rad = a * Math.PI / 180;
    const px = Math.round(1.2 * Math.cos(rad));
    const py = Math.round(boilerCenterY + 1.2 * Math.sin(rad));
    v.set(px, py, lampZ, Math.random() < 0.5 ? "#ffdd44" : "#ffee88", "emissive");
  }
  v.set(0, boilerCenterY, lampZ, "#ffffaa", "emissive");
  // Lamp bracket
  v.box(-0.5, boilerCenterY - 1, boilerEndZ, 0.5, boilerCenterY - 1, lampZ - 1, "#2a2a28", "metal");

  // === BOILER FRONT DOOR ===
  for (let a = 0; a < 360; a += 20) {
    const rad = a * Math.PI / 180;
    const px = Math.round((boilerRadius + 0.2) * Math.cos(rad));
    const py = Math.round(boilerCenterY + (boilerRadius + 0.2) * Math.sin(rad));
    if (px * px + (py - boilerCenterY) * (py - boilerCenterY) < 18) {
      const brightness = 0xc + Math.round(Math.random() * 0x10);
      v.set(px, py, boilerEndZ + 1, `rgb(${brightness},${brightness},${brightness})`, "metal");
    }
  }

  // === CAB ===
  const cabStartZ = 30;
  const cabEndZ = 50;
  // Cab sides
  v.box(-5, 3, cabStartZ, -3, 14, cabEndZ, "#3a1a0a", "matte");
  v.box(3, 3, cabStartZ, 5, 14, cabEndZ, "#3a1a0a", "matte");
  // Cab rear wall
  v.box(-5, 3, cabEndZ, 5, 14, cabEndZ, "#3a1a0a", "matte");
  // Cab interior
  v.box(-2, 3, cabStartZ, 2, 12, cabEndZ - 1, "#2a1508", "matte");
  // Cab floor
  v.box(-4, 3, cabStartZ, 4, 3, cabEndZ, "#4a3020", "matte");

  // Glass windows
  // Front window
  v.box(-2, 7, cabStartZ, 2, 10, cabStartZ, "#88aacc", "glass");
  v.box(-2, 7, cabStartZ, 2, 10, cabStartZ, "#aaccdd", "glass");
  // Side windows
  v.box(-3, 7, cabStartZ + 3, -3, 10, cabStartZ + 16, "#88aacc", "glass");
  v.box(3, 7, cabStartZ + 3, 3, 10, cabStartZ + 16, "#88aacc", "glass");
  // Window frames
  // Side window frames
  for (let z = cabStartZ + 2; z <= cabStartZ + 17; z++) {
    v.set(-3, 6, z, "#1a1a1a", "metal");
    v.set(-3, 11, z, "#1a1a1a", "metal");
    v.set(3, 6, z, "#1a1a1a", "metal");
    v.set(3, 11, z, "#1a1a1a", "metal");
  }
  // Front window frame
  v.box(-3, 6, cabStartZ, 3, 6, cabStartZ + 1, "#1a1a1a", "metal");
  v.box(-3, 11, cabStartZ, 3, 11, cabStartZ + 1, "#1a1a1a", "metal");
  v.box(-3, 7, cabStartZ - 1, -3, 10, cabStartZ, "#1a1a1a", "metal");
  v.box(3, 7, cabStartZ - 1, 3, 10, cabStartZ, "#1a1a1a", "metal");

  // === ARCHED CAB ROOF ===
  // Roof with arch
  for (let x = -4; x <= 4; x++) {
    const archHeight = Math.max(0, 9 - Math.abs(x)) * 0.7;
    for (let z = cabStartZ - 1; z <= cabEndZ + 1; z++) {
      const roofY = 14 + Math.round(archHeight);
      v.set(x, roofY, z, "#2a1a0a", "matte");
      v.set(x, roofY + 1, z, "#352515", "matte");
      if (roofY > 14) {
        v.set(x, roofY + 2, z, "#2a1a0a", "matte");
      }
    }
  }
  // Roof ridge
  for (let z = cabStartZ - 1; z <= cabEndZ + 1; z++) {
    v.set(0, 23, z, "#352515", "matte");
    v.set(0, 24, z, "#403020", "matte");
  }

  // === CAB INTERIOR DETAILS ===
  // Firebox door (inside cab)
  v.box(-1, 5, 28, 1, 9, 30, "#880000", "emissive");
  // Controls
  v.box(-1, 8, 35, 0, 10, 37, "#555555", "metal");
  v.set(-1, 9, 36, "#777777", "metal");

  // === SIDE RODS (connecting rods on both sides) ===
  for (const side of [-1, 1]) {
    const cx = side * 5;
    // Rod between driving wheels z=-5, 5, 15
    v.box(cx, 2, -5, cx, 3, 5, "#666666", "metal");
    v.box(cx, 2, 5, cx, 3, 15, "#666666", "metal");
    // Connectors at wheel centers
    for (const z of [-5, 5, 15]) {
      v.box(cx - 0.5, 1.5, z - 0.5, cx + 0.5, 3.5, z + 0.5, "#777777", "metal");
    }
    // Big end circles at wheels
    for (const z of [-5, 5, 15]) {
      for (let a = 0; a < 360; a += 30) {
        const rad = a * Math.PI / 180;
        const px = Math.round(cx + Math.cos(rad) * 0.8);
        const pz = Math.round(z + Math.sin(rad) * 0.8);
        v.set(px, 2, pz, "#666666", "metal");
      }
    }
  }

  // === TENDER ===
  const tenderStartZ = 52;
  const tenderEndZ = 78;
  // Tender frame
  for (const side of [-1, 1]) {
    v.box(side * 5, 2, tenderStartZ, side * 5, 4, tenderEndZ, "#2a1a0a", "matte");
  }
  // Tender sides (high wooden rails)
  v.box(-5, 2, tenderStartZ, -5, 9, tenderEndZ, "#4a2a15", "matte");
  v.box(5, 2, tenderStartZ, 5, 9, tenderEndZ, "#4a2a15", "matte");
  // Tender front and rear
  v.box(-5, 2, tenderStartZ, 5, 9, tenderStartZ, "#4a2a15", "matte");
  v.box(-5, 2, tenderEndZ, 5, 9, tenderEndZ, "#4a2a15", "matte");

  // Tender floor
  for (let x = -4; x <= 4; x++) {
    for (let z = tenderStartZ + 1; z < tenderEndZ; z++) {
      v.set(x, 2, z, "#3a2515", "matte");
    }
  }

  // === COAL HEAP ===
  // Mounded coal surface
  for (let x = -4.5; x <= 4.5; x++) {
    for (let z = tenderStartZ + 2; z < tenderEndZ - 1; z++) {
      const distFromCenterX = Math.abs(x / 4.5);
      const distFromCenterZ = Math.abs((z - (tenderStartZ + tenderEndZ) / 2) / ((tenderEndZ - tenderStartZ) / 2));
      const height = 7 - Math.round((distFromCenterX * distFromCenterX + distFromCenterZ * distFromCenterZ) * 4);
      for (let y = 3; y <= Math.max(3, height); y++) {
        const shade = 0x1a + Math.round(Math.random() * 0x0a);
        const c = Math.random() < 0.3 
          ? `rgb(${shade + 4},${shade + 2},${shade})` 
          : `rgb(${shade},${shade},${shade})`;
        v.set(Math.round(x), y, z, c, "matte");
      }
    }
  }

  // Coal on sides
  for (const side of [-1, 1]) {
    for (let x = side * 4; x <= side * 5; x = x + 0.1 | 0) {
      for (let z = tenderStartZ + 2; z < tenderEndZ - 1; z++) {
        const height = 7 - Math.round(Math.pow((Math.abs(x) - 3) / 2, 2));
        for (let y = 3; y <= Math.max(3, height); y++) {
          v.set(Math.round(x), y, z, `rgb(${0x1f + Math.round(Math.random() * 5)},${0x1a + Math.round(Math.random() * 3)},${0x15})`, "matte");
        }
      }
    }
  }

  // Tender details - water tank access doors
  for (const z of [tenderStartZ + 8, tenderStartZ + 20, tenderStartZ + 35]) {
    v.box(-0.5, 3, z, 0.5, 5, z, "#3a1a0a", "matte");
  }

  // === COUPLING ===
  for (const side of [-1, 1]) {
    // Coupler between locomotive and tender
    v.set(side * 3, 3, 47, "#444444", "metal");
    v.set(side * 3, 3, 49, "#3a3a3a", "metal");
    v.set(side * 2.5, 2.5, 48, "#555555", "metal");
  }
  // Coupler link
  v.box(-3, 3, 48, 3, 3, 48, "#555555", "metal");

  // === BOILER TENDER PIPES ===
  // Steam pipes along side
  for (const side of [-1, 1]) {
    for (let z = 28; z <= 55; z++) {
      v.set(Math.round(side * 4.2), 5, z, "#666660", "metal");
      v.set(Math.round(side * 4.2), 6, z, "#5a5a58", "metal");
    }
  }

  // === LIGHTS & LANTERNS ===
  // Cab side lamps
  for (const side of [-1, 1]) {
    for (let a = 0; a < 360; a += 30) {
      const rad = a * Math.PI / 180;
      const px = Math.round(side * 4.5 + 0.5 * Math.cos(rad));
      const py = Math.round(13 + 0.5 * Math.sin(rad));
      v.set(px, py, cabStartZ + 5, Math.random() < 0.5 ? "#ffcc44" : "#ffdd66", "emissive");
    }
  }

  // === BACK TAIL LIGHT (on cab rear) ===
  for (let a = 0; a < 360; a += 20) {
    const rad = a * Math.PI / 180;
    const px = Math.round(2 * Math.cos(rad));
    const py = Math.round(18 + 2 * Math.sin(rad));
    v.set(px, py, cabEndZ, "#ff2200", "emissive");
  }
  v.set(0, 18, cabEndZ, "#ff4422", "emissive");

  // === STEAM PLUME ===
  // Billowing steam from smokestack, drifting backward and upward
  const seedBase = Date.now?.() || 42;
  function seededRandom(seed) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  // Main steam column
  const stackTopX = 0;
  const stackTopY = stackTopY + 1;
  const stackTopZ = stackZ;

  // Create a volumetric steam plume
  for (let t = 0; t < 60; t++) {
    const param = t / 60;
    const steamY = stackTopY + Math.round(param * 12 + Math.sin(param * 3) * 2);
    const steamZ = stackTopZ - Math.round(param * param * 12 + Math.sin(t * 0.5) * 2);
    const steamX = Math.round(Math.sin(t * 0.7) * (1 + param * 3));

    const plumeRadius = 1 + param * 3 + Math.sin(t * 0.4 + steamX * 0.3) * 0.5;

    for (let a = 0; a < 360; a += 15) {
      const rad = a * Math.PI / 180;
      const r = Math.random() * plumeRadius * (0.6 + 0.4 * Math.random());
      const px = Math.round(steamX + r * Math.cos(rad) * (0.8 + 0.2 * Math.sin(t * 0.3)));
      const py = steamY + Math.round(r * Math.sin(rad) * 0.7);
      const pz = Math.round(steamZ + r * Math.sin(rad) * 0.5);

      // White to light gray variation
      const white = Math.round(220 + Math.random() * 35);
      const shade = white - Math.round(param * 30);
      if (shade < 180) continue; // Don't place too dark voxels
      const c = `rgb(${shade},${shade},${shade})`;
      v.set(px, py, pz, c, "matte");
    }
  }

  // Secondary steam puffs
  for (let t = 0; t < 30; t++) {
    const puffT = t / 30;
    const puffY = stackTopY + 3 + Math.round(puffT * 10);
    const puffZ = stackTopZ - Math.round(puffT * puffT * 18);
    const puffX = Math.round(Math.sin(t * 1.1) * (2 + puffT * 4));

    const puffRadius = 0.8 + puffT * 2;

    for (let i = 0; i < 12; i++) {
      const angle = seededRandom(t * 7 + i * 13) * Math.PI * 2;
      const r = seededRandom(t * 11 + i * 17) * puffRadius;
      const px = Math.round(puffX + r * Math.cos(angle));
      const py = puffY + Math.round(seededRandom(t * 13 + i * 19) * puffRadius * 0.6);
      const pz = Math.round(puffZ + r * Math.sin(angle) * 0.5);

      const white = 210 + Math.round(seededRandom(t * 17 + i * 23) * 45);
      v.set(px, py, pz, `rgb(${white},${white},${white})`, "matte");
    }
  }

  // Extra steam wisps trailing back
  for (let t = 0; t < 40; t++) {
    const param = t / 40;
    const zPos = stackTopZ - Math.round(param * 20);
    const yPos = stackTopY + Math.round(3 + param * 15 + Math.sin(param * 4) * 2);
    const xPos = Math.round(Math.sin(param * 5) * 4);

    for (let i = 0; i < 6; i++) {
      const angle = i * Math.PI / 3 + t * 0.1;
      const r = 0.5 + Math.random() * 1.5 * param;
      const px = Math.round(xPos + r * Math.cos(angle));
      const py = Math.round(yPos + r * Math.sin(angle) * 0.4);
      const pz = zPos + Math.round((Math.random() - 0.5) * 2);

      const white = 215 + Math.round(Math.random() * 40);
      v.set(px, py, pz, `rgb(${white},${white},${white})`, "matte");
    }
  }

  // === BOILER INSUATION/CLADDING (some sections) ===
  // Firebox cladding at rear of boiler
  for (let a = 0; a < 360; a += 8) {
    const rad = a * Math.PI / 180;
    for (let r = boilerRadius; r <= boilerRadius + 0.8; r += 0.3) {
      const px = Math.round(r * Math.cos(rad));
      const py = Math.round(boilerCenterY + r * Math.sin(rad));
      // Firebox dome/cladding at rear
      for (let z = 22; z <= 28; z++) {
        v.set(px, py, z, r < boilerRadius + 0.5 ? "#2a2a28" : "#333330", "matte");
      }
    }
  }

  // === ASH PAN (under firebox) ===
  v.box(-3, 1, 28, 3, 2, 32, "#2a2a28", "metal");

  // === BELL ===
  // Bell on top of boiler/cab front
  v.box(-1, 14, 29, 1, 14, 31, "#8a7030", "metal");
  // Bell shape
  for (let i = 0; i < 8; i++) {
    const angle = i * Math.PI / 4;
    const r = 1.2;
    const px = Math.round(r * Math.cos(angle));
    const py = Math.round(14 + r * Math.sin(angle));
    v.set(px, py, 30, "#9a8540", "metal");
  }
  v.set(0, 15, 30, "#aa9050", "metal");

  // === FRONT HEADLIGHT SUPPORT BRACKETS ===
  v.box(-1.5, boilerCenterY + 3, boilerEndZ, 1.5, boilerCenterY + 3, lampZ - 2, "#2a2a28", "metal");
  v.box(-1.5, boilerCenterY - 4, boilerEndZ, 1.5, boilerCenterY - 4, lampZ - 2, "#2a2a28", "metal");

  // === WOODEN STEP on front of locomotive ===
  for (let x = -1; x <= 1; x++) {
    v.set(x, 2, -13, "#4a3020", "matte");
    v.set(x, 1, -13, "#3a2515", "matte");
  }

  // === LADDER on cab side for engine access ===
  for (const side of [1]) {
    // Steps
    for (let y = 3; y <= 9; y += 2) {
      v.box(-3.5, y, 44, -3, y, 44, "#4a3020", "matte");
      v.set(-3, y, 43, "#4a3020", "matte");
    }
    // Handrails
    for (let y = 7; y <= 13; y++) {
      v.set(-3.5, y, 43, "#555555", "metal");
    }
  }

  // === TENDER WATER OUTLET / DETAILS ===
  for (const side of [-1, 1]) {
    // Handrails on tender sides (top)
    for (let z = tenderStartZ + 2; z < tenderEndZ - 2; z++) {
      v.set(side * 5, 9, z, "#555555", "metal");
      // Vertical supports
      if (z % 6 === 0) {
        v.set(side * 5, 9, z, "#555555", "metal");
        v.set(side * 5, 8, z, "#555555", "metal");
      }
    }
    // Corner posts
    for (const z of [tenderStartZ + 1, tenderEndZ - 1]) {
      v.box(side * 5, 3, z, side * 5, 9, z, "#3a1a0a", "matte");
    }
  }

  // === NUMBER PLATE on cab sides ===
  v.box(-5, 10, cabStartZ + 10, -4, 11, cabStartZ + 13, "#1a1a1a", "metal");
  v.box(4, 10, cabStartZ + 10, 5, 11, cabStartZ + 13, "#1a1a1a", "metal");

  // === EXTRA CHASSIS DETAIL ===
  // Steam chest area
  v.box(-3, 9, 15, 3, 11, 20, "#252525", "matte");

  // === TIFIN (sand dome) ===
  v.box(-1, boilerCenterY + boilerRadius - 1, 20, 1, boilerCenterY + boilerRadius + 1, 23, "#2a2a28", "matte");
  // Sand pipe
  v.box(-0.5, boilerCenterY, 23, 0.5, boilerCenterY, 26, "#4a4a48", "metal");
  v.set(0, boilerCenterY, 23, "#4a4a48", "metal");

  // === FINISHING - some random texture detail ===
  // Weathering on boiler
  for (let z = -5; z <= 25; z += 2) {
    if (Math.random() < 0.3) {
      for (let a = 0; a < 360; a += 45) {
        const rad = a * Math.PI / 180;
        const px = Math.round((boilerRadius + 0.3) * Math.cos(rad));
        const py = Math.round(boilerCenterY + (boilerRadius + 0.3) * Math.sin(rad));
        const shade = 0x20 + Math.round(Math.random() * 0x08);
        v.set(px, py, z, `rgb(${shade},${shade},${shade})`, "matte");
      }
    }
  }

  // Small oil can / detail on running board
  v.set(2, 4, 10, "#555550", "metal");
  v.set(2, 4, 11, "#555550", "metal");

  // Whistle
  v.box(-0.5, boilerCenterY + 1, 14, 0.5, boilerCenterY + 3, 14, "#666660", "metal");
  v.set(0, boilerCenterY + 3, 14, "#777770", "metal");
}
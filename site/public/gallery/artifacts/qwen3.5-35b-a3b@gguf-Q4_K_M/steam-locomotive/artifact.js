function build(v) {
  // Railway track - gravel ballast bed
  for (let z = -30; z <= 40; z++) {
    for (let x = -12; x <= 12; x++) {
      v.set(x, 0, z, "#887766", "matte"); // ballast
    }
  }
  
  // Wooden crossties
  for (let z = -30; z <= 40; z += 2) {
    for (let x = -8; x <= 8; x += 2) {
      v.set(x, 0, z, "#6b4423", "matte"); // wood ties
    }
  }
  
  // Steel rails
  for (let z = -30; z <= 40; z++) {
    v.set(-4, 0, z, "#777777", "metal"); // left rail
    v.set(4, 0, z, "#777777", "metal"); // right rail
    v.set(-4, 1, z, "#777777", "metal"); // left rail top
    v.set(4, 1, z, "#777777", "metal"); // right rail top
  }
  
  const chassisY = 1;
  const locoLength = 28;
  const boilerY = 10;
  const cabZStart = 5;
  const tenderZStart = 12;
  
  // ==================== COWCATCHER & FRONT FRAME ====================
  // Angled cowcatcher (pilot)
  for (let z = -8; z <= 0; z++) {
    const depth = z + 8;
    const width = 4 + depth * 0.25;
    for (let x = -width; x <= width; x++) {
      if (Math.random() < 0.7) {
        v.set(x, chassisY, z, "#444444", "metal");
        v.set(x, chassisY + 1, z, "#333333", "metal");
      }
    }
  }
  
  // Front buffer beam
  for (let x = -5; x <= 5; x++) {
    v.set(x, chassisY + 1, -7, "#555555", "metal");
    v.set(x, chassisY + 2, -7, "#555555", "metal");
  }
  // Buffers (round iron)
  v.box(-3, chassisY + 1, -6, -1, chassisY + 3, -6, "#333333", "metal");
  v.box(1, chassisY + 1, -6, 3, chassisY + 3, -6, "#333333", "metal");
  v.set(0, chassisY + 2, -6, "#222222", "matte"); // center buffer pad
  
  // ==================== CHASSIS FRAME ====================
  // Frame sides and undercarriage
  for (let z = -7; z <= locomotiveBodyZEnd(); z++) {
    for (let x of [-9, 9]) {
      v.set(x, chassisY, z, "#2a2a2a", "metal"); // side frame
      v.set(x, chassisY + 1, z, "#222222", "metal");
    }
    if (z < 0 || z > 10) { // Skip under cab/tender area
      for (let x = -8; x <= 8; x++) {
        v.set(x, chassisY, z, "#2a2a2a", "metal"); // floor
      }
    }
  }
  
  function locomotiveBodyZEnd() {
    return -4; // boiler extends to cab
  }
  
  // ==================== DRIVING WHEELS ====================
  const wheelPositions = [-6, 2, 10];
  
  for (const wz of wheelPositions) {
    // Left wheel
    v.cylinder(8, chassisY - 2, wz, 3, 2, "#cc2222", "metal");
    v.cylinder(-8, chassisY - 2, wz, 3, 2, "#cc2222", "metal");
    
    // Right wheels (offset in Y for depth)
    v.cylinder(8, chassisY - 1, wz, 3, 2, "#cc2222", "metal");
    v.cylinder(-8, chassisY - 1, wz, 3, 2, "#cc2222", "metal");
    
    // Wheel spokes and hub
    for (let angle = 0; angle < 8; angle++) {
      const angleRad = (angle * Math.PI) / 4;
      const sx = Math.round(Math.cos(angleRad) * 2);
      const sy = Math.round(Math.sin(angleRad) * 2);
      v.set(8 + sx, chassisY - 1, wz, "#cc2222", "metal");
      v.set(8 + sx, chassisY - 2, wz, "#cc2222", "metal");
      v.set(-8 + sx, chassisY - 1, wz, "#cc2222", "metal");
      v.set(-8 + sx, chassisY - 2, oz, "#cc2222", "metal");
    }
    
    // Axle
    v.line(8, chassisY - 1, wz - 1, -8, chassisY - 1, wz + 1, "#444444", "metal");
  }
  
  // Side rods connecting wheels
  for (const z of [wheelPositions[0] + 1, wheelPositions[1] + 1, wheelPositions[2] + 1]) {
    for (const wx of [6, -6]) {
      for (let dz = -1; dz <= 1; dz++) {
        v.set(wx, chassisY, z + dz, "#884400", "metal");
        v.set(wx, chassisY + 1, z + dz, "#995511", "metal");
      }
    }
  }
  
  // Front bogie (pilot) wheels
  v.cylinder(7, chassisY - 2, -13, 2, 2, "#aa2222", "metal");
  v.cylinder(-7, chassisY - 2, -13, 2, 2, "#aa2222", "metal");
  v.cylinder(7, chassisY - 1, -13, 2, 2, "#aa2222", "metal");
  v.cylinder(-7, chassisY - 1, -13, 2, 2, "#aa2222", "metal");
  
  // ==================== BOILER ====================
  const boilerRadius = 5;
  const boilerZEnd = 4;
  
  // Main boiler cylinder
  v.cylinder(0, boilerY, -5, boilerRadius, 16, "#222222", "metal");
  
  // Brass bands
  for (const z of [-3, 0, 3, 8]) {
    v.cylinder(0, boilerY + boilerRadius - 1, z, boilerRadius + 1, 1, "#ffaa00", "metal");
    v.cylinder(0, boilerY + 2, z, boilerRadius + 1, 1, "#ffaa00", "metal");
  }
  
  // Boiler front face with firebox area
  v.box(-5, boilerY - 1, -5, 5, boilerY + 6, -5, "#1a1a1a", "matte");
  v.set(0, boilerY + 3, -5, "#ff5500", "emissive"); // firebox glow
  
  // Steam dome on top
  v.sphere(0, boilerY + boilerRadius, boilerZEnd - 2, 3, "#333333", "metal");
  v.box(-1, boilerY + boilerRadius + 2, boilerZEnd - 2, 1, boilerY + boilerRadius + 4, boilerZEnd, "#444444", "metal");
  
  // Headlamp (emissive warm light)
  v.box(-3, boilerY + 3, -6, 3, boilerY + 5, -6, "#cc8844", "emissive");
  v.set(0, boilerY + 3, -6, "#ffcc66", "emissive");
  v.set(0, boilerY + 4, -6, "#ffdd88", "emissive");
  
  // Side lamps
  v.set(-4, boilerY + 3, -5, "#ffaa22", "emissive");
  v.set(4, boilerY + 3, -5, "#ffaa22", "emissive");
  
  // ==================== SMOKESTACK ====================
  const stackZ = boilerZEnd - 4;
  const stackBaseY = boilerY + boilerRadius + 1;
  
  // Flared smokestack (wider at bottom)
  for (let h = 0; h < 8; h++) {
    const radius = 2.5 - h * 0.3;
    const startY = stackBaseY - h;
    const endY = startY + 2;
    if (radius > 0) {
      v.cylinder(0, startY, stackZ, Math.ceil(radius), endY - startY, "#333333", "metal");
    }
  }
  // Top rim
  v.cylinder(0, stackBaseY - 7, stackZ, 3, 1, "#cccccc", "metal");
  
  // Smoke inside (darker)
  v.box(-1, stackBaseY - 7, stackZ + 1, 1, stackBaseY - 2, stackZ + 1, "#111111", "glass");
  
  // ==================== STEAM PLUME ====================
  const steamSeed = 42;
  Math.seedrandom(seed); // Reset for consistent plume
  
  const steamColors = ["#ffffff", "#cccccc", "#eeeeee", "#dddddd"];
  let plumeZ = stackZ + 2;
  let plumeWidth = 3;
  
  for (let h = 0; h < 15 && plumeZ <= 20; h++) {
    const puffY = Math.floor(h * 2); // upward drift
    const puffZ = plumeZ + h * 1.5; // backward drift
    const puffRadius = Math.max(1, plumeWidth - h * 0.3);
    
    for (let dx = -puffRadius; dx <= puffRadius; dx++) {
      for (let dy = -1; dy <= 2; dy++) {
        if (Math.random() < 0.5 + Math.random() * 0.3) {
          const color = steamColors[Math.floor(Math.random() * steamColors.length)];
          v.set(dx, puffY + dy, puffZ, color, "glass");
        }
      }
    }
  }
  
  // Reset seed
  Math.seedrandom(seed);
  
  // ==================== CAB ====================
  const cabZStart = -4;
  const cabZEnd = 6;
  
  // Cab frame (arched roof)
  v.box(-9, chassisY + 1, cabZStart, 9, chassisY + 6, cabZEnd, "#333333", "metal");
  v.box(-8, chassisY + 1, cabZStart + 1, 8, chassisY + 5, cabZEnd - 1, "#2a2a2a", "metal");
  
  // Arched roof
  for (let z = cabZStart; z < cabZEnd; z++) {
    for (let x = -8; x <= 8; x++) {
      const height = 4 - (x * x) / 20;
      if (height > 0) {
        v.set(x, chassisY + 4 + Math.floor(height), z, "#444444", "matte");
        v.set(x, chassisY + 5 + Math.floor(height), z, "#444444", "matte");
      }
    }
  }
  
  // Side windows (glass)
  v.box(-6, chassisY + 2, cabZStart + 2, -6, chassisY + 4, cabZEnd - 1, "#aaaaff", "glass");
  v.box(5, chassisY + 2, cabZStart + 2, 7, chassisY + 4, cabZEnd - 1, "#aaaaff", "glass");
  
  // Front cab window
  v.box(-5, chassisY + 2, cabZStart, 5, chassisY + 4, cabZStart + 1, "#aaccff", "glass");
  
  // Cab door
  v.set(8, chassisY + 2, cabZStart + 3, "#222222", "metal");
  v.set(8, chassisY + 3, cabZStart + 3, "#222222", "metal");
  v.set(8, chassisY + 3, cabZStart + 3, "#ddcc88", "matte"); // door handle
  
  // Cab details
  v.line(0, chassisY + 3, cabZStart + 1, 0, chassisY + 3, cabZEnd - 1, "#111111", "metal"); // center line
  
  // ==================== COAL TENDER ====================
  const tenderZStart = cabZEnd;
  const tenderZEnd = tenderZStart + 16;
  
  // Tender body frame
  v.box(-10, chassisY, tenderZStart, 10, chassisY + 3, tenderZEnd, "#333333", "metal");
  
  // Tender sides (open top for coal)
  for (let z = tenderZStart; z <= tenderZEnd; z++) {
    for (let x of [-10, 10]) {
      v.set(x, chassisY + 1, z, "#444444", "metal");
      v.set(x, chassisY + 2, z, "#444444", "metal");
    }
    v.set(-10, chassisY + 1, z, "#555555", "metal");
    v.set(10, chassisY + 1, z, "#555555", "metal");
  }
  
  // Tender bottom
  for (let z = tenderZStart; z <= tenderZEnd; z++) {
    for (let x = -9; x <= 9; x++) {
      v.set(x, chassisY, z, "#2a2a2a", "metal");
    }
  }
  
  // Coal heap (heaped mound on tender)
  const coalColors = ["#1a1410", "#1f1814", "#241c16", "#262119"];
  for (let z = tenderZStart; z < tenderZEnd - 2; z++) {
    const coalHeight = 1 + Math.floor(Math.random() * 3);
    const coalRadius = 8 - Math.abs(z - tenderZStart - 6);
    
    for (let x = -coalRadius; x <= coalRadius; x++) {
      for (let dz = 0; dz <= coalHeight; dz++) {
        if (Math.random() < 0.9) {
          v.set(x, chassisY + 3 + dz, z, coalColors[Math.floor(Math.random() * coalColors.length)], "matte");
        }
        if (x < -coalRadius + 2 || x > coalRadius - 2) {
          for (let dy = 0; dy <= dz; dy++) {
            v.set(x, chassisY + 3 + dy + 1, z, coalColors[Math.floor(Math.random() * coalColors.length)], "matte");
          }
        }
      }
    }
  }
  
  // Coal piles on edge (overflow)
  for (let edgeX of [-10, 10]) {
    for (let z = tenderZStart + 4; z < tenderZEnd; z++) {
      for (let dy = 0; dy <= 2; dy++) {
        if (Math.random() < 0.4) {
          v.set(edgeX, chassisY + 3 + dy, z, coalColors[Math.floor(Math.random() * coalColors.length)], "matte");
        }
      }
    }
  }
  
  // Tender coupling hook at front
  v.set(0, chassisY + 1, tenderZStart - 1, "#666666", "metal");
  v.cylinder(0, chassisY + 1, tenderZStart - 2, 1, 2, "#555555", "metal");
  
  // Tank details on tender
  v.cylinder(-7, chassisY + 2, tenderZStart + 4, 2, 2, "#333333", "metal");
  v.cylinder(7, chassisY + 2, tenderZStart + 8, 2, 2, "#333333", "metal");
  
  // Air reservoir
  v.cylinder(0, chassisY + 2, tenderZStart + 10, 1, 3, "#444444", "metal");
  
  // ==================== PILOT LIGHTS & ADDITIONAL DETAILS ====================
  // Pilot lamps on front cowcatcher
  v.set(-6, chassisY + 2, -5, "#ffaa00", "emissive");
  v.set(6, chassisY + 2, -5, "#ffaa00", "emissive");
  
  // Sand domes on top of boiler
  v.sphere(-2, boilerY + boilerRadius, 2, 1, "#555555", "metal");
  v.sphere(2, boilerY + boilerRadius, 2, 1, "#555555", "metal");
  
  // Whistle
  v.cylinder(0, boilerY + boilerRadius, -2, 1, 2, "#444444", "metal");
  v.cylinder(0, boilerY + boilerRadius + 2, -2, 1.5, 1, "#333333", "metal");
  
  // Handrails
  for (let z = boilerZStart, x of [-4, 4]) {
    v.line(x, chassisY + 3, z, x, chassisY + 3, boilerZEnd, "#555555", "metal");
  }
  
  // Cab handrail on side
  for (let z = cabZStart; z < cabZEnd - 1; z++) {
    for (const x of [-9, 9]) {
      v.set(x, chassisY + 4, z, "#555555", "metal");
      v.set(x, chassisY + 5, z, "#555555", "metal");
    }
  }
}
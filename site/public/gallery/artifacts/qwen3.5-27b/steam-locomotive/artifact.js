function build(v) {
  // Colors
  const RAIL_GRAY = "#666666";
  const BALLAST = "#707070";
  const WOOD_DARK = "#5C4033";
  const BRASS = "#C9A961";
  const BRASS_SHINY = "#D4AF37";
  const STEEL = "#2A2A2A";
  const IRON = "#1A1A1A";
  const RED_WHEEL = "#8B1A1A";
  const RED_RIM = "#AA2222";
  const BOILER_BLACK = "#0F0F0F";
  const STEAM_WHITE = "#F5F5F5";
  const STEAM_GRAY = "#D0D0D0";
  const COAL = "#0A0A0A";
  const COAL_DARK = "#1A1A1A";
  const COAL_LIGHT = "#2D2D2D";
  const CAB_BROWN = "#5D4037";
  const CAB_TRIM = "#735242";
  const LAMP_GLOW = "#FFD700";
  const GLASS = "#B0C4DE";
  
  // Track parameters
  const trackZ = -70;
  const trackEnd = 60;
  const sleeperSpacing = 4;
  
  // Build railway bed
  // Ballast bed
  for (let z = trackZ; z <= trackEnd; z++) {
    for (let x = -8; x <= 8; x++) {
      if (Math.abs(x) >= 7) continue;
      // Gravel texture variation
      const shade = Math.random() > 0.5 ? BALLAST : "#606060";
      v.set(x, 0, z, shade, "matte");
      if (Math.random() > 0.3) {
        v.set(x, 1, z, shade, "matte");
      }
    }
  }
  
  // Track sleepers
  for (let z = trackZ; z <= trackEnd; z += sleeperSpacing) {
    for (let x = -6; x <= 6; x++) {
      v.set(x, 1, z, WOOD_DARK, "matte");
    }
  }
  
  // Rails
  for (let z = trackZ; z <= trackEnd; z++) {
    v.set(-3, 2, z, RAIL_GRAY, "metal");
    v.set(3, 2, z, RAIL_GRAY, "metal");
    // Rail ties
    if (z % sleeperSpacing === 0) {
      v.set(-3, 1, z, WOOD_DARK, "matte");
      v.set(3, 1, z, WOOD_DARK, "matte");
    }
  }
  
  // === COWCATCHER ===
  const cowcatcherZ = -45;
  // Frame structure
  for (let z = cowcatcherZ; z <= cowcatcherZ + 4; z++) {
    for (let x = -5; x <= 5; x += 2) {
      // Angled front that narrows toward the back
      const width = 5 - (z - cowcatcherZ) / 2;
      if (Math.abs(x) <= Math.floor(width)) {
        v.set(x, 1, z, IRON, "metal");
      }
    }
  }
  // Diagonal bars for cowcatcher effect
  for (let i = 0; i <= 5; i++) {
    const x = i - 2;
    const z = cowcatcherZ + i + 2;
    v.set(x, 2, z, IRON, "metal");
    v.set(-x, 2, z, IRON, "metal");
  }
  
  // Buffer beam (front)
  for (let x = -5; x <= 5; x++) {
    for (let y = 1; y <= 3; y++) {
      v.set(x, y, cowcatcherZ + 5, STEEL, "metal");
    }
  }
  // Buffer blocks
  v.box(-6, 2, cowcatcherZ + 4, -4, 4, cowcatcherZ + 5, "#4A4A4A", "metal");
  v.box(4, 2, cowcatcherZ + 4, 6, 4, cowcatcherZ + 5, "#4A4A4A", "metal");
  
  // === FRONT BOGIE ===
  const bogieZ = -35;
  const bogieY = 3;
  const bogieRadius = 4;
  
  // Bogie frame
  v.box(-3, bogieY, bogieZ - 2, 3, bogieY + 1, bogieZ + 2, IRON, "metal");
  
  // Bogie wheels (smaller)
  const bogieWheelSize = 3;
  for (let side of [-1, 1]) {
    const ox = side * 3;
    // Wheel shape
    for (let i = -bogieWheelSize; i <= bogieWheelSize; i++) {
      for (let j = -bogieWheelSize; j <= bogieWheelSize; j++) {
        if (i * i + j * j <= bogieWheelSize * bogieWheelSize) {
          const dy = j;
          const dx = i;
          if (side === 1) {
            v.set(ox + Math.abs(dx) - 1, bogieY + dy, bogieZ, RED_WHEEL, "metal");
          } else {
            v.set(ox - Math.abs(dx) + 1, bogieY + dy, bogieZ, RED_WHEEL, "metal");
          }
        }
      }
    }
    // Rim detail
    for (let theta = 0; theta < Math.PI * 2; theta += 0.3) {
      const rx = ox + Math.cos(theta) * (side * (3 + 0.5));
      const ry = bogieY + Math.sin(theta) * 3;
      v.set(Math.round(rx), Math.round(ry), bogieZ, RED_RIM, "metal");
    }
  }
  
  // === BOILER ===
  const boilerFrontZ = -22;
  const boilerBackZ = 12;
  const boilerBaseY = 6;
  const boilerRadius = 4;
  
  // Main boiler body (cylinder approximated with spheres/boxes)
  for (let z = boilerFrontZ; z <= boilerBackZ; z++) {
    for (let y = boilerBaseY - boilerRadius + 1; y <= boilerBaseY + boilerRadius; y++) {
      for (let x = -boilerRadius + 1; x <= boilerRadius - 1; x++) {
        const distFromCenter = Math.sqrt(x * x + Math.pow(y - boilerBaseY, 2));
        if (distFromCenter <= boilerRadius - 0.5) {
          v.set(x, y, z, BOILER_BLACK, "metal");
        }
      }
    }
    // Outer shell
    for (let theta = 0; theta < Math.PI * 2; theta += 0.15) {
      const rx = Math.cos(theta) * boilerRadius;
      const ry = boilerBaseY + Math.sin(theta) * boilerRadius;
      v.set(Math.round(rx), Math.round(ry), z, IRON, "metal");
    }
  }
  
  // Boiler bands (brass)
  for (let bandZ of [-18, -8, 2]) {
    for (let theta = 0; theta < Math.PI * 2; theta += 0.15) {
      const rx = Math.cos(theta) * (boilerRadius + 0.5);
      const ry = boilerBaseY + Math.sin(theta) * boilerRadius;
      v.set(Math.round(rx), Math.round(ry), bandZ, BRASS_SHINY, "metal");
    }
  }
  
  // === SMOKESTACK ===
  const smokestackZ = -26;
  const smokestackY = boilerBaseY + boilerRadius;
  const smokestackHeight = 8;
  
  // Flared base
  v.box(-3, smokestackY, smokestackZ - 1, 3, smokestackY + 1, smokestackZ + 1, IRON, "metal");
  
  // Stack shaft
  for (let y = 1; y <= smokestackHeight; y++) {
    const radius = y <= 2 ? 2 : 1;
    for (let theta = 0; theta < Math.PI * 2; theta += 0.3) {
      const rx = Math.cos(theta) * radius;
      const ry = smokestackY + y;
      v.set(Math.round(rx), Math.round(ry), smokestackZ, STEEL, "metal");
      v.set(Math.round(rx), Math.round(ry), smokestackZ + 1, STEEL, "metal");
      v.set(Math.round(rx), Math.round(ry), smokestackZ - 1, STEEL, "metal");
    }
  }
  
  // Flared top
  v.box(-2, smokestackY + smokestackHeight, smokestackZ - 1, 2, smokestackY + smokestackHeight + 1, smokestackZ + 1, STEEL, "metal");
  
  // Steam plume (billowing backward and up)
  for (let p = 0; p < 80; p++) {
    const offsetZ = -4 + Math.random() * 20; // Goes backward
    const offsetY = 2 + Math.random() * 15; // Goes upward
    const offsetX = (Math.random() - 0.5) * 6;
    const steamZ = smokestackZ + Math.floor(offsetZ);
    const steamY = smokestackY + smokestackHeight + Math.floor(offsetY);
    const steamX = Math.floor(offsetX);
    
    // Drifts to the side a bit
    const color = Math.random() > 0.3 ? STEAM_WHITE : STEAM_GRAY;
    // Only place if not colliding with train body
    if (steamZ > smokestackZ + 2 && steamY < 25) {
      v.set(steamX, steamY, steamZ, color, "matte");
      if (Math.random() > 0.5 && steamY > 12) {
        v.set(steamX + 1, steamY, steamZ, color, "matte");
      }
    }
  }
  
  // More detailed steam cloud above smokestack
  for (let i = 0; i < 120; i++) {
    const sy = smokestackY + smokestackHeight + 3 + Math.floor(Math.random() * 12);
    const sx = Math.floor((Math.random() - 0.5) * 8);
    const sz = smokestackZ + Math.floor(Math.random() * 8);
    if (sy <= 25) {
      v.set(sx, sy, sz, Math.random() > 0.4 ? STEAM_WHITE : STEAM_GRAY, "matte");
    }
  }
  
  // === STEAM DOME ===
  const domeZ = -8;
  const domeY = boilerBaseY + boilerRadius;
  v.box(-2, domeY, domeZ - 1, 2, domeY + 2, domeZ + 1, BRASS, "metal");
  v.sphere(0, domeY + 3, domeZ, 2, BRASS_SHINY, "metal");
  // Dome valve
  v.set(0, domeY + 5, domeZ, STEEL, "metal");
  v.set(0, domeY + 6, domeZ, BRASS, "metal");
  
  // === HEADLAMP ===
  const lampZ = boilerFrontZ;
  const lampY = boilerBaseY + 2;
  // Lamp housing
  v.set(0, lampY, lampZ, BRASS, "metal");
  v.set(0, lampY + 1, lampZ, LAMP_GLOW, "emissive");
  v.box(-1, lampY + 2, lampZ, 1, lampY + 3, lampZ, BRASS, "metal");
  
  // === DRIVING WHEELS ===
  function createDrivingWheel(v, wheelZ, size, yBase) {
    const rim = size;
    const wheelX = 4; // Distance from center
    
    // Create spoked wheel
    for (let theta = 0; theta < Math.PI * 2; theta += 0.15) {
      const rx = wheelX + Math.cos(theta) * rim;
      const ry = yBase + Math.sin(theta) * rim;
      v.set(Math.round(rx), Math.round(ry), wheelZ, RED_RIM, "metal");
      v.set(Math.round(rx), Math.round(ry), wheelZ + 1, RED_RIM, "metal");
    }
    
    // Inner wheel fill with spokes
    for (let theta = 0; theta < Math.PI * 2; theta += 0.25) {
      for (let r = 1; r < rim - 1; r++) {
        v.set(Math.round(wheelX + Math.cos(theta) * r), Math.round(yBase + Math.sin(theta) * r), wheelZ, RED_WHEEL, "metal");
        v.set(Math.round(-wheelX - Math.cos(theta) * r), Math.round(yBase + Math.sin(theta) * r), wheelZ, RED_WHEEL, "metal");
        v.set(Math.round(wheelX + Math.cos(theta) * r), Math.round(yBase + Math.sin(theta) * r), wheelZ + 1, RED_WHEEL, "metal");
        v.set(Math.round(-wheelX - Math.cos(theta) * r), Math.round(yBase + Math.sin(theta) * r), wheelZ + 1, RED_WHEEL, "metal");
      }
    }
    
    // Hub
    v.box(wheelX - 1, yBase - 1, wheelZ, wheelX + 1, yBase + 1, wheelZ + 1, RED_RIM, "metal");
    v.box(-wheelX - 1, yBase - 1, wheelZ, -wheelX + 1, yBase + 1, wheelZ + 1, RED_RIM, "metal");
    
    return wheelZ;
  }
  
  const drivingWheelY = 3;
  const drivingWheelSize = 6;
  
  // Three sets of driving wheels
  createDrivingWheel(v, -18, drivingWheelSize, drivingWheelY);
  createDrivingWheel(v, -10, drivingWheelSize, drivingWheelY);
  createDrivingWheel(v, -2, drivingWheelSize, drivingWheelY);
  
  // === PISTON RODS ===
  // Main connecting rod to front driving wheel
  const rodY = 5;
  v.box(-3, rodY, -38, 3, rodY + 1, -36, STEEL, "metal");
  v.box(-3, rodY, -36, 3, rodY + 1, -20, STEEL, "metal");
  // Pin to wheel
  v.set(5, rodY, -18, BRASS, "metal");
  v.set(5, rodY + 1, -18, BRASS, "metal");
  
  // === CONNECTING RODS (side rods) ===
  for (let z1 = -18; z1 < -5; z1 += 8) {
    const z2 = z1 + 8;
    // Top rod
    v.line(4, drivingWheelY + drivingWheelSize - 2, z1, 4, drivingWheelY + drivingWheelSize - 2, z2, BRASS, "metal");
    // Bottom rod
    v.line(4, drivingWheelY - drivingWheelSize + 2, z1, 4, drivingWheelY - drivingWheelSize + 2, z2, BRASS, "metal");
    // Same on left side
    v.line(-4, drivingWheelY + drivingWheelSize - 2, z1, -4, drivingWheelY + drivingWheelSize - 2, z2, BRASS, "metal");
    v.line(-4, drivingWheelY - drivingWheelSize + 2, z1, -4, drivingWheelY - drivingWheelSize + 2, z2, BRASS, "metal");
  }
  
  // === CAB ===
  const cabZ = 8;
  const cabStartZ = cabZ - 2;
  const cabEndZ = cabZ + 12;
  const cabBottomY = 2;
  const cabWidth = 4;
  const cabHeight = 6;
  
  // Cab walls (hollow box)
  v.hollowBox(-cabWidth, cabBottomY, cabStartZ, cabWidth, cabBottomY + cabHeight, cabEndZ, CAB_BROWN, "matte");
  
  // Cab floor
  v.box(-cabWidth, cabBottomY, cabStartZ, cabWidth, cabBottomY, cabEndZ, WOOD_DARK, "matte");
  
  // Arched roof
  for (let z = cabStartZ; z <= cabEndZ; z++) {
    for (let x = -cabWidth - 1; x <= cabWidth + 1; x++) {
      const arcHeight = Math.sqrt((cabWidth + 1) * (cabWidth + 1) - x * x);
      const roofY = cabBottomY + cabHeight + Math.floor(Math.min(arcHeight, 3));
      if (roofY >= cabBottomY + cabHeight) {
        v.set(x, roofY, z, CAB_TRIM, "matte");
      }
    }
  }
  
  // Cab windows
  // Front window (facing forward)
  v.set(-1, cabBottomY + 3, cabStartZ, GLASS, "glass");
  v.set(0, cabBottomY + 3, cabStartZ, GLASS, "glass");
  v.set(1, cabBottomY + 3, cabStartZ, GLASS, "glass");
  
  // Side windows
  for (let side of [-1, 1]) {
    const wx = side * cabWidth;
    v.set(wx, cabBottomY + 2, cabStartZ + 2, GLASS, "glass");
    v.set(wx, cabBottomY + 2, cabStartZ + 4, GLASS, "glass");
    v.set(wx, cabBottomY + 3, cabStartZ + 2, GLASS, "glass");
  }
  
  // Cab interior (engineer silhouette)
  v.set(-1, cabBottomY + 1, cabStartZ + 5, "#2A2A2A", "matte");
  v.set(-1, cabBottomY + 2, cabStartZ + 5, "#1A1A1A", "matte");
  v.set(-1, cabBottomY + 3, cabStartZ + 5, "#3A3A3A", "matte");
  
  // Chimney glow visible through roof
  v.set(0, cabBottomY + cabHeight + 2, cabEndZ, "#8B4513", "matte");
  
  // Coupling between cab and tender
  v.set(-1, 2, cabEndZ + 1, STEEL, "metal");
  v.set(0, 2, cabEndZ + 1, STEEL, "metal");
  v.set(1, 2, cabEndZ + 1, STEEL, "metal");
  
  // === TENDER ===
  const tenderStartZ = cabEndZ + 2;
  const tenderEndZ = tenderStartZ + 20;
  const tenderY = 2;
  const tenderWidth = 5;
  const tenderDepth = 7;
  const tenderHeight = 3;
  
  // Tender base/bed (hollow)
  v.hollowBox(-tenderWidth, tenderY, tenderStartZ, tenderWidth, tenderY + tenderHeight, tenderEndZ, CAB_BROWN, "matte");
  
  // Tender floor
  v.box(-tenderWidth, tenderY, tenderStartZ, tenderWidth, tenderY, tenderEndZ, WOOD_DARK, "matte");
  
  // Coal loader (raised coal pile)
  for (let z = tenderStartZ + 2; z <= tenderEndZ - 2; z++) {
    for (let y = tenderY + 1; y <= tenderY + 4; y++) {
      for (let x = -tenderWidth + 1; x <= tenderWidth - 1; x++) {
        // Coal piles higher in the middle
        const coalHeight = tenderY + 4 - Math.floor(Math.abs(x)) - Math.floor(Math.abs(z - tenderStartZ - 9) / 3);
        if (y <= coalHeight && y >= tenderY + 1) {
          // Varied coal color
          const coalColor = Math.random() > 0.5 ? COAL : (Math.random() > 0.5 ? COAL_DARK : COAL_LIGHT);
          v.set(x, y, z, coalColor, "matte");
        }
      }
    }
  }
  
  // Coal texture on top
  for (let z = tenderStartZ + 3; z <= tenderEndZ - 3; z++) {
    for (let x = -3; x <= 3; x++) {
      const topY = tenderY + 4;
      if (Math.abs(x) < 4) {
        v.set(x, topY, z, Math.random() > 0.4 ? COAL : COAL_LIGHT, "matte");
      }
    }
  }
  
  // Tender running gear (small wheels under tender)
  const tenderWheelZ = [tenderStartZ + 4, tenderStartZ + 10, tenderStartZ + 16];
  const tenderWheelRadius = 3;
  const tenderWheelY = 2;
  
  for (const twz of tenderWheelZ) {
    const rimSize = tenderWheelRadius;
    for (let theta = 0; theta < Math.PI * 2; theta += 0.25) {
      const rx = 4 + Math.cos(theta) * rimSize;
      const ry = tenderWheelY + Math.sin(theta) * rimSize;
      v.set(Math.round(rx), Math.round(ry), twz, STEEL, "metal");
      v.set(Math.round(-rx), Math.round(ry), twz, STEEL, "metal");
    }
    // Wheel fill
    for (let r = 1; r < rimSize; r++) {
      for (let theta = 0; theta < Math.PI * 2; theta += 0.5) {
        v.set(Math.round(4 + Math.cos(theta) * r), Math.round(tenderWheelY + Math.sin(theta) * r), twz, IRON, "metal");
        v.set(Math.round(-4 - Math.cos(theta) * r), Math.round(tenderWheelY + Math.sin(theta) * r), twz, IRON, "metal");
      }
    }
  }
  
  // Tender water tank detail (small dome on top)
  for (let z = tenderStartZ + 6; z <= tenderStartZ + 10; z++) {
    v.set(0, tenderY + 5, z, CAB_TRIM, "metal");
  }
  
  // Tender coupler (back)
  v.set(-1, tenderY, tenderEndZ + 1, STEEL, "metal");
  v.set(0, tenderY, tenderEndZ + 1, STEEL, "metal");
  v.set(1, tenderY, tenderEndZ + 1, STEEL, "metal");
  
  // Tender detail - railing
  for (let z = tenderStartZ + 1; z <= tenderEndZ; z += 2) {
    v.set(tenderWidth, tenderY + 2, z, STEEL, "metal");
    v.set(-tenderWidth, tenderY + 2, z, STEEL, "metal");
  }
  
  // === FINAL DETAILS ===
  // Whistle on boiler
  v.set(1, boilerBaseY + boilerRadius + 1, -15, STEEL, "metal");
  v.set(1, boilerBaseY + boilerRadius + 2, -15, STEEL, "metal");
  
  // Oil tanks on sides
  v.box(-6, 4, -12, -5, 7, 0, BRASS, "metal");
  v.box(5, 4, -12, 6, 7, 0, BRASS, "metal");
  
  // Safety valves on dome
  for (let dx of [-1, 1]) {
    v.set(dx, domeY + 4, domeZ, STEEL, "metal");
  }
  
  // Connecting pipes
  v.set(0, boilerBaseY + boilerRadius - 1, 5, STEEL, "metal");
  v.set(0, boilerBaseY + boilerRadius - 2, 6, STEEL, "metal");
}
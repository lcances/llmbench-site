function build(v) {
  // Helper bounds
  const B = v.box.bind(v);
  const HB = v.hollowBox.bind(v);
  const C = v.cylinder.bind(v);
  const S = v.sphere.bind(v);
  const L = v.line.bind(v);
  const set = v.set.bind(v);
  const clear = v.clear.bind(v);
  
  // --- TRACK SYSTEM ---
  const trackWidth = 6;
  const railY = 1;
  
  // Gravel ballast bed (y=0)
  for (let z = -8; z < 15; z++) {
    for (let x = -8; x <= 8; x++) {
      if (Math.random() > 0.3) {
        set(x, 0, z, Math.random() > 0.5 ? "#6b6b6b" : "#5a5a5a");
      }
    }
  }
  
  // Wooden crossties
  for (let z = -6; z <= 14; z += 2) {
    B(-5, 0, z, 4, 0, z, "#654321");
  }
  
  // Steel rails
  const railZ = [trackWidth / 2 + 0.5, -trackWidth / 2 - 0.5];
  for (let z = -8; z < 20; z++) {
    for (let rz of railZ) {
      B(Math.random() > 0.5 ? Math.round(rz) : Math.round(rz) + 1, 1, z, 
        Math.random() > 0.5 ? Math.round(rz) : Math.round(rz) + 1, 1, z, "#8a8a8a", "metal");
      B(Math.random() > 0.5 ? Math.round(rz) : Math.round(rz) + 1, 2, z,
        Math.random() > 0.5 ? Math.round(rz) : Math.round(rz) + 1, 2, z, "#8a8a8a", "metal");
    }
  }
  
  // --- LOCOMOTIVE FRONT ---
  const locoX = 0;
  const locoZFront = -6;
  
  // Cowcatcher (front angled)
  for (let z = -4; z >= -12; z--) {
    const depth = -4 - z;
    B(-depth/2, 1, z, depth/2, 2, z, "#2a2a2a");
  }
  // Front buffer
  B(-2, 1, -4, 2, 1, -4, "#1a1a1a");
  
  // Main wheels (large driving wheels)
  const wheelRadius = 4;
  const wheelYBase = 3;
  const wheelZPositions = [2, 4];
  
  for (const wz of wheelZPositions) {
    // Right wheel set
    for (let y = -wheelRadius; y < wheelRadius; y++) {
      const x = Math.floor(Math.sqrt(wheelRadius * wheelRadius - y * y));
      if (Math.random() > 0.3) {
        set(x, wheelYBase + y, wz, "#8b0000");
        set(-x, wheelYBase + y, wz, "#8b0000");
      }
      // Spokes
      if (Math.abs(x) === wheelRadius || Math.abs(y) === wheelRadius || 
          Math.abs(x) > wheelRadius * 0.5 && Math.abs(y) > wheelRadius * 0.5) {
        if (Math.random() > 0.5) {
          set(x, wheelYBase + y, wz, "#b22222");
          set(-x, wheelYBase + y, wz, "#b22222");
        }
      }
    }
    // Wheel centers
    S(0, wheelYBase, wz, 1.5, "#4a4a4a");
  }
  
  // Front bogie wheels (smaller)
  for (let y = -2; y <= 2; y++) {
    const x = Math.floor(Math.sqrt(2 * 2 - y * y));
    if (x <= 2) {
      set(2, wheelYBase + y, 5, "#a0522d");
      set(-2, wheelYBase + y, 5, "#a0522d");
      if (Math.random() > 0.4) {
        set(1, wheelYBase + y, 5, "#cd853f");
        set(-1, wheelYBase + y, 5, "#cd853f");
      }
    }
  }
  
  // --- BOILER ---
  const boilerRadius = 5;
  const boilerLength = 14;
  const boilerY = wheelYBase + boilerRadius + 1;
  
  // Main boiler cylinder (hollow)
  for (let z = -2; z < boilerLength; z++) {
    for (let angle = 0; angle < 2 * Math.PI; angle += 0.3) {
      const bx = Math.floor(Math.cos(angle) * boilerRadius);
      const by = Math.floor(Math.sin(angle) * boilerRadius);
      if (Math.random() > 0.15) {
        set(bx, boilerY + by, z + locoZFront, "#1a1a1a");
        if (Math.random() > 0.7) {
          set(bx + Math.sign(bx), boilerY + by, z + locoZFront, "#2a2a2a");
        }
      }
    }
  }
  
  // Brass bands on boiler
  for (let dz of [-2, 4, 10]) {
    for (let z = dz + locoZFront; z < dz + locoZFront + 2; z++) {
      for (let angle = 0; angle < 2 * Math.PI; angle += 0.4) {
        const bx = Math.floor(Math.cos(angle) * boothRadius);
        const by = Math.floor(Math.sin(angle) * boothRadius);
        set(bx, boilerY + by, z, "#b8860b", "metal");
      }
    }
  }
  
  // Steam dome on top of boiler
  S(0, boilerY + boilerRadius + 2, locoZFront + 3, 2.5, "#8b4513", "metal");
  S(0, boilerY + boilerRadius + 4, locoZFront + 3, 1.5, "#cd853f", "metal");
  
  // Front headlamp (emissive, warm)
  const headlampY = boilerY + 2;
  const headlampZ = locoZFront - 1;
  S(0, headlampY, headlampZ - 1, 2, "#ff4500", "emissive");
  B(-2, headlampY - 1, headlampZ - 2, 2, headlampY + 1, headlampZ, "#2a2a2a");
  
  // --- SMOKESTACK ---
  const stackZ = locoZFront + 4;
  // Bottom wider part
  for (let z = stackZ; z >= stackZ - 2; z--) {
    for (let angle = 0; angle < 2 * Math.PI; angle += 0.3) {
      const rx = Math.floor(Math.cos(angle) * (3 + (stackZ - z) * 0.3));
      const ry = Math.floor(Math.sin(angle) * (3 + (stackZ - z) * 0.3));
      set(rx, boilerY + 5 + ry, z, "#1a1a1a");
      set(-rx, boilerY + 5 + ry, z, "#1a1a1a");
    }
    B(-3, boilerY + 5, z, 3, boilerY + 6, z, "#1a1a1a");
  }
  // Top narrower part
  for (let z = stackZ - 2; z >= stackZ - 3; z--) {
    C(0, boilerY + 5, z, 2, 2, "#1a1a1a");
  }
  
  // --- STEAM PLEUM ---
  const seed = Math.random;
  for (let i = 0; i < 180; i++) {
    const sx = (seed() - 0.5) * 8;
    const sy = boilerY + boilerRadius + 8 + i * 0.5;
    const sz = stackZ - i * 0.4 - seed() * 2;
    const density = 0.7 - i * 0.003;
    if (seed() < density) {
      const colorChoice = seed();
      let color = "#cccccc";
      if (colorChoice > 0.6) color = "#ffffff";
      else if (colorChoice > 0.4) color = "#b0b0b0";
      set(Math.floor(sx), Math.floor(sy), Math.floor(sz), color);
      // Add puffs
      for (let pf = 0; pf < 2; pf++) {
        set(Math.floor(sx + (seed() - 0.5) * 3), Math.floor(sy + seed() * 2), Math.floor(sz + seed() * 3), color);
      }
    }
  }
  
  // --- SIDING RODS ---
  // Connecting rods from driving wheels
  for (const wz of wheelZPositions) {
    // Rod extending from wheel center to next wheel
    for (let z = wz; z > wheelZPositions[0]; z--) {
      for (let y = 0; y < 2; y++) {
        L(3, 3 + y * 0.5, z, 1, 3 + y * 0.5, z - 0.5, "#8a8a8a", "metal");
        L(-3, 3 + y * 0.5, z, -1, 3 + y * 0.5, z - 0.5, "#8a8a8a", "metal");
      }
    }
    // Vertical rod connecting wheel center
    L(3, 3, wz, 3, 3, wz + 1, "#8a8a8a", "metal");
    L(-3, 3, wz, -3, 3, wz + 1, "#8a8a8a", "metal");
  }
  
  // --- CAB ---
  const cabZFront = locoZFront + boilerLength;
  const cabZBack = cabZFront + 8;
  
  // Cab floor
  B(-3, 3, cabZFront, 3, 3, cabZBack, "#654321");
  
  // Cab walls
  // Left wall
  B(-3, 4, cabZFront, -3, 7, cabZBack, "#8b4513");
  // Right wall
  B(3, 4, cabZFront, 3, 7, cabZBack, "#8b4513");
  // Back wall
  B(-2, 4, cabZBack, 2, 6, cabZBack, "#8b4513");
  
  // Cab windows (glass)
  for (let z = cabZFront + 1; z < cabZFront + 4; z++) {
    set(-2, 5, z, "#98fb98", "glass");
    set(2, 5, z, "#98fb98", "glass");
  }
  
  // Arched cab roof
  for (let z = cabZFront; z <= cabZBack; z++) {
    const archDepth = 1.5 - Math.abs(z - (cabZFront + cabZBack) / 2) * 0.2;
    if (archDepth > 0.2) {
      B(-2.5, 7, z, 2.5, 8.5, z, "#654321");
    }
  }
  // Cab roof peak
  C(0, 7, (cabZFront + cabZBack) / 2, 3, 3, "#8b4513");
  
  // --- COAL TENDER ---
  const tenderZStart = cabZBack + 1;
  const tenderZEnd = tenderZStart + 10;
  
  // Tender frame
  B(-3.5, 2, tenderZStart, 3.5, 2.5, tenderZEnd, "#3d2817");
  B(-3.5, 3, tenderZStart, -3.5, 4.5, tenderZEnd, "#3d2817");
  B(3.5, 3, tenderZStart, 3.5, 4.5, tenderZEnd, "#3d2817");
  B(-3.5, 3, tenderZEnd, 3.5, 4, tenderZEnd, "#3d2817");
  
  // Tender wheels
  for (const tzw of [tenderZStart + 2, tenderZEnd - 2]) {
    for (let y = -3; y <= 3; y++) {
      const tx = Math.floor(Math.sqrt(3 * 3 - y * y));
      if (tx <= 3) {
        set(3, wheelYBase + y, tzw, "#4a4a4a");
        set(-3, wheelYBase + y, tzw, "#4a4a4a");
        if (tx < 3) {
          set(2, wheelYBase + y, tzw, "#5a5a5a");
          set(-2, wheelYBase + y, tzw, "#5a5a5a");
        }
      }
    }
  }
  
  // Coal heap (heaped in center of tender)
  const coalCenter = (tenderZStart + tenderZEnd) / 2;
  for (let x = -2.5; x <= 2.5; x += 0.5) {
    for (let z = coalCenter - 3; z <= coalCenter + 3; z += 0.5) {
      const distX = Math.abs(x);
      const distZ = Math.abs(z - coalCenter);
      const dist = Math.sqrt(distX * distX + distZ * distZ);
      const height = Math.max(0, 3 - dist * 0.6);
      for (let y = 3; y < 3 + height; y += 0.5) {
        set(Math.floor(x), Math.floor(y), Math.floor(z), "#1a1a1a");
        set(Math.floor(x - 0.5), Math.floor(y), Math.floor(z), "#2a2a2a");
        set(Math.floor(x), Math.floor(y), Math.floor(z - 0.5), "#3d3d3d");
      }
    }
  }
  
  // Tender coupling (back of locomotive to tender)
  for (let z = cabZBack; z < cabZBack + 1; z++) {
    B(-1, 4, z, 1, 5, z, "#4a4a4a", "metal");
    B(-0.5, 4, z, 0.5, 4, z, "#333333");
  }
  B(-1, 3, cabZBack, 1, 2.5, tenderZStart, "#4a4a4a", "metal");
  
  // --- ENGINE ROOM Details (firebox) ---
  for (let z = locomotiveZ + 8; z < locomotiveZ + 10; z++) {
    for (let x = -3; x <= 3; x++) {
      for (let y = 1; y <= 6; y++) {
        if (Math.random() > 0.6) {
          set(x, boilerY + y, z, y < 4 ? "#ff4500" : "#ff8c00", "emissive");
        }
      }
    }
  }
  
  // --- Additional Details ---
  // Sand domes on top
  S(-2, boilerY + boilerRadius + 3, locoZFront + 1, 1, "#8b4513", "metal");
  S(2, boilerY + boilerRadius + 3, locoZFront + 1, 1, "#8b4513", "metal");
  
  // Handrails
  for (let z = locoZFront - 2; z < locoboilerLength - 1; z++) {
    L(4, 4, z, 4, 5, z, "#696969", "metal");
    L(-4, 4, z, -4, 5, z, "#696969", "metal");
  }
  
  // Bell on top of steam dome
  S(0, boilerY + boilerRadius + 6, locoZFront + 3, 1, "#ffd700", "metal");
  S(0, boilerY + boilerRadius + 5.5, locoZFront + 3, 1.2, "#ffd700", "metal");
  
  // Headlight bracket
  L(0, headlampY, headlampZ - 1, 0, headlampY - 1.5, headlampZ - 2, "#2a2a2a", "metal");
}
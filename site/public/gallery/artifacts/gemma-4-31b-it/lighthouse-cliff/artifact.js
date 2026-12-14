function build(v) {
  // --- 1. Ocean & Waves ---
  // Deep water base
  v.box(-64, -2, -64, 64, 0, 64, "#006994", "glass");
  // Surface ripple layer
  for (let i = 0; i < 200; i++) {
    const x = Math.floor(Math.random() * 128 - 64);
    const z = Math.floor(Math.random() * 128 - 64);
    v.set(x, 0, z, "#00ced1", "glass");
  }

  // --- 2. The Craggy Cliff ---
  // Create an asymmetric organic mass
  const cliffCenter = { x: 5, z: 5 };
  const cliffRadius = 20;
  for (let x = cliffCenter.x - cliffRadius; x < cliffCenter.x + cliffRadius; x++) {
    for (let z = cliffCenter.z - cliffRadius; z < cliffCenter.z + cliffRadius; z++) {
      const dist = Math.sqrt((x - cliffCenter.x) ** 2 + (z - cliffCenter.z) ** 2);
      if (dist < cliffRadius) {
        // Height drops off as it gets further from center, with random cragginess
        const noise = Math.random() * 4;
        const height = Math.floor((cliffRadius - dist) * 1.5 + noise);
        
        for (let y = -1; y < height; y++) {
          let color = "#555555"; // Default stone
          let mat = "matte";
          if (y < 2) color = "#333333"; // Darker basalt at base
          if (y >= height - 1) {
            color = Math.random() > 0.3 ? "#4a7023" : "#5d8233"; // Coastal grass
          }
          v.set(x, y, z, color, mat);
        }
        
        // Foam where cliff hits water
        if (height > 0 && height < 5) {
          v.set(x, 0, z, "#ffffff", "matte");
        }
      }
    }
  }

  // --- 3. Striped Lighthouse Tower ---
  const towerX = 2;
  const towerZ = 2;
  const towerY = 15; // Base height on cliff
  const towerHeight = 30;
  const radius = 4;

  for (let y = 0; y < towerHeight; y++) {
    const layerColor = (Math.floor(y / 5) % 2 === 0) ? "#ffffff" : "#b22222";
    v.cylinder(towerX, towerY + y, towerZ, radius, 1, layerColor, "matte");
  }

  // Doorway
  v.clear(towerX + radius - 1, towerY, towerZ);
  v.clear(towerX + radius - 1, towerY + 1, towerZ);
  v.set(towerX + radius - 1, towerY, towerZ, "#3e2723", "matte"); // Door

  // Windows
  const windowYs = [8, 16, 24];
  windowYs.forEach(yOff => {
    v.set(towerX, towerY + yOff, towerZ + radius - 1, "#aaddff", "glass");
    v.set(towerX, towerY + yOff, towerZ - radius + 1, "#aaddff", "glass");
  });

  // Observation Gallery
  const galleryY = towerY + towerHeight;
  v.cylinder(towerX, galleryY, towerZ, radius + 1, 1, "#333333", "metal");
  // Railing
  for (let a = 0; a < 360; a += 15) {
    const rad = radius + 1;
    const rx = Math.round(towerX + rad * Math.cos(a * Math.PI / 180));
    const rz = Math.round(towerZ + rad * Math.sin(a * Math.PI / 180));
    v.set(rx, galleryY + 1, rz, "#222222", "metal");
  }

  // Lantern Room & Beacon
  const lanternY = galleryY + 1;
  v.cylinder(towerX, lanternY, towerZ, radius - 1, 5, "#e0f7fa", "glass");
  v.cylinder(towerX, lanternY + 5, towerZ, radius - 1, 1, "#222222", "metal");
  
  // The glowing core
  v.set(towerX, lanternY + 2, towerZ, "#ffff00", "emissive");
  v.set(towerX, lanternY + 3, towerZ, "#ffff00", "emissive");
  // Light beams (subtle emissive lines)
  v.line(towerX, lanternY + 2, towerZ, towerX + 10, lanternY + 2, towerZ + 10, "#ffff00", "emissive");
  v.line(towerX, lanternY + 2, towerZ, towerX - 10, lanternY + 2, towerZ - 10, "#ffff00", "emissive");

  // --- 4. Keeper's Cottage ---
  const cotX = 12;
  const cotZ = 12;
  const cotY = 18;
  const cotW = 8;
  const cotH = 6;
  const cotD = 6;

  // Walls
  v.box(cotX, cotY, cotZ, cotX + cotW, cotY + cotH, cotZ + cotD, "#d2b48c", "matte");
  
  // Pitched Roof
  for (let ry = 0; ry < 4; ry++) {
    const widthOffset = ry;
    v.box(cotX + widthOffset, cotY + cotH + 1 + ry, cotZ - widthOffset, cotX + cotW - widthOffset, cotY + cotH + 1 + ry, cotZ + cotD + widthOffset, "#8b0000", "matte");
  }

  // Lit Window
  v.set(cotX + 2, cotY + 2, cotZ, "#ffcc00", "emissive");
  v.set(cotX + 3, cotY + 2, cotZ, "#ffcc00", "emissive");

  // --- 5. Weathered Jetty ---
  const jettyStartX = 15;
  const jettyStartZ = 5;
  const jettyLen = 12;
  const jettyWidth = 3;

  for (let jz = 0; jz < jettyLen; jz++) {
    for (let jx = 0; jx < jettyWidth; jx++) {
      v.set(jettyStartX + jx, 0, jettyStartZ + jz, "#5d4037", "matte");
      // Piles/supports
      if (jz % 4 === 0) {
        v.set(jettyStartX + jx, -1, jettyStartZ + jz, "#3e2723", "matte");
      }
    }
  }
}
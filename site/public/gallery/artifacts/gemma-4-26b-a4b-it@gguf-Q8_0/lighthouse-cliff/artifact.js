function build(v) {
  // --- 1. Ocean & Waves ---
  // Deep ocean
  v.box(-64, -5, -64, 64, 0, 64, "#004466", "glass");
  // Translucent blue water
  v.box(-64, 0, -64, 64, 1, 64, "#0077be", "glass");
  
  // Sea foam (scattered near the cliff base)
  for (let i = 0; i < 400; i++) {
    let ang = Math.random() * Math.PI * 2;
    let dist = 20 + Math.random() * 15;
    let fx = Math.cos(ang) * dist;
    let fz = Math.sin(ang) * dist;
    v.set(Math.floor(fx), 1, Math.floor(fz), "#ffffff", "matte");
  }

  // --- 2. Rocky Cliff ---
  // Base structure: A large, tapered, craggy rock
  for (let y = 0; y < 30; y++) {
    let radius = 28 - (y * 0.6);
    let color = (y % 3 === 0) ? "#333333" : "#444444";
    // Using cylinder as a base for each layer
    v.cylinder(0, y, 0, Math.floor(radius), 1, color, "matte");
    
    // Add "cragginess" by adding random bumps
    for (let j = 0; j < 12; j++) {
        let ang = Math.random() * Math.PI * 2;
        let r_bump = radius + (Math.random() * 4 - 2);
        let bx = Math.floor(Math.cos(ang) * r_bump);
        let bz = Math.floor(Math.sin(ang) * r_bump);
        v.set(bx, y, bz, "#222222", "matte");
    }
  }
  
  // Top grass layer
  v.box(-20, 30, -20, 20, 30, 20, "#44aa44", "matte");
  // Add some patches of grass/rocks on top
  for (let i = 0; i < 100; i++) {
    let gx = Math.floor(Math.random() * 40 - 20);
    let gz = Math.floor(Math.random() * 40 - 20);
    v.set(gx, 31, gz, Math.random() > 0.8 ? "#335533" : "#44aa44", "matte");
  }

  // --- 3. Striped Lighthouse Tower ---
  const towerX = 0, towerZ = 0, towerStartY = 30, towerHeight = 50, towerRadius = 6;
  
  for (let y = towerStartY; y < towerStartY + towerHeight; y++) {
    // Red and white stripes
    let isRed = Math.floor((y - towerStartY) / 6) % 2 === 0;
    let col = isRed ? "#cc3322" : "#f5f5f5";
    v.cylinder(towerX, y, towerZ, towerRadius, 1, col, "matte");
    
    // Recessed doorway (at bottom)
    if (y >= 31 && y <= 35) {
        v.clear(towerX + 4, y, towerZ);
        v.clear(towerX + 5, y, towerZ);
    }

    // Small glass windows
    if (y > 40 && y % 10 === 0) {
      // Front window
      v.box(towerX + towerRadius - 1, y, towerZ - 1, towerX + towerRadius + 1, y, towerZ + 1, "#88ccff", "glass");
      // Back window
      v.box(towerX - towerRadius - 1, y, towerZ - 1, towerX - towerRadius + 1, y, towerZ + 1, "#88ccff", "glass");
    }
  }

  // Observation Gallery (Railing/Platform)
  const galleryY = towerStartY + towerHeight;
  v.cylinder(towerX, galleryY, towerZ, towerRadius + 2, 1, "#333333", "metal");
  // Simple rail effect
  for (let r = 0; r < 360; r += 45) {
    let rad = r * (Math.PI / 180);
    let rx = Math.floor(towerX + Math.cos(rad) * (towerRadius + 2));
    let rz = Math.floor(towerZ + Math.sin(rad) * (towerRadius + 2));
    v.set(rx, galleryY + 1, rz, "#333333", "metal");
    v.set(rx, galleryY + 2, rz, "#333333", "metal");
  }

  // --- 4. Lantern Room & Beacon ---
  // Glass housing
  v.hollowBox(towerX - 4, galleryY + 1, towerZ - 4, towerX + 4, galleryY + 6, towerZ + 4, "#aaddff", "glass");
  // Metal cap
  v.cylinder(towerX, galleryY + 7, towerZ, 5, 2, "#222222", "metal");
  // Emissive beacon core
  v.set(towerX, galleryY + 4, towerZ, "#ffff00", "emissive");
  // Glow around beacon
  for(let i=0; i<5; i++) {
    let offset = i;
    v.set(towerX, galleryY + 4 + offset, towerZ, "#ffff00", "emissive");
  }

  // --- 5. Keeper's Cottage ---
  // Location: Beside the tower on the cliff
  const cx = 18, cz = 15, cy = 30;
  // Stone walls
  v.box(cx, cy, cz, cx + 10, cy + 7, cz + 10, "#777777", "matte");
  // Timber accents/Frame
  v.box(cx - 1, cy, cz - 1, cx + 11, cy + 8, cz + 11, "#5c4033", "matte");
  // Pitched Roof (simplified)
  v.box(cx - 2, cy + 8, cz - 2, cx + 12, cy + 10, cz + 12, "#333333", "matte");
  // Lit window
  v.box(cx + 3, cy + 4, cz + 8, cx + 5, cy + 5, cz + 10, "#ffcc00", "emissive");

  // --- 6. Jetty ---
  // Extending from the cliff edge into the ocean
  const jx = 24, jz = -15;
  for (let len = 0; len < 25; len++) {
    v.box(jx + len, 0, jz, jx + len, 1, jz + 4, "#5C4033", "matte");
    // Small pilings
    if (len % 5 === 0) {
        v.box(jx + len, -1, jz, jx + len, 0, jz + 4, "#443322", "matte");
    }
  }
}
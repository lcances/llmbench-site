function build(v) {
  // ===== OCEAN & WAVES =====
  // Deep water layer
  v.box(-60, -10, -60, 60, -1, 60, "#001f3f", "glass");
  // Shallow water
  v.box(-60, -1, -60, 60, 3, 60, "#5fa7d9", "glass");
  // Surface ripple
  v.line(-60, 3, -60, 60, 3, 60, "#bbd8f2", "glass");

  // Sea foam crests around cliff base
  v.box(-38, 3, -28, -18, 6, -18, "#ffffff", "matte");
  v.box(12, 3, -28, 38, 6, -18, "#ffffff", "matte");
  v.box(-52, 2, -42, -32, 4, -42, "#ffffff", "matte");

  // ===== ROCKY CLIFF =====
  // Main basalt cliff face (dark)
  v.box(-45, 0, -65, -15, 55, -40, "#0a0a0a", "matte");
  v.box(-12, 0, -65, 25, 60, -45, "#252525", "matte");
  // Craggy projections
  v.sphere(-40, 38, -50, 8, "#151515", "matte");
  v.sphere(-25, 45, -55, 7, "#202020", "matte");
  v.sphere(-15, 40, -52, 6, "#2a2a2a", "matte");
  v.sphere(8, 48, -50, 8, "#151515", "matte");
  v.sphere(18, 42, -53, 7, "#202020", "matte");
  v.sphere(30, 36, -48, 6, "#2a2a2a", "matte");
  // Rocky outcrops
  v.box(-50, 20, -75, -45, 30, -65, "#303030", "matte");
  v.box(-30, 25, -78, -18, 40, -68, "#3a3a3a", "matte");
  v.box(10, 22, -75, 25, 35, -65, "#454545", "matte");

  // Coastal grass on cliff top
  const grassColors = ["#77dd33", "#66cc22", "#88ee33", "#aaff11"];
  for (let i = 0; i < 20; i++) {
    const x = -40 + Math.random() * 30;
    const z = -35 + Math.random() * 20;
    const y = 58 + Math.random() * 6;
    v.set(Math.round(x), Math.round(y), Math.round(z),
      grassColors[Math.floor(Math.random() * grassColors.length)], "matte");
  }

  // ===== LIGHTHOUSE TOWER =====
  const towerX = 0;
  const towerZ = -22;
  const towerR = 8;
  const towerBaseY = 35;
  const towerHeight = 55; // y=35 to y=89

  // White cylindrical tower
  v.cylinder(towerX, towerBaseY, towerZ, towerR, towerHeight, "#ffffff", "matte");

  // Bold red horizontal stripes (filled circular bands at stripe heights)
  const stripeRelHeights = [8, 17, 27, 37, 47]; // relative to tower base
  const stripeH = 2; // each stripe 2 voxels tall

  for (const relY of stripeRelHeights) {
    const absY = towerBaseY + relY;
    for (let dy = 0; dy < stripeH; dy++) {
      const curY = absY + dy;
      for (let dx = -towerR; dx <= towerR; dx++) {
        for (let dz = -towerR; dz <= towerR; dz++) {
          if (dx * dx + dz * dz <= towerR * towerR) {
            v.set(towerX + dx, curY, towerZ + dz, "#ff0000", "matte");
          }
        }
      }
    }
  }

  // ===== RECESSED DOORWAY =====
  // Doorway recess at tower base
  v.box(towerX - 3, towerBaseY, towerZ - 7, towerX + 3, towerBaseY + 5, towerZ - 3, "#1a1a1a", "matte");
  // Door
  v.box(towerX - 1, towerBaseY + 1, towerZ - 6, towerX + 1, towerBaseY + 7, towerZ - 4, "#2d2d2d", "matte");

  // ===== GLASS WINDOWS =====
  // Three small windows on tower face
  v.box(towerX - 6, towerBaseY + 2, towerZ - 6, towerX - 4, towerBaseY + 10, towerZ - 4, "#a0e0ff", "glass");
  v.box(towerX - 2, towerBaseY + 2, towerZ - 6, towerX + 2, towerBaseY + 10, towerZ - 4, "#a0e0ff", "glass");
  v.box(towerX + 3, towerBaseY + 2, towerZ - 6, towerX + 6, towerBaseY + 10, towerZ - 4, "#a0e0ff", "glass");

  // ===== OBSERVATION GALLERY =====
  // Gallery platform at tower top (y=90 to y=91)
  v.hollowBox(towerX - towerR, towerBaseY + towerHeight, towerZ - towerR,
    towerX + towerR, towerBaseY + towerHeight + 1, towerZ + towerR,
    "#f5f0e8", "matte");
  // Rail posts around gallery
  for (let a = 0; a < 8; a++) {
    const ang = (a / 8) * Math.PI * 2;
    const px = Math.round(towerX + (towerR - 0.3) * Math.cos(ang));
    const pz = Math.round(towerZ + (towerR - 0.3) * Math.sin(ang));
    v.set(px, towerBaseY + towerHeight, pz, "#c0c0c0", "matte");
    v.set(px, towerBaseY + towerHeight + 1, pz, "#c0c0c0", "matte");
  }
  // Front/back rail cross-members
  v.set(towerX - towerR, towerBaseY + towerHeight, towerZ, "#c0c0c0", "matte");
  v.set(towerX + towerR, towerBaseY + towerHeight, towerZ, "#c0c0c0", "matte");
  v.set(towerX, towerBaseY + towerHeight, towerZ - towerR, "#c0c0c0", "matte");
  v.set(towerX, towerBaseY + towerHeight, towerZ + towerR, "#c0c0c0", "matte");

  // ===== LANTERN ROOM =====
  // Glass lantern housing on tower top (y=90 to y=94)
  v.hollowBox(towerX - 6, towerBaseY + towerHeight, towerZ - 6,
    towerX + 6, towerBaseY + towerHeight + 4, towerZ + 6,
    "#a0e0ff", "glass");
  // Metal lantern cap
  v.box(towerX - 6, towerBaseY + towerHeight + 4, towerZ - 6,
    towerX + 6, towerBaseY + towerHeight + 5, towerZ + 6,
    "#3d3d3d", "metal");
  // Warm emissive beacon core
  v.set(towerX, towerBaseY + towerHeight + 1, towerZ, "#ffaa00", "emissive");
  v.set(towerX, towerBaseY + towerHeight + 2, towerZ, "#ff8800", "emissive");
  v.set(towerX, towerBaseY + towerHeight + 3, towerZ, "#ff6600", "emissive");
  v.set(towerX, towerBaseY + towerHeight + 4, towerZ, "#ffee00", "emissive");
  // Beacon glow extending upward
  v.set(towerX, towerBaseY + towerHeight + 5, towerZ, "#ff6600", "emissive");
  v.set(towerX, towerBaseY + towerHeight + 6, towerZ, "#ff4400", "emissive");
  // Lantern side glow
  v.sphere(towerX, towerBaseY + towerHeight + 3, towerZ, 6, "#e0ffff", "glass");

  // ===== KEEPER'S COTTAGE =====
  // Stone base beside lighthouse
  v.box(towerX - 12, towerBaseY, towerZ - 15, towerX + 3, towerBaseY + 18, towerZ - 8, "#3a3a3a", "matte");
  // Timber framing (half-timbering effect)
  for (let i = 0; i < 10; i++) {
    const x = towerX - 8 + i * 2;
    v.box(x, towerBaseY + 2, towerZ - 14, x + 1, towerBaseY + 16, towerZ - 9, "#f5e6c8", "matte");
  }
  // Pitched roof (color-striped top)
  v.box(towerX - 13, towerBaseY + 18, towerZ - 16, towerX + 4, towerBaseY + 25, towerZ - 8, "#b56a35", "matte");
  // Chimney
  v.box(towerX - 7, towerBaseY + 19, towerZ - 11, towerX - 5, towerBaseY + 24, towerZ - 9, "#4a4a4a", "matte");
  v.set(towerX - 6, towerBaseY + 25, towerZ - 10, "#c0c0c0", "matte"); // chimney cap
  // Warm lit window
  v.box(towerX - 7, towerBaseY + 4, towerZ - 11, towerX - 5, towerBaseY + 8, towerZ - 9, "#ffb366", "matte");
  // Entrance door
  v.box(towerX - 6, towerBaseY + 2, towerZ - 13, towerX - 4, towerBaseY + 7, towerZ - 12, "#6b4226", "matte");

  // ===== JETTY / DOCK =====
  // Weathered wooden dock planks
  for (let i = 0; i < 12; i++) {
    const zPos = -20 + i * 2;
    for (let j = 0; j < 7; j++) {
      const xPos = -50 + j * 7;
      const color = (i + j) % 2 === 0 ? "#c9a083" : "#d2b48c";
      v.set(xPos, 38, zPos, color, "matte");
    }
  }
  // Dock support piles
  for (let i = 0; i < 4; i++) {
    const zPos = -35 + i * 10;
    v.box(-55, 38, zPos, -52, 58, zPos + 4, "#8b5a2b", "matte"); // wooden piles
    v.set(-53, 50, zPos, "#ffffff", "matte"); // rope
    v.set(-53, 55, zPos, "#ffffff", "matte");
  }
  // Dock extension toward camera
  v.box(-42, 38, -10, -25, 45, -5, "#d2b48c", "matte");
  // Plank details on extension
  for (let i = 0; i < 5; i++) {
    const xPos = -38 + i * 5;
    v.set(xPos, 39, -7, "#c9a083", "matte");
    v.set(xPos + 1, 39, -7, "#c9a083", "matte");
  }
}
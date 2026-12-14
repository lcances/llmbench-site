function build(v) {
  // Place single voxel
  const set = (x, y, z, color, mat = "matte") => v.set(Math.floor(x), Math.floor(y), Math.floor(z), color, mat);
  
  // Build axes-aligned box (inclusive)
  const box = (x0, y0, z0, x1, y1, z1, color, mat = "matte") => v.box(Math.floor(x0), Math.floor(y0), Math.floor(z0), Math.floor(x1), Math.floor(y1), Math.floor(z1), color, mat);
  
  // 3D line between two points
  const line = (x0, y0, z0, x1, y1, z1, color, mat = "matte") => {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const dz = z1 - z0;
    const len = Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz));
    const sx = dx >= 0 ? 1 : -1;
    const sy = dy >= 0 ? 1 : -1;
    const sz = dz >= 0 ? 1 : -1;
    for (let i = 0; i <= len; i++) {
      const x = Math.floor(x0 + dx * i / len);
      const y = Math.floor(y0 + dy * i / len);
      const z = Math.floor(z0 + dz * i / len);
      set(x, y, z, color, mat);
    }
  };
  
  // Island dimensions
  const islandWidth = 14;
  const islandDepth = 12;
  const grassHeight = 18;
  const rockBase = -22;
  
  // Waterfall on front face (front = positive z) at z=7
  const waterX = 3;
  const waterStartY = 3;
  const waterLength = 8;
  
  // Island foundation below water
  const islandBaseY = 8;
  
  // Grass layer on island
  box(0, islandBaseY, -islandDepth/2, islandWidth-1, islandBaseY, islandDepth/2 - 1, "#1a5c28", "matte");
  box(0, islandBaseY + 1, -islandDepth/2 + 2, islandWidth - 2, islandBaseY + 1, islandDepth/2 - 2, "#2e8b57", "matte");
  box(0, islandBaseY + 2, -islandDepth/2 + 4, islandWidth - 4, islandBaseY + 2, islandDepth/2 - 4, "#ffffff", "matte"); // Snow caps
  
  // Rocky underside - irregular taper down to rockBase
  for (let z = -islandDepth/2 + 1; z < islandDepth/2; z++) {
    const rockTopY = Math.floor(10 + Math.abs(z) * 2 - Math.random() * 4);
    const rockWidth = Math.floor(islandWidth * (1 - Math.abs(z - waterStartY) / 12) * 0.8);
    if (rockWidth < 0) rockWidth = 0;
    box(0, rockTopY, z - rockWidth/2, rockWidth - 1, rockBase + 2, z, "#4a4a4a", "matte");
    box(0, rockTopY + 1, z - rockWidth/2 + 1, rockWidth - 2, rockBase + 1, z + 1, "#5a5a5a", "matte");
  }
  
  // Waterfall cascading from front rim to water pool
  // Top waterfall edge
  line(waterX - 1, 18, waterStartY, waterX + 2, 18, waterStartY, "#1e90ff", "glass");
  // Cascading water - top section
  for (let y = 17; y >= 8; y--) {
    line(waterX, y, waterStartY, waterX + 1, y - 1, waterStartY + 1, "#0044cc", "glass");
    line(waterX, y, waterStartY + 2, waterX, y - 1, waterStartY, "#0044cc", "glass");
  }
  // Bottom of waterfall (foam section)
  for (let y = 7; y >= 4; y--) {
    line(waterX - 1, y, waterStartY, waterX + 2, y, waterStartY, "#ffffff", "matte");
  }
  // Pool water
  box(waterX - 3, 3, waterStartY - 1, waterX + 4, 4, waterStartY, "#4aa8ff", "glass");
  // Foam around pool
  for (let x = waterX; x <= waterX + 3; x++) {
    box(x, 4, waterStartY - 1, x, 5, waterStartY, "#ffffff", "matte");
  }
  
  // Windmill tower
  const towerZ = -6;
  const towerX = 1;
  
  // Tower base - tapered stone
  const baseSteps = [
    { z: towerZ - 4, height: 8, color: "#6b5f56" },
    { z: towerZ - 6, height: 6, color: "#5a4d43" },
    { z: towerZ - 8, height: 6, color: "#4a3d35" },
  ];
  baseSteps.forEach(s => {
    box(towerX - 3, s.height, s.z, towerX + 2, s.height + s.height, s.z, s.color, "matte");
  });
  
  // Main tower body - tapering
  const towerSections = [
    { xRad: 4, y: 7, color: "#5a4a40", height: 6 },
    { xRad: 3, y: 13, color: "#483837", height: 4 },
    { xRad: 2, y: 17, color: "#40322e", height: 4 },
    { xRad: 1.5, y: 21, color: "#6a6a6a", height: 5 },
  ];
  towerSections.forEach(s => {
    box(towerX - s.xRad, s.y, towerZ, towerX + s.xRad, s.y + s.height, towerZ, s.color, "matte");
  });
  
  // Window opening on tower
  box(towerX - 1, 18, towerZ, towerX + 1, 18, towerZ + 1, "#1a1a1a", "matte"); // Door opening
  box(towerX - 2, 16, towerZ + 2, towerX + 2, 16, towerZ + 2, "#000000", "matte"); // Door frame
  line(towerX, 18, towerZ, towerX, 17, towerZ, "#ff6611", "emissive"); // Door light strip
  
  // Four windows on tower
  [ -2, -1, 0, 1, 2 ].forEach(x => {
    box(x, 13, towerZ + 1, x, 13, towerZ + 1, "#3d2a25", "matte"); // Window frame
    line(x, 13, towerZ + 1, x, 15, towerZ + 1, "#76ba3a", "matte"); // Window glass
  });
  
  // Cobblestone path to door
  box(towerX, 16, towerZ - 8, towerX, 15, towerZ + 10, "#4a4a4a", "matte");
  line(towerX, 16, towerZ - 8, towerX, 15, towerZ + 10, "#3a3a3a", "matte"); // Path detail
  
  // Door steps
  box(towerX, 16, towerZ - 5, towerX + 2, 15, towerZ - 4, "#3d3d3d", "matte");
  box(towerX, 17, towerZ - 6, towerX + 2, 16, towerZ - 5, "#2d2d2d", "matte");
  box(towerX, 18, towerZ - 7, towerX + 2, 17, towerZ - 6, "#1d1d1d", "matte");
  
  // Door lintel (arched)
  box(towerX, 18, towerZ - 4, towerX + 2, 18, towerZ - 4, "#5a5a5a", "matte");
  line(towerX, 18, towerZ - 4, towerX + 1, 17, towerZ - 4, "#4a4a4a", "matte");
  line(towerX, 17, towerZ - 4, towerX - 1, 16, towerZ - 4, "#4a4a4a", "matte");
  
  // Shingled conical roof
  for (let r = 0; r < 6; r++) {
    const shingleX = towerX - (r + 1);
    const shingleY = 21 + r;
    const shingleRadius = 5 - r;
    if (shingleRadius < 0) break;
    box(shingleX - shingleRadius/2, shingleY, towerZ - 3, shingleX + shingleRadius/2, shingleY + 1, towerZ + 2, 0xd4a760, "matte");
    line(shingleX, shingleY, towerZ - 3, shingleX + shingleRadius, shingleY + 1, towerZ + 2, 0xbda850, "matte");
  }
  // Roof peak
  box(towerX, 27, towerZ - 2, towerX + 1, 28, towerZ + 2, "#769e4c", "matte");
  line(towerX, 27, towerZ - 2, towerX + 1, 28, towerZ + 2, "#a3c233", "matte");
  
  // Windmill hub (4 sails in front)
  const hubX = towerX + 1;
  const hubY = 22;
  const hubZ = towerZ - 2;
  
  box(hubX, hubY, hubZ, hubX + 1, hubY, hubZ, "#4a3a2a", "matte"); // Hub base
  line(hubX, hubY, hubZ, hubX, hubY + 1, hubZ, "#5a4a3a", "matte"); // Hub column
  box(hubX, hubY + 3, hubZ, hubX + 1, hubY + 4, hubZ, "#6a5a4a", "matte"); // Hub top
  
  // Sail 1 - front (highest)
  box(hubX, hubY + 5, hubZ, hubX, hubY + 9, hubZ, "#2a1a15", "matte");
  line(hubX, hubY + 5, hubZ, hubX, hubY + 9, hubZ, "#3a2a1a", "matte");
  line(hubX + 1, hubY + 5, hubZ, hubX + 1, hubY + 3, hubZ - 2, "#4a3a2a", "matte");
  line(hubX + 1, hubY + 9, hubZ, hubX + 1, hubY + 7, hubZ + 1, "#3a2a1a", "matte");
  
  // Sail 2 - back (lowest)
  box(hubX, hubY + 1, hubZ, hubX, hubY + 3, hubZ, "#2a1a15", "matte");
  line(hubX, hubY + 1, hubZ, hubX, hubY + 3, hubZ, "#3a2a1a", "matte");
  line(hubX + 1, hubY + 1, hubZ, hubX + 1, hubY + 3, hubZ + 2, "#4a3a2a", "matte");
  line(hubX + 1, hubY + 3, hubZ, hubX + 1, hubY + 5, hubZ - 1, "#3a2a1a", "matte");
  
  // Sail 3 - top-right
  line(hubX + 2, hubY + 9, hubZ + 1, hubX + 1, hubY + 7, hubZ + 2, "#3a2a1a", "matte"); // top corner
  line(hubX + 2, hubY + 3, hubZ - 1, hubX + 1, hubY + 5, hubZ, "#4a3a2a", "matte"); // bottom
  
  // Sail 4 - bottom-left
  line(hubX - 1, hubY + 9, hubZ, hubX + 1, hubY + 7, hubZ, "#3a2a1a", "matte"); // top corner
  line(hubX - 1, hubY + 3, hubZ, hubX + 1, hubY + 5, hubZ, "#4a3a2a", "matte"); // bottom
  
  // Crossbar connecting sails
  line(hubX + 2, hubY + 6, hubZ, hubX - 1, hubY + 6, hubZ, "#3a2a1a", "matte");
  line(hubX + 1, hubY + 6, hubZ, hubX + 1, hubY + 6, hubZ, "#4a3a2a", "matte");
  line(hubX + 1, hubY + 6, hubZ, hubX + 1, hubY + 6, hubZ, "#5a4a3a", "matte");
  
  // Canvas edges on sails
  line(hubX + 1, hubY + 5, hubZ, hubX + 1, hubY + 5, hubZ + 1, "#2a1a0a", "matte");
  line(hubX + 1, hubY + 3, hubZ, hubX + 1, hubY + 3, hubZ + 1, "#2a1a0a", "matte");
  line(hubX + 1, hubY + 9, hubZ, hubX + 1, hubY + 9, hubZ + 1, "#1a0a0a", "matte");
  
  // Sail lattice detail
  line(hubX + 1, hubY + 5, hubZ, hubX + 1, hubY + 6, hubZ, "#4a3a2a", "matte");
  line(hubX + 1, hubY + 3, hubZ, hubX + 1, hubY + 4, hubZ, "#4a3a2a", "matte");
  line(hubX + 1, hubY + 7, hubZ, hubX + 1, hubY + 8, hubZ, "#4a3a2a", "matte");
  
  // Stalactite - hanging from roof edge, dripping down to water
  line(0, 27, towerZ + 2, 0, 27, towerZ + 6, "#2a2a25", "matte");
  line(0, 24, towerZ + 2, 0, 24, towerZ + 6, "#1a1a15", "matte");
  line(0, 21, towerZ + 2, 0, 21, towerZ + 6, "#0a0a08", "matte");
  box(0, 27, towerZ + 5, 0, 27, towerZ + 8, "#2a2a2a", "matte"); // Pool base
  
  // Tree on island - main centerpiece
  const treeX = -3;
  const treeZ = -3;
  // Main trunk
  line(treeX, 11, treeZ, treeX, 21, treeZ, "#4b3621", "matte");
  // Branches
  line(treeX + 3, 17, treeZ, treeX + 5, 18, treeZ, "#3b2a1a", "matte");
  line(treeX - 3, 17, treeZ, treeX - 5, 18, treeZ, "#3b2a1a", "matte");
  line(treeX, 19, treeZ, treeX, 22, treeZ + 2, "#3b2a1a", "matte");
  
  // Crown - multiple leaves
  box(treeX - 2, 21, treeZ, treeX + 2, 21, treeZ, "#1a8b36", "matte");
  box(treeX - 1, 22, treeZ, treeX + 1, 22, treeZ, "#1a8b36", "matte");
  box(treeX, 23, treeZ, treeX, 23, treeZ, "#1a8b36", "matte");
  box(treeX - 2, 22, treeZ, treeX + 2, 22, treeZ, "#1a8b36", "matte");
  box(treeX - 1, 23, treeZ, treeX + 1, 23, treeZ, "#1a8b36", "matte");
  box(treeX, 24, treeZ, treeX, 24, treeZ, "#1a8b36", "matte");
  
  // Foliage shrubs
  box(4, 10, towerZ - 2, 4, 12, towerZ - 2, "#0f5c2e", "matte");
  box(5, 11, towerZ - 4, 5, 13, towerZ - 4, "#0f5c2e", "matte");
  box(6, 12, towerZ - 3, 6, 14, towerZ - 3, "#0f5c2e", "matte");
  
  // Small decorative hedges
  box(4, 11, towerZ + 3, 5, 11, towerZ + 4, "#0f5c2e", "matte");
  box(5, 12, towerZ + 5, 6, 12, towerZ + 6, "#0f5c2e", "matte");
  
  // Hanging vines - left side of island
  line(-6, 15, towerZ + 2, -6, 15, towerZ + 8, "#1a3e1a", "matte");
  box(-7, 14, towerZ + 2, -7, 16, towerZ + 8, "#1a3e1a", "matte");
  
  // Hanging vines - right side of island
  line(4, 15, towerZ - 2, 4, 15, towerZ - 8, "#1a3e1a", "matte");
  box(5, 14, towerZ - 2, 5, 16, towerZ - 8, "#1a3e1a", "matte");
  
  // Ferns and small plants
  box(-2, 12, towerZ + 4, -2, 13, towerZ + 4, "#2e7a36", "matte");
  box(0, 13, towerZ + 5, 0, 14, towerZ + 5, "#2e7a36", "matte");
  box(2, 14, towerZ + 6, 2, 15, towerZ + 6, "#2e7a36", "matte");
  box(-3, 11, towerZ - 1, -3, 12, towerZ - 1, "#2e7a36", "matte");
  
  // Additional rocks on island edges
  box(-12, 12, towerZ, -12, 13, towerZ + 1, "#3a3a3a", "matte");
  box(11, 11, towerZ - 2, 11, 12, towerZ - 1, "#3a3a3a", "matte");
  box(-11, 10, towerZ - 1, -11, 11, towerZ, "#3a3a3a", "matte");
  box(12, 9, towerZ + 1, 12, 10, towerZ + 2, "#3a3a3a", "matte");
  
  // Stone lantern on path
  box(0, 14, towerZ + 12, 0, 16, towerZ + 12, "#5a5a5a", "matte");
  box(-1, 16, towerZ + 12, 1, 18, towerZ + 12, "#4a4a4a", "matte");
  
  // Emissive light in lantern
  line(-1, 16, towerZ + 12, 1, 16, towerZ + 12, "#ffaa00", "emissive");
  
  // Water splash around pool  
  line(waterX - 3, 4, waterStartY, waterX - 2, 3, waterStartY, "#ffffff", "matte");
  line(waterX, 4, waterStartY, waterX - 1, 3, waterStartY, "#ffffff", "matte");
  line(waterX + 3, 4, waterStartY, waterX + 2, 3, waterStartY, "#ffffff", "matte");
  line(waterX + 1, 4, waterStartY, waterX + 2, 3, waterStartY, "#ffffff", "matte");
  
  // Extra glass elements for waterfall
  box(waterX - 2, 15, waterStartY, waterX - 2, 16, waterStartY + 1, "#b0d8ff", "glass");
  box(waterX + 1, 15, waterStartY + 2, waterX + 1, 16, waterStartY + 3, "#b0d8ff", "glass");
  box(waterX + 2, 15, waterStartY, waterX + 2, 16, waterStartY + 1, "#b0d8ff", "glass");
  
  // Additional stone formations on rocky underbelly
  box(0, 15, towerZ - 12, 0, 16, towerZ - 11, "#4a4a4a", "matte");
  box(0, 16, towerZ - 10, 0, 17, towerZ - 10, "#4a4a4a", "matte");
  box(0, 17, towerZ - 9, 0, 18, towerZ - 9, "#4a4a4a", "matte");
  
  // Moss on rocks
  box(0, 12, towerZ - 13, 0, 13, towerZ - 13, "#1a5c2e", "matte");
  box(0, 13, towerZ - 14, 0, 14, towerZ - 14, "#1a5c2e", "matte");
  box(0, 14, towerZ - 15, 0, 15, towerZ - 15, "#1a5c2e", "matte");
  
  // Small flower patches
  box(towerX - 2, 12, towerZ + 2, towerX - 2, 13, towerZ + 2, "#ff6600", "matte");
  box(towerX - 1, 13, towerZ + 3, towerX - 1, 14, towerZ + 3, "#ff6600", "matte");
  box(towerX, 12, towerZ + 4, towerX + 1, 14, towerZ + 4, "#ff6600", "matte");
  box(towerX + 1, 12, towerZ + 5, towerX + 1, 13, towerZ + 5, "#ff6600", "matte");
  
  // Blue flower
  box(towerX + 2, 12, towerZ + 6, towerX + 2, 13, towerZ + 6, "#0066ff", "matte");
  
  // More canopy foliage
  box(-6, 13, towerZ - 4, -6, 14, towerZ - 4, "#1a8b36", "matte");
  box(6, 14, towerZ - 3, 6, 15, towerZ - 3, "#1a8b36", "matte");
  box(-6, 15, towerZ - 5, -6, 16, towerZ - 5, "#1a8b36", "matte");
  box(6, 16, towerZ - 6, 6, 17, towerZ - 6, "#1a8b36", "matte");
  
  // Extra rock formations
  box(-10, 10, towerZ + 6, -10, 11, towerZ + 6, "#4a4a4a", "matte");
  box(10, 8, towerZ + 1, 10, 9, towerZ + 1, "#4a4a4a", "matte");
  box(-11, 9, towerZ + 8, -11, 10, towerZ + 8, "#3a3a3a", "matte");
}
function build(v) {
  // Clear entire world
  v.clear(-64, 0, -64, -32, -32, 32, "matte");

  // ============================================
  // 1. ROCKY ISLAND BASE (y < 0)
  // ============================================
  // Main rocky terrain + boulders around the base
  v.box(-55, -22, -55, 55, -22, 55, "#5c3a1e", "stone");
  v.box(-45, -28, -45, 50, -28, 50, "#6b4c3e", "stone");
  v.box(-50, -20, -50, 60, -20, 60, "#4a2e1b", "rock");

  // Slight rises for elevation variation
  v.box(-42, -18, -42, 42, -18, 42, "#4a2e1b", "clay");
  v.box(8, -16, 8, 38, -16, 38, "#5a2d1d", "loam");

  // ============================================
  // 2. GRASSY TERRAIN (top of island, y = 0)
  // ============================================
  v.box(-38, 0, -38, 42, 0, 42, "#f5e6c8", "grass");

  // Slight height variation on the terrace edges
  v.box(-35, 0, -35, 40, 0, 38, "#f0dba1", "grass");
  v.box(5, 0, 5, 35, 0, 38, "#f0dba1", "grass");

  // ============================================
  // 3. WATERFALL (spring pool + cascade)
  // ============================================
  const waterFlip = 15;
  const waterPool = 40;
  const waterBottom = 2;

  // Clear the pool area first
  v.clear(waterFlip + 1, waterPool + 1, waterFlip, waterPool + 1, waterBottom + 1, waterBottom);

  // Pool - shallow blue glass rectangle
  v.box(waterFlip - 2, waterPool + 1, waterFlip + 4, waterFlip + 6, waterPool + 7, waterBottom, "#4a90d9", "glass");

  // Cascading water - vertical lines descending from pool edge
  v.line(waterFlip + 3, waterPool + 1, waterFlip + 7, waterFlip + 6, waterPool - 1, waterBottom, "#7eb8e0", "glass");
  v.line(waterFlip + 1, waterPool + 2, waterFlip, waterFlip + 1, waterPool - 2, waterBottom, "#7eb8e0", "glass");
  v.line(waterFlip + 0, waterPool + 3, waterFlip + 2, waterFlip, waterPool - 4, waterBottom, "#7eb8e0", "glass");
  v.line(waterFlip - 1, waterPool + 4, waterFlip - 3, waterFlip - 1, waterPool - 6, waterBottom, "#7eb8e0", "glass");

  // White foam at lip
  v.box(waterFlip - 3, waterPool + 1, waterFlip + 2, waterFlip - 1, waterPool + 1, waterBottom + 1, "#fff5e8", "glass");

  // ============================================
  // 4. WINDMILL TOWER (+ concrete path)
  // ============================================
  const wmX = 20, wmY = 25, wmZ = 0;

  // Cobblestone path leading up (solid stone border)
  v.box(wmX + 1, wmY + 2, wmZ, wmX, wmY + 28, wmZ + 1, "#8b7355", "stone");

  // Main tapered brick tower (solid)
  v.box(wmX + 2, wmY, wmZ + 2, wmX + 14, wmY + 12, wmZ + 10, "#556b2f", "brick");

  // Conical shingled roof
  v.box(wmX, wmY, wmZ + 8, wmX + 6, wmY + 22, wmZ + 16, "#c19a6b", "brick");

  // Emissive door (wide, glowing)
  v.hollowBox(wmX + 8, wmY, wmZ + 4, wmX + 14, wmY + 6, wmZ + 2, "#3d2b1f", "matte");
  v.hollowBox(wmX + 8, wmY, wmZ + 4, wmX + 14, wmY + 6, wmZ + 3, "#4a3b2f", "matte");

  // Arched windows (left and right)
  v.hollowBox(wmX - 3, wmY, wmZ + 1, wmX + 2, wmY + 2, wmZ + 4, "#8b7d6b", "stone");
  v.hollowBox(wmX + 5, wmY, wmZ, wmX + 11, wmY + 2, wmZ + 2, "#8b7d6b", "stone");

  // ============================================
  // 5. WINDMILL SAILS (four angled sails on front face)
  // ============================================
  const SAIL_W = 7, SAIL_H = 8;
  const SAIL_Y_OFFSET = 13;

  // Frame 1 - Front-Left (angled toward top)
  v.box(wmX + 1, wmY + 7, wmZ - 5, wmX, wmY + 23, wmZ, "#4a3520", "darkwood");
  v.box(wmX + 2, wmY + 8, wmZ - 4, wmX + 8, wmY + 25, wmZ, "#3d2818", "wood");

  // Frame 2 - Front-Right (angled toward top-left)
  v.box(wmX + 4, wmY + 7, wmZ + 2, wmX + 14, wmY + 23, wmZ + 3, "#4a3520", "darkwood");
  v.box(wmX + 3, wmY + 9, wmZ + 1, wmX + 12, wmY + 25, wmZ + 5, "#3d2818", "wood");

  // Frame 3 - Top-Front (angled toward top-right)
  v.box(wmX + 5, wmY + 6, wmZ + 0, wmX + 12, wmY + 20, wmZ, "#3a2f1d", "darkwood");
  v.box(wmX + 6, wmY + 7, wmZ - 1, wmX + 14, wmY + 22, wmZ + 1, "#2a1f0f", "wood");

  // Frame 4 - Bottom-Front (angled toward front)
  v.box(wmX + 8, wmY + 18, wmZ, wmX + 16, wmY + 28, wmZ + 2, "#3d2818", "darkwood");
  v.box(wmX + 7, wmY + 19, wmZ + 1, wmX + 14, wmY + 30, wmZ + 3, "#2a1f0f", "wood");

  // Canvas sails (pale blue/paper) layered on frames
  v.box(wmX + 2, wmY + 7, wmZ + 4, wmX, wmY + 21, wmZ, "#d9eaf7", "paper");
  v.box(wmX + 2, wmY + 6, wmZ + 2, wmX, wmY + 19, wmZ - 1, "#e8d8f0", "paper");

  // ============================================
  // 6. FOLIAGE (stylized tree on left, shrubs)
  // ============================================
  const treeX = -35, treeY = -8, treeZ = 0;

  // Trunk (stone)
  v.box(treeX, treeY, treeZ, treeX + 1, treeY + 3, treeZ + 1, "#5d4037", "stone");

  // Main branches (dark brown)
  v.box(treeX - 6, treeY - 2, treeZ - 4, treeX + 1, treeY + 1, treeZ, "#4a2f0a", "brown");
  v.box(treeX - 4, treeY - 1, treeZ, treeX - 2, treeY + 2, treeZ + 2, "#1e5e0e", "darkbrown");
  v.box(treeX - 6, treeY - 3, treeZ + 2, treeX + 1, treeY - 6, treeZ + 5, "#0d3a1e", "darkbrown");

  // Leaves (green patches)
  v.box(treeX - 7, treeY - 4, treeZ, treeX + 3, treeY - 6, treeZ - 1, "#0d4f0d", "green");
  v.box(treeX - 5, treeY - 5, treeZ + 1, treeX + 2, treeY - 7, treeZ + 4, "#1b5e20", "green");
  v.box(treeX - 8, treeY - 3, treeZ, treeX + 1, treeY - 4, treeZ - 2, "#0f6b23", "green");
  // Small cluster of shrubs on the island
  v.box(-40, -15, -35, -38, -15, -32, "#2e7d32", "grass");
  v.box(-38, -14, -33, -36, -12, -29, "#2e7d32", "grass");

  // ============================================
  // 7. STRATEGIC RANDOM TEXTURE (subtle variation)
  // ============================================
  for (let i = 0; i < 80; i++) {
    const dx = Math.random() * 40 - 20;
    const dz = Math.random() * 50 - 30;
    const zMax = 15;
    v.set(treeX + dx, randomY(i) * 1.5, zMax + Math.floor(Math.random() * zMax), dx, zMax - 6, randomY(i) * 1.5, Math.random() * 30);
  }
}

function randomY(i) {
  return Math.floor(Math.random() * 100) / 2;
}
function build(v) {
  // ============================================
  // 1. Snowy terrain & stone foundation (front side, y ≈ 0)
  // ============================================
  
  // Snow-covered ground patch (flat, light blue-white)
  v.box(-50, 0, -40, 40, 0, 25, "#d4e6ff", "matte");
  
  // Stepped stone foundation — slightly concave upward as we go up
  // Front step (wider at bottom)
  v.box(-52, 0, -38, -6, 0, 18, "matte");
  // Second step (narrower)
  v.box(-46, 0, -30, -10, 0, 20, "matte");
  // Base stone wall (solid stone at the foundation base)
  v.box(-48, 0, -34, -32, 0, 10, "matte");
  
  // ============================================
  // 2. Chalet main body (two-story timber & stone)
  // ============================================
  
  // Main structural box: wide stone frame, warm timber walls
  // Front dimension: x -24 to 12, z -20 to 12
  // Vertical: y 20 to 55 (45 levels, includes upper floor space)
  v.box(-24, 20, -20, 12, 55, 50, "#8b6250", "wood");

  // Upper balcony railing on front facade (x ≈ -12 to -4, z ≈ 14 to 26)
  v.box(-10, 36, 20, 14, 48, 52, "#c49a4b", "wood");

  // ============================================
  // 3. Steeply pitched snowy roof (front gable/hip)
  // ============================================
  
  // Left hip (steeper): x -32 to -8, range y 40–58
  v.box(-32, 40, -10, 0, 40, 58, "#3d4a33", "stone");
  
  // Right hip (less steep, symmetric): x 12 to 26, y 40–58
  v.box(12, 40, 20, 0, 40, 58, "#3d4a33", "stone");
  
  // Overhanging eaves with thick drifted snow
  v.box(-34, 50, -12, 0, 28, 52, "#ffffff", "matte");
  
  // Icicles along eaves (small V-shapes made with cylinder)
  for (let i = 0; i < 7; i++) {
    const cx = -32 + (i * 4);
    v.cylinder(cx, 50, 0.4, 0.6, 6, "#b8c8d8", "metal");
  }
  
  // Ice on roof eaves
  for (let i = 0; i < 6; i++) {
    const height = 52 + (i * 2);
    v.set(cx = -28 + (i * 3), y = 52 + (i * 2), z = 0, color = "#c0d8e8", mat = "matte");
    v.cylinder(cx, y, 0.5, 0.4, 4, "#e0e0e0", "matte");
  }

  // ============================================
  // 4. Chimney & smoke
  // ============================================
  
  // Tall stone chimney at back-center of roof
  const chimneyTop = 58;
  v.box(14, 42, 16, 12, 60, 52, "#7a602d", "stone");
  
  // Smoke trail (light-gray, emissive) rising from chimney
  for (let y = 63; y <= 75; y++) {
    v.set(14, y, 16, "#b4c5d4", "emissive");
  }
  for (let y = 76; y <= 80; y++) {
    v.set(14, y, 16, "#a7c9d4", "emissive");
  }
  
  // Glowing ember inside chimney (optional detail)
  v.cylinder(cx = 14, y0 = 45, cz = 16, radius = 0.8, height = 8, color = "#ff4500", mat = "metal");

  // ============================================
  // 5. Snow-dusted pines (flanking the chalet)
  // ============================================
  
  // Left pine tree
  v.box(-58, 0, -48, -36, 8, 30, "#2d2416", "wood");
  // Snow-covered top canopy (white voxels)
  v.box(-58, 3, -40, -38, 14, 38, "#e0eef8", "matte");

  // Right pine tree
  v.box(28, 0, -58, -36, 8, 30, "#2d2416", "wood");
  // Snow-covered top canopy
  v.box(28, 3, -40, -38, 14, 38, "#e0eef8", "matte");

  // ============================================
  // 6. Firewood stack near entrance
  // ============================================
  
  // Stacked logs beside the wooden steps
  v.box(-8, 22, -4, 12, 55, 32, "#6b4423", "wood");
  
  // Smaller log stack behind steps
  v.box(-12, 24, -2, 10, 60, 38, "#5a302f", "wood");

  // ============================================
  // 7. Ambient details (windows, door, subtle texture)
  // ============================================
  
  // Lower-level window (emissive paned glass)
  v.box(-20, 35, 14, 20, 32, 40, "#d4c8a0", "emissive");
  // Upper-level window (slightly narrower, different color)
  v.box(-16, 38, 18, 22, 33, 45, "#c4c5b0", "emissive");

  // Entrance doorway (glowing ember inside)
  v.box(-10, 40, 12, 18, 40, 55, "#4a3b2a", "emissive");
  
  // Add a tiny light source on the roof for moonlight effect
  v.set(28, 59, 20, "#fff5e6", "emissive");

  // Dust particles on snow (subtle shading variation)
  // Slope the ground slightly for realism
  v.box(-55, 0, -30, -10, 0, 25, "#a8c8ff", "matte"); // front left slope
  v.box(-25, 0, -12, -10, 0, 18, "#8fa7ff", "matte"); // side slope
}
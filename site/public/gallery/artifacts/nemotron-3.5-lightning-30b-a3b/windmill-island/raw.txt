function build(v) {
  // ===== ISLAND =====
  // Grass top terrace - floating island top at y=45
  v.box(-22, 45, -22, 22, 46, 22, "#78c850", "matte");
  // Lower terrace
  v.box(-20, 47, -20, 20, 48, 20, "#68a840", "matte");
  // Rocky foundation extending below ground level (y=0) down to y=-18
  v.box(-18, -18, -18, 18, 45, 18, "#8b5a2b", "matte");

  // Side rock outcrops
  v.box(-25, -10, -24, -14, 12, -14, "#a0522d", "matte");
  v.box(14, -10, 14, 25, 12, 24, "#a0522d", "matte");

  // Cliff face with horizontal ledges
  v.box(-18, 14, -15, 18, 16, -14, "#8b5a2b", "matte");
  v.box(-18, 20, -15, 18, 22, -14, "#8b5a2b", "matte");

  // ===== WATERFALL =====
  // Pool on island top
  v.box(-6, 52, -6, 6, 55, 6, "#87ceeb", "matte");
  v.box(-5, 52, -5, 5, 54, 5, "#5f9ea0", "matte");

  // Left waterfall column (glass blue)
  v.box(-9, 55, -1, -5, 78, -2, "#1e90ff", "glass");
  // Right waterfall column (glass blue)
  v.box(5, 55, -1, 9, 78, -2, "#1e90ff", "glass");

  // Upper waterfall tiers
  v.box(-8, 78, -1, -4, 88, -2, "#1e90ff", "glass");
  v.box(4, 78, -1, 8, 88, -2, "#1e90ff", "glass");

  // White foam at cliff lip
  v.box(-9, 88, -3, -5, 90, -2, "#ffffff", "matte");
  v.box(5, 88, -3, 9, 90, -2, "#ffffff", "matte");

  // Splash basin at base
  v.box(-14, 88, -10, 14, 89, -9, "#e0ffff", "matte");

  // ===== WINDmill =====
  // Stone tower base platform
  v.box(-5, 58, -5, 5, 60, 5, "#2f4f4f", "matte");

  // Tower shaft with taper via decreasing box sizes
  v.box(-4, 60, -4, 4, 70, 4, "#8b5a2b", "matte");
  v.box(-3, 70, -3, 3, 76, 3, "#8b5a2b", "matte");
  v.box(-2, 76, -2, 2, 80, 2, "#8b5a2b", "matte");
  v.box(-1, 80, -1, 1, 84, 1, "#8b5a2b", "matte");

  // Conical shingled roof (layers)
  v.box(-5, 84, -5, 5, 88, 5, "#b8860b", "matte");
  v.box(-3, 88, -3, 3, 90, 3, "#b8860b", "matte");
  v.box(-1, 90, -1, 1, 92, 1, "#b8860b", "matte");

  // Emissive warm doorway
  v.clear(-1, 82, -3);
  v.clear(1, 82, -3);
  v.box(-2, 82, -4, 2, 88, -3, "#8b4513", "matte");
  v.box(-1, 83, -3, 1, 88, -2, "#ff6600", "emissive");

  // Arched windows (two tall emissive windows on tower face)
  v.box(-3, 76, -1, -2, 78, -1, "#ffd700", "emissive");
  v.box(-3, 79, -1, -2, 81, -1, "#ffd700", "emissive");
  v.box(2, 76, -1, 3, 78, -1, "#ffd700", "emissive");
  v.box(2, 79, -1, 3, 81, -1, "#ffd700", "emissive");

  // Cobblestone path leading to door
  v.box(-8, 59, 0, 8, 61, 0, "#555555", "matte");
  for (let x = -6; x <= 6; x++) {
    v.box(x, 59, -1, x, 61, 1, "#2f4f4f", "matte");
  }

  // ===== SAILS =====
  // Central hub projecting from front face
  v.box(-2, 72, -10, 2, 85, -9, "#bdb76b", "matte");

  // Front-left sail: dark wood frame with pale canvas
  v.box(-5, 75, -11, -3, 83, -10, "#8b4513", "matte");
  v.box(-4, 78, -11, -2, 81, -10, "#faf0e6", "matte");

  // Front-right sail: dark wood frame with pale canvas
  v.box(3, 75, -11, 5, 83, -10, "#8b4513", "matte");
  v.box(4, 78, -11, 2, 81, -10, "#faf0e6", "matte");

  // Side-left sail (on left face), angled back toward rear
  v.box(-7, 75, -8, -5, 83, -7, "#8b4513", "matte");
  v.box(-6, 78, -7, -4, 81, -6, "#faf0e6", "matte");

  // Side-right sail (on right face), angled back toward rear
  v.box(5, 75, -8, 7, 83, -7, "#8b4513", "matte");
  v.box(6, 78, -7, 4, 81, -6, "#faf0e6", "matte");

  // Rear-facing sail (visible from front three-quarter view)
  v.box(-8, 75, -6, 8, 83, -5, "#8b4513", "matte");

  // ===== FOLIAGE =====
  // Tree 1 - left side of island
  // Trunk
  v.box(-33, 60, -14, -31, 90, -9, "#8b4513", "matte");
  // Foliage dome (layered)
  v.box(-32, 90, -11, -30, 100, -9, "#228b22", "matte");
  v.box(-31, 90, -12, -29, 100, -8, "#228b22", "matte");
  v.box(-32, 90, -10, -30, 99, -8, "#228b22", "matte");

  // Tree 2 - right side of island
  v.box(31, 60, 14, 33, 90, 9, "#8b4513", "matte");
  v.box(32, 90, 11, 30, 100, 9, "#228b22", "matte");
  v.box(31, 90, 12, 29, 100, 8, "#228b22", "matte");
  v.box(32, 90, 11, 30, 99, 8, "#228b22", "matte");

  // Shrub behind island (back-left)
  v.box(-44, 62, -28, -42, 68, -25, "#228b22", "matte");
  v.box(-43, 62, -27, -41, 68, -26, "#228b22", "matte");

  // Shrub behind island (back-right)
  v.box(42, 62, 25, 44, 68, 28, "#228b22", "matte");
  v.box(43, 62, 26, 45, 68, 27, "#228b22", "matte");

  // Hanging vines from island cliff edge (5 cascading vines)
  const vineX = [-27, -25, -23, -21, -19];
  for (const vx of vineX) {
    v.clear(vx, 55, -33);
    v.clear(vx - 1, 54, -32);
    v.clear(vx + 1, 54, -32);
    v.clear(vx, 53, -31);
    v.clear(vx - 1, 52, -30);
    v.clear(vx + 1, 52, -30);
  }

  // Root tendrils from cliff base
  for (let i = 0; i < 12; i++) {
    const rx = -20 + i;
    const ry = 48 - i;
    v.clear(rx, ry, -28);
    if (ry > 44) {
      v.clear(rx - (i % 2), ry - 1, -27);
    }
  }

  // Small rocks around island base
  v.box(-35, 48, -30, -33, 50, -28, "#8b4513", "matte");
  v.box(33, 48, 30, 35, 50, 28, "#8b4513", "matte");
}
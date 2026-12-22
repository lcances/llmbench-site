function build(v) {
  // === ROCKY FOUNDATION (negative y) ===
  // Sloping cliff face on the left (x negative)
  v.clear(-40, 0, -40, -30, 0, 30, 0x6b4c3a, "matte");
  // Deeper rocky base
  v.box(-45, 0, -45, -25, -25, 15, 0x4a3f2f, "matte");

  // === WINDMILL TOWER (center front) ===
  const centerX = 5; // x coordinate of tower center
  const baseY = 0;   // y coordinate of tower base

  // Main wooden tower body (tapering up)
  v.cylinder(centerX, baseY, centerX, 4, 10, 0x8b4513, "matte");

  // Arched window panels (left and right sides of tower)
  v.cylinder(centerX - 1, baseY, 2, 5, 1, 0x5a3020, "matte");
  v.cylinder(centerX + 1, baseY, 2, 5, 1, 0x5a3020, "matte");

  // Conical shingled roof (on top of tower)
  v.cylinder(centerX, baseY + 9, 1, 2, 1, 0x8b4513, "matte");

  // Cobblestone path leading up to tower
  v.box(0, -1, 15, -5, -20, 2, 0x7a7a5a, "matte");

  // === WATERFALL ON LEFT CLIFF ===
  // Vertical cliff wall (x = -28 to -22, z = 0)
  v.cylinder(0, baseY, -28, 2, 8, 0x6b8e23, "matte");

  // Glass waterfall spilling over the cliff edge (blue)
  v.box(-28, baseY + 5, 0, -22, baseY + 12, 15, 0xc8c8c8, "glass");

  // === GRASS PLATFORM (island top at y=0) ===
  v.box(-10, 0, 10, 0, 8, 35, 0x4a7c3f, "matte");

  // === FOLLIAGE ===
  // Tree on the left side
  v.box(-30, 0, -15, 5, 4, 12, 0x556b2f, "matte");
  v.cylinder(-28, 2, -30, 1, 1, 0x228b22, "matte");

  // Tree crown extension
  v.cylinder(-32, 4, -28, 1, 1, 0x4a7c3f, "matte");

  // Vines hanging from the tower roof
  v.cylinder(-26, 7, -32, 0, 1, 0x228b22, "matte");
  v.cylinder(-26, 8, -31, 0, 1, 0x228b22, "matte");

  // === EXTRA DETAILS ===
  v.box(-5, 0, 5, -2, 12, 2, 0x7dcd00, "green");
  v.box(12, 0, 17, -3, 14, 2, 0x856b71, "green");
}
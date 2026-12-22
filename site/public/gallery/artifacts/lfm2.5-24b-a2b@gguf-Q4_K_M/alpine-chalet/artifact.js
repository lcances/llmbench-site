function build(v) {
  // Snow terrain and ground patch
  for (let x = -48; x <= 48; x++) {
    for (let z = -30; z <= 30; z++) {
      v.set(x, 2, z, "#f5e6c8");
    }
  }

  // Stone foundation and stepped front
  v.box(-20, 3, -16, -14, 5, 10, "#555555", "matte");
  v.box(12, 3, 14, -12, 11, 15, "#444444", "matte");

  // Wooden front steps leading up to the entrance
  v.box(-8, 4, 0, 6, 9, 5, "#8B4513", "matte");
  v.box(8, 4, -12, -6, 9, 5, "#8B4513", "matte");

  // Chalet main volume — light wood walls
  v.box(-10, 6, 0, 12, 11, 15, "#f5e6c8", "matte"); // front facade
  v.box(-10, 6, -10, -4, 11, 7, "#666666", "matte");   // back wall
  v.box(-14, 6, -12, 5, 13, 11, "#f5e6c8", "matte");   // left wall
  v.box(-10, 6, 7, 15, 13, 11, "#f5e6c8", "matte");    // right wall

  // Entrance doorway
  v.clear(0, 6, 2);
  v.set(0, 6, 2, "#3a2211");

  // Emissive glowing paned windows
  v.set(-4, 7, 5, "#ffff66", "emissive");
  v.set(0, 9, 5, "#ffaa00", "emissive");
  v.set(2, 8, 5, "#ffaa00", "emissive");
  v.set(-1, 7, 6, "#eeeeee");
  v.set(-2, 9, 5, "#cccccc");

  // Carved upper balcony on the front (+z) facade with railing
  v.box(-8, 13, 0, 10, 16, 3, "#8B4513", "matte");
  v.set(-6, 15, 0, "#5c3317");
  v.set(0, 15, 0, "#5c3317");

  // Steep pitched roof with wide snow-covered eaves
  v.box(-14, 17, -16, 14, 30, 24, "#3a2a1a", "matte");

  // Snow-dusted pine tree on the left flank
  v.cylinder(-14, 4, -12, 1, 5, "#228B22", "matte");
  v.sphere(-15, 7, -13, 4, "#00a855", "emissive");
  v.set(-16, 9, -12, "#cccccc", "matte");

  // Snow-dusted pine tree on the right flank
  v.cylinder(14, 5, 10, 1, 5, "#228B22", "matte");
  v.sphere(13, 7, 11, 4, "#00a855", "emissive");
  v.set(12, 9, 11, "#cccccc", "matte");

  // Extra snowed pine
  v.cylinder(-15, 5, -16, 1, 4, "#228B22", "matte");
  v.sphere(-16, 8, -17, 3, "#007733", "emissive");
  v.set(-17, 9, -17, "#cccccc", "matte");

  v.cylinder(16, 5, 15, 1, 4, "#228B22", "matte");
  v.sphere(17, 8, 14, 3, "#007733", "emissive");
  v.set(18, 9, 14, "#cccccc", "matte");

  // Stone chimney with curling drifting smoke
  v.cylinder(6, 18, 4, 2, 12, "#444444", "matte");
  for (let i = 0; i < 8; i++) {
    v.set(7, 24 + i * 3, 4, "#cccccc", "emissive");
  }

  // Firewood stack beside the entrance
  v.set(-6, 3, -16, "#5c3317");
  v.set(-6, 4, -14, "#5c3317");
  v.set(-5, 5, -15, "#5c3317");

  // Lantern glow near chimney peak
  v.set(7, 30, 4, "#ff6600", "emissive");
}
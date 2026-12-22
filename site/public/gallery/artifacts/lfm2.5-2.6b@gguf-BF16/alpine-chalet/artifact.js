build(v) {
  // === Snowy terrain & stone foundation ===
  // Broad snow base across the alpine landscape
  v.box(-50, 0, -70, 50, 8, 10, "#ccb3e6", "matte");
  // Front snow mound leading to the chalet
  v.box(22, 0, -9, 28, 5, 6, "#ffffff", "matte");
  // Snow-covered front ground near the chalet
  v.box(26, 0, -10, 28, 2, 7, "#e0dcd0", "matte");

  // === Steps & firewood (front façade) ===
  // Stepped wooden steps at the front
  v.box(26, 0, -10, 28, 1, 4, "#8b5a3b", "wood");
  v.box(26, 0, -9, 28, 0, 3, "#8b5a3b", "wood");
  v.box(26, 0, -8, 28, 0, 2, "#8b5a3b", "wood");

  // Small firewood stack beside the entrance
  v.box(26, 0, -7, 18, 3, 9, "#8b6348", "wood");

  // === Chalet base (warm timber & stone) ===
  // Lower level walls (y=0 to 7), stone foundation
  v.box(22, 0, -3, 44, 7, 14, "#d4a574", "matte");
  v.box(36, 0, -3, 42, 7, 14, "#c09a50", "matte");
  // Back wall (y=7 to 14), taller stone
  v.box(35, 0, -3, 43, 14, 20, "#8b5a2a", "matte");

  // === Upper wooden balcony (y=14 to 18) ===
  // Balcony platform
  v.box(30, 14, -1, 32, 3, 9, "#d4a574", "wood");
  // Balcony railing posts
  v.box(31, 14, -2, 31, 12, 12, "#a07844", "wood");
  v.box(33, 14, 0, 33, 12, 12, "#a07844", "wood");

  // Emissive paned windows on upper level
  v.box(30, 14, -2, 29, 16, 4, "#88cccc", "emissive");

  // === Steep gabled roof ===
  // Main roof body (back part, steep gable)
  v.box(28, 15, -12, 42, 19, 23, "#3e2723", "matte");
  // Roof eaves extending beyond the building
  v.box(22, 15, -14, 32, 19, 23, "#3e2723", "matte");
  v.box(28, 15, -10, 34, 19, 23, "#3e2723", "matte");

  // === Chimney ===
  // Tall stone chimney
  v.box(40, 18, -4, 42, 22, 5, "#5a3e2a", "stone");

  // === Glowing smoke ===
  // Main smoke column
  v.box(40, 24, -3, 42, 24, 25, "#c0c0c0", "emissive");
  // Puffy drifting smoke above
  v.box(39, 24, -4, 41, 24, 25, "#c5c5c5", "emissive");
  v.box(41, 24, -3, 43, 24, 25, "#c5c5c5", "emissive");

  // === Snow-dusted pines ===
  // Left pine tree
  v.box(3, 6, -18, 16, 8, 5, "#1b5e20", "foliage");
  v.box(3, 6, -25, 20, 8, 5, "#2e7d32", "foliage");
  // Right pine tree
  v.box(35, 6, 12, 40, 8, 5, "#0f4c2a", "foliage");
  v.box(35, 6, 18, 42, 8, 5, "#1b5e20", "foliage");
  // Snow caps on pines
  v.box(3, 6, -18, 16, 10, 6, "#ffffff", "matte");
  v.box(3, 6, -25, 20, 10, 6, "#ffffff", "matte");
  v.box(35, 6, 12, 40, 10, 6, "#ffffff", "matte");
  v.box(35, 6, 18, 42, 10, 6, "#ffffff", "matte");
}
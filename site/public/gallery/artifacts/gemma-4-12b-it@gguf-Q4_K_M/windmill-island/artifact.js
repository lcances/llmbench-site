function build(v) {
  // --- Floating Island Base (Rock) ---
  // Main rocky core
  v.cylinder(0, -18, 0, 16, 20, "#6d6d6d", "matte");
  v.sphere(0, -15, 0, 14, "#5a5a5a", "matte");
  v.sphere(5, -12, 5, 10, "#807060", "matte");
  v.sphere(-8, -10, -4, 9, "#706050", "matte");

  // Terraced grassy top
  // Lower terrace
  v.box(-18, 0, -18, 18, 1, 18, "#4a7c44", "matte");
  v.box(-16, 1, -16, 16, 1, 16, "#5a8c54", "matte");
  // Upper terrace
  v.box(-12, 2, -12, 12, 1, 12, "#6a9c64", "matte");
  v.box(-8, 3, -8, 8, 1, 8, "#7aae74", "matte");

  // --- Windmill ---
  // Tower: Tapering stone structure
  v.cylinder(0, 4, 0, 4, 9, "#a68b6e", "matte"); // Base
  v.cylinder(0, 12, 0, 3, 6, "#8c755e", "matte"); // Upper tower
  
  // Doorway
  v.clear(0, 5, 3, 1, 1, 1);
  v.clear(0, 6, 3, 1, 1, 1);
  v.set(0, 5, 3, "#2a1a1a", "emissive"); // Emissive light inside
  
  // Conical Roof
  for (let y = 15; y > 12; y--) {
    let radius = (y - 12) * 1.5;
    for (let x = -radius; x <= radius; x++) {
      for (let z = -radius; z <= radius; z++) {
        if (x * x + z * z <= radius * radius) {
          v.set(x, y, z, "#4a3a3a", "matte");
        }
      }
    }
  }

  // Cobblestone path
  v.box(0, 3, 2, 2, 1, 6, "#888888", "matte");
  v.box(1, 2, 6, 1, 1, 8, "#666666", "matte");

  // --- Windmill Sails ---
  const sailColor = "#dcd0b0"; // Pale canvas
  const woodColor = "#3e2723"; // Dark wood
  
  // Hub
  v.sphere(0, 14, 0, 1, woodColor, "matte");

  // 4 Sails (simplified representation of angled lattice)
  // Sail 1 (Front-Right)
  v.box(-2, 14, 3, 2, 1, 7, woodColor, "matte");
  v.box(-1, 14, 3, 3, 1, 7, sailColor, "matte");
  // Sail 2 (Back-Left)
  v.box(-2, 14, -3, 2, 1, -7, woodColor, "matte");
  v.box(-1, 14, -3, 3, 1, -7, sailColor, "matte");
  // Sail 3 (Right)
  v.box(3, 14, -2, 7, 1, 2, woodColor, "matte");
  v.box(3, 14, -2, 7, 1, 2, sailColor, "matte");
  // Sail 4 (Left)
  v.box(-3, 14, 2, -7, 1, -2, woodColor, "matte");
  v.box(-3, 14, 2, -7, 1, -2, sailColor, "matte");

  // --- Waterfall ---
  // Source / Pool
  v.box(12, 2, 2, 14, 3, 6, "#3498db", "glass");
  // Cascade
  v.cylinder(13, 1, 2, 1, 20, "#2980b9", "glass");
  // Foam at the lip
  v.box(12, 2, 2, 14, 3, 4, "#ffffff", "matte");
  v.box(12, 1, 2, 14, 2, 4, "#ffffff", "matte");

  // --- Foliage & Rocks ---
  // A stylized tree
  v.cylinder(10, 2, -8, 1, 5, "#4d3319", "matte"); // Trunk
  v.sphere(10, 5, -8, 3, "#2d5a27", "matte"); // Canopy
  v.sphere(12, 6, -9, 2, "#2d5a27", "matte");
  v.sphere(8, 5, -7, 2, "#2d5a27", "matte");

  // Shrubs
  v.box(-10, 1, 10, -8, 2, 12, "#3e6b32", "matte");
  v.box(15, 1, -5, 14, 2, -3, "#3e6b32", "matte");

  // --- Roots & Vines ---
  // Trailing roots
  v.line(4, -10, 10, 6, -18, 12, "#4d3319", "matte");
  v.line(-5, -12, -8, -18, -15, "matte");
  v.line(8, -8, 10, -12, 15, "matte");

  // Hanging vines
  v.line(-2, 0, -2, -2, -8, -1, "#2d5a27", "matte");
  v.line(10, 0, 5, 10, -5, 7, "#2d5a27", "matte");
  v.line(-12, 1, -10, -12, -3, -12, "#2d5a27", "matte");
}
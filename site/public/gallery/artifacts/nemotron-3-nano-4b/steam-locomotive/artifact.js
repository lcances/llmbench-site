function build(v) {
  // Track bed (gravel)
  v.box(-30, 0, -80, 30, 0, 80, "#f5e6c8", "wood");

  // Twin steel rails (y=±2, thickness 2 voxels at y=±2)
  v.box(-72, 2, -72, 48, 2, 80, "#e5e5e5", "steel");
  v.box(-72, -2, -72, 48, -2, 80, "#e5e5e5", "steel");

  // Boiler cylinder
  v.cylinder(-10, 30, 20, 8, 30, "#cc3322", "metal");

  // Brass band (simple ring approximation as box)
  v.box(-14, 30, 18, -6, 30, 4, "#b8860b", "metal");

  // Smokestack
  v.box(-55, 40, 0, -55, 69, 0, "#ccc", "metal");

  // Cobalt steam plume (simple cone made of stacked boxes)
  v.box(-20, 40, 5, 5, 10, 10, "#fff", "matte");
  v.box(-22, 41, 4, 7, 7, 7, "#fff", "matte");
  v.box(-24, 43, 3, 11, 11, 11, "#fff", "matte");

  // Front bogie wheel
  v.box(-40, 25, 0, -40, 25, 2, "#c41e3a", "matte");

  // Cab (engineer)
  v.box(-30, 45, 10, 25, 55, 25, "#333", "matte");
  v.box(-27, 46, 10, 22, 49, 25, "#555", "wood"); // window frame
  v.box(-24, 48, 10, 20, 52, 30, "#888888", "glass"); // window

  // Rear boiler (charcoal)
  v.box(-18, 30, 22, -18, 42, 22, "#2e2e2e", "matte");

  // Coal heap (tender)
  v.box(-30, 50, -10, -10, 60, 20, "#222", "matte");
}
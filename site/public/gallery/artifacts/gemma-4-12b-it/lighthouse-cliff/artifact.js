function build(v) {
  // --- Ocean & Waves ---
  // Deep water
  v.cylinder(0, -20, 0, 64, 20, "#002244", "glass");
  // Shallow water
  v.cylinder(0, -5, 0, 60, 5, "#004488", "glass");
  // Sea foam cresting
  v.cylinder(0, 0, 0, 58, 3, "#ffffff", "matte");

  // --- Rocky Cliff ---
  // Dark basalt base
  v.box(-30, 0, -40, 30, 25, 40, "#222222", "matte");
  // Craggy stone structures
  v.sphere(10, 15, -10, 12, "#555555", "matte");
  v.sphere(-15, 20, 10, 10, "#444444", "matte");
  v.box(-20, 30, -20, 20, 10, 20, "#666666", "matte");
  // Coastal grass patches on top
  v.box(-15, 35, -15, 15, 5, 15, "#3b5323", "matte");

  // --- Lighthouse Tower (centered at x=25, z=15) ---
  // Base tower (White)
  v.cylinder(25, 35, 15, 5, 50, "#ffffff", "matte");
  // Bold Red Stripes (overwriting white)
  v.cylinder(25, 40, 15, 5, 5, "#cc3322", "matte");
  v.cylinder(25, 60, 15, 5, 5, "#cc3322", "matte");
  v.cylinder(25, 80, 15, 5, 5, "#cc3322", "matte");

  // Observation Gallery
  v.hollowBox(20, 85, 10, 30, 88, 20, "#333333", "metal");
  // Lantern Housing (Glass)
  v.hollowBox(20, 88, 11, 30, 94, 19, "#ccaaaa", "glass");
  // Beacon Core (Emissive)
  v.sphere(25, 91, 15, 2, "#ffcc00", "emissive");
  // Lantern Cap
  v.box(20, 94, 11, 30, 97, 19, "#222222", "metal");

  // Recessed Doorway (at the base)
  v.clear(24, 36, 13);
  v.clear(25, 36, 13);
  v.clear(26, 36, 13);
  v.clear(24, 37, 13);
  v.clear(25, 37, 13);
  v.clear(26, 37, 13);

  // --- Keeper's Cottage ---
  // Stone walls
  v.box(0, 32, 5, 10, 40, 15, "#888888", "matte");
  // Timber-style pitched roof
  v.box(0, 40, 4, 10, 43, 16, "#443322", "matte");
  // Warm lit window
  v.box(4, 35, 10, 6, 38, 13, "#ffffaa", "emissive");

  // --- Jetty ---
  // Weathered wooden structure extending into the sea
  v.box(-2, 0, 20, -1, 2, 50, "#5c4033", "matte");
  v.box(-1, 0, 20, 0, 2, 50, "#5c4033", "matte");
  v.box(0, 0, 20, 1, 2, 50, "#5c4033", "matte");
}
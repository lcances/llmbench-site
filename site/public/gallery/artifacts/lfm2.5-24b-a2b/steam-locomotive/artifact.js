function build(v) {
  // --- Ballast bed (y=0) ---
  v.box(-15, 0, -35, 40, 1, 45, "#6B5B4E", "matte");

  // --- Parallel metal rails along Z axis ---
  v.box(2, 0.5, -20, 3.5, 1.5, 40, "#4a4a4a", "metal");
  v.box(-3, 0.5, -20, 3.5, 1.5, 40, "#4a4a4a", "metal");

  // --- Wooden crossties / sleepers ---
  v.set(0, 0.5, 15, "#8B4513", "matte");
  v.set(0, 0.5, -15, "#8B4513", "matte");

  // --- Cowcatcher & chassis frame ---
  v.box(26, 6, -14, 4, 12, 10, "#2f2f2f", "metal");

  // --- Buffer beam ---
  v.box(36, 9, -16, 3, 5, 15, "#2d2d2d", "metal");

  // --- Boiler (vertical cylinder) ---
  v.cylinder(0, 18, -6, radius=3.5, height=20, "#333333", "metal");

  // --- Brass fittings (bands) ---
  v.cylinder(-4, 22, -6, radius=3.5, height=1.5, "#d4af37", "metal");
  v.cylinder(3, 16, -6, radius=3.5, height=1.5, "#d4af37", "metal");

  // --- Steam dome ---
  v.sphere(0, 30, -8, radius=5, "#ffcc00", "emissive");

  // --- Emissive warm front headlamp ---
  v.sphere(2.5, 32.5, -10, radius=2.5, "#ff8800", "emissive");

  // --- Smokestack + billowing plume ---
  v.box(-5.5, 28, -15, 3.5, 2, 38, "#404040", "metal");
  v.sphere(4, 30, -17, radius=2.5, "#ffffff", "emissive");
  v.sphere(-3, 32, -13, radius=2,   "#dcdcdc", "emissive");
  v.sphere(-7.5, 33, -10, radius=1.5, "#e0e0e0", "emissive");

  // --- Spoked driving wheels ---
  v.cylinder(8, 12, -15, radius=2, height=0.6, "#cc0000", "matte");
  v.cylinder(-9, 12, 15, radius=2, height=0.6, "#cc0000", "metal");

  // --- Metal side rod coupling the axles ---
  v.line(8, 14, -15, -9, 14, 15, "#5555aa", "metal");

  // --- Glender engineer's cab with glass windows ---
  v.box(0, 3, -3, 7, 12, 5, "#4a3f35", "matte");
  v.box(-1, 13, -3, 2, 2, 6, "#3d302a", "metal");
  v.sphere(-0.5, 9, -1, radius=2, "#bcd1e8", "glass");
  v.sphere(0.5, 9, 1, radius=2, "#bcd1e8", "glass");

  // --- Coal tender (open car) ---
  v.box(-10, 3, -30, 12, 5, 28, "#2d2d2d", "matte");

  // --- Heaped dark coal ---
  v.box(-16, 4, -25, 6, 1, 8, "#0f0f0f", "matte");
  v.set(-12, 5, -24, "#111111", "matte");
}
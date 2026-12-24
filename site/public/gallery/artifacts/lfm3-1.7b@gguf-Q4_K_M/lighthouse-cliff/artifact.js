function build(v) {
  // Ocean & waves: layered translucent glass blue/teal water around base (y=-1 to 3)
  v.cylinder(0, -1, 0, 3, 5, "#1e90ff", "glass");
  
  // Sea foam cresting at ground level (single layer y=0) white matte
  v.box(-64, 0, -64, 64, 0, 0, "#ffffff", "matte");

  // Rocky cliff: hollow box forming the base of the cliff from x=-20..20, y=0..30, z=-20..20
  v.hollowBox(-20, 0, -20, 20, 30, 20, "#2c3e50", "matte");
  
  // Craggy protrusions on top of the cliff
  v.hollowBox(-10, 25, -15, -5, 25, 30, "#7f8c8d", "matte");
  v.hollowBox(10, 25, 15, 15, 25, 30, "#7f8c8d", "matte");
  v.hollowBox(-5, 28, -20, 5, 28, 32, "#2c3e50", "matte");

  // Coastal grass patches on the cliff top
  v.set(-8, 30, 0, "#6baed2", "matte");
  v.set(8, 30, 0, "#6baed2", "matte");

  // Lighthouse tower: red metal cylinder rising from cliff crest
  v.cylinder(5, 22, 0, 4, 15, "#e74c3c", "metal");

  // Recessed doorway in the tower (hole at y=22)
  for (let x = 5; x <= 9; x++) {
    v.clear(x, 22, 0);
  }
  for (let z = -1; z <= 1; z++) {
    v.clear(5, 22, z);
  }

  // Small glass windows on the tower
  v.sphere(5, 24, 0, 1, "#c0d4f8", "glass");
  v.sphere(7, 24, 0, 1, "#c0d4f8", "glass");

  // Observation gallery railings (horizontal line at top of tower)
  v.line(5, 36, 0, 9, 36, 0, "#bdc3c7", "matte");

  // Lantern room & beacon
  v.sphere(5, 30, 0, 2, "#d1e8f0", "glass");
  v.set(5, 31, 0, "#8b0000", "metal");   // metal cap
  v.set(5, 30, 0, "#ffd700", "emissive"); // beacon core

  // Keeper's cottage beside the tower
  v.box(10, 18, -2, 24, 23, 0, "#8b4513", "matte");

  // Pitched roof lines at each level of the cottage
  for (let y = 18; y <= 23; y++) {
    v.line(10, y, -2, 24, y, 0, "#8b4513", "matte");
  }

  // Warm lit window on the cottage
  v.set(12, 22, 0, "#f5e6c8", "emissive");

  // Weathered wooden jetty (dock) along the water line y=0,z=0
  for (let x = -64; x <= 64; x++) {
    v.set(x, 0, 0, "#d2b48c", "matte");
  }

  // Coastal grass patches on the cliff top
  v.set(-8, 30, 0, "#6baed2", "matte");
  v.set(8, 30, 0, "#6baed2", "matte");

  // Subtle organic variation (deterministically seeded)
  Math.random();
}
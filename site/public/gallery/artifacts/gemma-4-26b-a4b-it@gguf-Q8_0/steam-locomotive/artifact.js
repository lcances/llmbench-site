function build(v) {
  // --- Railway Bed & Tracks ---
  // Ballast
  v.box(-15, -1, -40, 15, 0, 40, "#7a7a7a", "matte");
  // Sleepers (Crossties)
  for (let z = -40; z <= 40; z += 3) {
    v.box(-4, 0, z, 4, 0, z, "#5d4037", "matte");
  }
  // Rails
  v.box(-2, 1, -40, -2, 1, 40, "#aaaaaa", "metal");
  v.box(2, 1, -40, 2, 1, 40, "#aaaaaa", "metal");

  // --- Locomotive Chassis ---
  v.box(-3, 1, 0, 3, 2, 15, "#1a1a1a", "metal");

  // --- Boiler ---
  // Main boiler body
  v.box(-2, 3, 0, 2, 3, 15, "#222222", "metal");
  // Brass bands
  v.box(-2.1, 3, 4, 2.1, 3, 4, "#d4af37", "metal");
  v.box(-2.1, 3, 10, 2.1, 3, 10, "#d4af37", "metal");
  // Steam dome
  v.cylinder(0, 6, 8, 1, 2, "#222222", "metal");

  // --- Smokestack & Headlamp ---
  v.cylinder(0, 6, 14, 1, 3, "#222222", "metal");
  v.sphere(0, 5, 16, 1, "#ffffaa", "emissive");

  // --- Cowcatcher ---
  for (let i = 0; i < 4; i++) {
    v.box(-3 + i, 1, 15 + i, 3 - i, 1 + i, 15 + i, "#111111", "metal");
  }

  // --- Wheels & Side Rods ---
  // Large Driving Wheels (Red)
  const drawWheel = (cx, cy, cz, r, color) => {
    for (let dx = -r; dx <= r; dx++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          if (dx * dx + dy * dy <= r * r) {
            v.set(cx + dx, cy + dy, cz + dz, color, "metal");
          }
        }
      }
    }
  };
  drawWheel(-2.5, 2, 5, 2, "#800000");
  drawWheel(2.5, 2, 5, 2, "#800000");
  // Small Bogie Wheels
  drawWheel(-2.5, 1, 12, 1, "#800000");
  drawWheel(2.5, 1, 12, 1, "#800000");
  // Side rod connecting wheels
  v.box(-2.5, 2, 4, 2.5, 2, 13, "#aaaaaa", "metal");

  // --- Cab ---
  v.hollowBox(-3, 3, -6, 3, 9, 3, "#422211", "matte"); // Walls
  v.box(-3, 12, -6, 3, 1, 3, "#331100", "matte"); // Roof
  v.box(-2, 5, -5, 2, 5, -5, "#aaddff", "glass"); // Windows

  // --- Coal Tender ---
  v.box(-3, 1, -25, 3, 5, -10, "#222222", "metal");
  // Heaped Coal
  for (let i = 0; i < 250; i++) {
    let cx = (Math.random() - 0.5) * 5;
    let cy = 5 + Math.random() * 3;
    let cz = -24 + Math.random() * 14;
    v.set(cx, cy, cz, "#111111", "matte");
  }

  // --- Steam Plume ---
  for (let i = 1; i < 45; i++) {
    let r = Math.random() * 2.5;
    let theta = Math.random() * Math.PI * 2;
    let x = Math.cos(theta) * r + (Math.random() - 0.5) * i * 0.3;
    let y = 9 + i * 0.5 + Math.random();
    let z = 14 - i * 0.8;
    let size = 2.8 - (i * 0.06);
    if (size > 0.1) {
      let color = (i % 3 === 0) ? "#ffffff" : (i % 2 === 0 ? "#eeeeee" : "#cccccc");
      v.sphere(x, y, z, size, color, "matte");
    }
  }
}
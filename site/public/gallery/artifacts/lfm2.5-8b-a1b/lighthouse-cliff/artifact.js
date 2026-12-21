function build(v) {
  // Ocean: transparent blue‑teal water
  v.set(-12, -5, -20, 12, -1, -1, "#008080", "mat");

  // Sea foam (white matte voxels)
  v.set(0, -5, -5, 10, -2, -2, "#ffffff", "mat");

  // Rocky cliff base
  v.set(-20, -10, 0, 20, 20, 20, "#4a3728", "mat");

  // Cliff texture and asymmetry
  v.set(-15, -8, 5, 0, 0, 0, "#4a3728", "mat");

  // Lighthouse tower (red)
  v.set(12, 15, -25, -30, "000", "mat");

  // Horizontal stripes – three solid red layers, alternating top/bottom
  v.set(12, 22, -25, -30, "#cc3322", "mat");
  v.set(12, 18, -25, -30, "#cc3322", "mat");
  v.set(12, 16, -25, -30, "#cc3322", "mat");

  // Small sea‑foam windows on the tower near the bottom
  v.set(12, 16, -25, -30, "#ffffff", "mat");

  // Keeper's cottage with warm light window
  v.box(10, 23, -5, 5, 0, 0, "#f5e6c8", "mat");

  // Weathered jetty and wooden dock extending left
  v.box(5, -5, -10, 15, -3, -3, "#8b4513", "mat");
}
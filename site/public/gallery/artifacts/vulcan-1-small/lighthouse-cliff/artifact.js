function build(v) {
  // Ocean and sea foam
  v.box(-40, -32, -30, 40, 20, 30, "#1a73b8", "glass");
  for (let x = -10; x <= 10; x++) {
    for (let y = 15; y <= 18; y++) {
      for (let z = -10; z <= 10; z++) {
        v.set(x, y, z, "#ffffff", "matte");
      }
    }
  }
  // Rocky cliff
  v.box(-15, 0, 0, 15, 90, 15, "#3d2c20", "matte");
  for (let x = -15; x <= 15; x++) {
    for (let y = 85; y <= 90; y++) {
      for (let z = -15; z <= 15; z++) {
        v.set(x, y, z, "#3a3a3a", "matte");
      }
    }
  }
  // Lighthouse tower
  v.cylinder(0, 70, 0, 12, 35, "#cc3322", "matte");
  for (let x = -12; x <= 12; x++) {
    for (let z = -12; z <= 12; z++) {
      for (let y = 70; y <= 74; y++) v.set(x, y, z, "#cc3322", "matte");
      for (let y = 98; y <= 102; y++) v.set(x, y, z, "#f5e6c8", "matte");
    }
  }
  v.hollowBox(-8, 72, -8, 8, 77, 8, "#2a2a2a", "matte");
  v.box(-10, 75, -6, -6, 75, 6, "#7cb3e8", "glass");
  v.box(6, 75, -6, 10, 75, 6, "#7cb3e8", "glass");
  v.line(8, 100, 8, 8, 102, 8, "#3d3d3d", "matte");
  // Lantern room and beacon
  v.box(-4, 60, -4, 4, 80, 4, "#c9d6e5", "glass");
  v.box(2, 60, -2, 2, 80, -2, "#2a8f6b", "metal");
  v.sphere(0, 72, 0, 3, "#ff6b2a", "emissive");
  // Keeper's cottage
  v.box(-15, 40, -10, 15, 60, 10, "#5a4a3a", "matte");
  v.box(-8, 40, -10, 8, 60, 10, "#5a4a3a", "matte");
  v.box(0, 60, 0, 0, 60, 10, "#8b6a3a", "matte");
  v.box(0, 60, 0, 1, 60, 10, "#ffc07f", "matte");
  v.box(0, 35, 0, 0, 35, 10, "#9a9a9a", "matte");
  // Jetty
  for (let x = 30; x <= 50; x++) {
    for (let y = 0; y <= 10; y++) {
      for (let z = -5; z <= 1; z++) {
        v.set(x, y, z, "#8a6a4a", "matte");
      }
    }
  }
}
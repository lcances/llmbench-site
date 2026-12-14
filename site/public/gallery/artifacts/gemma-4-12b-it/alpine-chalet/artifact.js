function build(v) {
  // --- Ground & Foundation ---
  // Snowy terrain
  v.box(-30, -1, -30, 30, 1, 30, "#ffffff", "matte");
  
  // Stone foundation (stepped)
  v.hollowBox(-13, 0, -13, 13, 4, 13, "#666666", "matte");
  v.hollowBox(-11, 0, -11, 11, 5, 11, "#888888", "matte");

  // Front wooden steps
  for (let y = 1; y <= 3; y++) {
    v.box(-2, y, 12, 2, y + 1, 13, "#4a3728", "matte");
  }

  // Firewood stack beside the entrance
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 2; j++) {
      v.box(-4 + i, 1 + j, 11, -3 + i, 2 + j, 10, "#5c4033", "matte");
    }
  }

  // --- Main Chalet Structure ---
  // Lower floor (Timber and Cream walls)
  v.hollowBox(-9, 4, -9, 9, 13, 9, "#f5e6c8", "matte");
  
  // Timber framing (Vertical posts)
  const timber = "#3d2b1f";
  for (let y = 4; y < 13; y++) {
    for (let x of [-9, 9]) {
      for (let z of [-9, 9]) {
        v.set(x, y, z, timber, "matte");
      }
    }
  }

  // Upper floor walls
  v.hollowBox(-9, 13, -9, 9, 21, 9, "#f5e6c8", "matte");
  // Upper timber framing
  for (let y = 13; y < 21; y++) {
    for (let x of [-9, 9]) {
      for (let z of [-9, 9]) {
        v.set(x, y, z, timber, "matte");
      }
    }
  }

  // Balcony (Front facade)
  v.box(-9, 13, 6, 9, 14, 10, timber, "matte");
  // Balcony railing
  for (let x = -9; x <= 9; x++) {
    v.set(x, 14, 10, timber, "matte");
    v.set(x, 15, 10, timber, "matte");
  }

  // Windows & Door (Emissive)
  const glow = "#ffcc00";
  // Door
  v.box(-1, 4, 10, 1, 10, 11, "#3d2b1f", "matte");
  // Lower windows
  v.box(-6, 6, -6, -4, 9, -4, glow, "emissive");
  v.box(4, 6, -6, 6, 9, -4, glow, "emissive");
  v.box(-6, 6, 4, -4, 9, 4, glow, "emissive");
  v.box(4, 6, 4, 6, 9, 4, glow, "emissive");
  // Upper windows
  v.box(-6, 14, -6, -4, 19, -4, glow, "emissive");
  v.box(4, 14, -6, 6, 19, -4, glow, "emissive");
  v.box(-6, 14, 6, -4, 19, 6, glow, "emissive");
  v.box(4, 14, 6, 6, 19, 6, glow, "emissive");

  // --- Roof & Chimney ---
  // Steeply pitched gabled roof (Dark shingles)
  // Left slope
  v.box(-12, 20, -12, 0, 32, 12, "#2c2c2c", "matte");
  // Right slope
  v.box(0, 20, -12, 12, 32, 12, "#2c2c2c", "matte");
  // Roof peak/ridge
  v.box(-1, 31, -12, 1, 33, 12, "#2c2c2c", "matte");
  
  // Snow blanket on roof
  v.box(-10, 27, -11, 10, 31, 11, "#ffffff", "matte");
  
  // Icicles along eaves
  for (let x = -11; x <= 11; x++) {
    v.set(x, 24, -12, "#ffffff", "matte");
    v.set(x, 24, 12, "#ffffff", "matte");
  }

  // Chimney
  v.cylinder(6, 18, 6, 1.5, 16, "#777777", "matte");
  
  // Smoke (Drifting upward)
  for (let i = 0; i < 40; i++) {
    const sx = 6 + (Math.random() - 0.5) * 3;
    const sy = 34 + Math.random() * 10;
    const sz = 6 + (Math.random() - 0.5) * 3;
    v.set(Math.round(sx), Math.round(sy), Math.round(sz), "#cccccc", "matte");
  }

  // --- Pine Trees ---
  const buildPine = (x, z) => {
    // Trunk
    v.cylinder(x, 0, z, 1, 7, "#5c4033", "matte");
    // Branches (Cones)
    v.cylinder(x, 4, z, 3, 8, "#1a3311", "matte");
    v.cylinder(x, 7, z, 5, 8, "#1a3311", "matte");
    v.cylinder(x, 10, z, 7, 8, "#1a3311", "matte");
    // Snow on branches
    v.cylinder(x, 6, z, 3, 2, "#ffffff", "matte");
    v.cylinder(x, 9, z, 5, 2, "#ffffff", "matte");
    v.cylinder(x, 12, z, 6, 2, "#ffffff", "matte");
  };

  buildPine(20, 20);
  buildPine(-20, -15);
  buildPine(15, -20);
  buildPine(-15, 25);
};
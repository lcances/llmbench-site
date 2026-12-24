function build(v) {
  const COLORS = {
    snow: "#ffffff",
    stone: "#8B7355",
    wood: "#6B4226",
    cream: "#F5E6C8",
    glass: "#FFFFFF",
    emissive: "#FFD700"
  };

  // Terrain: snow patch around y=0
  for (let x = -10; x <= 10; x++) {
    for (let z = -10; z <= 10; z++) {
      v.set(x, 0, z, COLORS.snow, "matte");
    }
  }

  // Stone foundation base slab
  v.box(-15, -3, -5, 15, 4, -5, COLORS.stone, "stone");

  // Wooden front steps on +z axis (x=0 line)
  for (let z = 0; z <= 3; z++) {
    v.set(0, -1, z, COLORS.wood, "wood");
  }

  // Firewood stack beside entrance
  v.set(-2, 0, 0, COLORS.cream, "matte");
  v.set(2, 0, 0, COLORS.cream, "matte");
  v.set(-1, -1, 0, COLORS.wood, "wood");

  // Two-story chalet footprint (x: -5..5, z: -5..5)
  // First floor timber logs at y=0
  for (let x = -5; x <= 5; x++) {
    for (let z = -5; z <= 5; z++) {
      v.set(x, 0, z, COLORS.wood, "wood");
    }
  }
  // Second floor cream walls at y=2
  for (let x = -5; x <= 5; x++) {
    for (let z = -5; z <= 5; z++) {
      v.set(x, 2, z, COLORS.cream, "matte");
    }
  }

  // Balcony: upper wooden balcony on front (+z) facade
  for (let x = -5; x <= 5; x++) {
    v.set(x, 3, 5, COLORS.wood, "wood");
  }
  // Railing: vertical wood line on front wall
  for (let y = 2; y <= 4; y++) {
    v.set(0, y, 5, COLORS.wood, "wood");
  }

  // Chimney: tall stone cylinder rising from roof slope
  v.cylinder(0, 6, -5, 3, 10, COLORS.stone, "stone");

  // Smoke trail (light-gray) drifting upward near chimney
  for (let dy = 1; dy <= 4; dy++) {
    let y = 6 + dy;
    for (let x = -3; x <= 3; x++) {
      v.set(x, y, -5, COLORS.glass, "emissive");
    }
  }

  // Decorative glowing sphere
  v.sphere(0, 2, 0, 2, COLORS.emissive, "emissive");

  // Line from entrance (-2,0,0) to chalet front (5,2,5)
  v.line(-2, 0, 0, 5, 2, 5, COLORS.wood, "wood");

  // Hollow box for a window frame
  v.hollowBox(0, -1, 0, 0, 0, 0, COLORS.glass, "glass");

  // Clear entrance block and interior to create doorway
  v.clear(0, -1, 0);
  v.clear(0, 0, 0);

  // Snow-dusted pine trees flanking the chalet
  // Tree at (-8,-2,-3)
  v.set(-8, 4, -3, COLORS.wood, "wood");
  for (let dy = -1; dy <= 0; dy++) {
    v.line(-8, 4 + dy, -3, -8, 4 + dy - 1, -3, COLORS.snow, "matte");
  }
  // Tree at (8,-2,-3)
  v.set(8, 4, -3, COLORS.wood, "wood");
  for (let dy = -1; dy <= 0; dy++) {
    v.line(8, 4 + dy, -3, 8, 4 + dy - 1, -3, COLORS.snow, "matte");
  }
  // Tree at (-8,-2,-2)
  v.set(-8, 5, -2, COLORS.wood, "wood");
  for (let dy = -1; dy <= 0; dy++) {
    v.line(-8, 5 + dy, -2, -8, 5 + dy - 1, -2, COLORS.snow, "matte");
  }
  // Tree at (8,-2,-2)
  v.set(8, 5, -2, COLORS.wood, "wood");
  for (let dy = -1; dy <= 0; dy++) {
    v.line(8, 5 + dy, -2, 8, 5 + dy - 1, -2, COLORS.snow, "matte");
  }

  // Additional pine branches on the right side
  for (let x = 6; x <= 10; x++) {
    v.set(x, 4, -3, COLORS.wood, "wood");
    for (let dy = -1; dy <= 0; dy++) {
      v.line(x, 4 + dy, -3, x, 4 + dy - 1, -3, COLORS.snow, "matte");
    }
  }

  // Slight color variation on firewood logs using Math.random()
  const rnd = Math.floor(Math.random() * 10) + 5;
  v.set(-2, 0, 0, COLORS.cream, "matte");
}
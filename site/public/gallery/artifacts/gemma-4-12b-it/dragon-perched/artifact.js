function build(v) {
  // --- COLORS ---
  const STONE = "#666666";
  const DARK_STONE = "#444444";
  const MOSS = "#3d6b31";
  const DRAGON_GREEN = "#2d4d2d";
  const DRAGON_PLATE = "#4a4a4a"; // Armored bits
  const FIRE = "#ffaa00";
  const EYE = "#ffef00";

  // --- THE RUINED TOWER ---
  // Main structure: A large crumbling cylinder
  v.cylinder(0, -5, 0, 8, 50, STONE, "matte");
  // Narrower top section
  v.cylinder(0, 35, 0, 6, 15, DARK_STONE, "matte");

  // Break the tower (Adding ruins)
  for (let i = 0; i < 15; i++) {
    let x = Math.floor(Math.random() * 12 - 6);
    let y = 5 + Math.floor(Math.random() * 35);
    let z = Math.floor(Math.random() * 12 - 6);
    v.clear(x, y, z);
  }

  // Archway at the base
  v.box(-2, 0, 6, 2, 6, 8, "clear"); // Clear area
  v.box(-2, 0, 6, 2, 5, 8, "clear");
  // Remainder of the arch
  v.line(-3, 0, 7, 3, 0, 7, STONE, "matte");
  v.line(-3, 1, 3, 1, 7, STONE, "matte");
  v.line(-3, 2, 3, 2, 7, STONE, "matte");
  v.line(-3, 3, 3, 3, 7, STONE, "matte");
  v.line(-3, 4, 3, 4, 7, STONE, "matte");

  // Rubble at the base
  for (let i = 0; i < 30; i++) {
    let x = Math.floor(Math.random() * 14 - 7);
    let z = Math.floor(Math.random() * 14 - 7);
    let y = -2;
    v.box(x, y, z, x + 1, y + 1, z + 1, DARK_STONE, "matte");
  }

  // Vines and Moss
  for (let i = 0; i < 60; i++) {
    let x = Math.floor(Math.random() * 14 - 7);
    let y = Math.floor(Math.random() * 40);
    let z = Math.floor(Math.random() * 14 - 7);
    if (Math.abs(x) < 7 && Math.abs(z) < 7) {
      v.set(x, y, z, MOSS, "matte");
    }
  }

  // --- THE DRAGON ---
  
  // Torso: Segmented armored body
  // Center is roughly at (0, 40, 4)
  v.sphere(0, 42, 4, 4, DRAGON_GREEN, "matte");
  v.sphere(0, 41, 3, 3, DRAGON_GREEN, "matte");
  v.sphere(0, 40, 2, 3, DRAGON_GREEN, "matte");
  
  // Armor plates on torso
  v.box(-2, 43, 4, 2, 45, 4, DRAGON_PLATE, "metal");
  v.box(-2, 41, 3, 2, 43, 3, DRAGON_PLATE, "metal");

  // Spine ridges
  for (let i = 0; i < 5; i++) {
    v.box(-1, 41 + i, 2, 1, 42 + i, 2, DRAGON_GREEN, "matte");
  }

  // The Tail: Coiling around the tower
  for (let i = 0; i < 15; i++) {
    let t = i / 15;
    let tx = Math.sin(t * Math.PI * 2) * 5;
    let tz = Math.cos(t * Math.PI * 2) * 5;
    let ty = 40 - (i * 1.5);
    v.sphere(tx, ty, tz, 1.5, DRAGON_GREEN, "matte");
    if (i % 3 === 0) {
      v.set(tx, ty, tz, DRAGON_GREEN, "matte"); // Ensure solid
    }
  }

  // The Neck and Head
  // Arched neck leading forward and up
  v.sphere(1, 45, 7, 2, DRAGON_GREEN, "matte");
  v.sphere(2, 47, 10, 2, DRAGON_GREEN, "matte");
  v.sphere(3, 49, 13, 2, DRAGON_GREEN, "matte");
  
  // Head
  v.sphere(4, 51, 15, 2.5, DRAGON_GREEN, "matte");
  v.box(3, 50, 16, 5, 52, 17, DRAGON_GREEN, "matte"); // Snout
  
  // Eyes
  v.set(5, 51, 15, EYE, "emissive");
  v.set(5, 51, 14, EYE, "emissive");

  // Fiery Breath
  for (let i = 0; i < 6; i++) {
    let fx = 6 + i * 0.5;
    let fy = 51 + i * 0.2;
    let fz = 16 + i * 0.5;
    v.set(fx, fy, fz, FIRE, "emissive");
  }

  // Wings: Dramatic, asymmetric bat-like wings
  // Left Wing (Large, sweeping back)
  v.hollowBox(-2, 43, 4, -10, 47, 12, DRAGON_GREEN, "matte");
  v.line(-2, 44, 4, -12, 48, 10, DRAGON_GREEN, "matte"); // Rib
  v.line(-2, 44, 4, -14, 46, 8, DRAGON_GREEN, "matte");  // Rib
  v.line(-2, 44, 4, -10, 44, 6, DRAGON_GREEN, "matte");  // Rib
  v.hollowBox(-4, 44, 4, -8, 45, 8, DRAGON_GREEN, "matte");

  // Right Wing (Smaller, tucked)
  v.hollowBox(2, 43, 4, 8, 46, 2, DRAGON_GREEN, "matte");
  v.line(2, 44, 4, 8, 46, 2, DRAGON_GREEN, "matte");

  // Clawed Feet Gripping Tower
  v.box(-2, 39, 3, -3, 40, 3, DRAGON_GREEN, "matte");
  v.box(2, 39, 3, 3, 40, 3, DRAGON_GREEN, "matte");
  v.set(-3, 39, 3, DARK_STONE, "matte"); // "Claw" points
  v.set(3, 39, 3, DARK_STONE, "matte");
};
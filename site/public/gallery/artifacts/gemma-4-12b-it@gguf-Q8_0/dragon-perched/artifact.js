function build(v) {
  // --- COLORS ---
  const stone = "#8e8e8e";
  const moss = "#4b6e3d";
  const dragonSkin = "#3d2b1f";
  const dragonArmor = "#5d5d5d";
  const fire = "#ff8c00";
  const eye = "#ffff00";
  const white = "#ffffff";

  // --- TURRET ---
  // Main body (circular base)
  v.cylinder(0, 0, 0, 8, 45, stone, "matte");

  // Moss and stone variation
  for (let i = 0; i < 800; i++) {
    let x = Math.floor(Math.random() * 16 - 8);
    let y = Math.floor(Math.random() * 45);
    let z = Math.floor(Math.random() * 16 - 8);
    if (Math.sqrt(x * x + z * z) <= 8) {
      let color = Math.random() > 0.85 ? moss : stone;
      v.set(x, y, z, color, "matte");
    }
  }

  // Broken Crenellations (top)
  for (let x = -8; x <= 8; x++) {
    for (let z = -8; z <= 8; z++) {
      if (Math.sqrt(x * x + z * z) <= 8) {
        let h = 45 + (Math.random() > 0.5 ? 2 : 0);
        if (Math.random() > 0.3) {
          v.set(x, h, z, stone, "matte");
          if (Math.random() > 0.7) v.set(x, h + 1, z, stone, "matte");
        }
      }
    }
  }

  // Breach/Doorway
  for (let y = 5; y < 12; y++) {
    v.clear(0, y, 7);
    v.clear(0, y, -7);
    v.clear(1, y, 7);
    v.clear(-1, y, 7);
  }

  // Rubble at base
  for (let i = 0; i < 100; i++) {
    let rx = Math.floor(Math.random() * 20 - 10);
    let rz = Math.floor(Math.random() * 20 - 10);
    let ry = Math.floor(Math.random() * 4) - 1;
    v.set(rx, ry, rz, stone, "matte");
  }

  // Vines
  for (let i = 0; i < 15; i++) {
    let startX = Math.floor(Math.random() * 12 - 6);
    let startZ = Math.floor(Math.random() * 12 - 6);
    for (let y = 0; y < 30; y += 2) {
      let jitterX = Math.floor(Math.random() * 3 - 1);
      let jitterZ = Math.floor(Math.random() * 3 - 1);
      v.set(startX + jitterX, y, startZ + jitterZ, moss, "matte");
    }
  }

  // --- DRAGON ---
  
  // Tail (wrapping around turret)
  for (let i = 0; i < 30; i++) {
    let angle = i * 0.4;
    let radius = 8 + Math.sin(i * 0.2) * 2;
    let tx = Math.floor(Math.cos(angle) * radius);
    let tz = Math.floor(Math.sin(angle) * radius);
    let ty = Math.floor(40 - i * 0.8);
    v.set(tx, ty, tz, dragonSkin, "matte");
    // Spinal plates on tail
    if (i % 3 === 0) v.set(tx, ty + 1, tz, dragonArmor, "metal");
  }

  // Body / Torso
  v.sphere(0, 45, 0, 5, dragonSkin, "matte");
  // Armor plates
  v.box(-2, 46, -2, 2, 48, 2, dragonArmor, "metal");
  v.box(-3, 44, -1, 3, 46, 1, dragonArmor, "metal");

  // Spinal Ridge
  for (let i = 0; i < 10; i++) {
    v.set(Math.floor(Math.random() * 3 - 1), 47 + i % 3, Math.floor(Math.random() * 3 - 1), dragonArmor, "metal");
  }

  // Legs (Gripping the tower)
  // Front Left
  for (let i = 0; i < 6; i++) v.set(-2, 45 - i, 5 + i, dragonSkin, "matte");
  v.set(-2, 39, 9, dragonSkin, "matte"); // Claw
  // Front Right
  for (let i = 0; i < 6; i++) v.set(2, 45 - i, 5 + i, dragonSkin, "matte");
  v.set(2, 39, 9, dragonSkin, "matte"); // Claw
  // Back
  for (let i = 0; i < 5; i++) v.set(-3, 45 - i, -3, dragonSkin, "matte");
  for (let i = 0; i < 5; i++) v.set(3, 45 - i, -3, dragonSkin, "matte");

  // Neck
  for (let i = 0; i < 10; i++) {
    v.set(Math.floor(i * 0.3), 48 + i, Math.floor(i * 0.5), dragonSkin, "matte");
  }

  // Head
  v.sphere(4, 58, 7, 3, dragonSkin, "matte"); // Skull
  v.box(4, 58, 8, 6, 60, 10, dragonSkin, "matte"); // Snout
  v.set(6, 59, 9, dragonSkin, "matte"); // Jaw Tip
  
  // Horns
  v.line(3, 59, 6, 2, 63, 5, dragonArmor, "metal");
  v.line(5, 59, 8, 7, 64, 10, dragonArmor, "metal");

  // Eyes
  v.set(6, 58, 8, eye, "emissive");
  v.set(6, 58, 9, eye, "emissive");

  // Wings (Dramatic Spread)
  // Left Wing
  for (let x = -2; x <= -15; x++) {
    for (let z = 0; z <= 8; z++) {
      let y = 52 + (Math.abs(x) * 0.2) + (z * 0.1);
      if (Math.random() > 0.3) {
        v.set(x, Math.floor(y), Math.floor(z), dragonSkin, "matte");
      }
    }
  }
  // Wing Ribs (Left)
  for (let i = 0; i < 5; i++) {
    v.line(-2, 52, 4, -14, 55, 8, dragonArmor, "metal");
  }

  // Right Wing
  for (let x = 2; x <= 15; x++) {
    for (let z = 0; z <= 8; z++) {
      let y = 52 + (Math.abs(x) * 0.2) + (z * 0.1);
      if (Math.random() > 0.3) {
        v.set(x, Math.floor(y), Math.floor(z), dragonSkin, "matte");
      }
    }
  }
  // Wing Ribs (Right)
  for (let i = 0; i < 5; i++) {
    v.line(2, 52, 4, 14, 55, 8, dragonArmor, "metal");
  }

  // Fiery Breath
  for (let i = 0; i < 8; i++) {
    let fx = 7 + i % 3;
    let fy = 58 + Math.floor(Math.random() * 2);
    let fz = 10 + i;
    v.set(fx, fy, fz, fire, "emissive");
  }
  // Flame burst
  v.sphere(8, 59, 12, 2, fire, "emissive");
}
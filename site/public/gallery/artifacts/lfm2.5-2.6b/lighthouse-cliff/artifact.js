function build(v) {
  const Math = Math;

  // --- Ocean & Sea Foam (y = 0) ---
  // Layered blue/teal glass water surrounding the base
  for (let x = -64; x <= 64; x++) {
    for (let z = -30; z <= 30; z++) {
      v.set(x, 0, z, "#4a90d9", "matte");
    }
  }
  // White sea foam at the shoreline
  for (let x = -64; x <= 64; x++) {
    v.set(x, 0, 0, "#f5e6c8", "matte");
  }

  // --- Rocky Cliff (back, negative x) ---
  // Main base monolith
  for (let x = -64; x <= -20; x++) {
    for (let z = 20; z <= 48; z++) {
      for (let y = 5; y <= 25; y++) {
        v.set(x, y, z, "#5a7d8a", "matte"); // dark basalt stone
      }
    }
  }
  // Taller rocky face cascading down the cliff
  for (let x = -64; x <= -20; x++) {
    for (let z = 48; z <= 56; z++) {
      for (let y = 25; y <= 40; y++) {
        v.set(x, y, z, "#4a2c5a", "matte"); // darker cliff rock
      }
    }
  }

  // --- Lighthouse Tower (center x, z) ---
  const towerX = 8;
  const towerZ = 20;
  const towerBottom = 10;
  const towerHeight = 40;

  // Three horizontal bands = red / white / red stripes
  v.cylinder(towerX, towerBottom, towerZ, 8, 13, "#e94041", "matte"); // red band
  v.cylinder(towerX, towerBottom + 13, towerZ, 8, 13, "#f5e6c8", "matte"); // white band
  v.cylinder(towerX, towerBottom + 26, towerZ, 8, 13, "#e94041", "matte"); // red band

  // Recessed doorway (hollow box cut through the middle)
  const doorY1 = towerBottom + 8;
  const doorY2 = towerBottom + 22;
  v.hollowBox(towerX - 1, doorY1, towerZ - 6, towerX + 2, doorY2, towerZ - 6, "#3e3e3e", "stone");

  // Glass windows on both sides of the tower
  for (let i = 1; i <= 4; i++) {
    for (let y = towerBottom + 3; y <= towerBottom + 14; y++) {
      v.set(towerX - 1 + 2 * i, y, towerZ - 5 - i * 2, "#bdc3c7", "glass");
      v.set(towerX - 1 + 2 * i, y, towerZ - 5 - i * 2, "#ecf0f1", "glass");
    }
  }
  for (let i = 1; i <= 4; i++) {
    for (let y = towerBottom + 5; y <= towerBottom + 20; y++) {
      v.set(towerX + 2 + i * 2, y, towerZ - 5 - i * 2, "#bdc3c7", "glass");
      v.set(towerX + 2 + i * 2, y, towerZ - 5 - i * 2, "#ecf0f1", "glass");
    }
  }

  // Railing gallery near the top of the tower
  const railingY = towerBottom + 38;
  for (let i = 0; i < 4; i++) {
    v.set(towerX + i * 2, railingY, towerZ - 8, towerX + i * 2, railingY, towerZ - 8, "wood", "matte");
  }

  // --- Lantern Room & Beacon ---
  const lanternX = towerX;
  const lanternZ = towerZ + 5;
  const lanternBottom = towerBottom + 39;
  const lanternHeight = 8;

  // Metal lantern cylinder
  v.cylinder(lanternX, lanternBottom, lanternZ, 6, lanternHeight, "#4a90d9", "metal");

  // Bright emissive beacon inside the lantern
  v.sphere(lanternX, lanternBottom + 4, lanternZ, 3, "#ff6b35", "emissive");

  // --- Keeper's Cottage (behind, x = -35) ---
  const cottageX = -35;
  const cottageZ = -12;
  const cottageBottom = towerBottom + 4;
  const cottageHeight = 18;

  // Stone/pitch-rock walls
  for (let x = cottageX - 5; x <= cottageX + 2; x++) {
    for (let z = cottageZ - 3; z <= cottageZ + 4; z++) {
      for (let y = cottageBottom; y <= cottageBottom + cottageHeight - 1; y++) {
        v.set(x, y, z, "#6b5b3e", "matte");
      }
    }
  }

  // Timber-pitched roof
  const roofBottomY = cottageBottom + 6;
  for (let y = roofBottomY; y <= cottageBottom + cottageHeight - 1; y++) {
    for (let x = cottageX - 1; x <= cottageX + 1; x++) {
      // Steep front of roof (deeper)
      for (let z = cottageZ - 2; z <= cottageZ + 4; z++) {
        v.set(x, y, z, "#8b4513", "wood");
      }
      // Flatter rear of roof
      for (let z = cottageZ + 2; z <= cottageZ + 3; z++) {
        v.set(x, y, z, "#a0522d", "wood");
      }
    }
  }

  // Doorway and small window on cottage
  const doorY = cottageBottom;
  for (let i = 0; i < 2; i++) {
    v.set(cottageX - 3 + i, doorY, cottageZ - 4, "wood", "matte");
    v.set(cottageX - 2 + i, doorY, cottageZ - 5, "#ffff99", "glass");
  }

  // --- Jetty at Water's Edge (y = 0) ---
  for (let x = -50; x <= -10; x++) {
    for (let z = 20; z <= 40; z++) {
      v.set(x, 0, z, "#87a468", "matte"); // stone/jetty
    }
  }
}
function build(v) {
  // Colors
  const snow = "#f5f5f5";
  const stone = "#6b6b6b";
  const stoneLight = "#8c8c8c";
  const woodDark = "#5d4037";
  const woodLight = "#d7ccc8";
  const woodFloor = "#5d4037";
  const wallCream = "#f5e6c8";
  const roofDark = "#3e2723";
  const windowWarm = "#ffcc80";
  const doorWarm = "#d7ccc8";
  const treeGreen = "#2e7d32";
  const treeDark = "#1b5e20";
  const smokeLight = "#cfd8dc";
  const smokeDark = "#90a4ae";
  const woodSteps = "#8d6e63";
  const woodRail = "#a1887f";
  const icicle = "#e3f2fd";
  const firewood = "#8d6e63";

  // Ground plane - snowy terrain
  for (let x = -30; x <= 30; x++) {
    for (let z = -40; z <= 30; z++) {
      const noise = Math.random() < 0.3 ? 0 : 1;
      v.set(x, noise ? 0 : 1, z, snow);
    }
  }

  // Stone foundation around chalet
  const foundationSize = 4;
  const foundationCenterX = 0;
  const foundationCenterZ = 5;
  for (let fx = foundationCenterX - foundationSize; fx <= foundationCenterX + foundationSize; fx++) {
    for (let fz = foundationCenterZ - foundationSize; fz <= foundationCenterZ + foundationSize; fz++) {
      if (Math.random() < 0.7) {
        v.set(fx, 0, fz, stone);
      }
      if (Math.random() < 0.5) {
        v.set(fx, 1, fz, stoneLight);
      }
    }
  }

  // Foundation layer (1 voxel thick)
  v.hollowBox(
    foundationCenterX - foundationSize - 1, 0, foundationCenterZ - foundationSize - 1,
    foundationCenterX + foundationSize + 1, 1, foundationCenterZ + foundationSize + 1,
    stone
  );

  // Wooden steps leading up to front
  for (let step = 0; step < 5; step++) {
    const stepZ = foundationCenterZ + 2 + step;
    for (let sx = -2; sx <= 2; sx++) {
      v.set(sx, step, stepZ, woodSteps);
    }
  }

  // Stack of firewood beside entrance
  const firewoodX = foundationCenterX + 4;
  const firewoodZ = foundationCenterZ + 6;
  for (let bx = 0; bx < 3; bx++) {
    for (let by = 0; by < 2; by++) {
      for (let bz = 0; bz < 2; bz++) {
        v.set(firewoodX + bx, by, firewoodZ + bz, firewood);
      }
    }
  }

  // ============================================
  // CHALET STRUCTURE - Ground Floor (y=1 to y=4)
  // ============================================
  const wallHeight1 = 4;
  const buildingWidth = 10;
  const buildingDepth = 12;
  const centerX = foundationCenterX;
  const centerZ = foundationCenterZ;

  // Exterior corners (dark timber)
  v.cylinder(centerX - 5, 1, centerZ - 6, 1, wallHeight1, woodDark);
  v.cylinder(centerX + 5, 1, centerZ - 6, 1, wallHeight1, woodDark);
  v.cylinder(centerX - 5, 1, centerZ + 6, 1, wallHeight1, woodDark);
  v.cylinder(centerX + 5, 1, centerZ + 6, 1, wallHeight1, woodDark);

  // Side corners (timber framing)
  v.cylinder(centerX - 5, 1, centerZ - 2, 1, wallHeight1, woodDark);
  v.cylinder(centerX - 5, 1, centerZ + 2, 1, wallHeight1, woodDark);
  v.cylinder(centerX + 5, 1, centerZ - 2, 1, wallHeight1, woodDark);
  v.cylinder(centerX + 5, 1, centerZ + 2, 1, wallHeight1, woodDark);

  // Front wall (z = -6)
  v.box(-4, 1, -6, 4, wallHeight1, -6, wallCream);
  v.box(-2, 1, -6, 2, wallHeight1, -6, wallCream);

  // Front doorway with emissive glow
  v.set(-1, 1, -7, woodDark); // door frame
  v.set(0, 1, -7, woodDark);
  v.set(1, 1, -7, woodDark);
  v.set(-1, 2, -7, doorWarm);
  v.set(0, 2, -7, doorWarm);
  v.set(1, 2, -7, doorWarm); // door with warm light
  v.set(0, 1, -7, doorWarm);

  // Interior emissive glow behind door
  v.set(-1, 1, -7, windowWarm, "emissive");
  v.set(0, 1, -7, windowWarm, "emissive");
  v.set(1, 1, -7, windowWarm, "emissive");
  v.set(-1, 2, -7, windowWarm, "emissive");
  v.set(0, 2, -7, windowWarm, "emissive");
  v.set(1, 2, -7, windowWarm, "emissive");

  // Front left window (emissive)
  v.set(-3, 2, -7, windowWarm, "emissive");
  v.set(-2, 2, -7, windowWarm, "emissive");
  v.set(-3, 3, -7, windowWarm, "emissive");
  v.set(-2, 3, -7, windowWarm, "emissive");
  // Window frame
  v.set(-4, 2, -6, woodDark);
  v.set(-4, 3, -6, woodDark);

  // Front right window (emissive)
  v.set(2, 2, -7, windowWarm, "emissive");
  v.set(3, 2, -7, windowWarm, "emissive");
  v.set(2, 3, -7, windowWarm, "emissive");
  v.set(3, 3, -7, windowWarm, "emissive");
  // Window frame
  v.set(4, 2, -6, woodDark);
  v.set(4, 3, -6, woodDark);

  // Back wall (z = 6) - simpler
  v.set(-4, 1, 6, wallCream);
  v.set(-3, 1, 6, wallCream);
  v.set(-2, 1, 6, wallCream);
  v.set(-1, 1, 6, wallCream);
  v.set(0, 1, 6, wallCream);
  v.set(1, 1, 6, wallCream);
  v.set(2, 1, 6, wallCream);
  v.set(3, 1, 6, wallCream);
  v.set(4, 1, 6, wallCream);
  for (let x = -4; x <= 4; x++) {
    v.set(x, 2, 6, wallCream);
    v.set(x, 3, 6, wallCream);
  }

  // Left wall (x = -5)
  v.set(-5, 1, -5, wallCream);
  v.set(-5, 1, -4, wallCream);
  v.set(-5, 1, -3, wallCream);
  v.set(-5, 1, -2, wallCream);
  v.set(-5, 1, -1, wallCream);
  v.set(-5, 1, 0, wallCream);
  v.set(-5, 1, 1, wallCream);
  v.set(-5, 1, 2, wallCream);
  v.set(-5, 1, 3, wallCream);
  v.set(-5, 1, 4, wallCream);
  v.set(-5, 1, 5, wallCream);
  for (let z = -5; z <= 5; z++) {
    v.set(-5, 2, z, wallCream);
    v.set(-5, 3, z, wallCream);
  }

  // Right wall (x = 5)
  v.set(5, 1, -5, wallCream);
  v.set(5, 1, -4, wallCream);
  v.set(5, 1, -3, wallCream);
  v.set(5, 1, -2, wallCream);
  v.set(5, 1, -1, wallCream);
  v.set(5, 1, 0, wallCream);
  v.set(5, 1, 1, wallCream);
  v.set(5, 1, 2, wallCream);
  v.set(5, 1, 3, wallCream);
  v.set(5, 1, 4, wallCream);
  v.set(5, 1, 5, wallCream);
  for (let z = -5; z <= 5; z++) {
    v.set(5, 2, z, wallCream);
    v.set(5, 3, z, wallCream);
  }

  // Floor of first story
  v.box(-4, 1, -5, 4, 1, 5, woodFloor);

  // Interior pillars
  v.cylinder(-2, 2, 0, 1, 3, woodDark);
  v.cylinder(2, 2, 0, 1, 3, woodDark);

  // ============================================
  // CHALET STRUCTURE - Second Floor (y=5 to y=8)
  // ============================================
  const wallHeight2 = 8;
  const floorHeight = 5;
  const balconyDepth = 3;

  // Corner posts for second floor extending from first
  v.cylinder(centerX - 5, 5, centerZ - 6, 1, 4, woodDark);
  v.cylinder(centerX + 5, 5, centerZ - 6, 1, 4, woodDark);
  v.cylinder(centerX - 5, 5, centerZ + 6, 1, 4, woodDark);
  v.cylinder(centerX + 5, 5, centerZ + 6, 1, 4, woodDark);

  // Second floor front wall with balcony opening
  v.box(-4, 5, -6, 4, floorHeight, -6, wallCream);

  // Balcony railing
  for (let bx = -4; bx <= 4; bx++) {
    v.set(bx, 13, -6, woodRail); // top rail
    v.set(bx, 12, -6, woodRail); // middle rail
  }
  // Balcony front posts
  v.cylinder(-4, 12, -6, 1, 5, woodDark);
  v.cylinder(4, 12, -6, 1, 5, woodDark);
  v.cylinder(-2, 12, -6, 1, 5, woodDark);
  v.cylinder(2, 12, -6, 1, 5, woodDark);

  // Balcony floor
  v.box(-3, 11, -6, 3, 11, -3, woodFloor);

  // Second floor windows
  v.set(-3, 7, -7, windowWarm, "emissive");
  v.set(-3, 6, -7, windowWarm, "emissive");
  v.set(2, 7, -7, windowWarm, "emissive");
  v.set(2, 6, -7, windowWarm, "emissive");

  // Second floor walls on sides and back
  for (let x = -4; x <= 4; x++) {
    for (let z = -5; z <= 5; z++) {
      if (x === -4 || x === 4) {
        v.set(x, floorHeight, z, wallCream);
        v.set(x, floorHeight + 1, z, wallCream);
        v.set(x, floorHeight + 2, z, wallCream);
      }
    }
  }

  // Floor of second story
  v.box(-4, 5, -5, 4, 5, 5, woodFloor);

  // Interior support
  v.set(0, 5, 0, woodDark);
  v.set(0, 6, 0, woodDark);
  v.set(0, 7, 0, woodDark);
  v.set(0, 8, 0, woodDark);

  // ============================================
  // STEEP PITCHED ROOF (A-Frame Style)
  // ============================================
  const roofBaseHeight = 9;
  const roofPeak = 20;
  const roofOverhang = 3;

  // Left roof slope
  for (let slopeX = -10; slopeX <= 8; slopeX++) {
    const roofX = slopeX;
    const roofY = Math.floor(slopeX * 0.65 + roofBaseHeight);
    for (let z = -8; z <= 8; z++) {
      v.set(roofX, roofY, z, roofDark);
    }
  }

  // Right roof slope
  for (let slopeX = 10; slopeX <= -8; slopeX--) {
    const roofX = slopeX;
    const roofY = Math.floor(-slopeX * 0.65 + 2 * roofBaseHeight - roofPeak + roofY);
    for (let z = -8; z <= 8; z++) {
      v.set(roofX, roofY, z, roofDark);
    }
  }

  // Better roof definition - proper A-frame
  v.clear(-8, 9, 0);
  v.clear(-7, 9, 0);
  v.clear(-6, 9, 0);
  v.clear(-5, 9, 0);
  v.clear(-4, 9, 0);
  v.clear(-3, 9, 0);
  v.clear(-2, 9, 0);
  v.clear(-1, 9, 0);
  v.clear(0, 9, 0);

  // Build proper A-frame roof
  for (let layerY = roofBaseHeight; layerY <= roofPeak; layerY++) {
    const width = Math.floor((roofPeak - layerY) * 1.5);
    for (let rx = -width - 2; rx <= width + 2; rx++) {
      for (let rz = -7; rz <= 7; rz++) {
        // Only place on edges to make ridge
        if (Math.abs(rx) === width + 2 || (layerY === roofPeak && Math.abs(rx) <= 1)) {
          v.set(rx, layerY, rz, roofDark);
        }
      }
    }
  }

  // Snow on roof
  for (let layerY = roofBaseHeight; layerY <= roofPeak; layerY++) {
    const width = Math.floor((roofPeak - layerY) * 1.5);
    for (let rx = -width - 2; rx <= width + 2; rx++) {
      for (let rz = -7; rz <= 7; rz++) {
        if (Math.random() < 0.6 || (layerY > roofPeak - 3 && Math.random() < 0.8)) {
          v.set(rx, layerY + 1, rz, snow);
        }
      }
    }
  }

  // Icicles along eaves
  for (let icicleX = -8; icicleX <= 8; icicleX += 2) {
    const icicleY = Math.floor(icicleX * 0.65 + roofBaseHeight);
    v.line(icicleX, icicleY, -7, icicleX, icicleY + 3, icicle, "glass");
    v.line(icicleX, icicleY, 7, icicleX, icicleY + 3, icicle, "glass");
  }

  // Roof overhang snow
  for (let overX = -10; overX <= 10; overX++) {
    for (let overZ = -9; overZ <= 9; overZ++) {
      const overY = Math.floor(5.5 * Math.abs(overX) + 8);
      if (overY > roofPeak) overY = Math.floor(-5.5 * Math.abs(overX) + roofPeak + 9);
      if (Math.abs(overX) < 12 && Math.random() < 0.7) {
        v.set(overX, overY, overZ, snow);
      }
    }
  }

  // Ridge beam
  v.line(-9, roofPeak, -7, 9, roofPeak, 7, woodDark);
  v.line(-9, roofPeak, -7, -9, roofPeak, 7, woodDark);

  // ============================================
  // CHIMNEY WITH SMOKE
  // ============================================
  const chimneyX = 2;
  const chimneyZ = 3;

  // Chimney base through roof
  for (let cy = 12; cy <= 22; cy++) {
    v.set(chimneyX, cy, chimneyZ, stone);
    v.set(chimneyX + 1, cy, chimneyZ, stone);
    v.set(chimneyX - 1, cy, chimneyZ, stone);
    v.set(chimneyX, cy, chimneyZ + 1, stone);
    v.set(chimneyX, cy, chimneyZ - 1, stone);
    v.set(chimneyX + 1, cy, chimneyZ + 1, stone);
    v.set(chimneyX + 1, cy, chimneyZ - 1, stone);
    v.set(chimneyX - 1, cy, chimneyZ + 1, stone);
    v.set(chimneyX - 1, cy, chimneyZ - 1, stone);
  }

  // Chimney cap
  v.box(chimneyX - 2, 22, chimneyZ - 2, chimneyX + 2, 23, chimneyZ + 2, stoneLight);

  // Smoke trail
  for (let sm = 0; sm < 25; sm++) {
    const smY = 23 + sm;
    const smX = chimneyX + Math.floor(Math.random() * 3) - 1 + (sm % 3 === 0 ? 1 : -1);
    const smZ = chimneyZ + Math.floor(Math.random() * 3) - 1 + (sm % 3 === 1 ? 1 : -1);
    const smColor = Math.random() < 0.7 ? smokeLight : smokeDark;
    if (Math.random() < 0.7) {
      v.set(smX, smY, smZ, smColor);
    }
  }

  // ============================================
  // INDOOR DETAILS
  // ============================================
  // Interior fireplace on back wall
  v.set(0, 1, 5, woodDark); // fireplace surround
  v.set(1, 1, 5, woodDark);
  v.set(-1, 1, 5, woodDark);
  v.set(0, 2, 5, woodDark);
  v.set(0, 3, 5, woodDark);
  // Fire glow
  v.set(0, 1, 6, windowWarm, "emissive");
  v.set(0, 2, 6, windowWarm, "emissive");
  v.set(1, 1, 6, windowWarm, "emissive");
  v.set(-1, 1, 6, windowWarm, "emissive");

  // Interior furniture details
  v.set(-3, 2, -2, woodDark); // chair
  v.set(-3, 3, -2, woodDark);
  v.set(3, 2, -2, woodDark); // chair
  v.set(3, 3, -2, woodDark);

  // Table in center
  v.set(-1, 2, -1, woodDark);
  v.set(0, 2, -1, woodDark);
  v.set(1, 2, -1, woodDark);
  v.set(-1, 2, 0, woodDark);
  v.set(0, 2, 0, woodDark);
  v.set(1, 2, 0, woodDark);
  v.set(-1, 2, 1, woodDark);
  v.set(0, 2, 1, woodDark);
  v.set(1, 2, 1, woodDark);

  // Rug on floor
  for (let rx = -2; rx <= 2; rx++) {
    for (let rz = -2; rz <= 2; rz++) {
      if (Math.random() < 0.6) {
        v.set(rx, 1, rz, "#b71c1c");
      }
    }
  }

  // ============================================
  // PINE TREES WITH SNOW
  // ============================================
  function buildPineTree(px, pz, height) {
    // Trunk
    for (let ty = 1; ty <= Math.floor(height * 0.3); ty++) {
      v.box(px - 1, ty, pz - 1, px + 1, ty, pz + 1, "#8d6e63");
    }

    // Tree layers
    for (let ly = 0; ly < height * 0.7; ly++) {
      const layerY = Math.floor(height * 0.3) + ly + 1;
      const radius = Math.max(1, Math.floor((height - ly) * 0.5));
      for (let tx = -radius; tx <= radius; tx++) {
        for (let tz = -radius; tz <= radius; tz++) {
          if (Math.abs(tx) + Math.abs(tz) <= radius + 1) {
            if (Math.random() < 0.85) {
              v.set(px + tx, layerY, pz + tz, Math.random() < 0.4 ? treeDark : treeGreen);
            }
          }
        }
      }
    }

    // Snow on top of tree
    const topY = Math.floor(height * 1.0);
    v.box(px - 1, topY, pz - 1, px + 2, topY, pz + 2, snow);
    v.set(px, topY + 1, pz, snow);
  }

  // Place trees around chalet
  buildPineTree(-20, -15, 10);  // Front left
  buildPineTree(22, -18, 9);    // Front right
  buildPineTree(-22, 5, 11);    // Back left
  buildPineTree(20, 15, 10);    // Back right
  buildPineTree(-18, -25, 8);   // Far front left
  buildPineTree(18, -28, 9);    // Far front right
  buildPineTree(-25, -5, 7);    // Side left
  buildPineTree(25, 8, 8);      // Side right

  // ============================================
  // ADDITIONAL SNOW DRIFTS AND DETAILS
  // ============================================
  // Snow drifts around chalet base
  for (let dx = -10; dx <= 10; dx++) {
    for (let dz = -10; dz <= 10; dz++) {
      if (Math.abs(dx) > 6 || Math.abs(dz) > 6) {
        if (Math.random() < 0.5) {
          v.set(dx, 0, dz, snow);
          if (Math.random() < 0.6) {
            v.set(dx, 1, dz, snow);
          }
        }
      }
    }
  }

  // Snow on balcony floor
  for (let bx = -3; bx <= 3; bx++) {
    for (let bz = -3; bz <= -3; bz++) {
      if (Math.random() < 0.4) {
        v.set(bx, 11, bz, snow);
      }
    }
  }

  // Stone foundation with snow on top
  for (let fz = foundationCenterZ - foundationSize; fz <= foundationCenterZ + foundationSize; fz++) {
    for (let fx = foundationCenterX - foundationSize; fx <= foundationCenterX + foundationSize; fx++) {
      const snowOnStone = Math.abs(fx - foundationCenterX) + Math.abs(fz - foundationCenterZ) > 4;
      if (snowOnStone && fx !== 0 || Math.abs(fx) <= 3) {
        if (Math.random() < 0.3) {
          v.set(fx, 2, fz, snow);
        }
      }
    }
  }

  // Path through snow to steps
  for (let pz = -5; pz <= foundationCenterZ + 6; pz++) {
    for (let px = -1; px <= 1; px++) {
      const snowHeight = Math.floor(Math.random() * 2);
      for (let sh = 0; sh < snowHeight; sh++) {
        v.set(px, sh, pz, snow);
      }
      if (sh < 2) {
        v.set(px, snowHeight, pz, woodSteps);
      }
    }
  }

  // Lantern on front wall
  v.set(-5, 10, -4, windowWarm, "emissive");
  v.set(-5, 9, -4, woodDark);
  v.set(-5, 11, -4, woodDark);
  v.set(-6, 9, -4, woodDark);
  v.set(-6, 10, -4, woodDark);
  v.set(-6, 11, -4, woodDark);

  // Lantern on right wall
  v.set(6, 10, 2, windowWarm, "emissive");
  v.set(6, 9, 2, woodDark);
  v.set(6, 11, 2, woodDark);

  // More decorative snow patches
  for (let sp = 0; sp < 50; sp++) {
    const spx = Math.floor(Math.random() * 40) - 20;
    const spz = Math.floor(Math.random() * 60) - 25;
    v.set(spx, 0, spz, snow);
    if (Math.random() < 0.7) {
      v.set(spx, 1, spz, snow);
    }
  }
}
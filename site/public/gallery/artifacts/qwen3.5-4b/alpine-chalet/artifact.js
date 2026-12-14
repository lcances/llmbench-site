function build(v) {
  // Constant colors
  const SNAW = "#ffffff";
  const SNAW_SHADOW = "#e8e8ec";
  const SNAW_SHADE = "#e0e0e5";
  const DARK_TIMBER = "#2e1f1a";
  const DARK_TIMBER_2 = "#3d2b22";
  const DARK_STONE = "#4a4440";
  const MEDIUM_STONE = "#5e5e5e";
  const LIGHT_STONE = "#6b6b6b";
  const WOOD_FRAME = "#8b7355";
  const WOOD_WALL = "#c9a87f";
  const WOOD_CEILING = "#d49a68";
  const ENTRANCE_FRAME = "#1a1512";
  const WINDOW_FRAME = "#4a4440";
  const GLASS = "#8fa5c4";
  const LIGHT_WOOD = "#d8c9a8";
  const FIREWOOD_A = "#e54133";
  const FIREWOOD_B = "#c43729";
  const PINE_LEAF = "#3a5c38";
  const PINE_TRUNK = "#5c4235";
  const SMOKE = "#c0bec5";
  const SMOKE_LIGHT = "#e0e0e8";

  // Clear foundation area
  for (let x = -20; x <= 20; x++) {
    for (let z = -35; z <= 35; z++) {
      for (let y = -2; y <= 8; y++) {
        v.clear(x, y, z);
      }
    }
  }

  // SNOWY TERRAIN BASE
  for (let x = -64; x <= 64; x++) {
    for (let z = -30; z <= 150; z++) {
      const snowY = Math.max(0, Math.floor(20 - Math.abs(x - 0) * 0.2 - Math.abs(z - 20) * 0.3));
      v.set(x, 0 - snowY, z, SNAW, "matte");
    }
  }

  // SNOW DEPTH VARIATION
  for (let x = -64; x <= 64; x++) {
    for (let z = -30; z <= 150; z++) {
      if (Math.random() > 0.7 && x % 5 !== 0 && z % 5 !== 0) {
        v.clear(x, -Math.floor(30 - Math.abs(x - 0) * 0.2 - Math.abs(z - 20) * 0.3), z);
        v.clear(x, -Math.floor(40 - Math.abs(x - 0) * 0.2 - Math.abs(z - 20) * 0.3), z);
      } else {
        for (let y = 0 - 2; y <= -2; y++) {
          v.set(x, y, z, SNAW_SHADOW, "matte");
        }
      }
    }
  }

  // STONE FOUNDATION
  const FOUNDATION_START_X = -25;
  const FOUNDATION_END_X = 25;
  const FOUNDATION_Z_START = -45;
  const FOUNDATION_Z_END = 25;

  for (let x = FOUNDATION_START_X; x <= FOUNDATION_END_X; x++) {
    for (let z = FOUNDATION_Z_START; z <= FOUNDATION_Z_END; z++) {
      const yBase = z > 10 ? 1 : (z > 30 ? 2 : -2) + x < 10 ? Math.floor(Math.random() * 2) : 0;
      v.box(x, yBase, z, x + 1, yBase + 2, z + 1, MEDIUM_STONE, "matte");
    }
  }
  v.clear(0, -2, 0); // Smooth doorway cutout

  // STEPPED SIDE WALLS
  v.hollowBox(-45, -2, -40, -15, 3, -25, MEDIUM_STONE, "matte");

  // STEPPED BACK WALL (y = 25 to 30)
  v.hollowBox(-45, 3, 20, -15, 25, 25, MEDIUM_STONE, "matte");

  // BACK WALL TOP
  for (let x = -40; x <= 10; x++) {
    for (let z = 20; z <= 25; z++) {
      v.set(x, 26, z, MEDIUM_STONE, "matte");
    }
  }

  // TWO-STOREY CHALET CONTAINER
  const CHALET_X_START = -15;
  const CHALET_X_END = 15;
  const CHALET_Z_START = 20;
  const CHALET_Z_END = 30;
  const CHALET_Y_START = 8; // Doorway floor
  const CHALET_TOP_Y = 16; // Second floor sill

  // FIRST FLOOR EXTERIOR - WALL FRAME
  v.hollowBox(CHALET_X_START, CHALET_Y_START, CHALET_Z_START, CHALET_X_END, CHALET_TOP_Y, CHALET_Z_END, WOOD_FRAME, "matte");
  
  // FIRST FLOOR INTERIOR WALLS - Stone fill
  for (let y = CHALET_Y_START + 3; y <= CHALET_TOP_Y; y++) {
    for (let z = CHALET_Z_START + 3; z <= CHALET_Z_END - 4; z++) {
      const light = Math.random() > 0.5;
      const wallColor = light ? MEDIUM_STONE : DARK_STONE;
      v.set(CHALET_X_START + 2, y, z, wallColor, "matte");
      v.set(CHALET_X_END - 2, y, z, wallColor, "matte");
    }
  }

  // SECOND FLOOR EXTERIOR - WALL FRAME
  v.hollowBox(CHALET_X_START, CHALET_TOP_Y, CHALET_Z_START, CHALET_X_END, CHALET_TOP_Y + 8, CHALET_Z_END, WOOD_FRAME, "matte");

  // SECOND FLOOR CEILING - wood
  for (let x = CHALET_X_START + 2; x <= CHALET_X_END - 2; x++) {
    for (let z = CHALET_Z_START + 2; z <= CHALET_Z_END - 2; z++) {
      v.set(x, CHALET_TOP_Y + 8, z, WOOD_CEILING, "matte");
    }
  }

  // SECOND FLOOR INTERIOR - floor
  for (let x = CHALET_X_START + 2; x <= CHALET_X_END - 2; x++) {
    for (let z = CHALET_Z_START + 2; z <= CHALET_Z_END - 2; z++) {
      v.set(x, CHALET_TOP_Y + 1, z, LIGHT_WOOD, "matte");
    }
  }

  // ENTRANCE DOOR - FRONT OF BUILDING
  for (let x = -4; x <= 4; x++) {
    for (let y = CHALET_Y_START + 3; y <= CHALET_Y_START + 6; y++) {
      v.set(x, y, CHALET_Z_END, WOOD_FRAME, "matte");
      v.set(x + 1, y, CHALET_Z_END + 1, WOOD_FRAME, "matte");
      v.set(x - 1, y, CHALET_Z_END + 1, WOOD_FRAME, "matte");
    }
  }
  for (let x = 0; x <= 4; x++) {
    v.set(x, CHALET_Y_START + 6, CHALET_Z_END + 1, SNAW, "matte");
  }
  for (let y = CHALET_Y_START + 3; y <= CHALET_Y_START + 6; y++) {
    const frameTop = CHALET_Y_START + 3;
    const frameBottom = CHALET_Y_START + 6;
    for (let x = -2; x <= 2; x++) {
      if (x === 0 && y !== frameTop && y !== frameBottom && !chantedDoor) {
        v.set(x, y, CHALET_Z_END + 1, WOOD_FRAME, "matte");
      } else {
        v.set(x, y, CHALET_Z_END + 1, LIGHT_WOOD, "matte");
      }
      if (y === frameTop || y === frameBottom) {
        v.set(x, y, CHALET_Z_END, WOOD_FRAME, "matte");
      }
    }
  }
  // Emissive doorway glow
  for (let x = 0; x <= 4; x++) {
    v.set(x, CHALET_Y_START + 6, CHALET_Z_END + 2, GLASS_EMISSIVE, "emissive");
  }

  // WINDOWS - FRONT FACADE
  for (let w = 7; w <= 10; w++) {
    const yPos = CHALET_Y_START + 8 + Math.floor(Math.random() * 2);
    for (let y = yPos; y < yPos + 6; y++) {
      v.set(-w, y, CHALET_Z_END + 1, GLASS, "emissive");
      v.set(w - 1, y, CHALET_Z_END + 2, GLASS, "emissive");
    }
  }
  // WINDOW GRIDS
  for (let w = 0; w <= 3; w++) {
    for (let y = CHALET_Y_START + 8; y <= CHALET_Y_START + 13; y++) {
      if (w < 2 && Math.floor(-w / 2) === 2 && w % 2 === 0) {
        v.set(w + 2, y, CHALET_Z_END + 1, WOOD_FRAME, "matte");
      }
    }
  }

  // BALCONY RAILING - FRONT FACING (+z)
  v.box(-6, 13, 28, -3, 14, 30, WOOD_FRAME, "matte");
  for (let x = -6; x <= 6; x++) {
    for (let z = 25; z <= 29; z++) {
      v.set(x, 13, z, WOOD_FRAME, "matte");
    }
  }
  // Balcony floor
  for (let x = -6; x <= 6; x++) {
    v.set(x, 12, 28, WOOD_WALL, "matte");
    v.set(x, 12, 29, WOOD_WALL, "matte");
  }

  // STEEPS ROOF - A FRAME
  const ROOF_START_X = -15;
  const ROOF_END_X = 15;
  // Left slope
  for (let z = 15; z <= 20; z++) {
    for (let x = ROOF_START_X; x <= x + 10; x++) {
      const roofY = z + Math.abs(x - 0) * 2;
      v.box(x, roofY, z, x + 1, roofY + 2, z + 1, DARK_STONE, "matte");
    }
  }

  // Right side roof
  for (let z = 15; z <= 20; z++) {
    for (let x = ROOF_START_X + 10; x <= ROOF_END_X; x++) {
      const roofY = z + Math.abs(x - 0) * 2;
      v.box(x, roofY, z, x + 1, roofY + 2, z + 1, DARK_STONE, "matte");
    }
  }

  // ROOF PEAK (y = 35 to 40)
  for (let x = -15; x <= 15; x++) {
    const peakY = 38 + Math.abs(x) * 0.2;
    for (let y = 36; y <= 40; y++) {
      const dist = Math.hypot(x - 0, y - 38);
      if (dist < 1) {
        v.set(x, y, 18, SNAW, "matte");
      }
    }
  }

  // ROOF OVERHANG
  v.box(-17, 28, 20, 17, 32, 21, DARK_STONE, "matte");

  // DRIFTEST SNOW ON ROOF
  for (let x = -10; x <= 10; x++) {
    for (let z = 20; z <= 21; z++) {
      const roofY = 38 + Math.abs(x) * 0.2;
      for (let roofYi = Math.floor(roofY); roofYi < roofY + 2; roofYi++) {
        const snowV = Math.random();
        if (snowV > 0.4 && Math.abs(x) > 4) {
          v.set(x, roofYi, z, SNAW, "matte");
        }
      }
    }
  }

  // CHIMNEY - RIGHT SIDE
  v.box(10, 16, 21, 11, 38, 22, DARK_STONE, "matte");
  v.hollowBox(10, 18, 21, 11, 34, 22, SMOKE_GLOW, "emissive");
  for (let x = 9; x <= 12; x++) {
    for (let y = 38; y <= 45; y++) {
      v.set(x, y, 21, MEDIUM_STONE, "matte");
    }
  }

  // SMOKE TRAIL CURVING UPWARD
  const smokeY = 42;
  for (let y = 43; y <= 50; y++) {
    for (let zy = -40 + Math.random() * 5 + Math.abs(y - 44); zy <= -22 + Math.random() * 8 + Math.abs(y - 44); zy++) {
      const smokeChunkSize = Math.random() > 0.5 ? 1 : 2;
      for (let sx = -smokeChunkSize; sx <= smokeChunkSize; sx++) {
        if (Math.random() > 0.4) {
          v.set(11 + sx, y, 21 + zy, y > 46 ? SMOKE_LIGHT : SMOKE, "matte");
        }
      }
    }
  }

  // SNOW-DUSTED PINE TREE GROUP 1 - LEFT SIDE (back of scene)
  const TREE_Z = -25;
  for (let treeX = -60; treeX <= -20; treeX += 35) {
    // TRUNK
    for (let ty = 10; ty <= 20; ty++) {
      v.set(treeX, ty, TREE_Z, PINE_TRUNK, "matte");
    }

    // CANOPY - irregular branches
    for (let cy = 21; cy <= 45; cy++) {
      const radius = 4 + (cy - 22) * 0.1 + Math.random() * 2;
      for (let cx = Math.floor(radius - 2); cx <= Math.ceil(radius); cx++) {
        for (let cz = -2; cz <= 2; cz++) {
          if (cx * cx + cz * cz <= radius * radius) {
            const varColor = Math.random() > 0.3 ? PINE_LEAF : "#2a3e2d";
            v.set(treeX + cx, cy, TREE_Z + cz, varColor, "matte");
          }
        }
      }
    }
  }

  // PINE TREE GROUP 2 - FRONT (near facade)
  const TREE_Z_FRONT = 5;
  for (let treeX = 35; treeX <= 80; treeX += 30) {
    // TRUNK
    for (let ty = 8; ty <= 18; ty++) {
      v.set(treeX, ty, TREE_Z_FRONT, PINE_TRUNK, "matte");
    }

    // CANOPY
    for (let cy = 19; cy <= 42; cy++) {
      const radius = 4 + (cy - 20) * 0.09 + Math.random() * 2;
      for (let cx = Math.floor(radius - 2); cx <= Math.ceil(radius); cx++) {
        for (let cz = -2; cz <= 2; cz++) {
          if (cx * cx + cz * cz <= radius * radius) {
            const varColor = Math.random() > 0.2 ? PINE_LEAF : "#2b3d2e";
            v.set(treeX + cx, cy, TREE_Z_FRONT + cz, varColor, "matte");
          }
        }
      }
    }
  }

  // FIREWOOD STACK - LEFT SIDE (y = 0 to 12 above foundation)
  const woodX = -22;
  const woodZ = 45;
  for (let y = 15; y <= 19; y++) {
    for (let w = 2; w <= 4; w++) {
      const woodColor = Math.random() > 0.3 ? FIREWOOD_A : FIREWOOD_B;
      for (let z = -1; z <= 1; z++) {
        v.set(woodX + z, y, woodZ, woodColor, "matte");
      }
    }
  }

  // ICE ICICLES along eaves - upper roof edge
  for (let x = -15; x <= 15; x++) {
    const iciclePos = 34 + Math.random() > 0.5 ? -1 : 1;
    const length = 4 + Math.floor(Math.random() * 6);
    for (let i = 0; i < length; i++) {
      if (Math.random() > 0.4) {
        v.set(x, iciclePos - i, 18, SNAW, "matte");
      }
    }
  }
}
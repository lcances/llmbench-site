function build(v) {
  // === CONSTANTS ===
  const CW = 20;       // chalet width (x)
  const CD = 28;       // chalet depth (z)
  const CH = 2;        // foundation height
  const FH = 8;        // first floor height
  const SH = 8;        // second floor height
  const RH = 20;       // roof height from top of second floor
  const PEAK_Y = CH + FH + SH + RH; // y=30 peak
  const HALF_W = CW >> 1;
  const HALF_D = CD >> 1;

  // Colors
  const SNOW = "#f0f2f8";
  const SNOW_DIRT = "#e4e8f0";
  const STONE = "#8a8a8a";
  const STONE_DARK = "#6b6b6b";
  const STONE_LIGHT = "#a0a0a0";
  const TIMBER = "#5c4033";
  const TIMBER_DARK = "#3e2a1f";
  const WOOD_WALL = "#d4b896";
  const WOOD_DARK = "#b8956a";
  const CREAM = "#f5e6c8";
  const ROOF_SHINGLE = "#4a3728";
  const ROOF_DARK = "#36291d";
  const WOOD_STEP = "#c4a67a";
  const WOOD_STEP_DARK = "#a88b62";
  const FIREWOOD = "#7a5c3a";
  const FIREWOOD_DARK = "#5a3e22";
  const DOOR = "#6b4423";
  const WINDOW_GLOW = "#ffcc44";
  const WINDOW_FRAME = "#4a3728";
  const IRON = "#555555";
  const BRANCH = "#4a3728";
  const LEAVES = "#2d5a27";
  const LEAVES_DARK = "#1e4a1a";
  const SMOKE = "#c8ccd4";

  // === HELPER ===
  function placeBox(x0, y0, z0, x1, y1, z1, color, mat) {
    v.box(x0, y0, z0, x1, y1, z1, color, mat);
  }

  // === 1. SNOWY TERRAIN ===
  // Base snow ground plane with undulation
  for (let x = -32; x <= 32; x++) {
    for (let z = -32; z <= 32; z++) {
      const dist = Math.sqrt(x * x + z * z);
      const h = 1 + Math.floor((Math.sin(x * 0.3) * Math.cos(z * 0.25) * 0.8));
      const noise = (Math.random() * 0.4) | 0;
      const yBase = Math.max(0, h + noise - 1);
      placeBox(
        x, yBase, z,
        x, yBase, z,
        (h > 0) ? SNOW_LIGHT : SNOW,
        "matte"
      );
      // Fill below with stone/dirt
      if (yBase > 0) {
        placeBox(x, 0, z, x, yBase - 1, z, STONE, "matte");
      }
    }
  }

  // Flat area around chalet
  placeBox(-CHW_HALF || -14, 1, -CD_HALF || -16, 14, 1, 16, SNOW_DIRT, "matte");

  // === 2. STONE FOUNDATION (stepped) ===
  const FW = HALF_W + 2;
  const FD = HALF_D + 2;
  // First step tier (larger)
  placeBox(-FW, 0, -FD, FW, CH - 1, FD, STONE_DARK, "matte");
  placeBox(-FW + 1, 0, -FD + 1, FW - 1, CH - 2, FD - 1, STONE, "matte");
  placeBox(-FW + 2, 0, -FD + 2, FW - 2, CH - 3, FD - 2, STONE_LIGHT, "matte");

  // Second tier for chalet base
  placeBox(-HALF_W - 1, CH - 1, -HALF_D - 1, HALF_W + 1, CH + 1, HALF_D + 1, STONE_DARK, "matte");

  // === 3. WOODEN STEPS (front, +z side) ===
  const numSteps = 4;
  for (let i = 0; i < numSteps; i++) {
    const stepY = i;
    const stepZ = HALF_D + 1 + i;
    placeBox(-4, stepY, stepZ, 4, stepY, stepZ + 1,
      (i % 2 === 0) ? WOOD_STEP : WOOD_STEP_DARK, "matte");
  }

  // === 4. FIREWOOD STACK (beside entrance, left side) ===
  const fwX = -HALF_W - 4;
  const fwZ = 1;
  for (let row = 0; row < 5; row++) {
    placeBox(fwX + row * 2, row % 2, fwZ - 1, fwX + row * 2, row % 2, fwZ + 1,
      (row % 3 === 0) ? FIREWOOD_DARK : FIREWOOD, "matte");
  }
  // Cross logs
  for (let col = 0; col < 3; col++) {
    placeBox(fwX + col * 2, 4, fwZ - 1, fwX + col * 2, 4, fwZ + 1, FIREWOOD_DARK, "matte");
  }

  // === 5. WALLS - First Floor ===
  const fFloorY = CH;
  const sFloorY = fFloorY + FH;

  // Floor slab
  placeBox(-HALF_W, CH, -HALF_D, HALF_W, CH, HALF_D, STONE, "matte");

  // Front wall (+z side) with door opening
  for (let x = -HALF_W; x <= HALF_W; x++) {
    for (let y = fFloorY; y < sFloorY; y++) {
      // Skip door area
      if (x >= -1 && x <= 1 && y >= CH && y <= CH + 4 && z === HALF_D) continue;
      // Timber framing at corners and intervals
      const isFrame = (x % 4 === 0) || Math.abs(x) === HALF_W;
      const isCorner = (Math.abs(x) === HALF_W);
      if (isCorner || (x % 4 === 0)) {
        placeBox(x, y, HALF_D, x, y, HALF_D, TIMBER, "matte");
      } else {
        placeBox(x, y, HALF_D, x, y, HALF_D, WOOD_WALL, "matte");
      }
    }
  }

  // Back wall (-z side)
  for (let x = -HALF_W; x <= HALF_W; x++) {
    for (let y = fFloorY; y < sFloorY; y++) {
      const isFrame = (x % 4 === 0) || Math.abs(x) === HALF_W;
      if (isFrame) {
        placeBox(x, y, -HALF_D, x, y, -HALF_D, TIMBER, "matte");
      } else {
        placeBox(x, y, -HALF_D, x, y, -HALF_D, WOOD_WALL, "matte");
      }
    }
  }

  // Left wall (-x side)
  for (let z = -HALF_D; z <= HALF_D; z++) {
    for (let y = fFloorY; y < sFloorY; y++) {
      const isFrame = (z % 4 === 0) || Math.abs(z) === HALF_D;
      if (isFrame) {
        placeBox(-HALF_W, y, z, -HALF_W, y, z, TIMBER, "matte");
      } else {
        placeBox(-HALF_W, y, z, -HALF_W, y, z, CREAM, "matte");
      }
    }
  }

  // Right wall (+x side)
  for (let z = -HALF_D; z <= HALF_D; z++) {
    for (let y = fFloorY; y < sFloorY; y++) {
      const isFrame = (z % 4 === 0) || Math.abs(z) === HALF_D;
      if (isFrame) {
        placeBox(HALF_W, y, z, HALF_W, y, z, TIMBER, "matte");
      } else {
        placeBox(HALF_W, y, z, HALF_W, y, z, CREAM, "matte");
      }
    }
  }

  // === 6. FIRST FLOOR WINDOWS ===
  // Front windows
  const winY1 = CH + 2;
  const winY2 = CH + 5;
  // Left window
  placeBox(-6, winY1, HALF_D, -4, winY2, HALF_D, WINDOW_GLOW, "emissive");
  placeBox(-6, winY1, HALF_D, -4, winY2, HALF_D, WINDOW_FRAME, "matte");
  placeBox(-5, winY1, HALF_D, -5, winY2, HALF_D, WINDOW_FRAME, "matte");
  placeBox(-6, (winY1 + winY2) >> 1, HALF_D, -4, (winY1 + winY2) >> 1, HALF_D, WINDOW_FRAME, "matte");
  // Right window
  placeBox(4, winY1, HALF_D, 6, winY2, HALF_D, WINDOW_GLOW, "emissive");
  placeBox(5, winY1, HALF_D, 5, winY2, HALF_D, WINDOW_FRAME, "matte");
  placeBox(4, (winY1 + winY2) >> 1, HALF_D, 6, (winY1 + winY2) >> 1, WINDOW_FRAME, "matte");

  // === 7. DOORWAY ===
  placeBox(-1, CH, HALF_D, 1, CH + 4, HALF_D, DOOR, "matte");
  placeBox(-1, CH, HALF_D + 1, 1, CH + 4, HALF_D + 1, WINDOW_GLOW, "emissive");
  // Door frame
  placeBox(-2, CH, HALF_D, -2, CH + 4, HALF_D, TIMBER, "matte");
  placeBox(2, CH, HALF_D, 2, CH + 4, HALF_D, TIMBER, "matte");
  placeBox(-1, CH + 4, HALF_D, 1, CH + 4, HALF_D, TIMBER, "matte");

  // === 8. SECOND FLOOR WALLS ===
  const secFloorY = sFloorY;
  const roofBaseY = secFloorY + SH;

  for (let x = -HALF_W; x <= HALF_W; x++) {
    for (let y = secFloorY; y < roofBaseY; y++) {
      // Front wall with window openings
      if ((x >= -5 && x <= -3) || (x >= 3 && x <= 5)) {
        // Windows - skip infill, add frame
        if (x % 5 === 0 || y % 4 === 0) {
          placeBox(x, y, HALF_D, x, y, HALF_D, WINDOW_FRAME, "matte");
        } else {
          placeBox(x, y, HALF_D, x, y, HALF_D, WINDOW_GLOW, "emissive");
        }
      } else if (x % 4 === 0 || Math.abs(x) === HALF_W) {
        placeBox(x, y, HALF_D, x, y, HALF_D, TIMBER, "matte");
      } else {
        placeBox(x, y, HALF_D, x, y, HALF_D, CREAM, "matte");
      }
    }
  }

  // Back wall second floor
  for (let x = -HALF_W; x <= HALF_W; x++) {
    for (let y = secFloorY; y < roofBaseY; y++) {
      const isFrame = (x % 4 === 0) || Math.abs(x) === HALF_W;
      if (isFrame) {
        placeBox(x, y, -HALF_D, x, y, -HALF_D, TIMBER, "matte");
      } else {
        placeBox(x, y, -HALF_D, x, y, -HALF_D, WOOD_WALL, "matte");
      }
    }
  }

  // Left wall second floor
  for (let z = -HALF_D; z <= HALF_D; z++) {
    for (let y = secFloorY; y < roofBaseY; y++) {
      const isFrame = (z % 4 === 0) || Math.abs(z) === HALF_D;
      if (isFrame) {
        placeBox(-HALF_W, y, z, -HALF_W, y, z, TIMBER, "matte");
      } else {
        placeBox(-HALF_W, y, z, -HALF_W, y, z, CREAM, "matte");
      }
    }
  }

  // Right wall second floor
  for (let z = -HALF_D; z <= HALF_D; z++) {
    for (let y = secFloorY; y < roofBaseY; y++) {
      const isFrame = (z % 4 === 0) || Math.abs(z) === HALF_D;
      if (isFrame) {
        placeBox(HALF_W, y, z, HALF_W, y, z, TIMBER, "matte");
      } else {
        placeBox(HALF_W, y, z, HALF_W, y, z, WOOD_WALL, "matte");
      }
    }
  }

  // === 9. BALCONY (front facade, upper floor) ===
  const balconyY = sFloorY;
  const balconyZ = HALF_D + 2;
  // Floor
  placeBox(-HALF_W + 2, balconyY, balconyZ, HALF_W - 2, balconyY, balconyZ + 3, WOOD_DARK, "matte");
  // Railing front
  for (let x = -HALF_W + 2; x <= HALF_W - 2; x += 2) {
    placeBox(x, balconyY + 1, balconyZ + 3, x, balconyY + 1, balconyZ, TIMBER, "matte");
    placeBox(x, balconyY + 2, balconyZ + 3, x, balconyY + 2, balconyZ + 3, TIMBER, "matte");
  }
  // Railing top
  placeBox(-HALF_W + 2, balconyY + 2, balconyZ + 3, HALF_W - 2, balconyY + 2, balconyZ + 3, TIMBER, "matte");
  // Railing sides
  for (let y = balconyY; y <= balconyY + 2; y += 2) {
    placeBox(-HALF_W + 2, y, balconyZ + 3, -HALF_W + 2, y, balconyZ, TIMBER, "matte");
    placeBox(HALF_W - 2, y, balconyZ, HALF_W - 2, y, balconyZ + 3, TIMBER, "matte");
  }

  // === 10. ROOF - Steep A-frame ===
  for (let z = -HALF_D - 4; z <= HALF_D + 4; z++) {
    for (let x = -HALF_W - 4; x <= HALF_W + 4; x++) {
      const absX = Math.abs(x);
      const absZ = Math.abs(z);
      const maxHalfW = HALF_W + 4;
      const maxHalfD = HALF_D + 4;

      // Calculate roof y from peak (A-frame along x-axis, ridge along z)
      const distFromCenter = absX / maxHalfW;
      const roofHeight = roofBaseY + Math.floor((1 - distFromCenter) * RH);
      const minRoofY = roofBaseY + Math.floor((1 - distFromCenter) * RH) - 1;

      if (z > -HALF_D - 1 && z < HALF_D + 1 && absX <= HALF_W + 2) {
        // Main roof surface
        for (let y = Math.min(roofHeight, roofBaseY + RH - 2); y <= roofHeight + 1; y++) {
          const isEdge = (y === roofHeight) || (y === roofHeight - 1 && Math.random() > 0.5);
          const color = (y === roofHeight) ? SNOW : ROOF_SHINGLE;
          placeBox(x, y, z, x, y, z,
            (isEdge && y === roofHeight) ? SNOW : (Math.random() > 0.7 ? ROOF_DARK : ROOF_SHINGLE),
            "matte");
        }
        // Snow blanket on top
        placeBox(x, roofHeight, z, x, roofHeight, z, SNOW, "matte");
        if (Math.random() > 0.6) {
          placeBox(x, roofHeight + 1, z, x, roofHeight + 1, z, SNOW_DIRT, "matte");
        }
      }
    }
  }

  // Ridge beam
  placeBox(-HALF_W - 2, roofBaseY + RH - 2, -HALF_D - 1, HALF_W + 2, roofBaseY + RH - 2, HALF_D + 1, TIMBER_DARK, "matte");

  // === 11. ICICLES along eaves ===
  for (let x = -HALF_W - 3; x <= HALF_W + 3; x += 2 + Math.floor(Math.random() * 2)) {
    const roofBottomY = roofBaseY + Math.floor((1 - (Math.abs(x) / (HALF_W + 4))) * RH);
    const numIcicles = 2 + Math.floor(Math.random() * 4);
    for (let i = 0; i < numIcicles; i++) {
      placeBox(x, roofBottomY - 1 - i, HALF_D + 3, x, roofBottomY - 1 - i, HALF_D + 3, "#d8e8f4", "glass");
    }
  }
  for (let x = -HALF_W - 3; x <= HALF_W + 3; x += 2 + Math.floor(Math.random() * 2)) {
    const roofBottomY = roofBaseY + Math.floor((1 - (Math.abs(x) / (HALF_W + 4))) * RH);
    const numIcicles = 2 + Math.floor(Math.random() * 4);
    for (let i = 0; i < numIcicles; i++) {
      placeBox(x, roofBottomY - 1 - i, -HALF_D - 4, x, roofBottomY - 1 - i, -HALF_D - 4, "#d8e8f4", "glass");
    }
  }
  // Side icicles
  for (let z = -HALF_D - 1; z <= HALF_D + 1; z += 3) {
    const roofSideY = roofBaseY + Math.floor((1 - (Math.abs(z) / (HALF_D + 4))) * RH * 0.1) + 1;
    for (let i = 0; i < 3; i++) {
      placeBox(HALF_W + 4, roofSideY + i * 2, z, HALF_W + 4, roofSideY + i * 2, z, "#d8e8f4", "glass");
      placeBox(-HALF_W - 4, roofSideY + i * 2, z, -HALF_W - 4, roofSideY + i * 2, z, "#d8e8f4", "glass");
    }
  }

  // === 12. CHIMNEY ===
  const chimX = Math.floor(HALF_W / 2);
  const chimZ = -Math.floor(HALF_D / 3);
  const chimBottom = secFloorY + 1;
  const chimTop = roofBaseY + Math.floor(RH * 0.6) + 5;

  // Chimney shaft
  placeBox(chimX - 1, chimBottom, chimZ - 1, chimX + 1, chimTop, chimZ + 1, STONE, "matte");
  placeBox(chimX, chimBottom, chimZ, chimX, chimTop, chimZ, STONE_LIGHT, "matte");
  // Chimney cap
  placeBox(chimX - 2, chimTop, chimZ - 2, chimX + 2, chimTop, chimZ + 2, STONE_DARK, "matte");
  placeBox(chimX - 1, chimTop + 1, chimZ - 1, chimX + 1, chimTop + 1, chimZ + 1, STONE, "matte");

  // === 13. SMOKE ===
  const smokeBaseY = chimTop + 2;
  for (let i = 0; i < 25; i++) {
    const offsetY = smokeBaseY + i;
    const offsetX = Math.sin(i * 0.5) * (1 + i * 0.15);
    const offsetZ = Math.cos(i * 0.7) * (0.5 + i * 0.1);
    const sz = 1 + Math.floor(i / 8);
    const alpha = Math.max(0, 1 - i / 25);
    const smokeColor = alpha > 0.5 ? SMOKE : SNOW_DIRT;
    if (Math.random() > (i / 30)) {
      placeBox(
        chimX + Math.floor(offsetX),
        offsetY,
        chimZ + Math.floor(offsetZ),
        chimX + Math.floor(offsetX),
        offsetY + 1,
        chimZ + Math.floor(offsetZ),
        smokeColor, "matte"
      );
    }
  }

  // === 14. SNOW-DUSTED PINES ===
  function placePine(px, pz, height, baseY) {
    // Trunk
    placeBox(px, baseY, pz, px, baseY + 3, pz, BRANCH, "matte");

    // Cone layers
    for (let y = baseY + 3; y < baseY + height; y++) {
      const distFromTop = baseY + height - y;
      const radius = Math.max(1, Math.floor(distFromTop / 2));
      for (let dx = -radius; dx <= radius; dx++) {
        for (let dz = -radius; dz <= radius; dz++) {
          if (Math.abs(dx) + Math.abs(dz) <= radius + 1) {
            const isSnow = (y >= baseY + height - 2 && Math.random() > 0.3);
            const isLeaf = (Math.random() > 0.3);
            if (isLeaf) {
              placeBox(px + dx, y, pz + dz, px + dx, y, pz + dz,
                isSnow ? SNOW : ((Math.abs(dx) + Math.abs(dz) < radius) ? LEAVES : LEAVES_DARK),
                "matte");
            }
          }
        }
      }
    }

    // Snow on top
    const topY = baseY + height;
    placeBox(px, topY, pz, px, topY, pz, SNOW, "matte");
    placeBox(px - 1, topY - 1, pz, px + 1, topY - 1, pz + 1, SNOW, "matte");
  }

  // Place trees flanking the chalet
  const treePositions = [
    [-20, -14, 14],
    [-18, 14, 12],
    [20, -12, 14],
    [18, 16, 11],
    [-22, 0, 13],
    [22, -2, 12],
    [-16, -18, 11],
    [16, 18, 13],
    [-24, 10, 10],
    [24, -10, 11],
  ];

  for (const [tx, tz, th] of treePositions) {
    placePine(tx, tz, th, 1);
  }

  // === 15. ADDITIONAL DETAILS ===
  // Stone pathway to steps
  for (let z = HALF_D + 5; z <= HALF_D + 12; z++) {
    for (let x = -3; x <= 3; x++) {
      if (Math.random() > 0.3) {
        placeBox(x, 1, z, x, 1, z, STONE_LIGHT, "matte");
      }
    }
  }

  // Window sills
  placeBox(-7, CH + 1, HALF_D + 1, -3, CH + 1, HALF_D + 1, TIMBER, "matte");
  placeBox(3, CH + 1, HALF_D + 1, 7, CH + 1, HALF_D + 1, TIMBER, "matte");
  // Second floor window sills
  placeBox(-7, secFloorY + 1, HALF_D + 1, -3, secFloorY + 1, HALF_D + 1, TIMBER, "matte");
  placeBox(3, secFloorY + 1, HALF_D + 1, 7, secFloorY + 1, HALF_D + 1, TIMBER, "matte");

  // Corner stone decoration
  for (let c = 0; c < 4; c++) {
    const cx = (c < 2) ? ((c === 0) ? -HALF_W : HALF_W) : 0;
    const cz = (c < 2) ? ((c === 0) ? -HALF_D : HALF_D) : 0;
    if (cx === 0 && cz === 0) continue;
    for (let y = CH; y < roofBaseY; y++) {
      placeBox(cx, y, cz, cx, y, cz, STONE, "matte");
    }
  }

  // Gable end triangles (decorative)
  for (let z = -1; z <= 1; z++) {
    const gableY = secFloorY;
    for (let dy = 0; dy < 5; dy++) {
      const w = 3 - dy;
      placeBox(-w, gableY + dy, HALF_D, w, gableY + dy, HALF_D, TIMBER, "matte");
      placeBox(-w, gableY + dy, -HALF_D, w, gableY + dy, -HALF_D, TIMBER, "matte");
    }
  }
}
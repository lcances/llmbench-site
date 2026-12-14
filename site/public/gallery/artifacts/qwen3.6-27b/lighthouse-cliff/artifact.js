function build(v) {
  const R = () => Math.random();

  // Color helpers
  const rockColor = () => {
    const r = R();
    if (r < 0.35) return "#4a4a4a";
    if (r < 0.6) return "#5c5a56";
    if (r < 0.8) return "#3e3e3e";
    if (r < 0.92) return "#6b6b63";
    return "#2e2e2e";
  };
  const darkRock = () => {
    const r = R();
    if (r < 0.4) return "#333333";
    if (r < 0.7) return "#404040";
    return "#3a3a3a";
  };
  const grassColor = () => {
    const r = R();
    if (r < 0.4) return "#3a7d32";
    if (r < 0.7) return "#4a8c3f";
    if (r < 0.88) return "#5d9b4e";
    return "#2d6b28";
  };
  const sandColor = () => {
    const r = R();
    if (r < 0.5) return "#c2a87a";
    if (r < 0.8) return "#d4b88c";
    return "#b99a6e";
  };
  const waterColor = () => {
    const r = R();
    if (r < 0.3) return "#1a6e8a";
    if (r < 0.55) return "#1e7a9a";
    if (r < 0.78) return "#2388a8";
    if (r < 0.92) return "#1a7090";
    return "#2890b0";
  };
  const deepWaterColor = () => {
    const r = R();
    if (r < 0.5) return "#0e4a6a";
    return "#135578";
  };

  // == OCEAN ==
  // Water plane at y=0 to y=2
  for (let x = -64; x <= 64; x++) {
    for (let z = -60; z <= 64; z++) {
      v.set(x, 0, z, waterColor(), "glass");
      if (R() < 0.6) v.set(x, 1, z, deepWaterColor(), "glass");
      // Deeper water patches
      if (R() < 0.25) v.set(x, 2, z, "#0b3d56", "glass");
    }
  }

  // == ROCKY CLIFF ==
  // Main cliff mass - asymmetric shape rising from water
  // Cliff extends from roughly x=-18 to 18, z=-14 to 18
  // Highest point around (0,3) where lighthouse sits

  // Base cliff body
  for (let x = -18; x <= 18; x++) {
    for (let z = -14; z <= 18; z++) {
      // Organic height function
      let dx = x - 0;
      let dz = z - 2;
      let dist = Math.sqrt(dx * dx + dz * dz);

      // Height depends on distance from center - plateau in middle
      let height;
      if (dist < 7) {
        // Lighthouse plateau - relatively flat
        height = 16 + Math.floor(R() * 2);
      } else if (dist < 14) {
        // Main steep face
        height = 16 - (dist - 7) * 1.1 + Math.floor(R() * 2);
        height = Math.max(6, height);
      } else if (dist < 22) {
        // Lower outcroppings
        height = 9 - (dist - 14) * 0.5 + Math.floor(R() * 2);
        height = Math.max(2, height);
      } else {
        continue; // No cliff here
      }

      // Fill from y=0 to height
      for (let y = 0; y < height; y++) {
        let col;
        if (y < 2) {
          // Water line area - darker, wet looking
          col = darkRock();
        } else if (y > height - 3) {
          // Top area - some moss/lighter stone
          col = rockColor();
        } else {
          col = rockColor();
        }
        v.set(x, y, z, col, "matte");
      }
    }
  }

  // Extra craggy outcroppings on cliff face
  for (let i = 0; i < 12; i++) {
    let bx = Math.floor(R() * 32) - 16;
    let bz = Math.floor(R() * 32) - 12;
    let by = Math.floor(R() * 6) + 2;
    let bw = Math.floor(R() * 3) + 1;
    let bh = Math.floor(R() * 4) + 1;
    let bdepth = Math.floor(R() * 3) + 1;
    v.box(bx, by, bz, bx + bw, by + bh, bz + bdepth, darkRock(), "matte");
  }

  // Cliff edge details - jagged drops on the front face
  for (let x = -16; x <= 16; x++) {
    for (let z = 10; z <= 16; z++) {
      let dx = x - 0;
      let dz = z - 2;
      let dist = Math.sqrt(dx * dx + dz * dz);
      if (dist > 7) {
        // Carve some irregular drops
        if (R() < 0.3 && z > 12) {
          for (let y = 8; y < 14; y++) {
            v.clear(x, y, z);
          }
        }
      }
    }
  }

  // Sand/shore patches at water's edge on cliff
  for (let x = -10; x <= 14; x++) {
    for (let z = 13; z <= 17; z++) {
      if (R() < 0.4) {
        v.set(x, 0, z, sandColor(), "matte");
      }
    }
  }

  // == GRASS ON CLIFF TOP ==
  for (let x = -8; x <= 8; x++) {
    for (let z = -5; z <= 8; z++) {
      let dx = x;
      let dz = z - 2;
      if (Math.sqrt(dx * dx + dz * dz) < 7) {
        if (R() < 0.65) {
          v.set(x, 16, z, grassColor(), "matte");
          // Occasional tall grass blade
          if (R() < 0.15) {
            v.set(x, 17, z, "#5aad4e", "matte");
          }
        }
      }
    }
  }

  // Wildflowers on cliff
  for (let i = 0; i < 30; i++) {
    let fx = Math.floor(R() * 14) - 7;
    let fz = Math.floor(R() * 13) - 4;
    let fcol = R() < 0.5 ? "#e8d86a" : (R() < 0.5 ? "#f0a0b0" : "#c890e0");
    v.set(fx, 16, fz, fcol, "matte");
  }

  // == LIGHTHOUSE TOWER ==
  // Located at center of cliff plateau: (0, 16, 2)
  const LH_CX = 0;
  const LH_CZ = 2;
  const LH_BASE_Y = 17;
  const LH_RADIUS = 4;
  const LH_HEIGHT = 22;

  // Build tower with red/white stripes
  for (let y = 0; y < LH_HEIGHT; y++) {
    let worldY = LH_BASE_Y + y;
    // Alternate color every 3 voxels for stripes
    let stripeCycle = Math.floor(y / 3);
    let isRed = stripeCycle % 2 === 0;
    let stripeColor = isRed ? "#c42020" : "#f0ece4";

    // Tower tapers slightly toward top
    let r = y < LH_HEIGHT - 4 ? LH_RADIUS : (LH_HEIGHT - y) < 4 ? LH_RADIUS : LH_RADIUS;
    // Slight taper at top
    if (y > 17) r = 3;

    for (let x = -r; x <= r; x++) {
      for (let z = -r; z <= r; z++) {
        let d = Math.sqrt(x * x + z * z);
        if (d <= r) {
          // Color variation for texture
          let c = stripeColor;
          if (R() < 0.05) {
            c = isRed ? "#b01818" : (isRed ? "#c42020" : "#e0dcd4");
          }
          v.set(LH_CX + x, worldY, LH_CZ + z, c, "matte");
        }
      }
    }
  }

  // == DOORWAY (recessed) ==
  // Door at front of lighthouse, at z=+radius
  for (let dy = 0; dy < 4; dy++) {
    v.clear(LH_CX, LH_BASE_Y + dy, LH_CZ + LH_RADIUS);
    v.clear(LH_CX + 1, LH_BASE_Y + dy, LH_CZ + LH_RADIUS);
  }
  // Door frame
  v.set(LH_CX - 1, LH_BASE_Y, LH_CZ + LH_RADIUS, "#5a3e28", "matte");
  v.set(LH_CX + 2, LH_BASE_Y, LH_CZ + LH_RADIUS, "#5a3e28", "matte");
  v.set(LH_CX - 1, LH_BASE_Y + 4, LH_CZ + LH_RADIUS, "#5a3e28", "matte");
  v.set(LH_CX, LH_BASE_Y + 4, LH_CZ + LH_RADIUS, "#5a3e28", "matte");
  v.set(LH_CX + 1, LH_BASE_Y + 4, LH_CZ + LH_RADIUS, "#5a3e28", "matte");
  v.set(LH_CX + 2, LH_BASE_Y + 4, LH_CZ + LH_RADIUS, "#5a3e28", "matte");
  // Door
  v.set(LH_CX, LH_BASE_Y, LH_CZ + LH_RADIUS - 1, "#5a3e28", "matte");
  v.set(LH_CX + 1, LH_BASE_Y, LH_CZ + LH_RADIUS - 1, "#5a3e28", "matte");
  v.set(LH_CX, LH_BASE_Y + 3, LH_CZ + LH_RADIUS - 1, "#5a3e28", "matte");
  v.set(LH_CX + 1, LH_BASE_Y + 3, LH_CZ + LH_RADIUS - 1, "#5a3e28", "matte");
  // Door handle
  v.set(LH_CX + 1, LH_BASE_Y + 2, LH_CZ + LH_RADIUS, "#c0a040", "metal");

  // == SMALL WINDOWS IN TOWER ==
  const windowYs = [20, 24, 28];
  const windowAngles = [0, Math.PI, Math.PI / 2, -Math.PI / 2];
  for (let wi = 0; wi < windowYs.length; wi++) {
    for (let ai = 0; ai < 4; ai++) {
      let wx = Math.round(LH_CX + Math.round(Math.cos(windowAngles[ai]) * LH_RADIUS));
      let wz = Math.round(LH_CZ + Math.round(Math.sin(windowAngles[ai]) * LH_RADIUS));
      let wy = windowYs[wi];
      if (wy < LH_BASE_Y + LH_HEIGHT) {
        v.set(wx, wy, wz, "#a0d0e8", "glass");
        // Window sill
        let dirX = Math.cos(windowAngles[ai]);
        let dirZ = Math.sin(windowAngles[ai]);
        v.set(wx - Math.round(dirX), wy - 1, wz - Math.round(dirZ), "#8a8a88", "matte");
      }
    }
  }

  // == OBSERVATION GALLERY ==
  const galleryY = LH_BASE_Y + LH_HEIGHT; // y = 39
  // Gallery floor ring
  for (let x = -5; x <= 5; x++) {
    for (let z = -5; z <= 5; z++) {
      let d = Math.sqrt(x * x + z * z);
      if (d >= 4.5 && d <= 5.5) {
        v.set(LH_CX + x, galleryY, LH_CZ + z, "#8a7a5a", "matte");
      }
    }
  }

  // Gallery roof/overhang (dark iron)
  for (let x = -6; x <= 6; x++) {
    for (let z = -6; z <= 6; z++) {
      let d = Math.sqrt(x * x + z * z);
      if (d >= 4.5 && d <= 6.5) {
        v.set(LH_CX + x, galleryY + 1, LH_CZ + z, "#3a3a3a", "metal");
      }
    }
  }

  // Railing
  for (let a = 0; a < 360; a += 36) {
    let rad = a * Math.PI / 180;
    let rx = Math.round(Math.cos(rad) * 5);
    let rz = Math.round(Math.sin(rad) * 5);
    // Vertical posts
    v.set(LH_CX + rx, galleryY + 2, LH_CZ + rz, "#5a5a5a", "metal");
    // Horizontal rail
    v.set(LH_CX + rx, galleryY + 3, LH_CZ + rz, "#6a6a6a", "metal");
  }

  // Support beams under gallery
  for (let a = 0; a < 360; a += 45) {
    let rad = a * Math.PI / 180;
    let rx = Math.round(Math.cos(rad) * 5);
    let rz = Math.round(Math.sin(rad) * 5);
    let ix = Math.round(Math.cos(rad) * 4);
    let iz = Math.round(Math.sin(rad) * 4);
    v.set(LH_CX + rx, galleryY, LH_CZ + rz, "#4a4a4a", "matte");
    // Cross support
    v.set(LH_CX + Math.round((rx + ix) / 2), galleryY + 1, LH_CZ + Math.round((rz + iz) / 2), "#5a5a5a", "matte");
  }

  // == LANTERN ROOM ==
  const lanternY = galleryY + 2; // y = 41
  const lanternH = 5;

  // Glass lantern housing
  for (let x = -3; x <= 3; x++) {
    for (let z = -3; z <= 3; z++) {
      let d = Math.sqrt(x * x + z * z);
      if (d <= 3.5) {
        // Glass walls
        if (d >= 2.5) {
          for (let y = 0; y < lanternH; y++) {
            v.set(LH_CX + x, lanternY + y, LH_CZ + z, "#b0dde8", "glass");
          }
        }
        // Floor inside lantern
        if (d < 2.5) {
          v.set(LH_CX + x, lanternY, LH_CZ + z, "#7a7a7a", "metal");
        }
      }
    }
  }

  // Lantern room interior floor (metal grate)
  for (let x = -2; x <= 2; x++) {
    for (let z = -2; z <= 2; z++) {
      v.set(LH_CX + x, lanternY + lanternH - 1, LH_CZ + z, "#666666", "metal");
    }
  }

  // == BEACON (emissive core) ==
  const beaconY = lanternY + 2;
  // Main beam
  for (let dy = -1; dy <= 3; dy++) {
    v.set(LH_CX, beaconY + dy, LH_CZ, "#fff2cc", "emissive");
  }
  // Light rays extending outward
  for (let a = 0; a < 360; a += 45) {
    let rad = a * Math.PI / 180;
    for (let r = 1; r <= 6; r++) {
      let lx = Math.round(LH_CX + Math.cos(rad) * r);
      let lz = Math.round(LH_CZ + Math.sin(rad) * r);
      let brightness = R() < 0.6 ? "#fff8e0" : "#ffe080";
      v.set(lx, beaconY, lz, brightness, "emissive");
      if (r <= 4 && R() < 0.6) {
        v.set(lx, beaconY + 1, lz, brightness, "emissive");
        v.set(lx, beaconY - 1, lz, brightness, "emissive");
      }
    }
  }
  // Vertical beacon glow
  for (let dy = 0; dy <= 2; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        if (dx !== 0 || dz !== 0) {
          v.set(LH_CX + dx, beaconY + dy, LH_CZ + dz, "#ffd860", "emissive");
        }
      }
    }
  }

  // == METAL CAP (Lantern Roof) ==
  // Dome/pitch cap over lantern
  let capY = lanternY + lanternH; // y = 46
  // Base ring
  for (let a = 0; a < 360; a += 30) {
    let rad = a * Math.PI / 180;
    let cx = Math.round(LH_CX + Math.cos(rad) * 3.5);
    let cz = Math.round(LH_CZ + Math.sin(rad) * 3.5);
    v.set(cx, capY, cz, "#2a2a2a", "metal");
  }
  // Dome
  v.sphere(LH_CX, capY + 2, LH_CZ, 3, "#3a3a3a", "metal");
  // Peak point
  v.set(LH_CX, capY + 6, LH_CZ, "#222222", "metal");
  v.set(LH_CX, capY + 7, LH_CZ, "#222222", "metal");
  // Lightning rod
  v.set(LH_CX, capY + 8, LH_CZ, "#4a4a4a", "metal");
  v.set(LH_CX, capY + 9, LH_CZ, "#5a5a5a", "metal");

  // == STAIRCASE (spiral hint on one side) ==
  // External access staircase along one face
  let stairA = 0;
  for (let sy = LH_BASE_Y; sy < LH_BASE_Y + 4; sy++) {
    // Small steps leading up to door from cliff top
    let sx = LH_CX + LH_RADIUS + 1 - Math.min(sy - LH_BASE_Y, 4);
    if (sx >= -18 && sx <= 18) {
      v.set(sx, sy, LH_CZ, "#6a6a63", "matte");
    }
  }

  // == KEEPER'S COTTAGE ==
  // Positioned to the left of the lighthouse on the cliff plateau
  const CO_X = -13;
  const CO_Z = 3;
  const CO_Y = 16;
  const CW = 7; // width (x)
  const CD = 6; // depth (z)
  const CH = 5; // height

  // Stone walls
  for (let x = 0; x < CW; x++) {
    for (let z = 0; z < CD; z++) {
      for (let y = 0; y < CH; y++) {
        if (x === 0 || x === CW - 1 || z === 0 || z === CD - 1) {
          // Outer walls - stone
          let wc = rockColor();
          if (y === 0) wc = darkRock();
          v.set(CO_X + x, CO_Y + y, CO_Z + z, wc, "matte");
        } else {
          // Interior - only first level
          if (y === 0) {
            v.set(CO_X + x, CO_Y + y, CO_Z + z, "#7a6a50", "matte"); // wooden floor
          }
        }
      }
    }
  }

  // Interior second level (loft)
  for (let x = 1; x < CW - 1; x++) {
    for (let z = 1; z < CD - 1; z++) {
      if (R() < 0.8) {
        v.set(CO_X + x, CO_Y + 3, CO_Z + z, "#8a7a55", "matte");
      }
    }
  }

  // == COTTAGE PITCHED ROOF ==
  const roofStartY = CO_Y + CH; // y = 21
  for (let layer = 0; layer <= 4; layer++) {
    let rx = layer;
    let rw = CW + 1 - layer * 2;
    let ry = roofStartY + layer;
    // Roof spans over z direction with peak along center
    for (let rz = -1; rz <= CD; rz++) {
      // Two sides of roof sloping up to center ridge
      let ridgeZ = CO_Z + CD / 2;
      // Simple pitched roof
      for (let x = 0; x < rw; x++) {
        let wx = CO_X + rx + x;
        v.set(wx, ry, CO_Z - 1, "#8b4513", "matte"); // left edge
        v.set(wx, ry, CO_Z + CD, "#8b4513", "matte"); // right edge
      }
      // Ridge beam
      if (layer < 3) {
        for (let x = 0; x < rw; x++) {
          let wx = CO_X + rx + x;
          v.set(wx, ry, Math.round(CO_Z + CD / 2), "#6b3a0e", "matte");
        }
      }
    }
  }

  // Better pitched roof approach - triangular from each side
  // Remove previous and redo properly
  // Front-facing roof slope
  for (let layer = 0; layer <= 3; layer++) {
    for (let x = 0; x < CW + 1 - layer; x++) {
      let roofColor = R() < 0.7 ? "#7a3a12" : (R() < 0.5 ? "#8a4a20" : "#6a2e0c");
      // Left slope
      v.set(CO_X + layer + x - 1, roofStartY + layer, CO_Z, "#8b4513", "matte");
      // Right slope
      v.set(CO_X + layer + x - 1, roofStartY + layer, CO_Z + CD + 1, "#8b4513", "matte");
    }
  }

  // Roof ridge
  for (let x = 0; x < CW - 5; x++) {
    v.set(CO_X + 2 + x, roofStartY + 3, CO_Z + 2, "#6a2e0c", "matte");
    v.set(CO_X + 2 + x, roofStartY + 3, CO_Z + 3, "#6a2e0c", "matte");
    v.set(CO_X + 2 + x, roofStartY + 4, CO_Z + 2, "#6a2e0c", "matte");
    v.set(CO_X + 2 + x, roofStartY + 4, CO_Z + 3, "#6a2e0c", "matte");
  }

  // == COTTAGE DOOR ==
  v.set(CO_X + 3, CO_Y, CO_Z + CD - 1, "#4a3020", "matte");
  v.set(CO_X + 4, CO_Y, CO_Z + CD - 1, "#4a3020", "matte");
  v.set(CO_X + 3, CO_Y + 1, CO_Z + CD - 1, "#4a3020", "matte");
  v.set(CO_X + 4, CO_Y + 1, CO_Z + CD - 1, "#4a3020", "matte");
  // Door frame
  v.set(CO_X + 2, CO_Y, CO_Z + CD - 1, "#5a3e28", "matte");
  v.set(CO_X + 5, CO_Y, CO_Z + CD - 1, "#5a3e28", "matte");
  v.set(CO_X + 3, CO_Y + 2, CO_Z + CD - 1, "#5a3e28", "matte");
  v.set(CO_X + 4, CO_Y + 2, CO_Z + CD - 1, "#5a3e28", "matte");
  v.set(CO_X + 2, CO_Y + 1, CO_Z + CD - 1, "#5a3e28", "matte");
  v.set(CO_X + 5, CO_Y + 1, CO_Z + CD - 1, "#5a3e28", "matte");

  // == COTTAGE WINDOW (lit, warm) ==
  let cwX = CO_X + 1;
  let cwY = CO_Y + 2;
  let cwZ = CO_Z + CD - 1;
  v.set(cwX, cwY, cwZ, "#ffe080", "emissive");
  v.set(cwX + 1, cwY, cwZ, "#ffd860", "emissive");
  v.set(cwX, cwY, cwZ - 1, "#ffe080", "emissive");
  v.set(cwX + 1, cwY, cwZ - 1, "#ffd860", "emissive");
  // Window frame
  v.set(cwX - 1, cwY, cwZ, "#5a3e28", "matte");
  v.set(cwX + 2, cwY, cwZ, "#5a3e28", "matte");
  v.set(cwX, cwY + 1, cwZ, "#5a3e28", "matte");
  v.set(cwX + 1, cwY + 1, cwZ, "#5a3e28", "matte");

  // Side window
  v.set(CO_X + CW, CO_Y + 2, CO_Z + 2, "#a0d0e8", "glass");
  v.set(CO_X + CW, CO_Y + 2, CO_Z + 3, "#a0d0e8", "glass");

  // == COTTAGE CHIMNEY ==
  for (let y = 0; y < 5; y++) {
    v.set(CO_X - 1, CO_Y + CH + y, CO_Z + 1, "#5a5048", "matte");
    v.set(CO_X + CW + 1, CO_Y + CH + y, CO_Z + 1, "#5a5048", "matte");
  }
  // Smoke wisps
  v.set(CO_X - 1, CO_Y + CH + 5, CO_Z + 1, "#c0c0c0", "matte");
  v.set(CO_X, CO_Y + CH + 6, CO_Z + 1, "#b0b0b0", "matte");
  v.set(CO_X, CO_Y + CH + 7, CO_Z + 2, "#a8a8a8", "matte");
  v.set(CO_X + 1, CO_Y + CH + 8, CO_Z + 2, "#a0a0a0", "matte");

  // == BOATHOUSE / SHED near water ==
  const BB_X = -6;
  const BB_Z = 14;
  const BB_Y = 2;
  v.box(BB_X, BB_Y, BB_Z, BB_X + 3, BB_Y + 3, BB_Z + 2, "#6a5a40", "matte");
  v.box(BB_X, BB_Y + 3, BB_Z + 1, BB_X + 3, BB_Y + 3, BB_Z + 1, "#7a4a20", "matte");
  v.box(BB_X, BB_Y + 3, BB_Z, BB_X + 3, BB_Y + 4, BB_Z, "#7a4a20", "matte");
  v.box(BB_X, BB_Y + 3, BB_Z + 2, BB_X + 3, BB_Y + 4, BB_Z + 2, "#7a4a20", "matte");
  v.box(BB_X, BB_Y + 4, BB_Z, BB_X + 3, BB_Y + 4, BB_Z + 2, "#6a3a10", "matte");

  // == JETTY / WOODEN DOCK ==
  // Goes from cliff base out into the water along +z
  const JETTY_START_Z = 18;
  const JETTY_END_Z = 32;
  const JETTY_X = 5;

  // Dock posts (vertical pilings)
  for (let z = JETTY_START_Z; z <= JETTY_END_Z; z += 3) {
    // Left post
    for (let y = -2; y <= 2; y++) {
      v.set(JETTY_X - 1, y, z, "#5a4030", "matte");
    }
    // Right post
    for (let y = -2; y <= 2; y++) {
      v.set(JETTY_X + 4, y, z, "#5a4030", "matte");
    }
  }

  // Dock planks
  for (let z = JETTY_START_Z - 2; z <= JETTY_END_Z + 1; z++) {
    for (let x = JETTY_X - 1; x <= JETTY_X + 4; x++) {
      let plankColor = R() < 0.7 ? "#7a5a3a" : (R() < 0.5 ? "#8a6a4a" : "#6a4a30");
      if (R() < 0.85) {
        v.set(x, 2, z, plankColor, "matte");
      }
    }
  }

  // Dock crossbeams
  for (let z = JETTY_START_Z; z <= JETTY_END_Z; z += 3) {
    for (let x = JETTY_X - 1; x <= JETTY_X + 4; x++) {
      v.set(x, 1, z, "#6a4a30", "matte");
    }
  }

  // Dock railings
  for (let z = JETTY_START_Z - 1; z <= JETTY_END_Z; z++) {
    // Left rail
    if (R() < 0.8) {
      v.set(JETTY_X - 2, 3, z, "#6a5040", "matte");
      if (R() < 0.3) {
        v.set(JETTY_X - 2, 4, z, "#6a5040", "matte");
      }
    }
    // Right rail
    if (R() < 0.8) {
      v.set(JETTY_X + 5, 3, z, "#6a5040", "matte");
      if (R() < 0.3) {
        v.set(JETTY_X + 5, 4, z, "#6a5040", "matte");
      }
    }
  }

  // Mooring post at end of dock
  v.set(JETTY_X + 2, 3, JETTY_END_Z + 1, "#5a4030", "matte");
  v.set(JETTY_X + 2, 4, JETTY_END_Z + 1, "#5a4030", "matte");
  v.set(JETTY_X + 2, 5, JETTY_END_Z + 1, "#5a4030", "matte");
  // Ring
  v.set(JETTY_X + 1, 5, JETTY_END_Z + 1, "#888888", "metal");
  v.set(JETTY_X + 3, 5, JETTY_END_Z + 1, "#888888", "metal");
  v.set(JETTY_X + 2, 6, JETTY_END_Z + 1, "#888888", "metal");

  // == SMALL BOAT tied to dock ==
  const BOAT_X = JETTY_X - 5;
  const BOAT_Z = JETTY_END_Z;
  for (let dz = -2; dz <= 4; dz++) {
    for (let dx = -2; dx <= 2; dx++) {
      let dist = Math.abs(dx) + Math.abs(dz - 1);
      if (dist < 5 && R() < 0.8) {
        let boatCol = R() < 0.7 ? "#4a6a8a" : "#3a5a7a";
        v.set(BOAT_X + dx, 1, BOAT_Z + dz, boatCol, "matte");
        // Boat gunwale
        if (Math.abs(dx) === 2 && R() < 0.5) {
          v.set(BOAT_X + dx, 2, BOAT_Z + dz, "#5a3a20", "matte");
        }
      }
    }
  }

  // == SEA FOM / WHITE CAP ==
  // Foam against the cliff face and scattered on water
  for (let x = -20; x <= 20; x++) {
    for (let z = -15; z <= 20; z++) {
      let dx = x;
      let dz = z - 2;
      let dist = Math.sqrt(dx * dx + dz * dz);
      // Foam near cliff edges
      if (dist >= 6 && dist <= 10 && R() < 0.3) {
        v.set(x, 2, z, "#f0f0f0", "matte");
      }
      if (dist >= 12 && dist <= 16 && R() < 0.2) {
        v.set(x, 1, z, "#e8e8e8", "matte");
      }
      // Scattered foam patches
      if (dist > 18 && R() < 0.04) {
        for (let f = 0; f < 3; f++) {
          v.set(x + (Math.floor(R() * 3) - 1), 2, z + (Math.floor(R() * 3) - 1), "#e0e0e0", "matte");
        }
      }
    }
  }

  // Foam specifically around jetty posts
  for (let z = JETTY_START_Z - 2; z <= JETTY_END_Z + 3; z++) {
    for (let x = JETTY_X - 4; x <= JETTY_X + 7; x++) {
      if (R() < 0.15) {
        v.set(x, 2, z, "#f0f0f0", "matte");
      }
    }
  }

  // == PATH from cottage to lighthouse ==
  for (let t = 0; t <= 10; t++) {
    let px = Math.round(-13 + t * 1.3);
    let pz = 3 + Math.floor(Math.sin(t * 0.4) * 2);
    v.set(px, 16, pz, "#8a7a60", "matte");
    v.set(px + (R() < 0.5 ? 1 : -1), 16, pz, "#9a8a70", "matte");
  }

  // == ROCK FORMATIONS in water ==
  // Small rock islands offshore
  const rockIslands = [
    { x: -22, z: 20 },
    { x: 20, z: -8 },
    { x: -15, z: -10 },
    { x: 18, z: 22 },
    { x: -25, z: 5 },
  ];
  for (let ri of rockIslands) {
    let rh = Math.floor(R() * 4) + 2;
    for (let y = 0; y < rh; y++) {
      let rw = rh - y;
      for (let dx = -rw; dx <= rw; dx++) {
        for (let dz = -rw; dz <= rw; dz++) {
          if (dx * dx + dz * dz <= rw * rw + R() && R() < 0.75) {
            v.set(ri.x + dx, y, ri.z + dz, darkRock(), "matte");
          }
        }
      }
      // Seabirds on rocks
      if (y === rh - 1 && R() < 0.3) {
        v.set(ri.x + Math.floor(R() * 4) - 1, rh, ri.z + Math.floor(R() * 4) - 1, "#f8f8f8", "matte");
        v.set(ri.x + Math.floor(R() * 4), rh + 1, ri.z + Math.floor(R() * 4), "#f8f8f8", "matte");
      }
    }
  }

  // == SEABIRDS in flight (a few scattered) ==
  const birdPositions = [
    { x: 12, y: 35, z: 8 },
    { x: -8, y: 40, z: 15 },
    { x: 20, y: 30, z: -5 },
    { x: -15, y: 38, z: 18 },
    { x: 5, y: 45, z: 25 },
  ];
  for (let bp of birdPositions) {
    v.set(bp.x, bp.y, bp.z, "#202020", "matte");
    v.set(bp.x + 1, bp.y, bp.z + 1, "#202020", "matte");
    v.set(bp.x - 1, bp.y, bp.z - 1, "#202020", "matte");
  }

  // == LIGHTHOUSE FOUNDATION RING ==
  // Stone ring around lighthouse base
  for (let a = 0; a < 360; a += 15) {
    let rad = a * Math.PI / 180;
    let rx = Math.round(LH_CX + Math.cos(rad) * 6);
    let rz = Math.round(LH_CZ + Math.sin(rad) * 6);
    v.set(rx, LH_BASE_Y, rz, "#7a7a70", "matte");
    v.set(rx, LH_BASE_Y + 1, rz, "#6a6a60", "matte");
  }

  // == FOG LIGHT near dock ==
  const FOG_X = JETTY_X + 6;
  const FOG_Z = JETTY_START_Z;
  for (let y = 0; y < 4; y++) {
    v.set(FOG_X, y, FOG_Z, "#5a4a3a", "matte");
  }
  // Fog light fixture
  v.set(FOG_X, 4, FOG_Z, "#888888", "metal");
  v.set(FOG_X + 1, 4, FOG_Z, "#ffe080", "emissive");
  v.set(FOG_X + 2, 4, FOG_Z, "#ffd860", "emissive");
  let fogZSpread = FOG_Z;
  v.set(FOG_X + 2, 3, fogZSpread, "#ffcc40", "emissive");
  v.set(FOG_X + 2, 5, fogZSpread, "#ffcc40", "emissive");

  // == WATER RIPPLE near cliff ==
  // Subtle wave effects using glass material
  for (let i = 0; i < 60; i++) {
    let rx = Math.floor(R() * 50) - 25;
    let rz = Math.floor(R() * 50) - 5;
    let ry = R() < 0.5 ? 1 : 2;
    if (R() < 0.3) {
      v.set(rx, ry, rz, "#40b0d0", "glass");
    }
  }

}
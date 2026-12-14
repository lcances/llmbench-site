function build(v) {
  const grassTop = "#4a7c23";
  const grassDark = "#3d631a";
  const dirt = "#6b563f";
  const rockLight = "#8a8a8a";
  const rockDark = "#5a5a5a";
  const stone = "#7a7a7a";
  const stoneDark = "#555555";
  const woodDark = "#3d2817";
  const woodLight = "#5c4033";
  const woodFrame = "#2a1a10";
  const canvas = "#f5f5dc";
  const sailFrame = "#4a3a28";
  const cobble = "#7a7a7a";
  const cobbleDark = "#5a5a5a";
  const waterSurface = "#6bb6ef";
  const waterBody = "#4aa3df";
  const foam = "#ffffff";
  const emissive = "#ffcc88";
  const windowGlass = "#aaddff";
  const foliage1 = "#2d5a27";
  const foliage2 = "#3d7a37";
  const foliageLight = "#4da34d";
  const vine = "#3d5c23";
  const berryRed = "#cc3333";

  // Island center
  const icx = 0, icy = 0, icz = 0;
  const islandWidth = 26;
  const islandDepth = 20;

  // === FLOATING ISLAND ===
  // Top layer (grassy surface)
  v.box(icx - islandWidth / 2, icy, icz - islandDepth / 2,
        icx + islandWidth / 2, icy, icz + islandDepth / 2, grassTop);

  // Terraced edges with grass variation
  for (let x = icx - islandWidth / 2; x <= icx + islandWidth / 2; x++) {
    for (let z = icz - islandDepth / 2; z <= icz + islandDepth / 2; z++) {
      const distX = Math.abs(x - icx) / (islandWidth / 2);
      const distZ = Math.abs(z - icz) / (islandDepth / 2);
      const edge = Math.max(distX, distZ);
      if (edge > 0.6 && Math.random() > 0.5) {
        v.set(x, icy, z, grassDark, "matte");
      }
      // Add grassy clumps on edges
      if (edge > 0.85 && Math.random() > 0.6) {
        v.set(x, icy, z, foliage1, "matte");
      }
    }
  }

  // Island body (irregular tapers down and out)
  for (let y = icy - 1; y >= icy - 6; y--) {
    // Each layer gets narrower
    const taper = 6 - y;
    const width = islandWidth - taper * 2;
    const depth = islandDepth - taper * 2;
    const halfW = Math.floor(width / 2);
    const halfD = Math.floor(depth / 2);

    for (let x = icx - halfW; x <= icx + halfW; x++) {
      for (let z = icz - halfD; z <= icz + halfD; z++) {
        // Elliptical cross-section
        const elliptical = Math.pow((x - icx) / halfW, 2) + Math.pow((z - icz) / halfD, 2);
        if (elliptical <= 1.2) {
          // Mix rock and dirt
          if (elliptical > 1.0 && Math.random() > 0.4) {
            v.set(x, y, z, rockDark, "matte");
          } else if (Math.random() > 0.3) {
            v.set(x, y, z, rockLight, "matte");
          } else {
            v.set(x, y, z, dirt, "matte");
          }
        }
      }
    }
  }

  // Outer rocky underside (more irregular, jagged)
  for (let y = icy - 7; y >= icy - 20; y--) {
    // Radius gets irregular with y
    const radiusFactor = 1.5 - (y - icy + 7) / 30;
    const baseRadius = 12 + Math.random() * 4;

    for (let angle = 0; angle < Math.PI * 2; angle += 0.15) {
      const x = Math.floor(icx + Math.cos(angle) * baseRadius * radiusFactor + Math.random() * 2);
      const z = Math.floor(icz + Math.sin(angle) * baseRadius * radiusFactor * 0.7 + Math.random() * 2);

      if (Math.abs(x - icx) < 30 && Math.abs(z - icz) < 30) {
        const matY = Math.random() > 0.3 ? rockLight : rockDark;
        v.set(x, y, z, matY, "matte");
      }
    }
  }

  // === HANGING VINES FROM ROCKY UNDERSIDE ===
  for (let i = 0; i < 25; i++) {
    const baseAngle = (i / 25) * Math.PI * 2;
    const baseRad = 10 + Math.random() * 8;
    const vx = Math.floor(icx + Math.cos(baseAngle) * baseRad);
    const vz = Math.floor(icz + Math.sin(baseAngle) * baseRad * 0.7);
    const vineLen = 4 + Math.floor(Math.random() * 8);
    const yStart = icy - 5 - Math.floor(Math.random() * 8);

    let curY = yStart;
    let curX = vx;
    let curZ = vz;
    for (let vi = 0; vi < vineLen; vi++) {
      curY--;
      curX += Math.floor((Math.random() - 0.5) * 2);
      curZ += Math.floor((Math.random() - 0.5) * 2);
      v.set(curX, curY, curZ, vine, "matte");
      // Add small vines
      if (Math.random() > 0.7 && vi > 3) {
        v.set(curX + Math.floor((Math.random() - 0.5)), curY - 1, curZ + Math.floor((Math.random() - 0.5)), vine, "matte");
      }
      // Berry clusters near bottom
      if (vi > vineLen - 3 + Math.random()) {
        v.set(curX, curY, curZ, berryRed, "matte");
      }
    }
  }

  // === WATERFALL ===
  const waterfallZ = icz + islandDepth / 2 + 1;
  const waterfallX0 = icx - 6;
  const waterfallX1 = icx + 3;

  // Spring and pool on top
  const poolX0 = icx - 5;
  const poolX1 = icx + 4;
  const poolZ0 = icz - 6;
  const poolZ1 = icz + 5;
  v.box(poolX0, icy, poolZ0, poolX1, icy, poolZ1, waterSurface, "glass");

  // Foam at waterfall lip
  for (let x = waterfallX0; x <= waterfallX1; x++) {
    v.set(x, icy, waterfallZ, foam, "matte");
  }

  // Waterfall stream
  for (let y = icy - 1; y >= icy - 18; y--) {
    const spread = 2 + (icy - y) / 6;  // Water widens as it falls
    for (let dx = -Math.floor(spread); dx <= Math.floor(spread); dx++) {
      v.set(x: waterfallX0 + spread + dx, y: y, z: waterfallZ + 1, waterBody, "glass");
      if (Math.random() > 0.85) {
        v.set(waterfallX0 + spread + dx, y, waterfallZ + 2, waterBody, "glass");
      }
    }
  }

  // Pool at bottom
  v.box(waterfallX0 - 3, icy - 19, waterfallZ - 2,
        waterfallX1 + 3, icy - 17, waterfallZ + 6, waterBody, "glass");
  // Foam on bottom pool
  v.box(waterfallX0 - 2, icy - 19, waterfallZ - 1,
        waterfallX1 + 2, icy - 19, waterfallZ + 5, foam, "matte");

  // === WINDMILL TOWER BASE ===
  const towerCX = icx - 8;
  const towerCZ = icz - 6;
  const towerBaseY = icy + 1;
  const towerHeight = 22;

  // Conical tower - stone with timber bands
  for (let y = towerBaseY; y < towerBaseY + towerHeight; y++) {
    const taper = (y - towerBaseY) / towerHeight;
    // Tower gets slightly wider at bottom, narrower at top
    const radius = 9 - taper * 3;
    const center = towerBaseY + radius;
    
    for (let dx = -Math.ceil(radius); dx <= Math.ceil(radius); dx++) {
      for (let dz = -Math.floor(radius * 0.8); dz <= Math.floor(radius * 0.8); dz++) {
        const dist = Math.sqrt(dx * dx + (dz * dz) / 0.64);
        if (dist <= radius) {
          // Hollow tower with walls
          if (dist > radius - 2) {
            // Stone walls
            if (dist % 3 < 1.5) {
              v.set(towerCX + dx, y, towerCZ + dz, stone, "matte");
            } else {
              v.set(towerCX + dx, y, towerCZ + dz, stoneDark, "matte");
            }
            // Cross-brace timbers at certain heights
            if (y % 6 === 0 || (y % 6 === 3 && Math.random() > 0.3)) {
              v.set(towerCX + dx, y, towerCZ + dz, woodFrame, "matte");
            }
          }
        }
      }
    }
  }

  // Windmill doorway (emissive arched entrance)
  const doorY = towerBaseY + 2;
  const doorX = towerCX + Math.ceil((9 - 0.5) * taper - 4) || towerCX + 5;
  for (let dy = doorY; dy < doorY + 5; dy++) {
    for (let dz = towerCZ - 2; dz <= towerCZ + 2; dz++) {
      const archDist = Math.abs(dz - towerCZ);
      if (archDist <= 2) {
        if (dy === doorY + 4 && archDist < 2) {
          // Arched top
          v.set(doorX, dy, dz, stone, "matte");
        } else {
          v.set(doorX, dy, dz, emissive, "emissive");
        }
      }
      // Arch frame
      v.set(doorX, dy, towerCZ + archDist, woodFrame, "matte");
    }
  }

  // Arched windows (emissive warm light)
  const windowY1 = towerBaseY + 8;
  const windowY2 = towerBaseY + 13;
  const windowY3 = towerBaseY + 18;
  for (let wy of [windowY1, windowY2, windowY3]) {
    v.set(doorX - 4, wy, towerCZ - 1, windowGlass, "glass");
    v.set(doorX - 4, wy, towerCZ + 1, windowGlass, "glass");
    v.set(doorX - 4, wy + 1, towerCZ, windowGlass, "glass");
    // Emissive light inside
    v.set(doorX - 4, wy, towerCZ, emissive, "emissive");
    v.set(doorX - 5, wy, towerCZ, emissive, "emissive");
  }

  === === ROOF ===
  const roofBaseY = towerBaseY + towerHeight;
  const roofHeight = 10;
  
  for (let y = roofBaseY; y < roofBaseY + roofHeight; y++) {
    const roofY = y - roofBaseY;
    const radius = 10 - roofY;
    for (let dx = -Math.ceil(radius + 2); dx <= Math.ceil(radius + 2); dx++) {
      for (let dz = -Math.floor((radius + 2) * 0.8); dz <= Math.floor((radius + 2) * 0.8); dz++) {
        const dist = Math.sqrt(dx * dx + (dz * dz) / 0.64);
        if (dist <= radius + 2 && dist > radius - 0.5) {
          // Shingle pattern
          if ((dx + dz) % 2 === 0) {
            v.set(towerCX + dx, y, towerCZ + dz, "#5c4033", "matte");
          } else {
            v.set(towerCX + dx, y, towerCZ + dz, "#4a3528", "matte");
          }
        }
      }
    }
  }

  // === COBBLESTONE PATH ===
  const pathX0 = icx - 2;
  const pathX1 = icx + 2;
  const pathZStart = icz - 18;
  const pathZEnd = icz + 12;
  
  for (let pz = pathZStart; pz < pathZEnd; pz++) {
    for (let px = pathX0 - 1; px <= pathX1 + 1; px++) {
      const pattern = (px + pz) % 3;
      if (pattern === 0) v.set(px, icy, pz, cobble, "matte");
      else if (pattern === 1) v.set(px, icy, pz, cobbleDark, "matte");
      else v.set(px, icy, pz, "#6a6a6a", "matte");
    }
  }

  // === WINDMILL HAIR AND ROTATING MECHANISM ===
  const hubY = towerBaseY + towerHeight - 2;
  const hubZ = towerCX + 8;
  const hubSize = 3;

  // Central hub
  v.box(towerCX - hubSize, hubY - hubSize, hubZ,
        towerCX + hubSize, hubY + hubSize, hubZ + hubSize, woodFrame, "matte");

  // Hub spokes
  for (let angleIdx = 0; angleIdx < 4; angleIdx++) {
    const angle = angleIdx * Math.PI / 2 + Math.PI / 4;
    for (let spokeLen = hubSize; spokeLen < 22; spokeLen++) {
      const sx = Math.floor(towerCX + Math.cos(angle) * spokeLen);
      const sz = Math.floor(hubZ + Math.sin(angle) * spokeLen) - 2;
      const frameY = Math.floor(hubY + Math.sin(angle) * spokeLen);
      v.set(sx, frameY, sz, woodFrame, "matte");
      v.set(sx - 1, frameY, sz - 1, woodFrame, "matte");
      v.set(sx + 1, frameY, sz + 1, woodFrame, "matte");
    }
  }

  // Canvas sails (4 angled sails)
  for (let sailIdx = 0; sailIdx < 4; sailIdx++) {
    const angle = sailIdx * Math.PI / 2 + Math.PI / 4;
    const sailLen = 18;
    const frameDist = 2;  // Frame on both sides
    
    for (let sl = 3; sl < sailLen; sl++) {
      // Two frame rails
      for (let fd = -frameDist; fd <= frameDist; fd++) {
        const sx = Math.floor(towerCX + Math.cos(angle) * sl - Math.sin(angle) * fd);
        const sz = Math.floor(hubZ + Math.sin(angle) * sl + Math.cos(angle) * fd) - 2;
        v.set(sx, hubY, sz, woodFrame, "matte");
      }
      // Canvas cloth between frames
      if (sl > 5) {
        const cx = Math.floor(towerCX + Math.cos(angle) * sl);
        const cz = Math.floor(hubZ + Math.sin(angle) * sl) - 2;
        for (let fd = -1; fd <= 1; fd++) {
          v.set(cx, hubY, cz + fd, canvas, "matte");
        }
      }
    }
  }

  // === STYLIZED TREE ===
  const treeX = icx + 12;
  const treeZ = icz - 8;
  const treeY = icy + 1;

  // Trunk
  for (let ty = 0; ty < 8; ty++) {
    const trunkRad = ty > 4 ? 1 : 2;
    for (let dx = -trunkRad; dx <= trunkRad; dx++) {
      for (let dz = -trunkRad; dz <= trunkRad; dz++) {
        if (Math.sqrt(dx * dx + dz * dz) <= trunkRad) {
          v.set(treeX + dx, treeY + ty, treeZ + dz, "#3d2817", "matte");
        }
      }
    }
  }

  // Tree foliage (stylized layered spheres)
  const foliageYStart = treeY + 5;
  for (let layer = 0; layer < 3; layer++) {
    const fry = foliageYStart + layer * 3;
    const frad = 5 - layer;
    const r2 = 3 - layer * 0.5;
    for (let fdx = -Math.ceil(frad); fdx <= Math.ceil(frad); fdx++) {
      for (let fdy = 0; fdy <= Math.ceil(frad); fdy++) {
        for (let fdz = -Math.ceil(frad); fdz <= Math.ceil(frad); fdz++) {
          const dist2 = fdx * fdx + fdy * fdy + fdz * fdz;
          if (dist2 <= frad * frad && dist2 >= r2 * r2) {
            const mat = layer === 0 ? foliage1 : (layer === 1 ? foliage2 : foliageLight);
            v.set(treeX + fdx, fry + fdy, treeZ + fdz, mat, "matte");
          }
        }
      }
    }
  }

  // === SHRUBS ===
  const shrubOffsets = [
    { x: icx - 10, z: icz - 10 },
    { x: icx + 14, z: icz - 12 },
    { x: icx - 11, z: icz + 12 },
    { x: icx + 8, z: icz + 10 },
    { x: icx, z: icz + 8 }
  ];

  for (const offset of shrubOffsets) {
    const shrubX = offset.x;
    const shrubZ = offset.z;
    // Small irregular shape
    for (let sx = math.floor(shrubX - 2); sx <= math.floor(shrubX + 2); sx++) {
      for (let sz = math.floor(shrubZ - 2); sz <= math.floor(shrubZ + 2); sz++) {
        const dist = Math.sqrt((sx - shrubX) ** 2 + (sz - shrubZ) ** 2);
        if (dist < 2.5 && Math.random() > 0.3) {
          v.set(sx, icy, sz, foliage2, "matte");
        }
      }
    }
    // Bush height
    v.set(shrubX, icy + 1, shrubZ, foliage1, "matte");
  }

  // === ROCKS ON ISLAND ===
  const rockOffsets = [
    { x: icx - 14, z: icz + 3 },
    { x: icx + 16, z: icz + 6 },
    { x: icx - 5, z: icz + 15 },
    { x: icx + 10, z: icz - 15 }
  ];

  for (const offset of rockOffsets) {
    const rockX = offset.x;
    const rockZ = offset.z;
    const rockY = icy + 1;
    const rockSize = 2 + Math.floor(Math.random() * 2);
    
    // Irregular rock shape
    for (let rx = -rockSize; rx <= rockSize; rx++) {
      for (let ry = 0; ry <= rockSize / 1.5; ry++) {
        for (let rz = -rockSize; rz <= rockSize; rz++) {
          const distSqrt = Math.sqrt(rx * rx + ry * 1.5 * ry + rz * rz);
          if (distSqrt <= rockSize && Math.random() > 0.2) {
            v.set(rockX + rx, rockY + ry, rockZ + rz, 
                  Math.random() > 0.5 ? rockLight : rockDark, "matte");
          }
        }
      }
    }
  }

  // === WATER SPRING DETAILS ===
  // Add some lily pads and floating vegetation
  v.set(icx - 2, icy, icz, "#2d5a27", "matte");
  v.set(icx + 1, icy, icz - 2, "#3d7a37", "matte");
  v.set(icx - 3, icy, icz - 3, "#2d5a27", "matte");

  // === FINAL DETAILS ===
  // Small birds flying
  const birdY = icy + 15;
  v.set(icx - 20, birdY, icz, "#222222", "matte");
  v.set(icx - 18, birdY + 1, icz - 2, "#222222", "matte");
  v.set(icx - 16, birdY, icz - 4, "#222222", "matte");

  v.set(icx + 20, birdY + 2, icz + 5, "#222222", "matte");
  v.set(icx + 18, birdY + 1, icz + 7, "#222222", "matte");

  // Lantern by door
  v.set(towerCX + 6, doorY + 2, towerCZ - 3, "#cc6622", "matte");
  v.set(towerCX + 6, doorY + 3, towerCZ - 3, "#ff4400", "emissive");
}
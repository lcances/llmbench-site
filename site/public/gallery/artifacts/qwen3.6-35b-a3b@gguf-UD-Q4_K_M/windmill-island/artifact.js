function build(v) {
  // === MATERIALS & COLORS ===
  const grass = '#4a8c3f';
  const dirt = '#6b4f2a';
  const stone1 = '#7a7a7a';
  const stone2 = '#6d6d6d';
  const stone3 = '#808080';
  const rockDark = '#5a4a3a';
  const rockLight = '#8a7a6a';
  const water = '#3388cc';
  const waterLight = '#66aadd';
  const foam = '#e8f0f8';
  const woodDark = '#4a3520';
  const woodMed = '#6b4f30';
  const woodLight = '#8a6f4a';
  const timber = '#5c3d1e';
  const shingle = '#5a4535';
  const shingleDark = '#4a3525';
  const brick = '#8a5544';
  const leaf = '#3a7a28';
  const leafLight = '#5a9a3a';
  const leafDark = '#2a6a1a';
  const pathCobble = '#8a8580';
  const pathDark = '#6a6560';
  const emissiveWarm = '#ffcc44';
  const emissiveGlow = '#ffdd66';
  const canvas = '#e8dcc8';
  const white = '#f0ece8';
  const root = '#5a3a1a';
  const vine = '#3a8a2a';
  const flower1 = '#ff6688';
  const flower2 = '#ffaa44';
  const flower3 = '#aa66ff';
  const springWater = '#4499dd';

  // === HELPER: Random-ish variation ===
  function vRand() {
    return Math.random();
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // === ISLAND TOPSURFACE - terraced grassy area near y=0 ===
  // Main grass platform: x[-22,22], z[-22,22], y=0
  for (let x = -22; x <= 22; x++) {
    for (let z = -22; z <= 22; z++) {
      let d = Math.sqrt(x * x + z * z);
      if (d > 21) continue;

      // Terraced variation
      let terraced = 0;
      if (d < 3) terraced = 0; // center flat
      else if (d < 8) terraced = 0;
      else if (d < 14) terraced = -1; // slightly lower terraces
      else terraced = -1;

      let y = terraced;

      // Grass top layer
      v.set(x, y, z, grass);

      // Dirt under grass
      v.set(x, y - 1, z, dirt);
      v.set(x, y - 2, z, dirt);

      // Add some grass variation
      if (vRand() < 0.08) {
        v.set(x, y, z, vRand() < 0.5 ? leafLight : grass);
      }

      // Flowers scattered
      if (d < 18 && d > 5 && vRand() < 0.02) {
        v.set(x, y + 1, z, pick([flower1, flower2, flower3]));
      }

      // Small grass tufts
      if (vRand() < 0.04) {
        v.set(x, y + 1, z, leaf);
      }

      // Some rocks on the top
      if (d > 10 && vRand() < 0.015) {
        v.set(x, y, z, stone1);
        v.set(x + 1, y, z, stone2);
        v.set(x, y, z + 1, stone1);
      }
    }
  }

  // Lower terrace (smaller radius)
  for (let x = -14; x <= 14; x++) {
    for (let z = -14; z <= 14; z++) {
      let d = Math.sqrt(x * x + z * z);
      if (d > 12.5) continue;
      let y = 0;
      v.set(x, y - 1, z, grass);
      v.set(x, y - 2, z, dirt);
    }
  }

  // === ISLAND UNDERBELLY - irregular rocky underside ===
  // Main rocky mass from y=0 down to y=-20
  for (let y = -1; y >= -20; y--) {
    let taper = 1.0 - (Math.abs(y) / 22) * 0.55; // narrows as we go down
    let radius = Math.floor(20 * taper);

    for (let x = -radius - 2; x <= radius + 2; x++) {
      for (let z = -radius - 2; z <= radius + 2; z++) {
        let d = Math.sqrt(x * x + z * z);
        let maxD = radius + (vRand() < 0.3 ? 1 : -1); // irregular edges

        if (d > maxD) continue;

        // Surface rock
        let distFromCenter = d / (radius + 1);
        let isSurface = distFromCenter > 0.7;

        if (isSurface) {
          v.set(x, y, z, pick([stone1, stone2, stone3, rockDark]));
        } else {
          v.set(x, y, z, pick([stone2, stone1, rockDark]));
        }
      }
    }
  }

  // Needle-like bottom point
  for (let y = -18; y >= -22; y--) {
    let r = Math.max(1, Math.floor(10 * (Math.abs(y) - 16) / 6));
    for (let x = -r; x <= r; x++) {
      for (let z = -r; z <= r; z++) {
        if (x * x + z * z <= r * r) {
          v.set(x, y, z, pick([stone1, stone2, rockDark]));
        }
      }
    }
  }

  // === ROOTS trailing from island bottom ===
  function carveRoot(startX, startY, startZ, length, curve) {
    let cx = startX, cz = startZ, cy = startY;
    for (let i = 0; i < length; i++) {
      let progress = i / length;
      cx += (curve.x || 0) * 0.3 + (vRand() - 0.5) * 0.4;
      cy -= (1.5 + vRand() * 0.5);
      cz += (curve.z || 0) * 0.3 + (vRand() - 0.5) * 0.4;

      let rx = Math.round(cx);
      let ry = Math.round(cy);
      let rz = Math.round(cz);

      v.set(rx, ry, rz, root);
      if (vRand() < 0.4) {
        v.set(rx + 1, ry, rz, root);
      }
      if (vRand() < 0.3) {
        v.set(rx, ry, rz + 1, root);
      }
    }
  }

  // Place root clusters
  let rootPositions = [
    { x: -15, z: -10, curve: { x: -1, z: -0.5 }, len: 12 },
    { x: 12, z: -14, curve: { x: 1, z: -1 }, len: 14 },
    { x: -10, z: 15, curve: { x: -0.5, z: 1 }, len: 13 },
    { x: 18, z: 8, curve: { x: 1, z: 0.3 }, len: 11 },
    { x: 0, z: -18, curve: { x: 0, z: -1 }, len: 15 },
    { x: -8, z: -16, curve: { x: -1, z: -0.8 }, len: 10 },
    { x: 15, z: 12, curve: { x: 0.8, z: 0.5 }, len: 9 },
    { x: -18, z: 5, curve: { x: -1, z: 0 }, len: 11 },
  ];

  rootPositions.forEach(r => {
    carveRoot(r.x, 0, r.z, r.len, r.curve);
  });

  // === HANGING VINES ===
  function dropVine(startX, startY, startZ, length) {
    let cx = startX, cz = startZ, cy = startY;
    for (let i = 0; i < length; i++) {
      cx += (vRand() - 0.5) * 0.6;
      cy -= 0.8;
      let rx = Math.round(cx);
      let ry = Math.round(cy);
      let rz = Math.round(cz);

      v.set(rx, ry, rz, vine);
      // Small leaf clusters
      if (i % 3 === 0 && i > 1) {
        v.set(rx + 1, ry, rz, leaf);
        v.set(rx - 1, ry, rz, leaf);
      }
    }
  }

  // Vines from island edge
  for (let angle = 0; angle < Math.PI * 2; angle += 0.4) {
    let vx = Math.round(Math.cos(angle) * 18);
    let vz = Math.round(Math.sin(angle) * 18);
    dropVine(vx, -1, vz, 4 + Math.floor(vRand() * 6));
  }

  // Extra vines on underside
  for (let i = 0; i < 15; i++) {
    let angle = vRand() * Math.PI * 2;
    let dist = 5 + vRand() * 10;
    let vx = Math.round(Math.cos(angle) * dist);
    let vz = Math.round(Math.sin(angle) * dist);
    let vy = -Math.floor(3 + vRand() * 10);
    dropVine(vx, vy, vz, 2 + Math.floor(vRand() * 5));
  }

  // === WATERFALL ===
  // Spring pool at z = -15 area
  for (let x = -4; x <= 4; x++) {
    for (let z = -18; z <= -13; z++) {
      let d = Math.sqrt(x * x + (z - (-15)) * (z - (-15)));
      if (d < 3.5) {
        v.set(x, 0, z, springWater);
        v.set(x, 1, z, springWater);
        v.set(x, 0, z, foam, '#aaddcc');
      }
    }
  }

  // Waterfall spilling over cliff at z = -19
  let fallCenterX = 0;
  let fallCenterZ = -19;
  for (let y = 0; y >= -22; y--) {
    let narrow = 1.0 - Math.abs(y) / 40; // gradually narrower
    for (let x = fallCenterX - 2; x <= fallCenterX + 2; x++) {
      for (let z = fallCenterZ - 1; z <= fallCenterZ + 1; z++) {
        let dx = Math.abs(x - fallCenterX);
        let dz = Math.abs(z - fallCenterZ);
        if (dx <= 2 && dz <= 1) {
          if (y === 0) {
            v.set(x, y, z, foam); // foam at lip
          } else {
            v.set(x, y, z, y % 2 === 0 ? water : waterLight, 'glass');
          }
        }
      }
    }
    // Splash at bottom
    if (y <= -18) {
      for (let x = fallCenterX - 3; x <= fallCenterX + 3; x++) {
        for (let z = fallCenterZ - 2; z <= fallCenterZ + 2; z++) {
          if (x * x + (z - fallCenterZ) * (z - fallCenterZ) < 10) {
            v.set(x, y, z, foam, 'glass');
            if (vRand() < 0.3) {
              v.set(x, y + 1, z, foam, 'glass');
            }
          }
        }
      }
    }
  }

  // Splash pool at bottom
  for (let y = -21; y >= -23; y--) {
    for (let x = -4; x <= 4; x++) {
      for (let z = -21; z <= -17; z++) {
        let d = Math.sqrt(x * x + (z + 19) * (z + 19));
        if (d < 4) {
          v.set(x, y, z, water, 'glass');
        }
      }
    }
  }

  // === COBBLESTONE PATH ===
  function drawPath(startX, startY, startZ, endX, endY, endZ, width) {
    let steps = Math.max(Math.abs(endX - startX), Math.abs(endZ - startZ));
    for (let i = 0; i <= steps; i++) {
      let t = i / steps;
      let px = Math.round(startX + (endX - startX) * t);
      let py = Math.round(startY + (endY - startY) * t);
      let pz = Math.round(startZ + (endZ - startZ) * t);

      for (let ox = -width; ox <= width; ox++) {
        for (let oz = -width; oz <= width; oz++) {
          if (ox * ox + oz * oz <= width * width + 1) {
            let tileColor = pick([pathCobble, pathDark, pathCobble, pathCobble]);
            v.set(px + ox, py, pz + oz, tileColor);
          }
        }
      }
    }
  }

  // Path from front edge to windmill door
  drawPath(0, 0, 20, 0, 0, 6, 2);
  drawPath(0, 0, 6, 0, 0, 0, 2);

  // === WINDMILL TOWER ===
  // Tapering tower from y=0 to y=14
  for (let y = 0; y <= 14; y++) {
    let t = y / 14;
    let radius = Math.floor(4.5 - t * 1.5);

    for (let x = -radius - 1; x <= radius + 1; x++) {
      for (let z = -radius - 1; z <= radius + 1; z++) {
        let d = Math.sqrt(x * x + z * z);
        if (d > radius + 0.8) continue;

        // Hollow interior
        if (d > radius - 1.2) {
          v.set(x, y + 1, z, stone1);
        } else {
          v.set(x, y + 1, z, dirt); // fill interior
        }
      }
    }

    // Timber bands at intervals
    if (y % 3 === 0 && y > 0) {
      for (let x = -radius - 1; x <= radius + 1; x++) {
        for (let z = -radius - 1; z <= radius + 1; z++) {
          let d = Math.sqrt(x * x + z * z);
          if (d > radius + 0.8 && d <= radius + 1.2) {
            v.set(x, y + 1, z, timber);
          }
        }
      }
    }

    // Stone texture variation on surface
    for (let x = -radius - 1; x <= radius + 1; x++) {
      for (let z = -radius - 1; z <= radius + 1; z++) {
        let d = Math.sqrt(x * x + z * z);
        if (Math.abs(d - radius - 0.8) < 0.4) {
          if (vRand() < 0.2) {
            v.set(x, y + 1, z, pick([stone2, stone3]));
          }
        }
      }
    }
  }

  // === WINDMILL DOOR (front = +z) ===
  // Arched doorway at z = radius + 1 (front face) at y=2
  let doorY = 2;
  let doorZ = Math.floor(4.5 - (doorY - 1) / 14 * 1.5) + 1;

  for (let y = doorY; y <= doorY + 2; y++) {
    // Get radius at this height
    let tz = (y - 1) / 14;
    let r = Math.floor(4.5 - tz * 1.5);
    let dz = r + 1;

    if (y === doorY) {
      v.clear(0, y, dz); // door opening
    } else if (y <= doorY + 1) {
      v.clear(-1, y, dz);
      v.clear(0, y, dz);
      v.clear(1, y, dz);
    } else {
      // Arch top
      for (let dx = -1; dx <= 1; dx++) {
        v.clear(dx, y, dz);
      }
    }
  }

  // Emissive glow in doorway
  v.set(0, doorY + 1, doorZ, emissiveWarm, 'emissive');
  v.clear(0, doorY + 1, doorZ + 1);
  v.set(0, doorY + 1, doorZ + 1, emissiveGlow, 'emissive');

  // Door frame
  v.set(-1, doorY + 2, doorZ, brick);
  v.set(1, doorY + 2, doorZ, brick);
  v.set(0, doorY + 3, doorZ, brick);

  // === ARCHED WINDOWS ===
  function addWindow(cx, cy, cz, dirX, dirZ) {
    // Simple rectangular window
    for (let wy = 0; wy < 2; wy++) {
      for (let wx = -1; wx <= 1; wx++) {
        let dx = cx + wx * dirX;
        let dz = cz + wx * dirZ;
        v.clear(dx, cy + wy, dz);
      }
    }
    // Glass
    for (let wy = 0; wy < 2; wy++) {
      for (let wx = -1; wx <= 1; wx++) {
        let dx = cx + wx * dirX;
        let dz = cz + wx * dirZ;
        v.set(dx, cy + wy, dz, '#88bbee', 'glass');
      }
    }
    // Window sill (stone)
    let sx = cx + 0 * dirX;
    let sz = cz + 2 * dirZ;
    v.set(cx, cy - 1, cz, pick([stone1, stone2]));
  }

  // Windows on different faces
  let windowY = 7;
  let wtz = (windowY - 1) / 14;
  let wr = Math.floor(4.5 - wtz * 1.5);

  addWindow(0, windowY, wr + 1, 0, 1);  // front face (+z)
  addWindow(0, windowY + 1, -(wr + 1), 0, -1); // back face
  addWindow(wr + 1, windowY, 0, 1, 0); // right (+x)
  addWindow(-(wr + 1), windowY + 1, 0, -1, 0); // left

  // Window glow (emissive)
  v.set(0, windowY, wr + 2, emissiveGlow, 'emissive');
  v.set(0, windowY + 1, -(wr + 1) - 1, emissiveGlow, 'emissive');

  // === CONICAL ROOF ===
  let roofBaseY = 15; // above tower
  for (let y = 0; y <= 9; y++) {
    let radius = Math.floor(9 - y * 0.9);
    for (let x = -radius - 1; x <= radius + 1; x++) {
      for (let z = -radius - 1; z <= radius + 1; z++) {
        let d = Math.sqrt(x * x + z * z);
        if (d > radius + 0.6) continue;

        let isSurface = d > radius - 0.4;
        v.set(x, roofBaseY + y, z, isSurface ? pick([shingle, shingleDark]) : shingle);

        // Ridge pattern on roof
        if (isSurface && y < 8) {
          if (vRand() < 0.3) {
            v.set(x, roofBaseY + y + 1, z, shingleDark);
          }
        }
      }
    }
  }

  // Roof cap / small lantern on top
  v.set(0, roofBaseY + 9, 0, brick);
  v.set(0, roofBaseY + 10, 0, emissiveWarm, 'emissive');
  v.set(0, roofBaseY + 11, 0, '#333333');

  // === WINDMILL SAILS ===
  // Hub at front face of tower
  let sailHeight = 10; // approximate height of sail attachment point
  let stz = (sailHeight - 1) / 14;
  let sr = Math.floor(4.5 - stz * 1.5);
  let hubZ = sr + 2; // slightly in front of tower
  let hubX = 0;
  let hubY = sailHeight;

  // Hub cylinder
  v.cylinder(hubX, hubY - 1, hubZ, 1.5, 3, '#555555', 'metal');

  // Sail support arms (4 arms at 90 degrees)
  for (let arm = 0; arm < 4; arm++) {
    let angle = arm * Math.PI / 2;
    let armLength = 8;

    for (let t = 1; t <= armLength; t++) {
      let sx = Math.round(Math.cos(angle) * t);
      let sz = Math.round(Math.sin(angle) * t);
      let sy = hubY;

      // Main spoke
      v.set(hubX + sx, sy, hubZ + sz, timber);
      v.set(hubX + sx, sy + 1, hubZ + sz, timber);
    }

    // Cross bars for each arm
    for (let t = 1; t <= armLength; t += 2) {
      let sx = Math.round(Math.cos(angle) * t);
      let sz = Math.round(Math.sin(angle) * t);

      // Perpendicular bar
      let perpAngle = angle + Math.PI / 2;
      for (let bt = -2; bt <= 2; bt++) {
        let bx = Math.round(Math.cos(perpAngle) * bt);
        let bz = Math.round(Math.sin(perpAngle) * bt);
        if (bt !== 0 || t < armLength) {
          v.set(hubX + sx + bx, sy, hubZ + sz + bz, woodMed);
        }
      }
    }

    // Canvas sails between cross bars
    for (let t = 1; t <= armLength - 1; t += 2) {
      let sx = Math.round(Math.cos(angle) * t);
      let sz = Math.round(Math.sin(angle) * t);

      let perpAngle = angle + Math.PI / 2;
      for (let bt = -2; bt <= 2; bt++) {
        let bx = Math.round(Math.cos(perpAngle) * bt);
        let bz = Math.round(Math.sin(perpAngle) * bt);

        // Canvas fill
        v.set(hubX + sx + bx, sy + 1, hubZ + sz + bz, canvas);
        v.set(hubX + sx + bx, sy, hubZ + sz + bz, canvas);
      }
    }
  }

  // === STYLIZED TREE on the island ===
  let treeX = -14;
  let treeZ = 8;

  // Tree trunk
  for (let ty = 0; ty < 8; ty++) {
    v.set(treeX, ty, treeZ, woodDark);
    if (ty > 1) {
      v.set(treeX + 1, ty, treeZ, woodMed);
      v.set(treeX - 1, ty, treeZ, woodMed);
    }
  }

  // Tree branches
  for (let br = 0; br < 6; br++) {
    let angle = br * Math.PI * 2 / 5;
    let bLen = 3 + Math.floor(vRand() * 3);
    for (let bt = 1; bt <= bLen; bt++) {
      let bdx = Math.round(Math.cos(angle) * bt * 0.5);
      let bdz = Math.round(Math.sin(angle) * bt * 0.5);
      let bdy = 6 + Math.floor(bt * 0.7);
      v.set(treeX + bdx, bdy, treeZ + bdz, woodDark);
    }
  }

  // Tree canopy (cluster of spheres)
  for (let cy = 0; cy < 5; cy++) {
    for (let cdx = -3; cdx <= 3; cdx++) {
      for (let cdz = -3; cdz <= 3; cdz++) {
        let d = Math.sqrt(cdx * cdx + cdz * cdz + (cy - 1.5) * (cy - 1.5));
        if (d < 3.5 + vRand() * 0.5) {
          v.set(treeX + cdx, 7 + cy, treeZ + cdz, pick([leaf, leafLight, leafDark]));
        }
      }
    }
  }

  // === SHRUBS around the island ===
  function addShrub(sx, sy, sz, size) {
    for (let dx = -size; dx <= size; dx++) {
      for (let dy = 0; dy <= size; dy++) {
        for (let dz = -size; dz <= size; dz++) {
          let d = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (d < size + 0.3) {
            let color = pick([leaf, leafLight, leafDark, leaf]);
            if (dy === 0 && vRand() < 0.2) {
              color = dirt;
            }
            v.set(sx + dx, sy + dy, sz + dz, color);
          }
        }
      }
    }
  }

  addShrub(-18, 1, -8, 2);
  addShrub(16, 1, -5, 2);
  addShrub(10, 1, 12, 2);
  addShrub(-8, 1, -15, 2);
  addShrub(18, 1, 5, 2);
  addShrub(-12, 1, 15, 2);

  // === ROCKS on the island ===
  function addRock(rx, ry, rz, size) {
    for (let dx = -size; dx <= size; dx++) {
      for (let dy = 0; dy <= size; dy++) {
        for (let dz = -size; dz <= size; dz++) {
          let d = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (d < size + 0.2) {
            v.set(rx + dx, ry + dy, rz + dz, pick([stone1, stone2, stone3, rockLight]));
          }
        }
      }
    }
  }

  addRock(-6, 1, -12, 1);
  addRock(8, 1, -6, 1);
  addRock(-15, 1, 0, 1);
  addRock(3, 1, 14, 1);

  // === FENCE RAILINGS along island edge (front side) ===
  for (let x = -8; x <= 8; x += 3) {
    v.set(x, 1, 21, woodDark);
    v.set(x, 1, 22, woodDark);
    v.set(x + 1, 1, 21, woodDark);
    v.set(x + 1, 1, 22, woodDark);

    // Posts
    v.set(x, 2, 21, woodMed);
    v.set(x, 3, 21, woodMed);

    // Fence rails
    v.set(x, 2, 21, woodMed);
    v.set(x + 3, 2, 21, woodMed);
  }

  // === SMALL WELL near the windmill ===
  let wellX = 5;
  let wellZ = 10;

  // Well base
  for (let wy = 0; wy <= 2; wy++) {
    for (let wx = -1; wx <= 1; wx++) {
      for (let wz = -1; wz <= 1; wz++) {
        if (wx * wx + wz * wz <= 2) {
          v.set(wellX + wx, wy + 1, wellZ + wz, stone1);
        }
      }
    }
  }

  // Well water
  v.set(wellX, 0, wellZ, springWater, 'glass');
  v.set(wellX - 1, 0, wellZ, springWater, 'glass');
  v.set(wellX + 1, 0, wellZ, springWater, 'glass');

  // Well roof supports
  v.set(wellX, 3, wellZ, woodDark);
  v.set(wellX + 1, 3, wellZ, woodDark);
  v.set(wellX, 3, wellZ + 1, woodDark);
  v.set(wellX + 1, 3, wellZ + 1, woodDark);

  // Small roof on well
  v.box(wellX - 1, 4, wellZ, wellX + 2, 4, wellZ + 1, shingle);

  // === BARREL near windmill ===
  v.cylinder(-4, 1, 5, 1, 2, '#6b5030');
  v.set(-4, 3, 5, woodDark);
  v.set(-3, 1, 5, woodMed);
  v.set(-5, 1, 5, woodMed);

  // === SMALL COTTAGE / outbuilding ===
  let cottageX = 10;
  let cottageZ = -10;

  // Walls
  v.box(cottageX - 2, 1, cottageZ - 2, cottageX + 2, 1, cottageZ + 2, stone1);
  v.box(cottageX - 2, 1, cottageZ - 2, cottageX - 2, 3, cottageZ + 2, stone2);
  v.box(cottageX + 2, 1, cottageZ - 2, cottageX + 2, 3, cottageZ + 2, stone2);
  v.box(cottageX - 2, 1, cottageZ - 2, cottageX + 2, 3, cottageZ - 2, stone1);
  v.box(cottageX - 2, 1, cottageZ - 2, cottageX + 2, 3, cottageZ + 2, stone1);

  // Roof for cottage
  for (let ry = 0; ry <= 2; ry++) {
    let rw = Math.floor(3 - ry * 0.5);
    v.box(cottageX - rw, 4 + ry, cottageZ - 2, cottageX + rw, 4 + ry, cottageZ + 2, shingle);
  }

  // Cottage door
  v.clear(cottageX, 1, cottageZ + 3);
  v.clear(cottageX + 1, 1, cottageZ + 3);
  v.clear(cottageX, 2, cottageZ + 3);
  v.clear(cottageX + 1, 2, cottageZ + 3);
  v.set(cottageX, 1, cottageZ + 3, woodDark);
  v.set(cottageX + 1, 1, cottageZ + 3, woodDark);

  // Cottage window
  v.clear(cottageX - 1, 2, cottageZ + 3);
  v.clear(cottageX, 2, cottageZ + 3);
  v.set(cottageX - 1, 2, cottageZ + 3, '#88bbee', 'glass');
  v.set(cottageX, 2, cottageZ + 3, '#88bbee', 'glass');
  v.set(cottageX - 1, 2, cottageZ + 4, emissiveGlow, 'emissive');

  // === LANTERN on windmill tower ===
  v.set(0, 5, sr + 2, emissiveWarm, 'emissive');
  v.set(-1, 5, sr + 2, '#555555', 'metal');
  v.set(1, 5, sr + 2, '#555555', 'metal');
  v.set(0, 5, sr + 3, '#555555', 'metal');

  // === ADDITIONAL DETAIL: scattered stones and details ===
  for (let i = 0; i < 30; i++) {
    let angle = vRand() * Math.PI * 2;
    let dist = 15 + vRand() * 5;
    let dx = Math.round(Math.cos(angle) * dist);
    let dz = Math.round(Math.sin(angle) * dist);

    if (dx * dx + dz * dz < 400) {
      v.set(dx, 1, dz, pick([stone1, stone2, rockDark]));
    }
  }

  // === STACK of logs near cottage ===
  for (let ly = 0; ly < 3; ly++) {
    for (let la = 0; la < 4; la++) {
      v.set(cottageX + 3, 1 + ly, cottageZ + 2 + (la % 2), woodDark);
    }
  }

  // === Additional island edge details ===
  // Extra edge stones around the perimeter
  for (let angle = 0; angle < Math.PI * 2; angle += 0.3) {
    let ex = Math.round(Math.cos(angle) * 20);
    let ez = Math.round(Math.sin(angle) * 20);
    if (ex * ex + ez * ez < 420) {
      v.set(ex, 0, ez, stone1);
      if (vRand() < 0.5) {
        v.set(ex, 1, ez, stone2);
      }
    }
  }

  // === Additional vine clusters from underside ===
  let vineUnderPositions = [
    { x: 0, y: -8, z: 5, len: 5 },
    { x: -6, y: -5, z: -8, len: 7 },
    { x: 8, y: -10, z: -3, len: 6 },
    { x: -3, y: -12, z: 8, len: 4 },
  ];

  vineUnderPositions.forEach(vp => {
    dropVine(vp.x, vp.y, vp.z, vp.len);
  });
}
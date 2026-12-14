function build(v) {
  // === UTILITIES ===
  const waterLevel = 0;
  const cliffBase = -5;
  const cliffTop = 22;
  const towerRadius = Math.floor(2.2);
  const towerCenterX = 0;
  const towerCenterZ = -2;
  const cottageX = 8;
  const cottageZ = 3;

  // Random color variant helper
  function rockVariant() {
    const r = Math.random();
    if (r < 0.33) return "#6b6b6b";
    if (r < 0.66) return "#5a5a5a";
    return "#4a4a4a";
  }

  function basaltVariant() {
    const r = Math.random();
    if (r < 0.5) return "#3a3a3a";
    return "#2e2e2e";
  }

  // === OCEAN ===
  // Base water layer
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      // Distance from tower/cliff to avoid water on cliff
      const distToTower = Math.sqrt((x - towerCenterX) ** 2 + (z - towerCenterZ) ** 2);
      if (distToTower < 5) continue;
      
      // Wave height variation
      const waveOff = Math.floor(Math.sin(x * 0.3) * 0.5 + Math.cos(z * 0.4) * 0.3);
      
      v.set(x, waterLevel + waveOff, z, "#1a6b8a", "glass");
      if (waveOff > 0) {
        v.set(x, waterLevel + waveOff - 1, z, "#147a9a", "glass");
      }
      
      // Subtle deeper water variation
      if (Math.random() < 0.08) {
        v.set(x, waterLevel - 1 + waveOff, z, "#156888", "glass");
      }
    }
  }

  // === ROCKY CLIFF ===
  // Large irregular cliff shape
  const cliffVertices = [
    { x: -18, z: -14 },
    { x: -16, z: -10 },
    { x: -14, z: -5 },
    { x: -12, z: 2 },
    { x: -10, z: 8 },
    { x: -8, z: 12 },
    { x: -5, z: 14 },
    { x: -2, z: 14 },
    { x: 1, z: 13 },
    { x: 5, z: 12 },
    { x: 10, z: 10 },
    { x: 14, z: 7 },
    { x: 17, z: 3 },
    { x: 19, z: -2 },
    { x: 18, z: -6 },
    { x: 16, z: -10 },
    { x: 13, z: -13 },
    { x: 9, z: -15 },
    { x: 5, z: -16 },
    { x: 0, z: -16 },
    { x: -5, z: -15 },
    { x: -10, z: -14 },
  ];

  // Build cliff as filled shape with irregularity
  for (let x = -22; x <= 22; x++) {
    for (let z = -18; z <= 18; z++) {
      // Check if point is inside cliff polygon (ray casting)
      let inside = false;
      const vertices = cliffVertices;
      let j = vertices.length - 1;
      for (let i = 0; i < vertices.length; i++) {
        const xi = vertices[i].x, zi = vertices[i].z;
        const xj = vertices[j].x, zj = vertices[j].z;
        if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi) + xi)) {
          inside = !inside;
        }
        j = i;
      }
      
      if (!inside) continue;
      
      // Distance from center for erosion tapering
      const distCenter = Math.sqrt(x ** 2 + z ** 2);
      const maxDist = Math.max(Math.abs(x), Math.abs(z));
      
      // Variable height based on position - peak slightly off-center
      const peakX = -2;
      const peakZ = -1;
      const distToPeak = Math.sqrt((x - peakX) ** 2 + (z - peakZ) ** 2);
      const heightProfile = Math.max(0, cliffTop - distToPeak * 1.8 + Math.sin(x * 0.4) * 2 + Math.cos(z * 0.5) * 1.5);
      
      // Add craggy noise
      const noise = Math.sin(x * 0.8) * Math.cos(z * 0.7) * 3 + Math.sin(x * 1.5 + z * 1.2) * 1.5;
      const topY = Math.round(Math.max(cliffBase, heightProfile + noise));
      
      for (let y = cliffBase; y <= topY; y++) {
        // Color variation by depth (darker = basalt deeper)
        const depthRatio = (y - cliffBase) / cliffTop;
        if (Math.random() < 0.25 + depthRatio * 0.1) {
          v.set(x, y, z, basaltVariant(), "matte");
        } else {
          v.set(x, y, z, rockVariant(), "matte");
        }
        
        // Add some rock face texture (small bumps on surface)
        if (y === topY && Math.random() < 0.3) {
          v.set(x, y + 1, z, rockVariant(), "matte");
        }
        
        // Undercut at water level
        if (y === cliffBase && Math.random() < 0.2) {
          // Remove some to create natural erosion
          v.clear(x, y, z);
        }
      }
    }
  }

  // Cliff edge crags - random protruding rocks around the perimeter
  for (let r = 0; r < 80; r++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 10 + Math.random() * 8;
    const cx = Math.round(Math.cos(angle) * radius);
    const cz = Math.round(Math.sin(angle) * radius);
    const edgeY = cliffTop - Math.sqrt((cx) ** 2 + (cz - 2) ** 2) * 0.9 + Math.random() * 3;
    const cy = Math.round(Math.max(cliffBase, edgeY));
    
    const size = Math.floor(1 + Math.random() * 2);
    for (let dx = -size; dx <= size; dx++) {
      for (let dz = -size; dz <= size; dz++) {
        for (let dy = -1; dy <= size; dy++) {
          const nx = cx + dx, nz = cz + dz, ny = cy + dy;
          if (nx >= -64 && nx <= 64 && zy >= -64 && nz <= 64 && ny >= -32 && ny <= 128) {
            if (Math.abs(dx) + Math.abs(dz) + Math.abs(dy) <= size + 1) {
              if (Math.random() < 0.7) {
                v.set(nx, ny, nz, Math.random() < 0.4 ? basaltVariant() : rockVariant(), "matte");
              }
            }
          }
        }
      }
    }
  }

  // === GRASS PATCHES ON TOP OF CLIFF ===
  for (let x = -18; x <= 16; x++) {
    for (let z = -14; z <= 14; z++) {
      const distToPeak = Math.sqrt((x) ** 2 + (z + 2) ** 2);
      if (distToPeak > 8) continue;
      
      const topY = Math.round(cliffTop - distToPeak * 1.5 + Math.sin(x * 0.4) * 2 + Math.cos(z * 0.5) * 1.5);
      
      for (let i = 0; i < 3; i++) {
        const gx = x + Math.floor(Math.random() * 3 - 1);
        const gz = z + Math.floor(Math.random() * 3 - 1);
        const gy = topY + 1 + Math.floor(Math.random() * 2);
        if (gy <= 128) {
          const grassColors = ["#4a7c3f", "#5a8f4a", "#3d6b34", "#6b9f5a"];
          v.set(gx, gy, gz, grassColors[Math.floor(Math.random() * grassColors.length)], "matte");
        }
      }
    }
  }

  // === LIGHTHOUSE TOWER ===
  const towerBaseY = cliffTop;
  const towerTopY = cliffTop + 20;
  
  // Main cylindrical tower walls
  for (let y = towerBaseY; y < towerTopY; y++) {
    // Determine stripe color
    const stripeIndex = Math.floor((y - towerBaseY) / 2.5);
    const isRed = stripeIndex % 2 === 0;
    const towerColor = isRed ? "#cc2222" : "#f0ead6";
    
    for (let angle = 0; angle < 360; angle += 5) {
      const rad = angle * Math.PI / 180;
      const tx = Math.round(towerCenterX + Math.cos(rad) * towerRadius);
      const tz = Math.round(towerCenterZ + Math.sin(rad) * towerRadius);
      v.set(tx, y, tz, towerColor, "matte");
      
      // Inner wall (hollow tower)
      const ix = Math.round(towerCenterX + Math.cos(rad) * (towerRadius - 1));
      const iz = Math.round(towerCenterZ + Math.sin(rad) * (towerRadius - 1));
      v.set(ix, y, iz, "#e8e0cc", "matte");
    }
    
    // Floor slab every ~5 levels
    if ((y - towerBaseY) % 5 === 0 && y < towerTopY - 3) {
      for (let fx = towerCenterX - towerRadius + 1; fx <= towerCenterX + towerRadius - 1; fx++) {
        for (let fz = towerCenterZ - towerRadius + 1; fz <= towerCenterZ + towerRadius - 1; fz++) {
          if (Math.sqrt((fx - towerCenterX) ** 2 + (fz - towerCenterZ) ** 2) < towerRadius - 0.5) {
            v.set(fx, y, fz, "#8b7355", "matte");
          }
        }
      }
    }
  }
  
  // Recessed doorway at base
  const doorX = towerCenterX;
  const doorZ = towerCenterZ + towerRadius + 1;
  const doorY = towerBaseY + 3;
  // Door arch
  for (let dy = 0; dy < 4; dy++) {
    const dx = dy < 2 ? Math.floor(1.2 * Math.sin(dy * Math.PI / 4)) : 1;
    for (let ddx = -dx; ddx <= dx; ddx++) {
      v.clear(doorX + ddx, doorY + dy, doorZ);
    }
  }
  v.set(doorX, doorY + 1, doorZ + 1, "#4a3520", "matte"); // door frame
  v.set(doorX, doorY, doorZ + 1, "#4a3520", "matte");
  
  // Small glass windows (4 total, one per face roughly)
  const windowPositions = [
    { dx: 0, dz: 1, dy: 8 },
    { dx: 0, dz: -1, dy: 8 },
    { dx: 1, dz: 0, dy: 13 },
    { dx: -1, dz: 0, dy: 13 },
  ];
  
  windowPositions.forEach(wp => {
    const wx = Math.round(towerCenterX + wp.dx * (towerRadius + 0.5));
    const wz = Math.round(towerCenterZ + wp.dz * (towerRadius + 0.5));
    const wy = towerBaseY + wp.dy;
    
    // Window opening
    v.clear(wx, wy, wz);
    v.clear(wx, wy + 1, wz);
    v.set(wx, wy, wz, "#88b8d0", "glass");
    v.set(wx, wy + 1, wz, "#88b8d0", "glass");
    
    // Window frame
    const frameColor = "#3a3a3a";
    v.set(wx + (wp.dx || 0), wy, wz + (wp.dz || 0) * 0, frameColor, "matte");
  });
  
  // === RAILLED OBSERVATION GALLERY ===
  const galleryY = towerTopY - 1;
  
  // Gallery floor ring
  for (let angle = 0; angle < 360; angle += 5) {
    const rad = angle * Math.PI / 180;
    for (let r = towerRadius + 1; r <= towerRadius + 3; r++) {
      const gx = Math.round(towerCenterX + Math.cos(rad) * r);
      const gz = Math.round(towerCenterZ + Math.sin(rad) * r);
      v.set(gx, galleryY, gz, "#7a6548", "matte");
    }
  }
  
  // Railing posts and rails
  for (let angle = 0; angle < 360; angle += 15) {
    const rad = angle * Math.PI / 180;
    const ptx = Math.round(towerCenterX + Math.cos(rad) * (towerRadius + 3));
    const ptz = Math.round(towerCenterZ + Math.sin(rad) * (towerRadius + 3));
    
    // Post
    v.set(ptx, galleryY + 1, ptz, "#5a4a38", "matte");
    v.set(ptx, galleryY + 2, ptz, "#5a4a38", "matte");
    
    // Horizontal rail
    if (angle < 355) {
      const nextRad = (angle + 15) * Math.PI / 180;
      const rnextX = Math.round(towerCenterX + Math.cos(nextRad) * (towerRadius + 3));
      const rnextZ = Math.round(towerCenterZ + Math.sin(nextRad) * (towerRadius + 3));
      v.line(ptx, galleryY + 2, ptz, rnextX, galleryY + 2, rnextZ, "#5a4a38", "matte");
      v.line(ptx, galleryY + 1, ptz, rnextX, galleryY + 1, rnextZ, "#5a4a38", "matte");
    }
  }

  // === LANTERN ROOM ===
  const lanternBaseY = galleryY + 3;
  
  // Glass lantern housing (octagonal-ish cylinder)
  for (let y = lanternBaseY; y < lanternBaseY + 5; y++) {
    for (let angle = 0; angle < 360; angle += 8) {
      const rad = angle * Math.PI / 180;
      const lx = Math.round(towerCenterX + Math.cos(rad) * (towerRadius + 0.5));
      const lz = Math.round(towerCenterZ + Math.sin(rad) * (towerRadius + 0.5));
      v.set(lx, y, lz, "#a0d8e8", "glass");
      
      // Inner glow
      const ilx = Math.round(towerCenterX + Math.cos(rad) * (towerRadius));
      const ilz = Math.round(towerCenterZ + Math.sin(rad) * (towerRadius));
      v.set(ilx, y, ilz, "#f5e6c8", "glass");
    }
  }
  
  // Emissive beacon core inside lantern room
  for (let by = lanternBaseY + 1; by < lanternBaseY + 4; by++) {
    for (let bx = towerCenterX - 1; bx <= towerCenterX + 1; bx++) {
      for (let bz = towerCenterZ - 1; bz <= towerCenterZ + 1; bz++) {
        v.set(bx, by, bz, "#ffdd44", "emissive");
      }
    }
    // Extra glow voxels radiating outward
    const glowRadius = 2 + (Math.random() * 2 | 0);
    for (let g = 0; g < 8; g++) {
      const gAngle = g * Math.PI / 4;
      const gx = Math.round(towerCenterX + Math.cos(gAngle) * glowRadius);
      const gy = by + Math.floor(Math.random() * 3 - 1);
      const gz = Math.round(towerCenterZ + Math.sin(gAngle) * glowRadius);
      if (Math.abs(gx - towerCenterX) <= 3 && Math.abs(gz - towerCenterZ) <= 3) {
        v.set(gx, gy, gz, "#ffaa22", "emissive");
      }
    }
  }
  
  // Metal roof cap
  for (let angle = 0; angle < 360; angle += 8) {
    const rad = angle * Math.PI / 180;
    const cr = towerRadius + 0.5;
    const rx = Math.round(towerCenterX + Math.cos(rad) * cr);
    const rz = Math.round(towerCenterZ + Math.sin(rad) * cr);
    
    // Conical roof
    const roofHeight = roofHeight = Math.floor((1 - cr / (towerRadius + 3)) * 3);
    for (let ry = 0; ry < 3; ry++) {
      const shrink = 2 - ry * 0.5;
      const cx = Math.round(towerCenterX + Math.cos(rad) * (cr - shrink));
      const cz = Math.round(towerCenterZ + Math.sin(rad) * (cr - shrink));
      const roofY = lanternBaseY + 5 + 2 - ry;
      v.set(cx, roofY, cz, "#2a2a2a", "metal");
    }
  }
  
  // Roof spike/finial
  v.set(towerCenterX, lanternBaseY + 8, towerCenterZ, "#2a2a2a", "metal");
  v.set(towerCenterX, lanternBaseY + 7, towerCenterZ, "#3a3a3a", "metal");

  // === KEEPER'S COTTAGE ===
  const cWallHeight = 7;
  const cWidth = 7;
  const cDepth = 5;
  const cY0 = cliffTop;
  
  // Foundation
  v.box(cottageX - cWidth / 2, cY0, cottageZ - cDepth / 2,
        cottageX + cWidth / 2, cY0, cottageZ + cDepth / 2,
        "#5a5a5a", "matte");
  
  // Walls
  v.box(cottageX - cWidth / 2, cY0 + 1, cottageZ - cDepth / 2,
        cottageX + cWidth / 2, cY0 + cWallHeight, cottageZ - cDepth / 2,
        "#d4c4a0", "matte");
  
  v.box(cottageX - cWidth / 2, cY0 + 1, cottageZ + cDepth / 2,
        cottageX + cWidth / 2, cY0 + cWallHeight, cottageZ + cDepth / 2,
        "#d4c4a0", "matte");
  
  v.box(cottageX + cWidth / 2, cY0 + 1, cottageZ - cDepth / 2,
        cottageX + cWidth / 2, cY0 + cWallHeight, cottageZ + cDepth / 2,
        "#d4c4a0", "matte");
  
  v.box(cottageX - cWidth / 2, cY0 + 1, cottageZ - cDepth / 2,
        cottageX - cWidth / 2, cY0 + cWallHeight, cottageZ + cDepth / 2,
        "#d4c4a0", "matte");
  
  // Timbers
  for (let ty = cY0 + 1; ty <= cY0 + cWallHeight; ty++) {
    v.box(cottageX - cWidth / 2, ty, cottageZ - cDepth / 2,
          cottageX - cWidth / 2, ty, cottageZ + cDepth / 2,
          "#5a4430", "matte");
    v.box(cottageX + cWidth / 2, ty, cottageZ - cDepth / 2,
          cottageX + cWidth / 2, ty, cottageZ + cDepth / 2,
          "#5a4430", "matte");
  }
  
  // Floor
  v.box(cottageX - cWidth / 2 + 1, cY0 + 1, cottageZ - cDepth / 2 + 1,
        cottageX + cWidth / 2 - 1, cY0 + 1, cottageZ + cDepth / 2 - 1,
        "#8b7355", "matte");
  
  // Pitched roof
  for (let rx = -cWidth / 2; rx <= cWidth / 2; rx++) {
    for (let rz = -cDepth / 2; rz <= cDepth / 2; rz++) {
      const ridgeHeight = Math.floor((cWidth / 2 - Math.abs(rx)) * 0.7) + 1;
      for (let ry = 0; ry < ridgeHeight; ry++) {
        v.box(cottageX + rx, cY0 + cWallHeight + 1 + ry, cottageZ + rz,
              cottageX + rx, cY0 + cWallHeight + 1 + ry, cottageZ + rz,
              "#8b4513", "matte");
      }
    }
  }
  // Ridge beam
  v.box(cottageX, cY0 + cWallHeight + 1 + Math.floor(cWidth / 2 * 0.7), cottageZ - 1,
        cottageX, cY0 + cWallHeight + 1 + Math.floor(cWidth / 2 * 0.7), cottageZ + 1,
        "#6b5540", "matte");
  
  // Door
  const doorZPos = cottageZ - cDepth / 2;
  for (let dy = 0; dy < 4; dy++) {
    v.clear(cottageX, cY0 + 1 + dy, doorZPos);
  }
  v.box(cottageX - 1, cY0 + 1, doorZPos + 1, cottageX + 1, cY0 + 4, doorZPos + 1, "#5a4430", "matte");
  
  // Lit window (warm emissive)
  const winX = cottageX + 2;
  const winZ = cottageZ - cDepth / 2;
  for (let wy = 0; wy < 2; wy++) {
    for (let wx = -1; wx <= 1; wx++) {
      v.clear(winX + wx, cY0 + 3 + wy, winZ);
      v.set(winX + wx, cY0 + 3 + wy, winZ, "#ffcc66", "emissive");
    }
  }
  // Window frame
  v.box(winX - 2, cY0 + 2, winZ + 1, winX + 2, cY0 + 5, winZ + 1, "#4a3520", "matte");

  // Chimney
  const chimneyX = cottageX - cWidth / 2 + 1;
  const chimneyZ = cottageZ - cDepth / 2 + 1;
  v.box(chimneyX, cY0 + cWallHeight + 3, chimneyZ,
        chimneyX, cY0 + cWallHeight + 8, chimneyZ,
        "#6b5040", "matte");
  v.set(chimneyX, cY0 + cWallHeight + 9, chimneyZ, "#5a4030", "matte");

  // === WOODEN JETTY / DOCK ===
  const dockStartX = towerCenterX - towerRadius - 3;
  const dockStartZ = towerCenterZ + towerRadius + 1;
  const dockY = waterLevel - 1;
  const dockLength = 12;
  
  // Dock planks
  for (let dx = 0; dx < dockLength; dx++) {
    // Main walkway
    for (let dw = -1; dw <= 1; dw++) {
      for (let dl = 0; dl < 3; dl++) {
        const plankX = dockStartX - dx;
        const plankZ = dockStartZ + dw;
        const plankY = dockY - Math.floor(dx / 6); // slight angle toward water
        
        // Plank gaps
        if (dx % 2 === 0 || dw === 0) {
          v.set(plankX, plankY, plankZ, "#7a6548", "matte");
        }
        if (dw === 0 || dx % 2 === 0) {
          v.set(plankX, plankY + 1, plankZ, "#8b7355", "matte");
        }
      }
    }
    
    // Support posts
    if (dx % 3 === 0 || dx === 0) {
      const postX = dockStartX - dx;
      for (let pz = -1; pz <= 1; pz += 2) {
        const postZ = dockStartZ + pz;
        for (let py = dockY - Math.floor(dx / 6) - 2; py <= dockY - Math.floor(dx / 6); py++) {
          v.set(postX, py, postZ, "#6a5a42", "matte");
        }
      }
    }
  }
  
  // Dock railing posts and rails
  for (let side = -1; side <= 1; side += 2) {
    for (let dx = 0; dx < dockLength; dx += 3) {
      const rx = dockStartX - dx;
      const rz = dockStartZ + side;
      const ry = dockY - Math.floor(dx / 6) + 2;
      v.set(rx, ry, rz, "#6a5a42", "matte");
      v.set(rx, ry + 1, rz, "#6a5a42", "matte");
    }
  }
  
  // End cap of dock
  const endX = dockStartX - dockLength;
  v.box(endX, dockY - 1, dockStartZ - 1,
        endX, dockY - 1, dockStartZ + 1,
        "#8b7355", "matte");

  // === SEA FOAM CRESTING AGAINST ROCKS ===
  for (let x = -22; x <= 22; x++) {
    for (let z = -18; z <= 18; z++) {
      const distCenter = Math.sqrt(x ** 2 + z ** 2);
      if (distCenter > 14) continue;
      if (distCenter < 5) continue;
      
      // Check if near cliff edge
      let onCliff = false;
      for (let y = cliffBase; y <= cliffTop; y++) {
        // Quick hull check approximation
        const hx = x / 18, hz = z / 14;
        if (hx * hx + hz * hz < 1) { onCliff = true; break; }
      }
      
      if (onCliff && Math.random() < 0.15) {
        const foamY = waterLevel + Math.floor(Math.sin(x * 0.5) * 0.3 * Math.cos(z * 0.5));
        v.set(x, foamY, z, "#e8f0f4", "matte");
      }
    }
  }

  // === SMALL ROCKS IN WATER ===
  for (let i = 0; i < 25; i++) {
    const rx = Math.floor(-60 + Math.random() * 120);
    const rz = Math.floor(-60 + Math.random() * 120);
    const rd = Math.sqrt((rx - towerCenterX) ** 2 + (rz - towerCenterZ) ** 2);
    if (rd < 6) continue;
    
    const rockSize = 1 + Math.floor(Math.random() * 3);
    const ry = waterLevel - 1;
    
    for (let dx = -rockSize; dx <= rockSize; dx++) {
      for (let dz = -rockSize; dz <= rockSize; dz++) {
        if (Math.abs(dx) + Math.abs(dz) <= rockSize + 1) {
          v.set(rx + dx, ry + Math.floor(Math.random() * 2), rz + dz,
                Math.random() < 0.5 ? basaltVariant() : rockVariant(), "matte");
        }
      }
    }
  }

  // === KELP SEAWEEED NEAR ROCKS ===
  for (let i = 0; i < 30; i++) {
    const kx = Math.floor(-20 + Math.random() * 40);
    const kz = Math.floor(-20 + Math.random() * 40);
    const kd = Math.sqrt((kx - towerCenterX) ** 2 + (kz - towerCenterZ) ** 2);
    if (kd < 5 || kd > 12) continue;
    
    const kelpHeight = 3 + Math.floor(Math.random() * 4);
    for (let ky = 0; ky < kelpHeight; ky++) {
      const sway = Math.floor(Math.sin(ky * 0.8 + i) * 0.5);
      v.set(kx + sway, waterLevel - 2 - ky, kz + sway, "#2d5a27", "matte");
    }
  }

  // === MANGROSE-STYLE ROOTS AT CLIFF BASE ===
  for (let angle = 0; angle < 360; angle += 20) {
    const rad = angle * Math.PI / 180;
    const rr = 4.5;
    const rootStartY = cliffTop - 2;
    
    for (let d = 0; d < 6; d++) {
      const rw = rr + d * 0.5 + Math.sin(d * 0.5) * 0.3;
      const wx = Math.round(towerCenterX + Math.cos(rad) * rw);
      const wz = Math.round(towerCenterZ + Math.sin(rad) * rw);
      const wy = rootStartY - d * 1.5;
      if (wy >= cliffBase - 2) {
        v.set(wx, Math.round(wy), wz, "#8b7355", "matte");
      }
    }
  }

  // === BIRDS (simple V shapes) ===
  const birdPositions = [
    { x: -15, y: 40, z: -10 },
    { x: -12, y: 42, z: -8 },
    { x: 10, y: 38, z: 15 },
    { x: 13, y: 41, z: 17 },
    { x: -8, y: 45, z: -20 },
    { x: 5, y: 44, z: -25 },
  ];
  
  birdPositions.forEach(bp => {
    v.set(bp.x, bp.y, bp.z, "#2a2a2a", "matte");
    v.set(bp.x - 1, bp.y + 1, bp.z, "#2a2a2a", "matte");
    v.set(bp.x + 1, bp.y + 1, bp.z, "#2a2a2a", "matte");
  });
}
function build(v) {
  const colors = [
    "#8B7355", "#6B5B4F", "#A09075", "#705030", "#5C4033",
    "#D8C8A8", "#F5E6C8", "#3D2E1F", "#2F2215", "#684931"
  ];
  
  // === TERRAIN & SNOWY GROUND ===
  const groundSize = 32;
  for (let x = -groundSize; x <= groundSize; x += 2) {
    for (let z = -groundSize; z <= groundSize; z += 2) {
      const noise = Math.floor(Math.random() * 3);
      const y = Math.floor(Math.random() * 2);
      // Base terrain with slight elevation
      if (Math.random() < 0.9) {
        v.set(x, 0, z, "#FFFFFF"); // snow
        if (Math.random() < 0.5) {
          v.set(x, 1, z, "#F0F0F0"); // light variation
        }
      }
      // Stone foundation blocks visible at edges
      if (Math.abs(x) > groundSize - 3) {
        v.set(x, -1, z, "#707070");
        v.set(x, -2, z, "#585858");
      }
    }
  }
  
  // === STEPPED STONE FOUNDATION ===
  const foundationY = 1;
  v.hollowBox(-8, foundationY, -10, 8, foundationY + 3, 10, "#808080", "matte");
  v.box(-8, foundationY + 1, -10, 8, foundationY + 1, 10, "#808080", "matte");
  v.box(-8, foundationY + 2, -10, 8, foundationY + 2, 10, "#909090", "matte");
  
  // Stone foundation perimeter
  for (let x = -8; x <= 8; x++) {
    for (let z = -10; z <= 10; z += 3) {
      v.set(x, foundationY, z, Math.random() < 0.3 ? "#656565" : "#7C7C7C", "matte");
    }
  }
  
  // === WOODEN STEPS (front entrance at +z) ===
  for (let s = 0; s < 3; s++) {
    const stepY = foundationY + 1 + s;
    v.box(-4, stepY, 11, 4, stepY, 11, "#8B6C48", "matte");
    v.box(-4, stepY, 12, 4, stepY, 12, "#7A5C38", "matte"); // step front
  }
  
  // === FIREWOOD STACK ===
  const woodX = -12;
  const woodZ = 12;
  for (let row = 0; row < 3; row++) {
    const layerY = 2 + row;
    const baseZ = woodZ + row;
    for (let log = 0; log < 3; log++) {
      v.set(woodX - 2 + log, layerY, baseZ, colors[Math.floor(Math.random() * 5)], "matte");
      v.set(woodX - 2 + log, layerY + 0.5, baseZ, colors[Math.floor(Math.random() * 5)], "matte");
    }
  }
  // Wood ends
  v.line(woodX - 3, 2, 12, woodX - 3, 4, 12, "#5C4033", "matte");
  v.line(woodX - 1, 4, 12, woodX - 1, 2, 14, "#6B5B4F", "matte");
  
  // === MAIN CHALET STRUCTURE ===
  const houseX = 0;
  const houseZ = 0;
  const houseWidth = 14;
  const houseDepth = 12;
  const wallHeight = 10;
  const foundationY2 = 2;
  
  // Timber frame corners and posts
  const postSize = 2;
  const postColors = ["#3E2723", "#4E342E", "#5D4037", "#6B4423"];
  
  // Corner posts
  for (let y = foundationY2; y <= wallHeight; y++) {
    v.box(houseX - houseWidth/2, y, houseZ - houseDepth/2, 
          houseX - houseWidth/2 + postSize, y, houseZ - houseDepth/2 + postSize, 
          postColors[Math.floor(Math.random() * postColors.length)], "matte");
    v.box(houseX + houseWidth/2 - postSize, y, houseZ - houseDepth/2, 
          houseX + houseWidth/2 + 1, y, houseZ - houseDepth/2 + postSize, 
          postColors[Math.floor(Math.random() * postColors.length)], "matte");
    v.box(houseX - houseWidth/2, y, houseZ + houseDepth/2 - postSize, 
          houseX - houseWidth/2 + postSize, y, houseZ + houseDepth/2 + 1, 
          postColors[Math.floor(Math.random() * postColors.length)], "matte");
    v.box(houseX + houseWidth/2 - postSize, y, houseZ + houseDepth/2 - postSize, 
          houseX + houseWidth/2, y, houseZ + houseDepth/2 + 1, 
          postColors[Math.floor(Math.random() * postColors.length)], "matte");
  }
  
  // Horizontal timber beams
  for (let z = houseZ - houseDepth/2; z <= houseZ + houseDepth/2; z += 5) {
    v.box(houseX - houseWidth/2, 5, z, 
          houseX + houseWidth/2, 5, z, "#4A3225", "matte");
    v.box(houseX - houseWidth/2, 8, z, 
          houseX + houseWidth/2, 8, z, "#523A2A", "matte");
  }
  
  for (let x = houseX - houseWidth/2; x <= houseX + houseWidth/2; x += 6) {
    v.box(x, 5, houseZ - houseDepth/2, 
          x, 5, houseZ + houseDepth/2, "#4A3225", "matte");
    v.box(x, 8, houseZ - houseDepth/2, 
          x, 8, houseZ + houseDepth/2, "#523A2A", "matte");
  }
  
  // Wall panels (cream/light-wood)
  for (let x = houseX - houseWidth/2 + 3; x <= houseX + houseWidth/2 - 3; x += 3) {
    for (let z = houseZ - houseDepth/2 + 3; z <= houseZ + houseDepth/2 - 3; z += 3) {
      const wallColor = ["#E8D5B7", "#F0E0C8", "#F5E6C8", "#D8C4A8"][Math.floor(Math.random() * 4)];
      v.set(x, wallHeight - 2, z, wallColor, "matte");
      v.set(x, wallHeight - 3, z, wallColor, "matte");
      v.set(x, wallHeight - 4, z, wallColor, "matte");
    }
  }
  
  // === FRONT WALL WINDOWS & DOOR ===
  const doorX = houseX;
  const doorZ = houseZ + houseDepth/2;
  
  // Door frame
  v.box(doorX - 1, foundationY2, doorZ, doorX + 1, foundationY2 + 5, doorZ, "#3E2723", "matte");
  v.box(doorX - 1, foundationY2 + 5, doorZ, doorX + 1, doorX + 1, doorZ, "#2D1F18", "matte"); // lintel
  
  // Door
  for (let y = foundationY2 + 1; y < foundationY2 + 5; y++) {
    for (let dx = -1; dx <= 1; dx++) {
      v.set(doorX + dx, y, doorZ + 1, "#4A3528", "matte");
    }
  }
  
  // Door handle and warm light
  v.set(doorX + 1, foundationY2 + 4, doorZ + 2, "#8A6835", "matte"); // handle
  v.line(doorX, foundationY2 + 3, doorZ - 1, doorX, foundationY2 + 3, doorZ + 1, "#FF8C00", "emissive"); // threshold glow
  
  // Windows on front facade
  const windowWidth = 3;
  const windowHeight = 3;
  const windowY2 = foundationY2 + 4;
  const winOffset = 4;
  
  // First floor windows
  for (let wx = -6; wx <= 6; wx += 8) {
    const wx2 = houseX + wx;
    // Window frame
    v.box(wx2 - 2, windowY2, doorZ, wx2 + 2, windowY2 + 3, doorZ + 1, "#5C4033", "matte");
    // Glass panes
    v.set(wx2 - 1, windowY2 + 1, doorZ + 1, "#A8D8E8", "glass");
    v.set(wx2, windowY2 + 1, doorZ + 1, "#B8E8F8", "glass");
    v.set(wx2 - 1, windowY2 + 2, doorZ + 1, "#B8E8F8", "glass");
    v.set(wx2, windowY2 + 2, doorZ + 1, "#A8D8E8", "glass");
    // Warm interior glow
    v.line(wx2 - 1, windowY2 + 1, doorZ, wx2 - 1, windowY2 + 1, doorZ - 1, "#FFCC80", "emissive");
    v.set(wx2, windowY2 + 1, doorZ - 1, "#FFAA50", "emissive");
  }
  
  // === BALCONY (second story front) ===
  const balconyY = wallHeight + 1;
  const balconyDepth = 3;
  const balconyZ = houseZ + houseDepth/2;
  
  // Balcony floor
  v.box(houseX - 8, balconyY, balconyZ - 2, houseX + 8, balconyY, balconyZ + 2, "#6B5030", "matte");
  v.box(houseX - 8, balconyY, balconyZ - 2, houseX + 8, balconyY, balconyZ - 2, "#6B5030", "matte"); // floor edge
  
  // Balcony railing posts and wood
  for (let px = -8; px <= 8; px += 2) {
    v.box(px - 0.5, balconyY, balconyZ - 2, px + 0.5, balconyY + 3, balconyZ - 2, "#4A3528", "matte");
  }
  // Railing top rail
  v.box(houseX - 9, balconyY + 3, balconyZ - 2, houseX + 9, balconyY + 3, balconyZ - 2, "#3E2723", "matte");
  v.box(houseX - 9, balconyY + 3, balconyZ - 3, houseX + 9, balconyY + 3, balconyZ - 3, "#2D1F18", "matte");
  
  // Decorative carved railing panels
  for (let px = -6; px <= 6; px += 4) {
    v.set(px - 1, balconyY + 1, balconyZ - 3, "#5C4430", "matte");
    v.set(px, balconyY + 1, balconyZ - 3, "#6B5040", "matte");
    v.set(px + 1, balconyY + 1, balconyZ - 3, "#5C4430", "matte");
  }
  
  // Balcony door
  v.box(houseX - 1, foundationY2 + 4, balconyZ - 1, houseX + 1, foundationY2 + 7, balconyZ, "#4A3528", "matte");
  v.set(houseX, foundationY2 + 5, balconyZ - 1, "#783A28", "matte"); // door
  // Carved balcony decorations
  v.set(houseX - 4, balconyY - 1, balconyZ, "#684830", "matte");
  v.set(houseX + 4, balconyY - 1, balconyZ, "#684830", "matte");
  v.set(houseX, balconyY - 1, balconyZ, "#684830", "matte");
  
  // === STEEP A-FRAME ROOF ===
  const roofPeakHeight = 24;
  const roofSlopeY = foundationY2 + wallHeight;
  const roofOverhang = 4;
  const roofWidth = houseWidth + roofOverhang * 2;
  const roofHalfWidth = roofWidth / 2;
  
  // Roof peak beam
  v.line(houseX, roofPeakHeight, houseZ - houseDepth/2, houseX, roofPeakHeight, houseZ + houseDepth/2, 
         "#2D1F18", "matte");
  
  // Build roof slopes from peak
  for (let y = roofPeakHeight - 1; y >= roofSlopeY; y--) {
    const slopeHeight = roofPeakHeight - y;
    const slopeHalfWidth = Math.floor(slopeHeight * 0.8) - 2;
    
    for (let x = houseX - slopeHalfWidth - roofOverhang; x <= houseX + slopeHalfWidth + roofOverhang; x += 2) {
      for (let z = houseZ - houseDepth/2 - roofOverhang; z <= houseZ + houseDepth/2 + roofOverhang; z += 2) {
        // Calculate roof surface
        if (Math.floor(Math.abs(x - houseX) * 1.25) === slopeHeight) {
          const roofColor = ["#2C2416", "#382E22", "#1F180F", "#2D2418"][Math.floor(Math.random() * 4)];
          v.set(x, y, z, roofColor, "matte");
        }
      }
    }
  }
  
  // Roof ridge
  v.box(houseX - 1, roofPeakHeight, houseZ - houseDepth/2 - 3, 
        houseX + 1, roofPeakHeight, houseZ + houseDepth/2 + 3, "#1A150E", "matte");
  
  // === ROOF SNOW DRIFTS & ICICLES ===
  for (let x = houseX - roofHalfWidth - 2; x <= houseX + roofHalfWidth + 2; x += 2) {
    for (let z = houseZ - houseDepth/2 - roofOverhang; z <= houseZ + houseDepth/2 + roofOverhang; z += 2) {
      const slopeHeight = roofPeakHeight - (foundationY2 + wallHeight);
      const halfWidth = Math.floor(slopeHeight * 0.8);
      const distanceFromPeak = Math.abs(x - houseX);
      const roofY = roofPeakHeight - Math.floor(distanceFromPeak * 1.25);
      
      if (roofY >= foundationY2 + wallHeight) {
        // Snow on roof edge and drift accumulation
        if (distanceFromPeak > halfWidth - 3 || Math.abs(z - houseZ) > houseDepth/2 - 2) {
          v.set(x, roofY + 1, z, "#FFFFFF", "matte");
          v.set(x, roofY + 2, z, "#F0F0F0", "matte");
          
          // Icicles along eaves
          if (distanceFromPeak > halfWidth - 2 && Math.abs(z - houseZ) < houseDepth/2 - 2) {
            const icicleLength = Math.floor(Math.random() * 3) + 1;
            for (let ic = 0; ic < icicleLength; ic++) {
              v.set(x, roofY - 1 - ic, z, "#B8D8E8", "glass");
            }
          }
        }
      }
    }
  }
  
  // Snow cap on roof peak
  v.box(houseX - 3, roofPeakHeight, houseZ - 3, houseX + 3, roofPeakHeight + 2, houseZ + 3, "#FFFFFF", "matte");
  
  // === CHIMNEY ===
  const chimneyX = 6;
  const chimneyZ = 4;
  const chimneyBaseY = foundationY2 + wallHeight - 6;
  const chimneyHeight = 14;
  
  // Chimney base through roof
  v.set(chimneyX, roofPeakHeight - 2, chimneyZ, "#6A5A4A", "matte");
  
  // Chimney shaft
  for (let y = chimneyBaseY; y < chimneyBaseY + chimneyHeight; y++) {
    v.box(chimneyX, y, chimneyZ - 2, chimneyX + 2, y, chimneyZ + 2, "#786858", "matte");
    for (let dx = 0; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        v.set(chimneyX + dx, y, chimneyZ + dz, Math.random() < 0.2 ? "#685848" : "#887868", "matte");
      }
    }
  }
  
  // Chimney cap
  v.box(chimneyX - 1, chimneyBaseY + chimneyHeight, chimneyZ - 3, 
        chimneyX + 3, chimneyBaseY + chimneyHeight + 1, chimneyZ + 3, "#5C4C3C", "matte");
  
  // === SMOKE TRAIL (curling upward) ===
  const smokeStartY = chimneyBaseY + chimneyHeight + 1;
  for (let i = 0; i < 25; i++) {
    const smY = smokeStartY + i;
    const smX = chimneyX + Math.sin(i * 0.5) * 2 + (Math.random() - 0.5) * 2;
    const smZ = chimneyZ + Math.cos(i * 0.3) * 1 + (Math.random() - 0.5);
    const smSize = Math.max(1, 4 - Math.floor(i / 4));
    
    for (let dx = -smSize; dx <= smSize; dx++) {
      for (let dy = -smSize; dy <= smSize; dy++) {
        for (let dz = -smSize; dz <= smSize; dz++) {
          if (Math.random() < 0.3) {
            const smokeColor = ["#C0C0C0", "#D0D0D0", "#A0A0A0", "#B8B8B8"][Math.floor(Math.random() * 4)];
            v.set(Math.floor(smX + dx), smY + dy, Math.floor(smZ + dz), smokeColor, "matte");
          }
        }
      }
    }
  }
  
  // === PINE TREES (snow-dusted evergreens) ===
  const treePositions = [
    [-25, 8, 0], [-28, -8, -5], [-22, -10, 8],
    [25, 8, 0], [28, -8, -5], [22, -10, 8],
    [0, -28, 5], [-15, -25, 10], [15, -25, 10],
    [-30, 0, 15], [30, 0, 15], [-10, -30, -10]
  ];
  
  for (const [tx, tz, ty] of treePositions) {
    buildTree(v, tx, ty, tz);
  }
  
  // === SIDE WALL WINDOWS (back and sides) ===
  // Back wall (-z side)
  for (let wx = -4; wx <= 4; wx += 8) {
    v.box(houseX + wx - 2, foundationY2 + 4, houseZ - houseDepth/2, 
          houseX + wx + 2, foundationY2 + 7, houseZ - houseDepth/2 - 1, "#4A3528", "matte");
    v.set(houseX + wx, foundationY2 + 5, houseZ - houseDepth/2, "#783A28", "matte"); // back door
    // Back windows
    v.set(houseX + wx - 1, foundationY2 + 5, houseZ - houseDepth/2 - 1, "#B8D8E8", "glass");
    v.set(houseX + wx, foundationY2 + 5, houseZ - houseDepth/2 - 1, "#A8D8E8", "glass");
  }
  
  // === LEFT WALL WINDOWS ===
  for (let wy = 4; wy <= 6; wy++) {
    v.box(houseX - houseWidth/2 - 1, foundationY2 + wy, houseZ - houseDepth/2, 
          houseX - houseWidth/2, foundationY2 + wy + 2, houseZ + houseDepth/2, "#4A3528", "matte");
    v.set(houseX - houseWidth/2, foundationY2 + wy + 1, houseZ, "#B8E8F8", "glass");
  }
  
  // === RIGHT WALL WINDOWS ===
  for (let wy = 4; wy <= 6; wy++) {
    v.box(houseX + houseWidth/2, foundationY2 + wy, houseZ - houseDepth/2, 
          houseX + houseWidth/2 + 1, foundationY2 + wy + 2, houseZ + houseDepth/2, "#4A3528", "matte");
    v.set(houseX + houseWidth/2 + 1, foundationY2 + wy + 1, houseZ, "#B8E8F8", "glass");
  }
  
  // === ADDITIONAL BALCONY DETAILS ===
  // Decorative brackets under balcony
  for (let bx = -6; bx <= 6; bx += 2) {
    v.set(houseX + bx, foundationY2 + wallHeight - 1, balconyZ - 2, "#3E2723", "matte");
  }
  
  // Window shutters
  for (let wx = -6; wx <= 6; wx += 8) {
    v.set(houseX + wx - 3, foundationY2 + 5, doorZ + 1, "#5C4430", "matte"); // left shutter
    v.set(houseX + wx + 3, foundationY2 + 5, doorZ + 1, "#5C4430", "matte"); // right shutter
  }
  
  // Door mat
  for (let mx = -2; mx <= 2; mx++) {
    for (let mz = -2; mz <= 2; mz++) {
      v.set(houseX + mx, foundationY2, doorZ + 2, "#5C4430", "matte");
    }
  }
  
  // === PINE TREE FUNCTION ===
  function buildTree(v, cx, cy, cz) {
    const treeHeight = 8 + Math.floor(Math.random() * 6);
    
    // Trunk
    const trunkRadius = 1 + Math.floor(Math.random() * 2);
    for (let y = cy; y < cy + trunkRadius; y++) {
      for (let dx = -trunkRadius; dx <= trunkRadius; dx++) {
        for (let dz = -trunkRadius; dz <= trunkRadius; dz++) {
          if (dx * dx + dz * dz <= trunkRadius * trunkRadius) {
            v.set(cx + dx, y, cz + dz, "#5C4033", "matte");
          }
        }
      }
    }
    
    // Tree layers (conical)
    for (let layer = 0; layer < treeHeight; layer++) {
      const layerY = cy + trunkRadius + layer;
      const layerWidth = Math.max(1, Math.floor((treeHeight - layer) * 0.8) + 1);
      
      for (let dx = -layerWidth; dx <= layerWidth; dx++) {
        for (let dz = -layerWidth; dz <= layerWidth; dz++) {
          if (Math.abs(dx) + Math.abs(dz) <= layerWidth + 1) {
            const needSnow = Math.random() < 0.4 || layer > treeHeight - 3;
            const treeColor = needSnow ? (Math.random() < 0.5 ? "#A0E0B0" : "#F0F0F0") : "#2D4822";
            v.set(cx + dx, layerY, cz + dz, treeColor, "matte");
          }
        }
      }
    }
    
    // Top cone
    for (let dx = -2; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        if (Math.abs(dx) + Math.abs(dz) <= 2) {
          const topColor = Math.random() < 0.3 ? "#FFFFFF" : "#3D5832";
          v.set(cx + dx, cy + trunkRadius + treeHeight, cz + dz, topColor, "matte");
        }
      }
    }
    
    // Snow accumulation at base
    for (let dx = -3; dx <= 3; dx++) {
      for (let dz = -3; dz <= 3; dz++) {
        if (dx * dx + dz * dz <= 9) {
          v.set(cx + dx, cy, cz + dz, "#F5F5F5", "matte");
        }
      }
    }
  }
}
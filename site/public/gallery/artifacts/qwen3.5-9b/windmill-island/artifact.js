function build(v) {
  // Seed for pseudo-random variation
  Math.seed(42);

  // === FLOATING ISLAND BASE ===
  const isleX = 0, isleY = 0, isleZ = 0;
  const islandRadius = 40;

  // Clear previous scene
  v.clear(-64, 0, -64);
  v.clear(64, 0, -64);

  // Generate organic island shape
  for (let x = -30; x <= 30; x += 1) {
    for (let z = -30; z <= 30; z += 1) {
      const dx = x / islandRadius;
      const dz = z / islandRadius;
      const dist = Math.sqrt(dx * dx + dz * dz);
      
      // Top layer (y = 0 to positive) - grassy/dirt
      const topHeight = dist * dist * (0.8 + (Math.random() * 0.5));
      for (let y = -2; y <= topHeight; y += 1) {
        if (y <= 0) {
          // Rocky underside and foundation
          const rockColor = Math.random() < 0.5 
            ? '#6b5a4a' // dark wood/stone
            : '#8b7355'; // lighter stone
          if (y < -15) {
            v.set(x, y, z, rockColor, 'matte'); // deep rock
          } else if (y < 0) {
            v.set(x, y, z, '#7a6a52', 'matte'); // transition rock
          } else {
            v.set(x, y, z, '#8c7b66', 'matte'); // stone/dirt
          }
        } else {
          // Grass surface
          const grassColor = Math.random() < 0.3 
            ? '#5a8c4a' // medium green
            : Math.random() < 0.6 
              ? '#7a9c5a' // lighter green
              : '#4a6c3a'; // darker green
          v.set(x, y, z, grassColor, 'matte');
        }
      }
      
      // Add hanging vines and roots where island edges
      if (dist > 28 && dist < 36 && topHeight > 5) {
        // Hanging vines from top
        for (let vy = topHeight - 1; vy > 0; vy--) {
          if (Math.random() < 0.15) {
            // Vine vine downward
            const vineCol = Math.random() < 0.7 
              ? '#4a7c3a' // mid green
              : '#5a8c4a'; 
            v.set(x + 2, vy, z, vineCol, 'matte');
          }
        }
        
        // Deep roots hanging down from bottom
        const rockY = topHeight - Math.random() * 5;
        for (let y = rockY - 1; y > -18; y--) {
          if (Math.random() < 0.1) {
            // Root strands hanging down
            const rootColor = '#5a4a3a';
            v.set(x + 3, y, z, rootColor, 'matte');
          }
        }
      }

      // Boulder decorations on the rock face
      if (dist > 22 && dist < 30 && y < topHeight) {
        if (Math.random() < 0.3 && y < 2) {
            v.set(x + 1, y, z + 1, '#6a5544', 'matte');
        }
      }
    }
  }

  // === WATERFALL AND POOL ===
  // Pool of water on the island top
  for (let x = -28; x <= 28; x += 1) {
    for (let z = -28; z <= 28; z += 1) {
      const dx = x / 35;
      const dz = z / 35;
      const dist = Math.sqrt(dx * dx + dz * dz);
      
      if (dist < 15 && Math.random() < 0.6) {
        const waterColor = Math.random() < 0.5 
          ? '#4a9eff' // blue
          : '#5aafff'; // cyan-blue
        v.set(x, 1, z, waterColor, 'glass');
      }
      
      // Rocky pool edges
      if (dist >= 14 && dist < 20) {
        v.set(x, 0, z, '#7a6b55', 'matte');
      }
    }
  }

  // Main waterfall over the cliff edge
  const waterfallX = 35;
  for (let z = -20; z <= 20; z += 1) {
    const dz = z / 25;
    const dist = Math.sqrt((dz * dz));
    
    if (dist < 0.9 && Math.random() < 0.4) {
      // Falling water
      let wy = 10;
      for (let y = 5; y < 25; y++) {
        // Water droplet trail
        if (Math.random() < 0.5) {
          const waterColor = Math.random() < 0.6 
            ? '#3a8edf' // water blue
            : '#4a9fff'; // falling blue
          v.set(waterfallX + (Math.random() * 2 - 1), y, z, waterColor, 'glass');
        }
        wy--;
      }
    }
  }

  // Waterfall foam at the lip
  for (let z = -22; z <= 22; z += 1) {
    if (Math.random() < 0.6) {
      v.set(waterfallX, 4, z, '#ffffff', 'glass');
      v.set(waterfallX, 5, z, '#d0d0d0', 'matte');
    }
  }

  // Rock cascade over the waterfall
  for (let z = -20; z <= 20; z += 2) {
    for (let y = -5; y < 10; y++) {
      if (Math.random() < 0.3) {
        v.set(waterfallX, y, z, '#6b5a4a', 'matte');
      }
    }
  }

  // === TREE FRAMING ===
  // Stylized tree on the left side
  const treeX = -28, treeZ = -15;
  for (let y = 0; y < 8; y++) {
    const leaves = 8 - Math.abs(y - 5);
    for (let lx = -leaves + 2; lx < leaves; lx += 2) {
      for (let lz = -leaves + 2; lz < leaves; lz += 2) {
        if (Math.random() < 0.7) {
          const leafColor = Math.random() < 0.5 
            ? '#5a8c4a' // green
            : '#4a7c3a'; // darker green
          v.set(treeX + lx, 5 + y, treeZ + lz, leafColor, 'matte');
        }
      }
    }
    // Tree trunk
    v.set(treeX, y, treeZ, '#4a3a2a', 'matte');
    v.set(treeX + 1, y, treeZ + 1, '#4a3a2a', 'matte');
    v.set(treeX + 1, y, treeZ, '#4a3a2a', 'matte');
    v.set(treeX - 1, y, treeZ + 1, '#4a3a2a', 'matte');
  }

  // Small shrub on the right
  const shrubX = 18, shrubZ = 18;
  for (let y = 0; y < 4; y++) {
    for (let lx = -3; lx < 3; lx += 1) {
      for (let lz = -3; lz < 3; lz += 1) {
        if (lx * lx + lz * lz <= 4 && Math.random() < 0.6) {
          const shrubColor = Math.random() < 0.7 
            ? '#6a9c5a' // light green
            : '#5a8c4a'; // darker
          v.set(shrubX + lx, 4 + y, shrubZ + lz, shrubColor, 'matte');
        }
      }
    }
  }

  // === COBBLESTONE PATH TO WINDMILL ===
  const pathX = 25, pathZ = 0;
  for (let i = 0; i < 20; i++) {
    // Snaking path around island
    const px = pathX + Math.sin(i * 0.3) * 8;
    const pz = pathZ + Math.cos(i * 0.3) * 8;
    for (let y = -1; y <= 1; y++) {
      v.set(Math.floor(px), 2 + y, Math.floor(pz), '#8b7c6e', 'matte');
      v.set(Math.floor(px) + 1, 2 + y, Math.floor(pz), '#7b6c5e', 'matte');
    }
  }

  // === WINDMILL TOWER ===
  const windmillX = 25, windmillZ = 0;

  // Foundation platform
  for (let fx = windmillX - 5; fx <= windmillX + 5; fx += 1) {
    for (let fz = windmillZ - 5; fz <= windmillZ + 5; fz += 1) {
      v.set(fx, 0, fz, '#5a4b3a', 'matte');
    }
  }

  // Tower base (stone cylinders)
  const towerBaseRadius = 3;
  for (let y = 0; y < 4; y++) {
    for (let bx = -towerBaseRadius; bx <= towerBaseRadius; bx += 1) {
      for (let bz = -towerBaseRadius; bz <= towerBaseRadius; bz += 1) {
        if (bx * bx + bz * bz <= towerBaseRadius * towerBaseRadius && Math.random() < 0.9) {
          v.set(windmillX + bx, 4 + y, windmillZ + bz, '#6a5a4a', 'matte');
        }
      }
    }
  }

  // Main tower (tapering columns)
  for (let y = 4; y < 16; y++) {
    const tRadius = (16 - y) / 2;
    const baseRadius = Math.max(1, towerBaseRadius - (y - 4) / 4);
    
    for (let bx = -baseRadius; bx <= baseRadius; bx += 1) {
      for (let bz = -baseRadius; bz <= baseRadius; bz += 1) {
        if (bx * bx + bz * bz <= baseRadius * baseRadius) {
          const rand = Math.random();
          if (y < 9) {
            // Lower tower - dark stone
            const rand2 = Math.random();
            v.set(windmillX + bx, y, windmillZ + bz, rand2 < 0.4 
              ? '#5a4a3a' // dark stone
              : '#6a5a4a'); // lighter stone
          } else if (y < 13) {
            // Upper tower - wood/timber mix
            v.set(windmillX + bx, y, windmillZ + bz, rand < 0.6 
              ? '#4a3a2a' // dark wood
              : '#5a4a3a'); // lighter wood
          }
        }
      }
    }
  }

  // Doorway with warm emissive light
  v.clear(windmillX, 10, windmillZ);
  v.clear(windmillX - 1, 10, windmillZ);
  v.clear(windmillX + 1, 10, windmillZ);
  v.clear(windmillX - 1, 11, windmillZ);
  v.clear(windmillX + 1, 11, windmillZ);
  
  // Door frame
  for (let dy = 10; dy <= 11; dy++) {
    v.set(windmillX + 2, dy, windmillZ, '#3a2a1a', 'matte');
    v.set(windmillX - 2, dy, windmillZ, '#3a2a1a', 'matte');
  }
  for (let dx = 10; dx <= 11; dx++) {
    v.set(windmillX, dx, windmillZ - 2, '#3a2a1a', 'matte');
    v.set(windmillX, dx, windmillZ + 2, '#3a2a1a', 'matte');
  }
  v.set(windmillX, 9, windmillZ - 1, '#4a3a2a', 'matte');
  v.set(windmillX, 12, windmillZ - 1, '#4a3a2a', 'matte');

  // Warm emissive door light
  v.set(windmillX, 10, windmillZ, '#ff9933', 'emissive');
  v.set(windmillX, 10, windmillZ + 1, '#ff8822', 'emissive');
  v.set(windmillX, 11, windmillZ, '#ffaa44', 'emissive');
  v.set(windmillX, 10, windmillZ - 1, '#ee8822', 'emissive');

  // Windows on upper tower
  for (let w = 14; w <= 15; w++) {
    // Front window
    v.set(windmillX - 1, w, windmillZ - 1, '#6a4a3a', 'glass');
    // Right side window
    v.set(windmillX + 1, w, windmillZ - 1, '#6a4a3a', 'glass');
    // Left side window
    v.set(windmillX - 1, w, windmillZ + 1, '#6a4a3a', 'glass');
    // Right side window
    v.set(windmillX + 1, w, windmillZ + 1, '#6a4a3a', 'glass');
    
    // Warm window light in the evening
    v.set(windmillX - 1, w, windmillZ, '#ffcc66', 'emissive');
    v.set(windmillX + 1, w, windmillZ, '#ffcc66', 'emissive');
  }

  // Arched doorway detail
  for (let ly = 10; ly < 12; ly++) {
    // Stone arch
    v.set(windmillX - 2, ly, windmillZ, '#5a4a3a', 'matte');
    v.set(windmillX + 2, ly, windmillZ, '#5a4a3a', 'matte');
    
    // Arch curve
    if (ly === 11) {
      v.set(windmillX, ly, windmillZ - 1, '#5a4a3a', 'matte');
    }
  }

  // === CONICAL SHINGLED ROOF ===
  const roofY = 16;
  for (let ry = 0; ry < 5; ry++) {
    // Roof radius decreases toward top
    const r = 5 - ry;
    for (let rx = -r - 1; rx <= r + 1; rx += 1) {
      for (let rz = -r - 1; rz <= r + 1; rz += 1) {
        // Conical shape
        const dist = Math.sqrt(rx * rx + rz * rz);
        if (dist <= r + 2 && Math.random() < 0.9) {
          const isRandom = Math.random() < 0.8;
          if (isRandom) {
            // Shingled roof with varied colors
            v.set(windmillX + rx, roofY + ry, windmillZ + rz, '#' + Math.floor(Math.random() * 255).toString(16).padStart(2,'0') + '6b' + Math.floor(Math.random() * 255).toString(16).padStart(2,'0')).replace('a', '4').replace(c, '3').replace(d, '5'); // gray
          } else {
            // Dark shingles for definition
            v.set(windmillX + rx, roofY + ry, windmillZ + rz, '#4a3a2a', 'matte');
          }
        }
      }
    }
    // Roof apex
    v.set(windmillX, roofY + 4, windmillZ, '#5a4a3a', 'matte');
    v.set(windmillX + 1, roofY + 4, windmillZ, '#4a3a2a', 'matte');
    v.set(windmillX - 1, roofY + 4, windmillZ, '#4a3a2a', 'matte');
    v.set(windmillX, roofY + 4, windmillZ + 1, '#4a3a2a', 'matte');
    v.set(windmillX, roofY + 4, windmillZ - 1, '#4a3a2a', 'matte');
  }

  // === WINDMILL SAILS (Four Angled) ===
  const hubY = 15;

  // Central hub
  for (let hx = -1; hx <= 1; hx += 1) {
    for (let hz = -1; hz <= 1; hz += 1) {
      v.set(windmillX + hx, hubY, windmillZ + hz, '#3a2a1a', 'matte');
    }
  }
  v.set(windmillX, hubY + 1, windmillZ, '#4a3a2a', 'matte');

  // Four angled sails
  const sailCount = 4;
  const sailAngle = 90;
  const sailLength = 4;

  for (let s = 0; s < sailCount; s++) {
    const angle = sailAngle * s;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);

    // Front sail (canvas material for transparency)
    for (let sl = 0; sl < sailLength; sl++) {
      const sx = Math.sin(angle * s) * sl;
      const sz = Math.cos(angle * sl) * sl;
      
      // Sail frame
      for (let sy = 0; sy < 3; sy++) {
        // Dark wood frame edges
        v.set(windmillX + Math.floor(sx) + (-1 * s), hubY + sl, windmillZ + Math.floor(sz), '#3a2a1a', 'matte');
      }

      // Pale canvas cloth (semi-transparent glass for sail effect)
      v.set(windmillX, hubY + sl + 1, windmillZ, '#e8f4e6', 'glass');
    }

    // Back sail frame
    for (let sl = 0; sl < sailLength; sl++) {
      const sx = Math.sin(angle + Math.PI) * sl;
      const sz = Math.cos(angle + sl + Math.PI) * sl;
      
      // Wooden backing
      for (let sy = 0; sy < 3; sy++) {
        v.set(windmillX + Math.floor(sx) + s, hubY + sl, windmillZ + Math.floor(sz), '#4a3a2a', 'matte');
      }
    }
  }

  // === ADDITIONAL DECORATIONS ===
  
  // Rocks framing the island
  for (let rx = [-25, -32, 38, 28];) {

  }

  // More rocks strategically placed
  const rockPositions = [
    [-12, 0, -28],
    [15, 0, -24],
    [-22, 0, 22],
    [28, 0, 18]
  ];

  rockPositions.forEach(pos => {
    const [rx, rz] = pos;
    for (let py = -3; py < 3; py++) {
      if (Math.random() < 0.3) {
        v.set(rx, 2 + py, rz, '#6a5a4a', 'matte');
      }
    }
  });

  // Grass tufts for texture
  for (let gx = -28; gx <= 28; gx += 3) {
    for (let gz = -28; gz <= 28; gz += 3) {
      const dx = gx / 36;
      const dz = gz / 36;
      const dist = Math.sqrt(dx * dx + dz * dz);
      
      if (dist < 30 && Math.random() < 0.25) {
        const grassPatch = Math.random() < 0.5 
          ? '#5a8c4a' // primary green
          : '#6a9c5a'; // lighter
        v.set(gx, 2, gz, grassPatch, 'matte');
        v.set(gx, 3, gz, grassPatch, 'matte');
      }
    }
  }
}
function build(v) {
  const rand = Math.random;
  const rng = () => Math.random();
  
  // === FLOATING ISLAND - Rock Core ===
  // Irregular tapering rock formation from y=-20 to y=0
  for (let y = -20; y <= 0; y++) {
    const progress = (y + 20) / 20;
    const radius = 18 - progress * 8 + rng() * 3;
    
    for (let x = -radius - 3; x <= radius + 3; x++) {
      for (let z = -radius - 3; z <= radius + 3; z++) {
        const dist = Math.sqrt(x * x + z * z);
        const edgeNoise = rng() * 3 - 1.5;
        
        if (dist <= radius + edgeNoise) {
          // Stone color variation
          const r = 100 + Math.floor(rng() * 40);
          const g = 100 + Math.floor(rng() * 40);
          const b = 100 + Math.floor(rng() * 40);
          const color = `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
          v.set(x, y, z, color);
        }
      }
    }
  }

  // === HANGING VINES ===
  for (let i = 0; i < 60; i++) {
    const angle = rng() * Math.PI * 2;
    const r = 14 + rng() * 6;
    const vx = Math.round(r * Math.cos(angle));
    const vz = Math.round(r * Math.sin(angle));
    const len = 4 + Math.floor(rng() * 12);
    
    for (let vy = -1; vy >= -len; vy--) {
      const sway = (rng() - 0.5) * 2 * (1 - vy / len);
      if (rng() < 0.7) {
        const vx2 = Math.round(vx + sway);
        const vz2 = Math.round(vz + sway);
        v.set(vx2, vy, vz2, rand() < 0.3 ? "#1a3d0c" : (rand() < 0.3 ? "#3d6b1a" : "#2a4d1a"));
      }
    }
  }

  // === ROOTS ===
  for (let i = 0; i < 40; i++) {
    const angle = rng() * Math.PI * 2;
    const r = 15 + rng() * 5;
    const rx = Math.round(r * Math.cos(angle));
    const rz = Math.round(r * Math.sin(angle));
    const rlen = 3 + Math.floor(rng() * 10);
    
    for (let ry = -1; ry >= -rlen; ry--) {
      const offset = Math.floor(rng() * 5) - 2;
      v.set(rx + offset, ry, rz + Math.floor(rng() * 4) - 2, "#3a2a1a");
    }
  }

  // === GRASSY TOP ===
  for (let x = -12; x <= 12; x++) {
    for (let z = -12; z <= 12; z++) {
      const dist = Math.sqrt(x * x + z * z);
      const grassVariation = rng() * 3 - 1.5;
      
      if (dist <= 11 + grassVariation) {
        let color;
        const rn = rng();
        if (rn < 0.6) color = "#3d8c3d";
        else if (rn < 0.85) color = "#2d6b2d";
        else if (rn < 0.95) color = "#4da04d";
        else color = "#1a3d1a";
        v.set(x, 0, z, color);
      }
    }
  }

  // === WATERFALL ===
  // Pond source
  const pondX = -9, pondZ = 8;
  for (let x = pondX - 3; x <= pondX + 3; x++) {
    for (let z = pondZ - 2; z <= pondZ + 2; z++) { // Slightly smaller pond
      if (rand() < 0.8) {
        v.set(x, 1, z, "#4ec2f5", "glass");
      }
    }
  }
  
  // Foam at pond edge
  if (v.get) {
    for (let x = pondX - 2; x <= pondX + 2; x++) {
      for (let z = pondZ - 2; z <= pondZ + 2; z++) {
        if (Math.abs((x - pondX)) > 1 || Math.abs((z - pondZ)) > 1) {
          v.set(x, 1, z, "#e8f5ff", "emissive");
        }
      }
    }
  }
  
  // Waterfall cascading down
  for (let y = 0; y >= -12; y--) {
    const flowWiggle = (rng() - 0.5) * 2.5;
    const x = Math.round(pondX + 3 + flowWiggle);
    const z = Math.round(pondZ - flowWiggle);
    
    // Main cascade stream
    v.set(x, y, z, "#4ec2f5", "glass");
    v.set(x + Math.floor(rng() - 0.5), y, z + Math.floor(rng() - 0.5), "#4ec2f5", "glass");
    
    // Mist/spray at bottom
    if (y < -8 && rng() < 0.4) {
      v.set(x + Math.floor(rng() * 4) - 2, y, z + Math.floor(rng() * 3) - 1, "#e0f0f5");
    }
  }

  // === WINDMILL TOWER ===
  const wx = 7, wz = -8;
  const towerBase = 4, towerTop = 2, towerHeight = 22;
  
  // Stone tower (tapering cylinder effect)
  for (let y = 1; y <= towerHeight; y++) {
    const progress = y / towerHeight;
    const radius = towerBase - progress * (towerBase - towerTop);
    const ringRadius = Math.ceil(radius);
    
    for (let x = wx - ringRadius; x <= wx + ringRadius; x++) {
      for (let z = wz - ringRadius; z <= wz + ringRadius; z++) {
        const dist = Math.sqrt((x - wx) ** 2 + (z - wz) ** 2);
        if (dist <= ringRadius) {
          // Stone texture with mortar
          if (rng() < 0.1) {
            v.set(x, y, z, "#666666"); // Mortar
          } else {
            const r = 170 + Math.floor(rng() * 30);
            const g = 170 + Math.floor(rng() * 30);
            const b = 170 + Math.floor(rng() * 30);
            const color = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
            v.set(x, y, z, color);
          }
        }
      }
    }
  }

  // Wooden bands for rustic detail
  for (let y = 5; y < towerHeight; y += 6) {
    const ringRadius = Math.ceil(towerBase - (y / towerHeight) * (towerBase - towerTop));
    for (let x = wx - ringRadius - 1; x <= wx + ringRadius + 1; x++) {
      for (let z = wz - ringRadius - 1; z <= wz + ringRadius + 1; z++) {
        const dist = Math.sqrt((x - wx) ** 2 + (z - wz) ** 2);
        if (dist > ringRadius && dist <= ringRadius + 1) {
          v.set(x, y, z, "#5a3a22", "matte");
        }
      }
    }
  }

  // === CONICAL ROOF ===
  const roofStart = towerHeight + 1;
  const roofHeight = 9;
  for (let y = roofStart; y < roofStart + roofHeight; y++) {
    const roofProgress = (y - roofStart) / roofHeight;
    const roofRadius = Math.ceil(towerTop * (1 - roofProgress));
    
    for (let x = wx - roofRadius - 1; x <= wx + roofRadius + 1; x++) {
      for (let z = wz - roofRadius - 1; z <= wz + roofRadius + 1; z++) {
        const dist = Math.sqrt((x - wx) ** 2 + (z - wz) ** 2);
        if (dist <= roofRadius + roofProgress) {
          const r = 120 + Math.floor(rng() * 50);
          const g = 90 + Math.floor(rng() * 40);
          const b = 60 + Math.floor(rng() * 30);
          const color = `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
          v.set(x, y, z, color);
        }
      }
    }
  }

  // Roof peak
  v.set(wx, roofStart + roofHeight, wz, "#4a3828");

  // === DOORWAY ===
  for (let y = 1; y <= 4; y++) {
    v.set(wx, y, wz + 3, null); // Carve door
    v.set(wx, y, wz + 4, "#ff6b2b", "emissive"); // Warm light inside
  }
  v.set(wx, 0, wz + 3, "#3a2a1a"); // Door slab outline

  // === ARCH WINDOWS ===
  for (const side of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const sx = side[0] * 3;
    const sz = side[1] * 3;
    
    // Lower window
    for (let y = 6; y < 9; y++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (y === 8 && (dx === -1 || dx === 1)) {
          v.clear(wx + dx + sx, y, wz + sz);
          v.set(wx + dx + sx, y, wz + sz, "#88ccff", "glass");
        } else {
          v.clear(wx + dx + sx, y, wz + sz);
          v.set(wx + dx + sx, y, wz + sz, "#aaddff", "glass");
        }
      }
    }
    
    // Window frame (arch top carved into wall)
    for (let x = wx - 2 + sx; x <= wx + 2 + sx; x++) {
      v.clear(x, 9, wz + sz);
      v.set(x, 9, wz + sz, "#4a3828");
    }
  }

  // === COBBLESTONE PATH ===
  for (let d = 0; d <= 8; d++) {
    const px = wx + (d - 4) * 2;
    const pz = wz + 3 + d * 0.7;
    const pathR = 1 + Math.floor(rng());
    
    for (let dx = -pathR; dx <= pathR; dx++) {
      for (let dz = -pathR; dz <= pathR; dz++) {
        if (Math.random() < 0.9) {
          const color = rng() < 0.4 ? "#666666" : (rng() < 0.4 ? "#777777" : "#888888");
          v.set(px + dx, 1, pz + dz, color);
        }
      }
    }
  }

  // === WINDMILL HUB ===
  const hubY = towerHeight + 4; // At roof base
  const hubZ = wz + 4;
  for (let x = wx - 3; x <= wx + 3; x++) {
    for (let y = hubY - 1; y <= hubY + 1; y++) {
      for (let z = hubZ - 1; z <= hubZ + 3; z++) {
        const dist = Math.sqrt((x - wx) ** 2 + (y - hubY) ** 2);
        if (dist <= 2.5) {
          v.set(x, y, z, "#3a2818");
        }
      }
    }
  }
  // Center axis
  for (let z = hubZ; z < hubZ + 6; z++) {
    v.set(wx, hubY, z, "#2a1a08");
  }

  // === FOUR ANGLATED SAILS ===
  const sailHeight = 10;
  const sailWidth = 8;
  const sailColors = { frame: "#2a1a08", canvasDark: "#f5e6d8", canvasLight: "#e8d4b8" };
  
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI / 2) + (Math.PI * 0.25); // 45° offset
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    
    for (let h = 0; h < sailHeight; h++) {
      const sx = wx + Math.round(cosA * (5 + h * 0.2));
      const sy = hubY + Math.round(h - sailHeight / 2);
      const sz = hubZ + Math.round(sinA * (5 + h * 0.2));
      
      // Dark wood frame
      v.set(sx, sy, sz, sailColors.frame);
      
      // Cross-bracing frame
      for (let w = 1; w < 4; w++) {
        const bx = sx + Math.round(cosA * w * 2);
        const by = sy + Math.round(w - 2);
        const bz = sz + Math.round(sinA * w * 2);
        v.set(bx, by, bz, sailColors.frame);
      }
      
      // Canvas fill (pale cloth)
      for (let w = 1; w < 5; w++) {
        cx += cosA
        const cx = sx + Math.round(cosA * w);
        const cy = sy + Math.round((w - 2.5) * 0.5);
        const cz = sz + Math.round(sinA * w);
        const color = rng() < 0.5 ? sailColors.canvasDark : sailColors.canvasLight;
        v.set(cx, cy, cz, color);
      }
    }
  }

  // === STYLIZED TREES ===
  const treePositions = [
    {x: -10, z: 10}, {x: -8, z: -12}, {x: 10, z: -10}, {x: 5, z: 12}
  ];
  
  for (const {x, z} of treePositions) {
    // Trunk
    const trunkHeight = 5 + Math.floor(rng() * 4);
    for (let y = 1; y <= trunkHeight; y++) {
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          if (Math.abs(dx) === 1 && Math.abs(dz) === 1) continue; // Slightly irregular
          if (rng() < 0.8) {
            const bark = rng() < 0.3 ? "#3a2515" : "#4a3525";
            v.set(x + dx, y, z + dz, bark);
          }
        }
      }
    }
    
    // Canopy (irregular sphere-like)
    const canopyR = 3 + Math.floor(rng() * 2);
    const canopyCenter = trunkHeight + 2;
    for (let cy = canopyCenter - canopyR; cy <= canopyCenter + canopyR; cy++) {
      for (let cx = x - canopyR; cx <= x + canopyR; cx++) {
        for (let cz = z - canopyR; cz <= z + canopyR; cz++) {
          const dist = Math.sqrt((cx - x) ** 2 + (cy - canopyCenter) ** 2 + (cz - z) ** 2);
          const leafNoise = rng() * 2 - 1;
          if (dist <= canopyR + leafNoise) {
            const leaf = rng() < 0.3 ? "#1a4a1a" : (rng() < 0.3 ? "#2a5a2a" : "#3d7a3d");
            v.set(cx, cy, cz, leaf);
          }
        }
      }
    }
  }

  // === SHRUBS AND ROCKS ===
  for (let i = 0; i < 15; i++) {
    const shx = Math.round((rng() - 0.5) * 20);
    const shz = Math.round((rng() - 0.5) * 20);
    if (shx < 5 && shx > -5 && shz < 5 && shz > -10) continue; // Avoid tower area
    
    // Small shrub
    const shrubSize = 1 + Math.floor(rng() * 2);
    for (let dx = -shrubSize; dx <= shrubSize; dx++) {
      for (let dz = -shrubSize; dz <= shrubSize; dz++) {
        for (let dy = 1; dy <= shrubSize; dy++) {
          if (Math.abs(dx) + Math.abs(dz) + Math.abs(dy) <= shrubSize + 1 && rng() < 0.7) {
            v.set(shx + dx, dy, shz + dz, rng() < 0.5 ? "#2a5a2a" : "#3d7a3d");
          }
        }
      }
    }
  }

  // Random rocks
  for (let i = 0; i < 10; i++) {
    const rx = Math.round((rng() - 0.5) * 22);
    const rz = Math.round((rng() - 0.5) * 22);
    const rockH = 1 + Math.floor(rng() * 2);
    
    for (let y = 1; y <= rockH; y++) {
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          if (rng() < 0.7) {
            v.set(rx + dx, y, rz + dz, `#${Math.floor(100 + rng() * 70).toString(16).padStart(2,'0')}${Math.floor(100 + rng() * 70).toString(16).padStart(2,'0')}${Math.floor(100 + rng() * 70).toString(16).padStart(2,'0')}`);
          }
        }
      }
    }
  }

  // === FLOWER DETAILS ===
  const flowerColors = ["#ffcc00", "#ff66cc", "#66ccff", "#ffee00", "#ff9900"];
  for (let i = 0; i < 20; i++) {
    const fx = Math.round((rng() - 0.5) * 18);
    const fz = Math.round((rng() - 0.5) * 18);
    v.set(fx, 1, fz, flowerColors[Math.floor(rng() * flowerColors.length)]);
  }
}
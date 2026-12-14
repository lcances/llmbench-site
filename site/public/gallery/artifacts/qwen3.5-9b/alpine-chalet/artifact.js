function build(v) {
  // ============ TERRAIN ============
  // Snow-covered alpine ground layer
  for (let x = -20; x <= 20; x++) {
    for (let z = -30; z <= 50; z++) {
      // Create irregular snow ground
      v.set(x, 0, z, "#f0f4e8", "matte"); // Light snow color
    }
  }
  
  // Add some undulation to terrain
  for (let x = -15; x <= 15; x++) {
    for (let z = -25; z <= 45; z++) {
      let variation = Math.floor(Math.sin(x * 0.3) + Math.cos(z * 0.2)) * 2;
      if (x * x + z * z < 625) { // Circular snow patch
        v.set(x, 0, z, "#e6ebd9", "matte"); // Slightly darker snow
        v.set(x, 0, z, "#d4dac4", "matte"); 
      }
    }
  }
  
  // Stone foundation around chalet base
  for (let x = -8; x <= 9; x++) {
    for (let z = -4; z <= 6; z++) {
      if (Math.abs(x - z) > 1 || z > 2) {
        v.set(x, 1, z, "#7a6a4a", "stone");
      }
    }
  }

  // ============ CHALET BASE STRUCTURE ============
  // Main footprint (timber walls, 2 stories ~18 unit wide)
  const center = { x: 0, z: 5 };
  const width = 16;
  const depth = 12;
  
  // Ground level and first floor
  for (let x = -width/2; x <= width/2; x++) {
    for (let z = depth/2 - 1; z <= 20; z++) {
      const wx = Math.abs(x);
      
      // Wooden log framing (dark timber)
      if (x % 2 === 0) {
        v.set(x, 2, z, "#4a3420", "matte"); // Dark timber
        v.set(x, 3, z, "#4a3420", "matte");
      }
      
      // Wall panels between logs - cream/light wood
      else {
        v.set(x, 2, z, "#e6d4aa", "matte"); // Cream
        v.set(x, 3, z, "#d4c4aa", "matte");
        
        // Stone infill at corners and entrance area
        if (wx < 2 && z > 8) {
          v.set(x, 2, z, "#8a7a6a", "stone");
          v.set(x, 3, z, "#7a6a5a", "stone");
        }
      }
    }
  }

  // Add stone pillars at main entrance
  for (let y = 2; y <= 5; y++) {
    v.set(-3, y, 8, "#6a5a4a", "stone");
    v.set(3, y, 8, "#6a5a4a", "stone");
  }

  // ============ UPPER LEVEL ============
  // Second story walls
  for (let x = -width/2; x <= width/2; x++) {
    for (let z = 2; z <= 10; z++) {
      if (z > 3) continue; // Leave space for roof
      const wx = Math.abs(x);
      
      if (x % 2 === 0) {
        v.set(x, 6, z, "#4a3420", "matte"); // Upper timber
        v.set(x, 7, z, "#4a3420", "matte");
      }
      else {
        v.set(x, 6, z, "#d6c4aa", "matte"); // Second story cream
        v.set(x, 7, z, "#c6b4aa", "matte");
        
        if (x > 6) {
          v.set(x, 6, z, "#c6b4aa", "matte");
        }
      }
    }
  }

  // ============ WINDOW OPENINGS & EMISSIVE LIGHTS ============
  // Ground floor windows (front facade +z)
  for (let y = 4; y <= 5; y++) {
    for (let z = 10; z <= 14; z++) {
      // Remove window area from wall
      v.clear(-7, y, z);
      v.clear(-6, y, z);
      v.clear(-5, y, z);
      v.clear(-3, y, z);
      v.clear(-2, y, z);
      v.clear(-1, y, z);
      v.clear(1, y, z);
      v.clear(2, y, z);
      v.clear(3, y, z);
      
      // Glass panes with subtle border
      for (let zy = y; zy <= y; zy++) {
        for (let zx = z; zx <= z; zx++) {
          v.clear(-2, zy, zx);
          v.clear(-1, zy, zx);
          v.clear(1, zy, zx);
          v.clear(2, zy, zx);
        }
        for (let cz = z; cz <= z; cz++) {
          v.clear(-2, zy, cz);
          v.clear(-1, zy, cz);
          v.clear(1, zy, cz);
          v.clear(2, zy, cz);
        }
      }
      
      // Warm glow from inside
      v.set(-6, y, z, "#ffddaa", "emissive");
      v.set(-5, y, z, "#ffc888", "emissive");
      v.set(-4, y, z, "#ffddaa", "emissive");
      v.clear(-3, y, z);
      v.set(-2, y, z, "#ffddaa", "emissive");
      v.set(-1, y, z, "#ffc888", "emissive");
      v.set(0, y, z, "#ffddaa", "emissive");
      v.set(1, y, z, "#ffcc88", "emissive");
      v.set(2, y, z, "#ffddaa", "emissive");
      v.set(3, y, z, "#ffc888", "emissive");
    }
  }
  
  // Doorway (front center)
  for (let x = -1; x <= 1; x++) {
    for (let y = 2; y <= 4; y++) {
      v.clear(x, y, 8);
    }
    v.clear(-1, 2, 7);
    v.clear(0, 2, 7);
    v.clear(1, 2, 7);
    v.clear(-1, 3, 7);
    v.clear(0, 3, 7);
    v.clear(1, 3, 7);
    v.clear(-1, 4, 7);
    v.clear(0, 4, 7);
    v.clear(1, 4, 7);
    
    // Glowing welcome inside doorway
    for (let y2 = 2; y2 <= 4; y2++) {
      v.set(0, y2, 9, "#ffffaa", "emissive");
    }
  }
  
  // Upper floor windows on second story
  for (let y = 6; y <= 7; y++) {
    for (let z = 2; z <= 8; z++) {
      v.clear(-6, y, z);
      v.clear(-5, y, z);
      v.clear(-4, y, z);
      v.clear(-3, y, z);
      v.clear(-2, y, z);
      v.clear(-1, y, z);
      v.clear(1, y, z);
      v.clear(2, y, z);
      
      // Glass and emissive
      v.set(-6, y, z, "#ffd8aa", "emissive");
      v.set(-5, y, z, "#ffcc88", "emissive");
      v.set(-4, y, z, "#ffd8aa", "emissive");
      v.set(-1, y, z, "#ffaa88", "emissive");
      v.set(1, y, z, "#ffcc88", "emissive");
      v.set(2, y, z, "#ffddaa", "emissive");
    }
  }
  
  // ============ BALCONY (front facade) ============
  // Upper wooden balcony on second story
  for (let x = -7; x <= 7; x++) {
    // Floor of balcony
    v.hollowBox(x, 8, 14, x+1, 8, 16, "#8b5a2a", "matte");
    v.set(x, 8, 15, "#6a4a2a", "matte");
  }
  
  // Balcony railing
  for (let x = -8; x <= 8; x++) {
    for (let y = 9; y <= 11; y++) {
      v.set(x, y, 13, "#4a3420", "matte"); // Vertical posts
      v.set(x, y, 16, "#4a3420", "matte");
    }
  }
  
  // Horizontal rails
  for (let y = 10; y <= 12; y++) {
    for (let x = -8; x <= 8; x++) {
      v.set(x, y, 14, "#5a452a", "matte");
    }
  }

  // ============ STEPPED ENTRANCE ============
  // Wooden steps leading to door
  for (let step = 1; step <= 3; step++) {
    for (let z = 8; z <= 7 - step; z++) {
      v.set(-2, step, z, "#6a5a3a", "matte"); // Tread
      v.set(-1, step, z, "#6a5a3a", "matte");
      v.set(0, step, z, "#6a5a3a", "matte");
      v.set(1, step, z, "#6a5a3a", "matte");
    }
  }

  // ============ FIREWOOD STACK ============
  // Stack of logs beside entrance (right side +z)
  for (let i = 0; i < 6; i++) {
    for (let row = 0; row <= 1; row++) {
      v.set(-6 + i, 2 - i, 7 + row, "#5a4a3a", "matte");
    }
  }
  for (let i = 0; i < 4; i++) {
    v.set(-5 + i, 3 - i, 7 + i % 2, "#5a4a3a", "matte");
  }

  // ============ STEEP ROOF (A-Frame) ============
  // Asymmetric gable, steeper on front (+z) for photographic effect
  
  // Main roof structure - dark shingles
  for (let x = -width/2; x <= width/2; x++) {
    for (let z = 1; z <= 22; z++) {
      // Slope calculation - steep gable
      let slope = Math.abs(Math.tan(Math.PI / 4) * z) + Math.abs(Math.tan(Math.PI / 3.5) * (8 - x));
      let height = 7 + Math.floor(slope);
      
      if (height > 8 && height < 11) {
        // Dark wooden shingles
        v.set(x, height, z, "#3a2a1a", "matte");
        if (x % 2 === 0) v.set(x, height, z, "#4a3a2a", "matte");
      }
    }
  }
  
  // Ridge at top
  for (let x = -width/2; x <= width/2; x++) {
    v.set(x, 10, 20, "#2a1a0a", "matte");
  }
  
  // Snow accumulation on roof eaves
  for (let x = -width/2; x <= width/2; x++) {
    for (let z = 18; z <= 24; z++) {
      // Thick snow layer
      v.set(x, 7, z, "#e6f0dd", "matte");
      v.set(x, 6, z, "#d4e0cc", "matte");
      if (Math.random() > 0.6) {
        v.set(x + (Math.random() > 0.5 ? 1 : -1), 7, z, "#d8e8dc", "matte");
      }
    }
  }

  // ============ ICICLES ====================
  // White icicles hanging from eaves along front facade
  for (let x = -5; x <= 7; x += 3) {
    for (let i = 1; i <= 5; i++) {
      v.set(x, 5 - i, 22, "#ffffff", "glass");
      if (i < 4) v.set(x, 6 - i, 22, "#d4d4d4", "glass");
    }
  }

  // ============ CHIMNEY ====================
  // Stone chimney on right side
  for (let c = 9; c <= 10; c++) {
    for (let ch = 2; ch <= 18; ch++) {
      v.set(c, ch, 0, "#6a5a4a", "stone");
      v.set(c, ch, 1, "#6a5a4a", "stone");
      
      // Chimney cap
      if (ch > 16 && ch <= 18) {
        v.set(c + 1, ch, 0, "#5a4a3a", "stone");
        v.set(c - 1, ch, 0, "#5a4a3a", "stone");
        v.set(c, ch, 2, "#5a4a3a", "stone");
        v.set(c, ch, -1, "#5a4a3a", "stone");
      }
    }
  }
  
  // Smoke trail curling upward
  const smokeColors = ["#c4c4b4", "#d8d8cc", "#e0e0d8", "#8899aa"];
  let cx = 9, cy = 14, cz = -1;
  for (let i = 0; i < 25; i++) {
    // Curling upward motion
    cy += 1 + Math.random();
    cx += Math.random() > 0.6 ? 1 : -1;
    cz += 1;
    
    // Add wiggling offset
    let wiggle = Math.sin(i * 0.5) * 2;
    cx += wiggle;
    
    // Vary smoke color
    const colorIndex = (i / 5) % smokeColors.length;
    v.set(Math.floor(cx), Math.floor(cy), Math.floor(cz), smokeColors[colorIndex], "matte");
    v.set(Math.floor(cx) + 0, Math.floor(cy), Math.floor(cz) + 1, smokeColors[colorIndex], "matte");
    v.set(Math.floor(cx) - 1, Math.floor(cy), Math.floor(cz), "#b8b8aa", "matte");
    
    // Fade out
    if (i > 15) {
      if (Math.random() > 0.5) v.clear(Math.floor(cx), Math.floor(cy), Math.floor(cz));
      cy -= 1;
    }
  }

  // Smoke rising further
  for (let si = 20; si < 45; si++) {
    let sc = smokeColors[(Math.floor(si / 5)) % smokeColors.length];
    let sx = 9 + Math.sin(si * 0.2) * 3;
    let sz = -1 + (si - 20) * 0.3;
    let sy = 15 + (si - 20) * 0.8;
    
    v.set(Math.floor(sx), Math.floor(sy), Math.floor(sz), sc, "matte");
  }

  // ============ PINE TREES ============
  // Evergreen pines with snow-dusted tips
  
  // Left tree cluster
  function pineTree(tx, ty, tz) {
    // Trunk
    for (let t = 0; t < 4; t++) {
      v.set(tx, ty + t, tz, "#3a2a1a", "matte"); // Dark brown trunk
    }
    
    // Foliage - layered conical shape
    const levels = 5;
    for (let l = 0; l < levels; l++) {
      let radius = levels - l;
      let height = ty + 1 + l;
      let gy = height + 1; // Ground level
      
      for (let nx = -radius; nx <= radius; nx++) {
        for (let nz = -radius; nz <= radius; nz++) {
          let dist = Math.sqrt(nx*nx + nz*nz);
          if (dist <= radius && Math.abs(nx) < 3) { 
            v.set(tx + nx, gy, tz + nz, "#3d6a38", "matte"); // Pine green
            v.set(tx + nx, gy - 1, tz + nz, "#2d4a28", "matte");
            v.set(tx + nx, ty + 2 + (l > 0 ? 0 : 1), tz + nz, "#2a4a25", "matte");
          }
        }
      }
    }
    
    // Snow-dusted tips on upper layers
    for (let x = -radius; x <= radius; x++) {
      let snowX = Math.floor(tx + x);
      for (let z = -radius; z <= radius; z++) {
        if (Math.random() > 0.5) {
          v.set(snowX, height, tz + z, "#d4e4dd", "matte");
        }
      }
    }
    for (let x = -radius; x <= radius; x++) {
      let snowX = Math.floor(tx + x);
      for (let z = -radius; z <= radius; z++) {
        if (Math.random() > 0.2) {
          v.set(snowX, height + 1, tz + z, "#c4d4cc", "matte");
        }
      }
    }
  }
  
  pineTree(-15, 3, -5);  // Left rear
  pineTree(-18, 3, -8);  // Far left
  pineTree(-12, 4, 6);    // Near left
  
  // Right tree cluster
  pineTree(15, 4, -6);   // Right rear
  pineTree(12, 3, -3);   // Far right
  pineTree(18, 2, 8);    // Near right front

  // ============ TOP LEVEL DETAIL (visible from top) ============
  // More snow on the ground for top view
  for (let x = -25; x <= 25; x++) {
    for (let z = -40; z <= 60; z++) {
      if (Math.abs(x) > 4 || Math.abs(z - 5) > 12) {
        v.set(x, 0, z, "#e2e8d8", "matte");
      }
    }
  }
  
  // Additional ground snow patch
  for (let x = -12; x <= 12; x++) {
    for (let z = -20; z <= 40; z++) {
      if (Math.abs(x) + Math.abs(z - 3) > 8) {
        if (Math.random() > 0.95) continue;
        v.set(x, 0, z, "#dce8f8", "matte");
      }
    }
  }
  
  // ============ SIDE WALLS ============
  // Add depth to side walls for better side views
  
  // Left side walls
  for (let x = -6; x <= -1; x++) {
    for (let z = 4; z <= 18; z++) {
      // Front-facing left wall section
      if (z <= 10) {
        v.set(x + 1, 4, z, "#d6c4aa", "matte");
        v.set(x + 1, 5, z, "#c6b4aa", "matte");
      }
      // Side wall
      v.set(x + 1, 2, z - 2, "#8a7a6a", "stone");
      v.set(x + 1, 3, z - 2, "#7a6a5a", "stone");
      v.set(x + 1, 3, z - 1, "#6a5a4a", "stone");
      v.set(x + 7, 2, z - 2, "#8a7a6a", "stone");
      v.set(x + 7, 3, z - 2, "#7a6a5a", "stone");
      v.set(x + 7, 3, z - 1, "#6a5a4a", "stone");
    }
  }
  
  // Right side walls
  for (let x = 1; x <= 6; x++) {
    for (let z = 4; z <= 18; z++) {
      // Back-facing right wall section
      if (z <= 10) {
        v.set(x - 1, 4, z, "#d6c4aa", "matte");
        v.set(x - 1, 5, z, "#c6b4aa", "matte");
      }
      // Side wall
      v.set(x - 1, 2, z - 2, "#8a7a6a", "stone");
      v.set(x - 1, 3, z - 2, "#7a6a5a", "stone");
      v.set(x - 1, 3, z - 1, "#6a5a4a", "stone");
      v.set(x - 5, 2, z - 2, "#8a7a6a", "stone");
      v.set(x - 5, 3, z - 2, "#7a6a5a", "stone");
      v.set(x - 5, 3, z - 1, "#6a5a4a", "stone");
    }
  }
  
  // ============ BACK WALL DOORLIGHT ============
  // Small back door with emissive glow
  v.set(-4, 2, 22, "#ffffdd", "emissive");
  v.set(-5, 2, 22, "#ffddcc", "emissive");
  v.set(-3, 2, 22, "#ffffdd", "emissive");
  v.clear(-4, 3, 22);
  v.clear(-5, 3, 22);
  v.clear(-3, 3, 22);

  // ============ ROOF ANTI-ALIASING ============
  // Fill in some gaps in the roof for cleaner silhouette
  for (let x = -8; x <= 8; x++) {
    for (let z = 16; z <= 20; z++) {
      let height = 8 + Math.floor(Math.abs(x) / 2) + Math.floor(Math.abs(z - 2) / 2);
      if (height <= 7) {
        v.set(x, height, z, "#3a2a1a", "matte");
      }
    }
  }

  // ============ WOOD DETAILS ON WALLS ============
  // Decorative wooden strips on upper level walls
  for (let x = -4; x <= 3; x++) {
    for (let y = 6; y <= 6; y++) {
      if (Math.abs(x) % 2 === 0) {
        v.set(x, y, 5, "#5a4a2a", "matte");
        v.set(x, y, 4, "#5a4a2a", "matte");
      }
    }
    for (let z = 6; z <= 7; z++) {
      if (Math.random() > 0.7) {
        v.set(4, 6, z, "#5a4a2a", "matte");
      }
    }
  }
}
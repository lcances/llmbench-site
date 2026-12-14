function build(v) {
  // === CASTLE TOWER (octagonal ruin) ===
  
  // Main octagonal tower base (height ~60)
  for (let y = 0; y < 60; y++) {
    for (let r = 0; r <= 10; r++) {
      // Octagon shape using cosine/sine
      const angle = (r / 10) * Math.PI;
      const rx = Math.floor(10 * Math.cos(angle) + 2 * Math.sin(angle * 2));
      const rz = Math.floor(10 * Math.sin(angle) - 2 * Math.cos(angle * 2));
      if (Math.abs(rx) <= r && Math.abs(rz) <= r) {
        v.set(rx, y, rz, "#6b6b6b", "stone");
      }
    }
  }
  
  // Tower ramparts with crenellations
  for (let r = 8; r <= 12; r++) {
    // Create crenellated top
    for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
      const angle2 = angle * 2;
      const x = Math.floor(11.5 * Math.cos(angle) + 3 * Math.cos(angle2));
      const z = Math.floor(11.5 * Math.sin(angle) - 3 * Math.sin(angle2));
      
      // Crenels - leave gaps at certain angles
      if ((Math.floor(angle * 10) % 4 < 2 || 
           Math.floor(angle * 10) % 4 > 3)) {
        v.set(x, 58, z, "#7a7a7a", "stone");
      }
    }
  }
  
  // Arched doorway at front (shattered)
  for (let ly = 15; ly < 30; ly++) {
    for (let x = -5; x <= 5; x++) {
      for (let z = -2; z <= 2; z++) {
        // Arched shape
        if (x*x + z*z <= 15 && y <= ly + 5 * (1 + Math.abs(x))/5) {
          if (y === ly || y === ly + 5) {
            v.clear(x, y, z); // Arch shape
          }
        }
      }
    }
  }
  
  // Scattered rubble at base (mossy stones)
  for (let i = 0; i < 80; i++) {
    const rx = Math.floor((Math.random() - 0.5) * 30);
    const rz = Math.floor((Math.random() - 0.5) * 30);
    const ry = 0 + Math.floor((Math.random() - 0.5) * 4);
    if (Math.abs(rx) < 15 && Math.abs(rz) < 15 && ry >= 0) {
      const stone = Math.random() < 0.8 ? "#5a5a5a" : "#4d4d4d";
      const moss = Math.random() < 0.15 ? "#4a6b3a" : "";
      if (moss) v.set(rx, ry, rz, "#5a5a5a", "stone");
      if (Math.random() < 0.05) v.set(rx, ry + 1, rz, "#4a6b3a", "moss");
    }
  }
  
  // Creeping vines up tower side
  for (let i = 0; i < 25; i++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.floor(Math.random() * 4 + 1);
    const vx = Math.floor(12 + r * Math.cos(angle) - 2);
    const vz = Math.floor(12 + r * Math.sin(angle) - 2);
    const vy = Math.floor(Math.random() * 50 + 20);
    
    if (vx > 0 && Math.abs(vz) < 2) {
      for (let j = 0; j < 4; j++) {
        if (Math.random() < 0.7) v.set(vx + j, vy + j * 0.5, vz, "#3d5c2d", "moss");
      }
    }
  }
  
  // Broken battlement stones
  const brokenAngles = [0.2, 0.6, 1.1, 1.6, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5];
  for (let i = 0; i < brokenAngles.length; i++) {
    const angle = brokenAngles[i];
    const x = Math.floor(13 * Math.cos(angle) + 2 * Math.sin(angle));
    const z = Math.floor(13 * Math.sin(angle) - 2 * Math.cos(angle));
    for (let drop = 1; drop <= 3 && Math.random() < 0.5; drop++) {
      v.set(x, 57 - drop, z, "#6b6b6b", "stone");
    }
  }
  
  // Wall stones and texture
  for (let angle = 0; angle < Math.PI * 2; angle += 0.15) {
    const angle2 = angle * 0.5;
    for (let r = 9; r <= 14; r++) {
      const stoneAngle = angle + r * 0.05;
      const x = Math.floor(12.5 + Math.cos(stoneAngle) * r + Math.random() * 2);
      const z = Math.floor(12.5 + Math.sin(stoneAngle) * r - Math.random() * 2);
      
      if (x !== 13 || z !== 13) {
        const baseY = Math.floor(12 + Math.sin(angle2) * 8);
        if (baseY > 18 && baseY < 58) {
          v.set(x, baseY, z, r % 2 === 0 ? "#6b6b6b" : "#5c5c5c", "stone");
          if (Math.random() < 0.1) v.set(x + 1, baseY, z, "#7d7d66", "stone");
        }
      }
    }
  }
  
  // === DRAGON ===
  
  // Dragon color palette
  const primary = "#2a1a4d"; // deep purple-blue
  const secondary = "#3d2a5e";
  const gold = "#d4a54a";
  const armored = "#1a1a1a";
  const pale = "#4a3a6a";
  
  // Dragon body - segmented armor plates
  for (let s = -15; s <= -5; s *= 3) {
    const cy = 25 + Math.sin(s * 0.2) * 5;
    const cx = 18 + Math.cos(s * 0.3) * 8;
    const cz = 8 + Math.sin(s * 0.25) * 4;
    
    for (let dx = -3; dx <= 3; dx++) {
      for (let dy = -2; dy <= 2; dy++) {
        for (let dz = -2; dz <= 2; dz++) {
          if (dx*dx + dy*dy + dz*dz <= 9 && Math.random() < 0.9) {
            v.set(cx + dx, Math.floor(cy + dy), cz + dz, "#2a1a4d", "metal");
            if (Math.random() < 0.15) v.set(cx + dx, Math.floor(cy + dy), cz + dz, "#3d2a5e", "metal");
          }
        }
      }
    }
    
    // Spinal ridges
    for (let rid = -10; rid < 5; rid++) {
      v.set(cx + 4, Math.floor(cy + 3), cz + Math.floor(Math.sin(rid * 0.1) * 2), "#1a1a1a", "metal");
      v.set(cx + 5, Math.floor(cy + 3), cz + Math.floor(Math.sin(rid * 0.1) * 2), "#1a1a1a", "metal");
      for (let rdy = -1; rdy <= 1; rdy++) v.set(cx + 6, Math.floor(cy + 3) + rdy, cz + Math.floor(Math.sin(rid * 0.1) * 2), "#1a1a1a", "metal");
    }
  }
  
  // Dragon claws gripping the tower
  // Left claw
  for (let i = 0; i < 6; i++) {
    v.set(14, 26 - i, 10, "#1a1a1a", "metal");
    v.set(15, 26 - i - 2, 10, "#1a1a1a", "metal");
    v.set(16, 26 - i - 4, 11, "#1a1a1a", "metal");
  }
  // Right claw
  for (let i = 0; i < 6; i++) {
    v.set(24, 26 - i, 10, "#1a1a1a", "metal");
    v.set(23, 26 - i - 2, 10, "#1a1a1a", "metal");
    v.set(22, 26 - i - 4, 9, "#1a1a1a", "metal");
  }
  
  // Dragon neck - arched upward
  for (let n = 0; n < 15; n++) {
    const ny = 55 + n;
    const nx = 7 + n * 0.5 - Math.random();
    const nz = Math.sin(n * 0.15) * 3 - 2;
    v.set(Math.floor(nx), ny, Math.floor(nz), primary, "metal");
    // Necks ribs/joints
    if (n % 3 === 0) {
      v.set(Math.floor(nx) + 2, ny - 1, Math.floor(nz), "#1a1a1a", "metal");
      v.set(Math.floor(nx) + 1, ny - 1, Math.floor(nz + 1), "#1a1a1a", "metal");
    }
  }
  
  // Horned Dragon Head
  const headY = 68;
  const headX = Math.floor(0.5);
  const headZ = Math.floor(1.5);
  
  // Head base
  for (let dx = -4; dx <= 4; dx++) {
    for (let dz = -4; dz <= 4; dz++) {
      for (let dh = -3; dh <= 2; dh++) {
        const dist = Math.sqrt(dx*dx + dz*dz);
        if (dist <= 5 - dh/2) {
          v.set(headX + dx, headY + dh, headZ + dz, secondary, "metal");
          if (Math.random() < 0.1) v.set(headX + dx + 1, headY + dh, headZ + dz, "#2a1a4d", "metal");
        }
      }
    }
  }
  
  // Snout
  for (let sn = 0; sn < 7; sn++) {
    for (let sx = -1; sx <= 2; sx++) {
      for (let sz = -2; sz <= 1; sz++) {
        const dist = (sn + sx) * 0.5 + Math.abs(sz);
        if (dist < 4) {
          v.set(headX + sn + sx, headY - 2 + Math.min(sn, 2) + sz/3, headZ + sn*0.3 + sz, 
              "#1a1a1a", "metal");
          if (Math.random() < 0.25) v.set(headX + sn + sx, headY - 2 + Math.min(sn, 2) + sz/3, headZ + sn*0.3 + sz, "#2a1a4d", "metal");
        }
      }
    }
  }
  
  // Horns
  v.set(headX + 2, headY + 3, headZ + 2, gold, "metal");
  v.set(headX + 3, headY + 3, headZ + 2, gold, "metal");
  v.set(headX + 4, headY + 3, headZ + 2, gold, "metal");
  v.set(headX + 5, headY + 3, headZ + 2, gold, "metal");
  v.set(headX + 5, headY + 4, headZ + 2, gold, "metal");
  v.set(headX + 5, headY + 5, headZ + 2, gold, "metal");
  v.set(headX + 6, headY + 5, headZ + 2, gold, "metal");
  
  v.set(headX - 3, headY + 3, headZ - 1, gold, "metal");
  v.set(headX - 4, headY + 3, headZ - 1, gold, "metal");
  v.set(headX - 5, headY + 3, headZ - 1, gold, "metal");
  v.set(headX - 6, headY + 2, headZ - 1, gold, "metal");
  v.set(headX - 7, headY + 1, headZ - 1, gold, "metal");
  
  // Glowing emissive eyes
  v.set(headX + 1, headY - 1, headZ - 4, "#ffffaa", "emissive");
  v.set(headX + 1, headY - 1, headZ - 3, "#ffffaa", "emissive");
  v.set(headX + 1, headY - 1, headZ - 5, "#ffffaa", "emissive");
  
  v.set(headX + 4, headY + 2, headZ - 1, "#ffeeaa", "emissive");
  v.set(headX + 5, headY + 2, headZ - 1, "#ffeeaa", "emissive");
  v.set(headX + 5, headY + 1, headZ - 1, "#ffeeaa", "emissive");
  
  // Mouth with teeth
  for (let m = 0; m < 5; m++) {
    v.set(headX + 2 + m, headY - 3, headZ + 0, "#1a1a1a", "metal");
    v.set(headX + 2 + m, headY - 3, headZ + 1, "#1a1a1a", "metal");
    if (m % 2 === 0) {
      v.set(headX + 2 + m - 1, headY - 3, headZ - 1, "#1a1a1a", "metal");
      v.set(headX + 2 + m + 1, headY - 3, headZ - 1, "#1a1a1a", "metal");
    }
  }
  
  // === DRAGON WINGS ===
  
  // Left wing (more spread forward)
  for (let wx = -10; wx <= 8; wx++) {
    const wx0 = 10;
    const wy = 60 - wx * 0.5 - Math.random() * 3;
    const wz = Math.floor(wx * 0.3 + Math.sin(wx * 0.2) * 4);
    const wy0 = Math.floor(wy);
    
    for (let wd = -4; wd <= 4; wd++) {
      for (let wr = -1; wr <= 3; wr++) {
        if (Math.random() < 0.95) {
          v.set(wx0 + wx + wd, wy0 + wr, wz, secondary, "metal");
          if (Math.random() < 0.15) {
            v.set(wx0 + wx + wd, wy0 + wr, wz, pale, "metal");
          }
        }
      }
    }
  }
  // Upper wing membrane
  for (let m = -12; m < 5; m++) {
    for (let mu = -2; mu <= 4; mu++) {
      const my = 65 + m * 0.3;
      const mx = 12 + Math.sin(m * 0.2) * 3;
      const mz = Math.floor(Math.sin(m * 0.15) * 2);
      v.set(Math.floor(mx), Math.floor(my), mz, "#3d2a5e", "metal");
    }
  }
  
  // Right wing (more backward/curved)
  for (let wx = -8; wx <= 10; wx++) {
    const wx0 = 18;
    const wy = 62 - wx * 0.3 - Math.random() * 4;
    const wz = Math.floor(wx * 0.2 - Math.sin(wx * 0.25) * 5);
    
    for (let wd = -3; wd <= 3; wd++) {
      for (let wr = -2; wr <= 2; wr++) {
        if (Math.random() < 0.9) {
          v.set(wx0 + wx + wd, Math.floor(wy) + wr, wz, secondary, "metal");
          if (Math.random() < 0.1) v.set(wx0 + wx + wd, Math.floor(wy) + wr, wz, "#4a3a6a", "metal");
        }
      }
    }
  }
  // Right upper wing membrane
  for (let m = -10; m < 8; m++) {
    for (let mu = -3; mu <= 2; mu++) {
      const my = 60 + m * 0.25;
      const mx = 20 + Math.sin(m * 0.15) * 2;
      const mz = Math.floor(Math.cos(m * 0.12) * 3);
      v.set(Math.floor(mx), Math.floor(my), mz, "#3d2a5e", "metal");
      if (Math.random() < 0.08) v.set(Math.floor(mx), Math.floor(my), mz, pale, "metal");
    }
  }
  
  // Wing structure ribs (visible)
  for (let r = -2; r <= 5; r++) {
    const rx = 10 + r * 2;
    const ry = 58 - r * 2;
    const rz = 12 + Math.sin(r * 0.3) * 4;
    for (let dr = -1; dr <= 1; dr++) {
      v.set(rx + dr, ry, rz, "#1a1a1a", "metal");
    }
  }
  
  for (let r = -1; r <= 6; r++) {
    const rx = 14 + r * 1.5;
    const ry = 60 - r * 1.8;
    const rz = 18 + Math.cos(r * 0.2) * 3;
    for (let dr = -1; dr <= 1; dr++) {
      v.set(rx + dr, ry, rz, "#1a1a1a", "metal");
    }
  }
  
  // === DRAGON TAIL (coiled around tower) ===
  
  for (let t = 0; t < 20; t++) {
    const ty = 20 - t * 1.5;
    const tx = Math.floor(15 + Math.sin(t * 0.4) * 6 - t * 0.3);
    const tz = Math.floor(10 + Math.cos(t * 0.4) * 5 - Math.sin(t * 0.2) * 3);
    
    v.set(tx, Math.floor(ty), tz, primary, "metal");
    v.set(tx - 1, Math.floor(ty) + 1, tz, "#2a1a4d", "metal");
    v.set(tx, Math.floor(ty) + Math.sin(t * 0.3), tz + Math.cos(t * 0.3), secondary, "metal");
    
    if (t % 2 === 0) {
      v.set(tx + 1, Math.floor(ty) - 1, tz + 1, "#1a1a1a", "metal");
      v.set(tx, Math.floor(ty) - 1, tz + 2, "#1a1a1a", "metal");
    }
    
    if (t > 0 && t < 18 && Math.random() < 0.3) {
      const tailSpine = 5 + t * 0.8;
      v.set(tx, Math.floor(ty) - tailSpine/4, tz + tailSpine/2, "#1a1a1a", "metal");
    }
  }
  
  // Tail tip
  v.set(2, 0, 8, gold, "metal");
  v.set(3, 0, 8, gold, "metal");
  v.set(2, -1, 8, gold, "metal");
  v.set(1, 0, 9, gold, "metal");
  
  // === DRAGON TAIL WRAPS AROUND TOWER (additional coils) ===
  
  for (let wc = 0; wc < 8; wc++) {
    const wyc = 10 - wc * 3;
    const wax = Math.floor(6 + Math.cos(wc * 0.5) * 4);
    const waz = Math.floor(6 + Math.sin(wc * 0.5) * 4);
    
    for (let wrap = 0; wrap < 2; wrap++) {
      for (let wr = -2; wr <= 2; wr++) {
        const dist = Math.sqrt(Math.abs(wr));
        if (dist < 1.5 && (wc + wrap) % 2 === 0) {
          v.set(wax + wr, wyc + wrap, waz + wr, primary, "metal");
          if (Math.random() < 0.2) v.set(wax + wr, wyc + wrap, waz + wr, gold, "metal");
        }
      }
    }
  }
  
  // Dramatic tail curve
  for (let tc = 0; tc < 12; tc++) {
    const tcy = 5 - tc;
    const tcx = Math.floor(8 + Math.cos(tc * 0.3) * 6);
    const tcz = Math.floor(8 + Math.sin(tc * 0.3) * 6);
    
    v.set(tcx, tcy, tcz, primary, "metal");
    v.set(tcx + 1, tcy - 1, tcz, "#3d2a5e", "metal");
    if (tc % 3 === 0) {
      v.set(tcx - 1, tcy + 1, tcz + 1, "#1a1a1a", "metal");
    }
  }
  
  // === DRAGON FIRE BREATH ===
  
  // Left side flame burst
  for (let f = 0; f < 18; f++) {
    const fy = -3 - Math.random() * 6;
    const fx = -1 + (Math.random() - 0.5) * 4;
    const fz = Math.sin(f * 0.2) * 3 + 3 + Math.random() * 4;
    
    v.set(Math.floor(fx), Math.floor(fy), Math.floor(fz), "#ff4400", "emissive");
    v.set(Math.floor(fx + 1), Math.floor(fy), Math.floor(fz), "#cc2200", "emissive");
    
    if (Math.random() < 0.5) {
      v.set(Math.floor(fx) + Math.floor(Math.random() * 2), 
           Math.floor(fy) + (Math.random() - 0.5) * 2,
           Math.floor(fz), "#ffaa00", "emissive");
    }
  }
  
  // Right side flame burst
  for (let f = 0; f < 18; f++) {
    const fy = -2 - Math.random() * 6;
    const fx = 1 + (Math.random() - 0.5) * 4;
    const fz = Math.sin(f * 0.15) * 3 + 3 + Math.random() * 4;
    
    v.set(Math.floor(fx), Math.floor(fy), Math.floor(fz), "#ff4400", "emissive");
    v.set(Math.floor(fx - 1), Math.floor(fy), Math.floor(fz), "#cc2200", "emissive");
    
    if (Math.random() < 0.5) {
      v.set(Math.floor(fx) + Math.floor(Math.random() * 2), 
           Math.floor(fy) + (Math.random() - 0.5) * 2,
           Math.floor(fz), "#ffaa00", "emissive");
    }
  }
  
  // Flame sparks and embers
  for (let i = 0; i < 40; i++) {
    const sx = Math.random() * 4 - 1;
    const sy = Math.random() * -6 - 4;
    const sz = Math.random() * 8 + 6;
    if (Math.random() < 0.3) {
      v.set(Math.floor(sx), Math.floor(sy), Math.floor(sz), "#ff6633", "emissive");
    }
  }
  
  // Inner flame glow at mouth opening
  for (let g = 0; g < 3; g++) {
    for (let m = 0; m < 5; m++) {
      const my = -3 + m;
      const mz = Math.sin(m * 0.3) * 2 + 1;
      v.set(2 + Math.floor(Math.random() * 2), my, Math.floor(mz), "#ffffaa", "emissive");
    }
  }
  
  // === ADDITIONAL AMBIENT DETAILS ===
  
  // Hanging stone debris from broken walls
  for (let d = 0; d < 15; d++) {
    const dx = Math.floor(Math.random() * 10);
    const dz = Math.floor(Math.random() * 10);
    const dy = Math.floor(Math.random() * 8);
    if (Math.random() < 0.5) {
      v.set(dx, dy, dz, "#5a5a5a", "stone");
    }
  }
  
  // Tower doorway debris
  for (let db = 20; db < 30; db++) {
    if (Math.random() < 0.4) {
      const dy = 18 + Math.random() * 10;
      const dx = Math.floor(Math.random() * 2 - 1);
      const dz = -2 + Math.floor(Math.random() * 4);
      v.set(dx, dy, dz, "#4d4d4d", "stone");
    }
  }
  
  // Moss patches on tower
  for (let m = 0; m < 12; m++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.floor(Math.random() * 3 + 2);
    const mx = Math.floor(12 + r * Math.cos(angle) - 3);
    const mz = Math.floor(12 + r * Math.sin(angle) - 3);
    const my = Math.floor(Math.random() * 50 + 10);
    for (let mp = 0; mp < 3; mp++) {
      if (Math.random() < 0.6) {
        v.set(mx + (Math.random() - 0.5), my + (Math.random() - 0.5), mz + (Math.random() - 0.5), 
            "#3d5c2d", "moss");
      }
    }
  }
  
  // Weathering - lichen spots
  for (let li = 0; li < 50; li++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.floor(Math.random() * 6 + 3);
    const lx = Math.floor(10 + r * Math.cos(angle) + (Math.random() - 0.5) * 2);
    const lz = Math.floor(10 + r * Math.sin(angle) + (Math.random() - 0.5) * 2);
    const ly = Math.floor(Math.random() * 50 + 20);
    
    if (Math.random() < 0.4) {
      v.set(lx, ly, lz, "#7d8a6a", "matte");
      if (Math.random() < 0.3) v.set(lx + 1, ly, lz, "#6b7a5a", "matte");
    }
  }
  
  // Scattered rubble stones outward
  for (let rb = 0; rb < 40; rb++) {
    const rx = Math.floor((Math.random() - 0.5) * 20);
    const rz = Math.floor((Math.random() - 0.5) * 20);
    const ry = Math.floor(Math.random() * 5);
    
    if (Math.abs(rx) > 8 && Math.abs(rz) > 8 && Math.random() < 0.7) {
      v.set(rx, ry, rz, "#4d4d4d", "stone");
      if (Math.random() < 0.1) {
        v.set(rx + 1, ry + 1, rz, "#3d4d3d", "moss");
      }
    }
  }
  
  // Broken flagstone steps at tower base
  for (let fs = 0; fs < 6; fs++) {
    const fx = -4 + (fs % 2 === 0 ? 2 : -2);
    const fz = -5 + fs;
    const fy = fs;
    
    for (let f = fx; f <= fx + 2; f++) {
      v.set(f, fy, fz, "#5a5a5a", "stone");
      v.set(f, fy - 1, fz + 1, "#6b6b6b", "stone");
    }
  }
  
  // Broken arch lintel above doorway
  for (let al = -5; al <= 5; al++) {
    for (let alt = -1; alt <= 3; alt++) {
      v.set(al, 30 + alt, 3, "#5a4a4a", "stone");
    }
  }
  
  // Cracks and weathering in stone
  for (let cr = 0; cr < 30; cr++) {
    const angle = Math.random() * Math.PI * 2;
    const angle2 = angle * 0.5;
    const crx = Math.floor(10 + 13 * Math.cos(angle2) + Math.sin(angle) * 2);
    const crz = Math.floor(10 + 13 * Math.sin(angle2) + Math.cos(angle) * 2);
    const cry = Math.floor(Math.random() * 40 + 20);
    
    if (Math.random() < 0.6) {
      v.clear(crx, cry, crz);
      if (Math.random() < 0.7) {
        v.set(crx, cry - 1, crz, "#5c5c4c", "matte");
      }
    }
  }
  
  // Some vines creeping from rubble to tower
  for (let iv = 0; iv < 8; iv++) {
    const rvx = Math.floor((Math.random() - 0.5) * 12);
    const rvz = Math.floor((Math.random() - 0.5) * 12);
    const rvy = Math.floor(Math.random() * 4);
    const tx = Math.floor(11 + Math.random() * 4 - 2);
    const ty = Math.floor(10 + Math.random() * 40);
    const tz = Math.floor(11 + Math.random() * 4 - 2);
    
    for (let step = 0; step < 6; step++) {
      if (Math.random() < 0.8) {
        v.set(rvx + step * (tx - rvx) / 6, 
             rvy + step * (ty - rvy) / 6, 
             rvz + step * (tz - rvz) / 6, 
             "#2d4c22", "moss");
      }
    }
  }
  
  // Dragon wing membrane secondary detail
  for (let wmd = -15; wmd < 5; wmd++) {
    for (let wmr = -1; wmr <= 5; wmr++) {
      if (Math.random() < 0.3) {
        const mw = 12 + wmd * 0.5;
        const mwz = Math.floor(Math.sin(wmd * 0.1) * 3);
        v.set(Math.floor(mw), 55 + wmr, mwz, "#3a2a5a", "metal");
        if (Math.random() < 0.1) v.set(Math.floor(mw) + 1, 55 + wmr, mwz, "#4a3a6a", "metal");
      }
    }
  }
}
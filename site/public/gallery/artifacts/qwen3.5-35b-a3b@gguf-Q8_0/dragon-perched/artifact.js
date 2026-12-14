function build(v) {
  // Castle Tower Base - gray stone with moss
  const stoneColors = ["#6d716c", "#5e625d", "#7a7f77", "#4a4e47", "#828680"];
  const mossColors = ["#5a6e4f", "#4a5e3f", "#6b7e5f", "#3f5335"];
  
  // Main tower cylinder - hollow
  for (let y = 0; y < 40; y++) {
    const layerHeight = y === 0 ? 14 : 12;
    const radius = Math.max(4, 5 + y / 8);
    
    // Build circular ring for each layer
    for (let angle = 0; angle < 360; angle += 15) {
      const rad = angle * Math.PI / 180;
      const bx = Math.round(Math.cos(rad) * radius);
      const bz = Math.round(Math.sin(rad) * radius);
      
      // Front wall opening (doorway)
      if (y < 8 && bx > 3 && bx < 6 && bz > -2 && bz < 2) continue;
      
      v.set(bx, y, bz, stoneColors[Math.floor(Math.random() * stoneColors.length)], "matte");
      v.set(bx - Math.sign(bx), y, bz, stoneColors[Math.floor(Math.random() * stoneColors.length)], "matte");
      v.set(bx, y, bz + Math.sign(bz), stoneColors[Math.floor(Math.random() * stoneColors.length)], "matte");
      v.set(bx, y, bz - Math.sign(bz), stoneColors[Math.floor(Math.random() * stoneColors.length)], "matte");
    }
  }
  
  // Doorway - arched entrance
  v.hollowBox(-5, 0, -5, 7, 8, 5, "#4a4e47", "matte");
  
  // Top battlements - broken/crumbled
  for (let angle = 0; angle < 360; angle += 30) {
    const rad = angle * Math.PI / 180;
    const bx = Math.round(Math.cos(rad) * 5);
    const bz = Math.round(Math.sin(rad) * 5);
    
    // Broken crenellations - varying heights
    const heights = [2, 3, 1, 2, 0, 3, 2, 1, 2, 2, 0, 3];
    const h = heights[Math.floor(angle / 30) % heights.length];
    
    for (let by = 0; by < h; by++) {
      const broken = v.math.random() > 0.5 && angle > 90;
      if (broken) continue;
      
      v.set(bx, 40 + by, bz, stoneColors[Math.floor(Math.random() * stoneColors.length)], "matte");
      v.set(bx - Math.sign(bx), 40 + by, bz, stoneColors[Math.floor(Math.random() * stoneColors.length)], "matte");
      v.set(bx, 40 + by, bz - Math.sign(bz), stoneColors[Math.floor(Math.random() * stoneColors.length)], "matte");
      v.set(bx - Math.sign(bx), 40 + by, bz - Math.sign(bz), stoneColors[Math.floor(Math.random() * stoneColors.length)], "matte");
    }
  }
  
  // Moss creeping up tower
  for (let y = 10; y < 38; y++) {
    if (Math.random() > 0.7) continue;
    for (let angle = 0; angle < 360; angle += 45) {
      if (Math.random() > 0.6) continue;
      const rad = angle * Math.PI / 180;
      const radius = 5 + y / 10;
      const bx = Math.round(Math.cos(rad) * radius);
      const bz = Math.round(Math.sin(rad) * radius);
      
      // Skip the front doorway area
      if (bx > 2 && bx < 6 && Math.abs(bz) < 3) continue;
      
      v.set(bx, y, bz, mossColors[Math.floor(Math.random() * mossColors.length)], "matte");
      v.set(bx + 1, y, bz, mossColors[Math.floor(Math.random() * mossColors.length)], "matte");
      v.set(bx, y + 1, bz, mossColors[Math.floor(Math.random() * mossColors.length)], "matte");
    }
  }
  
  // Rubble at tower base
  const rubblePositions = [
    [12, 0, 10], [10, 0, 11], [11, 1, 12], [9, 0, 10],
    [-10, 0, 12], [-12, 1, 10], [-11, 0, 8],
    [7, 0, -13], [8, 1, -12], [6, 0, -11],
    [-8, 0, -14], [-6, 1, -10], [-9, 0, -13],
    [13, 0, 0], [12, 1, 1], [10, 0, -1],
  ];
  for (const [rx, ry, rz] of rubblePositions) {
    const size = Math.floor(Math.random() * 2) + 1;
    const color = stoneColors[Math.floor(Math.random() * stoneColors.length)];
    v.box(rx - size, ry, rz - size, rx + size, ry + size, rz + size, color, "matte");
  }
  
  // === DRAGON ===
  
  // Dragon's feet/claws gripping the tower
  const dragonBaseY = 36;
  
  // Right foot - gripping right side of tower
  v.box(3, dragonBaseY, 2, 5, dragonBaseY + 2, 4, "#3a3f38", "matte");
  v.line(4, dragonBaseY + 1, 3, 6, dragonBaseY, 2, "#3a3f38", "matte");
  v.line(4, dragonBaseY + 1, 4, 6, dragonBaseY, 3, "#3a3f38", "matte");
  v.line(4, dragonBaseY + 1, 2, 6, dragonBaseY, 1, "#3a3f38", "matte");
  v.set(7, dragonBaseY - 1, 2, "#3a3f38", "matte");
  v.set(7, dragonBaseY - 2, 2, "#3a3f38", "matte");
  
  // Left foot - gripping left side
  v.box(-5, dragonBaseY, 2, -3, dragonBaseY + 2, 4, "#3a3f38", "matte");
  v.line(-4, dragonBaseY + 1, 3, -6, dragonBaseY, 2, "#3a3f38", "matte");
  v.line(-4, dragonBaseY + 1, 4, -6, dragonBaseY, 3, "#3a3f38", "matte");
  v.line(-4, dragonBaseY + 1, 2, -6, dragonBaseY, 1, "#3a3f38", "matte");
  v.set(-7, dragonBaseY - 1, 2, "#3a3f38", "matte");
  v.set(-7, dragonBaseY - 2, 2, "#3a3f38", "matte");
  
  // Tail coiled around tower base
  for (let i = 0; i < 15; i++) {
    const tailAngle = (i * 15) - 20;
    const tailRadius = 6 - i * 0.3;
    const tailY =dragonBaseY - 5 + i * 2;
    const tx = Math.round(Math.cos(tailAngle * Math.PI / 180) * tailRadius);
    const tz = Math.round(Math.sin(tailAngle * Math.PI / 180) * tailRadius);
    
    v.box(tx - 2, tailY - 1, tz - 2, tx + 2, tailY + 1, tz + 2, "#3a3f38", "matte");
    
    // Tail spikes going down to tower base
    if (i > 3 && i < 12) {
      const spikeY = tailY - 6 + (i - 3);
      if (spikeY >= 0) {
        v.line(tx, tailY, tz, 0, Math.max(0, spikeY), 0, "#3a3f38", "matte");
      }
    }
  }
  
  // Tail tip - curved up
  v.box(-3, 8, 2, 1, 12, 5, "#3a3f38", "matte");
  v.box(1, 11, 3, 3, 13, 5, "#4a4f48", "matte");
  
  // Dragon body - segmented torso
  const bodyCenterY = dragonBaseY + 8;
  const bodyLength = 12;
  
  for (let segment = 0; segment < bodyLength; segment++) {
    const segX = segment * 2 + 5;
    const segY = bodyCenterY - Math.floor(segment / 4);
    
    let segWidth = 5;
    let segDepth = 4;
    let segHeight = 4;
    
    if (segment < 3) { segWidth = 4; segHeight = 5; }
    else if (segment >= 8) { segWidth = 4; segDepth = 3; segHeight = 3; }
    
    v.box(segX - segWidth, segY - segHeight, segZ - segDepth, 
          segX + segWidth, segY + segHeight, segZ + segDepth, 
          "#3e4a3f", "matte");
    
    // Spine ridge
    v.line(segX, segY + segHeight, segZ, segX, segY + segHeight + 3, segZ, "#4a3f3a", "matte");
    if (segment % 2 === 0) {
      v.set(segX, segY + segHeight + 2, segZ - 1, "#4a3f3a", "matte");
      v.set(segX, segY + segHeight + 2, segZ + 1, "#4a3f3a", "matte");
    }
    
    // Scales variation
    if (Math.random() > 0.3) {
      v.set(segX + segWidth, segY, segZ, "#4a5348", "matte");
    }
  }
  
  // Chest plates - armored front
  for (let px = 6; px < 12; px++) {
    for (let pz = 1; pz < 4; pz += 2) {
      for (let py = Math.floor(bodyLength / 2); py < bodyLength - 2; py++) {
        v.set(px, bodyCenterY - Math.floor(py / 3) + py, pz, "#4a3f3a", "metal");
      }
    }
  }
  
  // === WINGS - dramatic spread ===
  
  // Left wing - spread backward and up
  const wingBaseLeft = { x: 6, y: 18, z: 5 };
  for (let i = 0; i < 8; i++) {
    const wingAngle = -20 - i * 12;
    const wingLen = 8 - i;
    const wx = wingBaseLeft.x + Math.cos(wingAngle * Math.PI / 180) * wingLen;
    const wy = wingBaseLeft.y + Math.sin(wingAngle * Math.PI / 180) * wingLen + 5;
    const wz = wingBaseLeft.z + Math.sin(wingAngle * Math.PI / 180) * wingLen;
    
    v.box(wx - 1, wy - 1, wz - 1, wx + 1, wy + 1, wz + 1, "#2a2e2a", "matte");
    
    // Wing membrane ribs
    for (let r = 0; r < i; r++) {
      const ribX = wingBaseLeft.x + Math.cos(wingAngle * Math.PI / 180) * r * 1.5;
      const ribY = wingBaseLeft.y + Math.sin(wingAngle * Math.PI / 180) * r * 1.5 + 2;
      const ribZ = wingBaseLeft.z + Math.sin(wingAngle * Math.PI / 180) * r * 1.5;
      v.set(ribX, ribY, ribZ, "#3a3e3a", "metal");
    }
  }
  
  // Left wing membrane
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 5; j++) {
      const membraneX = wingBaseLeft.x + Math.cos(-30 * Math.PI / 180) * (8 - i) * 1.2;
      const membraneY = wingBaseLeft.y + Math.sin(-30 * Math.PI / 180) * (8 - i) * 1.2 + 2 + j;
      const membraneZ = wingBaseLeft.z + Math.sin(-30 * Math.PI / 180) * (8 - i) * 1.2 + (j - 2);
      
      if (Math.random() > 0.1) {
        v.set(membraneX, membraneY, membraneZ, "#2a2e2a", "matte");
      }
    }
  }
  
  // Right wing - spread forward and more dramatic
  const wingBaseRight = { x: 6, y: 18, z: -5 };
  for (let i = 0; i < 9; i++) {
    const wingAngle = 30 + i * 10;
    const wingLen = 10 - i;
    const wx = wingBaseRight.x + Math.cos(wingAngle * Math.PI / 180) * wingLen;
    const wy = wingBaseRight.y + Math.sin(wingAngle * Math.PI / 180) * wingLen + 8;
    const wz = wingBaseRight.z + Math.sin(wingAngle * Math.PI / 180) * wingLen;
    
    v.box(wx - 1, wy - 1, wz - 1, wx + 1, wy + 1, wz + 1, "#2a2e2a", "matte");
    
    // Wing skeleton/spines
    for (let r = 0; r < i; r++) {
      const ribX = wingBaseRight.x + Math.cos(wingAngle * Math.PI / 180) * r * 1.3;
      const ribY = wingBaseRight.y + Math.sin(wingAngle * Math.PI / 180) * r * 1.3 + 3;
      const ribZ = wingBaseRight.z + Math.sin(wingAngle * Math.PI / 180) * r * 1.3;
      v.line(ribX, ribY, ribZ, wingX, wy, wingZ, "#3a3e3a", "metal");
    }
  }
  
  // Right wing membrane
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 6; j++) {
      const membraneX = wingBaseRight.x + Math.cos(35 * Math.PI / 180) * (9 - i) * 1.1;
      const membraneY = wingBaseRight.y + Math.sin(35 * Math.PI / 180) * (9 - i) * 1.1 + 4 + j;
      const membraneZ = wingBaseRight.z + Math.sin(35 * Math.PI / 180) * (9 - i) * 1.1 + (j - 2);
      
      if (Math.random() > 0.15) {
        v.set(membraneX, membraneY, membraneZ, "#2a2e2a", "matte");
      }
    }
  }
  
  // === NECK - arched gracefully ===
  const neckLength = 10;
  for (let n = 0; n < neckLength; n++) {
    const neckX = 12 + n * 0.8;
    const neckY = bodyCenterY - 2 + n * 1.2 - Math.pow((n - 2) / 8, 3) * 8;
    const neckZ = 4 + n * 0.3;
    const neckRadius = Math.max(1, 3 - n * 0.15);
    
    v.box(neckX - neckRadius, neckY - neckRadius, neckZ - neckRadius,
          neckX + neckRadius, neckY + neckRadius, neckZ + neckRadius, 
          "#3a4a3f", "matte");
    
    // Neck spikes going up
    if (n % 3 === 0) {
      v.set(neckX, neckY + neckRadius, neckZ, "#4a3f36", "metal");
      v.set(neckX, neckY + neckRadius + 2, neckZ, "#4a3f36", "metal");
    }
    
    // Throat pouch
    if (n > 5) {
      v.set(neckX + 1, neckY, neckZ + 2, "#2a3a2f", "matte");
    }
  }
  
  // === HEAD - horned with snout ===
  const headX = 12 + neckLength * 1;
  const headY = bodyCenterY - 2 + neckLength * 1 - 3;
  const headZ = 7;
  
  // Main head sphere
  v.sphere(headX, headY, headZ, 5, "#3a4a3f", "matte");
  
  // Snout - elongated
  for (let sx = 0; sx < 5; sx++) {
    for (let sy = -2; sy < 2; sy++) {
      for (let sz = -2; sz < 2; sz++) {
        if (sx * sx + sy * sy + sz * sz > 36) continue;
        v.set(headX + 5 + sx, headY + sy, headZ + sz, "#4a5a4f", "matte");
      }
    }
  }
  
  // Jaws - open mouth
  v.box(headX + 8, headY - 1, headZ - 2, headX + 11, headY + 1, headZ + 2, "#2a1a1f", "matte");
  v.box(headX + 8, headY - 3, headZ - 2, headX + 11, headY - 1, headZ + 2, "#1a1515", "matte");
  
  // Teeth along upper jaw
  for (let tx = 8; tx < 11; tx += 2) {
    for (let tz = -2; tz <= 2; tz += 2) {
      v.box(headX + tx, headY, headZ + tz, headX + tx + 1, headY + 2, headZ + tz, "#5a5a5a", "matte");
    }
  }
  
  // Teeth along lower jaw
  for (let tx = 8; tx < 11; tx += 2) {
    for (let tz = -2; tz <= 2; tz += 2) {
      v.box(headX + tx, headY - 3, headZ + tz, headX + tx + 1, headY - 1, headZ + tz, "#5a5a5a", "matte");
    }
  }
  
  // Horns - curved backward
  // Left horn
  for (let h = 0; h < 8; h++) {
    const hornAngle = 80 - h * 8;
    const hornLen = 8 - h;
    const hx = headX + Math.cos(hornAngle * Math.PI / 180) * h * 0.8;
    const hy = headY + 4 + Math.sin(hornAngle * Math.PI / 180) * h * 1.2;
    const hz = headZ - 4 - h * 0.5;
    v.set(hx, hy, hz, "#2a2a2a", "metal");
    v.set(hx - 1, hy, hz, "#2a2a2a", "metal");
    v.set(hx, hy - 1, hz, "#2a2a2a", "metal");
  }
  
  // Right horn
  for (let h = 0; h < 8; h++) {
    const hornAngle = 80 - h * 8;
    const hornLen = 8 - h;
    const hx = headX + Math.cos(hornAngle * Math.PI / 180) * h * 0.8;
    const hy = headY + 4 + Math.sin(hornAngle * Math.PI / 180) * h * 1.2;
    const hz = headZ + 4 + h * 0.5;
    v.set(hx, hy, hz, "#2a2a2a", "metal");
    v.set(hx + 1, hy, hz, "#2a2a2a", "metal");
    v.set(hx, hy - 1, hz, "#2a2a2a", "metal");
  }
  
  // Brow ridge horns
  for (let bh = 0; bh < 4; bh++) {
    const bhX = headX + 3 + bh * 1;
    const bhY = headY + 3 + bh * 1.5;
    const bhZ = headZ - 3;
    v.set(bhX, bhY, bhZ, "#3a2a2a", "metal");
    v.set(bhX + bh, bhY + bh, bhZ, "#3a2a2a", "metal");
  }
  
  // Eyes - glowing emissive
  v.set(headX + 6, headY + 2, headZ - 2, "#ffff00", "emissive");
  v.set(headX + 6, headY + 2, headZ - 3, "#ffaa00", "emissive");
  v.set(headX + 6, headY + 2, headZ + 2, "#ffff00", "emissive");
  v.set(headX + 6, headY + 2, headZ + 3, "#ffaa00", "emissive");
  
  // === FIRE BREATH - emissive burst from mouth ===
  const fireStartX = headX + 11;
  const fireStartY = headY - 1;
  const fireStartZ = headZ;
  
  // Inner hot fire
  for (let i = 0; i < 12; i++) {
    for (let j = 0; j < 4; j++) {
      const fireColor = i < 4 ? "#ffffff" : i < 7 ? "#ffff66" : i < 10 ? "#ffaa00" : "#cc4400";
      const spreadX = (Math.random() - 0.5) * i * 0.8;
      const spreadY = (Math.random() - 0.5) * i * 0.5 + (j - 1.5);
      const spreadZ = (Math.random() - 0.5) * i * 0.6;
      v.set(fireStartX + i + spreadX, fireStartY + spreadY, fireStartZ + spreadZ, fireColor, "emissive");
    }
  }
  
  // Flame particles - random bursts
  for (let p = 0; p < 30; p++) {
    const px = fireStartX + Math.random() * 8 + Math.random() * 4;
    const py = fireStartY + (Math.random() - 0.5) * 4;
    const pz = fireStartZ + (Math.random() - 0.5) * 3;
    const pSize = Math.floor(Math.random() * 2) + 1;
    const pColor = Math.random() > 0.7 ? "#ffffff" : Math.random() > 0.4 ? "#ffaa00" : "#cc4400";
    
    if (pSize === 2) {
      v.box(px - 1, py - 1, pz - 1, px + 1, py + 1, pz + 1, pColor, "matte");
    } else {
      v.set(px, py, pz, pColor, "emissive");
    }
  }
  
  // Additional wing details - membrane veins
  // Left wing
  for (let w = 0; w < 4; w++) {
    for (let v = 0; v < 8; v++) {
      const vx = wingBaseLeft.x + Math.cos(-25 * Math.PI / 180) * (6 - v * 0.8) + (w - 2) * 1.5;
      const vy = wingBaseLeft.y + Math.sin(-25 * Math.PI / 180) * (6 - v * 0.8) - v;
      const vz = wingBaseLeft.z + Math.sin(-25 * Math.PI / 180) * (6 - v * 0.8) + v;
      v.set(vx, vy, vz, "#1a1a1a", "matte");
    }
  }
  
  // Right wing membrane veins
  for (let w = 0; w < 5; w++) {
    for (let v = 0; v < 9; v++) {
      const vx = wingBaseRight.x + Math.cos(32 * Math.PI / 180) * (8 - v * 0.9) + (w - 2.5) * 1.3;
      const vy = wingBaseRight.y + Math.sin(32 * Math.PI / 180) * (8 - v * 0.9) + v;
      const vz = wingBaseRight.z + Math.sin(32 * Math.PI / 180) * (8 - v * 0.9) + v;
      v.set(vx, vy, vz, "#1a1a1a", "matte");
    }
  }
  
  // Tail - adding spines along its length
  for (let t = 10; t < 14; t++) {
    const tailAngle = (t * 15) - 20;
    const tailRadius = 6 - t * 0.3;
    const tailY = dragonBaseY - 5 + t * 2;
    const tx = Math.round(Math.cos(tailAngle * Math.PI / 180) * tailRadius);
    const tz = Math.round(Math.sin(tailAngle * Math.PI / 180) * tailRadius);
    
    v.set(tx, tailY + 2, tz, "#2a3028", "metal");
    v.set(tx, tailY + 3, tz, "#353a32", "metal");
  }
  
  // Add more detail to dragon body - additional scale texture
  for (let sx = 8; sx < 18; sx += 2) {
    for (let sy = 0; sy < 6; sy++) {
      if (Math.random() > 0.6) {
        v.set(sx, bodyCenterY - 3 + sy, 3, "#2e3a2f", "matte");
        v.set(sx, bodyCenterY - 2 + sy, 4, "#2e3a2f", "matte");
      }
    }
  }
  
  // Tower - add broken walls at various levels
  for (let y = 15; y < 35; y += 8) {
    if (Math.random() > 0.5) {
      // Missing section at back
      for (let angle = 140; angle < 220; angle += 30) {
        const rad = angle * Math.PI / 180;
        const bx = Math.round(Math.cos(rad) * 5);
        const bz = Math.round(Math.sin(rad) * 5);
        v.clear(bx, y, bz);
        v.clear(bx - Math.sign(bx), y, bz);
      }
    }
  }
  
  // Tower - add window openings with glass
  v.set(6, 16, 4, "#222233", "glass");
  v.set(6, 17, 4, "#222233", "glass");
  v.set(6, 18, 4, "#222233", "glass");
  
  v.set(-5, 22, 4, "#332233", "glass");
  v.set(-4, 22, 4, "#332233", "glass");
  v.set(-6, 22, 4, "#332233", "glass");
  
  // Tower - add a broken flagpole
  v.line(0, 35, 0, 0, 40, 0, "#888888", "metal");
  v.line(0, 40, 0, 2, 41, -1, "#888888", "metal");
  v.line(0, 40, 0, -2, 41, 1, "#888888", "metal");
  
  // Dragon - add wing claws/fingers
  // Front of left wing
  v.line(wingBaseLeft.x, wingBaseLeft.y, wingBaseLeft.z - 3, 
         wingBaseLeft.x + 6, wingBaseLeft.y - 3, wingBaseLeft.z - 5, "#2a2a2a", "matte");
  v.line(wingBaseLeft.x, wingBaseLeft.y, wingBaseLeft.z - 2, 
         wingBaseLeft.x + 7, wingBaseLeft.y - 4, wingBaseLeft.z - 6, "#2a2a2a", "matte");
  
  // Front of right wing
  v.line(wingBaseRight.x, wingBaseRight.y, wingBaseRight.z + 3, 
         wingBaseRight.x + 7, wingBaseRight.y + 2, wingBaseRight.z + 6, "#2a2a2a", "matte");
  v.line(wingBaseRight.x, wingBaseRight.y, wingBaseRight.z + 2, 
         wingBaseRight.x + 8, wingBaseRight.y + 4, wingBaseRight.z + 7, "#2a2a2a", "matte");
  
  // Dragon shoulder plates
  v.set(8, 20, 4, "#3a2a25", "metal");
  v.set(9, 19, 3, "#4a3a35", "metal");
  v.set(7, 21, 3, "#4a3a35", "metal");
  v.set(10, 20, 2, "#4a3a35", "metal");
  
  // Dragon hip plates (tail connection)
  v.set(10, 10, 4, "#4a3a35", "metal");
  v.set(9, 9, 3, "#3a2a25", "metal");
  v.set(11, 11, 3, "#3a2a25", "metal");
  
  // Tower - add some broken stonework floating nearby
  for (let i = 0; i < 8; i++) {
    const rx = (Math.random() - 0.5) * 12 + 10;
    const ry = Math.random() * 15 + 25;
    const rz = (Math.random() - 0.5) * 10;
    
    if (Math.random() > 0.5) {
      v.box(rx - 1, ry - 1, rz - 1, rx + 1, ry + 1, rz + 1, "#5a5a5a", "matte");
    } else {
      v.set(rx, ry, rz, "#6a6a6a", "matte");
    }
  }
  
  // Tower - add a few hanging chains broken from tower
  v.set(3, 30, 3, "#4a4a4a", "metal");
  v.set(3, 29, 3, "#4a4a4a", "metal");
  v.set(3, 28, 3, "#4a4a4a", "metal");
  v.set(3, 27, 3, "#4a4a4a", "metal");
  v.box(3, 27, 3, 4, 28, 4, "#3a3a3a", "metal");
  
  // Tower - add vines cascading down
  const vineZ = 8;
  const vineX = -4;
  for (let vy = 35; vy > 8; vy--) {
    if (Math.random() > 0.4) {
      const vineColor = mossColors[Math.floor(Math.random() * mossColors.length)];
      v.set(vineX, vy, vineZ, vineColor, "matte");
      v.set(vineX + 1, vy, vineZ, vineColor, "matte");
    }
  }
  // Vines curling on ground
  for (let vgl = 0; vgl < 5; vgl++) {
    const gvz = vineZ + vgl * 2;
    const gvX = vineX - 2 + Math.sin(vgl * 1.5) * 3;
    const gvY = Math.max(1, 8 - vgl);
    v.set(gvX, gvY, gvz, "#4a6e4f", "matte");
    v.set(gvX - 1, gvY, gvz, "#5a7e5f", "matte");
  }
  
  // Tower - additional moss at base level
  for (let my = 0; my < 5; my++) {
    for (let ma = 0; ma < 360; ma += 60) {
      const mr = 5;
      const bx = Math.round(Math.cos(ma * Math.PI / 180) * mr);
      const bz = Math.round(Math.sin(ma * Math.PI / 180) * mr);
      if (Math.random() > 0.4) {
        v.set(bx, my, bz, mossColors[Math.floor(Math.random() * mossColors.length)], "matte");
      }
    }
  }
}
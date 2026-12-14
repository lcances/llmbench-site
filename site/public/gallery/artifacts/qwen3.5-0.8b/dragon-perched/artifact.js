function build(v) {
  // Define scene colors
  const COLORS = {
    sky: 19554596, // Cyan-soft
    stone_0: 0xe34e1d,
    stone_1: 0xff6655,
    stone_2: 0xff9900,
    stone_3: 0x9e9e9e,
    wood_0: 0x888888,
    wood_1: 0x000000,
    brick_0: 0x8b4513,
    brick_1: 0xffffff,
    wood_2: 0x757575,
    glass_0: 0xcccccc,
    glass_1: 0x808080,
    emic_0: 0xffffff,
    emic_1: 0x990000,
  };
  const EMISSIVE = {
    flame: 0xcc3322,
    eye: 0x222222,
    glow: 0x00ffff,
  };

  let v = createScene(0, 0, 128);

  // Create ground
  for (let z = -64; z <= 64; z++) {
    const gridY = floor(z);
    if (gridY >= -32 && gridY <= 128) {
      const color = COLORS.stone_0;
      for (let x = -64; x <= 64; x++) {
        const y = gridY + x.y;
        // Floor of tower
        if (Math.random() < 0.1) {
          v.createVoxel(x, y, z, color, EMISSIVE);
        } else {
          v.createVoxel(x, y, z, color, EMISSIVE);
        }
      }
    }
  }

  // Create castle turret (circular)
  const turretRadius = Math.min(-16, 32) + (Math.random() * 8);
  const turretPos = [-64, gridY, 0];
  
  for (let angle = 0; angle <= 360; angle += 20) {
    const angleRad = angle * Math.PI / 180;
    const angleY = turretPos.y + Math.sin(angle * 0.37) * turretRadius + Math.cos(angle * 0.37) * turretRadius;
    
    // Crenellations
    const height = Math.abs(Math.sin(angle * 2.5));
    height = parseFloat(height.toFixed(2));
    
    if (height > 2) {
      v.box(
        turretPos.x, 
        turretPos.y + height + 1, 
        turretPos.z, 
        turretPos.x + 1, 
        turretPos.y + height - 2, 
        turretPos.z + 1,
        color,
        EMISSIVE
      );
    }
  }

  // Arched doorway with windows
  const archHeight = 16;
  const archY = -32; // Ground, arch at 0, doorway at ground level
  let maxY = 0;
  
  const archX0 = 0;
  const archY0 = archY;
  const archZ0 = archY + 7;

  for (let x = 0; x <= 28; x++) {
    for (let z = 7; z <= archY + 7; z++) {
      if (z < 10) continue;
      
      const height = 1;
      if (Math.random() < 0.05) height = parseFloat(height.toFixed(2));
      
      if (height > 1) {
        const color = Math.random() < 0.1 ? COLORS.wood_1 : COLORS.stone_1;
        for (let i = 0; i <= 20; i++) {
          v.box(
            x,
            archY + Math.sin(i * 2) * height + i * 0.5,
            archZ0 + Math.cos(i * 2) * height,
            x - 0.5,
            archY + Math.cos(i * 2) * height,
            archZ0 + Math.sin(i * 2) * height,
            color,
            EMISSIVE
          );
        }
      }
    }
  }

  // Add vines/crembling stone
  for (let z = -64; z <= 64; z++) {
    const gridY = floor(z);
    const isVine = Math.floor(z) < 0 || Math.floor(z) > 7 || Math.floor(z) >= archY + 7;
    
    let color;
    if (isVine) color = COLORS.emic_1;
    else color = COLORS.stone_2;
    
    let height = 1 + Math.random() * 8;
    height = parseFloat(height.toFixed(2));
    
    if (height > 2) {
      v.box(
        0,
        archY + Math.sin(gridY * 0.5) * height + gridY,
        archZ0 + Math.cos(gridY * 0.5) * height,
        gridY - 0.5,
        archY + 0.5,
        archZ0 + height,
        color,
        EMISSIVE
      );
    }
  }

  // Create dragon
  const dragonPos = [
    0,
    -54, // Start at tower level
    isVine ? -57 : 57
  ];

  // Base dragon body
  for (let angle = 0; angle <= 2 * Math.PI; angle += 0.1) {
    const angleRad = angle * Math.PI / 180;
    const x = dragonPos.x + Math.cos(angle) * 56;
    const y = dragonPos.y + Math.sin(angle) * 56;
    
    const size = 2 + Math.sin(angle * 2) * 0.5;
    const color = Math.random() < 0.2 ? COLORS.wood_1 : COLORS.wood_0 + Math.random() * 50;
    
    v.box(
      Math.max(0, Math.min(x + 3, x - 3)),
      Math.max(0, Math.min(y + 3, y - 3)),
      dragonPos.z,
      0.5 * size,
      10 - Math.floor(Math.random() * 7),
      dragonPos.z + 1,
      color,
      EMISSIVE
    );
  }

  // Neck, horns, head, eyes
  for (let angle = 0; angle < 4 * Math.PI; angle += 0.15) {
    const angleRad = angle * Math.PI / 180;
    const neckHeight = 8;
    const headHeight = 14;
    
    const x = dragonPos.x;
    
    const color = Math.random() < 0.3 ? Colors.emic_0 : Colors.stone_2;
    
    // Horn shape
    for (let i = 0; i <= 4; i++) {
      if (i >= 0) {
        const hp = Math.sin(angleRad * 2 * i) * Math.cos(angleRad) * 0.3 * i;
        v.box(
          Math.max(x - 2, Math.min(x + 2, 2)),
          Math.max(y + neckHeight/2 - 2, Math.min(y + neckHeight/2 + 2, 2)),
          Math.max(x, dragonPos.z + 0.5),
          Math.max(x + 2, dragonPos.z),
          Math.max(x, dragonPos.z + 0.5),
          Math.max(y + neckHeight/2 - 2, Math.min(y + neckHeight/2 + 2, 2)),
          color,
          EMISSIVE
        );
      }
      if (i >= 1) {
        const heep = Math.sin(Math.PI * angleRad * 2 * i) * Math.cos(angleRad) * 0.3 * i;
        // This is just for heads
      }
    }
    
    v.box(
      Math.max(0, dragonPos.x),
      Math.max(0, dragonPos.y),
      Math.max(x, dragonPos.z),
      0.3,
      4,
      dragonPos.z,
      color,
      EMISSIVE
    );
    
    // Head
    const headX = Math.max(x, dragonPos.x) + Math.cos(angle) * 8;
    const headY = Math.max(y, dragonPos.y);
    
    // Eyes
    const eyeSize = 0.6;
    const eyeOffset = Math.max(Math.random() - 0.5, 0);
    
    v.box(
      Math.max(0, Math.min(headX, headX + 0.5, 1 - eyeOffset)),
      Math.max(0, Math.min(headY, headY + 0.5, 1 - eyeOffset)),
      dragonPos.z,
      eyeSize,
      eyeSize,
      dragonPos.z,
      Math.random() > 0.5 ? COLORS.wood_0 : COLORS.emissive,
      EMISSIVE
    );
  }
  // Add additional eyes on different sides
  for (let angle = 1; angle <= 1.7; angle += 0.1) {
    const angleRad = angle * Math.PI / 180;
    const headX = Math.max(x, dragonPos.x) + Math.cos(angle) * 7;
    const headY = Math.max(y, dragonPos.y);
    v.box(
      Math.max(0, Math.min(headX, headX + 0.5, 1 - eyeOffset)),
      Math.max(0, Math.min(headY, headY + 0.5, 1 - eyeOffset)),
      angle,
      0.3,
      0.5,
      dragonPos.z,
      Math.random() > 0.5 ? COLORS.wood_0 : COLORS.emissive,
      EMISSIVE
    );
  }

  // Wings
  const wingStrength = Math.random() < 0.1 ? 1 : 2.5;
  const wingSize = 4;
  const wingOffset = angle / 2;
  
  for (let index = 0; index < 6; index++) {
    const indexAngle = (index * Math.PI) / 2;
    const wingHeight = Math.random() < 0.1 ? 0 : 6;
    
    if (wingHeight > 2) {
      const color = COLORS.wood_0;
      const x = Math.max(Math.cos(indexAngle) * wingSize, Math.min(Math.cos(indexAngle) * wingSize + 3, 1 - wingSize));
      const y = Math.max(Math.sin(indexAngle) * wingSize, Math.min(Math.sin(indexAngle) * wingSize + 3, 1 - wingSize));
      
      if (wingStrength > 0.1) {
        // Large wing sections
        v.box(
          Math.max(x - 2, x + 2),
          Math.max(y - 5, y + 5),
          Math.max(z, z + wingHeight),
          1.5,
          2.5,
          z + 1,
          color,
          EMISSIVE
        );
      } else {
        // Wing segments
        const spin = Math.sin(index * 0.2);
        const t = Math.sin(index * 0.3) * Math.cos(index * 0.35);
        
        // Main wing
        v.box(
          Math.max(x - 3, x + 2.5),
          Math.max(y - 5, y + 5),
          Math.max(z + wingHeight, z + wingHeight + 5),
          3,
          4,
          z + 3,
          color,
          EMISSIVE
        );
      }
      
      // Wing tip
      if (index >= 0 && index < 4) {
        const tips = [index * 0.8, index * 0.1, Math.random() > 1 ? 1.1 : 0.9, Math.random() < 1 ? 1.1 : 0.9];
        const tipX = Math.max(x - 2, x + 2.5, Math.max(tips[0], Math.min(tips[1], Math.max((twilight[0]) * 1.5, Math.min((twilight[0])) * 0.5, 0.69))));
        const tipY = Math.max(y - 5, y + 5, Math.max(tips[0], Math.min(tips[1], Math.max((twilight[0])) * 0.5, Math.min((twilight[0])) * 0.5, 0.6))));
        
        const tipWings = new Array(2).fill(0).map(()=> Math.cos((twilight[0])) * 0.2 + Math.sin((twilight[0])) * 0.2).join('');
        const tipBg = new Array(2).fill(0).map(()=> Math.cos((twilight[0])) * 0.5 + Math.sin((twilight[0])) * 0.5).join('');
        
        for (let tip = 0; tip < 2; tip++) {
          const tipWing = tips[tip] > 0 ? `${tipWings}${tipWing}` : "";
          const tipBg = tips[tip] > 0 ? `${tipBg}` : "";
          
          v.line(Math.max(x - 3, x + 2.5), Math.max(y - 5, y + 5),
            Math.max(z + wingHeight, z + wingHeight + 5),
            wingHeight,
            wingHeight + 5,
            wingHeight + 5,
            color,
            EMISSIVE
        );
        
        v.line(Math.max(x, dragonPos.x), Math.max(y, dragonPos.y),
          Math.max(x - 2, x + 2),
          Math.max(y, dragonPos.y),
          Math.min(z, dragonPos.z),
          Math.min(z, dragonPos.z + 1),
          color,
          EMISSIVE
        );
        v.line(Math.max(x - 2, x + 2),
          Math.max(y - 5, y + 5),
          Math.max(y, dragonPos.y),
          Math.max(x, dragonPos.x),
          Math.max(z, dragonPos.z),
          Math.max(z, dragonPos.z + 0.5),
          color,
          EMISSIVE
        );
        
        // Wing tips
        v.box(
          Math.max(x - 2, x + 2.5),
          Math.max(y - 2, y + 5),
          Math.max(z + wingHeight, z + wingHeight + 2),
          1.5,
          2.5,
          z + 2,
          color,
          EMISSIVE
        );
      } else {
        // Wing segments
        const spin = Math.sin(index * 0.2);
        const t = Math.sin(index * 0.3) * Math.cos(index * 0.35);
        
        // Main wing
        v.box(
          Math.max(x - 3, x + 2.5),
          Math.max(y - 5, y + 5),
          Math.max(z + wingHeight, z + wingHeight + 5),
          3,
          4,
          z + 1,
          color,
          EMISSIVE
        );
      }
    } else {
      // Wing base
      v.box(
        Math.max(x, dragonPos.x),
        Math.max(y, dragonPos.y),
        dragonPos.z,
        3,
        4,
        dragonPos.z,
        color,
        EMISSIVE
      );
    }
  }

  // Flute-like fire crackle
  for (let i = 0; i <= 10; i++) {
    let size = 3 + Math.random() * 3;
    if (i < 6) {
      size = Math.random() * 2 + 1;
      size = parseFloat(size.toFixed(2));
    }
    if (i >= 7) {
      size = Math.random() * 2;
    }
    
    v.box(
      Math.max(0, Math.min(1 - angle * 0.5, 1 - (Math.random() > 0.5 ? 1 * i : i)), 
      Math.max(0, Math.min(1 - angle * 0.5, 1 - (Math.random() > 0.5 ? 1 * i : i))), 
      Math.max(0, Math.min(1, dragonPos.z + Math.random() * 5)),
      size,
      size,
      dragonPos.z + 1,
      color
    );
  }

  // Decorative elements
  for (let angle = 0; angle <= Math.PI * 2; angle += 0.1) {
    const angleRad = angle * Math.PI / 180;
    const base = Math.sin(angle) * Math.cos(angle * 2) * 0.5;
    
    for (let i = 0; i <= 15; i++) {
      const color = Math.random() < 0.2 ? COLORS.wood_0 : COLORS.stone_1;
      
      v.box(
        angle * 0.
        dragonPos.z + 0.5,
        dragonPos.y + base + 1,
        angle * 0.
        dragonPos.z,
        0.4,
        0.5,
        dragonPos.z,
        color,
        EMISSIVE
      );
    }
  }

  // Add small debris on the tower base
  for (let i = 0; i <= 20; i++) {
    const debris = Math.sin(i * 0.5) + Math.cos(i * 0.5) * (Math.random() < 0.3 ? 1 : 2);
    const color = Math.random() < 0.3 ? COLORS.wood_1 : COLORS.stone_2;
    const pos = 0,
    varX = Math.abs(debris) * 3,
    varY = Math.floor(debris) * 2,
    varZ = 1;
    
    v.box(pos, varY, varZ, 1, 2, varZ, color, EMISSIVE);
  }
  
  // Add small debris at the arch doorway
  const archX0 = dragonPos.x;
  const archY0 = dragonPos.y;
  for (let i = 0; i <= 20; i++) {
    const debris = Math.sin(i * 0.5) + Math.cos(i * 0.5) * (Math.random() < 0.3 ? 1 : 2);
    const pos = archX0 + Math.abs(debris) * 2;
    const varY = Math.floor(debris) * 2;
    const varZ = 2;
    v.box(pos, varY, varZ, 1.3, 1.5, varZ, color, EMISSIVE);
  }
};

// Create a scene from the origin point (0, 0, 0)
createScene(x, y, z) {
  const sceneV = new Vector3();
  sceneV.set(x, y, z);
  return sceneV;
}
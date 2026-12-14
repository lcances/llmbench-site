function build(v) {
  const STONE_LIGHT = "#a0a0a0";
  const STONE_MID = "#808080";
  const STONE_DARK = "#606060";
  const MOSS = "#4a5d23";
  const DRAGON_RED = "#8b0000";
  const DRAGON_DARK = "#5a0000";
  const FIRE_ORANGE = "#ff4500";
  const FIRE_YELLOW = "#ffcc00";
  const EYE_GOLD = "#ffff00";

  // --- 1. Ruined Tower ---
  const towerRadius = 6;
  const towerHeight = 25;
  
  // Main Body
  v.cylinder(0, 0, 0, towerRadius, towerHeight, STONE_MID);
  
  // Texture and Moss
  for (let y = 0; y < towerHeight; y++) {
    for (let a = 0; a < Math.PI * 2; a += 0.4) {
      const x = Math.round(Math.cos(a) * towerRadius);
      const z = Math.round(Math.sin(a) * towerRadius);
      
      // Random stone shading
      if (Math.random() > 0.7) {
        v.set(x, y, z, Math.random() > 0.5 ? STONE_LIGHT : STONE_DARK);
      }
      // Random moss patches
      if (Math.random() > 0.85) {
        v.set(x, y, z, MOSS);
        v.set(x, y + 1, z, MOSS);
      }
    }
  }

  // Ruin damage (holes and missing chunks)
  for (let i = 0; i < 15; i++) {
    const rx = Math.floor((Math.random() - 0.5) * 10);
    const ry = Math.floor(Math.random() * towerHeight);
    const rz = Math.floor((Math.random() - 0.5) * 10);
    v.box(rx - 1, ry - 1, rz - 1, rx + 1, ry + 1, rz + 1, null); // Using clear via logic or simply overriding
    // The API doesn't have a 'remove' for ranges, but v.clear(x,y,z) exists.
    for(let dx=-1; dx<=1; dx++) 
      for(let dy=-1; dy<=1; dy++) 
        for(let dz=-1; dz<=1; dz++) 
          v.clear(rx+dx, ry+dy, rz+dz);
  }

  // Arched Doorway
  for (let y = 0; y < 5; y++) {
    v.clear(0, y, towerRadius);
    v.clear(1, y, towerRadius);
    v.clear(-1, y, towerRadius);
    if (y >= 3) {
      v.clear(0, y, towerRadius - 1);
      v.clear(0, y, towerRadius + 1);
    }
  }

  // Top Battlements (Crenellations)
  v.box(-towerRadius - 1, towerHeight, -towerRadius - 1, towerRadius + 1, towerHeight, towerRadius + 1, STONE_MID);
  for (let x = -towerRadius; x <= towerRadius; x += 3) {
    for (let z = -towerRadius; z <= towerRadius; z += 3) {
      if ((x + z) % 6 === 0) {
        v.box(x - 1, towerHeight + 1, z - 1, x + 1, towerHeight + 2, z + 1, STONE_MID);
      }
    }
  }

  // Rubble at base
  for (let i = 0; i < 20; i++) {
    const rx = Math.floor((Math.random() - 0.5) * 15);
    const rz = Math.floor((Math.random() - 0.5) * 15);
    v.box(rx, 0, rz, rx + 1, 0, rz + 1, STONE_DARK);
    if (Math.random() > 0.7) v.box(rx, 1, rz, rx, 1, rz, STONE_DARK);
  }

  // --- 2. Dragon Body ---
  const bodyY = towerHeight + 1;
  // Torso
  v.sphere(0, bodyY, 0, 4, DRAGON_RED);
  v.sphere(0, bodyY + 1, 0, 3, DRAGON_RED);
  
  // Chest/Shoulders
  v.box(-3, bodyY, -2, 3, bodyY + 2, 2, DRAGON_DARK);
  
  // Legs/Claws gripping the top
  v.line(-3, bodyY, 3, -5, bodyY - 1, 4, DRAGON_RED); // Left leg
  v.line(3, bodyY, 3, 5, bodyY - 1, 4, DRAGON_RED);   // Right leg
  v.box(-5, bodyY - 1, 3, -4, bodyY - 1, 5, DRAGON_DARK); // Claws L
  v.box(4, bodyY - 1, 3, 5, bodyY - 1, 5, DRAGON_DARK);   // Claws R

  // Tail (Coiled around tower)
  for (let i = 0; i < 30; i++) {
    const ty = bodyY - i;
    const angle = i * 0.4;
    const tx = Math.round(Math.cos(angle) * (towerRadius + 1));
    const tz = Math.round(Math.sin(angle) * (towerRadius + 1));
    const radius = Math.max(1, 3 - Math.floor(i / 10));
    v.sphere(tx, ty, tz, radius, DRAGON_RED);
    // Spinal ridges on tail
    v.set(tx, ty + 1, tz, DRAGON_DARK);
  }

  // --- 3. Neck and Head ---
  // Arched Neck
  const neckPoints = [
    [0, bodyY + 2, 2],
    [1, bodyY + 4, 4],
    [2, bodyY + 6, 6],
    [3, bodyY + 8, 8],
    [4, bodyY + 10, 9]
  ];
  for (let i = 0; i < neckPoints.length - 1; i++) {
    const p1 = neckPoints[i];
    const p2 = neckPoints[i+1];
    v.line(p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], DRAGON_RED);
  }

  // Head
  const hx = 4, hy = bodyY + 10, hz = 9;
  v.box(hx, hy, hz, hx + 3, hy + 2, hz + 2, DRAGON_RED); // Snout
  v.box(hx, hy + 1, hz, hx + 1, hy + 3, hz + 1, DRAGON_RED); // Top of head
  // Horns
  v.line(hx, hy + 3, hz, hx - 1, hy + 5, hz - 1, DRAGON_DARK);
  v.line(hx + 1, hy + 3, hz + 1, hx + 2, hy + 5, hz + 2, DRAGON_DARK);
  // Eyes
  v.set(hx + 1, hy + 2, hz, EYE_GOLD, "emissive");
  v.set(hx + 1, hy + 2, hz + 2, EYE_GOLD, "emissive");

  // --- 4. Wings ---
  const wingSpan = 15;
  const wingHeight = 10;
  
  // Left Wing
  v.line(-2, bodyY + 1, 0, -wingSpan, bodyY + wingHeight, -5, DRAGON_DARK); // Top arm
  v.line(-wingSpan, bodyY + wingHeight, -5, -wingSpan, bodyY - 2, -2, DRAGON_DARK); // Outer edge
  v.line(-wingSpan, bodyY - 2, -2, -2, bodyY, 0, DRAGON_DARK); // Bottom arm
  // Membrane (simplified as a few lines/boxes)
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    const lx = -2 - t * (wingSpan - 2);
    const ly = (bodyY + 1) + t * (wingHeight - 1);
    const lz = t * -5;
    v.line(lx, ly, lz, lx, bodyY - 2, lz, DRAGON_RED);
  }

  // Right Wing
  v.line(2, bodyY + 1, 0, wingSpan, bodyY + wingHeight, -5, DRAGON_DARK);
  v.line(wingSpan, bodyY + wingHeight, -5, wingSpan, bodyY - 2, -2, DRAGON_DARK);
  v.line(wingSpan, bodyY - 2, -2, 2, bodyY, 0, DRAGON_DARK);
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    const rx = 2 + t * (wingSpan - 2);
    const ry = (bodyY + 1) + t * (wingHeight - 1);
    const rz = t * -5;
    v.line(rx, ry, rz, rx, bodyY - 2, rz, DRAGON_RED);
  }

  // --- 5. Fiery Breath ---
  const fireX = hx + 4, fireY = hy + 1, fireZ = hz + 1;
  v.sphere(fireX, fireY, fireZ, 2, FIRE_ORANGE, "emissive");
  v.sphere(fireX + 2, fireY, fireZ, 3, FIRE_ORANGE, "emissive");
  v.sphere(fireX + 4, fireY - 1, fireZ, 4, FIRE_YELLOW, "emissive");
  v.sphere(fireX + 6, fireY - 2, fireZ, 3, FIRE_YELLOW, "emissive");
  v.sphere(fireX + 8, fireY - 3, fireZ, 2, FIRE_ORANGE, "emissive");
}
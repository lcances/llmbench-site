function build(v) {
  const COLORS = {
    grass: "#52a43d",
    grassDark: "#458b33",
    rock: "#8a8a8a",
    rockDark: "#6a6a6a",
    water: "#4fc3f7",
    foam: "#ffffff",
    stone: "#bdbdbd",
    stoneDark: "#9e9e9e",
    wood: "#5d4037",
    woodDark: "#3e2723",
    canvas: "#f5f5dc",
    emissive: "#ffeb3b",
    leaf: "#2d6a4f"
  };

  // --- Floating Island ---
  const islandRadius = 22;
  for (let y = 0; y >= -22; y--) {
    // Taper the island as it goes down
    const taper = 1 - (Math.abs(y) / 30);
    const currentRadius = Math.floor(islandRadius * taper);
    
    for (let x = -currentRadius; x <= currentRadius; x++) {
      for (let z = -currentRadius; z <= currentRadius; z++) {
        if (x * x + z * z <= currentRadius * currentRadius) {
          const color = (y === 0) ? COLORS.grass : (Math.random() > 0.2 ? COLORS.rock : COLORS.rockDark);
          const mat = (y === 0) ? "matte" : "matte";
          v.set(x, y, z, color, mat);
        }
      }
    }
  }

  // Grass surface irregularities
  for (let i = 0; i < 100; i++) {
    const x = Math.floor(Math.random() * 30 - 15);
    const z = Math.floor(Math.random() * 30 - 15);
    if (x * x + z * z < islandRadius * islandRadius) {
      v.set(x, 1, z, COLORS.grassDark);
    }
  }

  // Hanging Roots/Vines
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const rx = Math.floor(Math.cos(angle) * 15);
    const rz = Math.floor(Math.sin(angle) * 15);
    const len = 5 + Math.floor(Math.random() * 10);
    for (let ly = -5; ly > -5 - len; ly--) {
      v.set(rx, ly, rz, Math.random() > 0.3 ? COLORS.rockDark : COLORS.grassDark);
    }
  }

  // --- Waterfall ---
  const wfX = 16;
  const wfZ = 0;
  // Pool at top
  v.box(wfX - 2, 0, wfZ - 2, wfX + 2, 0, wfZ + 2, COLORS.water, "glass");
  // Cascade
  v.box(wfX, -1, wfZ - 1, wfX + 1, -18, wfZ + 1, COLORS.water, "glass");
  // Foam at lip
  v.box(wfX + 1, 0, wfZ - 1, wfX + 2, 0, wfZ + 1, COLORS.foam);
  // Splash at bottom
  v.sphere(wfX + 1, -18, wfZ, 3, COLORS.foam);

  // --- Windmill Tower ---
  const tx = -6;
  const tz = -6;
  const towerWidth = 7;
  const towerHeight = 14;

  // Tower Body (tapered)
  for (let y = 0; y < towerHeight; y++) {
    const w = towerWidth - Math.floor(y / 5);
    const offset = Math.floor((towerWidth - w) / 2);
    v.box(tx + offset, y, tz + offset, tx + towerWidth - offset, y, tz + towerWidth - offset, COLORS.stone);
  }
  // Add some timber framing
  v.line(tx, 0, tz, tx, towerHeight, tz, COLORS.woodDark);
  v.line(tx + towerWidth - 1, 0, tz, tx + towerWidth - 1, towerHeight, tz, COLORS.woodDark);
  v.line(tx, 0, tz + towerWidth - 1, tx, towerHeight, tz + towerWidth - 1, COLORS.woodDark);
  v.line(tx + towerWidth - 1, 0, tz + towerWidth - 1, tx + towerWidth - 1, towerHeight, tz + towerWidth - 1, COLORS.woodDark);

  // Doorway
  v.set(tx + 3, 0, tz + 4, COLORS.emissive, "emissive");
  v.set(tx + 3, 1, tz + 4, COLORS.emissive, "emissive");

  // Windows
  v.set(tx + 1, 6, tz + 3, COLORS.emissive, "emissive");
  v.set(tx + 5, 6, tz + 3, COLORS.emissive, "emissive");

  // Conical Roof
  const roofColor = COLORS.wood;
  for (let ry = 0; ry < 6; ry++) {
    const rw = Math.floor(4 - ry / 2);
    v.box(tx + 3 - rw, towerHeight + ry, tz + 3 - rw, tx + 3 + rw, towerHeight + ry, tz + 3 + rw, roofColor);
  }

  // --- Windmill Sails ---
  const axleX = tx + 7;
  const axleY = towerHeight + 2;
  const axleZ = tz + 3;
  v.cylinder(axleX, axleY, axleZ, 1, 2, COLORS.woodDark); // Hub

  const sailH = 10;
  const sailW = 6;

  const drawSail = (sx, sy, sz, dx, dy, dz, color) => {
    v.line(sx, sy, sz, sx + dx, sy + dy, sz + dz, COLORS.woodDark); // Frame edge
    for (let i = 1; i < 5; i++) {
      const step = i / 5;
      v.line(sx + dx * step, sy + dy * step, sz + dz * step, sx + dx * step, sy + dy * step, sz + dz * step, color);
    }
  };

  // Four Sails (Y-Z plane relative to hub)
  // Sail 1: Up
  v.box(axleX, axleY + 1, axleZ - 1, axleX, axleY + sailH, axleZ + 1, COLORS.canvas);
  v.line(axleX, axleY, axleZ - 2, axleX, axleY + sailH, axleZ - 2, COLORS.woodDark);
  v.line(axleX, axleY, axleZ + 2, axleX, axleY + sailH, axleZ + 2, COLORS.woodDark);
  
  // Sail 2: Down
  v.box(axleX, axleY - sailH, axleZ - 1, axleX, axleY - 1, axleZ + 1, COLORS.canvas);
  v.line(axleX, axleY, axleZ - 2, axleX, axleY - sailH, axleZ - 2, COLORS.woodDark);
  v.line(axleX, axleY, axleZ + 2, axleX, axleY - sailH, axleZ + 2, COLORS.woodDark);

  // Sail 3: Right
  v.box(axleX, axleY - 1, axleZ + 1, axleX, axleY + 1, axleZ + sailW, COLORS.canvas);
  v.line(axleX, axleY - 2, axleZ, axleX, axleY - 2, axleZ + sailW, COLORS.woodDark);
  v.line(axleX, axleY + 2, axleZ, axleX, axleY + 2, axleZ + sailW, COLORS.woodDark);

  // Sail 4: Left
  v.box(axleX, axleY - 1, axleZ - sailW, axleX, axleY + 1, axleZ - 1, COLORS.canvas);
  v.line(axleX, axleY - 2, axleZ, axleX, axleY - 2, axleZ - sailW, COLORS.woodDark);
  v.line(axleX, axleY + 2, axleZ, axleX, axleY + 2, axleZ - sailW, COLORS.woodDark);

  // --- Foliage & Path ---
  // Path
  v.box(tx + 3, 0, tz + 4, tx + 3, 0, tz + 15, COLORS.stoneDark);

  // Stylized Tree
  const treeX = 8;
  const treeZ = 8;
  v.cylinder(treeX, 0, treeZ, 1, 6, COLORS.wood);
  v.sphere(treeX, 7, treeZ, 4, COLORS.leaf);
  v.sphere(treeX + 2, 8, treeZ + 1, 3, COLORS.leaf);
  v.sphere(treeX - 2, 8, treeZ - 1, 3, COLORS.leaf);

  // Random shrubs
  for (let i = 0; i < 8; i++) {
    const sx = Math.floor(Math.random() * 20 - 10);
    const sz = Math.floor(Math.random() * 20 - 10);
    if (sx * sx + sz * sz < islandRadius * islandRadius) {
      v.sphere(sx, 1, sz, 2, COLORS.grassDark);
    }
  }
}
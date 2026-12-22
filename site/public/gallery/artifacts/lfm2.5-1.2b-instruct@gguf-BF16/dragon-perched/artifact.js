function build(v) {
  const { x, z, y, color, mat = "matte" } = v;
  const bounds = { min: { x: -64, z: -64 }, max: { x: 64, z: 64 } },
        bnds = { x: -64, y: -32, z: -32, max: { x: 64, y: 128, z: 128 } };
          
  const directions = [
    { dx: 0, dy: 1, dz: 1 },
    { dx: -1, dy: 1, dz: 1 },
    { dx: 1, dy: -1, dz: 1 },
    { dx: 1, dy: 0, dz: 1 },
    { dx: 0, dy: -1, dz: 1 },
    { dx: -1, dy: -1, dz: 1 }
  ];

  // 1) Generate castle ruins base with moss, cracks & vines
  for (const { x: rx, z: rz }) {
    for (let y = Math.floor(Math.random() * (bnds.yMax - bnds.yMin + 1)) {
      for (let z = Math.floor(Math.random() * (bnds.zMax - bnds.zMin + 1)) {
        if (y == 0 || y == rz) {
          v.set(x + rx*2, y, z, "#7ba8f1", mat);
          // Crumbling texture
        } else if (Math.random() < 0.01) v.set(x + rx*2, y, z, "#b57c1", mat);
          // Moss & lichen
        } else if (Math.random() < 0.05) v.set(x + Math.floor(Math.random()*4), y, z, "#7b7e7c", mat);
        }
      }
    }
  }

  // 2) Dragon perched & tail/wing placement
  const dx, dy, dz = 0, 0, 2;
  let x = x, y = y + 3, z = z;

  for (let step = 0; step < 20; step++) {
    // Dragn wings: asymmetric spread for drama
    if (dy > 0) dy *= 0.9;
    if (dy < -1) dy *= 0.8;
    
    // Body position
    for (let ymin = dy, ymax = y + 3; ymin <= ymax; y++) {
      if (z > 0 && z <= 64) {
        for (let x = 0; x <= 64; x += dx) {
          // Torso + arms/head
          v.box(x, y, z, x, x + 10, y, z + 32, color, mat);
          // Head: centered on (x+5, y+1, z+32)
          v.box(x + 5, y + 1, z + 32, x + 15, x + 15 + 10, y + 1, z + 32, color, mat);
          // Left claw
          v.set(x - 3, y - 30, z, x - 2, y - 30, z + 36, "#fbc43c", mat);
          // Right claw
          v.set(x + 3, y - 30, z, x + 2, y - 30, z + 36, "#fbc43c", mat);
        }
      }
    }
  }

  // 3) Flame burst around dragon
  v.sphere(12, 16, 0, { r: 6, color: "#ff7f00" }, mat);
}
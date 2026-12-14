function build(v) {
  // --- GROUND ---
  // Snow base
  v.box(-40, 0, -40, 40, 0, 40, "#ffffff", "matte");
  // Subtle snow texture
  for (let i = 0; i < 150; i++) {
    let rx = Math.floor(Math.random() * 80) - 40;
    let rz = Math.floor(Math.random() * 80) - 40;
    v.set(rx, 1, rz, "#eef2f3", "matte");
  }

  // --- FOUNDATION ---
  // Stepped stone foundation
  v.box(-11, 1, -11, 11, 3, 11, "#757575", "matte");

  // --- HOUSE STRUCTURE ---
  // First Floor: Stone/Plaster walls (y=4 to 12)
  v.hollowBox(-8, 4, -8, 8, 12, 8, "#f5e6c8", "matte");
  // Second Floor: Dark Timber walls (y=13 to 22)
  v.hollowBox(-8, 13, -8, 8, 22, 8, "#5d4037", "matte");

  // Base and ceiling trim
  v.box(-9, 4, -9, 9, 4, 9, "#3e2723", "matte");
  v.box(-9, 12, -9, 9, 13, 9, "#3e2723", "matte");
  v.box(-9, 22, -9, 9, 23, 9, "#3e2723", "matte");

  // --- WINDOWS & DOORWAY ---
  // Emissive Windows (Front)
  v.box(-5, 6, 8, -3, 9, 8, "#fff9c4", "emissive");
  v.box(3, 6, 8, 5, 9, 8, "#fff9c4", "emissive");
  v.box(-5, 15, 8, -3, 18, 8, "#fff9c4", "emissive");
  v.box(3, 15, 8, 5, 18, 8, "#fff9c4", "emissive");
  // Emissive Windows (Sides)
  v.box(8, 6, -5, 8, 9, -3, "#fff9c4", "emissive");
  v.box(8, 15, -5, 8, 18, -3, "#fff9c4", "emissive");

  // Doorway (carved out of the front wall)
  for (let dy = 4; dy <= 8; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      v.clear(dx, dy, 8);
    }
  }
  v.box(-3, 4, 7, 3, 8, 7, "#3e2723", "matte"); // Door frame

  // --- BALCONY ---
  v.box(-7, 13, 8, 7, 13, 10, "#3e2723", "matte"); // Balcony floor
  for (let x = -7; x <= 7; x += 2) {
    v.box(x, 14, 10, x, 16, 10, "#3e2723", "matte"); // Railing posts
  }
  v.box(-7, 16, 8, 7, 16, 9, "#3e2723", "matte"); // Railing top rail

  // --- ROOF ---
  // A-frame gabled roof (ridge along x-axis)
  const roofHeight = 16; // From y=22 to y=38
  const roofBaseWidth = 10;
  for (let dy = 0; dy <= roofHeight; dy++) {
    let y = 22 + dy;
    let z_width = Math.floor(roofBaseWidth * (roofHeight - dy) / roofHeight);
    if (z_width < 0) z_width = 0;
    // Main roof slabs
    v.box(-10, y, -z_width, 10, y, z_width, "#3e2723", "matte");
    // Snow drifts on roof
    if (dy > 10 && Math.random() > 0.4) {
      v.box(-10, y + 1, -z_width, 10, y + 1, z_width, "#ffffff", "matte");
    }
  }

  // --- CHIMNEY ---
  v.box(5, 20, 5, 7, 38, 7, "#444444", "matte");
  // Curling smoke
  for (let i = 0; i < 10; i++) {
    let sx = 6 + Math.floor(Math.sin(i * 0.8) * 2);
    let sy = 38 + i;
    let sz = 6 + Math.floor(Math.cos(i * 0.8) * 2);
    v.set(sx, sy, sz, "#b0bec5", "matte");
  }

  // --- DETAILS ---
  // Icicles hanging from the eaves
  for (let x = -10; x <= 10; x += 2) {
    v.line(x, 22, 10, x, 20, 10, "#e0f7fa", "glass");
  }

  // Wooden steps at the entrance
  v.box(-2, 1, 8, 2, 1, 10, "#795548", "matte");
  // Pile of firewood
  v.box(11, 1, 5, 13, 2, 7, "#5d4037", "matte");

  // --- TREES ---
  function buildPine(tx, tz) {
    // Trunk
    v.box(tx, 1, tz, tx, 3, tz, "#4e342e", "matte");
    // Layered foliage
    const layers = [
      { r: 5, h: 4, y: 4 },
      { r: 4, h: 4, y: 8 },
      { r: 3, h: 4, y: 12 }
    ];
    layers.forEach(layer => {
      v.cylinder(tx, layer.y, tz, layer.r, layer.h, "#2e7d32", "matte");
      // Snow on branches
      if (Math.random() > 0.3) {
        v.cylinder(tx, layer.y + layer.h - 1, tz, layer.r, 1, "#ffffff", "matte");
      }
    });
  }

  buildPine(-18, 18);
  buildPine(18, -18);
  buildPine(-18, -18);
  buildPine(18, 18);
  buildPine(0, -25);
}
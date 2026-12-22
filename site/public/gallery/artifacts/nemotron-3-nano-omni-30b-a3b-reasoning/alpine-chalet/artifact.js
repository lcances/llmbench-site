function build(v) {
  const STONE = "#a89c90";
  const WOOD_DARK = "#2c1f17";
  const WOOD_LIGHT = "#c19a6b";
  const SNOW = "#f5e6c8";
  const SHINGLE = "#1e1e1e";
  const CHIMNEY_STONE = "#8b8c7a";
  const SMOKE = "#d3d3d3";
  const DOOR_COLOR = "#ffcc33";

  // Snowy terrain foundation (stepped stone)
  v.box(-5, 0, -4, 5, 2, 4, STONE);

  // Front wooden steps
  for (let y = 1; y <= 4; y++) {
    v.set(0, y, 4, WOOD_LIGHT);
  }

  // Firewood stack beside entrance
  v.box(2, 1, 4, 3, 3, 4, WOOD_DARK);

  // Emissive doorway (warm glowing)
  v.box(-1, 2, 4, 1, 6, 4, DOOR_COLOR, "emissive");

  // Ground floor walls (y = 2..6)
  v.box(-5, 2, 4, 5, 6, 4, WOOD_LIGHT);          // front
  v.box(-5, 2, -4, -1, 6, -4, WOOD_LIGHT);        // left
  v.box(5, 2, -4, 5, 6, 4, WOOD_LIGHT);          // right
  v.box(-5, 2, -4, 5, 6, -4, WOOD_LIGHT);        // back

  // Upper floor walls (y = 6..10)
  v.box(-5, 6, 4, 5, 10, 4, WOOD_LIGHT);
  v.box(-5, 6, -4, -1, 10, -4, WOOD_LIGHT);
  v.box(5, 6, -4, 5, 10, 4, WOOD_LIGHT);
  v.box(-5, 6, -4, 5, 10, -4, WOOD_LIGHT);

  // Front balcony (protruding 2 blocks)
  v.box(-3, 9, 4, 3, 10, 6, WOOD_LIGHT);
  // Balcony railing posts (dark timber)
  v.set(-3, 9, 4, WOOD_DARK);
  v.set(-3, 10, 4, WOOD_DARK);
  v.set(3, 9, 4, WOOD_DARK);
  v.set(3, 10, 4, WOOD_DARK);
  for (let z = 5; z <= 6; z++) {
    v.set(-3, 9, z, WOOD_DARK);
    v.set(-3, 10, z, WOOD_DARK);
    v.set(3, 9, z, WOOD_DARK);
    v.set(3, 10, z, WOOD_DARK);
  }
  // Top rail lines
  for (let x = -3; x <= 3; x++) {
    v.set(x, 10, 4, WOOD_DARK);
    v.set(x, 10, 6, WOOD_DARK);
  }
  for (let z = 5; z <= 6; z++) {
    v.set(-3, 10, z, WOOD_DARK);
    v.set(3, 10, z, WOOD_DARK);
  }

  // Steep A‑frame roof (dark shingles)
  v.box(-5, 10, -4, 5, 16, 4, SHINGLE);
  // Snow layer on roof top
  v.box(-5, 16, -4, 5, 17, 4, SNOW);
  // Icicles along front eaves
  for (let y = 11; y <= 16; y++) {
    v.set(-5, y, 4, SNOW);
    v.set(5, y, 4, SNOW);
  }
  // Icicles along back eaves
  for (let y = 11; y <= 16; y++) {
    v.set(-5, y, -4, SNOW);
    v.set(5, y, -4, SNOW);
  }

  // Stone chimney rising through roof
  v.cylinder(2, 16, 0, 1, 7, CHIMNEY_STONE); // y = 16..22

  // Light‑gray smoke trail drifting upward
  v.set(2, 18, 0, SMOKE);
  v.set(3, 19, 1, SMOKE);
  v.set(2, 20, 2, SMOKE);
  v.set(1, 21, 3, SMOKE);

  // Snow‑dusted pines (left and right)
  // Left pine trunk
  v.cylinder(-6, 0, 0, 1, 8, WOOD_DARK);
  // Left pine foliage (green sphere)
  for (let dy = 0; dy <= 4; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        const x = -6 + dx;
        const y = 8 + dy;
        const z = 0 + dz;
        if (Math.abs(dx) + Math.abs(dz) <= 2 && Math.abs(dy) <= 2) {
          v.set(x, y, z, "#2e8b57");
        }
      }
    }
  }
  // Snow caps on left pine
  v.set(-6, 12, 0, SNOW);
  v.set(-5, 12, 0, SNOW);
  v.set(-7, 12, 0, SNOW);

  // Right pine trunk
  v.cylinder(6, 0, 0, 1, 8, WOOD_DARK);
  // Right pine foliage
  for (let dy = 0; dy <= 4; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        const x = 6 + dx;
        const y = 8 + dy;
        const z = 0 + dz;
        if (Math.abs(dx) + Math.abs(dz) <= 2 && Math.abs(dy) <= 2) {
          v.set(x, y, z, "#2e8b57");
        }
      }
    }
  }
  // Snow caps on right pine
  v.set(6, 12, 0, SNOW);
  v.set(5, 12, 0, SNOW);
  v.set(7, 12, 0, SNOW);

  // Additional snow patches on ground around the chalet
  v.box(-6, 0, -6, 6, 1, 6, SNOW);
}
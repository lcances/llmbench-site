function build(v) {
  // Color Palette
  const SNOW = "#ffffff";
  const SNOW_SHADOW = "#e0e0e0";
  const STONE = "#666666";
  const STONE_DARK = "#444444";
  const WOOD_DARK = "#4a3728";
  const WOOD_LIGHT = "#8b5a2b";
  const WALL_CREAM = "#f5e6c8";
  const ROOF_DARK = "#222222";
  const WINDOW_GLOW = "#ffcc33";
  const PINE_GREEN = "#2d5a27";
  const SMOKE = "#bbbbbb";

  // 1. Ground & Snowy Terrain
  v.box(-45, 0, -45, 45, 1, 45, SNOW, "matte");
  for (let i = 0; i < 250; i++) {
    let rx = Math.floor(Math.random() * 90 - 45);
    let rz = Math.floor(Math.random() * 90 - 45);
    v.set(rx, 1, rz, SNOW_SHADOW, "matte");
  }

  // 2. Foundation & Steps
  // Large stone foundation base
  v.box(-11, 1, -11, 11, 3, 11, STONE, "matte");
  // Wooden steps leading to entrance
  v.box(-2, 0, 10, 2, 1, 12, WOOD_LIGHT, "matte"); 
  v.box(-3, 0, 12, 3, 1, 13, WOOD_LIGHT, "matte");

  // 3. Chalet Structure
  // Floor 1: Combination of Stone and Timber
  // Stone lower part
  v.hollowBox(-8, 4, -8, 8, 7, 8, STONE, "matte");
  // Dark timber upper part
  v.hollowBox(-8, 8, -8, 8, 10, 8, WOOD_DARK, "matte");

  // Floor 2: Cream walls with dark timber framing
  v.hollowBox(-8, 11, -8, 8, 18, 8, WALL_CREAM, "matte");
  // Timber Frame (Verticals)
  v.box(-8, 11, -8, -6, 18, 8, WOOD_DARK, "matte"); // Corner 1
  v.box(6, 11, -8, 8, 18, 8, WOOD_DARK, "matte");  // Corner 2
  v.box(-8, 11, -8, 8, -6, 8, WOOD_DARK, "matte"); // Corner 3
  v.box(-8, 11, 6, 8, 18, 8, WOOD_DARK, "matte");  // Corner 4
  // Timber Frame (Horizontals)
  v.box(-8, 11, -8, 8, 11, 8, WOOD_DARK, "matte"); // Base of 2nd floor
  v.box(-8, 18, -8, 8, 18, 8, WOOD_DARK, "matte"); // Ceiling line

  // Windows & Doorway (Emissive elements)
  // Ground floor windows
  v.box(-5, 5, 7, -2, 8, 8, WINDOW_GLOW, "emissive");
  v.box(2, 5, 7, 5, 8, 8, WINDOW_GLOW, "emissive");
  // Main Doorway
  v.box(-2, 4, 7, 2, 9, 8, "#332211", "matte");

  // Upper floor windows
  v.box(-5, 13, 7, -2, 16, 8, WINDOW_GLOW, "emissive");
  v.box(2, 13, 7, 5, 16, 8, WINDOW_GLOW, "emissive");

  // 4. Balcony
  // Balcony floor
  v.box(-7, 10, 8, 7, 10, 9, WOOD_LIGHT, "matte");
  // Balcony railing
  for (let x = -7; x <= 7; x += 2) {
    v.box(x, 11, 8, x, 13, 9, WOOD_DARK, "matte");
  }
  v.box(-7, 13, 8, 7, 13, 9, WOOD_DARK, "matte"); // Handrail

  // 5. Steep Snowy Roof
  // Pyramid-style buildup for the A-frame
  for (let ry = 18; ry < 28; ry++) {
    let rw = 11 - (ry - 17);
    if (rw > 0) {
      v.box(-rw, ry, -rw, rw, ry, rw, ROOF_DARK, "matte");
      // Accumulate snow on top of each roof layer
      v.box(-rw, ry + 1, -rw, rw, ry + 1, rw, SNOW, "matte");
    }
  }

  // 6. Chimney & Smoke
  // Stone chimney rising through the roof
  v.box(5, 18, -5, 7, 28, -3, STONE_DARK, "matte");
  // Drifting smoke trail
  for (let i = 0; i < 15; i++) {
    let sy = 28 + i;
    let sx = 6 + Math.floor(Math.sin(i) * 2.5);
    let sz = -4 + Math.floor(Math.cos(i) * 1.5);
    v.sphere(sx, sy, sz, 1, SMOKE, "emissive");
  }

  // 7. Details: Firewood stack
  for (let fx = -12; fx < -9; fx++) {
    for (let fz = 7; fz < 10; fz++) {
      v.box(fx, 1, fz, fx, 3, fz, WOOD_DARK, "matte");
    }
  }

  // 8. Snow-dusted Pine Trees
  function drawPine(tx, tz) {
    // Trunk
    v.box(tx, 0, tz, tx, 4, tz, "#3d2b1f", "matte");
    // Foliage layers (cones of spheres)
    for (let l = 0; l < 4; l++) {
      let radius = 4 - l;
      let yPos = 5 + (l * 3);
      v.sphere(tx, yPos, tz, radius, PINE_GREEN, "matte");
      // Snow dusting on each layer
      v.sphere(tx, yPos + 0.5, tz, radius - 0.6, SNOW, "matte");
    }
  }

  drawPine(-22, -22);
  drawPine(22, -22);
  drawPine(-22, 22);
  drawPine(22, 22);
  drawPine(-28, 5);
  drawPine(28, -5);
}
function build(v) {
  // --- Color Palette ---
  const GRASS_DARK = "#4b7d31";
  const GRASS_MID = "#78a84a";
  const GRASS_LIGHT = "#a5d26e";
  const ROCK_DARK = "#5a5a5a";
  const ROCK_MID = "#808080";
  const ROCK_LIGHT = "#b0b0b0";
  const WOOD_DARK = "#3d2b1f";
  const WOOD_MID = "#5c4033";
  const STONE_MID = "#909090";
  const STONE_LIGHT = "#b0b0b0";
  const WATER_BLUE = "#4da6ff";
  const WATER_FOAM = "#ffffff";
  const CANVAS = "#e0e0e0";
  const EMISSIVE_YELLOW = "#ffcc33";

  // --- Floating Island Construction ---
  // Tapering rocky underside (-20 to 0)
  v.sphere(0, -10, 0, 18, ROCK_MID, "matte");
  v.sphere(-8, -12, -8, 12, ROCK_DARK, "matte");
  v.sphere(10, -14, 4, 11, ROCK_LIGHT, "matte");
  v.sphere(-5, -18, 8, 9, ROCK_DARK, "matte");
  v.sphere(6, -16, -10, 10, ROCK_MID, "matte");

  // Lush terraced top (y = 0 to 2)
  for (let x = -18; x <= 18; x++) {
    for (let z = -18; z <= 18; z++) {
      let dist = Math.sqrt(x * x + z * z);
      if (dist < 18.5) {
        let terrainY = Math.floor(-2 + Math.sin(x * 0.4) + Math.cos(z * 0.4));
        // Terraced steps
        for (let y = terrainY; y < terrainY + 2; y++) {
          let isStep = (y === terrainY + 1);
          v.set(x, y, z, isStep ? GRASS_DARK : GRASS_MID, "matte");
          if (Math.random() > 0.9) v.set(x, y + 1, z, GRASS_LIGHT, "matte");
        }
      }
    }
  }

  // --- Waterfall ---
  // Source pool and spilling
  v.box(-6, 1, -3, -4, 4, 1, WATER_BLUE, "glass");
  v.box(-6, 4, -3, -4, 5, 1, WATER_FOAM, "glass");
  
  // Cascading side fall
  for (let y = 5; y > -22; y--) {
    v.box(-14, y, -1, -12, y, 2, WATER_BLUE, "glass");
    if (y % 3 === 0) {
      v.box(-14, y, -1, -12, y, 2, WATER_FOAM, "glass");
    }
  }
  // Bottom splash
  v.box(-15, -22, -2, -10, -21, 4, WATER_BLUE, "glass");
  v.box(-15, -22, -2, -10, -20, 4, WATER_FOAM, "glass");

  // --- Windmill Tower ---
  const tx = 8;
  const tz = 8;

  // Path
  for (let i = 0; i < 12; i++) {
    let px = Math.floor(i * 0.8) + (i % 2);
    let pz = Math.floor(i * 0.8) + (i % 2);
    if (px < tx && pz < tz) v.box(px, -1, pz, px, 0, pz, STONE_MID, "matte");
  }

  // Tower Base & Body
  v.hollowBox(tx - 4, 0, tz - 4, tx + 4, 6, tz + 4, STONE_MID, "matte");
  v.box(tx - 4, 0, tz - 4, tx + 4, 1, tz + 4, STONE_MID, "matte");
  
  // Tapering Timber Section
  v.hollowBox(tx - 3, 6, tz - 3, tx + 3, 12, tz + 3, WOOD_MID, "matte");
  v.hollowBox(tx - 2, 12, tz - 2, tx + 2, 18, tz + 2, WOOD_MID, "matte");
  
  // Emissive details
  v.clear(tx - 1, 2, tz - 2, tx - 1, 4, tz - 2);
  v.set(tx - 1, 2, tz - 2, EMISSIVE_YELLOW, "emissive");
  v.set(tx - 1, 3, tz - 2, EMISSIVE_YELLOW, "emissive");
  
  v.clear(tx + 1, 10, tz + 1, tx + 1, 11, tz + 1);
  v.set(tx + 1, 10, tz + 1, EMISSIVE_YELLOW, "emissive");
  v.clear(tx + 1, 14, tz + 1, tx + 1, 15, tz + 1);
  v.set(tx + 1, 14, tz + 1, EMISSIVE_YELLOW, "emissive");

  // Conical Roof
  for (let y = 18; y <= 24; y++) {
    let r = Math.max(1, Math.floor(4 - (y - 18) * 0.7));
    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        if (dx * dx + dz * dz <= r * r) {
          v.set(tx + dx, y, tz + dz, WOOD_DARK, "matte");
        }
      }
    }
  }

  // --- Sails ---
  const hubY = 18;
  function drawSail(ax, az) {
    for (let i = 0; i < 7; i++) {
      let sx = tx + (i * 5) * ax;
      let sz = tz + (i * 5) * az;
      let sy = hubY - (i * 0.4);
      // Lattice Frame
      v.box(sx, sy, sz, sx, sy + 1, sz, WOOD_DARK, "matte");
      v.box(sx, sy, sz, sx, sy + 1, sz + 1, WOOD_DARK, "matte");
      v.box(sx, sy, sz, sx + 1, sy + 1, sz, WOOD_DARK, "matte");
      // Cloth
      v.box(sx - 1, sy, sz, sx, sy + 1, sz + 3, CANVAS, "matte");
    }
  }
  drawSail(0.7, 0.7);
  drawSail(-0.7, 0.7);
  drawSail(-0.7, -0.7);
  drawSail(0.7, -0.7);
  v.box(tx - 1, hubY, tz - 1, tx + 1, hubY + 1, tz + 1, WOOD_DARK, "matte");

  // --- Foliage & Accents ---
  // Stylized Tree
  for (let y = 0; y < 7; y++) v.box(-10, y, -10, -10, y + 1, -10, WOOD_DARK, "matte");
  v.sphere(-10, 7, -10, 4, GRASS_MID, "matte");
  v.sphere(-11, 8, -11, 3, GRASS_LIGHT, "matte");
  v.sphere(-9, 8, -9, 3, GRASS_LIGHT, "matte");

  // Shrubs
  v.sphere(4, 1, 6, 2, GRASS_DARK, "matte");
  v.sphere(2, 1, 8, 2, GRASS_DARK, "matte");
  v.sphere(12, 1, 3, 2, GRASS_DARK, "matte");

  // Hanging Roots / Vines
  for (let rx = -12; rx <= 12; rx += 4) {
    if (Math.random() > 0.6) {
      v.line(rx, -1, rx, -1 - (2 + Math.floor(Math.random() * 4)), rx, WOOD_DARK, "matte");
    }
  }
  for (let vx = -14; vx <= -10; vx--) {
    for (let vy = -5; vy > -15; vy -= 4) {
      v.line(vx, vy, 1, vx, vy - 2, 0, GRASS_DARK, "matte");
    }
  }
}
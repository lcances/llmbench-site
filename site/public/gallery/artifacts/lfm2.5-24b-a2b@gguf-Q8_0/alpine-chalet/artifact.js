function build(v) {
  const SNOW = "#f5e6c8";
  const STONE = "#7a7575";
  const WOOD = "#5c3317";
  const CREAM = "#d4b0a0";
  const ROOF = "#3a2520";
  const GREEN = "#2d5a1a";
  const SMOKE = "#c8c8c8";
  const YELLOW = "#ffcc33";

  // ---- Snowy alpine ground (flat snow layer at y=0) ----
  for (let x = -46; x <= 46; x++) {
    for (let z = -18; z <= 28; z++) {
      v.set(x, 0, z, SNOW, "matte");
    }
  }

  // ---- Stone stepped foundation ----
  for (let x = -32; x <= 32; x++) {
    for (let z = 5; z <= 26; z++) {
      v.set(x, -1, z, STONE, "matte");
    }
  }

  // ---- Front wooden steps (+z facade) ----
  for (let y = 2; y <= 4; y++) {
    for (let sx = -9; sx <= 9; sx++) {
      v.set(sx, y, 5, WOOD, "matte");
    }
  }
  // Step supports at each end
  v.set(-8, 2.5, 4, WOOD, "matte");
  v.set(8, 2.5, 4, WOOD, "matte");

  // ---- Front facade panel and doorway ----
  v.hollowBox(-1, 3.5, 26.5, -22, 4.5, 25.5, CREAM, "matte");
  // Door: warm wood block
  for (let y = 2; y <= 5; y++) {
    v.set(-1, y, 26.5, WOOD, "matte");
  }

  // ---- Emissive glowing windows (warm paned light) ----
  v.set(-4, 4, 26, YELLOW, "emissive");
  v.set(2, 4, 26, YELLOW, "emissive");
  v.set(-6, 6, 26, YELLOW, "emissive");
  for (let y = 7; y <= 8; y++) {
    for (let sx = -3; sx <= 3; sx += 2) {
      v.set(sx, y, 26, YELLOW, "emissive");
    }
  }

  // ---- Balcony + railing on front overhang (+z side) ----
  for (let x = -20; x <= 20; x++) {
    v.set(x, 11, 28, CREAM, "matte");    // balcony floor on snow
  }
  // Front rail posts
  v.set(-20, 11, 29, CREAM, "matte");
  v.set(20, 11, 29, CREAM, "matte");
  for (let x = -18; x <= 18; x++) {
    v.set(x, 12, 29, CREAM, "matte");    // horizontal railing
  }

  // ---- Side and back walls (hollow) ----
  v.hollowBox(-25, 5, -1, -26, 9.5, 8, CREAM, "matte");  // left
  v.hollowBox(25, 5, 29, 26, 9.5, 30, CREAM, "matte");   // right
  v.hollowBox(-24, 5, 6, -4, 9.5, 14, CREAM, "matte");    // back

  // ---- Second-floor wall extension behind balcony ----
  for (let y = 8; y <= 10; y++) {
    v.set(30, y, 26.5, CREAM, "matte");
  }

  // ---- Steep pitched roof (gabled) ----
  v.box(-23, 7, 4, 23, 12, 26, ROOF, "matte");
  // Overhanging snow cap on the front eaves
  v.box(-23, 7.02, 25, 23, 10, 28.5, SNOW, "matte");

  // ---- Stone chimney (vertical cylinder through roof slope) ----
  v.cylinder(10, 10, 22, 4, 8, STONE, "matte");

  // Subtle curling smoke trail
  v.set(10, 17, 25, SMOKE, "emissive");
  v.set(9, 18, 24, SMOKE, "emissive");
  v.set(11, 19, 26, SMOKE, "emissive");
  v.line(10, 17, 25, 12, 22, 26, SMOKE, "emissive");

  // ---- Snow-dusted evergreen pine trees flanking the chalet ----
  // Left pine (x = -30, z ≈ -14)
  for (let y = 2; y <= 10; y++) {
    v.set(-30, y, -14, WOOD, "matte");
  }
  for (let y = 6; y <= 10; y += 2) {
    v.set(-31, y, -13, GREEN, "matte");
    v.set(-29, y, -13, GREEN, "matte");
    v.set(-30, y + 1, -14, GREEN, "matte");
  }
  // Snow caps on pine tips
  for (let y = 9; y <= 11; y++) {
    v.set(-30, y, -14, "#ffffff", "matte");
  }

  // Right pine (x = +30, z ≈ +14)
  for (let y = 2; y <= 10; y++) {
    v.set(30, y, 14, WOOD, "matte");
  }
  for (let y = 6; y <= 10; y += 2) {
    v.set(29, y, 13, GREEN, "matte");
    v.set(31, y, 13, GREEN, "matte");
    v.set(30, y + 1, 14, GREEN, "matte");
  }
  for (let y = 9; y <= 11; y++) {
    v.set(30, y, 14, "#ffffff", "matte");
  }

  // ---- Carve doorway detail around the door frame ----
  v.clear(-1, 2, 26.5);
  v.clear(-1, 3, 26.5);
  v.clear(-1, 4, 26.5);
  v.clear(-1, 5, 26.5);

  // ---- Icicles hanging from front eave (steep overhang) ----
  for (let i = 0; i < 6; i++) {
    v.set(10, 7 + i * 1.5, 26, SMOKE, "matte");
  }

  // ---- Snow accumulation around pine shadows and building base ----
  for (let z = -11; z <= -9; z++) {
    v.set(-36, 0, z, SNOW, "matte");
  }
  for (let z = -15; z <= -13; z++) {
    v.set(-36, 0, z, SNOW, "matte");
  }

  return;
}
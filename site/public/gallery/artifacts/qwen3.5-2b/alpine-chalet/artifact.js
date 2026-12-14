function build(v) {
  const rng = Math.random; // seeded math

  // Create snowy ground
  v.clear(-20, -31, 0);

  // Create stepped stone foundation
  v.set(-50, -29, 0, "#c0c0c0");
  for (let x = -64; x <= 64; x++) {
    v.hollowBox(x, -31, 0, x, -28, 0, "#000");
    v.set(x, -31, 0, "#000");
  }
  v.hollowBox(-56, -31, 0, -56, -31, 0, "matte");

  // Front steps
  v.set(-52, -28, 0, "orange", "wood");
  v.set(-48, -28, 0, "orange", "wood");
  v.set(-44, -28, 0, "orange", "wood");
  v.set(-40, -28, 0, "orange", "wood");
  v.box(-40, -27, 0, -32, -29, 0, "orange", "wood");
  v.box(-46, -27, 0, -32, -29, 0, "orange", "wood");
  
  // Fireplace wood
  v.set(-37, -27, 0, "#b87333", "matte");
  v.set(-37, -27, 0, "#e6a265", "glass");
  
  // Chalet
  // Two-story chalet with:
  // Dark timber log framing, warm cream/light-wood walls, balcony railing, glowing windows
  // Carved balcony
  // Emissive glowed windows and doorway
  
  v.hollowBox(-25, -28, -10, 0, -26, 0, "dark", "wood");
  v.hollowBox(-25, 0, 0, 0, -27, 0, "matte", "wood");
  
  // Carved balcony
  for (let x = -26; x <= -24; x++) {
    for (let y = -26; y <= -24; y++) {
      v.hollowBox(x, y, 0, x, y, 0, "matte", "wood");
    }
  }
  
  // Emissive windows and doorway
  for (let x = -29; x <= -25; x++) {
    for (let y = -29; y <= -25; y++) {
      v.set(x * 1.5, -29.5, y * 1.5, "#ffffea", "emissive");
    }
  }
  
  // Carved doorway
  v.box(-26, -30, -20, -24, -28, -34, "white", "matte");
  // Doorway with glass panes
  
  // Roof with snow
  v.sphere(0, -29, -25, 3.5, "#f5e6c8", matte);
  v.sphere(0, -29, -25, 4, "white", matte);
  v.sphere(0, -29, -25, 5.5, "#ffffff", matte);
  v.box(-16, -29, 0, -14, -28, 0, "#ffffff", matte);
  v.box(16, -29, 0, 14, -28, 0, "#ffffff", matte);
  
  // Chimney
  v.set(-10, -28, 12, "#8f8f8f");
  v.box(-10, -28, 0, 15, -28, 0, "emissive", "glass");
  for (let i = 0; i < 300; i++) {
    v.set(-11, -28, 3 + i * 0.25, "light-gray", "emissive");
  }
  
  // Snow flanking the chalet
  for (let x = -70; x <= -60; x++) {
    v.hollowBox(x, -28, -25, x, -28, -28, "white", "matte");
  }
  for (let x = 60; x <= 70; x++) {
    v.hollowBox(x, -28, -25, x, -28, -28, "white", "matte");
  }
  
  // Snowy ground
  v.clear(-20, -31, 0);
}
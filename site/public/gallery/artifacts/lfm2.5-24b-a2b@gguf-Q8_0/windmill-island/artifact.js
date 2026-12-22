function build(v) {
  const setV = (x, y, z, c, m) => {
    v.set(x, y, z, c, m || "matte");
  };

  // ========== Floating rocky island base ==========
  for (let x = -25; x <= 25; x++) {
    for (let z = -15; z <= 15; z++) {
      for (let y = -20; y < -5; y++) {
        setV(x, y, z, "#777777");
      }
    }
  }

  // ========== Terraced grassy platforms ==========
  const disc = (cx, cz, r, color) => {
    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        if (dx * dx + dz * dz <= r * r) {
          setV(cx + dx, 0, cz + dz, color);
        }
      }
    }
  };
  disc(0, 0, 1, "#4e8b23");
  disc(0, 0, 3, "#3a7a30");
  disc(-1, -1, 5, "#2d5a20");
  disc(1, 1, 6, "#33691e");
  for (let i = 0; i < 6; i++) {
    setV(-12 + i * 3, 4, 12 + Math.floor(i / 2), "#5a9c34");
  }

  // ========== Roots and vines ==========
  v.line(-15, -10, -12, -18, 0, 0, "#2e8b32", "matte");
  v.line(-10, -6, -10, -20, 1, -5, "#2e8b32", "matte");
  for (let i = 0; i < 4; i++) {
    v.line(-9 + i * 3, -9, 9, 16 + i * 2, -5, 0, "#3a7a32", "matte");
  }

  // ========== Waterfall ==========
  for (let x = -11; x <= -3; x++) {
    for (let z = -9; z <= 9; z += 2) {
      setV(x, 1, z, "#4da6ff", "glass");
    }
  }
  for (let y = 2; y < 7; y++) {
    for (let x = -10; x <= -2; x += 2) {
      setV(x, y, 5, "#c0d4ff", "glass");
    }
  }
  v.line(-10, 1, -9, -12, 5, 2, "#ffffff", "glass");
  v.line(-8, -1, -8, -13, 6, 3, "#ffffff", "glass");

  // ========== Windmill tower ==========
  const hubZ = -5;
  const hWy = 22;

  v.box(-4, 2, hubZ, 0, 11, 5, "#8b8b8b", "matte");
  v.cylinder(0, 2, hubZ, 6, 14, "#7a7a7a", "matte");
  v.cylinder(0, 16, 5, 4, 5, "#6b6b6b", "matte");

  const roofColor = "#5c3317";
  for (let y = 17; y <= 20; y++) {
    let r = 3 - Math.max(0, y - 16);
    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        if (dx * dx + dz * dz <= r * r) {
          setV(0, y, 0, roofColor);
        }
      }
    }
  }

  // Warm emissive doorway
  setV(-6, 8, -4, 0xffaa33, "emissive");
  setV(-6, 9, -4, 0xcc6633, "emissive");
  setV(-2, 8, -4, 0xcc6633, "emissive");
  setV(-2, 9, -4, 0xffaa33, "emissive");

  // ========== Four angled sails (dark wood frame, pale canvas) ==========
  const sailFrame = "#4a2b0f";
  const sailCloth = "#f5e6c8";

  // Sail 1: front-left
  v.box(-6, 21, hubZ + 7, -4, 24, 6, sailFrame, "wood");
  v.box(-5, 22, 8, -3, 23, 7, sailCloth, "glass");
  // Sail 2: front-right
  v.box(1, 21, hubZ + 1, -4, 24, 6, sailFrame, "wood");
  v.box(2, 22, 10, -3, 23, 7, sailCloth, "glass");
  // Sail 3: upper-left
  v.box(-8, 21, hubZ + 4, -5, 24, 5, sailFrame, "wood");
  v.box(-7, 22, 2, -4, 23, 8, sailCloth, "glass");
  // Sail 4: upper-right
  v.box(3, 21, hubZ + 3, -7, 24, 5, sailFrame, "wood");
  v.box(4, 22, 9, -5, 23, 8, sailCloth, "glass");

  // Cobblestone path to door
  for (let y = 10; y <= 12; y++) {
    setV(-4, y, hubZ, "#7777aa");
    setV(-3, y, hubZ, "#7777aa");
    setV(-2, y, hubZ, "#7777aa");
  }

  // ========== Foliage detail ==========
  // Tree on the left
  setV(-20, 3, -22, "#3d5a27", "matte");
  v.sphere(-19, 4, -23, 2, "#236e1c", "matte");
  // Tree on the right
  setV(20, 3, 22, "#2e5a15", "matte");
  v.sphere(19, 4, 23, 2, "#225d10", "matte");
  // Shrubs
  const shrubColor = "#3a7a32";
  setV(-16, 5, -18, shrubColor);
  setV(18, 6, 20, shrubColor);
  for (let i = 0; i < 4; i++) {
    setV(-15 + i * 5, 5, -8, shrubColor);
  }
  // Back-left shrub and sphere
  setV(-10, 7, -30, "#4a9a28", "matte");
  v.sphere(-9, 8, -31, 2, "#2d6b18", "matte");
}
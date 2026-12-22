function build(v) {
  // ---- Ground ----
  v.box(-64, 0, -64, 64, 3, "#3a2a10", "dirt");

  // ---- Scattered rubble at base of tower ----
  v.set(-22, 4, -16, "#3c3c3c", "stone");
  v.set(25, 5, 18, "#424242", "dirt");
  v.set(-28, 3, 12, "#353535", "stone");

  // ---- Castle turret (stone roundish tower) ----
  v.box(-14, 12, -14, 14, 45, 16, "#445566", "stone");
  v.hollowBox(-13, 20, -13, 13, 44, 15, "#556677", "stone");

  // ---- Broken crenellations (top teeth) ----
  for (let x = -12; x <= 12; x++) {
    if (Math.abs(x) % 3 === 0) {
      v.clear(x, 40, -12);
      v.clear(x, 41, -12);
      v.clear(x, 40, 12);
      v.clear(x, 41, 12);
    }
  }

  // ---- Arched doorway on front wall ----
  for (let dx = 0; dx < 6; dx++) {
    const xpos = -5 + dx * 2;
    if (Math.abs(xpos) > 4) continue;
    v.clear(xpos, 27, 0);
    v.clear(xpos, 28, 0);
  }

  // ---- Moss patches on turret ----
  for (let n = 0; n < 5; n++) {
    v.set(-13 + n * 2, 33, -9, "#224422");
    v.set(13 - n * 2, 33, 8, "#334400");
  }

  // ---- Green vines climbing tower ----
  const vineCol = "#00aa55";
  for (let i = 0; i < 9; i++) {
    v.set(-14, 12 + i * 6, 5, vineCol);
    v.set(14, 13 + i * 4, -6, vineCol);
  }

  // ---- Wings: bat-like ribbed wings on each side ----
  // Left wing
  v.box(-15, 55, -11, -1, 80, 60, "#333344", "stone");
  for (let y = 58; y <= 78; y++) {
    v.set(-15, y, -10, "#222233");
    v.set(-14, y - 2, -10, "#444455");
  }
  // Right wing
  v.box(8, 55, 12, 1, 80, 60, "#333344", "stone");
  for (let y = 58; y <= 78; y++) {
    v.set(9, y, 6, "#222233");
    v.set(8, y - 2, 6, "#444455");
  }

  // ---- Dragon body coiled on top of tower ----
  // Segmented armored torso and chest
  v.set(-9, 76, -4, "#aa2211", "emissive");
  v.set(-8, 78, -5, "#bb3311");
  v.set(-7, 80, -4, "#bb3311");

  // Spinal ridges (armor plates) along the back
  for (let z = -3; z <= 3; z += 2) {
    v.set(-6, 79, z, "#663311");
    v.set(5, 78, z, "#775522");
  }

  // ---- Tail coiled around tower ----
  v.set(11, 77, 15, "#cc0000", "emissive");
  v.set(13, 75, 16, "#dd2200", "emissive");
  v.set(12, 73, 17, "#cc4400");

  // ---- Neck and horned dragon head ----
  // Neck
  for (let y = 70; y <= 81; y++) {
    v.set(6, y, -4, "#aa2211");
  }
  // Horns
  v.set(9, 85, -2, "#aa3311");
  v.set(10, 84, -1, "#cc1100");
  v.set(-1, 86, 1, "#ff4400");
  // Eyes
  v.set(3, 83, -5, "#00ff66", "emissive");
  v.set(-2, 84, 4, "#00ff66", "emissive");
  // Mouth opening
  v.clear(-3, 81, 0);
  v.clear(3, 81, 0);

  // ---- Fiery breath: emissive flame from jaws ----
  v.set(0, 88, 0, "#ff7700", "emissive");
  v.set(2, 91, 1, "#ffcc22", "emissive");
  v.set(-2, 92, -1, "#ffff44", "emissive");

  // ---- Additional head detail: teeth ----
  v.set(1, 80, -3, "#880000");
}
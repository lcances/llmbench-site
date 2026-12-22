function build(v) {
  // ---------- Ruined stone tower base and ruin ----------
  // Scattered rubble at the tower base
  v.box(-10, -3, -10, 9, 3, 5, "#555555", "stone");
  v.box(-6, 0, -5, 5, 4, 5, "#666666", "stone");

  // Mossy gray turret: hollow cylindrical shell
  v.hollowBox(-13, 16, -13, 13, 50, 13, "#5a6a5a", "stone");

  // Broken crenellations on the top rim
  v.clear(12, 49, 0);
  v.clear(-12, 49, 0);
  v.clear(0, 48, 12);
  v.clear(0, 48, -12);

  // Stone arch outline of an arched doorway on the front face
  v.line(-6, 20, -1, -6, 21, -1, "stone");
  v.line(6, 20, -1, 6, 21, -1, "stone");

  // Fragments of a broken battlements roof
  v.box(-8, 47, -5, 16, 50, 9, "#4a4a4a", "stone");

  // Creeping green vines on the ruin
  v.set(-10, 28, 0, "#00aa44", "stone");
  v.set(-7, 31, 3, "#00aa44", "stone");
  v.set(-4, 35, 6, "#008838", "stone");
  v.set(4, 35, 6, "#008838", "stone");
  v.set(7, 32, -3, "#00aa44", "stone");

  // ---------- Perched dragon ----------
  // Coiled armored body on the tower rim
  v.box(0, 36, -3, 7, 41, 5, "#4a5254", "stone");
  v.box(2, 38, -1, 5, 43, 5, "#3f4545", "stone");
  v.box(-1, 40, 2, 4, 44, 5, "#3f4545", "stone");

  // Tail curling around the tower stonework
  v.line(-10, 37, 0, -14, 41, 6, "#3f4545", "stone");
  v.line(-12, 38, 1, -16, 43, 7, "#3f4545", "stone");

  // Neck arched upward toward the head
  v.box(-2, 32, 4, 3, 35, 6, "#3a3a3a", "stone");

  // Horned dragon head
  v.box(7, 33, 0, 4, 38, 6, "#505550", "stone");

  // Twin horns on the head
  v.line(8, 35, 2, 3, 36, 2, "#3a3a3a", "stone");
  v.line(10, 34, 4, 6, 37, 3, "#3a3a3a", "stone");

  // Horn tips
  v.set(9, 36, 3, "#666666", "stone");
  v.set(12, 35, 5, "#666666", "stone");

  // Open jaws ready to breathe
  v.line(7, 35, -2, 8, 36, 3, "#1a1a1a", "stone");

  // Glowing emissive eyes
  v.set(6, 34, -1, "#ff3333", "emissive");
  v.set(9, 34, 5, "#ff3333", "emissive");

  // ---------- Spread bat-like wings ----------
  // Left wing (wing membrane)
  v.box(-10, 46, -6, 3, 48, 4, "#3f4545", "stone");
  v.box(-12, 47, -8, 2, 50, 4, "#3f4545", "stone");

  // Right wing
  v.box(10, 46, 6, 3, 48, 4, "#3f4545", "stone");
  v.box(12, 47, 8, 2, 50, 4, "#3f4545", "stone");

  // ---------- Fiery breath ----------
  v.sphere(0, 39, 1, 4, "#ff6600", "emissive");
  v.line(1, 38, 1, 3, 41, 6, "#ff4400", "emissive");
  v.line(4, 40, 2, 5, 43, 6, "#ff5500", "emissive");

  // ---------- Mossy detailing on the tower ----------
  v.set(-6, 45, 2, "#5a7060", "stone");
  v.set(0, 44, -3, "#708060", "stone");
}
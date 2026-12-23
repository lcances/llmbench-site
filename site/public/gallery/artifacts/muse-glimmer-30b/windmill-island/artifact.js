function build(v) {
  // floating island rock core
  v.sphere(0, -14, 0, 16, "#7a6e5f", "matte");

  // terraced grassy top around y=0
  v.box(-14, 2, -14, 14, 4, 14, "#5cae3f", "matte");
  v.box(-18, 0, -18, 18, 1, 18, "#4e9e35", "matte");
  v.box(-22, -2, -22, 22, -1, 22, "#3e8e2f", "matte");

  // waterfall pool and cascade
  v.box(-4, 2, 14, 4, 2, 16, "#4aa8ff", "glass");
  v.box(-3, 1, 13, 3, 1, 14, "#e8e8e8", "matte");
  v.box(-1, 0, 13, 1, -20, 13, "#4db8ff", "glass");
  for (let y = -1; y >= -19; y -= 3) v.set(0, y, 13, "#ffffff", "matte");

  // trailing roots and hanging vines
  v.line(-10, -12, 5, -10, -28, 5, "#5b3a1a", "matte");
  v.line(12, -13, -8, 12, -28, -8, "#5b3a1a", "matte");
  v.line(-8, -11, -12, -8, -26, -12, "#5b3a1a", "matte");
  v.line(-9, -14, 10, -9, -30, 10, "#3a8a3a", "matte");
  v.line(10, -14, 8, 10, -30, 8, "#3a8a3a", "matte");

  // windmill tower tapering stone-and-timber
  v.box(-3, 4, -3, 3, 10, 3, "#b8b0a8", "matte");
  v.box(-2, 10, -2, 2, 16, 2, "#a99a8c", "matte");
  v.box(-1, 16, -1, 1, 20, 1, "#a99a8c", "matte");
  v.box(-3, 10, -3, 3, 11, 3, "#7a5a3a", "matte");
  v.box(-2, 16, -2, 2, 17, 2, "#7a5a3a", "matte");

  // conical shingled roof
  for (let i = 0; i < 6; i++) {
    let r = 4 - i;
    let y = 20 + i;
    if (r > 0) v.box(-r, y, -r, r, y, r, "#8b5a3c", "matte");
  }

  // warm emissive doorway and arched windows
  v.clear(0, 7, 3); v.clear(0, 8, 3); v.clear(0, 9, 3);
  v.set(-1, 7, 4, "#ffaa55", "emissive");
  v.set(1, 7, 4, "#ffaa55", "emissive");
  v.set(0, 6, 4, "#ffaa55", "emissive");
  v.set(0, 10, 4, "#ffaa55", "emissive");
  v.clear(-2, 12, 3); v.clear(2, 12, 3);
  v.set(-2, 12, 4, "#aaddff", "glass");
  v.set(2, 12, 4, "#aaddff", "glass");

  // cobblestone path up to door
  v.box(-1, 2, 2, 1, 2, 14, "#7a7a7a", "matte");
  v.box(-1, 3, 1, 1, 3, 3, "#7a7a7a", "matte");

  // rotating hub projecting from front face
  v.cylinder(0, 18, 4, 1, 4, "#6b5a4a", "matte");

  // four angled lattice sails
  v.hollowBox(-3, 18, 7, 3, 24, 7, "#3b2a1a", "matte");
  v.box(-2, 19, 7, 2, 23, 7, "#e8dcc8", "matte");
  v.hollowBox(7, 18, -3, 7, 24, 3, "#3b2a1a", "matte");
  v.box(7, 19, -2, 7, 23, 2, "#e8dcc8", "matte");
  v.hollowBox(-3, 18, -7, 3, 24, -7, "#3b2a1a", "matte");
  v.box(-2, 19, -7, 2, 23, -7, "#e8dcc8", "matte");
  v.hollowBox(-7, 18, -3, -7, 24, 3, "#3b2a1a", "matte");
  v.box(-7, 19, -2, -7, 23, 2, "#e8dcc8", "matte");

  // foliage detail
  v.cylinder(-16, 2, -10, 1, 6, "#6b4a2a", "matte");
  v.sphere(-16, 8, -10, 4, "#3a8a3a", "matte");
  v.sphere(-18, 6, -8, 2, "#4e9e35", "matte");
  v.sphere(14, 2, 10, 3, "#4e9e35", "matte");
  v.sphere(-12, 2, 12, 2, "#4e9e35", "matte");
  v.sphere(-20, -16, 12, 3, "#7a6e5f", "matte");
  v.sphere(18, -15, -14, 4, "#7a6e5f", "matte");
}
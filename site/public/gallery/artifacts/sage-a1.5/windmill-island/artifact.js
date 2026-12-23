function build(v) {
  // ===== PALETTE =====
  const GRASS = "#5a8f3c", GL = "#7db859", GD = "#4a7a2e";
  const DIRT = "#8b6b4a", DD = "#6b5135";
  const ROCK = "#8a7f6e", RD = "#6b6152", RL = "#9d9488";
  const STONE = "#9e9487", SD = "#7d7469";
  const WOOD = "#6b4e2e", WD = "#4a351f";
  const ROOF = "#b8835a", RO = "#8a6340", R2 = "#c8936a";
  const WATER = "#3388cc", WL = "#55bbdd";
  const FOAM = "#e8f0f4";
  const EMISS = "#ffaa33", EL = "#ffcc55";
  const LEAF = "#3d7a2a", LFE = "#52993f", LDF = "#2d5a1d";
  const BRANCH = "#5a3e27";
  const COBB = "#a39786", COD = "#857967";
  const CLOTH = "#f0e8d0";
  const IRON = "#887766";
  const GLASS = "#aaddff";

  // ===== 1. FLOATING ISLAND =====
  // Grass top layers
  v.box(-12, 0, -12, 34, 0, 38, GRASS);
  v.box(-10, 1, -10, 32, 1, 36, GRASS);
  v.box(-8, 2, -8, 30, 2, 34, GL);
  v.box(-6, 3, -6, 28, 3, 32, GL);
  v.box(-4, 4, -4, 26, 4, 30, GRASS);
  v.box(-11, -1, -11, 33, -1, 37, GD);
  // Dirt underlayer
  v.box(-12, -2, -12, 34, -2, 38, DIRT);
  v.box(-10, -3, -10, 32, -3, 36, DD);
  v.box(-8, -4, -8, 30, -5, 34, DIRT);
  v.box(-6, -5, -6, 28, -6, 32, DD);
  // Rocky core - tapering underground
  v.box(-13, -6, -13, 35, -6, 39, ROCK);
  v.box(-11, -9, -11, 33, -9, 37, RD);
  v.box(-9, -12, -9, 31, -12, 35, ROCK);
  v.box(-7, -15, -7, 29, -15, 33, RD);
  v.box(-5, -18, -5, 27, -18, 31, ROCK);
  v.box(-4, -21, -4, 26, -21, 30, RD);
  v.box(-3, -24, -3, 25, -24, 29, ROCK);
  v.box(-2, -26, -2, 24, -26, 28, RD);
  // Organic overhangs (jagged island edges)
  v.box(-15, -3, -15, 36, -1, 40, ROCK);
  v.box(-14, -5, -14, 35, -3, 39, RD);
  v.box(-13, -7, -13, 34, -5, 38, ROCK);
  v.box(-16, -9, -16, 37, -8, 37, RD);
  v.box(-12, -10, -12, 34, -9, 36, ROCK);
  v.box(-14, -12, -14, 36, -11, 35, RD);
  v.box(-16, -14, -16, 38, -13, 34, ROCK);
  v.box(-13, -16, -13, 37, -15, 33, RD);
  v.box(-11, -18, -11, 35, -17, 32, ROCK);
  v.box(-14, -20, -14, 36, -19, 31, RD);
  v.box(-10, -22, -10, 34, -21, 30, ROCK);
  v.box(-9, -24, -9, 33, -23, 29, RD);
  v.box(33, -2, 0, 35, 2, 28, ROCK);
  v.box(-15, -1, 2, -13, 2, 15, ROCK);
  v.box(27, -6, -14, 29, -5, -10, ROCK);
  v.box(27, -12, -8, 29, -8, -2, RD);
  // Trailing roots under the island
  v.box(-14, -10, -14, -12, -8, -10, BRANCH);
  v.box(-15, -14, -12, -13, -10, -8, BRANCH);
  v.box(-13, -18, -10, -11, -15, -6, BRANCH);
  v.box(10, -12, -14, 8, -10, -8, BRANCH);
  v.box(26, -10, -12, 24, -8, -6, BRANCH);
  v.box(28, -14, -10, 26, -10, -6, BRANCH);
  v.box(5, -16, -14, 3, -12, -8, BRANCH);
  v.box(-8, -20, -12, -6, -16, -6, BRANCH);
  v.box(15, -19, -10, 13, -15, -4, BRANCH);
  v.box(-10, -22, -8, -8, -18, -2, BRANCH);
  v.box(20, -22, -6, 18, -18, 0, BRANCH);
  v.box(-16, -25, -14, -14, -22, -10, BRANCH);
  v.box(13, -15, -8, 11, -11, -3, BRANCH);
  v.box(-6, -23, -10, -4, -19, -4, BRANCH);
  // Hanging green vines
  for (let y = 0; y > -6; y--) {
    v.box(-11, y, -11, -9, y, -9, LEAF);
    v.box(31, y, 12, 33, y, 14, LEAF);
    v.box(32, y, 20, 34, y, 22, LEAF);
    v.box(12, y, 36, 14, y, 38, LEAF);
    v.box(0, y, 36, 2, y, 38, LEAF);
  }
  v.box(-12, 3, 10, -10, 0, 12, LFE);
  v.box(30, 2, -10, 32, 0, -8, LFE);
  v.box(9, 2, -11, 11, 0, -9, LFE);
  v.box(22, 3, 34, 24, 0, 36, LFE);
  v.box(-7, -1, -12, -5, -2, -10, LFE);
  v.box(25, -1, -8, 27, -2, -6, LFE);
  v.box(-13, -2, -8, -11, -3, -6, LFE);
  v.box(34, -4, -4, 36, -4, -2, LFE);
  v.box(-11, -4, -12, -9, -4, -10, LFE);
  v.box(33, -5, -12, 35, -5, -10, LFE);
  v.box(-1, -3, -14, 1, -2, -12, LFE);
  v.box(18, -2, -16, 20, -2, -14, LFE);

  // ===== 2. WATERFALL =====
  // Spring pool on island top
  v.box(6, 0, 28, 14, 1, 37, WATER);
  v.box(7, 1, 29, 13, 1, 36, WL);
  v.box(8, 2, 30, 12, 2, 35, WATER_L);
  // Rock lip with white foam at cliff edge
  v.box(6, 1, 37, 14, 1, 37, FOAM);
  v.box(7, 2, 36, 13, 2, 36, FOAM);
  v.box(5, 2, 36, 15, 2, 36, FOAM);
  v.box(6, 3, 35, 14, 3, 35, FOAM);
  // Cascading glass blue waterfall down the front cliff
  v.box(6, 1, 38, 14, -20, 38, WATER, "glass");
  v.box(7, 2, 38, 13, -18, 38, WL, "glass");
  v.box(8, 3, 37, 12, -15, 37, WL, "glass");
  v.box(8, 4, 37, 10, -10, 37, WATER_L, "glass");
  // Splash pooling at the bottom of the falls
  v.box(6, 0, 38, 14, -1, 38, FOAM);
  v.box(7, -1, 37, 13, -2, 37, FOAM);
  v.box(8, -2, 37, 12, -3, 37, FOAM);
  v.box(9, -3, 37, 11, -3, 37, FOAM);
  v.box(6, -4, 36, 14, -4, 36, FOAM);

  // ===== 3. WINDMILL TOWER =====
  // Lower stone section
  v.box(2, 0, 8, 14, 10, 20, STONE);
  v.box(2, 0, 8, 14, 10, 21, SD);
  // Upper stone section (tapered, full front face for sails)
  v.box(3, 10, 8, 13, 40, 20, STONE);
  v.box(3, 12, 9, 13, 40, 20, SD);
  // Timber bands
  v.box(2, 10, 8, 14, 10, 20, WOOD);
  v.box(3, 14, 8, 13, 14, 20, WOOD);
  v.box(2, 38, 8, 14, 38, 20, WOOD);
  v.box(2, 40, 8, 14, 40, 20, WOOD);
  // Timber posts
  v.box(2, 0, 8, 4, 40, 20, WD);
  v.box(12, 0, 8, 14, 40, 20, WD);
  v.box(2, 0, 8, 14, 40, 10, WD);
  v.box(2, 0, 19, 14, 40, 20, WD);
  v.box(7, 0, 8, 9, 40, 20, WD);
  // Cobblestone path up to the door
  v.box(5, 0, 20, 11, 0, 36, COBB);
  v.box(6, 0, 21, 10, 0, 35, COBB);
  v.box(7, 1, 22, 9, 1, 34, COD);
  v.box(6, 2, 22, 10, 2, 33, COD);
  v.box(8, 3, 23, 8, 3, 32, COBB);
  // Warm emissive doorway
  v.box(5, 0, 20, 11, 9, 20, WD); // left frame
  v.box(11, 0, 20, 11, 9, 20, WD); // right frame
  v.box(6, 9, 20, 10, 10, 20, WD); // top frame
  v.box(5, 0, 20, 11, 0, 20, WD); // bottom frame
  v.box(6, 0, 20, 10, 9, 20, EMISS, "emissive");
  v.box(6, 0, 20, 10, 5, 20, EMISS, "emissive");
  v.box(7, 0, 20, 9, 3, 20, EMISS, "emissive");
  // Arched windows
  const win = (ax, ay, az, bx, by, bz) => {
    v.box(ax, ay, az, bx, by, bz, IRON, "metal");
    v.box(ax + 1, ay + 1, az, bx - 1, by - 1, bz, GLASS, "glass");
    v.box(ax + 1, ay + 1, az, bx - 1, by - 1, bz, EMISS, "emissive");
    v.box(ax, by, az, bx, by + 2, az, IRON, "metal");
    v.sphere(Math.round((ax + bx) / 2), by + 2, az, 1, IRON, "metal");
  };
  win(3, 14, 20, 5, 20, 20); // front window 1
  win(9, 14, 20, 11, 20, 20); // front window 2
  win(3, 14, 10, 5, 20, 16); // left side window
  win(13, 14, 10, 15, 20, 16); // right side window
  win(4, 14, 8, 10, 20, 8); // back window
  // Timber ladder access (side of tower)
  v.box(2, 1, 7, 2, 9, 7, WOOD);
  v.box(2, 2, 6, 2, 9, 6, WOOD);
  v.box(2, 2, 8, 2, 9, 8, WOOD);

  // ===== 4. WINDMILL ROOF =====
  // Conical shingled roof
  v.box(1, 40, 7, 15, 42, 21, ROOF);
  v.box(2, 42, 8, 14, 43, 20, ROOF);
  v.box(3, 43, 9, 13, 44, 19, ROOF);
  v.box(4, 44, 10, 12, 46, 18, RO);
  v.box(5, 46, 11, 11, 48, 17, RO);
  v.box(6, 48, 12, 10, 49, 16, R2);
  v.box(7, 49, 13, 9, 50, 15, R2);
  v.box(7, 51, 13, 9, 51, 15, RO);
  v.box(7, 52, 14, 9, 52, 14, RO);
  // Shingle detail rows
  v.box(1, 42, 7, 15, 42, 21, RO);
  v.box(3, 44, 9, 13, 44, 19, R2);
  v.box(5, 46, 11, 11, 46, 17, RO);

  // ===== 5. SAILS =====
  // Rotating hub projecting from front face
  v.sphere(8, 44, 22, 3, WD, "metal");
  v.sphere(8, 44, 22, 2, WOOD);
  v.sphere(8, 44, 22, 1, WD);
  // Four angled lattice sails
  for (let i = 0; i < 4; i++) {
    const a = (i * 90 + 45) * Math.PI / 180;
    const sx = 8 + Math.round(2 * Math.cos(a));
    const sz = 22 + Math.round(2 * Math.sin(a));
    const ex = 8 + Math.round(14 * Math.cos(a));
    const ez = 22 + Math.round(14 * Math.sin(a));
    v.box(sx, 43, sz, ex, 45, ez, CLOTH); // pale canvas cloth
    v.line(sx, 44, sz, ex, 44, ez, WD); // main dark-timber spar
    v.line(sx, 45, sz, ex, 45, ez, WOOD); // top rail
    v.line(sx, 43, sz, ex, 43, ez, WOOD); // bottom rail
    v.line(sx, 44, sz, sx, 45, sz, WOOD); // near-end cap rail
    // lattice cross-bars
    v.line(Math.round(sx + 3), 44, sz, Math.round(sx + 3), 45, ez, WOOD);
    v.line(ex, 44, sz, ex, 45, ez, WOOD);
  }

  // ===== 6. FOLIAGE =====
  // Stylized trees
  v.cylinder(20, 0, 8, 2, 12, BRANCH);
  v.sphere(20, 14, 8, 5, LEAF);
  v.sphere(20, 12, 8, 4, LFE);
  v.sphere(20, 16, 8, 3, LDF);
  v.cylinder(22, 1, 30, 2, 10, BRANCH);
  v.sphere(22, 12, 30, 5, LEAF);
  v.sphere(21, 10, 30, 4, LFE);
  v.sphere(22, 14, 30, 3, LDF);
  v.cylinder(14, 0, 34, 1, 8, BRANCH);
  v.sphere(14, 10, 34, 3, LEAF);
  v.sphere(13, 8, 34, 3, LFE);
  v.sphere(14, 12, 34, 2, LDF);
  v.cylinder(1, 0, 26, 1, 6, BRANCH);
  v.sphere(1, 7, 26, 3, LEAF);
  v.sphere(0, 5, 26, 2, LFE);
  v.sphere(2, 6, 25, 2, LDF);
  // Shrubs framing the island
  v.sphere(2, 0, 12, 2, LEAF);
  v.sphere(4, 1, 15, 2, LFE);
  v.sphere(-6, 0, 22, 2, LEAF);
  v.sphere(-4, 1, 24, 2, LFE);
  v.sphere(28, 0, 26, 2, LEAF);
  v.sphere(30, 1, 28, 2, LFE);
  v.sphere(0, 0, 28, 2, LEAF);
  v.sphere(2, 1, 30, 2, LFE);
  v.sphere(16, 0, 6, 2, LEAF);
  v.sphere(18, 1, 6, 2, LFE);
  v.sphere(-2, 0, 5, 2, LEAF);
  v.sphere(4, 0, 32, 2, LEAF);
  v.sphere(26, 0, 34, 2, LEAF);
  v.sphere(28, 1, 35, 2, LFE);
  v.sphere(-8, 0, 36, 2, LEAF);
  v.sphere(-6, 1, 38, 2, LFE);
  // Framing rocks
  v.sphere(30, 0, 4, 3, ROCK);
  v.sphere(-10, 0, 14, 3, ROCK);
  v.sphere(18, 0, 12, 2, ROCK);
  v.sphere(-4, 0, 36, 3, ROCK);
  v.sphere(0, 1, 4, 2, ROCK);
  v.sphere(3, 2, 18, 2, ROCK);
  v.sphere(5, 1, -4, 2, ROCK);
  v.sphere(-8, 1, 30, 2, ROCK);
  v.sphere(-12, 1, 18, 2, ROCK);
  v.sphere(24, 1, 36, 2, ROCK);
  v.sphere(34, 0, 20, 2, ROCK);
  v.sphere(-14, 0, 30, 2, ROCK);
  v.sphere(34, 2, 10, 2, ROCK);
  v.sphere(-10, 2, 6, 2, ROCK);
  v.sphere(20, 0, 38, 2, ROCK);
  // Grass tufts / small vegetation
  v.sphere(-10, 1, 22, 1, LDF);
  v.sphere(12, 1, -8, 1, LDF);
  v.sphere(25, 1, 20, 1, LDF);
  v.sphere(3, 1, 26, 1, LDF);
  v.sphere(17, 1, 18, 1, LDF);
  v.sphere(-5, 1, 8, 1, LDF);
  v.sphere(27, 1, 12, 1, LDF);
  v.sphere(0, 1, -6, 1, LDF);
  v.sphere(32, 1, 28, 1, LDF);
  v.sphere(-12, 1, 34, 1, LDF);
  v.sphere(10, 1, 30, 1, LDF);
  v.sphere(0, 1, 16, 1, LDF);
}
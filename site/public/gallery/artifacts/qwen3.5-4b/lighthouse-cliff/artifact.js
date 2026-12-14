function build(v) {
  // ========== OCEAN & WAVES ==========
  // Layered translucent glass water around base
  v.set(-10, 1, -10, "#0066aa", "glass");
  v.set(-10, 2, -10, "#005599", "glass");
  v.set(-14, 1, -14, "#003366", "glass");
  v.set(-10, 1, -16, "#1a8b8b", "glass");
  v.set(-12, 2, -18, "#ffffff", "matte");
  v.set(10, 1, 10, "#0066aa", "glass");
  v.set(10, 2, 10, "#005599", "glass");
  v.set(14, 1, 14, "#003366", "glass");
  v.set(10, 1, 16, "#1a8b8b", "glass");
  v.set(12, 2, 18, "#ffffff", "matte");
  v.set(-20, 1, -20, "#003333", "glass");
  v.set(-18, 1, -22, "#1a5c5c", "glass");
  v.set(20, 1, 20, "#003333", "glass");
  v.set(22, 1, 22, "#1a5c5c", "glass");
  v.set(-15, 2, -25, "#ffffff", "matte");
  v.set(15, 2, 25, "#ffffff", "matte");
  v.set(-25, 2, -15, "#ffffff", "matte");
  v.set(25, 2, -15, "#ffffff", "matte");

  // ========== ROCKY CRAGGY CLIFF ==========
  // Base rocky section (asymmetric craggy stone & basalt)
  v.hollowBox(-10, 8, -10, 10, 30, 20, "#5f4b3d", "matte");
  v.hollowBox(-14, 8, -14, 14, 15, 25, "#4a3a30", "matte");

  // Upper cliff level
  v.hollowBox(-10, 28, -10, 10, 48, 20, "#6b543e", "matte");
  v.set(-10, 47, -10, "#2d1f1e", "matte");
  v.set(-10, 37, -10, "#6b543e", "matte");

  // Crags and basalt patches
  v.set(-10, 28, -14, "#2d1f1e", "matte");
  v.set(-10, 29, -14, "#2d1f1e", "matte");
  v.set(10, 28, -10, "#2d1f1e", "matte");
  v.set(10, 12, -10, "#2d1f1e", "matte");
  v.set(10, 13, -10, "#2d1f1e", "matte");
  v.set(-8, 18, -12, "#2d1f1e", "matte");
  v.set(-8, 19, -12, "#2d1f1e", "matte");
  v.set(-7, 19, -11, "#2d1f1e", "matte");
  v.set(8, 28, -12, "#2d1f1e", "matte");
  v.set(8, 29, -12, "#2d1f1e", "matte");
  v.set(9, 29, -11, "#2d1f1e", "matte");

  // Patchy grass on cliff
  v.set(-10, 29, -10, "#4a6b36", "matte");
  v.set(-10, 30, -10, "#4a6b36", "matte");
  v.set(5, 30, -11, "#4a6b36", "matte");
  v.set(6, 30, -10, "#4a6b36", "matte");
  v.set(6, 31, -10, "#587a40", "matte");
  v.set(-8, 31, -14, "#587a40", "matte");
  v.set(-9, 31, -13, "#587a40", "matte");
  v.set(-8, 32, -13, "#587a40", "matte");
  v.set(-7, 32, -12, "#587a40", "matte");

  // ========== LIGHTHOUSE TOWER ==========
  // Cylindrical base (red & white stripes)
  v.cylinder(-10, 32, -10, 4, 16, "#ff4444", "metal");
  v.cylinder(-10, 48, -10, 4, 12, "#ffffff", "metal");
  v.cylinder(-10, 60, -10, 4, 12, "#ff4444", "metal");
  v.cylinder(-10, 72, -10, 4, 8, "#ffffff", "metal");
  v.cylinder(-10, 80, -10, 4, 20, "#ff4444", "metal");

  // Doorway
  v.set(-10, 35, -8, "#332211", "matte");
  v.set(-10, 36, -8, "#332211", "matte");
  v.set(-10, 37, -8, "#332211", "matte");
  v.set(-10, 35, -10, "#332211", "matte");
  v.set(-11, 35, -10, "#332211", "matte");
  v.set(-11, 35, -9, "#332211", "matte");
  v.set(-11, 36, -9, "#332211", "matte");
  v.set(-11, 37, -9, "#332211", "matte");
  v.set(-10, 35, -12, "#332211", "matte");
  v.set(-12, 35, -10, "#332211", "matte");
  v.set(-13, 35, -11, "#332211", "matte");
  v.set(-13, 36, -11, "#332211", "matte");
  v.set(-13, 37, -11, "#332211", "matte");
  v.set(-10, 35, -14, "#332211", "matte");

  // Observation gallery railing
  v.set(-10, 79, -10, "#8b7355", "metal");
  v.set(-10, 79, -11, "#8b7355", "metal");
  v.set(-10, 79, -12, "#8b7355", "metal");
  v.set(-10, 79, -13, "#8b7355", "metal");
  v.set(-10, 79, -14, "#8b7355", "metal");
  v.set(-11, 79, -10, "#8b7355", "metal");
  v.set(-12, 79, -10, "#8b7355", "metal");
  v.set(-13, 79, -10, "#8b7355", "metal");
  v.set(-14, 79, -10, "#8b7355", "metal");
  v.set(-9, 79, -10, "#8b7355", "metal");
  v.set(-9, 78, -10, "#8b7355", "metal");
  v.set(-10, 78, -10, "#8b7355", "metal");
  v.set(-11, 78, -10, "#8b7355", "metal");
  v.set(-12, 78, -10, "#8b7355", "metal");
  v.set(-13, 78, -10, "#8b7355", "metal");
  v.set(-14, 78, -10, "#8b7355", "metal");
  v.set(-15, 78, -10, "#8b7355", "metal");
  v.set(-9, 77, -10, "#8b7355", "metal");
  v.set(-10, 77, -10, "#8b7355", "metal");
  v.set(-11, 77, -10, "#8b7355", "metal");
  v.set(-12, 77, -10, "#8b7355", "metal");
  v.set(-13, 77, -10, "#8b7355", "metal");
  v.set(-14, 77, -10, "#8b7355", "metal");
  v.set(-15, 77, -10, "#8b7355", "metal");

  // Small glass windows
  v.set(-10, 67, -10, "#334400", "glass");
  v.set(-10, 68, -10, "#334400", "glass");
  v.set(-10, 71, -10, "#334400", "glass");
  v.set(-10, 72, -10, "#334400", "glass");
  v.set(-10, 75, -10, "#334400", "glass");
  v.set(-10, 76, -10, "#334400", "glass");
  v.set(-10, 81, -10, "#334400", "glass");
  v.set(-10, 82, -10, "#334400", "glass");

  // ========== LANTERN ROOM & BEACON ==========
  // Lantern housing
  v.set(-8, 83, -10, "#eebb77", "metal");
  v.set(-9, 83, -10, "#eebb77", "metal");
  v.set(-10, 83, -10, "#eebb77", "metal");
  v.set(-11, 83, -10, "#eebb77", "metal");
  v.set(-12, 83, -10, "#eebb77", "metal");
  v.set(-13, 83, -10, "#eebb77", "metal");
  v.set(-8, 83, -12, "#eebb77", "metal");
  v.set(-8, 83, -13, "#eebb77", "metal");
  v.set(-8, 83, -14, "#eebb77", "metal");
  v.set(-9, 83, -12, "#eebb77", "metal");
  v.set(-10, 83, -12, "#eebb77", "metal");
  v.set(-11, 83, -12, "#eebb77", "metal");
  v.set(-12, 83, -12, "#eebb77", "metal");
  v.set(-13, 83, -12, "#eebb77", "metal");
  v.set(-8, 82, -10, "#eebb77", "metal");
  v.set(-9, 82, -10, "#eebb77", "metal");
  v.set(-10, 82, -10, "#eebb77", "metal");
  v.set(-11, 82, -10, "#eebb77", "metal");
  v.set(-12, 82, -10, "#eebb77", "metal");
  v.set(-13, 82, -10, "#eebb77", "metal");
  v.set(-8, 81, -10, "#eebb77", "metal");
  v.set(-9, 81, -10, "#eebb77", "metal");
  v.set(-10, 81, -10, "#eebb77", "metal");
  v.set(-11, 81, -10, "#eebb77", "metal");
  v.set(-12, 81, -10, "#eebb77", "metal");
  v.set(-13, 81, -10, "#eebb77", "metal");
  v.set(-14, 81, -10, "#eebb77", "metal");
  v.set(-8, 80, -10, "#eebb77", "metal");
  v.set(-9, 80, -10, "#eebb77", "metal");
  v.set(-10, 80, -10, "#eebb77", "metal");
  v.set(-11, 80, -10, "#eebb77", "metal");
  v.set(-12, 80, -10, "#eebb77", "metal");
  v.set(-13, 80, -10, "#eebb77", "metal");
  v.set(-14, 80, -10, "#eebb77", "metal");
  v.set(-15, 80, -10, "#eebb77", "metal");
  v.set(-14, 79, -10, "#eebb77", "metal");

  // Beacon cap (metal) - dark top
  v.set(-10, 80, -9, "#222244", "metal");
  v.set(-10, 80, -10, "#222244", "metal");
  v.set(-10, 80, -11, "#222244", "metal");
  v.set(-10, 78, -10, "#222244", "metal");
  v.set(-10, 77, -10, "#222244", "metal");

  // Warm emissive beacon core
  v.set(-10, 84, -10, "#ffaa11", "emissive");
  v.set(-10, 85, -10, "#ffaa11", "emissive");
  v.set(-10, 86, -10, "#ffaa11", "emissive");
  v.set(-10, 87, -10, "#ffaa11", "emissive");
  v.set(-10, 88, -10, "#ffaa11", "emissive");

  // ========== KEEPER'S COTTAGE ==========
  // Stone-and-timber cottage structure
  v.set(-18, 28, -10, "#5f4b3d", "matte");
  v.set(-18, 29, -10, "#5f4b3d", "matte");
  v.set(-18, 30, -10, "#5f4b3d", "matte");
  v.set(-18, 31, -10, "#5f4b3d", "matte");
  v.set(-18, 32, -10, "#5f4b3d", "matte");
  v.set(-19, 28, -10, "#5f4b3d", "matte");
  v.set(-19, 29, -10, "#5f4b3d", "matte");
  v.set(-19, 30, -10, "#5f4b3d", "matte");
  v.set(-19, 31, -10, "#5f4b3d", "matte");
  v.set(-19, 32, -10, "#5f4b3d", "matte");
  v.set(-20, 28, -10, "#5f4b3d", "matte");
  v.set(-20, 29, -10, "#5f4b3d", "matte");
  v.set(-20, 30, -10, "#5f4b3d", "matte");
  v.set(-20, 31, -10, "#5f4b3d", "matte");
  v.set(-20, 32, -10, "#5f4b3d", "matte");
  v.set(-17, 28, -10, "#5f4b3d", "matte");
  v.set(-17, 29, -10, "#5f4b3d", "matte");
  v.set(-17, 30, -10, "#5f4b3d", "matte");
  v.set(-17, 31, -10, "#5f4b3d", "matte");
  v.set(-17, 32, -10, "#5f4b3d", "matte");

  // Cottage roof (pitched)
  v.set(-18, 33, -10, "#8b7355", "metal");
  v.set(-18, 34, -10, "#8b7355", "metal");
  v.set(-18, 33, -11, "#8b7355", "metal");
  v.set(-18, 34, -11, "#8b7355", "metal");
  v.set(-18, 33, -12, "#8b7355", "metal");
  v.set(-18, 34, -12, "#8b7355", "metal");
  v.set(-18, 33, -13, "#8b7355", "metal");
  v.set(-18, 34, -13, "#8b7355", "metal");
  v.set(-19, 33, -10, "#8b7355", "metal");
  v.set(-19, 34, -10, "#8b7355", "metal");
  v.set(-19, 33, -11, "#8b7355", "metal");
  v.set(-19, 34, -11, "#8b7355", "metal");
  v.set(-19, 33, -12, "#8b7355", "metal");
  v.set(-19, 34, -12, "#8b7355", "metal");
  v.set(-20, 33, -10, "#8b7355", "metal");
  v.set(-20, 34, -10, "#8b7355", "metal");
  v.set(-20, 33, -11, "#8b7355", "metal");
  v.set(-20, 34, -11, "#8b7355", "metal");
  v.set(-20, 33, -12, "#8b7355", "metal");
  v.set(-20, 34, -12, "#8b7355", "metal");

  // Timbers (vertical supports)
  v.set(-18, 35, -10, "#8b7355", "metal");
  v.set(-18, 36, -10, "#8b7355", "metal");
  v.set(-18, 37, -10, "#8b7355", "metal");
  v.set(-18, 38, -10, "#8b7355", "metal");
  v.set(-18, 33, -11, "#8b7355", "metal");
  v.set(-18, 32, -11, "#8b7355", "metal");
  v.set(-18, 33, -12, "#8b7355", "metal");
  v.set(-18, 32, -12, "#8b7355", "metal");
  v.set(-18, 33, -13, "#8b7355", "metal");
  v.set(-18, 32, -13, "#8b7355", "metal");

  // Pitched roof ridge beam
  v.set(-19, 35, -10, "#8b7355", "metal");
  v.set(-20, 35, -10, "#8b7355", "metal");
  v.set(-21, 35, -10, "#8b7355", "metal");
  v.set(-19, 35, -11, "#8b7355", "metal");
  v.set(-20, 35, -11, "#8b7355", "metal");
  v.set(-21, 35, -11, "#8b7355", "metal");
  v.set(-19, 35, -12, "#8b7355", "metal");
  v.set(-20, 35, -12, "#8b7355", "metal");
  v.set(-21, 35, -12, "#8b7355", "metal");

  // Small window
  v.set(-19, 40, -10, "#334400", "glass");
  v.set(-19, 41, -10, "#334400", "glass");
  v.set(-20, 40, -10, "#334400", "glass");
  v.set(-21, 40, -10, "#334400", "glass");
  v.set(-21, 41, -10, "#334400", "glass");

  // Warm lit interior of window
  v.set(-19, 40, -10, "#ff8800", "emissive");
  v.set(-20, 40, -10, "#ff8800", "emissive");
  v.set(-21, 40, -10, "#ff8800", "emissive");

  // Cottage foundation stone
  v.set(-18, 27, -10, "#4a3a30", "matte");
  v.set(-18, 27, -11, "#4a3a30", "matte");
  v.set(-18, 27, -12, "#4a3a30", "matte");
  v.set(-19, 27, -10, "#4a3a30", "matte");
  v.set(-19, 27, -11, "#4a3a30", "matte");
  v.set(-19, 27, -12, "#4a3a30", "matte");
  v.set(-20, 27, -10, "#4a3a30", "matte");
  v.set(-20, 27, -11, "#4a3a30", "matte");
  v.set(-20, 27, -12, "#4a3a30", "matte");

  // ========== JETTY/WOODEN DOCK ==========
  // Wooden dock extending towards water
  v.set(5, 35, -10, "#654321", "matte");
  v.set(5, 35, -9, "#654321", "matte");
  v.set(5, 35, -8, "#654321", "matte");
  v.set(5, 35, -7, "#654321", "matte");
  v.set(5, 35, -6, "#654321", "matte");
  v.set(5, 34, -10, "#755331", "matte");
  v.set(5, 34, -11, "#755331", "matte");
  v.set(5, 33, -10, "#755331", "matte");
  v.set(5, 33, -11, "#755331", "matte");
  v.set(5, 32, -10, "#755331", "matte");

  // Dock supports
  v.set(4, 44, -10, "#654321", "matte");
  v.set(4, 43, -10, "#654321", "matte");
  v.set(4, 42, -10, "#654321", "matte");
  v.set(4, 41, -10, "#654321", "matte");

  v.set(4, 44, -11, "#654321", "matte");
  v.set(4, 43, -11, "#654321", "matte");
  v.set(4, 42, -11, "#654321", "matte");
  v.set(4, 41, -11, "#654321", "matte");

  // Small stairs to jetty
  v.set(-12, 30, -15, "#654321", "matte");
  v.set(-12, 30, -16, "#654321", "matte");
  v.set(-12, 29, -15, "#654321", "matte");
  v.set(-12, 29, -16, "#654321", "matte");
  v.set(-11, 30, -15, "#654321", "matte");
  v.set(-10, 30, -15, "#654321", "matte");
  v.set(-11, 30, -14, "#654321", "matte");
  v.set(-10, 30, -14, "#654321", "matte");

  // ========== DETAILS & FINISHINGS ==========
  // Weathering on rock
  v.set(-9, 49, -10, "#2d1f1e", "matte");
  v.set(-10, 49, -10, "#2d1f1e", "matte");
  v.set(-8, 49, -10, "#2d1f1e", "matte");
  v.set(-7, 49, -10, "#2d1f1e", "matte");
  v.set(-9, 49, -11, "#2d1f1e", "matte");
  v.set(-9, 48, -10, "#2d1f1e", "matte");
  v.set(-9, 48, -11, "#2d1f1e", "matte");

  // Lighthouse top decoration
  v.set(-10, 90, -10, "#ff6600", "metal");
  v.set(-10, 90, -11, "#ff6600", "metal");
  v.set(-10, 90, -12, "#ff6600", "metal");
  v.set(-10, 90, -13, "#ff6600", "metal");
  v.set(-10, 89, -10, "#ff6600", "metal");
  v.set(-10, 88, -10, "#ff6600", "metal");
  v.set(-10, 87, -10, "#ff6600", "metal");

  // Fog/ambient mist at water level
  v.set(-18, 1, -8, "#88aa11", "matte");
  v.set(-22, 1, -8, "#88aa11", "matte");
  v.set(-24, 1, -7, "#88aa11", "matte");
  v.set(-26, 1, -6, "#88aa11", "matte");
  v.set(-28, 1, -5, "#88aa11", "matte");
  v.set(-26, 1, -4, "#88aa11", "matte");
  v.set(-24, 1, -3, "#88aa11", "matte");
  v.set(-22, 1, -2, "#88aa11", "matte");
  v.set(-20, 1, -1, "#88aa11", "matte");
  v.set(-18, 1, 0, "#88aa11", "matte");
  v.set(-16, 1, 1, "#88aa11", "matte");
  v.set(-14, 1, 2, "#88aa11", "matte");
  v.set(-12, 1, 3, "#88aa11", "matte");
  v.set(-10, 1, 4, "#88aa11", "matte");
  v.set(-8, 1, 5, "#88aa11", "matte");
  v.set(-6, 1, 6, "#88aa11", "matte");
  v.set(-4, 1, 7, "#88aa11", "matte");
  v.set(-2, 1, 8, "#88aa11", "matte");
  v.set(0, 1, 9, "#88aa11", "matte");
  v.set(2, 1, 10, "#88aa11", "matte");
  v.set(4, 1, 11, "#88aa11", "matte");
  v.set(6, 1, 12, "#88aa11", "matte");
  v.set(8, 1, 13, "#88aa11", "matte");
  v.set(10, 1, 14, "#88aa11", "matte");
  v.set(12, 1, 15, "#88aa11", "matte");
  v.set(14, 1, 16, "#88aa11", "matte");
  v.set(16, 1, 17, "#88aa11", "matte");
  v.set(18, 1, 18, "#88aa11", "matte");
  v.set(20, 1, 19, "#88aa11", "matte");
  v.set(22, 1, 20, "#88aa11", "matte");
  v.set(24, 1, 21, "#88aa11", "matte");
  v.set(26, 1, 22, "#88aa11", "matte");
  v.set(28, 1, 23, "#88aa11", "matte");
  v.set(30, 1, 24, "#88aa11", "matte");
  v.set(32, 1, 25, "#88aa11", "matte");
  v.set(34, 1, 26, "#88aa11", "matte");
  v.set(36, 1, 27, "#88aa11", "matte");
  v.set(38, 1, 28, "#88aa11", "matte");
  v.set(40, 1, 29, "#88aa11", "matte");
  v.set(42, 1, 30, "#88aa11", "matte");
  v.set(44, 1, 31, "#88aa11", "matte");
  v.set(46, 1, 32, "#88aa11", "matte");
  v.set(48, 1, 33, "#88aa11", "matte");
  v.set(50, 1, 34, "#88aa11", "matte");
  v.set(52, 1, 35, "#88aa11", "matte");
  v.set(54, 1, 36, "#88aa11", "matte");
  v.set(56, 1, 37, "#88aa11", "matte");
  v.set(58, 1, 38, "#88aa11", "matte");
  v.set(60, 1, 39, "#88aa11", "matte");
}
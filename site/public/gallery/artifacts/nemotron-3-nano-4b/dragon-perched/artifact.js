function build(v) {
  // Stone cairn tower (cylindrical core)
  v.cylinder(0, 0, 0, 12, 30, "#cc3322", "matte");

  // Rough rubble and floor at base
  v.box(-5, 2, 0, 5, 2, 10, "#f5e6c8", "matte");

  // Dragon spine (armored torso)
  v.line(0, 30, 0, 0, 35, 0, 0xFFD700, "metal");

  // Head base (armored torso segment)
  v.box(0, 36, 0, 2, 38, 2, "#f5e6c8", "matte");

  // Horn block
  v.box(0, 39, 0, 4, 42, 4, "#ff6600", "matte");

  // Glowing eyes
  v.set(1, 40, 1, "#ff00ff", "emissive");
  v.set(-1, 40, 1, "#ff00ff", "emissive");
  v.set(1, 40, -1, "#ff00ff", "emissive");
  v.set(-1, 40, -1, "#ff00ff", "emissive");

  // Fiery breath (emissive flame strip)
  v.set(0, 38, 0, "#ff9900", "emissive");
  v.set(0, 38, 5, "#ff9900", "emissive");
  v.set(0, 38, 10, "#ff9900", "emissive");

  // Spread wings (hollow structures)
  v.hollowBox(-30, 25, -30, -25, 50, 25, "#f5e6c8", "matte");
  v.hollowBox(30, 25, -30, 25, 20, 50, "#f5e6c8", "matte");
}
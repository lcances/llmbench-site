function build(v) {
  const colors = {
    stone: "#8b8575",
    moss: "#2d4a2f",
    vine: "#3d6b35",
    blood: "#7c2c2c",
    gold: "#d4af37",
    blue: "#3b5b8f",
    green: "#4a7c4d",
    orange: "#ff8c33",
    yellow: "#ffcc44",
    white: "#e8e8e8"
  };

  // ========== SCATTERED RUDDLE AT BASE ==========
  v.set(-35, -15, -25, colors.stone);
  v.set(-34, -15, -25, colors.stone);
  v.set(-35, -14, -25, colors.stone);
  v.set(34, -15, -25, colors.stone);
  v.set(35, -14, -23, colors.stone);
  v.set(-23, -14, -25, colors.stone);
  v.set(23, -13, -26, colors.stone);
  v.set(-30, -13, -20, colors.stone);
  v.set(30, -12, -22, colors.stone);
  v.set(-42, -11, -15, colors.stone);
  v.set(40, -10, -12, colors.stone);
  v.set(-25, -8, -30, colors.stone);
  v.set(20, -9, -32, colors.stone);
  v.set(-5, -10, -35, colors.stone);
  v.set(5, -9, -33, colors.stone);

  // ========== CRUMBLED CASTLE RAIN ==
  // Turret base (octagonal)
  for (let i = 0; i < 8; i++) {
    const angle = i * (Math.PI / 4);
    v.set(Math.round(Math.cos(angle) * 16), 15, Math.round(Math.sin(angle) * 16), colors.stone);
    v.set(Math.round(Math.cos(angle) * 17), 16, Math.round(Math.sin(angle) * 17), colors.stone);
    v.set(Math.round(Math.cos(angle) * 18), 17, Math.round(Math.sin(angle) * 18), colors.stone);
  }

  // Crumbled crenellations - broken battlements
  v.box(-16, 22, -16, 15, 23, 15, colors.stone);
  v.clear(-12, 23, -12);
  v.clear(12, 23, -12);
  v.clear(-16, 23, -16);
  v.clear(16, 23, -16);

  v.box(-18, 23, -16, 17, 24, 16, colors.stone);
  v.clear(-18, 24, 0);
  v.clear(18, 24, 0);
  v.clear(-10, 24, -7);
  v.clear(10, 24, -7);

  v.box(-19, 24, -16, 17, 25, 17, colors.stone);
  v.clear(-19, 25, -12);
  v.clear(19, 25, 12);
  v.clear(-7, 25, -11);
  v.clear(7, 25, 11);

  // Moss growing on ruins
  v.set(-15, 14, -12, colors.moss);
  v.set(-14, 14, -13, colors.moss);
  v.set(-11, 14, -15, colors.moss);
  v.set(14, 14, -13, colors.moss);
  v.set(15, 14, -12, colors.moss);
  v.set(11, 14, -15, colors.moss);
  v.set(0, 14, -16, colors.moss);

  v.set(-15, 15, -11, colors.moss);
  v.set(15, 15, -11, colors.moss);
  v.set(-14, 15, -12, colors.moss);
  v.set(14, 15, -12, colors.moss);
  v.set(-11, 15, -13, colors.moss);
  v.set(11, 15, -13, colors.moss);

  v.set(-16, 16, -10, colors.moss);
  v.set(-16, 16, 10, colors.moss);
  v.set(16, 16, -10, colors.moss);
  v.set(16, 16, 10, colors.moss);

  // Vines creeping up sides
  v.set(-14, 16, -8, colors.vine);
  v.set(-12, 16, -6, colors.vine);
  v.set(-10, 16, -4, colors.vine);
  v.set(-14, 17, -8, colors.vine);
  v.set(-12, 17, -6, colors.vine);
  v.set(-10, 17, -4, colors.vine);
  v.set(-8, 17, -2, colors.vine);
  v.set(-11, 18, -5, colors.vine);
  v.set(-9, 18, -3, colors.vine);
  v.set(-8, 19, 0, colors.vine);
  v.set(-6, 19, 2, colors.vine);
  v.set(-4, 19, 4, colors.vine);
  v.set(-2, 18, -2, colors.vine);
  v.set(-5, 18, -6, colors.vine);
  // Mirror on other side
  // ...similar vines scattered

  // ========== DRAGON BACK (seated on turret) ==========
  v.line(-6, 53, -16, -6, 73, -16, colors.gold, "metal");
  v.line(-6, 53, -16, -6, 73, 0, colors.gold, "metal");
  v.line(-6, 53, 16, -6, 73, 16, colors.gold, "metal");
  v.line(6, 53, 16, 6, 73, 16, colors.gold, "metal");
  v.line(6, 53, 0, 6, 73, 0, colors.gold, "metal");
  v.line(6, 53, -16, 6, 73, -16, colors.gold, "metal");

  // Dragon spinal ridge / armored plate
  v.box(-3, 54, -12, 3, 55, 12, colors.gold, "metal");
  v.line(-3, 56, -12, -3, 66, -12, colors.gold, "metal");
  v.line(-3, 56, -12, -3, 66, 12, colors.gold, "metal");
  v.line(-3, 56, -12, -3, 66, 0, colors.gold, "metal");

  v.line(3, 56, -12, 3, 66, -12, colors.gold, "metal");
  v.line(3, 56, -12, 3, 66, 12, colors.gold, "metal");
  v.line(3, 56, -12, 3, 66, 0, colors.gold, "metal");

  // Dragon torso
  v.sphere(0, 62, 20, 8, "#5a4433", "metal");
  v.hollowBox(-5, 63, 15, 5, 68, 25, "#5a4433", "metal");
  v.line(-4, 63, 20, 4, 63, 20, "#5a4433", "metal");
  v.line(-3, 63, 15, 3, 63, 15, "#5a4433", "metal");
  v.line(-2, 63, 12, 2, 63, 12, "#5a4433", "metal");
  v.line(-1, 63, 10, 1, 63, 10, "#5a4433", "metal");
  v.line(1, 63, 10, -1, 63, 10, "#5a4433", "metal");
  v.line(2, 63, 12, -2, 63, 12, "#5a4433", "metal");
  v.line(3, 63, 15, -3, 63, 15, "#5a4433", "metal");
  v.line(4, 63, 20, -4, 63, 20, "#5a4433", "metal");

  // Dragon limbs - front legs gripping tower
  v.line(-6, 68, -8, -8, 68, -8, colors.stone, "metal");
  v.line(-6, 68, 8, -8, 68, 8, colors.stone, "metal");
  v.line(-8, 68, -8, -10, 68, -8, colors.stone, "metal");
  v.line(-8, 68, 8, -10, 68, 8, colors.stone, "metal");

  v.line(-4, 69, -6, -4, 68, -6, colors.stone, "metal");
  v.line(-4, 69, 6, -4, 68, 6, colors.stone, "metal");

  // Dragon claws gripping tower edge
  v.set(-10, 68, -8, colors.blue);
  v.set(-10, 68, -9, colors.blue);
  v.set(-10, 68, -10, colors.blue);
  v.set(-10, 68, -11, colors.blue);
  v.set(-10, 68, -12, colors.blue);
  v.set(-10, 68, -8, colors.red);
  v.set(-9, 68, -8, colors.red);

  v.set(10, 68, -8, colors.blue);
  v.set(10, 68, -9, colors.blue);
  v.set(10, 68, -10, colors.blue);
  v.set(10, 68, -11, colors.blue);
  v.set(10, 68, -12, colors.blue);
  v.set(10, 68, -8, colors.red);
  v.set(9, 68, -8, colors.red);

  // ========== DRAGON TAIL (coiled around tower) ==========
  v.line(-4, 80, 24, -3, 80, 34, "#3a2f3a", "metal");
  v.line(-3, 80, 34, -2, 80, 44, "#3a2f3a", "metal");
  v.line(-2, 80, 44, -1, 80, 54, "#3a2f3a", "metal");
  v.line(-1, 80, 54, 0, 80, 64, "#3a2f3a", "metal");
  v.line(0, 80, 64, 1, 80, 74, "#3a2f3a", "metal");
  v.line(1, 80, 74, 2, 80, 84, "#3a2f3a", "metal");
  v.line(2, 80, 84, 3, 80, 74, "#3a2f3a", "metal");
  v.line(3, 80, 74, 4, 80, 64, "#3a2f3a", "metal");
  v.line(4, 80, 64, 5, 80, 54, "#3a2f3a", "metal");
  v.line(5, 80, 54, 6, 80, 44, "#3a2f3a", "metal");
  v.line(6, 80, 44, 7, 80, 34, "#3a2f3a", "metal");
  v.line(7, 80, 34, 8, 80, 24, "#3a2f3a", "metal");
  v.line(7, 80, 24, 9, 80, 14, "#3a2f3a", "metal");
  v.line(8, 80, 14, 10, 80, 4, "#3a2f3a", "metal");
  v.line(9, 80, 4, 11, 80, -6, "#3a2f3a", "metal");
  v.line(11, 80, -6, 12, 80, -16, "#3a2f3a", "metal");
  v.line(12, 80, -16, 13, 80, -26, "#3a2f3a", "metal");
  v.line(13, 80, -26, 14, 80, -36, "#3a2f3a", "metal");
  v.hollowBox(0, 75, 80, 9, 77, 86, "#3a2f3a", "metal");
  v.line(4, 75, 90, 5, 75, 80, "#3a2f3a", "metal");
  v.line(5, 75, 80, 6, 75, 70, "#3a2f3a", "metal");
  v.line(6, 75, 70, 7, 75, 60, "#3a2f3a", "metal");
  v.line(7, 75, 60, 8, 75, 50, "#3a2f3a", "metal");
  v.line(8, 75, 50, 9, 75, 40, "#3a2f3a", "metal");
  v.line(9, 75, 40, 10, 75, 30, "#3a2f3a", "metal");
  v.line(10, 75, 30, 11, 75, 20, "#3a2f3a", "metal");
  v.line(11, 75, 20, 12, 75, 10, "#3a2f3a", "metal");
  v.line(12, 75, 10, 13, 75, 0, "#3a2f3a", "metal");
  v.line(13, 75, 0, 14, 75, -10, "#3a2f3a", "metal");
  v.hollowBox(12, 70, -25, 0, 72, -22, "#3a2f3a", "metal");
  v.line(13, 72, -22, 12, 70, -20, "#3a2f3a", "metal");
  v.line(12, 70, -20, 11, 68, -18, "#3a2f3a", "metal");
  v.line(11, 68, -18, 10, 66, -16, "#3a2f3a", "metal");
  v.line(10, 66, -16, 9, 64, -14, "#3a2f3a", "metal");
  v.line(9, 64, -14, 8, 62, -12, "#3a2f3a", "metal");
  v.line(8, 62, -12, 7, 60, -10, "#3a2f3a", "metal");
  v.line(7, 60, -10, 6, 58, -8, "#3a2f3a", "metal");
  v.line(6, 58, -8, 5, 56, -6, "#3a2f3a", "metal");
  v.line(5, 56, -6, 4, 54, -4, "#3a2f3a", "metal");
  v.line(4, 54, -4, 3, 52, -2, "#3a2f3a", "metal");
  v.line(3, 52, -2, 2, 50, 0, "#3a2f3a", "metal");
  v.line(2, 50, 0, 1, 48, 2, "#3a2f3a", "metal");
  v.line(1, 48, 2, 0, 46, 4, "#3a2f3a", "metal");
  v.line(0, 46, 4, -1, 44, 6, "#3a2f3a", "metal");
  v.line(-1, 44, 6, -2, 42, 8, "#3a2f3a", "metal");
  v.hollowBox(-2, 44, 8, 2, 46, 12, "#3a2f3a", "metal");
  v.line(-1, 44, 9, 0, 44, 12, "#3a2f3a", "metal");
  v.line(0, 44, 10, 1, 44, 12, "#3a2f3a", "metal");
  v.hollowBox(1, 44, 10, 2, 44, 12, "#3a2f3a", "metal");
  v.clear(-1, 44, 10);
  v.clear(1, 44, 10);
  v.clear(-2, 44, 10);
  v.clear(2, 44, 10);

  // ========== WINGS ===========
  // Left wing
  v.line(-24, 30, 20, -24, 60, 20, "#4a6b4d", "metal");
  v.line(-24, 60, 20, 0, 80, 20, "#4a6b4d", "metal");
  v.line(-24, 40, 20, 0, 50, 20, "#6b5f4d", "metal");
  v.line(-24, 20, 20, 0, 30, 0, "#6b5f4d", "metal");
  v.line(-20, 40, 20, -10, 40, 30, "#4a6b4d", "metal");
  v.line(-15, 40, 20, -5, 40, 35, "#5a7c5d", "metal");
  v.line(-10, 40, 20, -2, 40, 40, "#5a7c5d", "metal");
  v.line(-5, 40, 20, 2, 40, 45, "#5a7c5d", "metal");
  v.line(-2, 40, 20, 5, 40, 50, "#4a7c5d", "metal");
  v.line(0, 30, 20, 8, 25, 55, "#5a7c5d", "metal");
  v.line(2, 25, 20, 10, 15, 40, "#5a7c5d", "metal");
  v.line(0, 0, 20, -4, 10, 50, "#6b7c6d", "metal");
  v.set(-8, 25, 25, "#3a4a3a");
  v.set(-9, 24, 24, "#3a4a3a");
  v.set(-10, 23, 23, "#4a5a4a");
  v.set(-11, 22, 22, "#4a5a4a");
  v.set(-12, 21, 21, "#4a5a4a");
  v.set(-13, 20, 20, "#4a5a4a");
  v.set(-14, 25, 15, "#4a5a4a");
  v.set(-16, 26, 12, "#4a5a4a");
  v.set(-18, 27, 10, "#4a5a4a");
  v.set(-20, 28, 8, "#4a5a4a");
  v.set(-22, 29, 7, "#4a5a4a");
  v.set(-24, 30, 6, "#4a5a4a");
  v.set(-24, 55, 5, "#4a5a4a"); // Rib extension
  v.set(-25, 54, 4, "#3a4a3a");
  v.set(-26, 53, 4, "#3a4a3a");
  v.set(-27, 52, 4, "#3a4a3a");

  // Right wing
  v.line(20, 50, 20, 20, 90, 20, "#4a6b4d", "metal");
  v.line(20, 90, 20, 0, 80, 20, "#4a6b4d", "metal");
  v.line(20, 65, 20, 0, 50, 20, "#6b5f4d", "metal");
  v.line(20, 40, 20, 0, 30, 0, "#6b5f4d", "metal");
  v.line(20, 20, 20, -10, 40, 30, "#4a6b4d", "metal");
  v.line(25, 35, 25, 15, 40, 45, "#5a5a4d", "metal");
  v.line(15, 45, 25, 5, 40, 55, "#5a5a4d", "metal");
  v.line(5, 55, 25, -5, 40, 65, "#5a5a4d", "metal");
  v.line(-5, 65, 25, -3, 40, 40, "#7c8c5d", "metal");
  v.line(20, 25, 20, -8, 20, 50, "#6b7c5d", "metal");
  v.line(10, 15, 20, 5, 5, 45, "#7c8c5d", "metal");
  v.line(2, 0, 20, 3, 25, 40, "#8c9c6d", "metal");
  v.line(20, 80, 20, -5, 75, 55, "#7c8c5d", "metal");
  v.line(15, 70, 20, 5, 65, 40, "#7c8c5d", "metal");
  v.line(10, 55, 20, 0, 50, 30, "#5a6b6d", "metal");
  v.line(5, 40, 20, -5, 25, 15, "#5a6b6d", "metal");
  v.hollowBox(15, 20, 10, 22, 25, 20, "#3a4a3a", "metal");
  v.hollowBox(22, 20, 12, 24, 22, 18, "#3a4a3a", "metal");
  v.hollowBox(20, 24, 15, 22, 26, 17, "#3a4a3a", "metal");
  v.set(36, 40, 20, "#4a5a4a");
  v.set(37, 39, 19, "#4a5a4a");
  v.set(38, 38, 18, "#4a5a4a");
  v.set(39, 37, 17, "#4a5a4a");
  v.set(40, 36, 16, "#4a5a4a");
  v.set(41, 35, 15, "#4a5a4a");
  v.set(42, 34, 14, "#4a5a4a");
  v.set(43, 33, 13, "#4a5a4a");
  v.set(44, 32, 12, "#4a5a4a");
  v.set(45, 31, 11, "#4a5a4a");
  v.set(46, 30, 10, "#4a5a4a");
  v.set(47, 29, 9, "#4a5a4a");
  v.set(48, 28, 8, "#4a5a4a");
  v.set(49, 27, 7, "#4a5a4a");
  v.set(50, 26, 6, "#4a5a4a");
  v.set(51, 25, 5, "#4a5a4a");
  v.set(52, 24, 4, "#4a5a4a");

  // ========== DRAGON HEAD ===========
  // Horns on head
  v.hollowBox(-3, 108, -8, 3, 110, -6, "#d4af37", "metal");
  v.line(-4, 106, -9, -5, 104, -10, "#d4af37", "metal");
  v.line(-6, 106, -11, -7, 102, -12, "#d4af37", "metal");
  v.line(-9, 106, -12, -11, 100, -14, "#d4af37", "metal");
  v.line(-11, 106, -14, -13, 98, -16, "#d4af37", "metal");

  v.hollowBox(3, 108, -8, 3, 110, -2, "#d4af37", "metal");
  v.line(4, 106, -9, 5, 104, -10, "#d4af37", "metal");
  v.line(6, 106, -11, 7, 102, -12, "#d4af37", "metal");
  v.line(9, 106, -12, 11, 100, -14, "#d4af37", "metal");
  v.line(11, 106, -14, 13, 98, -16, "#d4af37", "metal");

  // Main head
  v.sphere(0, 112, -10, 6, colors.stone);
  v.hollowBox(-4, 110, -14, 4, 114, -12, colors.stone);
  v.hollowBox(-2, 112, -16, 2, 112, -18, colors.stone);
  v.line(-4, 111, -14, -3, 110, -16, colors.stone);
  v.line(-3, 111, -16, -1, 109, -18, colors.stone);
  v.line(-2, 109, -19, 0, 107, -21, colors.stone);
  v.line(-1, 109, -21, 0, 107, -22, colors.stone);
  v.line(0, 107, -22, 1, 107, -23, colors.stone);
  v.line(1, 107, -24, 0, 107, -25, colors.stone);
  v.hollowBox(-4, 103, -25, 4, 104, -25, colors.stone);

  // Jaws
  v.line(-4, 114, -10, -3, 112, -10, colors.white);
  v.line(-3, 114, -10, -2, 112, -10, colors.white);
  v.line(-2, 114, -10, -1, 112, -10, colors.white);
  v.line(-1, 114, -10, 0, 112, -10, colors.white);
  v.line(0, 114, -10, 1, 112, -10, colors.white);
  v.line(1, 114, -10, 2, 112, -10, colors.white);
  v.line(2, 114, -10, 3, 112, -10, colors.white);
  v.line(3, 114, -10, 4, 112, -10, colors.white);
  v.line(4, 114, -10, 5, 112, -10, colors.white);

  // Neck
  v.line(0, 112, -10, 0, 110, -14, colors.stone);
  v.line(0, 110, -14, 0, 108, -18, colors.stone);
  v.line(0, 108, -18, 0, 106, -22, colors.stone);
  v.line(0, 106, -22, 0, 104, -26, colors.stone);
  v.line(0, 104, -26, 0, 102, -24, colors.stone);
  v.line(0, 102, -24, 0, 100, -22, colors.stone);
  v.line(0, 100, -22, 0, 98, -20, colors.stone);
  v.line(0, 98, -20, 0, 96, -18, colors.stone);
  v.line(0, 96, -18, 0, 94, -16, colors.stone);
  v.line(0, 94, -16, 0, 92, -14, colors.stone);
  v.line(0, 92, -14, 0, 90, -12, colors.stone);
  v.hollowBox(0, 88, -22, 0, 90, -20, colors.stone);
  v.hollowBox(0, 86, -20, 0, 88, -18, colors.stone);
  v.hollowBox(0, 84, -18, 0, 86, -16, colors.stone);

  // ========== DRAGON EYES (EMISSIVE) ==========
  v.set(-4, 110, -12, colors.yellow, "emissive");
  v.set(-3, 110, -12, colors.yellow, "emissive");
  v.set(-2, 110, -11, "#2d2d2d", "emissive");
  v.set(-4, 110, -11, colors.yellow, "emissive");
  v.set(-3, 110, -11, colors.yellow, "emissive");
  v.set(-2, 110, -12, colors.yellow, "emissive");

  v.set(4, 110, -12, colors.yellow, "emissive");
  v.set(3, 110, -12, colors.yellow, "emissive");
  v.set(2, 110, -11, "#2d2d2d", "emissive");
  v.set(4, 110, -11, colors.yellow, "emissive");
  v.set(3, 110, -11, colors.yellow, "emissive");
  v.set(2, 110, -12, colors.yellow, "emissive");

  // ========== FIRE BREATHE (EMISSIVE) ==========
  // Flame shape
  v.hollowBox(-5, 94, -8, 5, 98, -8, "#ffcc44", "emissive");
  v.line(-6, 92, -9, -4, 94, -9, "#ff8c33", "emissive");
  v.line(-7, 90, -10, -3, 92, -9, "#ff8c33", "emissive");
  v.line(-8, 88, -12, -2, 90, -9, "#ff8c33", "emissive");
  v.line(-9, 86, -14, -1, 88, -9, "#ff8c33", "emissive");
  v.line(-10, 84, -16, 0, 86, -9, "#ff8c33", "emissive");
  v.line(-11, 82, -18, 1, 84, -9, "#ff8c33", "emissive");
  v.line(-12, 80, -20, 2, 82, -9, "#ff8c33", "emissive");
  v.line(-13, 78, -22, 3, 80, -9, "#ff8c33", "emissive");
  v.line(-14, 76, -24, 4, 78, -9, "#ff8c33", "emissive");
  v.line(-15, 74, -26, 5, 76, -9, "#ff8c33", "emissive");
  v.line(-16, 72, -28, 6, 74, -9, "#ff8c33", "emissive");
  v.line(-17, 70, -30, 7, 72, -9, "#ff8c33", "emissive");
  v.line(-18, 68, -32, 8, 70, -9, "#ff8c33", "emissive");
  v.hollowBox(-12, 70, -16, 12, 70, -8, "#ff8c33", "emissive");
  v.hollowBox(-10, 65, -22, 10, 65, -14, "#ff8c33", "emissive");
  v.hollowBox(-8, 60, -28, 8, 60, -10, "#ff8c33", "emissive");
  v.hollowBox(-6, 55, -34, 6, 55, -16, "#ff8c33", "emissive");
  v.hollowBox(-4, 50, -40, 4, 50, -22, "emissive");
  v.hollowBox(-2, 45, -46, 2, 45, -28, "#ff8c33", "emissive");
  v.hollowBox(-1, 40, -52, 0, 40, -34, "#ff8c33", "emissive");

  // Main flame
  v.hollowBox(-2, 100, -8, 2, 104, -8, "#ffcc44", "emissive");
  v.line(-3, 98, -9, -2, 102, -9, "#ffcc44", "emissive");
  v.line(-2, 96, -9, -1, 100, -9, "#ffcc44", "emissive");
  v.line(-1, 94, -9, 0, 98, -9, "#ffcc44", "emissive");
  v.line(0, 92, -9, 1, 96, -9, "#ffcc44", "emissive");
  v.line(1, 90, -9, 2, 94, -9, "#ffcc44", "emissive");
  v.hollowBox(-2, 90, -10, 2, 94, -10, "#ffcc44", "emissive");
  v.hollowBox(-2, 88, -12, 2, 92, -12, "#ffcc44", "emissive");
  v.hollowBox(-2, 86, -14, 2, 90, -14, "#ffcc44", "emissive");

  // ========== DENTRIC DETAILS ==========
  // Doorway arch
  v.set(-22, 24, -22, colors.stone);
  v.set(-21, 24, -22, colors.stone);
  v.set(-20, 24, -22, colors.stone);
  v.set(-19, 24, -22, colors.stone);
  v.set(-18, 24, -22, colors.stone);
  v.set(-17, 24, -22, colors.stone);
  v.set(-16, 24, -22, colors.stone);
  v.set(-15, 24, -22, colors.stone);
  v.set(-14, 24, -22, colors.stone);
  v.set(-13, 24, -22, colors.stone);
  v.set(-12, 24, -22, colors.stone);
  v.set(-11, 24, -22, colors.stone);
  v.set(-10, 24, -22, colors.stone);
  v.set(-9, 24, -22, colors.stone);
  v.set(-8, 24, -22, colors.stone);
  v.set(-7, 24, -22, colors.stone);
  v.set(-6, 24, -22, colors.stone);
  v.set(-5, 24, -22, colors.stone);
  v.set(-4, 24, -22, colors.stone);
  v.set(-3, 24, -22, colors.stone);
  v.set(-2, 24, -22, colors.stone);
  v.set(-1, 24, -22, colors.stone);
  v.set(0, 24, -22, colors.stone);
  v.set(1, 24, -22, colors.stone);
  v.set(2, 24, -22, colors.stone);
  v.set(3, 24, -22, colors.stone);
  v.set(4, 24, -22, colors.stone);
  v.set(5, 24, -22, colors.stone);
  v.set(6, 24, -22, colors.stone);
  v.set(7, 24, -22, colors.stone);
  v.set(8, 24, -22, colors.stone);
  v.set(9, 24, -22, colors.stone);
  v.set(10, 24, -22, colors.stone);

  // Lava detail on ground
  v.set(-30, -10, -5, colors.stone);
  v.set(-30, -11, -5, colors.stone);
  v.set(-30, -12, -5, colors.stone);
  v.set(-29, -10, -5, colors.stone);
  v.set(-29, -11, -5, colors.stone);
  v.set(-28, -10, -5, colors.stone);
  v.set(-28, -11, -5, colors.stone);
  v.set(-27, -10, -5, colors.stone);
  v.set(-27, -11, -5, colors.stone);
  v.set(-26, -10, -5, colors.stone);
  v.set(-26, -11, -5, colors.stone);
  v.set(-25, -10, -5, colors.stone);
  v.set(-25, -11, -5, colors.stone);
  v.set(-24, -10, -5, colors.stone);
  v.set(-24, -11, -5, colors.stone);
  v.set(-23, -10, -5, colors.stone);
  v.set(-23, -11, -5, colors.stone);
  v.set(-22, -10, -5, colors.stone);
  v.set(-22, -11, -5, colors.stone);
  v.set(-21, -10, -5, colors.stone);
  v.set(-21, -11, -5, colors.stone);
  v.set(-20, -10, -5, colors.stone);
  v.set(-20, -11, -5, colors.stone);
  v.set(-19, -10, -5, colors.stone);
  v.set(-19, -11, -5, colors.stone);
  v.set(-18, -10, -5, colors.stone);
  v.set(-18, -11, -5, colors.stone);
  v.set(-17, -10, -5, colors.stone);
  v.set(-17, -11, -5, colors.stone);
  v.set(-16, -10, -5, colors.stone);
  v.set(-16, -11, -5, colors.stone);
  v.set(-15, -10, -5, colors.stone);
  v.set(-15, -11, -5, colors.stone);
  v.set(-14, -10, -5, colors.stone);
  v.set(-14, -11, -5, colors.stone);
  v.set(-13, -10, -5, colors.stone);
  v.set(-13, -11, -5, colors.stone);
  v.set(-12, -10, -5, colors.stone);
  v.set(-12, -11, -5, colors.stone);
  v.set(-11, -10, -5, colors.stone);
  v.set(-11, -11, -5, colors.stone);
  v.set(-10, -10, -5, colors.stone);
  v.set(-10, -11, -5, colors.stone);
  v.set(-9, -10, -5, colors.stone);
  v.set(-9, -11, -5, colors.stone);
  v.set(-8, -10, -5, colors.stone);
  v.set(-8, -11, -5, colors.stone);
  v.set(-7, -10, -5, colors.stone);
  v.set(-7, -11, -5, colors.stone);
  v.set(-6, -10, -5, colors.stone);
  v.set(-6, -11, -5, colors.stone);
  v.set(-5, -10, -5, colors.stone);
  v.set(-5, -11, -5, colors.stone);
  v.set(-4, -10, -5, colors.stone);
  v.set(-4, -11, -5, colors.stone);
  v.set(-3, -10, -5, colors.stone);
  v.set(-3, -11, -5, colors.stone);
  v.set(-2, -10, -5, colors.stone);
  v.set(-2, -11, -5, colors.stone);
  v.set(-1, -10, -5, colors.stone);
  v.set(-1, -11, -5, colors.stone);
  v.set(0, -10, -5, colors.stone);
  v.set(0, -11, -5, colors.stone);
  v.set(1, -10, -5, colors.stone);
  v.set(1, -11, -5, colors.stone);
  v.set(2, -10, -5, colors.stone);
  v.set(2, -11, -5, colors.stone);
  v.set(3, -10, -5, colors.stone);
  v.set(3, -11, -5, colors.stone);
  v.set(4, -10, -5, colors.stone);
  v.set(4, -11, -5, colors.stone);
  v.set(5, -10, -5, colors.stone);
  v.set(5, -11, -5, colors.stone);
  v.set(6, -10, -5, colors.stone);
  v.set(6, -11, -5, colors.stone);
  v.set(7, -10, -5, colors.stone);
  v.set(7, -11, -5, colors.stone);
  v.set(8, -10, -5, colors.stone);
  v.set(8, -11, -5, colors.stone);
  v.set(9, -10, -5, colors.stone);
  v.set(9, -11, -5, colors.stone);
  v.set(10, -10, -5, colors.stone);
  v.set(10, -11, -5, colors.stone);

  // Dragon breath flame core
  v.set(0, 96, -8, colors.yellow, "emissive");
  v.set(0, 97, -8, colors.yellow, "emissive");
  v.set(0, 98, -8, colors.yellow, "emissive");
  v.set(0, 99, -8, colors.yellow, "emissive");
  v.set(0, 100, -8, colors.yellow, "emissive");
  v.set(0, 101, -8, colors.yellow, "emissive");
}
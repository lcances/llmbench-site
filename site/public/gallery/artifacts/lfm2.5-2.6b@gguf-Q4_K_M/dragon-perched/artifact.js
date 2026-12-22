function build(v) {
  // Tower base walls (full height, 33 y-units)
  v.box(-4, 0, -6, 6, 32, 0, "#5d6272", "stone");
  // Narrowing middle section
  v.box(-4, 0, -4, 4, 24, 12, "#5d6272", "stone");
  // Upper section that tapers toward the top
  v.box(-4, 0, -2, 6, 28, 25, "#5d6272", "stone");

  // Tower top dome (slightly curved, darker stone)
  v.sphere(0, 25, 0, 4, 3, "#3e2723", "stone");

  // Dragon body - segments descending from the top
  const baseStone = "#5d6272";
  // Slight random tint for the upper torso
  const upperTint = String.fromCharCode(86 + Math.floor(0.1 * Math.random() * 20)) +
                    String.fromCharCode(110 + Math.floor(0.1 * Math.random() * 20)) +
                    String.fromCharCode(54 + Math.floor(0.1 * Math.random() * 20)) + "#";
  v.cylinder(-4, 24, -1, 2, 10, upperTint, "stone");
  v.cylinder(-4, 19, -2, 1, 14, "#6b4423", "stone");
  v.cylinder(-4, 14, -1, 1, 18, "#5a3e2a", "stone");
  v.cylinder(-4, 11, -2, 2, 20, "#4a3f1e", "stone");
  v.cylinder(-4, 8, -2, 3, 25, "#4d3025", "stone");

  // Dragon tail - coiling upward from the lower body
  v.cylinder(-2, 6, -1, 3, 22, "#6b4423", "stone");

  // Neck (arched forward) and head (front-facing)
  v.cylinder(-2, 4, -2, 3, 23, "#7a8b8a", "stone");
  v.box(0, 3, 0, 4, 5, "green", "foliage");       // head body
  v.box(0, 3, 1, 3, 4, 2, "purple", "metal");      // horned head

  // Glowing eyes (emissive)
  v.sphere(0, 3, 0, 1.5, "#ff5e3a", "emissive");
  v.sphere(0, 3, 3, 1.5, "#ffcc6f", "emissive");

  // Fiery breath burst (emissive flames)
  v.sphere(0, 3, 0, 4, "#ffa500", "emissive");
  v.line(0, 3, 0, -3, 0, "orange", "emissive");

  // Scattered creeping vines at the base (bottom y ~ -20)
  v.set(-6, -22, 0, "#2e7a6e");
  v.set(-8, -23, 1, "#1b5e20");
  v.set(-7, -24, 0, "#3a5c28");
}
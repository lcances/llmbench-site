function build(v) {
  // Scene basics
  v.clear(0, 0, 0, "#e0e0e0", "matte");
  // Gravel ballast
  v.set(-64, 0, -64, "#a0522d", "metal");
  v.set(-32, 0, -64, "#a0522d", "metal");
  v.box(-64, -32, -64, 64, -1, 4, "sandstone", "matte");
  // Twin steel rails
  v.box(-48, 0, -1, 48, -1, 4, "steel", "metal");
  v.box(-48, 0, 1, 48, -1, 4, "steel", "metal");
  v.box(48, 0, -1, 48, -1, 4, "steel", "metal");
  v.box(48, 0, 1, 48, -1, 4, "steel", "metal");
  // Cowcatcher and front buffer
  v.set(-50, 0, -5, "#a0522d", "matte");
  v.set(-45, -2, -6, "#a0522d", "matte");
  // Boiler (cylindrical)
  const boilerRadius = 4;
  const boilerHeight = 6;
  v.cylinder(0, 20, 0, boilerRadius, boilerHeight, "#2c3e50", "metal");
  // Brass bands
  v.set(0, 20 + boilerRadius, 0, 2, boilerHeight, "#d35400", "metal");
  v.set(0, 20 + boilerHeight, 0, 2, boilerHeight, "#d35400", "metal");
  v.set(2, 20 + boilerRadius, 0, 2, boilerHeight, "#d35400", "metal");
  v.set(-2, 20 + boilerRadius, 0, 2, boilerHeight, "#d35400", "metal");
  // Steam dome (emissive)
  v.set(0, 30, 0, 2, boilerHeight, "#ffd700", "emissive");
  // Smokestack
  v.set(0, 35, 0, 1, 5, "#c0392b", "metal");
  v.line(0, -5, 0, 0, 0, -5, "#c0392b", "metal");
  // Driving wheels
  const wheelDiameter = 3;
  const wheelRadius = wheelDiameter / 2;
  v.set(30, 21, -2, "#c0392b", "metal");
  v.cylinder(30, 20.5, -2, wheelRadius, 30, "#8b4513", "metal");
  v.set(30, 21.5, -2, 30, 0, "#c0392b", "metal");
  v.line(30, 20.5, 30, 21.5, 0, "#8b4513", "metal");
  // Cab (engineered)
  v.set(-20, 21, 0, "#cc3322", "matte");
  v.set(-30, 21, 0, "#cc3322", "matte");
  v.set(0, 21, 0, "#a0522d", "matte");
  v.box(-40, 20, -2, 40, 4, "#a0522d", "metal");
  // Coal tender
  v.box(-50, -10, -2, 50, -10, 30, "#4a3728", "matte");
}
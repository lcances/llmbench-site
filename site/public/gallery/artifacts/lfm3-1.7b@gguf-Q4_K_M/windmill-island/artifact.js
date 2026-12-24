function build(v) {
  const r = Math.random();

  v.box(-10, 0, -5, 10, 1, 5, "#f5e6c8", "matte");
  v.box(-15, -20, -10, 15, -1, 10, "#cc3322", "matte");

  v.line(-15, -20, -10, -15, -20, 0, "#64ffda", "matte");
  v.line(15, -20, 10, 15, -20, 0, "#64ffda", "matte");
  v.line(-10, -20, -5, -10, -20, 0, "#64ffda", "matte");
  v.line(10, -20, 5, 10, -20, 0, "#64ffda", "matte");

  v.line(0, -1, 0, 0, -5, 0, "#4fc3f7", "glass");
  v.box(0, -1, 0, 0, 1, 0, "#ffffff", "matte");

  v.cylinder(0, 0, 0, 2, 6, "#cc3322", "matte");
  v.sphere(0, 6, 0, 2, "#d4a373", "emissive");
  v.box(0, 0, -2, 3, 1, 0, "#c49a6c", "emissive");
  v.sphere(0, 2, 0, 2, "#f5e6c8", "matte");
  v.sphere(3, 2, 0, 2, "#f5e6c8", "matte");

  v.line(-4, 2, 1, 0, 2, 1, "#8b4513", "matte");
  v.line(4, 2, 1, 0, 2, 1, "#8b4513", "matte");
  v.line(-4, -3, 1, 0, 2, 1, "#c08030", "matte");
  v.line(5, -3, 1, 0, 2, 1, "#c08030", "matte");

  v.sphere(0, 2, 0, 2, "#64ffda", "matte");
  v.line(-3, 1, 0, -3, -1, 0, "#228b22", "matte");
  v.line(3, 1, 0, 3, -1, 0, "#228b22", "matte");

  v.box(-5, 2, 0, -1, 3, 0, "#8b4513", "matte");
}
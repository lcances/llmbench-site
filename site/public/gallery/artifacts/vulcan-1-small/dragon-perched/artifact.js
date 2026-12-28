function build(v) {
  // Castle ruin at origin, bounded within [-64,64] x,z and [-32,128] y.
  v.box(-45, -32, -45, 45, 32, 32, "#f5e6c8", "matte") // large stone base wall
  v.box(-12, 0, -12, 12, 80, 12, "#d8c9a8", "matte") // central tower
  v.hollowBox(-12, 30, -12, 12, 50, 12, "#e8c9a8", "matte") // broken crenellation
  v.hollowBox(0, 60, 0, 0, 1, 0, "#e8c9a8", "matte") // little doorway hole
  v.clear(-20, 0, -20); v.clear(20, 0, 20); v.clear(0, 25, 30); // scattered rubble
  v.cylinder(-8, 55, 0, 5, 25, "#c0ffcc", "emissive") // left wing
  v.cylinder(8, 55, 0, 5, 25, "#c0ffcc", "emissive") // right wing
  v.line(0, 60, 0, 0, 60, 0, "#ffffff", "matte") // tail curve
  v.cylinder(0, 48, 0, 3, 12, "#cc3300", "emissive") // flame
  v.set(-15, 0, 0, 0x7f7f7f) // subtle rock detail
}
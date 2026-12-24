function build(v) {
  // Grass top island (y=0..2)
  v.box(-8, 0, -8, 8, 2, 8, "#f5e6c8", "matte");

  // Rocky underside descending below y=0 to y=-20
  v.hollowBox(-15, -20, -15, 15, 0, 15, "#8d6e63", "matte");

  // Spring pool on top (blue glass water)
  v.box(-10, 0, -10, 10, 2, 10, "#00a8ff", "glass");

  // Cascading waterfall over cliff edge
  for (let dy = 1; dy <= 3; dy++) {
    v.line(-5, dy, -10, 5, dy, 10, "#00a8ff", "glass");
  }
  // White foam at lip
  v.set(0, 2, 0, "#ffffff", "matte");

  // Windmill shaft (stone-and-timber)
  v.cylinder(0, 0, 2, 3, 6, "#ffcc00", "emissive");

  // Windmill roof conical shingled shell
  v.hollowBox(0, 1, 2, 4, 5, 4, "#d4a574", "matte");

  // Four angled sails from front face (z positive)
  const hub = { x: 0, y: 5, z: 1 };
  for (let i = 0; i < 4; i++) {
    const angle = [-30, -15, 15, 30][i];
    const dirX = Math.cos(angle) * 3;
    const dirZ = Math.sin(angle) * 3;
    v.line(hub.x + dirX, hub.y, hub.z,
           hub.x + dirX, hub.y + 5, hub.z + 2,
           "#4a2c0f", "matte");
  }

  // Foliage: stylized tree
  v.sphere(10, 5, -5, 2, "#4caf50", "matte");

  // Shrubs (green foliage)
  v.box(-3, 1, -3, 3, 1, 3, "#8bc34a", "matte");
  v.box(3, 1, -3, 3, 1, 3, "#8bc34a", "matte");

  // Trailing roots along island edges
  for (let x = -10; x <= 10; x++) {
    v.line(x, 0, -10, x, 2, -20, "#4caf50", "matte");
  }
}
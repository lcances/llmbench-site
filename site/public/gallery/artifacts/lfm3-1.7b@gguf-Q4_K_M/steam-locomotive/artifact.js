function build(v) {
  // Gravel ballast bed at y=0 (ground level)
  v.box(-64, 0, -64, 64, 1, 64, "#d3d3d3", "matte");

  // Wooden crossties / sleepers
  v.line(0, 2, -64, 0, 2, 64, "#8b4513", "wood");
  v.line(2, 2, -64, 2, 2, 64, "#8b4513", "wood");

  // Twin parallel steel rails along Z axis
  v.line(0, 0, -64, 0, 0, 64, "metal", "metal");
  v.line(2, 0, -64, 2, 0, 64, "metal", "metal");

  // Dark iron frame with angled front cowcatcher and buffer beam
  v.hollowBox(-5, 1, -20, 5, 1, 20, "#2e1b05", "metal");

  // Boiler: cylindrical black/charcoal iron
  v.cylinder(0, 4, 0, 3, 6, "#1a1a1a", "metal");

  // Brass bands (small metal circles around boiler)
  for (let i = -1; i <= 1; i++) {
    v.line(i, 5, -64, i, 5, 64, "#ffd700", "metal");
  }

  // Steam dome: glowing emissive sphere on top of boiler
  v.sphere(0, 6, 0, 3, "#ffcc00", "emissive");

  // Warm front headlamp (emissive)
  v.set(0, 10, -1, "#ffcc00", "emissive");

  // Smokestack: flared cylinder near the front
  v.cylinder(0, 7, -1, 4, 5, "#c62828", "metal");

  // Steam plume: white and light-gray drifting backward & upward
  v.sphere(0, 8, -2, 3, "#ffffff", "emissive");
  v.sphere(0, 8, -2, 2, "#f0e4d7", "metal");

  // Driving wheels (red spoked)
  v.line(-10, 0, -64, -10, 0, 64, "#ff3333", "metal");
  v.line(1, 0, -64, 1, 0, 64, "#ff3333", "metal");

  // Front bogie wheels (smaller red)
  v.line(1, 0, -64, 1, 0, 64, "#e63946", "metal");

  // Side rods (metal) connecting driving wheel and bogie on both sides
  v.line(-10, 0, -64, -8, 0, 64, "metal", "metal");
  v.line(1, 0, -64, 6, 0, 64, "metal", "metal");

  // Enclosed engineer's cab with glass windows and arched roof
  v.set(2, 11, -5, "#f5e6c8", "glass");
  v.box(1, 10, -3, 4, 1, 7, "#d3d3d3", "matte");

  // Open coal tender heaped with dark textured coal
  v.box(6, 2, -1, 9, 1, 0, "#4a2c0f", "metal");

  // Subtle organic texture variation using Math.random()
  const r = Math.random();
  // Slightly vary headlamp hue (placeholder)
  v.set(0, 10, -1, "#ffcc00", "emissive");
}
function build(v) {
  // Gravel ballast bed at y = 0 (ground)
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      v.set(x, 0, z, "#8b4513", "matte");
    }
  }

  // Wooden crossties / sleepers (small wooden blocks)
  for (let x = -10; x <= 10; x++) {
    for (let z = -10; z <= 10; z++) {
      v.set(x, 1, z, "#a0522d", "matte");
    }
  }

  // Twin parallel steel rails along Z axis at y = 0
  for (let z = -64; z <= 64; z++) {
    v.set(-10, 0, z, "#b87333", "metal");
    v.set(10, 0, z, "#b87333", "metal");
  }

  // Cowcatcher & chassis (dark iron frame)
  v.box(-12, 0, -5, 12, 0, 5, "#2d1b00", "metal");

  // Boiler: black/charcoal iron cylinder
  v.cylinder(0, 18, -10, 3, 12, "#1a1a1a", "metal");

  // Brass bands around the boiler (metal)
  for (let dx = -4; dx <= 4; dx++) {
    let xc = dx;
    if (xc < -64 || xc > 64) continue;
    v.box(xc, 18, -10, xc, 22, -10, "#b8860b", "metal");
  }

  // Steam dome: filled sphere above the boiler
  v.sphere(0, 25, -10, 2, "#ffaa00", "emissive");

  // Smokestack (vertical cylinder near the front)
  v.cylinder(0, 22, 10, 2, 8, "#333", "metal");

  // Plume: white and light‑gray steam drifting backward/upward
  for (let y = 25; y <= 35; y++) {
    for (let dz = -1; dz <= 5; dz++) {
      let zc = -10 + dz;
      if (zc < -64 || zc > 64) continue;
      v.set(0, y, zc, "#ffffff", "emissive");
    }
  }

  // Driving wheels: red spoked at x = -12 and x = 12
  for (let z = -64; z <= 64; z++) {
    v.set(-12, 0, z, "#cc3300", "metal");
    v.set(12, 0, z, "#cc3300", "metal");
  }

  // Side rods connecting the wheels
  v.line(-12, 0, 0, 12, 0, 0, "#b87333", "metal");

  // Cab and tender: enclosed cab with glass windows and arched roof
  v.box(0, 18, -6, 2, 22, -4, "glass", "matte");

  // Coal tender heaps (dark textured coal)
  for (let x = 1; x <= 3; x++) {
    for (let z = -5; z <= 5; z++) {
      v.set(x, 20, z, "#4a2c1a", "matte");
    }
  }

  // Front headlamp: warm emissive
  v.sphere(0, 20, -10, 1, "#ffaa00", "emissive");

  // Additional brass bands (metal) around the boiler
  for (let dx = -3; dx <= 3; dx++) {
    let xc = dx;
    if (xc < -64 || xc > 64) continue;
    v.box(xc, 18, -10, xc, 22, -10, "#b8860b", "metal");
  }
}
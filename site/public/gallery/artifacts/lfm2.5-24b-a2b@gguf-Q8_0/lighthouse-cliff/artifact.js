function build(v) {
  // === Ocean: layered translucent glass blue/teal blocks ===
  v.box(-64, 0, -64, 64, 18, 64, "#5aabb3", "glass");
  v.box(-64, 22, -64, 64, 26, 64, "#1e6a7a", "glass");

  // Sea foam crests - white matte at cliff edges
  const sp = [[0,1,-5],[-2,1,-11],[14,1,8],[-22,2,10],[28,1,-13]];
  for (const [x,y,z] of sp) v.set(x, y, z, "#ffffff", "matte");

  // === Craggy basalt cliff with grass patches ===
  v.box(-15, 0, -10, 9, 5, 20, "#2a2520", "matte");
  v.box(6, 3, -6, 5, 4, 16, "#22202c", "matte");
  v.cylinder(9, 25, -6, 3, 8, "#1f1f1e", "matte");
  v.sphere(-14, 27, 5, 2, "#1a1816", "matte");
  v.sphere(4, 26, -16, 2, "#252320", "matte");

  // Coastal grass on cliff top
  v.set(-7, 5, -8, "#4a8c38", "matte");
  v.set(8, 4, 13, "#4a8c38", "matte");

  // === Striped brick lighthouse tower (red/white horizontal stripes) ===
  const lx = 4, lz = -10, ly0 = 30, ly1 = 46;
  for (let cy = ly0; cy < ly1; cy++) {
    const c = ((cy - ly0) % 2 === 0) ? "#cc3300" : "#eeeeee";
    for (let dx = -3; dx <= 3; dx++) {
      for (let dz = -3; dz <= 3; dz++) {
        if (dx*dx + dz*dz <= 9) v.set(lx + dx, cy, lz + dz, c, "matte");
      }
    }
  }

  // Recessed doorway
  for (let cy = 32; cy < 35; cy++) { v.clear(4, cy, -11); }
  v.clear(3, 33, -11);
  v.clear(5, 33, -11);

  // Small glass windows
  v.set(2, 38, -7, "#66ddff", "glass");
  v.set(6, 39, 4, "#66ddff", "glass");

  // Lantern room: glass housing + dark metal cap + emissive beacon core
  v.box(3, 44, -5, 8, 48, 49, "#88c8dd", "glass");
  v.box(4, 45, -13, 6, 47, 49, "#444444", "metal");
  for (let y = -1; y <= 1; y++) {
    v.set(5, 46 + y, 0, "#ffaa00", "emissive");
  }

  // Keeper's cottage: stone base, pitched roof, warm lit window
  v.box(-16, 1, -15, 10, 6, 9, "#6b4423", "matte");
  v.box(-11, 5, -16, 7, 11, 14, "#7a6030", "matte");
  v.set(-15, 4, -15, "#66ddff", "glass");
  v.set(-14, 4, -16, "#ffd700", "emissive");

  // Jetty: weathered wooden dock extending into the water
  v.box(-24, 1, 0, -5, 2, 20, "#8b5a2b", "wood");
}
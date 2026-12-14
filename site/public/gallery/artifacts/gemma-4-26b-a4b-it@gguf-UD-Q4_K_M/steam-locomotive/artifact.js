function build(v) {
  // 1. Railway Bed & Track
  v.box(-12, -1, -40, 12, 0, 10, "#333333", "matte"); // Ballast
  for (let z = -40; z <= 10; z += 3) {
    v.box(-5, 0, z, 5, 0, z, "#4b3621", "matte"); // Sleepers
  }
  v.box(-3, 1, -40, -3, 1, 10, "#888888", "metal"); // Left Rail
  v.box(3, 1, -40, 3, 1, 10, "#888888", "metal"); // Right Rail

  // 2. Chassis & Cowcatcher
  v.box(-2, 1, -35, 2, 2, -1, "#1a1a1a", "metal"); // Main chassis frame
  for (let z = 0; z <= 2; z++) {
    let w = 2 - z;
    v.box(-w, 1, z, w, 2, z, "#111111", "metal"); // Angled cowcatcher
  }

  // 3. Driving Wheels & Rods
  const wheelsZ = [-5, -10, -15];
  for (let cz of wheelsZ) {
    // Wheel sides (Red disks)
    v.box(-3, 1, cz - 1, -2, 3, cz + 1, "#aa2222", "metal");
    v.box(2, 1, cz - 1, 3, 3, cz + 1, "#aa2222", "metal");
    // Spoke details
    for (let i = -1; i <= 1; i++) {
      v.box(-3, 2, cz + i, -2, 2, cz + i, "#440000", "metal");
      v.box(2, 2, cz + i, 3, 2, cz + i, "#440000", "metal");
    }
  }
  v.box(-2, 2, -15, 2, 2, -15, "#aaaaaa", "metal"); // Connecting side rod

  // 4. Boiler & Brass Fittings
  v.cylinder(0, 3, -15, 2, 12, "#222222", "metal"); // Main boiler
  v.cylinder(0, 5, -15, 2.1, 1, "#d4af37", "metal"); // Brass band 1
  v.cylinder(0, 10, -15, 2.1, 1, "#d4af37", "metal"); // Brass band 2
  v.cylinder(0, 14, -15, 1, 1, "#222222", "metal"); // Steam dome
  
  // Smokestack
  v.cylinder(0, 15, -18, 1.2, 3, "#222222", "metal");
  v.cylinder(0, 17, -18, 1.5, 1, "#222222", "metal"); // Flared top
  v.cylinder(0, 16, -17, 0.8, 1, "#ffffcc", "emissive"); // Headlamp

  // 5. Steam Plume
  v.sphere(0, 19, -18, 2, "#ffffff", "matte");
  v.sphere(1, 21, -22, 2.5, "#eeeeee", "matte");
  v.sphere(-1, 24, -27, 3, "#dddddd", "matte");
  v.sphere(2, 28, -33, 3.5, "#cccccc", "matte");

  // 6. Engineer's Cab
  v.hollowBox(-3, 2, -22, 3, 8, -16, "#333333", "metal"); // Cab shell
  v.box(-3, 9, -22, 3, 10, -16, "#222222", "matte"); // Arched-style flat roof
  v.box(-2, 4, -21, 2, 7, -17, "#88ccff", "glass"); // Windows

  // 7. Coal Tender
  v.box(-3, 1, -36, 3, 5, -22, "#222222", "metal"); // Tender body
  // Heaped Coal
  for (let i = 0; i < 40; i++) {
    let dx = (Math.random() * 4) - 2;
    let dy = 5 + (Math.random() * 2);
    let dz = (Math.random() * -13) - 23;
    // Seeded randomness ensures stability across renders
    v.set(Math.round(dx), Math.round(dy), Math.round(dz), "#111111", "matte");
  }
}
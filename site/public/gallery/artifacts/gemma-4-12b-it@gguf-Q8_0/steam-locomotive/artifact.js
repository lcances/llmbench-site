function build(v) {
  // --- Environment: Railway Bed & Track ---
  // Gravel Ballast
  v.box(-15, 0, -50, 15, 2, 50, "#666666", "matte");
  
  // Wooden Sleepers (Crossties)
  for (let z = -50; z <= 50; z += 6) {
    v.box(-13, 1, z, 13, 2, z + 2, "#4d3319", "matte");
  }

  // Twin Steel Rails
  v.box(-7, 2, -50, -6, 3, 50, "#aaaaaa", "metal");
  v.box(6, 2, -50, 7, 3, 50, "#aaaaaa", "metal");

  // --- Locomotive Chassis & Cowcatcher ---
  // Main Iron Frame
  v.box(-7, 5, -10, 7, 6, 25, "#222222", "metal");
  
  // Cowcatcher (Angled front)
  for (let i = 0; i < 6; i++) {
    v.box(-7, 5 + i, 25 + i, 7, 1, 30, "#1a1a1a", "metal");
  }
  // Front Buffer Beam
  v.box(-6, 7, 28, 6, 2, 30, "#1a1a1a", "metal");

  // --- Boiler and Fittings ---
  // Main Horizontal Boiler Body
  v.box(-5, 8, -5, 5, 11, 25, "#1c1c1c", "metal");
  
  // Brass Bands (Horizontal rings around the boiler)
  for (let z = -3; z <= 23; z += 6) {
    v.hollowBox(-5, 8, z, 5, 12, z + 1, "#d4af37", "metal");
  }

  // Steam Dome
  v.cylinder(0, 19, 10, 2.5, 4, "#d4af37", "metal");
  
  // Smokestack & Flare
  v.cylinder(0, 18, 22, 2.5, 7, "#1c1c1c", "metal");
  v.hollowBox(-2.5, 24, 22, 2.5, 2, 23, "#1c1c1c", "metal");

  // Emissive Headlamp
  v.sphere(0, 12, 28, 1.5, "#ffddaa", "emissive");

  // --- Driving Wheels & Bogie ---
  // Large Spoked Driving Wheels (Simulated with thick rings and centers)
  const driveWheelZ = [3, 12, 21];
  driveWheelZ.forEach(z => {
    // Left wheel
    v.box(-5, 2, z - 3, -3, 8, z + 3, "#8b0000", "matte");
    v.box(-5, 2, z - 3, -5, 8, z + 3, "#8b0000", "matte");
    v.box(-4, 2, z - 3, -2, 8, z + 3, "#8b0000", "matte");
    // Right wheel
    v.box(3, 2, z - 3, 3, 8, z + 3, "#8b0000", "matte");
    v.box(5, 2, z - 3, 5, 8, z + 3, "#8b0000", "matte");
    v.box(4, 2, z - 3, 2, 8, z + 3, "#8b0000", "matte");
    // Hubs
    v.box(-4, 2, z - 3, -3, 8, z + 3, "#333333", "metal");
    v.box(3, 2, z - 3, 2, 8, z + 3, "#333333", "metal");
  });

  // Front Bogie Wheels (Smaller)
  for (let i = 0; i < 3; i++) {
    let bz = 26 - i * 2;
    v.box(-3, 3, bz - 1, -2, 5, bz + 1, "#333333", "metal");
    v.box(2, 3, bz - 1, 3, 5, bz + 1, "#333333", "metal");
  }

  // Side Rods (Connecting driving wheels)
  v.line(-4, 5, 3, -4, 5, 21, "#cccccc", "metal");
  v.line(4, 5, 3, 4, 5, 21, "#cccccc", "metal");

  // --- Engineer's Cab ---
  // Cab Body
  v.box(-6, 13, -12, 6, 12, -2, "#3a3a3a", "matte");
  // Arched Roof
  v.hollowBox(-7, 25, -14, 7, 2, -1, "#3a3a3a", "matte");
  // Glass Windows
  v.hollowBox(-5, 17, -10, 5, 6, -7, "#add8e6", "glass");
  // Cab Door (Detail)
  v.box(-2, 13, -4, 2, 8, -3, "#222222", "matte");

  // --- Coal Tender ---
  // Tender Frame
  v.box(-8, 6, -30, 8, 10, -15, "#3a3a3a", "matte");
  // Tender Wheel
  v.box(-4, 2, -25, -2, 6, -20, "#222222", "metal");
  v.box(2, 2, -25, 2, 6, -20, "#222222", "metal");

  // Coal Texture (Heaped)
  for (let i = 0; i < 150; i++) {
    let tx = Math.floor(Math.random() * 14 - 7);
    let ty = Math.floor(Math.random() * 4);
    let tz = Math.floor(Math.random() * 14 - 8);
    if (ty < 3.5) {
       v.set(tx, 6 + ty, tz, "#111111", "matte");
    }
  }

  // --- Steam Plume ---
  // Drifting back and upward from the smokestack
  for (let i = 0; i < 100; i++) {
    let sx = Math.floor(Math.random() * 6 - 3);
    let sy = Math.floor(18 + Math.random() * 12);
    let sz = Math.floor(22 - (i * 0.6));
    
    if (sz > -10) {
        let intensity = Math.random();
        let color = intensity > 0.7 ? "#ffffff" : (intensity > 0.3 ? "#dddddd" : "#bbbbbb");
        v.set(sx, sy, sz, color, "emissive");
    }
  }
}
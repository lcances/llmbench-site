function build(v) {
  // --- Railway Bed & Track ---
  // Gravel Ballast Bed
  v.box(-20, 0, -64, 20, 1, 64, "#777777", "matte");

  // Wooden Sleepers (Crossties)
  for (let z = -64; z <= 64; z += 6) {
    v.box(-12, 1, z, 12, 1, z + 1, "#5c4033", "matte");
  }

  // Twin Parallel Steel Rails
  // Rail 1 (Left)
  v.box(-9, 2, -64, -8, 1, 64, "#aaaaaa", "metal");
  // Rail 2 (Right)
  v.box(8, 2, -64, 9, 1, 64, "#aaaaaa", "metal");


  // --- Locomotive Chassis & Frame ---
  // Main Iron Frame
  v.box(-10, 3, 5, 10, 1, 40, "#2b2b2b", "metal");

  // Cowcatcher (Front)
  // Angled front: width decreases from z=38 to z=40
  v.box(-8, 3, 38, 8, 1, 38, "#2b2b2b", "metal");
  v.box(-6, 3, 39, 6, 1, 39, "#2b2b2b", "metal");
  v.box(-4, 3, 40, 4, 1, 40, "#2b2b2b", "metal");


  // --- Boiler & Fittings ---
  // Main Boiler Body
  // Using a boxy approach for the main body of the boiler
  v.box(-8, 4, 10, 8, 11, 38, "#1a1a1a", "metal");

  // Brass Bands (Visual accents)
  const bands = [12, 18, 24, 30, 36];
  bands.forEach(z => {
    v.box(-8, 4, z, 8, 11, z + 1, "#d4af37", "metal");
  });

  // Steam Dome
  v.sphere(0, 15, 22, 3, "#1a1a1a", "metal");

  // Headlamp
  v.sphere(0, 17, 40, 2, "#fff5cc", "emissive");


  // --- Smokestack & Steam Plume ---
  // Flared Smokestack
  v.cylinder(0, 10, 38, 3, 6, "#1a1a1a", "metal");
  v.box(-4, 15, 38, 4, 2, 38, "#1a1a1a", "metal");

  // Steam Plume (Drifting backward/upward)
  // Moving towards the camera (front at z=40), plume is at z < 40
  for (let i = 0; i < 12; i++) {
    let cloudZ = 35 - i * 2;
    let cloudX = (Math.random() - 0.5) * 6;
    let cloudY = 15 + Math.random() * 10;
    let cloudRadius = 3 - i * 0.15;
    v.sphere(cloudX, cloudY, cloudZ, Math.max(1, cloudRadius), "#e0e0e0", "emissive");
  }


  // --- Wheels & Driving Rods ---
  // Large Driving Wheels (Red)
  // At z=15 and z=30
  const drivingWheelZs = [15, 30];
  drivingWheelZs.forEach(z => {
    // Rim
    for (let i = 0; i < 360; i += 30) {
       let rad = i * (Math.PI / 180);
       let wx = Math.round(Math.cos(rad) * 6);
       let wy = Math.round(Math.sin(rad) * 6) + 6;
       v.set(wx, wy, z, "#a00000", "metal");
    }
    // Spokes
    for (let i = 0; i < 8; i++) {
      let rad = i * (Math.PI / 4);
      let wx = Math.round(Math.cos(rad) * 6);
      let wy = Math.round(Math.sin(rad) * 6) + 6;
      v.line(0, 6, z, wx, wy, z, "#a00000", "metal");
    }
  });

  // Front Bogie Wheels
  v.cylinder(0, 2, 38, 3, 4, "#a00000", "metal");

  // Side Rods (Metal connections)
  v.line(-8, 6, 15, 8, 6, 15, "#aaaaaa", "metal");
  v.line(-8, 6, 30, 8, 6, 30, "#aaaaaa", "metal");


  // --- Engineer's Cab ---
  // Cab structure
  v.box(-8, 4, 0, 8, 11, 10, "#2b2b2b", "metal");
  // Cab roof (Arched)
  v.box(-9, 14, 0, 9, 2, 11, "#5c4033", "matte");
  // Cab Windows (hollow and glass material)
  v.hollowBox(-7, 6, 2, 7, 11, 8, "#add8e6", "glass");


  // --- Coal Tender ---
  // Tender chassis
  v.box(-10, 3, -30, 10, 6, 0, "#2b2b2b", "metal");
  // Tender bed (Open)
  v.box(-9, 8, -29, 9, 1, -1, "#5c4033", "matte");
  // Heaped coal
  for (let i = 0; i < 40; i++) {
    let cx = -8 + Math.random() * 16;
    let cy = 4 + Math.random() * 5;
    let cz = -28 + Math.random() * 15;
    v.set(Math.round(cx), Math.round(cy), Math.round(cz), "#1a1a1a", "matte");
  }
}
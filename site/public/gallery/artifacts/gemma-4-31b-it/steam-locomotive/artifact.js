function build(v) {
  // --- Railway Bed and Track ---
  const ballastColor = "#666666";
  const sleeperColor = "#4b3621";
  const railColor = "#a0a0a0";

  // Gravel ballast
  v.box(-6, 0, -64, 6, 0, 64, ballastColor, "matte");

  // Wooden sleepers
  for (let z = -64; z <= 64; z += 4) {
    v.box(-5, 0, z, 5, 0, z, sleeperColor, "matte");
  }

  // Steel rails
  v.box(-2, 1, -64, -2, 1, 64, railColor, "metal");
  v.box(2, 1, -64, 2, 1, 64, railColor, "metal");

  // --- Locomotive Chassis & Cowcatcher ---
  const chassisColor = "#1a1a1a";
  const wheelColor = "#8b0000";
  const brassColor = "#d4af37";

  // Main chassis frame
  v.box(-4, 2, -22, 4, 4, 20, chassisColor, "metal");

  // Cowcatcher (angled front)
  for (let dz = 0; dz <= 3; dz++) {
    const width = dz * 1;
    v.box(-width, 2, -25 + dz, width, 3, -25 + dz, chassisColor, "metal");
  }
  v.box(-1, 2, -25, 1, 3, -25, chassisColor, "metal");

  // Front buffer beam
  v.box(-4, 3, -22, 4, 4, -22, chassisColor, "metal");

  // --- Wheels & Rods ---
  // Driving wheels (larger)
  const drivingWheelZs = [-10, 0, 10];
  drivingWheelZs.forEach(z => {
    // Left wheel
    v.sphere(-4, 4, z, 3, wheelColor, "metal");
    // Right wheel
    v.sphere(4, 4, z, 3, wheelColor, "metal");
  });

  // Front bogie wheels (smaller)
  v.sphere(-3, 3, -18, 2, wheelColor, "metal");
  v.sphere(3, 3, -18, 2, wheelColor, "metal");
  v.sphere(-3, 3, -22, 2, wheelColor, "metal");
  v.sphere(3, 3, -22, 2, wheelColor, "metal");

  // Side rods
  v.line(-5, 4, -10, -5, 4, 10, "#777", "metal");
  v.line(5, 4, -10, 5, 4, 10, "#777", "metal");

  // --- Boiler & Brass Fittings ---
  const boilerColor = "#222222";
  // Main boiler body (represented as a box for voxel style)
  v.box(-3, 5, -20, 3, 8, 15, boilerColor, "metal");

  // Brass bands around boiler
  v.box(-3, 5, -15, 3, 8, -14, brassColor, "metal");
  v.box(-3, 5, -5, 3, 8, -4, brassColor, "metal");
  v.box(-3, 5, 5, 3, 8, 6, brassColor, "metal");

  // Steam dome
  v.cylinder(0, 9, 0, 2, 3, boilerColor, "metal");
  v.sphere(0, 12, 0, 2, boilerColor, "metal");

  // Front headlamp
  v.box(-1, 9, -21, 1, 10, -21, "#ffeeaa", "emissive");

  // --- Smokestack & Steam ---
  // Stack base
  v.cylinder(0, 9, -18, 2, 5, boilerColor, "metal");
  // Stack flare (top)
  v.cylinder(0, 14, -18, 3, 1, boilerColor, "metal");

  // Steam plume
  const steamColors = ["#ffffff", "#f0f0f0", "#e0e0e0"];
  for (let i = 0; i < 20; i++) {
    const offsetZ = i * 1.5;
    const offsetY = 14 + (i * 0.6);
    const radius = 1 + Math.random() * 3;
    const color = steamColors[Math.floor(Math.random() * steamColors.length)];
    v.sphere(Math.random() * 2 - 1, offsetY, -18 + offsetZ, radius, color, "matte");
  }

  // --- Cab ---
  const cabColor = "#333333";
  // Cab walls
  v.box(-4, 5, 15, 4, 12, 20, cabColor, "metal");
  // Windows
  v.box(-4, 8, 16, -3, 10, 16, "#add8e6", "glass");
  v.box(3, 8, 16, 4, 10, 16, "#add8e6", "glass");
  // Arched roof
  v.box(-4, 12, 15, 4, 13, 20, cabColor, "metal");
  v.box(-3, 13, 15, 3, 14, 20, cabColor, "metal");

  // --- Coal Tender ---
  const tenderColor = "#1a1a1a";
  const coalColor = "#111111";

  // Tender base
  v.box(-4, 3, 22, 4, 6, 38, tenderColor, "metal");
  // Tender walls
  v.box(-4, 6, 22, 4, 8, 38, tenderColor, "metal");

  // Coal heap (irregular top)
  v.box(-3, 7, 23, 3, 9, 37, coalColor, "matte");
  for (let cz = 23; cz <= 37; cz++) {
    for (let cx = -3; cx <= 3; cx++) {
      const height = 9 + Math.floor(Math.random() * 3);
      for (let cy = 9; cy < height; cy++) {
        v.set(cx, cy, cz, coalColor, "matte");
      }
    }
  }
}
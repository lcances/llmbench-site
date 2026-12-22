function build(v) {
  // Railway bed & track
  v.box(-5, 0, -30, 5, 0, 30, "#666666", "matte"); // Gravel ballast bed at y=0
  for (let z = -30; z <= 30; z += 2) {
    v.box(-2, 1, z, 2, 1, z, "#8b4513", "matte"); // Wooden crossties every 2 units
  }
  v.box(-2, 1, -30, 2, 1, 30, "#666666", "metal"); // Steel rails (left and right)
  
  // Cowcatcher & chassis (front)
  v.box(-4, 0, -25, 4, 2, -25, "#222222", "metal"); // Front buffer beam
  v.box(-3, 0, -25, 3, 2, -24, "#222222", "metal"); // Cowcatcher
  
  // Boiler & fittings
  // Boiler body (cylindrical)
  for (let y = 4; y <= 24; y++) {
    for (let x = -5; x <= 5; x++) {
      for (let z = -25; z <= -15; z++) {
        if (x * x + (z + 20) * (z + 20) <= 25) {
          v.set(x, y, z, "#111111", "metal"); // Black iron
        }
      }
    }
  }
  // Brass bands (3 horizontal bands)
  for (let bandY of [10, 14, 18]) {
    for (let x = -5; x <= 5; x++) {
      for (let z = -25; z <= -15; z++) {
        if (x * x + (z + 20) * (z + 20) <= 25) {
          v.set(x, bandY, z, "#cccc00", "metal"); // Brass
        }
      }
    }
  }
  // Steam dome (hemisphere on top of boiler)
  for (let y = 24; y <= 26; y++) {
    const yOffset = y - 24;
    for (let x = -2; x <= 2; x++) {
      for (let z = -2; z <= 2; z++) {
        if (x * x + yOffset * yOffset + (z + 20) * (z + 20) <= 4) {
          v.set(x, y, z, "#111111", "matte");
        }
      }
    }
  }
  // Headlamp (emissive warm light)
  v.set(0, 24, -25, "#ffff99", "emissive"); // Warm yellow headlamp
  
  // Smokestack & steam plume
  // Smokestack (flared)
  v.box(-1, 12, -25, 1, 13, -22, "#222222", "metal"); // Base
  v.box(0, 13, -25, 0, 14, -22, "#222222", "metal"); // Middle
  v.box(0, 14, -25, 0, 15, -22, "#222222", "metal"); // Top
  v.set(0, 15, -24, "#f5e6c8", "emissive"); // Steam plume (light gray)
  
  // Driving wheels & rods
  // Left driving wheel (red spoked)
  for (let x = -6; x <= -2; x++) {
    for (let y = 8; y <= 14; y++) {
      if ((x + 4) * (x + 4) + (y - 11) * (y - 11) <= 4) {
        v.set(x, y, 0, "#ff0000", "matte");
      }
    }
  }
  // Right driving wheel (red spoked)
  for (let x = 2; x <= 6; x++) {
    for (let y = 8; y <= 14; y++) {
      if ((x - 4) * (x - 4) + (y - 11) * (y - 11) <= 4) {
        v.set(x, y, 0, "#ff0000", "matte");
      }
    }
  }
  // Front bogie wheels (small)
  v.box(-3, 6, 0, -1, 7, 0, "#ff0000", "matte"); // Left bogie wheel
  v.box(1, 6, 0, 3, 7, 0, "#ff0000", "matte"); // Right bogie wheel
  // Side rods (metal)
  v.line(-4, 10, 0, 0, 10, 0, "#666666", "metal"); // Left rod
  v.line(0, 10, 0, 4, 10, 0, "#666666", "metal"); // Right rod
  
  // Cab & tender
  // Cab (enclosed engineer's cab)
  v.box(-2, 10, 5, 2, 13, 8, "#111111", "matte"); // Cab body
  // Cab windows (glass)
  for (let y = 10; y <= 12; y++) {
    for (let z = 6; z <= 7; z++) {
      v.set(-2, y, z, "#f5e6c8", "glass"); // Left side window
      v.set(2, y, z, "#f5e6c8", "glass");   // Right side window
    }
  }
  // Arched roof (simplified)
  for (let z = 5; z <= 8; z++) {
    v.set(-2, 13, z, "#111111", "matte"); // Roof top
    v.set(2, 13, z, "#111111", "matte");
  }
  // Tender (coal heaped)
  v.box(-3, 8, 9, 3, 16, 14, "#111111", "matte"); // Tender body
  for (let y = 13; y <= 16; y++) {
    for (let x = -3; x <= 3; x++) {
      for (let z = 9; z <= 14; z++) {
        v.set(x, y, z, "#111111", "matte"); // Coal heap
      }
    }
  }
}
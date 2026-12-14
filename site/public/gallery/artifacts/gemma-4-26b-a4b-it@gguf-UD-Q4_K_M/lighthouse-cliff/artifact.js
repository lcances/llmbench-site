function build(v) {
  // 1. Ocean & Waves
  // Base water layers
  v.box(-64, 0, -64, 64, 1, 64, "#0077be", "glass");
  v.box(-64, 1, -64, 64, 2, 64, "#0088cc", "glass");

  // Sea foam cresting against the rocks
  for (let i = 0; i < 500; i++) {
    let x = (Math.random() - 0.5) * 50;
    let z = (Math.random() - 0.5) * 50;
    let dist = Math.sqrt(x * x + z * z);
    // Place foam near the cliff edge
    if (dist > 15 && dist < 25) {
      v.set(Math.floor(x), 2, Math.floor(z), "#ffffff", "matte");
    }
  }

  // 2. Rocky Cliff
  // Solid base for the cliff
  v.box(-25, 0, -25, 25, 10, 25, "#222222", "matte");
  
  // Add craggy details and vegetation
  for (let i = 0; i < 200; i++) {
    let x = (Math.random() - 0.5) * 35;
    let z = (Math.random() - 0.5) * 35;
    let y = 5 + Math.random() * 18;
    let rad = 4 + Math.random() * 7;
    
    // Determine if it's grass (higher up) or rock
    let color = y > 18 ? "#33aa33" : (Math.random() > 0.3 ? "#333333" : "#444444");
    v.sphere(x, y, z, rad, color, "matte");
  }

  // 3. Striped Lighthouse Tower
  const lhX = 0, lhZ = 0, lhYStart = 22;
  const lhRadius = 6;
  const lhHeight = 50;

  for (let i = 0; i < lhHeight; i++) {
    let y = lhYStart + i;
    // Alternating red and off-white stripes
    let color = (Math.floor(i / 6) % 2 === 0) ? "#cc3322" : "#f5e6c8";
    v.cylinder(lhX, y, lhZ, lhRadius, 1, color, "matte");

    // Small glass windows
    if (i % 8 === 0 && i > 5 && i < lhHeight - 10) {
      v.box(lhX + lhRadius - 1, y, lhZ - 1, lhX + lhRadius, y + 1, lhZ + 1, "#aaddee", "glass");
      v.box(lhX - lhRadius, y, lhZ - 1, lhX - lhRadius + 1, y + 1, lhZ + 1, "#aaddee", "glass");
      v.box(lhX - 1, y, lhZ + lhRadius - 1, lhX + 1, y + 1, lhZ + lhRadius, "#aaddee", "glass");
      v.box(lhX - 1, y, lhZ - lhRadius, lhX + 1, y + 1, lhZ - lhRadius + 1, "#aaddee", "glass");
    }
  }

  // Observation Gallery (Railing & Platform)
  v.cylinder(lhX, lhYStart + lhHeight, lhZ, lhRadius + 2, 1, "#333333", "metal");
  v.hollowBox(lhX - lhRadius - 2, lhYStart + lhHeight + 1, lhZ - lhRadius - 2, lhX + lhRadius + 2, lhYStart + lhHeight + 1, lhZ + lhRadius + 2, "#333333", "metal");

  // Lantern Room & Beacon
  const lanternY = lhYStart + lhHeight + 1;
  v.hollowBox(lhX - 4, lanternY, lhZ - 4, lhX + 4, lanternY + 6, lhZ + 4, "#aaddee", "glass");
  v.box(lhX - 5, lanternY + 6, lhZ - 5, lhX + 5, lanternY + 7, lhZ + 5, "#222222", "metal"); // Cap
  v.sphere(lhX, lanternY + 3, lhZ, 2, "#ffcc00", "emissive"); // Beacon core

  // 4. Keeper's Cottage
  const cotX = 15, cotZ = 15, cotY = 18;
  v.box(cotX, cotY, cotZ, cotX + 8, cotY + 6, cotZ + 8, "#777777", "matte"); // Stone walls
  v.set(cotX + 4, cotY + 3, cotZ + 1, "#ffffaa", "emissive"); // Lit window
  
  // Pitched Roof
  for (let r = 0; r < 5; r++) {
    v.box(cotX + r, cotY + 6 + r, cotZ + r, cotX + 8 - r, cotY + 6 + r, cotZ + 8 - r, "#8b4513", "matte");
  }

  // 5. Weathered Wooden Jetty
  v.box(8, 0, 5, 10, 1, 25, "#5d4037", "matte"); // Main beam
  for (let j = 0; j < 25; j += 4) {
    v.box(7, 0, 5 + j, 11, 1, 5 + j, "#4d3027", "matte"); // Cross beams
  }
}
function build(v) {
  // Colors & Materials
  const colors = {
    snow: "#ffffff",
    timber: "#4a3728",
    cream: "#f5e6c8",
    roof: "#2f2f2f",
    stone: "#7a7a7a",
    pine: "#1b3022",
    smoke: "#dcdcdc",
    window: "#ffdb58",
    firewood: "#8b4513"
  };

  // 1. Snowy Terrain
  // Base ground
  v.box(-20, -1, -20, 20, 0, 20, colors.snow);
  // Uneven snow mounds
  for (let i = 0; i < 15; i++) {
    let rx = Math.floor(Math.random() * 36) - 18;
    let rz = Math.floor(Math.random() * 36) - 18;
    let ry = Math.floor(Math.random() * 2);
    v.box(rx, ry, rz, rx + 1, ry + 1, rz + 1, colors.snow);
  }

  // 2. Stone Foundation & Steps
  // Foundation for the chalet
  v.box(-10, 0, -10, 10, 3, 10, colors.stone);
  // Front steps (+z is front)
  v.box(-4, 3, 9, 4, 4, 10, colors.timber);
  v.box(-5, 4, 8, 5, 5, 9, colors.timber);
  v.box(-6, 5, 7, 6, 6, 8, colors.timber);
  
  // Firewood stack beside entrance
  v.box(-7, 5, 7, -6, 8, 8, colors.firewood);
  v.box(-7, 6, 7, -6, 9, 8, colors.firewood);

  // 3. Chalet Structure
  // First floor walls (Cream)
  v.hollowBox(-9, 3, -9, 9, 9, 9, colors.cream);
  // Timber framing (Verticals)
  for (let x of [-9, -7, -5, -3, -1, 1, 3, 5, 7, 9]) {
    v.box(x, 3, -9, x + 1, 9, 9, colors.timber);
  }
  for (let z of [-9, -7, -5, -3, -1, 1, 3, 5, 7, 9]) {
    v.box(-9, 3, z, 9, 9, z + 1, colors.timber);
  }

  // Second floor walls
  v.hollowBox(-9, 10, -9, 9, 16, 9, colors.cream);
  // Second floor timber framing
  for (let x of [-9, -7, -5, -3, -1, 1, 3, 5, 7, 9]) {
    v.box(x, 10, -9, x + 1, 16, 9, colors.timber);
  }
  for (let z of [-9, -7, -5, -3, -1, 1, 3, 5, 7, 9]) {
    v.box(-9, 10, z, 9, 16, z + 1, colors.timber);
  }

  // Balcony (Front facade)
  v.hollowBox(-9, 13, -9, 9, 15, -7, colors.timber); // Base of balcony
  for (let x = -9; x <= 9; x += 2) { // Railing posts
    v.box(x, 14, -7, x + 1, 16, -6, colors.timber);
  }
  v.box(-9, 15, -7, 9, 16, -6, colors.timber); // Railing top

  // Windows & Door
  // Door (+z)
  for (let y = 4; y < 9; y++) {
    for (let x = -2; x <= 2; x++) {
      v.clear(x, y, 9);
    }
  }
  // First floor windows
  for (let z of [-7, -5, 5, 7]) {
    for (let x of [-5, 5]) {
      v.box(x, 5, z, x + 1, 8, z + 1, colors.window, "emissive");
    }
  }
  // Second floor windows
  for (let z of [-7, -5, 5, 7]) {
    for (let x of [-5, 0, 5]) {
      v.box(x, 11, z, x + 1, 14, z + 1, colors.window, "emissive");
    }
  }

  // 4. Steep Roof Structure
  // Building the A-frame slope by stacking offset boxes
  const roofBase = 10;
  const roofPeak = 24;
  for (let y = 16; y <= roofPeak; y++) {
    let currentWidth = Math.floor(19 - (y - 16) * 2);
    if (currentWidth <= 0) currentWidth = 1;
    let xStart = Math.floor(-currentWidth / 2);
    let xEnd = Math.floor(currentWidth / 2);
    v.box(xStart, y, -roofBase, xEnd, y + 1, roofBase, colors.roof);
  }

  // Snow on roof
  for (let y = 16; y <= roofPeak; y++) {
    let currentWidth = Math.floor(19 - (y - 16) * 2);
    if (currentWidth <= 0) currentWidth = 1;
    let xStart = Math.floor(-currentWidth / 2);
    let xEnd = Math.floor(currentWidth / 2);
    // Snow only on top-facing parts
    v.box(xStart, y + 1, -roofBase, xEnd, y + 2, roofBase, colors.snow);
  }

  // Icicles (Simplified)
  for (let x = -10; x <= 10; x += 2) {
    v.line(x, 16, -10, x, 15, -10, colors.snow);
    v.line(x, 16, -10, x, 15, 10, colors.snow);
  }

  // 5. Chimney & Smoke
  // Stone chimney
  v.box(-6, 8, -4, -4, 22, -3, colors.stone);
  v.box(-6, 15, -4, -4, 22, -3, colors.stone); // Connect to roof
  
  // Smoke trail
  for (let h = 0; h < 8; h++) {
    let sx = -5 + Math.sin(h * 0.5) * 2;
    let sy = 22 + h;
    let sz = -4 + Math.cos(h * 0.5) * 2;
    v.sphere(Math.floor(sx), sy, Math.floor(sz), 1 + (h * 0.2), colors.smoke);
  }

  // 6. Snow-dusted Pines
  const treePositions = [
    [12, 12], [-12, 12], [12, -12], [-12, -12],
    [8, 15], [-8, 15], [15, 0], [-15, 0]
  ];

  treePositions.forEach(pos => {
    const [tx, tz] = pos;
    // Trunk
    v.cylinder(tx, 0, tz, 1, 7, colors.timber);
    // Foliage layers
    for (let fy = 4; fy < 9; fy++) {
      let r = 3 - (fy - 4) * 0.3;
      v.box(tx - Math.floor(r), fy, tz - Math.floor(r), tx + Math.floor(r), fy + 1, tz + Math.floor(r), colors.pine);
      // Snow dust on foliage
      if (Math.random() > 0.6) {
        v.box(tx - Math.floor(r), fy, tz - Math.floor(r), tx + Math.floor(r), fy + 1, tz + Math.floor(r), colors.snow);
      }
    }
  });
}
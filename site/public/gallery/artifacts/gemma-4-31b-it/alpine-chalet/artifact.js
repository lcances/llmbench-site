function build(v) {
  const COLORS = {
    snow: "#FFFFFF",
    snowShadow: "#F0F8FF",
    timberDark: "#4D3319",
    timberMid: "#5C4033",
    wallCream: "#F5E6C8",
    stoneSlate: "#708090",
    stoneGrey: "#808080",
    roofShingle: "#2F2F2F",
    windowWarm: "#FFD700",
    pineGreen: "#1B3022",
    smoke: "#D3D3D3",
  };

  // --- 1. Terrain & Foundation ---
  // Ground snow patch
  v.box(-32, -1, -32, 32, 0, 32, COLORS.snow);
  // Subtle snow drifts
  for (let i = 0; i < 100; i++) {
    v.set(
      Math.floor(Math.random() * 64 - 32),
      0,
      Math.floor(Math.random() * 64 - 32),
      COLORS.snowShadow
    );
  }

  // Stone foundation (stepped)
  v.box(-12, 0, -12, 12, 2, 12, COLORS.stoneSlate);
  v.box(-10, 1, -10, 10, 3, 10, COLORS.stoneGrey);

  // Front steps
  v.box(-3, 1, 10, 3, 1, 12, COLORS.timberMid);
  v.box(-3, 2, 11, 3, 2, 13, COLORS.timberMid);

  // Firewood stack
  v.box(11, 1, 8, 13, 4, 10, COLORS.timberDark);
  for (let y = 1; y <= 4; y++) {
    for (let z = 8; z <= 10; z++) {
      if (Math.random() > 0.5) v.set(11, y, z, COLORS.timberMid);
      if (Math.random() > 0.5) v.set(13, y, z, COLORS.timberMid);
    }
  }

  // --- 2. The Chalet Body ---
  // First Floor Walls
  v.hollowBox(-10, 3, -10, 10, 9, 10, COLORS.wallCream);
  
  // Timber framing (First Floor)
  v.box(-10, 3, -10, -10, 9, -10, COLORS.timberDark); // Corner BL
  v.box(10, 3, -10, 10, 9, -10, COLORS.timberDark);   // Corner BR
  v.box(-10, 3, 10, -10, 9, 10, COLORS.timberDark);   // Corner FL
  v.box(10, 3, 10, 10, 9, 10, COLORS.timberDark);    // Corner FR
  v.box(-10, 3, -10, 10, 3, 10, COLORS.timberDark);   // Floor beam
  v.box(-10, 9, -10, 10, 9, 10, COLORS.timberDark);   // Ceiling beam

  // Second Floor Walls
  v.hollowBox(-10, 9, -10, 10, 15, 10, COLORS.wallCream);
  
  // Timber framing (Second Floor)
  v.box(-10, 9, -10, -10, 15, -10, COLORS.timberDark);
  v.box(10, 9, -10, 10, 15, -10, COLORS.timberDark);
  v.box(-10, 9, 10, -10, 15, 10, COLORS.timberDark);
  v.box(10, 9, 10, 10, 15, 10, COLORS.timberDark);
  v.box(-10, 15, -10, 10, 15, 10, COLORS.timberDark);

  // Doorway
  v.clear(0, 3, 10);
  v.clear(0, 4, 10);
  v.clear(0, 5, 10);
  v.clear(0, 6, 10);
  v.set(0, 3, 9, COLORS.windowWarm, "emissive");
  v.set(0, 4, 9, COLORS.windowWarm, "emissive");
  v.set(0, 5, 9, COLORS.windowWarm, "emissive");
  v.set(0, 6, 9, COLORS.windowWarm, "emissive");

  // Windows
  const winX = [-6, 6];
  const winZ = [-10, 10];
  const winY = [4, 11];
  winY.forEach(y => {
    winX.forEach(x => {
      winZ.forEach(z => {
        v.clear(x, y, z);
        v.clear(x, y + 1, z);
        v.set(x, y, z, COLORS.windowWarm, "emissive");
        v.set(x, y + 1, z, COLORS.windowWarm, "emissive");
        // Window frames
        v.set(x - 1, y, z, COLORS.timberDark);
        v.set(x + 1, y, z, COLORS.timberDark);
        v.set(x, y - 1, z, COLORS.timberDark);
        v.set(x, y + 2, z, COLORS.timberDark);
      });
    });
  });

  // Balcony (Front side +z)
  v.box(-6, 9, 10, 6, 9, 13, COLORS.timberDark); // Floor
  v.box(-6, 10, 13, 6, 10, 13, COLORS.timberDark); // Rail top
  v.box(-6, 10, 10, -6, 10, 10, COLORS.timberDark); // Rail post L
  v.box(6, 10, 10, 6, 10, 10, COLORS.timberDark);   // Rail post R
  v.box(-6, 10, 11.5, -6, 10, 11.5, COLORS.timberDark);
  v.box(6, 10, 11.5, 6, 10, 11.5, COLORS.timberDark);

  // --- 3. Steep Snowy Roof ---
  const roofPeak = 22;
  const roofBottom = 15;
  const roofWidth = 14; // Overhang
  
  for (let y = roofBottom; y <= roofPeak; y++) {
    let dz = roofPeak - y;
    // Roofing shingles (X-axis ridge)
    v.box(-roofWidth, y, -dz - 2, roofWidth, y, dz + 2, COLORS.roofShingle);
    
    // Snow blanket on top
    if (y > roofBottom) {
      let snowDz = (roofPeak - (y - 1));
      v.box(-roofWidth, y, -snowDz - 2, roofWidth, y, snowDz + 2, COLORS.snow);
    }
  }
  
  // Eave over-hang snow and icicles
  for (let x = -roofWidth; x <= roofWidth; x++) {
    v.set(x, roofBottom, 18, COLORS.snow); // simplified eave
    v.set(x, roofBottom, -18, COLORS.snow);
    if (x % 4 === 0) {
      v.set(x, roofBottom - 1, 18, COLORS.snow);
      v.set(x, roofBottom - 2, 18, COLORS.snow);
      v.set(x, roofBottom - 1, -18, COLORS.snow);
      v.set(x, roofBottom - 2, -18, COLORS.snow);
    }
  }

  // --- 4. Chimney & Smoke ---
  const chimX = 6, chimZ = -6;
  v.box(chimX - 1, 0, chimZ - 1, chimX + 1, roofPeak + 2, chimZ + 1, COLORS.stoneGrey);
  v.box(chimX - 1, roofPeak + 2, chimZ - 1, chimX + 1, roofPeak + 2, chimZ + 1, COLORS.stoneSlate);
  
  // Smoke trail
  for (let i = 0; i < 12; i++) {
    let offset = Math.sin(i * 0.6) * 2;
    v.sphere(chimX + offset, roofPeak + 3 + i, chimZ + Math.cos(i * 0.6) * 2, 1, COLORS.smoke);
  }

  // --- 5. Snow-dusted Pines ---
  const treePos = [
    [-20, -20], [20, -20], [-22, 22], [22, 22]
  ];

  treePos.forEach(([tx, tz]) => {
    // Trunk
    v.cylinder(tx, 0, tz, 1, 6, COLORS.timberMid);
    
    // Foliage layers
    for (let level = 0; level < 3; level++) {
      let layerY = 5 + level * 4;
      let layerR = 6 - level * 2;
      for (let ly = 0; ly < 4; ly++) {
        v.cylinder(tx, layerY + ly, tz, layerR, 1, COLORS.pineGreen);
      }
      // Snow dusting on branches
      for (let s = 0; s < 8; s++) {
        let sx = tx + Math.floor(Math.random() * layerR * 2 - layerR);
        let sz = tz + Math.floor(Math.random() * layerR * 2 - layerR);
        v.set(sx, layerY + 3, sz, COLORS.snow);
      }
    }
  });
}
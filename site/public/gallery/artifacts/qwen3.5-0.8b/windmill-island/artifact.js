function build(v) {
  // Floating island - terraced terrain with grass at top, rocky bottom
  // Using stone and grass materials for realistic topography
  const groundScale = Math.floor(v.scale * 0.1) * 64;
  
  for (let x = -64; x <= 64; x += 16) {
    for (let y = 0; y <= 128; y += 8) {
      // Grass at top (y=0)
      if ((x >= -32 && x <= 32) && (y <= 0)) continue;
      if ((x >= -64 && x <= 64) && (y > 0)) continue; // Skip ground area
      
      // Rock bottom (negative y)
      if ((x >= -64 && x <= 64) && (y < 0)) continue;
      
      // Island texture - stone at base
      if (y <= 0) {
        let isDarkRock = Math.random() > 0.05;
        buildBox(v, x, y, -2, 2, -5, isDarkRock, 'stone', 'matte');
      } else {
        let isLightRock = Math.random() > 0.07;
        buildBox(v, x, y, -3, 3, -6, isLightRock, 'stone', 'matte');
      }
      
      // Grass (y negative/edge height)
      if ((x >= -32 && x <= 32) && (y < -1)) {
        let color = 'green';
        if (Math.random() > 0.9) color = '#2e8047';
        buildBox(v, x, y, -1, 1, -5, color, 'grass', 'matte');
      }
      // Vines at island edge (around x = -64 to -64)
      if (x === -64 && Math.random() > 0.8) buildLine(v, -1, -64, 0, -1, 1, '#6b8e43', 'lime');
      if (x === 0 && Math.random() > 0.8) buildLine(v, -1, 0, 0, -1, 1, '#6b8e43', 'lime');
      if (x === 32 && Math.random() > 0.8) buildLine(v, 1, 32, 32, -1, -1, '#6b8e43', 'lime');
    }
  }
  
  // Windmill tower
  for (let x = 20; x <= 60; x += 5) {
    buildBox(v, x, 15, 0, 20, -8, 'wicker', 'metal');
  }
  
  // Windmill tower
  for (let x = 0; x <= 15; x += 4) {
    buildBox(v, x, 10, 15, 20, 15, 'brick', 'wet');
  }
  
  // Windmill tower
  for (let x = -8; x <= 8; x += 5) {
    buildBox(v, x, 8, 8, 16, 16, 'brick', 'wet');
  }
  
  // Windmill entrance - cobblestone path
  buildBox(v, -62, -20, 2, 20, 0, 'brick', 'wet');
  
  // Windmill entrance - wood
  buildBox(v, -54, -50, 6, 70, 5, 'wood', 'wet');
  
  // Windmill entrance - archway
  buildBox(v, -54, -29, 6, 110, 3, 'stone', 'wet');
  
  // Windmill entrance - doorway
  buildBox(v, -54, -28, 7, 10, 3, 'stone', 'emissive');
  
  // Windmill entry - archway
  buildBox(v, -62, -27, 6, 80, 2, 'stone', 'emissive');
  
  // Windmill tower (bottom)
  for (let x = -64; x <= -4; x += 3) {
    buildBox(v, x, -35, 10, 25, 0, 'stone', 'emissive');
  }
  
  // Windmill tower (top)
  for (let x = -40; x <= 0; x += 5) {
    buildBox(v, x, -600, 600, 800, 50, 'wood', 'emissive');
  }
  
  // Sails (four angled)
  // All on front face (y = 0)
  for (let i = 0; i < 4; i++) {
    buildLine(v, 15, 0, -80, -160, 0, 'canvas', 'paint-sticky');
    buildLine(v, -80, 0, -350, -400, 0, 'canvas', 'paint-sticky');
    buildLine(v, -160, 0, -280, -450, 0, 'canvas', 'paint-sticky');
    buildLine(v, 0, -160, -300, -400, 0, 'canvas', 'paint-sticky');
  }
  
  // Wicker elements (12 total - 8 sails, 4 pillars, 2 top)
  // 4 sails - already built above
  // 4 pillars - around base of windmill
  buildLine(v, 40, 150, 70, 150, 20, 'wicker', 'metal');
  buildLine(v, -40, 20, 70, 150, -20, 'wicker', 'metal');
  
  // Top of sails - canvas
  buildBox(v, 45, 0, 350, 50, 20, 'canvas', 'paint-sticky');
  buildBox(v, -45, 0, 350, 50, 20, 'canvas', 'paint-sticky');
  
  // 4 top pillars
  for (let i = 0; i < 4; i++) {
    buildBox(v, 45 - i, 160, 0, 180, 10, 'wicker', 'metal');
  }
  
  // Waterfall setup
  // Spring (bottom of island, y ~ -20)
  for (let x = -10; x <= 10; x += 3) {
    buildBox(v, x, -20, 0, 6, 1, 'stone', 'emissive');
  }
  
  // Waterfall spring
  buildBox(v, -15, -5, 10, 15, 5, 'stone', 'emissive');
  
  // Spring to waterfall
  for (let y = -15; y <= -10; y += 6) {
    buildBox(v, -10, y, 1, 15, 5, 'stone', 'emissive');
  }
  
  // Waterfall
  for (let y = -15; y <= -10; y += 5) {
    buildBox(v, -10, y, -2, 10, 3, 'canvas', 'emissive');
  }
  
  // Waterfall lip (white foam edges)
  for (let y = -15; y <= -10; y += 2) {
    // Create foam edges
    buildBox(v, -10, y, 2, 10, 0, 'paint-sticky', 'brick');
    buildBox(v, -10, y, 2, 10, 3, 'brick');
  }
  
  // Waterfall pool
  buildBox(v, -10, -10, -2, 10, 0, 'emissive', 'green');
  
  // Island bottom (rocky cliff)
  for (let y = -25; y <= -15; y += 2) {
    buildBox(v, -20, y, -10, 10, 0, 'rock', 'wet');
  }
  
  // Rock on cliff (bottom 20y)
  for (let y = -25; y <= -20; y += 3) {
    buildBox(v, -20, y, -10, 10, 0, 'rock', 'wet');
  }
  
  // Cliff top vegetation
  for (let y = -15; y <= -5; y += 5) {
    buildBox(v, -20, y, -10, 10, 0, 'foliage', 'emissive');
  }
  
  // Vines on cliff edge
  for (let y = -10; y <= -5; y += 2) {
    buildLine(v, -20, y, -12, -20, 10, 'green', 'lime');
  }
  
  // Rocks on cliff (above water)
  for (let y = -15; y <= -10; y += 2) {
    buildBox(v, -20, y, -12, 10, 0, 'rock', 'wet');
  }
  
  // Vines on rocks
  for (let y = -15; y <= -10; y += 2) {
    buildLine(v, -20, y, -12, -20, 10, 'green', 'lime');
  }
  
  // Island top (grass)
  for (let y = -5; y <= 0; y += 3) {
    buildBox(v, -10, y, -5, 5, 0, 'grass', 'emissive');
  }
  
  // Vines on top of island
  for (let y = -5; y <= 0; y += 2) {
    buildLine(v, -10, y, -12, -20, 10, 'green', 'lime');
  }
  
  // Cliff base
  for (let y = -22; y <= -18; y += 4) {
    buildBox(v, -20, y, -20, 18, 0, 'rock', 'wet');
  }
  
  // Cliff top
  for (let y = -15; y <= -12; y += 2) {
    buildBox(v, -20, y, -20, 12, 0, 'grass', 'emissive');
  }
  
  // Cliff base
  for (let y = -15; y <= -8; y += 3) {
    buildBox(v, -20, y, -20, 8, 0, 'rock', 'wet');
  }
  
  // Cliff to water
  for (let y = -10; y <= -5; y += 2) {
    buildBox(v, -20, y, -20, 10, 0, 'stone', 'emissive');
  }
}
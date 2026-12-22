function build(v) {
  const seed = Math.random();
  
  // Ocean - layered translucent glass water at y=0 (3 layers)
  v.box(-32, 0, -32, 32, 0, 3, '#a0c4e8', 'glass');
  v.box(-32, 1, -32, 32, 1, 3, '#5abc8c', 'glass');
  v.box(-32, 2, -32, 32, 2, 3, '#17a878', 'glass');
  v.box(-32, 3, -32, 32, 3, 3, '#1e5a8a', 'glass');
  v.box(-40, 3, -40, 40, 3, 32, '#4da8cc', 'glass');
  
  // White sea foam crests on the water surface
  for (let i = 0; i < 60; i++) {
    v.set(Math.random() * 64 - 32, 0, Math.random() * 64 - 32, '#ffffff', 'glass');
  }
  
  // Rocky cliff - craggy stone base (y=0 to 15)
  v.box(-40, 0, -40, 40, 0, 15, '#6b4c3b', 'matte');
  v.cylinder(-35, 0, 35, 3, 20, '#7a6b3c', 'matte');   // rock spike
  v.cylinder(0, 0, 0, 4, 18, '#5c4a2o', 'matte');       // main outcropping
  v.box(-30, 0, -28, 28, 5, 12, '#5a3d2a', 'matte');    // rocky nook
  
  // Cliff grass on top of the cliff
  v.box(-38, 12, -38, 38, 12, 14, '#4a7c3f', 'grass');
  v.box(-36, 13, -36, 36, 13, 14, '#4aa87c', 'grass');
  
  // Lighthouse tower body
  v.cylinder(-28, 14, -20, 6, 40, '#8b4513', 'stone');
  
  // Red/white horizontal stripes (multiple bands)
  for (let i = 0; i < 9; i++) {
    const y = 14 + i * 2;
    const stripeColor = i % 2 === 0 ? '#ff4444' : '#ffffff';
    v.box(-22, y, -10, 10, y, 14, stripeColor, 'stone');
  }
  for (let i = 4; i < 9; i++) {
    const y = 35 + (i - 4) * 2;
    const stripeColor = i % 2 === 0 ? '#ff4444' : '#ffffff';
    v.box(-22, y, -10, 10, y, 14, stripeColor, 'stone');
  }
  
  // Top section of the tower
  v.box(-24, 37, -12, 12, 39, 39, '#f5e6c8', 'stone');
  
  // Recessed doorway (hollow box shell)
  v.hollowBox(-22, 38, -12, 12, 39, 39, '#5a3d2a', 'stone');
  
  // Glass windows on the tower
  v.cylinder(-14, 38, -6, 4, 4, '#88ccff', 'glass');
  v.cylinder(-8, 39, -3, 3, 4, '#aaccff', 'glass');
  v.box(-26, 44, -20, 20, 46, 47, '#d4a574', 'stone'); // interior partition
  
  // Railing platform around the top of the tower
  v.box(-25, 37, -22, 22, 39.5, 40.5, '#6b4c3b', 'stone');
  
  // Lantern room - glass cylinder
  v.cylinder(-16, 45, -8, 3, 8, '#b0c4de', 'glass');
  
  // Dark metal cap
  v.box(-14, 53, -6, 6, 53, 55, '#4a3f2c', 'metal');
  
  // Beacon core - emissive warm yellow
  v.cylinder(-12, 54, -4, 2, 3, '#ffdd88', 'emissive');
  
  // Keeper's cottage (placement to the right of the lighthouse)
  v.box(-32, 65, -28, 28, 65, 85, '#8b6b4e', 'stone');
  
  v.box(-30, 70, -25, 25, 75, 85, '#5c4033', 'stone');
  
  v.box(-24, 72, -22, 22, 74, 78, '#d4a574', 'stone');
  
  v.box(-32, 73, -18, 18, 73, 77, '#c4a84e', 'stone');
  
  // Wooden dock / jetty
  v.box(-34, 85, -18, 22, 85, 88, '#8b4513', 'wood');
  v.box(-30, 88, -15, 20, 88, 91, '#5c3a1e', 'wood');
}
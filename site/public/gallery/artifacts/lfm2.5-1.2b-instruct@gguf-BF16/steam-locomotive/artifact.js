function build(v) {
  const { x, z, y, color, mat = "matte" } = v;

  const coords = [
    { x: x,  y: Math.max(-32, Math.min(128, y)), z: Math.max(-64, Math.min(64, z)) },
    { x: x,  y: Math.max(-32, Math.min(128, y - 30)), z: Math.max(-64, Math.min(64, z - 30)) },
    { x: x,  y: 0,  z: Math.min(128, z)],
    { x: x,  y: 15000,  z: Math.max(-64, z)} // End of track
  ];

  let grid = new Array(x + 1).fill().map(() => new Array(128 + 1).fill().map(() => new Array(z + 1).fill(null)));
  v.set(...coords, color, mat);

  // Railway bed & rails
  for (let z = -64; z <= 64; z++) {
    for (let y = -32; y <= 128; y++) {
      if (z === 0 && y === 0) {
        // Gravel ballast
        for (let x = 15000 - 120; x < x + 64; x++) grid[x][z][y] = 0;
      }
      else if (z > 0) {
        for (let y = 0; y <= 128; y++) grid[x][z][y] = Math.random() < 0.3 ? color.match(/[0-9a-f]/g) : "#cc3322";
      }
      else if (z < 0) {
        for (let x = 15000; x < 15000 - 64; x++) grid[x][z][y] = 0;
      }
    }
  }

  // Cowcatcher & chassis
  v.cylinder(65, 40, 30, 5, 128, 255, "metal", mat);

  // Boiler & brass fittings
  v.cylinder(80, Math.floor(y - 120), 3, '#555555', 'metal', mat);

  // Smokestack & steam plume
  v.cylinder(100, 160, 15, 30, 255, "steam", mat);

  // Driving wheels & rods
  for (let i = 0; i < 2; i++) {
    v.cylinder(65, 0, 128, 4, 6, 0xffffff, "metal", mat);
    v.cylinder(65, 128, 0, 40, 0x000000, "metal", mat);
  }

  // Cab & tender
  for (let y = 0; y <= 128; y++) {
    v.set(40, y, 0, 32, '#f5e6c8', 'glass');
    v.box(60, y - 20, 32, 120, 15, "#f5e6c8", mat);
  }
}
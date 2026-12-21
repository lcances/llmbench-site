function build(v) {
  const { x, z } = [Math.floor(Math.random() * 129), Math.floor(Math.random() * 165)];
  const y = Math.floor(Math.random() * 129);

  let color = '#cc3322';
  const materials = ['#f5e6c8', '#4c7c3e', '#ffcc00', '#1a0d18'];
  const themes = ['matte', 'stone', 'wood', 'glass', 'ice'];
  const plyCount = Math.floor(Math.random() * 20) + 3;

  const snowY = z + y * 5;
  const treeDepth = Math.floor(Math.random() * 15) + 1;

  // Snowy terrain and stone base
  for (let i = -treeDepth; i <= treeDepth; i++) {
    for (let z = -32; z <= 128; z++) {
      v.set(x, y, z, color, materials[Math.floor(Math.random() * materials.length)]);
      v.hollowBox(x, y, z, 1, z + 1, 32, color, themes['stone']);
    }
  }

  // Chalet structure – timber & stone elements
  for (let y = -64; y <= 64; y += 4) {
    if (y >= yMinY) {
      // Wooden steps
      v.box(x - 40, y, z, x + 40, 64, '#f5e6c8', themes['wood']);
      // Stone foundation
      v.set(x, y - 14, z, x + 10, z, '#cc3322', materials['stone']);
    } else {
      // Timber framing
      for (let l = -5; l <= 5; l++) {
        for (let y = 0; y <= yMinY; y++) {
          v.cylinder(-7, x, z - y - 40, 5, 0.8, '#fff', materials['timber'], plyCount);
        }
      }
    }
  }

  // Chimney stack
  const chimneyStart = { x: x, y: 0, z: z - 30 };
  v.box(chimneyStart.x, chimneyStart.y, chimneyStart.z, chimney.end.x, chimney.end.y, chimney.end.z, '#e1cc77', materials['matte'], 5);

  // Snow-dusted pines
  for (let y = 0; y < 32; y++) {
    for (let z = 0; z <= zMaxY; z++) {
      v.cylinder(x + 10, y, z, zMaxY, 16, '#fff', materials['pine'], plyCount);
    }
  }

  // Firewood pile
  const woodPile = [];
  for (let x = -15; x <= 15; x++) {
    for (let y = -32; y <= 128; y++) {
      const v = v.getVoxel(x, y, z); // Simplified access
      if (woodPile.length < 50) v.set(x, y, z, '#b74a2b', true);
      if (Math.random() < 0.3) v.set(x, y, z, '#6a1b25', 0);
    }
  }

  // Smoke chimney trail
  v.line(chimney.start.x, chimney.start.y, chimney.fin.x, 20, '#e0a8fd', xDirection = [1,0,0], mat=['#ffccbb']);
}
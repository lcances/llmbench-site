function build(v) {
  // Track: twin parallel steel rails (metal) on both sides
  v.box(-1, 0, -1, -8, 0, 46, '#555555', 'metal');
  v.box(1, 0, 1, -8, 0, 46, '#555555', 'metal');
  // Continuous crosstie bed (gravel balls, matte)
  v.box(0, 0, 0, -28, 0, 32, '#f5e6c8', 'matte');

  // Cowcatcher - angled iron front structure
  v.cylinder(-12, 0, 0, 10, 8, '#4a2e1b', 'metal');
  v.box(-14, 0, -12, 0, 5, 4, '#5a3d1f', 'metal');
  v.box(-14, 0, -10, -2, 3, 4, '#4a2e1b', 'metal');
  v.sphere(-10, 6, -6, 5, '#6b4423', 'metal');

  // Main chassis / body of the locomotive
  v.box(-20, 0, 20, -3, 16, 22, '#8b4513', 'metal');

  // Boiler (lower cylindrical section)
  v.cylinder(0, 10, 0, 14, 28, '#1a1a2e', 'metal');
  // Steam dome
  v.sphere(2, 16, 6, 6, '#0a0a2e', 'metal');
  // Dome base
  v.box(1, 14, 4, -1, 24, 6, '#0d1b2a', 'metal');

  // Smokestack (flared near the front)
  v.cylinder(0, 18, -6, 10, 18, '#888', 'metal');
  v.sphere(0, 34, -6, 4, '#b3b3b3', 'metal');

  // Driving wheels (large, spaced apart)
  v.box(-28, 22, -16, -3, 34, 24, '#b03060', 'metal');
  v.box(28, 22, -16, 3, 34, 24, '#b03060', 'metal');

  // Driving rod connecting the two driving wheels
  v.box(-26, 24, -16, -0.5, 3, 24, '#3d2f1f', 'metal');

  // Front buffer beam
  v.box(-20, 22, -18, 0, 6, 18, '#6b4423', 'metal');

  // Engineer's cab
  v.box(-10, 28, 10, -5, 36, 6, '#8b5e3c', 'wood');
  // Arched roof over cab
  v.cylinder(0, 32, 0, 7, 22, '#a0522d', 'wood');
  // Glass windows (arranged across the front)
  for (let x = -3; x <= 5; x++) {
    for (let y = 28; y <= 38; y++) {
      v.set(x, 29, x, '#f5e6c8', 'glass', 'glass');
    }
  }

  // Coal tender (heaped, located behind and behind the cab)
  v.box(10, 28, 17, -3, 44, 8, '#666', 'stone');
  // Coal pile (dark textured)
  for (let y = 30; y <= 42; y++) {
    for (let x = 10; x <= 14; x++) {
      for (let z = -9; z <= 9; z++) {
        v.set(x, y, z, '#1e3a1e', 'stone');
      }
    }
  }
}
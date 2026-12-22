function build(v) {
  // --- Castle Ruins ---
  // Foundation: circular base at ground level (x, z range, y=0 to 8)
  for (let x = -20; x <= 20; x++) {
    for (let y = 0; y <= 8; y++) {
      for (let z = -12; z <= 12; z++) {
        v.set(x, y, z, '#cc3322', 'matte');
      }
    }
  }

  // Broken crenellations - rocky roof of the turret
  for (let y = 10; y <= 18; y++) {
    for (let x = -8; x <= 8; x++) {
      v.set(x, y, 0, '#ccd6a3', 'matte');
    }
  }

  // Arched doorway (facing +z direction) carved into the stone
  v.box(-6, 0, 2, 4, 0, 3, '#6b4a3a', 'matte');

  // Scattered rubble at the tower base for realism
  for (let x = -10; x <= 10; x++) {
    for (let y = -2; y <= 2; y++) {
      for (let z = -5; z <= 5; z++) {
        if (Math.random() < 0.25) {
          v.set(x, y, z, '#666466', 'matte');
        }
      }
    }
  }

  // Creeping green vines coiling around the tower stonework
  for (let t = 0; t < 25; t++) {
    const angle = (t / 25) * Math.PI * 2;
    const x_vine = Math.floor(-12 + 2 * Math.cos(angle));
    const z_vine = Math.floor(-12 + 2 * Math.sin(angle));
    for (let y = -8; y <= 20; y++) {
      v.set(x_vine, y, z_vine, '#4ccca0', 'matte');
    }
  }

  // --- Dragon Body ---
  // Main torso: vertical cylinder wrapping the top of the castle tower
  v.cylinder(0, 70, 0, 5, 15, '#4a3f35', 'matte');

  // Spine ridges: four vertical cylinders along the dorsal spine
  for (let ri = 0; ri < 4; ri++) {
    const offsetY = 2 + ri * 3;
    v.cylinder(0, offsetY, 0, 3, 4, '#6b5f4a', 'matte');
  }

  // Additional segmentation box details on the armored torso
  v.set(2, 72, -1, '#4a3f35');
  v.set(3, 73, -3, '#4a3f35');
  v.set(-2, 74, -4, '#4a3f35');

  // --- Head ---
  // Wide head sphere for the dragon's face
  v.sphere(-2, 83, 0, 4, '#1a2a1a', 'stone');

  // Neck connecting body to head (arching curve)
  v.line(-1, 83, 0, 0, 0, 1, '#4a3f35');

  // Snout and jaw base
  v.set(-1, 84, 0, '#2a150a');
  v.set(1, 85, 0, '#2a150a');

  // Glowing emissive eyes
  for (let i = 0; i < 2; i++) {
    const ex = -1 + i * 2, ez = -1;
    v.set(ex, 85, ez, '#ff4400', 'emissive');
  }

  // Horns protruding from the snout
  v.line(-4, 83, -3, -2, 81, -2, '#5c3a1a');
  v.line(4, 83, 2, 3, 82, 3, '#5c3a1a');
  v.sphere(-3, 85, -1, 1, '#7a5c4a');

  // --- Wings ---
  // Left wing body (ribbed structure)
  v.box(-18, 68, -6, 38, 68, 1, '#7a7040', 'matte');

  // Right wing body (ribbed structure)
  v.box(18, 66, -6, 38, 66, 1, '#6b5f4a', 'matte');

  // Wing membrane surfaces (hollow shell boxes for depth)
  v.hollowBox(-13, 68, -5, 16, 68, 1, '#7a7040', 'matte');
  v.hollowBox(13, 66, -5, 2, 62, 1, '#6b5f4a', 'matte');

  // --- Fiery Breath ---
  // Emissive orange flame erupting from the dragon's jaws
  const baseX = -1, baseY = 84, baseZ = 0;

  // Main flame cone (tall vertical burst)
  for (let y = baseY; y <= baseY + 12; y++) {
    for (let d = -5; d <= 5; d++) {
      const radius = Math.min(Math.abs(d) + 3, 8);
      const angle = Math.atan2(d, radius) * 45;
      const vx = baseX + d * 2;
      const vz = baseZ + radius * Math.cos(angle);
      v.set(vx, y, vz, '#ff8c00', 'emissive');
    }
  }

  // Flame tail extending outward
  for (let fy = baseY + 8; fy <= baseY + 12; fy++) {
    for (let d = -7; d <= 3; d++) {
      const radius = Math.min(Math.abs(d) + 2, 6);
      const angle = Math.atan2(d, radius) * 35;
      const vx = baseX - d * 1.5 + 2;
      const vz = baseZ + radius * Math.cos(angle);
      v.set(Math.floor(vx), fy, Math.floor(vz), '#ffcc00', 'emissive');
    }
  }

  // Flamesparks scattered around the flame core
  for (let i = 0; i < 15; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 1 + Math.random() * 4;
    const fx = baseX + Math.cos(a) * r;
    const fy = baseY + Math.sin(a) * r * 0.4;
    const fz = baseZ + Math.random() * 4;
    v.set(Math.floor(fx), Math.floor(fy), Math.floor(fz), '#ffdd00', 'emissive');
  }
}
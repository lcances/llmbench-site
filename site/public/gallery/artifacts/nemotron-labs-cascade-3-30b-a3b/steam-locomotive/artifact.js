function build(v) {
  // Railway bed and track
  // Ballast bed (gravel) at y = 0
  for (let x = -13; x <= 13; x++) {
    for (let z = -12; z <= 44; z++) {
      const gravelCol = ["#c5c0b8", "#b1aba3", "#d8d2c9"][(x * 7 + z * 13) % 3];
      v.set(x, 0, z, gravelCol, "matte");
    }
  }

  // Wooden sleepers (crossties)
  for (let sZ = -10; sZ <= 44; sZ += 4) {
    v.box(-10, 1, sZ, 10, 1, sZ + 1, "#5b4636", "matte");
  }

  // Steel rails (twin parallel along Z)
  for (let z = -12; z <= 44; z++) {
    v.set(-6, 3, z, "#b8bcc0", "metal");
    v.set(-6, 4, z, "#a5aaad", "metal");
    v.set( 6, 3, z, "#b8bcc0", "metal");
    v.set( 6, 4, z, "#a5aaad", "metal");
  }

  // Cowcatcher wedge (angled iron plate at front)
  for (let i = 0; i < 8; i++) {
    const z = 44 - i;                 // front tip at z = 44, widens back to z = 37
    const xMin = -2 - i;
    const xMax = 2 + i;
    for (let x = xMin; x <= xMax; x++) {
      for (let y = 2; y <= 5; y++) {
        v.set(x, y, z, "#1b1d1f", "metal");
      }
    }
  }

  // Buffer beam in front of cab
  v.box(-6, 3, 45, 6, 5, 45, "#2b2e31", "metal");

  // Chassis frame under boiler
  v.box(-6, 10, 20, 6, 11, 36, "#2b2e31", "metal");

  // Boiler (black iron cylinder with brass bands)
  const boilerCy = 16;
  const boilerR = 5;
  for (let z = 22; z <= 34; z++) {
    for (let dy = -boilerR; dy <= boilerR; dy++) {
      const dy2 = dy * dy;
      const dxMax = Math.floor(Math.sqrt(boilerR * boilerR - dy2));
      for (let dx = -dxMax; dx <= dxMax; dx++) {
        const x = dx;
        const y = boilerCy + dy;
        let color = "#3c4043";
        if (z === 26 || z === 30 || z === 34) color = "#c9a227"; // brass bands
        v.set(x, y, z, color, "metal");
      }
    }
  }

  // Smokestack (flared metal pipe)
  v.cylinder(0, 21, 34, 3, 10, "#23262a", "metal");

  // Steam dome and headlamp
  v.sphere(0, 25, 30, 3, "#b8912d", "metal");                 // steam dome on top
  v.box(-2, 21, 35, 2, 24, 35, "#1d1f22", "metal");           // headlamp housing
  v.box(-1, 22, 35, 1, 23, 35, "#ffcc66", "emissive");       // glowing lamp core

  // Driving wheels (spoked red discs) – thick discs one voxel thick on each side
  const wheelMat = "#b51c1c";
  const driveRadius = 4;
  const driverZ = 24;
  function drawWheel(xSide, yCenter, zCenter, radius, color) {
    for (let dy = -radius; dy <= radius; dy++) {
      const dzMax = Math.floor(Math.sqrt(radius * radius - dy * dy));
      for (let dz = -dzMax; dz <= dzMax; dz++) {
        v.set(xSide, yCenter + dy, zCenter + dz, color, "matte");
      }
    }
  }

  // Left side main wheel
  drawWheel(-4, 7, driverZ, driveRadius, wheelMat);
  // Right side main wheel
  drawWheel( 4, 7, driverZ, driveRadius, wheelMat);

  // Front bogie wheels (smaller)
  const frontCircleR = 3;
  const frontZ = 38;
  function drawSmallWheel(yCenter, zCenter, radius, color) {
    for (let dy = -radius; dy <= radius; dy++) {
      const dzMax = Math.floor(Math.sqrt(radius * radius - dy * dy));
      for (let dz = -dzMax; dz <= dzMax; dz++) {
        v.set(-4, yCenter + dy, zCenter + dz, color, "matte");
        v.set(4, yCenter + dy, zCenter + dz, color, "matte");
      }
    }
  }
  drawSmallWheel(6, frontZ, frontCircleR, "#a31616");
  drawSmallWheel(7, frontZ + 3, frontCircleR - 1, "#b51c1c"); // offset for staggered look

  // Metal side rods (thin bars next to wheels)
  v.box(-4, 8, 20, -4, 8, 28, "#9ca0a6", "metal");
  v.box(4, 8, 20, 4, 8, 28, "#9ca0a6", "metal");

  // Engineer's cab (hollow box, wood)
  v.hollowBox(-6, 11, 16, 6, 20, 20, "#6f4a2a", "matte");

  // Glass windows in cab sides
  for (let y = 15; y <= 17; y++) {
    for (let z = 17; z <= 19; z++) {
      v.set(-6, y, z, "#cfe8f5", "glass");
      v.set( 6, y, z, "#cfe8f5", "glass");
    }
  }

  // Arched roof (stepped metal)
  for (let lvl = 0; lvl < 3; lvl++) {
    const y = 21 + lvl;
    const halfW = 6 - lvl;
    v.box(-halfW, y, 16, halfW, y, 20, "#3a2712", "matte");
  }

  // Coal tender (open metal box)
  v.hollowBox(-5, 10, 8, 5, 14, 14, "#2e3236", "metal");

  // Coal heap (random dark voxels piled above tender)
  for (let x = -4; x <= 4; x++) {
    for (let z = 9; z <= 13; z++) {
      if (Math.random() > 0.3) {
        const extra = Math.random() > 0.75 ? 1 : 0;
        v.set(x, 15 + extra, z, Math.random() > 0.5 ? "#151311" : "#201d19", "matte");
      }
    }
  }

  // Steam plume (white & light‑gray drifting backward and upward)
  const puffCount = 14;
  for (let i = 0; i < puffCount; i++) {
    const t = i / (puffCount - 1);
    const cx = 0;
    const cy = Math.round(34 + t * 18);
    const cz = Math.round(34 - t * 18);
    const spread = 2 + Math.floor(t * 4);
    for (let dx = -spread; dx <= spread; dx++) {
      for (let dy = -spread; dy <= spread; dy++) {
        for (let dz = -spread; dz <= spread; dz++) {
          if (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) > spread + 2) continue;
          if (Math.random() > 0.6) continue;
          const color = Math.random() > 0.5 ? "#ffffff" : "#d8e4ec";
          v.set(cx + dx, cy + dy, cz + dz, color, "glass");
        }
      }
    }
  }
}
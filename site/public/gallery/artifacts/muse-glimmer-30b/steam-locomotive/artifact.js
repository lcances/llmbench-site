function build(v) {
  // Railway bed & track
  v.box(-8, 0, -60, 8, 1, 60, "#6b6b6b", "matte");
  for (let z = -60; z <= 60; z += 4) {
    v.box(-5, 2, z, 5, 2, z, "#8b5a2b", "matte");
  }
  v.line(-3, 3, -60, -3, 3, 60, "#c0c0c0", "metal");
  v.line(3, 3, -60, 3, 3, 60, "#c0c0c0", "metal");
  v.line(-3, 4, -60, -3, 4, 60, "#a0a0a0", "metal");
  v.line(3, 4, -60, 3, 4, 60, "#a0a0a0", "metal");

  // Boiler
  const BOILER_R = 4;
  const BOILER_YC = 9;
  const BOILER_Z0 = 6;
  const BOILER_Z1 = 16;
  for (let z = BOILER_Z0; z <= BOILER_Z1; z++) {
    for (let y = BOILER_YC - BOILER_R; y <= BOILER_YC + BOILER_R; y++) {
      for (let x = -BOILER_R; x <= BOILER_R; x++) {
        if (x * x + (y - BOILER_YC) * (y - BOILER_YC) <= BOILER_R * BOILER_R) {
          v.set(x, y, z, "#2a2a2a", "metal");
        }
      }
    }
  }
  const brass = "#d4a76a";
  const bandZs = [9, 13];
  for (const bz of bandZs) {
    for (let y = BOILER_YC - BOILER_R; y <= BOILER_YC + BOILER_R; y++) {
      for (let x = -BOILER_R; x <= BOILER_R; x++) {
        const d2 = x * x + (y - BOILER_YC) * (y - BOILER_YC);
        if (d2 >= BOILER_R * BOILER_R - 2 && d2 <= BOILER_R * BOILER_R) {
          v.set(x, y, bz, brass, "metal");
        }
      }
    }
  }

  // Steam dome
  v.sphere(0, 14, 12, 3, "#2a2a2a", "metal");

  // Smokestack
  v.cylinder(0, 14, 17, 2, 8, "#1f1f1f", "metal");
  v.cylinder(0, 21, 17, 3, 1, "#1f1f1f", "metal");

  // Steam plume
  for (let i = 1; i <= 6; i++) {
    const cz = 17 - i * 3;
    const cy = 24 + i * 2;
    const r = 3 - Math.floor(i / 2);
    if (r > 0) v.sphere(0, cy, cz, r, i % 2 ? "#f5f5f5" : "#e0e0e0", "matte");
  }
  for (let i = 1; i <= 4; i++) {
    v.sphere(1, 24 + i * 2, 17 - i * 3, 2, "#f0f0f0", "matte");
    v.sphere(-1, 24 + i * 2, 17 - i * 3, 2, "#f0f0f0", "matte");
  }

  // Cowcatcher & front buffer
  v.box(-4, 6, 20, 4, 10, 20, "#1a1a1a", "metal");
  v.line(-4, 6, 20, -2, 4, 22, "#1a1a1a", "metal");
  v.line(4, 6, 20, 2, 4, 22, "#1a1a1a", "metal");
  v.box(-2, 4, 22, 2, 5, 22, "#1a1a1a", "metal");
  v.set(0, 7, 21, "#ffae42", "emissive");

  // Chassis
  v.box(-5, 4, 4, 5, 6, 18, "#1a1a1a", "metal");
  v.box(-1, 7, -5, 1, 9, -3, "#1a1a1a", "metal");

  // Driving wheels
  const wheelY = 7;
  const wheelR = 4;
  const wheelPositions = [6, 10];
  for (const wz of wheelPositions) {
    for (let dy = -wheelR; dy <= wheelR; dy++) {
      for (let dz = -wheelR; dz <= wheelR; dz++) {
        if (dy * dy + dz * dz <= wheelR * wheelR) {
          v.set(-3, wheelY + dy, wz + dz, "#b22222", "metal");
          v.set(3, wheelY + dy, wz + dz, "#b22222", "metal");
        }
      }
    }
    v.set(-3, wheelY, wz, "#1a1a1a", "metal");
    v.set(3, wheelY, wz, "#1a1a1a", "metal");
  }
  v.line(-3, 7, 6, -3, 7, 10, "#c0c0c0", "metal");
  v.line(3, 7, 6, 3, 7, 10, "#c0c0c0", "metal");

  // Leading bogie wheels
  const bogieR = 3;
  const bogieZ = 19;
  const bogieY = 6;
  for (let dy = -bogieR; dy <= bogieR; dy++) {
    for (let dz = -bogieR; dz <= bogieR; dz++) {
      if (dy * dy + dz * dz <= bogieR * bogieR) {
        v.set(-3, bogieY + dy, bogieZ + dz, "#b22222", "metal");
        v.set(3, bogieY + dy, bogieZ + dz, "#b22222", "metal");
      }
    }
  }

  // Cab
  v.hollowBox(-4, 7, -2, 4, 13, 4, "#3a2a2a", "metal");
  v.box(-4, 13, -2, 4, 13, 4, "#3a2a2a", "metal");
  const glass = "#aaddff";
  for (let x = -2; x <= 2; x++) for (let y = 9; y <= 11; y++) v.set(x, y, 4, glass, "glass");
  for (let y = 9; y <= 11; y++) for (let z = 0; z <= 2; z++) v.set(-4, y, z, glass, "glass");
  for (let y = 9; y <= 11; y++) for (let z = 0; z <= 2; z++) v.set(4, y, z, glass, "glass");
  for (let x = -2; x <= 2; x++) for (let y = 9; y <= 11; y++) v.set(x, y, -2, glass, "glass");

  // Tender
  v.box(-5, 4, -18, 5, 9, -8, "#2a2a2a", "metal");
  v.box(-5, 10, -18, 5, 10, -8, "#2a2a2a", "metal");
  v.sphere(0, 12, -13, 5, "#111111", "matte");
  for (let i = 0; i < 30; i++) {
    const ox = Math.floor(Math.random() * 3 - 1);
    const oy = Math.floor(Math.random() * 2);
    const oz = Math.floor(Math.random() * 5 - 2);
    v.set(ox, 11 + oy, -13 + oz, "#0a0a0a", "matte");
  }
}
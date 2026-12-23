function build(v) {
  // ===================== TRACK & RAILWAY BED =====================
  // Gravel ballast bed at y=0
  v.box(-8, 0, -64, 8, 1, 64, "#7A8B6E", "matte");
  // Ground plane around the track
  v.box(-60, 0, -64, 60, 0, 64, "#2E7D32", "matte");

  // Wooden crossties / sleepers on the ballast
  for (let z = -64; z <= 64; z += 2) {
    v.box(-5, 0, z, 5, 0, z, "#8B6335", "matte");
    // sleeper rail joints
    v.box(-3, 0, z, 3, 0, z, "#654321", "matte");
  }

  // Twin parallel steel rails along the Z axis
  v.box(-4, 2, -64, -2, 2, 64, "#9E9E9E", "metal");
  v.box(2, 2, -64, 4, 2, 64, "#9E9E9E", "metal");
  // Rail heads (lighter strip)
  v.box(-3.5, 2, -64, -2.5, 2, 64, "#BDBDBD", "metal");
  v.box(2.5, 2, -64, 3.5, 2, 64, "#BDBDBD", "metal");

  // ===================== COWCATCHER & CHASSIS =====================
  // Angled front cowcatcher — dark iron wedge
  for (let z = 0; z < 3; z++) {
    for (let y = 0; y < 2; y++) {
      for (let x = -5; x <= 5; x++) {
        if (x * x <= 25 + z * 2) v.set(x, y, z, "#2a2a2a", "metal");
      }
    }
  }
  for (let z = 0; z < 3; z++) {
    for (let x = -6; x <= 6; x++) {
      v.set(x, 0, z, "#1a1a1a", "metal");
    }
  }
  // Front buffer beam
  v.box(-4, 3, 0, 4, 4, 0, "#333333", "metal");

  // ===================== BOILER =====================
  // Black/charcoal iron boiler, horizontal cylinder along Z
  const boilerCY = 7, boilerR = 4, boilerZ0 = 6, boilerZ1 = 40;
  for (let z = boilerZ0 - 1; z <= boilerZ1; z++) {
    for (let y = boilerCY - boilerR - 1; y <= boilerCY + boilerR; y++) {
      for (let x = -boilerR - 1; x <= boilerR; x++) {
        const d2 = x * x + (y - boilerCY) * (y - boilerCY);
        if (d2 <= boilerR * boilerR) v.set(x, y, z, "#1a1a1a", "matte");
      }
    }
  }

  // Brass bands around the boiler
  [8, 14, 20, 26].forEach((z) => {
    for (let y = boilerCY - boilerR - 1; y <= boilerCY + boilerR; y++) {
      for (let x = -boilerR - 1; x <= boilerR; x++) {
        const d2 = x * x + (y - boilerCY) * (y - boilerCY);
        if (d2 <= boilerR * boilerR) v.set(x, y, z, "#D4AF37", "metal");
      }
    }
  });

  // ===================== FRONT HEADLAMP =====================
  v.sphere(0, 9, 5, 1.5, "#FFCC00", "emissive");
  v.sphere(0, 9, 5, 0.8, "#FFFFFF", "emissive");

  // ===================== STEAM DOME =====================
  v.sphere(0, boilerCY + boilerR + 1, 16, 1.5, "#1a1a1a", "matte");
  v.box(-1, boilerCY + boilerR, 16, 1, boilerCY + boilerR + 2, 16, "#333333", "metal");

  // ===================== SANDBOMES =====================
  v.sphere(2.5, boilerCY + boilerR, 20, 1, "#5D4037", "matte");
  v.sphere(-2.5, boilerCY + boilerR, 20, 1, "#5D4037", "matte");
  v.line(0, boilerCY + boilerR, 20, 2.5, boilerCY + boilerR, 20, "#5D4037", "matte");
  v.line(0, boilerCY + boilerR, 20, -2.5, boilerCY + boilerR, 20, "#5D4037", "matte");

  // ===================== SMOKESTACK =====================
  for (let y = 9; y <= 14; y++) {
    let r = 1;
    if (y >= 13) r = 2;
    if (y >= 14) r = 2;
    for (let x = -r; x <= r; x++) {
      v.set(x, y, 4, "#2a2a2a", "metal");
    }
  }
  // smokestack rim
  for (let x = -2; x <= 2; x++) for (let z = 3; z <= 5; z++) v.set(x, 14, z, "#1a1a1a", "metal");

  // ===================== RUNNING BOARD =====================
  v.box(-4, 5, 8, 4, 5, 30, "#5D4037", "matte");

  // ===================== WHEELS =====================
  const drawWheel = (x, yc, zc, r) => {
    for (let y = yc - r; y <= yc + r; y++) {
      for (let z = zc - r; z <= zc + r; z++) {
        const d2 = (y - yc) * (y - yc) + (z - zc) * (z - zc);
        if (d2 <= r * r && d2 >= (r - 1) * (r - 1)) v.set(x, y, z, "#B71C1C");
      }
    }
    // hub
    v.box(x - 1, yc - 1, zc - 1, x + 1, yc + 1, zc + 1, "#1a1a1a", "metal");
    // axle stub
    v.line(x, yc, zc, x, yc, zc, "#1a1a1a", "metal");
  };

  // Driving wheels (spoked red)
  [10, 18].forEach((z) => drawWheel(5, 4, z, 4));
  [10, 18].forEach((z) => drawWheel(-5, 4, z, 4));
  // Bogie wheels (front)
  [6, 14].forEach((z) => drawWheel(5, 2, z, 2.5));
  [6, 14].forEach((z) => drawWheel(-5, 2, z, 2.5));
  // bogie tail wheels
  [24, 34].forEach((z) => drawWheel(5, 2, z, 2.5));
  [24, 34].forEach((z) => drawWheel(-5, 2, z, 2.5));

  // ===================== SIDE RODS =====================
  v.line(4, 4, 10, 4, 4, 18, "#AAAAAA", "metal");
  v.line(-4, 4, 10, -4, 4, 18, "#AAAAAA", "metal");
  v.line(4, 4, 18, 4, 4, 24, "#AAAAAA", "metal");
  v.line(-4, 4, 18, -4, 4, 24, "#AAAAAA", "metal");
  v.line(4, 2, 6, 4, 2, 14, "#AAAAAA", "metal");
  v.line(-4, 2, 6, -4, 2, 14, "#AAAAAA", "metal");
  v.line(4, 2, 24, 4, 2, 34, "#AAAAAA", "metal");
  v.line(-4, 2, 24, -4, 2, 34, "#AAAAAA", "metal");

  // Crank pins on the driving wheels
  v.sphere(5, 4, 10, 0.5, "#666666", "metal");
  v.sphere(-5, 4, 10, 0.5, "#666666", "metal");
  v.sphere(5, 4, 18, 0.5, "#666666", "metal");
  v.sphere(-5, 4, 18, 0.5, "#666666", "metal");

  // ===================== CAB =====================
  v.box(-5, 3, 28, 5, 14, 44, "#C62828", "matte");
  // arched roof
  for (let z = 27; z <= 45; z++) {
    for (let x = -5; x <= 5; x++) {
      const nx = Math.abs(x) / 5;
      let y = 14 + Math.round(Math.sqrt(1 - nx * nx) * 2);
      if (nx < 0.1) y = 16;
      v.set(x, y, z, "#5D4037", "matte");
    }
  }
  // Roof frame
  v.box(-5, 16, 28, 5, 16, 44, "#333333", "metal");

  // Glass windows
  v.box(-4, 6, 30, 4, 10, 42, "#87CEEB", "glass");
  // Window frames
  v.box(-4, 6, 30, 4, 6, 42, "#333333", "metal");
  v.box(-4, 10, 30, 4, 10, 42, "#333333", "metal");
  v.box(-4, 6, 40, 4, 10, 40, "#333333", "metal");
  v.box(-4, 6, 32, 4, 10, 32, "#333333", "metal");

  // Door
  v.box(0, 3, 34, 1, 11, 34, "#333333", "matte");
  v.box(1, 3, 34, 2, 11, 34, "#5D4037", "matte");

  // Handrails
  v.line(-5, 4, 44, -5, 9, 44, "#666666", "metal");
  v.line(5, 4, 44, 5, 9, 44, "#666666", "metal");
  v.line(-5, 4, 44, 5, 4, 44, "#666666", "metal");
  v.line(-5, 9, 44, 5, 9, 44, "#666666", "metal");

  // ===================== TENDER =====================
  v.box(-5, 2, 44, 5, 9, 64, "#5D4037", "matte");
  // tender walls
  v.box(-5, 2, 44, 5, 2, 64, "#333333", "metal");
  v.box(-5, 9, 44, 5, 9, 64, "#333333", "metal");
  v.box(-5, 2, 44, 6, 9, 64, "#5D4037", "matte");
  v.box(-5, 2, 44, -6, 9, 64, "#5D4037", "matte");

  // Coal heaped in the tender
  for (let z = 44; z <= 64; z++) {
    for (let x = -5; x <= 5; x++) {
      const nx = x / 5, nz = (z - 54) / 10;
      let top = 9;
      const h = (1 - nx * nx - nz * nz);
      if (h > 0) top = 9 + Math.round(h * 4);
      if (top > 9) {
        for (let y = 9; y <= top; y++) v.set(x, y, z, "#2b2b2b", "matte");
      }
    }
  }
  // Coal texture variation
  for (let z = 47; z <= 60; z++) {
    for (let x = -4; x <= 4; x++) {
      for (let y = 9; y <= 12; y++) {
        if (Math.abs(Math.random() * 3) < 1) v.set(x, y, z, "#1a150f", "matte");
      }
    }
  }

  // Coupling between cab and tender
  v.sphere(0, 2, 44, 1, "#666666", "metal");
  v.line(0, 2, 44, 0, 2, 44, "#666666", "metal");

  // ===================== STEAM PLUME =====================
  const steamPlume = [
    [1, 14, 6, 3.5],
    [0, 16, 8, 4],
    [-1, 18, 11, 4.5],
    [0, 20, 15, 5],
    [1, 22, 20, 4],
    [0, 24, 25, 3],
    [2, 16, 4, 2],
    [-1, 20, 12, 3],
    [0, 14, 10, 2.5],
    [-2, 22, 22, 3],
    [1, 26, 28, 2.5],
    [0, 28, 30, 2],
  ];
  steamPlume.forEach(([x, y, z, r]) => v.sphere(x, y, z, r, "#FFFFFF", "matte"));
  steamPlume.forEach(([x, y, z, r]) => v.sphere(x, y, z, r - 1, "#E0E0E0", "matte"));
}
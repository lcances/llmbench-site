function build(v) {
  // === 1. RAILWAY BED AND TRACK ===
  v.box(-15, 0, -40, 15, 0, 40, "#8b8b8b");
  
  for (let z = -38; z <= 38; z += 4) {
    v.box(-3, 1, z, 3, 2, z + 2, "#a0522d");
  }
  
  v.box(-3, 1, -40, -3, 3, 40, "#2f4f4f", "metal");
  v.box(3, 1, -40, 3, 3, 40, "#2f4f4f", "metal");
  
  // === 2. COW CATCHER AND CHASSIS ===
  v.box(-3, 0, 6, 3, 1, 9, "#2f4f4f", "metal");
  v.box(-2, 1, 7, 2, 1, 9, "#2f4f4f", "metal");
  v.box(-1, 2, 8, 1, 1, 9, "#2f4f4f", "metal");
  v.box(0, 0, 8, 0, 1, 10, "#2f4f4f", "metal");
  v.box(-3, 1, 7, -1, 2, 10, "#2f4f4f", "metal");
  v.box(1, 1, 7, 3, 2, 10, "#2f4f4f", "metal");
  v.box(-1, 0, 10, 1, 2, 12, "#2f4f4f", "metal");
  v.box(-3, 2, -2, 3, 4, 5, "#2f4f4f", "metal");
  
  // === 3. BOILER, BRASS BANDS, STEAM DOME, HEADLAMP ===
  v.cylinder(0, 2, 1, 2, 5, "#2f4f4f", "metal");
  v.cylinder(0, 3, 1, 1.8, 0.3, "#b8860b", "metal");
  v.cylinder(0, 5, 1, 1.8, 0.3, "#b8860b", "metal");
  v.cylinder(0, 7, 1, 1.8, 0.3, "#b8860b", "metal");
  v.cylinder(0, 7, 1, 1.5, 1, "#2f4f4f", "metal");
  v.cylinder(0, 8, 1, 1.5, 3, "#2f4f4f", "metal");
  v.box(-2, 11, -2, 2, 12, 2, "#2f4f4f", "metal");
  v.box(3, 7, 8, 4, 8, 9, "#ffa500", "emissive");
  
  // === 4. DRIVING WHEELS, BOGIE, AND SIDE RODS ===
  // Front bogie wheel at z = -5
  v.cylinder(0, 2, -5, 1.5, 3, "#ff0000", "metal");
  v.box(-1, 2, -5, 1, 4, -5, "#000000");
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    v.line(0, 2, -5, Math.round(Math.cos(a) * 1.5), 2 + Math.round(Math.sin(a) * 1.5), -5, "#000000", "metal");
  }
  
  // Driving wheel at z = 4
  v.cylinder(0, 2, 4, 2, 3, "#ff0000", "metal");
  v.box(-1, 2, 4, 1, 5, 4, "#000000");
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    v.line(0, 2, 4, Math.round(Math.cos(a) * 2), 2 + Math.round(Math.sin(a) * 2), 4, "#000000", "metal");
  }
  
  // Side rods left and right
  v.line(-2, 3, -5, -2, 3, 4, "#2f4f4f", "metal");
  v.line(2, 3, -5, 2, 3, 4, "#2f4f4f", "metal");
  
  // === 5. CAB AND TENDER ===
  // Cab (right side, behind boiler)
  v.box(4, 3, -10, 6, 7, -3, "#8b4513", "matte");
  v.box(4, 7, -9, 6, 8, -4, "#8b4513", "matte");
  v.box(4, 7, -4, 6, 9, -3, "#8b4513", "matte");
  v.sphere(5, 9, -5, 1.5, "#8b4513", "matte");
  v.box(4, 3, -8, 5, 6, -5, "#a0e0e0", "glass");
  v.box(6, 3, -8, 7, 5, -5, "#8b4513", "matte");
  
  // Tender (rear)
  v.box(-4, 1, -25, 4, 4, -15, "#2f4f4f", "metal");
  v.box(-5, 1, -24, 5, 6, -16, "#2a2a2a");
  v.box(-4, 4, -18, 4, 5, -15, "#8b4513", "matte");
  v.box(4, 4, -18, 4, 5, -15, "#8b4513", "matte");
  
  // === 6. STEAM PLUME ===
  for (let i = 0; i < 55; i++) {
    const x = Math.round((Math.random() - 0.5) * 8);
    const z = -Math.floor(Math.random() * 7);
    const y = 8 + Math.floor(Math.random() * 5);
    const color = Math.random() > 0.5 ? "#ffffff" : "#d3d3d3";
    if (z >= -40 && z <= 40 && y >= 0 && y <= 128) {
      v.set(x, y, z, color, "emissive");
    }
  }
}
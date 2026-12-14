function build(v) {
  // --- 1. CRUMBLED CASTLE TOWER ---

  // Main turret structure
  v.cylinder(0, 0, 0, 12, 41, "#555555", "matte");

  // Carve a ruined arched doorway
  for (let dy = 2; dy < 10; dy++) {
    for (let dx = -3; dx <= 3; dx++) {
      for (let dz = 10; dz <= 12; dz++) {
        v.clear(dx, dy, dz);
      }
    }
  }

  // Broken crenellations at the top
  for (let i = 0; i < 12; i++) {
    let angle = (i / 12) * Math.PI * 2;
    let cx = Math.round(12 * Math.cos(angle));
    let cz = Math.round(12 * Math.sin(angle));
    // Leave periodic gaps for a ruined look
    if (i % 3 !== 0) {
      v.clear(cx, 40, cz);
      v.clear(cx, 41, cz);
    }
  }
  // Top slab of the tower
  v.cylinder(0, 40, 0, 12, 1, "#444444", "matte");

  // Creeping green vines and moss
  for (let i = 0; i < 300; i++) {
    let angle = Math.random() * Math.PI * 2;
    let r = 11 + Math.random() * 2;
    let rx = Math.round(r * Math.cos(angle));
    let rz = Math.round(r * Math.sin(angle));
    let ry = Math.floor(Math.random() * 40);
    v.set(rx, ry, rz, "#224411", "matte");
  }

  // Scattered rubble at the base
  for (let i = 0; i < 40; i++) {
    let rx = Math.floor((Math.random() - 0.5) * 35);
    let rz = Math.floor((Math.random() - 0.5) * 35);
    let ry = Math.floor(Math.random() * 2);
    let size = Math.floor(Math.random() * 2) + 1;
    v.box(rx, ry, rz, rx + size, ry, rz + size, "#444444", "matte");
  }

  // --- 2. PERCHED DRAGON ---

  // Segmented armored torso & chest
  v.sphere(0, 43, 0, 5, "#881111", "matte");
  for (let i = 0; i < 3; i++) {
    v.box(-4, 41 + i * 2, -4, 4, 41 + i * 2, 4, "#444444", "metal");
  }

  // Spinal ridges
  v.line(0, 43, 4, 0, 53, 4, "#aa3333", "matte");

  // Long curving tail coiled around the tower
  for (let i = 0; i < 50; i++) {
    let t = i / 50;
    let angle = t * Math.PI * 5; // 2.5 coils
    let r = 13 + t * 4;
    let px = Math.round(r * Math.cos(angle));
    let pz = Math.round(r * Math.sin(angle));
    let py = Math.round(42 - i * 0.75);
    v.sphere(px, py, pz, 2, "#881111", "matte");
  }

  // Neck and Head
  v.line(-2, 45, 2, -7, 55, 6, "#881111", "matte");
  v.sphere(-8, 56, 7, 3, "#881111", "matte"); // Head
  v.box(-10, 55, 7, -8, 56, 9, "#881111", "matte"); // Snout

  // Expressive horned head & Glowing eyes
  v.set(-9, 57, 8, "#ff0000", "emissive");
  v.set(-10, 57, 8, "#ff0000", "emissive");

  // Fiery breath erupting from the jaws
  for (let i = 0; i < 12; i++) {
    let fx = -11 - i;
    let fy = 55 + (i % 3) - 1;
    let fz = 8;
    v.set(fx, fy, fz, "#ffaa00", "emissive");
    v.set(fx, fy, fz + 1, "#ff5500", "emissive");
  }

  // Large, ribbed bat-like wings
  // Left Wing
  v.line(0, 45, 0, -25, 55, 10, "#551111", "matte"); // Rib 1
  v.line(0, 45, 0, -20, 40, 5, "#551111", "matte");  // Rib 2
  for (let i = 0; i < 25; i++) {
    let t = i / 25;
    let wx = Math.round(-t * 25);
    let wy = Math.round(45 + t * 10);
    let wz = Math.round(t * 10);
    v.set(wx, wy, wz, "#441111", "matte");
    v.set(wx, wy - 1, wz, "#441111", "matte");
  }

  // Right Wing
  v.line(0, 45, 0, 25, 55, -10, "#551111", "matte"); // Rib 1
  v.line(0, 45, 0, 20, 40, -5, "#551111", "matte");  // Rib 2
  for (let i = 0; i < 25; i++) {
    let t = i / 25;
    let wx = Math.round(t * 25);
    let wy = Math.round(45 + t * 10);
    let wz = Math.round(-t * 10);
    v.set(wx, wy, wz, "#441111", "matte");
    v.set(wx, wy - 1, wz, "#441111", "matte");
  }

  // Clawed feet gripping the ramparts
  v.set(8, 41, 5, "#333333", "matte");
  v.set(9, 41, 4, "#333333", "matte");
  v.set(-8, 41, 5, "#333333", "matte");
  v.set(-9, 41, 4, "#333333", "matte");
}
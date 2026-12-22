function build(v) {
  // Tower column
  v.cylinder(0, 0, 0, 5, 45, "#8b8b8b", "matte");
  // Crenellations (broken battlements) at top
  for (let x = -6; x <= 6; x++) {
    for (let z = -6; z <= 6; z++) {
      if (Math.abs(x) === 6 || Math.abs(z) === 6) {
        for (let y = 45; y <= 48; y++) {
          v.set(x, y, z, "#8b8b8b", "matte");
        }
      }
    }
  }
  // Fixed rubble at base
  v.set(-8, 1, -6, "#a9a9a9", "matte");
  v.set(-5, 1, -4, "#a9a9a9", "matte");
  v.set(0, 1, -7, "#a9a9a9", "matte");
  v.set(6, 1, -2, "#a9a9a9", "matte");
  v.set(2, 1, 5, "#a9a9a9", "matte");
  // Vines climbing the tower
  v.cylinder(0, 20, 10, 2, 10, "#2e8b57", "matte");
  v.cylinder(0, 20, -10, 2, 10, "#2e8b57", "matte");
  // Dragon torso (main body)
  v.cylinder(0, 55, 0, 4, 20, "#a0522d", "matte");
  // Spine ridges along the back
  v.line(-8, 57, 0, 8, 57, 20, "#5c3a21", "matte");
  // Tail base (straight) then curved segment
  v.cylinder(5, 55, -10, 3, 20, "#8b5a2b", "matte");
  for (let i = 0; i < 6; i++) {
    v.set(5 + i, 56 + i, -i, "#8b5a2b", "matte");
  }
  // Left wing (asymmetric)
  v.box(-8, 55, 0, 8, 70, 15, "#a0522d", "matte");
  // Right wing (dramatic)
  v.box(0, 55, 0, 12, 65, 12, "#a0522d", "matte");
  // Neck arch
  v.cylinder(12, 60, -5, 2, 25, "#a0522d", "matte");
  // Head sphere
  v.sphere(15, 85, 0, 5, "#a0522d", "matte");
  // Horns
  v.cylinder(15, 85, -2, 1, 5, "#8b0000", "matte");
  v.cylinder(17, 85, 2, 1, 5, "#8b0000", "matte");
  // Eyes (emissive)
  v.set(15, 84, -1, "#ffcc00", "emissive");
  v.set(17, 84, 1, "#ffcc00", "emissive");
  // Flame breath (emissive cone)
  for (let dz = 0; dz <= 4; dz++) {
    const radius = 4 - Math.floor(dz / 2);
    if (radius <= 0) continue;
    const x0 = 15 - radius;
    const x1 = 15 + radius;
    const y0 = 85 - radius;
    const y1 = 85 + radius;
    const z = dz;
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        v.set(x, y, z, "#ff6600", "emissive");
      }
    }
  }
}
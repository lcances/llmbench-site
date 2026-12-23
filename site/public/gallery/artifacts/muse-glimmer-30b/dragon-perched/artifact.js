function build(v) {
  const stone = "#8a8a8a";
  const moss = "#4a5a4a";
  const vine = "#3a6a3a";
  const rubble = "#6b6b6b";
  const dragonBody = "#5a3a2a";
  const dragonArmor = "#7a4a3a";
  const wing = "#2a1a14";
  const wingRib = "#1a100c";
  const eyeGlow = "#ffcc00";
  const flameCore = "#ffdd33";
  const flameOuter = "#ff7722";

  // Crumbled circular turret
  v.cylinder(0, 0, 0, 9, 22, stone, "matte");
  v.box(-9, 22, -9, 9, 24, 9, stone, "matte");

  // Broken crenellations
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const cx = Math.round(8 * Math.cos(a));
    const cz = Math.round(8 * Math.sin(a));
    if (i % 3 === 0) continue;
    v.box(cx - 1, 22, cz - 1, cx + 1, 24, cz + 1, stone, "matte");
  }

  // Arched doorway front +z
  for (let y = 0; y <= 6; y++) {
    for (let x = -1; x <= 1; x++) {
      for (let z = 7; z <= 9; z++) {
        v.clear(x, y, z);
      }
    }
  }
  for (let x = -2; x <= 2; x++) v.clear(x, 6, 8);

  // Shattered wall section
  for (let y = 10; y <= 16; y++) {
    for (let x = -8; x <= -6; x++) v.clear(x, y, -8);
  }

  // Scattered rubble
  for (let i = 0; i < 30; i++) {
    const rx = Math.floor(Math.random() * 20) - 10;
    const rz = Math.floor(Math.random() * 20) - 10;
    if (Math.abs(rx) + Math.abs(rz) > 9) {
      const s = Math.floor(Math.random() * 2);
      v.box(rx, 0, rz, rx + s, s, rz + s, rubble, "matte");
    }
  }

  // Moss patches
  for (let i = 0; i < 40; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 7 + Math.random() * 2;
    const x = Math.round(Math.cos(a) * r);
    const z = Math.round(Math.sin(a) * r);
    const y = Math.floor(Math.random() * 3) + 1;
    v.set(x, y, z, moss, "matte");
  }

  // Creeping vines
  for (let y = 6; y <= 20; y += 2) {
    const a = y * 0.5;
    const x = Math.round(7 * Math.sin(a));
    const z = Math.round(7 * Math.cos(a));
    v.set(x, y, z, vine, "matte");
    if (Math.random() > 0.5) v.set(x + 1, y, z, vine, "matte");
  }

  // Dragon torso and armor
  v.box(-6, 24, -2, 4, 28, 3, dragonBody, "matte");
  v.box(-5, 26, -1, 3, 27, 2, dragonArmor, "metal");
  v.box(-4, 25, -1, 2, 26, 2, dragonBody, "matte");

  // Spinal ridges
  for (let y = 24; y <= 30; y += 2) {
    v.set(-2, y, -1, dragonArmor, "matte");
    v.set(0, y + 1, -2, dragonArmor, "matte");
  }

  // Coiled tail
  const tailPoints = [
    [-6, 26, 0], [-8, 25, -1], [-9, 23, -3], [-7, 20, -5], [-5, 18, -6], [-3, 17, -4]
  ];
  for (const [x, y, z] of tailPoints) {
    v.box(x - 1, y, z - 1, x + 1, y + 1, z + 1, dragonBody, "matte");
  }

  // Clawed feet on ramparts
  v.box(-7, 23, 0, -5, 24, 2, dragonBody, "matte");
  v.box(3, 23, 0, 5, 24, 2, dragonBody, "matte");
  v.set(-8, 22, 1, dragonArmor, "matte");
  v.set(6, 22, 1, dragonArmor, "matte");

  // Neck
  v.box(-1, 28, 3, 1, 32, 7, dragonBody, "matte");
  v.box(0, 32, 8, 2, 34, 10, dragonBody, "matte");

  // Horned head
  v.sphere(0, 33, 11, 3, dragonBody, "matte");
  v.box(0, 33, 12, 2, 34, 14, dragonBody, "matte");
  v.box(-2, 35, 10, -1, 36, 11, "#4a2a1a", "matte");
  v.box(2, 35, 10, 3, 36, 11, "#4a2a1a", "matte");
  v.set(-1, 33, 13, eyeGlow, "emissive");
  v.set(1, 33, 13, eyeGlow, "emissive");

  // Spread wings
  v.box(-20, 26, -2, -4, 31, 14, wing, "matte");
  for (let z = 0; z <= 12; z += 3) v.line(-20, 28, z, -4, 28, z, wingRib, "matte");
  v.box(4, 24, -2, 22, 28, 12, wing, "matte");
  for (let z = 0; z <= 12; z += 3) v.line(4, 26, z, 22, 26, z, wingRib, "matte");

  // Fiery breath
  v.sphere(0, 32, 15, 2, flameCore, "emissive");
  v.box(-2, 31, 15, 2, 33, 17, flameOuter, "emissive");
}
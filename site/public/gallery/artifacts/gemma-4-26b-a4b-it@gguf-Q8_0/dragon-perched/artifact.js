function build(v) {
  // --- TOWER ---
  // Create a circular stone turret using a loop for thickness and height
  for (let y = 0; y < 40; y++) {
    for (let a = 0; a < Math.PI * 2; a += 0.3) {
      let x = Math.round(Math.cos(a) * 10);
      let z = Math.round(Math.sin(a) * 10);
      v.set(x, y, z, "#707070", "matte");
      // Thickness
      let x2 = Math.round(Math.cos(a) * 11);
      let z2 = Math.round(Math.sin(a) * 11);
      v.set(x2, y, z2, "#707070", "matte");
    }
  }

  // Broken crenellations at the top
  for (let i = 0; i < 12; i++) {
    let a = (i / 12) * Math.PI * 2;
    if (i % 3 !== 0) { // Leave gaps for the "ruined" look
      let x = Math.round(Math.cos(a) * 10);
      let z = Math.round(Math.sin(a) * 10);
      v.set(x, 40, z, "#707070", "matte");
      v.set(x, 41, z, "#707070", "matte");
    }
  }

  // Archway doorway
  for (let y = 5; y < 17; y++) {
    for (let x = -3; x <= 3; x++) {
      v.clear(x, y, -10);
      v.clear(x, y, -11);
    }
  }
  // Rounded tops for the arch
  for (let x = -2; x <= 2; x++) {
    v.clear(x, 17, -10);
    v.clear(x, 17, -11);
  }

  // Mossy vines and textures
  for (let i = 0; i < 200; i++) {
    let angle = Math.random() * Math.PI * 2;
    let r = 10 + Math.random() * 1;
    let x = Math.round(Math.cos(angle) * r);
    let z = Math.round(Math.sin(angle) * r);
    let y = Math.floor(Math.random() * 35);
    v.set(x, y, z, "#2d4d2d", "matte");
  }

  // Rubble at the base
  for (let i = 0; i < 60; i++) {
    let rx = Math.floor(Math.random() * 30) - 15;
    let rz = Math.floor(Math.random() * 30) - 15;
    let ry = Math.floor(Math.random() * 3);
    v.set(rx, ry, rz, "#555555", "matte");
  }

  // --- DRAGON ---
  const dragonColor = "#5e0b0b";
  const scaleColor = "#8b0000";
  const eyeColor = "#ff0000";
  const fireColor1 = "#ff4500";
  const fireColor2 = "#ffaa00";

  // Tail: Spirals around the tower
  for (let i = 0; i < 45; i++) {
    let angle = i * 0.6;
    let r = 12 + Math.sin(i * 0.4) * 2;
    let x = Math.round(Math.cos(angle) * r);
    let z = Math.round(Math.sin(angle) * r);
    let y = Math.round(i * 0.8);
    // Tail segments
    v.set(x, y, z, dragonColor, "matte");
    v.set(x + 1, y, z, dragonColor, "matte");
    v.set(x, y, z + 1, dragonColor, "matte");
  }

  // Body: Perched on the tower top
  v.sphere(0, 42, 0, 6, dragonColor, "matte");
  v.sphere(2, 44, 2, 5, dragonColor, "matte"); // slight torso tilt

  // Feet: Gripping the rim
  v.set(0, 40, 10, dragonColor, "matte");
  v.set(1, 40, 10, dragonColor, "matte");
  v.set(-1, 40, 10, dragonColor, "matte");
  v.set(0, 40, -10, dragonColor, "matte");

  // Neck: Arched
  for (let i = 0; i < 15; i++) {
    let y = 45 + i;
    let x = Math.floor(i * 0.4);
    let z = 4 + i * 0.2;
    v.set(x, y, z, dragonColor, "matte");
    v.set(x + 1, y, z, dragonColor, "matte");
    // Spinal ridges
    if (i % 2 === 0) v.set(x, y + 1, z, scaleColor, "matte");
  }

  // Head & Horns
  let headY = 60;
  let headX = 6;
  let headZ = 7;
  v.sphere(headX, headY, headZ, 4, dragonColor, "matte"); // Head
  v.box(headX, headY, headZ + 3, headX + 2, headY + 2, headZ + 5, dragonColor, "matte"); // Snout
  // Eyes
  v.set(headX, headY, headZ + 3, eyeColor, "emissive");
  v.set(headX + 1, headY, headZ + 3, eyeColor, "emissive");
  // Horns
  v.line(headX, headY + 3, headZ, headX - 2, headY + 7, headZ - 2, scaleColor, "matte");
  v.line(headX + 2, headY + 3, headZ, headX + 4, headY + 7, headZ - 2, scaleColor, "matte");

  // Wings: Large, ribbed, bat-like
  // Left Wing
  for (let i = 0; i < 10; i++) {
    v.line(0, 42, 0, -15 - i * 2, 42 + i, -3 - i, dragonColor, "matte"); // Ribs
  }
  // Right Wing
  for (let i = 0; i < 10; i++) {
    v.line(0, 42, 0, 15 + i * 2, 42 + i, -3 - i, dragonColor, "matte"); // Ribs
  }

  // Fiery Breath
  for (let i = 0; i < 20; i++) {
    let dist = i * 1.2;
    let angle = (Math.random() - 0.5) * 0.8;
    let fx = headX + Math.sin(angle) * dist;
    let fy = headY + (Math.cos(angle) * 0.5) * dist;
    let fz = headZ + 5 + dist;
    v.set(Math.round(fx), Math.round(fy), Math.round(fz), fireColor1, "emissive");
    if (i % 2 === 0) v.set(Math.round(fx), Math.round(fy), Math.round(fz), fireColor2, "emissive");
  }
}
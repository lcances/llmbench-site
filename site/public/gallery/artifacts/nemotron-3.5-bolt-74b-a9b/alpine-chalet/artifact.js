function build(v) {
  const C = {
    snow: "#ffffff", earth: "#7e5b3c", stone: "#a8a198",
    dwood: "#4d3a2d", wood: "#b8864e", cream: "#f3e9cf",
    shingle: "#2c2924", icicle: "#deebf9", glow: "#ffe08a",
    smoke: "#b6b6b6", pine: "#225b27", floor: "#cf9b5a", trunk: "#5d4037"
  };
  const D = C.dwood;

  // ---------- ground ----------
  v.box(-56, -2, -56, 56, -1, 56, C.earth, "matte");
  v.box(-54, 0, -54, 54, 0, 54, C.snow, "matte");
  for (let i = 0; i < 10; i++) {
    let x = Math.floor(Math.random() * 109) - 54;
    let z = Math.floor(Math.random() * 109) - 54;
    if (x * x + z * z > 600) {
      let r = 1 + Math.floor(Math.random() * 2);
      v.sphere(x, 0, z, r, C.stone, "matte");
    }
  }

  // ---------- stepped stone foundation ----------
  v.box(-19, 1, -17, 19, 2, 17, C.stone, "matte");
  for (let z = 14; z <= 17; z++) for (let x = -19; x <= 19; x++) v.clear(x, 2, z); // front step down

  // ---------- front wooden steps + firewood ----------
  v.box(-4, 0, 16, 4, 0, 17, C.wood, "matte");
  v.box(-3, 1, 15, 3, 1, 16, C.wood, "matte");
  v.box(-2, 2, 14, 2, 2, 15, C.wood, "matte");
  v.box(3, 0, 17, 5, 2, 17, C.wood, "matte");
  v.box(-5, 0, 17, -5, 2, 17, C.wood, "matte");
  v.box(6, 0, 18, 8, 1, 19, C.wood, "matte");
  v.box(6, 1, 18, 8, 2, 19, C.wood, "matte");
  v.box(7, 0, 19, 7, 1, 20, C.wood, "matte");

  // ---------- wall slabs ----------
  v.box(-16, 2, 13, 16, 8, 14, C.cream, "matte"); // front
  v.box(-16, 2, -14, 16, 8, -13, C.cream, "matte"); // back
  v.box(15, 2, -13, 16, 8, 13, C.cream, "matte");   // right
  v.box(-16, 2, -13, -15, 8, 13, C.cream, "matte"); // left
  v.box(-14, 2, 14, 2, -13, 13, C.floor, "matte");  // ground floor
  v.box(-14, 5, 14, 5, -13, 13, C.floor, "matte");  // upper floor

  // ---------- timber framing ----------
  v.box(15, 2, 13, 16, 8, 14, D, "matte");
  v.box(-16, 2, 13, -15, 8, 14, D, "matte");
  v.box(15, 2, -14, 16, 8, -13, D, "matte");
  v.box(-16, 2, -14, -15, 8, -13, D, "matte");
  const beams = [2, 5, 8];
  for (let y of beams) {
    v.line(-16, y, 14, 16, y, 14, D, "matte");
    v.line(-16, y, 13, 16, y, 13, D, "matte");
    v.line(-16, y, -14, 16, y, -14, D, "matte");
    v.line(-16, y, -13, 16, y, -13, D, "matte");
    v.line(16, y, -13, 16, y, 13, D, "matte");
    v.line(15, y, -13, 15, y, 13, D, "matte");
    v.line(-16, y, -13, -16, y, 13, D, "matte");
    v.line(-15, y, -13, -15, y, 13, D, "matte");
  }

  // ---------- windows / door ----------
  function addWin(axis, fixed, a0, a1, y0, y1) {
    const sg = fixed >= 0 ? 1 : -1;
    const inner = fixed - sg;
    for (let y = y0; y <= y1; y++) for (let a = a0; a <= a1; a++) {
      if (axis === 'x') { v.clear(a, y, fixed); v.clear(a, y, inner); }
      else { v.clear(fixed, y, a); v.clear(inner, y, a); }
    }
    for (let y = y0; y <= y1; y++) for (let a = a0; a <= a1; a++) {
      if (axis === 'x') { v.set(a, y, fixed, C.glow, "emissive"); v.set(a, y, inner, C.glow, "emissive"); }
      else { v.set(fixed, y, a, C.glow, "emissive"); v.set(inner, y, a, C.glow, "emissive"); }
    }
    if (axis === 'x') {
      v.line(a0, y0, fixed, a1, y0, fixed, D, "matte");
      v.line(a0, y1, fixed, a1, y1, fixed, D, "matte");
      v.line(a0, y0, fixed, a0, y1, fixed, D, "matte");
      v.line(a1, y0, fixed, a1, y1, fixed, D, "matte");
      v.line(Math.floor((a0 + a1) / 2), y0, fixed, Math.floor((a0 + a1) / 2), y1, fixed, D, "matte");
    } else {
      v.line(fixed, y0, a0, fixed, y0, a1, D, "matte");
      v.line(fixed, y1, a0, fixed, y1, a1, D, "matte");
      v.line(fixed, y0, a0, fixed, y1, a0, D, "matte");
      v.line(fixed, y0, a1, fixed, y1, a1, D, "matte");
      v.line(fixed, y0, Math.floor((a0 + a1) / 2), fixed, y1, Math.floor((a0 + a1) / 2), D, "matte");
    }
  }

  // doorway
  for (let y = 2; y <= 4; y++) { v.clear(0, y, 14); v.clear(0, y, 13); }
  v.set(0, 2, 12, C.glow, "emissive"); v.set(0, 3, 12, C.glow, "emissive"); v.set(0, 4, 12, C.glow, "emissive");
  v.set(0, 3, 11, C.glow, "emissive");
  v.line(-2, 2, 14, 2, 2, 14, D, "matte"); v.line(2, 2, 14, 2, 4, 14, D, "matte");
  v.line(-2, 4, 14, 2, 4, 14, D, "matte"); v.line(-2, 2, 14, -2, 4, 14, D, "matte");
  v.line(-2, 2, 13, 2, 2, 13, D, "matte"); v.line(2, 2, 13, 2, 4, 13, D, "matte");
  v.line(-2, 4, 13, 2, 4, 13, D, "matte"); v.line(-2, 2, 13, -2, 4, 13, D, "matte");
  v.box(-2, 2, 12, 2, 2, 14, C.wood, "matte");

  // front windows
  addWin('x', 14, -7, -5, 3, 4);
  addWin('x', 14, 5, 7, 3, 4);
  addWin('x', 14, -7, -5, 6, 7);
  addWin('x', 14, 5, 7, 6, 7);
  // balcony door
  for (let y = 5; y <= 8; y++) for (let x = -3; x <= 3; x++) {
    v.clear(x, y, 14); v.clear(x, y, 13);
    v.set(x, y, 14, C.glow, "emissive"); v.set(x, y, 13, C.glow, "emissive");
  }
  v.line(-3, 5, 14, 3, 5, 14, D, "matte"); v.line(-3, 8, 14, 3, 8, 14, D, "matte");
  v.line(-3, 5, 14, -3, 8, 14, D, "matte"); v.line(3, 5, 14, 3, 8, 14, D, "matte");
  v.line(-3, 5, 13, 3, 5, 13, D, "matte"); v.line(-3, 8, 13, 3, 8, 13, D, "matte");
  v.line(-3, 5, 13, -3, 8, 13, D, "matte"); v.line(3, 5, 13, 3, 8, 13, D, "matte");
  v.line(-3, 6, 14, 3, 6, 14, D, "matte"); v.line(-3, 6, 13, 3, 6, 13, D, "matte");

  // side / back windows
  addWin('z', 16, -5, -3, 3, 4);
  addWin('z', -16, 3, 5, 3, 4);
  addWin('x', -14, -9, -7, 3, 4);

  // ---------- balcony ----------
  v.box(-8, 5, 8, 14, 5, 16, C.floor, "matte");
  v.line(-8, 6, 16, 8, 6, 16, D, "matte"); v.line(-8, 7, 16, 8, 7, 16, D, "matte");
  v.line(8, 5, 16, 8, 8, 16, D, "matte"); v.line(-8, 5, 16, -8, 8, 16, D, "matte");
  v.line(8, 5, 14, 8, 8, 14, D, "matte"); v.line(-8, 5, 14, -8, 8, 14, D, "matte");
  v.line(8, 6, 14, 8, 6, 16, D, "matte"); v.line(8, 7, 14, 8, 7, 16, D, "matte");
  v.line(-8, 6, 14, -8, 6, 16, D, "matte"); v.line(-8, 7, 14, -8, 7, 16, D, "matte");

  // ---------- chimney ----------
  v.box(5, 1, 7, -14, 20, -12, C.stone, "matte");

  // ---------- roof ----------
  const RB = 9;
  for (let z = -16; z <= 16; z++) {
    let topY = 18 - Math.round(0.5 * Math.abs(z));
    if (topY - 1 >= RB) v.box(-18, RB, z, 18, topY - 1, z, C.shingle, "matte");
  }
  v.line(-18, 17, 0, 18, 17, 0, D, "matte");
  for (let z = -14; z <= -12; z++) {
    let topY = 18 - Math.round(0.5 * Math.abs(z));
    for (let y = RB; y < topY; y++) { v.clear(5, y, z); v.clear(6, y, z); v.clear(7, y, z); }
  }

  // ---------- roof snow + icicles ----------
  for (let z = -16; z <= 16; z++) {
    let topY = 18 - Math.round(0.5 * Math.abs(z));
    for (let x = -16; x <= 16; x += 2) {
      if (((x + z) & 3) === 0) v.set(x, topY - 1, z, C.snow, "matte");
      if (Math.abs(z) > 8 && ((x + z) & 3) === 1) { v.set(x, topY, z, C.snow, "matte"); v.set(x, topY + 1, z, C.snow, "matte"); }
    }
  }
  for (let x = -16; x <= 16; x += 2) { v.set(x, 10, 16, C.snow, "matte"); v.set(x, 10, -16, C.snow, "matte"); }
  for (let z = -14; z <= 14; z += 2) { v.set(18, 10, z, C.snow, "matte"); v.set(-18, 10, z, C.snow, "matte"); }
  for (let x = -14; x <= 14; x += 3) {
    v.line(x, 8, 16, x, 5, 16, C.icicle, "matte");
    v.line(x, 8, -16, x, 5, -16, C.icicle, "matte");
  }
  for (let z = -12; z <= 12; z += 3) {
    v.line(18, 8, z, 18, 5, z, C.icicle, "matte");
    v.line(-18, 8, z, -18, 5, z, C.icicle, "matte");
  }

  // ---------- smoke ----------
  const smoke = [[6, 21, -13], [5, 22, -13], [6, 23, -13], [5, 24, -13], [6, 25, -13], [7, 26, -13], [6, 27, -13]];
  for (let s of smoke) v.set(s[0], s[1], s[2], C.smoke, "matte");

  // ---------- pines ----------
  function addPine(cx, cz) {
    v.cylinder(cx, 0, cz, 1, 6, C.trunk, "matte");
    const layers = [[6, 3], [8, 2], [10, 1]];
    for (let [cy, r] of layers) v.sphere(cx, cy, cz, r, C.pine, "matte");
    v.set(cx, 11, cz, C.snow, "matte");
    v.set(cx + 1, 11, cz, C.snow, "matte"); v.set(cx - 1, 11, cz, C.snow, "matte");
    v.set(cx, 11, cz + 1, C.snow, "matte"); v.set(cx, 11, cz - 1, C.snow, "matte");
    v.set(cx + 1, 10, cz, C.snow, "matte"); v.set(cx - 1, 10, cz, C.snow, "matte");
    v.set(cx, 9, cz + 1, C.snow, "matte"); v.set(cx, 9, cz - 1, C.snow, "matte");
  }
  addPine(-24, 18); addPine(24, 18);
  addPine(-24, -18); addPine(24, -18);
  addPine(-32, 0); addPine(32, 0);
}
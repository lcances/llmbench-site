function build(v) {
  // Ocean & waves
  v.box(-48, -6, -48, 48, -2, 32, "#2a6f97", "glass");
  v.box(-48, -1, -48, 48, 0, 32, "#4db8d1", "glass");
  v.box(-48, -4, -48, 48, -3, 32, "#1e5a7a", "glass");
  // sea foam
  v.box(-18, 0, 19, 14, 1, 24, "#f0f0f0", "matte");
  v.box(19, 0, -10, 24, 1, 18, "#f0f0f0", "matte");
  v.box(-18, 0, -11, 14, 1, -10, "#f0f0f0", "matte");

  // Rocky cliff base
  v.box(-18, 0, -10, 14, 28, 18, "#5a5a4a", "matte");
  v.box(-12, 10, -8, -6, 22, -2, "#3a3a3a", "matte");
  v.box(8, 5, 5, 16, 20, 12, "#3a3a3a", "matte");
  v.box(-16, 20, -6, -10, 28, -2, "#5a5a4a", "matte");
  v.box(12, 18, 10, 18, 28, 16, "#5a5a4a", "matte");
  v.clear(-5, 12, 2);
  v.clear(-4, 13, 2);
  v.clear(10, 16, 8);
  // coastal grass patches
  v.box(-15, 29, -8, -12, 29, -5, "#6aa84f", "matte");
  v.box(5, 29, 2, 9, 29, 6, "#6aa84f", "matte");
  v.box(-7, 29, 16, -3, 29, 18, "#6aa84f", "matte");
  v.box(13, 29, 14, 16, 29, 17, "#7bbf5a", "matte");

  // Lighthouse tower
  const cx = 4, cz = 10;
  v.cylinder(cx, 28, cz, 4, 36, "#f5f5f5", "matte");
  // red-white stripes
  for (let i = 0; i < 4; i++) {
    const y0 = 32 + i * 8;
    v.cylinder(cx, y0, cz, 4, 4, "#d63838", "matte");
  }
  // recessed doorway
  for (let y = 29; y <= 31; y++) {
    v.clear(cx, y, 13);
    v.clear(cx-1, y, 13);
    v.clear(cx+1, y, 13);
  }
  v.clear(cx, 29, 14);
  // small glass windows
  const wy = [35,45,55];
  for (const y of wy) {
    v.set(cx, y, cz+4, "#cceeff", "glass");
    v.set(cx+4, y, cz, "#cceeff", "glass");
    v.set(cx, y, cz-4, "#cceeff", "glass");
    v.set(cx-4, y, cz, "#cceeff", "glass");
  }

  // observation gallery
  v.hollowBox(-1, 58, -1, 9, 59, 11, "#f5f5f5", "matte");
  v.box(-1, 57, -1, 9, 57, 11, "#f5f5f5", "matte");
  for (let x = -1; x <= 9; x += 5) {
    v.set(x, 58, -1, "#c0c0c0", "matte");
    v.set(x, 58, 11, "#c0c0c0", "matte");
  }

  // lantern room & beacon
  v.sphere(cx, 66, cz, 3, "#cceeff", "glass");
  v.box(1, 69, 8, 7, 70, 12, "#2b2b2b", "metal");
  v.sphere(cx, 67, cz, 1, "#ffae42", "emissive");
  v.set(cx, 68, cz, "#ffae42", "emissive");

  // Keeper's cottage
  v.box(-10, 28, 6, -4, 33, 12, "#9a8f7a", "matte");
  v.box(-10, 28, 6, -4, 29, 12, "#6b4f3a", "matte");
  // door
  v.clear(-7, 29, 6);
  v.clear(-7, 30, 6);
  v.clear(-7, 31, 6);
  // windows
  v.set(-8, 30, 12, "#cceeff", "glass");
  v.set(-6, 30, 12, "#cceeff", "glass");
  v.set(-8, 30, 7, "#ffcc88", "emissive");
  // pitched roof
  v.box(-11, 34, 4, -3, 36, 13, "#4a372a", "matte");
  v.box(-11, 36, 3, -3, 38, 11, "#4a372a", "matte");

  // Jetty / dock
  v.box(14, 2, 8, 30, 3, 12, "#6b4f3a", "matte");
  v.box(14, 0, 8, 30, 1, 12, "#5a3e2a", "matte");
  for (let x = 16; x <= 28; x += 4) {
    v.set(x, 1, 8, "#5a3e2a", "matte");
    v.set(x, 1, 12, "#5a3e2a", "matte");
  }
  v.line(14, 2, 10, 30, 2, 10, "#6b4f3a", "matte");
}
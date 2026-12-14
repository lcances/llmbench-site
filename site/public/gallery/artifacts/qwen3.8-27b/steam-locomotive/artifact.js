function build(v) {
  // ---------- palette ----------
  const BRASS = "#c9982f", BRASS_L = "#e8c25c", BRASS_D = "#8a6d1f";
  const IRON = "#2b2d34", IRON_L = "#3a3d46", IRON_D = "#23242b";
  const STEEL = "#aab4bf", STEEL_D = "#4c525a";
  const CAB_RED = "#9c2b2b", CAB_DK = "#7c2f28", ROOF = "#6f241f";
  const WHEEL_RED = "#a8232a", SPOKE_RED = "#c04a44";
  const GLASS = "#aacbdd";

  // ---------- helpers ----------
  // horizontal cylinder along Z, axis at (xc, yc)
  function hCyl(xc, yc, z0, z1, r, col, mat) {
    for (let z = z0; z <= z1; z++) {
      const c = typeof col === "function" ? col(z) : col;
      for (let dy = -r; dy <= r; dy++) {
        const dd = dy * dy;
        for (let dx = -r; dx <= r; dx++)
          if (dx * dx + dd <= r * r) v.set(xc + dx, yc + dy, z, c, mat);
      }
    }
  }
  // horizontal ring (band) around Z axis
  function ring(cx, cy, z, r, color, mat) {
    const n = Math.max(12, Math.round(Math.PI * r * 2));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      v.set(cx + Math.round(r * Math.cos(a)), cy + Math.round(r * Math.sin(a)), z, color, mat);
    }
  }
  // spoked wheel seen from side s (+1 right, -1 left), center (cz, cy)
  function wheel(s, cz, cy, r) {
    const x0 = s === 1 ? 6 : -7, x1 = s === 1 ? 7 : -6;
    for (let x = x0; x <= x1; x++)
      for (let dy = -r; dy <= r; dy++)
        for (let dz = -r; dz <= r; dz++) {
          const d2 = dy * dy + dz * dz;
          if (d2 <= r * r && d2 >= (r - 2) * (r - 2)) v.set(x, cy + dy, cz + dz, WHEEL_RED, "metal");
        }
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]];
    for (const d of dirs)
      for (let t = 1; t < r; t++) {
        const dy = t * d[0], dz = t * d[1];
        if (dy * dy + dz * dz <= (r - 1) * (r - 1)) {
          v.set(x0, cy + dy, cz + dz, SPOKE_RED, "metal");
          v.set(x1, cy + dy, cz + dz, SPOKE_RED, "metal");
        }
      }
    v.box(x0, cy - 1, cz - 1, x1, cy + 1, cz + 1, BRASS, "metal"); // brass hub
  }
  // lumpy random-shaded coal blob
  function coalChunk(cx, cy, cz, r) {
    for (let dy = -r; dy <= r; dy++)
      for (let dx = -r; dx <= r; dx++)
        for (let dz = -r; dz <= r; dz++) {
          if (dx * dx + dy * dy + dz * dz <= r * r) {
            const t = Math.random();
            v.set(cx + dx, cy + dy, cz + dz, t < 0.4 ? "#0c0d10" : t < 0.75 ? "#1e2026" : "#17181d", "matte");
          }
        }
  }

  // ---------- 1. ballast, sleepers, rails ----------
  v.box(-9, 0, -55, 9, 0, 55, "#6e6152", "matte");
  {
    const tones = ["#7a6d5c", "#5f5548", "#776a58"];
    for (let x = -9; x <= 9; x++)
      for (let z = -55; z <= 55; z++)
        if (Math.random() < 0.35) v.set(x, 0, z, tones[Math.floor(Math.random() * 3)], "matte");
  }
  let si = 0;
  for (let z = -52; z <= 52; z += 4)
    v.box(-7, 1, z, 7, 1, z, si++ % 2 ? "#66452c" : "#5d4028", "matte");
  v.box(-5, 2, -55, -5, 2, 55, STEEL_D, "metal");
  v.box(5, 2, -55, 5, 2, 55, STEEL_D, "metal");
  v.box(-5, 3, -55, -5, 3, 55, STEEL, "metal");
  v.box(5, 3, -55, 5, 3, 55, STEEL, "metal");

  // ---------- 2. dark iron chassis / frames ----------
  v.box(-5, 5, -14, -5, 10, 26, IRON, "metal");
  v.box(5, 5, -14, 5, 10, 26, IRON, "metal");
  v.box(-4, 5, -14, 4, 9, 26, IRON_D, "metal");
  v.box(-6, 10, -12, 6, 12, 3, IRON, "metal");

  // ---------- 3. red spoked drivers, axles, crank pins, brass side rods ----------
  [3, 11, 19].forEach(z0 => {
    wheel(1, z0, 9, 6); wheel(-1, z0, 9, 6);
    v.line(-7, 9, z0, 7, 9, z0, IRON_L, "metal");
  });
  [7, 15, 23].forEach(zp => {
    v.box(7, 11, zp - 1, 8, 13, zp + 1, IRON_L, "metal");
    v.box(-8, 11, zp - 1, -7, 13, zp + 1, IRON_L, "metal");
  });
  v.line(8, 12, 7, 8, 12, 23, BRASS_L, "metal");
  v.line(-8, 12, 7, -8, 12, 23, BRASS_L, "metal");

  // ---------- 4. front bogie (smaller wheels) ----------
  v.box(-5, 8, 23, 5, 9, 30, IRON_D, "metal");
  wheel(1, 27, 7, 4); wheel(-1, 27, 7, 4);
  v.line(-7, 7, 27, 7, 7, 27, IRON_L, "metal");

  // ---------- 5. black boiler with brass bands ----------
  hCyl(0, 15, 5, 27, 8, z => (z >= 24 ? "#1f2126" : z % 4 < 2 ? "#26282e" : "#22242a"), "matte");
  ring(0, 15, 8, 9, BRASS, "metal");
  ring(0, 15, 16, 9, BRASS, "metal");
  ring(0, 15, 24, 9, BRASS, "metal");

  // ---------- 6. smokebox door, brass rim, glowing headlamp ----------
  for (let dy = -5; dy <= 5; dy++)
    for (let dx = -5; dx <= 5; dx++)
      if (dx * dx + dy * dy <= 25) v.set(dx, 15 + dy, 27, "#17181c", "matte");
  ring(0, 15, 28, 6, BRASS, "metal");
  v.box(0, 15, 28, 0, 16, 28, IRON_D, "metal");
  v.box(-1, 16, 28, 1, 20, 28, BRASS, "metal");
  v.set(0, 17, 28, "#ffb84d", "emissive");
  v.set(0, 18, 28, "#ffcf7a", "emissive");
  v.set(0, 19, 28, "#ffb84d", "emissive");

  // ---------- 7. flared smokestack, domes, whistle, bell ----------
  v.cylinder(0, 23, 22, 3, 2, BRASS, "metal");     // brass collar
  v.cylinder(0, 25, 22, 2, 4, "#2c2e36", "metal"); // shaft
  v.cylinder(0, 29, 22, 3, 2, "#24262c", "metal"); // flare
  v.cylinder(0, 31, 22, 4, 1, IRON_L, "metal");    // lip
  v.cylinder(0, 23, 12, 3, 4, BRASS, "metal");     // steam dome
  v.sphere(0, 27, 12, 2, BRASS, "metal");
  v.cylinder(0, 23, 17, 2, 3, BRASS_D, "metal");   // sand dome
  v.sphere(0, 25, 17, 1, BRASS_D, "metal");
  v.cylinder(3, 23, 19, 1, 2, BRASS_L, "metal");   // whistle
  v.cylinder(3, 25, 19, 1, 1, BRASS, "metal");
  v.cylinder(-3, 23, 18, 1, 1, BRASS, "metal");    // bell
  v.cylinder(-3, 24, 18, 2, 1, BRASS, "metal");

  // ---------- 8. front buffer beam, buffers, coupling hook ----------
  v.box(-9, 6, 27, 9, 7, 28, IRON_D, "metal");
  v.box(-7, 8, 29, -6, 8, 29, BRASS, "metal");
  v.box(6, 8, 29, 7, 8, 29, BRASS, "metal");
  v.box(0, 4, 28, 0, 5, 29, IRON_L, "metal");

  // ---------- 9. red engineer's cab with glass windows, arched roof ----------
  v.box(-7, 13, -9, 7, 25, 4, CAB_RED, "matte");
  v.box(-7, 26, -8, 7, 26, 3, ROOF, "matte");
  v.box(-6, 27, -8, 6, 27, 3, ROOF, "matte");
  v.box(-5, 28, -8, 5, 28, 3, ROOF, "matte");
  v.box(-4, 29, -7, 4, 29, 2, ROOF, "matte");
  v.box(-2, 30, -7, 2, 30, 2, ROOF, "matte");
  v.box(7, 16, -5, 7, 21, -1, GLASS, "glass");
  v.box(-7, 16, -5, -7, 21, -1, GLASS, "glass");
  v.box(-4, 16, -9, 4, 21, -9, GLASS, "glass");
  v.box(-3, 16, 4, 3, 20, 4, GLASS, "glass");
  v.box(7, 14, 0, 7, 22, 3, CAB_DK, "matte");   // doors
  v.box(-7, 14, 0, -7, 22, 3, CAB_DK, "matte");
  v.box(8, 11, -4, 9, 11, 0, IRON, "metal");    // steps + ladders
  v.box(-9, 11, -4, -8, 11, 0, IRON, "metal");
  v.set(9, 9, -2, IRON_L); v.set(9, 10, -2, IRON_L);
  v.set(-9, 9, -2, IRON_L); v.set(-9, 10, -2, IRON_L);
  v.line(8, 15, 2, 8, 15, -8, BRASS_D, "metal");   // handrails
  v.line(-8, 15, 2, -8, 15, -8, BRASS_D, "metal");

  // ---------- 10. angled iron cowcatcher ----------
  for (let y = 2; y <= 13; y++) {
    const t = y - 2, zF = 34 - t, xh = 7 - Math.floor(t / 2);
    v.box(-xh, y, zF, xh, y, zF + 2, t % 2 ? IRON : IRON_D, "metal");
    v.box(-xh, y, zF, xh, y, zF, IRON_L, "metal");
  }
  [[7, 34], [7, 36], [-7, 34], [-7, 36], [0, 36]].forEach(t => v.set(t[0], 2, t[1], BRASS, "metal"));

  // ---------- 11. open coal tender ----------
  v.box(-6, 5, -16, 6, 8, -40, IRON, "metal");
  v.box(-6, 9, -16, 6, 10, -40, IRON_D, "metal");
  v.hollowBox(-6, 11, -16, 6, 18, -40, IRON, "metal");
  for (let z = -18; z <= -38; z -= 4) {
    v.box(-6, 12, z, -6, 17, z, IRON_L, "metal");
    v.box(6, 12, z, 6, 17, z, IRON_L, "metal");
  }
  v.box(3, 15, -16, 5, 16, -16, BRASS, "metal");          // nameplate
  v.box(-1, 7, -10, 1, 9, -10, IRON, "metal");            // coupling
  v.box(-1, 7, -15, 1, 9, -15, IRON, "metal");
  v.box(0, 8, -10, 0, 8, -15, IRON_L, "metal");
  // heaped, textured coal
  v.box(-5, 11, -39, 5, 15, -17, "#15161a", "matte");
  {
    const shades = ["#0c0d10", "#1e2026", "#0f1013"];
    for (let x = -5; x <= 5; x++)
      for (let y = 11; y <= 15; y++)
        for (let z = -39; z <= -17; z++)
          if (Math.random() < 0.4) v.set(x, y, z, shades[Math.floor(Math.random() * 3)], "matte");
  }
  coalChunk(0, 17, -28, 5);
  coalChunk(0, 16, -21, 4);
  coalChunk(0, 15, -35, 4);
  coalChunk(-2, 14, -31, 3);
  coalChunk(2, 14, -24, 3);
  wheel(1, -20, 6, 3); wheel(-1, -20, 6, 3);
  wheel(1, -36, 6, 3); wheel(-1, -36, 6, 3);
  v.line(-7, 6, -20, 7, 6, -20, IRON_L, "metal");
  v.line(-7, 6, -36, 7, 6, -36, IRON_L, "metal");

  // ---------- 12. billowing steam plume, drifting back & up ----------
  const puffs = [
    [0, 33, 21, 3, "#eef1f4"], [0, 35, 18, 4, "#e2e7ec"],
    [1, 37, 14, 5, "#f2f5f7"], [0, 40, 9, 6, "#dde2e8"],
    [-1, 43, 4, 7, "#edf0f3"], [0, 46, -2, 8, "#e6eaee"],
    [1, 49, -8, 8, "#d9dfe6"], [0, 52, -14, 7, "#eef1f4"],
    [0, 55, -19, 6, "#e3e8ed"]
  ];
  for (const p of puffs) v.sphere(p[0], p[1], p[2], p[3], p[4], "matte");
  v.sphere(5, 28, 13, 2, "#eef1f4", "matte");   // little puffs off the domes
  v.sphere(-5, 27, 15, 1, "#eef1f4", "matte");
}
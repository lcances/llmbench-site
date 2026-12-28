function build(v) {
  // ---------- Island terrain (terraced, 600x400) ----------
  // Outer terraced footprint: x[-30,30], z[-30,30], y[0,5]
  // Tops step down: y=2,4,5 (smaller at top)
  v.box(-30, 0, 0, 30, 0, 5, "#9cc63e");        // base
  v.box(-30, 0, 0, 30, 2, 0, "#5db49e");        // lower terrace
  v.box(-24, 2, 0, 24, 4, 0, "#3ba45a");        // upper step
  v.box(-20, 4, 0, 20, 4, 0, "#18c36b");        // apex
  v.box(30, 0, 0, 50, 0, 5, "#9cc63e");         // right shoulder
  v.box(30, 0, 0, 50, 2, 0, "#5db49e");
  v.box(40, 2, 0, 50, 4, 0, "#3ba45a");

  // Tapering rocky underside descending to y=-20 (roots + foothill)
  v.box(20, -20, 0, 40, 0, 0, "#3a6b47");       // main cliff
  v.box(8, -26, 0, 16, 0, 0, "#2a4640");
  v.box(3, -30, 2, 5, 0, 0, "#1d3a30");

  // Terraces at various x,z
  v.box(-30, -18, 0, 30, -15, 0, "#7c8f6e");
  v.box(-30, -18, 0, 30, -14, 0, "#5d7c58");
  v.box(0, -20, 0, 0, -19, 0, "#8fac86");

  // Trailing roots & hanging vines
  v.box(-40, -24, 50, -40, -20, 0, "#7c5a4e");
  v.line(-45, -22, 55, -45, -20, 55, "#3a6b47");
  v.line(-45, -23, 55, -45, -19, 55, "#5d7c58");

  // ---------- Spring pool --------
  // Pool on the upper island, at (15,0,15)
  v.box(5, -1, 5, 15, 2, 5, "#6f8b5a");
  v.box(5, -1, 5, 15, 3, 5, "#3a6b47");
  v.clear(15, -1, 5);
  v.clear(15, 0, 5);
  v.clear(15, 0, 6);
  v.set(15, 0, 0, "#dd6b4b");

  // ---------- Windmill tower (stone+timber) at (30,8,20) --------
  // Taper: trunk at y=2..20, stone
  v.box(24, 2, 20, 36, 20, 0, "matte");
  v.hollowBox(28, 2, 20, 34, 20, 2, "matte");  // hollow mid
  // Concrete-like base
  v.box(27, -30, 20, 36, 0, 0, "matte");
  v.box(26, -30, 20, 35, 0, 0, "matte");
  // Stone door  y=16..18, x=30..34, z=20
  v.hollowBox(30, 16, 20, 34, 18, 16, "matte");
  v.set(32, 18, 21, "#f5e6c8");                   // warm emissive doorway
  v.line(32, 16, 20, 32, 16, 44, "#3a6b47");     // small arch
  v.line(32, 16, 20, 32, 18, 44, "#3a6b47");
  // Timbered windows x=30..34, z=20, y=20
  v.box(30, 18, 20, 34, 20, 18, "matte");
  v.hollowBox(30, 20, 20, 34, 22, 20, "matte");
  // Cobblestone path up to door
  v.box(27, 22, 20, 34, 24, 20, "matte");
  v.line(30, 24, 22, 30, 26, 22, "#c8a86a");

  // Shingled roof cone above tower
  v.cylinder(30, 22, 20, 3, 18, "#3a6b47", "matte");
  v.cylinder(31.5, 22, 20, 3, 18, "#3a6b47", "matte");
  v.cylinder(29, 22, 20, 3, 18, "#3a6b47", "matte");

  // Windmill axis hub at (30,15,20)
  v.line(30, 15, 20, 30, 15+3, 20, "#f5e6c8");

  // ---------- Four tilted sails from front (toward -z) --------
  // Hub at (30,15,12), axes at 90deg around z axis facing -z
  const hub = (30, 15, 12);
  const R = 4;
  for (let i = 0; i < 4; i++) {
    const a = (i * 90) * (Math.PI / 180);
    const c = Math.cos(a), sx = Math.sin(a);
    const cx = hub[0] + c * R;
    const cy = hub[1];
    const cz = hub[2] + sx * R;
    const dx = c * 2 + sx * 3;
    const dz = -2 * sx;
    v.box(cx + 1, cy + 2, cz - 1, cx + 3, cy + 4, cz - 3, "matte");
    v.box(cx - 1, cy - 2, cz + 1, cx + 1, cy + 2, cz + 3, "matte");
    v.set(cx + 2, cy, cz, "#f5e6c8");
  }

  // Sail 1: wood frame
  v.box(35, 14, 10, 39, 16, 14, "metal");
  v.box(37, 14, 12, 38, 16, 12, "metal");
  v.box(36, 14, 10, 37, 16, 14, "metal");
  v.box(36, 14, 12, 37, 16, 12, "metal");
  // Sail 2: canvas
  v.box(53, 14, 10, 59, 16, 14, "glass");
  v.box(55, 14, 12, 58, 16, 12, "glass");
  v.box(54, 14, 10, 56, 16, 14, "glass");
  v.box(56, 14, 12, 57, 16, 12, "glass");
  // Sail 3: wood
  v.box(70, 14, 10, 75, 16, 14, "metal");
  v.box(72, 14, 12, 73, 16, 12, "metal");
  v.box(71, 14, 10, 74, 16, 14, "metal");
  v.box(73, 14, 12, 74, 16, 12, "metal");
  // Sail 4: canvas
  v.box(86, 14, 10, 91, 16, 14, "glass");
  v.box(93, 14, 12, 90, 16, 12, "glass");
  v.box(92, 14, 10, 89, 16, 14, "glass");
  v.box(90, 14, 12, 91, 16, 12, "glass");

  // ---------- Additional foliage --------
  // Tall tree at (20, 22, 30)
  v.box(15, 18, 27, 25, 24, 30, "#3a6b47");
  v.box(17, 20, 29, 23, 26, 31, "#7c8f6e");
  v.box(16, 22, 30, 18, 28, 32, "#5d7c58");
  v.cylinder(20, 28, 30, 4, 3, "#3a6b47");
  // Bush at (5, 30, 25)
  v.box(3, 26, 23, 7, 29, 27, "#7c8f6e");
  v.box(5, 28, 25, 7, 31, 27, "#5d7c58");
  v.box(5, 30, 25, 5, 33, 27, "#7c8f6e");
  // Rock at (40, 10, 10)
  v.box(38, 8, 8, 42, 10, 12, "#2a4640");
  v.box(40, 10, 8, 44, 12, 10, "#2a4640");

  // ---------- White foam at waterfall lip --------
  for (let y = -2; y <= 0; y++) {
    v.set(15, y, 5, "#f5e6c8");
  }
}
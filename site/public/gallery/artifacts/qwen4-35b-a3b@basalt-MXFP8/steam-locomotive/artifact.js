function build(v) {
  // ---------- palette ----------
  const IRON = "#2c2d31", IRON_D = "#1d1e21", IRON_L = "#3d3f45";
  const STEEL = "#9aa3aa", STEEL_D = "#5f666c";
  const BRASS = "#c9a63a", BRASS_D = "#8e731f";
  const RED = "#a8241d", RED_D = "#7a1a15";
  const GREEN = "#1f4a34", GREEN_D = "#153424";
  const CREAM = "#e8dcbb";
  const GLASS = "#a9ccdc";
  const ROOF = "#26272b";
  const COPPER = "#a8632f";
  const COAL = ["#131316", "#1a1b1f", "#0e0e10", "#232429"];
  const GRASSC = ["#5d6b3c", "#556239", "#68763f", "#4e5a34", "#6d7448"];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const set = (x, y, z, c, m) => v.set(x, y, z, c, m);

  // ---------- shape helpers ----------
  function zTube(cx, cy, z0, z1, r, c, m) {
    const R = Math.ceil(r);
    for (let z = z0; z <= z1; z++)
      for (let dx = -R; dx <= R; dx++)
        for (let dy = -R; dy <= R; dy++)
          if (dx * dx + dy * dy <= r * r + 0.35) set(cx + dx, cy + dy, z, c, m);
  }
  function zRing(cx, cy, z, r, c, m) {
    const R = Math.ceil(r);
    for (let dx = -R; dx <= R; dx++)
      for (let dy = -R; dy <= R; dy++) {
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d <= r + 0.2 && d >= r - 1.15) set(cx + dx, cy + dy, z, c, m);
      }
  }
  function disc(cx, cy, z, r, c, m) {
    const R = Math.ceil(r);
    for (let dx = -R; dx <= R; dx++)
      for (let dy = -R; dy <= R; dy++)
        if (dx * dx + dy * dy <= r * r + 0.3) set(cx + dx, cy + dy, z, c, m);
  }
  function yRing(cx, y, cz, r, c, m) {
    const R = Math.ceil(r);
    for (let dx = -R; dx <= R; dx++)
      for (let dz = -R; dz <= R; dz++) {
        const d = Math.sqrt(dx * dx + dz * dz);
        if (d <= r + 0.2 && d >= r - 0.95) set(cx + dx, y, cz + dz, c, m);
      }
  }
  function wheel(cx, cy, cz, r, spokes) {
    const R = Math.ceil(r), step = Math.PI / spokes;
    for (let dx = -R; dx <= R; dx++) {
      for (let dy = -R; dy <= R; dy++) {
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > r + 0.32) continue;
        let c, m = "matte";
        if (d > r + 0.02) { c = STEEL_D; m = "metal"; }
        else if (d > r - 1.2) c = RED;
        else if (d <= 1.4) { c = BRASS; m = "metal"; }
        else {
          const a = Math.atan2(dy, dx);
          const k = Math.round(a / step);
          if (Math.abs(a - k * step) * d > 0.55) continue;
          c = RED;
        }
        set(cx, cy + dy, cz + dx, c, m);
      }
    }
  }

  // ================= GROUND =================
  for (let x = -34; x <= 34; x++)
    for (let z = -58; z <= 54; z++) set(x, -1, z, pick(GRASSC), "matte");
  for (let i = 0; i < 260; i++) {
    const x = Math.floor(Math.random() * 69) - 34;
    const z = Math.floor(Math.random() * 113) - 58;
    set(x, 0, z, pick(GRASSC), "matte");
  }

  // ================= BALLAST, SLEEPERS, RAILS =================
  const GRAVEL = ["#7d7871", "#6e6a64", "#8a847c", "#615d58", "#756f68"];
  for (let x = -11; x <= 11; x++)
    for (let z = -52; z <= 46; z++) set(x, 0, z, pick(GRAVEL), "matte");
  for (let i = 0; i < 180; i++) {
    const x = Math.floor(Math.random() * 23) - 11;
    const z = Math.floor(Math.random() * 99) - 52;
    set(x, 1, z, pick(GRAVEL), "matte");
  }
  const WOOD = ["#4a3524", "#533c28", "#412f1f"];
  for (let z = -52; z <= 46; z += 4) v.box(-4, 1, z, 4, 1, z, pick(WOOD), "matte");
  for (let z = -52; z <= 46; z++) {
    for (const x of [-3, 3]) {
      set(x, 2, z, STEEL_D, "metal");
      set(x, 3, z, STEEL, "metal");
    }
  }

  // ================= CHASSIS / FOOTPLATE =================
  v.box(-7, 15, -18, 7, 15, 27, GREEN, "matte");
  v.box(-2, 11, -18, 2, 14, 27, IRON_D, "metal");
  v.box(-4, 12, -14, 4, 14, -4, IRON_D, "metal"); // firebox casing
  for (let z = -18; z <= 27; z++) { set(7, 15, z, BRASS_D, "metal"); set(-7, 15, z, BRASS_D, "metal"); }

  // ================= BUFFER BEAM, BUFFERS, COWCATCHER =================
  v.box(-7, 13, 28, 7, 17, 30, RED_D, "matte");
  v.box(-7, 17, 28, 7, 17, 30, IRON_D, "metal");
  for (const sx of [-1, 1]) {
    zTube(sx * 5, 15, 31, 32, 1.4, STEEL, "metal");
    disc(sx * 5, 15, 33, 1.5, STEEL_D, "metal");
  }
  v.box(-1, 13, 31, 1, 15, 32, IRON_D, "metal"); // coupling hook
  for (let y = 4; y <= 14; y++) {
    const t = (y - 4) / 10;
    const zf = 40 - Math.round(t * 9);
    const half = 7 - Math.round(t * 3);
    for (let z = 31; z <= zf; z++)
      for (let x = -half; x <= half; x++)
        set(x, y, z, (x + 30) % 2 === 0 ? IRON : IRON_D, "metal");
  }
  for (let x = -7; x <= 7; x++) v.line(x, 4, 40, x, 14, 31, IRON_L, "metal");
  for (let y = 5; y <= 13; y += 2) {
    const t = (y - 4) / 10;
    const zt = 40 - Math.round(t * 9);
    const half = 7 - Math.round(t * 3);
    v.line(-half, y, zt, half, y, zt, IRON_D, "metal");
  }

  // ================= CYLINDERS =================
  for (const sx of [-1, 1]) {
    zTube(sx * 5, 8, 19, 26, 2.4, IRON, "metal");
    zRing(sx * 5, 8, 20, 2.4, BRASS_D, "metal");
    disc(sx * 5, 8, 26, 2.3, IRON_L, "metal");
    disc(sx * 5, 8, 27, 0.9, BRASS, "metal");
  }

  // ================= WHEELS =================
  for (const sx of [-1, 1]) {
    for (const z of [0, -9]) wheel(sx * 3, 9, z, 5, 8);
    for (const z of [14, 20]) wheel(sx * 3, 7, z, 3, 6);
    for (const z of [0, -9]) set(sx * 3, 6, z, BRASS_D, "metal"); // crank pins
  }

  // ================= SIDE RODS =================
  for (const sx of [-1, 1]) {
    v.box(sx * 4, 6, -9, sx * 4, 6, 0, STEEL, "metal");
    v.box(sx * 4, 6, 0, sx * 4, 6, 1, STEEL, "metal");
    v.line(sx * 4, 6, 0, sx * 4, 8, 19, STEEL, "metal");   // main rod
    v.box(sx * 4, 11, -1, sx * 4, 11, 19, STEEL_D, "metal"); // valve rod
    v.line(sx * 4, 11, -1, sx * 4, 7, -4, STEEL_D, "metal");
    v.line(sx * 6, 13, 24, sx * 6, 13, -14, COPPER, "metal"); // pipe
  }

  // ================= BOILER =================
  zTube(0, 19, -6, 19, 5, "#26272b", "metal");
  zTube(0, 19, 20, 26, 5.5, "#1b1c1f", "metal");
  for (const z of [16, 10, 5, 0, -3]) zRing(0, 19, z, 5, BRASS, "metal");
  zRing(0, 19, 19, 5, BRASS_D, "metal");
  for (const sx of [-1, 1]) {
    v.line(sx * 5, 21, 18, sx * 5, 21, -4, BRASS_D, "metal");
    v.line(sx * 4, 23, 18, sx * 4, 23, -4, BRASS_D, "metal");
  }
  // domes / whistle
  v.sphere(0, 25, 13, 2.6, BRASS, "metal");
  v.sphere(0, 24, 2, 2.1, BRASS_D, "metal");
  for (let y = 24; y <= 27; y++) set(3, y, 9, BRASS, "metal");
  v.sphere(3, 28, 9, 1, BRASS, "metal");

  // ================= SMOKEBOX DOOR =================
  disc(0, 19, 27, 5.2, "#141518", "metal");
  zRing(0, 19, 27, 4.3, BRASS_D, "metal");
  disc(0, 19, 27, 1.0, BRASS, "metal");
  v.line(0, 19, 27, 0, 23, 27, BRASS_D, "metal");

  // ================= HEADLAMP =================
  v.box(-2, 25, 24, 2, 29, 27, GREEN_D, "matte");
  v.box(-3, 30, 23, 3, 30, 28, IRON_D, "metal");
  for (let x = -1; x <= 1; x++)
    for (let y = 26; y <= 28; y++) set(x, y, 27, "#ffd489", "emissive");

  // ================= SMOKESTACK =================
  for (let y = 25; y <= 31; y++) {
    const r = y <= 26 ? 1.8 : y === 27 ? 1.9 : y <= 29 ? 2.1 : 3.1;
    yRing(0, y, 23, r, "#191a1d", "metal");
  }
  yRing(0, 28, 23, 2.2, BRASS_D, "metal");
  yRing(0, 31, 23, 3.2, IRON_L, "metal");
  for (let dx = -3; dx <= 3; dx++)
    for (let dz = -3; dz <= 3; dz++)
      if (dx * dx + dz * dz <= 9) set(dx, 31, 23 + dz, "#0c0c0e", "matte");

  // ================= CAB =================
  v.hollowBox(-6, 15, -16, 6, 25, -6, GREEN, "matte");
  for (let x = -5; x <= 5; x++)
    for (let y = 16; y <= 24; y++)
      for (let z = -15; z <= -7; z++) v.clear(x, y, z);
  for (let x = -2; x <= 2; x++)
    for (let y = 16; y <= 20; y++) v.clear(x, y, -16);
  // windows
  for (const sx of [-1, 1])
    for (let z = -13; z <= -9; z++)
      for (let y = 20; y <= 23; y++) set(sx * 6, y, z, GLASS, "glass");
  for (const sx of [-1, 1])
    for (let y = 20; y <= 23; y++) set(sx * 4, y, -16, GLASS, "glass");
  // lining
  for (let z = -16; z <= -6; z++) { set(6, 18, z, CREAM, "matte"); set(-6, 18, z, CREAM, "matte"); }
  // arched roof
  for (let x = -7; x <= 7; x++) {
    const h = 26 + Math.round(0.42 * Math.sqrt(Math.max(0, 49 - x * x)));
    for (let y = 26; y <= h + 1; y++) v.box(x, y, -17, x, y, -5, ROOF, "matte");
  }
  for (let z = -17; z <= -5; z++) { set(7, 26, z, BRASS_D, "metal"); set(-7, 26, z, BRASS_D, "metal"); }
  // interior
  v.box(-2, 16, -13, 2, 17, -11, "#5a3a26", "matte");
  for (let y = 17; y <= 20; y++) set(1, y, -9, BRASS, "metal");
  v.sphere(0, 18, -7, 1.4, "#ff8a3a", "emissive");
  set(-3, 20, -8, "#ffcf7d", "emissive");
  // steps
  v.box(-2, 12, -17, 2, 12, -17, IRON_D, "metal");
  v.box(-2, 10, -17, 2, 10, -17, IRON_D, "metal");

  // ================= COUPLING =================
  v.line(0, 14, -16, 0, 14, -21, STEEL_D, "metal");
  v.box(-1, 13, -20, 1, 15, -19, IRON_D, "metal");
  for (const sx of [-1, 1]) {
    zTube(sx * 4, 17, -21, -19, 1.3, STEEL, "metal");
    disc(sx * 4, 17, -22, 1.4, STEEL_D, "metal");
  }

  // ================= TENDER =================
  v.hollowBox(-6, 15, -44, 6, 24, -22, GREEN, "matte");
  for (let x = -5; x <= 5; x++)
    for (let y = 16; y <= 24; y++)
      for (let z = -43; z <= -23; z++) v.clear(x, y, z);
  v.box(-4, 13, -44, 4, 14, -22, IRON_D, "metal");
  for (let z = -43; z <= -23; z++) { set(6, 19, z, CREAM, "matte"); set(-6, 19, z, CREAM, "matte"); }
  for (const sx of [-1, 1]) for (const z of [-26, -34, -42]) wheel(sx * 3, 7, z, 3, 6);
  // coal heap
  for (let x = -5; x <= 5; x++)
    for (let z = -43; z <= -23; z++) {
      const top = 20 + Math.round(2.2 * Math.max(0, 1 - (x * x) / 36)) + Math.round(Math.random());
      for (let y = 18; y <= top; y++) set(x, y, z, pick(COAL), "matte");
      if (Math.random() < 0.18) set(x, top + 1, z, pick(COAL), "matte");
    }
  // rear lamp
  v.box(-1, 18, -46, 1, 21, -46, IRON_D, "metal");
  set(0, 19, -46, "#ffcf7d", "emissive");
  set(0, 20, -46, "#ffcf7d", "emissive");

  // ================= STEAM PLUME =================
  const PLUME = ["#f2f3f5", "#e2e4e7", "#cfd2d6", "#b9bcc0"];
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const cx = Math.round((Math.random() - 0.5) * (1 + t * 4));
    const cy = Math.round(33 + i * 2.1);
    const cz = Math.round(24 - i * 3.1);
    const r = 1.6 + t * 5.4 + Math.random() * 0.6;
    const base = i < 3 ? ["#6a6c70", "#7c7e82", "#8d8f93"] : i < 6 ? ["#a9acb0", "#bdbfc3"] : PLUME;
    v.sphere(cx, cy, cz, r, pick(base), "matte");
    for (let k = 0; k < 3; k++) {
      v.sphere(
        cx + Math.round((Math.random() - 0.5) * r * 1.5),
        cy + Math.round(Math.random() * r * 0.9),
        cz - Math.round(Math.random() * r * 1.3),
        Math.max(1, r * 0.55),
        pick(base),
        "matte"
      );
    }
  }
  // cylinder drips of steam
  for (const sx of [-1, 1]) {
    v.sphere(sx * 6, 6, 27, 1.2, "#dcdfe2", "matte");
    v.sphere(sx * 6, 8, 29, 1.0, "#eef0f2", "matte");
  }
}
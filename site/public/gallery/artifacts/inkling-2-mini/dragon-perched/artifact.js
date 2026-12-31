function build(v) {
  const R = Math.random;
  const pick = (a) => a[Math.floor(R() * a.length)];
  const TAU = Math.PI * 2;

  const STONE = "#8a8a84";
  const STONE_DARK = "#6f6f69";
  const STONE_LIGHT = "#96958e";
  const MOSS = "#5d7048";
  const MOSS_D = "#4c5f3a";
  const LEAF = ["#4f8f3c", "#5ea24a", "#6fbf55", "#3a6b2e"];
  const GROUND = "#3d4736";
  const DRAGON = "#2c6e4d";
  const DRAGON_DARK = "#1d4a36";
  const DRAGON_LIGHT = "#3f8a62";
  const BELLY = "#e9d8a4";
  const BONE = "#e6dcc0";
  const MEMBRANE = "#8a3244";
  const MEMBRANE_DARK = "#652433";
  const RIB = "#e3d5b0";
  const RIDGE = "#143627";
  const FIRE = ["#ffd23f", "#ff9a2a", "#ff6a1f"];

  // helpers
  const sp = (x, y, z, r, c, m) => v.sphere(Math.round(x), Math.round(y), Math.round(z), Math.max(1, Math.round(r)), c, m);
  const ln = (x0, y0, z0, x1, y1, z1, c, m) => v.line(Math.round(x0), Math.round(y0), Math.round(z0), Math.round(x1), Math.round(y1), Math.round(z1), c, m);

  // ---------- ground ----------
  v.cylinder(0, 0, 0, 26, 1, GROUND);
  for (let i = 0; i < 30; i++) {
    const a = R() * TAU;
    const d = 16.5 + R() * 8.5;
    v.set(Math.round(d * Math.cos(a)), 1, Math.round(d * Math.sin(a)), pick(LEAF));
  }

  // mini ruined stubs
  v.cylinder(17, 0, -6, 4, 4, STONE_DARK);
  v.set(17, 3, -6, MOSS);
  v.cylinder(-17, 0, -5, 3, 5, STONE_DARK);
  v.set(-17, 4, -5, MOSS);

  // ---------- tower ----------
  v.cylinder(0, 1, 0, 14, 2, STONE_DARK);
  v.cylinder(0, 3, 0, 12, 17, STONE);
  v.cylinder(0, 20, 0, 11, 16, "#82827d");
  v.cylinder(0, 36, 0, 12, 3, STONE_LIGHT);
  v.cylinder(0, 39, 0, 11, 3, "#8f8f88");

  // surface variation
  for (let i = 0; i < 80; i++) {
    const y = 2 + Math.floor(R() * 33);
    const radius = y < 20 ? 12 : 11;
    const a = R() * TAU;
    v.set(Math.round((radius + 0.3) * Math.cos(a)), y, Math.round((radius + 0.3) * Math.sin(a)), pick(["#7b7b75", "#92928b", "#76766f", "#86867f"]));
  }
  // moss specks
  for (let i = 0; i < 55; i++) {
    const y = 2 + Math.floor(R() * 34);
    const radius = y < 20 ? 12 : 11;
    const a = R() * TAU;
    v.set(Math.round((radius + 0.3) * Math.cos(a)), y, Math.round((radius + 0.3) * Math.sin(a)), pick([MOSS, MOSS_D, "#6b7d50"]));
  }
  // weather streaks
  for (const deg of [30, 150, 200, 330]) {
    const a = deg * Math.PI / 180;
    for (let y = 5; y < 34; y += 2) {
      if (R() < 0.35) continue;
      const radius = y < 20 ? 12 : 11;
      v.set(Math.round((radius + 0.3) * Math.cos(a)), y, Math.round((radius + 0.3) * Math.sin(a)), "#69695f");
    }
  }

  // crenellations (broken front-left & front-right)
  const broken = new Set([1, 2]);
  for (let k = 0; k < 8; k++) {
    if (broken.has(k)) continue;
    const a = (k * 45 + 22.5) * Math.PI / 180;
    const cx = Math.round(10.5 * Math.cos(a));
    const cz = Math.round(10.5 * Math.sin(a));
    const half = (k === 3);
    const y1 = half ? 43 : 44;
    v.box(cx - 1, 42, cz - 1, cx + 1, y1, cz + 1, STONE_LIGHT);
    v.set(cx, y1, cz, MOSS);
  }
  // broken merlon chunk on ledge
  v.box(1, 41, 8, 3, 42, 10, "#7d7d77");
  v.box(-3, 41, 9, 0, 41, 10, "#73736d");

  // floor moss
  for (let i = 0; i < 22; i++) {
    const a = R() * TAU;
    const r = 4 + R() * 6;
    v.set(Math.round(r * Math.cos(a)), 42, Math.round(r * Math.sin(a)), pick([MOSS, MOSS_D]));
  }

  // ---------- arched doorway (front) ----------
  for (let x = -2; x <= 2; x++)
    for (let y = 3; y <= 7; y++)
      for (let z = 9; z <= 12; z++) v.clear(x, y, z);
  for (let x = -1; x <= 1; x++)
    for (let z = 9; z <= 12; z++) v.clear(x, 8, z);
  for (let z = 9; z <= 12; z++) v.clear(0, 9, z);
  v.box(-2, 3, 9, 2, 7, 9, "#241a12");
  v.set(0, 10, 11, MOSS);
  v.set(0, 10, 12, MOSS);

  // back window
  for (let x = -1; x <= 1; x++)
    for (let y = 28; y <= 30; y++)
      for (let z = -12; z <= -9; z++) v.clear(x, y, z);
  v.box(-1, 28, -9, 1, 30, -9, "#1a130f");
  v.set(0, 29, -10, "#ffb52e", "emissive");

  // right window
  for (let z = -1; z <= 1; z++)
    for (let y = 26; y <= 29; y++)
      for (let x = 9; x <= 12; x++) v.clear(x, y, z);
  v.box(9, 26, -1, 9, 29, 1, "#1a130f");
  v.set(10, 27, 0, "#ffb52e", "emissive");

  // rubble at base
  for (let i = 0; i < 16; i++) {
    const a = R() * TAU;
    const d = 15.5 + R() * 6;
    const x = Math.round(d * Math.cos(a));
    const z = Math.round(d * Math.sin(a));
    const sh = R() < 0.55 ? 1 : 2;
    const c = (i === 3 || i === 11) ? "#6b4534" : pick(["#7c7c76", "#6f6f69", "#83837d", "#64645e"]);
    v.box(x - sh, 1, z - sh, x + sh, 2, z + sh, c);
  }

  // ---------- creeping vines ----------
  function vine(pts) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0, z0] = pts[i];
      const [x1, y1, z1] = pts[i + 1];
      v.line(x0, y0, z0, x1, y1, z1, "#3a6b2e");
      for (let t = 0.1; t < 1; t += 0.11) {
        if (R() < 0.5) continue;
        const lx = Math.round(x0 + (x1 - x0) * t + (R() - 0.5) * 1.8);
        const ly = Math.round(y0 + (y1 - y0) * t + (R() - 0.5) * 1.0);
        const lz = Math.round(z0 + (z1 - z0) * t + (R() - 0.5) * 1.8);
        v.set(lx, ly, lz, pick(LEAF));
      }
    }
    for (const [x, y, z] of pts) v.sphere(x, y, z, 1, "#3a6b2e");
  }
  vine([[-8, 3, 10], [-7.5, 12, 9.8], [-6, 22, 9.7], [-5.5, 32, 9.7]]);
  vine([[8.5, 3, 10.2], [7.5, 14, 10], [5.5, 24, 10.3]]);
  vine([[3, 3, 11.5], [2.5, 9, 11.5], [1, 13, 11.5]]);

  // ---------- dragon tail (coiled around tower) ----------
  const tailPts = [
    [0, 46, -7.5, 2.2], [-4.5, 44, -11, 2.0], [-9, 41.5, -11, 1.8], [-12.5, 39.5, -7.5, 1.6],
    [-13.5, 37, -0.5, 1.4], [-12, 34.5, 5, 1.2], [-8, 32.5, 10.5, 1.1], [-2, 31, 12, 1.0],
    [4.5, 30, 11.5, 0.9], [10, 29, 6.5, 0.8], [11.5, 27.5, 0, 0.7], [9, 26, -7.5, 0.6], [4, 24.5, -10.5, 0.5]
  ];
  for (const [x, y, z, r] of tailPts) sp(x, y, z, r, DRAGON);
  for (const i of [0, 2, 4, 6, 8, 11]) {
    const [x, y, z, r] = tailPts[i];
    v.set(Math.round(x), Math.round(y + r) + 1, Math.round(z), RIDGE);
  }
  // tail spade
  sp(4, 24, -10, 1, RIDGE);
  v.set(4, 26, -10, BONE); v.set(4, 22, -10, BONE);
  v.set(2, 24, -10, BONE); v.set(6, 24, -10, BONE);
  v.set(4, 24, -12, BONE); v.set(4, 24, -8, BONE);
  v.set(4, 24, -10, DRAGON_DARK);

  // ---------- wings (ribbed bat wings) ----------
  function wing(side, rootY, rootZ, tipMag, tipY, tipZ, botBase, botTip, scallop, phase) {
    const rootX = side * 2.5;
    for (let ax = 3; ax <= tipMag; ax++) {
      const t = (ax - 2.5) / (tipMag - 2.5);
      const topY = Math.round(rootY + (tipY - rootY) * t);
      const z = Math.round(rootZ + (tipZ - rootZ) * t);
      const botY = Math.round((botBase + (botTip - botBase) * t) - scallop * Math.abs(Math.sin(t * Math.PI * 3 + phase)));
      for (let y = botY; y <= topY; y++) {
        const c = R() < 0.12 ? MEMBRANE_DARK : MEMBRANE;
        v.set(side * ax, y, z, c);
        v.set(side * ax, y, z - 1, R() < 0.5 ? MEMBRANE_DARK : MEMBRANE);
      }
    }
    // ribs
    for (const tr of [0.28, 0.5, 0.75, 1.0]) {
      const m = 2.5 + (tipMag - 2.5) * tr;
      const bY = Math.round((botBase + (botTip - botBase) * tr) - scallop * Math.abs(Math.sin(tr * Math.PI * 3 + phase)));
      const z = Math.round(rootZ + (tipZ - rootZ) * tr);
      ln(rootX, rootY, rootZ, side * m, bY, z, RIB);
    }
    // leading arm bone
    ln(rootX, rootY, rootZ, side * tipMag, tipY, tipZ, RIB);
    // shoulder root
    sp(side * 3, rootY, rootZ, 2, DRAGON_DARK);
  }
  wing(-1, 56.5, 1.5, 23, 63, -3.5, 47.5, 47.0, 3.5, 0.5);
  wing(1, 56.5, 1.5, 23, 66.5, -4.5, 48.5, 48.0, 3.0, 1.9);

  // ---------- body ----------
  sp(0, 47, -3, 3, DRAGON);       // hips
  sp(0, 50, 0, 3, DRAGON);        // torso
  sp(0, 52, 4, 3, DRAGON);        // chest
  sp(0, 45, 0, 2, BELLY);         // belly low
  sp(0, 48, 2, 2, BELLY);         // belly mid
  sp(0, 51, 5, 2, BELLY);         // belly chest

  // legs & feet
  for (const s of [-1, 1]) {
    sp(5 * s, 45, -3, 3, DRAGON);                 // rear haunch
    sp(7 * s, 43, -1, 2, DRAGON_LIGHT);           // rear foot
    v.set(8 * s, 42, -1, BONE);                   // rear claws
    v.set(7 * s, 42, -3, BONE);
    sp(4 * s, 46, 4, 2, DRAGON);                  // front thigh
    ln(4 * s, 46, 4, 6 * s, 43, 7, DRAGON_DARK);  // front shin
    sp(6 * s, 43, 7, 2, DRAGON_LIGHT);            // front foot
    v.set(5 * s, 42, 9, BONE);                    // front claws
    v.set(6 * s, 42, 9, BONE);
    v.set(7 * s, 42, 9, BONE);
  }

  // neck
  sp(0, 55, 6, 2, DRAGON);
  sp(0, 57, 8, 2, DRAGON);
  sp(0, 59, 9, 2, DRAGON);

  // head
  sp(0, 60, 10, 2, DRAGON);                                // skull
  v.box(-1, 59, 11, 1, 61, 14, DRAGON);                    // snout
  v.box(-1, 60, 15, 1, 61, 15, DRAGON_DARK);               // nose tip
  v.set(-1, 61, 14, "#14231a");                            // nostrils
  v.set(1, 61, 14, "#14231a");
  v.set(0, 62, 13, BONE);                                  // nose horn
  v.set(0, 63, 12, BONE);
  ln(0, 58, 11, 0, 57, 16, DRAGON_DARK);                   // lower jaw
  v.set(-1, 58, 13, BONE);                                 // upper teeth
  v.set(1, 58, 13, BONE);
  v.set(-1, 58, 15, BONE);
  v.set(1, 58, 15, BONE);
  v.set(0, 58, 16, BONE);                                  // lower tooth
  ln(-2, 62, 9, -4, 66, 6, BONE);                          // left horn
  ln(2, 62, 9, 4, 66, 6, BONE);                            // right horn
  ln(0, 62, 9, 0, 64, 7, BONE);                            // crest horn
  v.set(-2, 61, 9, RIDGE);                                 // brows
  v.set(2, 61, 9, RIDGE);
  v.set(-2, 60, 10, "#ffb62e", "emissive");                // eyes
  v.set(-2, 60, 11, "#ffb62e", "emissive");
  v.set(2, 60, 10, "#ffb62e", "emissive");
  v.set(2, 60, 11, "#ffb62e", "emissive");

  // spine crest + spikes
  ln(0, 50, -3, 0, 61, 9, RIDGE);
  v.set(0, 51, -2, BONE);
  v.set(0, 56, 4, BONE);
  v.set(0, 60, 8, BONE);
  v.set(0, 62, 6, BONE);

  // ---------- fiery breath ----------
  v.set(0, 58, 15, "#ffd23f", "emissive");
  for (let z = 16; z <= 25; z++) {
    const t = (z - 16) / 9;
    const size = Math.max(0, Math.round(3 - 2.4 * t));
    if (size === 0) continue;
    const cy = 58.5 - 1.7 * t;
    for (let dx = -size; dx <= size; dx++) {
      for (let dy = -size; dy <= size; dy++) {
        if (Math.abs(dx) + Math.abs(dy) > size + 1) continue;
        if (R() < 0.18) continue;
        v.set(dx, Math.round(cy + dy), z, pick(FIRE), "emissive");
      }
    }
  }
  for (let i = 0; i < 16; i++) {
    const ex = Math.round((R() - 0.5) * 8);
    const ey = Math.round(55 + R() * 9);
    const ez = 17 + Math.floor(R() * 10);
    v.set(ex, ey, ez, pick(FIRE), "emissive");
  }
}
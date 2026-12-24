function build(v) {
  const lerp = (a, b, t) => a + (b - a) * t;
  const hash2 = (a, b) => {
    const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
    return s - Math.floor(s);
  };
  function setVox(x, y, z, c, m) {
    x = Math.round(x); y = Math.round(y); z = Math.round(z);
    if (m) v.set(x, y, z, c, m); else v.set(x, y, z, c);
  }
  function ball(cx, cy, cz, r, c, m) {
    for (let x = Math.ceil(cx - r); x <= Math.floor(cx + r); x++)
      for (let y = Math.ceil(cy - r); y <= Math.floor(cy + r); y++)
        for (let z = Math.ceil(cz - r); z <= Math.floor(cz + r); z++) {
          const dx = x - cx, dy = y - cy, dz = z - cz;
          if (dx * dx + dy * dy + dz * dz <= r * r + 0.01) setVox(x, y, z, c, m);
        }
  }
  function ell(cx, cy, cz, rx, ry, rz, c, m) {
    for (let x = Math.ceil(cx - rx); x <= Math.floor(cx + rx); x++)
      for (let y = Math.ceil(cy - ry); y <= Math.floor(cy + ry); y++)
        for (let z = Math.ceil(cz - rz); z <= Math.floor(cz + rz); z++) {
          const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2;
          if (d <= 1) setVox(x, y, z, c, m);
        }
  }
  function seg(p0, p1, r, c, m) {
    const d = Math.hypot(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]);
    const steps = Math.max(1, Math.ceil(d * 2));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      ball(lerp(p0[0], p1[0], t), lerp(p0[1], p1[1], t), lerp(p0[2], p1[2], t), r, c, m);
    }
  }
  function taperedPolyline(pts, r0, r1, c, m) {
    for (let i = 0; i < pts.length - 1; i++) {
      const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1], pts[i + 1][2] - pts[i][2]);
      const steps = Math.max(1, Math.ceil(d * 2));
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const g = (i + t) / (pts.length - 1);
        ball(lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t), lerp(pts[i][2], pts[i + 1][2], t), lerp(r0, r1, g), c, m);
      }
    }
  }

  const STONE = ["#8a8d89", "#7b7f7c", "#999c96", "#6f7370"];
  const GREEN = "#2e7d4f", GREEN_D = "#216640", GREEN_L = "#4aa268";
  const BONE = "#e8ddc0", BELLY = "#e3d3a0", BRONZE = "#9a7a3d";

  // Ground
  v.box(-28, -2, -28, 28, -1, 28, "#4d4437");
  for (let i = 0; i < 420; i++) {
    const x = Math.floor(Math.random() * 53) - 26;
    const z = Math.floor(Math.random() * 53) - 26;
    if (x * x + z * z < 17 * 17) continue;
    const pick = Math.random();
    setVox(x, 0, z, pick < 0.45 ? "#5a6b38" : pick < 0.75 ? "#6b5b40" : "#7d807a");
  }
  v.box(-2, 0, 13, 2, 0, 20, "#8f9290");
  v.box(-3, 0, 13, 3, 0, 13, "#9a9d99");

  // Foundation and circular turret wall
  v.cylinder(0, -2, 0, 15, 3, "#5f6360");
  v.cylinder(0, 1, 0, 14, 2, "#6f7370");
  for (let y = 3; y <= 37; y++) {
    for (let a = 0; a < 360; a += 4) {
      const rad = a * Math.PI / 180, c = Math.cos(rad), s = Math.sin(rad);
      const h = hash2(y, a);
      const col = y % 6 === 0 ? "#6e7270" : h < 0.5 ? STONE[0] : h < 0.78 ? STONE[1] : STONE[2];
      setVox(11 * c, y, 11 * s, col);
      setVox(12 * c, y, 12 * s, col);
    }
  }
  for (const [bx, bz] of [[9, 9], [-9, 9], [9, -9], [-9, -9]]) {
    v.box(bx - 1, 1, bz - 1, bx + 1, 26, bz + 1, "#787c79");
    v.box(bx - 1, 27, bz - 1, bx + 1, 27, bz + 1, "#959893");
  }
  for (let x = -11; x <= 11; x++)
    for (let z = -11; z <= 11; z++)
      if (x * x + z * z <= 121) setVox(x, 38, z, hash2(x, z) < 0.5 ? "#7c807d" : "#6b6f6c");

  // Broken parapet / crenellations
  for (let a = 0; a < 360; a += 4) {
    const rad = a * Math.PI / 180;
    setVox(11 * Math.cos(rad), 39, 11 * Math.sin(rad), "#8a8d89");
    setVox(12 * Math.cos(rad), 39, 12 * Math.sin(rad), "#8a8d89");
    const segId = Math.floor(a / 12);
    if (segId % 7 === 3) continue;
    const hgt = segId % 3 === 0 ? 3 : 2;
    for (let y = 40; y < 40 + hgt; y++) {
      setVox(11 * Math.cos(rad), y, 11 * Math.sin(rad), "#8f9290");
      setVox(12 * Math.cos(rad), y, 12 * Math.sin(rad), "#8f9290");
      if (hash2(a, y) < 0.18) setVox(12 * Math.cos(rad), y, 12 * Math.sin(rad), "#4e7d36");
    }
  }
  v.box(6, 39, -4, 7, 39, -3, "#7b7f7c");

  // Windows
  function windowAt(deg, yBase, bright) {
    const rad = deg * Math.PI / 180, c = Math.cos(rad), s = Math.sin(rad), px = -s, pz = c;
    for (let dx = -1; dx <= 1; dx++) for (let dy = 0; dy <= 2; dy++) {
      const y = yBase + dy;
      v.clear(Math.round(11 * c + dx * px), y, Math.round(11 * s + dx * pz));
      v.clear(Math.round(12 * c + dx * px), y, Math.round(12 * s + dx * pz));
      setVox(12 * c + dx * px, y, 12 * s + dx * pz, bright ? "#ffcf6b" : "#31424f", bright ? "emissive" : "glass");
    }
    v.clear(Math.round(12 * c), yBase + 3, Math.round(12 * s));
    setVox(12 * c, yBase + 3, 12 * s, bright ? "#ffe09a" : "#24313d", bright ? "emissive" : "glass");
  }
  windowAt(45, 14, true); windowAt(135, 22, false); windowAt(225, 15, true);
  windowAt(315, 26, false); windowAt(90, 19, true); windowAt(270, 31, false);

  // Arched, half-shattered doorway
  for (let x = -2; x <= 2; x++) for (let y = 3; y <= 8; y++) for (let z = 10; z <= 13; z++) v.clear(x, y, z);
  for (let x = -2; x <= 2; x++) for (let y = 3; y <= 7; y++) setVox(x, y, 9, "#0d1113");
  v.box(-2, 3, 11, -1, 7, 11, "#6b4a2e");
  v.box(-2, 3, 11, -2, 7, 11, "#543a22");
  v.box(-3, 3, 11, -3, 8, 12, "#a3a69f"); v.box(3, 3, 11, 3, 8, 12, "#a3a69f");
  for (let t = 0; t <= 180; t += 15) {
    const tr = t * Math.PI / 180;
    const ax = Math.round(3 * Math.cos(tr)), ay = 8 + Math.round(2.5 * Math.sin(tr));
    setVox(ax, ay, 11, "#a3a69f"); setVox(ax, ay, 12, "#a3a69f");
  }
  v.box(-3, 2, 13, 3, 2, 13, "#999c96");

  // Rubble, shrubs and vines
  for (let i = 0; i < 110; i++) {
    const a = Math.random() * Math.PI * 2, r = 15 + Math.random() * 8;
    const x = Math.round(r * Math.cos(a)), z = Math.round(r * Math.sin(a));
    if (Math.random() < 0.25) v.box(x, 0, z, x + 1, 0, z + 1, STONE[Math.floor(Math.random() * 4)]);
    else if (Math.random() < 0.2) v.box(x, 0, z, x, 1, z, "#8a8d89");
    else setVox(x, 0, z, Math.random() < 0.25 ? "#4e7d36" : "#81858a");
  }
  v.box(18, 0, 12, 19, 3, 13, "#7b7f7c"); v.box(22, 0, 12, 24, 1, 14, "#6f7370");
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * Math.PI * 2, r = 19 + Math.random() * 6;
    const x = Math.round(r * Math.cos(a)), z = Math.round(r * Math.sin(a));
    setVox(x, 0, z, "#543a22"); ball(x, 1, z, 1.5, i % 2 ? "#3f8f3a" : "#357030");
  }
  for (const base of [15, 75, 155, 235, 305]) {
    const rad = base * Math.PI / 180, c = Math.cos(rad), s = Math.sin(rad);
    for (let y = 3; y <= 28; y++) {
      const wig = Math.sin(y * 0.6 + base) * 0.9;
      const x = Math.round(12.8 * c + wig * -s), z = Math.round(12.8 * s + wig * c);
      setVox(x, y, z, y % 3 === 0 ? "#57a844" : "#3f7d32");
      if (y % 2 === 0) setVox(x + Math.round(-s), y, z + Math.round(c), "#5aa144");
    }
  }
  for (let a = 0; a < 360; a += 6) {
    if (hash2(a, 7) < 0.35) {
      const rad = a * Math.PI / 180;
      setVox(12.4 * Math.cos(rad), 3, 12.4 * Math.sin(rad), "#4e7d36");
      setVox(12.4 * Math.cos(rad), 4, 12.4 * Math.sin(rad), "#5a8f3d");
    }
  }
  for (const sx of [-11, 11]) {
    setVox(sx, 40, 1, "#3a3f42", "metal"); setVox(sx, 41, 1, "#3a3f42", "metal");
    ball(sx, 42, 1, 1, "#ffbf3f", "emissive");
  }

  // Tail coiling around the tower
  const tailPts = [[0, 46, -6], [0, 45, -10], [0, 42, -13], [3, 41, -13.5]];
  for (let k = 0; k <= 50; k++) {
    const phi = -Math.PI / 2 + k * 0.25;
    const R = 13.6 - (k / 50) * 0.4;
    tailPts.push([R * Math.cos(phi), 41 - (k / 50) * 17, R * Math.sin(phi)]);
  }
  taperedPolyline(tailPts, 2.2, 0.9, GREEN_D);
  for (let k = 2; k <= 50; k += 3) {
    const phi = -Math.PI / 2 + k * 0.25, R = 13.6 - (k / 50) * 0.4;
    ball(R * Math.cos(phi), 41 - (k / 50) * 17 + 2, R * Math.sin(phi), 1, BONE);
  }

  // Wings, membrane first then ribs
  function wing(arm, trail) {
    for (let i = 0; i < arm.length - 1; i++) {
      for (let s = 0; s <= 8; s++) {
        const t = s / 8;
        const F = [lerp(arm[i][0], arm[i + 1][0], t), lerp(arm[i][1], arm[i + 1][1], t), lerp(arm[i][2], arm[i + 1][2], t)];
        const B = [lerp(trail[i][0], trail[i + 1][0], t), lerp(trail[i][1], trail[i + 1][1], t), lerp(trail[i][2], trail[i + 1][2], t)];
        const steps = Math.max(1, Math.ceil(Math.hypot(B[0] - F[0], B[1] - F[1], B[2] - F[2])));
        for (let q = 0; q <= steps; q++) {
          const u = q / steps;
          setVox(lerp(F[0], B[0], u), lerp(F[1], B[1], u), lerp(F[2], B[2], u), q % 2 ? "#8e2f3a" : "#7a2632");
        }
      }
    }
    taperedPolyline(arm, 1.4, 1.0, BONE);
    taperedPolyline(trail, 1.0, 0.8, "#5c1a24");
    for (let i = 0; i < arm.length; i++) seg(arm[i], trail[i], 1, BONE);
  }
  wing([[-3, 50, 9], [-12, 55, 6], [-21, 57, 2], [-30, 58, -3], [-38, 60, -8]],
       [[-3, 44, 0], [-12, 46, -4], [-22, 48, -9], [-32, 52, -12], [-37, 57, -11]]);
  wing([[3, 50, 9], [12, 57, 7], [22, 63, 3], [32, 64, -2], [40, 66, -6]],
       [[3, 44, 1], [13, 47, -2], [24, 51, -8], [34, 55, -11], [39, 62, -9]]);

  // Legs and claws gripping the ramparts
  function claws(x, y, z) {
    for (const off of [-1, 0, 1]) {
      setVox(x + off, y, z + 1, GREEN_D);
      setVox(x + off, y, z + 2, BONE);
      if (off !== 0) setVox(x + off, y, z, GREEN_D);
    }
  }
  taperedPolyline([[-3.5, 45, 7], [-6, 42.5, 9], [-5.5, 40, 11.5]], 2, 1.2, GREEN_D); claws(-5.5, 40, 12);
  taperedPolyline([[3.5, 45, 7], [6, 42.5, 9], [5.5, 40, 11.5]], 2, 1.2, GREEN_D); claws(5.5, 40, 12);
  taperedPolyline([[-3.5, 45, -3], [-6.5, 42, -4], [-6, 39.5, -6]], 2, 1.2, GREEN_D); claws(-6, 39, -6);
  taperedPolyline([[3.5, 45, -3], [6.5, 42, -4], [6, 39.5, -6]], 2, 1.2, GREEN_D); claws(6, 39, -6);

  // Segmented armored torso
  ell(0, 46, 8, 3.6, 3.2, 4.5, GREEN);
  ell(0, 46, 4, 3.8, 3.4, 4, GREEN_L);
  ell(0, 46, 0, 3.5, 3.2, 4, GREEN);
  ell(0, 45, -4, 2.8, 2.8, 3.5, GREEN_D);
  ell(0, 44, 5, 2.8, 1.7, 5, BELLY);
  for (const zz of [9, 5, 1, -3]) for (let a = 0; a < 360; a += 15) {
    const r = a * Math.PI / 180;
    setVox(Math.cos(r) * 3.7, 46 + Math.sin(r) * 3.4, zz, BRONZE, "metal");
  }
  for (let zz = -3; zz <= 10; zz += 2) {
    ball(0, 49.5, zz, 1, BONE);
    setVox(0, 51, zz, BONE); setVox(0, 52, zz, BONE);
  }

  // Arched neck, horned head and jaws
  taperedPolyline([[0, 47, 10], [0, 49, 12], [0, 52, 13.5], [0, 54, 14.5], [0, 55, 15.5]], 3, 2.3, GREEN);
  ell(0, 53, 14, 2, 2.5, 2.5, BELLY);
  ball(0, 56, 12.5, 1, BONE); ball(0, 57, 13, 1, BONE);
  ell(0, 56, 17, 3, 2.8, 3.5, GREEN_D);
  ell(0, 55, 20, 2.4, 1.8, 3, GREEN_L);
  ell(0, 55, 22.5, 1.8, 1.4, 1.5, GREEN);
  taperedPolyline([[0, 53, 16], [0, 51.5, 19], [0, 51, 22]], 1.6, 1.0, GREEN_D);
  for (const tx of [-1, 0, 1]) for (const tz of [19, 20, 21]) setVox(tx, 54, tz, "#f5ecd7");
  for (const tx of [-1, 0, 1]) for (const tz of [18, 19, 20]) setVox(tx, 52, tz, "#f5ecd7");
  setVox(-1, 56, 23, BONE); setVox(1, 56, 23, BONE);
  for (const sgn of [-1, 1]) {
    ball(sgn * 2, 57, 19, 1, "#ffb52e", "emissive");
    setVox(sgn * 2, 58, 18, GREEN_D);
    taperedPolyline([[sgn * 1.8, 58, 15.5], [sgn * 3, 60, 13.5], [sgn * 4.2, 61.5, 11.5], [sgn * 4.6, 63, 9.5]], 1, 0.5, BONE);
    taperedPolyline([[sgn * 2.8, 56.5, 16], [sgn * 4.5, 57.5, 14.5], [sgn * 5.2, 59, 13]], 1, 0.5, BONE);
  }
  taperedPolyline([[0, 58.5, 15], [0, 60.5, 13.5], [0, 62, 12]], 1, 0.5, BONE);

  // Fiery breath erupting from the jaws
  const mouth = [0, 53, 23];
  for (let i = 0; i <= 18; i++) {
    const t = i * 0.9;
    const cx = mouth[0], cy = mouth[1] - 0.15 * t, cz = mouth[2] + t;
    const r = 1.1 + 3.9 * Math.sin(Math.PI * (i + 1) / 20);
    ball(cx, cy, cz, r, "#ff5a00", "emissive");
    ball(cx, cy, cz, r * 0.65, "#ffaa00", "emissive");
    ball(cx, cy, cz, r * 0.38, "#ffe45e", "emissive");
  }
  for (let k = 0; k < 26; k++) {
    const i = Math.random() * 18, t = i * 0.9, ang = Math.random() * Math.PI * 2;
    const rr = 1.1 + 3.9 * Math.sin(Math.PI * (i + 1) / 20);
    setVox(Math.cos(ang) * rr * Math.random(), 53 - 0.15 * t + Math.sin(ang) * rr * Math.random(), 23 + t + Math.random() * 2,
      Math.random() < 0.5 ? "#ffaa00" : "#ff6a00", "emissive");
  }
}
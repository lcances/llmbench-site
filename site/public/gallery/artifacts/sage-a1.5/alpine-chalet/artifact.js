function build(v) {
  // === Color Palette ===
  const C = {
    snow: "#f4f6f8",
    snowD: "#eef1f4",
    stone: "#888276",
    stoneD: "#6b665a",
    log: "#3d2b1f",
    logD: "#2a1f14",
    wall: "#f0e4d0",
    wallD: "#e2d5c1",
    wood: "#8b6f47",
    woodD: "#6d5536",
    roof: "#1c1410",
    roofD: "#2a1f15",
    emi: "#ff9922",
    emiB: "#ffcc55",
    emiDark: "#aa6600",
    ice: "#d0e8f5",
    smoke: "#c5c2bd",
    smokeL: "#ddd9d2",
    pine: "#2d5a27",
    pineL: "#3c7537",
    pineD: "#1e401b",
    trunk: "#5a3d2b",
    firewood: "#6b4226",
    firewoodD: "#5a381f",
  };
  const S = (x, y, z, c, m) => v.set(x, y, z, c, m);
  const B = (x0, y0, z0, x1, y1, z1, c, m) => v.box(x0, y0, z0, x1, y1, z1, c, m);

  // ==================== 1. Terrain: snow-covered alpine ground ====================
  B(-30, 0, -30, 30, 0, 30, C.snow);
  // Subtle snow drift mounds
  B(-14, 0, -8, 14, 0, 8, C.snowD);
  B(-24, 0, 10, -14, 0, 20, C.snowD);
  B(14, 0, -20, 24, 0, -10, C.snowD);
  B(-20, 0, 16, -10, 0, 26, C.snowD);
  B(8, 0, 16, 18, 0, 26, C.snowD);
  // Raised snow ridges
  B(-10, 0, 20, 0, 1, 30, C.snowD);
  B(10, 0, -26, 20, 1, -18, C.snowD);
  B(-26, 0, -14, -18, 1, -6, C.snowD);
  B(18, 0, -8, 26, 1, 2, C.snowD);

  // ==================== 2. Foundation: stepped stone ====================
  // Lower base step (visible around edges)
  B(-15, -1, -15, 15, 0, 15, C.stoneD);
  // Main raised foundation platform
  B(-13, 0, -13, 13, 0, 13, C.stone);
  // Interior floor (wood)
  B(-12, 0, -12, 12, 0, 12, C.wood);

  // ==================== 3. Chalet walls (2-voxel thick) ====================
  const W = 13;       // half-width of walls
  const L = 12;       // half-length
  const F1 = 1;       // first floor level
  const F2 = 7;       // second floor level
  const EAVES = 14;   // eaves height

  // --- First floor walls: y=F1..F2, outer 2 voxels ---
  // Front wall (z = L)
  B(-W, F1, L, W, F2 - 1, L, C.wall);
  B(-W, F1, L - 1, W, F2 - 1, L, C.wallD);
  // Back wall (z = -L)
  B(-W, F1, -L, W, F2 - 1, -L, C.wall);
  B(-W, F1, -L + 1, W, F2 - 1, -L, C.woodD);
  // Left wall (x = -W)
  B(-W, F1, -L, -W, F2 - 1, L, C.wall);
  B(-W + 1, F1, -L, -W, F2 - 1, L, C.wall);
  // Right wall (x = W)
  B(W, F1, -L, W, F2 - 1, L, C.wallD);
  B(W - 1, F1, -L, W, F2 - 1, L, C.woodD);
  // Interior partition between floors (ceilings)
  B(-W, F2, -L, W, F2, L, C.woodD);

  // --- Upper gable wall at front (z = L) ---
  // Triangular gable face from y=EAVES to ridge
  for (let y = EAVES; y <= 22; y++) {
    const halfW = Math.round(12 - (12 / (22 - EAVES)) * (y - EAVES));
    B(-halfW, y, L, halfW, y, L, C.wall);
    B(-halfW, y, L - 1, halfW, y, L - 1, C.wallD);
    // Gable end face (exterior)
    B(-halfW, y, L, halfW, y, L, C.log);
  }
  // Back gable
  for (let y = EAVES; y <= 22; y++) {
    const halfW = Math.round(12 - (12 / (22 - EAVES)) * (y - EAVES));
    B(-halfW, y, -L, halfW, y, -L, C.wall);
    B(-halfW, y, -L + 1, halfW, y, -L + 1, C.wallD);
    B(-halfW, y, -L, halfW, y, -L, C.log);
  }

  // ==================== 4. Dark timber log framing ====================
  // Corner vertical logs (front)
  B(-W + 1, F1, L, -W + 1, 22, L, C.log);
  B(W - 1, F1, L, W - 1, 22, L, C.log);
  // Corner vertical logs (back)
  B(-W + 1, F1, -L, -W + 1, 22, -L, C.log);
  B(W - 1, F1, -L, W - 1, 22, -L, C.log);
  // Corner vertical logs (sides)
  B(-W, F1, L - 1, -W, 22, L - 1, C.log);
  B(W, F1, L - 1, W, 22, L - 1, C.log);

  // Horizontal log courses (every 3 voxels on front/back faces)
  for (let y = F1 + 1; y < EAVES; y += 3) {
    // Front face
    B(-W + 2, y, L, W - 2, y, L, C.log);
    // Back face
    B(-W + 2, y, -L, W - 2, y, -L, C.log);
    // Left face
    B(-W, y, -L + 2, -W, y, L - 2, C.log);
    // Right face
    B(W, y, -L + 2, W, y, L - 2, C.log);
  }
  // Corner log detail (vertical log lines)
  for (let y = F1; y <= 22; y++) {
    S(-W + 2, y, L, C.logD);
    S(W - 2, y, L, C.logD);
    S(-W + 2, y, -L, C.logD);
    S(W - 2, y, -L, C.logD);
  }

  // ==================== 5. Windows, door & carriage details ====================
  const DW = 2; // door half width
  // --- Front door (carved out of front wall) ---
  // Door frame (timber)
  B(-DW - 1, F1, L, DW + 1, F2 - 1, L, C.logD);
  B(-DW - 1, F1, L, -DW - 1, F2 - 1, L + 1, C.logD);
  B(DW + 1, F1, L, DW + 1, F2 - 1, L + 1, C.logD);
  B(-DW - 1, F2 - 1, L, DW + 1, F2 - 1, L + 1, C.logD);
  // Emisssive window behind the door (interior glow)
  B(-DW, F1 + 1, L, DW, F2 - 2, L, C.emi);
  B(-DW, F1 + 1, L - 1, DW, F2 - 2, L - 1, C.emiDark);

  // Front windows (ground floor)
  function window(x0, x1, y0, y1, z, frame) {
    // Frame
    B(x0 - 1, y0, z, x1 + 1, y1 + 1, z, C.logD);
    // Glass with emissive
    B(x0, y0, z, x1, y1, z, C.emi);
    B(x0, y0, z - 1, x1, y1, z - 1, C.emiDark);
    // Lattice cross (frame)
    if (x1 - x0 > 1) S((x0 + x1) / 2, y0, z, C.logD);
    if (y1 - y0 > 1) S(x0, (y0 + y1) / 2, z, C.logD);
  }
  window(-6, -4, 2, 4, L, C.logD); // left
  window(4, 6, 2, 4, L, C.logD);  // right (ground floor)
  window(-6, -4, F2 + 1, F2 + 3, L, C.logD); // left (upper)
  window(4, 6, F2 + 1, F2 + 3, L, C.logD);  // right (upper)

  // Side windows (left & right, both floors)
  window(-6, -4, 2, 4, -L, C.logD);  // left side back
  window(4, 6, 2, 4, -L, C.logD);    // right side back
  B(L + 1, 2, -6, L + 1, 4, -4, C.emi); // left face window
  B(L + 1, 2, 4, L + 1, 4, 6, C.emi);  // left face window back
  B(-L - 1, 2, -6, -L - 1, 4, -4, C.emi); // right face window
  B(-L - 1, 2, 4, -L - 1, 4, 6, C.emi); // right face window back

  // Upper side windows (both floors, sides)
  B(L + 1, 2, -6, L + 1, 4, -4, C.emi);
  B(L + 1, F2 + 1, -6, L + 1, F2 + 3, -4, C.emi);
  B(-L - 1, 2, -6, -L - 1, 4, -4, C.emi);
  B(-L - 1, F2 + 1, -6, -L - 1, F2 + 3, -4, C.emi);

  // ==================== 6. Upper wooden balcony with railing ====================
  // Balcony floor
  B(-W + 1, F2, L + 1, W - 1, F2, L + 3, C.wood);
  // Balcony posts (vertical)
  for (let x = -W + 1; x <= W - 1; x += 3) {
    B(x, F2, L + 1, x, F2 + 3, L + 1, C.logD);
  }
  // Top rail (front)
  B(-W + 1, F2 + 3, L + 1, W - 1, F2 + 3, L + 1, C.logD);
  // Side rails
  B(-W + 1, F2 + 3, L + 1, -W + 1, F2 + 3, L + 3, C.logD);
  B(W - 1, F2 + 3, L + 1, W - 1, F2 + 3, L + 3, C.logD);
  // Lower rail
  B(-W + 1, F2 + 1, L + 1, W - 1, F2 + 1, L + 1, C.wood);
  // Balcony door on upper level
  B(-1, F2, L + 1, 1, F2 + 3, L + 1, C.emi);

  // ==================== 7. Roof: steep A-frame gable with snow + icicles ====================
  const R_PEAK = 22;
  const R_LENG = 13; // roof half-length
  function roofY(x) {
    if (Math.abs(x) <= 14) return Math.round(22 - (8 / 14) * Math.abs(x));
    return 14 - 1;
  }
  // Roof surface + shingle + snow
  for (let z = -L - 1; z <= L + 1; z++) {
    for (let x = -W - 2; x <= W + 2; x++) {
      const y = roofY(x);
      if (y >= EAVES) {
        S(x, y, z, C.snow);          // snow top
        S(x, y - 1, z, C.roof);      // shingle
        S(x, y - 2, z, C.roofD);     // dark under-layer
      }
    }
  }
  // Gable end faces (exterior triangles at front/back)
  function gableFace(x, y, z, front) {
    const halfW = Math.round(14 - (14 / (R_PEAK - EAVES)) * (y - EAVES));
    if (Math.abs(x) <= halfW) S(x, y, z, C.ice);
  }
  // eaves overhang (front and back): thicker snow
  for (let z = L + 1; z <= L + 2; z++) {
    for (let x = -W - 2; x <= W + 2; x++) {
      S(x, EAVES, z, C.snow);
      S(x, EAVES - 1, z, C.roof);
    }
  }
  for (let z = -L - 2; z <= -L - 1; z++) {
    for (let x = -W - 2; x <= W + 2; x++) {
      S(x, EAVES, z, C.snow);
      S(x, EAVES - 1, z, C.roof);
    }
  }
  // Icicles along eaves (front & back & sides)
  function icicle(z, x) {
    for (let h = 0; h < 3; h++) {
      if (h > 0 && Math.random() < 0.3) continue;
      S(x, EAVES + h, z, C.ice);
    }
  }
  for (let x = -W; x <= W; x += 2) {
    icicle(L + 1, x);
    icicle(-L - 1, x);
  }
  for (let z = -L; z <= L; z += 2) {
    icicle(z, -W - 2);
    icicle(z, W + 2);
  }

  // ==================== 8. Chimney & smoke ====================
  const CH = 10, CZ = 4, CHz0 = 3, CHz1 = 5;
  // Stone chimney rising through the roof slope
  B(CH - 1, F2, CHz0, CH + 1, 26, CHz1, C.stone);
  // Chimney cap (stone, wider)
  B(CH - 2, 26, CHz0 - 1, CH + 2, 26, CHz1 + 1, C.stoneD);
  // Chimney top opening
  S(CH, 26, CHz0, C.logD);
  S(CH, 26, CHz1, C.logD);
  // Soot stains near the top
  S(CH - 1, 25, CHz0, C.roofD);
  S(CH + 1, 25, CHz1, C.roofD);
  S(CH, 25, CHz0 - 1, C.roofD);
  S(CH, 25, CHz1 + 1, C.roofD);

  // Smoke trail: curling light grey voxels drifting up and out
  for (let i = 0; i < 40; i++) {
    const t = i / 40;
    const smokeY = 26 + i;
    const driftX = Math.sin(i * 0.4) * 1.2;
    const driftZ = Math.cos(i * 0.3) * 0.8;
    const x = Math.round(CH + driftX + (Math.random() - 0.5) * 0.6);
    const z = Math.round(CHz0 + (driftZ + (Math.random() - 0.5) * 0.6) * (1 + t));
    const y = Math.min(smokeY, 50);
    const dist = Math.sqrt(smokeY * smokeY + (i * 2) * (i * 2));
    if (y < 64) {
      S(x, y, z, t > 0.6 ? C.smokeL : C.smoke);
      S(x, y, z, C.smokeL);
    }
  }

  // ==================== 9. Snow-dusted pine trees ====================
  const trees = [
    [-22, 0, -20], [-18, 0, 18], [18, 0, -22], [22, 0, 14],
    [-28, 0, 4], [28, 0, -6], [-8, 0, 24], [10, 0, 26],
    [-26, 0, -24], [30, 0, 22], [0, 0, -30], [14, 0, -30],
    [-12, 0, -28], [6, 0, -26], [-30, 0, -10], [30, 0, -14],
  ];
  const trees = [
    { x: -22, z: -20, h: 12 }, { x: -18, z: 18, h: 14 }, { x: 18, z: -22, h: 11 },
    { x: 22, z: 14, h: 15 }, { x: -28, z: 4, h: 13 }, { x: 28, z: -6, h: 10 },
    { x: -8, z: 24, h: 12 }, { x: 10, z: 26, h: 11 }, { x: -26, z: -24, h: 14 },
    { x: 30, z: 22, h: 13 }, { x: 0, z: -30, h: 16 }, { x: 14, z: -30, h: 12 },
    { x: -12, z: -28, h: 11 }, { x: 6, z: -26, h: 14 }, { x: -30, z: -10, h: 15 },
    { x: 30, z: -14, h: 13 },
  ];
  trees.forEach(t => {
    // Pine: cone of foliage around a trunk
    const { x, z, h } = t;
    // Trunk
    B(x, 1, z, x, h - 3, z, C.trunk);
    // Foliage layers (conical)
    for (let y = h - 4; y >= 1; y -= 2) {
      const r = Math.round((h - y) * 0.6);
      B(x - r, y, z - r, x + r, y, z + r, C.pine);
      B(x - 1, y, z, x + 1, y, z, C.pineL);
      // Snow tips on every other layer
      if ((y % 4) === 1) {
        B(x - r, y + 1, z - r, x + r, y + 1, z + r, C.snow);
      }
    }
    // Top snow cap
    B(x - 1, h - 1, z - 1, x + 1, h, z + 1, C.snowD);
    S(x, h + 1, z, C.snow);
  });

  // ==================== 10. Firewood stack beside the entrance ====================
  // Wood pile on the right side
  B(DW + 2, 0, L + 1, DW + 4, 3, L + 3, C.firewood);
  B(DW + 2, 0, L + 1, DW + 4, 3, L + 3, C.firewood);
  // Stacked logs (visible ends)
  for (let y = 0; y < 3; y++) {
    B(DW + 2 + (y % 2), 1 + y, L + 1, DW + 4 - (y % 2), 1 + y, L + 3, C.firewood);
    B(DW + 2 + (y % 2), 1 + y, L + 1, DW + 4 - (y % 2), 1 + y, L + 3, C.firewoodD);
  }
  // Log ends (dark circles of the cut wood)
  for (let y = 0; y < 3; y++) {
    S(DW + 2 + (y % 2), 1 + y, L + 4, C.firewoodD);
    S(DW + 4 - (y % 2), 1 + y, L + 4, C.firewoodD);
  }

  // ==================== 11. Stone path + extra details ====================
  // Stone path from the steps to the lawn
  B(DW, 0, L + 5, DW, 0, L + 8, C.stoneD);
  B(DW - 1, 0, L + 4, DW - 1, 0, L + 9, C.stoneD);
  B(DW + 1, 0, L + 4, DW + 1, 0, L + 9, C.stoneD);

  // Extra: snow on the foundation edges
  for (let x = -W - 1; x <= W + 1; x++) {
    S(x, 0, L + 1, C.snow);
    S(x, 0, -L - 1, C.snow);
    S(x, 0, L + 2, C.snow);
    S(x, 0, -L - 2, C.snow);
  }
}
function build(v) {
  const snow = "#f4f7fb";
  const snow2 = "#e5eef7";
  const snow3 = "#ffffff";
  const ice = "#b9e4ef";
  const stone = "#77736c";
  const stoneLight = "#999289";
  const stoneDark = "#555552";
  const earth = "#66513f";
  const rock = "#454747";
  const cream = "#e6cda5";
  const cream2 = "#d2ae7d";
  const lightWood = "#b9824f";
  const wood = "#6b4429";
  const dark = "#422a1d";
  const dark2 = "#5a3824";
  const warm = "#ffd37a";
  const warm2 = "#ffc56b";
  const warm3 = "#ffe3a0";
  const greens = ["#174c3c", "#236049", "#2f6b4a", "#1d5542"];
  const roofY = (x) => 39 + Math.round((32 - Math.abs(x)) * 1.125);

  // Rounded, layered snow patch with exposed earth and rock at its edges.
  for (let x = -60; x <= 60; x++) {
    for (let z = -54; z <= 54; z++) {
      const q = Math.pow(Math.abs(x) / 60, 4) + Math.pow(Math.abs(z) / 54, 4);
      const edge = 0.025 * Math.sin(x * 0.37 + z * 0.21)
        + 0.02 * Math.cos(z * 0.41 - x * 0.13);
      if (q > 1 + edge) continue;
      v.set(x, 0, z, ((x * 3 + z * 5) % 7 === 0) ? snow2 : snow);
      v.set(x, -1, z, "#d5e1e8");
      if (q < 0.94) v.set(x, -2, z, earth);
      if (q < 0.74) v.set(x, -3, z, rock);
    }
  }

  function mound(cx, cz, r, h) {
    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        const d = Math.sqrt(dx * dx + dz * dz);
        if (d > r) continue;
        const hh = Math.max(0, Math.round(h * (1 - d / r)));
        for (let y = 1; y <= hh; y++) {
          v.set(cx + dx, y, cz + dz, y === hh ? snow3 : snow2);
        }
      }
    }
  }

  function rockPile(cx, cz, r) {
    v.sphere(cx, 1, cz, r, stoneDark);
    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        const d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        const top = 1 + Math.round(Math.sqrt(r * r - d2));
        v.set(cx + dx, top, cz + dz, snow);
      }
    }
  }

  mound(-34, 28, 7, 3);
  mound(34, 29, 6, 2);
  mound(-48, -12, 5, 3);
  mound(47, -15, 6, 2);
  rockPile(-31, 31, 3);
  rockPile(31, -25, 3);
  rockPile(-29, -29, 2);

  // A curving, snow-cleared path leads to the wooden entrance steps.
  for (let z = 29; z <= 49; z++) {
    const cx = Math.round(3 * Math.sin((z - 29) * 0.16));
    const half = 2 + (z % 4 === 0 ? 1 : 0);
    for (let dx = -half; dx <= half; dx++) {
      const x = cx + dx;
      v.set(x, 0, z, ((x + z) % 3 === 0) ? "#b8b2a7" : "#92938f");
      if ((x + z) % 5 === 0) v.set(x, 1, z, "#c5bdae");
    }
  }

  // Stepped stone foundation.
  v.box(-27, 1, -22, 27, 2, 20, stone);
  v.box(-25, 3, -20, 25, 4, 18, stoneLight);
  for (let y = 1; y <= 4; y++) {
    const low = y <= 2;
    const x0 = low ? -27 : -25;
    const x1 = low ? 27 : 25;
    const z0 = low ? -22 : -20;
    const z1 = low ? 20 : 18;
    for (let x = x0; x <= x1; x++) {
      const joint = y % 3 === 0 || (x + (y % 2) * 2) % 6 === 0;
      const c = joint ? stoneDark : ((x + y) % 5 === 0 ? stone : stoneLight);
      v.set(x, y, z0, c);
      v.set(x, y, z1, c);
    }
    for (let z = z0; z <= z1; z++) {
      const joint = y % 3 === 0 || (z + (y % 2) * 2) % 6 === 0;
      const c = joint ? stoneDark : ((z + y) % 5 === 0 ? stone : stoneLight);
      v.set(x0, y, z, c);
      v.set(x1, y, z, c);
    }
  }

  // Cream plaster upper walls and a stone ground-floor exterior.
  v.hollowBox(-23, 5, -18, 23, 38, 16, cream);
  for (let y = 5; y <= 10; y++) {
    for (let x = -23; x <= 23; x++) {
      const joint = y === 7 || y === 10 || (x + (y % 2) * 2) % 7 === 0;
      const c = joint ? stoneDark : ((x + y) % 4 === 0 ? stoneLight : stone);
      v.set(x, y, 16, c);
      v.set(x, y, -18, c);
    }
    for (let z = -18; z <= 16; z++) {
      const joint = y === 7 || y === 10 || (z + (y % 2) * 2) % 7 === 0;
      const c = joint ? stoneDark : ((z + y) % 4 === 0 ? stoneLight : stone);
      v.set(-23, y, z, c);
      v.set(23, y, z, c);
    }
  }
  for (let y = 12; y <= 37; y++) {
    if (y % 4 !== 0) continue;
    v.box(-23, y, 16, 23, y, 16, cream2);
    v.box(-23, y, -18, 23, y, -18, cream2);
    v.box(-23, y, -18, -23, y, 16, cream2);
    v.box(23, y, -18, 23, y, 16, cream2);
  }

  // Heavy dark timber frame, corner posts, beams, and diagonal braces.
  for (const x of [-23, 22]) {
    for (const z of [-18, 15]) {
      v.box(x, 5, z, x + 1, 38, z + 1, dark);
    }
  }
  for (const y of [11, 20, 21, 37, 38]) {
    v.box(-23, y, 16, 23, y, 16, dark);
    v.box(-23, y, -18, 23, y, -18, dark);
    v.box(-23, y, -18, -23, y, 16, dark);
    v.box(23, y, -18, 23, y, 16, dark);
  }
  for (const x of [-6, 6]) {
    v.box(x, 11, 16, x, 38, 16, dark2);
    v.box(x, 11, -18, x, 38, -18, dark2);
  }
  for (const z of [-3, 3]) {
    v.box(-23, 11, z, -23, 38, z, dark2);
    v.box(23, 11, z, 23, 38, z, dark2);
  }
  v.line(-22, 12, 17, -18, 17, 17, dark);
  v.line(22, 12, 17, 18, 17, 17, dark);
  v.line(-22, 22, 17, -18, 26, 17, dark);
  v.line(22, 22, 17, 18, 26, 17, dark);
  v.line(-22, 12, -19, -18, 17, -19, dark);
  v.line(22, 12, -19, 18, 17, -19, dark);

  function facadeVox(axis, fixed, c, off, i, y, color, mat) {
    const x = axis === "z" ? c + i : fixed + off;
    const z = axis === "z" ? fixed + off : c + i;
    if (mat === undefined) v.set(x, y, z, color);
    else v.set(x, y, z, color, mat);
  }

  function paneWindow(axis, fixed, c, y0, w, h, normal) {
    const half = Math.floor(w / 2);
    for (let i = -half; i <= half; i++) {
      for (let j = 0; j < h; j++) {
        const x = axis === "z" ? c + i : fixed;
        const z = axis === "z" ? fixed : c + i;
        v.clear(x, y0 + j, z);
        const paneColor = (i * 5 + j * 3) % 6 === 0
          ? warm3 : ((i + j) % 3 === 0 ? warm : warm2);
        v.set(x, y0 + j, z, paneColor, "emissive");
      }
    }
    for (let i = -half - 1; i <= half + 1; i++) {
      for (let j = -1; j <= h; j++) {
        if (i === -half - 1 || i === half + 1 || j === -1 || j === h) {
          facadeVox(axis, fixed, c, normal, i, y0 + j, dark);
        }
      }
    }
    for (let j = 0; j < h; j++) {
      facadeVox(axis, fixed, c, normal, 0, y0 + j, dark2);
    }
    for (let i = -half; i <= half; i++) {
      facadeVox(axis, fixed, c, normal, i, y0 + Math.floor(h / 2), dark2);
      facadeVox(axis, fixed, c, 2 * normal, i, y0 - 1, i % 3 === 0 ? snow : lightWood);
    }
  }

  // Front and back windows, including a large balcony door/window.
  paneWindow("z", 16, -13, 13, 9, 7, 1);
  paneWindow("z", 16, 13, 13, 9, 7, 1);
  paneWindow("z", 16, -13, 27, 9, 9, 1);
  paneWindow("z", 16, 13, 27, 9, 9, 1);
  paneWindow("z", 16, 0, 26, 9, 10, 1);
  paneWindow("z", -18, -13, 13, 9, 7, -1);
  paneWindow("z", -18, 13, 13, 9, 7, -1);
  paneWindow("z", -18, -13, 27, 9, 9, -1);
  paneWindow("z", -18, 13, 27, 9, 9, -1);
  paneWindow("z", -18, 0, 28, 7, 7, -1);

  // Side windows make the chalet readable from both side views.
  for (const side of [-1, 1]) {
    for (const c of [-10, 8]) {
      paneWindow("x", side * 23, c, 13, 7, 7, side);
      paneWindow("x", side * 23, c, 27, 7, 9, side);
    }
  }

  // Open, warmly glowing front doorway with a swung wooden door.
  for (let x = -4; x <= 4; x++) {
    for (let y = 5; y <= 18; y++) {
      v.clear(x, y, 16);
      v.set(x, y, 15, (x + y) % 3 === 0 ? warm3 : warm2, "emissive");
    }
  }
  for (let x = -5; x <= 5; x++) {
    v.set(x, 4, 17, dark);
    v.set(x, 19, 17, dark);
  }
  for (let y = 5; y <= 19; y++) {
    v.set(-5, y, 17, dark);
    v.set(5, y, 17, dark);
  }
  v.box(-5, 5, 17, 5, 5, 18, lightWood);
  v.box(5, 5, 18, 7, 17, 18, wood);
  for (let y = 11; y <= 15; y++) v.set(6, y, 19, warm, "emissive");
  v.set(7, 10, 19, "#d4af37", "metal");

  // Wooden lower panels of the upper balcony door.
  v.box(-4, 23, 17, 4, 25, 17, wood);
  for (const x of [-3, -2, -1, 1, 2, 3]) v.set(x, 24, 18, warm, "emissive");
  v.set(1, 24, 19, "#d4af37", "metal");

  // Broad wooden steps descending toward the front path.
  for (let s = 0; s < 5; s++) {
    const z0 = 19 + s * 2;
    const top = 4 - s;
    v.box(-8, 0, z0, 8, top, z0 + 1, s % 2 === 0 ? wood : lightWood);
    for (let x = -8; x <= 8; x++) {
      for (let y = 0; y <= top; y++) {
        v.set(x, y, z0 + 1, y === top ? lightWood : ((x + y) % 4 === 0 ? dark2 : wood));
      }
    }
    v.set(-8, top + 1, z0 + 1, snow);
    v.set(8, top + 1, z0 + 1, snow);
  }

  // Stack of cut firewood beside the entrance, with visible log ends.
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const lx = 13 + col * 4 + (row % 2);
      const ly = 2 + row * 3;
      v.box(lx - 1, ly - 1, 22, lx + 1, ly + 1, 27, wood);
      v.box(lx - 1, ly - 1, 28, lx + 1, ly + 1, 28, "#c28d52");
      v.set(lx, ly, 28, "#8a5a32");
      v.set(lx, ly + 1, 28, "#d5a66a");
    }
  }
  for (let x = 12; x <= 24; x++) {
    for (let z = 22; z <= 28; z++) {
      if ((x + z) % 4 === 0) v.set(x, 10, z, snow);
    }
  }

  // Carved front balcony with slatted floor, brackets, rails, and balusters.
  for (let z = 18; z <= 25; z++) {
    for (let x = -22; x <= 22; x++) {
      v.set(x, 21, z, (x + z) % 4 === 0 ? lightWood : wood);
    }
  }
  v.box(-22, 20, 25, 22, 20, 25, dark);
  for (const x of [-18, -9, 0, 9, 18]) {
    v.line(x, 19, 18, x, 21, 24, dark);
  }
  v.box(-22, 23, 25, 22, 23, 25, dark);
  v.box(-22, 27, 25, 22, 27, 25, dark);
  v.box(-22, 28, 25, 22, 28, 25, lightWood);
  for (let x = -22; x <= 22; x += 2) {
    for (let y = 24; y <= 26; y++) v.set(x, y, 25, (x % 4 === 0) ? lightWood : dark2);
  }
  for (const x of [-22, -15, -8, 0, 8, 15, 22]) {
    v.box(x, 22, 25, x, 28, 25, dark);
    v.set(x, 29, 25, snow);
  }
  for (const x of [-22, 22]) {
    v.box(x, 23, 18, x, 23, 25, dark);
    v.box(x, 27, 18, x, 27, 25, dark);
    v.box(x, 28, 18, x, 28, 25, lightWood);
    for (let z = 19; z <= 24; z += 2) {
      for (let y = 24; y <= 26; y++) v.set(x, y, z, dark2);
    }
    for (const z of [18, 25]) v.box(x, 22, z, x, 28, z, dark);
    for (let z = 18; z <= 25; z++) {
      if (z % 3 !== 0) v.set(x, 29, z, snow);
    }
  }
  for (let x = -22; x <= 22; x++) {
    if (x % 3 !== 0) v.set(x, 29, 25, snow);
  }
  for (let x = -22; x <= 22; x++) {
    for (let z = 18; z <= 24; z++) {
      if ((x * 3 + z * 5) % 17 === 0) v.set(x, 22, z, snow2);
    }
  }

  // Small flower boxes add color to the balcony railing.
  for (const start of [-18, 10]) {
    v.box(start, 23, 26, start + 8, 24, 26, wood);
    for (let x = start; x <= start + 8; x += 2) {
      v.set(x, 25, 26, "#2f6b4a");
      v.set(x, 26, 26, (x % 4 === 0) ? "#c94f45" : "#e4b84f");
    }
  }

  // Snow-dusted foundation ledges.
  for (let x = -23; x <= 23; x += 5) {
    if (Math.abs(x) > 7) {
      v.set(x, 5, 18, snow);
      v.set(x, 5, -19, snow);
    }
  }
  for (let z = -18; z <= 16; z += 4) {
    v.set(-24, 5, z, snow);
    v.set(24, 5, z, snow);
  }

  // Two small path lanterns with glowing panes and snowy caps.
  function lantern(x, z) {
    v.box(x - 1, 1, z - 1, x + 1, 2, z + 1, stone);
    v.box(x, 3, z, x, 7, z, dark);
    v.hollowBox(x - 1, 8, z - 1, x + 1, 10, z + 1, dark);
    v.set(x, 9, z - 1, warm, "emissive");
    v.set(x, 9, z + 1, warm2, "emissive");
    v.set(x - 1, 9, z, warm3, "emissive");
    v.set(x + 1, 9, z, warm, "emissive");
    v.box(x - 2, 11, z - 2, x + 2, 11, z + 2, dark);
    v.box(x - 2, 12, z - 2, x + 2, 12, z + 2, snow);
  }
  lantern(-12, 33);
  lantern(14, 42);

  // Under-eave timber brackets.
  for (const z of [-20, -10, 0, 10, 20]) {
    v.line(-23, 37, z, -31, 40, z, dark);
    v.line(23, 37, z, 31, 40, z, dark);
  }

  // Triangular gable walls on both the front and back.
  function gable(z, off) {
    for (let x = -23; x <= 23; x++) {
      const top = roofY(x) - 2;
      for (let y = 39; y <= top; y++) {
        v.set(x, y, z, y % 4 === 0 ? cream2 : cream);
      }
    }
    for (let y = 44; y <= 68; y += 6) {
      for (let x = -23; x <= 23; x++) {
        if (roofY(x) - 2 >= y) v.set(x, y, z + off, dark);
      }
    }
    v.line(-23, 39, z + off, 0, 73, z + off, dark);
    v.line(23, 39, z + off, 0, 73, z + off, dark);
    v.box(0, 39, z + off, 0, 73, z + off, dark2);
    paneWindow("z", z + off, 0, 53, 7, 8, off);
  }
  gable(17, 1);
  gable(-19, -1);

  // Steep dark-shingle roof with thick, drifted snow and exposed patches.
  for (let z = -25; z <= 23; z++) {
    for (let x = -32; x <= 32; x++) {
      const ry = roofY(x);
      const shingle = (z + 25) % 4 === 0 ? "#252a30" : "#30343a";
      v.set(x, ry - 1, z, shingle);
      v.set(x, ry, z, ((x + z) & 1) ? "#3a3d42" : "#2d3138");
      const depth = 2 + Math.round(1.5 * (0.5 + 0.5 * Math.sin(z * 0.31 + x * 0.17)));
      const exposed = (x * 7 + z * 11) % 41 === 0 && Math.abs(x) > 8;
      if (!exposed) {
        for (let k = 1; k <= depth; k++) {
          v.set(x, ry + k, z, (x + z) % 5 === 0 ? snow2 : snow);
        }
      } else if (depth > 2) {
        v.set(x, ry + 1, z, snow2);
      }
    }
  }

  // Wide snowy eaves and front/back roof edges.
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? -34 : 33;
    const x1 = side < 0 ? -33 : 34;
    v.box(x0, 38, -26, x1, 39, 24, dark);
    v.box(x0, 40, -26, x1, 42, 24, snow);
  }
  for (let x = -32; x <= 32; x++) {
    const ry = roofY(x);
    for (const z of [24, -26]) {
      v.set(x, ry - 1, z, "#30343a");
      v.set(x, ry, z, "#3a3d42");
      for (let k = 1; k <= 3; k++) v.set(x, ry + k, z, k === 3 ? snow3 : snow);
    }
  }

  // Glassy icicles along side eaves and the sloping front/back edges.
  for (let z = -24; z <= 22; z += 3) {
    for (const x of [-34, 34]) {
      const len = 2 + Math.abs((z + x) % 4);
      for (let k = 1; k <= len; k++) v.set(x, 38 - k, z, ice, "glass");
    }
  }
  for (let x = -28; x <= 28; x += 4) {
    const ry = roofY(x);
    const len = 2 + Math.abs((x * 3) % 4);
    for (let k = 0; k < len; k++) {
      v.set(x, ry - 2 - k, 25, ice, "glass");
      if (x % 8 === 0) v.set(x, ry - 2 - k, -27, ice, "glass");
    }
  }

  // Tall stone chimney piercing the right roof slope.
  for (let y = 34; y <= 88; y++) {
    for (let x = 10; x <= 16; x++) {
      for (let z = -10; z <= -4; z++) {
        const joint = y % 4 === 0 || (x + (y % 2) * 2) % 4 === 0;
        const c = joint ? stoneDark : ((x + z + y) % 5 === 0 ? stoneLight : stone);
        v.set(x, y, z, c);
      }
    }
  }
  v.box(9, 88, -11, 17, 90, -3, stoneDark);
  v.box(9, 91, -11, 17, 91, -3, snow);
  v.box(12, 91, -8, 14, 91, -6, "#2d2d2d");

  // Curling light-gray smoke trail.
  const smokePts = [
    [13, 93, -7], [15, 97, -7], [19, 102, -8], [21, 107, -9],
    [18, 112, -10], [13, 117, -11], [9, 121, -12], [12, 125, -13]
  ];
  const smokeRadii = [2, 2, 3, 3, 3, 3, 2, 2];
  for (let i = 0; i < smokePts.length - 1; i++) {
    const a = smokePts[i];
    const b = smokePts[i + 1];
    v.line(a[0], a[1], a[2], b[0], b[1], b[2], "#c3cbd2");
  }
  for (let i = 0; i < smokePts.length; i++) {
    const p = smokePts[i];
    v.sphere(p[0], p[1], p[2], smokeRadii[i], i % 2 === 0 ? "#d7dce1" : "#e2e5e8");
  }

  // Layered evergreen pines with dark foliage and snow on branch tips.
  function pine(cx, cz, h, r) {
    for (let dx = -3; dx <= 3; dx++) {
      for (let dz = -3; dz <= 3; dz++) {
        if (dx * dx + dz * dz <= 10) v.set(cx + dx, 1, cz + dz, snow2);
      }
    }
    v.cylinder(cx, 1, cz, 1, h - 6, "#5a3b26");
    for (let y = 7; y <= h; y++) {
      const t = (y - 7) / (h - 7);
      const phase = (y - 7) % 7;
      const rr = Math.round(r * (1 - t) * (1 - 0.10 * phase / 7));
      if (rr < 0) continue;
      if (rr === 0) {
        v.set(cx, y, cz, greens[1]);
        v.set(cx, y + 1, cz, snow3);
        continue;
      }
      for (let dx = -rr; dx <= rr; dx++) {
        for (let dz = -rr; dz <= rr; dz++) {
          const d = dx * dx + dz * dz;
          if (d > rr * rr + rr) continue;
          const edge = d >= (rr - 1.5) * (rr - 1.5);
          if (!edge && phase >= 3 && (dx * 3 + dz * 5 + y) % 4 !== 0) continue;
          v.set(cx + dx, y, cz + dz, greens[Math.abs(dx + dz + y) % greens.length]);
          if (edge && ((dx * 7 + dz * 11 + y * 3) % 5 < 2 || phase === 0)) {
            v.set(cx + dx, y + 1, cz + dz, (dx + dz) % 3 === 0 ? snow2 : snow);
          }
        }
      }
    }
    v.set(cx, h + 1, cz, snow3);
  }

  pine(-43, 5, 50, 12);
  pine(43, 3, 56, 13);
  pine(-39, -32, 55, 13);
  pine(40, -33, 48, 12);
  pine(2, -43, 40, 9);
}
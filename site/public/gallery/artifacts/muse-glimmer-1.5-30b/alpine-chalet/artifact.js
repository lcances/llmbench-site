function build(v) {
  const TIMBER = "#452a17";
  const TIMBER2 = "#5a3a22";
  const CREAM = "#f3e6c6";
  const WOOD = "#a97c4f";
  const SNOW = "#edf3f7";
  const SNOW2 = "#f8fbfc";
  const SHUTTER = "#2f5d38";
  const stonePal = ["#8a9096", "#7c838b", "#9aa1a8", "#6e767e"];

  function windowAt(face, a0, y0) {
    const w = 5;
    const h = 4;
    for (let i = 0; i < w; i++) {
      for (let j = 0; j < h; j++) {
        let x, y, z, xi, yi, zi;
        if (face === "f") {
          x = a0 + i; y = y0 + j; z = 9;
          xi = x; yi = y; zi = 8;
        } else if (face === "b") {
          x = a0 + i; y = y0 + j; z = -9;
          xi = x; yi = y; zi = -8;
        } else if (face === "l") {
          x = -13; y = y0 + j; z = a0 + i;
          xi = -12; yi = y; zi = z;
        } else {
          x = 13; y = y0 + j; z = a0 + i;
          xi = 12; yi = y; zi = z;
        }
        const border = i === 0 || i === w - 1 || j === 0 || j === h - 1;
        v.clear(xi, yi, zi);
        v.clear(x, y, z);
        if (border) {
          v.set(x, y, z, TIMBER);
        } else {
          v.set(xi, yi, zi, "#ffd166", "emissive");
          if (i === 2) v.set(x, y, z, TIMBER);
        }
      }
    }
  }

  function pine(cx, cz, scale) {
    const trunkH = 3 + scale;
    v.box(cx, 1, cz, cx, trunkH, cz, "#5d3a20");
    const base = trunkH + 1;
    const fh = 11 + scale * 3;
    for (let dy = 0; dy < fh; dy++) {
      const y = base + dy;
      const t = dy / Math.max(1, fh - 1);
      const r = Math.max(1, Math.round(5 * (1 - t * 0.8)));
      v.cylinder(cx, y, cz, r, 1, dy % 2 === 0 ? "#2e6b35" : "#265c2e");
      if (dy % 3 === 2 || dy === fh - 1) {
        v.cylinder(cx, y, cz, Math.max(1, r - 1), 1, SNOW);
      }
    }
  }

  function bush(x, z) {
    v.sphere(x, 1, z, 2, "#2e6b35");
    v.sphere(x, 2, z, 1, SNOW);
  }

  function lantern(x, z) {
    v.line(x, 1, z, x, 6, z, TIMBER);
    v.set(x, 4, z, "#ffbf4d", "emissive");
    v.set(x, 5, z, "#ffbf4d", "emissive");
    v.set(x, 6, z, "#2f2a26");
  }

  // Snowy alpine terrain
  v.box(-34, -3, -26, 34, -2, 26, "#6e6053");
  v.box(-34, -1, -26, 34, 0, 26, "#e6eef4");
  for (let x = -34; x <= 34; x++) {
    for (let z = -26; z <= 26; z++) {
      if (Math.random() < 0.07) {
        v.set(x, 0, z, Math.random() < 0.5 ? "#d8e7f1" : "#ffffff");
      }
    }
  }

  // Raised snow terrace and stepped stone foundation
  v.box(-18, 1, -12, 18, 1, 12, "#dbe6ec");
  v.box(-15, 1, -10, 15, 2, 10, "#8a9096");
  for (let x = -15; x <= 15; x++) {
    if (Math.random() < 0.6) v.set(x, 1, 10, stonePal[Math.floor(Math.random() * 4)]);
    if (Math.random() < 0.6) v.set(x, 2, 10, stonePal[Math.floor(Math.random() * 4)]);
    if (Math.random() < 0.6) v.set(x, 1, -10, stonePal[Math.floor(Math.random() * 4)]);
    if (Math.random() < 0.6) v.set(x, 2, -10, stonePal[Math.floor(Math.random() * 4)]);
  }
  for (let z = -10; z <= 10; z++) {
    if (Math.random() < 0.55) v.set(15, 1, z, stonePal[Math.floor(Math.random() * 4)]);
    if (Math.random() < 0.55) v.set(15, 2, z, stonePal[Math.floor(Math.random() * 4)]);
    if (Math.random() < 0.55) v.set(-15, 1, z, stonePal[Math.floor(Math.random() * 4)]);
    if (Math.random() < 0.55) v.set(-15, 2, z, stonePal[Math.floor(Math.random() * 4)]);
  }
  v.box(-15, 1, -10, -15, 2, -10, "#5f666d");
  v.box(15, 1, -10, 15, 2, -10, "#5f666d");
  v.box(-15, 1, 10, -15, 2, 10, "#5f666d");
  v.box(15, 1, 10, 15, 2, 10, "#5f666d");

  // Front and back wooden steps
  v.box(-4, 2, 11, 4, 2, 12, "#8a5f36");
  v.box(-4, 2, 12, 4, 2, 12, "#c79a63");
  v.box(-4, 1, 13, 4, 1, 14, "#9a6d3f");
  v.box(-4, 2, -12, 4, 2, -11, "#8a5f36");
  v.box(-4, 1, -14, 4, 1, -13, "#9a6d3f");

  // Stepping-stone path
  for (let z = 16; z <= 24; z += 2) {
    v.box(-2, 1, z, 2, 1, z, Math.random() < 0.5 ? "#b7ada0" : "#a89e91");
  }

  // Two-story timber-and-cream chalet body
  v.box(-13, 3, -9, 13, 18, 9, CREAM);
  v.box(-13, 3, -9, 13, 3, 9, "#c2b8a6");

  // Timber framing
  for (const x of [-12, -8, -4, 4, 8, 12]) {
    for (let y = 4; y <= 10; y++) {
      v.set(x, y, 10, TIMBER);
      v.set(x, y, -10, TIMBER);
    }
    for (let y = 13; y <= 17; y++) {
      v.set(x, y, 10, TIMBER);
      v.set(x, y, -10, TIMBER);
    }
  }
  for (const z of [-8, -4, 0, 4, 8]) {
    for (let y = 4; y <= 10; y++) {
      v.set(14, y, z, TIMBER);
      v.set(-14, y, z, TIMBER);
    }
    for (let y = 13; y <= 17; y++) {
      v.set(14, y, z, TIMBER);
      v.set(-14, y, z, TIMBER);
    }
  }
  for (const y of [11, 12, 18]) {
    v.box(-14, y, 10, 14, y, 10, TIMBER);
    v.box(-14, y, -10, 14, y, -10, TIMBER);
    v.box(14, y, -9, 14, y, 9, TIMBER);
    v.box(-14, y, -9, -14, y, 9, TIMBER);
  }
  v.box(14, 3, 10, 14, 18, 10, TIMBER);
  v.box(-14, 3, 10, -14, 18, 10, TIMBER);
  v.box(14, 3, -10, 14, 18, -10, TIMBER);
  v.box(-14, 3, -10, -14, 18, -10, TIMBER);
  v.set(-8, 11, 10, "#ffbf4d", "emissive");
  v.set(8, 11, 10, "#ffbf4d", "emissive");

  // Glowing paned windows on all four faces
  windowAt("f", -11, 5); windowAt("f", 7, 5);
  windowAt("f", -11, 14); windowAt("f", 7, 14);
  windowAt("b", -11, 5); windowAt("b", 7, 5);
  windowAt("b", -11, 14); windowAt("b", 7, 14);
  windowAt("l", -6, 5); windowAt("l", 2, 5);
  windowAt("l", -6, 14); windowAt("l", 2, 14);
  windowAt("r", -6, 5); windowAt("r", 2, 5);
  windowAt("r", -6, 14); windowAt("r", 2, 14);

  // Front shutters
  for (const y0 of [5, 14]) {
    v.box(-12, y0, 10, -12, y0 + 3, 10, SHUTTER);
    v.box(-6, y0, 10, -6, y0 + 3, 10, SHUTTER);
    v.box(6, y0, 10, 6, y0 + 3, 10, SHUTTER);
    v.box(12, y0, 10, 12, y0 + 3, 10, SHUTTER);
  }

  // Glowing front doorway
  for (let x = -1; x <= 1; x++) {
    for (let y = 3; y <= 7; y++) {
      v.clear(x, y, 9);
      v.clear(x, y, 8);
      if (x === -1 || x === 1 || y === 3 || y === 7) {
        v.set(x, y, 9, TIMBER);
      } else {
        v.set(x, y, 8, "#ffac3d", "emissive");
      }
    }
  }
  v.set(0, 4, 9, TIMBER);
  v.set(0, 5, 9, TIMBER);
  v.set(0, 6, 9, TIMBER);
  v.set(1, 5, 9, "#d8a93b", "metal");

  // Back doorway
  for (let x = -1; x <= 1; x++) {
    for (let y = 3; y <= 7; y++) {
      v.clear(x, y, -9);
      v.clear(x, y, -8);
      if (x === -1 || x === 1 || y === 3 || y === 7) {
        v.set(x, y, -9, TIMBER);
      } else {
        v.set(x, y, -8, "#ffac3d", "emissive");
      }
    }
  }
  v.set(0, 4, -9, TIMBER);
  v.set(0, 5, -9, TIMBER);
  v.set(0, 6, -9, TIMBER);
  v.set(-1, 5, -9, "#d8a93b", "metal");

  // Upper front balcony
  v.box(-6, 12, 10, 6, 12, 13, WOOD);
  for (let x = -6; x <= 6; x += 2) {
    v.box(x, 12, 10, x, 12, 13, "#c79a63");
  }
  v.line(-6, 1, 13, -6, 12, 13, TIMBER);
  v.line(6, 1, 13, 6, 12, 13, TIMBER);
  v.line(-6, 12, 13, -6, 9, 10, TIMBER);
  v.line(6, 12, 13, 6, 9, 10, TIMBER);
  for (const x of [-6, -4, -2, 0, 2, 4, 6]) {
    v.box(x, 13, 13, x, 15, 13, TIMBER);
  }
  for (const z of [10, 11, 12, 13]) {
    v.box(-6, 13, z, -6, 15, z, TIMBER);
    v.box(6, 13, z, 6, 15, z, TIMBER);
  }
  v.box(-6, 15, 13, 6, 15, 13, TIMBER);
  v.box(-6, 13, 13, 6, 13, 13, TIMBER);
  v.box(-6, 15, 10, -6, 15, 13, TIMBER);
  v.box(6, 15, 10, 6, 15, 13, TIMBER);
  v.box(-6, 13, 10, -6, 13, 13, TIMBER);
  v.box(6, 13, 10, 6, 13, 13, TIMBER);

  // Balcony door
  for (let x = -1; x <= 1; x++) {
    for (let y = 13; y <= 16; y++) {
      v.clear(x, y, 9);
      v.clear(x, y, 8);
      if (x === -1 || x === 1 || y === 13 || y === 16) {
        v.set(x, y, 9, TIMBER);
      } else if (y <= 14) {
        v.set(x, y, 8, "#8a5a2e");
      } else {
        v.set(x, y, 8, "#ffd27a", "emissive");
      }
    }
  }
  v.set(1, 14, 9, "#d8a93b", "metal");

  // Timber-framed gable triangles
  for (let y = 19; y <= 31; y++) {
    const maxZ = 12 - (y - 19);
    v.box(-13, y, -maxZ, -13, y, maxZ, "#ecd9b3");
    v.box(13, y, -maxZ, 13, y, maxZ, "#ecd9b3");
  }
  v.box(-13, 19, -12, -13, 19, 12, TIMBER);
  v.box(13, 19, -12, 13, 19, 12, TIMBER);
  v.box(-13, 19, 0, -13, 31, 0, TIMBER);
  v.box(13, 19, 0, 13, 31, 0, TIMBER);
  v.box(-13, 24, -7, -13, 24, 7, TIMBER);
  v.box(13, 24, -7, 13, 24, 7, TIMBER);
  v.line(-13, 19, -11, -13, 31, 0, TIMBER);
  v.line(-13, 19, 11, -13, 31, 0, TIMBER);
  v.line(13, 19, -11, 13, 31, 0, TIMBER);
  v.line(13, 19, 11, 13, 31, 0, TIMBER);

  // Steeply pitched dark-shingle roof
  for (let t = 0; t <= 12; t++) {
    const y = 19 + t;
    const zOut = 13 - t;
    const zIn = 12 - t;
    const shingle = t % 2 === 0 ? "#4a3830" : "#41322d";
    v.box(-17, y, zIn, 17, y, zOut, shingle);
    v.box(-17, y, -zOut, 17, y, -zIn, shingle);
  }

  // Thick drifted snow blanket over the shingles
  for (let t = 0; t <= 12; t++) {
    const y = 20 + t;
    const z = 13 - t;
    v.box(-17, y, z, 17, y, z, SNOW2);
    v.box(-17, y, -z, 17, y, -z, SNOW2);
  }
  v.box(-17, 32, 0, 17, 32, 0, "#4a3830");
  v.box(-17, 33, 0, 17, 33, 0, SNOW2);

  // Eaves, bargeboards, snow lips and icicles
  v.box(-17, 18, 13, 17, 18, 13, TIMBER);
  v.box(-17, 18, -13, 17, 18, -13, TIMBER);
  v.line(18, 19, 13, 18, 32, 0, TIMBER);
  v.line(18, 19, -13, 18, 32, 0, TIMBER);
  v.line(-18, 19, 13, -18, 32, 0, TIMBER);
  v.line(-18, 19, -13, -18, 32, 0, TIMBER);
  for (let x = -17; x <= 17; x += 4) {
    v.set(x, 19, 14, SNOW);
    v.set(x, 20, 14, SNOW);
    v.set(x, 19, -14, SNOW);
    v.set(x, 20, -14, SNOW);
  }
  for (const x of [-15, -11, -7, -3, 1, 5, 9, 13]) {
    v.set(x, 18, 14, "#cfeaf8", "glass");
    v.set(x, 18, -14, "#cfeaf8", "glass");
    if ((x + 15) % 8 === 0) {
      v.set(x, 17, 14, "#cfeaf8", "glass");
      v.set(x, 17, -14, "#cfeaf8", "glass");
    }
  }

  // Tall stone chimney rising through the roof
  v.box(7, 20, 3, 9, 35, 5, "#8b9299");
  for (let x = 7; x <= 9; x++) {
    for (let y = 20; y <= 35; y++) {
      if (Math.random() < 0.45) v.set(x, y, 5, stonePal[Math.floor(Math.random() * 4)]);
    }
  }
  for (let z = 3; z <= 5; z++) {
    for (let y = 20; y <= 35; y++) {
      if (Math.random() < 0.4) v.set(9, y, z, stonePal[Math.floor(Math.random() * 4)]);
    }
  }
  v.box(6, 28, 2, 10, 28, 6, "#59636c", "metal");
  v.box(6, 36, 2, 10, 36, 6, "#6c737b");
  v.box(7, 36, 3, 9, 36, 5, "#15161a");

  // Curling smoke trail
  for (let i = 0; i <= 20; i++) {
    const y = 37 + i;
    const cx = 8 + Math.round(Math.sin(i * 0.55) * 1.8) + Math.floor(i * 0.22);
    const cz = 4 + Math.round(Math.cos(i * 0.45) * 1.2);
    const r = i < 12 ? 1 : 2;
    v.sphere(cx, y, cz, r, i % 3 === 0 ? "#e4e8eb" : "#c9ced2");
  }

  // Snow-dusted pines flanking the chalet
  pine(-24, 14, 1);
  pine(24, 14, 2);
  pine(-24, -14, 0);
  pine(24, -16, 1);
  pine(-29, -2, 2);
  pine(29, 2, 1);
  pine(-12, -20, 0);
  pine(13, -21, 1);
  pine(-21, 20, 0);
  pine(21, 20, 0);

  // Bushes, rocks and snow mounds
  bush(-18, 8); bush(18, 8);
  bush(-18, -8); bush(18, -8);
  bush(-10, 16); bush(14, 16);
  bush(-16, -13); bush(16, -13);
  v.sphere(-20, 0, 8, 2, "#8a9299");
  v.sphere(20, 0, -10, 2, "#7f888f");
  v.sphere(-17, 0, -18, 1, "#98a0a7");
  v.sphere(17, 0, 18, 1, "#98a0a7");
  v.sphere(-22, 0, 18, 2, SNOW);
  v.sphere(22, 0, -18, 2, SNOW);

  // Stack of cut firewood beside the entrance
  const logRows = [[1, [6, 8, 10]], [2, [7, 9, 11]], [3, [6, 8, 10]], [4, [9]]];
  for (const [yy, xs] of logRows) {
    for (const xx of xs) {
      v.box(xx, yy, 11, xx, yy, 12, "#6e4526");
      v.set(xx, yy, 13, "#dcbb83");
    }
  }
  v.set(9, 5, 12, SNOW);
  v.box(13, 1, 12, 14, 1, 12, "#b98d57");
  v.line(13, 2, 12, 14, 4, 12, "#6e4526");
  v.set(14, 4, 12, "#c8ccd1", "metal");

  // Barrel and glowing lantern posts
  v.cylinder(-8, 1, 12, 1, 3, "#7c5330");
  v.cylinder(-8, 2, 12, 1, 1, "#3c3f42", "metal");
  lantern(4, 15);
  lantern(-4, 15);
  lantern(4, -15);
  lantern(-4, -15);
}
function build(v) {
  function noise(x, y, z) {
    const n = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
    return n - Math.floor(n);
  }

  function cliffHeight(x, z) {
    const px = (x + 3) / 30;
    const pz = (z - 1) / 23;
    const pr = Math.sqrt(px * px + pz * pz);
    const r = pr +
      0.035 * Math.sin(x * 0.41 + z * 0.23) +
      0.025 * Math.sin(z * 0.73 - x * 0.19);

    if (r > 1.48) return -1;
    if (r < 1) return 34;

    const t = (r - 1) / 0.48;
    const n = noise(x, 4, z) - 0.5;
    return Math.max(1, Math.min(34, Math.floor(
      34 * (1 - Math.pow(t, 1.18)) + n * 7
    )));
  }

  const H = new Map();
  for (let x = -48; x <= 48; x++) {
    for (let z = -42; z <= 42; z++) {
      const h = cliffHeight(x, z);
      if (h >= 1) H.set(x + "," + z, h);
    }
  }

  function hAt(x, z) {
    return H.get(x + "," + z) || 0;
  }

  function ring(cx, y, cz, r, thick, color, mat) {
    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        const d = Math.sqrt(dx * dx + dz * dz);
        if (d <= r + 0.15 && d >= r - thick) {
          v.set(cx + dx, y, cz + dz, color, mat);
        }
      }
    }
  }

  function rockColor(x, y, z) {
    const n = noise(x, y, z);
    if (y < 10) {
      return n < 0.42 ? "#202b32" : n < 0.78 ? "#2c383d" : "#3b4648";
    }
    if (y % 9 < 2 && n < 0.58) return "#3b494b";
    if (n < 0.16) return "#46534f";
    if (n < 0.46) return "#646c65";
    if (n < 0.78) return "#7d8175";
    return "#999487";
  }

  // Two translucent layers of ocean.
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      const n = noise(x, 0, z);
      const c = n < 0.22 ? "#246f8d" :
                n < 0.48 ? "#2b879f" :
                n < 0.76 ? "#359eae" : "#278ba4";
      v.set(x, 0, z, c, "glass");
      v.set(x, -1, z, n < 0.5 ? "#1d5875" : "#236b84", "glass");
    }
  }

  // A hollow, fully exposed cliff shell: solid-looking from every direction.
  for (const [key, h] of H) {
    const parts = key.split(",");
    const x = Number(parts[0]);
    const z = Number(parts[1]);

    for (let y = 1; y <= h; y++) {
      const exposed = y === 1 || y === h ||
        hAt(x + 1, z) < y || hAt(x - 1, z) < y ||
        hAt(x, z + 1) < y || hAt(x, z - 1) < y;

      if (exposed) {
        v.set(x, y, z, rockColor(x, y, z), "matte");
      }
    }

    if (h === 34 && noise(x, 20, z) > 0.40) {
      v.set(x, 35, z, noise(x, 21, z) > 0.5 ? "#73934f" : "#88a65a", "matte");
    } else if (h > 10 && noise(x, 22, z) > 0.90) {
      v.set(x, h + 1, z, "#5f7d48", "matte");
    }
  }

  // Broken wave crests and foam collars around the cliff.
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      if (hAt(x, z) > 0) continue;

      const n = noise(x, 1, z);
      const nearRock =
        hAt(x + 1, z) > 0 || hAt(x - 1, z) > 0 ||
        hAt(x, z + 1) > 0 || hAt(x, z - 1) > 0;
      const wave = Math.sin(x * 0.31 + z * 0.17) +
                   Math.sin(z * 0.43 - x * 0.12);

      if (nearRock && n > 0.16) {
        v.set(x, 1, z, n > 0.55 ? "#f5f2df" : "#d9eee7", "matte");
        if (n > 0.80) v.set(x, 2, z, "#ffffff", "matte");
      } else if (wave > 1.12 && n > 0.30) {
        if (n > 0.84) {
          v.set(x, 1, z, "#edf4e8", "matte");
        } else {
          v.set(x, 1, z, n > 0.55 ? "#62c2c8" : "#3da7b7", "glass");
        }
      }
    }
  }

  // Asymmetric basalt pinnacles and sea stacks.
  v.cylinder(-34, 1, -10, 5, 25, "#2b373c", "matte");
  v.sphere(-34, 26, -10, 6, "#465151", "matte");
  v.cylinder(31, 1, -13, 4, 18, "#303b40", "matte");
  v.sphere(31, 19, -13, 5, "#5c6560", "matte");
  v.sphere(-39, 4, 13, 5, "#303b40", "matte");
  v.sphere(27, 4, 25, 4, "#3c4848", "matte");
  v.sphere(-37, 7, 14, 3, "#747a70", "matte");
  v.sphere(28, 7, 25, 2, "#7b7d70", "matte");

  function foamAround(cx, cz, r) {
    for (let dx = -r - 2; dx <= r + 2; dx++) {
      for (let dz = -r - 2; dz <= r + 2; dz++) {
        const d = Math.sqrt(dx * dx + dz * dz);
        const x = cx + dx;
        const z = cz + dz;
        if (hAt(x, z) === 0 && d > r + 0.5 && d < r + 2 &&
            noise(x, 3, z) > 0.28) {
          v.set(x, 1, z, "#f4f1df", "matte");
          if (noise(x, 4, z) > 0.82) v.set(x, 2, z, "#ffffff", "matte");
        }
      }
    }
  }

  foamAround(-39, 13, 5);
  foamAround(27, 25, 4);

  // Grass tufts on the plateau.
  const tufts = [
    [-27, -10], [-29, 8], [-5, 18], [-8, -17],
    [5, 16], [20, 15], [-2, -20]
  ];
  for (const [x, z] of tufts) {
    if (hAt(x, z) === 34) {
      v.set(x, 35, z, "#6f8d4d", "matte");
      if (noise(x, 30, z) > 0.45) v.set(x, 36, z, "#87a65a", "matte");
    }
  }

  // Winding stone paths between cottage, tower, and stairway.
  v.line(-17, 35, 13, -22, 35, 18, "#a39a82", "matte");
  v.line(-17, 35, 13, 10, 35, 10, "#a39a82", "matte");

  const tx = 10;
  const tz = -2;

  // Lighthouse foundation.
  v.cylinder(tx, 35, tz, 12, 1, "#3b4747", "matte");
  v.cylinder(tx, 36, tz, 11, 2, "#77786c", "matte");
  ring(tx, 37, tz, 11, 1, "#a09b86", "matte");

  // Tapering striped shaft.
  for (let y = 38; y <= 78; y++) {
    const r = 9 - Math.floor((y - 38) / 18);
    const band = Math.floor((y - 38) / 7) % 2;
    ring(tx, y, tz, r, 2, band === 0 ? "#c94b3e" : "#f1e4cf", "matte");
  }

  // Dark interior gives the doorway and windows depth.
  v.cylinder(tx, 38, tz, 5, 41, "#3d3833", "matte");

  // Recessed front doorway.
  for (let y = 38; y <= 45; y++) {
    for (let x = tx - 2; x <= tx + 2; x++) {
      for (let z = tz + 5; z <= tz + 11; z++) {
        v.clear(x, y, z);
      }
    }
  }

  for (let y = 38; y <= 44; y++) {
    for (let x = tx - 1; x <= tx + 1; x++) {
      v.set(x, y, tz + 4, x === tx ? "#5a3d2c" : "#4a3328", "matte");
    }
  }
  v.set(tx, 42, tz + 4, "#8fc6c9", "glass");
  v.set(tx + 1, 40, tz + 5, "#b79a5a", "metal");

  for (let y = 38; y <= 45; y++) {
    v.set(tx - 3, y, tz + 8, "#3c4140", "matte");
    v.set(tx + 3, y, tz + 8, "#3c4140", "matte");
  }
  v.box(tx - 3, 46, tz + 7, tx + 3, 46, tz + 9, "#3c4140", "matte");

  // Foundation steps.
  v.box(7, 35, 14, 13, 35, 16, "#8b8979", "matte");
  v.box(7, 36, 12, 13, 36, 14, "#777869", "matte");
  v.box(7, 37, 10, 13, 37, 12, "#8b8979", "matte");

  function frontWindow(y, r, back) {
    const z = tz + (back ? -r + 1 : r - 1);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = 0; dy <= 2; dy++) {
        v.set(tx + dx, y + dy, z, "#91ced6", "glass");
      }
    }
    for (let dx = -2; dx <= 2; dx++) {
      for (let dy = -1; dy <= 3; dy++) {
        if (dx < -1 || dx > 1 || dy < 0 || dy > 2) {
          v.set(tx + dx, y + dy, z, "#35434a", "metal");
        }
      }
    }
    for (let dx = -1; dx <= 1; dx++) {
      v.set(tx + dx, y + 1, z, "#35434a", "metal");
    }
  }

  function sideWindow(y, r, left) {
    const x = tx + (left ? -r + 1 : r - 1);
    for (let dz = -1; dz <= 1; dz++) {
      for (let dy = 0; dy <= 2; dy++) {
        v.set(x, y + dy, tz + dz, "#91ced6", "glass");
      }
    }
    for (let dz = -2; dz <= 2; dz++) {
      for (let dy = -1; dy <= 3; dy++) {
        if (dz < -1 || dz > 1 || dy < 0 || dy > 2) {
          v.set(x, y + dy, tz + dz, "#35434a", "metal");
        }
      }
    }
    for (let dz = -1; dz <= 1; dz++) {
      v.set(x, y + 1, tz + dz, "#35434a", "metal");
    }
  }

  frontWindow(51, 9, false);
  frontWindow(69, 8, false);
  frontWindow(63, 8, true);
  sideWindow(72, 8, false);
  sideWindow(45, 9, true);

  // Gallery supports, deck, and railing.
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const x0 = tx + Math.round(Math.cos(a) * 7);
    const z0 = tz + Math.round(Math.sin(a) * 7);
    const x1 = tx + Math.round(Math.cos(a) * 12);
    const z1 = tz + Math.round(Math.sin(a) * 12);
    v.line(x0, 75, z0, x1, 79, z1, "#33414a", "metal");
  }

  v.cylinder(tx, 79, tz, 13, 2, "#4a4c48", "metal");
  ring(tx, 80, tz, 13, 1, "#26343b", "metal");

  // Solid lantern-room pedestal beneath the glass housing.
  v.cylinder(tx, 81, tz, 9, 4, "#34434a", "metal");
  ring(tx, 84, tz, 9, 1, "#26343b", "metal");

  for (let dx = -13; dx <= 13; dx++) {
    for (let dz = -13; dz <= 13; dz++) {
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d >= 11.3 && d <= 12.4) {
        const a = Math.atan2(dz, dx);
        if (Math.abs(Math.sin(a * 8)) < 0.20) {
          for (let y = 81; y <= 83; y++) {
            v.set(tx + dx, y, tz + dz, "#2d3b42", "metal");
          }
        }
        v.set(tx + dx, 82, tz + dz, "#43515a", "metal");
        v.set(tx + dx, 84, tz + dz, "#26343b", "metal");
      }
    }
  }

  // Glass lantern housing with metal mullions.
  v.cylinder(tx, 85, tz, 9, 1, "#2c3a42", "metal");

  for (let y = 86; y <= 95; y++) {
    for (let dx = -8; dx <= 8; dx++) {
      for (let dz = -8; dz <= 8; dz++) {
        const d = Math.sqrt(dx * dx + dz * dz);
        if (d <= 8.15 && d >= 7) {
          const a = Math.atan2(dz, dx);
          const frame = y === 86 || y === 95 ||
                        Math.abs(Math.sin(a * 4)) < 0.18;
          if (frame) {
            v.set(tx + dx, y, tz + dz, "#26343b", "metal");
          } else {
            v.set(tx + dx, y, tz + dz,
              (dx + dz + y) % 3 === 0 ? "#b9e2df" : "#91ccd4", "glass");
          }
        }
      }
    }
  }

  // Warm beacon core.
  v.cylinder(tx, 85, tz, 3, 2, "#3b4140", "metal");
  v.sphere(tx, 90, tz, 3, "#ffb84d", "emissive");
  v.sphere(tx, 90, tz, 2, "#fff0a0", "emissive");
  v.set(tx, 94, tz, "#fff7c0", "emissive");

  // Dark metal cap and finial.
  v.cylinder(tx, 96, tz, 10, 1, "#24323a", "metal");
  for (let k = 1; k <= 8; k++) {
    const r = Math.max(1, 9 - k);
    v.cylinder(tx, 96 + k, tz, r, 1,
      k % 2 ? "#2d3b42" : "#1f2c33", "metal");
  }
  v.line(tx, 105, tz, tx, 109, tz, "#26343b", "metal");
  v.set(tx, 110, tz, "#ffd37a", "emissive");

  // Keeper's cottage.
  const x0 = -26;
  const x1 = -8;
  const z0 = -3;
  const z1 = 11;
  const cx = -17;

  v.box(x0, 35, z0, x1, 35, z1, "#65665e", "matte");

  for (let y = 36; y <= 45; y++) {
    for (let x = x0; x <= x1; x++) {
      for (let z = z0; z <= z1; z++) {
        if (x === x0 || x === x1 || z === z0 || z === z1) {
          let c = y <= 38 ? "#77776c" : "#c4b89f";
          if (y > 38 && noise(x, y, z) > 0.82) c = "#b4a98f";
          v.set(x, y, z, c, "matte");
        }
      }
    }
  }

  // Timber frame.
  for (let y = 36; y <= 45; y++) {
    for (const x of [x0, x1]) {
      for (const z of [z0, z1]) {
        v.set(x, y, z, "#49392e", "matte");
      }
    }
    for (const x of [-20, -14]) {
      v.set(x, y, z0, "#49392e", "matte");
      v.set(x, y, z1, "#49392e", "matte");
    }
  }

  for (const y of [38, 45]) {
    for (let x = x0; x <= x1; x++) {
      v.set(x, y, z0, "#49392e", "matte");
      v.set(x, y, z1, "#49392e", "matte");
    }
    for (let z = z0; z <= z1; z++) {
      v.set(x0, y, z, "#49392e", "matte");
      v.set(x1, y, z, "#49392e", "matte");
    }
  }

  // Recessed cottage door.
  for (let y = 36; y <= 42; y++) {
    for (let x = -18; x <= -16; x++) {
      for (let z = 10; z <= 11; z++) v.clear(x, y, z);
    }
  }
  for (let y = 36; y <= 42; y++) {
    for (let x = -18; x <= -16; x++) {
      v.set(x, y, 10, x === -17 ? "#5b3e2c" : "#493228", "matte");
    }
  }
  v.set(-16, 39, 10, "#b79a5a", "metal");

  for (let y = 36; y <= 43; y++) {
    v.set(-19, y, 11, "#49392e", "matte");
    v.set(-15, y, 11, "#49392e", "matte");
  }
  v.box(-19, 43, 11, -15, 43, 11, "#49392e", "matte");
  v.box(-19, 35, 12, -15, 35, 13, "#8b8878", "matte");

  // Warm front window.
  for (let x = -23; x <= -21; x++) {
    for (let y = 39; y <= 41; y++) {
      v.set(x, y, 11, "#ffc36b", "emissive");
    }
  }
  for (let x = -24; x <= -20; x++) {
    for (let y = 38; y <= 42; y++) {
      if (x === -24 || x === -20 || y === 38 || y === 42) {
        v.set(x, y, 11, "#49392e", "matte");
      }
    }
  }
  for (let x = -23; x <= -21; x++) {
    v.set(x, 40, 11, "#49392e", "matte");
  }

  // Warm side window and a cool back window.
  for (let z = 3; z <= 5; z++) {
    for (let y = 39; y <= 41; y++) {
      v.set(-26, y, z, "#ffc36b", "emissive");
    }
  }
  for (let z = 2; z <= 6; z++) {
    for (let y = 38; y <= 42; y++) {
      if (z === 2 || z === 6 || y === 38 || y === 42) {
        v.set(-26, y, z, "#49392e", "matte");
      }
    }
  }
  for (let x = -14; x <= -12; x++) {
    for (let y = 39; y <= 41; y++) {
      v.set(x, y, -3, "#91ccd4", "glass");
    }
  }

  // Stone gable ends.
  for (let k = 0; k <= 8; k++) {
    const half = 9 - k;
    for (let x = cx - half; x <= cx + half; x++) {
      for (const z of [z0, z1]) {
        const edge = x === cx - half || x === cx + half;
        const c = edge ? "#49392e" : k < 2 ? "#77776c" : "#c4b89f";
        v.set(x, 46 + k, z, c, "matte");
      }
    }
  }

  // Stepped pitched roof with overhanging eaves.
  for (let k = 0; k <= 9; k++) {
    const half = 10 - k;
    const y = 46 + k;
    for (let z = z0 - 1; z <= z1 + 1; z++) {
      const xs = [cx - half, cx - half + 1, cx + half - 1, cx + half];
      for (const x of xs) {
        v.set(x, y, z, k % 2 ? "#53616b" : "#465560", "matte");
      }
    }
  }
  v.box(cx - 1, 56, z0 - 1, cx + 1, 56, z1 + 1, "#35434c", "matte");

  // Chimney and small smoke puffs.
  v.box(-23, 47, 1, -21, 56, 3, "#77776c", "matte");
  v.box(-24, 57, 0, -20, 57, 4, "#3d4445", "matte");
  v.box(-23, 59, 1, -21, 59, 3, "#aab2ac", "matte");
  v.box(-22, 61, 2, -20, 61, 4, "#b8bdb5", "matte");
  v.set(-19, 63, 3, "#c5c8bf", "matte");

  // Stone stairway descending from the plateau to the jetty.
  for (let i = 0; i <= 17; i++) {
    const z = 18 + i;
    const y = 35 - Math.floor(i * 32 / 17);
    v.box(-24, y, z, -20, y, z, "#777469", "matte");

    if (i % 3 === 0) {
      const low = Math.max(1, y - 3);
      v.box(-24, low, z, -23, y - 1, z, "#4b5350", "matte");
      v.box(-21, low, z, -20, y - 1, z, "#4b5350", "matte");
    }
  }
  v.line(-24, 35, 18, -24, 3, 35, "#4b5350", "matte");
  v.line(-20, 35, 18, -20, 3, 35, "#4b5350", "matte");

  // Weathered wooden jetty.
  for (let z = 36; z <= 60; z++) {
    for (let x = -25; x <= -19; x++) {
      v.set(x, 2, z, noise(x, 2, z) > 0.5 ? "#806044" : "#6b4e37", "matte");
    }
    v.set(-25, 1, z, "#493a2d", "matte");
    v.set(-19, 1, z, "#493a2d", "matte");
  }

  for (const z of [37, 43, 49, 55, 60]) {
    for (const x of [-25, -19]) {
      for (let y = -1; y <= 3; y++) {
        v.set(x, y, z, "#3f342b", "matte");
      }
    }
  }

  for (const z of [38, 50, 60]) {
    v.set(-24, 3, z, "#4a392b", "matte");
    v.set(-24, 4, z, "#4a392b", "matte");
  }
  v.line(-24, 4, 38, -24, 4, 60, "#8a7352", "matte");
}
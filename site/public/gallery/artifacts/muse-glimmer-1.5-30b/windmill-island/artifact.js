function build(v) {
  const h = (x, y, z) => {
    let n = (x * 37 + y * 91 + z * 57 + 101) % 100;
    if (n < 0) n += 100;
    return n / 100;
  };

  // Floating island: grassy terraced top
  for (let x = -27; x <= 27; x++) {
    for (let z = -23; z <= 23; z++) {
      const e = (x * x) / 729 + (z * z) / 529;
      if (e <= 1) {
        const hv = h(x, 0, z);
        v.set(x, 0, z, hv < 0.4 ? "#5fb24f" : hv < 0.7 ? "#68ba56" : hv < 0.9 ? "#539b44" : "#83c96d");
        v.set(x, -1, z, hv < 0.5 ? "#7a5a38" : "#86643f");
      }
    }
  }
  // Second terrace layer
  for (let x = -25; x <= 25; x++) {
    for (let z = -21; z <= 21; z++) {
      if ((x * x) / 625 + (z * z) / 441 <= 1) {
        v.set(x, -2, z, h(x, -2, z) < 0.55 ? "#8b7a60" : "#6f5d42");
      }
    }
  }
  // Irregular tapering rocky underside
  for (let y = -3; y >= -20; y--) {
    const t = -y - 3;
    const shrink = 1 - (t / 17) * 0.82;
    const rx = Math.max(2, Math.round(24 * shrink + Math.sin(y * 1.3) * 1.2));
    const rz = Math.max(2, Math.round(21 * shrink + Math.cos(y * 1.1) * 1.2));
    for (let x = -rx; x <= rx; x++) {
      for (let z = -rz; z <= rz; z++) {
        const e = (x * x) / (rx * rx) + (z * z) / (rz * rz);
        if (e <= 1) {
          const hv = h(x, y, z);
          v.set(x, y, z, hv < 0.3 ? "#9c958a" : hv < 0.6 ? "#857d72" : hv < 0.82 ? "#6f685e" : hv < 0.93 ? "#7d8a6d" : "#5f9e52");
        }
      }
    }
  }

  // Grass tufts and flowers
  for (let x = -25; x <= 25; x++) {
    for (let z = -21; z <= 21; z++) {
      if ((x * x) / 729 + (z * z) / 529 > 0.92) continue;
      if ((x - 12) * (x - 12) + (z - 14) * (z - 14) <= 36) continue;
      if (x * x + (z + 8) * (z + 8) <= 81) continue;
      if (x >= -1 && x <= 1 && z >= -1) continue;
      const hv = h(x, 17, z);
      if (hv > 0.99) {
        const f = h(x, 31, z);
        v.set(x, 1, z, f < 0.33 ? "#e7545b" : f < 0.66 ? "#f4d03f" : "#f6f0dd");
      } else if (hv > 0.965) {
        v.set(x, 1, z, "#477f36");
      }
    }
  }

  // Spring pond
  for (let dx = -5; dx <= 5; dx++) {
    for (let dz = -5; dz <= 5; dz++) {
      const d2 = dx * dx + dz * dz;
      if (d2 <= 25 && d2 > 16) v.set(12 + dx, 1, 14 + dz, "#d9c48a");
      if (d2 <= 16) v.set(12 + dx, 1, 14 + dz, h(12 + dx, 1, 14 + dz) < 0.3 ? "#8fd4f2" : "#4aa8d8", "glass");
    }
  }
  // Channel to the cliff edge
  for (let x = 10; x <= 14; x++) {
    for (let z = 18; z <= 20; z++) v.set(x, 1, z, "#4aa8d8", "glass");
  }
  // Foam lip
  v.box(10, 1, 21, 14, 1, 21, "#f4fbff", "glass");
  // Cascading waterfall
  for (let y = 0; y >= -13; y--) {
    for (let x = 10; x <= 14; x++) {
      const hv = h(x, y, 21);
      const col = x === 12 && y % 2 === 0 ? "#f4fbff" : hv < 0.22 ? "#eaf6ff" : hv < 0.55 ? "#4aa8d8" : "#2f8fc9";
      v.set(x, y, 21, col, "glass");
    }
    if (y % 4 === 0) {
      v.set(9, y, 21, "#4aa8d8", "glass");
      v.set(15, y, 21, "#4aa8d8", "glass");
    }
  }
  v.box(10, -14, 21, 14, -14, 21, "#dff3ff", "glass");
  v.set(11, -15, 21, "#f4fbff", "glass");
  v.set(12, -15, 21, "#f4fbff", "glass");
  v.set(13, -15, 21, "#f4fbff", "glass");

  // Windmill paved apron
  for (let dx = -8; dx <= 8; dx++) {
    for (let dz = -7; dz <= 7; dz++) {
      if ((dx * dx) / 64 + (dz * dz) / 49 <= 1) {
        v.set(dx, 0, dz - 8, h(dx, 0, dz - 8) < 0.5 ? "#a89f91" : "#948b7d");
      }
    }
  }

  // Tapering stone-and-timber tower
  const towerRad = y => {
    const t = (y - 1) / 16;
    return { rx: 6 - 2.5 * t, rz: 5 - 2 * t };
  };
  for (let y = 1; y <= 17; y++) {
    const r = towerRad(y);
    for (let dx = -Math.ceil(r.rx); dx <= Math.ceil(r.rx); dx++) {
      for (let dz = -Math.ceil(r.rz); dz <= Math.ceil(r.rz); dz++) {
        const rn = Math.sqrt((dx / r.rx) * (dx / r.rx) + (dz / r.rz) * (dz / r.rz));
        if (rn <= 1 && rn >= 0.62) {
          const col = (y - 1) % 5 === 0 ? "#7a4a26" : h(dx, y, dz) < 0.45 ? "#b3a68e" : h(dx, y, dz) < 0.8 ? "#a08d71" : "#94826a";
          v.set(dx, y, dz - 8, col);
        }
      }
    }
  }

  // Emissive doorway with timber frame
  v.box(-2, 1, -3, -2, 3, -3, "#5d3a1f");
  v.box(1, 1, -3, 1, 3, -3, "#5d3a1f");
  v.box(-2, 4, -3, 1, 4, -3, "#5d3a1f");
  v.box(-1, 1, -3, 0, 3, -3, "#ffbf5e", "emissive");
  v.box(-1, 0, -3, 0, 0, -3, "#8a857c");
  v.set(0, 2, -2, "#f7d25c", "metal");

  // Arched windows
  v.box(-1, 7, -4, -1, 8, -4, "#5d3a1f");
  v.box(1, 7, -4, 1, 8, -4, "#5d3a1f");
  v.box(-1, 9, -4, 1, 9, -4, "#5d3a1f");
  v.box(0, 7, -4, 0, 8, -4, "#ffd27a", "emissive");
  v.set(0, 9, -4, "#ffd27a", "emissive");
  v.box(-1, 12, -5, -1, 13, -5, "#5d3a1f");
  v.box(1, 12, -5, 1, 13, -5, "#5d3a1f");
  v.box(-1, 14, -5, 1, 14, -5, "#5d3a1f");
  v.box(0, 12, -5, 0, 13, -5, "#ffd27a", "emissive");
  v.set(0, 14, -5, "#ffd27a", "emissive");
  v.box(4, 9, -8, 4, 10, -8, "#ffd27a", "emissive");
  v.box(-4, 9, -8, -4, 10, -8, "#ffd27a", "emissive");
  v.box(-1, 13, -11, 0, 14, -11, "#ffd27a", "emissive");

  // Conical shingled roof
  for (let y = 18; y <= 25; y++) {
    const r = 4.2 - 0.55 * (y - 18);
    for (let dx = -5; dx <= 5; dx++) {
      for (let dz = -5; dz <= 5; dz++) {
        if ((dx * dx) / (r * r) + (dz * dz) / ((r * 0.9) * (r * 0.9)) <= 1) {
          v.set(dx, y, dz - 8, y % 2 === 0 ? "#7a4a34" : h(dx, y, dz) < 0.5 ? "#8d5a3b" : "#6f4530");
        }
      }
    }
  }
  v.set(0, 26, -8, "#5d3a1f");
  v.sphere(0, 27, -8, 1, "#f2c14e", "metal");

  // Sail hub
  v.line(0, 16, -5, 0, 16, 1, "#6b4226");
  const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
  for (const d of dirs) {
    for (let s = 1; s <= 8; s++) {
      const w = s === 1 ? 0 : s === 2 ? 1 : 2;
      const z = 1 + Math.floor(s / 3);
      for (let t = -w; t <= w; t++) {
        const px = d[0] * s - d[1] * t;
        const py = 16 + d[1] * s + d[0] * t;
        const wood = t === -w || t === w || s === 8 || t === 0 || s % 3 === 0;
        v.set(px, py, z, wood ? "#6b4226" : h(px, py, z) < 0.5 ? "#e8dcb8" : "#ded0a3");
      }
    }
  }
  v.sphere(0, 16, 1, 1, "#8a5a2b");
  v.set(0, 16, 2, "#f2c14e", "metal");

  // Cobblestone path to the door
  for (let z = 0; z <= 14; z++) {
    const xs = z < 6 ? [-1, 0] : z < 11 ? [0, 1] : [-1, 0];
    for (const x of xs) {
      v.set(x, 1, z, h(x, 1, z) < 0.4 ? "#a89f91" : h(x, 1, z) < 0.8 ? "#948b7d" : "#8f9a7d");
    }
  }
  // Lanterns flanking the door
  for (const x of [-2, 2]) {
    v.set(x, 1, -1, "#5d3a1f");
    v.set(x, 2, -1, "#ffcf6b", "emissive");
    v.set(x, 3, -1, "#5d3a1f");
  }

  // Stylized tree
  v.cylinder(-16, 1, -11, 1, 7, "#6e4a2b");
  v.line(-16, 7, -11, -19, 10, -13, "#6e4a2b");
  v.line(-16, 7, -11, -13, 10, -9, "#6e4a2b");
  v.line(-16, 7, -11, -16, 11, -11, "#6e4a2b");
  v.sphere(-16, 11, -11, 5, "#4e9b47");
  v.sphere(-19, 10, -10, 3, "#3f8a3a");
  v.sphere(-13, 12, -12, 3, "#5cb052");
  v.sphere(-16, 14, -11, 3, "#6bbf5a");

  // Shrubs and rocks
  v.sphere(-12, 1, 6, 2, "#3f8a3a");
  v.sphere(18, 1, -6, 2, "#4e9b47");
  v.sphere(-6, 1, 14, 1, "#3f8a3a");
  v.sphere(6, 1, -18, 1, "#4e9b47");
  v.sphere(20, 1, 3, 1, "#3f8a3a");
  v.sphere(-21, 0, 6, 2, "#8a857c");
  v.sphere(22, 0, -8, 1, "#9c958a");
  v.sphere(-8, 0, -18, 1, "#857d72");

  // Hanging vines
  v.line(-23, 0, -3, -24, -5, -3, "#4f9a46");
  v.line(21, 0, -8, 22, -6, -8, "#3f8a3a");
  v.line(8, 0, 21, 8, -6, 21, "#4f9a46");
  v.line(-14, 0, 18, -14, -5, 18, "#3f8a3a");
  v.line(18, 0, 16, 18, -5, 16, "#4f9a46");
  v.sphere(-24, -5, -3, 1, "#3f8a3a");
  v.sphere(8, -6, 21, 1, "#3f8a3a");

  // Trailing roots
  v.line(-6, -8, 4, -8, -24, 6, "#6e4a2b");
  v.line(-8, -20, 6, -10, -27, 7, "#6e4a2b");
  v.line(7, -10, -5, 9, -25, -7, "#6e4a2b");
  v.line(-2, -12, -9, -3, -26, -11, "#6e4a2b");
  v.line(12, -9, 8, 14, -20, 10, "#6e4a2b");

  // Small floating rocks
  v.sphere(-18, -25, 10, 2, "#8a857c");
  v.sphere(18, -28, -12, 1, "#9c958a");
}
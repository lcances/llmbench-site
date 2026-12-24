function build(v) {
  const hash = (x, y, z) => {
    const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };

  const LHX = -11;
  const LHZ = -8;

  // Ocean: two layered translucent water planes.
  v.box(-52, -1, -52, 52, -1, 52, "#1d6f8a", "glass");
  v.box(-52, 0, -52, 52, 0, 52, "#3fa9c4", "glass");

  for (let x = -52; x <= 52; x++) {
    for (let z = -52; z <= 52; z++) {
      if (hash(x, 0, z) > 0.985) {
        v.set(x, 0, z, "#7fd4e8", "glass");
      } else if (hash(x, 5, z) > 0.96) {
        v.set(x, 0, z, "#5fc3d8", "glass");
      }
    }
  }

  // Rocky, asymmetric cliff.
  for (let x = -32; x <= 32; x++) {
    for (let z = -30; z <= 28; z++) {
      const dx = x / 34;
      const dz = (z + 3) / 31;
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d > 1) continue;

      let baseH = d < 0.55
        ? 21
        : Math.round(21 - Math.pow((d - 0.55) / 0.45, 2) * 27);
      let h = baseH + Math.round(
        Math.sin(x * 0.45) * Math.cos(z * 0.38) * 1.1 +
        (hash(x, 0, z) - 0.5) * 1.2
      );
      if (h < -3) h = -3;

      for (let y = -4; y <= h; y++) {
        let color;
        if (y === h && h >= 17 && d < 0.78) {
          const g = hash(x, h, z);
          color = g < 0.35 ? "#5a8a3c" : g < 0.7 ? "#6fa444" : "#4c7a33";
          if (g > 0.9) color = "#86a04a";
        } else {
          const n = hash(x, y, z);
          if (y <= 1) color = n < 0.5 ? "#33373d" : "#2b2f34";
          else if (y <= 6) color = n < 0.3 ? "#4a4e54" : n < 0.7 ? "#5d6166" : "#45484d";
          else if (y <= 13) color = n < 0.25 ? "#6d7075" : n < 0.6 ? "#7d8085" : "#8a8d91";
          else if (n > 0.88) color = "#3e4247";
          else color = n < 0.4 ? "#85888d" : "#94979b";
        }
        v.set(x, y, z, color);
      }
    }
  }

  // Sea foam around the cliff base.
  for (let x = -54; x <= 54; x++) {
    for (let z = -54; z <= 54; z++) {
      const dx = x / 34;
      const dz = (z + 3) / 31;
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d >= 0.96 && d <= 1.12 && hash(x, 1, z) > 0.30) {
        v.set(x, 0, z, "#f4f7f2");
        if (hash(x, 1, z) > 0.84) {
          v.set(x, 1, z, "#ffffff");
        }
      }
    }
  }

  // Lighthouse foundation.
  v.cylinder(LHX, 21, LHZ, 9, 1, "#6b6e72");
  v.cylinder(LHX, 22, LHZ, 8, 1, "#7d8085");

  // Tapered, red-and-white striped tower.
  for (let b = 0; b < 9; b++) {
    const y0 = 23 + b * 4;
    const r = 7 - Math.floor(b / 2);
    const color = b % 2 === 0 ? "#f2ede2" : "#c6392e";
    v.cylinder(LHX, y0, LHZ, r, 4, color);
  }

  // Tower windows on all four sides.
  const winOffsets = [3, 9, 15, 21, 27, 33];
  const winFaces = ["front", "right", "back", "left", "front", "right"];
  const frame = "#e9e2d3";
  winOffsets.forEach((off, i) => {
    const wy = 23 + off;
    const r = 7 - Math.floor(Math.floor(off / 4) / 2);
    const face = winFaces[i];

    if (face === "front") {
      const sz = LHZ + r + 1;
      v.set(LHX, wy, sz, "#aedff0", "glass");
      v.set(LHX, wy + 1, sz, "#aedff0", "glass");
      for (let dx = -1; dx <= 1; dx++) v.set(LHX + dx, wy + 2, sz, frame);
      v.set(LHX - 1, wy, sz, frame); v.set(LHX + 1, wy, sz, frame);
      v.set(LHX - 1, wy + 1, sz, frame); v.set(LHX + 1, wy + 1, sz, frame);
    } else if (face === "back") {
      const sz = LHZ - r - 1;
      v.set(LHX, wy, sz, "#aedff0", "glass");
      v.set(LHX, wy + 1, sz, "#aedff0", "glass");
      for (let dx = -1; dx <= 1; dx++) v.set(LHX + dx, wy + 2, sz, frame);
      v.set(LHX - 1, wy, sz, frame); v.set(LHX + 1, wy, sz, frame);
      v.set(LHX - 1, wy + 1, sz, frame); v.set(LHX + 1, wy + 1, sz, frame);
    } else if (face === "right") {
      const sx = LHX + r + 1;
      v.set(sx, wy, LHZ, "#aedff0", "glass");
      v.set(sx, wy + 1, LHZ, "#aedff0", "glass");
      for (let dz = -1; dz <= 1; dz++) v.set(sx, wy + 2, LHZ + dz, frame);
      v.set(sx, wy, LHZ - 1, frame); v.set(sx, wy, LHZ + 1, frame);
      v.set(sx, wy + 1, LHZ - 1, frame); v.set(sx, wy + 1, LHZ + 1, frame);
    } else {
      const sx = LHX - r - 1;
      v.set(sx, wy, LHZ, "#aedff0", "glass");
      v.set(sx, wy + 1, LHZ, "#aedff0", "glass");
      for (let dz = -1; dz <= 1; dz++) v.set(sx, wy + 2, LHZ + dz, frame);
      v.set(sx, wy, LHZ - 1, frame); v.set(sx, wy, LHZ + 1, frame);
      v.set(sx, wy + 1, LHZ - 1, frame); v.set(sx, wy + 1, LHZ + 1, frame);
    }
  });

  // Recessed doorway.
  for (let x = LHX - 1; x <= LHX + 1; x++) {
    for (let y = 23; y <= 26; y++) {
      v.clear(x, y, LHZ + 7);
    }
  }
  v.box(LHX - 1, 23, LHZ + 6, LHX + 1, 26, LHZ + 6, "#4a3423");
  v.box(LHX - 2, 23, LHZ + 7, LHX - 2, 27, LHZ + 7, "#f2ede2");
  v.box(LHX + 2, 23, LHZ + 7, LHX + 2, 27, LHZ + 7, "#f2ede2");
  v.box(LHX - 2, 27, LHZ + 7, LHX + 2, 27, LHZ + 7, "#f2ede2");
  v.box(LHX - 2, 22, LHZ + 6, LHX + 2, 22, LHZ + 9, "#8a8d91");
  v.set(LHX, 28, LHZ + 7, "#ffca55", "emissive");
  v.set(LHX - 1, 28, LHZ + 7, "#e9e2d3");
  v.set(LHX + 1, 28, LHZ + 7, "#e9e2d3");

  // Observation gallery.
  v.cylinder(LHX, 59, LHZ, 6, 1, "#3d4148", "metal");
  v.line(LHX - 3, 58, LHZ - 3, LHX - 5, 59, LHZ - 5, "#2f343a", "metal");
  v.line(LHX + 3, 58, LHZ - 3, LHX + 5, 59, LHZ - 5, "#2f343a", "metal");
  v.line(LHX - 3, 58, LHZ + 3, LHX - 5, 59, LHZ + 5, "#2f343a", "metal");
  v.line(LHX + 3, 58, LHZ + 3, LHX + 5, 59, LHZ + 5, "#2f343a", "metal");

  for (let dx = -6; dx <= 6; dx++) {
    for (let dz = -6; dz <= 6; dz++) {
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d >= 5.4 && d <= 6.4) {
        v.set(LHX + dx, 61, LHZ + dz, "#3d4148", "metal");
        if ((dx + dz) % 3 === 0) {
          v.set(LHX + dx, 60, LHZ + dz, "#3d4148", "metal");
        }
      }
    }
  }

  // Lantern room.
  v.box(LHX - 3, 60, LHZ - 3, LHX - 3, 61, LHZ - 3, "#2f343a", "metal");
  v.box(LHX + 3, 60, LHZ - 3, LHX + 3, 61, LHZ - 3, "#2f343a", "metal");
  v.box(LHX - 3, 60, LHZ + 3, LHX - 3, 61, LHZ + 3, "#2f343a", "metal");
  v.box(LHX + 3, 60, LHZ + 3, LHX + 3, 61, LHZ + 3, "#2f343a", "metal");

  for (let y = 62; y <= 68; y++) {
    for (let dx = -5; dx <= 5; dx++) {
      for (let dz = -5; dz <= 5; dz++) {
        const d = Math.sqrt(dx * dx + dz * dz);
        if (d >= 3.4 && d <= 4.4) {
          v.set(LHX + dx, y, LHZ + dz, "#c8f0f7", "glass");
        }
      }
    }
  }

  v.cylinder(LHX, 63, LHZ, 2, 5, "#ffdf6b", "emissive");
  v.cylinder(LHX, 64, LHZ, 1, 3, "#fff3a6", "emissive");

  // Dark metal cap and finial.
  v.cylinder(LHX, 69, LHZ, 4, 1, "#2f343a", "metal");
  v.cylinder(LHX, 70, LHZ, 3, 1, "#2f343a", "metal");
  v.cylinder(LHX, 71, LHZ, 2, 1, "#2f343a", "metal");
  v.cylinder(LHX, 72, LHZ, 1, 1, "#2f343a", "metal");
  v.sphere(LHX, 73, LHZ, 1, "#d9a441", "metal");
  v.line(LHX, 73, LHZ, LHX, 75, LHZ, "#d9a441", "metal");

  // Keeper's cottage.
  v.box(7, 21, -12, 19, 21, -2, "#6b6e72");
  v.hollowBox(8, 22, -11, 18, 23, -3, "#7a7e82");
  v.hollowBox(8, 24, -11, 18, 27, -3, "#e8ddc8");

  v.box(8, 24, -11, 8, 27, -11, "#5b4230");
  v.box(18, 24, -11, 18, 27, -11, "#5b4230");
  v.box(8, 24, -3, 8, 27, -3, "#5b4230");
  v.box(18, 24, -3, 18, 27, -3, "#5b4230");
  v.box(8, 24, -11, 18, 24, -11, "#5b4230");
  v.box(8, 24, -3, 18, 24, -3, "#5b4230");
  v.box(8, 27, -11, 18, 27, -11, "#5b4230");
  v.box(8, 27, -3, 18, 27, -3, "#5b4230");

  v.box(7, 28, -12, 19, 28, -2, "#55606a");
  v.box(7, 29, -11, 19, 29, -3, "#55606a");
  v.box(7, 30, -10, 19, 30, -4, "#55606a");
  v.box(7, 31, -9, 19, 31, -5, "#55606a");
  v.box(7, 32, -8, 19, 32, -6, "#55606a");
  v.box(7, 33, -7, 19, 33, -5, "#55606a");
  v.box(7, 34, -7, 19, 34, -7, "#49535d");

  v.box(16, 28, -9, 16, 34, -9, "#7a7e82");
  v.box(16, 35, -9, 16, 35, -9, "#2f343a", "metal");

  // Cottage door and warm lit windows.
  v.box(10, 22, -2, 10, 24, -2, "#4a3423");
  v.set(9, 22, -2, "#e9e2d3"); v.set(11, 22, -2, "#e9e2d3");
  v.set(9, 23, -2, "#e9e2d3"); v.set(11, 23, -2, "#e9e2d3");
  v.set(9, 24, -2, "#e9e2d3"); v.set(11, 24, -2, "#e9e2d3");
  v.box(9, 21, -2, 11, 21, -1, "#8a8d91");

  [13, 16].forEach((wx) => {
    v.set(wx, 25, -2, "#ffb84d", "emissive");
    v.set(wx, 26, -2, "#ffb84d", "emissive");
    v.set(wx - 1, 25, -2, "#e9e2d3"); v.set(wx + 1, 25, -2, "#e9e2d3");
    v.set(wx - 1, 26, -2, "#e9e2d3"); v.set(wx + 1, 26, -2, "#e9e2d3");
    v.set(wx, 27, -2, "#e9e2d3");
  });

  v.set(13, 25, -12, "#ffb84d", "emissive");
  v.set(13, 26, -12, "#ffb84d", "emissive");
  v.set(7, 25, -7, "#ffb84d", "emissive");
  v.set(7, 26, -7, "#ffb84d", "emissive");
  v.set(19, 25, -7, "#aedff0", "glass");
  v.set(19, 26, -7, "#aedff0", "glass");

  // Paths and lamp post.
  v.line(10, 22, -2, -4, 22, -4, "#9a958b");
  v.line(-4, 22, -4, -11, 22, 0, "#9a958b");
  v.line(7, 22, -1, 7, 25, -1, "#2f343a", "metal");
  v.set(7, 26, -1, "#ffca55", "emissive");

  // Weathered wooden jetty.
  const plankColors = ["#8a6f52", "#7d6248", "#957a5c"];
  for (let x = 16; x <= 20; x++) {
    for (let z = 23; z <= 46; z++) {
      v.set(x, 1, z, plankColors[Math.floor(hash(x, z, 0) * 3)]);
    }
  }
  for (let z = 24; z <= 44; z += 4) {
    v.box(16, -2, z, 16, 0, z, "#5f4a36");
    v.box(20, -2, z, 20, 0, z, "#5f4a36");
    v.set(16, 2, z, "#6b5138");
    v.set(20, 2, z, "#6b5138");
  }
  v.box(16, 0, 23, 16, 0, 46, "#6b5138");
  v.box(20, 0, 23, 20, 0, 46, "#6b5138");
  v.line(16, 3, 24, 16, 3, 46, "#6b5138");
  v.line(20, 3, 24, 20, 3, 46, "#6b5138");
  v.box(17, 2, 44, 18, 3, 45, "#9c7d53");
  v.cylinder(19, 2, 43, 1, 2, "#7a5a3d");
  v.line(19, 1, 46, 19, 4, 46, "#2f343a", "metal");
  v.set(19, 5, 46, "#ffca55", "emissive");

  // Small rowboat.
  v.box(24, 0, 34, 26, 0, 39, "#8e2e24");
  v.box(24, 1, 34, 24, 1, 39, "#b04132");
  v.box(26, 1, 34, 26, 1, 39, "#b04132");
  v.box(25, 1, 35, 25, 1, 38, "#7d6248");
  v.box(25, 2, 35, 25, 2, 35, "#6b5138");
  v.box(25, 2, 38, 25, 2, 38, "#6b5138");
  v.clear(24, 0, 39); v.clear(26, 0, 39);
  v.clear(24, 1, 39); v.clear(26, 1, 39);
  v.line(25, 2, 36, 25, 5, 36, "#5b4230");
  v.box(25, 6, 36, 26, 6, 36, "#c6392e");

  // Coastal trees, bushes and rocks.
  const tree = (x, z) => {
    v.cylinder(x, 21, z, 1, 3, "#5b4230");
    v.sphere(x, 26, z, 3, "#4c7a33");
    v.sphere(x + 1, 27, z, 2, "#5f8f3d");
  };
  tree(-18, -6);
  tree(17, 4);
  v.sphere(-18, 22, -12, 2, "#557f35");
  v.sphere(16, 22, 10, 2, "#4c7a33");
  v.sphere(-2, 22, 14, 2, "#5f8f3d");
  v.sphere(-16, 21, 13, 1, "#7d8085");
  v.sphere(22, 21, 15, 1, "#7d8085");

  // Seagulls.
  v.line(13, 38, 10, 15, 39, 10, "#ffffff");
  v.line(15, 39, 10, 17, 38, 10, "#ffffff");
  v.line(24, 42, -14, 26, 43, -14, "#ffffff");
  v.line(26, 43, -14, 28, 42, -14, "#ffffff");
}
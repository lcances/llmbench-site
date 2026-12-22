function build(v) {
  const palette = {
    grass: ["#6aa84f", "#7fb664", "#5f9947", "#8fbf72"],
    dirt: ["#5c4433", "#6b4f3a", "#7d5a3a"],
    rock: ["#8B5E3C", "#7C5033", "#6b4f3a", "#9c7a5b"],
    wood: ["#8B6914", "#6f510b", "#A0781B"],
    stone: ["#8a8e96", "#777b82", "#9a9e9e"],
    cobble: ["#a0a0a0", "#b0b0b0", "#909090"],
    canvas: ["#f0ead8", "#e6dfcc", "#f8f5e7"],
    water: ["#4dc3ff", "#74d6ff", "#2ea7e8"],
    foam: "#ffffff",
    leaf: ["#388e3c", "#43a047", "#2e7d32", "#66bb6a"],
    root: "#5c4433",
    ember: "#ffaa00",
    amberGlass: "#ffcc80"
  };

  function rv(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // === Floating island: grassy top ===
  const ISLAND_R = 20;
  for (let x = -ISLAND_R; x <= ISLAND_R; x++) {
    for (let z = -ISLAND_R; z <= ISLAND_R; z++) {
      const d = Math.hypot(x, z);
      if (d <= ISLAND_R + (Math.random() - 0.5) * 4) {
        const grassColor = rv(palette.grass);
        v.set(x, 0, z, grassColor, "matte");
        const dirtColor = rv(palette.dirt);
        v.set(x, -1, z, dirtColor, "matte");
      }
    }
  }

  // Slight hill under the windmill
  for (let x = 7; x <= 13; x++) {
    for (let z = 7; z <= 13; z++) {
      if (Math.hypot(x - 10, z - 10) <= 5) {
        v.set(x, 1, z, rv(palette.grass), "matte");
      }
    }
  }

  // === Rocky underside (tapering cone) ===
  for (let y = -1; y >= -20; y--) {
    const frac = (-y) / 20; // 0.05 … 1.0
    const radius = Math.max(0, Math.floor(ISLAND_R * (1 - frac) * 0.9));
    if (radius <= 0) continue;
    for (let x = -radius; x <= radius; x++) {
      for (let z = -radius; z <= radius; z++) {
        if (Math.hypot(x, z) <= radius) {
          const rockColor = rv(palette.rock);
          v.set(x, y, z, rockColor, "matte");
        }
      }
    }
  }

  // === Hanging roots and vines ===
  for (let i = 0; i < 10; i++) {
    const angle = i * 0.63 + 0.4;
    const topX = Math.round(Math.cos(angle) * 17);
    const topZ = Math.round(Math.sin(angle) * 17);
    const rootColor = (i % 3 === 0) ? "#2e8b57" : "#4e342e";
    v.line(topX, -1, topZ, topX + Math.round(Math.sin(i) * 2), -9, topZ + Math.round(Math.cos(i) * 2), rootColor, "matte");
  }

  // === Waterfall pool and cascade ===
  // Pool near edge at (-14, 6)
  const poolCX = -14, poolCZ = 6;
  for (let dx = -3; dx <= 3; dx++) {
    for (let dz = -3; dz <= 3; dz++) {
      if (Math.hypot(dx, dz) <= 3) {
        v.set(poolCX + dx, 1, poolCZ + dz, rv(palette.water), "glass");
      }
    }
  }

  // Cascade falls straight down along the cliff edge
  for (let y = 0; y >= -20; y--) {
    // main water sheet
    for (let x = -17; x <= -16; x++) {
      for (let z = 4; z <= 6; z++) {
        v.set(x, y, z, rv(palette.water), "glass");
      }
    }
    // white foam sprinkled
    if (Math.random() < 0.35) {
      for (let x = -17; x <= -16; x++) {
        if (Math.random() < 0.2) v.set(x, y, 5, palette.foam, "glass");
      }
    }
  }

  // White foam at the lip
  for (let dx = -2; dx <= 2; dx++) {
    for (let dz = -2; dz <= 2; dz++) {
      if (dx === 0 || dz === 2) v.set(poolCX + dx, 1, poolCZ + dz, palette.foam, "glass");
    }
  }

  // === Windmill tower ===
  const WM = { cx: 10, cz: 10 };
  const WM_R = 3;

  // Stone base (roundish)
  v.cylinder(WM.cx, 1, WM.cz, WM_R, 8, rv(palette.stone), "matte");

  // Timber upper level
  v.cylinder(WM.cx, 9, WM.cz, 2, 4, rv(palette.wood), "matte");

  // Roof cone
  for (let y = 13; y <= 19; y++) {
    const r = 4 - (y - 13); // 4 … 1
    if (r <= 0) continue;
    for (let x = WM.cx - r; x <= WM.cx + r; x++) {
      for (let z = WM.cz - r; z <= WM.cz + r; z++) {
        if (Math.hypot(x - WM.cx, z - WM.cz) <= r) {
          v.set(x, y, z, rv(["#4f3f2c", "#6b5b45", "#8d7b5b"]), "matte");
        }
      }
    }
  }

  // === Doorway (emissive warm) ===
  // Front face of stone base is z = 13. Carve and glow a doorway.
  for (let y = 1; y <= 4; y++) {
    v.clear(WM.cx, y, 13);
    v.set(WM.cx, y, 13, palette.ember, "emissive");
  }
  // Door frame
  for (let y = 5; y <= 5; y++) {
    for (let x = WM.cx - 2; x <= WM.cx + 2; x++) {
      v.set(x, y, 13, rv(palette.wood), "matte");
    }
  }

  // Side windows (west and east faces)
  for (let wy = 3; wy <= 4; wy++) {
    for (let wz = 9; wz <= 11; wz++) {
      v.set(WM.cx - 4, wy, wz, palette.amberGlass, "emissive");
      v.set(WM.cx + 4, wy, wz, palette.amberGlass, "emissive");
    }
  }

  // Timber support pillars at base corners
  const cornerX = [WM.cx - 3, WM.cx + 3];
  const cornerZ = [WM.cz - 3, WM.cz + 3];
  for (const x of cornerX) {
    for (const z of cornerZ) {
      for (let y = 1; y <= 8; y++) {
        v.set(x, y, z, rv(palette.wood), "matte");
      }
    }
  }

  // Cobblestone path leading to door (on ground, replaces grass)
  for (let x = WM.cx - 1; x <= WM.cx + 1; x++) {
    for (let z = 14; z <= WM.cz + 14; z++) {
      v.set(x, 0, z, rv(palette.cobble), "matte");
    }
  }

  // === Four sails (cross shape in front, +z side) ===
  const hub = { x: WM.cx, y: 10, z: 14 };
  const shaftColor = "#5C4D3C";
  // Support beam from tower to hub
  v.box(WM.cx, hub.y, 13, WM.cx, hub.y, 14, shaftColor, "matte");

  const clothColor = palette.canvas[0];
  const frameColor = "#5C4D3C";

  // Right blade (+x)
  for (let d = 1; d <= 9; d++) {
    for (let wy = 0; wy <= 1; wy++) {
      const y = hub.y + wy;
      for (const z of [14, 15]) {
        const isTip = (d === 9);
        const color = (isTip || wy === 1) ? frameColor : clothColor;
        v.set(hub.x + d, y, z, color, "matte");
      }
    }
  }

  // Left blade (-x)
  for (let d = 1; d <= 9; d++) {
    for (let wy = 0; wy <= 1; wy++) {
      const y = hub.y - wy;
      for (const z of [14, 15]) {
        const isTip = (d === 9);
        const color = (isTip || wy === 1) ? frameColor : clothColor;
        v.set(hub.x - d, y, z, color, "matte");
      }
    }
  }

  // Top blade (+y) – width in x
  const topLen = 8;
  for (let d = 1; d <= topLen; d++) {
    for (let wx = 0; wx <= 1; wx++) {
      const x = hub.x + wx;
      const y = hub.y + d;
      for (const z of [14, 15]) {
        const isTip = (d === topLen);
        const color = (isTip) ? frameColor : clothColor;
        v.set(x, y, z, color, "matte");
      }
    }
    // Bottom blade (-y) same length, width in x
    for (let wx = 0; wx <= 1; wx++) {
      const x = hub.x + wx;
      const y = hub.y - d;
      for (const z of [14, 15]) {
        const isTip = (d === topLen);
        const color = (isTip) ? frameColor : clothColor;
        v.set(x, y, z, color, "matte");
      }
    }
  }

  // Small central hub block
  v.box(hub.x, hub.y - 1, 14, hub.x, hub.y + 1, 16, shaftColor, "matte");
  v.set(hub.x, hub.y, 16, "#f0ead8", "matte");

  // === Framing tree with stately foliage ===
  const treeX = -9, treeZ = -14;
  // Trunk
  v.cylinder(treeX, 1, treeZ, 1, 6, rv(palette.dirt), "matte");

  // Foliage clusters
  function addSphere(cx, cy, cz, r, colorsArr) {
    const minR = Math.floor(Math.max(...colorsArr.length));
    for (let dx = -r; dx <= r; dx++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dz = -r; dz <= r; dz++) {
          if (Math.hypot(dx, dy, dz) <= r) {
            const col = rv(colorsArr);
            v.set(cx + dx, cy + dy, cz + dz, col, "matte");
          }
        }
      }
    }
  }

  addSphere(treeX, 6, treeZ, 3, palette.leaf);
  addSphere(treeX - 1, 7, treeZ - 1, 2, palette.leaf);
  addSphere(treeX + 2, 6, treeZ + 1, 2, palette.leaf);

  // Branches
  v.line(treeX, 5, treeZ, treeX + 2, 7, treeZ - 1, rv(palette.dirt), "matte");
  v.line(treeX, 4, treeZ, treeX - 3, 6, treeZ + 2, rv(palette.dirt), "matte");

  // === Shrubs and rocks framing the diorama ===
  const bushPositions = [[-18, 12], [16, -4], [-6, 18], [12, 10], [-14, -6]];
  for (const [bx, bz] of bushPositions) {
    addSphere(bx, 1, bz, 2, palette.leaf);
    v.set(bx, 2, bz, palette.leaf[1], "matte");
  }

  const rockPositions = [[-20, 6], [20, 2], [-4, -18], [8, -16], [-16, -10]];
  for (const [rx, rz] of rockPositions) {
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        if (Math.hypot(dx, dz) <= 1) {
          v.set(rx + dx, 0, rz + dz, rv(["#777b82", "#9a9e9e", "#a0a0a0"]), "matte");
        }
      }
    }
  }

  // === Small lantern on path ===
  v.box(8, 1, 18, 9, 2, 19, "#5C4D3C", "matte");
  v.set(8, 2, 18, "#ffcc80", "emissive");
}
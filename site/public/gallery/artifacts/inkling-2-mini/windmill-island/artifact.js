function build(v) {
  // ---------- palette ----------
  const GRASS = '#5da344', GRASS_D = '#4a8a39', GRASS_L = '#78c45a';
  const DIRT = '#6e4f35', DIRT_D = '#553d28';
  const ROCK = '#8a8078', ROCK_D = '#6c645d', ROCK_M = '#7d756d';
  const STONE = '#b3a48c', STONE_D = '#94826a', STONE_L = '#c2b298';
  const WOOD = '#5d4030', WOOD_D = '#472f1e', WOOD_L = '#6a4a34';
  const ROOF = '#7a4030', ROOF_D = '#5d2f23';
  const CANVAS = '#e8dfc8';
  const COBBLE = ['#a9a29a', '#948d84', '#b5afa6', '#8a837c'];
  const WATER = '#3fa7e0', WATER_L = '#7fd0f2', FOAM = '#f2f8ff';
  const DOOR_C = '#ffb84d', WIN_C = '#ffd27a';
  const METAL = '#caa64b';

  const terrY = d => (d <= 15 ? 2 : (d <= 21 ? 1 : 0));

  function blob(cx, cy, cz, radius, colors) {
    for (let y = Math.ceil(cy - radius); y <= Math.floor(cy + radius); y++) {
      const dy = y - cy;
      const rr = Math.sqrt(radius * radius - dy * dy);
      if (rr < 0.25) continue;
      for (let x = Math.ceil(cx - rr); x <= Math.floor(cx + rr); x++) {
        for (let z = Math.ceil(cz - rr); z <= Math.floor(cz + rr); z++) {
          if (Math.hypot(x - cx, z - cz) <= rr) {
            v.set(x, y, z, colors[Math.floor(Math.random() * colors.length)], 'matte');
          }
        }
      }
    }
  }

  // ---------- 1. rocky underside ----------
  for (let y = -20; y <= -1; y++) {
    const t = -y / 20;
    const r = Math.max(0.8, 26 * (1 - 0.90 * Math.pow(t, 1.2)) + 1.6 * Math.sin(y * 1.31 + 1.7) + 1.1 * Math.sin(y * 0.53 + 0.4));
    const cx = 2.5 * Math.sin(y * 0.42 + 0.8);
    const cz = 2.0 * Math.cos(y * 0.35);
    for (let x = Math.ceil(cx - r); x <= Math.floor(cx + r); x++) {
      for (let z = Math.ceil(cz - r); z <= Math.floor(cz + r); z++) {
        const d = Math.hypot(x - cx, z - cz);
        if (d > r) continue;
        const n = Math.random();
        let col = n < 0.35 ? ROCK_D : (n < 0.7 ? ROCK_M : ROCK);
        if (d > r - 2.2 && n < 0.55) col = ROCK_D;
        v.set(x, y, z, col, 'matte');
      }
    }
  }
  // tapering tip spikes
  for (let y = -23; y <= -21; y++) {
    const r = y === -21 ? 1.4 : (y === -22 ? 0.8 : 0.4);
    for (let x = -4; x <= 0; x++) for (let z = -1; z <= 3; z++) {
      if (Math.hypot(x + 2, z - 1) <= r) v.set(x, y, z, y <= -22 ? ROCK_M : ROCK_D, 'matte');
    }
  }

  // ---------- 2. terraced grassy top ----------
  for (const [ty, r] of [[0, 27], [1, 21], [2, 15]]) {
    for (let x = -r; x <= r; x++) {
      for (let z = -r; z <= r; z++) {
        const d = Math.hypot(x, z);
        if (d > r) continue;
        if (d > r - 1.5) {
          v.set(x, ty, z, Math.random() < 0.5 ? DIRT : DIRT_D, 'matte');
        } else {
          const n = Math.random();
          v.set(x, ty, z, n < 0.34 ? GRASS_D : (n < 0.67 ? GRASS : GRASS_L), 'matte');
        }
      }
    }
  }

  // ---------- 3. windmill tower ----------
  for (let y = 3; y <= 13; y++) {
    const t = (y - 3) / 10;
    const r = 7 - 2.5 * t;
    const timber = (y === 3 || y === 7 || y === 11);
    for (let x = -8; x <= 8; x++) {
      for (let z = -8; z <= 8; z++) {
        const d = Math.hypot(x, z);
        if (d > r) continue;
        let c;
        if (timber) {
          c = Math.random() < 0.5 ? WOOD : WOOD_L;
        } else {
          const n = Math.random();
          const edge = d > r - 1.3;
          c = edge ? (n < 0.5 ? STONE_D : '#a3937b') : (n < 0.35 ? STONE : (n < 0.7 ? '#a39073' : STONE_L));
        }
        v.set(x, y, z, c, 'matte');
      }
    }
  }
  // conical shingled roof
  for (let y = 14; y <= 21; y++) {
    const r = Math.max(0.5, 5.0 - 4.6 * Math.pow((y - 14) / 7, 0.9));
    for (let x = -6; x <= 6; x++) {
      for (let z = -6; z <= 6; z++) {
        const d = Math.hypot(x, z);
        if (d > r) continue;
        let c = ((y - 14) % 2 === 0) ? ROOF : ROOF_D;
        if (y === 14 && d > r - 1.6) c = WOOD; // timber eave
        v.set(x, y, z, c, 'matte');
      }
    }
  }
  v.sphere(0, 22, 0, 1, METAL, 'metal'); // finial

  // ---------- 4. doorway (carved + emissive) ----------
  for (let y = 3; y <= 6; y++) {
    const half = (y === 6) ? 0 : 1;
    const r = 7 - 2.5 * ((y - 3) / 10);
    for (let x = -half; x <= half; x++) {
      const zSurf = Math.floor(Math.sqrt(Math.max(r * r - x * x, 1)));
      for (let dz = 0; dz <= 2; dz++) v.clear(x, y, zSurf - dz);
      v.set(x, y, zSurf - 3, DOOR_C, 'emissive');
    }
  }
  const rl = 7 - 2.5 * ((7 - 3) / 10);
  for (let x = -2; x <= 2; x++) {
    const zl = Math.floor(Math.sqrt(Math.max(rl * rl - x * x, 1)));
    v.set(x, 7, zl, WOOD_D, 'matte');
  }

  // ---------- 5. arched glowing windows ----------
  function windowAt(x0, y0, zSign) {
    for (let y = y0; y <= y0 + 2; y++) {
      const half = (y === y0 + 2) ? 0 : 1;
      const r = 7 - 2.5 * ((y - 3) / 10);
      for (let x = x0 - half; x <= x0 + half; x++) {
        const zSurf = Math.floor(Math.sqrt(Math.max(r * r - x * x, 1)));
        for (let dz = 0; dz <= 1; dz++) v.clear(x, y, zSign * (zSurf - dz));
        v.set(x, y, zSign * (zSurf - 2), WIN_C, 'emissive');
      }
    }
  }
  windowAt(0, 8, 1);
  windowAt(4, 8, 1);
  windowAt(-4, 8, 1);
  windowAt(0, 9, -1); // back center

  // ---------- 6. sails + hub ----------
  const hubY = 11, hubZ = 7;
  for (const deg of [45, 135, 225, 315]) {
    const th = deg * Math.PI / 180;
    const dx = Math.cos(th), dy = Math.sin(th);
    const px = -dy, py = dx;
    for (let t = 2; t <= 12; t++) {
      const bx = Math.round(dx * t);
      const by = hubY + Math.round(dy * t);
      if (t >= 4 && t <= 11) {
        for (let k = -2; k <= 2; k++) {
          const ox = Math.round(bx + px * k);
          const oy = Math.round(by + py * k);
          const frame = Math.abs(k) === 2 || t === 4 || t === 11;
          const cross = (t === 6 || t === 9) && Math.abs(k) < 2;
          v.set(ox, oy, hubZ, (frame || cross) ? WOOD_D : CANVAS, 'matte');
        }
      }
      v.set(bx, by, hubZ, WOOD_D, 'matte'); // spar
    }
  }
  v.sphere(0, hubY, hubZ, 2, WOOD, 'matte');
  v.sphere(0, hubY, hubZ + 1, 1, METAL, 'metal');

  // ---------- 7. spring pool + waterfall ----------
  const poolX = 9, poolZ = 20;
  for (let x = -5; x <= 5; x++) {
    for (let z = -5; z <= 5; z++) {
      const d = Math.hypot(x, z);
      const px = poolX + x, pz = poolZ + z;
      if (d <= 4) {
        v.clear(px, 0, pz);
        const n = Math.random();
        v.set(px, 0, pz, d > 3.1 ? FOAM : (n < 0.5 ? WATER : WATER_L), 'glass');
      } else if (d <= 5.5 && Math.random() < 0.85) {
        v.set(px, 0, pz, DIRT_D, 'matte');
      }
    }
  }
  for (let y = -1; y >= -16; y--) {
    const xs = y >= -8 ? [7, 8, 9, 10, 11] : (y >= -13 ? [8, 9, 10] : [9]);
    const zf = y < -8 ? 27 : 26;
    for (const x of xs) {
      const n = Math.random();
      let col = n < 0.45 ? WATER : WATER_L;
      if ((y * 3 + x) % 5 === 0) col = FOAM;
      v.set(x, y, zf, col, 'glass');
      if (n < 0.18) v.set(x, y, zf + 1, WATER_L, 'glass');
    }
    if (y <= -6 && y % 3 === 0) {
      v.set(xs[0] - 1, y, zf, WATER, 'glass');
      v.set(xs[xs.length - 1] + 1, y, zf, WATER, 'glass');
    }
  }
  for (let x = 6; x <= 12; x++) v.set(x, 0, 27, FOAM, 'matte');
  for (let x = 7; x <= 11; x++) {
    v.set(x, 0, 26, FOAM, 'matte');
    v.set(x, -1, 27, FOAM, 'matte');
  }
  for (const x of [8, 9, 10]) v.set(x, -17, 26, FOAM, 'matte');
  v.set(9, -17, 27, WATER_L, 'glass');
  v.set(9, -18, 26, WATER_L, 'glass');
  v.set(8, -19, 26, WATER, 'glass');

  // ---------- 8. cobblestone path ----------
  for (let z = 8; z <= 26; z++) {
    const px = Math.round(1.4 * Math.sin(z * 0.45));
    for (let dx = -1; dx <= 1; dx++) {
      const x = px + dx;
      const y = terrY(Math.hypot(x, z));
      v.set(x, y, z, COBBLE[Math.floor(Math.random() * COBBLE.length)], 'matte');
    }
    if (z % 3 === 0) {
      v.set(px - 2, terrY(Math.hypot(px - 2, z)), z, '#8a837c', 'matte');
      v.set(px + 2, terrY(Math.hypot(px + 2, z + 1)), z + 1, '#8a837c', 'matte');
    }
  }

  // ---------- 9. path lanterns ----------
  function lantern(x, z) {
    const y = terrY(Math.hypot(x, z));
    v.set(x, y, z, WOOD_D, 'matte');
    v.set(x, y + 1, z, WOOD_D, 'matte');
    v.set(x, y + 2, z, WIN_C, 'emissive');
  }
  lantern(3, 8);
  lantern(-4, 19);

  // ---------- 10. foliage: tree, shrubs, rocks ----------
  v.cylinder(-9, 3, 4, 1.5, 5, WOOD, 'matte');
  blob(-9, 8, 4, 4.2, ['#3f7d33', '#4d8f3d', '#5da344', '#2e6b28']);
  blob(-6.8, 10, 5.5, 2.8, ['#4d8f3d', '#5da344', '#3f7d33']);
  blob(-11.5, 10.5, 3, 2.8, ['#4d8f3d', '#5da344']);
  blob(-9, 12, 4, 2.3, ['#5da344', '#76c05a']);
  blob(14, 1.6, -13, 2.2, ['#4a8a39', '#3e7d3a', '#5da344']);
  blob(-14, 0.7, 14, 2.4, ['#4a8a39', '#3e7d3a', '#5da344']);
  blob(-2, 2.7, -11, 2.0, ['#4a8a39', '#3e7d3a']);
  blob(18, 1.7, 2, 2.1, ['#4a8a39', '#5da344', '#3e7d3a']);
  blob(16, 1.6, -8, 2.2, [ROCK, ROCK_D, ROCK_M]);
  blob(-17, 1.6, -6, 2.3, [ROCK, ROCK_M, ROCK_D]);
  blob(4, 1.6, -19, 1.9, [ROCK, ROCK_D]);
  blob(10, 2.6, -9, 1.6, [ROCK, ROCK_M, ROCK_D]);

  // ---------- 11. grass tufts + flowers ----------
  const excl = [
    [0, 0, 8.5], [-9, 4, 6.5], [9, 20, 6.5], [3, 8, 2.5], [-4, 19, 2.5],
    [14, -13, 4], [-14, 14, 4], [-2, -11, 4], [18, 2, 4],
    [16, -8, 4], [-17, -6, 4], [4, -19, 3.5], [10, -9, 3.5]
  ];
  const excluded = (x, z) =>
    (Math.abs(x) < 3.5 && z > 5) || excl.some(([ex, ez, r]) => (x - ex) * (x - ex) + (z - ez) * (z - ez) < r * r);
  for (let i = 0; i < 170; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * 26;
    const x = Math.round(Math.cos(a) * r), z = Math.round(Math.sin(a) * r);
    const d = Math.hypot(x, z);
    if (d > 26.3 || excluded(x, z)) continue;
    v.set(x, terrY(d) + 1, z, Math.random() < 0.5 ? GRASS_D : GRASS_L, 'matte');
  }
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * 25;
    const x = Math.round(Math.cos(a) * r), z = Math.round(Math.sin(a) * r);
    const d = Math.hypot(x, z);
    if (d > 26 || excluded(x, z)) continue;
    v.set(x, terrY(d) + 1, z, Math.random() < 0.5 ? '#e58ab0' : '#f2d15c', 'matte');
  }

  // ---------- 12. hanging vines + roots ----------
  const rootZone = (deg) => {
    for (const avoid of [66, 97]) {
      const dd = Math.abs(((deg - avoid + 540) % 360) - 180);
      if (dd < 18) return true;
    }
    return false;
  };
  for (const deg of [0, 40, 140, 180, 220, 260, 300, 330]) {
    const a = deg * Math.PI / 180;
    const vx = Math.cos(a) * 26.5, vz = Math.sin(a) * 26.5;
    const len = 4 + Math.floor(Math.random() * 6);
    for (let i = 1; i <= len; i++) {
      const sx = Math.round(vx + Math.sin(i * 0.9 + deg) * 0.8);
      const sz = Math.round(vz + Math.cos(i * 0.7 + deg) * 0.8);
      v.set(sx, -i, sz, Math.random() < 0.5 ? '#3e7d3a' : '#4d8f3d', 'matte');
    }
  }
  for (const deg of [20, 130, 190, 250, 320]) {
    const a = deg * Math.PI / 180;
    const vx = Math.cos(a) * 20.5, vz = Math.sin(a) * 20.5;
    const len = 3 + Math.floor(Math.random() * 3);
    for (let i = 1; i <= len; i++) {
      const sx = Math.round(vx + Math.sin(i * 0.9 + deg) * 0.7);
      const sz = Math.round(vz + Math.cos(i * 0.7 + deg) * 0.7);
      v.set(sx, 1 - i, sz, '#3e7d3a', 'matte');
    }
  }
  for (const deg of [15, 160, 200, 310]) {
    const a = deg * Math.PI / 180;
    const rx = Math.cos(a) * 26.5, rz = Math.sin(a) * 26.5;
    const len = 6 + Math.floor(Math.random() * 4);
    for (let i = 1; i <= len; i++) {
      const sx = Math.round(rx + Math.sin(i * 0.7 + deg * 3) * 1.2);
      const sz = Math.round(rz + Math.cos(i * 0.6 + deg * 2) * 1.2);
      v.set(sx, -i, sz, i % 3 === 0 ? '#5a4130' : '#4a3320', 'matte');
      if (Math.random() < 0.4) v.set(sx + 1, -i, sz, '#4a3320', 'matte');
    }
  }
}
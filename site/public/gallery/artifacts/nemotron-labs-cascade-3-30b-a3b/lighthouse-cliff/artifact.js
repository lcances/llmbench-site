function build(v) {
  const LCX = 14;
  const LCZ = -2;

  // helpers
  const hash01 = (x, y, z) => {
    let d = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
    d = ((d % 2) + 2) % 2 - 1;
    d = Math.abs(d);
    return d;
  };
  const rgbVar = (r, g, b, f) => {
    r = Math.max(0, Math.min(255, r * f));
    g = Math.max(0, Math.min(255, g * f));
    b = Math.max(0, Math.min(255, b * f));
    return `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
  };
  const pick = (arr, x, y, z) => arr[Math.floor(hash01(x, y, z) * arr.length) % arr.length];

  const rockPalette = ['#2d2d2d', '#383838', '#45454f'];

  const insideCliff = (x, z) => {
    const nx = (x - 10) / 32;
    const nz = (z + 6) / 24;
    const rn = Math.sqrt(nx * nx + nz * nz);
    const ang = Math.atan2(nz, nx);
    const boundary = 0.85 + 0.15 * Math.sin(ang * 3 + 0.5) + 0.05 * Math.sin(ang * 7);
    return rn <= boundary;
  };

  const insidePlateau = (x, z) => {
    const dx = x - LCX;
    const dz = z - LCZ;
    return dx * dx + dz * dz <= 12 * 12;
  };

  // ---------- water layer ----------
  const waterColors = ['#2a8abb', '#3a9fd4', '#4ab3e6'];
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      if (!insideCliff(x, z)) {
        const idx = Math.floor(hash01(x, 0, z) * waterColors.length) % waterColors.length;
        v.set(x, 0, z, waterColors[idx], 'glass');
      }
    }
  }

  // foam ring around cliff base
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      if (!insideCliff(x, z) &&
          (insideCliff(x + 1, z) || insideCliff(x - 1, z) ||
           insideCliff(x, z + 1) || insideCliff(x, z - 1))) {
        v.set(x, 0, z, '#f5f5f5', 'matte');
      }
    }
  }

  // ---------- craggy rock cliff ----------
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      if (!insideCliff(x, z)) continue;
      let h;
      if (insidePlateau(x, z)) {
        h = 26;
      } else {
        h = Math.floor(20 + 4 * Math.sin(x * 0.30) + 3 * Math.cos(z * 0.22));
        if (h < 0) h = 0;
      }
      for (let y = 0; y <= h; y++) {
        let color;
        if (y === h && hash01(x, y, z) > 0.38) {
          color = pick(['#5f7d3a', '#708d4a', '#5f6d33'], x, y, z);
        } else {
          color = pick(rockPalette, x, y, z);
        }
        // subtle vertical variation
        const f = 0.9 + hash01(x, y, z + 1) * 0.15;
        v.set(x, y, z, rgbVar(
          parseInt(color.slice(1, 3), 16),
          parseInt(color.slice(3, 5), 16),
          parseInt(color.slice(5, 7), 16), f), 'matte');
      }
    }
  }

  // cliff top grass patches on non‑plateau surface
  // (already handled by grass color in rock loop above)

  // foundation of lighthouse
  for (let dx = -4; dx <= 4; dx++) {
    for (let dz = -4; dz <= 4; dz++) {
      if (dx * dx + dz * dz <= 16) {
        v.set(LCX + dx, 27, LCZ + dz, pick(['#7a7a7a', '#858585', '#6e6e6e'], dx, 27, dz), 'matte');
      }
    }
  }

  // ---------- striped lighthouse tower ----------
  const towerR = 5;
  for (let y = 28; y <= 67; y++) {
    const stripeIdx = Math.floor((y - 28) / 4);
    const color = stripeIdx % 2 === 0 ? '#f2f2f2' : '#cc3333';
    for (let dx = -towerR; dx <= towerR; dx++) {
      for (let dz = -towerR; dz <= towerR; dz++) {
        if (dx * dx + dz * dz <= towerR * towerR) {
          v.set(LCX + dx, y, LCZ + dz, color, 'matte');
        }
      }
    }
  }

  // small glass windows on cardinal sides
  const winYs = [38, 46, 54];
  for (const wy of winYs) {
    v.set(LCX, wy, LCZ + 5, '#a8d8e8', 'glass');
    v.set(LCX - 5, wy, LCZ, '#a8d8e8', 'glass');
    v.set(LCX + 5, wy, LCZ, '#a8d8e8', 'glass');
    v.set(LCX, wy, LCZ - 5, '#a8d8e8', 'glass');
  }

  // recessed doorway on front (+z) side
  for (let dz = 0; dz <= 3; dz++) {
    for (let dx = -2; dx <= 2; dx++) {
      for (let dy = 0; dy <= 2; dy++) {
        v.clear(LCX + dx, 28 + dy, LCZ + 5 - dz);
      }
    }
  }
  // lintel above door
  for (let dx = -3; dx <= 3; dx++) {
    v.set(LCX + dx, 31, LCZ + 5, '#5b3f2c', 'wood');
  }
  // door wood inside
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = 0; dy <= 2; dy++) {
      v.set(LCX + dx, 28 + dy, LCZ + 2, '#3e2723', 'wood');
    }
  }

  // ---------- gallery observation platform ----------
  const galR = 7;
  for (let dx = -galR; dx <= galR; dx++) {
    for (let dz = -galR; dz <= galR; dz++) {
      if (dx * dx + dz * dz <= galR * galR) {
        v.set(LCX + dx, 68, LCZ + dz, '#3d2b1a', 'wood');
      }
    }
  }
  // railing posts + rail
  for (let dx = -galR; dx <= galR; dx++) {
    for (let dz = -galR; dz <= galR; dz++) {
      const idx = Math.sqrt(dx * dx + dz * dz);
      if (idx >= galR - 1 && idx <= galR + 1) {
        v.set(LCX + dx, 69, LCZ + dz, '#2f2f2f', 'metal');
        v.set(LCX + dx, 70, LCZ + dz, '#2f2f2f', 'metal');
      }
    }
  }

  // ---------- lantern room (glass shell) ----------
  const glassCol = '#a8d8e8';
  for (let y = 69; y <= 75; y++) {
    for (let dx = -3; dx <= 3; dx++) {
      for (let dz = -3; dz <= 3; dz++) {
        if (dx * dx + dz * dz <= 9) {
          v.set(LCX + dx, y, LCZ + dz, glassCol, 'glass');
        }
      }
    }
  }
  // clear interior
  for (let y = 69; y <= 75; y++) {
    for (let dx = -2; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        if (dx * dx + dz * dz <= 4) {
          v.clear(LCX + dx, y, LCZ + dz);
        }
      }
    }
  }
  // metal cap
  for (let y = 76; y <= 77; y++) {
    const rad = y === 76 ? 4 : 3;
    for (let dx = -rad; dx <= rad; dx++) {
      for (let dz = -rad; dz <= rad; dz++) {
        if (dx * dx + dz * dz <= rad * rad) {
          v.set(LCX + dx, y, LCZ + dz, '#1a1a1a', 'metal');
        }
      }
    }
  }
  // conical roof tip
  v.sphere(LCX, 79, LCZ, 2, '#222222', 'metal');

  // warm emissive beacon core
  for (let x = LCX - 1; x <= LCX + 1; x++) {
    for (let z = LCZ - 1; z <= LCZ + 1; z++) {
      for (let y = 70; y <= 73; y++) {
        v.set(x, y, z, '#fff0b0', 'emissive');
      }
    }
  }

  // ---------- keeper's cottage (just above plateau top) ----------
  const cFloorY = 27;
  const cCeilY = 31;
  const cX0 = 19, cX1 = 23;
  const cZ0 = -4, cZ1 = 0;

  // stone floor
  v.box(cX0, cFloorY, cZ0, cZ1, cFloorY, cZ1, '#8b6f47', 'matte');
  // wooden corner beams
  for (let y = cFloorY + 1; y <= cCeilY; y++) {
    for (const [cx, cz] of [[cX0, cZ0], [cX1, cZ0], [cX0, cZ1], [cX1, cZ1]]) {
      v.set(cx, y, cz, '#4a3224', 'wood');
    }
  }
  // plaster walls (only boundary cells)
  for (let y = cFloorY + 1; y <= cCeilY; y++) {
    for (let x = cX0; x <= cX1; x++) {
      for (let z = cZ0; z <= cZ1; z++) {
        if (x === cX0 || x === cX1 || z === cZ0 || z === cZ1) {
          const col = hash01(x, y, z) > 0.5 ? '#ddd0b8' : '#cfbf9a';
          v.set(x, y, z, col, 'matte');
        }
      }
    }
  }
  // gabled roof (stepped layers)
  for (let k = 0; k < 4; k++) {
    const y = cCeilY + 1 + k * 2;
    const zCenter = Math.round((cZ0 + cZ1) / 2);
    const halfZ = 2 - Math.floor(k / 2);
    if (halfZ > 0) {
      v.box(cX0 - 1, y, zCenter - halfZ, cX1 + 1, y, zCenter + halfZ, '#3b2a1a', 'wood');
    }
  }
  v.set(LCX, 40, -2, '#2b1e12', 'wood'); // ridge cap
  // warm lit window on front wall
  for (let x = 21; x <= 22; x++) {
    v.set(x, 28, 0, '#ffd27a', 'emissive');
    v.set(x, 29, 0, '#ffd27a', 'emissive');
  }
  // doorway (dark wood panel) on side
  v.set(19, 28, -2, '#3a2416', 'wood');
  v.set(19, 29, -2, '#3a2416', 'wood');

  // ---------- weathered wooden jetty ----------
  for (let x = 15; x <= 18; x++) {
    for (let z = 12; z <= 22; z += 2) {
      v.set(x, 1, z, '#7a583a', 'wood');
    }
    v.box(x, 0, 18, x, 2, 18, '#4b3221', 'wood');
  }
  // railing posts
  for (let x = 15; x <= 18; x += 2) {
    v.set(x, 2, 22, '#333333', 'metal');
    v.set(x, 3, 22, '#333333', 'metal');
  }
  // connecting rail
  for (let x = 15; x <= 18; x++) {
    v.set(x, 3, 22, '#333333', 'metal');
  }
}
function build(v) {
  function hash(x, y, z) {
    let h = x * 374761393 + y * 668265263 + z * 1442695041;
    h = (h ^ (h >>> 13)) >>> 0;
    h = (h * 1274126177) >>> 0;
    h = (h ^ (h >>> 16)) >>> 0;
    return h / 4294967295;
  }

  function snowColor(x, y, z) {
    return hash(x, y, z) > 0.5 ? '#ffffff' : '#f0f0f0';
  }

  function stoneColor(x, y, z) {
    return hash(x, y, z) > 0.5 ? '#7f8c8d' : '#95a5a6';
  }

  function woodLogColor(x, y, z) {
    return hash(x, y, z) > 0.5 ? '#795548' : '#8a6355';
  }

  function darkWood(x, y, z) {
    return hash(x, y, z) > 0.5 ? '#4a3420' : '#563e26';
  }

  // ─── Snowy ground ───
  const snowDepth = 3;
  for (let y = -snowDepth; y <= 0; y++) {
    const col = stoneColor; // placeholder, will use snow color below
    const snowC = snowColor(0, y, 0);
    v.box(-40, y, -32, 40, y, 32, snowC, 'matte');
  }

  // add extra snow drift lumps on top for variation
  for (let i = 0; i < 150; i++) {
    const x = Math.floor(hash(i*7, i*13, i*31) * 80) - 40;
    const z = Math.floor(hash(i*11, i*29, i*5) * 64) - 32;
    if (x < -11 || x > 10 || z < -7 || z > 6) {
      v.set(x, 1, z, '#ffffff', 'matte');
    }
  }

  // ─── Stone foundation ───
  for (let y = 0; y <= 3; y++) {
    const stoneCol = stoneColor(0, y, 0);
    v.box(-10, y, -6, 9, y, 7, stoneCol, 'stone');
  }

  // Stone step in front of entrance
  for (let i = 0; i < 20; i++) {
    const x = 0 + Math.floor(hash(i*5, i*11, i*7) * 6) - 3;
    const z = 8 + Math.floor(hash(i*3, i*17, i*19) * 4);
    v.set(x, 1, z, '#7f8c8d', 'matte');
    v.set(x, 2, z, '#95a5a6', 'matte');
  }

  // ─── Ground floor floor slab ───
  v.box(-10, 4, -6, 9, 4, 7, '#c6956b', 'matte');

  // ─── Ground floor walls (y=5..12) ───
  const doorRect = { x0: 2, x1: 3, y0: 5, y1: 9 };
  const windowsGroundFront = [
    { x0: -8, x1: -6, y0: 8, y1: 11 },
    { x0: 5, x1: 7, y0: 8, y1: 11 }
  ];
  const windowsGroundLeft = [
    { z0: -5, z1: -3, y0: 8, y1: 11 }
  ];
  const windowsGroundRight = [
    { z0: 4, z1: 6, y0: 8, y1: 11 }
  ];
  const windowsGroundBack = [
    { x0: -9, x1: -7, y0: 7, y1: 10 },
    { x0: 1, x1: 3, y0: 7, y1: 10 }
  ];

  for (let y = 5; y <= 12; y++) {
    for (let x = -10; x <= 9; x++) {
      // front wall z=7
      let color = '#f0e6d2';
      const inWin = windowsGroundFront.some(win =>
        x >= win.x0 && x <= win.x1 && y >= win.y0 && y <= win.y1);
      const inDoor = x >= doorRect.x0 && x <= doorRect.x1 && y >= doorRect.y0 && y <= doorRect.y1;
      if (inDoor) color = '#3b2f1f';
      else if (inWin) color = '#ffdd66';
      v.set(x, y, 7, color, 'matte');

      // back wall z=-6
      let bColor = '#f0e6d2';
      const inBackWin = windowsGroundBack.some(win =>
        x >= win.x0 && x <= win.x1 && y >= win.y0 && y <= win.y1);
      if (inBackWin) bColor = '#ffdd66';
      v.set(x, y, -6, bColor, 'matte');
    }
    for (let z = -6; z <= 7; z++) {
      // left wall x=-10
      let lColor = '#f0e6d2';
      const inLeftWin = windowsGroundLeft.some(win =>
        z >= win.z0 && z <= win.z1 && y >= win.y0 && y <= win.y1);
      if (inLeftWin) lColor = '#ffdd66';
      v.set(-10, y, z, lColor, 'matte');

      // right wall x=9
      let rColor = '#f0e6d2';
      const inRightWin = windowsGroundRight.some(win =>
        z >= win.z0 && z <= win.z1 && y >= win.y0 && y <= win.y1);
      if (inRightWin) rColor = '#ffdd66';
      v.set(9, y, z, rColor, 'matte');
    }
  }

  // Ground floor corner beams
  for (let y = 5; y <= 12; y++) {
    v.set(-10, y, 7, darkWood); v.set(9, y, 7, darkWood);
    v.set(-10, y, -6, darkWood); v.set(9, y, -6, darkWood);
  }
  // Horizontal beam band
  for (let x = -10; x <= 9; x++) {
    v.set(x, 5, 7, darkWood); v.set(x, 12, 7, darkWood);
  }
  for (let z = -6; z <= 7; z++) {
    v.set(-10, 5, z, darkWood); v.set(-10, 12, z, darkWood);
    v.set(9, 5, z, darkWood); v.set(9, 12, z, darkWood);
  }

  // Door frame (light wood)
  for (let y = 4; y <= 10; y++) {
    for (let x = 1; x <= 4; x++) {
      v.set(x, y, 8, '#e7d6b8', 'matte');
    }
  }

  // ─── Upper floor (y=14..21) ───
  for (let y = 14; y <= 21; y++) {
    for (let x = -10; x <= 9; x++) {
      let c = '#eae3d2';
      const inUpperWin = y >= 15 && y <= 18 && ((x >= -9 && x <= -7) || (x >= 4 && x <= 6));
      if (inUpperWin) c = '#ffdd66';
      v.set(x, y, 7, c, 'emissive');

      // back wall
      let bc = '#eae3d2';
      const inBack = y >= 15 && y <= 18 && ((x >= -9 && x <= -7) || (x >= 1 && x <= 3));
      if (inBack) bc = '#ffdd66';
      v.set(x, y, -6, bc, 'emissive');
    }
    for (let z = -6; z <= 7; z++) {
      let lc = '#eae3d2';
      const inLWin = y >= 16 && y <= 19 && (z >= -4 && z <= -2);
      if (inLWin) lc = '#ffdd66';
      v.set(-10, y, z, lc, 'emissive');

      let rc = '#eae3d2';
      const inRWin = y >= 16 && y <= 19 && (z >= 0 && z <= 2);
      if (inRWin) rc = '#ffdd66';
      v.set(9, y, z, rc, 'emissive');
    }
  }

  // Upper floor corner posts
  for (let y = 14; y <= 21; y++) {
    v.set(-10, y, 7, darkWood);
    v.set(9, y, 7, darkWood);
    v.set(-10, y, -6, darkWood);
    v.set(9, y, -6, darkWood);
  }
  // Horizontal beam at y=17 on front and back
  for (let x = -10; x <= 9; x++) {
    v.set(x, 17, 7, darkWood);
    v.set(x, 17, -6, darkWood);
  }
  // Vertical beams on side walls at floor level and top
  for (let y = 15; y <= 20; y++) {
    v.set(-10, y, -6, darkWood); v.set(9, y, -6, darkWood);
    v.set(-10, y, 7, darkWood); v.set(9, y, 7, darkWood);
  }

  // ─── Balcony slab and railing ───
  v.box(-10, 13, 8, 9, 13, 11, '#c6956b', 'wood');
  // Front railing
  for (let x = -10; x <= 9; x++) {
    for (let y = 13; y <= 16; y++) {
      v.set(x, y, 11, darkWood);
    }
  }
  v.set(-10, 16, 11, '#8e5a2b'); v.set(9, 16, 11, '#8e5a2b');
  // Side railing
  for (let z = 8; z <= 11; z++) {
    for (let y = 13; y <= 16; y++) {
      v.set(-10, y, z, darkWood);
      v.set(9, y, z, darkWood);
    }
  }
  v.set(-10, 16, 8, '#8e5a2b'); v.set(-10, 16, 11, '#8e5a2b');
  v.set(9, 16, 8, '#8e5a2b'); v.set(9, 16, 11, '#8e5a2b');

  // ─── Roof ───
  function roofTopAt(x) {
    if (x <= 0) {
      return 22 + (x + 12); // left side: y = x + 34
    } else {
      return Math.round(34 - (12 * x) / 11);
    }
  }

  const roofXMin = -12;
  const roofXMax = 11;
  const roofZMin = -8;
  const roofZMax = 9;

  for (let x = roofXMin; x <= roofXMax; x++) {
    const top = roofTopAt(x);
    const isSnow = hash(x, 99, 100) > 0.5; // not used, per column snow based on top layers
    for (let z = roofZMin; z <= roofZMax; z++) {
      for (let y = 22; y <= top; y++) {
        let col = (hash(x, y, z) > 0.5) ? '#333333' : '#212121';
        if (y === top || y === top - 1) {
          col = snowColor(x, y, z);
        }
        v.set(x, y, z, col, 'matte');
      }
    }
  }

  // Icicles under eave overhang
  for (let z = roofZMin + 2; z <= roofZMax - 2; z += 3) {
    for (let y = 19; y <= 21; y++) {
      const icicleCol = snowColor(-12, y, z);
      v.set(-12, y, z, icicleCol, 'glass');
    }
    for (let y = 19; y <= 21; y++) {
      const icicleCol2 = snowColor(11, y, z);
      v.set(11, y, z, icicleCol2, 'glass');
    }
  }

  // ─── Chimney ───
  for (let y = 30; y <= 42; y++) {
    for (let x = 4; x <= 5; x++) {
      for (let z = 1; z <= 2; z++) {
        const st = stoneColor(x, y, z);
        v.set(x, y, z, st, 'stone');
      }
    }
  }

  // ─── Smoke ───
  for (let i = 0; i <= 12; i++) {
    const sx = 5 + Math.floor(i * 0.6);
    const sz = 2 + Math.floor(i * 0.4);
    const sy = 44 + Math.ceil(i * 1.3);
    const smokeCol = hash(sx, sy, sz) > 0.5 ? '#cccccc' : '#d9d9d9';
    v.set(sx, sy, sz, smokeCol, 'matte');
  }

  // ─── Pine trees (snow-dusted) ───
  function pine(cx, cz) {
    // trunk
    for (let y = 0; y <= 5; y++) {
      v.set(cx, y, cz, '#5c3a21', 'matte');
    }
    const maxH = 14;
    for (let y = 6; y <= maxH; y++) {
      const r = Math.round((maxH - y) / 2);
      if (r < 1) break;
      for (let dx = -r; dx <= r; dx++) {
        for (let dz = -r; dz <= r; dz++) {
          const dist = dx * dx + dz * dz;
          if (dist <= r * r) {
            const isSnow = hash(cx + dx, y, cz + dz) > 0.65;
            const col = isSnow ? '#f0f0f0' : '#1e5a3c';
            const x = cx + dx;
            const z = cz + dz;
            if (Math.abs(x) > 64 || Math.abs(z) > 64) continue;
            v.set(x, y, z, col, 'matte');
          }
        }
      }
    }
  }

  pine(-20, 12);
  pine(20, -10);
  pine(-15, -20);
  pine(12, -24);

  // Firewood stack near entrance
  const fwY = 1;
  const fwZ = 10;
  for (let lx = 0; lx < 3; lx++) {
    for (let ly = 0; ly < 3; ly++) {
      const fxCh = 2 + lx;
      const fz = fwZ + ly;
      const logCol = woodLogColor(fxCh, fwY, fz);
      v.set(fxCh, fwY + ly, fz, logCol, 'matte');
      // end grain
      if (lx < 2) {
        v.set(fxCh * 0 + lx, fwY + ly, fz + 1, '#a67c52', 'matte');
      }
    }
  }
  // simplify above loop: replace with a simpler arrangement
  // Actually above loop may break bounds (fz+1 up to 12, fine). We'll keep simpler:
  for (let yy = 0; yy < 3; yy++) {
    for (let xx = 0; xx < 5; xx++) {
      const x = 1 + xx;
      const z = 10 + yy;
      v.set(x, 1 + yy, z, woodLogColor(x, 1+yy, z), 'matte');
    }
  }
  // Add circular end grains
  for (let yy = 0; yy < 3; yy++) {
    for (let xx = 0; xx < 5; xx++) {
      if (xx % 2 === 0) {
        v.set(1 + xx, 1 + yy, 10 + yy + 1, '#a67c52', 'matte');
      }
    }
  }
  // Ensure stack stays on snow (y>=1)
  // Already set with y=1+yy (1..3) good.
}
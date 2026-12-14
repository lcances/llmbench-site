function build(v) {
  // Color palette
  const grassTop = '#5a8f3c';
  const grassDark = '#4a7a32';
  const grassLight = '#6da84a';
  const dirt = '#8b6f47';
  const stone = '#8a8a7a';
  const stoneDark = '#6a6a5a';
  const stoneLight = '#a0a08e';
  const rock = '#707060';
  const rockDark = '#555548';
  const timber = '#6b4c33';
  const timberDark = '#4a3525';
  const shingle = '#6b4226';
  const shingleDark = '#523320';
  const canvas = '#e8dcc8';
  const canvasShade = '#d4c8b4';
  const leaf = '#3d7a28';
  const leafDark = '#2d5f1c';
  const leafLight = '#4f9a36';
  const flower = '#c45050';
  const moss = '#5a7a4a';
  const water = '#4488cc';
  const waterLight = '#66aaee';
  const foam = '#eef4ff';
  const emissive = '#ffcc44';
  const emissiveWarm = '#ffaa33';
  const cobble = '#9a9a8a';
  const cobbleDark = '#7a7a6a';
  const gold = '#cca832';
  const vineGreen = '#3a6e25';

  // Helper to add random variation
  function grassColor() {
    const r = Math.random();
    if (r < 0.6) return grassTop;
    if (r < 0.8) return grassLight;
    return grassDark;
  }
  function stoneColor() {
    const r = Math.random();
    if (r < 0.4) return stone;
    if (r < 0.7) return stoneDark;
    return stoneLight;
  }
  function rockColor() {
    const r = Math.random();
    if (r < 0.5) return rock;
    return rockDark;
  }
  function leafColor() {
    const r = Math.random();
    if (r < 0.4) return leaf;
    if (r < 0.7) return leafDark;
    return leafLight;
  }

  // ============================================================
  // 1. FLOATING ISLAND
  // ============================================================

  // Island top surface - irregular terraced grassy area
  const islandCenterX = 0;
  const islandCenterZ = 0;
  const islandRadius = 18;

  // Build island from bottom up, layer by layer
  // Underneath (rocky, tapering shape)
  for (let y = -22; y <= 0; y++) {
    let progress = (y + 22) / 22; // 0 at bottom, 1 at top
    let rad;
    if (y <= -20) {
      rad = 2 + Math.floor(progress * 8);
    } else if (y <= -15) {
      rad = 10 + Math.floor((y + 15) / 5 * 4);
    } else if (y <= -8) {
      rad = 14 + Math.floor((y + 8) / 7 * 2);
    } else {
      rad = 16 + Math.floor((y + 2) / 2 * 2);
    }

    for (let x = -rad; x <= rad; x++) {
      for (let z = -rad; z <= rad; z++) {
        let dist = Math.sqrt(x * x + z * z);
        if (dist > rad) continue;
        // Make it more organic with noise
        let nx = Math.sin(x * 0.5) * 2;
        let nz = Math.cos(z * 0.7) * 2;
        if (x + nx + z + nz > rad) continue;

        let c;
        if (y <= -18) {
          c = rockDark;
        } else if (y <= -10) {
          c = rockColor();
        } else {
          c = stoneColor();
        }
        v.set(islandCenterX + x, y, islandCenterZ + z, c, 'matte');
      }
    }
  }

  // Island bottom tapering to a point
  v.box(-2, -23, -2, 2, -24, 2, rockDark, 'matte');
  v.box(-1, -25, -1, 1, -27, 1, rock, 'matte');
  v.box(0, -28, 0, 0, -30, 0, rockDark, 'matte');

  // Terraced layers of the top
  for (let y = -1; y <= 3; y++) {
    let rad;
    if (y <= 0) {
      rad = islandRadius;
    } else if (y === 1) {
      rad = 17;
    } else if (y === 2) {
      rad = 15;
    } else {
      rad = 14;
    }
    for (let x = -rad; x <= rad; x++) {
      for (let z = -rad; z <= rad; z++) {
        let dist = Math.sqrt(x * x + z * z);
        if (dist > rad) continue;
        let nx = Math.sin(x * 0.4 + z * 0.3) * 1.5;
        if (dist + nx > rad) continue;

        let c;
        if (y === 3) {
          // Top surface - highest terrace, grass
          c = grassColor();
          // Add some flowers randomly
          if (Math.random() < 0.02) c = flower;
        } else if (y <= 0) {
          c = grassColor();
        } else {
          c = grassDark;
        }
        v.set(islandCenterX + x, y, islandCenterZ + z, c, 'matte');
      }
    }
  }

  // Lower terraces on the sides (stepped cliff effect)
  for (let terr = 0; terr < 3; terr++) {
    let tY = -1 - terr;
    let tRad = 17 + terr * 2;
    for (let x = -tRad; x <= tRad; x++) {
      for (let z = -tRad; z <= tRad; z++) {
        let dist = Math.sqrt(x * x + z * z);
        if (dist > tRad || dist < tRad - 1) continue;
        let nx = Math.sin(x * 0.3) * 2;
        if (dist + nx > tRad) continue;
        let c = terr < 2 ? stoneColor() : grassColor();
        v.set(x, tY, z, c, 'matte');
      }
    }
    // Vertical face
    for (let vy = tY - 1; vy >= tY - 2; vy--) {
      for (let x = -tRad + 1; x <= tRad - 1; x++) {
        for (let z = -tRad + 1; z <= tRad - 1; z++) {
          let dist = Math.sqrt(x * x + z * z);
          if (dist > tRad - 0.5 || dist < tRad - 3) continue;
          v.set(x, vy, z, stoneColor(), 'matte');
        }
      }
    }
  }

  // Trailing roots hanging from the bottom of the island
  for (let i = 0; i < 30; i++) {
    let angle = (i / 30) * Math.PI * 2 + Math.random() * 0.3;
    let rx = Math.floor(3 + Math.random() * 10);
    let ry = -1;
    let rz = Math.floor(3 + Math.random() * 10);
    let sx = Math.round(islandCenterX + (Math.cos(angle) * rx));
    let sz = Math.round(islandCenterZ + (Math.sin(angle) * rx));
    if (Math.sqrt(sx * sx + sz * sz) > 16) continue;
    let length = 3 + Math.floor(Math.random() * 6);
    for (let r = 0; r < length; r++) {
      let sway = Math.sin(r * 0.8 + i) * (r > 2 ? 1 : 0);
      v.set(sx + sway, ry - r, sz, timberDark, 'matte');
      if (r > 2 && Math.random() < 0.3) {
        v.set(sx + sway + (Math.random() < 0.5 ? 1 : -1), ry - r, sz, vineGreen, 'matte');
      }
    }
  }

  // Hanging vines on island edges
  for (let i = 0; i < 20; i++) {
    let angle = (i / 20) * Math.PI * 2;
    let vx = Math.round(Math.cos(angle) * (15 + Math.random() * 3));
    let vz = Math.round(Math.sin(angle) * (15 + Math.random() * 3));
    if (Math.sqrt(vx * vx + vz * vz) > 18) continue;
    let vLength = 2 + Math.floor(Math.random() * 5);
    for (let j = 0; j < vLength; j++) {
      let sway = Math.sin(j + i * 2) * 0.5;
      v.set(vx + Math.round(sway), -1 - j, vz, vineGreen, 'matte');
      if (Math.random() < 0.4) {
        v.set(vx + Math.round(sway) + (Math.random() < 0.5 ? 1 : -1), -1 - j, vz, vineGreen, 'matte');
      }
    }
  }

  // ============================================================
  // 2. WATERFALL
  // ============================================================
  // Pool on the island top (north-east side)
  const poolX = 10;
  const poolZ = 10;
  for (let px = -3; px <= 3; px++) {
    for (let pz = -3; pz <= 3; pz++) {
      let pd = Math.sqrt(px * px + pz * pz);
      if (pd > 3.5) continue;
      v.set(poolX + px, 1, poolZ + pz, water, 'glass');
    }
  }
  // Pool edge
  for (let px = -4; px <= 4; px++) {
    for (let pz = -4; pz <= 4; pz++) {
      let pd = Math.sqrt(px * px + pz * pz);
      if (pd > 4 || pd < 2.8) continue;
      v.set(poolX + px, 1, poolZ + pz, stone, 'matte');
    }
  }

  // Waterfall ledge/edge at (14, 1, 14)
  for (let lx = -4; lx <= 4; lx++) {
    for (let lz = -5; lz <= 5; lz++) {
      let ld = Math.sqrt(lx * lx + lz * lz);
      if (ld > 5 || ld < 3) continue;
      v.set(poolX + lx + 2, 2, poolZ + lz + 1, foam, 'glass');
      v.set(poolX + lx + 2, 2, poolZ + lz + 1, stone, 'matte');
    }
  }

  // Main waterfall stream
  const wfStartX = 15;
  const wfStartZ = 15;
  for (let wy = -1; wy >= -20; wy--) {
    let wWidth;
    if (wy >= -3) {
      wWidth = 3;
    } else {
      wWidth = 2 + Math.floor(Math.random() * 2);
    }
    for (let wx = -wWidth; wx <= wWidth; wx++) {
      for (let wz = -wWidth; wz <= wWidth; wz++) {
        let wd = Math.sqrt(wx * wx + wz * wz);
        if (wd > wWidth) continue;
        let splash = (Math.sin(wx * 2 + wy) + Math.cos(wz * 3 + wy)) * 0.3;
        let cx = Math.round(splash);
        let c;
        if (Math.random() < 0.15) {
          c = foam;
        } else if (Math.random() < 0.5) {
          c = waterLight;
        } else {
          c = water;
        }
        v.set(wfStartX + wx + cx, wy, wfStartZ + wz + Math.ceil(splash), c, 'glass');
      }
    }
  }

  // Splash pool at bottom of waterfall
  for (let sx = -5; sx <= 5; sx++) {
    for (let sz = -5; sz <= 5; sz++) {
      let sd = Math.sqrt(sx * sx + sz * sz);
      if (sd > 6) continue;
      v.set(wfStartX + sx, -21, wfStartZ + sz, water, 'glass');
      if (sd < 3 && Math.random() < 0.4) {
        v.set(wfStartX + sx, -20, wfStartZ + sz, foam, 'glass');
      }
    }
  }

  // ============================================================
  // 3. WINDMILL TOWER
  // ============================================================
  const millX = -3;
  const millZ = -2;
  const towerBaseY = 1;

  // Tapering tower body - build as stacked cylinders with decreasing radius
  for (let ty = 0; ty < 16; ty++) {
    let heightProgress = ty / 16;
    let radius = 4.5 - heightProgress * 1.5; // 4.5 at base, 3.0 at top
    let rInner = radius - 1; // hollow interior

    // Exterior wall
    for (let tx = -Math.ceil(radius); tx <= Math.ceil(radius); tx++) {
      for (let tz = -Math.ceil(radius); tz <= Math.ceil(radius); tz++) {
        let dist = Math.sqrt(tx * tx + tz * tz);
        if (dist > radius + 0.5) continue;
        if (dist < rInner) continue;

        let c;
        // Stone with timber banding every 3 levels
        if (ty % 3 === 0 && ty > 0) {
          c = timber;
        } else {
          c = stoneColor();
        }
        // Add stone texture variation
        v.set(millX + tx, towerBaseY + ty, millZ + tz, c, 'matte');
      }
    }
  }

  // Conical roof
  const roofY = towerBaseY + 16;
  const roofRadius = 5;
  for (let ry = 0; ry < 8; ry++) {
    let r = roofRadius * (1 - ry / 8.5);
    for (let rx = -Math.ceil(r) - 1; rx <= Math.ceil(r) + 1; rx++) {
      for (let rz = -Math.ceil(r) - 1; rz <= Math.ceil(r) + 1; rz++) {
        let dist = Math.sqrt(rx * rx + rz * rz);
        if (dist > r + 1) continue;
        let c;
        let stagger = (Math.floor(rx / 2) + Math.floor(rz / 2)) % 2;
        if (stagger === 0) {
          c = shingle;
        } else {
          c = shingleDark;
        }
        v.set(millX + rx, roofY + ry, millZ + rz, c, 'matte');
      }
    }
  }

  // Roof cap / weather vane
  v.set(millX, roofY + 8, millZ, gold, 'metal');
  v.set(millX + 1, roofY + 9, millZ, gold, 'metal');
  v.set(millX - 1, roofY + 9, millZ, gold, 'metal');

  // Doorway - arched, emissive warm glow
  const doorY = towerBaseY;
  // Door opening
  for (let dy = 0; dy < 5; dy++) {
    let dw;
    if (dy < 3) {
      dw = 2;
    } else {
      // Arched top
      dw = Math.max(0, Math.ceil(Math.sqrt((3 - dy + 1) * (3 - dy + 1))));
    }
    for (let dx = -dw; dx <= dw; dx++) {
      v.clear(millX + dx, doorY + dy, millZ + 4);
      // Emits light behind door
      if (dy <= 3) {
        v.set(millX + dx, doorY + dy, millZ + 3, emissive, 'emissive');
      }
    }
  }

  // Door frame
  v.set(millX - 3, towerBaseY, millZ + 4, timberDark, 'matte');
  v.set(millX + 3, towerBaseY, millZ + 4, timberDark, 'matte');
  for (let df = 0; df < 4; df++) {
    v.set(millX - 3, towerBaseY + df, millZ + 4, timberDark, 'matte');
    v.set(millX + 3, towerBaseY + df, millZ + 4, timberDark, 'matte');
  }

  // Windows - arched, on both sides
  function addWindow(wx, wy, wz, dir) {
    // Window cutout and emissive glow
    for (let wy2 = 0; wy2 < 3; wy2++) {
      let ww = (wy2 === 2) ? 1 : 2; // arched top
      for (let wdx = -ww; wdx <= ww; wdx++) {
        v.clear(wx + wdx, wy + wy2, wz);
        v.set(wx + wdx, wy + wy2, wz - dir, windowGlass(), 'glass');
      }
    }
  }
  function windowGlass() {
    return Math.random() < 0.5 ? '#88bbdd' : '#99ccdd';
  }

  // Side windows
  addWindow(millX - 5, towerBaseY + 5, millZ, 0);
  addWindow(millX + 5, towerBaseY + 5, millZ, 0);
  addWindow(millX, towerBaseY + 5, millZ - 5, 1);
  addWindow(millX, towerBaseY + 5, millZ + 5, -1);

  // Upper windows
  addWindow(millX - 5, towerBaseY + 9, millZ, 0);
  addWindow(millX + 5, towerBaseY + 9, millZ, 0);
  addWindow(millX, towerBaseY + 9, millZ - 5, 1);
  addWindow(millX, towerBaseY + 9, millZ + 5, -1);

  // Cobblestone path from door outward
  for (let px = 0; px < 12; px++) {
    let pw = 2 + Math.floor(Math.sin(px * 0.3) * 0.5);
    for (let pwz = -pw; pwz <= pw; pwz++) {
      let c = Math.random() < 0.3 ? cobbleDark : cobble;
      v.set(millX + pwz, towerBaseY, millZ + 4 + px, c, 'matte');
    }
  }

  // ============================================================
  // 4. WINDMILL SAILS
  // ============================================================
  const hubY = towerBaseY + 13;
  const hubZ_front = millZ + 5;

  // Hub housing
  v.set(millX, hubY, hubZ_front, '#5a5a4a', 'matte');
  v.box(millX - 1, hubY - 1, hubZ_front, millX + 1, hubY + 1, hubZ_front, stone, 'matte');

  // Four sails at 90 degree angles
  function addSail(angle, sailLen) {
    let ax = Math.cos(angle);
    let az = Math.sin(angle) ;
    // Axis perpendicular to sail plane for beam
    // A sail extends outward from hub perpendicular to rotation axis
    // Actually, let me think about this: sails on a horizontal axle windmill
    // The axle goes through the tower, sails rotate in a vertical plane facing front

    // For our windmill, the sails rotate in the +/-z facing plane
    // Sail 1: pointing +z direction (canvas outward)
    // Sail frame: beam from hub going outward
  }

  // Build all 4 sails
  for (let sa = 0; sa < 4; sa++) {
    let angle = sa * Math.PI / 2;
    // Direction the sail blade points (in xz plane)
    let dx = Math.cos(angle);
    let dz = Math.sin(angle);
    // The blade extends from hub outward in the +y direction (vertical rotation)
    // Actually for a traditional windmill, the sails rotate in a vertical plane
    // Let me orient: sails extend up/down along the z-axis facing plane
    // Hub at front of tower, 4 blades: up, down, left, right in the vertical plane

    // Sail blade: from hub, extending up (in y direction)
    let beamY_start = hubY - 1;
    let beamY_end = hubY + sailLen;

    // Main beam
    for (let sy = beamY_start; sy <= beamY_end; sy++) {
      // Offset in the direction of the sail
      let ox = dx * 0.5;
      let oz = dz * 0.5;
      v.set(
        millX + Math.round(ox),
        sy,
        hubZ_front + Math.round(oz),
        timberDark,
        'matte'
      );
    }

    // Cross beams and canvas
    for (let sy = beamY_start + 2; sy <= beamY_end - 2; sy++) {
      let progress = (sy - hubY) / (sailLen); // -1 to 1 from center
      let beamWidth = 2;
      // Extend cross beams (perpendicular to main direction)
      for (let cw = -beamWidth; cw <= beamWidth; cw++) {
        let cx2, cz2;
        // Cross direction (perpendicular to vertical)
        cx2 = dz * cw;
        cz2 = -dx * cw;
        let ex = millX + Math.round(dx * (sy - hubY)) + Math.round(cx2);
        let ey = sy;
        let ez = hubZ_front + Math.round(dz * (sy - hubY)) + Math.round(cz2);
        v.set(ex, ey, ez, timber, 'matte');

        // Canvas in the middle sections (not the frame)
        if (Math.abs(cw) < beamWidth && Math.abs(sy - hubY) > 2) {
          if ((cw + (sy - hubY)) % 2 === 0) {
            v.set(ex, ey, ez, canvas, 'matte');
          }
        }
      }
    }

    // Secondary horizontal bars for lattice
    for (let sy = beamY_start + 3; sy <= beamY_end - 3; sy += 3) {
      let offset = (sy - hubY);
      for (let lw = -1; lw <= 1; lw++) {
        let ex = millX + Math.round(dx * offset) + Math.round(dz * lw * 1.5);
        let ey = sy;
        let ez = hubZ_front + Math.round(dz * offset) + Math.round(-dx * lw * 1.5);
        v.set(ex, ey, ez, timber, 'matte');
      }
    }
  }

  // ============================================================
  // 5. STYLIZED TREE
  // ============================================================
  function placeTree(tx, ty, tz, height, crownRadius) {
    // Trunk
    for (let ty2 = 0; ty2 < height; ty2++) {
      let taper = ty2 > height * 0.7 ? 1 : 0;
      v.set(tx, ty + ty2, tz, timber, 'matte');
      if (ty2 > 0) {
        v.set(tx + 1, ty + ty2 - 1, tz, timberDark, 'matte');
        v.set(tx - 1, ty + ty2 - 1, tz, timberDark, 'matte');
      }
    }

    // Crown - layered sphere-ish
    for (let cy = 0; cy < 4; cy++) {
      let cr = crownRadius - cy * 0.4;
      let cyPos = ty + height - 1 + cy * 1.5;
      for (let cx = -Math.ceil(cr); cx <= Math.ceil(cr); cx++) {
        for (let cz2 = -Math.ceil(cr); cz2 <= Math.ceil(cr); cz2++) {
          let d = Math.sqrt(cx * cx + cz2 * cz2);
          if (d > cr) continue;
          if (Math.random() < 0.15) continue;
          v.set(tx + cx, Math.round(cyPos), tz + cz2, leafColor(), 'matte');
        }
      }
    }
    // Extra foliage clusters
    for (let i = 0; i < 6; i++) {
      let fa = Math.random() * Math.PI * 2;
      let fr = Math.random() * crownRadius;
      let fx = tx + Math.round(Math.cos(fa) * fr);
      let fz = tz + Math.round(Math.sin(fa) * fr);
      let fy = ty + height + Math.floor(Math.random() * 3 - 1);
      v.set(fx, fy, fz, leafLight, 'matte');
    }
  }

  placeTree(-12, 1, -8, 6, 4);
  placeTree(8, 1, -10, 5, 3);
  placeTree(-8, 1, 10, 5, 3.5);

  // ============================================================
  // 6. SHRUBS AND SMALL PLANTS
  // ============================================================
  function placeShrub(sx, sy, sz, radius) {
    for (let sx2 = -radius; sx2 <= radius; sx2++) {
      for (let sy2 = -1; sy2 <= 2; sy2++) {
        for (let sz2 = -radius; sz2 <= radius; sz2++) {
          let d = Math.sqrt(sx2 * sx2 + sy2 * sy2 * 0.5 + sz2 * sz2);
          if (d > radius + 0.5) continue;
          if (Math.random() < 0.1) continue;
          v.set(sx + sx2, sy + sy2, sz + sz2, leafColor(), 'matte');
        }
      }
    }
  }

  placeShrub(-10, 1, 6, 2);
  placeShrub(12, 1, 2, 2);
  placeShrub(-6, 1, -12, 1.5);
  placeShrub(14, 1, -6, 2);
  placeShrub(2, 1, -13, 1.5);

  // ============================================================
  // 7. ROCKS
  // ============================================================
  function placeRock(rx, ry, rz, radius) {
    v.sphere(rx, ry, rz, radius, rockColor(), 'matte');
    // Add some moss on top
    for (let mx = -radius + 1; mx <= radius - 1; mx++) {
      for (let mz = -radius + 1; mz <= radius - 1; mz++) {
        let d = Math.sqrt(mx * mx + mz * mz) / radius;
        if (d < 0.7 && Math.random() < 0.5) {
          v.set(rx + mx, ry + Math.floor(radius * 0.7), rz + mz, moss, 'matte');
        }
      }
    }
  }

  placeRock(-14, 1, 0, 2);
  placeRock(13, 1, 8, 1.5);
  placeRock(-5, 1, -14, 2.5);
  placeRock(15, 1, -2, 1.5);
  placeRock(0, 1, 14, 2);

  // ============================================================
  // 8. EXTRA DETAILS
  // ============================================================

  // Fences around part of the island edge
  for (let fi = 0; fi < 6; fi++) {
    let fa = fi * 0.3;
    let fx = Math.round(12 * Math.cos(fa));
    let fz = Math.round(12 * Math.sin(fa));
    if (Math.sqrt(fx * fx + fz * fz) > 16) continue;
    // Fence post
    v.set(fx, 1, fz, timber, 'matte');
    v.set(fx, 2, fz, timber, 'matte');
  }

  // Barrels near the mill
  v.set(millX - 7, 1, millZ + 6, '#7a5a3a', 'matte');
  v.set(millX - 7, 2, millZ + 6, '#7a5a3a', 'matte');
  v.set(millX - 7, 3, millZ + 6, timberDark, 'matte');
  v.box(millX - 8, 1, millZ + 5, millX - 6, 3, millZ + 7, '#6b4c33', 'matte');

  // Hay bales on island
  for (let hb = 0; hb < 3; hb++) {
    let ha = Math.random() * Math.PI * 2;
    let hr = 8 + Math.random() * 4;
    let hbx = Math.round(hr * Math.cos(ha));
    let hbz = Math.round(hr * Math.sin(ha));
    if (Math.sqrt(hbx * hbx + hbz * hbz) > 14) continue;
    v.set(hbx, 1, hbz, '#a89440', 'matte');
    v.set(hbx, 2, hbz, '#a89440', 'matte');
    v.box(hbx - 1, 1, hbz - 1, hbx + 1, 2, hbz + 1, '#b8a450', 'matte');
  }

  // Lantern near door
  v.set(millX + 5, towerBaseY + 3, millZ + 5, emissiveWarm, 'emissive');
  v.set(millX + 5, towerBaseY + 2, millZ + 5, '#333333', 'matte');
  v.set(millX + 5, towerBaseY + 4, millZ + 5, '#333333', 'matte');
  v.set(millX + 5, towerBaseY + 5, millZ + 5, '#555555', 'matte');

  // Small bridge over pool
  for (let bx = -2; bx <= 2; bx++) {
    v.set(poolX + bx + 1, 2, poolZ + 6, timber, 'matte');
  }
  v.set(poolX - 1, 2, poolZ + 6, timberDark, 'matte');
  v.set(poolX + 3, 2, poolZ + 6, timberDark, 'matte');

  // Stepping stones near waterfall
  for (let ss = 0; ss < 5; ss++) {
    let ssx = 13 + Math.floor(Math.random() * 3);
    let ssz = 19 + ss;
    v.set(ssx, towerBaseY, ssz, stoneLight, 'matte');
  }

  // Small grass tufts all over top surface
  for (let i = 0; i < 50; i++) {
    let angle = Math.random() * Math.PI * 2;
    let dist = Math.random() * 13;
    let gx = Math.round(dist * Math.cos(angle));
    let gz = Math.round(dist * Math.sin(angle));
    if (Math.sqrt(gx * gx + gz * gz) > 14) continue;
    if (i % 3 === 0) {
      // Tuft - tall grass
      v.set(gx, 2, gz, grassLight, 'matte');
      if (Math.random() < 0.5) v.set(gx, 3, gz, grassLight, 'matte');
    }
  }

  // Birds in the sky (small scattered voxels)
  let birdY = 35 + Math.floor(Math.random() * 5);
  v.set(-20, birdY, 5, '#333333', 'matte');
  v.set(-21, birdY + 1, 4, '#333333', 'matte');
  v.set(-19, birdY + 1, 6, '#333333', 'matte');
  v.set(25, birdY + 3, -10, '#444444', 'matte');
  v.set(24, birdY + 4, -11, '#444444', 'matte');
  v.set(26, birdY + 4, -9, '#444444', 'matte');

  // Floating debris / little rocks on surface
  for (let i = 0; i < 8; i++) {
    let angle = Math.random() * Math.PI * 2;
    let dist = Math.random() * 10;
    let dx = Math.round(dist * Math.cos(angle));
    let dz = Math.round(dist * Math.sin(angle));
    v.set(dx, 1, dz, stone, 'matte');
  }
}
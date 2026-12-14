function build(v) {
  // ============================================================
  //  CONSTANTS
  // ============================================================
  const HW = 14;           // half-width (+x / -x wall extent)
  const HD = 12;           // half-depth (+z front / -z back)
  const F1 = 2;            // ground floor base (top of foundation)
  const SLAB = 10;         // floor slab between stories
  const F2 = 11;           // upper floor base
  const WT = 18;           // wall top
  const RIDGE = 31;        // roof ridge height
  const RE = 18;           // roof x extent (eaves)
  const RZ = 15;           // roof z extent (eaves)
  const SL = (RIDGE - WT) / HW; // roof slope per x-unit
  const TM = "#3E2519";    // timber color (dark brown)
  const TM2 = "#5A3A1E";   // lighter timber
  const CR = "#E8D0AC";    // cream wall
  const CR2 = "#D4BC96";   // darker cream inset
  const SN = "#FFFFFF";    // snow white
  const SN2 = "#F0F5FF";   // snow blue-tint
  const SN3 = "#E8EEF8";   // snow shadow tint
  const ST = "#7A7A78";    // stone gray
  const ST2 = "#6B6B69";   // stone dark
  const RC = "#2A1A10";    // roof color (dark shingle)
  const RC2 = "#3A2818";   // roof lighter
  const GN = "#1E3D0F";    // pine dark green
  const GN2 = "#2D5A16";   // pine medium
  const GN3 = "#3B6E1C";   // pine light
  const EC = "#FFD54F";    // emissive warm window glow
  const EC2 = "#FFAB40";   // emissive orange-gold

  // ============================================================
  //  1. SNOW GROUND
  // ============================================================
  v.box(-46, 0, -46, 46, 0, 46, SN);
  // subtle snow texture
  for (let x = -46; x <= 46; x++) {
    for (let z = -46; z <= 46; z += 2) {
      let r = Math.random();
      if (r < 0.08) v.set(x, 0, z, SN2);
      else if (r < 0.12) v.set(x, 0, z, SN3);
    }
  }
  // scattered boulders poking through snow
  const bx = [[-30, 3, 14], [25, 2, 20], [-22, 1, -22], [32, 2, -8],
              [-38, 2, 5], [40, 1, -15], [-35, 2, -5], [20, 1, -25]];
  for (let [x, y, z] of bx) {
    v.sphere(x, y + 1, z, 2, ST, "matte");
    v.sphere(x, y + 2, z, 1, SN);
    // small snow cap
    v.set(x, y + 3, z, SN);
    v.set(x, y + 2, z + 1, SN);
    v.set(x - 1, y + 2, z, SN);
  }

  // ============================================================
  //  2. STONE FOUNDATION (stepped)
  // ============================================================
  v.box(-15, 0, -12, 15, 1, 13, ST, "matte");
  v.box(-14, 1, -11, 14, 1, 12, ST2, "matte");
  // stone texture variation
  for (let x = -14; x <= 14; x++) {
    for (let z = -11; z <= 13; z++) {
      let r = Math.random();
      if (r < 0.2) v.set(x, 1, z, "#8B8B89", "matte");
      else if (r < 0.35) v.set(x, 0, z, ST2, "matte");
    }
  }

  // ============================================================
  //  3. CHALET WALLS — TWO-STORY HOLLOW SHELL
  // ============================================================
  v.hollowBox(-HW, F1, -HD, HW, F1 + 7, HD, CR);       // ground floor
  v.hollowBox(-HW, F2, -HD, HW, WT, HD, CR);            // upper floor

  // Floor slab between stories (wooden)
  v.box(-HW + 1, SLAB, -HD + 1, HW - 1, SLAB, HD - 1, TM2, "matte");

  // ============================================================
  //  4. TIMBER FRAMING
  // ============================================================
  // Vertical posts on perimeter every 4 voxels
  for (let x = -HW; x <= HW; x += 4) {
    // front/back walls
    v.box(x, F1, HD, x + 1, WT, HD, TM);
    v.box(x, F1, -HD, x + 1, WT, -HD, TM);
  }
  for (let z = -HD; z <= HD; z += 4) {
    // left/right walls
    v.box(-HW, F1, z, -HW, WT, z + 1, TM);
    v.box(HW, F1, z, HW, WT, z + 1, TM);
  }
  // Horizontal beams at key heights
  for (let y of [F1, F1 + 4, SLAB, F2, F2 + 4, WT - 1, WT]) {
    v.box(-HW, y, -HD, HW, y, -HD, TM); // back
    v.box(-HW, y, HD, HW, y, HD, TM);   // front
    v.box(-HW, y, -HD, -HW, y, HD, TM); // left
    v.box(HW, y, -HD, HW, y, HD, TM);   // right
  }

  // ============================================================
  //  5. GABLE END WALLS (front z=+HD and back z=-HD)
  // ============================================================
  for (let x = -HW + 1; x <= HW - 1; x++) {
    if (x === 0) continue;
    let ay = Math.abs(x);
    let gTop = Math.floor(WT + (HW - ay) * SL);
    if (gTop > WT) {
      v.box(x, WT + 1, HD, x, gTop, HD, CR2);               // front gable
      v.box(x, WT + 1, -HD, x, gTop, -HD, CR2);             // back gable
      // timber in gable at regular intervals
      if (ay % 4 < 2) {
        v.box(x, WT + 1, HD, x, gTop, HD, TM);
        v.box(x, WT + 1, -HD, x, gTop, -HD, TM);
      }
    }
  }

  // ============================================================
  //  6. WINDOWS (timber frame with emissive glass)
  // ============================================================
  function win(wx, wy, wz, face) {
    let ww = 3, wh = 3;
    if (face === 'z') {
      // frame border
      v.box(wx - 1, wy, wz, wx + ww, wy, wz, TM);
      v.box(wx - 1, wy + wh, wz, wx + ww, wy + wh, wz, TM);
      v.box(wx - 1, wy + 1, wz, wx - 1, wy + wh - 1, wz, TM);
      v.box(wx + ww, wy + 1, wz, wx + ww, wy + wh - 1, wz, TM);
      // glass
      v.box(wx, wy + 1, wz, wx + ww - 1, wy + wh - 1, wz, EC, "emissive");
      // cross bar
      v.set(wx + 1, wy + 1, wz, TM);
      v.set(wx + ww - 1, wy + wh - 1, wz, TM);
    } else {
      v.box(wx, wy, wz - 1, wx, wy, wz + ww, TM);
      v.box(wx, wy + wh, wz - 1, wx, wy + wh, wz + ww, TM);
      v.box(wx, wy + 1, wz - 1, wx, wy + wh - 1, wz - 1, TM);
      v.box(wx, wy + 1, wz + ww, wx, wy + wh - 1, wz + ww, TM);
      v.box(wx, wy + 1, wz, wx, wy + wh - 1, wz + ww - 1, EC, "emissive");
    }
  }

  // front windows — ground floor
  win(-9, 4, HD, 'z'); win(5, 4, HD, 'z');
  // front windows — upper
  win(-9, 12, HD, 'z'); win(5, 12, HD, 'z');
  // back windows
  win(-6, 4, -HD, 'z'); win(6, 4, -HD, 'z');
  win(-6, 12, -HD, 'z'); win(6, 12, -HD, 'z');
  // side windows — ground
  win(HW + 1, 4, -5, 'x'); win(HW + 1, 4, 4, 'x');
  win(-HW - 1, 4, -5, 'x'); win(-HW - 1, 4, 4, 'x');
  // side windows — upper
  win(HW + 1, 12, 0, 'x'); win(-HW - 1, 12, 0, 'x');

  // ============================================================
  //  7. DOORWAY (front center, ground floor)
  // ============================================================
  let dx = 1, dw = 4, dh = 6;
  for (let y = F1; y < F1 + dh; y++)
    for (let x = dx; x < dx + dw; x++) v.clear(x, y, HD);
  // frame
  v.box(dx - 1, F1, HD, dx - 1, F1 + dh, HD, TM);
  v.box(dx + dw, F1, HD, dx + dw, F1 + dh, HD, TM);
  v.box(dx - 1, F1 + dh, HD, dx + dw, F1 + dh, HD, TM);
  // wooden door panels
  v.box(dx, F1 + 1, HD, dx + dw - 1, F1 + dh - 1, HD, "#6B4226", "matte");
  v.set(dx + 2, F1 + 3, HD, TM2); // handle detail
  // warm spill from doorway
  v.box(dx + 1, F1 + 1, HD + 1, dx + dw - 2, F1 + 3, HD + 1, EC2, "emissive");
  // lanterns flanking door
  v.set(dx - 2, F1 + 4, HD, "#333333", "metal");
  v.set(dx - 2, F1 + 5, HD, EC, "emissive");
  v.set(dx + dw + 1, F1 + 4, HD, "#333333", "metal");
  v.set(dx + dw + 1, F1 + 5, HD, EC, "emissive");

  // ============================================================
  //  8. BALCONY (front facade, upper floor, +z)
  // ============================================================
  let bz = HD + 3;
  // platform (wooden planks)
  v.box(-HW + 2, F2 - 1, bz - 1, HW - 2, F2 - 1, bz + 2, TM2, "matte");
  // support brackets under platform
  for (let x = -HW + 2; x <= HW - 2; x += 5) {
    v.box(x, SLAB + 1, bz + 1, x, F2 - 2, bz + 1, TM);
    // decorative bracket
    v.box(x - 1, F2 - 2, bz + 2, x + 1, F2 - 1, bz + 2, TM);
  }
  // bottom rail
  v.box(-HW + 2, F2, bz + 2, HW - 2, F2, bz + 2, TM);
  // top rail
  v.box(-HW + 2, F2 + 3, bz + 2, HW - 2, F2 + 3, bz + 2, TM);
  // posts every 3 voxels
  for (let x = -HW + 2; x <= HW - 2; x += 3) {
    v.box(x, F2 + 1, bz + 2, x, F2 + 2, bz + 2, TM);
  }
  // side rails
  v.box(-HW + 2, F2, bz - 1, -HW + 2, F2 + 3, bz - 1, TM);
  v.box(HW - 2, F2, bz - 1, HW - 2, F2 + 3, bz - 1, TM);
  // carved finials on posts
  for (let x = -HW + 2; x <= HW - 2; x += 3) {
    v.set(x, F2 + 4, bz + 2, TM);
  }
  // snow accumulation on balcony surface
  for (let x = -HW + 3; x <= HW - 3; x += 2) {
    if (Math.random() < 0.6) v.set(x, F2, bz, SN);
  }

  // ============================================================
  //  9. STEEPLY PITCHED GABLED ROOF (dark shingles)
  // ============================================================
  for (let x = -RE; x <= RE; x++) {
    let ay = Math.abs(x);
    let rTop = Math.floor(RIDGE - ay * SL);
    let rBot = Math.max(F1, rTop - 3); // 3-voxel roof thickness
    for (let z = -RZ; z <= RZ; z++) {
      let col = Math.random() < 0.3 ? RC2 : RC;
      v.box(x, rBot, z, x, rTop, z, col, "matte");
    }
  }
  // ridge beam detail (darker timber ridge cap)
  v.box(-1, RIDGE, -RZ + 1, 1, RIDGE, RZ - 1, TM);
  v.box(-RZ, RIDGE, 1, RZ, RIDGE, 1, TM);

  // ============================================================
  // 10. SNOW ON ROOF (thick drifted layers)
  // ============================================================
  for (let x = -15; x <= 15; x++) {
    let ay = Math.abs(x);
    let rTop = Math.floor(RIDGE - ay * SL);
    let depth = Math.max(1, 4 - ay / 4);  // thicker near ridge
    for (let z = -13; z <= 13; z++) {
      for (let d = 0; d < depth; d++) {
        let c = d === 0 ? SN : (Math.random() < 0.3 ? SN2 : SN);
        v.set(x, rTop + 1 + d, z, c);
      }
    }
  }
  // snow mounds along ridge
  v.sphere(0, RIDGE + 5, 0, 2, SN);
  v.sphere(-4, RIDGE + 4, -3, 1, SN);
  v.sphere(5, RIDGE + 4, 4, 1, SN);
  v.sphere(-3, RIDGE + 4, 6, 2, SN);
  v.sphere(3, RIDGE + 3, -7, 1, SN);
  v.sphere(0, RIDGE + 5, -5, 1, SN);

  // ============================================================
  // 11. ICICLES along eaves (glass material, translucent)
  // ============================================================
  for (let x = -RE; x <= RE; x++) {
    let ay = Math.abs(x);
    let eY = Math.floor(RIDGE - ay * SL) - 2;
    // front eaves
    for (let iz = 0; iz < 3; iz++) {
      if (Math.random() < 0.35) {
        let len = 1 + Math.floor(Math.random() * 3);
        for (let i = 0; i < len; i++) {
          v.set(x, eY - i, RZ + iz, "#C8DAF0", "glass");
        }
      }
    }
    // back eaves
    for (let iz = 0; iz < 3; iz++) {
      if (Math.random() < 0.35) {
        let len = 1 + Math.floor(Math.random() * 3);
        for (let i = 0; i < len; i++) {
          v.set(x, eY - i, -RZ - iz, "#C8DAF0", "glass");
        }
      }
    }
    // left-side gable eaves (front-facing triangular edge)
    if (x === -RE) {
      for (let z = 1; z <= RZ; z++) {
        if (Math.random() < 0.3) {
          let len = 1 + Math.floor(Math.random() * 2);
          for (let i = 0; i < len; i++) {
            v.set(-RE, Math.floor(RIDGE - RE * SL) - 2 - i, z, "#C8DAF0", "glass");
          }
        }
      }
    }
    // right-side gable eaves
    if (x === RE) {
      for (let z = 1; z <= RZ; z++) {
        if (Math.random() < 0.3) {
          let len = 1 + Math.floor(Math.random() * 2);
          for (let i = 0; i < len; i++) {
            v.set(RE, Math.floor(RIDGE - RE * SL) - 2 - i, z, "#C8DAF0", "glass");
          }
        }
      }
    }
  }

  // ============================================================
  // 12. CHIMNEY (stone, rises through roof)
  // ============================================================
  let chx = 7, chz = -3, chH = 34;
  // clear roof voxels where chimney passes through
  for (let x = chx - 1; x <= chx + 3; x++) {
    for (let y = 19; y <= Math.floor(RIDGE - Math.abs(x) * SL) + 1; y++) {
      for (let z = chz - 1; z <= chz + 2; z++) {
        v.clear(x, y, z);
      }
    }
  }
  // stone chimney body
  v.box(chx - 1, 16, chz - 1, chx + 2, chH, chz + 2, ST, "matte");
  // stone texture
  for (let y = 17; y <= chH - 1; y++) {
    for (let x = chx; x <= chx + 1; x++) {
      if (Math.random() < 0.25) {
        v.set(x, y, chz - 1, ST2, "matte");
        v.set(x, y, chz + 2, ST2, "matte");
      }
      if (Math.random() < 0.15) v.set(x, y, chz, ST2, "matte");
    }
    v.set(chx - 1, y, chz, "#8B8B8A", "matte");
    v.set(chx + 2, y, chz + 1, ST2, "matte");
  }
  // chimney cap (wider lip)
  v.box(chx - 2, chH, chz - 2, chx + 3, chH, chz + 3, ST2, "matte");
  v.box(chx - 1, chH + 1, chz - 1, chx + 2, chH + 1, chz + 2, ST, "matte");

  // ============================================================
  // 13. SMOKE TRAIL (curling upward from chimney)
  // ============================================================
  let sx = chx + 1, sy = chH + 2, sz = chz;
  for (let i = 0; i < 30; i++) {
    sx += Math.floor(Math.sin(i * 0.65) * 1.3 + 0.5);
    sy += 1;
    sz += Math.floor(Math.cos(i * 0.45) * 0.9);
    if (sy < 128 && sy > 0) {
      let fade = i / 30;
      let c = fade < 0.3 ? "#D8D8D8" : fade < 0.6 ? "#C0C0C0" : "#A8A8A8";
      v.set(sx, sy, sz, c);
      if (i % 2 === 0) {
        v.set(sx - 1, sy, sz, "#BFBFBF");
        v.set(sx + 1, sy, sz + (i % 3), "#C4C4C4");
      }
      if (i > 8 && i % 4 === 0) {
        v.set(sx, sy - 1, sz + 1, "#B0B0B0");
      }
    }
  }

  // ============================================================
  // 14. SNOW-DUSTED PINE TREES
  // ============================================================
  function treePos(cx, cz, htop, hbot, radius) {
    // trunk
    v.box(cx - 1, 0, cz - 1, cx + 1, hbot, cz + 1, "#5C3D2E", "matte");
    // snow at base
    v.set(cx - 1, 0, cz, SN); v.set(cx + 1, 0, cz - 1, SN);
    v.set(cx, 0, cz + 1, SN);
    // foliage layers (inverted cones)
    let layers = 4;
    for (let l = 0; l < layers; l++) {
      let lb = hbot + l * (Math.floor((htop - hbot) / layers));
      lh = Math.floor((htop - hbot) / layers) + 1;
      let lr = radius - l * 1.2;
      if (lr < 1) lr = 1;
      for (let dy = 0; dy < lh; dy++) {
        let r = lr * (1 - dy / lh);
        if (r < 0.5) continue;
        let yr = lb + dy;
        for (let dx = -Math.ceil(r); dx <= Math.ceil(r); dx++) {
          for (let dz = -Math.ceil(r); dz <= Math.ceil(r); dz++) {
            if (dx * dx + dz * dz <= r * r) {
              let rc = Math.random();
              v.set(cx + dx, yr, cz + dz,
                rc < 0.35 ? GN : rc < 0.7 ? GN2 : GN3,
                "matte");
            }
          }
        }
      }
    }
    // snow caps and branch dusting
    let topY = lb + lh;
    // top cap
    for (let dy = 0; dy <= 2; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          if (dx * dx + dz * dz <= 2 && dy < 2) {
            v.set(cx + dx, topY + dy, cz + dz, SN);
          }
        }
      }
    }
    // branch snow
    for (let dy = 0; dy < htop - hbot; dy++) {
      let yr = hbot + dy;
      let br = Math.max(1, radius - dy * 0.2);
      for (let i = 0; i < 2; i++) {
        let a = Math.random() * 6.28;
        let d = Math.random() * br * 0.8;
        let dx = Math.round(Math.cos(a) * d);
        let dz = Math.round(Math.sin(a) * d);
        v.set(cx + dx, yr, cz + dz, SN);
      }
    }
  }

  // Place trees flanking the chalet on all sides
  treePos(-22, 20, 16, 3, 5);   // front-left, tall
  treePos(-28, 24, 18, 3, 5);   // front-left far
  treePos(-20, 15, 12, 3, 4);   // front-left low
  treePos(22, 20, 15, 3, 5);    // front-right
  treePos(27, 23, 17, 3, 5);    // front-right tall
  treePos(20, 16, 11, 3, 4);    // front-right low
  treePos(-26, -18, 16, 3, 5);  // back-left tall
  treePos(-32, -12, 13, 3, 4);  // back-left mid
  treePos(-22, -24, 14, 3, 5);  // back-left far
  treePos(26, -18, 15, 3, 5);   // back-right tall
  treePos(30, -10, 14, 3, 4);   // back-right mid
  treePos(34, -20, 17, 3, 5);   // back-right far
  // extra scattered distant trees
  treePos(-40, 10, 11, 3, 4);   // far-left
  treePos(38, 8, 12, 3, 4);     // far-right
  treePos(-36, -14, 10, 3, 4);  // far-back-left
  treePos(42, -12, 11, 3, 4);   // far-back-right

  // ============================================================
  // 15. WOODEN FRONT STEPS (approaching doorway at +z)
  // ============================================================
  // three descending steps
  v.box(-4, 0, HD + 1, 6, 0, HD + 2, TM2, "matte");
  v.box(-3, 0, HD + 3, 5, 0, HD + 4, TM2, "matte");
  v.box(-2, 0, HD + 5, 4, 0, HD + 6, TM2, "matte");
  // step risers
  v.box(-4, 0, HD, 6, 0, HD, SN); // snow under first step

  // ============================================================
  // 16. FIREWOOD STACK (beside entrance, right side)
  // ============================================================
  let fw = HW + 3;  // x start
  let fz = HD + 2;  // z start
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 5; col++) {
      for (let h = 0; h < 2; h++) {
        v.set(fw + col, 1 + h, fz + row,
          Math.random() < 0.5 ? "#8B5A2B" : "#7A4B20", "matte");
      }
    }
  }
  // end grain detail
  v.set(fw + 5, 1, fz + 2, "#A07040", "matte");
  v.set(fw + 5, 3, fz + 2, "#A07040", "matte");
  // snow mound on top of stack
  v.set(fw + 2, 3, fz + 1, SN);
  v.set(fw + 3, 3, fz, SN);

  // ============================================================
  // 17. SNOW BANKS & EXTRA DETAILS
  // ============================================================
  // drifts around foundation
  for (let x = -16; x <= 16; x++) {
    if (Math.random() < 0.25) v.set(x, 1, -12, SN); // back
    if (Math.random() < 0.2) v.set(x, 1, 14, SN);   // front
  }
  for (let z = -12; z <= 14; z++) {
    if (Math.random() < 0.2) v.set(-16, 1, z, SN);  // left
    if (Math.random() < 0.2) v.set(16, 1, z, SN);   // right
  }
  // snow drifts around tree bases
  const trX = [[-22, 20], [-28, 24], [22, 20], [27, 23],
               [-26, -18], [26, -18], [34, -20], [40, 10]];
  for (let [tx, tz] of trX) {
    for (let dx = -2; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        if (dx * dx + dz * dz <= 3 && Math.random() < 0.4) {
          v.set(tx + dx, 0, tz + dz, SN);
        }
      }
    }
  }
  // small bushes near chalet corners (snow-dusted)
  const bushPos = [[-16, 4], [16, 4], [-16, -14], [16, -14]];
  for (let [bx0, bz0] of bushPos) {
    v.sphere(bx0, 1, bz0, 2, "#2E6B1A", "matte");
    v.set(bx0, 3, bz0, SN);
    v.set(bx0 - 1, 3, bz0, SN);
    v.set(bx0, 3, bz0 + 1, SN);
  }

  // ============================================================
  // 18. GLOWING EMISSIVE ACCENTS
  // ============================================================
  // warm glow under balcony at night-time
  for (let x = -HW + 3; x <= HW - 3; x += 3) {
    v.set(x, F1 + 1, bz, EC, "emissive");
  }
  // small window glow on back facade upper
  v.set(-6, 13, -13, EC2, "emissive");
  v.set(6, 13, -13, EC2, "emissive");

  // ============================================================
  // 19. INTERIOR CEILING (visible from balcony angle)
  // ============================================================
  // upper floor ceiling at wall-top minus one
  v.box(-HW + 1, WT, -HD + 1, HW - 1, WT, HD - 1, TM2, "matte");

  // ============================================================
  // DONE
  // ============================================================
}
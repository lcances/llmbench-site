function build(v) {
  // ========== CONSTANTS ==========
  const TOWER_X = 0, TOWER_Z = 0;
  const TOWER_RADIUS = 10;
  const TOWER_HEIGHT = 36;
  const GRAY_A = "#6b6b6b", GRAY_B = "#5a5a5a", GRAY_C = "#7a7a7a", GRAY_D = "#4f4f4f";
  const MOSS = "#4a6b3a", MOSS2 = "#5c7a44";
  const STONE_LIGHT = "#8a8a8a", STONE_DARK = "#3d3d3d";
  const VINE = "#3d5c2a", VINE2 = "#2e4f1e";
  const DRAGON_SKIN = "#5a3a2a", DRAGON_SKIN2 = "#6b4835", DRAGON_SKIN3 = "#4a2e1e";
  const DRAGON_BELLY = "#c4a466", DRAGON_BELLY2 = "#d4b476";
  const SPIKE = "#3a2218", SPIKE_DARK = "#2a1810";
  const WING_MEMBRANE = "#3a1e0e", WING_MEMBRANE2 = "#4a2a18";
  const CLAW = "#2a1a10", CLAW2 = "#1e1008";
  const HORN = "#2e1e14";
  const EYE_GLOW = "#ff6600";
  const FIRE1 = "#ff4400", FIRE2 = "#ff8800", FIRE3 = "#ffcc00", FIRE4 = "#ffee66";
  const RUBBLE = GRAY_A, RUBBLE2 = GRAY_B;
  const DOOR_DARK = "#2a2018";
  const WINDOWS_GLOW = "#ccaa55";

  // ========== HELPER: CHECK CIRCLE ==========
  function inCircle(cx, cy, cz, r) {
    return (cx - TOWER_X) ** 2 + (cz - TOWER_Z) ** 2 <= r * r;
  }

  // ========== CASTLE TOWER ==========
  // Main tower body
  for (let y = 0; y <= TOWER_HEIGHT; y++) {
    let r = TOWER_RADIUS;
    // Reduce height gradually for taper effect
    if (y > 18) r = TOWER_RADIUS - Math.floor((y - 18) * 0.25);

    // Shell with hollow interior
    for (let x = -r - 2; x <= r + 2; x++) {
      for (let z = -r - 2; z <= r + 2; z++) {
        let dist = Math.sqrt(x * x + z * z);
        // Outer wall thickness 3 voxels
        if (dist > Math.max(r - 3, 2) && dist <= r + 2) {
          // Add crenellations on top 3 layers
          let isCren = y >= TOWER_HEIGHT - 3;
          if (isCren) {
            // Create gaps - only place on alternating octants
            let angle = Math.atan2(z, x);
            let seg = Math.floor((angle / Math.PI) * 4 + 4) % 8;
            if (seg % 2 === 0 && (y >= TOWER_HEIGHT - 2)) {
              // merlon (up)
              v.box(x, y, z, x, y, z, (x * z < 0) ? GRAY_B : GRAY_C, "matte");
              continue;
            }
            // Otherwise this is a gap (crenel) — do not fill
            if (y >= TOWER_HEIGHT - 1) continue;
          }

          // Color variation
          let color;
          let rng = Math.sin(x * 13.7 + y * 7.3 + z * 17.1) * 0.5 + 0.5;
          if (rng > 0.7) color = GRAY_C;
          else if (rng < 0.3) color = GRAY_B;
          else color = GRAY_A;

          // Moss patches on upper sections
          if (y > TOWER_HEIGHT * 0.5 && rng > 0.85 && Math.random() > 0.6) {
            color = Math.random() > 0.5 ? MOSS : MOSS2;
          }

          // Some dark patches
          if (rng < 0.15) color = GRAY_D;

          v.set(x, y, z, color, "matte");
        }
      }
    }

    // Inner floor at certain intervals
    if (y % 8 === 0 && y > 2) {
      for (let x = -r + 2; x <= r - 2; x++) {
        for (let z = -r + 2; z <= r - 2; z++) {
          let dist = Math.sqrt(x * x + z * z);
          if (dist <= r - 4) {
            v.set(x, y, z, STONE_DARK, "matte");
          }
        }
      }
    }
  }

  // ========== SHATTERED WALL SECTION ==========
  // Remove part of the tower wall on one side to create ruined look
  let ruinAngles = [Math.PI * 0.15, Math.PI * 0.45];
  for (let y = Math.max(0, TOWER_HEIGHT - 12); y < TOWER_HEIGHT - 2; y++) {
    for (let angle of ruinAngles) {
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          let ax = Math.floor(Math.cos(angle) * TOWER_RADIUS) + dx;
          let az = Math.floor(Math.sin(angle) * TOWER_RADIUS) + dz;
          v.clear(ax, y, az);
        }
      }
    }
  }

  // ========== ARCHEN doorway ==========
  // Carve an arched doorway into the tower
  let doorCX = Math.floor(Math.cos(Math.PI * 0.75) * (TOWER_RADIUS + 1));
  let doorCZ = Math.floor(Math.sin(Math.PI * 0.75) * (TOWER_RADIUS + 1));
  for (let y = 0; y <= 14; y++) {
    for (let x = doorCX - 3; x <= doorCX + 3; x++) {
      for (let z = doorCZ - 3; z <= doorCZ + 3; z++) {
        let dx = x - doorCX;
        let dz = z - doorCZ;
        // Arch shape
        let archOk = false;
        if (y <= 7) {
          if (dx * dx + dz * dz <= 2 * 2 + 0.5) archOk = true;
        } else {
          if (Math.abs(dx) <= 3 && Math.abs(dz) <= 3) archOk = true;
        }
        if (archOk) {
          v.clear(x, y, z);
        }
      }
    }
  }
  // Door frame with stone arch
  for (let angle = -Math.PI * 0.6; angle <= -Math.PI * 0.2; angle += 0.2) {
    let dx = Math.floor(Math.cos(angle) * 3.5);
    let dz = Math.floor(Math.sin(angle) * 3.5);
    let ax = doorCX + dx;
    let az = doorCZ + dz;
    if (v) { } // just to reference
    for (let y = 6; y <= 13; y++) {
      v.set(ax, y, az, STONE_LIGHT, "matte");
    }
  }
  // Dark interior
  for (let y = 0; y < 8; y++) {
    v.clear(doorCX, y, doorCZ);
  }

  // ========== CRACKS AND FISSURES IN TOWER ==========
  for (let i = 0; i < 6; i++) {
    let baseX = Math.floor(Math.random() * 16) - 8;
    let baseZ = Math.floor(Math.random() * 16) - 8;
    let dist = Math.sqrt(baseX * baseX + baseZ * baseZ);
    if (dist > TOWER_RADIUS - 2 && dist < TOWER_RADIUS + 1) {
      let curX = baseX;
      let curZ = baseZ;
      let curY = Math.floor(Math.random() * 20) + 5;
      for (let s = 0; s < 8; s++) {
        v.clear(curX, curY, curZ);
        curX += Math.floor(Math.random() * 3) - 1;
        curZ += Math.floor(Math.random() * 3) - 1;
        curY += Math.floor(Math.random() * 3) - 1;
      }
    }
  }

  // ========== RUBLE AT BASE ==========
  for (let i = 0; i < 200; i++) {
    let rx = Math.floor(Math.random() * 40) - 20;
    let rz = Math.floor(Math.random() * 40) - 20;
    let rdist = Math.sqrt(rx * rx + rz * rz);
    if (rdist > TOWER_RADIUS + 3 && rdist < TOWER_RADIUS + 14) {
      let ry = 0;
      let rsize = Math.floor(Math.random() * 2) + 1;
      let color = Math.random() > 0.5 ? RUBBLE : RUBBLE2;
      if (Math.random() > 0.7) color = MOSS;
      for (let dx = 0; dx < rsize; dx++) {
        for (let dz = 0; dz < rsize; dz++) {
          v.set(rx + dx, ry, rz + dz, color, "matte");
        }
      }
    }
  }

  // ========== VINES CREEPING U ==========
  for (let vine = 0; vine < 8; vine++) {
    let startX = Math.floor(Math.random() * 20) - 10;
    let startZ = Math.floor(Math.random() * 20) - 10;
    let dist = Math.sqrt(startX * startX + startZ * startZ);
    if (dist > TOWER_RADIUS - 1 && dist < TOWER_RADIUS + 1) {
      let vx = startX, vz = startZ;
      let vy = 0;
      for (let h = 0; h < TOWER_HEIGHT * (0.3 + Math.random() * 0.5); h++) {
        vy++;
        vx += Math.floor(Math.random() * 3) - 1;
        vz += Math.floor(Math.random() * 3) - 1;
        if (Math.random() > 0.3) {
          v.set(vx, vy, vz, Math.random() > 0.5 ? VINE : VINE2, "matte");
        }
        // Side leaves
        if (Math.random() > 0.5) {
          v.set(vx + Math.floor(Math.random() * 3) - 1, vy + Math.floor(Math.random() * 2), vz + Math.floor(Math.random() * 3) - 1, MOSS, "matte");
        }
      }
    }
  }

  // ========== SMALL WINDOW WITH GLOW ==========
  // Side window
  let winX = Math.floor(Math.cos(Math.PI * 1.1) * TOWER_RADIUS);
  let winZ = Math.floor(Math.sin(Math.PI * 1.1) * TOWER_RADIUS);
  v.clear(winX, 20, winZ);
  v.set(winX, 20, winZ, WINDOWS_GLOW, "emissive");

  // ========== DRAGON PERCHED ON TOWER ==========
  let topY = TOWER_HEIGHT - 1;

  // === CLAWS gripping the tower ===
  let clawPositions = [
    { cx: 0, cz: TOWER_RADIUS - 1, rot: 0 },
    { cx: TOWER_RADIUS - 3, cz: TOWER_RADIUS - 3, rot: Math.PI / 4 }
  ];
  for (let [cp, idx] of clawPositions.entries()) {
    // Claw pads
    for (let cx = -2; cx <= 2; cx++) {
      for (let cz = -2; cz <= 2; cz++) {
        v.set(cp.cx + cx, topY + 1, cp.cz + cz, CLAW, "matte");
      }
    }
    // Claw fingers extending out
    for (let i = 1; i <= 4; i++) {
      v.set(cp.cx + cx * 0.5 * i, topY + 1 + idx, cp.cz + cz * 0.5 * i, CLAW2, "matte");
    }
  }

  // === DRAGON TAIL COILED AROUND TOWER ===
  // Tail starts from behind the dragon body and coils around the back/side
  const tailPath = [];
  let tailY = topY;
  let tailAngle = Math.PI * 0.8;
  let tailR = TOWER_RADIUS + 2;
  for (let i = 0; i < 30; i++) {
    let t = i / 30;
    tailY = topY + 5 - t * 15;
    tailAngle += 0.4;
    let tx = Math.cos(tailAngle) * tailR;
    let tz = Math.sin(tailAngle) * tailR;
    tailPath.push({ x: Math.round(tx), y: Math.round(tailY), z: Math.round(tz), r: 4 - Math.floor(i * 4 / 30) });
  }
  // Draw tail
  for (let seg = 0; seg < tailPath.length; seg++) {
    let s = tailPath[seg];
    let prevS = tailPath[seg - 1] || s;
    // Draw fat segment
    let steps = Math.max(Math.ceil(Math.sqrt((s.x - prevS.x) ** 2 + (s.z - prevS.z) ** 2)), 3);
    for (let i = 0; i <= steps; i++) {
      let t2 = i / steps;
      let bx = Math.round(prevS.x + (s.x - prevS.x) * t2);
      let by = Math.round(prevS.y + (s.y - prevS.y) * t2);
      let bz = Math.round(prevS.z + (s.z - prevS.z) * t2);
      let rad = s.r;
      for (let dx = -rad; dx <= rad; dx++) {
        for (let dz = -rad; dz <= rad; dz++) {
          if (Math.sqrt(dx * dx + dz * dz) <= rad) {
            let skinColor = (bx + bz) % 3 === 0 ? DRAGON_SKIN3 : (Math.random() > 0.5 ? DRAGON_SKIN : DRAGON_SKIN2);
            v.set(bx + dx, by, bz + dz, skinColor, "matte");
          }
        }
      }
    }
    // Spikes along tail
    if (seg % 2 === 0 && seg < tailPath.length - 2) {
      let s2 = tailPath[seg];
      let spikeY = s2.y + s2.r + 1;
      v.set(s2.x, spikeY, s2.z, SPIKE, "matte");
      v.set(s2.x, spikeY + 1, s2.z, SPIKE_DARK, "matte");
    }
  }
  // Tail tip
  let lastTail = tailPath[tailPath.length - 1];
  v.set(lastTail.x, lastTail.y, lastTail.z, DRAGON_SKIN, "matte");
  v.set(lastTail.x, lastTail.y + 1, lastTail.z, DRAGON_SKIN2, "matte");

  // === DRAGON BODY (torso) ===
  // Main body sits on tower top
  for (let bx = -8; bx <= 6; bx++) {
    for (let by = 0; by <= 8; by++) {
      for (let bz = -7; bz <= 7; bz++) {
        let dist2D = Math.sqrt(bx * bx / 25 + bz * bz / 25);
        let bodyProfile = Math.max(0, 1 - (bx + 1) * 0.07);
        let bodyHeight = Math.floor(4 * bodyProfile + Math.cos(bx * 0.3) * 2);

        if (by <= bodyHeight && dist2D < bodyProfile + 0.5) {
          // Belly is lighter
          let isBelly = by < 3;
          let bellyTint = Math.random() > 0.3;
          let color;
          if (isBelly && bellyTint) {
            color = Math.random() > 0.5 ? DRAGON_BELLY : DRAGON_BELLY2;
          } else {
            color = Math.random() > 0.4 ? DRAGON_SKIN : DRAGON_SKIN2;
          }

          // Scale pattern
          if ((bx + by + bz) % 3 === 0) color = DRAGON_SKIN3;

          v.set(bx, topY + by, bz, color, "matte");
        }
      }
    }
  }

  // === SPIRAL RIDGES ALONG SPINE ===
  for (let sx = -7; sx <= 5; sx++) {
    let ridgeH = Math.max(2, 4 - Math.abs(sx) * 0.3);
    for (let ry = 0; ry < ridgeH; ry++) {
      v.set(sx, topY + 6 + ry, 6, SPIKE, "matte");
      if (ry > 0 && ry < ridgeH - 1) {
        v.set(sx, topY + 6 + ry, 5, SPIKE_DARK, "matte");
      }
    }
  }

  // === HIND LEGS ===
  // Left hind leg
  for (let hl = 0; hl <= 4; hl++) {
    for (let hx = -4; hx <= -1; hx++) {
      for (let hy = 0; hy <= 5; hy++) {
        let legR = 3 - hl * 0.3;
        if (Math.abs(hx) <= legR && hy <= legR) {
          let legColor = Math.random() > 0.5 ? DRAGON_SKIN : DRAGON_SKIN3;
          v.set(hx, topY + hy, -6 - hl + Math.floor(Math.random()), legColor, "matte");
        }
      }
    }
  }
  // Right hind leg
  for (let hl2 = 0; hl2 <= 3; hl2++) {
    for (let hx2 = 0; hx2 <= 4; hx2++) {
      for (let hy2 = 0; hy2 <= 4; hy2++) {
        if (hx2 <= 3 && hy2 <= 3) {
          v.set(hx2, topY + hy2, 6 + hl2, DRAGON_SKIN2, "matte");
        }
      }
    }
  }

  // === NECK (arching upward and forward) ===
  const neckPath = [];
  for (let i = 0; i < 15; i++) {
    let t = i / 15;
    let nx = 7 + i * 1.2;
    let ny = topY + 4 + t * 12;
    let nz = 3 + t * 6;
    neckPath.push({ x: Math.round(nx), y: Math.round(ny), z: Math.round(nz) });
  }
  for (let i = 0; i < neckPath.length; i++) {
    let n = neckPath[i];
    let t = i / neckPath.length;
    let neckR = 2.5 - t * 0.8;
    for (let dx = -Math.ceil(neckR); dx <= Math.ceil(neckR); dx++) {
      for (let dz = -Math.ceil(neckR); dz <= Math.ceil(neckR); dz++) {
        if (Math.sqrt(dx * dx + dz * dz) <= neckR) {
          let neckColor = Math.random() > 0.3 ? DRAGON_SKIN : DRAGON_SKIN2;
          v.set(n.x + dx, n.y, n.z + dz, neckColor, "matte");
        }
      }
    }
    // Throat / belly
    for (let dx = -Math.ceil(neckR * 0.6); dx <= Math.ceil(neckR * 0.6); dx++) {
      v.set(n.x + dx, n.y - 2, n.z, DRAGON_BELLY, "matte");
    }
    // Neck spikes
    if (i > 2 && i % 2 === 0) {
      v.set(n.x, n.y + Math.ceil(neckR) + 1, n.z, SPIKE, "matte");
    }
  }

  // === HEAD ===
  let headX = Math.round(neckPath[14].x) + 3;
  let headY = Math.round(neckPath[14].y) + 2;
  let headZ = Math.round(neckPath[14].z) + 2;

  // Main head shape
  for (let hx = -4; hx <= 5; hx++) {
    for (let hy = -3; hy <= 3; hy++) {
      for (let hz = -3; hz <= 3; hz++) {
        let distH = Math.sqrt((hx - 0.5) ** 2 / 16 + hy ** 2 / 9 + hz ** 2 / 9);
        if (distH < 1.0) {
          let headColor = Math.random() > 0.4 ? DRAGON_SKIN : DRAGON_SKIN2;
          v.set(headX + hx, headY + hy, headZ + hz, headColor, "matte");
        }
      }
    }
  }

  // === JAWS ===
  // Upper jaw
  for (let jx = 5; jx <= 10; jx++) {
    for (let jz = -2; jz <= 2; jz++) {
      for (let jy = 0; jy <= 1; jy++) {
        let jawColor = DRAGON_SKIN3;
        v.set(headX + jx, headY + jy, headZ + jz, jawColor, "matte");
      }
    }
  }
  // Lower jaw (open mouth)
  for (let jx = 5; jx <= 10; jx++) {
    for (let jz = -2; jz <= 2; jz++) {
      for (let jy = -3; jy <= -1; jy++) {
        v.set(headX + jx, headY + jy, headZ + jz, DRAGON_SKIN, "matte");
      }
    }
  }
  // Inside mouth (dark)
  for (let jx = 7; jx <= 10; jx++) {
    for (let jz = -1; jz <= 1; jz++) {
      v.set(headX + jx, headY, headZ + jz, "#1a0a0a", "matte");
    }
  }
  // Teeth
  for (let tx = 6; tx <= 9; tx++) {
    v.set(headX + tx, headY + 2, headZ + 1, "#ddd8c8", "matte");
    v.set(headX + tx, headY - 2, headZ + 1, "#ddd8c8", "matte");
  }

  // === HORNS ===
  // Main horns curving back
  for (let hi = 0; hi < 7; hi++) {
    v.set(headX - 1 + hi * -0.8, headY + 3 + hi, headZ - 1, HORN, "matte");
    v.set(headX - 1 + hi * -0.8 + 1, headY + 3 + hi, headZ, HORN, "matte");
    v.set(headX - 1 + hi * -0.8, headY + 3 + hi, headZ - 2, SPIKE_DARK, "matte");
  }
  // Side horns
  for (let hi = 0; hi < 5; hi++) {
    v.set(headX, headY + 2 + hi, headZ - 2 - hi * 0.5, SPIKE, "matte");
    v.set(headX, headY + 2 + hi, headZ + 2 + hi * 0.5, SPIKE, "matte");
  }

  // === EYES (emissive) ===
  v.set(headX + 2, headY + 1, headZ - 3, EYE_GLOW, "emissive");
  v.set(headX + 2, headY + 1, headZ + 3, EYE_GLOW, "emissive");
  // Eye sockets (darker around)
  v.set(headX + 2, headY + 1, headZ - 4, "#1a0a00", "matte");
  v.set(headX + 2, headY + 1, headZ + 4, "#1a0a00", "matte");
  // Eye glow extension
  v.set(headX + 3, headY + 1, headZ - 3, "#ff8800", "emissive");
  v.set(headX + 3, headY + 1, headZ + 3, "#ff8800", "emissive");

  // === WINGS ===
  function buildWing(side) {
    let sign = side; // -1 for left, 1 for right
    // Wing base at body
    let wingBaseX = 3;
    let wingBaseY = topY + 5;
    let wingBaseZ = sign * 7;

    // Wing arm bones spreading out
    for (let b = 0; b < 12; b++) {
      let t3 = b / 12;
      let bx = wingBaseX + b * 2;
      let by = wingBaseY + b * Math.sin(t3 * 0.5);
      let bz = wingBaseZ + sign * b * 4;

      // Primary bone
      v.set(bx, by, bz, DRAGON_SKIN3, "matte");
      v.set(bx, by + 1, bz, DRAGON_SKIN3, "matte");

      // Second joint
      v.set(bx, by - 1, bz, SPIKE, "matte");

      // Secondary bones from each joint
      for (let sb = 1; sb <= 3; sb++) {
        let sby = by - sb * 1.5;
        let sbx = bx + b * 0.8;
        let sbz = bz + sign * sb * 2;
        v.set(Math.round(sbx), Math.round(sby), Math.round(sbz), DRAGON_BELLY, "matte");
        v.set(Math.round(sbx), Math.round(sby - 1), Math.round(sbz), DRAGON_SKIN, "matte");
      }
    }

    // Wing membrane between bones
    for (let b = 1; b <= 10; b++) {
      let t3 = b / 12;
      let bx = wingBaseX + b * 2;
      let by = wingBaseY + b * 0.3;

      let topBz = wingBaseZ + sign * b * 4;
      let midBz = wingBaseZ + sign * b * 1.8;
      let botBz = wingBaseZ + sign * b * 0.3;

      for (let z = Math.min(topBz, midBz, botBz); z <= Math.max(topBz, midBz, botBz); z += 0.8) {
        let zz = Math.round(z);
        let membraneY = by + Math.cos((z - wingBaseZ) * 0.3) * 1;
        let membraneColor = Math.random() > 0.5 ? WING_MEMBRANE : WING_MEMBRANE2;

        if (Math.abs(z - topBz) < 1.5 || Math.abs(z - midBz) < 1.5) {
          membraneColor = SPIKE;
        }

        // Membrane thickness
        for (let dy = -1; dy <= 1; dy++) {
          v.set(bx, Math.round(membraneY) + dy, zz, membraneColor, "matte");
        }

        // Additional membrane fill
        for (let z2 = z; z2 <= z + 0.8; z2 += 0.4) {
          let zz2 = Math.round(z2);
          if (zz2 === zz) continue;
          for (let dy = -1; dy <= 1; dy++) {
            v.set(Math.round(bx), Math.round(membraneY) + dy, zz2, WING_MEMBRANE2, "matte");
          }
        }
      }
    }

    // Wing tip claws
    let tipX = wingBaseX + 14;
    let tipY = wingBaseY + 3;
    let tipZ = wingBaseZ + sign * 16;
    for (let wc = 0; wc < 3; wc++) {
      v.set(tipX + wc * 0.5, tipY, tipZ + sign * (1 + wc * 3), CLAW, "matte");
      v.set(tipX, tipY, tipZ + sign * (1 + wc * 3), CLAW2, "matte");
    }
  }

  buildWing(-1);
  buildWing(1);

  // === FRONT ARMS / CLAWS ===
  // Left arm reaching out
  for (let ax = 7; ax <= 12; ax++) {
    let ay = topY + 4 - (ax - 7) * 0.3;
    let azz = -6;
    for (let aa = 0; aa <= 3; aa++) {
      v.set(ax, Math.round(ay), azz + aa, DRAGON_SKIN2, "matte");
      if (aa === 2) {
        v.set(ax, Math.round(ay) - 1, azz + aa, CLAW, "matte");
        v.set(ax + 1, Math.round(ay), azz + aa, CLAW, "matte");
      }
    }
  }
  // Right arm
  for (let ax = 7; ax <= 12; ax++) {
    let ay = topY + 4 - (ax - 7) * 0.3;
    let azz = 6;
    for (let aa = 0; aa <= 3; aa++) {
      v.set(ax, Math.round(ay), azz + aa, DRAGON_SKIN2, "matte");
      if (aa === 2) {
        v.set(ax, Math.round(ay) - 1, azz + aa, CLAW, "matte");
        v.set(ax + 1, Math.round(ay), azz + aa, CLAW, "matte");
      }
    }
  }

  // ========== FIERY BREATH ==========
  const breathPath = [];
  for (let i = 0; i < 18; i++) {
    let t = i / 18;
    let fx = headX + 10 + i * 1.5;
    let fy = headY + (Math.random() * 2 - 1) + Math.sin(t * 5) * 1;
    let fz = headZ + (Math.random() * 3 - 1.5);
    breathPath.push({ x: Math.round(fx), y: Math.round(fy), z: Math.round(fz), r: 3 - t * 2 });
  }

  for (let fp of breathPath) {
    for (let dx = -Math.ceil(fp.r); dx <= Math.ceil(fp.r); dx++) {
      for (let dy = -Math.ceil(fp.r); dy <= Math.ceil(fp.r); dy++) {
        for (let dz = -Math.ceil(fp.r); dz <= Math.ceil(fp.r); dz++) {
          let d = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (d <= fp.r) {
            let heat = 1 - (dx * dx + dy * dy + dz * dz) / (fp.r * fp.r);
            let color;
            if (heat > 0.8) color = FIRE4;
            else if (heat > 0.5) color = FIRE3;
            else if (heat > 0.3) color = FIRE2;
            else color = FIRE1;

            // Occasional darker core
            if (d < fp.r * 0.3 && Math.random() > 0.3) {
              color = "#ff2200";
            }

            v.set(fp.x + dx, fp.y + dy, fp.z + dz, color, "emissive");
          }
        }
      }
    }
  }

  // Ember particles
  for (let e = 0; e < 30; e++) {
    let et = e / 30;
    let ex = headX + 10 + et * 20 + Math.random() * 4;
    let ey = headY + Math.random() * 6 + et * 3;
    let ez = headZ + (Math.random() * 8 - 4);
    let eColor = Math.random() > 0.6 ? FIRE3 : FIRE2;
    v.set(Math.round(ex), Math.round(ey), Math.round(ez), eColor, "emissive");
  }

  // ========== ADDITIONAL DETAILS ==========
  // Small torch brackets on tower
  for (let ti = 0; ti < 4; ti++) {
    let angle = ti * Math.PI / 2;
    let tx2 = Math.floor(Math.cos(angle) * (TOWER_RADIUS + 1));
    let tz2 = Math.floor(Math.sin(angle) * (TOWER_RADIUS + 1));
    let ty2 = 15;
    // Bracket
    v.set(tx2, ty2, tz2, "#5a4a30", "matte");
    // Torch glow
    v.set(tx2, ty2 + 1, tz2, "#ff9933", "emissive");
    v.set(tx2, ty2 + 2, tz2, "#ffaa44", "emissive");
    v.set(tx2, ty2 + 3, tz2, "#ffcc55", "emissive");
  }

  // Banners / flags (tattered fabric)
  let bannerX = 0, bannerZ = TOWER_RADIUS + 1;
  for (let bhi = 0; bhi < 5; bhi++) {
    v.set(bannerX, topY + 2 + bhi, bannerZ, "#882222", "matte");
    v.set(bannerX - 1, topY + 2 + bhi, bannerZ, "#661a1a", "matte");
  }
  for (let bhi = 3; bhi < 5; bhi++) {
    for (let bwi = 1; bwi <= 3; bwi++) {
      if (Math.random() > 0.5)
        v.set(bannerX, topY + 2 + bhi, bannerZ + bwi, "#883333", "matte");
    }
  }
}
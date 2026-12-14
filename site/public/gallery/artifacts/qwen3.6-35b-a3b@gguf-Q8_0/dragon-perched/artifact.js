function build(v) {
  // Color palette
  const DARK_STONE = 0x6a6a6a;
  const LIGHT_STONE = 0x7a7a72;
  const MOSS_GREEN = 0x4a6a3a;
  const VINE_GREEN = 0x3a5a2a;
  const RUBBLE = 0x5a5a5a;
  const DRAGON_BODY = 0x8b3a2a;
  const DRAGON_DARK = 0x6a2a1a;
  const DRAGON_LIGHT = 0xaa5533;
  const DRAGON_BELLY = 0xcc9966;
  const DRAGON_CLAW = 0x3a2a1a;
  const DRAGON_SPIKE = 0x994433;
  const WING_MEMBRANE = 0x5a2222;
  const WING_BONE = 0x888878;
  const HORN = 0x443322;
  const TOOTH = 0xeeddcc;
  const SHINE = 0xaa7755;
  const FIRE1 = 0xff4400;
  const FIRE2 = 0xff8800;
  const FIRE3 = 0xffcc00;
  const EYES = 0xffee00;

  // === CASTLE TOWER BASE ===
  const towerC = v => 10; // tower center x,z = 15, 15
  const towerBottom = v => 0;
  const towerHeight = v => 22;

  // Build octagonal tower
  for (let y = 0; y < towerHeight; y++) {
    const isMossy = y < 3 || Math.random() < 0.12;
    // Main cylinder wall
    for (let a = 0; a < 32; a++) {
      const angle = a * Math.PI * 2 / 32;
      const r = y < 5 ? 9 : 8;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const ix = Math.round(x), iz = Math.round(z);
      if (ix * ix + iz * iz - 81 > 4 && ix * ix + iz * iz - 81 < -4) continue;
      const dx = ix, dz = iz;
      if (dx * dx + dz * dz <= 65 || dx * dx + dz * dz >= 80) {
        const stoneColor = isMossy ? (Math.random() < 0.5 ? MOSS_GREEN : LIGHT_STONE) : (Math.random() < 0.3 ? LIGHT_STONE : DARK_STONE);
        v.box(15 + ix, y, 15 + iz, 15 + ix, y, 15 + iz, stoneColor);
      }
    }
    // Floor
    for (let dx = -7; dx <= 7; dx++) {
      for (let dz = -7; dz <= 7; dz++) {
        if (dx * dx + dz * dz <= 48) {
          v.box(15 + dx, y, 15 + dz, 15 + dx, y, 15 + dz, y === 0 ? RUBBLE : (Math.random() < 0.3 ? MOSS_GREEN : 0x555550));
        }
      }
    }
  }

  // === BROKEN CRENEllATIONS at top ===
  for (let a = 0; a < 20; a++) {
    const angle = a * Math.PI * 2 / 20;
    const r = 9;
    if (Math.random() < 0.25) continue; // gaps for broken look
    const px = Math.round(Math.cos(angle) * r);
    const pz = Math.round(Math.sin(angle) * r);
    if (px * px + pz * pz < 70 || px * px + pz * pz > 82) continue;
    const h = Math.random() < 0.6 ? 2 : 3;
    v.box(15 + px, towerHeight, 15 + pz, 15 + px, towerHeight + h - 1, 15 + pz, LIGHT_STONE);
  }

  // === SHATTERED WALL SECTION (arched doorway) ===
  for (let y = 0; y < 6; y++) {
    for (let x = 11; x <= 11; x++) {
      for (let z = 12; z <= 18; z++) {
        v.clear(x, towerHeight + Math.min(y, 3), z);
      }
    }
  }
  // Doorway opening
  for (let y = 0; y < 5; y++) {
    for (let dx = -2; dx <= 2; dx++) {
      const dz = Math.round(Math.sqrt(4 - dx * dx * 0.25) * 3);
      for (let z = -dz; z <= dz; z++) {
        if (y > 3) continue;
        v.clear(15 - 8, 2 + y, 15 + z);
      }
    }
  }

  // === RUBBLE at base ===
  for (let i = 0; i < 60; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 9 + Math.random() * 6;
    const rx = 15 + Math.cos(angle) * dist;
    const rz = 15 + Math.sin(angle) * dist;
    const ry = Math.floor(Math.random() * 2);
    const size = Math.floor(Math.random() * 2) + 1;
    const color = Math.random() < 0.3 ? MOSS_GREEN : RUBBLE;
    v.box(Math.round(rx), ry, Math.round(rz), Math.round(rx), ry, Math.round(rz), color);
  }

  // === VINES ===
  for (let side = 0; side < 4; side++) {
    const baseAngle = side * Math.PI / 2 + Math.random() * 0.3;
    for (let y = 0; y < 12; y++) {
      const vy = towerHeight - y;
      if (vy < 0) break;
      const sway = Math.sin(y * 0.8 + side) * 0.5;
      const vx = 15 + Math.cos(baseAngle) * (8 + sway);
      const vz = 15 + Math.sin(baseAngle) * (8 + sway);
      if (Math.random() < 0.7) {
        v.set(Math.round(vx), vy, Math.round(vz), Math.random() < 0.5 ? VINE_GREEN : MOSS_GREEN);
      }
      if (Math.random() < 0.3) {
        v.set(Math.round(vx) + 1, vy, Math.round(vz), VINE_GREEN);
      }
    }
  }

  // === DRAGON PERCHING on tower top ===
  const perchY = towerHeight + 3;

  // === CLAWED FEET gripping tower ===
  // Left foot
  for (let fx = -1; fx <= 1; fx++) {
    for (let fz = -1; fz <= 1; fz++) {
      const clawX = 15 + fx * 3;
      const clawZ = 13 + fz * 2;
      v.box(clawX, perchY, clawZ, clawX, perchY + 1, clawZ, DRAGON_CLAW);
    }
  }
  // Claws pointing down
  for (let c = 0; c < 3; c++) {
    v.line(15 + c - 1, perchY, 11, 15 + c - 1, perchY + 2, 11, DRAGON_CLAW);
  }
  // Right foot
  for (let fx = -1; fx <= 1; fx++) {
    for (let fz = -1; fz <= 1; fz++) {
      v.box(15 + fx * 3, perchY, 17 + fz * 2, 15 + fx * 3, perchY + 1, 17 + fz * 2, DRAGON_CLAW);
    }
  }
  for (let c = 0; c < 3; c++) {
    v.line(15 + c - 1, perchY, 19, 15 + c - 1, perchY + 2, 19, DRAGON_CLAW);
  }

  // === DRAGON TORSO ===
  const bodyLen = 8;
  for (let i = 0; i < bodyLen; i++) {
    const bx = 15;
    const by = perchY + 2 + Math.floor(i * 0.3);
    const bz = 10 + i * 2.5;
    // Chest width expands then contracts
    const width = (i < 3) ? 3 + i * 0.5 : (3 - (i - 3) * 0.3);
    const depth = (i < 2) ? 2 : 1.8;
    for (let dx = -Math.ceil(width); dx <= Math.ceil(width); dx++) {
      for (let dz = -Math.ceil(depth); dz <= Math.ceil(depth); dz++) {
        if (Math.random() < 0.15) continue; // gaps for armor plates
        const d = (dx / width) * (dx / width) + (dz / depth) * (dz / depth);
        if (d > 1.1) continue;
        const color = (Math.abs(dx) > 1 && Math.abs(dz) > 0) ? DRAGON_DARK : (Math.abs(dz) <= 0.5 ? DRAGON_BELLY : DRAGON_BODY);
        if (Math.random() < 0.2) color = DRAGON_LIGHT; // armor plate variation
        v.set(bx + dx, by, bz + dz, color);
      }
    }
    // Armor plates
    if (i % 2 === 0) {
      for (let a = -1; a <= 1; a++) {
        v.set(bx + a * 2, by + 1, bz, DRAGON_SPIKE);
        v.set(bx + a * 2, by - 1, bz, DRAGON_SPIKE);
      }
    }
  }

  // === SPINAL RIDGES ===
  for (let i = 0; i < 10; i++) {
    const ry = perchY + 3 + i;
    const rz = 10 + Math.floor(i * 1.3) + 1;
    const h = 1 + Math.floor(Math.sin(i * 0.7) * 1.5);
    for (let hz = 0; hz < Math.max(1, h); hz++) {
      v.set(15, ry + hz, rz, DRAGON_SPIKE);
    }
  }

  // === DRAGON TAIL coiled around tower ===
  let tailX = 15;
  let tailY = perchY + 3;
  let tailZ = 3;
  for (let t = 0; t < 22; t++) {
    const progress = t / 22;
    const angle = t * 0.55 + Math.PI * 0.5;
    const rad = 7 + Math.sin(t * 0.3) * 1.5;
    tailX = 15 + Math.cos(angle) * rad * 0.6;
    tailZ = 15 + Math.sin(angle) * rad;
    tailY = perchY + 4 - t * 0.6 + Math.sin(t * 0.4) * 0.5;
    const thickness = 1.5 - progress * 0.5;
    for (let dx = -Math.ceil(thickness); dx <= Math.ceil(thickness); dx++) {
      for (let dz = -Math.ceil(thickness); dz <= Math.ceil(thickness); dz++) {
        if (dx * dx / (thickness * thickness) + dz * dz / (thickness * thickness) > 1.1) continue;
        const col = (Math.abs(dx) > 0 || Math.abs(dz) > 0) ? DRAGON_DARK : DRAGON_BODY;
        if (Math.random() < 0.2) col = DRAGON_LIGHT;
        v.set(Math.round(tailX + dx), Math.round(tailY), Math.round(tailZ + dz), col);
      }
    }
    // Spikes along tail
    if (t % 2 === 0) {
      v.set(Math.round(tailX), Math.ceil(tailY) + 1, Math.round(tailZ), DRAGON_SPIKE);
    }
  }
  // Tail tip
  v.sphere(tailX, tailY, tailZ, 1.2, DRAGON_SPIKE);

  // === TAIL wrapping around tower front ===
  for (let t = 0; t < 8; t++) {
    const angle = Math.PI + t * 0.35;
    const tx = 15 + Math.cos(angle) * 8;
    const tz = 15 + Math.sin(angle) * 8;
    const ty = perchY + 5 - t * 1.2;
    v.box(Math.round(tx) - 1, Math.round(ty), Math.round(tz) - 1, Math.round(tx) + 1, Math.round(ty), Math.round(tz) + 1, DRAGON_BODY);
    if (t % 2 === 0) v.set(15, Math.round(ty) + 1, 15, DRAGON_SPIKE);
  }

  // === NECK ===
  const neckLen = 6;
  for (let n = 0; n < neckLen; n++) {
    const nx = 15 + n * 0.5;
    const ny = perchY + 5 + n * 1.3;
    const nz = 10 + n * 0.4;
    const neckW = 2.2 - n * 0.08;
    for (let dx = -Math.ceil(neckW); dx <= Math.ceil(neckW); dx++) {
      for (let dz = -1.8; dz <= 1.8; dz++) {
        if ((dx / neckW) * (dx / neckW) + (dz / 1.8) * (dz / 1.8) > 1) continue;
        if (Math.random() < 0.12) continue;
        const col = (Math.abs(dx) >= Math.ceil(neckW) * 0.7) ? DRAGON_LIGHT : DRAGON_BODY;
        v.set(Math.round(nx + dx), Math.round(ny), Math.round(nz + dz), col);
      }
      // Back spikes along neck
      if (n % 2 === 0) {
        v.set(Math.round(nx), Math.round(ny) + 1, Math.round(nz), DRAGON_SPIKE);
      }
    }
  }

  // === HORNED HEAD ===
  const headY = perchY + 5 + neckLen * 1.3;
  const headZ = 10 + neckLen * 0.4;
  const headX = 15 + neckLen * 0.5;

  // Main head shape
  v.sphere(headX, headY, headZ, 2.5, DRAGON_BODY);
  v.sphere(headX - 1, headY - 0.5, headZ + 2, 2.2 * 0.5, DRAGON_DARK);

  // Snout
  v.box(headX - 1, headY - 1, headZ + 2, headX + 1, headY, headZ + 5, DRAGON_DARK);
  v.set(headX - 1, headY - 1, headZ + 5, DRAGON_CLAW);
  v.set(headX, headY - 1, headZ + 5, DRAGON_CLAW);
  v.set(headX + 1, headY - 1, headZ + 5, DRAGON_CLAW);
  v.set(headX - 1, headY, headZ + 5, DRAGON_CLAW);
  v.set(headX, headY, headZ + 5, DRAGON_CLAW);
  v.set(headX + 1, headY, headZ + 5, DRAGON_CLAW);

  // Jaws
  v.box(headX - 2, headY - 2, headZ + 2, headX + 2, headY - 2, headZ + 5, DRAGON_BODY);
  // Lower jaw
  for (let lx = -2; lx <= 2; lx++) {
    for (let lz = 2; lz <= 5; lz++) {
      if (lx * lx > 4 || lz > 4) continue;
      v.set(headX + lx, headY - 3, headZ + lz, DRAGON_DARK);
    }
  }

  // Nostrils
  v.set(headX - 1, headY + 1, headZ + 5, DRAGON_CLAW);
  v.set(headX + 1, headY + 1, headZ + 5, DRAGON_CLAW);

  // EYES - glowing emissive
  v.set(headX - 2, headY + 1, headZ, EYES, "emissive");
  v.set(headX + 2, headY + 1, headZ, EYES, "emissive");
  v.set(headX - 2, headY + 1, headZ + 1, EYES, "emissive");
  v.set(headX + 2, headY + 1, headZ + 1, EYES, "emissive");
  v.set(headX - 1, headY + 1, headZ + 5, 0xff6600, "emissive");
  v.set(headX + 1, headY + 1, headZ + 5, 0xff6600, "emissive");

  // Teeth
  for (let tx = -1; tx <= 1; tx++) {
    v.set(headX + tx, headY - 2, headZ + 4, TOOTH);
    v.set(headX + tx, headY - 2, headZ + 3, TOOTH);
  }

  // Horns
  // Left horn
  const h1x = [headX - 1, headX - 1, headX - 2, headX - 2, headX - 3];
  const h1y = [headY + 2, headY + 3, headY + 4, headY + 5, headY + 6];
  const h1z = [headZ - 2, headZ - 2, headZ - 2, headZ - 1, headZ - 1];
  h1x.forEach((hx, i) => v.set(hx, h1y[i], h1z[i], HORN));
  // Right horn
  h1x.forEach((hx, i) => v.set(headX + (headX - hx), h1y[i], h1z[i], HORN));

  // Small brow horns
  v.set(headX - 2, headY + 2, headZ + 1, HORN);
  v.set(headX + 2, headY + 2, headZ + 1, HORN);
  v.set(headX - 2, headY + 3, headZ + 1, HORN);
  v.set(headX + 2, headY + 3, headZ + 1, HORN);

  // === WINGS - bat-like, spread wide ===
  // Left wing
  for (let wSide = -1; wSide <= 1; wSide += 2) {
    const wingOriginX = 15 + wSide * 2;
    const wingOriginY = perchY + 5;
    const wingOriginZ = 12;

    // Wing membrane with ribs
    for (let rw = 0; rw < 7; rw++) {
      const ribX = wingOriginX + wSide * (1 + rw * 1.2);
      const ribZStart = wingOriginZ;
      const ribZEnd = wingOriginZ + rw * 1.5;

      if (rw === 0) {
        v.line(wingOriginX + wSide * 7, perchY + 8, wingOriginZ,
               wingOriginX, perchY + 7, wingOriginZ, WING_BONE);
        v.line(wingOriginX + wSide * 6, perchY + 4, wingOriginZ + 3,
               wingOriginX, perchY + 7, wingOriginZ, WING_BONE);
        v.line(wingOriginX + wSide * 4, perchY + 1, wingOriginZ + 5,
               wingOriginX, perchY + 7, wingOriginZ, WING_BONE);
        v.line(wingOriginX + wSide * 2, perchY - 2, wingOriginZ + 6,
               wingOriginX, perchY + 7, wingOriginZ, WING_BONE);
        v.line(wingOriginX, perchY - 5, wingOriginZ + 5,
               wingOriginX, perchY + 7, wingOriginZ, WING_BONE);
      }

      // Fill membrane between ribs
      for (let p = 0; p < 6; p++) {
        const t = p / 6;
        const mx = wingOriginX + wSide * (1 + rw * 1.2 + (rw > 0 ? t * 1 : 0));
        const my = (perchY + 8 + wSide * (7 - p)) * 0.3 + (perchY + 7 + wingOriginZ * 0) * 0.1 + (perchY - 2 + rw) * 0.6;
        const myCalc = perchY + 7 - t * (1 + rw * 0.8);
        if (myCalc > perchY + 9 || myCalc < perchY - 8) continue;
        const mz = wingOriginZ + t * rw * 1.5;
        if (rw < 0) continue;
        v.sphere(Math.round(mx), Math.round(myCalc), Math.round(mz), 0.6 + (rw === 6 ? 0.2 : 0), WING_MEMBRANE);
      }
    }

    // Wing skeleton ribs
    for (let rib = 0; rib < 6; rib++) {
      const startPt = { x: wingOriginX + wSide * (1 + rib * 1.2), y: perchY + 7 + rib * 0.3, z: wingOriginZ + rib * 1.2 };
      const endPt = { x: wingOriginX + wSide * (1 + rib * 2.5), y: perchY + 1 + rib * 0.2, z: wingOriginZ + rib * 1.8 };
      for (let s = 0; s <= 10; s++) {
        const tt = s / 10;
        const rx = startPt.x + (endPt.x - startPt.x) * tt;
        const ry = startPt.y + (endPt.y - startPt.y) * tt;
        const rz = startPt.z + (endPt.z - startPt.z) * tt;
        const col = (s % 3 === 0) ? WING_MEMBRANE : WING_BONE;
        v.set(Math.round(rx), Math.round(ry), Math.round(rz), col);
      }
    }

    // Wing tip claw
    v.set(Math.round(wingOriginX + wSide * 10), Math.round(perchY - 3), Math.round(wingOriginZ + 8), DRAGON_CLAW);
    v.set(Math.round(wingOriginX + wSide * 9), Math.round(perchY - 1), Math.round(wingOriginZ + 7), DRAGON_CLAW);
  }

  // === FIERY BREATH from jaws ===
  const fireOriginX = headX;
  const fireOriginY = headY - 1;
  const fireOriginZ = headZ + 5;

  // Flame burst - cone shape
  for (let f = 0; f < 30; f++) {
    const dist = f * 0.6 + Math.random() * 0.5;
    const spread = f * 0.15;
    for (let i = 0; i < 4; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * spread;
      const fx = fireOriginX + dist + Math.random() * 0.3 + Math.cos(angle) * r;
      const fy = fireOriginY + 0.5 + Math.sin(angle) * r * 1.3 + (Math.random() - 0.5) * 0.5;
      const fz = fireOriginZ + Math.sin(angle) * r * 1.5;

      const col = f < 8 ? FIRE3 : (f < 18 ? FIRE2 : FIRE1);
      v.set(Math.round(fx), Math.round(fy), Math.round(fz), col, "emissive");
      if (Math.random() < 0.4) {
        v.set(Math.round(fx), Math.round(fy) + 1, Math.round(fz), col, "emissive");
      }
      // Smoke
      if (f > 15 && Math.random() < 0.3) {
        v.set(Math.round(fx), Math.round(fy) + 1, Math.round(fz), 0x444444);
      }
    }
  }

  // Fire intensity core
  for (let f = 0; f < 12; f++) {
    v.set(fireOriginX + f * 0.5 + Math.random() * 0.3, fireOriginY, fireOriginZ, FIRE3, "emissive");
  }

  // === ADDITIONAL SCENE DETAILS ===
  // Tower top rim detail (decorative battlements row)
  for (let a = 0; a < 16; a++) {
    const angle = a * Math.PI * 2 / 16;
    const r = 8.5;
    const px = Math.round(15 + Math.cos(angle) * r);
    const pz = Math.round(15 + Math.sin(angle) * r);
    v.box(15 + px - 1, perchY - 2, 15 + pz - 1, 15 + px + 1, perchY - 2, 15 + pz + 1, LIGHT_STONE);
  }

  // Broken wall segments near tower
  for (let i = 0; i < 20; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 8 + Math.random() * 3;
    const px = Math.round(15 + Math.cos(angle) * dist);
    const pz = Math.round(15 + Math.sin(angle) * dist);
    const py = Math.floor(Math.random() * 4);
    v.box(px, py + towerHeight - 2, pz, px, py + towerHeight - 2, pz, RUBBLE);
  }

  // Moss patches on tower base (decorative circles)
  for (let i = 0; i < 15; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 7.5;
    const mx = 15 + Math.cos(angle) * dist;
    const mz = 15 + Math.sin(angle) * dist;
    const my = Math.floor(Math.random() * 3);
    v.set(Math.round(mx), my, Math.round(mz), MOSS_GREEN);
    if (Math.random() < 0.5) v.set(Math.round(mx) + 1, my, Math.round(mz), MOSS_GREEN);
    if (Math.random() < 0.3) v.set(Math.round(mx), my + 1, Math.round(mz), MOSS_GREEN);
  }

  // Small ground details - scattered small stones
  for (let i = 0; i < 40; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 16 + Math.random() * 12;
    v.set(
      Math.round(15 + Math.cos(angle) * dist),
      0,
      Math.round(15 + Math.sin(angle) * dist),
      Math.random() < 0.5 ? 0x777766 : 0x666666
    );
  }

  // Ground plane (large flat base)
  /* Commenting out to save voxels:
  for (let gx = -50; gx <= 50; gx++) {
    for (let gz = -50; gz <= 50; gz++) {
      v.set(gx, -1, gz, 0x556644);
    }
  }
  */

  // Fire light sources around dragon
  v.set(fireOriginX + 2, fireOriginY + 1, fireOriginZ, 0xff8800, "emissive");
  v.set(fireOriginX + 3, fireOriginY, fireOriginZ + 1, 0xff4400, "emissive");
  v.set(fireOriginX + 1, fireOriginY - 1, fireOriginZ, 0xffcc00, "emissive");

  // Glow on tower from fire
  for (let gy = perchY - 1; gy < perchY + 8; gy++) {
    v.set(15, gy, 10, 0xff6600, "emissive");
  }
}
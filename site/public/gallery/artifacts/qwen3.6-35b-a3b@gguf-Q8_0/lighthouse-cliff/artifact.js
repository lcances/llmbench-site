function build(v) {
  // === COLOR PALETTE ===
  const DEEP_WATER = "#0a3d5c";
  const WATER = "#1a7a9a";
  const SHALLOW_WATER = "#2a9ab5";
  const FOAM = "#e8f4f8";
  const ROCK1 = "#5a5a5a";
  const ROCK2 = "#6a6258";
  const DARK_ROCK = "#3a3a3a";
  const BASALT = "#2e2e38";
  const GRASS = "#4a8a3a";
  const GRASS_DARK = "#3a6a2a";
  const DIRT = "#7a6a4a";
  const WHITE = "#f0ece0";
  const RED = "#cc2222";
  const LANTERN_GLASS = "#f0e850";
  const LANTERN_METAL = "#222222";
  const WOOD = "#8b6f47";
  const DARK_WOOD = "#5a4530";
  const WINDOW_GLOW = "#ffdd66";
  const ROOF = "#6b4430";
  const DOOR_WOOD = "#5a4028";
  const COTTAGE_WALL = "#d4c8a8";
  const BRIDGE_WOOD = "#7a6040";

  const CX = 0, CZ = 5; // Cliff center

  // === HELPER: check if point is inside cliff region (roughly) ===
  function isCliffArea(x, y, z) {
    let dx = x - CX, dz = z - CZ;
    // Irregular cliff shape
    let nx = Math.abs(dx) / 12, nz = Math.abs(dz) / 10;
    let ridge = Math.sin(dx * 0.3) * 2;
    if (nx * nx + nz * nz + ridge < 1.2) return true;
    // Extended rocky fingers
    if (dx > 5 && dx < 18 && Math.abs(dz) < 5 + ridge) return true;
    if (dx < -8 && dx > -16 && Math.abs(dz - 5) < 4) return true;
    return false;
  }

  // === OCEAN (layered glass water) ===
  for (let x = -60; x <= 60; x++) {
    for (let z = -60; z <= 60; z++) {
      let dx = x - CX, dz = z - CZ;
      let dist = Math.sqrt(dx * dx + dz * dz);
      let cliffInfluence = Math.max(0, 1 - dist / 14);

      if (!isCliffArea(x, 0, z) && cliffInfluence < 0.7) {
        // Wave noise
        let waveNoise = Math.sin(x * 0.8 + z * 0.6) * 0.3 + Math.cos(x * 0.4 - z * 0.7) * 0.2;
        let yTop = Math.floor(waveNoise * 1.5);
        yTop = Math.min(1, Math.max(-2, yTop));

        for (let wy = -4; wy <= yTop; wy++) {
          let layer;
          if (wy === yTop) layer = SHALLOW_WATER;
          else if (wy > -2) layer = WATER;
          else layer = DEEP_WATER;
          v.set(x, wy, z, layer, "glass");
        }
        // Some deeper water in the middle
        if (dist > 20 && dist < 50 && Math.abs(x - CX) + Math.abs(z - CZ) > 18) {
          v.set(x, -3, z, DEEP_WATER, "glass");
        }
      }
    }
  }

  // === ROCKY CLIFF ===
  let cliffVoxels = 0;
  const maxCliffH = 35;
  for (let y = -2; y <= maxCliffH; y++) {
    let baseDensity = 0.0002;
    for (let x = -25; x <= 25; x++) {
      for (let z = -25; z <= 30; z++) {
        let dx = x - CX, dz = z - CZ;
        let dist = Math.sqrt(dx * dx + dz * dz);
        let nx = Math.abs(dx) / 12, nz = Math.abs(dz) / 10;
        let ridge = Math.sin(dx * 0.3) * 2;
        let inCliff = false;

        if (nx * nx + nz * nz + Math.abs(ridge) < 1.2) inCliff = true;
        if (dx > 5 && dx < 18 && Math.abs(dz) < 5 + ridge) inCliff = true;
        if (dx < -8 && dx > -16 && Math.abs(dz - 5) < 4) inCliff = true;

        if (!inCliff) continue;

        // Height profile - cliff rises sharply
        let cliffHeight;
        if (dist < 4) cliffHeight = maxCliffH;
        else if (dist < 10) cliffHeight = 22;
        else if (dist < 14) cliffHeight = 12;
        else cliffHeight = Math.max(-2, 14 - dist);

        // Jagged top edge
        let topY = cliffHeight + Math.floor(Math.sin(x * 0.5) * 1.5 + Math.cos(z * 0.7) * 1.2);
        topY += Math.floor(Math.sin(x * 0.3 + z * 0.4) * 0.8);

        if (y >= -2 && y <= topY) {
          // Color variation with basalt veins
          let vNoise = Math.sin(x * 1.3 + y * 0.7) * Math.cos(z * 1.1 + y * 0.9);
          let color;
          if (vNoise > 0.4) color = BASALT;
          else if (vNoise < -0.5) color = DARK_ROCK;
          else if ((x + y * 3 + z * 2) % 5 === 0) color = ROCK2;
          else color = ROCK1;

          // Surface noise
          let isSurface = y === topY || Math.abs(x) > 11 || Math.abs(z - CZ) > 9;
          if (y === topY) isSurface = true;
          if (y < topY && y > topY - 1) isSurface = true;

          v.set(x, y, z, isSurface && Math.random() > 0.3 ? ROCK2 : ROCK1, "matte");
          if (++cliffVoxels > 40000) break;
        }
      }
    }
  }

  // === GRASS PATCHES on cliff top ===
  for (let x = -12; x <= 12; x++) {
    for (let z = -10; z <= 18; z++) {
      let dx = x - CX, dz = z - CZ;
      let dist = Math.sqrt(dx * dx + dz * dz);
      if (dist > 12) continue;
      let inCliff = (dx * dx / 144 + dz * dz / 100) < 1;
      if (!inCliff) continue;
      // Find the top surface y of cliff at this x,z
      let cliffH;
      if (dist < 4) cliffH = maxCliffH;
      else if (dist < 10) cliffH = 22;
      else cliffH = 12;
      let surfaceY = cliffH + Math.floor(Math.sin(x * 0.5) * 1.5 + Math.cos(z * 0.7) * 1.2);

      // Only place grass in certain areas
      let grassNoise = Math.sin(x * 0.8 + z * 0.5) + Math.cos(x * 0.3 - z * 0.9);
      if (grassNoise > 0.3 && Math.random() > 0.3) {
        let gy = surfaceY + 1;
        v.set(x, gy, z, Math.random() > 0.5 ? GRASS : GRASS_DARK, "matte");
        // Add some grass blades
        if (Math.random() > 0.6) {
          v.set(x, gy + 1, z, GRASS, "matte");
          if (Math.random() > 0.85) {
            v.set(x, gy + 2, z, GRASS, "matte");
          }
        }
      }
    }
  }

  // === LIGHTHOUSE TOWER ===
  const LH_X = 5, LH_Z = 8;
  const LH_BASE_Y = maxCliffH + Math.floor(Math.sin(LH_X * 0.5) * 1.5 + Math.cos(LH_Z * 0.7) * 1.2) + 1;
  const LH_TOWER_H = 28;
  const LH_RADIUS = 3.5;

  // Build lighthouse tower as hollow cylinder with stripes
  for (let y = 0; y < LH_TOWER_H; y++) {
    let worldY = LH_BASE_Y + y;
    let radiusF = 3.5 - (y / LH_TOWER_H) * 0.6; // Slight taper
    let stripIndex = Math.floor(y / 3) % 2; // Every 3 voxels = one stripe
    let color = stripIndex === 0 ? WHITE : RED;

    for (let a = 0; a < 64; a++) {
      let angle = (a / 64) * Math.PI * 2;
      let tx = Math.round(LH_X + Math.cos(angle) * radiusF);
      let tz = Math.round(LH_Z + Math.sin(angle) * radiusF);
      let ty = worldY;

      // Outer wall
      v.set(tx, ty, tz, color);

      // Inner wall (hollow)
      let innerR = radiusF - 1.3;
      if (innerR > 0.8) {
        let ix = Math.round(LH_X + Math.cos(angle) * innerR);
        let iz = Math.round(LH_Z + Math.sin(angle) * innerR);
        v.set(ix, ty, iz, color);
      }
    }
  }

  // Lighthouse roof (conical cap)
  for (let y = 0; y < 5; y++) {
    let r = 4.0 - y * 0.8;
    for (let a = 0; a < 64; a++) {
      let angle = (a / 64) * Math.PI * 2;
      let wx = Math.round(LH_X + Math.cos(angle) * r);
      let wz = Math.round(LH_Z + Math.sin(angle) * r);
      let wy = LH_BASE_Y + LH_TOWER_H + y;
      v.set(wx, wy, wz, RED);
    }
  }
  v.set(LH_X, LH_BASE_Y + LH_TOWER_H + 4, LH_Z, RED);

  // === DOORWAY ===
  let doorY = LH_BASE_Y;
  let doorZ = LH_Z + 3;
  let doorX = LH_X;
  // Carve doorway
  v.clear(doorX, doorY, doorZ);
  v.clear(doorX, doorY, doorZ + 1);
  v.clear(doorX + 1, doorY, doorZ);
  v.clear(doorX + 1, doorY + 1, doorZ);
  v.clear(doorX + 1, doorY + 1, doorZ + 1);
  v.clear(doorX, doorY + 1, doorZ);
  v.clear(doorX, doorY + 1, doorZ + 1);
  // Door frame
  v.set(doorX - 1, doorY, doorZ - 1, DARK_ROCK);
  v.set(doorX + 2, doorY, doorZ - 1, DARK_ROCK);
  v.set(doorX - 1, doorY + 1, doorZ - 1, DARK_ROCK);
  v.set(doorX + 2, doorY + 1, doorZ - 1, DARK_ROCK);
  v.set(doorX - 1, doorY + 2, doorZ - 1, DARK_ROCK);
  v.set(doorX + 2, doorY + 2, doorZ - 1, DARK_ROCK);
  // Door
  v.set(doorX, doorY, doorZ, DOOR_WOOD);
  v.set(doorX + 1, doorY, doorZ, DOOR_WOOD);
  v.set(doorX, doorY + 1, doorZ, DOOR_WOOD);
  v.set(doorX + 1, doorY + 1, doorZ, DOOR_WOOD);

  // === WINDOWS (small glass windows at intervals) ===
  for (let y = 8; y < LH_TOWER_H - 5; y += 7) {
    let worldY = LH_BASE_Y + y;
    // Front window
    let wAngle = Math.PI / 2;
    let wx = Math.round(LH_X + Math.cos(wAngle) * LH_RADIUS);
    let wz = Math.round(LH_Z + Math.sin(wAngle) * LH_RADIUS);
    v.clear(wx, worldY, wz);
    v.clear(wx, worldY + 1, wz);
    v.set(wx, worldY, wz, WINDOW_GLOW, "emissive");
    v.set(wx, worldY + 1, wz, WINDOW_GLOW, "emissive");

    // Back window
    wAngle = -Math.PI / 2;
    wx = Math.round(LH_X + Math.cos(wAngle) * LH_RADIUS);
    wz = Math.round(LH_Z + Math.sin(wAngle) * LH_RADIUS);
    v.clear(wx, worldY, wz);
    v.clear(wx, worldY + 1, wz);
    v.set(wx, worldY, wz, WINDOW_GLOW, "emissive");
    v.set(wx, worldY + 1, wz, WINDOW_GLOW, "emissive");
  }

  // === OBSERVATION GALLERY / RAILING ===
  const galleryY = LH_BASE_Y + LH_TOWER_H - 3;
  // Floor ring
  for (let a = 0; a < 64; a++) {
    let angle = (a / 64) * Math.PI * 2;
    let gx = Math.round(LH_X + Math.cos(angle) * 4.8);
    let gz = Math.round(LH_Z + Math.sin(angle) * 4.8);
    v.set(gx, galleryY, gz, DARK_WOOD);
  }
  // Railing posts
  for (let a = 0; a < 16; a++) {
    let angle = (a / 16) * Math.PI * 2;
    let postX = Math.round(LH_X + Math.cos(angle) * 5.2);
    let postZ = Math.round(LH_Z + Math.sin(angle) * 5.2);
    v.set(postX, galleryY, postZ, DARK_WOOD);
    v.set(postX, galleryY + 1, postZ, DARK_WOOD);
    v.set(postX, galleryY + 2, postZ, DARK_WOOD);
  }
  // Railing top ring
  for (let a = 0; a < 64; a++) {
    let angle = (a / 64) * Math.PI * 2;
    let rx = Math.round(LH_X + Math.cos(angle) * 5.2);
    let rz = Math.round(LH_Z + Math.sin(angle) * 5.2);
    v.set(rx, galleryY + 2, rz, DARK_WOOD);
  }

  // === LANTERN ROOM ===
  const lanternY = galleryY + 1;
  // Glass cylinder housing
  for (let y = 0; y < 4; y++) {
    let worldLy = lanternY + y;
    for (let a = 0; a < 64; a++) {
      let angle = (a / 64) * Math.PI * 2;
      let lx = Math.round(LH_X + Math.cos(angle) * 3);
      let lz = Math.round(LH_Z + Math.sin(angle) * 3);
      v.set(lx, worldLy, lz, LANTERN_GLASS, "glass");
    }
  }

  // === BEACON CORE (emissive) ===
  for (let y = 0; y < 4; y++) {
    v.set(LH_X, lanternY + y, LH_Z, "#ffffee", "emissive");
    v.set(LH_X + 1, lanternY + y, LH_Z, "#ffdd88", "emissive");
    v.set(LH_X - 1, lanternY + y, LH_Z, "#ffdd88", "emissive");
    v.set(LH_X, lanternY + y, LH_Z + 1, "#ffdd88", "emissive");
    v.set(LH_X, lanternY + y, LH_Z - 1, "#ffdd88", "emissive");
  }

  // === LANTERN ROOF (dark metal cap) ===
  for (let y = 0; y < 4; y++) {
    let r = 3.2 - y * 0.5;
    for (let a = 0; a < 64; a++) {
      let angle = (a / 64) * Math.PI * 2;
      let lx = Math.round(LH_X + Math.cos(angle) * r);
      let lz = Math.round(LH_Z + Math.sin(angle) * r);
      let ly = lanternY + 4 + y;
      v.set(lx, ly, lz, LANTERN_METAL, "metal");
    }
  }
  v.set(LH_X, lanternY + 7, LH_Z, LANTERN_METAL, "metal");
  // Lightning rod
  v.line(LH_X, lanternY + 7, LH_Z, LH_X, lanternY + 10, LH_Z, LANTERN_METAL, "metal");

  // === KEEPER'S COTTAGE ===
  const CT_X = -8, CT_Z = 2;
  const CT_W = 6, CT_D = 5, CT_H = 4;
  const CT_BASE_Y = LH_BASE_Y + 2;

  // Cottage walls
  v.hollowBox(CT_X - CT_W / 2, CT_BASE_Y, CT_Z - CT_D / 2,
              CT_X + CT_W / 2, CT_BASE_Y + CT_H - 1, CT_Z + CT_D / 2,
              COTTAGE_WALL);

  // Roof (pitched - two slopes)
  for (let ry = 0; ry < 4; ry++) {
    let roofShrink = ry;
    let roofWidth = Math.max(1, CT_W - 4 + ry);
    let roofDepth = Math.max(1, CT_D + 2 - ry);
    let roofY = CT_BASE_Y + CT_H + ry;

    for (let rx = -roofWidth / 2; rx < roofWidth / 2; rx++) {
      v.set(CT_X + Math.round(rx), roofY, CT_Z - CT_D / 2 - 1, ROOF);
      v.set(CT_X + Math.round(rx), roofY, CT_Z + CT_D / 2 + 1, ROOF);
    }
    // Cross planks
    for (let rz = -roofDepth / 2; rz < roofDepth / 2; rz++) {
      v.set(CT_X + Math.round(-roofWidth / 2), roofY, CT_Z + Math.round(rz), ROOF);
      v.set(CT_X + Math.round(roofWidth / 2), roofY, CT_Z + Math.round(rz), ROOF);
    }
    // Roof ridge line
    if (ry < 3) {
      v.set(CT_X, roofY + 1, CT_Z, ROOF, "matte");
    }
  }

  // Cottage door
  let cdY = CT_BASE_Y;
  v.clear(CT_X, cdY, CT_Z + CT_D / 2);
  v.clear(CT_X, cdY + 1, CT_Z + CT_D / 2);
  v.clear(CT_X - 1, cdY, CT_Z + CT_D / 2);
  v.clear(CT_X - 1, cdY + 1, CT_Z + CT_D / 2);
  v.set(CT_X, cdY, CT_Z + CT_D / 2, DOOR_WOOD);
  v.set(CT_X, cdY + 1, CT_Z + CT_D / 2, DOOR_WOOD);
  v.set(CT_X - 1, cdY, CT_Z + CT_D / 2, DOOR_WOOD);
  v.set(CT_X - 1, cdY + 1, CT_Z + CT_D / 2, DOOR_WOOD);

  // Cottage warm lit window
  let winX = CT_X + 2, winY = CT_BASE_Y + 2, winZ = CT_Z + CT_D / 2;
  v.clear(winX, winY, winZ);
  v.set(winX, winY, winZ, WINDOW_GLOW, "emissive");
  v.set(winX, winY + 1, winZ, WINDOW_GLOW, "emissive");
  // Another side window
  let winX2 = CT_X - CT_W / 2, winZ2 = CT_Z;
  v.clear(winX2, winY, winZ2);
  v.clear(winX2, winY + 1, winZ2);
  v.set(winX2, winY, winZ2, WINDOW_GLOW, "emissive");
  v.set(winX2, winY + 1, winZ2, WINDOW_GLOW, "emissive");

  // Cottage chimney
  v.box(CT_X - 2, CT_BASE_Y + CT_H + 1, CT_Z + 1,
        CT_X - 1, CT_BASE_Y + CT_H + 7, CT_Z + 2,
        DARK_ROCK);

  // === JETTY / DOCK extending from cliff base into water ===
  const jettyStartX = CX, jettyStartZ = 22;
  const jettyDirZ = 1;
  const jettyLen = 18;
  const jettyW = 3;

  for (let j = 0; j < jettyLen; j++) {
    let jz = jettyStartZ + j;
    let jy = 1; // Low over water

    // Support posts
    for (let jw = -1; jw <= 1; jw += 2) {
      let postX = jettyStartX + jw;
      let postZ = jz;
      // Post down to below water
      for (let p = -1; p >= -3; p--) {
        let inWater = !isCliffArea(postX, p, postZ);
        if (inWater) {
          v.set(postX, p, postZ, DARK_WOOD);
        }
      }
      v.set(postX, jy, postZ, WOOD);
      v.set(postX, jy - 1, postZ, DARK_WOOD);
    }

    // Planks
    for (let jw = -1; jw <= 1; jw++) {
      if (jw === 0 || j > 2) {
        v.set(jettyStartX + jw, jy, jz, WOOD);
        v.set(jettyStartX + jw, jy - 1, jz, WOOD);
      }
    }

    // Railing posts at intervals
    if (j % 3 === 0 && j < jettyLen - 1) {
      for (let jw = -1; jw <= 1; jw += 2) {
        v.set(jettyStartX + jw, jy + 1, jz, WOOD);
        v.set(jettyStartX + jw, jy + 2, jz, WOOD);
      }
    }
    // Top rail
    if (j > 0 && j < jettyLen - 2) {
      for (let jw = -1; jw <= 1; jw += 2) {
        v.set(jettyStartX + jw, jy + 2, jz, WOOD);
      }
    }
  }

  // Jetty end platform
  let endZ = jettyStartZ + jettyLen;
  for (let jw = -2; jw <= 2; jw++) {
    v.set(jettyStartX + jw, 1, endZ, WOOD);
  }
  for (let jw = -2; jw <= 2; jw++) {
    v.set(jettyStartX + jw, 2, endZ, WOOD);
  }
  v.line(jettyStartX - 2, 3, endZ, jettyStartX + 2, 3, endZ, DARK_WOOD);

  // === EXTRA CLIFF DETAIL ===
  // Rocky outcrops and boulders around base
  for (let i = 0; i < 15; i++) {
    let bx = CX + Math.floor(Math.random() * 20 - 10);
    let bz = CZ + Math.floor(Math.random() * 16 - 3);
    let by = -1 + Math.floor(Math.random() * 3);
    let br = 1 + Math.floor(Math.random() * 2);
    let bColor = Math.random() > 0.5 ? BASALT : DARK_ROCK;
    v.sphere(bx, by, bz, br, bColor);
  }

  // === SEA FOAM at water-rock boundary ===
  for (let x = -20; x <= 20; x++) {
    for (let z = -12; z <= 22; z++) {
      let dx = x - CX, dz = z - CZ;
      let dist = Math.sqrt(dx * dx + dz * dz);
      let cliffN = Math.max(0, 1 - dist / 14);
      let foamNoise = Math.sin(x * 1.2 + z * 0.9) * 0.5;
      if (cliffN > 0.3 && Math.random() < foamNoise * cliffN) {
        let fy = 0;
        v.set(x, fy, z, FOAM, "matte");
      }
    }
  }

  // === PATH from cottage to lighthouse on cliff top ===
  for (let t = 0; t < 1; t++) {
    let px = Math.round(-8 + t * 13); // from -8 to 5
    let pz = Math.round(2 + t * 5);   // from 2 to 7
    // Approximate path along cliff top
    let pathWidth = 1;
    for (let pw = -1; pw <= 1; pw++) {
      for (let pr = -1; pr <= 1; pr++) {
        if (Math.abs(pw) + Math.abs(pr) <= 2) {
          v.set(px + pw, LH_BASE_Y + 1, pz + pr, DARK_ROCK);
        }
      }
    }
  }

  // Small details: barrels on jetty, crates near cottage
  v.box(-6, CT_BASE_Y + 1, CT_Z - 3, -5, CT_BASE_Y + 2, CT_Z - 2, BRIDGE_WOOD);
  v.box(-6, CT_BASE_Y + 3, CT_Z - 3, -5, CT_BASE_Y + 4, CT_Z - 2, BRIDGE_WOOD);

  // Mooring post at jetty end
  v.set(jettyStartX, 3, endZ, DARK_WOOD);
  v.set(jettyStartX, 4, endZ, DARK_WOOD);

  // Rope from lighthouse to jetty (decorative line)
  v.line(LH_X, LH_BASE_Y + 4, LH_Z + 3, jettyStartX - 1, LH_BASE_Y + 2, jettyStartZ, DARK_WOOD);
}
function build(v) {
  // === OCEAN ===
  // Translucent blue-green water base layer
  v.box(-60, -1, -60, 60, 0, 60, "#4a90a4", "glass");
  
  // Wave variations - lighter teal surface details
  for (let x = -55; x <= 55; x += 4) {
    for (let z = -55; z <= 55; z += 4) {
      if (Math.random() > 0.4) {
        v.box(x, 0, z, x + 3, 0, z + 3, "#6bbdc8", "glass");
      }
    }
  }
  
  // === ROCKY CLIFF ===
  // Asymmetric craggy cliff formation rising from water
  const cliffBase = 0;
  const cliffPeak = 14;
  
  // Main cliff body - irregular height
  for (let x = -18; x <= 15; x++) {
    for (let z = -15; z <= 12; z++) {
      // Create asymmetric height - higher on left, slopes down
      let baseHeight = cliffPeak;
      if (x > 5) baseHeight -= Math.abs(x - 5) * 0.4;
      if (z < -5) baseHeight -= Math.random() * 4;
      if (z > 8) baseHeight -= Math.random() * 3;
      
      baseHeight = Math.max(cliffBase, Math.floor(baseHeight));
      
      // Fill cliff with varied stone textures
      for (let y = cliffBase; y <= baseHeight; y++) {
        const r = Math.random();
        const colors = ["#5c5c5c", "#4a4a4a", "#3d3d3d", "#6b5d52", "#4d4038", "#2d3035"];
        const color = colors[Math.floor(r * colors.length)];
        v.set(x, y, z, color, "matte");
      }
    }
  }
  
  // Rugged cliff face erosion
  for (let x = -12; x <= 8; x++) {
    for (let y = 3; y < cliffPeak; y += 2) {
      for (let z = -8; z <= 8; z++) {
        if (Math.random() > 0.85) {
          v.clear(x, y, z + 1);
          v.clear(x, y + 1, z + 2);
        }
      }
    }
  }
  
  // Grass patches on cliff top
  for (let x = -16; x <= 12; x++) {
    for (let z = -12; z <= 10; z++) {
      if (Math.random() > 0.65) {
        const grassY = cliffPeak + 1;
        const grassColor = Math.random() < 0.4 ? "#3d6b3d" : "#4a804a";
        v.set(x, grassY, z, grassColor, "matte");
        if (Math.random() > 0.7) {
          v.set(x, grassY + 1, z, grassColor, "matte");
        }
      }
    }
  }
  
  // Beach/gravel at cliff base
  for (let x = -15; x <= 12; x++) {
    for (let z = -12; z <= 15; z++) {
      if (Math.random() > 0.5) {
        v.set(x, 1, z, "#c4b89f", "matte");
      }
    }
  }
  
  // Sea foam at water-rock interface
  for (let x = -18; x <= 15; x++) {
    for (let z = -15; z <= 15; z++) {
      if (Math.random() > 0.7) {
        v.set(x, 1, z + 1, "#ffffff", "matte");
      }
    }
  }
  
  // === LIGHTHOUSE TOWER ===
  const lighthouseX = 0;
  const lighthouseZ = 0;
  const lighthouseBaseY = cliffPeak + 1;
  const towerRadius = 5;
  const towerSection = 5;
  const towerHeight = 42;
  
  // Build cylindrical tower with red/white stripes
  for (let y = 0; y < towerHeight; y++) {
    const stripeNum = Math.floor(y / towerSection);
    const color = stripeNum % 2 === 0 ? "#ffffff" : "#cc2e2e";
    
    // Build concentric circles for cylinder
    for (let r = 0; r <= towerRadius; r++) {
      for (let angle = 0; angle < 6.28; angle += 0.5) {
        const tx = Math.round(lighthouseX + r * Math.cos(angle));
        const tz = Math.round(lighthouseZ + r * Math.sin(angle));
        // Only place voxels near the cylinder surface
        if (r >= towerRadius - 1) {
          v.set(tx, lighthouseBaseY + y, tz, color, "matte");
        }
      }
    }
  }
  
  // Recessed doorway
  for (let y = lighthouseBaseY + 2; y < lighthouseBaseY + 6; y++) {
    v.clear(lighthouseX, y, lighthouseZ - towerRadius);
  }
  // Door
  v.box(lighthouseX - 1, lighthouseBaseY + 2, lighthouseZ - towerRadius - 1, 
        lighthouseX + 1, lighthouseBaseY + 5, lighthouseZ - towerRadius - 1, "#3a2a20", "matte");
  
  // Small glass windows around tower
  for (let y = lighthouseBaseY + 9; y < lighthouseBaseY + towerHeight - 10; y += 8) {
    v.set(lighthouseX, y, lighthouseZ - towerRadius, "#87ceeb", "glass");
    v.set(lighthouseX, y, lighthouseZ + towerRadius, "#87ceeb", "glass");
    v.set(lighthouseX + towerRadius, y, lighthouseZ, "#87ceeb", "glass");
    v.set(lighthouseX - towerRadius, y, lighthouseZ, "#87ceeb", "glass");
  }
  
  // Spiral path detail (faint)
  for (let i = 0; i < towerHeight; i += 3) {
    const angle = i * 0.8;
    const pathX = Math.round(lighthouseX + towerRadius * Math.cos(angle) - 0.5);
    const pathZ = Math.round(lighthouseZ + towerRadius * Math.sin(angle) - 0.5);
    v.set(pathX, lighthouseBaseY + i, pathZ, "#e8e0d5", "matte");
  }
  
  // Observation gallery with railings
  const galleryY = lighthouseBaseY + towerHeight - 8;
  // Gallery floor platform (slightly wider)
  for (let angle = 0; angle < 6.28; angle += 0.1) {
    const gx = Math.round(lighthouseX + (towerRadius + 1) * Math.cos(angle));
    const gz = Math.round(lighthouseZ + (towerRadius + 1) * Math.sin(angle));
    v.set(gx, galleryY - 1, gz, "#a0a0a0", "metal");
  }
  // Railing posts
  for (let angle = 0; angle < 6.28; angle += 0.5) {
    const rx = Math.round(lighthouseX + (towerRadius + 1) * Math.cos(angle));
    const rz = Math.round(lighthouseZ + (towerRadius + 1) * Math.sin(angle));
    v.line(rx, galleryY - 1, rz, rx, galleryY + 2, rz, "#707070", "metal");
  }
  // Railing handrail
  for (let angle = 0; angle < 6.28; angle += 0.1) {
    const hx = Math.round(lighthouseX + (towerRadius + 1) * Math.cos(angle));
    const hz = Math.round(lighthouseZ + (towerRadius + 1) * Math.sin(angle));
    v.set(hx, galleryY + 2, hz, "#888888", "metal");
  }
  
  // Conical transition to lantern room
  const lanternBaseY = lighthouseBaseY + towerHeight;
  for (let ly = 0; ly < 2; ly++) {
    const lr = towerRadius - ly;
    for (let angle = 0; angle < 6.28; angle += 0.3) {
      const lx = Math.round(lighthouseX + lr * Math.cos(angle));
      const lz = Math.round(lighthouseZ + lr * Math.sin(angle));
      v.set(lx, lanternBaseY + ly, lz, "#ffffff", "matte");
    }
  }
  
  // === LANTERN ROOM ===
  const lanternY = lanternBaseY + 2;
  const lanternHeight = 7;
  const lanternRadius = 4;
  
  // Glass lantern walls
  for (let ly = 0; ly < lanternHeight; ly++) {
    for (let angle = 0; angle < 6.28; angle += 0.25) {
      const lx = Math.round(lighthouseX + lanternRadius * Math.cos(angle));
      const lz = Math.round(lighthouseZ + lanternRadius * Math.sin(angle));
      v.set(lx, lanternY + ly, lz, "#add8e6", "glass");
    }
  }
  
  // Metal framework around lantern
  for (let ly = 0; ly < lanternHeight; ly += 2) {
    for (let angle = 0; angle < 6.28; angle += 0.33) {
      const lx = Math.round(lighthouseX + lanternRadius * Math.cos(angle));
      const lz = Math.round(lighthouseZ + lanternRadius * Math.sin(angle));
      v.set(lx, lanternY + ly, lz, "#555555", "metal");
    }
  }
  
  // === LANTERN CAP ===
  const capTopY = lanternY + lanternHeight;
  // Curved dome/cupola
  for (let cy = 0; cy < 5; cy++) {
    const cr = lanternRadius - Math.floor(cy / 2);
    for (let angle = 0; angle < 6.28; angle += 0.4) {
      const cx = Math.round(lighthouseX + cr * Math.cos(angle));
      const cz = Math.round(lighthouseZ + cr * Math.sin(angle));
      v.set(cx, capTopY + cy, cz, "#2e3033", "metal");
    }
  }
  // Very top point
  v.set(lighthouseX, capTopY + 5, lighthouseZ, "#3a3a3a", "metal");
  v.set(lighthouseX, capTopY + 6, lighthouseZ, "#3a3a3a", "metal");
  
  // Flashing beacon inside lantern - warm orange/yellow emissive
  v.sphere(lighthouseX, lanternY + lanternHeight / 2, lighthouseZ, 2, "#ffcc00", "emissive");
  v.set(lighthouseX, lanternY + lanternHeight / 2 + 2, lighthouseZ, "#ffaa00", "emissive");
  v.set(lighthouseX, lanternY + lanternHeight / 2 - 2, lighthouseZ, "#ffaa00", "emissive");
  
  // === LIGHTHOUSE ROOF ===
  // Dome top
  for (let ly = 0; ly < 4; ly++) {
    const dr = lanternRadius - ly * 0.8;
    for (let angle = 0; angle < 6.28; angle += 0.3) {
      const dx = Math.round(lighthouseX + dr * Math.cos(angle));
      const dz = Math.round(lighthouseZ + dr * Math.sin(angle));
      v.set(dx, capTopY + ly, dz, "#3d3d3d", "metal");
    }
  }
  
  // === KEEPER'S COTTAGE ===
  const cottageX = 16;
  const cottageZ = 8;
  const cottageBaseY = cliffPeak;
  
  // Stone foundation floor
  v.box(cottageX, cottageBaseY, cottageZ, cottageX + 9, cottageBaseY, cottageZ + 7, "#8b7355", "matte");
  
  // Stone walls
  v.hollowBox(cottageX, cottageBaseY + 1, cottageZ, cottageX + 9, cottageBaseY + 9, cottageZ + 7, "#6d6d6d", "matte");
  
  // Timber framing accents
  v.line(cottageX, cottageBaseY + 1, cottageZ, cottageX, cottageBaseY + 9, cottageZ, "#8b6914", "matte");
  v.line(cottageX + 9, cottageBaseY + 1, cottageZ, cottageX + 9, cottageBaseY + 9, cottageZ, "#8b6914", "matte");
  v.line(cottageX, cottageBaseY + 1, cottageZ + 7, cottageX, cottageBaseY + 9, cottageZ + 7, "#8b6914", "matte");
  v.line(cottageX + 9, cottageBaseY + 1, cottageZ + 7, cottageX + 9, cottageBaseY + 9, cottageZ + 7, "#8b6914", "matte");
  
  // Clear interior space
  v.box(cottageX + 1, cottageBaseY + 1, cottageZ + 1, cottageX + 8, cottageBaseY + 8, cottageZ + 6, null);
  
  // Front door
  v.clear(cottageX + 4, cottageBaseY + 2, cottageZ);
  v.clear(cottageX + 4, cottageBaseY + 3, cottageZ);
  v.clear(cottageX + 4, cottageBaseY + 4, cottageZ);
  v.box(cottageX + 3, cottageBaseY + 2, cottageZ + 1, cottageX + 5, cottageBaseY + 4, cottageZ + 1, "#5c3d2a", "matte");
  v.set(cottageX + 5, cottageBaseY + 3, cottageZ + 1, "#b89f7a", "matte");
  
  // Warm lit window
  v.clear(cottageX + 7, cottageBaseY + 4, cottageZ);
  v.clear(cottageX + 7, cottageBaseY + 5, cottageZ);
  v.clear(cottageX + 8, cottageBaseY + 4, cottageZ);
  v.clear(cottageX + 8, cottageBaseY + 5, cottageZ);
  // Interior glow
  v.set(cottageX + 7, cottageBaseY + 4, cottageZ + 1, "#ffcc66", "emissive");
  v.set(cottageX + 8, cottageBaseY + 4, cottageZ + 1, "#ffcc66", "emissive");
  
  // Side window
  v.clear(cottageX, cottageBaseY + 5, cottageZ + 3);
  v.set(cottageX - 1, cottageBaseY + 5, cottageZ + 3, "#ffddaa", "emissive");
  
  // Pitched cottage roof (A-frame)
  const roofBaseY = cottageBaseY + 9;
  for (let ry = 0; ry < 6; ry++) {
    const roofWidth = 11 - ry * 2;
    const roofStartX = cottageX - 1 + ry;
    v.box(roofStartX, roofBaseY + ry, cottageZ - 1, 
          roofStartX + roofWidth, roofBaseY + ry, cottageZ + 8, "#6b4d3d", "matte");
  }
  // Roof ridge
  v.box(cottageX + 2, roofBaseY + 6, cottageZ - 2, cottageX + 8, roofBaseY + 6, cottageZ + 9, "#4a3728", "matte");
  
  // Chimney
  v.box(cottageX + 6, roofBaseY + 1, cottageZ + 2, cottageX + 7, roofBaseY + 12, cottageZ + 3, "#706055", "matte");
  // Smoke hint (faint particles)
  v.set(cottageX + 6, roofBaseY + 13, cottageZ + 3, "#888888", "matte");
  
  // === WOODEN JETTY/DOCK ===
  const jettyStartX = 5;
  const jettyStartZ = 12;
  const jettyEndZ = 28;
  
  // Main dock planks
  for (let jz = jettyStartZ; jz <= jettyEndZ; jz++) {
    for (let jx = jettyStartX; jx <= jettyStartX + 9; jx++) {
      v.set(jx, 1, jz, "#b58863", "matte");
    }
  }
  
  // Weathered dock variation
  for (let jz = jettyStartZ; jz <= jettyEndZ; jz++) {
    for (let jx = jettyStartX; jx <= jettyStartX + 9; jx++) {
      if (Math.random() > 0.5) {
        v.set(jx, 1, jz, "#a67c54", "matte");
      }
    }
  }
  
  // Dock pilings
  for (let pz = jettyStartZ; pz <= jettyEndZ; pz += 5) {
    for (let py = cliffBase; py <= 0; py++) {
      v.set(jettyStartX, py, pz, "#6b5344", "matte");
      v.set(jettyStartX + 9, py, pz, "#6b5344", "matte");
    }
  }
  
  // Dock railing
  for (let jz = jettyStartZ; jz <= jettyEndZ; jz++) {
    v.set(jettyStartX, 2, jz, "#8b7355", "matte");
    v.set(jettyStartX + 9, 2, jz, "#8b7355", "matte");
  }
  // Railing posts
  for (let jz = jettyStartZ; jz <= jettyEndZ; jz += 4) {
    v.line(jettyStartX, 1, jz, jettyStartX, 3, jz, "#5d4e3a", "matte");
    v.line(jettyStartX + 9, 1, jz, jettyStartX + 9, 3, jz, "#5d4e3a", "matte");
  }
  
  // === PATH FROM COTTAGE TO JETTY ===
  for (let px = 14; px <= jettyStartZ + 1; px++) {
    v.set(cottageBaseY, cottageBaseY, px, "#d4c5a0", "matte");
    v.set(cottageBaseY, cottageBaseY, px + 1, "#d4c5a0", "matte");
  }
  
  // === COASTAL DETAILS ===
  // Seagulls (white voxels near tower)
  v.set(lighthouseX + 8, lighthouseBaseY + towerHeight - 2, lighthouseZ + 8, "#ffffff", "matte");
  v.set(lighthouseX - 7, lighthouseBaseY + towerHeight + 3, lighthouseZ - 5, "#ffffff", "matte");
  
  // Small coastal plants/vegetation
  for (let p = 0; p < 20; p++) {
    const rx = Math.floor(Math.random() * 30) - 15;
    const rz = Math.floor(Math.random() * 20) - 10;
    const ry = cliffPeak + Math.floor(Math.random() * 2);
    const plantColor = Math.random() < 0.5 ? "#5c8c52" : "#6b9b61";
    v.set(rx, ry, rz, plantColor, "matte");
  }
  
  // Some white seashell/sand accents on beach
  for (let sx = -10; sx <= 10; sx += 3) {
    for (let sz = 10; sz <= 18; sz += 3) {
      if (Math.random() > 0.6) {
        v.set(sx, 2, sz, "#e8e0d5", "matte");
      }
    }
  }
}
function build(v) {
  // Ocean - layered glass water
  for (let x = -55; x <= 55; x++) {
    for (let z = -55; z <= 55; z++) {
      let dist = Math.sqrt(x*x + z*z);
      if (dist < 52 && dist > 8) {
        let y1 = 0;
        let depth = Math.floor(Math.random() * 3);
        v.box(x, y1 - depth, z, x, y1, z, "#004466", "glass");
        v.set(x, y1, z, "#0055aa", "glass");
        v.set(x, y1 + 1, z, "#0066cc", "glass");
      }
    }
  }
  
  // Rough coastline foam
  for (let angle = 0; angle < 360; angle += 5) {
    let rad = angle * Math.PI / 180;
    let x = Math.round(Math.cos(rad) * 48);
    let z = Math.round(Math.sin(rad) * 48);
    v.set(x, 1, z, "#ffffff", "matte");
    v.set(x, 2, z, "#eeeeee", "matte");
    v.set(x + 1, 1, z, "#ffffff", "matte");
    v.set(x, z + 1, 1, "#ffffff", "matte");
  }
  
  // Rocky cliff - main structure
  let cliffCenter = { x: 0, z: 5 };
  for (let y = 0; y <= 18; y++) {
    let radius = 8 - (y * 0.3);
    if (radius < 3) radius = 3;
    for (let angle = 0; angle < 360; angle += 8) {
      let rad = angle * Math.PI / 180;
      let x = cliffCenter.x + Math.round(Math.cos(rad) * radius);
      let z = cliffCenter.z + Math.round(Math.sin(rad) * radius);
      let noise = (Math.sin(angle * 1.7) * Math.cos(y * 0.5) + 1) * 0.5;
      let colorIndex = Math.floor(noise * 5);
      let colors = ["#555555", "#444444", "#333333", "#2a2a2a", "#1a1a1a"];
      v.set(x, y, z, colors[colorIndex], "matte");
    }
    // Irregular interior fill
    for (let dx = -Math.ceil(radius) + 2; dx < Math.ceil(radius); dx++) {
      for (let dz = -Math.ceil(radius) + 2; dz < Math.ceil(radius); dz++) {
        if (dx*dx + dz*dz < radius*radius * 0.8) {
          let cx = cliffCenter.x + dx;
          let cz = cliffCenter.z + dz;
          let innerNoise = Math.random();
          if (innerNoise > 0.7) {
            v.set(cx, y, cz, "#1a1a1a", "matte"); // basalt patches
          } else if (innerNoise > 0.5) {
            v.set(cx, y, cz, "#4a4a4a", "matte");
          } else {
            v.set(cx, y, cz, colors[Math.round(innerNoise * 5)], "matte");
          }
        }
      }
    }
  }
  
  // Grass on cliff top
  for (let angle = 0; angle < 360; angle += 12) {
    let rad = angle * Math.PI / 180;
    for (let r = 4; r < 8; r++) {
      if (Math.random() > 0.6) {
        let x = cliffCenter.x + Math.round(Math.cos(rad) * r);
        let z = cliffCenter.z + Math.round(Math.sin(rad) * r);
        v.set(x, 18, z, "#4a7a4a", "matte"); // grass
        if (Math.random() > 0.7) {
          v.set(x, 19, z, "#5a8a5a", "matte"); // taller grass
        }
      }
    }
  }
  
  // Lighthouse cylinder base - wider at bottom
  let lighthouseBaseY = 16;
  let lighthouseTopY = 68;
  
  for (let y = lighthouseBaseY; y <= lighthouseTopY; y++) {
    let normalizedHeight = (y - lighthouseBaseY) / (lighthouseTopY - lighthouseBaseY);
    let radius = 5 - normalizedHeight * 1.5; // tapers slightly
    let ringColor = Math.floor(normalizedHeight * 8) % 2 === 0 ? "#ffffff" : "#cc3333";
    
    for (let angle = 0; angle < 360; angle += 6) {
      let rad = angle * Math.PI / 180;
      let x = Math.cos(rad) * radius;
      let z = Math.sin(rad) * radius;
      v.set(Math.round(x), y, Math.round(z), ringColor, "matte");
    }
  }
  
  // Doorway opening
  for (let dy = 0; dy < 6; dy++) {
    v.clear(3, lighthouseBaseY + 1 + dy, 4, 4, lighthouseBaseY + 1 + dy, 4, 4, lighthouseBaseY + 1 + dy, 5);
  }
  
  // Small windows around tower
  for (let wy = lighthouseBaseY + 15; wy < lighthouseTopY; wy += 12) {
    for (let wx = -3; wx <= 3; wx += 6) {
      for (let wz = 1; wz <= 5; wz++) {
        v.set(wx - 3, wy, wz, "#aaddff", "glass");
        v.set(wx + 3, wy, 5 - wz, "#aaddff", "glass");
      }
    }
  }
  
  // Railed observation gallery near top
  let galleryY = lighthouseTopY - 8;
  v.hollowBox(3, galleryY, 3, 7, galleryY, 7, "#444444", "metal");
  v.hollowBox(3, galleryY, 3, 3, galleryY + 2, 3, "#444444", "metal");
  v.hollowBox(7, galleryY, 7, 7, galleryY + 2, 7, "#444444", "metal");
  v.hollowBox(3, galleryY + 2, 3, 7, galleryY + 2, 7, "#444444", "metal");
  v.hollowBox(3, galleryY, 7, 3, galleryY + 2, 7, "#444444", "metal");
  v.hollowBox(7, galleryY, 3, 7, galleryY + 2, 3, "#444444", "metal");
  
  // Lantern room - glass cylinder
  v.hollowBox(0, lighthouseTopY, 0, 8, lighthouseTopY + 10, 8, "#88ccff", "glass");
  
  // Dark metal cap above lantern
  v.hollowBox(-1, lighthouseTopY + 10, -1, 9, lighthouseTopY + 11, 9, "#222222", "metal");
  
  // Beacon core - emissive light
  for (let by = 0; by < 5; by++) {
    for (let bx = -2; bx <= 2; bx++) {
      for (let bz = -2; bz <= 2; bz++) {
        if (Math.abs(bx) + Math.abs(bz) + by > 2) {
          let brightness = (Math.random() * 0.5 + 0.5) * 0xff;
          v.set(bx, lighthouseTopY + 4 + by, bz, "#ffff00", "emissive");
          if (Math.random() > 0.5) {
            v.set(bx, lighthouseTopY + 4 + by, bz, "#ffff88", "emissive");
          }
        }
      }
    }
  }
  
  // Rotating light beam effect (subtle)
  v.hollowBox(-3, lighthouseTopY + 3, -3, 3, lighthouseTopY + 7, 3, "#ffffaa", "emissive");
  
  // Keeper's cottage beside lighthouse
  cottageBaseY = 15;
  cottageSize = 6;
  cottageX = cliffCenter.x + 12;
  
  // Cottage walls
  v.hollowBox(cottageX - cottageSize, cottageBaseY, cliffCenter.z + 3,
              cottageX + cottageSize, cottageBaseY + 5, cliffCenter.z + 9,
              "#8b7d6b", "matte");
  
  // Interior
  for (let cx = cottageX - cottageSize + 2; cx < cottageX + cottageSize; cx++) {
    for (let cz = cliffCenter.z + 5; cz < cliffCenter.z + 9; cz++) {
      let cy = cottageBaseY;
      while (cy < cottageBaseY + 5) {
        if (Math.random() > 0.3) {
          v.set(cx, cy, cz, "#6b5b4b", "matte");
        }
        cy++;
      }
    }
  }
  
  // Pitched roof
  for (let roofY = 0; roofY <= 4; roofY++) {
    let width = cottageSize + 2 - roofY;
    for (let rx = -width; rx <= width; rx++) {
      let rxTotal = cottageX + rx;
      v.hollowBox(rxTotal, cottageBaseY + 5 + roofY, cliffCenter.z + 1,
                  rxTotal, cottageBaseY + 5 + roofY, cliffCenter.z + 11,
                  "#5d4037", "matte");
    }
  }
  
  // Cottage doorway
  v.clear(cottageX - 1, cottageBaseY, cliffCenter.z + 5,
          cottageX + 1, cottageBaseY + 3, cliffCenter.z + 6);
  
  // Warm lit windows
  for (let wx = -2; wx <= 2; wx += 4) {
    v.set(cottageX + wx, cottageBaseY + 2 + Math.floor(Math.random()*2), cliffCenter.z + 2,
          "#ffaa44", "emissive");
  }
  
  // Chimney
  v.hollowBox(cottageX - 2, cottageBaseY + 4, cliffCenter.z + 11,
              cottageX, cottageBaseY + 9, cliffCenter.z + 13,
              "#5a4a3a", "matte");
  v.set(cottageX - 1, cottageBaseY + 10, cliffCenter.z + 12, "#777777", "matte");
  
  // Weathered wooden jetty
  jettyStartX = cliffCenter.x - 8;
  jettyStartZ = cliffCenter.z + 6;
  for (let j = 0; j < 18; j++) {
    let jy = jettyStartY = max(0, 2 - Math.floor(j/6));
    v.set(jettyStartX - 1, jy, jettyStartZ + j, "#5c4033", "matte");
    v.set(jettyStartX, jy, jettyStartZ + j, "#4a3020", "matte");
    v.set(jettyStartX + 1, jy, jettyStartZ + j, "#5c4033", "matte");
    
    // Cross planks
    if (j % 3 === 0) {
      v.set(jettyStartX - 2, jy, jettyStartZ + j, "#6b4e3d", "matte");
      v.set(jettyStartX + 2, jy, jettyStartZ + j, "#6b4e3d", "matte");
    }
    
    // Posts
    if (j % 4 === 0) {
      v.set(jettyStartX, jy - 2, jettyStartZ + j, "#3d2a1a", "matte");
    }
  }
  
  // Jetty platform at end
  v.box(jettyStartX - 3, jettyStartY, jettyStartZ + 14,
        jettyStartX + 3, jettyStartY, jettyStartZ + 18,
        "#4a3020", "matte");
  
  // Small flag on jetty
  v.set(jettyStartX, jettyStartY + 2, jettyStartZ + 16, "#2222cc", "metal");
  v.set(jettyStartX, jettyStartY + 3, jettyStartZ + 16, "#2222cc", "metal");
  v.set(jettyStartX, jettyStartY + 4, jettyStartZ + 16, "#cc2222", "metal");
  v.set(jettyStartX + 1, jettyStartY + 4, jettyStartZ + 15, "#cc2222", "metal");
  v.set(jettyStartX + 1, jettyStartY + 5, jettyStartZ + 16, "#cc2222", "metal");
  
  // Additional cliffs around
  for (let cliff = 0; cliff < 4; cliff++) {
    let offsetX = [15, -12, -18, 20][cliff];
    let offsetZ = [12, -10, 15, -8][cliff];
    for (let cy = 0; cy <= 12; cy++) {
      let crad = 5 - cy * 0.4;
      if (crad < 2) crad = 2;
      for (let angle = 0; angle < 360; angle += 12) {
        let rad = angle * Math.PI / 180;
        let x = Math.round(Math.cos(rad) * crad) + offsetX;
        let z = Math.round(Math.sin(rad) * crad) + offsetZ;
        let colorIdx = cy % 3;
        let colors = ["#666666", "#444444", "#2a2a2a"];
        v.set(x, cy, z, colors[colorIdx], "matte");
      }
    }
  }
  
  // More sea foam around other rocks
  for (let cliff = 0; cliff < 4; cliff++) {
    let offsetX = [15, -12, -18, 20][cliff];
    let offsetZ = [12, -10, 15, -8][cliff];
    for (let angle = 0; angle < 360; angle += 10) {
      let rad = angle * Math.PI / 180;
      let dist = 6.5 + Math.random() * 1.5;
      let x = Math.round(Math.cos(rad) * dist) + offsetX;
      let z = Math.round(Math.sin(rad) * dist) + offsetZ;
      v.set(x, 1, z, "#ffffff", "matte");
    }
  }
  
  // Rocks in water
  for (let rock = 0; rock < 12; rock++) {
    let angle = (rock / 12) * 360 * Math.PI / 180;
    let dist = 20 + rock * 5 + Math.random() * 4;
    let x = Math.round(Math.cos(angle * 1 + rock * 0.3) * dist);
    let z = Math.round(Math.sin(angle * 1 + rock * 0.3) * dist * 0.8);
    let height = 3 + Math.floor(Math.random() * 3);
    
    for (let ry = 0; ry < height; ry++) {
      let rrad = (height - ry) * 1.5;
      v.hollowBox(x - Math.round(rrad), ry, z - Math.round(rrad),
                  x + Math.round(rrad), ry, z + Math.round(rrad),
                  "#3a3a3a", "matte");
    }
  }
}
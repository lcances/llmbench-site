function build(v) {
  const colors = {
    gravel: "#8b8b8b",
    grass: "#2d6e28",
    bark: "#5d4037",
    wood: "#5c4033",
    tieWood: "#8b4513",
    steelRail: "#4a4a4a",
    steelRailDark: "#2a2a2a",
    ironFrame: "#3a3a3a",
    ironDark: "#282828",
    charcoal: "#3d2e1e",
    brick: "#a64d27",
    brass: "gold",
    brassDark: "#cd7f32",
    rubber: "#6d5f3e",
    redBrass: "#da708d",
    glassClear: "#808080",
    glassDark: "#1a1a1a",
    canvas: "#f5e6c8",
    canvasDark: "#bcaaa4",
    coalBlack: "#1a1a1a",
    coalRed: "#4a2a2a",
    metalSteel: "#4a4a4a",
    metalCopper: "#cd8030",
    metalIron: "#555555",
    neonGreen: "#00ff00"
  };
  
  // Railway bed - gravel ballast (y=0 for all z in track area)
  v.hollowBox(-40, -2, -16, 40, 10, 14, "grass", "matte");
  v.box(-40, -1, -20, 40, 1, 60, "gravel", "matte");
  
  // Wooden sleepers/crossties
  for (let z = -20; z < 60; z += 4) {
    for (let x1 = z >= 0 ? 8 : -8; x1 <= z >= 0 ? 10 : -10; x1 += 2) {
      v.box(x1 - 2, -1, z + 1, x1 + 3, -1, z + 2, "tieWood", "matte");
    }
  }
  
  // Steel rails - parallel lines along Z
  for (let z = -20; z < 60; z++) {
    for (let xPos = -9; xPos <= -8; xPos++) {
      v.line(-xPos, 0, z + 1, -xPos + 1, 0, z + 1, colors.steelRailDark, "metal");
    }
    for (let xPos = 8; xPos <= 9; xPos++) {
      v.line(xPos, 0, z + 1, xPos + 1, 0, z + 1, colors.steelRailDark, "metal");
    }
  }
  
  // Drive wheels (y≈30-35) - two pairs, front and rear
  const wheelColor = colors.redBrass;
  function defineWheel(cx, y) {
    // Main wheel body - red metal
    v.box(cx, y - 2, -7, cx + 3, y + 2, 7, wheelColor, "metal");
    // Wheel spokes - radial lines
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8;
      const x1 = Math.cos(angle) * 4, y1 = Math.sin(angle) * 4;
      const x2 = Math.cos(angle * 1.5) * 6, y2 = Math.sin(angle * 1.5) * 6;
      v.line(cx + x1, y + 4, cx + x2, y + 4, z + 12, wheelColor, "metal");
    }
    // Rim
    for (let x = cx - 7; x <= cx + 7; x++) {
      v.line(x, y + 4, cx - 6, z + 12, cx + 8, z + 12, wheelColor, "metal");
    }
  }
  
  defineWheel(0, 35);      // Rear drive wheel
  defineWheel(0, 36);      // Rear drive wheel
  
  // Front bogie wheels - smaller
  const frontWheelX = -2;
  function defineFrontWheel(x, y) {
    v.box(x, y - 1, -5, x + 2, y + 1, 5, "ironFrame", "metal");
    // More spokes on smaller wheels
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI * 2 * i) / 6;
      const x1 = Math.cos(angle) * 2.5, y1 = Math.sin(angle) * 2.5;
      const x2 = Math.cos(angle * 1.4) * 3.5, y2 = Math.sin(angle * 1.4) * 3.5;
      v.line(x + x1, y + 1, x + x2, y + 1, z + 13, colors.ironFrame, "metal");
      v.circle(x + x1, y + 1, 0.3, z + 13, colors.ironFrame, "metal");
    }
  }
  
  defineFrontWheel(frontWheelX - 1, 14);  // Front left
  defineFrontWheel(frontWheelX + 1, 14);  // Front right
  
  // Connecting rods - metal cross between wheels
  // Main drive rods
  v.line(0, 20, z + 1, 0, 25, z + 12, colors.metalSteel, "metal");
  v.line(0, 20, z + 1, 0, 25, z + 20, colors.metalSteel, "metal");
  
  // Front side rods
  for (let i = 0; i < 5; i++) {
    const rodZ = 14 + i;
    v.box(1, 18, rodZ, 3, 22, rodZ + 2, colors.metalSteel, "metal");
  }
  
  // Cowcatcher - angled front plate
  for (let z = -15; z > -30; z++) {
    const xOffset = z + 25;
    const yOffset = 2;
    const r = Math.abs(z + 25) / 3;
    const thickness = 1;
    for (let x = 0; x <= x1 + xOffset; x++) {
      const vx = x;
      const vy = yOffset + Math.sqrt(z + 25 - Math.max(Math.abs(x), 0));
      v.set(x + vx, y + vy, z + 12, colors.charcoal, "metal");
    }
  }
  
  // Buffer beam - front bumper
  v.box(0, -2, -40, 9, 0, 10, colors.metalSteel, "metal");
  
  // Main frame/chassis
  v.hollowBox(-10, 0, -30, 10, 25, 50, colors.ironFrame, "metal");
  v.line(0, 0, -32, 0, 25, -32, colors.canvasDark, "metal");
  v.line(0, 0, -32, 0, 25, 20, colors.canvasDark, "metal");
  
  // Boiler - cylindrical black/charcoal with brass bands
  const boilerRadius = 7;
  const boilerH = 15;
  function defineBoiler() {
    // Core boiler body
    v.hollowBox(0, 40, -4, boilerRadius, 40 + boilerH, 8, "#3a1a1a", "metal");
    // Brass bands - vertical stripes
    for (let band = 3; band < 10; band++) {
      v.hollowBox(0, 40 + band, -4, 6, 40 + band + 5, 8, colors.brassDark, "metal");
      v.hollowBox(0, 40 + band + 5, -4, 6, 40 + band + 8, 8, colors.brassDark, "metal");
    }
    // Base support
    v.box(-8, 34, -4, 8, 40 + 34, 10, colors.ironDark, "metal");
    // Top flange  
    v.box(0, 40 + 15, -4, 14, 50, 40 + 15 + 1, colors.ironDark, "metal");
  }
  defineBoiler();
  
  // Steam dome - on top of boiler
  function defineSteamDome() {
    const dx = 0;
    const dy = 40 + 15 + 1 + 1;
    const dz = -1;
    // Dome - spherical-ish top
    v.box(dx, dy, dz - 3, dx + 7, dy + 5, dz + 4, colors.metalSteel, "metal");
    // Dome crown - elevated center
    for (let d = 0; d < 3; d++) {
      const r = 3 - d;
      for (let x = dx - 4 - r; x <= dx + 4 + r; x++) {
        for (let y = dy - 3 - r; y <= dy + 3 + r; y++) {
          if (Math.abs(y - dy) <= r && Math.abs(x - dx) <= r) {
            v.set(x, y, dz + d, colors.brassDark, "metal");
          }
        }
      }
    }
  }
  defineSteamDome();
  
  // Headlamp - emissive warm light
  function defineHeadlamp() {
    const lensX = 2;
    const baseX = -2;
    v.hollowBox(baseX - 1, 50, -5, 4, 54, -3, colors.orange, "emissive");
    v.box(0, 49, -4, 3, 54, 8, colors.orange, "emissive");
  }
  defineHeadlamp();
  
  // Smokestack - flared
  const stackCX = 4;
  const stackH = 12;
  function defineSmokestack() {
    // Main stack
    const startY = 44;
    for (let z = -1; z > -12; z++) {
      const radius = stackCX + 4 - Math.abs(z) * 0.3;
      const r = Math.max(2, radius);
      for (let x = stackCX - 1 - Math.floor(radius), x2 = stackCX + Math.floor(radius); x <= x2; x++) {
        const y = startY + z;
        const width = x1 - x;
        if (width > 2) {
          v.box(x, y, z + 1, x2, y + 5, z + 1, colors.metalCopper, "metal");
        }
      }
    }
  }
  defineSmokestack();
  
  // Steam plume - billowing from stack
  function defineSteamPlumes() {
    const plumeOriginX = 4;
    const plumeOriginY = 54;
    for (let plume = 0; plume < 3; plume++) {
      const xDir = (Math.random() - 0.5) * 3;
      const yDir = (Math.random() * 8) - 4 + plume * 2;
      const startZ = -2 - plume * 2;
      const endZ = 50 + plume * 3;
      const startX = plumeOriginX;
      const startY = plumeOriginY - plume * 2;
      const endX = xDir * 5;
      const endY = startY + yDir + plume * 4;
      for (let z = startZ; z < endZ; z++) {
        const r = Math.abs(z - startZ) / Math.abs(startZ - endZ) * 4 + (Math.random() - 0.2) * 2;
        for (let x = startX - r; x <= startX + r; x++) {
          if (x <= -4 || x > 4 || z <= startZ) continue;
          if ((z - startZ) > 10) continue;
          for (let y = -r; y <= r; y++) {
            const dist = Math.sqrt(x * x + y * y);
            if (dist <= r) {
              const colorIntensity = (Math.random() - 0.15) * 40;
              const bgColor = Math.floor(Math.min(255, (Math.random() * 100 + Math.abs(z - endZ))));
              const r1 = 200; const g1 = 210; const b1 = 230;
              const colorHex = "#" + (g1 + bg) + (Math.abs(z - endZ) + 20) + (b1 - Math.abs(z - endZ));
              v.set(x, plumeOriginY + Math.abs(z - startZ) * 2, z, colorHex, "emissive");
            }
          }
        }
      }
      // Drift upward
      v.hollowBox(plumeOriginX - 1, plumeOriginY + 5, -10, plumeOriginX + 2, plumeOriginY + 15, 5, "#dddddd", "matte");
    }
  }
  defineSteamPlumes();
  
  // Cabs - enclosed with glass windows
  function defineCab() {
    const cabW = 8;
    const cabH = 7;
    const cabD = 6;
    const cabY = 55;
    
    // Main cabin body - dark red
    v.box(0, cabY, -32, cabW / 2, cabY + cabH, -32, cabW, cabH / 2, cabW + 0.5, 0, cabY + cabH, 32, cabW / 2, cabD, 2, 2, cabD + 1, 2, 0, cabY + 5, 32, "canvas", "matte");
    
    // Window frames
    v.box(-4, cabY + 1, -32, 4, cabY + cabH - 2, -32 + 4, 1, 0, 0, cabY + 5, 32, "canvasDark", "glass");
    v.line(-4, cabY + 5, -32, 4, cabY, -32, colors.metalSteel, "metal");
    v.line(-4, cabY + 1, -32, -4, cabY, -32, colors.metalSteel, "metal");
    v.line(4, cabY + 1, -32, 4, cabY, 32, colors.metalSteel, "metal");
    v.line(0, cabY, -32, 0, cabY + 5, 32, colors.metalSteel, "metal");
    
    // Glass panes - semi-transparent
    for (let z = -30; z <= -26; z += 2) {
      v.hollowBox(-3, cabY + 2, z, 3, cabY + 4, z + 1, 0, 0, "canvas", "glass");
    }
    // Roof - arched
    const archTop = cabY + cabH + 2;
    for (let z = -32; z < -26; z++) {
      const roofX1 = cabW / 2;
      const roofX2 = -cabW / 2;
      const roofZ1 = z - 1;
      const roofZ2 = z + 2;
      const archHeight = cabH + 1;
      v.hollowBox(0, archTop - 1, -34, 5, archHeight, -32, colors.canvas, "matte");
    }
    // Engineer's stand
    v.line(2, cabY + 3, -30, 2, cabY - 5, -30, "canvas", "matte");
  }
  defineCab();
  
  // Coal tender - open car with coal heaped inside
  function defineTender() {
    const tenderL = 14;
    const tenderH = 6;
    const tenderD = 5;
    const tenderY = 50;
    
    // Main tender body - canvas/red
    v.hollowBox(-tenderL/2, tenderY, -22, tenderL, tenderY + tenderH, tenderL + 1, "canvas", "matte");
    // Reinforcing strips - horizontal
    for (let x = -tenderL/2 - 1; x < tenderL/2 + 1; x++) {
      v.line(x, tenderY + 0, -40, x, tenderY + tenderH - 1, -40, colors.canvas, "matte");
    }
    // Top rim
    v.hollowBox(-tenderL/2, tenderY + tenderH - 1, -22, -tenderL/2 + 1, tenderY + tenderH, -22, "canvas", "matte");
    // Coal - dark textured material, heaped up
    const coalColor = colors.coalBlack;
    for (let z = -22; z < -18; z++) {
      for (let x = -4; x <= 4; x++) {
        const heightBase = z + 4;
        const variance = Math.random() * 1.5;
        const height = Math.floor(heightBase + variance - 0.5);
        for (let y = tenderY; y < tenderY + height; y++) {
          const r = height - y + 1;
          if (Math.abs(x) <= r) {
            v.set(x, y, z, colors.coalBlack, "metal");
          }
        }
      }
    }
    // Overhanging side panels - canvas
    for (let z = -22; z < -18; z++) {
      v.box(-5, tenderY, z, -2, tenderY + 4, z + 1, "coalBlack", "matte");
      v.box(2, tenderY, z, 5, tenderY + 4, z + 1, "coalBlack", "matte");
    }
    // Lintel beams
    for (let z = -22; z < -18; z++) {
      v.line(-0, -10, z, -2, -10, z + 1, colors.ironFrame, "metal");
    }
  }
  defineTender();
  
  // Final touches - small details
  // Steam vents on sides of boiler
  for (let vent = -4; vent <= -1; vent++) {
    v.box(vent, 44, -4, vent + 1, 45, -4 + 2, colors.metalCopper, "metal");
  }
  // Safety valve
  v.line(0, 40 + 3, -4, 0, 40 + 6, -4, colors.metalCopper, "metal");
  // Brake valve
  v.stack(0, 40 + 10, -4, 8, 43, -4 + 2, colors.metalSteel, "metal");
  v.line(0, 43, 50, 0, 43, -32, colors.metalSteel, "metal");
  v.line(0, 43, 50, 6, 48, -32, 6, 48, colors.metalSteel, "metal");
  v.line(0, 43, 50, -6, 48, -32, 0, -6, colors.metalSteel, "metal");
  
  // Engine details - running rods connecting to driving wheels
  for (let z = 5; z < 12; z++) {
    const rodY = 35;
    const rodZ = 4;
    v.hollowBox(0, rodY, rodZ, 0, rodY + 3, rodZ + 1, colors.metalSteel, "metal");
  }
  
  // Connect wheels to carriages
  for (let z = 32; z < 30; z++) {
    v.line(0, 20, z, 0, 22, z, colors.ironDark, "metal");
  }
  
  // Final polish - weathered texture on main structure
  for (let x = -12; x <= 12; x++) {
    for (let y = 40; y <= 50; y++) {
      for (let z = -30; z < 20; z++) {
        if (Math.random() - 0.5 < 0) {
          v.set(x, y, z, colors.ironDark, "metal");
        }
      }
    }
  }
}
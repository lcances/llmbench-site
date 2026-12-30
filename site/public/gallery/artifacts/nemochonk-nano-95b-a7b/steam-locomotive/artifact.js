function build(v) {
  const iron = "#20262a";
  const boiler = "#252b30";
  const steel = "#aeb5b8";
  const brass = "#c39a3b";
  const red = "#a92f2b";
  const cabColor = "#26332f";
  const roofColor = "#1d2428";
  const glass = "#9fc5d8";

  function diskZ(z, r, color, mat) {
    for (let x = -r; x <= r; x++) {
      for (let y = 25 - r; y <= 25 + r; y++) {
        if (x * x + (y - 25) * (y - 25) <= r * r) {
          v.set(x, y, z, color, mat);
        }
      }
    }
  }

  function ringZ(z0, z1, rInner, rOuter, color, mat) {
    for (let z = z0; z <= z1; z++) {
      for (let x = -rOuter; x <= rOuter; x++) {
        for (let y = 25 - rOuter; y <= 25 + rOuter; y++) {
          const d = x * x + (y - 25) * (y - 25);
          if (d <= rOuter * rOuter && d >= rInner * rInner) {
            v.set(x, y, z, color, mat);
          }
        }
      }
    }
  }

  function ringY(cx, y, cz, rInner, rOuter, color, mat) {
    for (let x = cx - rOuter; x <= cx + rOuter; x++) {
      for (let z = cz - rOuter; z <= cz + rOuter; z++) {
        const d = (x - cx) * (x - cx) + (z - cz) * (z - cz);
        if (d <= rOuter * rOuter && d >= rInner * rInner) {
          v.set(x, y, z, color, mat);
        }
      }
    }
  }

  function wheel(cx, cy, cz, r, redWheel) {
    for (let x = cx - 1; x <= cx + 1; x++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dz = -r; dz <= r; dz++) {
          const d = Math.sqrt(dy * dy + dz * dz);
          if (d > r + 0.25) continue;

          let color;
          let mat = "matte";

          if (d >= r - 0.9) {
            color = redWheel ? "#3b3f42" : "#4b5155";
            mat = "metal";
          } else if (redWheel && d >= r - 2) {
            color = "#a92f2b";
          } else if (d <= 1.8) {
            color = redWheel ? "#c23a32" : "#697176";
            mat = redWheel ? "matte" : "metal";
          } else {
            const a = Math.atan2(dz, dy);
            let spoke = false;
            for (let k = 0; k < 8; k++) {
              const sa = k * Math.PI / 4;
              const da = Math.abs(Math.atan2(Math.sin(a - sa), Math.cos(a - sa)));
              if (da < 0.18) {
                spoke = true;
                break;
              }
            }
            if (!spoke) continue;
            color = redWheel ? "#bd342e" : "#596168";
            mat = redWheel ? "matte" : "metal";
          }
          v.set(x, cy + dy, cz + dz, color, mat);
        }
      }
    }

    for (let x = cx - 1; x <= cx + 1; x++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          if (dy * dy + dz * dz <= 2) {
            v.set(x, cy + dy, cz + dz, "#d0a34a", "metal");
          }
        }
      }
    }
  }

  function puff(cx, cy, cz, r) {
    for (let x = cx - r; x <= cx + r; x++) {
      for (let y = cy - r; y <= cy + r; y++) {
        for (let z = cz - r; z <= cz + r; z++) {
          const d = Math.sqrt(
            (x - cx) * (x - cx) +
            (y - cy) * (y - cy) +
            (z - cz) * (z - cz)
          );
          if (d > r) continue;
          if (d > r - 1 && Math.random() < 0.22) continue;

          const t = Math.random();
          const color = t < 0.55 ? "#f5f4ee" : t < 0.85 ? "#dde1e3" : "#c2c9ce";
          v.set(x, y, z, color, "matte");
        }
      }
    }
  }

  // Gravel ballast, wooden sleepers, and steel rails.
  for (let x = -20; x <= 20; x++) {
    for (let z = -64; z <= 64; z++) {
      const t = Math.random();
      const color = t < 0.25 ? "#4b4b49" : t < 0.55 ? "#626160" : t < 0.8 ? "#777471" : "#8a8580";
      v.set(x, 0, z, color, "matte");
    }
  }
  v.box(-20, -1, -64, 20, -1, 64, "#494847", "matte");

  for (let z = -63; z <= 63; z += 6) {
    v.box(-13, 1, z, 13, 1, z + 1, "#5b3b27", "matte");
    for (let x = -12; x <= 12; x += 4) {
      v.set(x, 1, z, "#3d2a1e", "matte");
    }
  }

  for (const x of [-8, 8]) {
    v.box(x, 2, -64, x, 2, 64, "#4d5357", "metal");
    v.box(x, 3, -64, x, 3, 64, "#b5b9b8", "metal");
  }

  for (let i = 0; i < 160; i++) {
    const left = Math.random() < 0.5;
    const x = left ? -20 + Math.floor(Math.random() * 7) : 14 + Math.floor(Math.random() * 7);
    const z = Math.floor(Math.random() * 129) - 64;
    v.set(x, 1, z, Math.random() < 0.5 ? "#8a8580" : "#5b5a58", "matte");
  }

  // Dark iron chassis, buffer beam, couplers, and angled cowcatcher.
  v.box(-10, 9, -30, -9, 12, 46, iron, "metal");
  v.box(9, 9, -30, 10, 12, 46, iron, "metal");
  for (const z of [-28, -8, 22, 45]) {
    v.box(-10, 9, z, 10, 12, z, iron, "metal");
  }

  v.box(-12, 8, 46, 12, 13, 47, "#5b2727", "metal");
  v.line(-11, 9, 48, 11, 9, 48, iron, "metal");

  for (let i = 0; i <= 10; i++) {
    const x = -11 + i * 2;
    v.line(x, 10, 49, Math.round(x * 0.65), 2, 57, iron, "metal");
  }
  v.line(-11, 8, 51, 11, 8, 51, iron, "metal");
  v.line(-9, 5, 54, 9, 5, 54, iron, "metal");
  v.line(-7, 3, 57, 7, 3, 57, iron, "metal");
  v.line(0, 5, 57, 0, 5, 60, iron, "metal");
  v.box(-2, 4, 59, 2, 6, 60, iron, "metal");

  v.line(0, 9, -32, 0, 9, -28, iron, "metal");
  v.box(-2, 8, -33, 2, 10, -31, iron, "metal");
  v.line(0, 8, -56, 0, 8, -59, iron, "metal");
  v.box(-2, 7, -59, 2, 9, -58, iron, "metal");

  // Axles and spoked wheels on both sides.
  const drivers = [22, 6, -8];
  const bogies = [32, 41];
  const tenderWheels = [-49, -37];

  for (const z of drivers) {
    v.line(-9, 10, z, 9, 10, z, "#41474b", "metal");
    wheel(-8, 10, z, 7, true);
    wheel(8, 10, z, 7, true);
  }
  for (const z of bogies) {
    v.line(-9, 7, z, 9, 7, z, "#41474b", "metal");
    wheel(-8, 7, z, 4, false);
    wheel(8, 7, z, 4, false);
  }
  for (const z of tenderWheels) {
    v.line(-9, 8, z, 9, 8, z, "#41474b", "metal");
    wheel(-8, 8, z, 5, false);
    wheel(8, 8, z, 5, false);
  }

  // Running boards along the boiler.
  v.box(-12, 13, -6, -10, 14, 40, iron, "metal");
  v.box(10, 13, -6, 12, 14, 40, iron, "metal");
  v.line(-12, 14, -6, -12, 14, 40, brass, "metal");
  v.line(12, 14, -6, 12, 14, 40, brass, "metal");

  // Cylindrical charcoal boiler with brass bands and rivets.
  ringZ(-7, 39, 7, 9, boiler, "metal");
  diskZ(-7, 9, boiler, "metal");
  diskZ(40, 9, boiler, "metal");
  ringZ(41, 41, 8, 9, brass, "metal");
  diskZ(41, 5, "#151a1d", "metal");

  for (const z of [34, 18, 2]) {
    ringZ(z, z + 1, 8, 10, brass, "metal");
    for (let k = 0; k < 16; k++) {
      const a = k * Math.PI / 8;
      const x = Math.round(10 * Math.cos(a));
      const y = 25 + Math.round(10 * Math.sin(a));
      v.set(x, y, z, "#e0b94f", "metal");
    }
  }

  for (const s of [-1, 1]) {
    v.line(s * 10, 28, -5, s * 10, 28, 37, brass, "metal");
    for (let z = -4; z <= 36; z += 8) {
      v.line(s * 9, 28, z, s * 10, 28, z, brass, "metal");
    }
  }

  // Steam dome, whistle, and flared smokestack.
  v.cylinder(0, 33, 16, 5, 8, boiler, "metal");
  v.sphere(0, 41, 16, 5, boiler, "metal");
  v.cylinder(0, 33, 16, 6, 2, brass, "metal");
  v.cylinder(0, 38, 16, 6, 2, brass, "metal");

  v.cylinder(5, 32, -2, 1, 10, brass, "metal");
  v.cylinder(5, 41, -2, 2, 2, brass, "metal");

  v.cylinder(0, 33, 31, 5, 3, iron, "metal");
  v.cylinder(0, 36, 31, 4, 11, boiler, "metal");
  v.cylinder(0, 36, 31, 5, 2, brass, "metal");
  v.cylinder(0, 47, 31, 5, 3, boiler, "metal");
  v.cylinder(0, 50, 31, 6, 3, boiler, "metal");
  v.cylinder(0, 47, 31, 6, 1, brass, "metal");
  ringY(0, 53, 31, 4, 7, iron, "metal");
  ringY(0, 53, 31, 6, 7, brass, "metal");

  for (let x = -3; x <= 3; x++) {
    for (let z = 28; z <= 34; z++) {
      if (x * x + (z - 31) * (z - 31) < 16) {
        v.clear(x, 51, z);
        v.clear(x, 52, z);
      }
    }
  }

  // Warm emissive front headlamp.
  v.box(-5, 25, 42, 5, 34, 46, iron, "metal");
  v.box(-4, 26, 47, 4, 33, 47, brass, "metal");
  v.box(-3, 27, 48, 3, 32, 48, "#ffd27a", "emissive");
  v.box(-2, 28, 49, 2, 31, 49, "#fff0a6", "emissive");
  v.box(-4, 26, 48, -4, 33, 48, brass, "metal");
  v.box(4, 26, 48, 4, 33, 48, brass, "metal");
  v.box(-4, 26, 48, 4, 26, 48, brass, "metal");
  v.box(-4, 33, 48, 4, 33, 48, brass, "metal");
  v.line(0, 34, 40, 0, 34, 42, brass, "metal");

  // Enclosed engineer's cab.
  v.hollowBox(-12, 11, -28, 12, 37, -8, cabColor, "metal");

  const sideWindows = [[-24, -18], [-15, -10]];
  for (const side of [-12, 12]) {
    for (const [z0, z1] of sideWindows) {
      v.box(side, 20, z0, side, 30, z1, glass, "glass");
      const zm = Math.floor((z0 + z1) / 2);
      v.box(side, 20, zm, side, 30, zm, cabColor, "metal");
      v.box(side, 25, z0, side, 25, z1, cabColor, "metal");
      v.box(side, 19, z0 - 1, side, 19, z1 + 1, brass, "metal");
      v.box(side, 31, z0 - 1, side, 31, z1 + 1, brass, "metal");
      v.box(side, 19, z0 - 1, side, 31, z0 - 1, brass, "metal");
      v.box(side, 19, z1 + 1, side, 31, z1 + 1, brass, "metal");
    }
    v.box(side, 13, -27, side, 15, -9, "#8f2d28", "metal");
    v.box(side, 16, -27, side, 16, -9, brass, "metal");
  }

  for (const [x0, x1] of [[-9, -3], [3, 9]]) {
    v.box(x0, 22, -28, x1, 31, -28, glass, "glass");
    v.box(x0, 21, -28, x1, 21, -28, brass, "metal");
    v.box(x0, 32, -28, x1, 32, -28, brass, "metal");
    v.box(x0 - 1, 21, -28, x0 - 1, 32, -28, brass, "metal");
    v.box(x1 + 1, 21, -28, x1 + 1, 32, -28, brass, "metal");
  }

  v.box(-2, 12, -28, 2, 30, -28, cabColor, "metal");
  v.box(-2, 12, -29, -2, 30, -29, brass, "metal");
  v.box(2, 12, -29, 2, 30, -29, brass, "metal");
  v.box(-2, 12, -29, 2, 12, -29, brass, "metal");
  v.box(-2, 30, -29, 2, 30, -29, brass, "metal");
  v.set(2, 21, -30, brass, "metal");

  for (const [x0, x1] of [[-10, -5], [5, 10]]) {
    v.box(x0, 23, -8, x1, 32, -8, glass, "glass");
    v.box(x0, 22, -8, x1, 22, -8, brass, "metal");
    v.box(x0, 33, -8, x1, 33, -8, brass, "metal");
  }

  v.box(-2, 22, -26, 2, 25, -25, "#ff6a2a", "emissive");

  // Solid arched cab roof with raised ribs.
  for (let z = -30; z <= -6; z++) {
    for (let x = -14; x <= 14; x++) {
      const arch = Math.round(5 * (1 - (x * x) / 196));
      const top = 38 + arch;
      for (let y = 37; y <= top; y++) {
        v.set(x, y, z, roofColor, "metal");
      }
      if (z === -29 || z === -22 || z === -15 || z === -8) {
        v.set(x, top, z, "#8a6a32", "metal");
        v.set(x, top + 1, z, brass, "metal");
      }
    }
  }

  // Open coal tender.
  const tenderColor = "#24302d";
  v.box(-12, 10, -56, 12, 11, -32, iron, "metal");
  v.box(-12, 12, -56, -11, 30, -32, tenderColor, "metal");
  v.box(11, 12, -56, 12, 30, -32, tenderColor, "metal");
  v.box(-12, 12, -56, 12, 30, -55, tenderColor, "metal");
  v.box(-12, 12, -33, 12, 30, -32, tenderColor, "metal");

  v.box(-13, 31, -57, 13, 31, -55, "#8f2d28", "metal");
  v.box(-13, 31, -33, 13, 31, -31, "#8f2d28", "metal");
  v.box(-13, 31, -56, -12, 31, -32, "#8f2d28", "metal");
  v.box(12, 31, -56, 13, 31, -32, "#8f2d28", "metal");

  for (const x of [-13, 13]) {
    for (const z of [-56, -32]) {
      v.box(x, 12, z, x, 31, z, brass, "metal");
    }
  }

  for (const side of [-13, 13]) {
    v.box(side, 18, -54, side, 20, -34, "#8f2d28", "metal");
    for (let z = -53; z <= -35; z += 6) {
      v.set(side, 14, z, brass, "metal");
      v.set(side, 28, z, brass, "metal");
    }
  }

  v.box(-4, 20, -57, 4, 25, -57, brass, "metal");
  v.box(-3, 21, -58, 3, 24, -58, tenderColor, "metal");
  v.box(-12, 8, -59, 12, 12, -58, "#5b2727", "metal");

  function coalHeight(x, z) {
    const nx = x / 12;
    const nz = (z + 44) / 12;
    return 27 + Math.round(
      7 * Math.max(0, 1 - nx * nx) +
      4 * Math.max(0, 1 - nz * nz)
    );
  }

  for (let x = -10; x <= 10; x++) {
    for (let z = -53; z <= -35; z++) {
      const h = coalHeight(x, z);
      for (let y = 21; y <= h; y++) {
        const t = Math.random();
        const color = t < 0.45 ? "#16181a" : t < 0.8 ? "#24272a" : t < 0.95 ? "#303236" : "#45464a";
        v.set(x, y, z, color, "matte");
      }
    }
  }

  for (let i = 0; i < 55; i++) {
    const x = Math.floor(Math.random() * 21) - 10;
    const z = Math.floor(Math.random() * 19) - 53;
    const y = coalHeight(x, z) + 1 + Math.floor(Math.random() * 2);
    const color = Math.random() < 0.7 ? "#202226" : "#3b3d41";
    v.set(x, y, z, color, "matte");
    if (x < 10 && Math.random() < 0.5) {
      v.set(x + 1, y, z, "#17191b", "matte");
    }
  }

  // Metal side rods and crank pins on both sides.
  for (const s of [-1, 1]) {
    const x = s * 11;

    v.box(x, 7, -10, x, 8, 24, steel, "metal");
    for (const z of drivers) {
      v.line(s * 9, 8, z, x, 8, z, brass, "metal");
      v.set(x, 8, z, "#e0b94f", "metal");
    }

    v.box(x, 5, 30, x, 6, 43, steel, "metal");
    for (const z of bogies) {
      v.line(s * 9, 6, z, x, 6, z, brass, "metal");
    }

    v.box(x, 5, -51, x, 6, -35, steel, "metal");
    for (const z of tenderWheels) {
      v.line(s * 9, 6, z, x, 6, z, brass, "metal");
    }
  }

  // Billowing steam drifting backward (-z) and upward.
  puff(0, 57, 28, 5);
  puff(2, 63, 24, 6);
  puff(-2, 70, 18, 7);
  puff(4, 78, 11, 8);
  puff(-3, 86, 3, 9);
  puff(5, 94, -6, 10);
  puff(0, 103, -16, 11);
  puff(4, 111, -28, 10);

  puff(-8, 66, 27, 3);
  puff(9, 74, 16, 4);
  puff(-9, 91, -2, 4);
  puff(10, 105, -18, 5);
}
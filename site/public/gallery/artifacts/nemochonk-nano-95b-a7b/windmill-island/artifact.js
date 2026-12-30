function build(v) {
  const TAU = Math.PI * 2;
  const grassColors = ["#4d873b", "#5f9e43", "#76b84e", "#67a745"];
  const dirtColors = ["#8a5a35", "#795031", "#96643b", "#6f4a30"];
  const rockColors = ["#625f59", "#77736a", "#89847a", "#555b5b", "#918778"];
  const cobbleColors = ["#8d887b", "#a39a87", "#6f6b63", "#b0a58f"];
  const woodColors = ["#513526", "#5a3b28", "#6b4630"];
  const waterColors = ["#2f8fc9", "#4aa9df", "#69c4e8", "#3c9ed4"];
  const shingleColors = ["#6b352b", "#874634", "#9b5138", "#54302a"];

  function hash(x, y, z) {
    const n = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
    return n - Math.floor(n);
  }

  function pick(colors, x, y, z) {
    return colors[Math.floor(hash(x, y, z) * colors.length)];
  }

  function linePts(a, b, color, mat = "matte") {
    v.line(a[0], a[1], a[2], b[0], b[1], b[2], color, mat);
  }

  function islandRadius(a) {
    return 38 + 3 * Math.sin(3 * a + 0.4) +
      2 * Math.sin(7 * a - 0.8) + 1.3 * Math.cos(11 * a + 1.2);
  }

  function groundY(x, z) {
    let y = 0;
    if (z < -15) y = 1;
    if (z < -29) y = 2;
    if (x < -21 && z < 12) y = Math.max(y, 1);
    if (x > 22 && z < -8) y = Math.max(y, 1);
    if (x < -25 && z > 15) y = Math.max(y, 1);
    if (Math.hypot(x + 7, z + 7) < 12) y = 2;
    return y;
  }

  function profileBottom(x, z) {
    const d = Math.hypot(x, z);
    const r = islandRadius(Math.atan2(z, x));
    const q = Math.max(0, 1 - d / r);
    let b = -Math.floor(2 + 18 * Math.pow(q, 0.72));
    const h = hash(x, 0, z);
    if (h > 0.84) b -= 1;
    else if (h < 0.12) b += 1;
    return Math.max(-22, b);
  }

  function insideIsland(x, z, margin = 0) {
    return Math.hypot(x, z) <= islandRadius(Math.atan2(z, x)) - margin;
  }

  // Irregular floating island with grassy terraces and a tapering rock core.
  for (let x = -48; x <= 48; x++) {
    for (let z = -48; z <= 48; z++) {
      const d = Math.hypot(x, z);
      const r = islandRadius(Math.atan2(z, x));
      if (d > r) continue;

      const top = groundY(x, z);
      const bottom = profileBottom(x, z);
      for (let y = bottom; y <= top; y++) {
        let color;
        if (y === top) {
          color = pick(grassColors, x, y, z);
        } else if (y >= top - 2) {
          color = pick(dirtColors, x, y, z);
        } else {
          const band = Math.sin(y * 1.35 + x * 0.09 + z * 0.13);
          if (band > 0.55) color = "#8a8277";
          else if (band < -0.55) color = "#505759";
          else color = pick(rockColors, x, y, z);
        }
        v.set(x, y, z, color);
      }
    }
  }

  // Stone retaining lips on the raised back terraces.
  for (let x = -30; x <= 18; x++) {
    for (const z of [-15, -29]) {
      const back = groundY(x, z - 1);
      const front = groundY(x, z + 1);
      if (back > front) {
        for (let y = front + 1; y <= back; y++) {
          if (hash(x, y, z) > 0.2) {
            v.set(x, y, z, pick(rockColors, x, y, z));
          }
        }
      }
    }
  }

  // Extra broken rock masses give the underside a craggy silhouette.
  v.sphere(-7, -14, 4, 4, "#5d5e59");
  v.sphere(-10, -13, 4, 2, "#77736a");
  v.sphere(9, -12, -4, 3, "#6c675e");
  v.sphere(2, -18, 0, 3, "#50565a");
  v.sphere(14, -8, 8, 2, "#7b756b");

  // Trailing roots beneath the island.
  for (let i = 0; i < 22; i++) {
    const a = i * TAU / 22 + 0.13;
    const r = islandRadius(a);
    const d0 = r * (0.55 + 0.25 * hash(i, 4, 5));
    const x0 = Math.round(Math.cos(a) * d0);
    const z0 = Math.round(Math.sin(a) * d0);
    const y0 = profileBottom(x0, z0) - 1;
    const d1 = Math.min(r + 2, d0 + 4 + hash(i, 6, 7) * 5);
    const x1 = Math.round(Math.cos(a) * d1);
    const z1 = Math.round(Math.sin(a) * d1);
    const y1 = Math.max(-29, y0 - 5 - Math.floor(hash(i, 8, 9) * 6));
    linePts([x0, y0, z0], [x1, y1, z1], "#5a3b28");

    const mx = Math.round((x0 + x1) / 2);
    const my = Math.round((y0 + y1) / 2);
    const mz = Math.round((z0 + z1) / 2);
    linePts(
      [mx, my, mz],
      [
        Math.round(x1 + Math.cos(a + 0.5) * 2),
        Math.max(-30, my - 3),
        Math.round(z1 + Math.sin(a + 0.5) * 2)
      ],
      "#6a4930"
    );
  }

  // Hanging green vines around the cliff edge.
  for (let i = 0; i < 32; i++) {
    const a = i * TAU / 32 + 0.04;
    if (Math.abs(a - Math.PI / 4) < 0.22) continue;
    const r = islandRadius(a);
    const x = Math.round(Math.cos(a) * (r - 0.2));
    const z = Math.round(Math.sin(a) * (r - 0.2));
    const top = groundY(x, z);
    const len = 4 + Math.floor(hash(i, 8, 9) * 8);
    for (let j = 0; j <= len; j++) {
      const xx = x + Math.round(Math.sin(j * 0.9 + i) * (j > 2 ? 1 : 0));
      const zz = z + Math.round(Math.cos(j * 0.7 + i) * 0.5);
      v.set(xx, top - j, zz, j % 3 === 0 ? "#4d8b3c" : "#2f6f38");
      if (j % 3 === 1) v.set(xx + 1, top - j, zz, "#79ad45");
    }
  }

  // Grass tufts and tiny flowers.
  for (let i = 0; i < 240; i++) {
    const x = Math.floor(hash(i, 11, 13) * 84) - 42;
    const z = Math.floor(hash(i, 12, 14) * 84) - 42;
    if (!insideIsland(x, z, 2)) continue;
    if (Math.hypot(x + 7, z + 7) < 13) continue;
    if (Math.hypot(x - 15, z - 14) < 8) continue;
    if (z >= 3 && z <= 32) {
      const pathX = Math.round(-7 + 3 * Math.sin((z - 3) * 0.22));
      if (Math.abs(x - pathX) < 3) continue;
    }
    const y = groundY(x, z) + 1;
    v.set(x, y, z, "#3f7f3a");
    if (hash(i, 14, 15) > 0.45) v.set(x + 1, y, z, "#6aa744");
    if (hash(i, 16, 17) > 0.72) v.set(x, y + 1, z, "#83bd52");
  }

  const flowerColors = ["#e85d75", "#f2c14e", "#f5e6c8", "#b68cdf"];
  for (let i = 0; i < 55; i++) {
    const x = Math.floor(hash(i, 31, 32) * 80) - 40;
    const z = Math.floor(hash(i, 33, 34) * 80) - 40;
    if (!insideIsland(x, z, 3)) continue;
    if (Math.hypot(x + 7, z + 7) < 13) continue;
    if (Math.hypot(x - 15, z - 14) < 8) continue;
    const y = groundY(x, z) + 1;
    v.set(x, y, z, "#3f7f3a");
    v.set(x, y + 1, z, flowerColors[i % flowerColors.length]);
  }

  function makeTree(x, z, s) {
    const base = groundY(x, z) + 1;
    const trunkH = Math.round(13 * s);
    v.box(x - 1, base, z - 1, x + 1, base + trunkH, z + 1, "#65432d");
    linePts([x - 1, base, z], [x - 4, base - 1, z + 2], "#5a3b28");
    linePts([x + 1, base, z], [x + 4, base - 1, z - 2], "#5a3b28");
    linePts(
      [x, base + trunkH - 3, z],
      [x - Math.round(5 * s), base + trunkH + 2, z + 1],
      "#65432d"
    );
    linePts(
      [x, base + trunkH - 4, z],
      [x + Math.round(5 * s), base + trunkH + 1, z - 1],
      "#65432d"
    );

    const cy = base + Math.round(16 * s);
    const r = Math.round(6 * s);
    const r1 = Math.round(5 * s);
    v.sphere(x, cy, z, r, "#3f7d38");
    v.sphere(x - Math.round(4 * s), cy - Math.round(2 * s), z + 1, r1, "#568f3e");
    v.sphere(x + Math.round(4 * s), cy - Math.round(s), z - 1, r1, "#6aa744");
    v.sphere(x + 1, cy + Math.round(3 * s), z - 2, Math.max(3, r1 - 1), "#79ad45");
    v.sphere(x - 1, cy + 1, z + Math.round(4 * s), Math.max(3, r1 - 2), "#4c8b3b");

    const rr = (r + 2) * (r + 2);
    for (let dx = -r - 2; dx <= r + 2; dx++) {
      for (let dy = -r; dy <= r + 2; dy++) {
        for (let dz = -r - 2; dz <= r + 2; dz++) {
          if (dx * dx + dy * dy + dz * dz <= rr &&
              hash(x + dx, cy + dy, z + dz) > 0.93) {
            v.set(
              x + dx, cy + dy, z + dz,
              hash(x + dx, cy + dy + 1, z + dz) > 0.5 ? "#79ad45" : "#2f6f38"
            );
          }
        }
      }
    }
  }

  makeTree(20, -10, 1.15);
  makeTree(-27, 13, 0.75);

  function shrub(x, z, r) {
    const y = groundY(x, z) + 1;
    v.set(x, y, z, "#5a3b28");
    v.sphere(x, y + r, z, r, "#3f7f3a");
    v.sphere(x - 1, y + r + 1, z + 1, Math.max(2, r - 1), "#65a344");
  }

  function rock(x, z, r) {
    const y = groundY(x, z);
    v.sphere(x, y + r - 1, z, r, "#77736a");
    v.sphere(x - 1, y + r, z + 1, Math.max(1, r - 1), "#8b8578");
    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        if (hash(x + dx, y + 2 * r, z + dz) > 0.76) {
          v.set(x + dx, y + 2 * r - 1, z + dz, "#5d9142");
        }
      }
    }
  }

  shrub(-20, 17, 3);
  shrub(7, -24, 3);
  shrub(29, -8, 3);
  shrub(-29, -12, 3);
  shrub(5, 25, 2);
  rock(-27, 25, 3);
  rock(9, 28, 2);
  rock(30, 3, 3);
  rock(-16, -26, 2);

  // Windmill foundation and tapering stone-and-timber tower.
  const wx = -7;
  const wz = -7;
  function towerRadius(y) {
    return 9 - (y - 4) * 0.105;
  }

  v.cylinder(wx, 0, wz, 11, 4, "#777168");
  v.cylinder(wx, 3, wz, 10, 1, "#948a79");

  for (let y = 4; y <= 32; y++) {
    const r = towerRadius(y);
    for (let dx = -10; dx <= 10; dx++) {
      for (let dz = -10; dz <= 10; dz++) {
        const d = Math.hypot(dx, dz);
        if (d > r || d < r - 1.35) continue;
        const a = Math.atan2(dz, dx);
        const timber =
          y === 4 || y === 5 || y === 11 || y === 12 ||
          y === 20 || y === 21 || y === 28 || y === 29 ||
          Math.abs(Math.cos(a * 4)) > 0.985;
        const color = timber
          ? pick(woodColors, wx + dx, y, wz + dz)
          : pick(rockColors, wx + dx, y, wz + dz);
        v.set(wx + dx, y, wz + dz, color);
      }
    }
  }

  // Arched, warmly glowing front doorway.
  function doorInside(dx, y) {
    if (y >= 4 && y <= 10) return Math.abs(dx) <= 2;
    if (y === 11) return Math.abs(dx) <= 1;
    if (y === 12) return dx === 0;
    return false;
  }

  function doorFrame(dx, y) {
    if (y === 3) return Math.abs(dx) <= 3;
    if (y >= 4 && y <= 11 && Math.abs(dx) === 3) return true;
    if (y === 12 && Math.abs(dx) >= 1 && Math.abs(dx) <= 2) return true;
    if (y === 13 && Math.abs(dx) <= 1) return true;
    return false;
  }

  for (let y = 3; y <= 13; y++) {
    const r = towerRadius(Math.max(4, y));
    for (let dx = -4; dx <= 4; dx++) {
      const inside = doorInside(dx, y);
      if (!inside && !doorFrame(dx, y)) continue;
      const zf = Math.round(wz + Math.sqrt(Math.max(0, r * r - dx * dx)));
      v.clear(wx + dx, y, zf);
      v.clear(wx + dx, y, zf - 1);
      if (inside) {
        const color = hash(dx, y, 4) > 0.5 ? "#ffb347" : "#ffd37a";
        v.set(wx + dx, y, zf, color, "emissive");
        v.set(wx + dx, y, zf - 1, color, "emissive");
      } else {
        v.set(wx + dx, y, zf, "#513526");
      }
    }
  }

  const handleR = towerRadius(7);
  const handleZ = Math.round(wz + Math.sqrt(handleR * handleR - 1));
  v.set(wx + 1, 7, handleZ + 1, "#d6a84e", "metal");

  // Arched emissive windows on all four sides.
  function addWindow(nx, nz, baseY) {
    const tx = nz;
    const tz = -nx;
    const r = towerRadius(baseY + 2);
    const cx = Math.round(wx + nx * (r - 0.2));
    const cz = Math.round(wz + nz * (r - 0.2));

    function inside(u, h) {
      if (h >= 0 && h <= 2) return Math.abs(u) <= 2;
      if (h === 3 || h === 4) return Math.abs(u) <= 1;
      if (h === 5) return u === 0;
      return false;
    }

    for (let h = -1; h <= 6; h++) {
      for (let u = -3; u <= 3; u++) {
        const x = Math.round(cx + tx * u);
        const z = Math.round(cz + tz * u);
        v.clear(x, baseY + h, z);
        v.clear(x - nx, baseY + h, z - nz);
      }
    }

    for (let h = -1; h <= 6; h++) {
      for (let u = -3; u <= 3; u++) {
        const inn = inside(u, h);
        let near = false;
        for (let dh = -1; dh <= 1; dh++) {
          for (let du = -1; du <= 1; du++) {
            if (inside(u + du, h + dh)) near = true;
          }
        }
        if (!inn && !near) continue;

        const x = Math.round(cx + tx * u);
        const z = Math.round(cz + tz * u);
        const y = baseY + h;
        if (!inn) {
          v.set(x, y, z, "#513526");
        } else if ((u === 0 && h >= 1 && h <= 3) ||
                   (h === 2 && Math.abs(u) <= 1)) {
          v.set(x, y, z, "#5a3b28");
        } else {
          v.set(
            x, y, z,
            hash(x, y, z) > 0.5 ? "#ffd166" : "#ffb347",
            "emissive"
          );
        }
      }
    }
  }

  addWindow(0, 1, 17);
  addWindow(0, -1, 14);
  addWindow(1, 0, 21);
  addWindow(-1, 0, 15);

  // Conical shingled roof and metal finial.
  v.cylinder(wx, 32, wz, 10, 1, "#4b3027");
  for (let y = 33; y <= 44; y++) {
    const r = Math.max(0.45, 9.5 * (1 - (y - 33) / 12));
    for (let dx = -10; dx <= 10; dx++) {
      for (let dz = -10; dz <= 10; dz++) {
        const d = Math.hypot(dx, dz);
        if (d <= r && d >= r - 1.45) {
          const idx = Math.abs(dx * 3 + dz * 5 + y * 2) % 4;
          v.set(wx + dx, y, wz + dz, shingleColors[idx]);
        }
      }
    }
  }
  v.line(wx, 45, wz, wx, 47, wz, "#3b3a38", "metal");
  v.set(wx, 47, wz, "#d6a84e", "metal");

  // Cobblestone path and ramp up to the doorway.
  for (let z = 3; z <= 32; z++) {
    const t = z - 3;
    const cx = Math.round(wx + 3 * Math.sin(t * 0.22));
    const gy = groundY(cx, z);
    const ramp = 4 - Math.floor(t * 0.32);
    const py = Math.max(gy + 1, ramp);

    if (py > gy + 1) {
      v.box(cx - 1, gy + 1, z, cx + 1, py - 1, z, "#6c6257");
    }

    for (let dx = -2; dx <= 2; dx++) {
      if (Math.abs(dx) === 2 && hash(cx + dx, py, z) < 0.45) continue;
      const x = cx + dx;
      v.set(x, py, z, pick(cobbleColors, x, py, z));
    }
  }

  function lantern(x, z) {
    const y = groundY(x, z) + 1;
    v.box(x, y, z, x, y + 3, z, "#4a3528");
    v.set(x, y + 4, z, "#ffc857", "emissive");
    v.set(x, y + 5, z, "#ffe29a", "emissive");
    v.set(x, y + 6, z, "#4a3528");
  }

  lantern(-13, 18);
  lantern(-1, 27);

  // Spring pool on the top.
  const poolX = 15;
  const poolZ = 14;
  for (let dx = -7; dx <= 7; dx++) {
    for (let dz = -7; dz <= 7; dz++) {
      const q = (dx * dx) / 36 + (dz * dz) / 25;
      const x = poolX + dx;
      const z = poolZ + dz;
      if (q <= 1) {
        for (let y = 0; y <= 3; y++) v.clear(x, y, z);
        v.set(x, 0, z, "#356b78", "glass");
        v.set(x, 1, z, pick(waterColors, x, 1, z), "glass");
        if (hash(x, 2, z) > 0.88) {
          v.set(x, 2, z, "#c4f0f5", "glass");
        }
      } else if (q < 1.45) {
        const gy = groundY(x, z);
        v.set(x, gy + 1, z, pick(rockColors, x, gy + 1, z));
        if (hash(x, gy + 2, z) > 0.65) {
          v.set(x, gy + 2, z, "#6aa744");
        }
      }
    }
  }

  // Stream running from the pool to the front-right cliff edge.
  const waterfallAngle = Math.PI / 4;
  const wr = islandRadius(waterfallAngle);
  const edgeX = Math.round(Math.cos(waterfallAngle) * (wr - 0.4));
  const edgeZ = Math.round(Math.sin(waterfallAngle) * (wr - 0.4));

  for (let z = poolZ; z <= edgeZ; z++) {
    const t = (z - poolZ) / Math.max(1, edgeZ - poolZ);
    const cx = Math.round(poolX + (edgeX - poolX) * t);
    for (let dx = -2; dx <= 2; dx++) {
      const x = cx + dx;
      for (let y = 0; y <= 3; y++) v.clear(x, y, z);
      v.set(x, 0, z, "#356b78", "glass");
      v.set(x, 1, z, pick(waterColors, x, 1, z), "glass");
      if (hash(x, 2, z) > 0.88) {
        v.set(x, 2, z, "#c4f0f5", "glass");
      }
    }
    for (const side of [-1, 1]) {
      const x = cx + side * 3;
      if (insideIsland(x, z)) {
        v.set(x, 1, z, side < 0 ? "#77736a" : "#6aa744");
        if (hash(x, 1, z) > 0.6) v.set(x, 2, z, "#8b8578");
      }
    }
  }

  const wnx = Math.cos(waterfallAngle);
  const wnz = Math.sin(waterfallAngle);
  const wtx = -wnz;
  const wtz = wnx;

  // White foam at the lip.
  for (let u = -4; u <= 4; u++) {
    const x = Math.round(edgeX + wnx + wtx * u);
    const z = Math.round(edgeZ + wnz + wtz * u);
    v.set(x, 2, z, "#eff9ff");
    v.set(x, 1, z, "#d9f4ff", "glass");
  }

  // Cascading glass-blue waterfall with pale vertical streaks.
  for (let y = 1; y >= -19; y--) {
    const fall = 1 - y;
    const out = 1 + Math.floor(fall * 0.1);
    const width = y < -14 ? 2 : 3 + (y % 5 === 0 ? 1 : 0);
    for (let u = -4; u <= 4; u++) {
      if (Math.abs(u) > width) continue;
      if (y < -14 && hash(u, y, 9) < 0.22) continue;

      const x = Math.round(edgeX + wnx * out + wtx * u);
      const z = Math.round(edgeZ + wnz * out + wtz * u);
      let color = hash(x, y, z) > 0.82
        ? "#b9edfa"
        : (hash(x, y, z) > 0.45 ? "#4aa9df" : "#2f8fc9");
      if ((u === -2 || u === 2) && hash(x, y, z) > 0.3) {
        color = "#d9f5ff";
      }
      v.set(x, y, z, color, "glass");

      if ((u + y) % 3 === 0) {
        const x2 = Math.round(edgeX + wnx * (out + 1) + wtx * u);
        const z2 = Math.round(edgeZ + wnz * (out + 1) + wtz * u);
        v.set(x2, y, z2, color, "glass");
      }
    }
  }

  // Broken splash and mist below the waterfall.
  for (let i = 0; i < 42; i++) {
    const u = Math.round((hash(i, 21, 22) - 0.5) * 10);
    const yy = -20 - Math.floor(hash(i, 23, 24) * 4);
    const out = 4 + Math.floor(hash(i, 25, 26) * 2);
    const x = Math.round(edgeX + wnx * out + wtx * u);
    const z = Math.round(edgeZ + wnz * out + wtz * u);
    const color = hash(i, 27, 28) > 0.45 ? "#eff9ff" : "#8bd8f2";
    const mat = hash(i, 29, 30) > 0.5 ? "glass" : "matte";
    v.set(x, yy, z, color, mat);
  }

  // Projecting rotating hub and axle on the front face.
  const hy = 28;
  const frontZ = Math.round(wz + towerRadius(hy));
  const hz = frontZ + 5;
  v.line(wx, hy, frontZ - 1, wx, hy, hz, "#3b3a38", "metal");
  v.box(wx - 2, hy - 2, hz - 1, wx + 2, hy + 2, hz + 1, "#41474a", "metal");
  v.box(wx - 1, hy - 1, hz + 1, wx + 1, hy + 1, hz + 2, "#b08a45", "metal");
  const sailZ = hz + 2;

  // Four angled lattice sails with pale canvas panels.
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + k * Math.PI / 2;
    const ux = Math.cos(a);
    const uy = Math.sin(a);
    const px = -uy;
    const py = ux;

    function pos(s, p, z) {
      return [
        Math.round(wx + ux * s + px * p),
        Math.round(hy + uy * s + py * p),
        z
      ];
    }

    for (let s = 6; s <= 20; s++) {
      for (let p = 1; p <= 6; p++) {
        if (s % 5 === 0 || p === 3) continue;
        const q = pos(s, p, sailZ);
        v.set(
          q[0], q[1], q[2],
          hash(q[0], q[1], q[2]) > 0.5 ? "#ead9b5" : "#f4e7c8"
        );
      }
    }

    const sparA = pos(1, 0, sailZ - 1);
    const sparB = pos(22, 0, sailZ - 1);
    linePts(sparA, sparB, "#4b3024");

    for (const zz of [sailZ - 1, sailZ]) {
      const A = pos(5, 0, zz);
      const B = pos(21, 0, zz);
      const C = pos(21, 7, zz);
      const D = pos(5, 7, zz);
      linePts(A, B, "#4b3024");
      linePts(D, C, "#4b3024");
      linePts(A, D, "#4b3024");
      linePts(B, C, "#4b3024");
      linePts(pos(5, 3, zz), pos(21, 3, zz), "#4b3024");

      for (const s of [10, 15, 20]) {
        linePts(pos(s, 0, zz), pos(s, 7, zz), "#4b3024");
      }
    }
  }
}
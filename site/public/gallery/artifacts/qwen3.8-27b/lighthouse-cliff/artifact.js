function build(v) {
  const rand = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[rand(a.length)];
  const line = (x0, y0, z0, x1, y1, z1, c, m) => v.line(x0, y0, z0, x1, y1, z1, c, m || "matte");

  const stoneC = ["#b1a68f", "#9d917b", "#877b67", "#716658"];
  const basaltC = ["#20242c", "#191d24", "#282e38"];
  const grassC = ["#629b47", "#75ad52", "#52843a", "#84bd5f"];
  const woodC = ["#7b5a3b", "#6c4f33", "#876445"];
  const roofC = ["#934d34", "#7f452d", "#a15a3a"];
  const foam = "#effcff";
  const foamLight = "#d8f8f5";
  const wglass = "#a8d8e0";

  v.box(-64, -1, -64, 64, -1, 64, "#0b5d73", "glass");
  v.box(-64, 0, -64, 64, 0, 64, "#1a99a4", "glass");
  v.box(-34, -1, -14, -28, -1, -6, "#222a35", "matte");
  v.box(24, -1, 2, 32, -1, 12, "#1f2630", "matte");
  v.box(-18, -1, 18, -10, -1, 26, "#262f3c", "matte");
  v.sphere(-31, -1, 12, 3, "#222a35", "matte");
  v.sphere(27, -1, -10, 2, "#1f2630", "matte");

  for (let x = -63; x <= 63; x += 2) {
    for (let z = -63; z <= 63; z += 2) {
      if (Math.random() < 0.22) {
        v.set(x, 0, z, Math.random() < 0.12 ? "#6fd6d7" : "#2bb4bd", "glass");
      }
    }
  }

  const box = (x0, y0, z0, x1, y1, z1, c) => v.box(x0, y0, z0, x1, y1, z1, c, "matte");
  box(-24, 0, -32, 6, 18, 4, "#948a76");
  box(-16, 0, -22, -4, 26, -2, "#a89d87");
  box(-2, 0, -12, 18, 14, 10, "#8a806d");
  box(-10, 0, 2, 8, 6, 22, "#7a705f");
  box(18, 0, 4, 30, 10, 20, "#6e6557");
  box(8, 0, 8, 18, 5, 14, "#736a5b");
  box(8, 0, 14, 18, 2, 26, "#62594c");
  box(-16, 18, -18, -6, 26, -8, "#b2a78f");
  box(-24, 12, -30, -20, 18, -24, "#6c6254");
  box(-18, 20, -22, -14, 26, -18, "#7c7262");
  box(0, 12, -10, 4, 16, -6, "#7b7161");
  box(22, 4, 18, 26, 8, 24, "#5d5447");

  const column = (x, z, h, r, c) => { if (h > 0) v.cylinder(x, 0, z, r, h, c, "matte"); };
  column(-26, -24, 20, 2, "#20242c");
  column(-27, -18, 14, 1, "#191d24");
  column(32, -2, 12, 2, "#282e38");
  column(33, 16, 9, 1, "#1e232b");

  const colRect = (x0, z0, x1, z1, density, minH, maxH, step) => {
    step = step || 2;
    for (let x = x0; x <= x1; x += step) {
      if (Math.random() < density) column(x, z0, minH + rand(maxH - minH + 1), 1 + (Math.random() < 0.35 ? 1 : 0), pick(basaltC));
      if (z1 !== z0 && Math.random() < density) column(x, z1, minH + rand(maxH - minH + 1), 1 + (Math.random() < 0.35 ? 1 : 0), pick(basaltC));
    }
    for (let z = z0 + step; z <= z1 - step; z += step) {
      if (x0 !== x1 && Math.random() < density) column(x0, z, minH + rand(maxH - minH + 1), 1 + (Math.random() < 0.35 ? 1 : 0), pick(basaltC));
      if (x0 !== x1 && Math.random() < density) column(x1, z, minH + rand(maxH - minH + 1), 1 + (Math.random() < 0.35 ? 1 : 0), pick(basaltC));
    }
  };
  colRect(-30, -36, 12, 10, 0.28, 2, 12, 3);
  colRect(-20, -26, -4, 2, 0.22, 4, 18, 4);
  colRect(-8, -16, 20, 16, 0.18, 2, 11, 4);
  colRect(14, 2, 34, 22, 0.22, 2, 10, 4);
  colRect(6, 12, 22, 28, 0.24, 1, 5, 3);

  const blob = (x, y, z, r, c) => { if (r > 0) v.sphere(x, y, z, r, c, "matte"); };
  blob(-22, 14, -28, 3, pick(stoneC));
  blob(-14, 23, -19, 3, pick(stoneC));
  blob(-5, 21, -9, 2, pick(stoneC));
  blob(6, 11, -5, 3, pick(stoneC));
  blob(24, 8, 22, 3, pick(stoneC));
  blob(14, 6, 16, 2, pick(stoneC));

  const grassTurf = (x0, y, z0, x1, z1, prob) => {
    for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) if (Math.random() < prob) v.set(x, y, z, pick(grassC), "matte");
  };
  const grassTuft = (x0, y, z0, x1, z1, prob) => {
    for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) if (Math.random() < prob) v.set(x, y + 1, z, pick(grassC), "matte");
  };

  grassTurf(-15, 26, -17, -7, -9, 0.7); grassTuft(-15, 26, -17, -7, -9, 0.25);
  grassTurf(-15, 26, -20, -8, -17, 0.55); grassTuft(-15, 26, -20, -8, -17, 0.2);
  grassTurf(-22, 18, -30, 4, -28, 0.5); grassTuft(-22, 18, -30, 4, -28, 0.2);
  grassTurf(-8, 6, 4, 6, 20, 0.5); grassTuft(-8, 6, 4, 6, 20, 0.25);
  grassTurf(18, 10, 6, 28, 18, 0.35); grassTuft(18, 10, 6, 28, 18, 0.15);
  grassTurf(9, 5, 9, 17, 13, 0.3); grassTuft(9, 5, 9, 17, 13, 0.15);

  const ellipses = [[-9, -12, 20, 20], [-10, -12, 14, 14], [5, 10, 18, 15], [24, 10, 10, 10], [13, 20, 9, 8]];
  for (let x = -40; x <= 40; x++) {
    for (let z = -42; z <= 42; z++) {
      for (let i = 0; i < ellipses.length; i++) {
        const e = ellipses[i];
        const dx = (x - e[0]) / e[2];
        const dz = (z - e[1]) / e[3];
        const d = Math.sqrt(dx * dx + dz * dz);
        if (d > 0.96 && d < 1.22) {
          if (Math.random() < 0.68) v.set(x, 0, z, foam, "matte");
          if (Math.random() < 0.16) v.set(x, 1, z, foamLight, "matte");
          break;
        }
      }
    }
  }

  const tx = -11, tz = -13;
  v.cylinder(tx, 26, tz, 5, 1, "#5d564b", "matte");
  v.cylinder(tx, 27, tz, 5, 2, "#b4a991", "matte");
  const stripes = ["#f2efe4", "#c83a2c"];
  for (let s = 0; s < 8; s++) v.cylinder(tx, 29 + s * 3, tz, 4, 3, stripes[s % 2], "matte");

  for (let x = tx - 1; x <= tx + 1; x++) for (let y = 27; y <= 31; y++) for (let z = tz + 2; z <= tz + 5; z++) v.clear(x, y, z);
  v.box(tx - 2, 26, tz + 4, tx + 2, 26, tz + 5, "#807763", "matte");
  v.box(tx - 1, 27, tz + 2, tx + 1, 31, tz + 2, "#1f242b", "matte");
  v.box(tx - 1, 27, tz + 3, tx + 1, 30, tz + 3, pick(woodC), "matte");
  v.box(tx - 1, 31, tz + 3, tx + 1, 31, tz + 3, wglass, "glass");

  const win = (x, z, y) => { v.set(x, y, z, wglass, "glass"); v.set(x, y + 1, z, wglass, "glass"); };
  for (let i = 0; i < 3; i++) {
    const y = 33 + i * 6;
    win(tx, tz + 4, y);
    win(tx, tz - 4, y);
    win(tx - 4, tz, y);
    win(tx + 4, tz, y);
  }

  v.cylinder(tx, 53, tz, 7, 1, "#4a515a", "metal");
  v.cylinder(tx, 53, tz, 5, 1, "#39414b", "metal");
  const rail = "#2c323a";
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const px = Math.round(tx + Math.cos(a) * 6);
    const pz = Math.round(tz + Math.sin(a) * 6);
    pts.push([px, pz]);
  }
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    v.set(p[0], 54, p[1], rail, "metal");
    v.set(p[0], 55, p[1], rail, "metal");
    v.set(p[0], 56, p[1], rail, "metal");
  }
  for (let i = 0; i < 16; i++) {
    const a = pts[i], b = pts[(i + 1) % 16];
    line(a[0], 56, a[1], b[0], 56, b[1], rail, "metal");
    line(a[0], 55, a[1], b[0], 55, b[1], rail, "metal");
  }

  const ly = 54;
  v.hollowBox(tx - 2, ly, tz - 2, tx + 2, ly + 4, tz + 2, wglass, "glass");
  const frame = "#20262e";
  line(tx - 2, ly, tz - 2, tx - 2, ly + 4, tz - 2, frame, "metal");
  line(tx + 2, ly, tz - 2, tx + 2, ly + 4, tz - 2, frame, "metal");
  line(tx - 2, ly, tz + 2, tx - 2, ly + 4, tz + 2, frame, "metal");
  line(tx + 2, ly, tz + 2, tx + 2, ly + 4, tz + 2, frame, "metal");
  line(tx - 2, ly + 4, tz - 2, tx + 2, ly + 4, tz - 2, frame, "metal");
  line(tx - 2, ly + 4, tz + 2, tx + 2, ly + 4, tz + 2, frame, "metal");
  line(tx - 2, ly + 4, tz - 2, tx - 2, ly + 4, tz + 2, frame, "metal");
  line(tx + 2, ly + 4, tz - 2, tx + 2, ly + 4, tz + 2, frame, "metal");
  line(tx - 2, ly, tz - 2, tx + 2, ly, tz - 2, frame, "metal");
  line(tx - 2, ly, tz + 2, tx + 2, ly, tz + 2, frame, "metal");
  line(tx - 2, ly, tz - 2, tx - 2, ly, tz + 2, frame, "metal");
  line(tx + 2, ly, tz - 2, tx + 2, ly, tz + 2, frame, "metal");

  v.box(tx - 1, ly + 1, tz - 1, tx + 1, ly + 3, tz + 1, "#ffbd55", "emissive");
  v.sphere(tx, ly + 2, tz, 1, "#fff0b5", "emissive");
  v.cylinder(tx, ly + 5, tz, 4, 1, "#1f252d", "metal");
  v.cylinder(tx, ly + 6, tz, 3, 1, "#1f252d", "metal");
  v.cylinder(tx, ly + 7, tz, 2, 1, "#1f252d", "metal");
  v.set(tx, ly + 8, tz, "#1f252d", "metal");
  v.set(tx, ly + 9, tz, "#1f252d", "metal");

  const cx0 = 2, cx1 = 16, cz0 = -6, cz1 = 4;
  v.box(0, 12, -8, 18, 14, 4, "#a79c86", "matte");
  grassTurf(0, 14, -8, 18, 4, 0.45); grassTuft(0, 14, -8, 18, 4, 0.18);
  v.box(cx0, 15, cz0, cx1, 19, cz1, "#c0b198", "matte");
  const timber = "#6d4c2f";
  line(cx0, 15, cz0, cx0, 19, cz0, timber, "matte");
  line(cx1, 15, cz0, cx1, 19, cz0, timber, "matte");
  line(cx0, 15, cz1, cx0, 19, cz1, timber, "matte");
  line(cx1, 15, cz1, cx1, 19, cz1, timber, "matte");
  line(cx0, 19, cz0, cx1, 19, cz0, timber, "matte");
  line(cx0, 19, cz1, cx1, 19, cz1, timber, "matte");
  v.box(1, 20, -7, 17, 20, 5, timber, "matte");
  const roof = pick(roofC);
  v.box(2, 21, -6, 16, 21, 4, roof, "matte");
  v.box(3, 22, -5, 15, 22, 3, roof, "matte");
  v.box(4, 23, -4, 14, 23, 2, roof, "matte");
  v.box(5, 24, -3, 13, 24, 1, roof, "matte");
  v.box(6, 25, -2, 12, 25, 0, "#5b3b28", "matte");
  v.box(7, 22, -3, 9, 26, -1, "#6c7076", "matte");
  v.box(6, 27, -4, 10, 27, 0, "#5b5f66", "matte");

  v.box(9, 15, 4, 13, 18, 4, timber, "matte");
  v.box(10, 15, 4, 12, 17, 4, pick(woodC), "matte");
  v.box(4, 16, 4, 7, 19, 4, timber, "matte");
  v.box(5, 17, 4, 6, 18, 4, "#ffd37c", "emissive");
  v.set(16, 17, -1, "#ffd37c", "emissive");
  v.set(2, 17, 0, "#ffd37c", "emissive");

  const woodPick = pick(woodC);
  v.box(10, 4, 15, 14, 4, 15, "#6b6254", "matte");
  v.box(10, 3, 16, 14, 3, 16, "#6b6254", "matte");
  v.box(10, 2, 16, 16, 2, 40, woodPick, "matte");
  for (let z = 16; z <= 40; z += 2) v.box(10, 2, z, 16, 2, z, "#5a402a", "matte");
  v.box(9, 2, 38, 17, 2, 41, woodPick, "matte");
  for (let i = 0; i < 2; i++) {
    const x = 10 + i * 6;
    for (let j = 0; j < 3; j++) {
      const z = 30 + j * 5;
      v.box(x, -1, z, x, 2, z, "#4b3522", "matte");
    }
  }
  v.box(9, 3, 41, 9, 4, 41, "#4b3522", "matte");
  v.box(17, 3, 41, 17, 4, 41, "#4b3522", "matte");
}
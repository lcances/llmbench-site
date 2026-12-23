function build(v) {
  const ST1 = "#888888", ST2 = "#6a6a6a", ST3 = "#9a9a9a", ST4 = "#555555";
  const MO = "#3a6b30", MO2 = "#2d5e1a", VY = "#337722", VL = "#449933";
  const EM1 = "#ff5000", EM2 = "#ffaa00", EM3 = "#ffee55", EM4 = "#ff2200";
  const DG = "#c48040", DG2 = "#a46828", DG3 = "#e0a060", DG4 = "#442200";
  const WL = "#907045", WL2 = "#705530";
  const set = (x, y, z, c, m) => v.set(x, y, z, c, m);

  // ---- Castle Tower ----
  const tR = 11, tI = 8, tTop = 26, tBot = -6;
  for (let y = tBot; y <= tTop; y++) {
    for (let x = -15; x <= 15; x++) {
      for (let z = -15; z <= 15; z++) {
        const d = Math.sqrt(x * x + z * z);
        if (d <= tR + 1.2 && d >= tR - 1.6) {
          let c = ST1;
          const r = Math.random();
          if (d > tR - 0.4) {
            if (y > 14 && y < tTop && Math.abs(x) < 6 && z > 2 && r < 0.15) c = MO;
            else if (r < 0.08) c = ST3;
            else if (r < 0.15) c = ST2;
            else c = ST1;
          } else if (y > 14 && y < tTop && Math.abs(x) < 4 && z > 3 && r < 0.12) c = VY;
          else if (r < 0.1) c = ST2;
          else c = ST1;
          set(x, y, z, c);
        }
      }
    }
  }
  // floor rings
  for (let y of [-4, 6, 16]) {
    for (let x = -8; x <= 8; x++) {
      for (let z = -8; z <= 8; z++) {
        if (Math.sqrt(x * x + z * z) <= tI) set(x, y, z, ST2);
      }
    }
  }

  // ---- Arched doorway ----
  for (let y = tBot; y <= 10; y++) {
    for (let x = -3; x <= 3; x++) {
      set(x, y, 11, ST2);
      set(x, y, -11, ST2);
    }
  }
  for (let x = -3; x <= 3; x++) {
    for (let y = 10; y <= 18; y++) {
      const s = y - 10;
      if (s * s <= 8 * 8 - x * x) set(x, y, 11, ST2);
    }
  }
  // doorway is hollow (clipped into wall already), carve interior
  for (let y = tBot; y < 10; y++) {
    for (let x = -2; x <= 2; x++) {
      for (let z = -10; z <= 10; z++) {
        v.clear(x, y, z);
      }
    }
  }

  // ---- Broken crenellations ----
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    const r = tR + 1.2;
    for (let k = 0; k < 4; k++) {
      const x = Math.floor(Math.cos(a + k * 0.15) * r);
      const z = Math.floor(Math.sin(a + k * 0.15) * r);
      if (Math.abs(x) < 6 && Math.abs(z) < 6) continue;
      set(x, tTop + 1, z, ST2);
      if (Math.random() < 0.4) set(x, tTop + 2, z, ST4);
    }
  }
  // gaps in crenellations
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    set(Math.floor(Math.cos(a) * (tR + 1.2)), tTop + 1, Math.floor(Math.sin(a) * (tR + 1.2)), ST2);
  }

  // ---- Rubble at base ----
  const rubbles = [[-12, -1, -8], [-9, 1, 9], [11, -1, 7], [14, 0, -2], [-14, 1, 3], [6, 0, -11], [0, -1, 12], [-6, -2, -11], [10, -2, 10], [-11, -2, -5], [4, -2, 11], [-3, -2, -13], [2, -1, -12], [-8, -1, -14], [13, -1, -13], [-13, 1, -9], [0, -3, -15], [5, -3, 13], [-5, -3, 14], [15, -3, 0]];
  for (const [rx, ry, rz] of rubbles) {
    for (let x = -1; x <= 1; x++) {
      for (let y = -0; y <= 2; y++) {
        for (let z = -1; z <= 1; z++) {
          if (Math.random() < 0.7) set(rx + x, ry + y, rz + z, Math.random() < 0.5 ? ST2 : ST4, "matte");
        }
      }
    }
  }

  // ---- Creeping vines ----
  for (let i = 0; i < 60; i++) {
    const y = Math.floor(Math.random() * 24) + 2;
    const x = Math.floor(Math.random() * 8) - 4;
    const z = 9 + Math.floor(Math.random() * 5);
    if (Math.random() < 0.3) set(x, y, z, VL);
    if (Math.random() < 0.2) set(x + 1, y, z, VY);
    if (Math.random() < 0.15) set(x, y + 1, z, VL);
  }
  // vines along +x and -x faces
  for (let y = 0; y < 24; y++) {
    if (Math.random() < 0.2) set(10, y, Math.floor(Math.random() * 4) - 2, VL);
    if (Math.random() < 0.2) set(-10, y, Math.floor(Math.random() * 4) - 2, VL);
  }
  // moss on top
  for (let x = -4; x <= 4; x++) {
    for (let z = -4; z <= 4; z++) {
      if (Math.sqrt(x * x + z * z) <= 6) set(x, tTop + 2, z, Math.random() < 0.5 ? MO2 : MO);
    }
  }

  // ---- Dragon body ----
  const dBody = ((x, y, z) => Math.sqrt(x * x + y * y + z * z));
  // main torso
  v.sphere(0, 28, 0, 7, DG);
  // armor chest plates
  v.sphere(0, 31, 3, 5, DG3);
  // additional torso voxels for shape
  for (let x = -6; x <= 6; x++) {
    for (let y = 0; y <= 6; y++) {
      for (let z = -4; z <= 6; z++) {
        const d = Math.sqrt(x * x + (y - 3) * (y - 3) / 4 + z * z / 4);
        if (d <= 6 && d > 5.2) set(x, y + 25, z + 0, DG2);
      }
    }
  }
  // tail base
  v.sphere(-1, 30, -3, 5, DG);

  // ---- Dragon tail ----
  const tailPts = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const a = t * Math.PI * 1.2;
    tailPts.push([
      Math.floor(-t * 6 * Math.cos(a) - 2),
      Math.floor(30 - t * 8 + Math.sin(a) * 2),
      Math.floor(-3 - t * 6 * Math.sin(a))
    ]);
  }
  for (let i = 0; i < tailPts.length; i++) {
    const [tx, ty, tz] = tailPts[i];
    v.sphere(tx, ty, tz, Math.max(1.5, 3 - i / 8), i % 4 === 0 ? DG3 : DG);
  }

  // ---- Dragon wings ----
  const wing = (side) => {
    const startX = -27 * side;
    const endX = -7 * side;
    for (let x = startX - 1; x <= endX; x++) {
      for (let y = 0; y < 25; y++) {
        const fy = y + 23;
        const rel = (x - endX) / (startX - endX);
        const top = 45 - Math.abs(x) * 0.5 + Math.sin(rel * Math.PI) * 8;
        const bot = 26 + Math.sin(rel * Math.PI) * 5;
        const mid = (top + bot) / 2;
        const hw = 1 + rel * 2;
        for (let z = Math.floor(mid - hw); z <= Math.ceil(mid + hw); z++) {
          const d = z - mid;
          const r = Math.sqrt((x - endX) ** 2 + y ** 2);
          if (d > hw || d < -hw) continue;
          if (Math.abs(d) > hw * 0.9 - 0.5) continue;
          set(x, fy, z, Math.random() < 0.15 ? WL2 : WG);
        }
      }
    }
    // ribs
    const ribs = side === -1 ? [[-27, 45, 4], [-22, 38, 3], [-17, 32, 2], [-12, 28, 1]] : [[27, 45, 4], [22, 38, 3], [17, 32, 2], [12, 28, 1]];
    const bodyPos = side === -1 ? [-7, 30, 0] : [7, 30, 0];
    for (const [rx, ry, rz] of ribs) {
      v.line(bodyPos[0], bodyPos[1], bodyPos[2], rx, ry, rz, WL2);
    }
    // arm / shoulder
    v.sphere(bodyPos[0], bodyPos[1], bodyPos[2], 3, DG2);
  };
  wing(-1);
  wing(1);

  // ---- Neck and head ----
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const nx = Math.floor(t * 2);
    const ny = Math.floor(34 + t * 6);
    const nz = Math.floor(4 + t * 4);
    v.sphere(nx, ny, nz, Math.max(1.5, 3 - t), DG);
  }
  // head
  v.sphere(2, 40, 8, 4, DG);
  v.sphere(2, 41, 11, 3.5, DG3);
  // jaw
  for (let x = -2; x <= 2; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = 10; z <= 14; z++) {
        if (Math.sqrt(x * x / 9 + y * y / 6 + (z - 12) ** 2 / 12) <= 1) set(x + 2, 40, z + 1, DG2);
      }
    }
  }
  // lower jaw line
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    v.sphere(2 - 3 * t, 39, 11 + 2 * t, 1.2, DG2);
  }
  // teeth
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    set(2 - t * 3, 40, 12 + t * 4, "#eeffee", "matte");
  }
  // horns
  v.line(2, 42, 7, -1, 47, 6, DG4);
  v.line(2, 42, 7, 5, 47, 6, DG4);
  v.line(0, 45, 8, -1, 48, 8, DG4);
  v.line(4, 45, 8, 5, 48, 8, DG4);
  // eyes
  set(0, 41, 9, EM1, "emissive");
  set(4, 41, 9, EM1, "emissive");
  set(0, 40, 9.5, EM3, "emissive");
  set(4, 40, 9.5, EM3, "emissive");

  // ---- Fire breath ----
  const firePts = [];
  for (let i = 0; i < 30; i++) {
    const t = i / 29;
    const x = 2 + 5 * t + Math.sin(t * Math.PI) * 2;
    const y = 40 + Math.sin(t * Math.PI) * 3;
    const z = 13 + 8 * t + Math.cos(t * Math.PI) * 4;
    firePts.push([Math.floor(x), Math.floor(y), Math.floor(z)]);
  }
  for (const [fx, fy, fz] of firePts) {
    const r = Math.random();
    const size = 1 + Math.random() * 2.5;
    v.sphere(fx, fy, fz, size, r < 0.5 ? EM1 : r < 0.7 ? EM2 : EM3, "emissive");
  }
  // fire core
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    v.sphere(8 + 4 * t, 40 + Math.sin(t * Math.PI), 15 + 5 * t, 1.5 + Math.random() * 1.5, EM4, "emissive");
  }
}
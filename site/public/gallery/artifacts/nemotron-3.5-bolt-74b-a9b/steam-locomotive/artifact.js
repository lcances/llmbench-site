function build(v) {
  // ---------- helpers ----------
  function wheel(cx, cy, cz, r) {
    const rim = "#a22222";
    const spk = "#3a3a3a";
    const hub = "#111111";
    for (let zz = cz; zz <= cz + 1; zz++) {
      v.box(cx - r, cy - r, zz, cx + r, cy + r, zz, rim, "matte");
      // round the rim corners
      for (let sx = -1; sx <= 1; sx += 2) {
        for (let sy = -1; sy <= 1; sy += 2) {
          v.clear(cx + sx * r, cy + sy * r, zz);
          v.clear(cx + sx * r, cy + sy * (r - 1), zz);
          v.clear(cx + sx * (r - 1), cy + sy * r, zz);
          v.clear(cx + sx * (r - 1), cy + sy * (r - 1), zz);
        }
      }
      // hollow interior (keeps it spoked)
      for (let x = cx - (r - 1); x <= cx + (r - 1); x++) {
        for (let y = cy - (r - 1); y <= cy + (r - 1); y++) {
          v.clear(x, y, zz);
        }
      }
    }
    const dirs = [
      [1, 0],
      [1, 1],
      [0, 1],
      [-1, 1],
      [-1, 0],
      [-1, -1],
      [0, -1],
      [1, -1]
    ];
    for (let zz = cz; zz <= cz + 1; zz++) {
      for (let d of dirs) {
        v.line(
          cx,
          cy,
          zz,
          cx + d[0] * r,
          cy + d[1] * r,
          zz,
          spk,
          "metal"
        );
      }
    }
    v.box(cx - 1, cy - 1, cz, cx + 1, cy + 1, cz + 1, hub, "matte");
  }

  const steamCols = ["#f2f2f2", "#e6e6e6", "#d6d6d6", "#c6c6c6"];
  function steamColor() {
    return steamCols[Math.floor(Math.random() * steamCols.length)];
  }

  // ---------- railway bed & track ----------
  v.box(-9, 0, -30, 9, 1, 14, "#999999", "matte"); // gravel ballast (y=0..1)
  for (let zz = -24; zz <= 12; zz += 4) {
    v.box(-10, 2, zz, 10, 2, zz, "#8b5a2b", "matte"); // wooden sleepers
  }
  v.box(-3, 3, -30, -3, 4, 14, "#6b6b6b", "metal"); // left steel rail
  v.box(3, 3, -30, 3, 4, 14, "#6b6b6b", "metal"); // right steel rail

  // ---------- chassis / frame ----------
  v.box(-5, 7, -6, 5, 8, 11, "#121212", "metal"); // dark iron frame

  // ---------- boiler (cylindrical iron) ----------
  v.box(-3, 11, 1, 3, 17, 6, "#141414", "matte"); // barrel
  v.sphere(0, 14, 6, 2, "#141414", "matte"); // rounded front nose
  v.sphere(0, 14, 1, 2, "#141414", "matte"); // rounded rear
  v.hollowBox(-3, 11, 2, 3, 17, 2, "#d4af37", "metal"); // brass band
  v.hollowBox(-3, 11, 5, 3, 17, 5, "#d4af37", "metal"); // brass band
  v.sphere(0, 17, 4, 1, "#141414", "matte"); // steam dome on top

  // ---------- cab (glass windows, arched roof) ----------
  v.box(-5, 9, -6, 5, 9, -1, "#8b5a2b", "matte"); // floor
  v.box(-5, 10, -6, -5, 15, -1, "#121212", "metal"); // left wall
  v.box(5, 10, -5, 5, 15, -1, "#121212", "metal"); // right wall
  v.box(-5, 10, -1, 5, 15, -1, "#121212", "metal"); // front wall
  v.box(-5, 10, -6, 5, 15, -6, "#121212", "metal"); // back wall
  v.box(-5, 15, -6, 5, 15, -1, "#121212", "metal"); // roof eaves
  v.box(-4, 16, -5, 4, 16, -2, "#121212", "metal"); // raised central roof
  v.box(-2, 17, -4, 2, 17, -3, "#121212", "metal"); // ridge (arched profile)
  for (let y = 11; y <= 13; y++) {
    for (let z = -4; z <= -3; z++) {
      v.clear(-5, y, z);
      v.set(-5, y, z, "#add8e6", "glass");
      v.clear(5, y, z);
      v.set(5, y, z, "#add8e6", "glass");
    }
  }
  for (let x = -4; x <= 4; x++) {
    for (let y = 11; y <= 13; y++) {
      v.clear(x, y, -1);
      v.set(x, y, -1, "#add8e6", "glass");
    }
  }

  // ---------- coal tender (open, heaped coal) ----------
  v.box(-5, 9, -24, 5, 9, -8, "#8b5a2b", "matte"); // floor
  v.box(-5, 10, -8, 5, 12, -8, "#121212", "metal"); // front side
  v.box(-5, 10, -24, 5, 12, -24, "#121212", "metal"); // back side
  v.box(-5, 10, -24, -5, 12, -8, "#121212", "metal"); // left side
  v.box(5, 10, -24, 5, 12, -8, "#121212", "metal"); // right side
  const coalCols = ["#141414", "#161616", "#222222", "#333333"];
  for (let i = 0; i < 46; i++) {
    let cx = Math.round(-3 + Math.random() * 6); // -3..3
    let cy = Math.round(10 + Math.random() * 5); // 10..15
    let cz = Math.round(-18 + Math.random() * 7); // -18..-11
    v.sphere(
      cx,
      cy,
      cz,
      1,
      coalCols[Math.floor(Math.random() * coalCols.length)],
      "matte"
    );
  }

  // ---------- coupler ----------
  v.box(-4, 9, -6, 4, 12, -6, "#121212", "metal"); // cab buffer
  v.box(-4, 9, -8, 4, 12, -8, "#121212", "metal"); // tender buffer
  v.box(-3, 9, -7, 3, 12, -7, "#121212", "metal"); // coupler

  // ---------- smokestack (behind cowcatcher) ----------
  v.cylinder(0, 11, 8, 2, 5, "#121212", "metal"); // base
  v.cylinder(0, 15, 8, 3, 5, "#121212", "metal"); // flared top
  v.sphere(0, 20, 8, 1, "#d4af37", "metal"); // brass cap

  // ---------- cowcatcher + front buffer ----------
  v.box(-4, 7, 12, 4, 12, 12, "#121212", "metal"); // buffer beam
  v.box(-4, 6, 11, 4, 11, 11, "#121212", "metal"); // front cheek
  v.box(-5, 5, 10, 5, 11, 10, "#121212", "metal"); // mid cheek
  v.box(-5, 5, 9, 5, 11, 9, "#121212", "metal"); // rear cheek

  // ---------- side rods (metal, both sides) ----------
  v.line(-5, 7, 10, -5, 7, 2, "#7a7a7a", "metal"); // left rod
  v.line(5, 7, 10, 5, 7, 2, "#7a7a7a", "metal"); // right rod

  // ---------- driving wheels (large) & bogie wheels (small) ----------
  wheel(-3, 7, 4, 3); // left driving
  wheel(3, 7, 4, 3); // right driving
  wheel(-3, 7, 2, 3); // left driving
  wheel(3, 7, 2, 3); // right driving
  wheel(-3, 6, 10, 2); // left bogie
  wheel(3, 6, 10, 2); // right bogie
  wheel(-3, 6, 8, 2); // left bogie
  wheel(3, 6, 8, 2); // right bogie

  // ---------- steam plume (billows back and up) ----------
  for (let i = 0; i < 36; i++) {
    let t = i / 35;
    let cx = Math.round((Math.random() - 0.5) * 2);
    let cy = Math.round(22 + t * 13 + (Math.random() - 0.5) * 2);
    let cz = Math.round(8 - t * 15 + (Math.random() - 0.5) * 2);
    v.sphere(cx, cy, cz, 1, steamColor(), "matte");
    if (i % 2 === 0) {
      v.sphere(
        cx + Math.round((Math.random() - 0.5) * 2),
        cy + Math.round((Math.random() - 0.5) * 2),
        cz + Math.round((Math.random() - 0.5) * 2),
        1,
        steamColor(),
        "matte"
      );
    }
  }

  // ---------- front headlamp (emissive, warm) ----------
  v.sphere(0, 10, 12, 1, "#ffc266", "emissive");
}
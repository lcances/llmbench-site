function build(v) {
  // Palette
  const W = "#1f8fa0";   // water surface
  const WD = "#0b5560";  // deep water
  const F = "#fbfbfb";   // sea foam
  const ST = "#a8a8a8";  // stone
  const STL = "#c9c1ae"; // light stone
  const BA = "#353535";  // basalt
  const BAD = "#1f1f1f"; // dark basalt
  const GR = "#6e8c48";  // grass
  const GRD = "#3d5a29"; // dark grass
  const R = "#c0392b";   // lighthouse red
  const WH = "#f0f0f0";  // white
  const GL = "#9fdbe8";  // glass
  const ME = "#282828";  // metal
  const MED = "#121212"; // dark metal
  const WO = "#9a5a2c";  // wood
  const WOD = "#5c3e28"; // weathered wood
  const EM = "#ffcc66";  // emissive beacon
  const RP = "#4a3a2a";  // pitched roof (dark timber)

  // ---------- Sea (layered translucent water) ----------
  v.box(-52, -2, -34, 52, 0, 34, WD, "glass");
  v.box(-52, 0, -34, 52, 0, 34, W, "glass");

  // ---------- Rocky cliff (craggy heightfield) ----------
  const X0 = -28, X1 = 28;
  const Z0 = -20, Z1 = 18;
  const hgt = [];
  for (let z = Z0; z <= Z1; z++) {
    for (let x = X0; x <= X1; x++) {
      let h = 6;
      h += Math.floor((-z) * 0.32);                                    // taller to the back
      h += Math.floor(5 * Math.exp(-((x - 2) * (x - 2) + (z + 8) * (z + 8)) / 70)); // back ridge
      const pd = x - 10, pz = z - 14;
      if (pd * pd + pz * pz <= 25) h += 10;                            // lighthouse promontory
      h += Math.floor(Math.random() * 6) - 3;                          // craggy variation
      if (h < 5) h = 5;
      if (h > 24) h = 24;
      if (x >= 4 && x <= 16 && z >= 9 && z <= 21) h = 20;              // flat platform under tower
      for (let y = 1; y <= h; y++) {
        let c = BA;
        const r = Math.random();
        if (y < 6) c = ST;
        else if (r < 0.10) c = STL;
        else if (r < 0.18) c = BAD;
        else if (r < 0.25) c = ST;
        v.set(x, y, z, c, "matte");
      }
      (hgt[x - X0] = hgt[x - X0] || [])[z - Z0] = h;
      // coastal grass on the cliff crest
      if (!(x >= 4 && x <= 16 && z >= 9 && z <= 21) &&
          !(x >= -23 && x <= -13 && z >= 10 && z <= 16) &&
          Math.random() < 0.22) {
        v.set(x, h + 1, z, Math.random() < 0.5 ? GR : GRD, "matte");
      }
    }
  }

  // ---------- Sea foam cresting against the rocks ----------
  for (let x = X0; x <= X1; x++) {
    if (hgt[x - X0][Z1 - Z0] >= 1) {
      if (Math.random() < 0.70) v.set(x, 0, Z1 + 1, F, "matte");
      if (Math.random() < 0.40) v.set(x, 1, Z1 + 1, F, "matte");
      if (Math.random() < 0.15) v.set(x, 2, Z1 + 1, F, "matte");
    }
  }
  for (let x = -52; x <= 52; x++) {
    if (Math.random() < 0.22) v.set(x, 0, 34, F, "matte");
  }

  // ---------- Keeper's cottage (stone + timber, pitched roof) ----------
  const CX0 = -23, CX1 = -13;
  const CZ0 = 10, CZ1 = 16;
  let baseY = 999;
  for (let x = CX0; x <= CX1; x++) {
    for (let z = CZ0; z <= CZ1; z++) {
      const hh = hgt[x - X0][z - Z0];
      if (hh < baseY) baseY = hh;
    }
  }
  // cut a flat shelf on the cliff
  for (let x = -24; x <= -12; x++) {
    for (let z = 9; z <= 17; z++) {
      for (let y = baseY + 1; y <= 24; y++) v.clear(x, y, z);
    }
  }
  // stone walls (hollow shell) on the shelf
  v.hollowBox(CX0, baseY, CZ0, CX1, baseY + 4, CZ1, ST, "matte");
  // recessed doorway on the front face
  for (let x = CX0 + 2; x <= CX0 + 3; x++) {
    for (let y = baseY; y <= baseY + 1; y++) v.clear(x, y, CZ1);
  }
  // warm lit window above the door
  for (let x = CX0 + 1; x <= CX0 + 4; x++) {
    for (let y = baseY + 3; y <= baseY + 4; y++) v.set(x, y, CZ1, GL, "glass");
  }
  for (let x = CX0 + 2; x <= CX0 + 3; x++) {
    for (let y = baseY + 2; y <= baseY + 3; y++) v.set(x, y, CZ1 - 1, EM, "emissive");
  }
  // pitched timber roof
  const roofBase = baseY + 5;
  for (let k = 0; k <= 3; k++) {
    v.box(-24 + k, roofBase + k, 9, -12 - k, roofBase + k, 17, WOD, "matte");
  }
  // chimney on the back of the roof
  v.box(-21, roofBase + 3, 9, -20, roofBase + 6, 9, ST, "matte");

  // ---------- Striped lighthouse tower ----------
  const cx = 10, cz = 15, r = 5;
  // bold red-and-white horizontal stripes
  for (let i = 0; i < 6; i++) {
    const y0 = 21 + i * 4;
    v.cylinder(cx, y0, cz, r, 4, (i % 2 === 0) ? R : WH, "matte");
  }
  // recessed doorway (front)
  for (let x = 9; x <= 11; x++) {
    for (let y = 21; y <= 24; y++) {
      for (let z = 18; z <= 20; z++) v.clear(x, y, z);
    }
  }
  // small glass windows
  for (let x = 9; x <= 10; x++) {
    for (let y = 33; y <= 34; y++) v.set(x, y, 19, GL, "glass"); // front
  }
  for (let z = 14; z <= 15; z++) {
    for (let y = 37; y <= 38; y++) v.set(14, y, z, GL, "glass"); // right side
  }
  for (let x = 6; x <= 7; x++) {
    for (let y = 30; y <= 31; y++) v.set(x, y, 15, GL, "glass"); // left side
  }
  // observation gallery (wood platform + railing) near the top
  v.cylinder(cx, 45, cz, 7, 1, WO, "matte"); // platform
  const posts = [[17, 15], [15, 20], [10, 22], [5, 20], [3, 15], [5, 10], [10, 8], [15, 10]];
  for (let i = 0; i < posts.length; i++) {
    const px = cx + posts[i][0], pz = cz + posts[i][1];
    for (let y = 45; y <= 48; y++) v.set(px, y, pz, WO, "matte");
  }
  for (let i = 0; i < posts.length; i++) {
    const a = posts[i], b = posts[(i + 1) % posts.length];
    const px1 = cx + a[0], pz1 = cz + a[1];
    const px2 = cx + b[0], pz2 = cz + b[1];
    v.line(px1, 48, pz1, px2, 48, pz2, WO, "matte");
  }
  // lantern room (glass) with dark metal cap and warm emissive beacon
  v.cylinder(cx, 49, cz, 5, 8, GL, "glass");
  v.cylinder(cx, 51, cz, 1, 3, EM, "emissive"); // beacon core
  v.cylinder(cx, 57, cz, 6, 2, MED, "metal");  // dark cap
  v.sphere(cx, 61, cz, 2, MED, "metal");       // dome

  // ---------- Weathered wooden jetty down by the water ----------
  v.box(-14, 0, 19, 14, 1, 29, WO, "matte"); // deck
  const pilingX = [-14, -6, 2, 10];
  const pilingZ = [19, 24, 29];
  for (let xi = 0; xi < pilingX.length; xi++) {
    for (let zi = 0; zi < pilingZ.length; zi++) {
      for (let y = -2; y <= -1; y++) v.set(pilingX[xi], y, pilingZ[zi], WOD, "matte");
    }
  }
  // railing
  const railX = [-14, 14];
  const railZ = [19, 29];
  for (let xi = 0; xi < railX.length; xi++) {
    for (let zi = 0; zi < railZ.length; zi++) {
      for (let y = 1; y <= 2; y++) v.set(railX[xi], y, railZ[zi], WOD, "matte");
    }
  }
  v.line(-14, 2, 19, 14, 2, 19, WO, "matte");
  v.line(-14, 2, 29, 14, 2, 29, WO, "matte");
  v.line(-14, 2, 19, -14, 2, 29, WO, "matte");
  v.line(14, 2, 19, 14, 2, 29, WO, "matte");
  // foam at the jetty edges
  for (let x = -14; x <= 14; x++) {
    if (Math.random() < 0.30) v.set(x, 0, 18, F, "matte");
    if (Math.random() < 0.30) v.set(x, 0, 30, F, "matte");
  }
}
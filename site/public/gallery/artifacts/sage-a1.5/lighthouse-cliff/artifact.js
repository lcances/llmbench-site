function build(v) {
  // ============ PALETTE ============
  const stone = ["#8B7D6B", "#9E8E7A", "#7B6B5B", "#8B8682", "#6B5B4B"];
  const basalt = ["#3D3D3D", "#4A4A4A", "#504030", "#2D2D2D", "#3D352D"];
  const grass = ["#5B8C3B", "#6B9B2C", "#4B7C2B", "#8FBC8F", "#3B6B1B"];
  const wood = ["#8B6914", "#A0522D", "#8B7355", "#EB8C61", "#6B5B4B"];
  const iron = ["#696969", "#708090", "#A9A9A9", "#808080"];
  const water = ["#007777", "#1E90FF", "#20B2AA", "#87CEEB", "#E0FFFF"];

  // ============ OCEAN ============
  // Deep water (dark teal)
  v.box(-30, -3, -30, 30, -2, 30, water[0], "glass");
  // Mid water (pure blue)
  v.box(-30, -1, -30, 30, 0, 30, water[1], "glass");
  // Shallow surface (teal)
  v.box(-30, 1, -30, 30, 1, 30, water[2], "glass");

  // ============ WAVE CRESTS ============
  // White-foam-tipped waves curling across the surface
  for (let x = -26; x <= 26; x += 2) {
    for (let z = -26; z <= 26; z += 2) {
      let d = Math.sqrt(x * x + z * z);
      if (d > 20 && Math.random() < 0.6) {
        v.set(x, 2, z, "#FFFFFF", "glass");
        v.set(x, 1, z, water[2], "glass");
      } else if (d > 14 && d < 17 && Math.random() < 0.4) {
        v.set(x, 2, z, water[3], "glass");
      }
    }
  }

  // ============ SEA FOAM ============
  // White matte foam along the water's outer rim and against the rocks
  for (let x = -28; x <= 28; x++) {
    for (let z = -28; z <= 28; z++) {
      let d = Math.sqrt(x * x + z * z);
      if (d > 24 && Math.random() < 0.35) {
        v.set(x, 1, z, "#FFFFFF", "matte");
        if (Math.random() < 0.6) v.set(x, 2, z, "#F0F8FF", "matte");
      }
      if (d > 22 && d < 24 && Math.random() < 0.2) {
        v.set(x, 0, z, "#FFFFFF", "matte");
      }
    }
  }

  // ============ ROCKY CLIFF ============
  // Asymmetric craggy stone-and-basalt cliff rising from the water to the tower
  const CY = 28;
  for (let y = 0; y <= CY; y++) {
    let t = y / CY;
    let r = 22 - 5 * t;                     // flares at base, craggy inward
    for (let x = -26; x <= 26; x++) {
      for (let z = -26; z <= 26; z++) {
        let d = Math.sqrt(x * x + z * z);
        // Organic border: irregular undulating cliff outline
        let border = r + 5 * Math.sin((x * 0.5 + z * 0.4) +(y * 0.3))
                           + 3 * Math.cos((z * 0.3 - x * 0.5) + 0.7);
        if (d <= border) {
          let c = stone[Math.floor(Math.random() * stone.length)];
          if (Math.random() < 0.18) c = basalt[Math.floor(Math.random() * basalt.length)];
          // Grass on the clifftop
          if (y === CY || (y === CY - 1 && Math.random() < 0.5))
            c = grass[Math.floor(Math.random() * grass.length)];
          v.set(x, y, z, c, "matte");
        }
      }
    }
  }

  // ============ LIGHTHOUSE TOWER ============
  const tx = 0, tz = 0, tBase = 28;
  // White base tower
  v.cylinder(tx, tBase, tz, 5, 30, "#F5F5F5", "matte");
  // Red-and-white horizontal stripes
  for (let stripe = 0; stripe < 7; stripe++) {
    let sY = tBase + stripe * 3.7;
    for (let alpha = 0; alpha < 64; alpha++) {
      let a = alpha * Math.PI / 32;
      let x = Math.round(tx + 5 * Math.cos(a));
      let z = Math.round(tz + 5 * Math.sin(a));
      v.set(x, Math.floor(sY), z, "#C62828", "matte");
      v.set(x, Math.floor(sY) + 1, z, "#C62828", "matte");
      v.set(x, Math.floor(sY) + 2, z, "#C62828", "matte");
    }
  }

  // ============ GALLERY ============
  const gY = tBase + 30;
  // Wooden observation ring
  for (let alpha = 0; alpha < 64; alpha++) {
    let a = alpha * Math.PI / 32;
    for (let rr = 6; rr <= 9; rr++) {
      let x = Math.round(tx + rr * Math.cos(a));
      let z = Math.round(tz + rr * Math.sin(a));
      v.set(x, gY, z, "#8B6914", "matte");
      v.set(x, gY + 1, z, "#8B6914", "matte");
    }
  }
  // Iron railing posts and rails
  for (let alpha = 0; alpha < 64; alpha++) {
    let a = alpha * Math.PI / 32;
    for (let rr = 10; rr <= 10; rr++) {
      let x = Math.round(tx + rr * Math.cos(a));
      let z = Math.round(tz + rr * Math.sin(a));
      v.set(x, gY, z, iron[Math.floor(Math.random() * iron.length)], "metal");
      v.set(x, gY + 1, z, iron[Math.floor(Math.random() * iron.length)], "metal");
    }
  }

  // ============ LANTERN ROOM ============
  // Glass housing
  v.box(tx - 4, gY, tz - 4, tx + 4, gY + 3, tz + 4, "#E0FFFF", "glass");
  v.box(tx - 3, gY + 1, tz - 3, tx + 3, gY + 2, tz + 3, "#87CEEB", "glass");
  // Warm emissive beacon core
  v.sphere(tx, gY + 1, tz, 2, "#FFD700", "emissive");
  v.sphere(tx, gY + 1, tz, 1, "#FFA500", "emissive");
  // Beacon light beam
  v.line(tx, gY + 2, tz, tx, gY + 12, tz, "#FFD700", "emissive");

  // ============ DARK METAL CAP ============
  v.cylinder(tx, gY + 4, tz, 4, 2, "#3D3D3D", "metal");
  v.sphere(tx, gY + 6, tz, 2.5, "#2D2D2D", "metal");
  v.sphere(tx, gY + 7, tz, 1.5, "#4A4A4A", "metal");

  // ============ KEEPER'S COTTAGE ============
  const cx0 = 12, cz0 = -2, cz1 = 6, cy0 = 28;
  // Stone walls
  v.box(cx0 - 1, cy0 + 1, cz0, cx0 + 10, cy0 + 11, cz1, "#9E9E9E", "matte");
  v.box(cx0 - 1, cy0 + 1, cz0, cx0 + 10, cy0 + 11, cz1, "#808080", "matte");
  // Timber framing around the walls
  for (let y = cy0 + 1; y <= cy0 + 11; y++) {
    v.set(cx0 - 1, y, cz0, wood[Math.floor(Math.random() * wood.length)], "matte");
    v.set(cx0 + 10, y, cz0, wood[Math.floor(Math.random() * wood.length)], "matte");
    v.set(cx0 - 1, y, cz1, wood[Math.floor(Math.random() * wood.length)], "matte");
    v.set(cx0 + 10, y, cz1, wood[Math.floor(Math.random() * wood.length)], "matte");
  }
  // Pitched roof (ridge at center, slopes to the edges)
  for (let x = 0; x <= 10; x++) {
    let h = Math.floor(39 - 2 * Math.abs(x - 5));
    v.box(cx0 + x, h, cz0 - 1, cx0 + x, h + 1, cz1 + 1, "#8B4513", "matte");
    v.box(cx0 + x, h + 1, cz0 - 1, cx0 + x, h + 1, cz1 + 1, "#A0522D", "matte");
  }
  // Warm lit window
  v.box(cx0 + 6, cy0 + 5, cz1 + 1, cx0 + 7, cy0 + 6, cz1 + 1, "#FF8C00", "emissive");
  v.box(cx0 + 6, cy0 + 5, cz1 + 2, cx0 + 7, cy0 + 6, cz1 + 2, "#FFD700", "emissive");
  // Dark wood door
  v.box(cx0 + 3, cy0 + 1, cz1 + 1, cx0 + 4, cy0 + 4, cz1 + 1, "#6B5B4B", "matte");
  // Stone chimney
  v.box(cx0 + 1, cy0 + 12, cz0, cx0 + 2, cy0 + 18, cz1, "#696969", "matte");

  // ============ WOODEN JETTY ============
  // Weathered dock planks extending from the cliff down to the water
  for (let y = 0; y <= 1; y++) {
    for (let x = -1; x <= 5; x++) {
      let z = 10;
      v.set(x, y, z, wood[Math.floor(Math.random() * wood.length)], "matte");
      v.set(x, y, z + 1, wood[Math.floor(Math.random() * wood.length)], "matte");
      v.set(x, y, z + 2, wood[Math.floor(Math.random() * wood.length)], "matte");
    }
  }
  // Support posts
  for (let x = -1; x <= 5; x++) {
    v.set(x, 0, 10, iron[Math.floor(Math.random() * iron.length)], "metal");
    v.set(x, 0, 11, iron[Math.floor(Math.random() * iron.length)], "metal");
  }
  // Jetty rails
  for (let x = -1; x <= 5; x++) {
    v.set(x, 2, 10, wood[Math.floor(Math.random() * wood.length)], "matte");
    v.set(x, 2, 12, wood[Math.floor(Math.random() * wood.length)], "matte");
  }
  // Dock edge (end platform)
  v.box(-1, 1, 12, 5, 1, 13, "#8B7355", "matte");

  // ============ FOREGROUND DETAILS ============
  // Sparse rocks near the water's edge
  v.sphere(22, 0, 14, 3, basalt[Math.floor(Math.random() * basalt.length)], "matte");
  v.sphere(-18, 1, -15, 2.5, stone[Math.floor(Math.random() * stone.length)], "matte");
  v.sphere(15, 1, 20, 2, basalt[Math.floor(Math.random() * basalt.length)], "matte");
  // Grass tufts on the jetty support posts and cliff
  v.sphere(0, CY, 16, 2, grass[Math.floor(Math.random() * grass.length)], "matte");
  v.sphere(-8, CY, -12, 2, grass[Math.floor(Math.random() * grass.length)], "matte");
}
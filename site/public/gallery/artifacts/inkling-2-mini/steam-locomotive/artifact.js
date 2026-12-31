function build(v) {
  const iron = "#1e2027",
        darkIron = "#121217",
        charcoal = "#26262c",
        smokeBlack = "#15151a",
        brass = "#d5a53f",
        copper = "#bd7a3e",
        steel = "#c8cfd6",
        red = "#aa212b",
        darkRed = "#771d22",
        wood = "#4b2e1c",
        darkWood = "#2a1c12",
        cabGreen = "#173f31",
        glass = "#b9e3ee",
        coal = "#141417",
        lightCoal = "#25252c",
        lightGray = "#d3d3cf",
        white = "#f4f4ef";

  function spokedWheel(x, cy, cz, r, spokes, rim, spoke, hub) {
    const rimSteps = Math.max(16, r * 7);

    for (let i = 0; i < rimSteps; i++) {
      const a = (i / rimSteps) * Math.PI * 2;
      const y = Math.round(cy + Math.sin(a) * r);
      const z = Math.round(cz + Math.cos(a) * r);
      v.set(x, y, z, rim, "matte");
    }

    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * Math.PI * 2;
      const y = Math.round(cy + Math.sin(a) * r);
      const z = Math.round(cz + Math.cos(a) * r);
      v.line(x, cy, cz, x, y, z, spoke, "matte");
    }

    v.box(x, cy - 1, cz - 1, x, cy + 1, cz + 1, hub, "metal");
  }

  // Ground, ballast bed, sleepers and rails
  v.box(-11, 0, -58, 11, 0, 58, "#5e5d57", "matte");

  for (let i = 0; i < 260; i++) {
    const x = Math.floor(Math.random() * 21) - 10;
    const z = Math.floor(Math.random() * 117) - 58;
    v.set(x, 0, z, Math.random() < 0.5 ? "#6d6c66" : "#4b4a46", "matte");
  }

  for (let i = 0; i < 150; i++) {
    const side = Math.random() < 0.5 ? -1 : 1;
    const x = side * (12 + Math.floor(Math.random() * 17));
    const z = Math.floor(Math.random() * 117) - 58;
    const green = Math.random() < 0.75;
    v.set(x, 0, z, green ? "#42583a" : "#5a6c46", "matte");
    if (Math.random() < 0.35) v.set(x, 1, z, "#4f643f", "matte");
  }

  for (let z = -56; z <= 56; z += 4) {
    v.box(-6, 1, z - 1, 6, 1, z + 1, wood, "matte");
  }

  for (let z = -58; z <= 58; z++) {
    v.set(-4, 2, z, "#c6ccd3", "metal");
    v.set(4, 2, z, "#c6ccd3", "metal");
  }

  // Running frame, boiler, and front smokebox
  v.box(-3, 4, -12, 3, 5, 26, darkIron, "metal");
  v.box(-3, 6, -10, -3, 6, 26, "#15161c", "metal");
  v.box(3, 6, -10, 3, 6, 26, "#15161c", "metal");

  const boilerY = 9, boilerR = 3;

  for (let z = -8; z <= 24; z++) {
    const col = z >= 18 ? smokeBlack : charcoal;
    for (let y = boilerY - boilerR; y <= boilerY + boilerR; y++) {
      const dy = y - boilerY;
      const hw = Math.floor(Math.sqrt(boilerR * boilerR - dy * dy));
      for (let x = -hw; x <= hw; x++) v.set(x, y, z, col, "matte");
    }
  }

  for (let y = boilerY - boilerR; y <= boilerY + boilerR; y++) {
    const dy = y - boilerY;
    const hw = Math.floor(Math.sqrt(boilerR * boilerR - dy * dy));
    for (let x = -hw; x <= hw; x++) v.set(x, y, 25, "#101014", "metal");
  }

  for (const bandZ of [-2, 7, 15]) {
    for (let y = 5; y <= 13; y++) {
      const dy = y - boilerY;
      const rad = Math.sqrt(12.2 - dy * dy);
      if (rad < 0) continue;
      const hw = Math.floor(rad);
      for (let x = -hw; x <= hw; x++) v.set(x, y, bandZ, brass, "metal");
    }
  }

  // Steam dome, sand dome, rivets, safety valve
  v.box(-2, 12, -1, 2, 12, 3, "#2a2a30", "metal");
  v.cylinder(0, 13, 1, 2, 4, brass, "metal");
  v.cylinder(0, 12, 12, 1, 3, copper, "metal");
  v.set(-2, 13, 8, brass, "metal");
  v.set(-2, 14, 8, brass, "metal");

  for (let z = -6; z <= 22; z += 4) {
    v.set(3, 10, z, brass, "metal");
    v.set(-3, 10, z, brass, "metal");
  }

  // Flared smokestack
  const stackZ = 18;
  v.box(-2, 12, stackZ - 2, 2, 12, stackZ + 2, brass, "metal");

  for (let y = 13; y <= 19; y++) {
    const r = y < 15 ? 2 : y < 18 ? 3 : 4;
    for (let x = -r; x <= r; x++) {
      for (let z = stackZ - r; z <= stackZ + r; z++) {
        if (x * x + (z - stackZ) * (z - stackZ) <= r * r + 0.5) {
          v.set(x, y, z, y === 19 ? brass : "#1b1c22", "metal");
        }
      }
    }
  }

  // Front headlamp
  v.box(-1, 9, 25, 1, 9, 27, darkIron, "metal");
  v.box(-2, 10, 26, 2, 12, 27, darkIron, "metal");
  v.box(-2, 12, 26, 2, 12, 27, brass, "metal");
  for (const x of [-1, 0, 1]) {
    for (const y of [10, 11]) v.set(x, y, 28, "#ffd77a", "emissive");
  }
  v.box(-2, 10, 28, -2, 11, 28, brass, "metal");
  v.box(2, 10, 28, 2, 11, 28, brass, "metal");

  // Buffer beam, buffers, and angled cowcatcher
  v.box(-6, 5, 26, 6, 5, 26, "#17181d", "metal");
  v.box(-6, 4, 27, 6, 4, 27, "#14151a", "metal");
  v.box(-4, 5, 26, -3, 5, 29, "#2d2f36", "metal");
  v.box(3, 5, 26, 4, 5, 29, "#2d2f36", "metal");
  v.set(-3, 5, 29, brass, "metal");
  v.set(3, 5, 29, brass, "metal");

  for (const x of [-6, -4, -2, 0, 2, 4, 6]) {
    v.line(x, 4, 27, 0, 1, 34, "#30303a", "metal");
  }

  // Spoked wheels and side rods
  const driverZ = [10, 2, -6];

  for (const z of driverZ) {
    for (const x of [-4, 4]) {
      spokedWheel(x, 6, z, 4, 8, red, darkRed, brass);
    }
  }

  for (const z of [17, 23]) {
    for (const x of [-4, 4]) {
      spokedWheel(x, 4, z, 2, 6, "#8f2623", "#4b1b1b", brass);
    }
  }

  for (let i = 0; i < 14; i++) {}

  for (const x of [-5, 5]) {
    v.box(x, 5, -4, x, 6, 12, steel, "metal");
    for (const z of driverZ) v.set(x, 6, z + 2, brass, "metal");
    v.box(x, 3, 15, x, 4, 25, steel, "metal");
    v.set(x, 4, 18, brass, "metal");
    v.set(x, 4, 24, brass, "metal");
  }

  // Enclosed engineer's cab
  const cabBack = -24, cabFront = -14;
  v.box(-4, 5, cabBack, 4, 5, cabFront, "#1b140f", "matte");

  for (let z = cabBack; z <= cabFront; z++) {
    for (let y = 6; y <= 14; y++) {
      const post = z === -23 || z === -19 || z === -15;
      const window = z >= -22 && z <= -16 && y >= 9 && y <= 12;
      const col = post || !window ? cabGreen : glass;
      const mat = window ? "glass" : "matte";
      v.set(-4, y, z, col, mat);
      v.set(4, y, z, col, mat);
    }
  }

  for (let x = -4; x <= 4; x++) {
    for (let y = 6; y <= 14; y++) {
      const window = x >= -2 && x <= 2 && y >= 9 && y <= 12;
      v.set(x, y, cabBack, window ? glass : cabGreen, window ? "glass" : "matte");
    }
  }

  for (let x = -4; x <= 4; x++) {
    for (let y = 6; y <= 14; y++) {
      const window = x >= -2 && x <= 2 && x !== 0 && y >= 9 && y <= 12;
      v.set(x, y, cabFront, window ? glass : cabGreen, window ? "glass" : "matte");
    }
  }

  v.box(-4, 15, cabBack, 4, 15, cabFront, "#201612", "matte");
  v.box(-3, 16, cabBack + 1, 3, 16, cabFront - 1, "#201612", "matte");
  v.box(-2, 17, cabBack + 2, 2, 17, cabFront - 2, "#201612", "matte");
  v.box(-1, 18, cabBack + 3, 1, 18, cabFront - 3, "#201612", "matte");
  v.box(-1, 19, cabBack + 4, 1, 19, cabFront - 4, brass, "metal");

  // Open coal tender
  const tenderBack = -47, tenderFront = -30;

  v.box(-3, 5, tenderBack, 3, 5, tenderFront, wood, "matte");

  for (let z = tenderBack; z <= tenderFront; z++) {
    for (let y = 6; y <= 10; y++) {
      const col = y === 10 ? "#1b120d" : "#5a2e1c";
      v.set(-3, y, z, col, "matte");
      v.set(3, y, z, col, "matte");
    }
  }

  for (let x = -3; x <= 3; x++) {
    for (let y = 6; y <= 10; y++) {
      const col = y === 10 ? "#1b120d" : "#5a2e1c";
      v.set(x, y, tenderFront, col, "matte");
      v.set(x, y, tenderBack, col, "matte");
    }
  }

  for (const z of [-35, -42]) {
    for (const x of [-4, 4]) {
      spokedWheel(x, 5, z, 3, 7, "#8e242a", "#4f181d", brass);
    }
  }

  v.box(-2, 10, -46, 2, 11, -32, coal, "matte");
  v.box(-1, 12, -45, 1, 12, -33, lightCoal, "matte");

  for (let i = 0; i < 18; i++) {
    const x = Math.floor(Math.random() * 5) - 2;
    const z = Math.floor(Math.random() * 13) - 45;
    const y = 12 + Math.floor(Math.random() * 2);
    v.sphere(x, y, z, 1, Math.random() < 0.5 ? coal : lightCoal, "matte");
  }

  // Couplings
  v.box(-1, 5, -26, 1, 5, -29, "#17181d", "metal");
  v.box(-1, 5, -48, 1, 5, -49, "#17181d", "metal");

  // Steam plume drifting backward and upward
  const plume = [
    [0, 21, 16, 2, "#f4f4ef"],
    [1, 25, 12, 3, "#e6e6e1"],
    [-1, 29, 7, 3, "#d4d4d0"],
    [2, 33, 1, 4, "#f2f2ee"],
    [-2, 37, -6, 4, "#dcdcd8"],
    [1, 41, -13, 5, "#edeee9"],
    [0, 45, -20, 5, "#d3d3cf"]
  ];

  for (const [x, y, z, r, c] of plume) {
    v.sphere(x, y, z, r, c, "matte");
  }
}
function build(v) {
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const gravel = ["#8d867a", "#9a9388", "#7f786e", "#a39b8e", "#6f6a60", "#938b7f"];
  const grass = ["#5a8446", "#4e7a3d", "#689251", "#557f42", "#3f6b33", "#62924a"];
  const steamCols = ["#f5f5f5", "#e8e8e8", "#dcdcdc", "#cfd4d8", "#ffffff"];
  const coalCols = ["#17171a", "#232326", "#2e2e33", "#101013", "#3a3a40", "#4a4a52"];

  function hCyl(z0, z1, cx, cy, r0, r1) {
    for (let z = z0; z <= z1; z++) {
      const tt = z1 === z0 ? 0 : (z - z0) / (z1 - z0);
      const r = r0 + (r1 - r0) * tt;
      const rr = Math.ceil(r);
      for (let dy = -rr; dy <= rr; dy++) {
        for (let dx = -rr; dx <= rr; dx++) {
          if (dx * dx + dy * dy <= r * r + 0.25) {
            let c = "#26292e";
            if (dy > 1) c = "#34393e";
            else if (dy < -2) c = "#1a1c1f";
            if (Math.random() < 0.06) c = "#30353a";
            v.set(cx + dx, cy + dy, z, c, "metal");
          }
        }
      }
    }
  }

  function ring(z, cx, cy, r, color, mat) {
    for (let a = 0; a < 360; a += 10) {
      const rad = a * Math.PI / 180;
      v.set(cx + Math.round(r * Math.cos(rad)), cy + Math.round(r * Math.sin(rad)), z, color, mat || "metal");
    }
  }

  function faceDisc(z, cx, cy, r, color, mat) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (dx * dx + dy * dy <= r * r) v.set(cx + dx, cy + dy, z, color, mat);
      }
    }
  }

  function makeWheel(sign, cz, cy, r, rim) {
    const xs = sign < 0 ? [-4, -3] : [3, 4];
    for (const x of xs) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dz = -r; dz <= r; dz++) {
          const d = Math.sqrt(dy * dy + dz * dz);
          if (d <= r && d > r - 1.15) {
            v.set(x, cy + dy, cz + dz, d >= r - 0.45 ? "#2b2d30" : rim, "metal");
          }
        }
      }
    }
    for (let s = 0; s < 6; s++) {
      const ang = s * Math.PI / 3;
      for (let t = 1; t < r; t++) {
        const dy = Math.round(t * Math.sin(ang));
        const dz = Math.round(t * Math.cos(ang));
        for (const x of xs) v.set(x, cy + dy, cz + dz, rim, "metal");
      }
    }
    const x0 = Math.min(xs[0], xs[1]);
    const x1 = Math.max(xs[0], xs[1]);
    v.box(x0, cy - 1, cz - 1, x1, cy + 1, cz + 1, "#4a4d52", "metal");
    v.box(-4, cy, cz, 4, cy, cz, "#3a3d42", "metal");
    v.set(sign < 0 ? -4 : 4, cy, cz, "#c9973f", "metal");
  }

  // Ground
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      if (Math.abs(x) <= 13) continue;
      v.set(x, -1, z, pick(grass), "matte");
    }
  }

  // Ballast bed
  for (let z = -58; z <= 58; z++) {
    for (let x = -13; x <= 13; x++) {
      v.set(x, 0, z, pick(gravel), "matte");
      if (Math.random() < 0.08 && Math.abs(x) > 10) v.set(x, 1, z, pick(gravel), "matte");
    }
  }
  for (let z = -56; z <= 56; z += 2) {
    if (Math.random() < 0.6) {
      v.set(-14, 0, z, pick(gravel), "matte");
      v.set(14, 0, z + 1, pick(gravel), "matte");
    }
  }

  // Sleepers
  for (let z = -56; z <= 56; z += 4) {
    v.box(-8, 1, z, 8, 1, z, pick(["#6b4a2f", "#5e4029", "#755333", "#63462d"]), "matte");
    if (Math.random() < 0.5) v.set(-4 + Math.floor(Math.random() * 9), 1, z, "#4e3620", "matte");
  }

  // Twin steel rails along Z
  for (let z = -58; z <= 58; z++) {
    v.box(-4, 2, z, -2, 2, z, "#5c6066", "metal");
    v.set(-3, 3, z, "#c8ccd2", "metal");
    v.box(2, 2, z, 4, 2, z, "#5c6066", "metal");
    v.set(3, 3, z, "#c8ccd2", "metal");
  }

  // Low fences either side
  for (let z = -52; z <= 52; z += 13) {
    v.box(-18, 0, z, -18, 3, z, "#6b4a2f", "matte");
    v.box(18, 0, z, 18, 3, z, "#6b4a2f", "matte");
  }
  v.line(-18, 2, -52, -18, 2, 52, "#755333", "matte");
  v.line(-18, 1, -52, -18, 1, 52, "#6b4a2f", "matte");
  v.line(18, 2, -52, 18, 2, 52, "#755333", "matte");
  v.line(18, 1, -52, 18, 1, 52, "#6b4a2f", "matte");

  // Chassis, footplate, buffer beam
  v.box(-4, 12, -9, 4, 13, 24, "#1d1f23", "metal");
  v.box(-6, 14, -9, -6, 14, 24, "#2b2d30", "metal");
  v.box(6, 14, -9, 6, 14, 24, "#2b2d30", "metal");
  v.box(-6, 13, -9, -6, 13, 24, "#7a1f1c", "matte");
  v.box(6, 13, -9, 6, 13, 24, "#7a1f1c", "matte");

  v.box(-6, 11, 23, 6, 12, 23, "#8a1f1f", "matte");
  v.box(-6, 10, 23, 6, 10, 23, "#5e1714", "matte");
  v.box(-5, 11, 23, -3, 11, 24, "#4a4d52", "metal");
  v.box(3, 11, 23, 5, 11, 24, "#4a4d52", "metal");
  faceDisc(24, -4, 11, 2, "#c8ccd2", "metal");
  faceDisc(24, -4, 11, 1, "#6a6e76", "metal");
  faceDisc(24, 4, 11, 2, "#c8ccd2", "metal");
  faceDisc(24, 4, 11, 1, "#6a6e76", "metal");
  v.line(0, 11, 23, 0, 9, 25, "#3a3d42", "metal");

  // Angled slatted cowcatcher
  for (let z = 24; z <= 32; z++) {
    const top = 12 - (z - 24);
    const half = Math.max(0, 5 - Math.floor((z - 24) * 0.7));
    for (let x = -half; x <= half; x++) {
      for (let y = 4; y <= top; y++) {
        if (x % 2 === 0 || y === 4 || y === top) v.set(x, y, z, "#3a3d42", "metal");
      }
    }
  }
  v.line(-5, 12, 24, -2, 5, 31, "#22242a", "metal");
  v.line(5, 12, 24, 2, 5, 31, "#22242a", "metal");

  // Bogie frame
  v.box(-5, 9, 14, 5, 9, 21, "#23252a", "metal");
  v.box(-5, 10, 14, 5, 10, 21, "#2b2d31", "metal");

  // Driving, bogie and tender wheels
  [-1, 1].forEach((s) => {
    makeWheel(s, 9, 8, 4, "#a83226");
    makeWheel(s, 2, 8, 4, "#a83226");
    makeWheel(s, -5, 8, 4, "#a83226");
    makeWheel(s, 20, 6, 2, "#8f2a20");
    makeWheel(s, 15, 6, 2, "#8f2a20");
  });

  // Side rods and crank pins
  v.box(-5, 8, -5, -5, 8, 9, "#c8ccd2", "metal");
  v.box(5, 8, -5, 5, 8, 9, "#c8ccd2", "metal");
  [9, 2, -5].forEach((cz) => {
    v.box(-5, 7, cz - 1, -5, 9, cz + 1, "#8f939a", "metal");
    v.box(5, 7, cz - 1, 5, 9, cz + 1, "#8f939a", "metal");
  });
  v.box(-5, 6, 15, -5, 6, 20, "#c8ccd2", "metal");
  v.box(5, 6, 15, 5, 6, 20, "#c8ccd2", "metal");
  [15, 20].forEach((cz) => {
    v.box(-5, 5, cz - 1, -5, 7, cz + 1, "#8f939a", "metal");
    v.box(5, 5, cz - 1, 5, 7, cz + 1, "#8f939a", "metal");
  });
  v.line(-6, 9, 18, -5, 8, 9, "#a8adb5", "metal");
  v.line(6, 9, 18, 5, 8, 9, "#a8adb5", "metal");

  // Piston cylinders
  hCyl(16, 20, -6, 9, 2, 2);
  hCyl(16, 20, 6, 9, 2, 2);
  v.box(-8, 9, 20, -4, 9, 20, "#c9973f", "metal");
  v.box(4, 9, 20, 8, 9, 20, "#c9973f", "metal");

  // Boiler, squared firebox and brass bands
  hCyl(-6, 14, 0, 19, 5, 4);
  v.box(-5, 14, -9, 5, 24, -7, "#22242a", "metal");
  v.box(-5, 14, -9, 5, 15, -7, "#191b1f", "metal");
  ring(-5, 0, 19, 5, "#c9973f", "metal");
  ring(-4, 0, 19, 5, "#c9973f", "metal");
  ring(0, 0, 19, 5, "#c9973f", "metal");
  ring(1, 0, 19, 5, "#c9973f", "metal");
  ring(5, 0, 19, 5, "#c9973f", "metal");
  ring(6, 0, 19, 4, "#c9973f", "metal");
  ring(10, 0, 19, 4, "#c9973f", "metal");
  ring(11, 0, 19, 4, "#c9973f", "metal");
  ring(14, 0, 19, 4, "#c9973f", "metal");
  v.line(-4, 22, -5, -4, 22, 14, "#c9973f", "metal");
  v.line(4, 22, -5, 4, 22, 14, "#c9973f", "metal");

  // Smokebox and front door
  hCyl(15, 20, 0, 19, 4, 4);
  faceDisc(21, 0, 19, 4, "#33363c", "metal");
  faceDisc(21, 0, 19, 2, "#1c1e22", "metal");
  ring(21, 0, 19, 4, "#6a6e76", "metal");
  v.box(0, 18, 22, 0, 20, 22, "#c9973f", "metal");
  v.box(-1, 19, 22, 1, 19, 22, "#c9973f", "metal");

  // Steam and sand domes, whistle, safety valve, generator
  v.cylinder(0, 24, 3, 3, 1, "#c9973f", "metal");
  v.cylinder(0, 25, 3, 2, 2, "#c9973f", "metal");
  v.sphere(0, 28, 3, 2, "#d4a84a", "metal");
  v.cylinder(0, 24, 10, 2, 1, "#b8892e", "metal");
  v.cylinder(0, 25, 10, 1, 2, "#c9973f", "metal");
  v.sphere(0, 27, 10, 1, "#d4a84a", "metal");
  v.cylinder(-1, 24, 0, 1, 4, "#c9973f", "metal");
  v.cylinder(1, 24, 0, 1, 3, "#c9973f", "metal");
  v.cylinder(2, 24, -3, 1, 3, "#c9973f", "metal");
  v.cylinder(-2, 24, -3, 1, 2, "#b87333", "metal");

  // Flared smokestack
  v.cylinder(0, 24, 13, 1, 4, "#22242a", "metal");
  v.cylinder(0, 28, 13, 2, 2, "#26282e", "metal");
  v.cylinder(0, 30, 13, 3, 2, "#2e3138", "metal");
  v.cylinder(0, 32, 13, 2, 1, "#0f1113", "metal");

  // Headlamp with warm emissive lens
  v.box(-1, 24, 20, 1, 24, 21, "#22242a", "metal");
  v.box(-2, 25, 19, 2, 28, 21, "#b8892e", "metal");
  v.box(-2, 25, 19, 2, 25, 21, "#8a6a22", "metal");
  v.box(-1, 28, 20, 1, 28, 21, "#3a3d42", "metal");
  v.box(-1, 26, 22, 1, 27, 22, "#ffcf6e", "emissive");
  v.set(0, 26, 23, "#ffe9a8", "emissive");
  v.set(0, 27, 23, "#ffe9a8", "emissive");

  // Engineer's cab
  const cabGreen = "#2e4a32";
  v.box(-6, 15, -17, -6, 26, -9, cabGreen, "matte");
  v.box(6, 15, -17, 6, 26, -9, cabGreen, "matte");
  v.box(-6, 15, -9, -5, 26, -9, cabGreen, "matte");
  v.box(5, 15, -9, 6, 26, -9, cabGreen, "matte");
  v.box(-5, 25, -9, 5, 26, -9, cabGreen, "matte");
  v.box(-6, 15, -17, -3, 26, -17, cabGreen, "matte");
  v.box(3, 15, -17, 6, 26, -17, cabGreen, "matte");
  v.box(-2, 23, -17, 2, 26, -17, cabGreen, "matte");
  v.box(-2, 15, -17, 2, 17, -17, cabGreen, "matte");
  v.box(-2, 18, -17, 2, 22, -17, "#bfe8f5", "glass");
  v.box(-5, 14, -16, 5, 14, -10, "#6b4a2f", "matte");

  for (let zz = -15; zz <= -11; zz++) {
    for (let yy = 20; yy <= 24; yy++) {
      v.set(-6, yy, zz, "#bfe8f5", "glass");
      v.set(6, yy, zz, "#bfe8f5", "glass");
    }
  }
  v.box(-6, 19, -15, -6, 19, -11, "#1d3323", "matte");
  v.box(-6, 25, -15, -6, 25, -11, "#1d3323", "matte");
  v.box(6, 19, -15, 6, 19, -11, "#1d3323", "matte");
  v.box(6, 25, -15, 6, 25, -11, "#1d3323", "matte");
  v.box(-6, 16, -16, -6, 16, -10, "#243d2a", "matte");
  v.box(6, 16, -16, 6, 16, -10, "#243d2a", "matte");
  v.box(-6, 15, -13, -6, 19, -13, "#1d3323", "matte");
  v.box(6, 15, -13, 6, 19, -13, "#1d3323", "matte");

  // Backhead, glowing fire door and controls
  v.box(-3, 15, -10, 3, 23, -10, "#22242a", "metal");
  v.box(-2, 17, -11, 2, 21, -11, "#3a3d42", "metal");
  v.box(-1, 18, -11, 1, 20, -11, "#ff7a33", "emissive");
  v.box(-1, 15, -13, 1, 18, -13, "#2b2d30", "metal");
  v.line(-2, 16, -13, -2, 20, -13, "#c8ccd2", "metal");
  v.line(2, 16, -13, 2, 19, -13, "#c8ccd2", "metal");
  v.set(-2, 20, -13, "#8a1f1f", "matte");
  v.set(2, 19, -13, "#c9973f", "metal");

  // Arched cab roof
  v.box(-7, 27, -17, 7, 27, -9, "#3b2320", "matte");
  v.box(-6, 28, -17, 6, 28, -9, "#40261f", "matte");
  v.box(-5, 29, -17, 5, 29, -9, "#452a22", "matte");
  v.box(-3, 30, -17, 3, 30, -9, "#4d2f25", "matte");

  // Cab steps
  v.box(-7, 11, -13, -7, 11, -12, "#5e4029", "matte");
  v.box(-8, 8, -13, -8, 8, -12, "#5e4029", "matte");
  v.box(-9, 5, -13, -9, 5, -12, "#5e4029", "matte");
  v.box(7, 11, -13, 7, 11, -12, "#5e4029", "matte");
  v.box(8, 8, -13, 8, 8, -12, "#5e4029", "matte");
  v.box(9, 5, -13, 9, 5, -12, "#5e4029", "matte");
  v.line(-6, 10, -13, -9, 5, -13, "#3a3d42", "metal");
  v.line(6, 10, -13, 9, 5, -13, "#3a3d42", "metal");

  // Coupling to tender
  v.box(-1, 13, -19, 1, 13, -17, "#3a3d42", "metal");
  v.set(0, 12, -18, "#c9973f", "metal");
  v.set(0, 13, -18, "#c9973f", "metal");

  // Open coal tender
  v.box(-5, 13, -31, 5, 13, -19, "#1d1f23", "metal");
  v.box(-6, 14, -31, -6, 14, -19, "#2b2d30", "metal");
  v.box(6, 14, -31, 6, 14, -19, "#2b2d30", "metal");
  v.box(-6, 16, -31, -6, 22, -19, cabGreen, "matte");
  v.box(6, 16, -31, 6, 22, -19, cabGreen, "matte");
  v.box(-5, 16, -19, 5, 22, -19, cabGreen, "matte");
  v.box(-5, 16, -31, 5, 22, -31, cabGreen, "matte");
  v.box(-5, 15, -30, 5, 15, -20, "#141416", "matte");
  v.box(-6, 23, -31, -6, 23, -19, "#8a1f1f", "matte");
  v.box(6, 23, -31, 6, 23, -19, "#8a1f1f", "matte");
  v.box(-5, 23, -19, 5, 23, -19, "#8a1f1f", "matte");
  v.box(-5, 23, -31, 5, 23, -31, "#8a1f1f", "matte");
  v.box(-6, 19, -29, -6, 19, -21, "#8a1f1f", "matte");
  v.box(6, 19, -29, 6, 19, -21, "#8a1f1f", "matte");
  v.box(-7, 17, -25, -7, 18, -24, "#c9973f", "metal");
  v.box(7, 17, -25, 7, 18, -24, "#c9973f", "metal");

  // Heaped, textured coal
  for (let x = -5; x <= 5; x++) {
    for (let z = -30; z <= -20; z++) {
      const d = Math.sqrt(x * x + (z + 25) * (z + 25));
      const h = 18 + Math.max(0, 4 - Math.floor(d));
      for (let y = 16; y <= h; y++) {
        let c = pick(coalCols);
        if (y === h && Math.random() < 0.25) c = "#5a5a63";
        v.set(x, y, z, c, "matte");
      }
    }
  }
  for (let i = 0; i < 50; i++) {
    const x = -4 + Math.floor(Math.random() * 9);
    const z = -29 + Math.floor(Math.random() * 9);
    const d = Math.sqrt(x * x + (z + 25) * (z + 25));
    const h = 18 + Math.max(0, 4 - Math.floor(d));
    if (Math.random() < 0.6) v.set(x, h + 1, z, pick(["#3a3a40", "#4a4a52", "#5a5a63"]), "matte");
  }

  // Tender wheels, rear beam, buffers and tail lamp
  [-1, 1].forEach((s) => {
    makeWheel(s, -22, 7, 3, "#35543c");
    makeWheel(s, -29, 7, 3, "#35543c");
  });
  v.box(-6, 11, -32, 6, 12, -32, "#8a1f1f", "matte");
  v.box(-6, 10, -32, 6, 10, -32, "#5e1714", "matte");
  v.box(-5, 11, -33, -3, 11, -32, "#4a4d52", "metal");
  v.box(3, 11, -33, 5, 11, -32, "#4a4d52", "metal");
  faceDisc(-33, -4, 11, 2, "#c8ccd2", "metal");
  faceDisc(-33, -4, 11, 1, "#6a6e76", "metal");
  faceDisc(-33, 4, 11, 2, "#c8ccd2", "metal");
  faceDisc(-33, 4, 11, 1, "#6a6e76", "metal");
  v.box(-1, 22, -32, 1, 23, -32, "#8a6a22", "metal");
  v.box(-1, 22, -33, 1, 22, -33, "#ff6a33", "emissive");
  v.box(-7, 11, -26, -7, 11, -25, "#5e4029", "matte");
  v.box(7, 11, -26, 7, 11, -25, "#5e4029", "matte");

  // Cylinder-cock steam wisps
  v.sphere(-6, 7, 19, 2, "#eeeeee", "matte");
  v.sphere(6, 7, 19, 2, "#eeeeee", "matte");
  v.sphere(-6, 10, 18, 1, "#f5f5f5", "matte");
  v.sphere(6, 10, 18, 1, "#f5f5f5", "matte");

  // Billowing plume drifting backward and upward
  for (let i = 0; i < 13; i++) {
    const cy = 33 + i * 3;
    const cz = 13 - i * 2 - (i % 2);
    const cx = Math.round(Math.sin(i * 0.8) * 2);
    const r = 2 + Math.floor(i / 3);
    v.sphere(cx, cy, cz, r, pick(steamCols), "matte");
    if (i % 2 === 0) v.sphere(cx + 3, cy + 1, cz - 1, 2, pick(steamCols), "matte");
    if (i > 3) v.sphere(cx - 3, cy + 2, cz - 2, 2, pick(steamCols), "matte");
  }
}
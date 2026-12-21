function build(v) {
  const bg = "#cc3322"; // locomotive body colour

  // ----- 1. Railway bed and tracks -----
  // ground & ballast
  for (let x = -64; x <= 64; x++) {
    v.set(x, 0, 0, bg, "matte");
    v.set(x, -1, 0, "#555", "matte");
    v.set(x, 1, 0, "#555", "matte");
  }
  // wooden crossties
  for (let x = -64; x <= 64; x += 4) {
    for (let y = -2; y <= 2; y += 1) {
      v.set(x, y, 0, "#8B4513", "matte");
      v.set(x + 1, y, 0, "#8B4513", "matte");
    }
  }
  // twin steel rails
  const railY = 2;
  for (let x = -64; x <= 64; x += 8) {
    v.set(x, railY, 0, bg, "metal");
    v.set(x + 4, railY, 0, bg, "metal");
    v.set(x, railY + 1, 0, bg, "metal");
    v.set(x + 4, railY + 1, 0, bg, "metal");
  }

  // ----- 2. Cowcatcher -----
  v.set(0, railY - 4, -3, "#777777", "matte");
  v.set(1, railY - 4, -3, "#777777", "matte");
  v.set(2, railY - 4, -2, "#777777", "matte");
  v.set(1, railY - 3, -3, "#777777", "matte");
  v.set(2, railY - 3, -2, "#777777", "matte");

  // ----- 3. Boiler -----
  const boilerX = 0;
  const boilerY = railY + 6;
  const boilerZ = 0;
  const boilerR = 5;
  v.cylinder(boilerX, boilerY, boilerZ,
            boilerX, boilerY + 12, boilerZ + 4,
            "black", "metal");

  // ----- 4. Smokestack -----
  const smokestackX = 0;
  const smokestackY = railY + 8;
  const smokestackZ = -3;
  // metal column
  v.set(smokestackX, smokestackY, smokestackZ, "#666666", "metal");
  // flared top: wide box
  v.box(smokestackX, smokestackY, smokestackZ,
         smokestackX + 4, smokestackY + 4, smokestackZ + 4,
         "#666666", "metal");

  // ----- 5. Driving wheels -----
  const wheelR = 1;
  // left wheel (near front)
  v.set(wheelR, smokestackY, smokestackZ - 2, "#a52a2a", "metal");
  // right wheel (rear)
  v.set(wheelR + 2, smokestackY, smokestackZ - 2, "#a52a2a", "metal");

  // ----- 6. Cab with glass windows -----
  const cabPos = { x: -2, y: smokestackY, z: smokestackZ };
  v.set(cabPos.x, cabPos.y, cabPos.z, "#0000FF", "glass");
  // side arch roof ridge
  v.set(cabPos.x + 1, cabPos.y, cabPos.z, "#0000FF", "matte");
  v.set(cabPos.x, cabPos.y + 1, cabPos.z, "#0000FF", "matte");

  // ----- 7. Coal tender (open wood box) -----
  const tenderY = smokestackY - 2;
  const tenderZ = smokestackZ;
  v.set(tenderY, tenderY, tenderZ, "#464848", "matte");
  v.set(tenderY, tenderY, tenderZ + 1, "#464848", "matte");
  v.set(tenderY + 1, tenderY, tenderZ, "#464848", "matte");
  v.set(tenderY + 2, tenderY, tenderZ + 1, "#464848", "matte");
}
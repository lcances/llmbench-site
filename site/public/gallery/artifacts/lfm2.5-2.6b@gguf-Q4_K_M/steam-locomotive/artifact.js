function build(v) {
  // Constants for colors
  const GRAVEL = "#a870c9";
  const STEEL = "#999999";
  const IRON = "#1a2a2a";
  const BRASS = "#b0c4de";
  const BLACK = "#2c3e50";
  const HEADLAMP = "#ffcc00";
  const COAL = "#2b1810";
  const WOOD = "#8b5a2b";
  
  // 1. Railway Bed & Tracks (y = 0)
  // Gravel ballast covering the front of the trackbed
  v.box(-35, 0, 20, 0, 4, 20, GRAIL);  // front gravel patch
  
  // Twin parallel steel rails running along the track (z axis)
  v.cylinder(-25, 0, 20, 12, 4, 10, STEEL);         // rear rail
  v.cylinder(10, 0, 20, 12, 4, 18, STEEL);           // front rail
  
  // Cows crossties / wooden sleepers (horizontal)
  v.box(-20, 0, 15, 1, 0, 1, WOOD);    // continuous front row
  v.box(0, 0, 10, 2, 0, 3, WOOD);       // middle row
  v.box(10, 0, 12, 3, 0, 2, WOOD);      // rear row
  
  // 2. Cowcatcher & Chassis (front of the train)
  // Dark iron frame running the length of the cowcatcher
  v.cylinder(42, 80, 55, 14, 18, 60, IRON);  // rump of the cowcatcher
  // Angled front cowcatcher
  v.cylinder(45, 95, 57, 12, 22, 50, IRON);   // angled forward frame
  
  // Hollow cowcatcher body (tapered wedge)
  v.hollowBox(43, 94, 54, 10, 30, 0, IRON); // cowcatcher shell
  
  // Buffer beam under the cowcatcher
  v.box(44, 95, 62, 6, 2, 1, IRON);
  
  // 3. Boiler & Brass Fittings (center of locomotive)
  // Main boiler cylinder
  v.cylinder(-5, 0, 25, 6, 55, BLACK, IRON);  // central iron boiler
  
  // Brass bands stacked horizontally
  v.cylinder(-4, 0, 27, 5, 40, BLACK, BRASS);
  v.cylinder(-3, 0, 26, 6, 40, BLACK, BRASS);
  v.cylinder(-2, 0, 25, 5, 40, BLACK, BRASS);
  
  // Steam dome (small cylinder on top)
  v.cylinder(-2, -15, 26, 5, 20, 1, BLACK);
  
  // Emissive headlamp (warm glowing lanish at front)
  v.sphere(-3, -28, 26, 4, HEADLAMP, 'emissive');
  
  // 4. Smokestack & Steam Plume (rear-most, trailing end)
  // Tall flared smokestack
  v.cylinder(48, 4, 55, 10, 35, BLACK, STEEL);
  
  // 3D steam plume using multiple lines (drifting back and upward)
  for (let i = 0; i < 20; i++) {
    const angle = Math.radians((i * 8) % 360);  // spiraling drift
    const z = -8 + i * 2;                        // receding backward
    const y = 5 + i * 0.8;                      // rising upward
    const r = 12 + i * 0.3;                     // cone widening slightly
    // Create a voxel line segment for the plume
    v.line(48, y, z, 50, y + 4, z - 10);
  }
  
  // 5. Driving Wheels & Rods (rear of the locomotive)
  // Left driving wheel (rear caster wheels area)
  let wheelCenter = [-12, -12, 45];
  v.box(-15, -14, 13, 0, 1, 1, '#c0392b'); // red driving wheel rim
  
  // Brass spokes radiating from center
  for (let r = 0.5; r <= 1.3; r += 0.15) {
    v.line(wheelCenter[0], wheelCenter[1] + r, 45, wheelCenter[2], wheelCenter[2] - r, BRASS);
  }
  
  // Right driving wheel (slightly offset on the right side)
  const rgWheelCenter = [18, -12, 45];
  v.box(12, -14, 17, 0, 1, 1, '#c0392b');
  for (let r = 0.5; r <= 1.3; r += 0.15) {
    v.line(rgWheelCenter[0], rgWheelCenter[1] + r, 45, rgWheelCenter[2], rgWheelCenter[2] - r, BRASS);
  }
  
  // Side rods connecting the two wheels
  v.line(-12, -14, 15, 20, 48, 0, STEEL);
  v.line(18, -14, 20, 22, 44, 0, STEEL);
  
  // 6. Cab & Tender (engineer's cab and open coal tender)
  // Cab body (brick red)
  v.box(-8, -18, 20, 15, 6, 2, 'brick');
  
  // Arched roof (slanted using cylinder)
  v.cylinder(-5, -22, 18, 10, 15, BLACK, MATTE); // roof slope
  
  // Glass windows (top and sides)
  v.box(-12, -24, 17, 18, 1, 3, 'glass');
  v.box(-16, -26, 19, 25, 1, 4, 'glass');
  
  // Coupling between cab and tender (open back section)
  v.box(-18, -22, 30, 10, 3, 1, 'matte');
  
  // Coal tender (filled with dark heaped coal)
  v.box(-30, -14, 35, 15, 3, 6, COAL);
  v.cylinder(-32, -16, 33, 9, 10, COAL, 'matte'); // coal heap
  
  // Additional: engineer's small window above cab
  v.hollowBox(-7, -14, 15, 4, 1, 3, 'glass');
}
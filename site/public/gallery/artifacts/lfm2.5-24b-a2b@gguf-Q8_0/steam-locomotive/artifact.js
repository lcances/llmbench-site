function build(v) {
  const GRAVEL = '#8a8075';
  const WOOD = '#5a3a1f';
  const METAL_RAIL = '#555555';
  const COAL = '#1a1a1a';
  const IRON_BOILER = '#333333';
  const BRASS = '#cf9e5c';
  const STEEL_ROD = '#666666';
  const GLASS = '#e0f0ffcc';
  const RED_WHEEL = '#cc0000';

  // ---- Railway bed & track ----
  // Ballast: gravel bed at ground level (y=0)
  v.box(-40, 0, -45, 40, 1, -46);

  // Wooden cross-ties (sleepers) perpendicular to the tracks
  const sleeperZ = [-14, -10, -6, -2, 2, 6, 10, 14];
  for (const z of sleeterZ) {
    v.box(-12, 1, z - 1, 12, 3, z + 1);
  }

  // Twin parallel metal steel rails along the Z axis
  v.box(-12, 1, -45, -11, 4, 45);
  v.box(12, 1, -45, 11, 4, 45);

  // ---- Coal tender (rear of locomotive) ----
  // Open wooden platform
  v.box(-18, 3, -16, -8, 5, 12);
  // Heaped dark coal pile with subtle organic texture
  for (let i = 0; i < 10; i++) {
    const cx = -13 + Math.random() * 5 - 2.5;
    const cz = -6 + Math.random() * 4 - 2;
    v.set(Math.round(cx), Math.round(1), Math.round(cz), COAL);
  }

  // ---- Cab and engineer's enclosed workspace ----
  // Cab walls
  v.box(-8, 7, -12, 5, 14, -14);
  // Arched roof (two spherical arches)
  v.sphere(-2, 13, -3, 4);
  v.sphere(4, 13, -3, 4);
  // Glass windows with glass material
  v.set(-5, 9, -3, GLASS, 'glass');
  v.set(-6, 10, 2, GLASS, 'glass');

  // ---- Boiler & brass fittings ----
  // Dark iron cylindrical boiler (hollow box approximating the shell)
  v.hollowBox(-12, 15, -20, 12, 23, 22, IRON_BOILER, 'metal');
  // Metallic brass bands wrapped around the boiler body
  v.set(-11, 17, -14, 11, 17, 14, BRASS);
  v.set(0, 21, -6, 0, 21, 6, BRASS);
  v.set(-8, 22, 0, -8, 22, 10, BRASS);
  // Steam dome on top of the boiler
  v.sphere(0, 24, 20, 7);
  // Emissive warm front headlamp
  v.set(1, 25, 23, '#ffee88', 'emissive');

  // ---- Smokestack & steam plume ----
  v.box(-2, 27, -3, 3, 32, -2);
  v.box(-1, 33, 0, 1, 34, 1);

  v.set(0, 30, 24, '#ffffff', 'emissive');
  v.set(1, 31, 25, '#d9d9d9');
  v.set(-2, 29, 23, '#a8a8a8');

  // ---- Driving wheels & connecting rods ----
  // Left front bogie (spoked wheels)
  v.set(-5, 20, -3, -4, 22, 5);
  v.set(-4, 21, -2, RED_WHEEL);
  v.set(-6, 22, -1, RED_WHEEL);
  v.set(-4, 22, 3, RED_WHEEL);
  v.set(-6, 21, -3, RED_WHEEL);

  // Right front bogie (spoked wheels)
  v.set(5, 20, -3, 4, 22, 5);
  v.set(7, 23, 2, RED_WHEEL);
  v.set(5, 22, 5, RED_WHEEL);
  v.set(7, 21, -3, RED_WHEEL);

  // Steel side rods connecting the two bogies
  for (const x of [-3, 3]) {
    v.set(x, 20, -3, x, 20, -3);
    v.set(x, 20, 5, x, 20, 5);
  }

  // ---- Front buffer beam & angled cowcatcher ----
  // Buffer beam (metal horizontal frame)
  v.box(-8, 19, -4, 8, 20, -5);
  // Angled dark iron cowcatcher front assembly
  v.set(0, 20, 12, '#444444', 'metal');
  v.set(1, 22, 14, '#444444', 'metal');

  // ---- Cab roof cap ----
  v.set(-4, 14, 17, 5, 15, 17);
}
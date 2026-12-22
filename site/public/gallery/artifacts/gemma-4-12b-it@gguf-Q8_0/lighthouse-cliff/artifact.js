function build(v) {
  // --- Configuration & Colors ---
  const colors = {
    waterDeep: "#004d7a",
    waterShallow: "#007ead",
    foam: "#ffffff",
    rockDark: "#2c3e50",
    rockGrey: "#5d6d7e",
    rockTan: "#85929e",
    grass: "#4a7c44",
    lhRed: "#c0392b",
    lhWhite: "#ecf0f1",
    wood: "#795548",
    metal: "#34495e",
    glass: "#a9cce3",
    beacon: "#ffcc00"
  };

  // --- Ocean ---
  // Deep water
  v.box(-64, -2, -64, 64, 0, 64, colors.waterDeep, "glass");
  // Shallow layer
  v.box(-64, 0, -64, 64, 1, 64, colors.waterShallow, "glass");
  // White foam cresting near the cliff (crude approximation of shoreline)
  for (let i = 0; i < 50; i++) {
    const x = -40 + Math.random() * 40;
    const z = -40 + Math.random() * 80;
    v.box(Math.floor(x), 1, Math.floor(z), Math.floor(x), 2, Math.floor(z), colors.foam, "matte");
  }

  // --- Craggy Rocky Cliff ---
  // Base rock mass
  for (let i = 0; i < 300; i++) {
    const x = -40 + Math.random() * 60;
    const z = -40 + Math.random() * 80;
    const y = Math.random() * 45;
    const size = 2 + Math.floor(Math.random() * 4);
    const color = Math.random() > 0.5 ? colors.rockDark : (Math.random() > 0.5 ? colors.rockGrey : colors.rockTan);
    v.box(Math.floor(x), Math.floor(y), Math.floor(z), Math.floor(x) + size, Math.floor(y) + size, Math.floor(z) + size, color, "matte");
  }
  // Top of cliff (grass and flatter rocks)
  for (let i = 0; i < 100; i++) {
    const x = -30 + Math.random() * 30;
    const z = -30 + Math.random() * 50;
    const y = 40 + Math.random() * 5;
    const color = Math.random() > 0.7 ? colors.grass : colors.rockTan;
    v.box(Math.floor(x), Math.floor(y), Math.floor(z), Math.floor(x) + 1, Math.floor(y) + 1, Math.floor(z) + 1, color, "matte");
  }

  // --- Striped Lighthouse Tower ---
  const lhX = -10;
  const lhZ = -20;
  const lhBaseY = 40;
  const lhHeight = 50;
  const lhRadius = 3;

  // Body with red and white stripes
  for (let y = lhBaseY; y < lhBaseY + lhHeight; y++) {
    const color = (Math.floor((y - lhBaseY) / 4) % 2 === 0) ? colors.lhWhite : colors.lhRed;
    // Simple cylinder approximation with rings or a series of boxes
    for (let x = -lhRadius; x <= lhRadius; x++) {
      for (let z = -lhRadius; z <= lhRadius; z++) {
        if (x * x + z * z <= lhRadius * lhRadius) {
          v.set(lhX + x, y, lhZ + z, color, "matte");
        }
      }
    }
    // Windows
    if (y % 8 === 0 && y > lhBaseY + 10) {
      v.clear(lhX, y, lhZ + lhRadius, "matte");
      v.set(lhX, y, lhZ + lhRadius, colors.glass, "glass");
    }
  }

  // Recessed Doorway
  v.box(lhX - 1, lhBaseY, lhZ + lhRadius - 1, lhX + 1, lhBaseY + 4, lhZ + lhRadius, colors.rockDark, "matte");
  v.clear(lhX, lhBaseY + 1, lhZ + lhRadius - 1, "matte");
  v.clear(lhX, lhBaseY + 2, lhZ + lhRadius - 1, "matte");
  v.clear(lhX, lhBaseY + 3, lhZ + lhRadius - 1, "matte");

  // Observation Gallery
  const galleryY = lhBaseY + lhHeight - 5;
  v.hollowBox(lhX - 5, galleryY, lhZ - 5, lhX + 5, galleryY + 1, lhZ + 5, colors.lhWhite, "matte");
  // Railing
  for (let i = -5; i <= 5; i++) {
    v.line(lhX + i, galleryY + 1, lhZ - 5, lhX + i, galleryY + 3, lhZ - 5, colors.lhWhite, "matte");
    v.line(lhX - 5, galleryY + 1, lhX - 5, galleryY + 3, lhZ + i, colors.lhWhite, "matte");
    v.line(lhX + 5, galleryY + 1, lhX + 5, galleryY + 3, lhZ + i, colors.lhWhite, "matte");
  }

  // Lantern Room
  const lanternY = galleryY + 4;
  // Glass housing
  for (let y = lanternY; y < lanternY + 6; y++) {
    for (let x = -lhRadius - 1; x <= lhRadius + 1; x++) {
      for (let z = -lhRadius - 1; z <= lhRadius + 1; z++) {
        if (x * x + z * z <= (lhRadius + 1) * (lhRadius + 1)) {
          v.set(lhX + x, y, lhZ + z, colors.glass, "glass");
        }
      }
    }
  }
  // Beacon Core
  v.cylinder(lhX, lanternY + 1, lhZ, 1.5, 4, colors.beacon, "emissive");
  // Metal Cap
  v.box(lhX - 3, lanternY + 6, lhZ - 3, lhX + 3, lanternY + 8, lhZ + 3, colors.metal, "metal");

  // --- Keeper's Cottage ---
  const cotX = 10;
  const cotZ = -15;
  const cotY = 38;
  // Walls
  v.box(cotX - 4, cotY, cotZ - 4, cotX + 4, cotY + 6, cotZ + 4, colors.rockGrey, "matte");
  // Timber Framing (accents)
  v.box(cotX - 4, cotY, cotZ - 4, cotX - 3, cotY + 6, cotZ + 4, colors.wood, "matte");
  v.box(cotX + 3, cotY, cotZ - 4, cotX + 4, cotY + 6, cotZ + 4, colors.wood, "matte");
  // Lit Window
  v.box(cotX - 1, cotY + 2, cotZ + 1, cotX + 1, cotY + 4, cotZ + 3, colors.beacon, "emissive");
  // Pitched Roof
  for (let y = cotY + 6; y < cotY + 11; y++) {
    const halfWidth = 5 - (y - (cotY + 6));
    v.box(cotX - halfWidth, y, cotZ - 4, cotX + halfWidth, y + 1, cotZ + 4, colors.rockTan, "matte");
  }

  // --- Jetty ---
  const jettyStartX = 5;
  const jettyStartY = 1; // Floating/Sinking into water
  const jettyStartZ = -10;
  for (let i = 0; i < 15; i++) {
    // Planks
    v.box(jettyStartX + i, jettyStartY, jettyStartZ + i, jettyStartX + i + 1, jettyStartY + 1, jettyStartZ + i + 1, colors.wood, "matte");
    // Support Beams (underwater/shallow)
    if (i % 4 === 0) {
      v.box(jettyStartX + i, jettyStartY - 2, jettyStartZ + i, jettyStartX + i + 1, jettyStartY, jettyStartZ + i + 1, colors.wood, "matte");
    }
  }
}
function build(v) {
    // --- Configuration Constants ---
    const WATER_COLOR = "#00aacc";
    const FOAM_COLOR = "#ffffff";
    const STONE_COLOR = "#888888";
    const BASALT_COLOR = "#333333";
    const GRASS_COLOR = "#55aa55";
    const LIGHTHOUSE_RED = "#cc3322";
    const LIGHTHOUSE_WHITE = "#ffffff";
    const GLASS_COLOR = "#aaddff";
    const METAL_COLOR = "#666666";
    const EMISSIVE_LIGHT = "#ffff00";

    // --- 1. Ocean & Base Layer (y=0) ---
    const WATER_DEPTH = 30;
    v.hollowBox(-64, 0, -64, 64, WATER_DEPTH, 64, GLASS_COLOR, "glass");

    // Sea Foam cresting (using layer above water)
    v.box(-60, 1, -60, 60, 2, 60, GLASS_COLOR, "glass");
    v.clear(-56, 1, -56);
    v.clear(56, 1, -56);
    v.clear(-56, 1, 56);
    v.clear(56, 1, 56); // Creates a crest effect near the top

    // --- 2. Rocky Cliff & Base Structure ---
    // Main cliff mass (asymmetric)
    v.hollowBox(-40, 0, -40, 40, 60, 40, STONE_COLOR, "matte");
    // Add crags using smaller placements/carvings on top
    v.box(-50, 60, -50, -40, 80, -40, BASALT_COLOR, "matte");
    v.box(40, 60, 40, 50, 80, 40, BASALT_COLOR, "matte");

    // Coastal Grass on top
    v.box(-50, 128, -50, 50, 128, 40, GRASS_COLOR, "matte");

    // --- 3. Lighthouse Tower ---
    const TOWER_X = 0;
    const TOWER_Z = 0;
    const TOWER_HEIGHT = 80;
    const TOWER_RADIUS = 6;

    // Main cylindrical body
    v.cylinder(TOWER_X, 1, TOWER_Z, TOWER_RADIUS, TOWER_HEIGHT, STONE_COLOR, "matte");

    // Apply horizontal stripes (simulated by alternating thin layers)
    const STRIPE_THICKNESS = 2;
    for (let y = 1; y < TOWER_HEIGHT; y += STRIPE_THICKNESS) {
        if (y % (STRIPE_THICKNESS * 2) === 0) {
            // Red Stripe
            v.box(TOWER_X - TOWER_RADIUS, y, TOWER_Z - TOWER_RADIUS, TOWER_X + TOWER_RADIUS, y + STRIPE_THICKNESS, TOWER_Z + TOWER_RADIUS, LIGHTHOUSE_RED, "matte");
        } else {
            // White Stripe
            v.box(TOWER_X - TOWER_RADIUS, y, TOWER_Z - TOWER_RADIUS, TOWER_X + TOWER_RADIUS, y + STRIPE_THICKNESS, TOWER_Z + TOWER_RADIUS, LIGHTHOUSE_WHITE, "matte");
        }
    }

    // Recessed Doorway (at mid-height for structure)
    v.clear(TOWER_X - 2, 10, TOWER_Z - 2);
    v.clear(TOWER_X + 2, 10, TOWER_Z - 2);

    // Small Glass Windows on Tower
    v.box(TOWER_X - 3, 20, TOWER_Z + 3, TOWER_X - 2, 22, TOWER_Z + 4, GLASS_COLOR, "glass");
    v.box(TOWER_X + 2, 20, TOWER_Z + 3, TOWER_X + 3, 22, TOWER_Z + 4, GLASS_COLOR, "glass");

    // Observation Gallery Railing (Top section)
    v.hollowBox(TOWER_X - 7, 80, TOWER_Z - 7, TOWER_X + 7, 120, TOWER_Z + 7, METAL_COLOR, "metal");


    // --- 4. Lantern Room & Beacon ---
    const LANTERN_Y = 120;
    v.hollowBox(TOWER_X - 4, LANTERN_Y, TOWER_Z - 4, TOWER_X + 4, LANTERN_Y + 10, TOWER_Z + 4, GLASS_COLOR, "glass");

    // Lantern Cap (Dark Metal)
    v.box(TOWER_X - 5, LANTERN_Y + 10, TOWER_Z - 5, TOWER_X + 5, LANTERN_Y + 12, TOWER_Z + 5, METAL_COLOR, "metal");

    // Emissive Beacon Core (inside the lantern room)
    v.box(TOWER_X - 2, LANTERN_Y + 3, TOWER_Z, TOWER_X + 2, LANTERN_Y + 7, TOWER_Z + 3, EMISSIVE_LIGHT, "emissive");


    // --- 5. Keeper's Cottage & Jetty ---
    const COTTAGE_X = -30;
    const COTTAGE_Z = -20;
    const COTTAGE_Y_BASE = 1;
    const COTTAGE_HEIGHT = 40;

    // Cottage Body (Stone and Timber mix)
    v.box(COTTAGE_X, COTTAGE_Y_BASE, COTTAGE_Z, COTTAGE_X + 10, COTTAGE_Y_BASE + COTTAGE_HEIGHT, COTTAGE_Z + 10, STONE_COLOR, "matte");

    // Pitched Roof (simple box approximation for roof effect)
    v.box(COTTAGE_X - 1, COTTAGE_Y_BASE + COTTAGE_HEIGHT, COTTAGE_Z - 1, COTTAGE_X + 11, COTTAGE_Y_BASE + COTTAGE_HEIGHT + 2, COTTAGE_Z + 11, STONE_COLOR, "matte");

    // Lit Window (warm color)
    v.box(COTTAGE_X + 2, COTTAGE_Y_BASE + 15, COTTAGE_Z + 3, COTTAGE_X + 5, COTTAGE_Y_BASE + 20, COTTAGE_Z + 5, "#ffaa66", "matte");


    // Weathered Wooden Jetty (down by water)
    v.box(COTTAGE_X - 15, 0, COTTAGE_Z - 5, COTTAGE_X + 15, 1, COTTAGE_Z, COTTAGE_X + 15, 5, "#8b4513", "matte");
}
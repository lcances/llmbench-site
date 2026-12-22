function build(v) {
    // --- Configuration ---
    const LIGHTHOUSE_CENTER_X = 5;
    const LIGHTHOUSE_CENTER_Z = -10;
    const CLIFF_BASE_Y = 0;
    const TOWER_RADIUS = 2;
    const TOWER_BASE_Y = 5;

    // Colors & Materials
    const C_WATER_TEAL = "#0088aa"; // Translucent Aqua
    const C_FOAM = "#ffffff";       // White Foam
    const M_GLASS = "glass";
    const M_WATER = "matte"; // Used to simulate water density structure
    const M_STONE_DARK = "matte";
    const M_STONE_LIGHT = "matte";
    const M_GRASS = "matte";
    const M_WOOD = "matte";
    const M_METAL = "metal";
    const M_EMISSIVE = "emissive";

    const COLOR_DARK_BASALT = "#222222";
    const COLOR_LIGHT_STONE = "#AAAAAA";
    const COLOR_RED = "#cc3333";
    const COLOR_WHITE = "#ffffff";
    const COLOR_GRASS = "#557733";
    const COLOR_TIMBER = "#8b4513";
    const COLOR_COTTAGE_STONE = "#888888";
    const COLOR_WINDOW_EM = "#ffdd88";
    const COLOR_BEACON = "#ffaa00";

    // --- 1. Ocean & Waves ---
    const WATER_SURFACE_Y = 1;
    const WATER_LEVEL_Z_MIN = -40;
    const WATER_LEVEL_Z_MAX = 40;
    const WATER_LEVEL_X_MIN = -30;
    const WATER_LEVEL_X_MAX = 30;

    for (let y = 0; y < WATER_SURFACE_Y; y++) {
        for (let z = WATER_LEVEL_Z_MIN; z < WATER_LEVEL_Z_MAX; z++) {
            for (let x = WATER_LEVEL_X_MIN; x < WATER_LEVEL_X_MAX; x++) {
                // Simple water plane
                v.set(x, y, z, C_WATER_TEAL, M_WATER);
            }
        }
    }

    // Sea Foam Crest
    for (let z = WATER_LEVEL_Z_MIN; z < WATER_LEVEL_Z_MAX; z++) {
        for (let x = WATER_LEVEL_X_MIN; x < WATER_LEVEL_X_MAX; x++) {
            // Foam around the edges/rock base
            if (Math.abs(x) > 25 || Math.abs(z) > 35) {
                 v.set(x, 0, z, C_FOAM, M_STONE_DARK);
            }
        }
    }


    // --- 2. Rocky Cliff ---
    const CLIFF_X_SPAN = 20;
    const CLIFF_Z_SPAN = 30;
    const CLIFF_HEIGHT = 30;

    // Build irregular, craggy base structure
    for (let z = -CLIFF_Z_SPAN / 2; z < CLIFF_Z_SPAN / 2; z++) {
        for (let x = -CLIFF_X_SPAN / 2; x < CLIFF_X_SPAN / 2; x++) {
            // Base layer touching water
            v.set(x, 0, z, COLOR_DARK_BASALT, M_STONE_DARK);

            // Layering up the rock mass (asymmetry)
            let height = Math.floor(Math.sin(x / 5) + 1.5) * 10 + (z/5) * 5 + 15;
            height = Math.max(5, Math.min(CLIFF_HEIGHT, height));

            for (let y = 1; y < height; y++) {
                // Use random factor for cragginess
                if (Math.random() > 0.2) {
                    v.set(x, y, z, COLOR_DARK_BASALT, M_STONE_DARK);
                } else {
                    v.set(x, y, z, COLOR_LIGHT_STONE, M_STONE_DARK);
                }
            }

            // Add grass patches on top layer
            if (height >= TOWER_BASE_Y + TOWER_RADIUS) {
                 if (Math.random() > 0.8) {
                    v.set(x, height, z, COLOR_GRASS, M_GRASS);
                }
            }
        }
    }

    // --- 3. Lighthouse Tower ---
    const TOWER_CLADDING_Y = TOWER_BASE_Y + 1;
    const TOWER_TOP_Y = 35;
    const TOWER_STRIPE_HEIGHT = 4;

    // Main cylindrical body
    for (let y = TOWER_CLADDING_Y; y < TOWER_TOP_Y; y++) {
        for (let z = -TOWER_RADIUS; z <= TOWER_RADIUS; z++) {
            for (let x = -TOWER_RADIUS; x <= TOWER_RADIUS; x++) {
                if (x * x + z * z <= TOWER_RADIUS * TOWER_RADIUS) {

                    // Striping logic (Red and White)
                    const segment = Math.floor(y / TOWER_STRIPE_HEIGHT);
                    if (segment % 2 === 0) {
                        v.set(LIGHTHOUSE_CENTER_X + x, y, LIGHTHOUSE_CENTER_Z + z, COLOR_WHITE, M_STONE_DARK);
                    } else {
                         v.set(LIGHTHOUSE_CENTER_X + x, y, LIGHTHOUSE_CENTER_Z + z, COLOR_RED, M_STONE_DARK);
                    }

                    // Windows (Small inset)
                    if (y > TOWER_BASE_Y + TOWER_STRIPE_HEIGHT * 1.5 &&
                        y < TOWER_TOP_Y - 15 &&
                        Math.abs(x) === TOWER_RADIUS - 1 &&
                        Math.random() > 0.7) {
                        v.set(LIGHTHOUSE_CENTER_X + x, y, LIGHTHOUSE_CENTER_Z + z, "#aaddff", M_GLASS);
                    }
                }
            }
        }
    }

    // Recessed Doorway (Bottom)
    const DOOR_Y = TOWER_BASE_Y + 1;
    const DOOR_Z = LIGHTHOUSE_CENTER_Z;
    v.clear(LIGHTHOUSE_CENTER_X - 1, DOOR_Y, DOOR_Z);
    v.clear(LIGHTHOUSE_CENTER_X, DOOR_Y, DOOR_Z);
    v.clear(LIGHTHOUSE_CENTER_X + 1, DOOR_Y, DOOR_Z);

    // --- 4. Lantern Room & Beacon ---
    const LANTERN_BASE_Y = TOWER_TOP_Y - 10;
    const LANTERN_CYLINDER_RADIUS = 1.8;

    // Glass Housing (Top)
    for (let y = LANTERN_BASE_Y; y < TOWER_TOP_Y; y++) {
        for (let z = -LANTERN_CYLINDER_RADIUS; z <= LANTERN_CYLINDER_RADIUS; z++) {
            for (let x = -LANTERN_CYLINDER_RADIUS; x <= LANTERN_CYLINDER_RADIUS; x++) {
                if (x * x + z * z <= LANTERN_CYLINDER_RADIUS * LANTERN_CYLINDER_RADIUS) {
                   v.set(LIGHTHOUSE_CENTER_X + x, y, LIGHTHOUSE_CENTER_Z + z, "#cceeff", M_GLASS);
                }
            }
        }
    }

    // Dark Metal Cap
    const CAP_HEIGHT = 3;
    for (let y = TOWER_TOP_Y - 1; y < TOWER_TOP_Y - 1 + CAP_HEIGHT; y++) {
         for (let z = -LANTERN_CYLINDER_RADIUS; z <= LANTERN_CYLINDER_RADIUS; z++) {
            for (let x = -LANTERN_CYLINDER_RADIUS; x <= LANTERN_CYLINDER_RADIUS; x++) {
                 if (x * x + z * z <= LANTERN_CYLINDER_RADIUS * LANTERN_CYLINDER_RADIUS * 1.5) {
                    v.set(LIGHTHOUSE_CENTER_X + x, y, LIGHTHOUSE_CENTER_Z + z, "#444444", M_METAL);
                }
            }
        }
    }

    // Emissive Beacon Core
    const BEACON_Y = TOWER_TOP_Y - 5;
    v.box(LIGHTHOUSE_CENTER_X - 0.5, BEACON_Y, LIGHTHOUSE_CENTER_Z - 0.5,
           LIGHTHOUSE_CENTER_X + 0.5, BEACON_Y + 1, LIGHTHOUSE_CENTER_Z + 0.5,
           COLOR_BEACON, M_EMISSIVE);

    // Observation Gallery Railing (Near top)
    const GALLERY_Y = TOWER_TOP_Y - 15;
    for (let z = -TOWER_RADIUS; z <= TOWER_RADIUS; z++) {
        for (let x = -TOWER_RADIUS; x <= TOWER_RADIUS; x++) {
            if (x * x + z * z <= TOWER_RADIUS * TOWER_RADIUS - 1) {
                 v.set(LIGHTHOUSE_CENTER_X + x, GALLERY_Y, LIGHTHOUSE_CENTER_Z + z, "#666666", M_METAL);
            }
        }
    }


    // --- 5. Keeper's Cottage ---
    const COTTAGE_X = LIGHTHOUSE_CENTER_X + 7;
    const COTTAGE_Z = LIGHTHOUSE_CENTER_Z + 2;
    const COTTAGE_WIDTH = 6;
    const COTTAGE_DEPTH = 4;
    const COTTAGE_HEIGHT = 8;

    // Main Stone Body
    v.box(COTTAGE_X - COTTAGE_WIDTH / 2, CLIFF_BASE_Y, COTTAGE_Z - COTTAGE_DEPTH / 2,
          COTTAGE_X + COTTAGE_WIDTH / 2, CLIFF_BASE_Y + COTTAGE_HEIGHT, COTTAGE_Z + COTTAGE_DEPTH / 2,
          COLOR_COTTAGE_STONE, M_STONE_DARK);

    // Roof (Pitched approximation using a box)
    const ROOF_HEIGHT = 4;
    v.box(COTTAGE_X - (COTTAGE_WIDTH / 2) - 1, COTTAGE_HEIGHT / 2, COTTAGE_Z - (COTTAGE_DEPTH / 2) - 1,
          COTTAGE_X + (COTTAGE_WIDTH / 2) + 1, COTTAGE_HEIGHT + ROOF_HEIGHT, COTTAGE_Z + (COTTAGE_DEPTH / 2) + 1,
          "#8B0000", M_STONE_DARK); // Dark red roof

    // Window (Warm lit)
    const WINDOW_X = COTTAGE_X - 1;
    const WINDOW_Z = COTTAGE_Z + 1;
    v.box(WINDOW_X, COTTAGE_HEIGHT / 2 + 1, WINDOW_Z,
          WINDOW_X + 1, COTTAGE_HEIGHT / 2 + 3, WINDOW_Z + 1,
          COLOR_WINDOW_EM, M_EMISSIVE);


    // --- 6. Jetty/Dock ---
    const JETTY_X = LIGHTHOUSE_CENTER_X - 10;
    const JETTY_Y = 1;
    const JETTY_Z_START = LIGHTHOUSE_CENTER_Z - 2;
    const JETTY_Length = 12;

    // Platform
    for (let i = 0; i < JETTY_Length; i++) {
        const z = JETTY_Z_START - i;
        v.box(JETTY_X - 1, JETTY_Y, z, JETTY_X + 1, JETTY_Y + 1, z + 1,
              COLOR_TIMBER, M_WOOD);
    }

    // Support pilings (submerged/at water line)
    for (let z = JETTY_Z_START - 1; z < JETTY_Z_START - JETTY_Length + 1; z++) {
        v.line(JETTY_X, 0, z, JETTY_X, 2, z, COLOR_TIMBER, M_WOOD);
    }
}
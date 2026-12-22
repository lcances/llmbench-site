function build(v) {
    // --- Setup Constants and Colors ---
    const STONE_DARK = "#444444";
    const STONE_LIGHT = "#888888";
    const GRASS = "#4CAF50";
    const WATER_COLOR = "#008080";
    const SEA_FOAM = "#FFFFFF";
    const RED_STRIPE = "#CC3322";
    const WHITE_STRIPE = "#FFFFFF";
    const METAL_DARK = "#333333";
    const GLASS_COLOR = "#A0A0FF";
    const BEACON_COLOR = "#FFCC00";
    const WOOD_BROWN = "#8B4513";
    const WINDOW_LIGHT = "#FFD700";

    const WATER_LEVEL = 0;
    const WATER_DEPTH = 2;
    const CLIFF_HEIGHT_MAX = 45;
    const LIGHTHOUSE_HEIGHT = 40;

    // --- 1. Ocean & Waves ---
    // Water base around origin (radius 30)
    for (let z = -30; z <= 30; z++) {
        for (let x = -30; x <= 30; x++) {
            if (Math.hypot(x, z) <= 30) {
                // Layered translucent water
                v.set(x, WATER_LEVEL, z, WATER_COLOR, "glass");
                v.set(x, WATER_LEVEL + 1, z, WATER_COLOR, "glass");
            }
        }
    }
    // Sea foam cresting at y=1 against the cliff base
    for (let z = -30; z <= 30; z++) {
        for (let x = -30; x <= 30; x++) {
            if (Math.hypot(x, z) <= 30 && Math.hypot(x - 3, z - 3) < 10) { // Concentrated near the cliff base
                v.set(x, 1, z, SEA_FOAM, "matte");
            }
        }
    }

    // --- 2. Rocky Cliff ---
    const CLIFF_CENTER_X = -10;
    const CLIFF_CENTER_Z = 0;
    let currentY = 0;

    // Build asymmetric, craggy cliff rising from the water
    for (let z = -15; z <= 15; z++) {
        for (let x = -25; x <= 25; x++) {
            if (Math.hypot(x - CLIFF_CENTER_X, z - CLIFF_CENTER_Z) < 20) {
                // Height calculation for asymmetry
                let baseHeight = 5 + floor((Math.random() * 5) + (z + 15)/5);
                let maxH = Math.min(CLIFF_HEIGHT_MAX, 10 + Math.abs(x - CLIFF_CENTER_X) * 2);

                for (let y = 0; y < maxH; y++) {
                    // Base stone structure
                    v.set(x, y, z, STONE_DARK, "matte");
                }

                // Add patches of coastal grass on the top layer
                if (maxH > 5 && y === maxH - 1) {
                    if (Math.random() < 0.2) {
                        v.set(x, maxH - 1, z, GRASS, "matte");
                    }
                }
            }
        }
    }

    // --- 3. Striped Lighthouse Tower ---
    const TOWER_CENTER_X = CLIFF_CENTER_X + 5;
    const TOWER_CENTER_Z = CLIFF_CENTER_Z;
    const TOWER_RADIUS = 5;
    const TOWER_BASE_Y = CLIFF_HEIGHT_MAX - 5; // Start above the highest cliff point
    const TOWER_HEIGHT = LIGHTHOUSE_HEIGHT;

    // Build the main cylindrical tower body
    for (let y = TOWER_BASE_Y; y < TOWER_BASE_Y + TOWER_HEIGHT; y++) {
        for (let z = -TOWER_RADIUS; z <= TOWER_RADIUS; z++) {
            for (let x = -TOWER_RADIUS; x <= TOWER_RADIUS; x++) {
                if (Math.hypot(x - TOWER_CENTER_X, z - TOWER_CENTER_Z) <= TOWER_RADIUS) {
                    let color;
                    // Red and white horizontal stripes (e.g., every 3 rows)
                    if ((y - TOWER_BASE_Y) % 3 === 0) {
                        color = RED_STRIPE;
                    } else {
                        color = WHITE_STRIPE;
                    }
                    v.set(x, y, z, color, "matte");
                }
            }
        }
    }

    // Recessed Doorway (at base)
    v.clear(TOWER_CENTER_X - 1, TOWER_BASE_Y, TOWER_CENTER_Z);
    v.clear(TOWER_CENTER_X, TOWER_BASE_Y, TOWER_CENTER_Z);
    v.clear(TOWER_CENTER_X + 1, TOWER_BASE_Y, TOWER_CENTER_Z);

    // Small Glass Windows (e.g., rows 10, 20, 30)
    [10, 20, 30].forEach(offset => {
        let y = TOWER_BASE_Y + offset;
        // Window frames
        v.set(TOWER_CENTER_X - 2, y, TOWER_CENTER_Z, GLASS_COLOR, "glass");
        v.set(TOWER_CENTER_X + 2, y, TOWER_CENTER_Z, GLASS_COLOR, "glass");
        // Glass panes
        v.set(TOWER_CENTER_X - 1, y, TOWER_CENTER_Z, GLASS_COLOR, "glass");
        v.set(TOWER_CENTER_X + 1, y, TOWER_CENTER_Z, GLASS_COLOR, "glass");
    });

    // Observation Gallery (near top, y = TOWER_BASE_Y + 35)
    let galleryY = TOWER_BASE_Y + 35;
    // Simple rail structure
    v.set(TOWER_CENTER_X - 4, galleryY, TOWER_CENTER_Z, STONE_DARK, "matte");
    v.set(TOWER_CENTER_X + 4, galleryY, TOWER_CENTER_Z, STONE_DARK, "matte");
    v.set(TOWER_CENTER_X, galleryY, TOWER_CENTER_Z + 4, STONE_DARK, "matte");
    v.set(TOWER_CENTER_X, galleryY, TOWER_CENTER_Z - 4, STONE_DARK, "matte");

    // --- 4. Lantern Room & Beacon ---
    const LANTERN_Y = TOWER_BASE_Y + TOWER_HEIGHT;
    const LANTERN_RADIUS = 4;
    const LANTERN_HEIGHT = 3;

    // Glass housing
    for (let z = -LANTERN_RADIUS; z <= LANTERN_RADIUS; z++) {
        for (let x = -LANTERN_RADIUS; x <= LANTERN_RADIUS; x++) {
            if (Math.hypot(x - TOWER_CENTER_X, z - TOWER_CENTER_Z) <= LANTERN_RADIUS) {
                v.set(x, LANTERN_Y, z, GLASS_COLOR, "glass");
                v.set(x, LANTERN_Y + 1, z, GLASS_COLOR, "glass");
                v.set(x, LANTERN_Y + 2, z, GLASS_COLOR, "glass");
            }
        }
    }

    // Dark metal cap
    v.box(TOWER_CENTER_X - 3, LANTERN_Y + 2, TOWER_CENTER_Z - 3, TOWER_CENTER_X + 3, LANTERN_Y + 2, TOWER_CENTER_Z + 3, STONE_DARK, "metal");

    // Bright Emissive Beacon Core
    v.sphere(TOWER_CENTER_X, LANTERN_Y + 1, TOWER_CENTER_Z, 2, BEACON_COLOR, "emissive");

    // --- 5. Keeper's Cottage ---
    const COTTAGE_X = TOWER_CENTER_X + 10;
    const COTTAGE_Z = CLIFF_CENTER_Z + 5;
    const COTTAGE_W = 6, COTTAGE_D = 5, COTTAGE_H = 8;
    const ROOF_H = 4;
    const COTTAGE_BASE_Y = TOWER_BASE_Y + 1; // Sitting on the cliff plateau

    // Cottage Walls (Stone & Timber mix)
    for (let x = COTTAGE_X - COTTAGE_W/2; x < COTTAGE_X + COTTAGE_W/2; x++) {
        for (let z = COTTAGE_Z - COTTAGE_D/2; z < COTTAGE_Z + COTTAGE_D/2; z++) {
            for (let y = COTTAGE_BASE_Y; y < COTTAGE_BASE_Y + COTTAGE_H; y++) {
                // Simple boundary check
                if (Math.abs(x - COTTAGE_X) <= COTTAGE_W/2 && Math.abs(z - COTTAGE_Z) <= COTTAGE_D/2) {
                    // Use wood/stone mix for cottage
                    v.set(x, y, z, WOOD_BROWN, "matte");
                }
            }
        }
    }

    // Pitched Roof (Simple triangular shape)
    for (let z = COTTAGE_Z - 2; z <= COTTAGE_Z + 2; z++) {
        for (let x = COTTAGE_X - 3; x <= COTTAGE_X + 3; x++) {
            let roofY = COTTAGE_BASE_Y + COTTAGE_H;
            let roofOffset = 3 - Math.abs(x - COTTAGE_X);
            if (roofOffset >= 1 && (Math.abs(z - COTTAGE_Z) <= roofOffset)) {
                 v.set(x, roofY + Math.floor(0.5 * roofOffset), z, WOOD_BROWN, "matte");
            }
        }
    }

    // Warm lit window
    v.set(COTTAGE_X + 1, COTTAGE_BASE_Y + 3, COTTAGE_Z, WINDOW_LIGHT, "emissive");


    // --- 6. Jetty/Dock ---
    const JETTY_START_X = TOWER_CENTER_X - 8;
    const JETTY_START_Z = CLIFF_CENTER_Z - 10;
    const JETTY_LENGTH = 15;
    const JETTY_WIDTH = 3;
    const JETTY_Y = WATER_LEVEL;

    for (let i = 0; i < JETTY_LENGTH; i++) {
        let x = JETTY_START_X + i;
        let z = JETTY_START_Z;
        // Build wood platform above water
        v.set(x, JETTY_Y + 1, z, WOOD_BROWN, "matte");
        // Simple vertical supports below
        v.set(x, JETTY_Y, z, WOOD_BROWN, "matte");
    }
}
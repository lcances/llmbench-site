function build(v) {
    const SNOW = "#f0f8ff";
    const STONE = "#a9a9a9";
    const DARK_TIMBER = "#5d4037";
    const LIGHT_TIMBER = "#f5e6c8";
    const ROOF_SHINGLE = "#333333";
    const WINDOW_GLOW = "#ffaa00";
    const WOOD_COLOR = "#cc3322";
    const SMOKE_GRAY = "#cccccc";
    const PINE_GREEN = "#228b22";

    // --- 1. Ground & Snow Terrain ---
    const GROUND_SIZE = 40;
    for (let x = -GROUND_SIZE / 2; x < GROUND_SIZE / 2; x++) {
        for (let z = -GROUND_SIZE / 2; z < GROUND_SIZE / 2; z++) {
            // Snow covered ground patch at y=0
            v.set(x, 0, z, SNOW, "matte");
        }
    }

    // --- 2. Chalet Foundation & Steps ---
    const CHALET_X_MIN = -8;
    const CHALET_X_MAX = 8;
    const CHALET_Z_MIN = 0;
    const CHALET_Z_MAX = 10;
    const FOUNDATION_HEIGHT = 2;

    // Stepped stone foundation (y=0 to y=1)
    for (let x = CHALET_X_MIN; x <= CHALET_X_MAX; x++) {
        for (let z = CHALET_Z_MIN; z <= CHALET_Z_MAX; z++) {
            v.set(x, 0, z, STONE, "matte");
            v.set(x, 1, z, STONE, "matte");
        }
    }

    // Front wooden steps (+z direction)
    for (let z = 0; z <= 3; z++) {
        v.box(CHALET_X_MIN - 2, 0, z, CHALET_X_MAX + 2, 1, z, WOOD_COLOR, "matte");
    }

    // Firewood stack (beside entrance)
    for (let i = 0; i < 4; i++) {
        v.set(CHALET_X_MIN - 3, 0, 2 + i, WOOD_COLOR, "matte");
        v.set(CHALET_X_MIN - 3, 1, 2 + i, WOOD_COLOR, "matte");
    }

    // --- 3. Chalet Walls (Two Stories) ---
    const WALL_HEIGHT_1 = 4;
    const WALL_HEIGHT_2 = 6;
    const WALL_Y_MIN = 2;
    const WALL_Y_MAX_1 = 2 + WALL_HEIGHT_1;
    const WALL_Y_MAX_2 = 2 + WALL_HEIGHT_1 + WALL_HEIGHT_2;

    // Main structured volume (timber framing)
    for (let x = CHALET_X_MIN; x <= CHALET_X_MAX; x++) {
        for (let z = CHALET_Z_MIN; z <= CHALET_Z_MAX; z++) {
            // Lower wall (Light timber infill)
            for (let y = WALL_Y_MIN; y < WALL_Y_MAX_1; y++) {
                v.set(x, y, z, LIGHT_TIMBER, "matte");
            }
            // Upper wall (Light timber infill)
            for (let y = WALL_Y_MAX_1; y < WALL_Y_MAX_2; y++) {
                v.set(x, y, z, LIGHT_TIMBER, "matte");
            }
        }
    }

    // Dark timber log framing (Corners and vertical supports)
    // Corners
    for (let cx of [CHALET_X_MIN, CHALET_X_MAX]) {
        for (let cz of [CHALET_Z_MIN, CHALET_Z_MAX]) {
            for (let y = WALL_Y_MIN; y < WALL_Y_MAX_2; y++) {
                v.set(cx, y, cz, DARK_TIMBER, "matte");
            }
        }
    }
    // Vertical supports (every 2 units)
    for (let x = CHALET_X_MIN + 2; x <= CHALET_X_MAX; x += 2) {
         for (let y = WALL_Y_MIN; y < WALL_Y_MAX_2; y++) {
            for (let z = CHALET_Z_MIN; z <= CHALET_Z_MAX; z++) {
                v.set(x, y, z, DARK_TIMBER, "matte");
            }
        }
    }


    // --- 4. Windows and Doorway (Emissive) ---
    const WIN_Y_MIN = WALL_Y_MIN + 1;
    const WIN_Y_MAX = WALL_Y_MAX_1 - 1;
    const DOOR_X = 0;
    const DOOR_Z = CHALET_Z_MIN;
    const DOOR_Y_MIN = WALL_Y_MIN;
    const DOOR_Y_MAX = WALL_Y_MAX_1;

    // Front windows (Z=CHALET_Z_MAX)
    for (let x = CHALET_X_MIN + 1; x <= CHALET_X_MAX - 1; x += 4) {
        // Upper windows
        for (let y = WIN_Y_MIN; y < WIN_Y_MAX; y++) {
            v.set(x, y, CHALET_Z_MAX, WINDOW_GLOW, "emissive");
        }
    }
    // Main Door
    for (let y = DOOR_Y_MIN; y < DOOR_Y_MAX; y++) {
        v.set(DOOR_X, y, DOOR_Z, WINDOW_GLOW, "emissive");
    }

    // --- 5. Upper Balcony (Front Facade) ---
    const BALCONY_Y = WALL_Y_MAX_1 - 1;
    const BALCONY_Y_HIGH = WALL_Y_MAX_1;
    const BALCONY_X_MIN = CHALET_X_MIN + 1;
    const BALCONY_X_MAX = CHALET_X_MAX - 1;

    // Balcony floor/platform
    for (let x = BALCONY_X_MIN; x <= BALCONY_X_MAX; x++) {
        v.set(x, BALCONY_Y, CHALET_Z_MAX, DARK_TIMBER, "matte");
    }
    // Railing (line along the front)
    for (let x = BALCONY_X_MIN; x <= BALCONY_X_MAX; x++) {
        v.set(x, BALCONY_Y_HIGH, CHALET_Z_MAX, DARK_TIMBER, "matte");
    }


    // --- 6. Roof (Steep A-frame, Dark Shingles) ---
    const ROOF_Y_MIN = WALL_Y_MAX_2;
    const ROOF_Y_MAX = 16; // Peak height
    const ROOF_OVERHANG = 3;

    // Define the roof shape (A-frame, centered Z=5)
    for (let z = CHALET_Z_MIN - ROOF_OVERHANG; z <= CHALET_Z_MAX + ROOF_OVERHANG; z++) {
        // Calculate required X span for this Z level
        // Max width at base is 17 units (X_MIN=-8 to X_MAX=8)
        // Slope defined by: Y = H - m*|Z-5|
        // H = 16. Base level start Y = 10 (approx top of wall + foundation)
        // Simplified triangular span based on Z distance from center (Z_C=5).
        let span_z = Math.max(0, 17 - Math.abs(z - 5) * 2);

        // Determine the vertical slice of the roof
        let y_start;
        if (z < 5) {
            y_start = ROOF_Y_MIN;
        } else {
            y_start = ROOF_Y_MIN + 2; // slightly higher start on far side
        }

        // Fill the roof volume for this Z slice
        for (let x = -Math.floor(span_z / 2); x < Math.floor(span_z / 2); x++) {
            let y_current = ROOF_Y_MIN;
            // Smooth approximation of gable curve
            let max_y = ROOF_Y_MIN + 2 + Math.floor((16 - ROOF_Y_MIN) * (1 - (Math.abs(z - 5) / (CHALET_Z_MAX - CHALET_Z_MIN))**2));

            while (y_current < max_y) {
                v.set(x, y_current, z, ROOF_SHINGLE, "matte");
                y_current++;
            }
        }
    }

    // --- 7. Snow on Roof & Eaves ---
    // Apply thick snow layer over the entire roof structure
    for (let z = CHALET_Z_MIN - ROOF_OVERHANG; z <= CHALET_Z_MAX + ROOF_OVERHANG; z++) {
        let span_z = Math.max(0, 17 - Math.abs(z - 5) * 2);
        for (let x = -Math.floor(span_z / 2); x < Math.floor(span_z / 2); x++) {
             // Snow covers the top voxels
            for (let y = ROOF_Y_MAX - 1; y < ROOF_Y_MAX + 2; y++) {
                v.set(x, y, z, SNOW, "matte");
            }
        }
    }

    // Subtle icicles (front eaves: Z=CHALET_Z_MAX + 1)
    for (let x = CHALET_X_MIN; x <= CHALET_X_MAX; x++) {
        v.set(x, ROOF_Y_MIN - 1, CHALET_Z_MAX + 1, SNOW, "matte");
        v.set(x, ROOF_Y_MIN - 2, CHALET_Z_MAX + 1, SNOW, "matte");
    }

    // --- 8. Chimney & Smoke ---
    const CHIMNEY_Z = 5;
    const CHIMNEY_X = 4;
    const CHIMNEY_Y_BASE = ROOF_Y_MIN;
    // Stone chimney rising through the roof
    for (let y = CHIMNEY_Y_BASE; y <= 10; y++) {
        v.set(CHIMNEY_X, y, CHIMNEY_Z, STONE, "matte");
    }
    // Smoke trail (curling, light gray)
    let smoke_y = 11;
    for (let i = 0; i < 10; i++) {
        // Subtle drift and curl
        let drift_x = Math.floor(Math.random() * 3) - 1;
        let drift_z = Math.floor(Math.random() * 3) - 1;
        v.set(CHIMNEY_X + drift_x, smoke_y + i, CHIMNEY_Z + drift_z, SMOKE_GRAY, "matte");
    }


    // --- 9. Snow-dusted Pine Trees ---
    // Tree 1 (Left Flank)
    const PINE_X1 = CHALET_X_MIN - 15;
    const PINE_Z1 = 5;
    const PINE_Y_BASE = 0;
    for (let y = PINE_Y_BASE; y < 10; y++) {
        v.set(PINE_X1, y, PINE_Z1, PINE_GREEN, "matte");
        // Snow dusting
        if (Math.random() < 0.1) {
            v.set(PINE_X1, y + 1, PINE_Z1, SNOW, "matte");
        }
    }
    // Tree 2 (Right Flank)
    const PINE_X2 = CHALET_X_MAX + 15;
    const PINE_Z2 = 5;
    for (let y = PINE_Y_BASE; y < 10; y++) {
        v.set(PINE_X2, y, PINE_Z2, PINE_GREEN, "matte");
        // Snow dusting
        if (Math.random() < 0.1) {
            v.set(PINE_X2, y + 1, PINE_Z2, SNOW, "matte");
        }
    }
}
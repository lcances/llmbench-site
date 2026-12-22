function build(v) {
    // --- Color & Material Definitions ---
    const Colors = {
        SNOW_WHITE: "#F0F8FF", // Light Drifting Snow
        DARK_TIMBER: "#4E342E", // Dark Brown Logs/Trim
        WALL_CREAM: "#FAF0E6", // Cream/Light Wood Walls
        STONE_GRAY: "#A9A9A9", // Foundation Stone
        WOOD_STEPS: "#8B4513", // Rustic Wood
        PINE_GREEN: "#228B22", // Dark Evergreen
        SHINGLE_DARK: "#36454F", // Dark Roof Shingles
        WINDOW_EMISIVE: "#FFFACD", // Warm Glowing Interior
        CHIMNEY_STONE: "#808080",
        SMOKE_LIGHT: "#B0C4DE" // Light Gray Smoke
    };

    const Mats = {
        MATTE: "matte",
        GLASS: "glass",
        EMISSIVE: "emissive"
    };

    // --- Helper function for placing layered bodies ---
    const placeBox = (x0, y0, z0, x1, y1, z1, color, material) => {
        v.box(x0, y0, z0, x1, y1, z1, color, material);
    };

    // ======================================================
    // 1. GROUND AND FOUNDATION
    // ======================================================

    const GROUND_Y = 0;
    const foundation_width = 12;
    const foundation_depth = 8;
    const foundation_y_height = 1;

    // A. Snow-covered terrain patch
    placeBox(-20, GROUND_Y, -20, 20, GROUND_Y, 20, Colors.SNOW_WHITE, Mats.MATTE);

    // B. Stepped Stone Foundation (Stone_GRAY)
    // Base layer
    placeBox(-6, 0, -4, 6, 1, 4, Colors.STONE_GRAY, Mats.MATTE);
    // Second step
    placeBox(-7, 1, -3, 7, 2, 3, Colors.STONE_GRAY, Mats.MATTE);
    // Third step (lower level)
    placeBox(-8, 2, -2, 8, 3, 2, Colors.STONE_GRAY, Mats.MATTE);

    // C. Front Steps (Wood_STEPS) at +Z
    const step_height = 1;
    for (let i = 0; i < 4; i++) {
        // Steps going up towards the entrance area (Z=3 to Z=6)
        placeBox(1, GROUND_Y, 2 + i, 2, GROUND_Y + step_height, 3 + i, Colors.WOOD_STEPS, Mats.MATTE);
    }

    // D. Firewood Stack (near foundation, Z=4)
    const wood_x = 7, wood_z = 4;
    placeBox(wood_x, GROUND_Y, wood_z, wood_x, GROUND_Y + 2, wood_z + 2, Colors.DARK_TIMBER, Mats.MATTE);
    // Add some texture variation
    v.set(wood_x + 1, GROUND_Y + 1, wood_z + 1, "#654321", Mats.MATTE);

    // ======================================================
    // 2. CHALET MAIN STRUCTURE (BASE LAYER)
    // ======================================================
    const CHALET_X_MIN = -5, CHALET_X_MAX = 5;
    const CHALET_Z_MIN = 2, CHALET_Z_MAX = 12;
    const WALL_HEIGHT = 6; // Two stories + floor
    const WALL_Y_MIN = 1;
    const WALL_Y_MAX = WALL_Y_MIN + WALL_HEIGHT - 1;

    // Timber Frame (Dark logs)
    // Main outer shell
    placeBox(CHALET_X_MIN, WALL_Y_MIN, CHALET_Z_MIN, CHALET_X_MAX, WALL_Y_MAX, CHALET_Z_MAX, Colors.DARK_TIMBER, Mats.MATTE);
    // Interior division structure (simplified)
    placeBox(0, WALL_Y_MIN + 1, CHALET_Z_MIN, 0, WALL_Y_MAX - 1, CHALET_Z_MAX, Colors.DARK_TIMBER, Mats.MATTE);

    // Walls (Cream/Light Wood - fill inside frame)
    placeBox(CHALET_X_MIN + 1, WALL_Y_MIN, CHALET_Z_MIN + 1, CHALET_X_MAX - 1, WALL_Y_MAX, CHALET_Z_MAX - 1, Colors.WALL_CREAM, Mats.MATTE);


    // ======================================================
    // 3. CHALET FACADE DETAILS (BALCONY, WINDOWS)
    // ======================================================

    // A. Windows (Level 1 - Y=3, Z=9 to Z=10)
    const window_width = 2, window_height = 2;
    const window_colors = Colors.WINDOW_EMISIVE;

    // Left Window
    for (let x = -3; x <= -2; x++) {
        for (let y = 3; y <= 4; y++) {
            for (let z = 9; z <= 10; z++) {
                v.set(x, y, z, Colors.WINDOW_EMISIVE, Mats.GLASS);
            }
        }
    }
    // Right Window
    for (let x = 2; x <= 3; x++) {
        for (let y = 3; y <= 4; y++) {
            for (let z = 9; z <= 10; z++) {
                v.set(x, y, z, Colors.WINDOW_EMISIVE, Mats.GLASS);
            }
        }
    }

    // B. Entrance Doorway (Front, Z=12)
    const door_x = 0, door_z = 12;
    for (let y = 1; y <= 5; y++) { // 5 units high
        v.set(door_x, y, door_z, Colors.WINDOW_EMISIVE, Mats.EMISSIVE);
    }

    // C. Upper Balcony (Level 2 overhang, Z=11)
    placeBox(-4, 5, 10, 4, 6, 11, Colors.WALL_CREAM, Mats.MATTE); // Floor support

    // Balcony railing (Dark Timber, front facade)
    for (let y = 5; y <= 6; y++) {
        for (let z = 10; z <= 11; z++) {
            v.set(-4, y, z, Colors.DARK_TIMBER, Mats.MATTE); // Railing post left
            v.set(4, y, z, Colors.DARK_TIMBER, Mats.MATTE); // Railing post right
        }
    }

    // ======================================================
    // 4. ROOF STRUCTURE, SNOW & CHIMNEY
    // ======================================================
    const roof_base_y = WALL_Y_MAX + 1;
    const roof_peak_y = roof_base_y + 10; // Total height is 17

    // A. Roof Frame (Shingles) - approximating a steep gable (Rough coordinates for the cone shape)
    const roof_x_span = 10;
    const roof_z_span = 10;

    for (let x = -roof_x_span / 2; x <= roof_x_span / 2; x++) {
        // Calculate Z extent based on height for gabled shape
        // Z_start is minimum Z (front edge), Z_end varies with X
        const z_start_base = CHALET_Z_MIN;
        
        // Determine the Z extent for this X slice
        // Max Z is 12 (front), min Z ~ 3 (back)
        let z_min = CHALET_Z_MIN;
        let z_max = CHALET_Z_MAX;

        // Simple approximation of the gable ridge (peak height at x=0)
        // Z_current = Z_base + (X^2) * factor
        let peak_z = 12; // ridge along the front facade
        
        for (let y = roof_base_y; y <= roof_peak_y; y++) {
            // The profile is complex; let's use a simplified triangular/tapered volume
            const current_z_low = CHALET_Z_MIN + Math.floor(Math.abs(x) * (CHALET_Z_MAX - CHALET_Z_MIN) / roof_x_span);
            const current_z_high = CHALET_Z_MAX - Math.floor(Math.abs(x) * (CHALET_Z_MAX - CHALET_Z_MIN) / roof_x_span);
            
            // Simplified bounding box for roof structure to save voxels/complexity
            let current_z_min = 3 + Math.floor(Math.abs(x) / 2);
            let current_z_max = 12 - Math.floor(Math.abs(x) / 2);
            
            if (y >= roof_base_y) { // Start building from the first roof layer
                 placeBox(x, y, current_z_min, x, y, current_z_max, Colors.SHINGLE_DARK, Mats.MATTE);
            }
        }
    }


    // B. Snow Drifted over Roof (Thick white layer)
    for (let y = roof_base_y; y <= roof_peak_y + 1; y++) {
        for (let x = -8; x <= 8; x++) {
            // Define Z range that likely contains the roof structure AND the overhang
            let z_low_snow = 2 + Math.floor(Math.abs(x) / 3);
            let z_high_snow = 13 - Math.floor(Math.abs(x) / 3);
            
            // Clip snow to reasonable bounds and keep it high enough
            z_high_snow = Math.min(z_high_snow, 16); 
            z_low_snow = Math.max(z_low_snow, 2);

            if (z_high_snow >= z_low_snow) {
                // Use a partial box for snow to ensure overhang visual
                placeBox(x, y, z_low_snow, x, y, z_high_snow, Colors.SNOW_WHITE, Mats.MATTE);
            }
        }
    }

    // C. Icicles (Along the eaves, near Z=12)
    for (let x = -3; x <= 3; x++) {
        for (let y = roof_base_y; y <= roof_base_y + 2; y++) {
            // Draw a 3D line segment hanging down
            v.line(x, y, 12, x, y - 2, 12, Colors.SNOW_WHITE, Mats.MATTE);
        }
    }

    // D. Chimney (Stone, rising through roof)
    const chimney_x = 1, chimney_z = 9;
    const chimney_bottom_y = roof_base_y;
    const chimney_top_y = roof_peak_y + 3;
    
    // Build the chimney stack using a simple volume
    for (let y = chimney_bottom_y; y <= chimney_top_y; y++) {
        placeBox(chimney_x - 1, y, chimney_z - 1, chimney_x + 1, y, chimney_z + 1, Colors.CHIMNEY_STONE, Mats.MATTE);
    }

    // E. Smoke Plume (Drifting upward)
    const smoke_center_x = chimney_x;
    const smoke_center_z = chimney_z;
    
    // Smoke trail line
    for (let y = chimney_top_y; y <= chimney_top_y + 5; y++) {
        // Slight randomized drift (simulated by slight X/Z changes per layer)
        const drift_x = Math.floor(Math.random() * 3) - 1; // -1, 0, 1
        const drift_z = Math.floor(Math.random() * 3) - 1;
        v.set(smoke_center_x + drift_x, y, smoke_center_z + drift_z, Colors.SMOKE_LIGHT, Mats.MATTE);
    }


    // ======================================================
    // 5. SNOW-DUSTED PINES (FLANKING)
    // ======================================================

    const pine_radius = 4;
    const pine_height = 8;
    const pine_y_center = 5;

    // Helper for pine trees using sphere placement + snow dusting
    const placePine = (cx, cz) => {
        // 1. Trunk (Dark Timber)
        placeBox(cx - 1, GROUND_Y, cz - 1, cx + 1, GROUND_Y + 2, cz + 1, Colors.DARK_TIMBER, Mats.MATTE);
        
        // 2. Foliage (Green) - Approximation using a voxel cloud/sphere
        for (let x = cx - pine_radius; x <= cx + pine_radius; x++) {
            for (let z = cz - pine_radius; z <= cz + pine_radius; z++) {
                // Simple distance check for sphere-like shape
                const dist_sq = (x - cx) ** 2 + (z - cz) ** 2;
                if (dist_sq < pine_radius ** 2 * 1.5) {
                    // Density control
                    if (Math.random() > 0.2) { 
                        // Pine needles
                        v.set(x, pine_y_center + Math.floor(Math.random() * pine_height / 2), z, Colors.PINE_GREEN, Mats.MATTE);
                    }
                }
            }
        }
        // 3. Snow dusting on foliage (additive layer)
        for (let x = cx - pine_radius; x <= cx + pine_radius; x++) {
             for (let z = cz - pine_radius; z <= cz + pine_radius; z++) {
                // Top layers usually get snow
                v.set(x, pine_y_center + pine_height - 1, z, Colors.SNOW_WHITE, Mats.MATTE);
             }
        }
    };

    // Left Pine (Flanking the chalet/foundation)
    placePine(-15, 0);
    // Right Pine (Flanking the chalet/foundation)
    placePine(18, 0);
}
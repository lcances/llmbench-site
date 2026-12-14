function build(v) {
    // --- Configuration and Colors ---
    const COLOR_SNOW = "#ffffff";
    const COLOR_STONE = "#888888";
    const COLOR_TIMBER_DARK = "#4d301a";
    const COLOR_WOOD_LIGHT = "#f5e6c8";
    const COLOR_ROOF_SHINGLE = "#222222";
    const COLOR_EMISSIVE_GLOW = "#ffaa55";
    const COLOR_SMOKE = "#bbbbbb";
    const SNOW_LAYER_HEIGHT = 1; // Thickness of snow layers

    // Helper function to set voxels using the builder
    const setVoxel = (x, y, z, color, mat = "matte") => v.set(x, y, z, color, mat);

    // Ground level definition
    const GROUND_Y = 0;
    const CHALET_X_START = -7;
    const CHALET_Z_START = -7;
    const CHALET_WIDTH = 15; // X dimension
    const CHALET_DEPTH = 15; // Z dimension

    // --- 1. Snowy Terrain and Foundation ---

    // Ground snow patch (radius around chalet area)
    for (let x = CHALET_X_START - 6; x < CHALET_X_START + CHALET_WIDTH + 6; x++) {
        for (let z = CHALET_Z_START - 6; z < CHALET_Z_START + CHALET_DEPTH + 6; z++) {
            // Create a roughly circular snow area around the main structure
            const distanceSq = (x - CHALET_X_START) * (x - CHALET_X_START) + (z - CHALET_Z_START) * (z - CHALET_Z_START);
            if (distanceSq < 100) {
                setVoxel(x, GROUND_Y, z, COLOR_SNOW);
            }
        }
    }

    // Stepped stone foundation (Layer Y=1 to Y=2)
    // We use a rough perimeter to define the base
    for (let x = CHALET_X_START; x < CHALET_X_START + CHALET_WIDTH; x++) {
        for (let z = CHALET_Z_START; z < CHALET_Z_START + CHALET_DEPTH; z++) {
            // Base perimeter (1-voxel thick)
            if (x === CHALET_X_START || x === CHALET_X_START + CHALET_WIDTH - 1 ||
                z === CHALET_Z_START || z === CHALET_Z_START + CHALET_DEPTH - 1) {
                setVoxel(x, 1, z, COLOR_STONE, "matte");
            }
        }
    }
    // Foundation base under the structure (Y=1)
    v.box(
        CHALET_X_START, 1, CHALET_Z_START,
        CHALET_X_START + CHALET_WIDTH - 1, 1, CHALET_Z_START + CHALET_DEPTH - 1,
        COLOR_STONE, "matte" // Use this sparingly, mainly for the edges/steps
    );

    // Front wooden steps (Z=-7)
    for (let x = CHALET_X_START; x < CHALET_X_START + 5; x++) {
        setVoxel(x, GROUND_Y, CHALET_Z_START - 1, COLOR_TIMBER_DARK, "matte");
        setVoxel(x, GROUND_Y + 1, CHALET_Z_START - 1, COLOR_TIMBER_DARK, "matte");
    }

    // Firewood stack (beside entrance, Z=-7)
    const FP_X = CHALET_X_START + 1;
    const FP_Z = CHALET_Z_START - 2;
    const woodColors = ["#5c3317", "#704214", "#804020"];
    for (let i = 0; i < 8; i++) {
        const color = woodColors[Math.floor(Math.random() * woodColors.length)];
        setVoxel(FP_X + Math.floor(Math.random() * 2) - 1, GROUND_Y, FP_Z, color);
        setVoxel(FP_X, GROUND_Y + 1, FP_Z + i % 3, color);
    }


    // --- 2. Chalet Structure ---

    // Wood Wall / Timber Framing
    // Walls height: 4 (Ground/Foundation + 2 Stories)
    const WALL_HEIGHT = 4;
    const WALL_BASE_X = CHALET_X_START + 1;
    const WALL_BASE_Z = CHALET_Z_START + 1;
    const INSIDE_X = CHALET_X_START + 2;
    const INSIDE_Z = CHALET_Z_START + 2;
    const FRAME_THICKNESS = 1;

    // Main hollow walls structure
    for (let z = CHALET_Z_START; z < CHALET_Z_START + CHALET_DEPTH; z++) {
        for (let x = CHALET_X_START; x < CHALET_X_START + CHALET_WIDTH; x++) {
            // Iterate vertical voxels (Y=1 to WALL_HEIGHT)
            for (let y = 1; y <= WALL_HEIGHT; y++) {
                // Exterior perimeter (Timber Frame emphasis)
                if (x === CHALET_X_START || x === CHALET_X_START + CHALET_WIDTH - 1 ||
                    z === CHALET_Z_START || z === CHALET_Z_START + CHALET_DEPTH - 1)
                {
                    setVoxel(x, y, z, COLOR_TIMBER_DARK, "matte");
                }
                // Inner structural frame
                if (Math.random() < 0.1 && y > 1) {
                   setVoxel(x, y, z, COLOR_TIMBER_DARK, "matte");
                }

                // Interior wall panels (Light Wood)
                if (x > CHALET_X_START + 1 && x < CHALET_X_START + CHALET_WIDTH - 2 &&
                    z > CHALET_Z_START + 1 && z < CHALET_Z_START + CHALET_DEPTH - 2) {
                    setVoxel(x, y, z, COLOR_WOOD_LIGHT, "matte");
                }
            }
        }
    }

    // --- 3. Roof, Eaves, and Snow ---
    const ROOF_START_Y = WALL_HEIGHT + 1; // Roof starts at Y=5
    const ROOF_HEIGHT = 8;

    // Roof ridge line (Center of the structure)
    const ROOF_CENTER_X = CHALET_X_START + CHALET_WIDTH / 2;
    const ROOF_CENTER_Z = CHALET_Z_START + CHALET_DEPTH / 2;

    // Build the steep gabled roofs on both X axes (front and back)
    for (let x = CHALET_X_START; x < CHALET_X_START + CHALET_WIDTH; x++) {
        // Front slope (Z decreasing, towards Z_START)
        for (let z_offset = 0; z_offset < CHALET_DEPTH / 2 + 1; z_offset++) {
            const z = CHALET_Z_START + CHALET_DEPTH - 1 - z_offset;
            // Calculate required height based on distance from the center line towards the end
            const distance_from_center = Math.abs(z - (CHALET_Z_START + CHALET_DEPTH - 1) / 2);
            const roof_h = Math.max(1, ROOF_HEIGHT - Math.floor(distance_from_center * 1.5));

            // Base roof structure (Shingles)
            for (let y = ROOF_START_Y; y <= ROOF_START_Y + roof_h; y++) {
                if (y > 0) {
                    setVoxel(x, y, z, COLOR_ROOF_SHINGLE, "matte");
                }
            }

            // Snow accumulation on roof slope (thick layer)
            for (let y = ROOF_START_Y + roof_h - SNOW_LAYER_HEIGHT + 1; y <= ROOF_START_Y + roof_h; y++) {
                setVoxel(x, y, z, COLOR_SNOW, "matte");
            }
        }

        // Back slope (opposite side)
        for (let z_offset = 0; z_offset < CHALET_DEPTH / 2 + 1; z_offset++) {
            const z = CHALET_Z_START + z_offset;
            const distance_from_center = Math.abs(z - (CHALET_Z_START + CHALET_DEPTH - 1) / 2);
            const roof_h = Math.max(1, ROOF_HEIGHT - Math.floor(distance_from_center * 1.5));

            // Base roof structure (Shingles)
            for (let y = ROOF_START_Y; y <= ROOF_START_Y + roof_h; y++) {
                if (y > 0) {
                    setVoxel(x, y, z, COLOR_ROOF_SHINGLE, "matte");
                }
            }
            // Snow accumulation
            for (let y = ROOF_START_Y + roof_h - SNOW_LAYER_HEIGHT + 1; y <= ROOF_START_Y + roof_h; y++) {
                setVoxel(x, y, z, COLOR_SNOW, "matte");
            }
        }
    }

    // Eaves Snow
    // Blanket the edges of the roof with thick snow overhang
    for (let x = CHALET_X_START; x < CHALET_X_START + CHALET_WIDTH; x++) {
        [CHALET_Z_START, CHALET_Z_START + CHALET_DEPTH - 1].forEach(z => {
            const avg_height = 5 + Math.floor(Math.random() * 3);
            for (let y = avg_height; y < avg_height + 3; y++) { // 3 voxel thick overhang
                setVoxel(x, y, z, COLOR_SNOW, "matte");
            }
        });
    }


    // --- 4. Chimney and Smoke ---
    const CHIMNEY_X = CHALET_X_START + CHALET_WIDTH - 3;
    const CHIMNEY_Z = CHALET_Z_START + 3;
    const CHIMNEY_BASE_Y = WALL_HEIGHT + 1;

    // Chimney masonry
    const chimneyHeight = 6;
    for (let y = CHIMNEY_BASE_Y; y < CHIMNEY_BASE_Y + chimneyHeight; y++) {
        for (let dx = -1; dx <= 1; dx++) {
            for (let dz = -1; dz <= 1; dz++) {
                if (dx !== 0 || dz !== 0) {
                    setVoxel(CHIMNEY_X + dx, y, CHIMNEY_Z + dz, COLOR_STONE, "matte");
                }
            }
        }
    }

    // Smoke trail (drifting upward)
    const smokeTrailLength = 8;
    for (let i = 0; i < smokeTrailLength; i++) {
        const y = CHIMNEY_BASE_Y + chimneyHeight + i;
        // Jitter the smoke slightly
        const x = CHIMNEY_X + Math.floor(Math.random() * 3) - 1;
        const z = CHIMNEY_Z + Math.floor(Math.random() * 3) - 1;
        setVoxel(x, y, z, COLOR_SMOKE, "matte");
    }


    // --- 5. Specific Details (Windows, Balcony, Door) ---

    // Main entrance door (Front facade, +Z)
    const DOOR_X = CHALET_X_START + CHALET_WIDTH / 2 - 1;
    const DOOR_Z = CHALET_Z_START + CHALET_DEPTH - 1;
    for (let y = 1; y <= WALL_HEIGHT; y++) {
        setVoxel(DOOR_X, y, DOOR_Z, COLOR_TIMBER_DARK, "matte"); // Frame
        // Glowing door area
        setVoxel(DOOR_X, y, DOOR_Z, COLOR_EMISSIVE_GLOW, "emissive");
    }

    // Front Windows (Set of 3 windows on the visible facade, Z=-7)
    const WINDOW_WIDTH = 3;
    const windowYStart = 2;
    const windowYEnd = 3;

    for (let i = 0; i < 3; i++) {
        const windowX = CHALET_X_START + 2 + i * 4;
        const windowZ = CHALET_Z_START + CHALET_DEPTH - 1;

        // Window frame (Dark Timber)
        for (let y = windowYStart; y <= windowYEnd; y++) {
            setVoxel(windowX, y, windowZ, COLOR_TIMBER_DARK, "matte");
        }

        // Glass Pane (Emissive Glow)
        // The inner pane is where the glow comes from
        for (let y = windowYStart + 1; y <= windowYEnd - 1; y++) {
            // Slightly inset to simulate thickness
            setVoxel(windowX + 1, y, windowZ + 1, COLOR_EMISSIVE_GLOW, "glass");
        }
    }

    // Upper Balcony / Railing (Front facade)
    const BALCONY_Y = WALL_HEIGHT;
    const BALCONY_X_START = CHALET_X_START + 5;
    const BALCONY_X_END = CHALET_X_START + CHALET_WIDTH - 5;

    // Balcony floor slab (Wood)
    v.box(
        BALCONY_X_START, BALCONY_Y - 1, CHALET_Z_START + CHALET_DEPTH - 1,
        BALCONY_X_END, BALCONY_Y - 1, CHALET_Z_START + CHALET_DEPTH - 1,
        COLOR_WOOD_LIGHT, "matte"
    );

    // Railing posts (Dark Timber)
    for (let x = BALCONY_X_START; x <= BALCONY_X_END; x += 3) {
        setVoxel(x, BALCONY_Y - 2, CHALET_Z_START + CHALET_DEPTH - 1, COLOR_TIMBER_DARK, "matte");
        setVoxel(x, BALCONY_Y - 1, CHALET_Z_START + CHALET_DEPTH - 1, COLOR_TIMBER_DARK, "matte");
    }


    // --- 6. Snow-Dusted Pines (Flanking) ---
    const PINE_HEIGHT = 10;
    const PINE_RADIUS = 4;

    // Pine function
    const placePine = (cx, cz) => {
        // Trunk
        for (let y = GROUND_Y; y < 3; y++) {
            setVoxel(cx, y, cz, COLOR_TIMBER_DARK, "matte");
        }
        // Foliage (simplistic sphere structure)
        for (let y = 3; y < PINE_HEIGHT; y++) {
            for (let x = -PINE_RADIUS; x <= PINE_RADIUS; x++) {
                for (let z = -PINE_RADIUS; z <= PINE_RADIUS; z++) {
                    const distSq = x * x + z * z + (y - 3) * (y - 3);
                    if (distSq < PINE_RADIUS * PINE_RADIUS) {
                        // Pine needles color (dark green/brown)
                        const pineColor = "#004d00";
                        if (Math.random() < 0.2) {
                            // Add subtle snow dusting
                            setVoxel(cx + x, y, cz + z, COLOR_SNOW, "matte");
                        }
                        setVoxel(cx + x, y, cz + z, pineColor, "matte");
                    }
                }
            }
        }
        // Snow dusting at the base
        for (let i = 0; i < 5; i++) {
             const rx = Math.floor(Math.random() * 3) - 1;
             const rz = Math.floor(Math.random() * 3) - 1;
             setVoxel(cx + rx, GROUND_Y, cz + rz, COLOR_SNOW, "matte");
        }
    };

    // Pine left side
    placePine(CHALET_X_START - 8, CHALET_Z_START + 5);
    placePine(CHALET_X_START - 14, CHALET_Z_START + 10);

    // Pine right side
    placePine(CHALET_X_START + CHALET_WIDTH + 8, CHALET_Z_START + 5);
    placePine(CHALET_X_START + CHALET_WIDTH + 14, CHALET_Z_START + 10);
}
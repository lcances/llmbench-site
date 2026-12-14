function build(v) {
    // --- Material Definitions ---
    const STONE_DARK = "#4a4a4a"; // Basalt/Dark Stone
    const STONE_LIGHT = "#b8a898"; // Light Stone/Craggy rock
    const GRASS = "#4c7a3b"; // Coastal Grass
    const WATER_BASE = "#1a6d9a"; // Teal water
    const WATER_LIGHT = "#3da4bc"; // Lighter, translucent water
    const FOAM = "#ffffff"; // Sea Foam
    const LUMBER = "#8b4513"; // Weathered wood
    const TIMBER_CAGE = "#654321"; // Darker wood for the jetty
    const TOWER_STRIPE_RED = "#cc3300"; // Bold Red
    const TOWER_STRIPE_WHITE = "#ffffff"; // White
    const GLASS = "#add8e6"; // Light Blue/Semi-transparent
    const METAL_DARK = "#333333"; // Dark metal cap
    const BEACON_CORE = "#ffaa00"; // Warm Emissive

    // --- 1. Ocean and Sea Foam ---
    // Base water volume (y=0 to y=6)
    const waterRadius = 64;
    for (let x = -waterRadius; x <= waterRadius; x++) {
        for (let z = -waterRadius; z <= waterRadius; z++) {
            // Define circular area for ocean
            if ((x * x + z * z) > (waterRadius - 5) * (waterRadius - 5)) continue;

            // Layer 1: Deep water (slightly above ground)
            v.box(x - 1, 0, z - 1, x + 1, 5, z + 1, WATER_BASE, "glass"); 
            
            // Layer 2: Shallower water/translucency effect on the edges
            if ((x * x + z * z) > (waterRadius - 15) * (waterRadius - 15)) {
                v.box(x - 1, 0, z - 1, x + 1, 8, z + 1, WATER_LIGHT, "glass");
            }
        }
    }

    // Sea Foam (crashing against the cliff base - simplified perimeter placement)
    // Focus on the expected cliffs/shoreline area
    for (let x = -30; x <= 30; x++) {
        for (let z = -10; z <= 10; z++) {
            // Place foam where the cliff/land mass is expected to meet the water
            if (Math.abs(z) < 5 || Math.abs(x) < 5) {
                v.set(x, 0, z, FOAM, "matte");
            }
        }
    }

    // --- 2. Rocky Cliff (Asymmetric & Craggy) ---
    // Defining a massive, uneven base area for the cliff (approx centered at 0, 0)
    const cliffBaseX = [-20, -18, -15, -12, -10, -8];
    const cliffBaseZ = [-15, -10, -5, 0, 5, 10];
    const cliffHeight = 25;
    const cliffRadius = 35;

    // Use a density check for craggy, asymmetric look
    const generateCliff = (cx, cz) => {
        const height = Math.floor(Math.random() * 15) + 10; // Base height 10-24
        const max_height = Math.floor(Math.random() * 15) + 20; // Max height 20-34
        const complexity = Math.random(); // Controls ruggedness
        for (let y = 1; y < max_height; y++) {
            // Random variation for cragginess using height/complexity
            const localHeightFactor = (complexity * 0.2) + 0.8; 
            if (Math.random() < 0.7) { // 70% chance to place a block
                v.set(cx + Math.floor(Math.random() * 3) - 1, y, cz + Math.floor(Math.random() * 3) - 1, STONE_DARK, "matte");
            }
            if (Math.random() < 0.1) { // Smaller chance for lighter, exposed rock
                v.set(cx + Math.floor(Math.random() * 3) - 1, y, cz + Math.floor(Math.random() * 3) - 1, STONE_LIGHT, "matte");
            }
        }
    };

    // Build the main irregular cliff mass
    for (let i = 0; i < 1500; i++) { // Iterative placement for density
        let x = Math.floor(Math.random() * 60) - 30;
        let z = Math.floor(Math.random() * 60) - 30;

        // Keep placement near the center and define the primary irregular boundary
        if (Math.abs(x) < 35 && Math.abs(z) < 35 && (x*x + z*z) < 1500) {
            let y_rand = Math.floor(Math.random() * 30) + 5; // Height 5 to 34

            // Simulating uneven terrain height based on proximity/randomness
            let terrain_y = Math.min(34, 15 + Math.round((x*x + z*z) / 100) + Math.floor(Math.random() * 10));

            if (y_rand < terrain_y) {
                v.set(x, y_rand, z, STONE_DARK, "matte");
            }
            
            // Add grass patches on the top layer (y = terrain_y - 1)
            if (y_rand === terrain_y - 1 && terrain_y >= 5 && Math.random() < 0.08) {
                 v.set(x, y_rand, z, GRASS, "matte");
            }
        }
    }
    
    // Define the primary point where the lighthouse will sit (a high point on the cliff)
    const lighthouse_cx = 2;
    const lighthouse_cz = 10;
    const lighthouse_cy = 25; // Starting height above ground


    // --- 3. Striped Lighthouse Tower ---
    const towerRadius = 5;
    const towerHeight = 30;
    const towerBaseY = lighthouse_cy;
    
    // Build the main striped tower cylinder
    for(let y = towerBaseY; y < towerBaseY + towerHeight; y++) {
        for(let x = -towerRadius; x <= towerRadius; x++) {
            for(let z = -towerRadius; z <= towerRadius; z++) {
                if (x*x + z*z <= towerRadius*towerRadius) {
                    // Apply vertical stripes (checking y index modulo 2)
                    const color = ((y - towerBaseY) % 4 === 0) ? TOWER_STRIPE_RED : TOWER_STRIPE_WHITE;
                    v.set(lighthouse_cx + x, y, lighthouse_cz + z, color, "matte");
                }
            }
        }
    }

    // Recessed Doorway (Exiting the tower wall)
    const door_x = lighthouse_cx - 2;
    const door_y_top = towerBaseY + 8;
    const door_y_bottom = towerBaseY + 15;
    const door_z = lighthouse_cz;
    v.hollowBox(door_x - 1, door_y_top - 1, door_z - 1, door_x + 1, door_y_bottom + 1, door_z + 1, STONE_DARK, "matte");
    
    // Small Windows (Glass)
    const window_x = lighthouse_cx + 3;
    const window_z = lighthouse_cz - 2;
    // Window set 1
    v.box(window_x, towerBaseY + 10, window_z, window_x + 1, towerBaseY + 12, window_z + 1, GLASS, "glass");
    // Window set 2
    v.box(lighthouse_cx - 3, towerBaseY + 18, lighthouse_cz + 2, lighthouse_cx - 2, towerBaseY + 20, lighthouse_cz + 2, GLASS, "glass");


    // Observation Gallery (Railing)
    const galleryY = towerBaseY + towerHeight - 4;
    const galleryRadius = 4;
    const railingHeight = 2;

    // Supports/Floor
    for (let i = -galleryRadius; i <= galleryRadius; i++) {
        for (let j = -galleryRadius; j <= galleryRadius; j++) {
            if (i*i + j*j <= galleryRadius*galleryRadius) {
                v.set(lighthouse_cx + i, galleryY, lighthouse_cz + j, STONE_LIGHT, "matte");
            }
        }
    }
    
    // Railing
    for (let i = -galleryRadius; i <= galleryRadius; i++) {
        for (let j = -galleryRadius; j <= galleryRadius; j++) {
             if (i*i + j*j <= galleryRadius*galleryRadius) {
                if (i === -galleryRadius || i === galleryRadius || j === -galleryRadius || j === galleryRadius) {
                    v.set(lighthouse_cx + i, galleryY + 1, lighthouse_cz + j, STONE_LIGHT, "matte");
                }
            }
        }
    }


    // --- 4. Lantern Room & Beacon ---
    const lanternBaseY = towerBaseY + towerHeight;
    const lanternRadius = 4;
    const lanternHeight = 6;

    // Lantern Housing (Glass cylinder)
    v.cylinder(lighthouse_cx, lanternBaseY, lighthouse_cz, lanternRadius, lanternHeight, GLASS, "glass");
    
    // Roof/Cap (Dark metal)
    v.box(lighthouse_cx - lanternRadius, lanternBaseY + lanternHeight, lighthouse_cz - lanternRadius, 
           lighthouse_cx + lanternRadius, lanternBaseY + lanternHeight + 2, lighthouse_cz + lanternRadius, 
           METAL_DARK, "metal");
    
    // Beacon Core (Emissive)
    v.set(lighthouse_cx, lanternBaseY + lanternHeight + 1, lighthouse_cz, BEACON_CORE, "emissive");
    v.set(lighthouse_cx, lanternBaseY + lanternHeight + 2, lighthouse_cz, BEACON_CORE, "emissive");


    // --- 5. Keeper's Cottage ---
    const cottage_x = lighthouse_cx + 10;
    const cottage_z = lighthouse_cz + 5;
    const cottage_size = 8;
    const cottage_baseY = 1;

    // Main body (Stone base)
    v.box(cottage_x - cottage_size/2, cottage_baseY, cottage_z - cottage_size/2, 
           cottage_x + cottage_size/2, cottage_baseY + 4, cottage_z + cottage_size/2, 
           STONE_LIGHT, "matte");

    // Timber trim/Accents (simplified)
    v.set(cottage_x - 4, cottage_baseY + 1, cottage_z + 4, LUMBER, "matte");
    v.set(cottage_x + 4, cottage_baseY + 1, cottage_z + 4, LUMBER, "matte");

    // Pitched Roof (approximated)
    const roofHeight = 5;
    const roofBaseY = cottage_baseY + 4;
    for (let x = -cottage_size/2; x <= cottage_size/2; x++) {
        for (let z = -cottage_size/2; z <= cottage_size/2; z++) {
            // Simple triangular roof geometry approximation
            let roof_y = roofBaseY + 1 + Math.max(0, (Math.abs(x) - cottage_size/2) * 2 + (Math.abs(z) - cottage_size/2) * 2);
            if (roof_y < roofBaseY + roofHeight) {
                v.set(cottage_x + x, roof_y, cottage_z + z, "#800000", "matte"); // Dark red roof color
            }
        }
    }

    // Window (Warm lit)
    v.box(cottage_x - 2, cottage_baseY + 1, cottage_z, cottage_x, cottage_baseY + 3, cottage_z + 1, "#ffbb88", "emissive");


    // --- 6. Jetty/Dock ---
    const jetty_start_x = cottage_x;
    const jetty_start_z = cottage_z + cottage_size/2;
    const jetty_length = 18;
    const jetty_width = 3;
    const jetty_baseY = 1;

    // Main walkway
    for (let i = 0; i < jetty_length; i++) {
        v.box(jetty_start_x, jetty_baseY, jetty_start_z + i, 
               jetty_start_x + 1, jetty_baseY + 1, jetty_start_z + i + jetty_width, 
               TIMBER_CAGE, "matte");
    }

    // End supports
    v.box(jetty_start_x, jetty_baseY, jetty_start_z + jetty_length, 
           jetty_start_x + 2, jetty_baseY + 1, jetty_start_z + jetty_length + 2, 
           LUMBER, "matte"); 
}
function build(v) {
    // --- Color & Material Definitions ---
    const COLOR_GRASS = "#32a852"; // Lush Green
    const COLOR_ROCK = "#7e7a7a"; // Gray Stone
    const COLOR_DARK_WOOD = "#4a331d"; // Dark Brown
    const COLOR_LIGHT_WOOD = "#e6c29e"; // Pale Canvas/Trim
    const COLOR_COBBLE = "#808080"; // Cobblestone Gray
    const COLOR_WATER = "#4499ff"; // Blue Water
    const COLOR_FOAM = "#ffffff"; // White Foam
    const COLOR_SAND = "#b89977"; // Sand/Earth tone for roots

    const MAT_STONE = "matte";
    const MAT_WOOD = "matte";
    const MAT_COBBLE = "matte";
    const MAT_WATER = "glass";
    const MAT_EMISSIVE = "emissive";
    const MAT_FOLIAGE = "matte";


    // --- 1. Floating Island Structure (The Mass) ---

    // Island core dimensions: roughly 25x25 XZ area, extending up from Y=0
    const ISLAND_CENTER_X = 0;
    const ISLAND_CENTER_Z = 0;
    const ISLAND_HEIGHT = 15;
    const ISLAND_RADIUS = 15; 

    // A. Top Surface (Lush Grass Terraces)
    for (let x = -ISLAND_RADIUS; x <= ISLAND_RADIUS; x++) {
        for (let z = -ISLAND_RADIUS; z <= ISLAND_RADIUS; z++) {
            // Define the main flat grassy patch
            if (Math.hypot(x - ISLAND_CENTER_X, z - ISLAND_CENTER_Z) < ISLAND_RADIUS * 0.9) {
                // Grass layer (Y=0)
                v.set(x, 0, z, COLOR_GRASS, MAT_FOLIAGE);
                // Sub-grass/soil layer (Y=-1)
                v.set(x, -1, z, COLOR_SAND, MAT_FOLIAGE);
            }
        }
    }

    // B. Underside (Irregular Rocky Taperness)
    // Focus on the rocky cliff face beneath the main patch
    for (let y = -20; y <= -5; y++) {
        for (let x = -ISLAND_RADIUS; x <= ISLAND_RADIUS; x++) {
            for (let z = -ISLAND_RADIUS; z <= ISLAND_RADIUS; z++) {
                // Calculate distance from center
                const dist = Math.hypot(x - ISLAND_CENTER_X, z - ISLAND_CENTER_Z);
                
                // Tapering rock profile: rock is present if dist is less than R, modulated by depth |y|
                // The profile is irregular.
                const max_radius = ISLAND_RADIUS - (Math.abs(y) * 0.8) + Math.floor(Math.random() * 2);
                
                if (dist < max_radius) {
                    v.set(x, y, z, COLOR_ROCK, MAT_STONE);
                }
            }
        }
    }

    // C. Trailing Roots and Vines (Organic Detail)
    for (let i = 0; i < 50; i++) {
        const randX = Math.floor(Math.random() * (ISLAND_RADIUS * 2)) - ISLAND_RADIUS;
        const randZ = Math.floor(Math.random() * (ISLAND_RADIUS * 2)) - ISLAND_RADIUS;
        const baseY_root = 0;

        // Create a root descending into the rock
        for (let j = 0; j < 5; j++) {
            const rootY = baseY_root - j;
            if (randX >= -ISLAND_RADIUS && randX <= ISLAND_RADIUS && 
                randZ >= -ISLAND_RADIUS && randZ <= ISLAND_RADIUS && 
                rootY <= 0) {
                // Root structure
                v.set(randX + Math.floor(Math.random() * 2) - 1, rootY, randZ + Math.floor(Math.random() * 2) - 1, COLOR_SAND, MAT_FOLIAGE);
                // Vine detail (hangs down)
                if (Math.random() > 0.7) {
                     v.set(randX, rootY + 1, randZ, COLOR_GRASS, MAT_FOLIAGE); // green vine
                }
            }
        }
    }


    // --- 2. Windmill Structure (The Citadel) ---
    const WM_X = 8;
    const WM_Z = 5;
    const WM_BASE_Y = 1;
    const TOWER_WIDTH = 3;

    // A. Tower Shaft (Stone)
    for (let y = 0; y < 12; y++) {
        for (let x = -1; x <= 1; x++) {
            for (let z = -1; z <= 1; z++) {
                v.set(WM_X + x, WM_BASE_Y + y, WM_Z + z, COLOR_ROCK, MAT_STONE);
            }
        }
    }

    // B. Roof (Conical Shingled)
    // Use a small cylinder for the conical shape approximation
    const TOWER_TOP_Y = WM_BASE_Y + 12;
    const ROOF_RADIUS = 4;
    const ROOF_HEIGHT = 6;

    for (let y = 0; y < ROOF_HEIGHT; y++) {
        const currentRadius = ROOF_RADIUS - Math.floor(y / 2) - 1; // Tapering
        if (currentRadius >= 1) {
            for (let x = 0; x < 2 * Math.PI; x += 1) {
                const radX = Math.round(currentRadius * Math.cos(x));
                const radZ = Math.round(currentRadius * Math.sin(x));
                v.set(WM_X + radX, TOWER_TOP_Y - y, WM_Z + radZ, "#8b4513", MAT_STONE); // Dark Shingles
            }
        }
    }

    // C. Entryway and Windows (Emissive Detail)
    const ENTRY_Y = WM_BASE_Y + 3;
    // Doorway
    v.box(WM_X - 1, ENTRY_Y, WM_Z - 1, WM_X + 1, ENTRY_Y + 3, WM_Z + 1, COLOR_DARK_WOOD, MAT_WOOD);
    v.box(WM_X, ENTRY_Y + 1, WM_Z, WM_X, ENTRY_Y + 3, WM_Z, COLOR_ROCK, MAT_STONE);
    // Doorway light
    v.box(WM_X, ENTRY_Y + 1, WM_Z, WM_X, ENTRY_Y + 3, WM_Z, "#ffaa00", MAT_EMISSIVE); 

    // Window arches (Y=8, Y=9)
    for (let y_win = 8; y_win <= 9; y_win++) {
        // Small arched window detail
        v.box(WM_X - 2, y_win, WM_Z - 2, WM_X - 1, y_win + 1, WM_Z - 2, COLOR_ROCK, MAT_STONE);
        v.box(WM_X + 1, y_win, WM_Z + 1, WM_X + 2, y_win + 1, WM_Z + 1, COLOR_ROCK, MAT_STONE);
        // Window lighting
        v.box(WM_X - 1, y_win + 1, WM_Z - 1, WM_X, y_win + 2, WM_Z, "#ffff00", MAT_EMISSIVE);
    }

    // D. Cobblestone Path to Door
    const PATH_MAX_Y = ENTRY_Y;
    for (let y = WM_BASE_Y; y <= PATH_MAX_Y; y++) {
        // Create a path leading from (WM_X-1, y, WM_Z-1) towards the door
        if (y === WM_BASE_Y) {
            v.box(WM_X - 5, y, WM_Z - 1, WM_X - 2, y, WM_Z - 1, COLOR_COBBLE, MAT_COBBLE);
        } else {
            v.box(WM_X - 2, y, WM_Z - 1, WM_X - 1, y, WM_Z - 1, COLOR_COBBLE, MAT_COBBLE);
        }
    }


    // --- 3. Windmill Sails (Four Angled) ---
    const HUB_X = WM_X;
    const HUB_Y = TOWER_TOP_Y - 1;
    const HUB_Z = WM_Z;
    const SAIL_LENGTH = 8;
    const SAIL_WIDTH = 2;
    
    // Rotating Hub (Dark Wood)
    v.box(HUB_X - 1, HUB_Y, HUB_Z - 1, HUB_X + 1, HUB_Y + 1, HUB_Z + 1, COLOR_DARK_WOOD, MAT_WOOD);

    // Four angled sails projections (using a simple diamond/lattice structure)
    const sails = [
        [0, 1], // Front Right-Up (approx)
        [1, 0], // Right-Rear-Down (approx)
        [0, -1], // Back Left-Up (approx)
        [-1, 0] // Left-Front-Down (approx)
    ];

    for (const [dx, dz] of sails) {
        // Frame (Dark Wood)
        for (let i = 0; i < SAIL_LENGTH; i++) {
             // Project along the vector (dx, dz). Simplified projection for lattice effect.
             const x_proj = Math.round(i * dx / SAIL_LENGTH);
             const z_proj = Math.round(i * dz / SAIL_LENGTH);
             const current_x = HUB_X + x_proj * 2;
             const current_z = HUB_Z + z_proj * 2;

             // 2x2 section for frame/lattice
             v.set(current_x, HUB_Y, current_z, COLOR_DARK_WOOD, MAT_WOOD);
             v.set(current_x + 1, HUB_Y, current_z, COLOR_DARK_WOOD, MAT_WOOD);
        }

        // Canvas/Cloth (Pale) - filling in the general projected shape
        for (let i = 1; i < SAIL_LENGTH; i += 2) {
            const x_proj = Math.round(i * dx / SAIL_LENGTH);
            const z_proj = Math.round(i * dz / SAIL_LENGTH);
            const current_x = HUB_X + x_proj * 2;
            const current_z = HUB_Z + z_proj * 2;
            
            v.set(current_x, HUB_Y, current_z, COLOR_LIGHT_WOOD, MAT_WOOD);
        }
    }


    // --- 4. Waterfall and Spring ---
    const WATERFALL_X = WM_X + 1;
    const WATERFALL_Z = WM_Z - 3;
    const SPRING_Y = WM_BASE_Y + 12;

    // Spring Pool (top edge of the cliff)
    v.box(WATERFALL_X - 1, SPRING_Y, WATERFALL_Z - 1, WATERFALL_X + 1, SPRING_Y, WATERFALL_Z + 1, COLOR_WATER, MAT_WATER);

    // Cascade (The fall)
    for (let y = SPRING_Y - 1; y >= -15; y -= 1) {
        if (y >= -10) { // Keep falls visible but slightly contained
            v.set(WATERFALL_X, y, WATERFALL_Z, COLOR_WATER, MAT_WATER);
            // Add white foam elements at the lip and along the fall
            if (y === SPRING_Y - 1) {
                 v.set(WATERFALL_X + 1, y, WATERFALL_Z, COLOR_FOAM, MAT_WATER);
                 v.set(WATERFALL_X - 1, y, WATERFALL_Z, COLOR_FOAM, MAT_WATER);
            }
        }
    }


    // --- 5. Foliage and Framing Elements (Stylized Tree/Shrubs) ---
    
    // Tree (Near island edge)
    const TREE_X = ISLAND_CENTER_X - ISLAND_RADIUS;
    const TREE_Z = ISLAND_CENTER_Z + 10;
    
    // Trunk (2x2 base)
    for (let y = 0; y < 4; y++) {
        v.box(TREE_X, y, TREE_Z, TREE_X + 1, y + 1, TREE_Z + 1, COLOR_DARK_WOOD, MAT_WOOD);
    }
    
    // Foliage (Sphere/Cluster approximation)
    // Use randomized sphere placement for a bushy cloud effect
    for (let i = 0; i < 150; i++) {
        const cx = TREE_X + 0.5;
        const cz = TREE_Z + 0.5;
        const cy = 3;

        const rx = Math.random() * 4 - 2;
        const rz = Math.random() * 4 - 2;
        const ry = Math.random() * 3 + 1;

        const distSq = rx * rx + rz * rz + ry * ry;

        if (distSq < 16) { // Radius cap of 4
            v.set(Math.round(cx + rx), Math.round(cy + ry), Math.round(cz + rz), COLOR_GRASS, MAT_FOLIAGE);
        }
    }

     // Frame Rock Cluster (near the windmill path)
    const ROCK_CLUSTER_X = WM_X - 6;
    const ROCK_CLUSTER_Z = WM_Z + 5;
    for (let i = 0; i < 30; i++) {
        const rx = Math.floor(Math.random() * 3) - 1;
        const rz = Math.floor(Math.random() * 3) - 1;
        const ry = Math.floor(Math.random() * 4);
        
        if (ry >= 0) {
             v.set(ROCK_CLUSTER_X + rx, ry, ROCK_CLUSTER_Z + rz, COLOR_ROCK, MAT_STONE);
        }
    }
}
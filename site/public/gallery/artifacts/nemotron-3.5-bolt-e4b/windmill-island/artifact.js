function build(v) {
    // --- Materials and Colors ---
    const MAT_STONE = "matte";
    const MAT_WOOD = "matte";
    const MAT_FOLIAGE = "matte";
    const MAT_GLASS = "glass";
    const MAT_EMISSIVE = "emissive";

    const COLOR_ROCK = "#8B4513"; // Earthy brown/rock
    const COLOR_GRASS = "#4CAF50"; // Lush green
    const COLOR_WATER = "#00BFFF"; // Deep blue
    const COLOR_FOAM = "#FFFFFF"; 
    const COLOR_TIMBER = "#654321"; // Dark wood
    const COLOR_PATH = "#A9A9A9"; // Cobblestone grey
    const COLOR_EMISSIVE = "#FFD700"; // Warm gold for windows/door
    const COLOR_CANVAS = "#FAF0E6"; // Pale canvas

    // --- 1. Floating Island Base (Rocky Underside) ---
    // Create an irregular, tapering rocky mass from y=-20 up to y=-2.
    for (let x = -20; x <= 20; x++) {
        for (let z = -20; z <= 20; z++) {
            // Irregular shape function: wider near the top, tapering/uneven below
            let max_y = 0;
            // Base level is y=0 for the grass
            if (Math.abs(x) + Math.abs(z) < 30) {
                // Height calculation: Irregular taper
                let height_taper = Math.max(0, 20 - Math.round((Math.abs(x) + Math.abs(z)) / 5));
                max_y = height_taper;
            }
            
            for (let y = -20; y <= max_y; y++) {
                // Apply slight randomness to mimic natural erosion/texture
                if (Math.random() < 0.95) {
                    v.set(x, y, z, COLOR_ROCK, MAT_STONE);
                }
            }
        }
    }

    // --- 2. Terraced Grassy Top & Roots ---
    // The main island platform is centered (x=0, z=0)
    const ISLAND_RADIUS = 25;
    for (let x = -ISLAND_RADIUS; x <= ISLAND_RADIUS; x++) {
        for (let z = -ISLAND_RADIUS; z <= ISLAND_RADIUS; z++) {
            if ((x * x + z * z) <= ISLAND_RADIUS * ISLAND_RADIUS) {
                // Grassy top layer at y=0
                v.set(x, 0, z, COLOR_GRASS, MAT_FOLIAGE);

                // Terracing/dirt layer below
                if (y >= -1 && y < 0) {
                     v.set(x, -1, z, "#7B8F5B", MAT_FOLIAGE); // Darker earth
                }
            }
        }
    }

    // Trailing roots and vines detail (near the edge)
    for (let i = 0; i < 50; i++) {
        let rx = Math.floor(Math.random() * (ISLAND_RADIUS / 2)) + Math.random() * 10 - 5;
        let rz = Math.floor(Math.random() * (ISLAND_RADIUS / 2)) + Math.random() * 10 - 5;
        
        // Focus roots near the edge y=-1
        rx = Math.round(rx);
        rz = Math.round(rz);

        // Simulate root hanging down
        v.set(rx, -1, rz, "#5E4A3A", MAT_STONE);
        v.set(rx, -2, rz, "#5E4A3A", MAT_STONE); 
        
        // Simulate hanging vines
        v.set(rx, -3, rz, "#38761D", MAT_FOLIAGE);
        v.set(rx, -4, rz, "#38761D", MAT_FOLIAGE);
    }


    // --- 3. Windmill Tower & Path (Centered near x=0, z=15) ---
    const WM_CENTER_X = 0;
    const WM_CENTER_Z = 15;
    const TOWER_HEIGHT = 12;
    const TOWER_BASE_RADIUS = 4;
    const TOWER_TOP_RADIUS = 2;

    // Cobblestone path leading up
    for (let z = 15; z >= 5; z--) {
        for (let x = -1; x <= 1; x++) {
            v.set(x, 0, z, COLOR_PATH, MAT_STONE);
        }
    }

    // Tower structure (tapering, simple approximation)
    for (let y = 0; y < TOWER_HEIGHT; y++) {
        let radius = TOWER_BASE_RADIUS - (TOWER_BASE_RADIUS - TOWER_TOP_RADIUS) * (y / (TOWER_HEIGHT - 1));
        const r = Math.ceil(radius);
        
        for (let x = -r; x <= r; x++) {
            for (let z = -r; z <= r; z++) {
                if (Math.abs(x) + Math.abs(z) <= r) { // Diamond shape for cylindrical effect
                    v.set(x, y, z, COLOR_TIMBER, MAT_WOOD);
                }
            }
        }
    }

    // Roof (Conical approximation using a high box)
    const ROOF_HEIGHT = 4;
    v.box(WM_CENTER_X - 3, TOWER_HEIGHT, WM_CENTER_Z - 3, 
           WM_CENTER_X + 3, TOWER_HEIGHT + ROOF_HEIGHT - 1, WM_CENTER_Z + 3, 
           "#704214", MAT_WOOD);

    // Details: Doorway and Arched Windows (y=1 to y=3)
    // Doorway (front face, z=WM_CENTER_Z + r)
    v.clear(WM_CENTER_X, 1, WM_CENTER_Z + 3);
    v.clear(WM_CENTER_X, 2, WM_CENTER_Z + 3);
    v.clear(WM_CENTER_X, 3, WM_CENTER_Z + 3);
    v.set(WM_CENTER_X, 2, WM_CENTER_Z + 3, COLOR_EMISSIVE, MAT_EMISSIVE); // Door light

    // Arched Window (side, x=r)
    v.clear(WM_CENTER_X + 2, 1, WM_CENTER_Z);
    v.clear(WM_CENTER_X + 2, 2, WM_CENTER_Z);
    v.clear(WM_CENTER_X + 2, 3, WM_CENTER_Z);
    v.set(WM_CENTER_X + 2, 2, WM_CENTER_Z, COLOR_EMISSIVE, MAT_EMISSIVE); // Window light

    // --- 4. Four Angled Sails ---
    const HUB_X = WM_CENTER_X;
    const HUB_Y = 7;
    const HUB_Z = WM_CENTER_Z;
    const SAIL_LENGTH = 6;

    // Hub (Central rotating block)
    v.box(HUB_X - 1, HUB_Y - 1, HUB_Z - 1, HUB_X + 1, HUB_Y + 1, HUB_Z + 1, COLOR_TIMBER, MAT_WOOD);

    // Sails (Angled lattice structure)
    const sail_directions = [
        { dx: 0, dz: 1 },  // Front
        { dx: 1, dz: 0 },  // Right
        { dx: 0, dz: -1 }, // Back
        { dx: -1, dz: 0 }  // Left
    ];

    for (const dir of sail_directions) {
        // Frame (dark wood line)
        for (let i = 1; i <= SAIL_LENGTH; i++) {
            let x = HUB_X + dir.dx * i;
            let z = HUB_Z + dir.dz * i;
            v.set(x, HUB_Y, z, COLOR_TIMBER, MAT_WOOD);
        }

        // Canvas (pale cloth block) - slightly offset from frame for visual separation
        for (let i = 2; i <= SAIL_LENGTH - 1; i++) {
            let x = HUB_X + dir.dx * i;
            let z = HUB_Z + dir.dz * i;
            v.set(x, HUB_Y, z, COLOR_CANVAS, MAT_FOLIAGE); // Using foliage for light fabric
        }
    }

    // --- 5. Waterfall ---
    // Spring location: near the edge, x=-20, z=20 (assuming top edge of island)
    const FALL_X = -20;
    const FALL_Z = 20;
    const WATER_HEIGHT = 10;

    // Spring pool at y=0
    v.box(FALL_X - 1, -1, FALL_Z - 1, FALL_X + 1, 0, FALL_Z + 1, COLOR_WATER, MAT_GLASS); 

    // Cascading fall
    for (let y = 1; y < WATER_HEIGHT; y++) {
        // Wider at the top, narrower towards the bottom (tapering effect)
        let radius = 2 - (y / WATER_HEIGHT) * 1.5; 
        
        // Approximate cone/cascade shape
        for (let dx = -Math.ceil(radius); dx <= Math.ceil(radius); dx++) {
            for (let dz = -Math.ceil(radius); dz <= Math.ceil(radius); dz++) {
                if (Math.abs(dx) + Math.abs(dz) <= Math.ceil(radius)) {
                     v.set(FALL_X + dx, -1 + y, FALL_Z + dz, COLOR_WATER, MAT_GLASS);
                }
            }
        }
    }
    
    // White foam at the turbulent lip (y=0)
    v.box(FALL_X - 2, 0, FALL_Z - 2, FALL_X + 2, 0, FALL_Z + 2, COLOR_FOAM, MAT_FOLIAGE);

    // --- 6. Foliage and Framing Rocks ---
    // Stylized Tree (near the windmill, x=5, z=15)
    v.set(5, 0, 15, COLOR_GRASS, MAT_FOLIAGE); // Base
    v.set(5, 1, 15, COLOR_GRASS, MAT_FOLIAGE); // Trunk approximation
    v.set(5, 2, 15, COLOR_GRASS, MAT_FOLIAGE);
    // Canopy approximation (simple sphere/box-like cluster)
    for(let y = 0; y < 4; y++) {
        for(let z = 13; z <= 17; z++) {
            for(let x = 3; x <= 7; x++) {
                 if(Math.abs(x-5) + Math.abs(z-15) <= 3) {
                    v.set(x, y, z, COLOR_GRASS, MAT_FOLIAGE);
                 }
            }
        }
    }

    // Framing Rocks (far corner)
    v.box(20, -2, 20, 22, 0, 22, COLOR_ROCK, MAT_STONE);
    v.box(-20, -2, -20, -18, 0, -18, COLOR_ROCK, MAT_STONE);
}
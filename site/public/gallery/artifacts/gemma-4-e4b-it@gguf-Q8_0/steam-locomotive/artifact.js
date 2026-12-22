function build(v) {
    // --- Colors and Materials ---
    const C_BALLAST = "#888888";
    const M_MATTE = "matte";
    const M_METAL = "metal";
    const M_GLASS = "glass";
    const M_EMISSIVE = "emissive";

    const C_BRIAR = "#654321"; // Wood/Sleepers
    const C_GRIT = "#555555";  // Ballast
    const C_DARK_IRON = "#111111"; // Boiler/Frame
    const C_BRASS = "#FFD700";   // Fittings
    const C_STEEL = "#333333";   // Rails/Metal Details

    const C_RED = "#CC0000";     // Wheels
    const C_WHITE = "#FFFFFF";   // Steam/Smoke
    const C_COAL = "#1A1A1A";    // Coal
    const C_WINDOW = "#AADDFF";  // Glass light

    // --- 1. Railway Track ---
    const BASE_Y = 0;
    const TRACK_LENGTH = 60;
    const TRACK_WIDTH = 8;

    // Ballast Bed
    for (let z = -TRACK_LENGTH / 2; z <= TRACK_LENGTH / 2; z++) {
        for (let x = -TRACK_WIDTH; x <= TRACK_WIDTH; x++) {
            // Gravel layer
            v.set(x, BASE_Y, z, C_GRIT, M_MATTE);
            // Sub-gravel/earth layer
            v.set(x, BASE_Y - 1, z, "#505050", M_MATTE);
        }
    }

    // Sleepers/Crossties (running along Z)
    const SLEEPER_HEIGHT = 1;
    for (let z = -TRACK_LENGTH / 2; z <= TRACK_LENGTH / 2; z += 5) {
        for (let x = -7; x <= 7; x += 4) {
            v.box(x - 1, BASE_Y - SLEEPER_HEIGHT, z, x + 1, BASE_Y, z + 1, C_BRIAR, M_MATTE);
        }
    }

    // Steel Rails (Twin parallel lines)
    const RAIL_Y = BASE_Y - 1;
    const RAIL_THICK = 1;
    for (let z = -TRACK_LENGTH / 2; z <= TRACK_LENGTH / 2; z++) {
        // Left Rail
        v.line(-3, RAIL_Y, z, -3, RAIL_Y + 1, z, C_STEEL, M_METAL);
        // Right Rail
        v.line(3, RAIL_Y, z, 3, RAIL_Y + 1, z, C_STEEL, M_METAL);
    }


    // --- Locomotive Positioning Start ---
    // The locomotive starts slightly past the track edge in Z.
    const LOCO_START_Z = 10;

    // --- 2. Chassis and Frame (Dark Iron) ---
    const CHASSIS_Y_BASE = BASE_Y + 1;
    const CHASSIS_H = 6;
    const CHASSIS_W = 4;
    const LOCO_LENGTH = 45;

    // Main frame structure
    v.box(-CHASSIS_W, CHASSIS_Y_BASE - CHASSIS_H, LOCO_START_Z, CHASSIS_W, CHASSIS_Y_BASE, LOCO_START_Z + LOCO_LENGTH, C_DARK_IRON, M_MATTE);

    // Cowcatcher (Angled dark iron front)
    v.box(-CHASSIS_W - 2, CHASSIS_Y_BASE - 2, LOCO_START_Z - 5, 0, CHASSIS_Y_BASE + 2, LOCO_START_Z, C_DARK_IRON, M_MATTE);
    v.box(-CHASSIS_W - 2, CHASSIS_Y_BASE - 1, LOCO_START_Z - 5, 0, CHASSIS_Y_BASE + 1, LOCO_START_Z, C_DARK_IRON, M_MATTE);


    // --- 3. Boiler and Fittings ---
    const BOILER_CX = 0;
    const BOILER_CL = 25;
    const BOILER_R = 4;
    const BOILER_H = 10;

    // Main Boiler (Charcoal Iron)
    v.cylinder(BOILER_CX, CHASSIS_Y_BASE + 1, LOCO_START_Z + 5, BOILER_R, BOILER_H, C_DARK_IRON, M_MATTE);

    // Brass Steam Bands (Horizontal details)
    const BAND_Y_OFFSET = 3;
    for (let y = 0; y < BOILER_H; y += 4) {
        const band_y = CHASSIS_Y_BASE + 1 + y;
        // Thin brass ring around the boiler
        v.cylinder(BOILER_CX, band_y, LOCO_START_Z + 5 + BOILER_CL / 2, BOILER_R + 0.5, 1, C_BRASS, M_METAL);
    }

    // Steam Dome
    v.box(0, CHASSIS_Y_BASE + BOILER_H + 1, LOCO_START_Z + BOILER_CL / 2 - 3, 1, CHASSIS_Y_BASE + BOILER_H + 3, LOCO_START_Z + BOILER_CL / 2 + 3, C_DARK_IRON, M_MATTE);

    // Headlamp (Emissive)
    v.box(0, CHASSIS_Y_BASE + BOILER_H + 4, LOCO_START_Z + BOILER_CL / 2 - 1, 1, CHASSIS_Y_BASE + BOILER_H + 5, LOCO_START_Z + BOILER_CL / 2, "#FFFF66", M_EMISSIVE);

    // Smokestack (Flared)
    const SMOKESTACK_Z = LOCO_START_Z + 1;
    const SMOKE_H = 8;
    // Base stack
    v.cylinder(0, CHASSIS_Y_BASE + BOILER_H, SMOKESTACK_Z, 2, SMOKE_H - 2, C_DARK_IRON, M_MATTE);
    // Flared lip
    v.box(-2, CHASSIS_Y_BASE + BOILER_H + SMOKE_H - 2, SMOKESTACK_Z - 1, 2, CHASSIS_Y_BASE + BOILER_H + SMOKE_H - 1, SMOKESTACK_Z + 1, C_DARK_IRON, M_MATTE);


    // Steam Plume (Billowing backward and upward)
    const PLUME_BASE_Z = SMOKESTACK_Z + 1;
    const PLUME_HEIGHT = 6;
    for (let i = 0; i < 20; i++) {
        let z_pos = PLUME_BASE_Z + i * (1 + Math.random() * 0.5);
        let y_offset = i * 0.5 + Math.random() * 1.5;
        let x_spread = Math.round(i * 0.3 * (1 + Math.random()));
        
        // White/Light Gray steam puff
        v.box(
            -x_spread, 
            CHASSIS_Y_BASE + BOILER_H + 1 + y_offset, 
            z_pos, 
            x_spread, 
            CHASSIS_Y_BASE + BOILER_H + 3 + y_offset, 
            z_pos + 2, 
            C_WHITE, M_MATTE
        );
    }

    // --- 4. Wheels and Running Gear ---
    const WHEEL_RADIUS = 3;
    const WHEEL_Y = CHASSIS_Y_BASE - 1;

    // Driving Wheels (x positioned relative to BOILER_CX)
    const wheel_positions = [
        {-BOILER_CL / 2, 0}, // Front Driver Wheel
        {BOILER_CL / 2, 0}   // Rear Driver Wheel
    ];

    for (const [wheel_x, wheel_z] of wheel_positions) {
        // Wheel body (Red)
        v.cylinder(wheel_x, WHEEL_Y, LOCO_START_Z + wheel_z, WHEEL_RADIUS, WHEEL_RADIUS * 2, C_RED, M_MATTE);

        // Spokes (Simplified line representation)
        for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI / 4);
            const spoke_len = WHEEL_RADIUS - 0.5;
            v.line(
                wheel_x, WHEEL_Y, LOCO_START_Z + wheel_z, 
                wheel_x + spoke_len * Math.cos(angle), WHEEL_Y, 
                LOCO_START_Z + wheel_z + spoke_len * Math.sin(angle), 
                "#330000", M_MATTE
            );
        }
    }

    // Connective Rods (Black Metal)
    // Midline connection, simplified
    v.line(
        -BOILER_CL / 2, CHASSIS_Y_BASE - 1, LOCO_START_Z + 5, 
        BOILER_CL / 2, CHASSIS_Y_BASE - 1, LOCO_START_Z + 5, 
        C_DARK_IRON, M_METAL
    );


    // Bogie Wheels (Front Axle, smaller)
    const BOGIE_X = -BOILER_CL / 2 - 5;
    const BOGIE_RADIUS = 2;
    v.cylinder(BOGIE_X, WHEEL_Y, LOCO_START_Z + 5, BOGIE_RADIUS, BOGIE_RADIUS * 2, C_STEEL, M_METAL);


    // --- 5. Cab Structure ---
    const CAB_X_START = BOILER_CL / 2 + 3;
    const CAB_Z_START = LOCO_START_Z + BOILER_CL / 2 - 5;
    const CAB_H = 8;
    const CAB_W = 5;
    const CAB_L = 12;

    // Main CAB Box
    v.box(CAB_X_START, CHASSIS_Y_BASE + 1, CAB_Z_START, CAB_X_START + CAB_W, CHASSIS_Y_BASE + CAB_H, CAB_Z_START + CAB_L, C_DARK_IRON, M_MATTE);

    // Arched roof (Simplified: rounded top edges)
    for (let z = CAB_Z_START; z < CAB_Z_START + CAB_L; z++) {
        for (let x = CAB_X_START; x <= CAB_X_START + CAB_W; x++) {
            // Top rail
            v.set(x, CHASSIS_Y_BASE + CAB_H, z, C_DARK_IRON);
        }
        // Slight roof curve
        for (let x = CAB_X_START + 1; x < CAB_X_START + CAB_W - 1; x++) {
            v.set(x, CHASSIS_Y_BASE + CAB_H, z, C_DARK_IRON);
        }
    }


    // Cab Windows (Glass)
    const WINDOW_Y = CHASSIS_Y_BASE + 2;
    const WINDOW_H = 5;
    const WINDOW_W = 2;
    const WINDOW_Z_POS = CAB_Z_START + 2;
    for (let x = CAB_X_START + 1; x < CAB_X_START + CAB_W - 1; x++) {
        // Side windows
        v.box(x, WINDOW_Y, WINDOW_Z_POS, x, WINDOW_Y + WINDOW_H, WINDOW_Z_POS + 1, C_WINDOW, M_GLASS);
        v.box(x, WINDOW_Y, CAB_Z_START + CAB_L - 2, x, WINDOW_Y + WINDOW_H, CAB_Z_START + CAB_L - 1, C_WINDOW, M_GLASS);
    }


    // --- 6. Coal Tender ---
    const TENDER_X_START = CAB_X_START + CAB_W + 1;
    const TENDER_Y_BASE = CHASSIS_Y_BASE + 1;
    const TENDER_WIDTH = 6;
    const TENDER_HEIGHT = 9;
    const TENDER_LENGTH = 20;
    const TENDER_Z_START = CAB_Z_START + CAB_L;

    // Tender frame (dark iron)
    v.box(TENDER_X_START, TENDER_Y_BASE - TENDER_HEIGHT, TENDER_Z_START, 
           TENDER_X_START + TENDER_WIDTH, TENDER_Y_BASE, TENDER_Z_START + TENDER_LENGTH, 
           C_DARK_IRON, M_MATTE);

    // Coal Heap (Filling the tender bed)
    const COAL_Z_MAX = 15; // Max height of the coal
    for (let z = 0; z < TENDER_LENGTH; z++) {
        // Determine height profile (tapered coal pile)
        const height_at_z = Math.max(3, Math.floor(COAL_Z_MAX * (1 - Math.abs(z - TENDER_LENGTH / 2) / (TENDER_LENGTH / 2))));

        for (let y = 0; y < height_at_z; y++) {
            for (let x = 0; x < TENDER_WIDTH; x++) {
                v.set(
                    TENDER_X_START + x, 
                    TENDER_Y_BASE - TENDER_HEIGHT + 1 + y, 
                    TENDER_Z_START + z, 
                    C_COAL, M_MATTE
                );
            }
        }
    }
}
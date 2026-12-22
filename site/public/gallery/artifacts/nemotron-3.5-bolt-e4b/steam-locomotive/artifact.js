function build(v) {
    // --- Constants ---
    const IRON_BLACK = "#333333";
    const BRASS = "#ccaa00";
    const WOOD = "#654321";
    const GRAVEL = "#888888";
    const RED = "#cc0000";
    const WHITE = "#ffffff";
    const LIGHT_GRAY = "#dddddd";
    const GLASS = "#aaddff";
    const EMISSIVE_ORANGE = "#ff8800";

    // --- 1. Railway Track ---
    // Ballast bed (y=0, extending somewhat)
    v.box(-5, 0, -40, 5, 0, 40, GRAVEL, "matte");

    // Crossties (y=0, height 1)
    for (let z = -38; z <= 38; z += 4) {
        v.box(-10, 0, z, 10, 1, z + 1, WOOD, "matte");
    }

    // Steel Rails (on top of ties/ballast)
    const RAIL_HEIGHT = 1;
    const RAIL_WIDTH = 1;
    for (let z = -40; z <= 40; z += 1) {
        // Left rail
        v.line(-9, RAIL_HEIGHT, z, -9, RAIL_HEIGHT, z, "#555555", "metal");
        // Right rail
        v.line(9, RAIL_HEIGHT, z, 9, RAIL_HEIGHT, z, "#555555", "metal");
    }

    // --- 2. Locomotive Base & Chassis ---
    const CHASSIS_HEIGHT = 3;
    const CHASSIS_LENGTH = 40;
    const X_OFFSET = 0;
    const Z_START = -35;
    const Z_END = 5; // Locomotive body ends roughly here

    // Main frame/chassis
    v.box(-15, 0, Z_START, 15, CHASSIS_HEIGHT, CHASSIS_LENGTH, IRON_BLACK, "metal");

    // --- 3. Boiler ---
    const BOILER_HEIGHT = 12;
    const BOILER_RADIUS = 7;
    const BOILER_Y_START = 1;
    const BOILER_X_CENTER = -5;
    const BOILER_Z_START = -30;
    const BOILER_Z_END = -15;

    // Cylindrical boiler body
    v.cylinder(BOILER_X_CENTER, BOILER_Y_START, BOILER_Z_START, BOILER_RADIUS, BOILER_HEIGHT, IRON_BLACK, "metal");

    // Brass bands around the boiler
    for (let z = BOILER_Z_START; z <= BOILER_Z_END; z += 4) {
        v.cylinder(BOILER_X_CENTER, BOILER_Y_START, z, BOILER_RADIUS, 1, BRASS, "metal");
    }

    // Steam Dome (on top of boiler)
    v.cylinder(BOILER_X_CENTER, BOILER_Y_START + BOILER_HEIGHT, BOILER_Z_START + 5, 3, 3, IRON_BLACK, "metal");

    // --- 4. Cab ---
    const CAB_X = 10;
    const CAB_Z = -10;
    const CAB_WIDTH = 8;
    const CAB_HEIGHT = 10;
    const CAB_LENGTH = 8;

    // Cab body
    v.box(CAB_X - CAB_WIDTH/2, BOILER_Y_START, CAB_Z, CAB_X + CAB_WIDTH/2, BOILER_Y_START + CAB_HEIGHT, CAB_Z + CAB_LENGTH, IRON_BLACK, "matte");

    // Arched roof (simplified)
    for (let z = CAB_Z; z <= CAB_Z + CAB_LENGTH; z++) {
        for (let x = CAB_X - CAB_WIDTH/2; x <= CAB_X + CAB_WIDTH/2; x++) {
            if (x*x < (CAB_WIDTH/2)*(CAB_WIDTH/2) && (z-CAB_Z) > 5) {
                v.set(x, BOILER_Y_START + 10, z, IRON_BLACK, "matte");
            }
        }
    }

    // Windows ("glass")
    for (let z = CAB_Z; z <= CAB_Z + CAB_LENGTH; z++) {
        v.box(CAB_X - 3, BOILER_Y_START + 1, CAB_Z + 1, CAB_X + 3, BOILER_Y_START + 8, CAB_Z + CAB_LENGTH - 1, GLASS, "glass");
    }

    // --- 5. Front Details ---
    const FRONT_X = -15;
    const FRONT_Y = 1;
    const FRONT_Z = Z_START;

    // Cowcatcher & Buffer Beam
    v.box(FRONT_X - 10, 0, FRONT_Z, FRONT_X + 10, 3, FRONT_Z + 2, IRON_BLACK, "metal");
    // Angled cowcatcher section
    v.box(FRONT_X - 10, 1, FRONT_Z + 2, FRONT_X + 10, 2, FRONT_Z + 4, IRON_BLACK, "metal");

    // Smokestack (Flared)
    v.cylinder(FRONT_X, 4, FRONT_Z + 2, 3, 4, IRON_BLACK, "metal");
    // Flaring
    v.box(FRONT_X - 3, 4, FRONT_Z + 6, FRONT_X + 3, 4, FRONT_Z + 8, IRON_BLACK, "metal");

    // Headlamp (Emissive)
    v.set(FRONT_X, 5, FRONT_Z + 3, EMISSIVE_ORANGE, "emissive");

    // --- 6. Wheels & Running Gear ---
    const WHEEL_RADIUS = 3;
    const AXLE_Y = 1;

    // Driving Wheels (Red)
    const DRIVING_WHEEL_X_POS = -5;
    const DRIVING_WHEEL_Z_POS = -25;
    // Left Driving Wheel
    v.sphere(DRIVING_WHEEL_X_POS - 7, AXLE_Y, DRIVING_WHEEL_Z_POS, WHEEL_RADIUS, RED, "metal");
    // Right Driving Wheel
    v.sphere(DRIVING_WHEEL_X_POS + 7, AXLE_Y, DRIVING_WHEEL_Z_POS, WHEEL_RADIUS, RED, "metal");

    // Bogie Wheels (Smaller, Front)
    v.sphere(FRONT_X - 2, AXLE_Y, FRONT_Z + 2, 1.5, IRON_BLACK, "metal");
    v.sphere(FRONT_X + 2, AXLE_Y, FRONT_Z + 2, 1.5, IRON_BLACK, "metal");

    // Side rods (Connecting wheels)
    v.line(DRIVING_WHEEL_X_POS - 7, AXLE_Y, DRIVING_WHEEL_Z_POS, DRIVING_WHEEL_X_POS + 7, AXLE_Y, DRIVING_WHEEL_Z_POS, "#555555", "metal"); // Simplified connection line

    // --- 7. Tender ---
    const TENDER_X = 20;
    const TENDER_Z = -10;
    const TENDER_LENGTH = 18;
    const TENDER_WIDTH = 10;

    // Tender body (open)
    v.box(TENDER_X - TENDER_WIDTH/2, 0, TENDER_Z, TENDER_X + TENDER_WIDTH/2, 6, TENDER_Z + TENDER_LENGTH, IRON_BLACK, "matte");

    // Coal heap (dark texture)
    for (let z = TENDER_Z + 2; z <= TENDER_Z + TENDER_LENGTH - 2; z += 2) {
        for (let x = TENDER_X - TENDER_WIDTH/2; x <= TENDER_X + TENDER_WIDTH/2; x += 2) {
            v.set(x, 1 + Math.floor(Math.random() * 3), z, "#111111", "matte"); // Heaped coal
        }
    }

    // --- 8. Steam Plume ---
    const PLUME_START_Z = -25;
    const PLUME_START_X = -5;

    // Billowing steam drifting backward and upward
    for (let i = 0; i < 25; i++) {
        const z = PLUME_START_Z - i * 0.8; // Drifting backward
        const y = 1 + i * 0.5; // Rising
        // Randomized horizontal offset for plume shape
        const x_offset = Math.floor(Math.random() * 6) - 3;

        // Soft, variable radius
        const radius = 4 - Math.min(i * 0.2, 3);

        v.sphere(PLUME_START_X + x_offset, y, z, radius, (i % 2 === 0 ? WHITE : LIGHT_GRAY), "matte");
    }
}
function build(v) {
    // --- Constants for Scaling and Positioning ---
    const RAIL_Y = 0;
    const TRACK_WIDTH = 4;
    const LOCOMOTIVE_X_CENTER = 0;
    const LOCOMOTIVE_Z_START = -40;
    const LOCOMOTIVE_Z_END = 40;
    const LOCOMOTIVE_Y_BASE = 20;
    const BOILER_RADIUS = 8;
    const WHEEL_RADIUS = 5;

    // --- 1. Railway Bed & Track ---

    // Gravel Ballast (matte earth color)
    v.box(-100, -1, -100, 100, 1, 100, "#964B00", "matte");

    // Wooden Crossties/Sleepers (matte wood color)
    for (let x = -60; x <= 60; x += 4) {
        v.box(x, RAIL_Y - 1, x, x + 4, RAIL_Y + 1, x, "#8B4513", "matte");
    }

    // Steel Rails (metal) running along Z axis
    // Rail 1
    v.box(LOCOMOTIVE_X_CENTER - TRACK_WIDTH / 2, RAIL_Y - 1, LOCOMOTIVE_Z_START, LOCOMOTIVE_X_CENTER + TRACK_WIDTH / 2, RAIL_Y, LOCOMOTIVE_Z_END, "#A9A9A9", "metal");
    // Rail 2
    v.box(LOCOMOTIVE_X_CENTER - TRACK_WIDTH / 2, RAIL_Y - 1, LOCOMOTIVE_Z_START + 1, LOCOMOTIVE_X_CENTER + TRACK_WIDTH / 2, RAIL_Y, LOCOMOTIVE_Z_END + 1, "#A9A9A9", "metal");


    // --- 2. Locomotive Chassis and Frame ---

    const FRAME_HEIGHT = 30;

    // Main Iron Chassis (Dark Metal)
    v.box(LOCOMOTIVE_X_CENTER - 10, LOCOMOTIVE_Y_BASE, LOCOMOTIVE_Z_START, LOCOMOTIVE_X_CENTER + 10, LOCOMOTIVE_Y_BASE + FRAME_HEIGHT, LOCOMOTIVE_Z_END, "#333333", "metal");

    // Cowcatcher/Buffer Beam (Angled front)
    v.box(LOCOMOTIVE_X_CENTER - 15, LOCOMOTIVE_Y_BASE - 5, LOCOMOTIVE_Z_START - 1, LOCOMOTIVE_X_CENTER + 15, LOCOMOTIVE_Y_BASE, LOCOMOTIVE_Z_START + 2, "#444444", "metal");

    // --- 3. Boiler and Fittings ---

    // Boiler (Cylindrical body)
    v.cylinder(LOCOMOTIVE_X_CENTER, LOCOMOTIVE_Y_BASE + 15, 0, BOILER_RADIUS, 40, "#1E1E1E", "metal");

    // Brass Bands/Fittings (Emissive hints)
    v.cylinder(LOCOMOTIVE_X_CENTER, LOCOMOTIVE_Y_BASE + 15, 0, BOILER_RADIUS + 1, 2, "#FFD700", "metal"); // Top band
    v.sphere(LOCOMOTIVE_X_CENTER, LOCOMOTIVE_Y_BASE, 0, 1.5, "#FFD700", "metal"); // Dome detail

    // Smokestack (Flared, near front center)
    v.box(LOCOMOTIVE_X_CENTER - 3, LOCOMOTIVE_Y_BASE + 15, LOCOMOTIVE_Z_START - 2, LOCOMOTIVE_X_CENTER + 3, LOCOMOTIVE_Y_BASE + 30, LOCOMOTIVE_Z_START, "#222222", "metal");
    v.box(LOCOMOTIVE_X_CENTER - 5, LOCOMOTIVE_Y_BASE + 25, LOCOMOTIVE_Z_START - 3, LOCOMOTIVE_X_CENTER + 5, LOCOMOTIVE_Y_BASE + 35, LOCOMOTIVE_Z_START - 2, "#111111", "metal");


    // --- 4. Driving Wheels and Rods ---

    // Driving Wheels (Red, Spoked approximation using hollow boxes/points)
    const WHEEL_Y = RAIL_Y;
    const WHEEL_OFFSET_Z = 20;

    // Front Wheel Axle
    v.hollowBox(LOCOMOTIVE_X_CENTER - 8, WHEEL_Y - 1, WHEEL_OFFSET_Z, LOCOMOTIVE_X_CENTER + 8, WHEEL_Y + 1, WHEEL_OFFSET_Z + 2, "#CC0000", "metal");
    v.sphere(LOCOMOTIVE_X_CENTER - 8, WHEEL_Y, WHEEL_OFFSET_Z + 1, WHEEL_RADIUS, "#CC0000", "metal");

    // Rear Wheel Axle
    v.hollowBox(LOCOMOTIVE_X_CENTER + 8, WHEEL_Y - 1, WHEEL_OFFSET_Z, LOCOMOTIVE_X_CENTER + 16, WHEEL_Y + 1, WHEEL_OFFSET_Z + 2, "#CC0000", "metal");
    v.sphere(LOCOMOTIVE_X_CENTER + 8, WHEEL_Y, WHEEL_OFFSET_Z + 1, WHEEL_RADIUS, "#CC0000", "metal");


    // Side Rods (Simple connecting lines/boxes between wheels)
    v.line(LOCOMOTIVE_X_CENTER - 8, WHEEL_Y, WHEEL_OFFSET_Z, LOCOMOTIVE_X_CENTER + 8, WHEEL_Y, WHEEL_OFFSET_Z, "#808080", "metal");


    // --- 5. Cab and Tender ---

    const CAB_X_OFFSET = 30;
    const CAB_Y_BASE = LOCOMOTIVE_Y_BASE + 10;
    const TENDER_Y_BASE = LOCOMOTIVE_Y_BASE;

    // Engineer's Cab (Glass windows, arched roof)
    v.box(LOCOMOTIVE_X_CENTER + CAB_X_OFFSET, CAB_Y_BASE, LOCOMOTIVE_Z_START, LOCOMOTIVE_X_CENTER + CAB_X_OFFSET + 5, CAB_Y_BASE + 15, LOCOMOTIVE_Z_START + 10, "#000000", "metal"); // Frame outline

    // Cab Walls (Glass)
    v.box(LOCOMOTIVE_X_CENTER + CAB_X_OFFSET + 1, CAB_Y_BASE + 1, LOCOMOTIVE_Z_START, LOCOMOTIVE_X_CENTER + CAB_X_OFFSET + 4, CAB_Y_BASE + 14, LOCOMOTIVE_Z_START + 9, "#ADD8E6", "glass");
    v.box(LOCOMOTIVE_X_CENTER + CAB_X_OFFSET, CAB_Y_BASE + 1, LOCOMOTIVE_Z_START, LOCOMOTIVE_X_CENTER + CAB_X_OFFSET, CAB_Y_BASE + 14, LOCOMOTIVE_Z_START + 10, "#ADD8E6", "glass");

    // Tender (Open coal heap behind the cab)
    v.box(LOCOMOTIVE_X_CENTER + CAB_X_OFFSET + 4, TENDER_Y_BASE, LOCOMOTIVE_Z_START - 10, LOCOMOTIVE_X_CENTER + CAB_X_OFFSET + 10, TENDER_Y_BASE + 5, LOCOMOTIVE_Z_START - 5, "#151515", "matte"); // Tender frame

    // Coal Pile (Dark, textured, heaped)
    v.box(LOCOMOTIVE_X_CENTER + CAB_X_OFFSET + 5, TENDER_Y_BASE - 1, LOCOMOTIVE_Z_START - 10, LOCOMOTIVE_X_CENTER + CAB_X_OFFSET + 10, TENDER_Y_BASE + 3, LOCOMOTIVE_Z_START + 1, "#2C2C2C", "matte");

    // --- 6. Steam Plume (Emissive) ---
    // Billowing steam rising from the smokestack
    v.cylinder(LOCOMOTIVE_X_CENTER, LOCOMOTIVE_Y_BASE + 40, LOCOMOTIVE_Z_START - 2, 5, 15, "#FFFFFF", "emissive");
    v.cylinder(LOCOMOTIVE_X_CENTER - 2, LOCOMOTIVE_Y_BASE + 45, LOCOMOTIVE_Z_START - 3, 4, 10, "#E0FFFF", "emissive");
}
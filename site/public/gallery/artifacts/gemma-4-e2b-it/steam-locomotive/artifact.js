function build(v) {
    // --- Scene Configuration ---
    const RAIL_WIDTH = 2;
    const TRACK_LENGTH = 100;
    const LOCOMOTIVE_X = 10;
    const LOCOMOTIVE_Z = 10;
    const LOCOMOTIVE_Y_BASE = 50; // Starting height above ground (y=0)

    // --- 1. Railway Bed & Track ---

    // Ballast Bed (y=0) - Large area
    v.box(-64, 0, -64, 64, 0, 64, "#a87e5c", "earth");

    // Crossties (Sleepers) - Wooden
    for (let x = -50; x <= 50; x += 5) {
        v.box(x - 1, 0, x - 1, x + 1, 1, 1, "#6f4e37", "wood");
    }

    // Rails (Metal - running along Z axis)
    const rail_y = 0.5;
    const rail_color = "#444444";
    for (let z = -60; z <= 60; z += RAIL_WIDTH) {
        v.box(LOCOMOTIVE_X - 1, rail_y, z, LOCOMOTIVE_X + RAIL_WIDTH, rail_y, z, rail_color, "metal");
    }

    // --- 2. Locomotive Chassis & Cowcatcher ---

    const chassis_x0 = LOCOMOTIVE_X - 2;
    const chassis_y0 = LOCOMOTIVE_Y_BASE - 10;
    const chassis_z0 = LOCOMOTIVE_Z + 5;

    // Main Frame (Dark Iron)
    v.box(chassis_x0, chassis_y0, chassis_z0, chassis_x0 + 10, chassis_y0 + 5, chassis_z0 + 2, "#333333", "metal");

    // Cowcatcher (Angled front - using a series of boxes/lines for angled effect)
    // Simple approximation: A projecting front piece
    v.box(chassis_x0, chassis_y0 - 2, chassis_z0 + 5, chassis_x0 + 2, chassis_y0, chassis_z0 + 8, "#555555", "metal");

    // --- 3. Boiler and Fittings ---

    const boiler_cx = LOCOMOTIVE_X;
    const boiler_y0 = LOCOMOTIVE_Y_BASE + 20;
    const boiler_z0 = LOCOMOTIVE_Z;

    // Boiler Cylinder (Black/Charcoal Iron)
    v.cylinder(boiler_cx, boiler_y0, boiler_z0, 3, 50, "#1e1e1e", "metal");

    // Brass Bands (using thin hollow boxes)
    v.hollowBox(boiler_cx - 4, boiler_y0 - 1, boiler_z0, boiler_cx + 4, boiler_y0 + 1, boiler_z0, "#b8860b", "metal");

    // Steam Dome
    v.sphere(boiler_cx, boiler_y0 + 10, boiler_z0, 1, "#555555", "metal");

    // Emissive Front Headlamp (Small emissive box on the front)
    v.box(boiler_cx, boiler_y0 + 15, boiler_z0 + 2, boiler_cx + 1, boiler_y0 + 18, boiler_z0 + 3, "#ffff00", "emissive");

    // --- 4. Driving Wheels & Rods (Simplified) ---

    // Front Driving Wheel (Red spoked simulation using a box)
    const wheel_r = 5;
    v.box(boiler_cx - 5, boiler_y0 - 2, boiler_z0 + 15, boiler_cx + 5, boiler_y0, boiler_z0 + 20, "#cc0000", "metal");

    // Side Rods (Connecting the wheels slightly)
    v.line(boiler_cx - 4, boiler_y0 + 1, boiler_z0 + 15, boiler_cx + 4, boiler_y0 + 1, boiler_z0 + 15, "#777777", "metal");

    // --- 5. Smokestack & Steam Plume ---

    // Smokestack (Flared top)
    const stack_cx = boiler_cx + 4;
    const stack_y0 = boiler_y0 + 30;
    const stack_z0 = boiler_z0 + 2;

    // Base of the stack
    v.box(stack_cx - 1, stack_y0, stack_z0, stack_cx + 1, stack_y0 + 20, stack_z0 + 1, "#222222", "metal");

    // Flared top (using a cylinder/box combination or a tall thin box)
    v.cylinder(stack_cx, stack_y0, stack_z0, 2, 15, "#222222", "metal");

    // Steam Plume (Billowing shape)
    // Plume 1 (White)
    v.cylinder(stack_cx + 1, stack_y0 + 15, stack_z0, 1.5, 30, "#ffffff", "matte");
    // Plume 2 (Light Gray)
    v.cylinder(stack_cx - 1, stack_y0 + 10, stack_z0 - 1, 1, 20, "#cccccc", "matte");


    // --- 6. Cab and Tender ---

    const cab_x = LOCOMOTIVE_X + 15;
    const cab_y = LOCOMOTIVE_Y_BASE + 15;
    const cab_z = LOCOMOTIVE_Z + 10;

    // Cab Body (Enclosed with Glass)
    v.box(cab_x, cab_y, cab_z, cab_x + 10, cab_y + 10, cab_z + 10, "#888888", "wood");

    // Glass Windows (Hollowed out sections)
    v.clear(cab_x + 1, cab_y + 1, cab_z); // Side window
    v.clear(cab_x + 9, cab_y + 1, cab_z); // Side window
    v.clear(cab_x, cab_y + 9, cab_z + 1); // Front window

    // Tender (Coupled behind, an open box structure)
    const tender_x = cab_x + 10;
    const tender_y = cab_y - 5;
    const tender_z = cab_z - 5;

    // Tender Body
    v.box(tender_x, tender_y, tender_z, tender_x + 10, tender_y + 10, tender_z + 10, "#333333", "wood");

    // Coal Heap (Dark texture simulation)
    // Fill the top part of the tender with dark, textured coal material
    v.box(tender_x, tender_y + 5, tender_z, tender_x + 10, tender_y + 10, tender_z + 10, "#2d2d2d", "matte");
}
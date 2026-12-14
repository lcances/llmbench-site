function build(v) {
    const COAL_COLOR = "#333333";
    const IRON_COLOR = "#222222";
    const BRASS_COLOR = "#ffcc00";
    const RED_COLOR = "#cc0000";
    const WOOD_COLOR = "#8b4513";
    const GRAVEL_COLOR = "#aaaaaa";
    const RAIL_COLOR = "#444444";
    const GLASS_COLOR = "#aaddff";
    const STEAM_COLOR = "#f5f5f5";
    const LAMP_COLOR = "#ffaa00";

    // --- 1. Railway Track Bed and Sleepers ---
    const trackLength = 60;
    const trackWidth = 8;

    // Gravel Ballast Bed (Y=0)
    for (let z = -trackLength / 2; z < trackLength / 2 + 1; z++) {
        v.box(0, 0, z, 64, 1, z + 1, GRAVEL_COLOR, "matte");
    }

    // Wooden Sleepers (Ties)
    for (let z = -trackLength / 2; z < trackLength / 2 + 1; z++) {
        for (let x = -5; x <= 5; x += 10) {
            v.box(x, 0, z, x + 1, 1, z + 1, WOOD_COLOR, "matte");
        }
    }

    // Steel Rails (Centered around X=0)
    const railHeight = 1;
    const railThickness = 0.5;

    // Left Rail
    for (let z = -trackLength / 2; z < trackLength / 2 + 1; z++) {
        v.line(-5, 0, z, -5, railHeight, z, RAIL_COLOR, "metal");
    }
    // Right Rail
    for (let z = -trackLength / 2; z < trackLength / 2 + 1; z++) {
        v.line(5, 0, z, 5, railHeight, z, RAIL_COLOR, "metal");
    }


    // --- 2. Locomotive Body (General Dimensions: X=[-10, 10], Y=[0, 10], Z=[-50, 0]) ---

    const BOILER_HEIGHT = 7;
    const BOILER_LENGTH = 40;
    const BOILER_RADIUS = 4;
    const CAB_WIDTH = 8;
    const CHASSIS_HEIGHT = 4;

    // Main Chassis / Frame (Base structure)
    const chassis_z_start = -30;
    const chassis_z_end = 20;
    v.box(-15, 0, chassis_z_start, 15, CHASSIS_HEIGHT, chassis_z_end + 1, IRON_COLOR, "matte");


    // Boiler (Cylindrical body, centered around X=0, Y=4)
    // We approximate the cylinder using a box and refining it with a cylinder method if available, but sticking to voxels is safer.
    // Since v.cylinder is available, we use it.
    const boiler_y_start = 1;
    v.cylinder(0, boiler_y_start, -20, BOILER_RADIUS, BOILER_HEIGHT, IRON_COLOR, "matte");

    // Brass Bands (Around the boiler)
    const numBands = 5;
    for (let i = 0; i < numBands; i++) {
        const band_y = 1 + i * 1.5;
        v.cylinder(0, band_y, -20, BOILER_RADIUS + 0.5, 0.5, BRASS_COLOR, "metal");
    }

    // Steam Dome (On top of the boiler, near the front)
    v.sphere(0, 9, -25, 1.5, IRON_COLOR, "matte");

    // Smokestack (Near front)
    const stack_x = -5;
    const stack_z = -35;
    v.hollowBox(stack_x - 1.5, 7, stack_z - 3.5, stack_x + 1.5, 10, stack_z + 1.5, IRON_COLOR, "matte"); // Base pipe
    // Flared top part (Approximation)
    v.box(stack_x - 2, 10, stack_z - 4, stack_x + 2, 12, stack_z - 4, IRON_COLOR, "matte");


    // --- 3. Engine Details ---

    // Front Headlamp (Emissive)
    v.box(-8, 4, -30, -9, 5, -31, LAMP_COLOR, "emissive");

    // Front Cowcatcher (Dark iron frame, angled)
    const cow_start_z = -30;
    v.line(-10, 2, cow_start_z, -10, 3, cow_start_z, IRON_COLOR, "matte");
    v.line(-10, 3, cow_start_z, 0, 3, cow_start_z - 5, IRON_COLOR, "matte");
    // Lower beams
    v.box(-10, 1, cow_start_z - 1, 0, 1, cow_start_z - 1, IRON_COLOR, "matte");

    // Driving Wheels (Red, large)
    const wheel_radius = 3.5;
    const wheel_center_y = 2;
    const axle_y = 2;

    // Set 1 (Near Front)
    const x1 = -7;
    const z1 = -28;
    v.cylinder(x1, wheel_center_y, z1, wheel_radius, 1, RED_COLOR, "matte");
    // Set 2 (Mid)
    const x2 = 0;
    const z2 = -5;
    v.cylinder(x2, wheel_center_y, z2, wheel_radius, 1, RED_COLOR, "matte");
    // Set 3 (Near Rear of boiler)
    const x3 = 7;
    const z3 = 8;
    v.cylinder(x3, wheel_center_y, z3, wheel_radius, 1, RED_COLOR, "matte");

    // Smaller Front Bogie Wheels
    v.cylinder(-10, wheel_center_y, -32, 1.5, 1, IRON_COLOR, "matte");
    v.cylinder(-10, wheel_center_y, -34, 1.5, 1, IRON_COLOR, "matte");


    // Side Rods (Connecting wheels)
    const rod_y = 2.5;
    // Rod 1 (Near Front)
    v.line(-7, rod_y, -28, 0, rod_y, -5, IRON_COLOR, "matte");
    // Rod 2 (Mid)
    v.line(0, rod_y, -5, 7, rod_y, 8, IRON_COLOR, "matte");

    // --- 4. Cab and Tender ---

    // Cab (Behind the boiler)
    const cab_z = 15;
    v.box(5, 3, cab_z, 15, 8, cab_z + 10, IRON_COLOR, "matte"); // Structure
    
    // Arched Roof (Top of cab)
    v.hollowBox(5, 10, cab_z, 15, 12, cab_z + 10, IRON_COLOR, "matte"); // Simple arch approximation

    // Windows (Glass)
    v.box(6, 4, cab_z + 2, 10, 7, cab_z + 8, GLASS_COLOR, "glass");
    v.box(10, 4, cab_z + 2, 14, 7, cab_z + 8, GLASS_COLOR, "glass");

    // Tender (Coupled behind the cab)
    const tender_start_z = 25;
    v.box(15, 1, tender_start_z, 35, 8, tender_start_z + 10, IRON_COLOR, "matte"); // Tender chassis

    // Coal Pile (Textured darkness in tender)
    for (let z = tender_start_z; z < tender_start_z + 10; z++) {
        for (let x = 18; x < 33; x++) {
            // Varying heights for texture
            const y_level = Math.floor(Math.random() * 3) + 3;
            v.set(x, y_level, z, COAL_COLOR, "matte");
        }
    }

    // --- 5. Steam Plume (Dynamic effect) ---
    // Create a localized cluster of steam voxels drifting back and up
    let random_seed = Math.random();

    for (let i = 0; i < 30; i++) {
        const x = -2 + Math.floor(random_seed * 8);
        const y = 6 + Math.floor(Math.random() * 4);
        const z = -33 + (i * 0.8); // Drift backward
        const r = Math.random() * 0.5 + 0.5;

        // Controlled drift and height increase
        if (y > 0 && z < 0) {
             v.set(x, y, z, STEAM_COLOR, "matte");
        }
    }
}
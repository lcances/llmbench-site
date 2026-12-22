function build(v) {
    // --- Configuration & Colors ---
    const COLOR_SNOW = "#f0f8ff"; // Very light blue/white for snow
    const COLOR_STONE = "#a9a9a9"; // Dark gray for stone foundation
    const COLOR_WOOD_WALL = "#e6d6a3"; // Warm cream/light wood
    const COLOR_WOOD_FRAME = "#654321"; // Dark timber for structure
    const COLOR_ROOF = "#4b3832"; // Dark shingle
    const COLOR_EMISSIVE_LIGHT = "#ffcc66"; // Warm, glowing light
    const COLOR_FIREWOOD = "#8b4513"; // Dark wood for logs

    // --- 1. Snowy Terrain & Foundation ---

    // Base snowy ground layer (Y=0 to Y=10)
    v.box(-40, 0, -40, 40, 10, 40, COLOR_SNOW, "matte");

    // Stepped Stone Foundation (Around entrance)
    // Main base platform
    v.box(-15, 0, -15, 30, 1, 30, COLOR_STONE, "matte");
    // Step up for the entrance area
    v.box(-10, 1, -10, 20, 1, 20, COLOR_STONE, "matte");

    // Wooden Steps (Front +Z)
    v.box(-15, 0, -10, -5, 1, 5, COLOR_WOOD_WALL, "matte");
    v.box(-15, 1, -10, -5, 1, 5, COLOR_WOOD_WALL, "matte");


    // --- 2. Two-Story Timber & Stone Chalet (Centered roughly around X=0, Z=10) ---
    const chaletX = 0;
    const chaletZ = 10;
    const wallHeight = 40;

    // Walls (Base structure)
    // Ground floor walls
    v.box(chaletX - 15, 0, chaletZ - wallHeight, chaletX + 15, wallHeight, chaletZ + 5, COLOR_WOOD_WALL, "matte");
    // Upper floor structure volume
    v.box(chaletX - 10, wallHeight, chaletZ - wallHeight, chaletX + 10, wallHeight - 10, chaletZ + 5, COLOR_WOOD_FRAME, "matte");

    // Cabin detail: Front Balcony Railing (Upper level)
    v.hollowBox(chaletX - 10, wallHeight - 10, chaletZ - wallHeight, chaletX + 10, wallHeight - 10, chaletZ + 4, COLOR_WOOD_WALL, "matte");

    // Emissive Windows/Doorway Area (Front Facade +Z)
    // Doorway (Emissive)
    v.box(chaletX, 0, chaletZ - 1, chaletX + 2, 1, chaletZ, COLOR_EMISSIVE_LIGHT, "emissive");
    // Window 1 (Emissive)
    v.box(chaletX - 5, 1, chaletZ - 5, chaletX - 2, 1, chaletZ - 1, COLOR_EMISSIVE_LIGHT, "emissive");
    // Window 2 (Emissive)
    v.box(chaletX + 3, 1, chaletZ - 5, chaletX + 5, 1, chaletZ - 1, COLOR_EMISSIVE_LIGHT, "emissive");


    // --- 3. Steeply Pitched Snowy Roof ---
    const roofHeight = 30;
    const roofX_start = chaletX - 15;
    const roofZ_start = chaletZ - 15;

    // Main Gable Roof structure (A-frame)
    // Define the shape using a large box and carving out the gable peak
    v.box(roofX_start, wallHeight, roofZ_start, chaletX + 15, wallHeight + roofHeight, roofZ_start + 15, COLOR_ROOF, "matte");

    // Create the steep pitch/gable shape (carving the peak)
    // This simulates the steep A-frame using a box/hollow structure based on relative positioning
    v.hollowBox(chaletX - 5, wallHeight, roofZ_start, chaletX + 5, wallHeight + roofHeight, roofZ_start + 15, COLOR_ROOF, "matte");

    // Overhanging Eaves (Thick snow layer)
    v.box(roofX_start - 20, wallHeight + roofHeight, roofZ_start, chaletX + 15 + 20, wallHeight + roofHeight + 2, roofZ_start + 15, COLOR_SNOW, "matte");

    // Subtle Icicles along eaves (using lines/small boxes)
    for (let i = 0; i < 5; i++) {
        v.line(roofX_start - 19, wallHeight + roofHeight + 1, roofZ_start, roofX_start - 18, wallHeight + roofHeight + 2, roofZ_start, "#ffffff", "glass");
    }


    // --- 4. Chimney & Smoke ---
    const chimneyX = chaletX + 5;
    const chimneyBaseY = wallHeight + roofHeight;

    // Stone Chimney stack
    v.box(chimneyX - 2, chimneyBaseY - 5, roofZ_start + 5, chimneyX + 2, chimneyBaseY + 15, roofZ_start + 30, COLOR_STONE, "matte");

    // Smoke Trail (Curling effect simulation using thin voxels rising)
    for (let y = chimneyBaseY - 10; y < chimneyBaseY + 15; y++) {
        for (let t = -2; t <= 2; t++) {
            v.set(chimneyX + t, y, roofZ_start + 10 + t * 2, "#cccccc", "matte");
        }
    }


    // --- 5. Snow-dusted Pines ---
    const pine1X = chaletX - 30;
    const pine2X = chaletX + 30;
    const pineY_base = 0;

    // Pine Tree 1 (Basic cone shape)
    v.box(pine1X, pineY_base, chaletZ - 10, pine1X + 5, 20, chaletZ + 15, COLOR_WOOD_FRAME, "matte");
    // Pine Tree 2 (Basic cone shape)
    v.box(pine2X, pineY_base, chaletZ - 10, pine2X - 5, 20, chaletZ + 15, COLOR_WOOD_FRAME, "matte");

    // Dusting with snow (top layer)
    v.box(pine1X, 15, chaletZ + 14, pine1X + 5, 17, chaletZ + 15, COLOR_SNOW, "matte");
    v.box(pine2X, 15, chaletZ + 14, pine2X - 5, 17, chaletZ + 15, COLOR_SNOW, "matte");


    // --- 6. Firewood Stack (Beside entrance) ---
    v.box(chaletX - 30, 0, chaletZ - 10, chaletX - 25, 1, chaletZ, COLOR_FIREWOOD, "matte");
    v.box(chaletX - 30, 1, chaletZ - 10, chaletX - 25, 1, chaletZ + 1, COLOR_FIREWOOD, "matte");
}
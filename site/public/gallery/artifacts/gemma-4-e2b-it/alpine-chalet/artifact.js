function build(v) {
    // --- Configuration Constants ---
    const CHARLET_X = 0;
    const CHARLET_Z = 0;
    const WALL_HEIGHT = 64;
    const ROOF_HEIGHT = 32;
    const ROOF_OVERHANG = 16;
    const GROUND_LEVEL = 0;

    // --- Colors ---
    const COLOR_STONE = "#808080";
    const COLOR_WOOD_WALL = "#f0d9b7"; // Warm cream/light wood
    const COLOR_TIMBER_FRAME = "#50301e"; // Dark log framing
    const COLOR_SNOW = "#ffffff";
    const COLOR_SHINGLE = "#4a2a2a"; // Dark shingle roof
    const COLOR_FIRE = "#ff8c00"; // Warm fire
    const COLOR_SMOKE = "#cccccc";
    const COLOR_WINDOW_EMISSIVE = "#ffffa0"; // Warm interior glow

    // --- 1. Snowy Terrain & Stone Foundation ---

    // Base Snow Layer (Around y=0)
    v.hollowBox(-64, GROUND_LEVEL - 1, -64, 64, GROUND_LEVEL, 64, COLOR_SNOW, "matte");
    v.hollowBox(-64, GROUND_LEVEL - 1, -64, 64, GROUND_LEVEL, 64, COLOR_SNOW, "matte");

    // Stone Foundation (Stepped base)
    v.box(-32, GROUND_LEVEL, -32, 32, GROUND_LEVEL + 1, 32, COLOR_STONE, "matte"); // Base platform
    v.box(-32, GROUND_LEVEL + 1, -32, 32, GROUND_LEVEL + 2, 32, COLOR_STONE, "matte"); // Step 1
    v.box(-32, GROUND_LEVEL + 2, -32, 32, GROUND_LEVEL + 3, 32, COLOR_STONE, "matte"); // Step 2

    // Wooden Steps (Front, +z)
    v.box(-4, GROUND_LEVEL - 1, 32, 8, GROUND_LEVEL, 1, COLOR_WOOD_WALL, "matte");
    v.box(4, GROUND_LEVEL - 1, 32, 8, GROUND_LEVEL, 1, COLOR_WOOD_WALL, "matte");

    // Firewood Stack (Beside entrance, at x=-32, z=32)
    v.box(-34, GROUND_LEVEL, 31, 2, GROUND_LEVEL + 1, 31, COLOR_WOOD_WALL, "matte");


    // --- 2. Two-Story Timber & Stone Chalet ---

    // Main Structure Footprint (Walls up to y=128)
    const WALL_WIDTH = 32;
    const WALL_DEPTH = 32;
    v.box(CHARLET_X - WALL_WIDTH / 2, GROUND_LEVEL, CHARLET_Z - WALL_DEPTH / 2, WALL_WIDTH, WALL_HEIGHT, WALL_DEPTH, COLOR_WOOD_WALL, "matte");

    // Timber Frame Detail (Overlay/Frame effect)
    v.box(CHARLET_X - WALL_WIDTH / 2, GROUND_LEVEL, CHARLET_Z - WALL_DEPTH / 2, WALL_WIDTH, WALL_HEIGHT, WALL_DEPTH, COLOR_TIMBER_FRAME, "matte");

    // Upper Balcony (Front facade +z)
    const BALCONY_HEIGHT = 4;
    v.hollowBox(CHARLET_X - WALL_WIDTH / 2, WALL_HEIGHT - BALCONY_HEIGHT, CHARLET_Z - WALL_DEPTH / 2, WALL_WIDTH, WALL_HEIGHT, CHARLET_Z - WALL_DEPTH / 2, COLOR_WOOD_WALL, "matte");


    // Doorway and Emissive Windows (Front facade +z)
    // Doorway (Clearance)
    v.clear(CHARLET_X - WALL_WIDTH / 2 + 1, GROUND_LEVEL, CHARLET_Z - WALL_DEPTH / 2 + 1, 1, 1, 1);

    // Window 1 (Emissive)
    v.box(CHARLET_X - WALL_WIDTH / 4, 1, CHARLET_Z - WALL_DEPTH / 2 + 2, 4, 3, 1, COLOR_WINDOW_EMISSIVE, "emissive");

    // Window 2 (Emissive)
    v.box(CHARLET_X + WALL_WIDTH / 4 - 4, 1, CHARLET_Z - WALL_DEPTH / 2 + 2, 4, 3, 1, COLOR_WINDOW_EMISSIVE, "emissive");


    // --- 3. Steeply Pitched Snowy Roof ---

    // Gable Roof Shape (High peak, dark shingles)
    // Roof base corners (to define the general shape)
    v.box(CHARLET_X - WALL_WIDTH / 2 - ROOF_OVERHANG, WALL_HEIGHT, CHARLET_Z - WALL_DEPTH / 2 - ROOF_OVERHANG, WALL_WIDTH + 2 * ROOF_OVERHANG, ROOF_HEIGHT, WALL_WIDTH + 2 * ROOF_OVERHANG, COLOR_SHINGLE, "matte");

    // Creating the Gable Peak (A-Frame effect)
    // We'll carve/set voxels to form the triangular peak.
    const PEAK_X = CHARLET_X;
    const PEAK_Z = CHARLET_Z - WALL_DEPTH / 2;
    const PEAK_Y = WALL_HEIGHT + ROOF_HEIGHT;

    // Simple approximation of a gable roof structure using boxes and clearing the space between them.
    // For simplicity, we define the shape using the bounds and ensure the upper part is dark.
    v.box(PEAK_X - 2, WALL_HEIGHT + 1, PEAK_Z - 2, 4, ROOF_HEIGHT - 2, 4, COLOR_SHINGLE, "matte");
    v.box(PEAK_X + 2, WALL_HEIGHT + 1, PEAK_Z - 2, 4, ROOF_HEIGHT - 2, 4, COLOR_SHINGLE, "matte");

    // Eaves snow coverage (Thick drifting snow)
    v.box(CHARLET_X - WALL_WIDTH / 2 - ROOF_OVERHANG, WALL_HEIGHT - 1, CHARLET_Z - WALL_DEPTH / 2 - ROOF_OVERHANG, WALL_WIDTH + 2 * ROOF_OVERHANG, 1, ROOF_OVERHANG, COLOR_SNOW, "matte");


    // --- 4. Chimney & Smoke ---

    const CHIMNEY_X = CHARLET_X + 1;
    const CHIMNEY_Z = CHARLET_Z - WALL_DEPTH / 2 + 2;

    // Stone Chimney Structure
    v.box(CHIMNEY_X - 2, WALL_HEIGHT, CHIMNEY_Z - 3, 4, 4, 4, COLOR_STONE, "matte");
    v.box(CHIMNEY_X, WALL_HEIGHT - 1, CHIMNEY_Z - 2, 4, 3, 4, COLOR_STONE, "matte");

    // Smoke Trail (Curling upwards)
    v.set(CHIMNEY_X, WALL_HEIGHT + 1, CHIMNEY_Z - 1, COLOR_SMOKE);
    v.set(CHIMNEY_X, WALL_HEIGHT + 2, CHIMNEY_Z - 2, COLOR_SMOKE);
    v.set(CHIMNEY_X, WALL_HEIGHT + 3, CHIMNEY_Z - 2, COLOR_SMOKE);
    v.set(CHIMNEY_X, WALL_HEIGHT + 4, CHIMNEY_Z - 1, COLOR_SMOKE);


    // --- 5. Snow-dusted Pines ---

    const TREE_WIDTH = 4;
    const TREE_HEIGHT = 24;

    // Pine Tree 1 (Left side)
    v.box(CHARLET_X - WALL_WIDTH / 2 - 10, GROUND_LEVEL, CHARLET_Z - WALL_DEPTH / 2 + 10, TREE_WIDTH, TREE_HEIGHT, TREE_WIDTH, COLOR_SHINGLE, "matte");
    // Snow dusting on Pine 1
    v.box(CHARLET_X - WALL_WIDTH / 2 - 10, TREE_HEIGHT - 1, CHARLET_Z - WALL_DEPTH / 2 + 9, TREE_WIDTH, 1, TREE_WIDTH, COLOR_SNOW, "matte");

    // Pine Tree 2 (Right side)
    v.box(CHARLET_X + WALL_WIDTH / 2 + 10, GROUND_LEVEL, CHARLET_Z - WALL_DEPTH / 2 + 10, TREE_WIDTH, TREE_HEIGHT, TREE_WIDTH, COLOR_SHINGLE, "matte");
    // Snow dusting on Pine 2
    v.box(CHARLET_X + WALL_WIDTH / 2 + 10, TREE_HEIGHT - 1, CHARLET_Z - WALL_DEPTH / 2 + 9, TREE_WIDTH, 1, TREE_WIDTH, COLOR_SNOW, "matte");

}
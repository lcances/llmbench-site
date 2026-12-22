function build(v) {
    // --- Configuration Constants ---
    const ISLAND_SIZE = 60;
    const ISLAND_HEIGHT_TOP = 20;
    const ISLAND_HEIGHT_BOTTOM = -20;
    const ISLAND_X_SPAN = ISLAND_SIZE;
    const ISLAND_Z_SPAN = ISLAND_SIZE;

    // Colors and Materials
    const GRASS_COLOR = "#38761d";
    const ROCK_COLOR = "#8b4513";
    const WOOD_COLOR = "#a0522d";
    const ROOF_COLOR = "#8b0000";
    const EMISSIVE_COLOR = "#ff9900"; // Warm light from doorway
    const GLASS_WATERFALL_COLOR = "#4682b4";
    const FOAM_COLOR = "#ffffff";

    // --- 1. Floating Island Structure ---

    // Base Land Mass (Top surface)
    // A large box serving as the main surface, slightly raised.
    v.box(-ISLAND_X_SPAN / 2, ISLAND_HEIGHT_TOP, -ISLAND_Z_SPAN / 2, ISLAND_X_SPAN / 2, ISLAND_HEIGHT_TOP + 1, ISLAND_Z_SPAN / 2, GRASS_COLOR, "matte");

    // Rocky Underside / Cliff Face
    // A larger, tapering shape descending into negative Y.
    v.hollowBox(-ISLAND_X_SPAN / 2 - 5, ISLAND_HEIGHT_TOP - 10, -ISLAND_Z_SPAN / 2 - 5, ISLAND_X_SPAN / 2 + 5, ISLAND_HEIGHT_BOTTOM, ISLAND_Z_SPAN / 2 + 5, ROCK_COLOR, "matte");

    // Add jagged edges for irregularity (simple carving approximations)
    v.clear(-ISLAND_X_SPAN / 2 + 1, ISLAND_HEIGHT_TOP, -ISLAND_Z_SPAN / 2 + 1, -ISLAND_X_SPAN / 2, ISLAND_HEIGHT_TOP + 1, ISLAND_Z_SPAN / 2, GRASS_COLOR);
    v.clear(-ISLAND_X_SPAN / 2 + 2, ISLAND_HEIGHT_BOTTOM + 1, -ISLAND_Z_SPAN / 2, -ISLAND_X_SPAN / 2 + 2, ISLAND_HEIGHT_BOTTOM, ISLAND_Z_SPAN / 2, ROCK_COLOR);


    // --- 2. Waterfall ---

    // Spring Pool on top (using glass for water)
    v.box(-5, ISLAND_HEIGHT_TOP, -5, 5, ISLAND_HEIGHT_TOP + 1, 5, GLASS_WATERFALL_COLOR, "glass");

    // Cascading Waterfall (Simplified cylinder)
    // Start point near the edge, falling towards the bottom.
    v.cylinder(0, ISLAND_HEIGHT_TOP + 1, 0, 3, ISLAND_HEIGHT_BOTTOM - ISLAND_HEIGHT_TOP + 1, GLASS_WATERFALL_COLOR, "glass");

    // White Foam at the lip (small layer at the top exit)
    v.box(-4, ISLAND_HEIGHT_TOP + 1, -4, 4, ISLAND_HEIGHT_TOP + 2, 4, FOAM_COLOR, "matte");


    // --- 3. Windmill Tower ---
    const WINDMILL_X = 0;
    const WINDMILL_Z = -20;
    const TOWER_HEIGHT = 50;

    // Base structure (Stone/Wood)
    v.box(WINDMILL_X - 5, 0, WINDMILL_Z, WINDMILL_X + 5, TOWER_HEIGHT, WINDMILL_Z + 5, WOOD_COLOR, "matte");

    // Tapering Top Section (for tower effect)
    v.box(WINDMILL_X - 3, TOWER_HEIGHT - 10, WINDMILL_Z, WINDMILL_X + 3, TOWER_HEIGHT, WINDMILL_Z + 5, WOOD_COLOR, "matte");

    // Conical Roof (Using a simpler shape approximation if cylinder/sphere isn't precise for cone, or stacking boxes)
    // Simplified cone shape using overlapping boxes for the roof structure
    v.box(WINDMILL_X - 5, TOWER_HEIGHT, WINDMILL_Z - 2, WINDMILL_X + 5, TOWER_HEIGHT + 5, WINDMILL_Z + 3, ROOF_COLOR, "matte");


    // Emissive Doorway (Warm light)
    v.box(WINDMILL_X, 0, WINDMILL_Z - 1, WINDMILL_X, 4, WINDMILL_Z + 1, EMISSIVE_COLOR, "emissive");

    // Arched Windows (Simple box cutouts approximation)
    v.clear(WINDMILL_X - 3, 10, WINDMILL_Z - 5, WINDMILL_X - 1, 15, WINDMILL_Z - 3, GRASS_COLOR);
    v.clear(WINDMILL_X + 1, 10, WINDMILL_Z - 5, WINDMILL_X + 3, 15, WINDMILL_Z - 3, GRASS_COLOR);


    // --- 4. Sails ---
    const SAIL_WIDTH = 2;
    const SAIL_HEIGHT = 8;
    const SAIL_OFFSET_X = 10; // Position them projecting forward

    // Sail 1 (Front/Top)
    v.box(SAIL_OFFSET_X, ISLAND_HEIGHT_TOP, WINDMILL_Z + 2, SAIL_OFFSET_X + SAIL_WIDTH, ISLAND_HEIGHT_TOP + SAIL_HEIGHT, WINDMILL_Z + 2 + SAIL_WIDTH, WOOD_COLOR, "matte");

    // Sail 2 (Front/Bottom, angled slightly)
    v.box(SAIL_OFFSET_X, ISLAND_HEIGHT_TOP - SAIL_HEIGHT, WINDMILL_Z + 2, SAIL_OFFSET_X + SAIL_WIDTH, ISLAND_HEIGHT_TOP, WINDMILL_Z + 2 + SAIL_WIDTH, WOOD_COLOR, "matte");

    // Sail 3 (Side)
    v.box(WINDMILL_X + 5, ISLAND_HEIGHT_TOP, WINDMILL_Z + 5, WINDMILL_X + 7, ISLAND_HEIGHT_TOP + SAIL_HEIGHT, WINDMILL_Z + 5 + SAIL_WIDTH, WOOD_COLOR, "matte");

    // Sail 4 (Side)
    v.box(WINDMILL_X + 5, ISLAND_HEIGHT_TOP - SAIL_HEIGHT, WINDMILL_Z + 5, WINDMILL_X + 7, ISLAND_HEIGHT_TOP, WINDMILL_Z + 5 + SAIL_WIDTH, WOOD_COLOR, "matte");


    // --- 5. Foliage Detail (Stylized Tree/Shrubs) ---

    // Tree on the left side of the island
    const TREE_X = -ISLAND_X_SPAN / 2 - 15;
    v.box(TREE_X, 0, -ISLAND_Z_SPAN / 2, TREE_X + 5, ISLAND_HEIGHT_TOP, ISLAND_Z_SPAN / 2 - 1, WOOD_COLOR, "matte");
    v.box(TREE_X + 1, ISLAND_HEIGHT_TOP, -ISLAND_Z_SPAN / 2 - 1, TREE_X + 3, ISLAND_HEIGHT_TOP + 5, ISLAND_Z_SPAN / 2 - 1, GRASS_COLOR, "matte");

    // Shrubs framing the right side
    v.box(ISLAND_X_SPAN / 2 - 1, 1, ISLAND_Z_SPAN / 2 - 5, ISLAND_X_SPAN / 2 + 5, 5, ISLAND_Z_SPAN / 2 - 1, GRASS_COLOR, "matte");
}
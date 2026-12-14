function build(v) {
    // --- Configuration Constants ---
    const ISLAND_WIDTH = 60;
    const ISLAND_DEPTH = 60;
    const ISLAND_HEIGHT = 10; // Top layer height
    const CLIFF_HEIGHT = 20;
    const WATER_DEPTH = 5;
    const WINDMILL_CENTER_X = 0;
    const WINDMILL_CENTER_Z = 0;

    // --- 1. Floating Island Base ---

    // Grassy Top Layer (y=0 to y=1)
    const grassColor = "#55AA55";
    v.box(-ISLAND_WIDTH / 2, 0, -ISLAND_DEPTH / 2, ISLAND_WIDTH / 2, 1, ISLAND_DEPTH / 2, grassColor, "matte");

    // Rocky Underside (Tapering down to y=-20)
    const rockColor = "#8B4513"; // SaddleBrown
    // Create a tapered structure for the base
    v.hollowBox(-ISLAND_WIDTH / 2, -1, -ISLAND_DEPTH / 2, ISLAND_WIDTH / 2, -CLIFF_HEIGHT, ISLAND_DEPTH / 2, rockColor, "matte");
    v.hollowBox(-ISLAND_WIDTH / 2, -CLIFF_HEIGHT - 1, -ISLAND_DEPTH / 2, ISLAND_WIDTH / 2, -CLIFF_HEIGHT - 20, ISLAND_DEPTH / 2, rockColor, "matte");

    // Trailing roots and hanging vines (simple lines/small boxes)
    v.line(-30, -2, -40, -20, 0, -20, "#38761D", "foliage"); // Root detail
    v.set(-35, 1, -35, "#38761D", "foliage"); // Vine detail

    // --- 2. Waterfall ---
    const waterColor = "#4169E1"; // RoyalBlue for water
    const foamColor = "#FFFFFF";

    // Spring pooling on the top
    v.hollowBox(-30, 0, -30, 30, 1, 30, waterColor, "glass");

    // Cascading waterfall (simulate a vertical drop)
    v.box(-20, 0, -25, 20, 1, -1, waterColor, "glass");

    // White foam at the lip (at the edge)
    v.box(-20, 1, -25, 20, 2, -2, foamColor, "matte");
    v.box(-20, 0.5, -25, 20, 1.5, -2, foamColor, "matte");


    // --- 3. Windmill Tower ---
    const stoneColor = "#A9A9A9"; // DarkGray for stone
    const woodColor = "#8B4513"; // SaddleBrown
    const emissiveColor = "#FFD700"; // Gold for emissive light

    const towerHeight = 40;
    const towerRadius = 3;

    // Tower Base (Stone)
    v.box(WINDMILL_CENTER_X - towerRadius, -1, WINDMILL_CENTER_Z - towerRadius, WINDMILL_CENTER_X + towerRadius, towerHeight, WINDMILL_CENTER_Z + towerRadius, stoneColor, "matte");

    // Tower Body (Stone/Timber mix)
    v.box(WINDMILL_CENTER_X - 1, 0, WINDMILL_CENTER_Z - 1, WINDMILL_CENTER_X + 1, towerHeight - 2, WINDMILL_CENTER_Z + 1, woodColor, "matte");

    // Conical Roof (Shingled effect via stacked boxes/cylinder approximation)
    // Simple cone approximation using hollowBox/cylinder
    v.cylinder(WINDMILL_CENTER_X, towerHeight - 1, WINDMILL_CENTER_Z, 2, 10, woodColor, "matte");

    // Emissive Doorway (place a glowing feature)
    v.box(WINDMILL_CENTER_X, 0, WINDMILL_CENTER_Z, WINDMILL_CENTER_X + 1, 1, 1, emissiveColor, "emissive");

    // Arched Window (clear out a section)
    v.clear(WINDMILL_CENTER_X + 0.5, 2, WINDMILL_CENTER_Z);


    // Cobblestone Path leading up (a simple line/box path)
    v.line(WINDMILL_CENTER_X - 1.5, -1, WINDMILL_CENTER_Z, WINDMILL_CENTER_X + 1.5, 1, WINDMILL_CENTER_Z, "#696969", "matte");


    // --- 4. Four Angled Sails ---
    const sailColor = "#4B0082"; // Indigo for dark wood
    const canvasColor = "#F5F5DC"; // Beige for cloth
    const sailZOffset = 10; // How far the sails project (front face perspective)

    // Sail 1 (Front-left angle)
    v.box(WINDMILL_CENTER_X - 4, 2, WINDMILL_CENTER_Z - sailZOffset, WINDMILL_CENTER_X, 3, WINDMILL_CENTER_Z - sailZOffset, sailColor, "matte");
    v.box(WINDMILL_CENTER_X - 3, 2.5, WINDMILL_CENTER_Z - sailZOffset, WINDMILL_CENTER_X - 1, 3.5, WINDMILL_CENTER_Z - sailZOffset, canvasColor, "matte");

    // Sail 2 (Front-right angle)
    v.box(WINDMILL_CENTER_X + 4, 2, WINDMILL_CENTER_Z - sailZOffset, WINDMILL_CENTER_X + 3, 3, WINDMILL_CENTER_Z - sailZOffset, sailColor, "matte");
    v.box(WINDMILL_CENTER_X + 3, 2.5, WINDMILL_CENTER_Z - sailZOffset, WINDMILL_CENTER_X + 4, 3.5, WINDMILL_CENTER_Z - sailZOffset, canvasColor, "matte");

    // Sail 3 (Back-left angle - slightly behind the tower structure for depth)
    v.box(WINDMILL_CENTER_X - 4, 2, WINDMILL_CENTER_Z + 1, WINDMILL_CENTER_X, 3, WINDMILL_CENTER_Z + 1, sailColor, "matte");
    v.box(WINDMILL_CENTER_X - 3, 2.5, WINDMILL_CENTER_Z + 1, WINDMILL_CENTER_X - 1, 3.5, WINDMILL_CENTER_Z + 1, canvasColor, "matte");

    // Sail 4 (Back-right angle)
    v.box(WINDMILL_CENTER_X + 4, 2, WINDMILL_CENTER_Z + 1, WINDMILL_CENTER_X + 3, 3, WINDMILL_CENTER_Z + 1, sailColor, "matte");
    v.box(WINDMILL_CENTER_X + 3, 2.5, WINDMILL_CENTER_Z + 1, WINDMILL_CENTER_X + 4, 3.5, WINDMILL_CENTER_Z + 1, canvasColor, "matte");

    // --- 5. Foliage Detail (Framing) ---
    // Stylized tree on the left side
    v.box(-50, 0, -20, -45, 5, 30, "#228B22", "foliage");
    v.box(-50, 5, -20, -45, 3, 35, "#006400", "foliage");

    // Rock cluster framing the right side
    v.sphere(40, 1, 0, 4, "#696969", "matte");
    v.box(42, 0, -10, 44, 2, 10, "#556B2F", "foliage");
}
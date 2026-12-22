function build(v) {
    // --- Constants for easier manipulation ---
    const WATER_COLOR = "#4A90E2"; // Blue/Teal water
    const FOAM_COLOR = "#FFFFFF"; // White foam
    const ROCK_COLOR = "#5D4037"; // Dark stone/Basalt
    const GRASS_COLOR = "#8BC34A"; // Coastal grass
    const LIGHTHOUSE_RED = "#D32F2F";
    const LIGHTHOUSE_WHITE = "#FFFFFF";
    const WINDOW_COLOR = "#B0BEC5"; // Light blue/gray glass
    const METAL_COLOR = "#757575"; // Dark metal for caps

    // --- 1. Ocean & Base Layer ---

    // Water base (y=0 plane)
    // Create a large area for the water layer up to y=5
    v.glass(0, 0, 0, 64, 64, 64, WATER_COLOR);

    // Sea foam cresting the rocks (simulate wave line)
    v.matte(0, 1, 0, -60, 65, 64, FOAM_COLOR);


    // --- 2. Rocky Cliff ---

    // Main cliff mass (Asymmetric, craggy structure)
    // Base rock foundation
    v.matte(-64, 1, -64, 64, 10, 64, ROCK_COLOR);

    // Craggy features (using hollow boxes/boxes to define shape)
    // Left jagged section
    v.hollowBox(-64, 2, -64, -60, 7, 60, ROCK_COLOR);
    v.box(-62, 3, -62, -61, 4, 58, ROCK_COLOR);

    // Right jagged section
    v.hollowBox(60, 2, -64, 64, 10, 60, ROCK_COLOR);
    v.box(62, 3, -62, 61, 4, 58, ROCK_COLOR);

    // Top layer grass
    v.matte(-50, 10, -50, 50, 1, 50, GRASS_COLOR);


    // --- 3. Lighthouse Tower ---

    const TOWER_X = 0;
    const TOWER_Z = 0;
    const TOWER_HEIGHT = 80;
    const TOWER_RADIUS = 4;

    // Base structure for the tower (A tall cylinder)
    v.hollowBox(TOWER_X - TOWER_RADIUS, 0, TOWER_Z - TOWER_RADIUS, TOWER_X + TOWER_RADIUS, 10, TOWER_Z + TOWER_RADIUS, "#8D6E63"); // Stone base

    // Tower body (Stripes) - This is complex, we approximate stripes by alternating color within a cylinder slice or by careful placement of boxes.
    // For simplicity and adherence to API primitives, we'll layer alternating bands.

    // Main structure fill (A tall, striped cylinder approximation)
    for (let y = 10; y < TOWER_HEIGHT; y += 2) {
        const color = (y % 4 === 0) ? LIGHTHOUSE_RED : LIGHTHOUSE_WHITE;
        // Create a ring/band around the tower's center axis
        v.box(TOWER_X - TOWER_RADIUS - 1, y, TOWER_Z - TOWER_RADIUS - 1, TOWER_X + TOWER_RADIUS + 1, y + 1, TOWER_Z + TOWER_RADIUS + 1, color);
    }

    // Recessed Doorway (A clear opening)
    v.clear(TOWER_X, 40, TOWER_Z);

    // Small Windows (Glass)
    v.box(TOWER_X - 1, 50, TOWER_Z, TOWER_X + 1, 52, TOWER_Z, WINDOW_COLOR);
    v.box(TOWER_X, 50, TOWER_Z - 1, TOWER_X, 52, TOWER_Z + 1, WINDOW_COLOR);


    // --- 4. Lantern Room & Beacon ---

    const LANTERN_Y = 120;

    // Lantern Housing (Glass cylinder)
    v.cylinder(TOWER_X, LANTERN_Y - 10, TOWER_Z, 2, 15, WINDOW_COLOR);

    // Metal Cap
    v.box(TOWER_X - 3, LANTERN_Y, TOWER_Z - 3, TOWER_X + 3, LANTERN_Y + 1, TOWER_Z + 3, METAL_COLOR);

    // Emissive Beacon Core (Sphere)
    v.sphere(TOWER_X, LANTERN_Y, TOWER_Z, 1, "#FFEB3B", "emissive"); // Bright yellow/warm emissive


    // --- 5. Keeper's Cottage & Jetty ---

    const COTTAGE_X = -30;
    const COTTAGE_Z = 30;
    const COTTAGE_Y = 10;

    // Cottage Body (Stone/Timber)
    v.box(COTTAGE_X, COTTAGE_Y, COTTAGE_Z, COTTAGE_X + 10, COTTAGE_Y + 10, COTTAGE_Z + 10, "#A1887F"); // Stone walls
    // Roof (Pitched shape approximation)
    v.box(COTTAGE_X - 1, COTTAGE_Y + 1, COTTAGE_Z - 1, COTTAGE_X + 11, COTTAGE_Y + 1, COTTAGE_Z + 11, "#8D6E63"); // Dark roof

    // Lit Window (Warm light simulation)
    v.box(COTTAGE_X + 4, COTTAGE_Y + 3, COTTAGE_Z + 3, COTTAGE_X + 7, COTTAGE_Y + 5, COTTAGE_Z + 6, "#FFAB91");


    // Jetty (Weathered wood)
    // Long wooden dock extending from the cottage
    v.box(COTTAGE_X + 10, 0, COTTAGE_Z, COTTAGE_X + 20, 1, COTTAGE_Z, "#795548");
}
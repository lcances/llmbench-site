function build(v) {
    // --- Configuration Constants ---
    const STONE_COLOR = "#888888";
    const MOSS_COLOR = "#38761d";
    const METAL_COLOR = "#AAAAAA";
    const EMISSIVE_FIRE = "#FFA500";
    const GLASS_COLOR = "#A9A9A9";
    const VINE_COLOR = "#008000";

    // --- 1. Crumbled Castle Ruin (Turret) ---

    // Main turret structure (Approximate Octagonal/Circular base)
    // Building a large, slightly squat tower section.
    v.box(-20, 0, -20, 20, 100, 20, STONE_COLOR, "matte");
    
    // Adding broken crenellations (using vertical blocks on top)
    for (let i = -10; i <= 10; i += 2) {
        v.box(-18 + i, 128, -18 + i, -16 + i, 130, -16 + i, STONE_COLOR, "matte");
    }

    // Arched Doorway/Shattered Wall Section
    // Carve an opening in one side
    v.clear(0, 50, 0);
    v.box(-1, 40, -1, 1, 60, 1, STONE_COLOR, "matte"); // Frame around the void

    // Scattered Rubble at the base
    v.box(-30, -10, -30, 30, 0, 30, STONE_COLOR, "matte");
    v.box(30, -10, -30, 30, 0, 30, STONE_COLOR, "matte");


    // Creeping Green Vines (Overgrowth on walls)
    // Simple vertical lines representing vines
    for (let x = -20; x <= 20; x += 4) {
        v.box(x, 50, -20, x + 1, 60, -18, VINE_COLOR, "matte");
        v.box(x, 50, 20, x + 1, 60, 18, VINE_COLOR, "matte");
    }


    // --- 2. Perched Dragon Body ---

    // Torso Base (Segmented Armor)
    v.box(-10, 50, -10, 10, 80, 15, METAL_COLOR, "metal"); // Chest/Torso core

    // Spinal Ridges (Using thin boxes for texture)
    for (let i = -5; i <= 5; i += 2) {
        v.box(-10 + i, 60, -10 + i, -9 + i, 65, -9 + i, STONE_COLOR, "matte");
    }

    // Tail (Long, curving around the tower, resting on the edge)
    v.hollowBox(15, 50, 0, 30, 70, 2, METAL_COLOR, "metal"); // Base of tail
    v.line(15, 50, 0, 45, 60, 2, METAL_COLOR, "metal"); // Main curve of the tail

    // Head and Neck (Arched shape)
    // Neck structure
    v.box(15, 70, 0, 18, 80, 5, METAL_COLOR, "metal");
    
    // Horned Head
    v.sphere(15, 80, 2, 2, "#333333", "matte"); // Head sphere
    // Snout/Jaw detail
    v.box(16, 81, 1, 18, 82, 2, STONE_COLOR, "matte");

    // Glowing Eyes (Emissive)
    v.box(16, 80, 3, 18, 81, 5, EMISSIVE_FIRE, "emissive"); // Right Eye
    v.box(16, 80, -3, 18, 81, 5, EMISSIVE_FIRE, "emissive"); // Left Eye


    // --- 3. Spread Wings ---

    // Wing 1 (Larger, more spread)
    // Base area
    v.box(15, 55, -15, 10, 65, 15, STONE_COLOR, "matte");
    // Ribbing detail (using thin boxes)
    for (let i = 1; i <= 5; i++) {
        v.box(15 + i, 55, -15, 17, 56, -15, STONE_COLOR, "matte");
    }

    // Wing 2 (Slightly lower/different angle)
    v.box(15, 57, 15, 10, 67, 15, STONE_COLOR, "matte");
    // Ribbing detail
    for (let i = 1; i <= 5; i++) {
        v.box(15 + i, 57, 15, 17, 58, 15, STONE_COLOR, "matte");
    }

    // Final fiery breath burst (Erupting from the mouth area)
    v.cylinder(16, 81, 1, 1, 20, EMISSIVE_FIRE, "emissive");
}
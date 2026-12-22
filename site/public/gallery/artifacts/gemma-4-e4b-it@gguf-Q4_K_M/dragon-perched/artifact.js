function build(v) {
    // --- Color Definitions ---
    const STONE_GRAY = "#8c8c8c";
    const MOSS_GREEN = "#4a6b32";
    const DRAGON_RED = "#9e2727";
    const DRAGON_GOLD = "#b8860b";
    const DRAGON_BLACK = "#333333";
    const FLAME_ORANGE = "#ff8c00";
    const FLAME_YELLOW = "#ffff00";

    // --- 1. Castle Tower (The Ruin) ---
    const TOWER_Y0 = 0;
    const TOWER_HEIGHT = 30;
    const TOWER_RADIUS = 8;

    // Main tower body (simplified cylinder footprint)
    v.cylinder(0, TOWER_Y0, 0, TOWER_RADIUS, TOWER_HEIGHT, STONE_GRAY, "matte");

    // Mossy stone patches (surface detail)
    for (let y = TOWER_Y0; y < TOWER_Y0 + TOWER_HEIGHT; y++) {
        for (let z = -TOWER_RADIUS; z <= TOWER_RADIUS; z++) {
            for (let x = -TOWER_RADIUS; x <= TOWER_RADIUS; x++) {
                // Check for position near outer perimeter
                if (Math.abs(x) + Math.abs(z) > TOWER_RADIUS - 1 && Math.abs(x) + Math.abs(z) < TOWER_RADIUS + 1) {
                    // Apply moss in patchy areas
                    if (Math.random() < 0.05) {
                        v.set(x, y, z, MOSS_GREEN, "matte");
                    }
                }
            }
        }
    }

    // Crenellations and Bricks (Top structure)
    const TOWER_TOP = TOWER_Y0 + TOWER_HEIGHT - 2;
    v.box(-TOWER_RADIUS, TOWER_TOP, -TOWER_RADIUS, TOWER_RADIUS, TOWER_TOP + 2, TOWER_RADIUS, STONE_GRAY, "matte");

    // Broken Crenellations (detail)
    for (let i = 0; i < 6; i++) {
        const angle = i * (Math.PI / 3);
        const x = Math.cos(angle) * (TOWER_RADIUS - 4);
        const z = Math.sin(angle) * (TOWER_RADIUS - 4);
        // Place broken blocks randomly on the top rim
        v.set(x + Math.random() * 2 - 1, TOWER_TOP + 2, z + Math.random() * 2 - 1, STONE_GRAY, "matte");
    }

    // Arched Doorway (Lower level)
    const DOOR_W = 4;
    const DOOR_H = 8;
    const DOOR_X = 0;
    const DOOR_Z = -TOWER_RADIUS + 2;
    // Block the base and sides
    v.box(DOOR_X - DOOR_W/2 - 1, TOWER_Y0, DOOR_Z - 1, DOOR_X + DOOR_W/2 + 1, TOWER_Y0 + DOOR_H + 1, DOOR_Z + 1, STONE_GRAY, "matte");
    // Carve the opening using hollow box concept (simplified)
    for (let y = 0; y < DOOR_H; y++) {
        for (let z = -1; z <= 1; z++) {
            // Carve the main arch path
            v.clear(DOOR_X, y, DOOR_Z + z);
        }
    }

    // Base Rubble (scattered blocks around the tower base)
    const rubble_count = 50;
    for (let i = 0; i < rubble_count; i++) {
        const rx = Math.round(Math.random() * 15 - 5);
        const rz = Math.round(Math.random() * 15 - 5);
        const ry = 0 + Math.round(Math.random() * 3);
        if (Math.hypot(rx, rz) > TOWER_RADIUS) {
            v.set(rx, ry, rz, STONE_GRAY, "matte");
        }
    }

    // Creeping Vines (green foliage around the base and tower)
    for (let y = 1; y < TOWER_HEIGHT; y += 2) {
        for (let z = -TOWER_RADIUS + 1; z <= TOWER_RADIUS + 1; z++) {
            for (let x = -TOWER_RADIUS - 1; x <= TOWER_RADIUS + 1; x++) {
                if (Math.hypot(x, z) < TOWER_RADIUS + 3 && Math.random() < 0.08) {
                    v.set(x, y, z, MOSS_GREEN, "foliage");
                }
            }
        }
    }


    // --- 2. Dragon Construction and Positioning ---
    // Dragon will perch around Y = TOWER_TOP + 2 (Top of crenellations)
    const DRG_BASE_Y = TOWER_TOP + 2;

    // Torso (Segmented, gripping the tower top)
    v.box(0, DRG_BASE_Y, 0, 6, DRG_BASE_Y + 5, 0, DRAGON_RED, "matte");
    v.box(1, DRG_BASE_Y + 2, -3, 4, DRG_BASE_Y + 4, -2, DRAGON_RED, "matte"); // Chest segment
    v.box(-1, DRG_BASE_Y + 1, 0, 2, DRG_BASE_Y + 3, 0, DRAGON_RED, "matte"); // Back segment (spinal ridge focus)

    // Spinal Ridge detail (using small gold/dark voxels)
    for (let y = 1; y <= 4; y++) {
        for (let x = -3; x <= 3; x += 2) {
            v.set(x, DRG_BASE_Y + y, 0, DRAGON_GOLD, "matte");
        }
    }

    // Neck and Head (Arching away from center, facing Z+)
    const neck_y_start = DRG_BASE_Y + 3;
    for (let i = 0; i < 5; i++) {
        const x = 0;
        const y = neck_y_start + i;
        const z = i * 2;
        v.set(x, y, z, DRAGON_RED, "matte");
    }
    // Head structure (Horned, defined by a partial box/sphere)
    v.box(0, neck_y_start + 5, 8, 2, neck_y_start + 6, 10, DRAGON_RED, "matte"); // Snout/Jaw
    // Horn detail (simple cones/lines)
    v.set(-1, neck_y_start + 4, 6, DRAGON_BLACK, "matte");
    v.set(1, neck_y_start + 4, 6, DRAGON_BLACK, "matte");

    // Glowing Eyes (Emissive)
    v.set(-0.5, neck_y_start + 5, 9.5, DRAGON_GOLD, "emissive");
    v.set(0.5, neck_y_start + 5, 9.5, DRAGON_GOLD, "emissive");

    // Tail (Coiled around the tower stonework - Coiling structure)
    let tx = 3, tz = 0, ty = DRG_BASE_Y + 3;
    for (let i = 0; i < 10; i++) {
        v.set(tx, ty, tz, DRAGON_RED, "matte");
        // Move and curve slightly
        tx += Math.cos(i * 0.5) * 0.5;
        tz += Math.sin(i * 0.5) * 0.5;
        ty += 0.5;
    }

    // --- 3. Wing Construction (Dramatic Spread) ---
    // Left Wing (More spread)
    const wing_cx_left = -3;
    const wing_cz_left = 1;
    v.box(wing_cx_left - 4, DRG_BASE_Y + 2, wing_cz_left - 5, wing_cx_left + 4, DRG_BASE_Y + 4, wing_cz_left + 5, DRAGON_RED, "matte"); 
    // Wing membrane detail (ribbing approximation)
    for (let i = 0; i < 5; i++) {
        v.line(wing_cx_left - 4, DRG_BASE_Y + 2, wing_cz_left - 5, wing_cx_left - 4, DRG_BASE_Y + 2 + i, wing_cz_left + 5, DRAGON_BLACK, "matte");
    }

    // Right Wing (More vertical, asymmetric)
    const wing_cx_right = 4;
    const wing_cz_right = 0;
    v.cylinder(wing_cx_right, DRG_BASE_Y + 2, wing_cz_right, 5, 8, DRAGON_RED, "matte");
    // Rib detail
    for (let i = 0; i < 6; i++) {
        v.line(wing_cx_right, DRG_BASE_Y + 2, wing_cz_right - 5, wing_cx_right, DRG_BASE_Y + 2 + i, wing_cz_right - 5, DRAGON_BLACK, "matte");
    }


    // --- 4. Fiery Breath (Emissive Effect) ---
    const fire_x = 0;
    const fire_y = DRG_BASE_Y + 5;
    const fire_z = 10;

    // Core flame (Yellow, highly emissive)
    v.set(fire_x, fire_y, fire_z, FLAME_YELLOW, "emissive");
    v.set(fire_x + 1, fire_y + 1, fire_z, FLAME_YELLOW, "emissive");
    v.set(fire_x - 1, fire_y + 1, fire_z, FLAME_YELLOW, "emissive");

    // Outer flame burst (Orange, slightly less emissive/more volume)
    v.set(fire_x, fire_y + 2, fire_z + 1, FLAME_ORANGE, "emissive");
    v.set(fire_x - 1, fire_y + 2, fire_z - 1, FLAME_ORANGE, "emissive");
    v.set(fire_x + 1, fire_y + 2, fire_z - 1, FLAME_ORANGE, "emissive");
}
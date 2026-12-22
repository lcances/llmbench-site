function build(v) {
    // --- Constants and Colors ---
    const STONE_GRAY = "#a0a0a0";
    const MOSS_GREEN = "#4c8b36";
    const STONE_DARK = "#888888";
    const RUBBLE_BROWN = "#7d6a5e";
    const DRAGON_BODY = "#6d5b47"; // Dark earthy tones
    const DRAGON_ARMOR = "#444444";
    const ORANGE_FIRE = "#ff8c00"; // Emissive
    const YELLOW_EYE = "#ffd700"; // Emissive
    const CLAW_METAL = "#b8860b";

    // --- 1. Castle Tower Structure (Circular Turret approximation) ---
    const TOWER_CENTER_X = 0;
    const TOWER_CENTER_Z = 0;
    const TOWER_RADIUS = 8;
    const TOWER_HEIGHT = 25;

    // Main stone structure (Cylinder approximation)
    for (let y = 1; y < TOWER_HEIGHT; y++) {
        for (let x = -TOWER_RADIUS; x <= TOWER_RADIUS; x++) {
            for (let z = -TOWER_RADIUS; z <= TOWER_RADIUS; z++) {
                // Simple radial check for circular shape
                if (Math.sqrt(x * x + z * z) <= TOWER_RADIUS) {
                    v.set(x, y, z, STONE_GRAY, "matte");
                }
            }
        }
    }

    // Crenellations / Battlements (Top layer detail)
    for (let x = -TOWER_RADIUS + 1; x <= TOWER_RADIUS - 1; x++) {
        for (let z = -TOWER_RADIUS + 1; z <= TOWER_RADIUS - 1; z++) {
            if (Math.sqrt(x * x + z * z) < TOWER_RADIUS - 0.5) {
                // Add jagged tops
                for (let i = 0; i <= 3; i++) {
                   v.set(x + (i % 2 === 0 ? 0 : 1), TOWER_HEIGHT - 1 + (i % 4 === 0 ? 0 : 1), z, STONE_GRAY, "matte");
                }
            }
        }
    }

    // Arched Doorway (Carve out a large section at the base)
    // Doorway location: X=0, Z=-7, Y=0 up to Y=10
    v.box(-3, 0, -8, 3, 10, -9, "#air", null); // Clear out the main area
    v.clear(-3, 1, -8);
    v.clear(3, 1, -8);
    // Retain the stone around the arch top
    for (let y = 1; y <= 10; y++) {
        v.hollowBox(-5, y, -10, 5, y, -10, STONE_GRAY, "matte");
    }


    // --- 2. Crumbled/Mossy Details ---
    // Rubble at the ground level (Y=0, Y=1)
    const RUBBLE_X_RANGE = [-10, 10];
    const RUBBLE_Z_RANGE = [-10, 10];
    for (let x = RUBBLE_X_RANGE[0]; x <= RUBBLE_X_RANGE[1]; x++) {
        for (let z = RUBBLE_Z_RANGE[0]; z <= RUBBLE_Z_RANGE[1]; z++) {
            if (Math.sqrt(x * x + z * z) < TOWER_RADIUS + 5 && Math.random() < 0.15) {
                v.set(x, 0, z, RUBBLE_BROWN, "matte");
                v.set(x + Math.round(Math.random() * 2 - 1), 1, z + Math.round(Math.random() * 2 - 1), RUBBLE_BROWN, "matte");
            }
        }
    }

    // Vines and Moss growth on the tower
    for (let y = 1; y <= 15; y++) {
        for (let x = -TOWER_RADIUS; x <= TOWER_RADIUS; x++) {
             for (let z = -TOWER_RADIUS; z <= TOWER_RADIUS; z++) {
                if (Math.sqrt(x * x + z * z) <= TOWER_RADIUS) {
                    if (Math.random() < 0.05 && y > 5) {
                        v.set(x, y, z, MOSS_GREEN, "matte");
                    }
                }
            }
        }
    }
    
    // --- 3. Dragon Placement and Body ---
    const DRAGON_PERCH_Y = 23; // Sitting high on the tower
    const DRAGON_CENTER_X = 0;
    const DRAGON_CENTER_Z = 0;

    // Tail (Coiling around the top corners)
    for (let i = 0; i < 10; i++) {
        const angle = i * (Math.PI / 5);
        const tail_x = Math.cos(angle) * (2 + i * 0.4);
        const tail_z = Math.sin(angle) * (2 + i * 0.4);
        const tail_y = DRAGON_PERCH_Y + Math.floor(i / 2);
        v.set(Math.round(tail_x), tail_y, Math.round(tail_z), DRAGON_BODY, "matte");
        // Segmented armor detail
        if (i % 3 === 0) {
            v.set(Math.round(tail_x) + 1, tail_y, Math.round(tail_z), DRAGON_ARMOR, "matte");
        }
    }

    // Torso and Hips (Sits on the rampart)
    v.box(-6, DRAGON_PERCH_Y, -6, 6, DRAGON_PERCH_Y + 4, 6, DRAGON_BODY, "matte");

    // Chest and Shoulders (Plated/Segmented)
    v.box(-5, DRAGON_PERCH_Y + 1, -5, 5, DRAGON_PERCH_Y + 4, 5, DRAGON_ARMOR, "matte");
    
    // Spinal Ridge line (Detailing the back)
    for (let y = DRAGON_PERCH_Y + 1; y < DRAGON_PERCH_Y + 4; y++) {
        v.set(0, y, 0, DRAGON_BODY, "matte");
        v.set(0, y, 1, DRAGON_BODY, "matte");
        v.set(0, y, -1, DRAGON_BODY, "matte");
    }

    // Forelimbs/Claws (Grip point - X=-5, Z=-5 area)
    const CLAW_Y = DRAGON_PERCH_Y + 3;
    // Left Claw (Gripping the top edge of the tower)
    v.line(-6, DRAGON_PERCH_Y + 2, -6, -7, CLAW_Y, -7, CLAW_METAL);
    v.set(-7, CLAW_Y, -7, DRAGON_BODY, "matte"); 
    // Right Claw (Grips the other side)
    v.line(5, DRAGON_PERCH_Y + 2, 5, 6, CLAW_Y, 6, CLAW_METAL);
    v.set(6, CLAW_Y, 6, DRAGON_BODY, "matte");


    // --- 4. Neck and Head ---
    let neck_y_start = DRAGON_PERCH_Y + 2;
    
    // Neck (Curving arched build)
    for (let y = neck_y_start; y < neck_y_start + 6; y++) {
        const neck_width = 3 + (y - neck_y_start) / 2;
        for (let x = -Math.floor(neck_width); x <= Math.floor(neck_width); x++) {
            v.set(x, y, 0, DRAGON_BODY, "matte"); // Center Z for neck base
        }
    }

    // Head structure (Starting around x=3, y=neck_y_start+6, z=0)
    const HEAD_Y = neck_y_start + 8;
    v.box(2, HEAD_Y - 1, -2, 5, HEAD_Y + 1, 2, DRAGON_BODY, "matte");

    // Horns (Use metal material)
    v.line(3, HEAD_Y, 1, 4, HEAD_Y + 2, 2, CLAW_METAL);
    v.line(4, HEAD_Y, 1, 5, HEAD_Y + 3, 1, CLAW_METAL); 

    // Snap Jaw/Snout detail
    v.set(4, HEAD_Y, 0, DRAGON_ARMOR, "matte");
    v.set(5, HEAD_Y, 0, DRAGON_BODY, "matte");
    
    // Glowing Eyes (Emissive material)
    v.set(3, HEAD_Y, 0, YELLOW_EYE, "emissive"); // Right eye
    v.set(4, HEAD_Y, 0, YELLOW_EYE, "emissive"); // Left eye

    // --- 5. Wings (Large, ribbed, dramatically spread) ---
    const WING_BASE_Y = DRAGON_PERCH_Y + 3;

    // Wing 1 (Left/Viewer's Right) - Spreading up and back
    function drawWing(x_base, z_base, scaleX, scaleZ) {
        for (let i = 0; i < 15; i++) {
            let x = Math.floor(x_base + i * scaleX);
            let z = Math.floor(z_base + i * scaleZ);
            let y = Math.floor(WING_BASE_Y + i * 0.5);
            
            // Ribbed detail
            if (Math.random() > 0.2) {
                v.set(x, y, z, DRAGON_BODY, "matte");
            } else {
                // Rib bone
                v.set(x + scaleX/2, y, z, DRAGON_ARMOR, "matte");
            }
        }
    }
    
    // Wing 1: Out and up
    drawWing(-4, 4, 2, 1.5); 

    // Wing 2 (Right/Viewer's Left) - Dramatically swept down and forward
    function drawWing2(x_base, z_base, scaleX, scaleZ) {
        for (let i = 0; i < 15; i++) {
            let x = Math.floor(x_base - i * scaleX);
            let z = Math.floor(z_base - i * scaleZ);
            let y = Math.floor(WING_BASE_Y - i * 0.5);

            // Ribbed detail
            if (Math.random() > 0.2) {
                v.set(x, y, z, DRAGON_BODY, "matte");
            } else {
                // Rib bone
                v.set(x - scaleX/2, y, z, DRAGON_ARMOR, "matte");
            }
        }
    }
    
    // Wing 2: Down and forward
    drawWing2(4, -3, 2.5, 2);


    // --- 6. Fiery Breath ---
    const FIRE_X = 5;
    const FIRE_Y = HEAD_Y;
    const FIRE_Z = 0;
    
    // Flame core
    v.set(FIRE_X + 1, FIRE_Y, FIRE_Z, ORANGE_FIRE, "emissive");
    v.set(FIRE_X + 2, FIRE_Y + 1, FIRE_Z, "#ff6600", "emissive"); // Intensely hot core
    v.set(FIRE_X + 2, FIRE_Y + 2, FIRE_Z + 1, "#ff0000", "emissive"); // Reddish heat

    // Flames spreading out
    for (let i = 0; i < 5; i++) {
        const randX = FIRE_X + Math.floor(Math.random() * 4) + i;
        const randY = FIRE_Y + i;
        const randZ = FIRE_Z + Math.floor(Math.random() * 3) - 1;
        v.set(randX, randY, randZ, ORANGE_FIRE, "emissive"); 
    }
}
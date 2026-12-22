function build(v) {
    // --- Colors and Materials ---
    const STONE_GRAY = "#a8a8a8";
    const MOSS_GREEN = "#339933";
    const RUBBLE_BROWN = "#d2b48c";
    const DRAGON_MAIN = "#8b0000";
    const DRAGON_HIGHLIGHT = "#cc6600";
    const FIRE_ORANGE = "#ff6600";
    const MATTE = "matte";
    const EMISSIVE = "emissive";

    // --- 1. Castle Tower Base (Circular, Y=0 to Y=35) ---
    const TOWER_RADIUS = 11;
    const TOWER_HEIGHT = 36;
    const CENTER_X = 0;
    const CENTER_Z = 0;
    
    // Build the main cylindrical structure
    for (let y = 0; y < TOWER_HEIGHT; y++) {
        for (let x = -TOWER_RADIUS; x <= TOWER_RADIUS; x++) {
            for (let z = -TOWER_RADIUS; z <= TOWER_RADIUS; z++) {
                if ((x * x + z * z) <= TOWER_RADIUS * TOWER_RADIUS) {
                    // Apply moss/dirt texture variation at base
                    let color = y <= 5 ? MOSS_GREEN : STONE_GRAY;
                    v.set(x, y, z, color, MATTE);
                }
            }
        }
    }

    // --- 2. Crumbled Crenellations and Doorway ---
    // Simulate broken crenellations (Y=35)
    for (let x = -TOWER_RADIUS + 1; x <= TOWER_RADIUS - 1; x++) {
        for (let z = -TOWER_RADIUS + 1; z <= TOWER_RADIUS - 1; z++) {
            if ((x * x + z * z) <= (TOWER_RADIUS - 1) * (TOWER_RADIUS - 1)) {
                // Randomly clear some crenellations to look broken
                if (Math.random() < 0.2) continue;
                v.set(x, 35, z, STONE_GRAY, MATTE);
            }
        }
    }
    
    // Doorway (X=0, Z=0 area, Y=0 to Y=8)
    for (let y = 0; y <= 8; y++) {
        for (let x = -3; x <= 3; x++) {
            for (let z = -3; z <= 3; z++) {
                if (Math.abs(x) + Math.abs(z) <= 5) { // Arched opening simulation
                    if (Math.abs(x) <= 2 && Math.abs(z) <= 2) {
                        v.clear(x, y, z); // Clear space for arched doorway
                    }
                }
            }
        }
    }

    // --- 3. Rubble and Vines ---
    // Rubble at base (Y=0, Y=1)
    v.box(-10, 0, -10, 10, 1, 10, RUBBLE_BROWN, MATTE);
    // Creeping vines (Y=1 to Y=5)
    for (let y = 1; y <= 5; y++) {
        for (let x = -TOWER_RADIUS; x <= TOWER_RADIUS; x++) {
            for (let z = -TOWER_RADIUS; z <= TOWER_RADIUS; z++) {
                if ((x * x + z * z) <= TOWER_RADIUS * TOWER_RADIUS && Math.random() < 0.1) {
                    v.set(x, y, z, MOSS_GREEN, MATTE);
                }
            }
        }
    }

    // --- 4. Dragon Structure (Perched around Y=34/35) ---
    const DRAGON_BASE_Y = 35;
    const DRAGON_CENTER_X = 0;
    const DRAGON_CENTER_Z = 0;

    // Torso and Spinal Ridges (segmented)
    for (let y = DRAGON_BASE_Y; y <= DRAGON_BASE_Y + 8; y++) {
        for (let x = -4; x <= 4; x++) {
            for (let z = -4; z <= 4; z++) {
                if (Math.abs(x) + Math.abs(z) <= 7) {
                    let color = (y % 2 === 0) ? DRAGON_MAIN : DRAGON_HIGHLIGHT; // Segmented look
                    v.set(x, y, z, color, MATTE);
                }
            }
        }
    }

    // Neck and Head (Y=35 to Y=45)
    v.box(-2, 35, -2, 2, 43, 2, DRAGON_MAIN, MATTE); // Neck
    // Head (at top of neck)
    v.sphere(0, 44, 0, 3, DRAGON_MAIN, MATTE);
    
    // Horns
    v.line(-1, 44, 0, -2, 46, 1, DRAGON_HIGHLIGHT, MATTE);
    v.line(1, 44, 0, 2, 46, 1, DRAGON_HIGHLIGHT, MATTE);
    
    // Eyes (Emissive)
    v.set(-1, 45, 0, "#ffff00", "emissive");
    v.set(1, 45, 0, "#ffff00", "emissive");

    // Tail (coiled around tower, extends along negative X/Z axis)
    for (let i = 0; i < 10; i++) {
        let x = -3 - i;
        let z = i % 3 === 0 ? -3 : 2;
        let y = DRAGON_BASE_Y + Math.floor(i / 3);
        v.set(x, y, z, DRAGON_MAIN, MATTE);
    }
    
    // Feet gripping ramparts (at Y=35)
    v.set(-3, DRAGON_BASE_Y, 0, DRAGON_MAIN, MATTE);
    v.set(3, DRAGON_BASE_Y, 0, DRAGON_MAIN, MATTE);


    // --- 5. Spread Wings (Dramatic, Ribbed) ---
    // Wing 1 (Left/Back, spreads low)
    for (let y = DRAGON_BASE_Y + 2; y <= DRAGON_BASE_Y + 6; y++) {
        for (let x = -7; x <= -1; x++) { // Spread backwards/left
            for (let z = 1; z <= 5; z++) { // Upwards/outwards
                v.set(x, y, z, DRAGON_MAIN, MATTE);
            }
        }
    }
    // Wing 2 (Right/Front, spreads high)
     for (let y = DRAGON_BASE_Y + 2; y <= DRAGON_BASE_Y + 8; y++) {
        for (let x = 1; x <= 7; x++) { // Spread forwards/right
            for (let z = -5; z <= -1; z++) { // Upwards/outwards
                v.set(x, y, z, DRAGON_MAIN, MATTE);
            }
        }
    }

    // --- 6. Fiery Breath (Emissive) ---
    const FIRE_Y = 44;
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 3; j++) {
            for (let k = 0; k < 3; k++) {
                let x = 1 + i - 2;
                let z = k - 1;
                let y = FIRE_Y + j;
                v.set(x, y, z, FIRE_ORANGE, EMISSIVE);
            }
        }
    }
}
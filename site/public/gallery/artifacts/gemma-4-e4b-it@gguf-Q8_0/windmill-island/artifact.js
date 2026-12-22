function build(v) {
    // --- Configuration & Colors ---
    const GRASS_COLOR = "#4CAF50"; // Lush green
    const ROCK_COLOR = "#8B4513";  // Earthy brown/rock
    const STONE_COLOR = "#A9A9A9"; // Gray stone
    const WOOD_COLOR = "#654321";  // Dark wood
    const THATCH_COLOR = "#B8860B"; // Gold/Brown for roof
    const WATER_COLOR = "#00BFFF";  // Blue water
    const FOAM_COLOR = "#FFFFFF";   // White foam
    const DOOR_GLOW = "emissive";   // Glowing details
    const PATH_COLOR = "#D2B48C";   // Sand/Cobblestone

    // --- 1. Floating Island Structure ---

    // Island Platform (Top Layer, Y=0)
    // Use a large cylinder/box approximation for the habitable area
    const islandRadius = 25;
    for (let x = -islandRadius; x <= islandRadius; x++) {
        for (let z = -islandRadius; z <= islandRadius; z++) {
            // Simple circular clipping
            const distSq = x * x + z * z;
            if (distSq <= islandRadius * islandRadius) {
                v.set(x, 0, z, GRASS_COLOR, "matte");
            }
        }
    }

    // Island Underside (Rocky Tapering Base, Y < 0)
    const maxDepth = -20;
    for (let y = -1; y <= maxDepth; y++) {
        // Radius shrinks as depth increases
        const currentRadius = islandRadius - (y * 0.8);
        if (currentRadius < 5) continue; // Stop carving if too small

        for (let x = -Math.ceil(currentRadius); x <= Math.ceil(currentRadius); x++) {
            for (let z = -Math.ceil(currentRadius); z <= Math.ceil(currentRadius); z++) {
                const distSq = x * x + z * z;
                if (distSq <= currentRadius * currentRadius) {
                    v.set(x, y, z, ROCK_COLOR, "matte");
                }
            }
        }
    }
    
    // Trailing Roots and Vines (Detail)
    const vineColor = "#38761d";
    for (let x = -islandRadius/2; x < islandRadius/2; x += 4) {
        for (let z = -islandRadius; z < islandRadius; z += 10) {
            // Roots hanging from the edge
            if (x % 2 === 0 && Math.abs(z) > islandRadius - 12) {
                for (let y = -1; y <= 3; y += 2) {
                    v.set(x, y, z, ROCK_COLOR, "matte"); // Root base
                    v.set(x, y - 1, z, vineColor, "matte"); // Trailing root/vine
                }
            }
        }
    }


    // --- 2. Waterfall Feature ---
    const waterfallX = 18;
    const waterfallZ = 20;
    const cliffY = 0; // Spills from the island top level

    // White foam at the lip
    v.box(waterfallX - 1, clipHeight + 1, waterfallZ, waterfallX + 1, clipHeight + 1, waterfallZ + 1, FOAM_COLOR, "matte");
    // Cascade itself (Glass texture)
    let currentY = 0;
    while (currentY < 20) {
        v.cylinder(waterfallX, currentY, waterfallZ, 2, 1, WATER_COLOR, "glass");
        currentY++;
    }


    // --- 3. Windmill Tower and Path ---
    const towerX0 = 10;
    const towerZ0 = -10;

    // Cobblestone Path (Leading up to the tower base)
    v.box(towerX0 - 8, 0, towerZ0 - 8, towerX0 + 8, 1, towerZ0 + 8, PATH_COLOR, "matte");

    // Tower Body (Tapering Stone/Timber)
    // Base (Y=1 to Y=15)
    v.box(towerX0 - 3, 1, towerZ0 - 3, towerX0 + 3, 15, towerZ0 + 3, STONE_COLOR, "matte");

    // Mid-section Taper (Y=16 to Y=30)
    v.box(towerX0 - 2.5, 16, towerZ0 - 2.5, towerX0 + 2.5, 30, towerZ0 + 2.5, STONE_COLOR, "matte");

    // Top Section Base (Y=31)
    v.box(towerX0 - 2, 31, towerZ0 - 2, towerX0 + 2, 31, towerZ0 + 2, WOOD_COLOR, "matte");

    // Conical Shingled Roof (Approximated by scaled boxes)
    // Layer 1 (Y=32)
    v.box(towerX0 - 4, 32, towerZ0 - 4, towerX0 + 4, 32, towerZ0 + 4, THATCH_COLOR, "matte");
    // Layer 2 (Y=33)
    v.box(towerX0 - 3, 33, towerZ0 - 3, towerX0 + 3, 33, towerZ0 + 3, THATCH_COLOR, "matte");
    // Layer 3 (Y=34)
    v.box(towerX0 - 2, 34, towerZ0 - 2, towerX0 + 2, 34, towerZ0 + 2, THATCH_COLOR, "matte");

    // Emissive Doorway and Windows (Details)
    // Door (Y=5 to Y=12)
    v.clear(towerX0, 2, towerZ0);
    v.clear(towerX0, 3, towerZ0);
    v.clear(towerX0, 4, towerZ0);
    v.clear(towerX0, 5, towerZ0);
    v.set(towerX0, 8, towerZ0, "#333333", DOOR_GLOW); // The actual door voxel
    v.set(towerX0, 9, towerZ0, "#333333", DOOR_GLOW);

    // Window 1 (Front, Y=35)
    v.hollowBox(towerX0 - 2, 35, towerZ0 - 1, towerX0 + 2, 36, towerZ0 + 1, "#2A4D69", "glass");
    // Window 2 (Side, Y=20)
    v.hollowBox(towerX0 - 1, 20, towerZ0 + 1, towerX0 + 1, 21, towerZ0 + 2, "#2A4D69", "glass");


    // --- 4. Windmill Sails (4 angled lattice sails) ---
    const sailLength = 8;
    const sailHeight = 3;
    const hubX = towerX0;
    const hubY = 33;
    const hubZ = towerZ0;
    const darkWood = "#332211";

    // Function to create a simple lattice sail arm
    const createSail = (angleRot, directionVec) => {
        for (let i = 1; i <= sailLength; i++) {
            const x = Math.round(hubX + i * directionVec.x);
            const z = Math.round(hubZ + i * directionVec.z);

            // Frame
            v.set(x, hubY, z, darkWood, "matte");
            v.set(x, hubY + 1, z, darkWood, "matte");

            // Canvas Fill (Simulated cross-brace)
            if (i % 2 === 0) {
                 v.set(x, hubY + 1, z, "#F0FFF0", "matte"); // Pale canvas
            }
        }
    };

    // Sail 1: Front Right (+x, +z)
    createSail(0, { x: 1, z: 1 });
    // Sail 2: Back Left (-x, -z)
    createSail(180, { x: -1, z: -1 });
    // Sail 3: Front Left (-x, +z)
    createSail(90, { x: -1, z: 1 });
    // Sail 4: Back Right (+x, -z)
    createSail(270, { x: 1, z: -1 });


    // --- 5. Foliage and Shrubs (Framing the Diorama) ---
    const trunkColor = "#795548";
    const leafColor = "#388E3C";

    // Stylized Tree 1 (Left side)
    const treeX = -30;
    const treeZ = 20;
    v.box(treeX, 0, treeZ, treeX, 10, treeZ, trunkColor, "matte"); // Trunk
    // Canopy approximation (sphere)
    v.sphere(treeX, 20, treeZ, 8, leafColor, "matte");

    // Stylized Shrub 1 (Right side, low detail)
    const shrubX = 35;
    const shrubZ = -15;
    v.box(shrubX - 4, 0, shrubZ - 4, shrubX + 4, 4, shrubZ + 4, leafColor, "matte");

    // Detail Rock Cluster (Near the windmill base)
    v.box(towerX0 + 5, 1, towerZ0 + 5, towerX0 + 7, 3, towerZ0 + 7, ROCK_COLOR, "matte");


    // Final cleanup/Detail adjustments to look richer
    // Add some small stone details to the island edge
    v.set(15, 0, 25, ROCK_COLOR, "matte");
    v.set(-20, 1, 10, ROCK_COLOR, "matte");
}
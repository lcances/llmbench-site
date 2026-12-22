function build(v) {
    // --- Constants for Colors and Materials ---
    const STONE = "#888888";
    const RUBBLE = "#555555";
    const VINE_GREEN = "#38761D";
    const METAL_ARMOR = "#B8860B"; // Gold/Bronze for dragon scale suggestion
    const EMISSIVE_FIRE = "0xFF8C00"; // Dark Orange
    const EMISSIVE_EYES = "0xFFFF00"; // Bright Yellow

    // --- Scene Setup: Castle Ruin ---

    // 1. Main Turret Base (Octagonal approximation using boxes)
    const turret_center_x = 0;
    const turret_center_z = 0;
    const turret_height = 60;

    // Build a roughly circular/octagonal base structure
    v.box(-20, -turret_height / 2, -20, 20, turret_height / 2, 20, STONE, "matte");

    // 2. Crumbled Details & Damage
    // Add breaks and rubble near the top
    v.clear(-10, turret_height - 10, 0);
    v.clear(10, turret_height - 10, 0);
    v.box(-15, turret_height - 30, -15, 15, turret_height - 10, 15, RUBBLE, "matte");

    // Arched Doorway/Shattered Wall Section (using hollow box for a broken arch shape)
    v.hollowBox(-5, 10, 5, 5, 15, 10, STONE, "matte");

    // Creeping Green Vines (simple vertical strips)
    for (let i = -10; i < 10; i += 4) {
        v.box(i, 5, -10, i, 6, -5, STONE, "matte");
        v.box(i, 5, 5, i, 6, 5, STONE, "matte");
        v.box(i, 5, 0, i, 6, 0, VINE_GREEN, "matte");
    }

    // --- Dragon Structure ---

    const dragon_base_y = turret_height + 15;
    const dragon_x_center = 0;
    const dragon_z_center = 0;

    // 3. Dragon Torso/Body (Segmented armor approximation)
    // Main body mass
    v.box(-8, dragon_base_y - 10, -8, 8, dragon_base_y, 8, METAL_ARMOR, "metal");

    // Spinal Ridges (Vertical protrusions)
    v.box(-5, dragon_base_y - 15, -5, -4, dragon_base_y - 5, -4, METAL_ARMOR, "metal");
    v.box(5, dragon_base_y - 15, 5, 4, dragon_base_y - 5, 4, METAL_ARMOR, "metal");

    // 4. Head and Neck
    // Neck (Arched using a cylinder approximation)
    v.cylinder(dragon_x_center, dragon_base_y - 20, dragon_z_center, 10, 25, STONE, "matte");

    // Head (Simplified box/shape)
    v.box(dragon_x_center - 10, dragon_base_y - 40, dragon_z_center, dragon_x_center + 10, dragon_base_y - 30, dragon_z_center + 5, METAL_ARMOR, "metal");

    // Horns (Small protrusions)
    v.box(dragon_x_center - 8, dragon_base_y - 42, dragon_z_center, dragon_x_center - 6, dragon_base_y - 40, dragon_z_center, METAL_ARMOR, "metal");
    v.box(dragon_x_center + 8, dragon_base_y - 42, dragon_z_center, dragon_x_center + 6, dragon_base_y - 40, dragon_z_center, METAL_ARMOR, "metal");

    // Glowing Eyes
    v.set(dragon_x_center - 5, dragon_base_y - 45, dragon_z_center, EMISSIVE_EYES, "emissive");
    v.set(dragon_x_center + 5, dragon_base_y - 45, dragon_z_center, EMISSIVE_EYES, "emissive");

    // 5. Spread Wings (Asymmetrical, ribbed)
    const wing_y_start = dragon_base_y - 15;

    // Left Wing (Dramatically spread)
    v.box(-15, wing_y_start, -15, -5, wing_y_start - 5, -5, METAL_ARMOR, "metal");
    v.box(-13, wing_y_start - 5, -13, -3, wing_y_start - 10, -5, METAL_ARMOR, "metal");

    // Right Wing (Slightly tucked or less complex)
    v.box(12, wing_y_start, -15, 15, wing_y_start - 5, -5, METAL_ARMOR, "metal");
    v.box(14, wing_y_start - 5, 14, 16, wing_y_start - 10, 14, METAL_ARMOR, "metal");


    // 6. Fiery Breath (Erupting from the mouth area)
    // A radiating cone of fire using a cylinder or box centered roughly near the snout
    v.cylinder(dragon_x_center + 5, dragon_base_y - 35, dragon_z_center, 2, 10, EMISSIVE_FIRE, "emissive");
    v.box(dragon_x_center + 5, dragon_base_y - 36, dragon_z_center, dragon_x_center + 6, dragon_base_y - 38, dragon_z_center, EMISSIVE_FIRE, "emissive");
}
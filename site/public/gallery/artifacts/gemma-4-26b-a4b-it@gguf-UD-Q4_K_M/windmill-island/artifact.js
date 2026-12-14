function build(v) {
    // 1. THE FLOATING ISLAND
    // Rocky base composed of several spheres for an irregular look
    v.sphere(0, -10, 0, 22, "#555555", "matte");
    v.sphere(8, -15, 5, 12, "#444444", "matte");
    v.sphere(-8, -12, -5, 14, "#4a4a4a", "matte");
    v.sphere(2, -18, -2, 15, "#333333", "matte");

    // Lush green grass top layer
    v.box(-24, 0, -24, 24, 2, 24, "#4c9a2a", "matte");

    // Hanging roots and vines trailing from the edges
    for (let i = 0; i < 15; i++) {
        let vx = -22 + Math.random() * 44;
        let vz = -22 + Math.random() * 44;
        // Avoid placing vines in the middle of the island top
        if (Math.abs(vx) > 10 || Math.abs(vz) > 10) {
            v.line(vx, 0, vz, vx, -15, vz, "#2e7d32", "matte");
        }
    }

    // 2. THE WATERFALL
    // A small spring pool on the island top
    v.box(15, 1, -5, 17, 2, 5, "#4eaede", "glass");
    // The cascading waterfall sheet
    v.box(15, -15, -5, 17, 0, 5, "#4eaede", "glass");
    // White foam at the lip of the cliff
    v.box(15, 0, -5, 17, 1, 5, "#ffffff", "matte");

    // 3. THE WINDMILL
    // Windmill base location: x=-15, z=-20
    
    // Tapering stone tower
    v.cylinder(-15, 0, -20, 6, 15, "#8c8c8c", "matte");
    v.cylinder(-15, 15, -20, 4, 12, "#8c8c8c", "matte");
    
    // Decorative dark timber band around the tower
    v.box(-17, 8, -22, -13, 9, -18, "#3e2723", "matte");
    
    // Conical shingled roof
    v.cylinder(-15, 27, -20, 5, 3, "#5d4037", "matte");
    v.cylinder(-15, 30, -20, 3, 3, "#5d4037", "matte");
    v.cylinder(-15, 33, -20, 1, 3, "#5d4037", "matte");
    
    // Emissive doorway and arched windows
    v.box(-15, 1, -20, -15, 3, -20, "#ffcc00", "emissive");
    v.box(-15, 12, -20, -15, 14, -20, "#ffcc00", "emissive");
    
    // Cobblestone path leading to the door
    v.box(-16, 0, -35, -14, 0, -20, "#777777", "matte");

    // Windmill Sails
    // Spokes (Dark wood lattice lines)
    const hubX = -15, hubY = 18, hubZ = -20;
    v.line(hubX, hubY, hubZ, -25, hubY, -10, "#3e2723", "matte");
    v.line(hubX, hubY, hubZ, -5, hubY, -10, "#3e2723", "matte");
    v.line(hubX, hubY, hubZ, -25, hubY, -30, "#3e2723", "matte");
    v.line(hubX, hubY, hubZ, -5, hubY, -30, "#3e2723", "matte");
    
    // Blades (Pale canvas cloth boxes)
    v.box(-25, 16, -15, -20, 20, -5, "#f5f5f5", "matte");
    v.box(-10, 16, -15, -5, 20, -5, "#f5f5f5", "matte");
    v.box(-25, 16, -25, -20, 20, -35, "#f5f5f5", "matte");
    v.box(-10, 16, -25, -5, 20, -35, "#f5f5f5", "matte");

    // 4. FOLIAGE DETAIL
    // A stylized tree
    v.cylinder(10, 0, 10, 2, 6, "#5d4037", "matte");
    v.sphere(10, 7, 10, 4, "#2e7d32", "matte");
    v.sphere(12, 8, 8, 3, "#388e3c", "matte");
    v.sphere(8, 8, 12, 3, "#388e3c", "matte");
    
    // Scattered rocks and shrubs
    v.sphere(12, 0, 12, 2, "#666666", "matte");
    v.sphere(-10, 0, -10, 3, "#388e3c", "matte");
    v.sphere(-18, 0, 5, 2, "#666666", "matte");
}
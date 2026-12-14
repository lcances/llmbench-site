function build(v) {
    // --- 1. THE FLOATING ISLAND ---
    // Rock Base (Irregularity using multiple spheres)
    const rockColors = ["#3e2723", "#4e342e", "#212121", "#424242", "#3e2723"];
    for (let i = 0; i < 25; i++) {
        let rx = (Math.random() * 24) - 12;
        let ry = (Math.random() * -18) - 5;
        let rz = (Math.random() * 24) - 12;
        let rs = (Math.random() * 6) + 4;
        v.sphere(rx, ry, rz, rs, rockColors[i % rockColors.length], "matte");
    }

    // Grass Surface
    v.box(-18, 0, -18, 18, 1, 18, "#388e3c", "matte");
    // Add some small mounds of grass for texture
    for (let i = 0; i < 15; i++) {
        v.sphere((Math.random() * 30) - 15, 1, (Math.random() * 30) - 15, 2, "#43a047", "matte");
    }

    // Hanging Vines/Roots
    for (let i = 0; i < 12; i++) {
        let vx = (Math.random() * 20) - 10;
        let vz = (Math.random() * 20) - 10;
        let vyStart = -2;
        let vyEnd = -10 - Math.random() * 10;
        v.line(vx, vyStart, vz, vx, vyEnd, vz, "#1b5e20", "matte");
    }

    // --- 2. WATERFALL ---
    // The spring pool
    v.box(-10, 1, -10, -8, 1, -8, "#ffffff", "matte"); 
    // The fall
    v.cylinder(-10, -15, -10, 2, 16, "#81d4fa", "glass");
    // Foam at the lip
    v.box(-12, 1, -12, -8, 1, -8, "#ffffff", "matte");
    // Foam at the bottom
    v.box(-12, -15, -12, -8, -15, -8, "#ffffff", "matte");
    // Splash at the base
    v.sphere(-10, -16, -10, 3, "#e1f5fe", "glass");

    // --- 3. WINDMILL ---
    // Tapering Stone Tower
    for (let h = 1; h <= 24; h++) {
        let radius = Math.floor(6 - (h * 0.18));
        if (radius < 1) radius = 1;
        v.hollowBox(10 - radius, h, 10 - radius, 10 + radius, h, 10 + radius, "#757575", "matte");
    }

    // Conical Shingled Roof
    for (let h = 0; h < 8; h++) {
        let r = 7 - h;
        v.hollowBox(10 - r, 25 + h, 10 - r, 10 + r, 25 + h, 10 + r, "#3e2723", "matte");
    }

    // Emissive Doorway
    v.box(9, 1, 9, 11, 5, 11, "#5d4037", "matte"); // Door frame
    v.box(9, 1, 9, 11, 4, 11, "#ffab40", "emissive"); // Glowing light

    // Emissive Windows
    v.box(9, 10, 9, 11, 13, 11, "#ffeb3b", "emissive");
    v.box(9, 18, 9, 11, 20, 11, "#ffeb3b", "emissive");

    // Sails & Hub
    v.cylinder(10, 15, 10, 1, 2, "#3e2723", "matte"); // Hub
    // Arms
    v.box(10, 15, 10, 18, 15, 11, "#3e2723", "matte"); // +x
    v.box(2, 15, 10, 10, 15, 11, "#3e2723", "matte");  // -x
    v.box(10, 15, 10, 11, 15, 18, "#3e2723", "matte"); // +z
    v.box(10, 15, 10, 11, 15, 2, "#3e2723", "matte");  // -z
    // Canvas
    v.box(11, 14, 10, 17, 16, 11, "#f5f5f5", "matte"); 
    v.box(3, 14, 10, 9, 16, 11, "#f5f5f5", "matte");
    v.box(10, 14, 11, 11, 16, 17, "#f5f5f5", "matte");
    v.box(10, 14, 3, 11, 16, 9, "#f5f5f5", "matte");

    // Cobblestone Path
    for (let p = 0; p < 8; p++) {
        v.box(9 + p*0.2, 0, 11 + p, 11 - p*0.2, 0, 11 + p, "#9e9e9e", "matte");
    }

    // --- 4. FOLIAGE & DETAILS ---
    // Stylized Tree
    v.cylinder(-8, 1, 8, 1, 6, "#3e2723", "matte"); // Trunk
    v.sphere(-8, 8, 8, 3, "#1b5e20", "matte"); // Leaf mass 1
    v.sphere(-7, 7, 8, 2, "#2e7d32", "matte"); // Leaf mass 2
    v.sphere(-9, 7, 8, 2, "#2e7d32", "matte"); // Leaf mass 3

    // Small shrubs
    for (let s = 0; s < 8; s++) {
        v.sphere((Math.random() * 14) - 7, 1, (Math.random() * 14) - 7, 1, "#2e7d32", "matte");
    }

    // Small decorative rocks
    for (let r = 0; r < 5; r++) {
        v.sphere((Math.random() * 10) - 5, -1, (Math.random() * 10) - 5, 1.5, "#424242", "matte");
    }
}
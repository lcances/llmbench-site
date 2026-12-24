function build(v) {
    // Snow ground patch around y = 0 (ground level)
    v.set(-64, -32, -64, "#ffffff", "matte");
    for (let x = -63; x <= 64; x++) {
        v.set(x, -32, -64, "#ffffff", "matte");
    }

    // Stone foundation steps on front (+z) side
    v.hollowBox(0, 0, -8, 0, 10, 0, "#c2a47e", "matte");

    // Wooden steps leading up to chalet (front +z)
    for (let z = -8; z <= 4; z++) {
        v.set(0, 0, z, "#8b4513", "matte");
    }

    // Chalet lower floor (wood) footprint
    v.box(-2, 2, -2, 2, 3, 3, "#8b4513", "matte");

    // Upper floor (cream walls with balcony railing)
    v.box(-2, 4, -2, 2, 5, 3, "#f5e6c8", "matte");

    // Doorway and windows: hollowBox at entrance
    v.hollowBox(0, 5, -2, 0, 10, 0, "#f5e6c8", "emissive");

    // Firewood stack beside entrance (x=-1,y=7,z=0)
    for (let i = 0; i < 3; i++) {
        v.set(-1, 7, 0, "#d2691e", "matte");
    }

    // Chimney: stone cylinder rising from roof slope
    v.cylinder(0, 5, 0, 2, 8, "#c2a47e", "matte");

    // Smoke trail upward along chimney
    v.line(0, 5, 0, 0, 12, 0, "#a0a0a0", "matte");

    // Pine trees: simple trunks and branches around chalet (x=-2..2)
    const pineColor = "#1b8a3c";
    v.line(-2, 6, 0, -2, 7, 0, pineColor, "matte");
    for (let i = -3; i <= 3; i++) {
        v.sphere(i, 6, 0, 1, "#a8e6cf", "matte");
    }

    // Balcony railing on front facade (+z)
    v.set(0, 7, -2, "#8b4513", "metal");

    // Emissive paned windows and doorway
    v.set(-1, 5, -2, "#f5e6c8", "emissive");
    v.set(1, 5, -2, "#f5e6c8", "emissive");

    // Snow on eaves (roof overhang)
    v.box(-2, 7, -3, 2, 10, 0, "#ffffff", "matte");
    v.box(-2, 7, 1, 2, 10, 4, "#ffffff", "matte");

    // Icicles along eaves
    for (let i = -3; i <= 3; i++) {
        v.line(i, 8, -3, i, 8, 0, "#ffffff", "matte");
    }
}
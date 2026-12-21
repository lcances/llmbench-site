function build(v) {
    // Floating sky-island core: rocky underside descending below y=0
    v.hollowBox(-45, -20, -45, 45, -20, 0, "#5d5d5d", "matte");

    // Terraced grassy platform around y=0
    v.box(-30, 2, -30, 30, 6, 1, "#4a7c59", "matte");

    // Falling waterfall: glass column on the front cliff edge + white foam lip
    v.box(5, 4, 39, 9, -12, 38, "#3498db", "glass");
    v.set(6, -13, 39, "#ffffff", "matte");

    // Windmill tower: stone base + timber shaft
    v.cylinder(0, 1, 30, 7, 9, "stone", "matte");
    v.cylinder(0, 11, 30, 3, 4, "wood", "matte");
    // Conical roof
    v.sphere(0, 13, 30, 3, "#8b4513", "wood");
    // Warm emissive doorway on front face
    v.set(-1, 5, 30, "#ff6600", "emissive");
    // Arched glass windows flanking the tower
    for (let wy = 4; wy <= 7; wy++) {
        v.set(1, wy, 30, 0, wy, 31, "#a0c0d0", "matte");
        v.set(-1, wy, 30, 0, wy, 31, "#a0c0d0", "matte");
    }

    // Hub at top of the windmill (where the rotating sails project)
    v.set(0, 15, 30, "#3d2b1f", "matte");

    // Four angled lattice sails projecting from the front hub
    v.line(0, 12, 30, -4, 11, 35, "#3d2b1f", "matte");
    v.line(-4, 11, 34, -8, 10, 33, "#e8e0d0", "matte");
    v.line(0, 12, 30, 4, 11, 35, "#3d2b1f", "matte");
    v.line(4, 11, 34, 8, 10, 33, "#e8e0d0", "matte");
    v.line(0, 13, 30, -4, 9, 24, "#3d2b1f", "matte");
    v.line(-4, 9, 23, -8, 8, 23, "#e8e0d0", "matte");
    v.line(0, 13, 30, 4, 9, 24, "#3d2b1f", "matte");
    v.line(4, 9, 23, 8, 8, 23, "#e8e0d0", "matte");

    // Cobblestone path from grass edge to windmill door
    for (let px = -2; px <= 0; px++) {
        v.set(px, 3, -10, "#808080", "matte");
        v.set(px, 3, -8, "#808080", "matte");
    }

    // Stylized tree with trunk and leaves on the left side
    v.set(-20, 2, -15, "#8b5a2b", "wood");
    v.set(-20, 1, -15, "#8b5a2b", "wood");
    for (let ly = 0; ly < 4; ly++) {
        v.set(-19, ly + 2, -14, "#228b22", "matte");
    }
    v.set(-18, 6, -15, "#006400", "matte");

    // Shrub framing the right side of the island
    for (let sx = 10; sx <= 13; sx++) {
        v.set(sx, 3, 5, "#228b22", "matte");
    }

    // Hanging vines and roots from the cliff edge
    for (let i = -2; i <= 2; i++) {
        v.set(25, 1, 42 + i, "#32cd32", "matte");
        v.set(24, 0, 43 + i, "#228b22", "matte");
    }

    // Corner framing rocks
    v.set(-45, -15, -45, "#5d5d5d", "matte");
    v.set(45, -15, -45, "#5d5d5d", "matte");
    v.set(-45, -15, 45, "#5d5d5d", "matte");
    v.set(45, -15, 45, "#5d5d5d", "matte");

    // Additional bush detail
    v.set(18, 4, 20, "#228b22", "matte");
    v.set(19, 3, 21, "#556b2f", "matte");
}
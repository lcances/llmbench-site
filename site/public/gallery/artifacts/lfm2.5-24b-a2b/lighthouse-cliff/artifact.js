function build(v) {
    // Ocean: layered translucent glass blue-teal water layer
    v.box(-64, 0, -64, 64, 12, 64, "#3b8ea5", "matte");
    
    // White sea foam cresting on cliff edge
    v.set(6, 1, -30, "#ffffff", "matte");
    v.set(-10, 2, -28, "#ffffff", "matte");
    v.set(14, 1, -26, "#ffffff", "matte");
    v.set(-8, 3, -33, "#ffffff", "matte");

    // Asymmetric craggy rocky cliff
    v.box(-60, 0, -40, 10, 55, 15, "#444444", "matte");
    v.box(-45, 20, -35, 25, 65, 40, "#2a2a2a", "matte");
    v.box(-50, 0, 10, -35, 18, 22, "#333333", "matte");
    // Craggy overhang
    v.hollowBox(12, 25, -8, 12, 40, 36, "#222222", "matte");

    // Coastal grass on cliff top
    v.set(-2, 51, -28, "#32cd32", "matte");
    v.set(20, 53, -24, "#228b22", "matte");

    // Striped lighthouse tower: red lower half, white upper half
    const cx = 10, cz = -6;
    v.cylinder(cx, 30, cz, 6, 31, "#cc0000", "matte");
    v.cylinder(cx, 61, cz, 6, 31, "#ffffff", "matte");

    // Recessed doorway in tower front
    for (let x = 3; x <= 8; x++) {
        for (let y = 37; y <= 41; y++) {
            v.clear(x, y, -3);
        }
    }
    // Door frame
    v.set(cx-1, 36, -1, "#666666", "matte");
    // Small glass windows
    v.set(cx-2, 44, cz+1, "#f5e6c8", "glass");
    v.set(cx+1, 46, cz-1, "#f5e6c8", "glass");

    // Lantern room: glass housing
    v.box(cx-2, 70, -2, 4, 76, 1, "#f5e6c8", "glass");
    // Emissive beacon core
    v.set(cx, 78, cz+1, "#ff8800", "emissive");
    // Metal cap on top
    v.box(cx-2, 80, -2, 5, 84, 1, "#888888", "metal");

    // Observation gallery rail (glass ring)
    v.box(cx-2, 72, -1, 3, 74, 1, "glass");
    v.set(0, 73, cz+1, "#ccccdd", "matte");

    // Keeper's cottage: stone tower + timber roof
    v.box(-45, 0, -20, -15, 25, 45, "#7a5c3f", "matte");
    v.box(-15, 30, -12, 10, 55, 50, "#8b4513", "matte");
    // Gable roof slab
    v.box(-18, 35, -14, 14, 50, 60, "#a0522d", "matte");

    // Warm lit window in cottage
    v.set(-30, 20, -10, "#ffaa00", "matte");
    v.set(15, 22, 10, "#ffaa00", "matte");

    // Jetty dock on rocky shore
    v.box(-60, 0, -22, -28, 5, 10, "#8b4513", "matte");
}
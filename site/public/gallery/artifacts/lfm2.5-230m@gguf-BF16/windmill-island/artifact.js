function build(v) {
    const grid = v.create[3]; // Example grid layout
    const boundingBounds = [-64, 64];  // [Y = 0, Z = 0] for ground level
    const maxVoxels = 150000;  // Custom limit
    const color = "#cc3322";  // Color string
    const mat = "matte";   // Default material
    const tools = [
        "v.set(x, y, z, color, mat)",
        "v.clear(x, y, z)",
        "v.box(x0, y0, z0, x1, y1, z1, color, mat)",
        "v.hollowBox(x0, y0, z0, x1, y1, z1, color, mat)",
        "v.cylinder(cx, y0, cz, radius, height, color, mat)",
        "v.sphere(cx, cy, cz, radius, color, mat)",
        "v.line(x0, y0, z0, x1, y1, z1, color, true)"
    ];

    v.set(boundingBounds, v.create);
    v.box(boundingBounds, v.create);
    v.cylinder(v.create, v.create, v.create, v.create, v.create, v.create);
    v.line(v.create, v.create);
    // Additional tools can be defined here
    tools.forEach((tool) => tool.v(grid));
}
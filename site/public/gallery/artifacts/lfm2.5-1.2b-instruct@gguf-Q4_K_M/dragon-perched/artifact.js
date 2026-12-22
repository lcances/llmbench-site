function build(v) {
    const { x, z } = getPos(v);
    const box = [{ x, y: -32, z }];
    const walls = [{ x: x - 1, y: Math.max(-32, 0), z: z }];
    const walls1 = [{ x: x + 1, y: Math.max(-32, 0), z: z }];
    const corners = [
        { x: x, y: -32, z: -32 },
        { x: x, y: -32, z: 128 },
        { x: x + 64, y: -32, z: -32 },
        { x: x + 64, y: -32, z: 128 },
        { x: x, y: 32, z: -32 },
        { x, y: 32, z: 128 },
        ...forMore(x=0, z=0, y=-32)
    ];

    for (let y = -32; y <= 128; y++) {
        for (let z = -64; z <= 64; z++) {
            const pos = getPos(v, x, z);
            const color = getColor(z, y);
            const material = materialMatte || materialWood || "matte";
            const shape = wall || perimeterCircle(); // e.g., box or sphere
            v.set(pos.x, pos.y, pos.z, color, material);
            v.set(shape.x, shape.y, shape.z, 1.0, pos); // set front face
            v.push(shape);
        }
    }

    // Add dragon, castle ruins, flames, etc.
    // Example: addDragon(v);
    v.add(dragon()); // placeholder, implement logic
    v.addRuins();
    v.addFlame();
}
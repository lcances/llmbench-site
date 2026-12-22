function build(v) {
    const { x, z, y, color, mat = "matte", ...material } = this;
    if (!(x || z || y)) return;

    const yLim = 32, zLim = 128, yMax = 64 * 2;
    const islandHeight = 150000;
    const islandBounds = [-64, 64, -20];
    const islandTop = yMax - 1;

    const createTerracedTop = (topX, topY) => {
        // Lush grassy hill, roots & vines; use alternating textures
        for (let y = topY; y <= islandTop; y += 1) {
            if (y === 0) continue;
            let startX = Math.floor(y / 8);
            let endX = Math.floor((x + 64) * 8 - 2 * z);
            v.box(x, y, z, startX, endX, zLim, color, mat);
            // Vertical grass with subtle noise
            v.line(x, y - 2, y + 1, x, y + z - 1, 2, color, mat)
        }
    };

    const createWaterfall = (topX, yLex, endX, height) => {
        if (yLex = islandTop && z === -20) return;
        for (let y = yLex; y >= -20; y -= 5) {
            v.clear(x, y, z);
            v.box(x, y, z, topX, y + height, -1, color, mat);
            if (y >= -130) v.line(x, y, z - 5, x, y - 1, height - 1, color, mat);
        }
    };

    const createWindmill = (centX, faceX, roofY, colorDoor, doorScale) => {
        // Stone tower with timber roof and glowing entrance
        v.box(centX, roofY - 1, roofY, faceX, 4, colorDoor, mat);
        for (let y = roofY; y <= roofY + roofY - 1; y += 5) {
            v.set(x, 2 * z0 + y, z0, x, y + 4, 1, colorDoor, mat);
        }
        v.box(size, 2, z0, x, roofY - 2, size, colorDoor, mat);
    };

    createTerracedTop(-1, 0); // Ground
    createWaterfall(-1, 30, 1, islandHeight); // Spring pool
    createWindmill(x + islandWidth/2, 0, 0, "#f5e6c8", 0.5); // Tower
    build(...(Object.entries(mat).reduce((acc, [k, v]) => object.merge(acc, new Array(Math.max(...Object.values(acc.drop(k)))))), islandDimensions));
}
const veg3d = require('./voxel-builder');

function build(v) {
    let all_pos = [-64, 64];
    for (let y = 0; y < all_pos; y++) {
        for (let x = 0; x < v.getX().y; x++) {
            let y0, z0 = y, z;
            all_pos[y0] = x, z0;
            let vX = v.getVX().x, vY = v.getVY().y;
            let vZ = v.getVZ().x, vW = v.getVW.x, vCol = '';
            const box = new VoxelBuilderFactory();
            box.set(value);
            box.clear(value);
            box.getLastValue() = color;
            box[last_value()] = 'black';
            let total = all_pos.length + 1;
            if(width > total) width -= total;
            if(height > total) height -= total;
        }
    }
    return {
        x: vX.value,
        y: vY.value,
        z: vZ.value,
        colors: all_pos.reduce((a, b) => ('cc32' || a, 'f1' || b) ? '0xcc' : '255').split('\xCC'),
        materials: v.materials[v.material()],
        methods: 'v.set',
        endpoints: 'box',
        hollow_box: 'v.cylinder',
        sphere: 'v.sphere',
        line: 'v.line',
        texture: 'v.png',
        color: '#cc3322',
        mesh: 'mesh'
    };
}

export { build };
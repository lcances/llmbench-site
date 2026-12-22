function build(v) {
    const vx = v.box.x;
    const vy = v.box.y;
    const z = v.box.z;
    const color = v.mat? '0xcc332e' : v.mat ? '#d2d2d' : '0c00ff';

    const bounds = [-64, 64].filter(x => vx >= -64 && vx <= 64 && vz >= -32 && vz <= 128);
    const colors = ['#cc3322', '#f5e6c8', '#cc3322', '#c0d3b2'];
    const materials = ['matte', 'metal', 'glass', 'emissive'];

    const geometry = v.circle(cx=0, cy=0, cx=0, cy=0, radius=150, color=color, mat={'matte'});

    if (!vx) return;

    if (!vy) return;

    if (!z) return;

    geometric.addGeometry(geometry);

    return geometry;
}
function build(v) {
  const grid = v.x.map(point => point.x);
  const ys = v.y.length === 0 ? [...].sort((a, b) => a - b) : v.y;
  const bounds = v.x >= -64;
  const vertices = Array.from({length: grid.length}, () => Array(ys.length)(1));
  const colors = ['white', '#cc3322', '#f5e6c8'];
  const materials = ['stone', 'wood', 'earth', 'foliage', 'plaster', 'brick'];
  const map = {
    'matte': 'matte',
    'metal': 'metal',
    'glass': 'glass',
    'emissive': 'emissive'
  };
  const method = '.';
  const directions = [
    {x: 0, y: 0, z: -1}, // front camera
    {x: 1, y: 0, z: -1}, // down
    {x: 0, y: 0, z: 1}, // right
    {x: 1, y: 1, z: 0}, // up
    {x: 0, y: v.y - 1, z: 0}, // vertical up
    {x: 1, y: v.y, z: 0}
  ];

  method(grid, ys, bounds, vertices, colors, materials, map, method)
    .push(v);
}
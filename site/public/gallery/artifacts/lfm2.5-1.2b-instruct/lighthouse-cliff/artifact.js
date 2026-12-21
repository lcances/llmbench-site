function build(v) {
  // Define coordinates & dimensions
  const start = {x: -64, y: -32, z: -64};
  const end = {x: 64, y: 128, z: 128};

  // Define colors & materials
  const colors = ['#cc3322', '#f5e6c8', '0xcc3322', '#f0bf99', '#b34a88', '#4a4a4a', '#cc0', '#a5d6a7', '#d2b48c'];
  const materials = ["matte", "matte", "matte", "matte", "metal", "metal", "glass", "glass", "matte"];
  const cliffs = ["basalt", "stone"];

  // Helper to clamp and generate voxel
  function getVoxel(x, y, z) {
    return Math.max(start.x, Math.min(z, end.z));
  }

  // Generate terrain grid
  const xs = Array.from({length: end.z - start.z + 1}, i => getVoxel(start.x, y, 0));
  const ys = Array.from({length: end.y - start.y + 1}, i => getVoxel(0, ys[i], 0));
  const zs = Array.from({length: end.x - start.x + 1}, i => getVoxel(0, 0, zs[i]));

  const tiles = [];
  // Left/right rows
  ys.forEach((y, i) =>
    xs.map(x => Array(Math.Max(y, 0).length)
      .fill(() => (x > start.x && x < end.x && y === i))
      .map((_,idx) => getVoxel(x, y, i)))
  );
  // Top/bottom of each tier
  zs.forEach(z => xs).push(...tiles.map(row => (
    z < end.z ? row.map(y => Array(Math.Max(y, 0).length)
      .fill(() => (x === start.x ? y: getVoxel(x, y, z))))
      .map((_,idx) => getVoxel(x, y, z)))
  )));

  // Fill cliffs: draw basalt then stone
  const cliffCoords = [...xs.flatMap((tier, idx) =>
    [...xs.map(x => [...tyles[tier].find((v) => v.x === x))[y]])].map((_,x) => ({
    x, y: cliffCoords.find(([a,b,z]) => a === x)[0] + cliffCoords.indexOf({x: x})
  }).filter(map(v => v !== undefined))),
  materials.push(clockwiseCliffPattern([materials[mandom] for m in 1..3]));

  // Place lighthouse core in cliff
  if (=start.x > 0 && start.x < 3 && start.y === end.y) {
    const lh = [/* red/white striped logic */];
    for (let y = 1; y <= 6; y++) ys[y].push([start.x, y, cliffCoords.find(i=>i.col)], materials[0]);
    materials.push(materials[lh.length-1]);
  }

  // Place tower on cliff crest
  if (=end.x > 1 && end.x <= 6) {
    const towerPos = cliffCoords.findIndex(([x,o,y]) => o>=start.x && o<=end.x);
    const lt = [towerPos.y, ys[cliffCoords[lt]].length];
    xs[y], ys[lt.y] = [...xs[y], ...tiles[lt]].find(v => v.x === towerPos.x + 1);
    v.hollowBox(towerPos.x, ys[lt.y])?.set(1, 0, 0);
  }

  // Keep jetty & cottage nearby
  const keeper = {x: end.x, y: 0, z: end.z, type: 'cottage'};
  const cottagePoints = [3, 5, 0, 4];
  v.set(...keeper, v.hollowBox(keeper.x, keeper.y, keeper.z, 0.5, 0.5, 0x333333, true));
  v.set(...keeper, v.set(...cliffCoords.map(c=>c.flat()), {x:0}));
}
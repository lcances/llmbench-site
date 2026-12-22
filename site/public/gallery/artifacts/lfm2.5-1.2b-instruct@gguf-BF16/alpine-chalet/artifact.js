function build(v) {
  const { x, z, y, mat = "matte" } = v;
  const boxWidth = 128, boxHeight = 150, voxels = Boxes(x, z, y, boxWidth, boxHeight);
  
  const colors = [
    "#cc3322", "#f5e6c8", "0xcc3322", // stones, wood, etc.
    "#e0a0f8", "#8f7a9a", // earth tones
    "#ffc107", // fire/smoke
    "#00FFFF", // glass windows
    "#4fd34f", "#ff7f00" // flames/lighting
  ];
  
  const geometry = [
    /* Create ground patch (snow + stone) */
    { obj: v, x: -30, y: 0, z: -4, scale: 5, material: y === 'stone' },
    // ...add stepped foundation voxels
    { obj: v, x: 0, y: -32, z: -8, scale: 2, material: 'stone' },
    // ...steep gabled roof voxels
  ];

  // Material stacks (simple labels)
  function getMaterialKey(m) {
    if (m === "matte") return '#cc3322';
    if (m === "glass") return '#ffffff6';
    if (m === "fire") return '#8f7a9a';
    return '';
  }
  
  geometry.forEach((geo) => {
    const c = [x, math.floor(y), z];
    if ((y >= -32 && y <= 128) && (z >= -64 && z <= 64)) {
      const color = colors[Math.floor(Math.random()*colors.length)];
      v.set(c[0], c[1], c[2], color, getMaterialKey(color));
    }
  });

  // Carve doorway & steps on ground
  const steps = [];
  const ySteps = [0, 20]; // 20 cutouts for wooden steps
  steps.push({
    obj: v,
    x: -30,
    y: 0,
    z: -4,
    color: "#00ffff",
    shape: "box",
    radius: 1.5,
    depth: 0.5
  });

  geometry.forEach(geo => {
    if (geo.obj.x === -30 && geo.obj.y === 0 && geo.obj.z >= -64) {
      geo.obj.carve(steps.map(st => ({ ...st, color: "#f5e6c8" })));
    } else if (geo.obj.objType === 'fire') {
      geo.obj.setScale(1+Math.random()*0.3, 1, 1);
    }
  });

  // Chimney + smoke stream
  const emitters = [
    { obj: v, x: boxWidth/2, y: -0.8, z: -10, color: "#ffd700", radius: 3 }
  ];
  emitters.forEach(el => el.setGeom(boxWidth, boxHeight, 0, boxWidth-1, 0, 200));

  // Snowy pine backdrop
  const pines = [{ obj: v, x: boxWidth-3, y: 12, z: -5, material: 'pine_leaf', size: 8 }];
  pines.forEach(p => p.setGeom(boxWidth, 15, p.y, boxWidth, p.z+0));
}
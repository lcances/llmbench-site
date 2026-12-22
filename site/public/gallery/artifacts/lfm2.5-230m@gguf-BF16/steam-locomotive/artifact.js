function build(v) {
  const canvasWidth = 64, canvasHeight = 32;
  const gridSize = 128;
  // Grid dimensions
  let gridRows = 0;
  let gridSpots = 0;
  let positions = [];

  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  for (let y = 0; y < gridSpots; y++) {
    for (let x = 0; x < gridRows; x++) {
      const z = v.getCoordinate();
      if (gridSize && z >= v.getCoordinate()) {
        gridRows++;
        positions.push([x, y, z]);
      } else if (gridSize) {
        positions.push([gridRows, y, gridRows]);
      }
    }
  }

  return positions;
}
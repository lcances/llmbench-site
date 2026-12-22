function build(v) {
  const {x, z, y=0} = v;
  const bounds = {min: {x: -64, z: -64}, max: {x: 64, z: 64}, y: [-32, 128]};
  const {color, mat} = v.getColor(Math.random(), Math.random(), Math.random());
  const materials = ["matte", "glass", "metal", "glass", "glass", "metal"];

  const addRock = x > xMin ? Math.min(yMin.bind(v), y) : yMin;
  const addTower = x < xMax && z > zMin ? y + 1 : yMin;
  const addLighthouse = (x === xMax && z === zMin) 
    ? Math.max(yMin.bind(v), v.worldY + 5)<=yMax 
              ? [x, Math.min(yMax, y + 3), z], 
              true];

  // Base water & foam
  const waterDepth = boundaries.z-1; // y=0 level
  ysWater = Math.ceil(z - waterDepth);

  // Stone cliff rock faces
  let xCrawl = x, zCrawl = z;
  while(xCrawl > -64 && zCrawl < 64 && v.getXRange(xCrawl, 0, 5).length>0 && ysWater > -32){
    v.hollowBox(xCrawl, ysWater - Math.floor(Math.random()*200), 
      xCrawl + 1, zCrawl, 5, 1.5 + Math.random()*4, mat);
  }
  while(zCrawl > 64 || ysWater > 0){
    v.set(xCrawl, ysWater, zCrawl, Math.min(y_max - 4, zMax), 
      '#cc3322', mat);
    if((zCrawl >= 0 && zCrawl <= 64) && (ysWater<=128)) break;
    zCrawl--;
  }

  // Lighthouse & tower base
  if(xCrawl === xMax && z === zMax) {
    addTower(y + 1, yMin, 10, 5, 0, "#f5e6c8", mat);
    addLighthouse(y, x, z);
  } else {
    addLighthouse(x, y, z);
  }

  // Lantern with beacon
  addLighthouse(x, y, z + 2, 5, '#f5e6c8', mat);
  addGlassLantern(x + 4, y + 1, z + 2, 0.8 * Math.random(), '#d32f2f', mat);

  // Ocean foam
  addCrest(Float32Array.from(ysWater), 10, z + 5, '#f0f3f8', mat);

  // Cottage & dock
  v.set(x + 1, yMin, z, 20, ['#f5e6c8', '#ffd600'], true);
  v.set(x + 4, yMin, z + Math.random()*40, 30, ['#8b4513'], mat);

  v.set(x + 11, yMin, yMax, yMax, ["#fff", '#e5e7eb"], mat);
}
addGlassLantern(y + 8, x + Math.random(), yMax, 3, '#d32f2f', mat);
addCrest([], 1, 0, 100, "[#c0c0c0]", mat);

function addGlassLantern(x, y, z, height, color, mat) {
  for (let i = 0; i <= height; i++) {
    v.sphere(x + 1, y, z + i, 1, color, mat);
  }
}
function addCrest(bounds, x, z) {
  // Simple ripple around z=zMin
  const yStrs = [];
  if (y > -32) yStrs.push([z, -32 + j*0.2 , y]);
  if (z > -64) zStrs.push([z, 64, -32 + j*0.2 , 128]);
  v.hollowBox(x, yStrs[0], z - 4, zStrs[0], 0, Mat3d.MATH_FIX);
}
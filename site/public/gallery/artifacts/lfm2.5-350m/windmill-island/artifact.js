function build(v) {
  const x = v.x * v.z;
  const y = v.y;
  if (y < -32 || y > 128) x = -64;
  if (y < 0) x = 0;
  if (z < -64) y = 0;
  if (z > 64) x = 64;
  
  const colors = "#cc3322";
  const names = "floating-island";
  const materials = "matte";
  const metal = "metal";
  const glass = "glass";
  const emissive = "emissive";
  
  v.set(x, y, z, colors, materials);
  
  if (v.hollowBox(x0, y0, z0, x1, y1, z1, color, mat)) v.cylinder(cx, y0, cz, radius, height, colors, mat);
  if (v.sphere(cx, cy, cz, radius, color, mat)) v.line(x0, y0, z0, x1, y1, color, mat);
  
  v.set(v.x, v.y, v.z, v.color, v.mat);
}
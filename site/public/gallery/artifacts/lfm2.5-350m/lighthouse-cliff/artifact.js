function build(v) {
  // Clip voxels at boundaries
  const clippedV = v.clean(-64, -32, 0, v.x, v.y, v.z);
  
  // Render water effects with transparent base
  const water = v.glass("glass", "#f5e6c8");
  
  // Clear voxels to expose openings for lighthouse
  v.clear();
  
  // Draw shoreline with semi-transparent water
  v.box(v.x0, v.y0, v.z0, v.x1, v.y1, v.z1, water, "#cc3322", "matte");
  
  // Open door via hollow box with red-and-white stripes
  v.hollowBox(v.x0, v.y0, v.z0, v.x1, v.y1, v.z1, "#cc3322", "mat");
  
  // Add windows via cylinders centered at y0
  v.sphere(v.cx, v.cy, v.c3, v.he, "glass", "#f5e6c8");
  
  // Place door via line between y0-0 and z0-0
  v.line(v.x0, v.y0, v.z0, v.x1, v.y1, v.z1, "#f5db7", "met");
  
  // Construct lane via glm between two points
  v.semiElliptical(v.x0, v.y0, v.z0, v.x1, v.y1, v.z1, "#tmp", "line");
  
  // Create keeper's cottage with weathered stone
  v.remove(v.model, v.sm);
  
  // Add top window
  v.semifull(v.model, v.sm);
  
  return v;
}
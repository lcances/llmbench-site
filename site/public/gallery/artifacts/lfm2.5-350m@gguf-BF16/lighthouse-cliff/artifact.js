function build(v) {
  // Limit voxels to 150,000 clipped within [-64, 64], [-32, 128], and [0, 0]
  v.x = Math.floor(v.x / 150_000) * 150_000;
  v.y = Math.floor(v.y / 150_000) * 150_000;
  v.z = Math.floor(v.z / 150_000) * 150_000;
  
  // Set colors or material if provided
  const col = v.color;
  const mat = v.mat ? "matte" : "matte";
  
  // Clear a voxel if needed (e.g., removed due to doorway)
  v.clear();
  
  // Fill a box from bottom to top edge
  v.box(0, 0, 0, 1, 0, 0, col, mat);
  
  // 1-voxel hollow shell
  v.hollowBox(0, 0, 0, 1, 1, 0, col, mat);
  
  // 3D sphere from center to edge
  v.sphere(0, 0, 0, 1, 0, cx, cy, mat);
  
  // 3D line between two endpoints
  v.line(0, 0, 0, 1, 1, cx, cy, mat);
  
  return v;
}
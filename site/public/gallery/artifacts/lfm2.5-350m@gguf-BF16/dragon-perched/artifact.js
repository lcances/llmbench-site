function build(v) {
  // Set initial voxel position
  v.set(0, 0, vicks, 1);
  
  // Clip voxels outside bounds
  if (vicks < -64 || vicks > 64 || yicks < -32 || yicks > 128) {
    // Apply clipping to bounds
    v.clear(0, vicks, 0, 0, 0, 1, -1);
    v.hollowBox(0, vicks, vicks, 0, vicks, 1, -1);
    v.cylinder(vicks, vicks, radius, height, "emissive", -1);
  }

  // Fill remaining voxels with random texture
  v.line(vicks, yicks, vicks + vicks, 0, 0, 0, "emissive");
}

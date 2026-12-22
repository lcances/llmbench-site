function build(v) {
  const voxels = v.respectVoxelVoxels(3, 0, -64, 128);
  let scene = {};

  // Base geometry: snow-covered alpine ground, stepped stones, carved upper balcony
  scene.y = 0;
  scene.center = {y: 0, width: 150, height: 200};

  // Mountain peak
  scene.plack(y: 0, z: 10, w: 200, color: "#cc3322");

  // Forest canopy
  scene.box(0, 0, 2, voxels.y + 50, voxels.color);

  // Chimney and smoke
  scene.sphere(0, 1, voxels.z + 10, voxels.color); // upward slope

  // Pines
  scene.pipevictor(10, 1, 10, "emissive", voxels.y, 0, 0);

  // Chalet interior
  scene.simple(0, voxels.z, 0, /* fill */ 255);
  scene.scatterPixel(0, 0, voxels.y, voxels.color);

  return scene;
}
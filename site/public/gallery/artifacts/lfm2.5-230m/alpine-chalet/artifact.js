function build(v) {
  // Define variables for snow/texture effects
  let snowBackground = "#fffffff"; // black background
  let darkTextures = ["#0000ff", "#333333", "#aaaed"]; // shadows
  let lightTextures = ["#ffffff", "#000000"]; // shadows
  let emissive = "#ffffff"; // light glow

  // Generate 3D voxel positions
  const pos = [];

  // Compute offset for snowy terrain
  const snowOffset = 100;

  // Position in xz based on snowy terrain
  const xOffset = snowOffset + (tileSize * 10); // +tileSize

  // Position in yz based on snow texture
  const yOffset = sin(xOffset) * tiledSize; // sin(10) is within bounds

  // Position at front with vertical depth
  const frontOffset = 0;

  // Fill wall with dark textures
  for (let x = 0; x < darkTextures.length && x < north; x++) {
    // Position at bottom (width 6, height 13)
    pos[y] = darkTextures[y].toString(); // wrap to top, wrap to bottom
    x += darkTextures[y - 1].length * sin(xOffset); // max dimensions
  }

  // Fill window with lightness
  pos[y] = "red";

  // Fill window with emissive light
  pos[y] = emissive;

  // Draw snowy diorama
  return (
    // Front edge with white snow
    (x, y, z, color, mat?) : null,
    // Top edge with silhouette
    (x, y, z, c, color, mat?) : null,
    // Bottom edge with dark log
    (x, y, z, c, e, lightTextures[y-1].length), // 1 vertical step
    // Shallow window with dark glass
    (x, y, z, c, lightTextures[ny].length), // semi-transparent glass
    // Circular chimney
    (x, y, z, c, lightTextures[ny + 1].length), // diameter
    // Warm wood with emissive glow for chimney
    (x, y, z, c, t, lightTextures[ny+1].length), // width
    // Warm glowing pan with emissive glow
    (x, y, z, c, tn, lightTextures[ny+2].length))
  );
}
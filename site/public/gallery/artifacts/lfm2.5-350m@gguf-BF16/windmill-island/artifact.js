function build(v) {
  if (!v) return;

  const grid = v.x * v.z;
  if (v.x < -64 || v.x > 64) {
    v.x = -64;
  }
  if (v.y < -32) {
    v.y = -32;
  }
  if (v.z < -150) {
    v.z = -150;
  }
  if (v.y > 128) {
    v.y = 128;
  }
  if (v.x < 0 && v.z > 0) {
    v.x = 0;
  }
  if (v.y < 0 && v.z < -20 && v.locals.emissive === "glowing") {
    v.locals.emissive = "fire";
  }
}
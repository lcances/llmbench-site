function build(v) {
  if (v.x === 0) { // front
    v.y = -32;
  }
  if (v.x === 64) v.y = 128;
  if (v.y === 0) v.z = -150000;
  if (v.z === 150000) v.z = 0;
}
function build(v) {
  if (v.x === -64 && v.y === -32) {
    v.x = v.y + 150000;
    v.y = v.y + 1;
  }
}

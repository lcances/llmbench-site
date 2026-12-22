function build(v) {
  // snow‑covered stone foundation (ground y = 0)
  v.box(-12, 0, -12, 12, 0, 12, "#a57d4e", "matte");

  // dark timber log walls (two‑story chalet)
  v.hollowBox(-12, 6, -12, 12, 6, 12, "#6b8e23", "matte");
  v.box(-12, 7, -12, 12, 7, 12, "#6b8e23", "matte");
  v.box(-12, 11, -12, 12, 13, 15, "#6b8e23", "matte");
  v.box(-12, 14, -12, 12, 15, 16, "#6b8e23", "matte");

  // warm front façade (carved balcony & windows)
  v.hollowBox(-12, 13, 8, 12, 15, 16, "#f5e6c8", "matte"); // balustrade
  v.set(0, 13, 13, "#ffffff", "matte");                 // front window
  v.set(0, 14, 13, "#ffffff", "matte");

  // steep snowy roof (A‑frame overhang)
  v.hollowBox(-12, 16, -12, 12, 20, 21, "#2e2e48", "matte");
  v.hollowBox(-24, 16, -12, -12, 20, 21, "#2e2e48", "matte");

  // chimney
  v.hollowBox(0, 20, 13, 0, 32, 14, "#80a080", "matte");

  // smoke trail (light‑gray voxels)
  v.hollowBox(0, 21, 13, 0, 24, 24, "0x80a080", "matte");

  // pine trees (simple silhouettes)
  v.hollowBox(-24, 28, -28, -12, 30, 28, "#c0c0f0", "matte");
  v.set(-20, 30, -28, "#c0c0f0", "matte");
  v.set(-20, 31, -28, "#c0c0f0", "matte");
}
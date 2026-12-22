function build(v) {
  const inBounds = (x,y,z) =>
    x>=-64 && x<=64 && y>=-32 && y<=128 && z>=-64 && z<=64;

  // Grass platform
  v.set(0,0,0,"#b3cde3","matte");
  v.set(64,0,0,"#a5cfa5","matte");

  // Rocky underside
  v.box(-64,-32,-20,0,0,8,"rocky-brown","metal");

  // Waterfall pool
  v.set(0,0.5,-64,0,0,7,"#0077cc","glass");
  v.box(0,0,-64,16,0,7,"water-clear","glass");

  // Windmill tower
  v.set(0,0,0,"#e0d5c8","metal");
  v.cylinder(0,0,12,0,20,"lightgoldenrodyellow","metal");

  // Rotating hub with four sails
  const hubY = 5;
  v.set(hubY,0,0,"#ff6b21","emissive","emissive");
  for (let i = 0; i < 4; i++) {
    const sailY = hubY + i * 90 * 0.5;
    const sailPos = sailY + 0.3;
    v.set(sailPos + 0.2, sailPos - 0.2, 0, "gray-green", "wood","matte");
    v.line(sailPos - 0.2, sailPos - 0.2, sailPos + 0.2, sailPos + 0.2, 45, 0, 0, "#34495E","metal","matte");
  }
  v.line(hubY + 0.2, hubY - 0.2, hubY + 0.2, hubY - 0.2,
          -0.5, 0.5, 0, 0, 0, "#2c3e50","metal","matte");

  // Foliage detail
  v.set(64,0,-64,"#8b9a7b","foliage-green","matte");
  v.set(-64,0,-64,"#5d4037","wood-brown","matte");
  v.set(0,5,-64,"#2e7d32","grass","matte");
}
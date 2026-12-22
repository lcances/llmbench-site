function build(v) {
  // Ocean water
  v.box(-30,0,-20,30,1,20,"#00b8d9","glass");
  // Sea foam
  v.box(-30,1,-20,30,1,20,"#f5e6c8","matte");
  // Rocky cliff
  v.box(-20,1,-15,20,26,15,"#8b7355","matte");
  // Dark basalt patches
  v.box(-5,1,-5,5,26,2,"#2c2c2c","matte");
  v.box(-8,1,0,8,26,2,"#2c2c2c","matte");
  // Grass on top
  v.box(-20,26,-15,20,27,15,"#7c996b","matte");
  // Lighthouse tower (red cylinder) radius 6, height 75 (y=26..100)
  v.cylinder(0,26,0,6,75,"#d90000","matte");
  // Horizontal white stripes every 10 layers
  v.box(-6,26,-6,6,26,6,"#ffffff","matte");
  v.box(-6,36,-6,6,36,6,"#ffffff","matte");
  v.box(-6,46,-6,6,46,6,"#ffffff","matte");
  v.box(-6,56,-6,6,56,6,"#ffffff","matte");
  v.box(-6,66,-6,6,66,6,"#ffffff","matte");
  v.box(-6,76,-6,6,76,6,"#ffffff","matte");
  v.box(-6,86,-6,6,86,6,"#ffffff","matte");
  v.box(-6,96,-6,6,96,6,"#ffffff","matte");
  // Observation gallery deck
  v.box(-8,100,-8,8,101,8,"#a9a9a9","matte");
  // Railing lines
  v.line(-8,100,-8,8,100,-8,"#555555","matte");
  v.line(-8,100,8,8,100,8,"#555555","matte");
  v.line(-8,100,-8,-8,100,8,"#555555","matte");
  v.line(8,100,-8,8,100,8,"#555555","matte");
  // Lantern room (glass)
  v.cylinder(0,100,0,4,11,"#a0e0ff","glass");
  // Dark metal cap
  v.cylinder(0,110,0,4,2,"#333333","metal");
  // Emissive beacon core
  v.set(0,115,0,"#ffb74d","emissive");
  // Keeper's cottage
  v.box(-30,10,-6,-24,15,6,"#8b7355","matte");
  v.box(-28,15,-4,-20,18,4,"#8B4513","matte");
  v.box(-28,15,6,-20,18,10,"#8B4513","matte");
  v.cylinder(-25,12,0,1,1,"#a0e0ff","glass");
  v.cylinder(-25,13,2,1,1,"#a0e0ff","glass");
  // Jetty
  v.box(-24,0,-2,-22,1,2,"#8B4513","matte");
  v.box(-22,0,-2,-20,1,2,"#8B4513","matte");
  v.box(-20,0,-2,-18,1,2,"#8B4513","matte");
}
function build(v) {
  // stone foundation (stepped)
  v.box(-10,0,-10,5,10,0,"#8b4513","matte");
  // front wooden steps
  v.set(0,2,0,-4,-2,2,"#6b4c3b","matte");
  // back stone wall
  v.set(-5,128,0,30,128,128,"#c0492a","matte");
  // front timber wall
  v.set(0,128,0,10,10,10,"#e67e22","matte");
  // chimney stone tower
  v.sphere(15,-30,9,4,"#a0522d","matte");
  // smoke trail
  v.line(15,0,20,17,-2,9,"#aaaaaa","matte");
  // warm emisive windows
  v.set(-2,0,0,2,2,2,"#f5e6c8","matte");
  // pine trees
  for(let x=-20;x<0;x++) {
    v.set(x,64,0,8,64,0,"#2d5a27","solid");
    v.set(x+1,64,0,8,64,0,"#2d5a27","solid");
    v.set(x+2,64,0,8,64,0,"#2d5a27","solid");
  }
}
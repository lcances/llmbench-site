// frame
v.box(-8,3,-27,8,4,-15,"#18181b","metal");
// bin walls
v.box(-7,5,-27,-7,10,-15,"#242428","metal");
v.box(7,5,-27,7,10,-15,"#242428","metal");
v.box(-6,5,-27,6,10,-27,"#242428","metal");
v.box(-6,5,-15,6,10,-15,"#242428","metal");
// bottom
v.box(-7,4,-27,7,4,-15,"#242428","metal");
// corner posts
v.box(-7,5,-27,-7,11,-27,"#242428","metal");
v.box(7,5,-27,7,11,-27,"#242428","metal");
v.box(-7,5,-15,-7,11,-15,"#242428","metal");
v.box(7,5,-15,7,11,-15,"#242428","metal");
// coal
let coalCols = ["#0f0f10","#161618","#1f1f22","#26262a","#0a0a0b"];
for (let x=-6;x<=6;x++) {
  for (let z=-26;z<=-16;z++) {
    for (let y=5;y<=8;y++) {
      let c = coalCols[Math.floor(Math.random()*coalCols.length)];
      v.set(x,y,z,c,"matte");
    }
    // heap
    if (Math.random() < 0.7) {
      v.set(x,9,z,coalCols[Math.floor(Math.random()*coalCols.length)],"matte");
    }
    if (Math.random() < 0.35) {
      v.set(x,10,z,coalCols[Math.floor(Math.random()*coalCols.length)],"matte");
    }
  }
}
// add coal chunks (spheres)
for (let i=0;i<12;i++) {
  let x = -5 + Math.floor(Math.random()*11);
  let z = -25 + Math.floor(Math.random()*10);
  let y = 8 + Math.floor(Math.random()*3);
  v.sphere(x,y,z,1,coalCols[Math.floor(Math.random()*coalCols.length)],"matte");
}
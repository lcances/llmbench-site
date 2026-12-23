function build(v) {
  // Helpers
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const col = Math.random; // not needed

  // Water
  v.box(-64,-1,-64,64,-1,64,"#1b7fa8","glass");
  v.box(-64,0,-64,64,0,64,"#38a7c9","glass");
  v.box(-20,0,-20,16,0,16,"#5bc4de","glass");
  v.box(-18,0,-18,14,0,14,"#38a7c9","glass");
  v.box(-12,0,-12,10,0,10,"#7fd9ec","glass");
  v.box(-10,0,-10,8,0,8,"#38a7c9","glass");

  // Cliff base: dark basalt
  v.sphere(-4,12,4,16,"#3f3c41","matte");
  v.sphere(4,11,-5,13,"#4a464d","matte");
  v.sphere(-12,9,10,9,"#38353a","matte");
  v.sphere(12,8,-4,10,"#3f3c41","matte");
  v.sphere(-16,15,-4,8,"#444046","matte");
  v.sphere(8,6,12,7,"#3a373c","matte");
  v.sphere(-2,20,-8,7,"#3f3c41","matte");
  v.sphere(14,20,4,6,"#38353a","matte");

  // Craggy bumps
  v.sphere(-14,16,-4,5,"#38353a","matte");
  v.sphere(12,12,6,5,"#444046","matte");
  v.sphere(-6,20,-8,5,"#3a373c","matte");
  v.sphere(8,18,-10,5,"#444046","matte");
  v.sphere(0,22,8,5,"#3f3c41","matte");
  v.sphere(14,18,-2,4,"#38353a","matte");
  v.sphere(-18,10,2,4,"#444046","matte");

  // Stone patches
  v.sphere(-6,18,10,5,"#7c756c","matte");
  v.sphere(6,16,-6,5,"#8a8278","matte");
  v.sphere(-12,12,-2,4,"#7c756c","matte");
  v.sphere(2,20,2,5,"#8a8278","matte");
  v.sphere(12,15,8,4,"#948d84","matte");
  v.box(-14,18,-8,-8,24,-2,"#948d84","matte");
  v.box(8,18,-10,14,23,-5,"#948d84","matte");

  // Dark basalt columns
  v.box(-18,0,-8,-14,20,0,"#333034","matte");
  v.box(10,0,-10,15,16,-4,"#333034","matte");
  v.box(-2,0,14,3,18,18,"#333034","matte");

  // Cliff plateau / crest
  v.box(-12,23,-10,14,26,10,"#8a8278","matte");

  // Coastal grass patches
  for (let i=0;i<90;i++){
    const gx = ri(-12,12);
    const gz = ri(-10,9);
    const g = Math.random() < 0.5 ? "#5f8b3a" : "#6f9c44";
    const w = ri(1,3), d = ri(1,3);
    const ex = Math.min(gx+w,14), ez = Math.min(gz+d,10);
    if (ex>gx && ez>gz) {
      v.box(gx,27,gz,ex,27,ez,g,"matte");
      if (Math.random()<0.4) v.box(gx,28,gz,ex-1,28,ez-1,"#77a84c","matte");
    }
  }
  // Boulders on crest
  v.sphere(-8,27,3,2,"#8a8278","matte");
  v.sphere(5,27,-6,2,"#7c756c","matte");

  // Lighthouse base
  v.cylinder(0,26,0,5,2,"#7d776f","matte");

  // Striped tower
  v.cylinder(0,28,0,4,3,"#f5f2ea","matte");
  v.cylinder(0,31,0,4,3,"#c93a2f","matte");
  v.cylinder(0,34,0,4,3,"#f5f2ea","matte");
  v.cylinder(0,37,0,4,4,"#c93a2f","matte");
  v.cylinder(0,41,0,4,4,"#f5f2ea","matte");

  // Recessed doorway (front +z)
  for (let x=-1;x<=1;x++) for (let y=28;y<=33;y++) for (let z=3;z<=4;z++) v.clear(x,y,z);
  v.box(-1,28,2,1,33,2,"#5a4636","matte");
  v.box(-2,28,3,-2,34,3,"#3f3c3a","metal");
  v.box(2,28,3,2,34,3,"#3f3c3a","metal");
  v.box(-1,34,3,1,34,3,"#3f3c3a","metal");
  v.box(-2,27,3,2,27,4,"#8a8278","matte");

  // Tower windows
  const win = (x,y,z) => {
    v.set(x,y,z,"#aee6f5","glass");
    v.set(x,y-1,z,"#3f3c3a","metal");
    v.set(x,y+1,z,"#3f3c3a","metal");
  };
  win(0,35,4);
  win(0,38,4);
  win(4,35,0);
  win(4,38,0);
  win(-4,35,0);
  win(-4,38,0);
  win(0,42,-4);
  win(0,42,4); // maybe duplicate? Actually win(0,42,4) and other windows at same? no.
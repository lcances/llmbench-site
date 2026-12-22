function build(v){
  // ----- Helper: set a single voxel -----
  const set = (x,y,z,color,mat) => v.set(x,y,z,color,mat);
  // ----- Helper: fill a rectangular box -----
  const box = (x0,y0,z0,x1,y1,z1,color,mat) =>
    v.box(x0,y0,z0,x1,y1,z1,color,mat);
  // ----- Helper: hollow vertical box -----
  const hollow = (x0,y0,z0,x1,y1,z1,color,mat) =>
    v.hollowBox(x0,y0,z0,x1,y1,z1,color,mat);
  // ----- Helper: fill a cylinder -----
  const cyl = (cx,y0,cz,radius,height,color,mat) =>
    v.cylinder(cx,y0,cz,radius,height,color,mat);
  // ----- Helper: filled sphere -----
  const sphere = (cx,cy,cz,radius,color,mat) =>
    v.sphere(cx,cy,cz,radius,color,mat);
  // ----- Helper: 3D line -----
  const line = (x0,y0,z0,x1,y1,z1,color,mat) =>
    v.line(x0,y0,z0,x1,y1,z1,color,mat);
  // ----- Colors -----
  const stone = "#cc3322";
  const lightStone = "#f5e6c8";
  const emissive = "#ffa500"; // orange for flame

  // ----- 1. Crumbled stone tower base -----
  box(-64,-32,-64,64,-32,"matte"); // bottom of tower
  box(-64,-16,0,64,-16,"matte"); // middle
  box(-64,-32,0,64,-64,"matte"); // upper walls

  // Moss vines
  for(let x=-30;x<=30;x++){
    for(let z=-30;z<=30;z++){
      if(Math.random()<0.02 && x>-20 && x<20 && z>-15 && z<15){
        set(x,0,z,"#228b22",null);
      }
    }
  }

  // ----- 2. Dragon body -----
  const torso = set(120,30,120,"matte");
  const neck = set(122,44,118,"matte");
  const horn = set(124,48,116,"matte");
  const head = set(124,55,118,"matte");
  const eye = set(128,60,118,"#ffa500");

  // ----- 3. Wings -----
  const wing1 = set(-110,45,80,"#ffcc99",null);
  const wing2 = set(-100,45,80,"#ffcc99",null);
  if(Math.random()<0.1){
    wing1 = line(wing1[0],wing1[1],wing1[2],
                wing1[0]-30,wing1[1],wing1[2]+5,
                "rgba(255,192,203,0.2)",null);
  }
  if(Math.random()<0.1){
    wing2 = line(wing2[0],wing2[1],wing2[2],
                wing2[0]-30,wing2[1],wing2[2]+5,
                "rgba(255,192,203,0.2)",null);
  }

  // ----- 4. Tail -----
  const tail = set(130,55,130,"#ffcc99",null);

  // ----- 5. Fiery breath -----
  const flame = set(112,35,115,"#ffa500");
}
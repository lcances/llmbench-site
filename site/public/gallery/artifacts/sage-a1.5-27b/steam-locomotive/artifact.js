function build(v) {
  function clearBox(x0,y0,z0,x1,y1,z1) {
    for (let x=x0;x<=x1;x++) {
      for (let y=y0;y<=y1;y++) {
        for (let z=z0;z<=z1;z++) v.clear(x,y,z);
      }
    }
  }

  function wheel(x0,x1,cy,cz,r,color,mat,spokes) {
    for (let x=x0;x<=x1;x++) {
      for (let dy=-r;dy<=r;dy++) {
        for (let dz=-r;dz<=r;dz++) {
          const d2 = dy*dy + dz*dz;
          if (d2 > r*r) continue;
          const d = Math.sqrt(d2);
          if (d > r - 1.2) {
            v.set(x, cy+dy, cz+dz, color, mat);
          } else if (d <= 1.2) {
            v.set(x, cy+dy, cz+dz, "#3a3a3a", "metal");
          } else if (spokes) {
            const ang = Math.atan2(dz, dy);
            const step = Math.PI / spokes;
            const near = Math.round(ang/step)*step;
            if (Math.abs(ang - near) < 0.25) {
              v.set(x, cy+dy, cz+dz, color, mat);
            }
          }
        }
      }
    }
  }

  // ===================== TRACK =====================
  for (let x=-14; x<=14; x++) {
    for (let z=-48; z<=40; z++) {
      const n = (Math.abs(x*7 + z*13)) % 4;
      v.set(x, 0, z, ["#8a8a8a","#7a7a7a","#9a9a9a","#6f6f6f"][n], "matte");
    }
  }
  for (let z=-46; z<=38; z+=4) {
    v.box(-9,1,z,9,1,z+1,"#6b4a2b","matte");
  }
  v.box(-5,1,-48,-4,2,40,"#9a9a9a","metal");
  v.box(3,1,-48,4,2,40,"#9a9a9a","metal");

  // ===================== CHASSIS & COWCATCHER =====================
  v.box(-8,2,-12,8,3,28,"#222222","metal");

  for (let y=2; y<=6; y++) {
    const z0 = 28 + (y-2);
    v.box(-7,y,z0,7,y,z0+1,"#1f1f1f","metal");
  }
  for (let x=-6; x<=6; x+=2) {
    if (x===0) continue;
    for (let y=2; y<=6; y++) {
      const z0 = 28 + (y-2);
      v.clear(x,y,z0);
      v.clear(x,y,z0+1);
    }
  }
  v.box(-7,7,32,7,8,34,"#3a3a3a","metal");

  for (let z=-10; z<=26; z+=3) {
    v.set(-8,2,z,"#3a3a3a","metal");
    v.set(8,2,z,"#3a3a3a","metal");
  }

  // ===================== BOILER =====================
  for (let z=-6; z<=26; z++) {
    for (let x=-4; x<=4; x++) {
      for (let y=-4; y<=4; y++) {
        if (x*x + y*y <= 16) v.set(x,6+y,z,"#1b1b1b","matte");
      }
    }
  }

  for (const z of [-4,0,4,8,12,16,20,24]) {
    for (let x=-5; x<=5; x++) {
      for (let y=-5; y<=5; y++) {
        const d2 = x*x + y*y;
        if (d2 <= 25 && d2 >= 9) v.set(x,6+y,z,"#b5892a","metal");
      }
    }
  }

  v.line(-5,9,10,-5,9,22,"#b5892a","metal");
  v.line(5,9,10,5,9,22,"#b5892a","metal");

  v.cylinder(0,10,10,1,4,"#b5892a","metal");
  v.sphere(0,14,10,1,"#b5892a","metal");

  v.cylinder(0,10,4,1,2,"#b5892a","metal");
  v.sphere(0,12,4,1,"#b5892a","metal");

  v.box(-1,4,26,1,7,27,"#2b2b2b","metal");
  v.sphere(0,5,27,1,"#ffb84d","emissive");

  v.cylinder(0,10,20,1,4,"#2b2b2b","metal");
  v.cylinder(0,13,20,2,2,"#2b2b2b","metal");
  v.box(-2,12,19,2,12,21,"#b5892a","metal");
  v.sphere(2,15,20,1,"#b5892a","metal");

  // ===================== WHEELS =====================
  for (const z of [-2,4,10]) {
    wheel(-5,-4,6,z,4,"#8f1f1f","matte",8);
    wheel(3,4,6,z,4,"#8f1f1f","matte",8);
  }
  for (const z of [20,24]) {
    wheel(-5,-4,4,z,2,"#3a3a3a","matte",0);
    wheel(3,4,4,z,2,"#3a3a3a","matte",0);
  }

  v.box(-6,5,-2,-6,5,10,"#c0c0c0","metal");
  v.box(6,5,-2,6,5,10,"#c0c0c0","metal");

  // ===================== CAB =====================
  v.hollowBox(-7,4,-16,7,11,-6,"#4a3a2a","matte");

  clearBox(-7,6,-14,-7,9,-9); v.box(-7,6,-14,-7,9,-9,"#9fd8ff","glass");
  clearBox(7,6,-14,7,9,-9);   v.box(7,6,-14,7,9,-9,"#9fd8ff","glass");
  clearBox(-4,6,-16,4,9,-16);  v.box(-4,6,-16,4,9,-16,"#9fd8ff","glass");
  clearBox(-3,6,-6,3,9,-6);    v.box(-3,6,-6,3,9,-6,"#9fd8ff","glass");

  v.box(7,4,-13,7,9,-10,"#5a4a3a","matte");
  v.set(7,6,-12,"#c0c0c0","metal");

  for (let x=-7; x<=7; x++) {
    const w = 7 - Math.abs(x);
    const h = 12 + Math.round(5 * Math.sin((w/7) * Math.PI/2));
    v.box(x,12,-16,x,h,-6,"#2b1f14","matte");
  }

  v.line(-7,12,-15,7,12,-15,"#c0c0c0","metal");
  v.line(-7,12,-7,7,12,-7,"#c0c0c0","metal");

  // ===================== TENDER =====================
  v.box(-7,2,-36,7,3,-18,"#2b2b2b","metal");

  v.box(-7,3,-36,-7,5,-18,"#4a3a2a","matte");
  v.box(7,3,-36,7,5,-18,"#4a3a2a","matte");
  v.box(-7,3,-18,7,5,-18,"#4a3a2a","matte");
  v.box(-7,3,-36,7,5,-36,"#4a3a2a","matte");

  for (let z=-36; z<=-18; z++) {
    for (let y=3; y<=5; y++) {
      const col = (z%2===0) ? "#4a3a2a" : "#5a4a3a";
      v.set(-7,y,z,col,"matte");
      v.set(7,y,z,col,"matte");
    }
  }

  function coalColor(x,y,z) {
    const n = (Math.abs(x*7 + y*13 + z*5)) % 4;
    return ["#111111","#1a1a1a","#222222","#2a2a2a"][n];
  }

  for (let x=-6; x<=6; x++) {
    for (let z=-35; z<=-19; z++) {
      for (let y=3; y<=5; y++) {
        v.set(x,y,z,coalColor(x,y,z),"matte");
      }
    }
  }

  for (let x=-6; x<=6; x++) {
    for (let z=-35; z<=-19; z++) {
      const dx = Math.abs(x)/6;
      const dz = Math.abs(z+27)/8;
      const mound = Math.max(0, 2.4 - 2*dx - 0.5*dz);
      if (mound > 0) {
        const top = 5 + Math.floor(mound);
        for (let y=6; y<=top; y++) {
          v.set(x,y,z,coalColor(x,y,z),"matte");
        }
      }
    }
  }

  wheel(-5,-4,4,-22,2,"#3a3a3a","matte",0);
  wheel(3,4,4,-22,2,"#3a3a3a","matte",0);
  wheel(-5,-4,4,-30,2,"#3a3a3a","matte",0);
  wheel(3,4,4,-30,2,"#3a3a3a","matte",0);

  v.box(-1,3,-17,1,3,-17,"#3a3a3a","metal");

  // ===================== STEAM PLUME =====================
  const plume = [
    [0,16,20,2,"#ffffff"],
    [0,17,19,2,"#f8f8f8"],
    [-1,18,17,2,"#ffffff"],
    [1,19,15,2,"#f0f0f0"],
    [0,20,13,3,"#ffffff"],
    [-1,21,11,2,"#e8e8e8"],
    [1,22,9,3,"#ffffff"],
    [0,23,7,3,"#f0f0f0"],
    [-2,24,5,3,"#ffffff"],
    [2,25,3,3,"#e8e8e8"],
    [0,26,1,4,"#ffffff"],
    [-2,27,-1,3,"#f0f0f0"],
    [2,28,-3,3,"#ffffff"],
    [0,29,-5,3,"#e8e8e8"],
    [-1,30,-7,2,"#f4f4f4"],
    [1,31,-9,2,"#ffffff"],
    [0,32,-11,2,"#e8e8e8"]
  ];
  for (const p of plume) {
    v.sphere(p[0],p[1],p[2],p[3],p[4],"matte");
  }
}
function pine(x,z,scale) {
  const trunkH = 3 + scale;
  v.cylinder(x,0,z,1,trunkH,"#513a24","matte");
  const topY = 10 + scale*2;
  for (let y=2; y<=topY; y++) {
    const t = (y-2)/Math.max(1,(topY-2));
    let r = Math.max(1, Math.round((1-t)*(3+scale)+1));
    const col = pick([PINE1,PINE2,PINE3]);
    v.cylinder(x,y,z,r,1,col,"matte");
  }
  // snow cap
  const topR = Math.max(1, Math.round((1-1)*(3+scale)+1)); // 1
  v.sphere(x,topY+1,z,1,SNOW,"matte");
  // snow dust
  for (let i=0;i<(scale+2)*8;i++) {
    const y = 4 + ir(topY-3);
    const t = (y-2)/Math.max(1,topY-2);
    const r = Math.max(1, Math.round((1-t)*(3+scale)+1));
    const ang = Math.random()*Math.PI*2;
    const rr = Math.random()*r;
    const xx = x + Math.round(Math.cos(ang)*rr);
    const zz = z + Math.round(Math.sin(ang)*rr);
    if (Math.hypot(xx-x,zz-z) <= r+0.1) {
      v.set(xx,y,zz, Math.random()<0.8?SNOW:"#eaf5ff","matte");
    }
  }
  // snow on a few branch tops
  for (let y=5; y<=topY; y+=2) {
    const t = (y-2)/Math.max(1,topY-2);
    const r = Math.max(1, Math.round((1-t)*(3+scale)+1));
    for (let dx=-r; dx<=r; dx++) for (let dz=-r; dz<=r; dz++) {
      if (dx*dx+dz*dz <= r*r && Math.random()<0.35) v.set(x+dx,y+1,z+dz,SNOW,"matte");
    }
  }
}
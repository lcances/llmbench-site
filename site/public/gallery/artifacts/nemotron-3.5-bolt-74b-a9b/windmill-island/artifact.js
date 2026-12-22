function build(v) {
  const r = () => Math.random();
  const GRASS="#6f9a3d",GRASS_D="#537529",EARTH="#8f6b4f",DIRT="#785a3c";
  const ROCK="#a0a090",ROCK_D="#7a7a70",STONE="#b0b0a8",STONE_D="#8e9089";
  const WOOD="#a3572e",WOOD_D="#5d3e2a",CANVAS="#e9dcc4",SHINGLE="#8f5d3d";
  const WATER="#6fa3cf",WATER_D="#4c8bbd",FOAM="#ffffff",EMB="#ffb25d",EMB_D="#ff8a1c";
  const GLASS="#9fd6ec",COBBLE="#a9a98b",COBBLE_D="#8b8b6b",LEAF="#6ca84d",LEAF_D="#4f7a34";

  // ---------- terraced grassy top ----------
  v.box(-16,5,-16,16,6,16,GRASS,"matte");
  v.box(-20,3,-20,20,4,20,EARTH,"matte");
  v.box(-24,0,-24,24,2,24,DIRT,"matte");
  for(let i=0;i<30;i++){let x=Math.floor(r()*33)-16;let z=Math.floor(r()*33)-16;v.set(x,6,z,DIRT,"matte");}

  // ---------- irregular tapering rocky underside (to y=-20) ----------
  for(let y=-1;y>=-20;y--){
    let h=22-Math.round(0.85*(-y))+Math.floor(r()*5)-2;
    if(h<5)h=5;if(h>22)h=22;
    v.box(-h,y,-h,h,y,y, y<=-10?ROCK_D:ROCK,"matte");
  }

  // ---------- waterfall: spring pool on top, spilling over +x cliff ----------
  for(let yy=-10;yy<=6;yy++)for(let xx=17;xx<=19;xx++)for(let zz=-8;zz<=-4;zz++)v.clear(xx,yy,zz);
  for(let xx=13;xx<=16;xx++)for(let zz=-8;zz<=-4;zz++)v.set(xx,6,zz,WATER,"glass");      // pool
  for(let xx=14;xx<=15;xx++)for(let zz=-7;zz<=-5;zz++)v.set(xx,6,zz,WATER_D,"glass");   // spring eye
  for(let xx=16;xx<=19;xx++)for(let zz=-8;zz<=-4;zz++)v.set(xx,6,zz,FOAM,"matte");      // lip foam
  for(let yy=-10;yy<=5;yy++)for(let xx=16;xx<=19;xx++)for(let zz=-8;zz<=-4;zz++)v.set(xx,yy,zz,WATER,"glass");
  for(let xx=14;xx<=22;xx++)for(let zz=-10;zz<=-2;zz++)if(r()<0.13)v.set(xx,-10,zz,FOAM,"matte");
  for(let yy=-12;yy<=-8;yy++)for(let xx=17;xx<=19;xx++)if(r()<0.09)v.set(xx,yy,-6,FOAM,"matte");

  // ---------- cobblestone path to the door (set before tower) ----------
  v.box(6,0,6,10,0,22,COBBLE,"matte");
  v.box(6,1,3,10,1,5,COBBLE,"matte");
  v.box(6,2,4,10,2,5,COBBLE,"matte");
  for(let i=0;i<50;i++){let x=6+Math.floor(r()*5);let z=6+Math.floor(r()*17);v.set(x,0,z,COBBLE_D,"matte");}

  // ---------- tapering stone-and-timber tower (front face +z) ----------
  for(let y=0;y<=10;y++){let c=y<=5?STONE:WOOD;v.box(4,y,-4,12,y,4,c,"matte");}
  for(let y=11;y<=14;y++){let s=Math.max(1,14-y);v.box(8-s,y,-s,8+s,y,s,"matte",WOOD);}
  v.cylinder(8,15,0,3,1,SHINGLE,"matte");
  v.cylinder(8,16,0,2,1,SHINGLE,"matte");
  v.cylinder(8,17,0,2,1,SHINGLE,"matte");
  v.cylinder(8,18,0,1,1,SHINGLE,"matte");
  v.cylinder(8,19,0,1,1,SHINGLE,"matte");
  v.cylinder(8,20,0,1,1,SHINGLE,"matte");
  v.set(8,21,0,SHINGLE_D,"matte");

  // ---------- warm emissive arched doorway on front face ----------
  for(let yy=1;yy<=8;yy++){v.set(4,yy,4,STONE,"matte");v.set(12,yy,4,STONE,"matte");}
  for(let xx=4;xx<=12;xx++){v.set(xx,1,4,STONE,"matte");v.set(xx,8,4,STONE,"matte");}
  for(let yy=2;yy<=6;yy++)for(let xx=6;xx<=10;xx++)v.clear(xx,yy,4);
  for(let xx=7;xx<=9;xx++)v.clear(xx,7,4);
  for(let yy=3;yy<=6;yy++)for(let xx=7;xx<=9;xx++){v.set(xx,yy,4,EMB,"emissive");v.set(xx,yy,3,EMB_D,"emissive");}

  // ---------- arched windows on side faces ----------
  for(let sx of [12,4]){
    for(let yy=4;yy<=9;yy++){v.set(sx,yy,-2,STONE,"matte");v.set(sx,yy,2,STONE,"matte");}
    for(let zz=-2;zz<=2;zz++){v.set(sx,4,zz,STONE,"matte");v.set(sx,9,zz,STONE,"matte");}
    for(let yy=5;yy<=7;yy++)for(let zz=-1;zz<=1;zz++)v.clear(sx,yy,zz);
    v.clear(sx,8,0);
    for(let yy=6;yy<=7;yy++)for(let zz=-1;zz<=1;zz++)v.set(sx-1,yy,zz,GLASS,"glass");
  }

  // ---------- hub and four angled lattice sails ----------
  v.box(7,16,3,9,18,5,WOOD,"matte");
  const dirs=[[1,1],[1,-1],[-1,1],[-1,-1]];
  for(const d of dirs){
    let dx=d[0], dz=d[1];
    let Hx=8,Hy=17,Hz=4;
    let Tx=8+dx*10,Ty=21,Tz=4+dz*10;
    let Rx=dz*2,Rz=-dx*2;
    v.line(Hx,Hy,Hz,Tx,Ty,Tz,WOOD_D,"matte");                         // spar
    v.line(Hx+Rx,Hy,Hz+Rz,Tx+Rx,Ty,Tz+Rz,CANVAS,"matte");             // rim
    for(let f=4;f<=8;f+=4){
      let fx=f/10,mx=Hx+dx*10*fx,my=Hy+4*fx,mz=Hz+dz*10*fx;
      v.line(mx+Rx,my,mz+Rz,mx-Rx,my,mz-Rz,CANVAS,"matte");           // cross braces
    }
  }

  // ---------- foliage ----------
  v.cylinder(-18,0,-18,1,6,WOOD_D,"matte");                           // trunk
  v.sphere(-18,7,-18,3,LEAF,"matte");
  v.sphere(-16,9,-18,2,LEAF_D,"matte");
  v.sphere(-20,6,-20,2,LEAF,"matte");
  [[-12,6,12,LEAF],[12,6,-12,LEAF_D],[-14,6,-10,LEAF],[10,5,14,LEAF],[0,6,-14,LEAF_D],[-8,4,16,LEAF]].forEach(t=>v.sphere(t[0],t[1],t[2],2,t[3],"matte"));
  [[22,1,14,ROCK],[-22,1,-14,ROCK_D],[24,0,-18,ROCK],[-24,0,16,ROCK_D],[2,0,22,ROCK]].forEach(t=>v.sphere(t[0],t[1],t[2],2,t[3],"matte"));

  // ---------- trailing roots and hanging vines ----------
  [[22,0,14,26,-8,10],[-22,0,-14,-26,-7,-10],[20,0,-20,25,-6,-24],[-20,0,20,-25,-6,24]].forEach(t=>v.line(t[0],t[1],t[2],t[3],t[4],t[5],WOOD_D,"matte"));
  [[22,0,12,17,-6,16],[-22,0,-12,-17,-6,-16],[20,0,-18,15,-5,-20]].forEach(t=>v.line(t[0],t[1],t[2],t[3],t[4],t[5],LEAF,"matte"));
  [[19,-2,13,17,-4,14],[-21,-2,-13,-17,-4,-14],[17,-3,-19,14,-5,-20]].forEach(t=>v.sphere(t[0],t[1],t[2],1,LEAF_D,"matte"));
}
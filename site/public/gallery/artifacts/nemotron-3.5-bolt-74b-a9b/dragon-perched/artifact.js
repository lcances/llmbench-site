function build(v) {
  const C0="#8d98a3"; const C1="#5d6770"; const M="#6f8a6f"; const Md="#4d644d";
  const DD="#242424"; const DM="#464646"; const DL="#767676";
  const GO="#d4a017"; const EY="#ffff00";
  const FO="#ff8c00"; const FY="#ffffaa"; const FR="#ff2200";
  const DY=22;
  const s=(x,y,z,c,m)=>{v.set(x,y,z,c,m);};
  const b=(x0,y0,z0,x1,y1,z1,c,m)=>{v.box(x0,y0,z0,x1,y1,z1,c,m);};
  const ds=(x,y,z,c,m)=>{s(x,y+DY,z,c,m);};
  const db=(x0,y0,z0,x1,y1,z1,c,m)=>{b(x0,y0+DY,z0,x1,y1+DY,z1,c,m);};
  const dsph=(x,y,z,r,c,m)=>{v.sphere(x,y+DY,z,r,c,m);};
  const spike=(x,y,z,c)=>{s(x,y+1,z,c,"matte");s(x-1,y,z,c,"matte");s(x+1,y,z,c,"matte");s(x,y,z,c,"matte");};

  // ---------- tower ----------
  const ox=0, oz=0, TR=10, H=21, TOP=20;
  v.cylinder(ox,0,oz,TR,H,C0,"matte");
  for(let i=0;i<12;i++){
    const a=(i*37.1+Math.random()*50)*Math.PI/180;
    const yy=Math.floor(Math.random()*(H-8))+3;
    const x=ox+Math.round(TR*Math.cos(a)); const z=oz+Math.round(TR*Math.sin(a));
    b(x,yy,z,x+1,yy+1,z+1,M,"matte");
    if(Math.random()<0.35) s(x+1,yy,z+1,Md,"matte");
  }
  const vine=(stA,ys,da,y0,y1)=>{
    let a=stA;
    for(let y=y0;y<=y1;y+=ys){
      const x=ox+Math.round(TR*Math.cos(a)); const z=oz+Math.round(TR*Math.sin(a));
      s(x,y,z,M,"matte"); s(x+1,y,z,Md,"matte");
      if(Math.random()<0.45){ const lx=x+Math.round(Math.cos(a+0.7)*1.3); const lz=z+Math.round(Math.sin(a+0.7)*1.3); s(lx,y,lz,M,"matte"); }
      a+=da;
    }
  };
  vine(0,2,0.6,1,20); vine(2.2,2.4,-0.5,2,19); vine(4.4,3,0.7,3,18);
  const CH=5;
  for(let a=0;a<36;a++){
    const x=ox+Math.round(TR*Math.cos(a*2*Math.PI/36)); const z=oz+Math.round(TR*Math.sin(a*2*Math.PI/36));
    const solid=(a%3!==0)||Math.random()<0.2;
    for(let y=TOP;y<TOP+CH;y++){
      if(solid){ s(x,y,z,C0,"matte"); if(y===TOP&&Math.random()<0.3) s(x,y,z,M,"matte"); }
      else v.clear(x,y,z);
    }
  }
  // arched doorway on the front (+z), right of center
  const doorZ=oz+TR; const dx0=2, dx1=6, dy0=2, dy1=8;
  for(let x=dx0;x<=dx1;x++) for(let y=dy0;y<=dy1;y++){ v.clear(x,y,doorZ); v.clear(x,y,doorZ-1); }
  for(let x=dx0+1;x<=dx1-1;x++) for(let y=dy1+1;y<=dy1+3;y++){ v.clear(x,y,doorZ); v.clear(x,y,doorZ-1); }
  for(let x=dx0;x<=dx1;x++) for(let y=dy0;y<=dy1;y++) s(x,y,doorZ-2,C1,"matte");
  for(let y=dy0-1;y<=dy1+1;y++){ s(dx0-1,y,doorZ,C1,"matte"); s(dx1+1,y,doorZ,C1,"matte"); }
  s(dx0+1,dy1+4,doorZ,C1,"matte");
  // shattered wall section (back-right)
  const sx=ox+Math.round(TR*Math.cos(-0.5)); const sz=oz+Math.round(TR*Math.sin(-0.5));
  for(let x=sx-2;x<=sx+2;x++) for(let z=sz-2;z<=sz+2;z++){
    const dx=x-ox; const dz=z-oz;
    if(Math.abs(dx*dx+dz*dz-TR*TR)>4) continue;
    for(let y=8;y<=14;y++){ const cy=(x===sx?11:(Math.abs(x-sx)<=1?10:9)); if(y>=cy) v.clear(x,y,z); }
  }
  for(let i=0;i<8;i++){
    const rx=sx+Math.floor(Math.random()*5)-2; const ry=Math.floor(Math.random()*4); const rz=sz+Math.floor(Math.random()*5)-2;
    const L=Math.sqrt((rx-ox)*(rx-ox)+(rz-oz)*(rz-oz)); const f=(L<TR)?(TR+3)/L:1;
    const X=ox+Math.round((rx-ox)*f); const Z=oz+Math.round((rz-oz)*f);
    b(X,ry,Z,X+1,ry+1,Z+1, Math.random()<0.5?C0:C1,"matte");
  }
  for(let i=0;i<20;i++){
    const a=Math.random()*2*Math.PI; const r=TR+2+Math.random()*5;
    const x=ox+Math.round(r*Math.cos(a)); const z=oz+Math.round(r*Math.sin(a)); const y=Math.floor(Math.random()*4);
    const c=Math.random()<0.5?C0:(Math.random()<0.7?C1:"#8a6d4a");
    b(x,y,z,x+1,y+1,z+1,c,"matte");
    if(Math.random()<0.3) s(x+1,y+1,z,C1,"matte");
  }

  // ---------- dragon ----------
  const leg=(x0,y0,z0,x1,y1,z1)=>{db(x0,y0,z0,x1,y1,z1,DM,"matte");};
  leg(-1,-2,2, 1,5,8);  // left front leg on the front rampart
  leg(3,-2,1, 7,5,6);   // right front leg
  const foot=(rx,rz)=>{ ds(rx,-2,rz,DL,"matte"); ds(rx-1,-2,rz,DL,"matte"); ds(rx+1,-2,rz,DL,"matte");
    ds(rx,-1,rz,DD,"matte"); ds(rx-1,-1,rz,DD,"matte"); ds(rx+1,-1,rz,DD,"matte"); };
  foot(0,8); foot(4,6);

  // segmented armored torso & chest
  db(-3,3,-2, 8, 11, 2, DM,"matte");
  for(let i=0;i<5;i++){ const cx=i*2; const X0=Math.round(cx-1), X1=Math.round(cx+1.4);
    db(X0,6,2,X1,10,2,DL,"matte");
    db(X0,6,3,X1,9,3,DM,"matte");
  }
  for(let y=6;y<=10;y+=2){ b(-3,y+DY,0, 8,y+DY,0,DL,"matte"); b(-3,y+DY,-2, 8,y+DY,-2,C1,"matte"); }
  for(let x of [-1,2,5,8]) spike(x,33,-2,DM);
  spike(10,34,-2,DM); spike(12,35,-2,DM);

  // arched neck -> horned head with glowing eyes
  dsph(5,11,0,1,DM,"matte"); dsph(8,12,0,1,DM,"matte"); dsph(11,13,0,1,DM,"matte");
  dsph(14,14,0,2,DM,"matte");
  db(13,12,-1, 19, 15, 1, DM,"matte");   // snout
  db(13,10,-1, 19, 13, 1, DD,"matte");   // lower jaw
  ds(14,14,1,EY,"emissive"); ds(14,15,1,EY,"emissive");
  ds(14,14,-1,EY,"emissive"); ds(14,15,-1,EY,"emissive");
  db(10,13,-2, 14, 18, -1, GO,"matte");  // gold horn
  db(15,13,1, 18, 18, 3, DM,"matte");    // dark horn
  ds(19,35,0,DD,"matte"); ds(19,37,0,DD,"matte"); // nostrils
  spike(12,37,0,DM); spike(13,37,0,DM);

  // spread bat-like wings (asymmetric, ribbed)
  const wing=(sx,sy,sz,tx,ty,tz,wx,wy,wz,cm,cr)=>{
    const su=tx-sx, sv=ty-sy, sw=tz-sz; const U=4, V=3;
    const P=(i,j)=>{return {x:Math.round(sx+su*i/U+wx*j/V), y:Math.round(sy+sv*i/U+wy*j/V), z:Math.round(sz+sw*i/U+wz*j/V)}};
    const offs=[[0,0,0],[1,0,0],[0,1,0]];
    for(let i=0;i<=U;i++) for(let o of offs){ const a=P(i,0), c2=P(i,V);
      s(a.x+o[0],a.y+o[1],a.z+o[2],cm,"matte"); s(c2.x+o[0],c2.y+o[1],c2.z+o[2],cm,"matte");
      v.line(a.x+o[0],a.y+o[1],a.z+o[2], c2.x+o[0],c2.y+o[1],c2.z+o[2], cm,"matte");
    }
    for(let j=0;j<=V;j++){ const a=P(0,j), c2=P(U,j); v.line(a.x,a.y,a.z,c2.x,c2.y,c2.z,cr,"matte"); }
    const a=P(U,V); const f={x:Math.round(a.x+wx*0.7), y:Math.round(a.y+wy*0.7), z:Math.round(a.z+wz*0.7)};
    v.line(a.x,a.y,a.z,f.x,f.y,f.z,cr,"matte");
  };
  wing(0,31,0, -12, 39, 3, -2, 0, 4, DM, DL);   // left wing: -x, toward viewer (+z)
  wing(2,31,0, 12, 36, -2, 2, 0, -4, DM, DL);  // right wing: +x, away (-z)

  // long curving tail coiled around the tower stonework
  dsph(-4,5,0,1,DM,"matte");
  const tail=[[-5,4,0],[-9,1,0],[-12,-2,1],[-13,-5,3],[-12,-8,7],[-8,-9,9],[3,-9,10],[6,-6,9]];
  for(let ti=0;ti<tail.length;ti++){
    const [rx,ry,rz]=tail[ti];
    dsph(rx,ry,rz,1, (ti%2===0?DM:DL),"matte");
    spike(rx, ry+DY, rz, DM);
  }
  const [px,py,pz]=[5,-4,9];
  db(px-1,py,pz-1, px+1,py,pz+1, DM,"matte");
  ds(px,py+1,pz,DM,"matte");

  // fiery breath erupting from the jaws (emissive)
  const fx=19, fy=36, fz=0;
  v.sphere(fx, fy, fz, 1, FY, "emissive");
  v.sphere(fx+1, fy, fz, 1, FO, "emissive");
  v.line(fx, fy, fz, fx+6, fy+4, fz+1, FO, "emissive");   // upper tongue
  v.line(fx, fy, fz, fx+6, fy-4, fz-1, FR, "emissive");   // lower tongue
  v.line(fx, fy, fz, fx+6, fy, fz+2, FY, "emissive");     // side tongue
  v.line(fx, fy, fz, fx+6, fy, fz-2, FO, "emissive");     // side tongue
  b(fx, fy-1, fz-1, fx+2, fy+1, fz+1, FY, "emissive");    // core burst
  for(let i=0;i<8;i++){
    const X=fx+2+Math.floor(Math.random()*4); const Y=fy+Math.floor(Math.random()*4)-2; const Z=fz+Math.floor(Math.random()*2)-1;
    s(X,Y,Z, Math.random()<0.5?FO:FR, "emissive");
  }
}
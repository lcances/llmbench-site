function build(v) {
  const snow = "#ffffff";
  const stone = "#9a9a9a";
  const stoneDark = "#6b6b6b";
  const woodLight = "#e8d5b5";
  const timberDark = "#3b2314";
  const shingle = "#2a1e16";
  const roofSnow = "#f0f8ff";
  const pineGreen = "#2e5d34";
  const pineSnow = "#f2f7ff";
  const trunkCol = "#4a2e1a";
  const windowGlow = "#ffcc88";
  const doorGlow = "#ffaa55";
  const stepCol = "#b8966b";
  const firewood = "#8b5a2b";
  const smoke = "#d0d0d0";
  const icicle = "#e0f7ff";

  v.box(-30,0,-30,30,0,30,snow,"matte");
  v.box(-13,1,-11,13,2,11,stone,"matte");

  v.box(-2,1,12,2,1,13,stepCol,"matte");
  v.box(-2,2,11,2,2,12,stepCol,"matte");
  v.box(-2,3,10,2,3,11,stepCol,"matte");

  v.box(5,1,11,7,1,12,firewood,"matte");
  v.box(6,2,11,7,2,12,firewood,"matte");
  v.box(5,3,10,7,3,11,firewood,"matte");

  v.hollowBox(-10,4,-8,10,8,8,woodLight,"matte");
  v.hollowBox(-9,9,-7,9,13,7,woodLight,"matte");
  v.box(-9,4,-7,9,4,7,woodLight,"matte");
  v.box(-8,9,-6,8,9,6,woodLight,"matte");

  for(let y=4;y<=13;y++){
    v.set(-10,y,-8,timberDark,"matte");
    v.set(10,y,-8,timberDark,"matte");
    v.set(-10,y,8,timberDark,"matte");
    v.set(10,y,8,timberDark,"matte");
  }

  const frontWindows = [-7,-3,3];
  frontWindows.forEach(wx=>{
    for(let dx=0;dx<2;dx++) for(let dy=0;dy<2;dy++) v.clear(wx+dx,5+dy,8);
    for(let dy=0;dy<2;dy++) v.set(wx,5+dy,7,windowGlow,"emissive");
  });
  frontWindows.forEach(wx=>{
    for(let dx=0;dx<2;dx++) for(let dy=0;dy<2;dy++) v.clear(wx+dx,10+dy,7);
    for(let dy=0;dy<2;dy++) v.set(wx,10+dy,6,windowGlow,"emissive");
  });

  for(let x=-1;x<=1;x++) for(let y=4;y<=7;y++) v.clear(x,y,8);
  v.set(0,5,7,doorGlow,"emissive");
  v.set(0,6,7,doorGlow,"emissive");
  v.set(-2,6,7,doorGlow,"emissive");
  v.set(2,6,7,doorGlow,"emissive");

  v.box(-6,10,8,6,10,11,woodLight,"matte");
  for(let x=-6;x<=6;x++) for(let y=10;y<=12;y++) v.clear(x,y,7);
  for(let x=-6;x<=6;x+=3){ v.set(x,11,11,timberDark,"matte"); v.set(x,12,11,timberDark,"matte"); }
  v.box(-6,12,11,6,12,11,woodLight,"matte");

  for(let y=13;y<=20;y++){
    const t=y-13;
    const halfZ=Math.max(2,11-Math.round(t*1.2));
    v.box(-13,y,-halfZ,13,y,halfZ,shingle,"matte");
  }
  v.box(-13,21,-1,13,21,1,roofSnow,"matte");

  for(let x=-12;x<=12;x+=3){
    v.set(x,12,12,icicle,"matte");
    v.set(x,11,12,icicle,"matte");
    v.set(x,10,12,icicle,"matte");
    v.set(x,12,-12,icicle,"matte");
    v.set(x,11,-12,icicle,"matte");
    v.set(x,10,-12,icicle,"matte");
  }

  for(let y=14;y<=22;y++) v.box(5,y,-7,7,y,-5,stone,"matte");
  for(let i=0;i<8;i++){
    const y=23+i*2;
    const off=Math.round(Math.sin(i)*2);
    v.set(6+off,y,-6+Math.round(Math.cos(i)*1.5),smoke,"matte");
  }

  function pine(cx,cz){
    v.cylinder(cx,1,cz,1,8,trunkCol,"matte");
    v.sphere(cx,11,cz,3,pineGreen,"matte");
    v.sphere(cx,13,cz,2,pineGreen,"matte");
    v.sphere(cx,15,cz,1,pineGreen,"matte");
    v.set(cx,15,cz-1,pineSnow,"matte");
    v.set(cx,15,cz,pineSnow,"matte");
    v.set(cx,15,cz+1,pineSnow,"matte");
  }
  pine(-18,5);
  pine(18,5);
  pine(0,-18);
}
function build(v) {
  const TAU = Math.PI*2;
  const rand = () => Math.random();
  const n2 = (x,z) => Math.sin(x*0.37+z*0.71)*0.55 + Math.cos(x*0.19-z*0.53)*0.45;
  const pick = arr => arr[Math.floor(rand()*arr.length)];
  const clampi = (n,a,b)=>Math.max(a,Math.min(b,n));
  function set(x,y,z,color,mat){ ... }
  function box(...) { ... }
  function sphere(...) { ... }

  const tx=-5, tz=-2;
  function towerBaseArea(x,z){
    return x>=-10 && x<=0 && z>=-7 && z<=3;
  }
  function edgeRadius(x,z){ return 15 + n2(x*0.47,z*0.41)*1.3; }
  function insideIsland(x,z){ return Math.hypot(x,z)<=edgeRadius(x,z); }
  function groundH(x,z){
    if(towerBaseArea(x,z)) return 1;
    const r=Math.hypot(x,z);
    let h = r<=4?2 : r<=10?1 : 0;
    const n=n2(x,z);
    if(r<=4) h += (n>0.82?1:0);
    else if(r<=10) h += (n>0.88?1:0);
    else h += (n>0.74?1:0);
    return clampi(h,0,3);
  }
  function bottomDepth(x,z){
    const r=Math.hypot(x,z);
    let d=(1-Math.min(r,16)/16)*20 + n2(x*0.61,z*0.37)*3;
    return Math.max(1,Math.round(d));
  }
  function stoneCol(x,z){
    const r=rand();
    if(r<0.2) return "#8a8175";
    if(r<0.45) return "#7e7569";
    if(r<0.7) return "#756c61";
    if(r<0.9) return "#837a6e";
    return "#6d6459";
  }
  function soilCol(){
    return pick(["#8b6b4a","#826445","#7a5d40","#907254"]);
  }
  function grassCol(){
    return pick(["#5fbf46","#57b43d","#68c74f","#52a83a","#61bd48"]);
  }
  function rockCol(){
    return pick(["#7a7166","#6e675c","#655d53","#787064","#6a6257"]);
  }
  function deepCol(){
    return pick(["#5a534a","#554e45","#4f4940"]);
  }
  function cobbleCol(){
    return pick(["#9c9284","#8e8476","#a59a8a","#857b6e","#968c7e"]);
  }

  // terrain
  for (let x=-18;x<=18;x++){
    for(let z=-18;z<=18;z++){
      if(!insideIsland(x,z)) continue;
      const hy=groundH(x,z);
      const d=bottomDepth(x,z);
      for(let y=hy;y>=-d;y--){
        let c;
        if(y===hy) c=grassCol();
        else if(y>=hy-2) c=soilCol();
        else if(y<-12) c=deepCol();
        else c=rockCol();
        set(x,y,z,c,"matte");
      }
    }
  }
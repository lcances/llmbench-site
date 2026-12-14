function build(v) {
  const c = {
    snow: "#ffffff",
    snowShd: "#e5e7f0",
    timber: "#3a2816",
    timberMed: "#5c402e",
    shingle: "#2a1a12",
    cream: "#f5e6c8",
    stone: "#808088",
    stoneDk: "#5a5a66",
    wood: "#b8976b",
    glow: "#ffdd88",
    warm: "#ffcc66",
    pine: "#2d5a27",
    pineDk: "#1a3d18",
    smoke: "#a0a0a8",
    smokeL: "#d0d0d8",
    ice: "#c8d8f0"
  };
  
  // Snow-covered ground with subtle variation
  v.box(-60, 0, -40, 60, 0, 40, c.snow);
  for(let x=-55; x<=55; x+=2) {
    for(let z=-35; z<=35; z+=2) {
      const n = (x*7 + z*13) % 17;
      if(n > 12) v.set(x, 0, z, c.snowShd);
    }
  }
  
  // Stepped stone foundation
  const f = [
    {w:6, y:1, h:1}, {w:5, y:2, h:1}, {w:4, y:3, h:1}
  ];
  for(const step of f) {
    for(let y=step.y; y<step.y+step.h; y++) {
      for(let z=-4+step.w-step.w; z<=4-step.w; z++) {
        for(let x=-step.w; x<=step.w; x++) {
          if(z > -step.w && z < step.w) {
            v.set(x, y, z, (x+y+z)&1 ? c.stoneDk : c.stone);
          }
        }
      }
    }
  }
  
  // Ground floor walls (y=3 to y=7) with timber framing
  const gfloor = 3, gheight = 5;
  for(let y=gfloor; y<=gfloor+gheight; y++) {
    for(let z=-3; z<=3; z++) {
      for(let x=-4; x<=4; x++) {
        const frame = x===-4 || x===4 || z===-3 || z===3 || y===gfloor || (y===gfloor+gheight && z<-3 && z>3);
        if(frame) v.set(x, y, z, c.timber);
        else if(x>-4 && x<4 && z>-3 && z<3) v.set(x, y, z, c.cream);
      }
    }
  }
  
  // Front windows with glowing glass
  for(let side of [-2, 2]) {
    for(let y=4; y<7; y++) {
      for(let z=-2; z<0; z++) {
        v.set(side, y, z, c.glow, "glass");
      }
    }
  }
  
  // Doorway with warm glow inside
  const doorX = 0;
  for(let y=3; y<6; y++) {
    v.clear(doorX, y, 3);
    v.set(doorX, y, 0, c.warm, "emissive");
    v.set(doorX-1, y, 0, c.warm, "emissive");
    v.set(doorX+1, y, 0, c.warm, "emissive");
  }
  // Door frame
  for(let z=-3; z<=3; z++) v.set(doorX, 2, z, c.timber);
  for(let y=2; y<=3; y++) v.set(doorX-1, y, 3, c.timber);
  for(let y=2; y<=3; y++) v.set(doorX+1, y, 3, c.timber);
  
  // Wooden steps
  v.set(-1, 2, 4, c.wood);
  v.set(0, 2, 4, c.wood);
  v.set(1, 2, 4, c.wood);
  v.set(-1, 1, 4, c.wood);
  v.set(0, 1, 4, c.wood);
  v.set(1, 1, 4, c.wood);
  v.set(-1, 0, 4, c.wood);
  v.set(0, 0, 4, c.wood);
  v.set(1, 0, 4, c.wood);
  
  // Second floor (y=8 to y=12)
  const sfloor = 8, sheight = 5;
  for(let y=sfloor; y<=sfloor+sheight; y++) {
    for(let z=-2; z<=2; z++) {
      for(let x=-4; x<=4; x++) {
        const frame = x===-4 || x===4 || z===-2 || z===2 || y===sfloor || y===sfloor+sheight;
        if(frame) v.set(x, y, z, c.timber);
        else if(x>-4 && x<4 && z>-2 && z<2) v.set(x, y, z, c.cream);
      }
    }
  }
  
  // Upper floor glow in windows
  for(let side of [-2, 2]) {
    for(let y=10; y<12; y++) {
      for(let z=-2; z<0; z++) {
        v.set(side, y, z, c.glow, "glass");
      }
    }
  }
  
  // Front balcony floor at y=sfloor-1
  const balY = sfloor - 1;
  for(let x=-3; x<=3; x++) {
    for(let z=0; z<=1; z++) {
      v.set(x, balY, 3 + z, c.wood);
    }
  }
  // Balcony railing
  for(let x=-3; x<=3; x++) {
    v.set(x, balY+1, 4, c.timber);
    if(x%2===0) {
      for(let y=balY+1; y<=balY+2; y++) v.set(x, y, 3, c.timber);
    }
  }
  
  // Steep A-frame roof with eaves
  const roofBase = sfloor + sheight, roofHt = 8;
  for(let y=roofBase; y<roofBase+roofHt; y++) {
    const dist = y - roofBase;
    const over = 2;
    let left = -4 - over + Math.floor(dist*0.6), right = 4 + over - Math.floor(dist*0.6);
    if(left === right) left--;
    for(let x=left; x<=right; x++) {
      if(y < roofBase + roofHt - 1) {
        v.set(x, y, -4, c.shingle); // Side fill
      }
      v.set(x, y, -3, c.shingle);
      if(x===left || x===right) v.set(x, y, -4, c.shingle);
    }
  }
  // Roof peak
  v.set(0, roofBase+roofHt, -3, c.shingle);
  
  // Snow on roof
  for(let y=roofBase+2; y<roofBase+roofHt; y++) {
    const dist = y - roofBase;
    const over = 2;
    let left = -4 - over + Math.floor(dist*0.6), right = 4 + over - Math.floor(dist*0.6);
    if(left === right) left--;
    for(let x=left; x<=right; x++) {
      v.set(x, y, -3, c.snow);
    }
  }
  v.set(0, roofBase+roofHt, -3, c.snow);
  
  // Icicles from front eaves
  for(let x=-7; x<=7; x+=2) {
    const len = 1 + (x%4);
    for(let y=1; y<=len; y++) {
      v.set(x, roofBase-1-y, 3, c.ice);
    }
  }
  
  // Chimney on left-back side
  for(let y=roofBase-2; y<=roofBase+6; y++) {
    if(y < 15) {
      for(let z=-7; z>=-5; z--) {
        for(let x=-5; x<=-3; x++) {
          v.set(x, y, z, (x+y+z)&1 ? c.stoneDk : c.stone);
          if(y === roofBase-2 && z > -6) v.set(x, y, z, c.shingle);
        }
      }
    }
  }
  
  // Smoke trail
  for(let y=roofBase+7; y<roofBase+22; y++) {
    const w = 1 + Math.floor((y - roofBase - 7) / 4);
    const dx = Math.sin(y/2);
    for(let i=-w; i<=w; i++) {
      const cx = -4 + i + dx;
      const cx2 = Math.round(cx);
      if(cx2 >= -8 && cx2 <= 5) {
        v.set(cx2, y, -4, y % 4 > 1 ? c.smokeL : c.smoke);
        if(i===0) v.set(cx2, y, -3, c.smoke);
      }
    }
  }
  
  // === PINE TREES ===
  // Tree function
  const makeTree = (tx, tz) => {
    // Trunk
    for(let y=1; y<=4; y++) v.set(tx, y, tz, c.timber);
    
    // Branches in tiers
    const tiers = [[5,8,4], [9,11,3], [12,14,2]];
    for(const [y1, y2, r] of tiers) {
      for(let y=y1; y<=y2; y++) {
        for(let az=-45; az<=400; az+=15) {
          const a = az * Math.PI / 180;
          const sx = Math.round(tx + r * Math.cos(a) - 0.5);
          const sz = Math.round(tz + r * Math.sin(a) - 0.5);
          if(y > y1-1) {
            v.set(sx, y, sz, y >= y1+r/2 ? c.pine : c.pineDk);
            if(Math.random() < 0.12) v.set(sx, y, sz, c.snow);
          }
        }
      }
    }
  };
  
  makeTree(-13, -10);
  makeTree(14, -12);
  makeTree(-16, 10);
  makeTree(15, 8);
  makeTree(0, -25);
  
  // Firewood stack
  for(let y=1; y<=3; y++) {
    for(let z=5; z<=6; z++) {
      v.set(8, y, z, (y+z)%2 === 0 ? c.timber : c.timberMed);
      v.set(9, y, z, (y+z)%2 === 0 ? c.timber : c.timberMed);
    }
  }
  
  // Entrance lanterns
  for(let side of [-1, 1]) {
    const lx = 7 * side;
    for(let y=1; y<=4; y++) v.set(lx, y, 1, c.timber);
    v.set(lx, 0, 1, c.timber);
    v.set(lx, 5, 0, c.timberMed);
    v.set(lx, 5, 1, c.timberMed);
    v.set(lx, 5, 2, c.timberMed);
    for(let y=2; y<=4; y++) v.set(lx, y, 2, c.warm, "emissive");
  }
  
  // Back facade windows
  for(let side of [-2, 2]) {
    for(let y=4; y<7; y++) v.set(side, y, -3, c.glow, "glass");
    for(let y=10; y<12; y++) v.set(side, y, -2, c.glow, "glass");
  }
  
  // Side wall dormer on left
  for(let y=10; y<=14; y++) {
    if(y === 12) {
      v.set(-4, y, -2, c.glow, "glass");
      v.set(-4, y, 0, c.glow, "glass");
    } else {
      v.set(-4, y, -2, c.timber);
      v.set(-4, y, 0, c.timber);
    }
  }
  
  // Snow drifts around base
  for(let x=-7; x<=7; x++) {
    for(let z=-8; z<=8; z++) {
      const dx = Math.abs(x - 7) - 2;
      const dz = Math.abs(z - 6) - 1;
      if(dx >= 0 && dx <= 2 && dz >= 0 && dz <= 1) {
        if((x+z)%3 !== 0) v.set(x, 1, z, c.snowShd);
      }
      // Front steps area
      if(Math.abs(x) <= 2 && z > 3 && z <= 5) {
        if(Math.random() < 0.4) v.set(x, 0, z, c.snow);
      }
    }
  }
}
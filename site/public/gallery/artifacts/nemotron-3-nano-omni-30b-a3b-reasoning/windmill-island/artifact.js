function build(v) {
  // Island top grass
  v.box(-15,0,-15,15,5,15,"#88c058","matte");
  // Rocky underside
  v.box(-15,-20,-15,15,-1,15,"#8b7355","matte");
  // Waterfall
  for (let y = -5; y <= 0; y++) {
    v.set(15, y, 15, "#00bfff", "glass");
  }
  v.set(15, 0, 15, "#ffffff", "emissive");
  // Vines
  for (let y = -10; y <= 0; y++) {
    v.set(15, y, 0, "#4caf50", "matte");
  }
  // Tree
  for (let yy = 0; yy <= 5; yy++) {
    v.set(-18, yy, 20, "#a0522d", "matte");
  }
  for (let dx = -3; dx <= 3; dx++) {
    for (let dy = 0; dy <= 3; dy++) {
      for (let dz = -3; dz <= 3; dz++) {
        if (dx*dx + dy*dy + dz*dz <= 9) {
          v.set(-18, 5+dy, 20+dz, "#4caf50", "matte");
        }
      }
    }
  }
  // Windmill tower
  for (let y = 0; y <= 12; y++) {
    for (let x = -4; x <= 4; x++) {
      for (let z = -4; z <= 4; z++) {
        v.set(x, y, z, "#8b7355", "matte");
      }
    }
  }
  // Conical roof
  for (let level = 0; level <= 3; level++) {
    let r = 4 - level;
    let y = 12 + level;
    let size = 2*r + 1;
    let x0 = -r;
    let z0 = -r;
    v.box(x0, y, z0, x0+size-1, y, z0+size-1, "#8b7355", "matte");
  }
  // Emissive doorway
  v.set(0, 0, 0, "#ffcc66", "emissive");
  // Door frame
  for (let y = 0; y <= 1; y++) {
    for (let x = -3; x <= 3; x++) {
      for (let z = -2; z <= 2; z++) {
        v.set(x, y, z, "#a0522d", "matte");
      }
    }
  }
  // Path to door
  for (let z = 0; z <= 15; z++) {
    v.set(0, 0, z, "#777777", "matte");
  }
  // Hub and sails
  v.set(0,12,0,"#a0522d","matte");
  for (let t = 0; t <= 8; t++) {
    let x = Math.round(t * Math.cos(Math.PI/4));
    let z = Math.round(t * Math.sin(Math.PI/4));
    v.set(x,12,z,"#a0522d","matte");
  }
  for (let t = 0; t <= 8; t++) {
    let x = Math.round(-t * Math.cos(Math.PI/4));
    let z = Math.round(t * Math.sin(Math.PI/4));
    v.set(x,12,z,"#a0522d","matte");
  }
  for (let t = 0; t <= 8; t++) {
    let x = Math.round(t * Math.cos(Math.PI/4));
    let z = Math.round(-t * Math.sin(Math.PI/4));
    v.set(x,12,z,"#a0522d","matte");
  }
  for (let t = 0; t <= 8; t++) {
    let x = Math.round(-t * Math.cos(Math.PI/4));
    let z = Math.round(-t * Math.sin(Math.PI/4));
    v.set(x,12,z,"#a0522d","matte");
  }
  // Edge rocks
  v.set(-15,0,15,"#8b7355","matte");
  v.set(-15,0,-15,"#8b7355","matte");
  v.set(15,0,15,"#8b7355","matte");
  v.set(15,0,-15,"#8b7355","matte");
}
function build(v) {
  const size = 1 + 64 - 2; // track width, 64 in y, 2 bounds
  const box = [];
  for (let x = -size; x <= size; x++) {
    for (let z = -64; z <= 64; z++) {
      for (let y = -32; y <= 128; y++) {
        let voxel = { x, y, z, color: "#cc3322", mat: "matte" };
        // Coil track rails (metal)
        if (x === 0 && z === 0) {
          voxel = place(v, { x, y, z }, "matte", "#f5e6c8");
          if (color === "#f5e6c8") voxel.color = "0x5c7d2d";
        }
        // Rail segment
        if (x !== 0) voxel = v.coerce(x, 1);
        voxel.box(x, y, z, 1, y, z + size, "#f5e6c8", "metal");
      }
      // Track center line
      voxel.line(x - size, y, z), voxel.clear(x, y, 0);
      // Cowcatcher & boiler
      if (x + 5 >= -size && x + 5 <= size && y <= 0) voxel = v(0, y, -64); // front cowcatcher
      if (x <= 5 && x + size > -size) voxel = v(5, y, -64); // boiler base
      if (y > -32 && y <= 32) voxel = v(5, y, 0); // front steel pipe
      // Smokestack
      if (y + 10 >= -32 && y + 10 <= 32) {
        const height = 18 + Math.random() * 15;
        const top = 0, bottom = height - 1;
        let layer = 0;
        const box = this.hasPlate(y + 0, 5, -size + 1, 2, top, bottom, "#cc3322");
        box = this.hasPlate(x - size + 10, y + 10, -size - 10, 1, [...(box)], "#f5e6c8", "metal");
      }
      // Cab end & tender
      // Cab: vertical glass/clear rail from y=-10 to y=0
      const cabY = Math.max(-32, Math.min(0, y + 10) + 10);
      let cabBox = this.hasPlate(x, cabY - 5, 0, cabX, cabY, 2, "glass");
      // Tender: stacked coal bags along track
      for (let z = -32; z <= 32; z++) {
        if (z === -6 && z === -10) { // approximate
          voxel = this.hasCoal(z, cabY, x);
        }
      }
    }
  }
  return v;
}
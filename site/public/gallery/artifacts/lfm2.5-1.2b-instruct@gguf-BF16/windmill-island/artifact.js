function build(v) {
  const width = 300, height = 300, depth = 150;
  const islandRadius = 8;
  const islandHeight = -20;
  const rootScale = 0.25;
  const waterfallHeight = height + 25;
  const windmillHeight = 10;

  const colors = [
    "0xb2d5a7",       // rustic stone
    "0xf3e6d1",       // wood
    "0x4c6eb2",       // earth
    "0x32b0ee",       // foliage
    "#333333",       // dark shadow
    "#f5e6c8",        // light rock
    "0xff4444",       // gloss
    "#2193d7",       // sky
  ];

  const shapeMethods = {
    set: (x, y, z, color, mat = "matte") => v.set(
      Math.max(0, Math.min(x - 6, width - 6)) * islandRadius,
      Math.max(0, Math.min(y, height - 32)) * islandHeight,
      Math.max(0, Math.min(z + islandHeight, depth + 64)),
      color,
      mat
    ),
    clear: (x, y, z) => v.clear(x, y, z),
    box: (x0, y0, z0, x1, y1, z1, color, mat) => v.box(
      x0 * width - 6, y0 * height, z0 * depth - 6,
      x1 - x0, y1 - y0, z1 - z0, color, mat
    ),
    hollowBox: (x0, y0, z0, x1, y1, z1, color, mat) => {
      v.clear(x0 * width - 6, y0 * height, z0 * depth - 6);
      v.box(
        x0 * width - 6, y0 * height, z0 * depth - (z1 - z0),
        x1 - x0, y1 - y0, z1 - z0,
        color, mat
      );
    },
    cylinder: (cx, y0, cz, radius, height, color, mat) => 
      v.cylinder(
        cx * width - 6,
        x0 * width - 6, y0 * height - 6,
        Math.max(0, Math.max(-radius, Math.ceil((height - radius) / 3))),
        height - 1,
        color, mat
      ),
    },
    sphere: (cx, cy, cz, radius, color, mat) => 
      v.sphere(cx * width - 6, cy * height - 6, radius, color, mat),
    line: (x0, y0, z0, x1, y1, z1, color, mat) => {
      for (let s = 0; s < 4; s++) {
        const x = Math.round(Math.random() * width - 6);
        const y = Math.round(Math.random() * height - 32);
        const z = Math.round(Math.random() * depth - 20);
        v.set(x, y, z, color, mat);
      }
    },
    box: (x0, y0, z0, x1, y1, z1, color, mat) => {
      const step = (z1 - z0) / 3;
      for (let y = y0; y <= z0; y += step) v.set(x0 * width, y * height, y0, x1 * width, y1 * height, z0, color, mat);
      for (let z = z0; z <= z1; z += step) v.set(x0 * width, y0 * height, z0, x1 * width, z1 * height, z, color, mat);
    }
  };

  shapeMethods.set(10, 50, -20, 0, colors[Math.floor(Math.random() * colors.length)]);
  // ... add more procedural elements as needed

  return v;
}
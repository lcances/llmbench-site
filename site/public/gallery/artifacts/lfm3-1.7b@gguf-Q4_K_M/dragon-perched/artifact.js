function build(v) {
  const MIN_X = -64;
  const MAX_X = 64;
  const MIN_Z = -64;
  const MAX_Z = 64;
  const MIN_Y = -32;
  const MAX_Y = 128;

  v.set = function(x, y, z, color, mat) {
    if (x < MIN_X || x > MAX_X || z < MIN_Z || z > MAX_Z || y < MIN_Y || y > MAX_Y) return;
    const matStr = mat ? `mat${mat}` : 'matte';
    v.set(x, y, z, color, matStr);
  };

  v.clear = function(x, y, z) {
    if (x < MIN_X || x > MAX_X || z < MIN_Z || z > MAX_Z || y < MIN_Y || y > MAX_Y) return;
    v.set(x, y, z, null, 'none');
  };

  v.box = function(x0, y0, z0, x1, y1, z1, color, mat) {
    const minX = Math.min(x0, x1);
    const maxX = Math.max(x0, x1);
    const minY = Math.min(y0, y1);
    const maxY = Math.max(y0, y1);
    const minZ = Math.min(z0, z1);
    const maxZ = Math.max(z0, z1);
    for (let x = minX; x <= maxX; x++) {
      for (let y = minY; y <= maxY; y++) {
        for (let z = minZ; z <= maxZ; z++) {
          v.set(x, y, z, color, mat || 'matte');
        }
      }
    }
  };

  v.hollowBox = function(x0, y0, z0, x1, y1, z1, color, mat) {
    const minX = Math.min(x0, x1);
    const maxX = Math.max(x0, x1);
    const minY = Math.min(y0, y1);
    const maxY = Math.max(y0, y1);
    const minZ = Math.min(z0, z1);
    const maxZ = Math.max(z0, z1);
    v.box(x0, y0, z0, x1, y1, z1, color, mat);
    for (let x = minX + 1; x <= maxX - 1; x++) {
      for (let y = minY + 1; y <= maxY - 1; y++) {
        for (let z = minZ + 1; z <= maxZ - 1; z++) {
          v.clear(x, y, z);
        }
      }
    }
  };

  v.cylinder = function(cx, y0, cz, radius, height, color, mat) {
    const startY = y0;
    const endY = y0 + height;
    for (let x = cx - radius; x <= cx + radius; x++) {
      for (let z = cz - radius; z <= cz + radius; z++) {
        for (let y = startY; y < endY; y++) {
          const dx = Math.sqrt((x - cx) ** 2 + (z - cz) ** 2);
          if (dx <= radius) {
            v.set(x, y, z, color, mat || 'matte');
          }
        }
      }
    }
  };

  v.sphere = function(cx, cy, cz, radius, color, mat) {
    for (let x = cx - radius; x <= cx + radius; x++) {
      for (let y = cy - radius; y <= cy + radius; y++) {
        for (let z = cz - radius; z <= cz + radius; z++) {
          const dx = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2);
          if (dx <= radius) {
            v.set(x, y, z, color, mat || 'matte');
          }
        }
      }
    }
  };

  v.line = function(x0, y0, z0, x1, y1, z1, color, mat) {
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const dz = Math.abs(z1 - z0);
    let step = 1;
    if (dx > 1 || dy > 1 || dz > 1) {
      step = Math.ceil(Math.max(dx, dy, dz) / 2);
    }
    for (let t = 0; t <= 1; t += 1 / step) {
      const x = x0 + dx * t;
      const y = y0 + dy * t;
      const z = z0 + dz * t;
      const ix = Math.round(x);
      const iy = Math.round(y);
      const iz = Math.round(z);
      if (ix >= MIN_X && ix <= MAX_X && iy >= MIN_Y && iy <= MAX_Y && iz >= MIN_Z && iz <= MAX_Z) {
        v.set(ix, iy, iz, color, mat || 'matte');
      }
    }
  };

  // Turret: stone sphere
  v.sphere(0, 5, 0, 4, '#cc3322', 'matte');

  // Broken crenellations (outer ring of turret)
  for (let x = -4; x <= 4; x++) {
    for (let y = 3; y <= 7; y++) {
      for (let z = -4; z <= 4; z++) {
        const dx = Math.sqrt((x-0)**2 + (y-5)**2 + (z-0)**2);
        if (dx >= 3 && dx <= 4) {
          v.set(x, y, z, '#f5e6c8', 'matte');
        }
      }
    }
  }

  // Arched doorway / shattered wall: hollow box
  v.hollowBox(-1, 4, -2, 1, 2, 7, '#cc3322', 'matte');

  // Scattered rubble at ground level (y=0)
  for (let i = 0; i < 10; i++) {
    const x = Math.floor(Math.random() * 13) - 3;
    const z = Math.floor(Math.random() * 7) - 2;
    v.set(x, 0, z, '#cc3322', 'matte');
  }

  // Green vines: lines from base up
  for (let i = 0; i < 5; i++) {
    v.line(i*3, 0, 0, i*3+1, 1, 0, '#55a34b', 'matte');
  }

  // Dragon body: box torso and chest
  v.box(0, 13, 4, 3, 16, 6, '#f5e6c8', 'matte');

  // Spine ridges (vertical lines on sides)
  for (let i = -1; i <= 1; i++) {
    v.line(-2, i*10+5, 0, -2, i*10+5, 0, '#cc3322', 'metal');
  }

  // Tail: cylinder
  v.cylinder(0, 12, 0, 1, 10, '#cc3322', 'metal');

  // Wings (hollow boxes)
  v.hollowBox(-5, 14, -1, 5, 16, 0, '#f5e6c8', 'metal');
  v.hollowBox(5, 14, -1, 5, 16, 0, '#f5e6c8', 'metal');

  // Horned head: sphere
  v.sphere(0, 12, 2, 2, '#cc3322', 'emissive');

  // Eyes (two emissive points)
  for (let i = 0; i < 2; i++) {
    const ex = Math.cos(i * Math.PI * 2 + 1) * 1;
    const ey = 12 + 0.5;
    const ez = 2 + 0.5;
    v.set(ex, ey, ez, '#ff0000', 'emissive');
  }

  // Fiery breath: cylinder
  v.cylinder(0, 13, 1, 2, 5, '#ff6600', 'emissive');
}
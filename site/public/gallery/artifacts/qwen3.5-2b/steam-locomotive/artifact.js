function build(v) {
  // Clear empty space
  v.clear(0, 0, 0);
  
  // Build railway bed with gravel ballast
  for (let y = 0; y <= 64; y++) {
    for (let x = 0; x <= 128; x += 2) {
      for (let z = 0; z <= 128; z += 2) {
        // Ballast blocks with alternating gray
        if (x <= 64 && z <= 64) {
          v.set(x, -y, z, '#c0c0c0', 1)
        } else {
          v.set(x, -y, z, '#8b8b8b', 1)
        }
      }
    }
  }
  
  // Wooden sleepers (circular for sleeper ties)
  for (let y = 0; y <= 32; y++) {
    const tie = Math.random() * 2; // Tie between wheel axle
    if (y % 2 === 0) {
      const x1 = -y * 2 + tie;
      const z1 = -y * 2 + tie + 1;
      const x2 = y * 2 - tie;
      const z2 = y * 2 - tie;
      const tieColor = '#a04d40';
      for (let t = x1; t <= x2; t += 0.5) {
        for (let z = z1; z <= z2; z += 0.5) {
          v.set(t, y, z, tieColor);
        }
      }
    }
  }
  
  // Twin parallel Rails
  const railColor = '#b87333'; // Dark grey
  const railY = 61;
  const railZ = -63;
  
  for (let i = 0; i <= 20; i++) {
    const xPos = i * 0.5;
    const zPos = 1;
    const y = railY;
    
    v.set(railZ + 63, railY + 1, xPos, '#b87333')
    v.set(railZ + 62, railY + 1, xPos, '#b87333')
  }
  
  // Boiler with brass band
  const baseColor = '#1a130c';
  const brassColor = '#e8caba';
  
  // Boiler cylindrical
  for (let i = 0; i < 32; i++) {
    const py = -5 - i * 1.2;
    const px = -i * 0.5;
    const cz = 2;
    for (let j = 0; j < 8; j++) {
      for (let k = 0; k < 3; k++) {
        const ox = (j * 1.5 * k) - px;
        const oy = py;
        const oz = 2 - (j + 1.5) * k;
        v.set(ox, oy, oz, '#1a1e1a', 2);
      }
    }
  }
  
  // Brass fittings on boiler
  for (let bx = -10; bx <= 10; bx++) {
    v.set(bx - 5, -4, 0, '#e8caba', 3);
    v.set(bx + 5, -4, 0, '#e8caba', 4);
  }
  
  // Smokestack
  const stackHeight = 32;
  const stackRadius = 14;
  
  v.set(-32, stackHeight - 1, 0, '#1a1e1a', 5);
  
  // Flat roof for smokestack
  for (let y = 0; y <= stackRadius + 2; y++) {
    v.set(-32, y, 0, '#1a1e1a', 6);
    v.set(-32, y, 0, '#4a4030', 6);
    const colorTop = y < 16 ? '#6d3f2a' : '#1a130c';
    v.set(-32, y, 0, colorTop, 7);
  }
  
  // Steam plume (billowing smoke)
  v.clear(0, 0, 0);
  
  const smokeColor = '#e8e8e8';
  for (let y = stackHeight - 1; y >= 0; y--) {
    for (let x = -stackRadius; x <= stackRadius; x += 4) {
      const z = (x < 0) ? 0 : x;
      const density = 0.05;
      for (let s = 0; s < density; s++) {
        let sx = x * 0.25 + Math.random() * 1.5;
        let s = 0.05;
        const sz = z;
        
        while (s * 2 * s * 2 < density) {
          sx = x * 0.25 + Math.random() * 2;
          s *= 0.3;
        
        } else {
          for (let sz = z; sz <= 0; sz -= 0.5) {
            for (let hx = sx; hx <= x; hx += 0.5) {
              for (let hx2 = hx; hx2 <= x + 2; hx2 += 0.5) {
                const hz = sz <= 0 ? 0 : sz;
                const h = hx - hx2;
                const hz = hx2 <= 1 ? 0 : hz;
                
                v.set(hz, hx, hz, '#e8e6d0', 8);
              }
            }
          }
        }
      }
    }
  }
  
  // Driving wheels - Spoked iron rims
  for (let i = 0; i < 4; i++) {
    const wheelZ = -i * 2 - 33;
    const wheelHeight = 18;
    
    for (let j = 0; j < 3; j++) {
      const wx = j / 2;
      const wy = wH - 1;
      const wy = j * 0.5 + wheelHeight * 1.5;
      
      for (let zy = 0; zy <= wheelHeight; zy += 2) {
        for (let zk = wx * 2 - 0.5; zk < wx * 2 + 0.5; zk += 0.5) {
          v.set(zk, wy, zy - 8 * zy, '#8b3322', 9);
        }
      }
    }
  }
  
  // Red driving wheels in shadow
  v.set(-33, wheelHeight - 1, -33, '#330000', 5)
  v.set(33, wheelHeight - 1, 33, '#330000', 6)
}
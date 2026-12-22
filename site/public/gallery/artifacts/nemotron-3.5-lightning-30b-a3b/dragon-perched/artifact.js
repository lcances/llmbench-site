function build(v) {
  // ========== COLOR PALETTE ==========
  const STONE         = "#7A7A7A";   // mossy gray stone
  const MOSS          = "#3D9970";   // creeping vine green
  const DRAGON_SCales  = "#A0522D";  // scaled brown body
  const DRAGON_UNDER = "#F5E6C8";    // creamy underbelly
  const WING_MEMB    = "#FF6347";    // bat-wing membrane
  const WING_RIB     = "#FF4500";    // rib accent
  const EYE_GLOW     = "#FFD700";    // emissive gold eyes
  const FLAME_ORANGE = "#FF4500";    // fiery breath
  const FLAME_GOLD   = "#FFD700";    // flame highlight
  
  // ========== UTILITY HELPERS ==========
  const set = (x, y, z, color, mat = "matte") => v.set(x, y, z, color, mat);
  const box = (x0, y0, z0, x1, y1, z1, color, mat = "matte") =>
    v.box(x0, y0, z0, x1, y1, z1, color, mat);
  const hbox = (x0, y0, z0, x1, y1, z1, color, mat = "matte") =>
    v.hollowBox(x0, y0, z0, x1, y1, z1, color, mat);
  const cyl = (cx, y0, cz, radius, height, color, mat = "matte") =>
    v.cylinder(cx, y0, cz, radius, height, color, mat);
  const sphere = (cx, cy, cz, radius, color, mat = "matte") =>
    v.sphere(cx, cy, cz, radius, color, mat);
  const line = (x0, y0, z0, x1, y1, z1, color, mat = "matte") =>
    v.line(x0, y0, z0, x1, y1, z1, color, mat);
  
  // ========== 1. MOSSY GRAY STONE TOWER ==========
  // Main tower shaft: 13‑voxel diameter, 22 high, centered at origin
  cyl(0, 1, 0, 6, 22, STONE, "matte");
  
  // Tower top platform & broken crenellations
  // Upper 3 voxels: recessed platform with gaps
  for (let dx = -6; dx <= 6; dx++) {
    for (let dz = -6; dz <= 6; dz++) {
      if (Math.abs(dx) === 6 || Math.abs(dz) === 6) continue; // keep corners open
      if (Math.abs(dx) < 3 && Math.abs(dz) < 3) continue; // center area
      // Only place voxels forming octagonal parapet walk
      if (Math.max(Math.abs(dx), Math.abs(dz)) === 5) {
        // Alternate voxels to create crenel gaps (every other position)
        if ((dx + dz) % 2 === 0) set(dx, 23, dz, STONE, "matte");
      } else if (Math.max(Math.abs(dx), Math.abs(dz)) === 4) {
        set(dx, 23, dz, STONE, "matte");
      }
    }
  }
  // Carve crenel gaps (remove alternating voxels to make merlons/crenels)
  for (let dz = -5; dz <= 5; dz += 2) {
    for (let dx = -5; dx <= 5; dx += 2) {
      // Remove voxels at y=23 to create crenel openings facing front (+z)
      set(dx, 23, dz, "#000000"); // clear by setting to void-adjacent
    }
  }
  // Actually, let's use clear for gaps
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI / 4) + Math.PI / 8;
    const gx = Math.round(5 * Math.cos(angle));
    const gz = Math.round(5 * Math.sin(angle));
    // Carve opening in parapet at y=23
    for (let y = 22; y <= 23; y++) set(gx, y, gz, "#000000");
  }
  
  // Arched doorway on front face (+z direction), centered, 3 wide × 5 tall
  // Header: arch over 3 voxels wide at y=7..11, base 3 wide at y=2..4
  for (let dy = 0; dy < 5; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      // Simple segmental arch approximation
      const relY = dy - 2; // 0 to 4
      const halfWidth = Math.max(0, 1 - Math.abs(relY - 2) / 2); // arch narrowing
      const cx = Math.round(halfWidth);
      if (Math.abs(dx) <= cx) {
        // Doorway at x=dx, y=2+dy, z=-7 (front face of tower, inside out)
        // Actually front face is at z ≈ 6, doorway opens toward +z
        set(dx, 2 + dy, -7, STONE, "matte"); // doorway recess
      }
    }
  }
  // Clear the arch volume to make it an actual opening
  for (let dy = 2; dy <= 6; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      // Arch: wider at bottom, narrower at top
      const relY = dy - 2;
      const width = 2 - Math.floor(Math.abs(relY - 2) * 0.6);
      for (let x = -width; x <= width; x++) {
        hbox(x, dx, -7, x, dx, -3, "#000000"); // clear voxels for arch
      }
    }
  }
  // Simpler approach: just clear a nice arched hole
  for (let y = 2; y <= 6; y++) {
    for (let x = -2; x <= 2; x++) {
      set(x, y, -7, "#000000"); // carve arch opening through tower
    }
  }
  // Doorstep/ledge inside the doorway
  for (let x = -1; x <= 1; x++) set(x, 2, -8, DRAGON_UNDER, "matte");
  
  // Ruined rubble at tower base — scattered gray stones around footprint
  for (let i = 0; i < 45; i++) {
    const bx = Math.round((Math.random() - 0.5) * 20);
    const bz = Math.round((Math.random() - 0.5) * 20);
    const by = Math.max(0, Math.round(Math.random() * 4)); // sits on ground
    set(bx, by, bz, RUBBLE, "matte");
  }
  
  // Creeping green vines on lower tower sections
  // Vines cling to north-east face (x > 0, z > 0 region)
  for (let climbY = 1; climbY <= 15; climbY++) {
    const cx = Math.round(4 * Math.sin(climbY * 0.4));
    const cz = Math.round(4 * Math.cos(climbY * 0.4));
    // Vine stem
    set(cx, climbY, cz, MOSS, "matte");
    // Leaf clusters every 3 voxels
    if (climbY % 3 === 0) {
      for (let dl = -1; dl <= 1; dl++) {
        for (let dcz = -1; dcz <= 1; dcz++) {
          set(cx + dl, climbY, cz + dcz, MOSS, "matte");
        }
      }
    }
  }
  
  // ========== 2. PERCHED DRAGON BODY ==========
  // Dragon sits on tower top (y ≈ 23–25 level), facing +z forward
  // Body segments: series of boxes forming armored torso
  
  // Hindquarters / rump (sitting on tower top at y=24)
  box(-3, 24, -4,  3, 28,  2, DRAGON_SCales, "matte"); // main body block
  
  // armored chest/front torso — slightly raised, extending forward
  box(-2, 26, -8,  2, 32, -5, DRAGON_SCales, "matte");
  
  // armored back plates / spinal ridges — raised line along spine (z-negative side)
  for (let i = 0; i < 9; i++) {
    const sy = 25 + i;
    const sx = -3 + i; // slightly splayed
    const sz = -6 + i;
    // Small raised plate
    set(sx, sy, sz, DRAGON_UNDER, "matte");
    // Ridge accent
    set(sx + 1, sy, sz, "#8B4513", "matte"); // darker ridge
  }
  
  // Dragon thighs / hind legs gripping tower ramparts
  // Left hind leg (claw gripping tower top edge)
  for (let ly = 24; ly <= 28; ly++) {
    set(-4, ly, -4, DRAGON_SCales, "matte"); // leg segment
    set(-3, ly, -4, "#8B4513", "matte"); // scale accent
  }
  // Right hind leg
  for (let ly = 24; ly <= 28; ly++) {
    set(4, ly, -4, DRAGON_SCales, "matte");
    set(3, ly, -4, "#8B4513", "matte");
  }
  
  // Foreleg / front limb gripping ramparts
  for (let fy = 26; fy <= 30; fy++) {
    set(-2, fy, -9, DRAGON_SCales, "matte");
    set(-1, fy, -9, "#8B4513", "matte");
  }
  set(-2, 31, -9, "#A0522D", "matte"); // front claw
  set(-1, 31, -9, "#8B4513", "matte");
  
  // Opposite front claw
  set(2, 31, -9, "#A0522D", "matte");
  set(1, 31, -9, "#8B4513", "matte");
  
  // ========== 3. DRAGON TAIL COILED AROUND TOWER ==========
  // Tail starts at rear of dragon body (around y=26, z=-5) and coils around tower
  // Coil pattern: wrapping around tower xz-plane
  for (let coil = 0; coil < 12; coil++) {
    const cy = 27 + coil; // tail rises then curls
    const cx = Math.round(-3 * Math.sin(coil * 0.5));
    const cz = Math.round(-5 * Math.cos(coil * 0.5));
    // Tail segment
    set(cx, cy, cz, DRAGON_SCales, "matte");
    // Tail ridge
    set(cx + (coil % 2), cy, cz + (coil % 2) * 0.5, "#8B4513", "matte");
  }
  // Tail tip curling under / around tower front
  for (let ti = 0; ti < 5; ti++) {
    const ty = 34 - ti;
    const tx = Math.round(-2 + ti * 0.8);
    const tz = Math.round(-8 + ti * 0.6);
    set(tx, ty, tz, DRAGON_SCales, "matte");
  }
  
  // ========== 4. NECK, HORNED HEAD & EYES ==========
  // Arched neck connecting body to head — series of escalating segments
  for (let n = 0; n < 5; n++) {
    const ny = 28 + n;
    const nx = -3 + n * 1.5; // neck arches toward +z
    const nz = -9 + n * 2;
    const nsize = 2 - n; // neck narrows toward head
    if (n < 3) {
      box(nx - nsize, ny - 1, nz - nsize, nx + nsize, ny + 1, nz + nsize, DRAGON_SCales, "matte");
    }
    // Neck ridge on top
    set(nx, ny + 2, nz, "#8B4513", "matte");
  }
  
  // Horned dragon head — centered at approx x=0, y=32, z=-13
  sphere(0, 32, -13, 4, DRAGON_SCales, "matte");
  
  // Snout protrusion forward ( +z direction )
  box(-2, 29, -18,  2, 33, -15, DRAGON_SCales, "matte");
  
  // Jaws / mouth area — slightly open, on underside of snout
  for (let jy = 29; jy <= 31; jy++) {
    for (let jx = -1; jx <= 1; jx++) {
      set(jx, jy, -17, "#8B4513", "matte"); // jaw underside
    }
  }
  
  // Horns — two curved horns rising from top of head
  // Left horn
  cyl(1, 34, -12, 1, 5, "#DEB887", "matte"); // horn core
  // Horn ridges / texture
  for (let h = 0; h < 4; h++) set(1, 35 + h, -12 + h * 0.5, "#F0E68C", "matte");
  // Right horn  
  cyl(-1, 34, -14, 1, 5, "#DEB887", "matte");
  for (let h = 0; h < 4; h++) set(-1, 35 + h, -14 - h * 0.5, "#F0E68C", "matte");
  
  // Glowing emissive eyes — positioned on sides of snout
  set(2, 32, -13, EYE_GLOW, "emissive"); // right eye
  set(-2, 32, -13, EYE_GLOW, "emissive"); // left eye
  // Pupil/iris definition — keep emissive surrounding
  set(2, 32, -13, "#B8860B", "emissive"); // warm iris center
  set(-2, 32, -13, "#B8860B", "emissive");
  
  // ========== 5. SPREAD WINGS (ribbed bat-like) ==========
  // Left wing: spread up and forward
  // Wing membrane base attachment at dragon back (y ≈ 28–30)
  // Wing finger bones extending outward
  
  // ---- Left wing structural ribs (defining membrane shape) ----
  // Rib 1: body attachment — broad and curved
  for (let r = 0; r < 6; r++) {
    const wy = 28 + r;
    const wx = -5 - r; // extending leftward and slightly forward
    const wz = -7 + r; // z progress
    set(wx, wy, wz, WING_RIB, "matte");
  }
  // Rib 2: middle finger bone
  for (let r = 0; r < 8; r++) {
    const wy = 29 + r;
    const wx = -11 - r * 0.75;
    const wz = -3 + r * 0.5;
    set(wx, wy, wz, WING_RIB, "matte");
  }
  // Rib 3: wingtip finger — extends furthest
  for (let r = 0; r < 5; r++) {
    const wy = 35 - r; // tip at y≈35, curling
    const wx = -17 + r * 0.5;
    const wz = 2 - r * 0.3;
    set(wx, wy, wz, WING_RIB, "matte");
  }
  // Wing tip claw
  set(-18, 36, 2, WING_RIB, "matte");
  
  // Left wing membrane voxels — filling between ribs
  for (let my = 28; my <= 36; my++) {
    for (let mx = -15; mx <= -5; mx++) {
      // Simple membrane: fill if within rough rib-enclosed area
      const toZ = Math.round(-7 + (my - 28) * 1.0); // z progresses with y
      if (my <= 34 && mx >= -15 && mx <= -7) {
        set(mx, my, toZ, WING_MEMB, "matte");
      }
    }
  }
  // Add secondary membrane layers for thickness
  for (let my = 28; my <= 36; my++) {
    for (let mx = -14; mx <= -4; mx++) {
      const toZ = Math.round(-6 + (my - 28) * 0.8);
      if (my > 32 && mx > -10 && mx < -5) {
        set(mx, my, toZ, WING_MEMB, "matte");
      }
    }
  }
  
  // ---- Right wing: spread asymmetrically (down and forward) ----
  // Rib 1: body attachment
  for (let r = 0; r < 6; r++) {
    const wy = 28 + r;
    const wx = 5 + r; // extending rightward
    const wz = -7 + r;
    set(wx, wy, wz, WING_RIB, "matte");
  }
  // Rib 2: middle
  for (let r = 0; r < 8; r++) {
    const wy = 29 + r;
    const wx = 11 + r * 0.75;
    const wz = -3 + r * 0.5;
    set(wx, wy, wz, WING_RIB, "matte");
  }
  // Rib 3: wingtip
  for (let r = 0; r < 5; r++) {
    const wy = 35 - r;
    const wx = 17 - r * 0.5;
    const wz = 2 - r * 0.3;
    set(wx, wy, wz, WING_RIB, "matte");
  }
  // Right wing tip claw
  set(18, 36, 2, WING_RIB, "matte");
  
  // Right wing membrane
  for (let my = 28; my <= 36; my++) {
    for (let mx = 5; mx <= 15; mx++) {
      const toZ = Math.round(-7 + (my - 28) * 1.0);
      if (my <= 34 && mx >= 7 && mx <= 15) {
        set(mx, my, toZ, WING_MEMB, "matte");
      }
    }
  }
  // Secondary membrane layer
  for (let my = 28; my <= 36; my++) {
    for (let mx = 6; mx <= 14; mx++) {
      const toZ = Math.round(-6 + (my - 28) * 0.8);
      if (my > 32 && mx > 5 && mx < 14) {
        set(mx, my, toZ, WING_MEMB, "matte");
      }
    }
  }
  
  // ========== 6. FIERY BREATH (emissive) ==========
  // Burst erupting from jaws / mouth opening
  // Mouth opening at snout underside, flame shoots forward (+z)
  
  // Flame base — inside jaw opening
  for (let fb = 0; fb < 4; fb++) {
    const fy = 30 + fb;
    const fx = -1 + (fb % 2);
    const fz = -17 + fb;
    set(fx, fy, fz, FLAME_ORANGE, "emissive");
    set(fx + (fb % 2), fy, fz, FLAME_GOLD, "emissive");
  }
  
  // Flame body — expanding burst forward
  for (let fy = 30; fy <= 36; fy++) {
    const flameWidth = 3 - Math.floor((fy - 30) / 3); // narrows then widens
    for (let fx = -flameWidth; fx <= flameWidth; fx++) {
      for (let fz = -18; fz <= -14 + (fy - 30); fz++) {
        // Radial flame shape: wider at base, tapered
        const r = Math.sqrt(fx * fx + (fy - 32) * (fy - 32));
        if (r <= flameWidth + 1 && fz >= -18 + (fy - 30) * 0.5) {
          const intensity = 1 - r / (flameWidth + 1);
          const orangeIdx = Math.round(intensity * 2);
          const colors = [FLAME_ORANGE, FLAME_GOLD, "#FFAD33"];
          set(fx, fy, fz, colors[orangeIdx], "emissive");
        }
      }
    }
  }
  
  // Flame tip / glowing tip at front of breath
  for (let ft = 0; ft < 3; ft++) {
    const tipY = 35 - ft;
    const tipX = Math.round((ft - 1) * 1.5);
    const tipZ = -12 + ft;
    set(tipX, tipY, tipZ, FLAME_GOLD, "emissive");
    set(tipX + (ft % 2), tipY, tipZ, FLAME_ORANGE, "emissive");
  }
  
  // Subtle smoke/gray wisp trailing from flame (non-emissive)
  for (let si = 0; si < 6; si++) {
    const sx = Math.round(Math.random() * 3) - 1;
    const sy = 33 + Math.round(Math.random() * 2);
    const sz = -11 - si;
    if (sz >= -17) set(sx, sy, sz, "#555555", "matte");
  }
  
  // ========== Finish up ==========
  // Ensure some ground context — simple ground plane voxels at y=0 around the scene
  for (let gx = -10; gx <= 10; gx++) {
    for (let gz = -10; gz <= 10; gz++) {
      set(gx, 0, gz, "#2F4F4F", "matte"); // dark greenish ground
    }
  }
  
  // Random subtle scale variation — a few lighter/darker speckles on dragon body
  for (let speck = 0; speck < 20; speck++) {
    const sx = Math.round((Math.random() - 0.5) * 16);
    const sy = 25 + Math.round(Math.random() * 10);
    const sz = -6 + Math.round(Math.random() * 8);
    if (sx >= -7 && sx <= 7 && sy >= 25 && sy <= 35 && sz >= -9 && sz <= -1) {
      const vars = ["#8B4513", "#A0522D", "#DEB887", "#F5E6C8"];
      set(sx, sy, sz, vars[Math.floor(Math.random() * vars.length)], "matte");
    }
  }
}
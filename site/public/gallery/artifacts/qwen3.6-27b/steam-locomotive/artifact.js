function build(v) {
  // ============================================================
  //  UTILITY HELPERS
  // ============================================================
  const R = Math.random;
  const fl = Math.floor;
  const ab = Math.abs;

  function isInsideCircle(cx, cy, r, x, y) {
    return (x - cx) * (x - cx) + (y - cy) * (y - cy) <= r * r;
  }
  function isRing(cx, cy, ri, ro, x, y) {
    const d = (x - cx) * (x - cx) + (y - cy) * (y - cy);
    return d >= ri * ri && d <= ro * ro;
  }

  // ============================================================
  //  RAILWAY TRACK  (runs along Z axis, -62 to +62)
  // ============================================================

  // Gravel ballast bed with color variation
  for (let z = -62; z <= 62; z++) {
    for (let x = -12; x <= 12; x++) {
      const g = 85 + fl(R() * 25);
      v.set(x, 0, z, `rgb(${g},${g + fl(R()*5)},${g - 8})`, "matte");
    }
  }

  // Wooden sleepers every 4 units
  for (let z = -62; z <= 62; z += 4) {
    const brown = fl(R() > 0.4 ? "#6b4226" : "#7a4f2e");
    for (let x = -9; x <= 9; x++) {
      v.set(x, 1, z, brown, "matte");
    }
    // Slight sleeper height variation
    if (R() > 0.3) {
      for (let x = -8; x <= 8; x++) {
        v.set(x, 2, z, brown, "matte");
      }
    }
  }

  // Twin steel rails at x = -4 and x = 4
  for (let z = -62; z <= 62; z++) {
    // Left rail
    v.set(-4, 1, z, "#9a9a9a", "metal");
    v.set(-4, 2, z, "#b0b0b0", "metal");
    // Right rail
    v.set(4, 1, z, "#9a9a9a", "metal");
    v.set(4, 2, z, "#b0b0b0", "metal");
  }

  // Rail tie plates (metal plates under rails)
  for (let z = -62; z <= 62; z += 4) {
    for (let dx = -6; dx <= -2; dx++) {
      v.set(dx, 1, z, "#777", "metal");
    }
    for (let dx = 2; dx <= 6; dx++) {
      v.set(dx, 1, z, "#777", "metal");
    }
  }

  // ============================================================
  //  CHASSIS / RUNNING BOARD (z = 6 to 33)
  // ============================================================

  // Main frame rails
  for (let z = 6; z <= 33; z++) {
    // Underbody
    v.set(-6, 2, z, "#2b2b2b", "metal");
    v.set(6, 2, z, "#2b2b2b", "metal");
    v.set(-5, 2, z, "#2b2b2b", "metal");
    v.set(5, 2, z, "#2b2b2b", "metal");
  }

  // Side running boards
  for (let z = 8; z <= 31; z++) {
    if (z % 3 !== 0 || R() > 0.3) { // gaps at wheel areas
      v.set(-8, 3, z, "#3a2218", "matte");
      v.set(8, 3, z, "#3a2218", "matte");
    }
  }

  // Firebox rear (below cab)
  v.box(-5, 4, 3, 5, 13, 5, "#2d2d2d", "matte");
  // Firebox door (front of firebox)
  v.box(-3, 5, 3, 3, 9, 4, "#442222", "metal");
  v.box(-2, 6, 3, 2, 8, 3, "#666", "metal");

  // ============================================================
  //  COWCATCHER / PIG TAILED (front z = 34 to 44)
  // ============================================================

  for (let z = 34; z <= 44; z++) {
    const taper = 1 - (z - 34) / 11;
    const halfW = fl(7 * taper + 1);
    const maxH = fl(3 * taper + 1);
    for (let x = -halfW; x <= halfW; x++) {
      for (let y = 1; y <= maxH; y++) {
        v.set(x, y, z, R() > 0.5 ? "#1c1c1c" : "#222", "metal");
      }
    }
    // Diagonal grate bars
    if (R() > 0.4) {
      v.set(-1, 1, z, "#3a3a3a", "metal");
      v.set(0, 2, z, "#3a3a3a", "metal");
      v.set(1, 1, z, "#3a3a3a", "metal");
    }
  }

  // Front buffer beam
  v.box(-10, 3, 34, 10, 4, 35, "#444", "metal");
  // Coupling hook area
  v.set(0, 2, 33, "#666", "metal");
  v.set(0, 3, 33, "#666", "metal");

  // ============================================================
  //  BOILER (cylinder, z = 6 to 33, center x=0, y=10, r=6)
  // ============================================================

  // Main boiler body - filled with surface and hollow interior
  for (let z = 6; z <= 33; z++) {
    for (let x = -7; x <= 7; x++) {
      for (let y = 3; y <= 17; y++) {
        const dx = x;
        const dy = y - 10;
        const sq = dx * dx + dy * dy;
        // Tapered slightly toward front
        const frontTaper = 1 + (z - 18) * (z - 18) * 0.002;
        const rr = 6.5 * frontTaper;
        if (sq >= (rr - 1.5) * (rr - 1.5) && sq <= rr * rr) {
          // Surface coloring - charcoal/antique black with variation
          if (R() > 0.7) v.set(x, y, z, "#2d2d2d", "matte");
          else v.set(x, y, z, "#353535", "matte");
        }
        // Fill interior partially (sparse)
        else if (sq <= 4 && R() > 0.85) {
          v.set(x, y, z, "#1a1a1a", "matte");
        }
      }
    }
  }

  // Boiler red decorative stripes
  for (let z = 7; z <= 32; z++) {
    // Upper stripe
    for (let x = -5; x <= 5; x++) {
      const dx = x;
      if (Math.abs(x + 2) <= 1 || (Math.abs(dx + 4) <= 1 && z % 6 < 3)) {
        v.set(x, 14, z, "#8b2525", "matte");
      }
    }
    // Lower stripe
    for (let x = -4; x <= 4; x++) {
      if (ab(x - 1) <= 1 || (ab(x + 3) <= 1 && z % 6 < 3)) {
        v.set(x, 6, z, "#8b2525", "matte");
      }
    }
  }

  // ============================================================
  //  BRASS BANDS
  // ============================================================
  const bandZ = [9, 16, 22, 28, 32];
  for (const zb of bandZ) {
    for (let dz = 0; dz <= 1; dz++) {
      for (let x = -7; x <= 7; x++) {
        for (let y = 3; y <= 17; y++) {
          if (isRing(0, 10, 5.5, 7.5, x, y)) {
            const c = dz === 0 ? "#b5a642" : "#c2ad4f";
            v.set(x, y, zb + dz, c, "metal");
          }
        }
      }
    }
  }

  // ============================================================
  //  STEAM DOME (on top, z ≈ 18)
  // ============================================================
  for (let z = 17; z <= 20; z++) {
    for (let x = -2; x <= 2; x++) {
      for (let y = 15; y <= 19; y++) {
        if (x * x + (y - 16) * (y - 16) <= 9) {
          v.set(x, y, z, "#2d2d2d", "matte");
        }
      }
    }
  }
  // Dome cap
  v.set(0, 19, 18, "#c2ad4f", "metal");
  v.set(0, 19, 19, "#c2ad4f", "metal");

  // ============================================================
  //  SAND DOME (front right, z ≈ 29)
  // ============================================================
  for (let z = 28; z <= 31; z++) {
    for (let x = 1; x <= 5; x++) {
      for (let y = 13; y <= 17; y++) {
        if ((x - 3) * (x - 3) + (y - 15) * (y - 15) <= 4) {
          v.set(x, y, z, "#2d2d2d", "matte");
        }
      }
    }
  }
  v.set(3, 17, 30, "#b5a642", "metal");

  // ============================================================
  //  SMOKESTACK (front of boiler, centered z=33)
  // ============================================================
  // Main chimney body
  v.cylinder(0, 16, 33, 3, 10, "#1c1c1c", "metal");
  // Flared top
  for (let x = -4; x <= 4; x++) {
    for (let z = 32; z <= 34; z++) {
      for (let y = 25; y <= 28; y++) {
        const dx2 = (x - 0) * (x - 0);
        const zc = (z - 33);
        if (dx2 + zc * zc <= (y - 26) * (y - 26) + 16) {
          v.set(x, y, z, "#222", "metal");
        }
      }
    }
  }
  // Brass stack bands
  for (const sb of [18, 22, 25]) {
    for (let x = -3; x <= 3; x++) {
      for (let z = 32; z <= 34; z++) {
        if (x * x <= 9 && ab(z - 33) <= 1) {
          if (isRing(0, 0, 2, 3, x, z)) {
            v.set(x, sb, z, "#b5a642", "metal");
          }
        }
      }
    }
  }

  // Whistle (right side of stack)
  for (let y = 24; y <= 28; y++) {
    v.set(2, y, 33, "#888", "metal");
  }
  v.box(1, 28, 32, 3, 29, 34, "#888", "metal");
  v.set(2, 30, 33, "#aaa", "metal");

  // ============================================================
  //  HEADLAMP (emissive, front of smokebox)
  // ============================================================
  v.sphere(0, 17, 37, 2, "#ffcc00", "emissive");
  v.set(0, 17, 38, "#ffee66", "emissive");
  v.set(0, 18, 37, "#ffdd44", "emissive");
  // Lamp bracket
  v.box(0, 16, 35, 0, 18, 36, "#666", "metal");
  // Bracket mounting plate
  v.box(-1, 16, 35, 1, 17, 35, "#777", "metal");
  // Lens reflection
  v.set(1, 17, 37, "#ffee66", "emissive");
  v.set(-1, 17, 37, "#ffee66", "emissive");

  // Front number plate on smokebox
  v.box(-2, 10, 5, 2, 13, 6, "#c2ad4f", "metal");
  v.set(-1, 11, 6, "#222", "matte");
  v.set(0, 11, 6, "#222", "matte");
  v.set(1, 11, 6, "#222", "matte");

  // ============================================================
  //  STEAM PLUME (billowing backward and upward)
  // ============================================================
  // Core dense steam right near chimney
  for (let i = 0; i < 150; i++) {
    const pz = 30 - fl(R() * 8);
    const px = fl((R() - 0.5) * 6);
    const py = 27 + fl(R() * 10);
    v.set(px, py, pz, "#fff", "matte");
  }
  // Mid plume spreading
  for (let i = 0; i < 300; i++) {
    const spread = fl(R() * 25);
    const px = fl((R() - 0.5) * (6 + spread * 0.5));
    const pz = 30 - spread;
    const py = 28 + fl(R() * 20 + spread * 0.3);
    const shade = fl(R());
    let c;
    if (shade > 0.6) c = "#f0f0f0";
    else if (shade > 0.3) c = "#d8d8d8";
    else c = "#c8c8c8";
    v.set(px, py, pz, c, "matte");
  }
  // Outer wisps
  for (let i = 0; i < 200; i++) {
    const spread = 30 + fl(R() * 35);
    const px = fl((R() - 0.5) * (8 + spread * 0.4));
    const pz = 30 - spread;
    const py = 30 + fl(R() * 25 + spread * 0.4);
    const s = fl(R() * 50);
    v.set(px, py, pz, `rgb(${220+s/5},${220+s/5},${225+s/5})`, "matte");
  }
  // Ground-level steam/water spray near wheels
  for (let i = 0; i < 40; i++) {
    v.set(fl((R() - 0.5) * 12), 2 + fl(R() * 3), 5 + fl(R() * 20), `rgb(${200+fl(R()*40)},${200+fl(R()*40)},${210+fl(R()*30)})`, "glass");
  }

  // ============================================================
  //  DRIVING WHEELS (3 sets, left & right, x = ±12)
  // ============================================================
  const DRVE_R = 5;  // radius
  const DRVE_CY = 6; // center Y (bottom at 1, fits on rail)
  const DRVE_Z = [8, 16, 24];
  const DRVE_X = 12; // center X from track center

  for (const wz of DRVE_Z) {
    for (const side of [-1, 1]) {
      const cx = side * DRVE_X;
      for (let x = cx - DRVE_R - 1; x <= cx + DRVE_R + 1; x++) {
        for (let y = DRVE_CY - DRVE_R - 1; y <= DRVE_CY + DRVE_R + 1; y++) {
          const dx = x - cx;
          const dy = y - DRVE_CY;
          const dd = dx * dx + dy * dy;
          const rr = DRVE_R;
          if (dd >= (rr - 1) * (rr - 1) && dd <= (rr + 1) * (rr + 1)) {
            // Rim
            v.set(x, y, wz, "#8b1a1a", "matte");
            v.set(x, y, wz + 1, "#9a2525", "matte");
            v.set(x, y, wz - 1, "#7a1515", "matte");
          } else if (dd <= 1) {
            // Hub
            for (let dz = -1; dz <= 2; dz++) {
              v.set(x, y, wz + dz, "#5c1010", "metal");
            }
          } else if (dd <= 16) {
            // Spokes - radial pattern
            const angle = Math.atan2(dy, dx);
            // 8 spokes
            const spokeWidth = 0.35;
            for (let s = 0; s < 8; s++) {
              const sa = (s / 8) * Math.PI * 2;
              let diff = Math.abs(angle - sa);
              if (diff > Math.PI) diff = Math.PI * 2 - diff;
              if (diff < spokeWidth) {
                v.set(x, y, wz, "#6b1a1a", "matte");
                v.set(x, y, wz + 1, "#7a2222", "matte");
                v.set(x, y, wz - 1, "#6b1a1a", "matte");
              }
            }
            // Check cross braces too
            if (ab(dx - dy) <= 1 || ab(dx + dy) <= 1) {
              v.set(x, y, wz, "#6b1a1a", "matte");
              v.set(x, y, wz + 1, "#7a2222", "matte");
            }
          }
        }
      }
      // Counterweight detail on each wheel
      const cwAngle = Math.PI * 0.25;
      const cwx = cx + fl(Math.cos(cwAngle) * (DRVE_R + 0.5));
      const cwy = DRVE_CY + fl(Math.sin(cwAngle) * (DRVE_R + 0.5));
      v.set(cwx, cwy, wz, "#8b1a1a", "matte");
      v.set(cwx, cwy, wz + 1, "#8b1a1a", "matte");
    }
  }

  // ============================================================
  //  CONNECTING RODS (between driving wheels, both sides)
  // ============================================================
  for (const side of [-1, 1]) {
    const rx = side * DRVE_X;
    for (let si = 0; si < DRVE_Z.length - 1; si++) {
      const z0 = DRVE_Z[si];
      const z1 = DRVE_Z[si + 1];
      for (let z = z0; z <= z1; z++) {
        v.set(rx, DRVE_CY, z, "#aaa", "metal");
        v.set(rx, DRVE_CY + 1, z, "#bbb", "metal");
        v.set(rx, DRVE_CY - 1, z, "#999", "metal");
        // Crosshead pin
        v.set(rx - side, DRVE_CY, z0, "#888", "metal");
        v.set(rx + side, DRVE_CY, z0, "#888", "metal");
      }
    }
    // Main piston rod from front wheel to cylinders
    const cylZ = 30;
    for (let z = cylZ; z <= DRVE_Z[2]; z++) {
      v.set(rx, DRVE_CY, z, "#aaa", "metal");
    }
  }

  // Steam cylinders (front, between wheels)
  for (const side of [-1, 1]) {
    v.hollowBox(side * 9, 3, 29, side * 11, 8, 33, "#555", "metal");
    // Cylinder head
    v.box(side * 11, 3, 33, side * 11, 8, 33, "#666", "metal");
    // Brass cylinder band
    for (let y = 3; y <= 8; y++) {
      v.set(side * (ab(side * 10)), y, 31, "#b5a642", "metal");
    }
  }

  // ============================================================
  //  BOGIE TRUCK (leading small wheels, z ≈ 31)
  // ============================================================
  const BOGIE_R = 2.5;
  const BOGIE_CY = 3.5;
  const BOGIE_Z = 31;

  // Bogie frame
  v.box(-10, 2, 27, 10, 2, 32, "#333", "metal");
  // Bogie side frames with springs
  for (const side of [-1, 1]) {
    v.box(side * 10, 2, 27, side * 11, 5, 32, "#3a3a3a", "metal");
    // Spring detail
    for (let s = 0; s < 3; s++) {
      v.set(side * 10, 2 + s, BOGIE_Z, "#555", "metal");
    }
  }

  // Bogie wheels (4, 2 per side)
  for (const side of [-1, 1]) {
    for (const bz of [BOGIE_Z, BOGIE_Z + 4]) {
      const cx = side * 11;
      for (let x = cx - fl(BOGIE_R) - 1; x <= cx + fl(BOGIE_R) + 1; x++) {
        for (let y = 1; y <= BOGIE_CY + fl(BOGIE_R); y++) {
          const dx = x - cx;
          const dy = y - BOGIE_CY;
          const dd = dx * dx + dy * dy;
          if (dd >= (BOGIE_R - 1) * (BOGIE_R - 1) && dd <= (BOGIE_R + 0.5) * (BOGIE_R + 0.5)) {
            v.set(x, y, bz, "#555", "metal");
          } else if (dd <= 1) {
            v.set(x, y, bz, "#444", "metal");
          }
        }
      }
    }
    // Bogie connecting rod
    for (let z = BOGIE_Z; z <= BOGIE_Z + 4; z++) {
      v.set(side * 11, BOGIE_CY, z, "#888", "metal");
    }
  }

  // ============================================================
  //  ENGINEER'S CAB (z = -6 to 5)
  // ============================================================
  // Floor
  v.box(-7, 3, -6, 7, 3, 5, "#4a3520", "matte");

  // Back wall (full height z=-6)
  v.box(-7, 4, -6, 7, 13, -6, "#5c3a21", "matte");
  // Side walls
  v.box(-7, 4, -5, -7, 13, 5, "#5c3a21", "matte");
  v.box(7, 4, -5, 7, 13, 5, "#5c3a21", "matte");

  // Front wall (partial - low sill)
  v.box(-6, 4, 5, -6, 9, 5, "#5c3a21", "matte");
  v.box(6, 4, 5, 6, 9, 5, "#5c3a21", "matte");
  v.box(-5, 10, 5, 5, 13, 5, "#5c3a21", "matte");

  // Interior floor detail (grating)
  for (let z = -4; z <= 4; z += 2) {
    for (let x = -5; x <= 5; x += 2) {
      v.set(x, 4, z, "#3a2510", "matte");
    }
  }

  // Cab windows - glass
  // Back window (large)
  v.box(-4, 6, -6, -2, 10, -5, "#5ca0b8", "glass");
  v.box(2, 6, -6, 4, 10, -5, "#5ca0b8", "glass");
  // Rear window frame
  v.box(-5, 5, -6, 5, 5, -6, "#3a2218", "matte");
  v.box(-5, 11, -6, 5, 11, -6, "#3a2218", "matte");

  // Side windows
  for (const side of [-1, 1]) {
    v.box(side * 7, 6, -4, side * 7, 10, 4, "#5ca0b8", "glass");
    // Window frame
    v.box(side * 7, 5, -4, side * 7, 5, 4, "#3a2218", "matte");
    v.box(side * 7, 11, -4, side * 7, 11, 4, "#3a2218", "matte");
    // Window mullions
    v.box(side * 7, 6, 0, side * 7, 10, 0, "#3a2218", "matte");
  }

  // Front window
  v.box(-3, 6, 5, 3, 9, 5, "#5ca0b8", "glass");
  v.box(-4, 5, 5, 4, 5, 5, "#3a2218", "matte");

  // Cab arched roof
  for (let z = -7; z <= 6; z++) {
    for (let x = -6; x <= 6; x++) {
      for (let y = 13; y <= 18; y++) {
        if (x * x + (y - 15) * (y - 15) <= 36) {
          v.set(x, y, z, "#4a2e19", "matte");
        }
      }
    }
  }

  // Roof drip edge
  for (let z = -7; z <= 6; z++) {
    v.set(-6, 13, z, "#3a2218", "matte");
    v.set(6, 13, z, "#3a2218", "matte");
  }

  // Bell (brass, above cab front)
  v.set(-3, 14, 5, "#b5a642", "metal");
  v.set(-3, 15, 5, "#b5a642", "metal");
  v.set(-4, 14, 5, "#c2ad4f", "metal");
  v.set(-2, 14, 5, "#c2ad4f", "metal");
  // Bell bracket
  v.box(-4, 13, 4, -2, 13, 5, "#b5a642", "metal");

  // Cab interior details
  // Dashboard
  v.box(-4, 7, 4, 4, 9, 4, "#666", "metal");
  // Gauges
  v.set(-2, 8, 4, "#ffcc00", "emissive");
  v.set(0, 8, 4, "#ffcc00", "emissive");
  v.set(2, 8, 4, "#ffcc00", "emissive");
  // Control levers
  v.set(-4, 7, 3, "#777", "metal");
  v.set(-4, 6, 3, "#777", "metal");
  v.set(4, 7, 3, "#777", "metal");
  v.set(4, 6, 3, "#777", "metal");
  // Reverse lever
  v.set(-1, 6, 3, "#888", "metal");
  // Air brake valve
  v.set(0, 9, 4, "#555", "metal");

  // Interior ambient glow
  v.set(-3, 10, -4, "#ffdd88", "emissive");
  v.set(3, 10, -4, "#ffdd88", "emissive");
  v.set(0, 11, -4, "#ffcc66", "emissive");

  // ============================================================
  //  COUPLE HOOK (locomotive to tender)
  // ============================================================
  for (let z = 5; z <= 8; z++) {
    v.set(0, 4, z, "#666", "metal");
    v.set(-1, 4, z, "#666", "metal");
    v.set(1, 4, z, "#666", "metal");
    v.set(0, 5, z, "#777", "metal");
  }
  // Cushion / knuckle
  v.set(0, 4, 5, "#555", "metal");
  v.set(0, 5, 5, "#555", "metal");
  v.set(0, 3, 5, "#555", "metal");

  // ============================================================
  //  TENDER (coal car, z = -50 to -8)
  // ============================================================
  const TZ0 = -50, TZ1 = -8;
  const TX0 = -9, TX1 = 9;

  // Tender frame / underpinned
  v.box(TX0, 2, TZ0, TX1, 2, TZ1, "#1e1e1e", "metal");
  v.set(TX0, 3, TZ0, "#2a2a2a", "metal");
  v.set(TX1, 3, TZ0, "#2a2a2a", "metal");

  // Tender side walls (wood & metal)
  v.box(TX0, 3, TZ0, TX0, 7, TZ1, "#3d2b1f", "matte");
  v.box(TX1, 3, TZ0, TX1, 7, TZ1, "#3d2b1f", "matte");
  // Front wall
  v.box(TX0, 3, TZ1, TX1, 7, TZ1, "#3d2b1f", "matte");
  // Back wall
  v.box(TX0, 3, TZ0, TX1, 7, TZ0, "#3d2b1f", "matte");

  // Metal framing strips on tender sides
  for (let z = TZ0; z <= TZ1; z += 8) {
    v.box(TX0, 3, z, TX0, 7, z, "#2a2a2a", "metal");
    v.box(TX1, 3, z, TX1, 7, z, "#2a2a2a", "metal");
  }
  // Top rail
  v.box(TX0 - 1, 7, TZ1, TX0, 7, TZ0, "#444", "metal");
  v.box(TX1, 7, TZ1, TX1 + 1, 7, TZ0, "#444", "metal");

  // Back buffer beam on tender
  v.box(TX0 - 1, 5, TZ0, TX1 + 1, 6, TZ0, "#444", "metal");
  v.set(TX0 - 1, 5, TZ0, "#ff2200", "emissive");
  v.set(TX1 + 1, 5, TZ0, "#ff2200", "emissive");

  // Coal tender floor (grate)
  v.box(TX0 + 1, 3, TZ0 + 1, TX1 - 1, 3, TZ1 - 1, "#333", "metal");

  // ============================================================
  //  COAL HEAP (textured lumps)
  // ============================================================
  for (let z = TZ0 + 3; z <= TZ1 - 2; z++) {
    for (let x = TX0 + 3; x <= TX1 - 3; x++) {
      // Height profile - mounded center
      const mx = 0, mz = (TZ0 + TZ1) / 2;
      const distX = ab(x - mx) / 7;
      const distZ = ab(z - mz) / 15;
      let coalH = 6;
      if (distX + distZ < 1) {
        coalH = 8 + fl(R() * 3);
      } else if (distX + distZ < 1.5) {
        coalH = 6 + fl(R() * 2);
      } else {
        coalH = 4 + fl(R() * 3);
      }
      coalH += fl(Math.sin(x * 0.7) * 2 + Math.cos(z * 0.4) * 1.5);
      coalH = Math.max(3, Math.min(12, coalH));

      for (let y = 3; y <= coalH; y++) {
        const r = fl(12 + R() * 25);
        const g = fl(10 + R() * 18);
        const b = fl(8 + R() * 12);
        v.set(x, y, z, `rgb(${r},${g},${b})`, "matte");
      }
      // Coal lump detail on surface
      if (R() > 0.5 && coalH < 11) {
        v.set(x, coalH + 1, z, "#1a1208", "matte");
      }
    }
  }

  // Coal side spill
  for (let z = TZ0 + 4; z <= TZ1 - 3; z += 3) {
    for (const side of [-1, 1]) {
      if (R() > 0.4) {
        const sx = side * fl(ab(TX0) - 2 + R() * 2);
        v.set(sx, 4, z, "#1a1208", "matte");
        v.set(sx, 5, z, "#221a10", "matte");
      }
    }
  }

  // Tender number plate
  v.box(-3, 5, TZ1, 3, 7, TZ1, "#ddd", "metal");
  v.set(-1, 5, TZ1, "#222", "matte");
  v.set(0, 5, TZ1, "#222", "matte");
  v.set(1, 5, TZ1, "#222", "matte");
  v.set(-1, 6, TZ1, "#222", "matte");
  v.set(1, 6, TZ1, "#222", "matte");

  // Water tank indicator (on tender front)
  v.box(-1, 4, TZ1, 1, 6, TZ1, "#555", "metal");
  v.set(0, 5, TZ1, "#f0f0f0", "glass");

  // ============================================================
  //  TENDER WHEELS (4 sets)
  // ============================================================
  const TWR_Z = [-12, -22, -32, -44];
  for (const wz of TWR_Z) {
    for (const side of [-1, 1]) {
      const cx = side * 10;
      const r = 2;
      for (let x = cx - r - 1; x <= cx + r + 1; x++) {
        for (let y = 1; y <= 1 + 2 * r + 1; y++) {
          const dx = x - cx;
          const dy = y - 3;
          const dd = dx * dx + dy * dy;
          if (dd >= (r) * (r) && dd <= (r + 1) * (r + 1)) {
            v.set(x, y, wz, "#555", "metal");
            v.set(x, y, wz + 1, "#666", "metal");
          } else if (dd <= 1) {
            v.set(x, y, wz, "#444", "metal");
          }
        }
      }
    }
  }

  // Tender brake rigging
  for (const wz of TWR_Z) {
    v.set(-10, 1, wz, "#888", "metal");
    v.set(-11, 1, wz, "#888", "metal");
    v.set(10, 1, wz, "#888", "metal");
    v.set(11, 1, wz, "#888", "metal");
  }
  v.line(-11, 3, TWR_Z[0], -11, 3, TWR_Z[TWR_Z.length - 1], "#888", "metal");

  // ============================================================
  //  EXTRA AMBIENT DETAILS
  // ============================================================

  // Distant steam wisps (very subtle)
  for (let i = 0; i < 30; i++) {
    const px = fl((R() - 0.5) * 20);
    const py = 40 + fl(R() * 15);
    const pz = 20 - fl(R() * 45);
    v.set(px, py, pz, "#e0e0e0", "glass");
  }

  // Track ties outside visible range (for completeness)
  v.box(-12, 0, -50, -12, 1, -50, "#6b4226", "matte");
  v.box(12, 0, 50, 12, 1, 50, "#6b4226", "matte");

  // Embankment edges
  for (let z = -62; z <= 62; z += 2) {
    v.set(-13, 0, z, "#5a5a4e", "matte");
    v.set(13, 0, z, "#5a5a4e", "matte");
  }
}
function build(v) {
  const R = Math.random;
  const pick = a => a[(R() * a.length) | 0];
  const S = (x, y, z, c, m) => v.set(x, y, z, c, m || 'matte');
  const B = (x0, y0, z0, x1, y1, z1, c, m) => v.box(x0, y0, z0, x1, y1, z1, c, m || 'matte');
  const L = (x0, y0, z0, x1, y1, z1, c, m) => v.line(x0, y0, z0, x1, y1, z1, c, m || 'matte');
  const Y = (cx, y0, cz, r, h, c, m) => v.cylinder(cx, y0, cz, r, h, c, m || 'matte');

  /* ---------------- palette ---------------- */
  const IRON_D = '#1e1e24', IRON_M = '#2f3039', IRON_L = '#454752';
  const STEEL = '#6b7079', STEEL_L = '#9ba3ad';
  const CH_A = '#24252b', CH_B = '#31323a', CH_C = '#3c3e47';
  const BRASS = '#c18d30', BRASS_L = '#ecc470', BRASS_D = '#916725', COPPER = '#a05e2d';
  const RED = '#ab3527', RED_D = '#7c2319', RED_L = '#cc5f45';
  const GRN = '#1d3a2b', GRN_D = '#12271c', GRN_L = '#2b5139';
  const WOOD = '#5a3c25', WOOD_L = '#71512e', WOOD_D = '#3c2a19';
  const GLASS = '#a7c8d6';
  const STW = '#f6f7f9', ST1 = '#e5e9ec', ST2 = '#ccd1d7', ST3 = '#b1b9c0';
  const GRAV = ['#6f675b', '#5b544a', '#807869', '#4b4540', '#8d8575', '#57514a'];
  const SHO = ['#4b4540', '#57514a', '#5b544a', '#484232'];
  const TURF = ['#3d5a31', '#47693a', '#334a29', '#527240', '#4b4334'];
  const COALC = ['#101113', '#17181c', '#202127', '#282a30', '#33343b', '#0b0c0e'];

  /* ============ 1. RAILWAY BED, SLEEPERS, RAILS ============ */
  const Z0 = -60, Z1 = 60;
  for (let x = -64; x <= 64; x++) {
    for (let z = Z0; z <= Z1; z++) {
      const ax = Math.abs(x);
      let c;
      if (ax <= 5) c = pick(['#5b544a', '#4b4540', '#6b6153', '#3f3a33']);   // oily centre
      else if (ax <= 12) c = pick(GRAV);                                     // ballast
      else if (ax <= 15) c = pick(SHO);                                      // shoulder
      else c = pick(TURF);                                                   // earth
      S(x, 0, z, c, 'matte');
    }
  }
  // grass tufts & scattered ballast stones
  for (let i = 0; i < 1100; i++) {
    const x = -64 + ((R() * 129) | 0), z = Z0 + ((R() * (Z1 - Z0 + 1)) | 0);
    if (Math.abs(x) <= 15) continue;
    S(x, 1, z, R() < 0.5 ? GRN : '#527240', 'matte');
  }
  for (let i = 0; i < 90; i++) {
    const x = (R() < 0.5 ? -1 : 1) * (16 + ((R() * 45) | 0));
    const z = Z0 + ((R() * (Z1 - Z0 + 1)) | 0);
    S(x, 0, z, pick(['#4b4540', '#5b544a', '#6a6a63']), 'matte');
    if (R() < 0.55) S(x, 1, z, '#7d7a72', 'matte');
  }
  // oil stains on ballast
  for (let i = 0; i < 260; i++) {
    const x = -12 + ((R() * 25) | 0), z = -16 + ((R() * 40) | 0);
    if (Math.abs(x) <= 5) continue;
    S(x, 0, z, pick(['#3a352f', '#33302b', '#413a31']), 'matte');
  }
  // wooden crossties
  for (let z = -59; z <= 59; z += 3) {
    const c = R() < 0.45 ? WOOD : (R() < 0.5 ? WOOD_D : WOOD_L);
    B(-11, 1, z, 11, 1, z, c, 'matte');
    S(-8, 2, z, IRON_M, 'metal'); S(8, 2, z, IRON_M, 'metal');  // spike heads
  }
  // steel rails
  B(-7, 2, Z0, -6, 3, Z1, STEEL, 'metal');
  B(6, 2, Z0, 7, 3, Z1, STEEL, 'metal');
  for (let z = Z0; z <= Z1; z++) {
    S(-7, 3, z, STEEL_L, 'metal'); S(-6, 3, z, STEEL_L, 'metal');
    S(6, 3, z, STEEL_L, 'metal'); S(7, 3, z, STEEL_L, 'metal');
  }

  /* ============ shared helpers ============ */
  function wheel(x0, x1, cy, cz, r, o) {
    o = o || {};
    const tyre = o.tyre || IRON_D, rim = o.rim || RED, spk = o.spoke || RED_L, hub = o.hub || BRASS;
    const bars = o.spokes || 4, w = o.w || 0.75, rr = (r + 0.3) * (r + 0.3);
    for (let x = x0; x <= x1; x++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dz = -r; dz <= r; dz++) {
          const d2 = dy * dy + dz * dz;
          if (d2 > rr) continue;
          const d = Math.sqrt(d2);
          let c, m = 'matte';
          if (d >= r - 0.9) { c = tyre; m = 'metal'; }
          else if (d <= 1.2) { c = hub; m = 'metal'; }
          else if (o.weight && dy < -1.5 && Math.abs(dz) <= 2) { c = IRON_M; m = 'metal'; }
          else {
            let on = false;
            for (let k = 0; k < bars; k++) {
              const th = Math.PI * k / bars + Math.PI / (2 * bars);
              if (Math.abs(dz * Math.sin(th) - dy * Math.cos(th)) < w) { on = true; break; }
            }
            if (!on) continue;
            c = spk;
          }
          S(x, cy + dy, cz + dz, c, m);
        }
      }
    }
  }
  function bandZ(z, cy, rOut, rIn, c, m) {
    for (let dx = -rOut; dx <= rOut; dx++) for (let dy = -rOut; dy <= rOut; dy++) {
      const d = dx * dx + dy * dy;
      if (d <= rOut * rOut && d >= rIn * rIn) S(dx, cy + dy, z, c, m);
    }
  }

  /* ============ 2. CHASSIS / FRAMES ============ */
  const DC = [7, 1, -5];                 // driving-wheel centres
  const W_L0 = -7, W_L1 = -4, W_R0 = 4, W_R1 = 7;
  // locomotive frames + deck
  B(-6, 5, -13, 6, 15, 20, IRON_D, 'matte');
  for (let z = -13; z <= 20; z++) { S(-6, 15, z, IRON_M, 'metal'); S(6, 15, z, IRON_M, 'metal'); }
  B(-6, 5, 20, 6, 15, 20, IRON_M, 'metal');
  // brake rigging bits under the frame
  L(-4, 5, -10, -4, 5, 10, IRON_L, 'metal'); L(4, 5, -10, 4, 5, 10, IRON_L, 'metal');
  // tender frames
  B(-6, 5, -41, 6, 11, -15, IRON_D, 'matte');
  for (let z = -41; z <= -15; z++) { S(-6, 11, z, IRON_M, 'metal'); S(6, 11, z, IRON_M, 'metal'); }

  /* ============ 3. WHEELS ============ */
  for (const cz of DC) {                       // big spoked red drivers
    wheel(W_L0, W_L1, 9, cz, 5, { weight: true });
    wheel(W_R0, W_R1, 9, cz, 5, { weight: true });
  }
  for (const cz of [15, 20]) {                 // front pilot / bogie wheels
    wheel(W_L0, W_L1, 7, cz, 3, { spokes: 3, w: 0.8 });
    wheel(W_R0, W_R1, 7, cz, 3, { spokes: 3, w: 0.8 });
  }
  const TW = { tyre: IRON_D, rim: IRON_M, spoke: IRON_M, hub: BRASS_D, spokes: 3, w: 0.8 };
  for (const cz of [-19, -23, -32, -36]) {     // tender wheels
    wheel(W_L0, W_L1, 7, cz, 3, TW);
    wheel(W_R0, W_R1, 7, cz, 3, TW);
  }

  /* ============ 4. WHEEL SPLASHES (boiler casing over drivers) ============ */
  for (const cz of DC) {
    for (const x of [W_L1, W_R1]) {
      for (let dz = -6; dz <= 6; dz++) {
        const y = 9 + Math.round(Math.sqrt(Math.max(0, 36 - dz * dz)));
        S(x, y, cz + dz, CH_A, 'matte');
        if (Math.abs(dz) >= 5) { S(x, y - 1, cz + dz, CH_A, 'matte'); S(x, y - 2, cz + dz, CH_B, 'matte'); }
      }
      S(x, 15, cz, BRASS_D, 'metal');          // splash finial
    }
  }

  /* ============ 5. SIDE RODS & VALVE GEAR (both sides) ============ */
  for (const s of [-1, 1]) {
    const x = s * 8;
    for (const cz of DC) B(x, 10, cz - 3, x, 11, cz - 1, BRASS, 'metal');   // crank pins
    for (let z = -7; z <= 5; z++) { S(x, 10, z, STEEL_L, 'metal'); S(x, 11, z, STEEL_L, 'metal'); } // coupling rod
    for (let z = 5; z <= 12; z++) { S(x, 11, z, STEEL_L, 'metal'); S(x, 12, z, STEEL, 'metal'); }   // main rod
    B(x, 9, 11, x, 12, 13, STEEL, 'metal');                                 // crosshead
    L(x, 11, 13, x, 11, 16, STEEL_L, 'metal');                              // piston rod
    L(x, 7, 17, x, 7, 22, STEEL, 'metal');                                  // bogie tie rod
    // steam cylinder + brass covers
    B(x, 7, 15, x + s, 14, 20, CH_B, 'metal');
    B(x, 9, 20, x + s, 12, 20, BRASS_D, 'metal');
    B(x, 8, 15, x + s, 13, 15, BRASS_D, 'metal');
    Y(x + s / 2 | 0, 14, 18, 1, 1, BRASS, 'metal');
  }

  /* ============ 6. PILOT BEAM, COWCATCHER, STEPS ============ */
  B(-8, 4, 21, 8, 16, 21, IRON_D, 'metal');
  for (let z = 22; z <= 27; z++) {
    const t = z - 22;
    for (let x = -8; x <= 8; x++) {
      const ax = Math.abs(x);
      const yTop = Math.round(17 - 2.1 * t - ax);
      if (yTop < 4) continue;
      for (let y = 4; y <= yTop; y++) S(x, y, z, (t % 2 === 0) ? IRON_D : IRON_M, 'metal');
      S(x, yTop, z, IRON_L, 'metal');
    }
  }
  for (const s of [-1, 1]) {
    L(s * 8, 5, 21, s * 8, 15, 19, IRON_L, 'metal');     // pilot braces
    B(s * 8, 5, 2, s * 8, 6, 4, WOOD_D, 'matte');        // steps
    B(s * 8, 9, 1, s * 8, 10, 3, WOOD_D, 'matte');
  }

  /* ============ 7. BOILER, FIREBOX, FITTINGS, STACK ============ */
  const BCY = 18, BR = 5;
  function hBoiler(z0, z1, c) {
    const rr = (BR + 0.25) * (BR + 0.25);
    for (let z = z0; z <= z1; z++) for (let dx = -BR; dx <= BR; dx++) for (let dy = -BR; dy <= BR; dy++)
      if (dx * dx + dy * dy <= rr) S(dx, BCY + dy, z, c, 'matte');
  }
  // rear firebox casing (boxy) + boiler barrel + smokebox
  B(-5, 13, -2, 5, 23, 2, CH_A, 'matte');
  hBoiler(0, 21, CH_A);
  for (let z = 17; z <= 21; z++) hBoiler(z, z, CH_B);
  // brass boiler bands
  bandZ(4, BCY, 6, 5, BRASS_D, 'metal');
  bandZ(11, BCY, 6, 5, BRASS_D, 'metal');
  bandZ(17, BCY, 6, 5, BRASS_D, 'metal');
  // smokebox front detail
  for (let dx = -BR; dx <= BR; dx++) for (let dy = -BR; dy <= BR; dy++) {
    const d = dx * dx + dy * dy;
    if (d <= BR * BR) S(dx, BCY + dy, 21, d <= 16 ? CH_A : CH_C, 'matte');
  }
  for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) if (dx * dx + dy * dy <= 4) S(dx, BCY + dy, 22, CH_C, 'metal');
  B(-2, BCY, 22, 2, BCY, 22, IRON_L, 'metal');            // door dart
  S(5, BCY - 1, 21, IRON_L, 'metal'); S(5, BCY + 1, 21, IRON_L, 'metal'); // hinges
  // steam dome (brass)
  Y(0, 20, 14, 4, 2, BRASS, 'metal');
  Y(0, 22, 14, 3, 2, BRASS_L, 'metal');
  Y(0, 24, 14, 2, 1, BRASS, 'metal');
  Y(0, 25, 14, 1, 1, BRASS_L, 'metal');
  // sand dome (dark with brass cap)
  Y(0, 20, 7, 4, 2, CH_B, 'matte');
  Y(0, 22, 7, 3, 2, CH_C, 'matte');
  bandZ(7, BCY, 4, 3, BRASS_D, 'metal');
  Y(0, 24, 7, 2, 1, BRASS, 'metal');
  // bell
  B(-1, 22, 2, 1, 24, 4, BRASS, 'metal'); S(0, 25, 3, IRON_M, 'metal'); S(-1, 25, 2, IRON_M, 'metal'); S(1, 25, 4, IRON_M, 'metal');
  // whistle + safety valve
  Y(-1, 22, 1, 1, 2, BRASS, 'metal'); Y(1, 22, 1, 1, 2, BRASS, 'metal'); B(-2, 21, 0, 2, 21, 2, BRASS_D, 'metal');
  Y(3, 20, 5, 1, 3, BRASS_L, 'metal');
  // blower & feed pipes along the boiler top
  L(-3, 22, 1, -3, 22, 19, BRASS_D, 'metal'); L(3, 22, 1, 3, 22, 19, BRASS_D, 'metal');
  // flared smokestack
  Y(0, 20, 19, 4, 2, IRON_M, 'metal');
  Y(0, 22, 19, 2, 4, IRON_D, 'metal');
  Y(0, 26, 19, 3, 2, IRON_D, 'metal');
  Y(0, 28, 19, 3, 1, COPPER, 'metal');
  for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++)
    if (dx * dx + dz * dz <= 6 && dx * dx + dz * dz >= 1) S(dx, 29, 19 + dz, CH_C, 'metal'); // arrestor rim
  // running boards (wood)
  for (let z = -1; z <= 14; z++) {
    const wc = (z % 3 === 0) ? WOOD_D : ((z % 3 === 1) ? WOOD : WOOD_L);
    for (const x of [-6, -5, 5, 6]) S(x, 15, z, wc, 'matte');
    if (z % 3 === 1) { S(-5, 15, z, WOOD_D, 'matte'); S(5, 15, z, WOOD_D, 'matte'); }
  }
  // brass handrails
  for (const s of [-1, 1]) {
    L(s * 7, 19, 1, s * 7, 19, 20, BRASS, 'metal');
    for (let z = 2; z <= 20; z += 3) L(s * 4, 17, z, s * 7, 19, z, BRASS_D, 'metal');
  }

  /* ============ 8. FRONT HEADLAMP (emissive) ============ */
  B(-1, 22, 20, 1, 24, 21, IRON_M, 'metal');
  B(-1, 24, 21, 1, 26, 23, BRASS, 'metal');
  v.clear(0, 25, 23); S(0, 25, 23, '#ffd98a', 'emissive');
  v.clear(0, 25, 22); S(0, 25, 22, '#fff3d4', 'emissive');
  for (const s of [-1, 1]) { // small marker lamps on the beam
    S(s * 6, 12, 22, BRASS_L, 'metal'); S(s * 6, 13, 22, '#ffdf9b', 'emissive');
  }

  /* ============ 9. CAB (glass windows + arched roof) ============ */
  B(-8, 15, -13, -8, 24, -1, GRN, 'matte');
  B(8, 15, -13, 8, 24, -1, GRN, 'matte');
  B(-8, 15, -1, 8, 24, -1, GRN, 'matte');
  B(-8, 15, -13, 8, 24, -13, GRN, 'matte');
  B(-7, 15, -12, 7, 15, -2, WOOD_D, 'matte');           // footplate
  B(-6, 16, -13, 6, 16, -12, IRON_M, 'metal');
  // lining + number plate
  for (const s of [-1, 1]) {
    B(s * 8, 18, -12, s * 8, 18, -2, RED_D, 'matte');
    B(s * 8, 16, -3, s * 8, 17, -2, BRASS_D, 'metal');
    // windows
    B(s * 8, 19, -11, s * 8, 23, -5, GLASS, 'glass');
    B(s * 8, 19, -3, s * 8, 22, -2, GLASS, 'glass');
    B(s * 8, 18, -11, s * 8, 18, -5, WOOD_L, 'matte');  // sill
    B(s * 8, 24, -11, s * 8, 24, -5, WOOD_L, 'matte');  // header
    B(s * 8, 19, -4, s * 8, 22, -4, WOOD_L, 'matte');   // mullion
    // grab irons / ladder
    L(s * 9, 15, -3, s * 9, 24, -3, IRON_L, 'metal');
    for (let y = 16; y <= 23; y += 2) L(s * 9, y, -3, s * 9, y, -5, IRON_L, 'metal');
    // cab lanterns (emissive)
    const ly = 22, lz = -11;
    S(s * 9, ly, lz, '#ffe2a4', 'emissive');
    S(s * 9, ly - 1, lz, BRASS_L, 'metal'); S(s * 9, ly + 1, lz, BRASS_L, 'metal');
    S(s * 9, ly, lz - 1, BRASS_D, 'metal'); S(s * 9, ly, lz + 1, BRASS_D, 'metal');
  }
  // rear window
  B(-3, 19, -13, 3, 23, -13, GLASS, 'glass');
  B(-4, 18, -13, 4, 18, -13, WOOD_L, 'matte'); B(-4, 24, -13, 4, 24, -13, WOOD_L, 'matte');
  // interior: firebox door, gauges, seat, controls
  B(-3, 16, -1, 3, 23, -1, IRON_M, 'metal');
  for (let dx = -3; dx <= 3; dx++) { S(dx, 16, -1, BRASS_D, 'metal'); S(dx, 23, -1, BRASS_D, 'metal'); }
  S(0, 20, -2, BRASS_L, 'metal'); S(-4, 21, -2, BRASS_L, 'metal'); S(4, 21, -2, BRASS, 'metal');
  B(3, 16, -12, 6, 18, -9, WOOD_D, 'matte');            // engineer's seat
  L(3, 16, -7, 3, 21, -5, BRASS, 'metal'); S(3, 21, -5, BRASS_L, 'metal'); // regulator lever
  B(-6, 16, -7, -4, 17, -6, IRON_L, 'metal');           // injector control
  // arched cab roof
  for (let z = -14; z <= 0; z++) {
    for (let dx = -9; dx <= 9; dx++) {
      const y = 12 + Math.round(Math.sqrt(Math.max(0, 225 - dx * dx)));
      S(dx, y, z, GRN_D, 'matte');
      if (z === -14 || z === 0) S(dx, y, z, GRN_L, 'matte');
    }
    S(-9, 23, z, IRON_M, 'metal'); S(9, 23, z, IRN = IRON_M, 'metal'); // gutters
  }
  for (const z of [-5, -10]) for (let dx = -9; dx <= 9; dx++) {
    const y = 12 + Math.round(Math.sqrt(Math.max(0, 225 - dx * dx)));
    S(dx, y - 1, z, GRN, 'matte');
  }
  B(-1, 25, -7, 1, 25, -7, BRASS_D, 'metal');           // roof ventilator

  /* ============ 10. COAL TENDER ============ */
  const TZ0 = -41, TZ1 = -15;
  B(-7, 11, TZ0, -7, 17, TZ1, GRN, 'matte');
  B(7, 11, TZ0, 7, 17, TZ1, GRN, 'matte');
  B(-7, 11, TZ0, 7, 17, TZ0, GRN, 'matte');
  B(-7, 11, TZ1, 7, 17, TZ1, GRN, 'matte');
  B(-6, 11, TZ0 + 1, 6, 11, TZ1 - 1, WOOD_D, 'matte');
  // corner straps + rivets
  for (const s of [-1, 1]) {
    for (const z of [TZ0 + 1, -27, -16]) for (let y = 11; y <= 17; y++) S(s * 7, y, z, IRON_M, 'metal');
    for (let z = TZ0 + 1; z <= TZ1 - 1; z += 3) { S(s * 7, 11, z, BRASS_D, 'metal'); S(s * 7, 17, z, BRASS_D, 'metal'); }
    B(s * 7, 12, -40, s * 7, 12, -28, RED_D, 'matte');  // lining stripe
  }
  // water tank deck + fittings
  B(-6, 16, -26, 6, 16, -16, GRN_L, 'matte');
  B(-1, 17, -23, 1, 19, -21, BRASS, 'metal');
  S(0, 20, -22, BRASS_L, 'metal');
  B(3, 16, -20, 4, 17, -19, IRON_M, 'metal');
  L(-4, 17, -17, -2, 17, -17, BRASS_D, 'metal');
  // heaped coal bunker
  for (let x = -6; x <= 6; x++) {
    for (let z = -40; z <= -27; z++) {
      const nx = 1 - Math.pow(Math.abs(x) / 6.5, 2);
      const nz = 1 - Math.pow(Math.abs(z + 33.5) / 6.6, 2);
      const h = Math.min(20, 13 + Math.round(5.2 * nx * nz + (R() * 2.4 - 1.2)));
      for (let y = 12; y <= h; y++) {
        const c = R() < 0.05 ? '#4a4c52' : pick(COALC);
        S(x, y, z, c, (R() < 0.04) ? 'metal' : 'matte');
      }
      if (R() < 0.12) S(x, h + 1, z, '#2a2b30', 'matte');
    }
  }
  L(2, 17, -30, 4, 21, -29, STEEL, 'metal');            // spade handle
  S(4, 21, -29, STEEL_L, 'metal');
  // tender number
  const FONT = {
    '0': ['###', '#.#', '#.#', '#.#', '###'], '1': ['.#.', '##.', '.#.', '.#.', '###'],
    '2': ['###', '..#', '###', '#..', '###'], '3': ['###', '..#', '###', '..#', '###'],
    '4': ['#.#', '#.#', '###', '..#', '..#'], '5': ['###', '#..', '###', '..#', '###'],
    '6': ['###', '#..', '###', '#.#', '###'], '7': ['###', '..#', '.#.', '.#.', '.#.'],
    '8': ['###', '#.#', '###', '#.#', '###'], '9': ['###', '#.#', '###', '..#', '###']
  };
  function digits(str, x, y0, z0, step) {
    let z = z0;
    for (let i = 0; i < str.length; i++) {
      const g = FONT[str[i]]; if (!g) { z += step * 4; continue; }
      for (let col = 0; col < 3; col++) {
        const gc = step > 0 ? col : 2 - col;
        for (let row = 0; row < 5; row++) if (g[row][gc] === '#') S(x, y0 + 4 - row, z + step * col, BRASS, 'metal');
      }
      z += step * 4;
    }
  }
  digits('1893', -7, 12, -40, 1);
  digits('1893', 7, 12, -25, -1);
  // rear ladder, coupler, brake wheel
  for (const s of [-1, 1]) { L(s * 3, 11, -42, s * 3, 16, -42, IRON_L, 'metal'); }
  for (let y = 11; y <= 16; y += 2) L(-3, y, -42, 3, y, -42, IRON_L, 'metal');
  B(-1, 10, -14, 1, 12, -14, IRON_M, 'metal');
  B(-2, 10, -15, 2, 11, -15, IRON_M, 'metal');
  L(4, 13, -15, 4, 13, -13, BRASS_D, 'metal');
  for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) {
    const d = dx * dx + dy * dy;
    if (d <= 5 && d >= 2) S(dx, 19 + dy, -16, BRASS, 'metal');
  }
  S(0, 19, -16, BRASS_L, 'metal');
  // tail lamp (emissive red)
  L(0, 17, -41, 0, 20, -43, IRON_M, 'metal');
  B(-1, 21, -44, 1, 23, -44, BRASS_D, 'metal');
  v.clear(0, 22, -44); S(0, 22, -44, '#ff5f45', 'emissive');
  S(0, 22, -45, '#ff8a72', 'emissive');

  /* ============ 11. STEAM PLUME ============ */
  const puffCol = [STW, STW, STW, ST1, ST1, ST2];
  for (let i = 0; i < 34; i++) {
    const t = i / 33;
    const cx = Math.round(-1 - 9 * t * t * t + Math.sin(i * 1.3) * 1.3 * t);
    const cy = Math.round(30 + t * 31 + Math.sin(i * 2.1) * 2.2);
    const cz = Math.round(19 - 26 * t - 23 * t * t);
    const r = Math.max(1, Math.round(1.4 + 5.8 * t * t + (R() < 0.35 ? 1 : 0)));
    v.sphere(cx, cy, cz, r, pick(puffCol), 'matte');
  }
  for (let i = 0; i < 120; i++) {
    const t = Math.pow(R(), 0.7);
    const bcy = 30 + t * 31, bcz = 19 - 26 * t - 23 * t * t;
    const ang = R() * Math.PI * 2, rad = (2 + 7 * t * t) * Math.pow(R(), 0.35);
    const cx = Math.round(-1 - 9 * t * t * t + Math.cos(ang) * rad);
    const cy = Math.round(bcy + Math.sin(ang * 1.7) * rad * 0.65);
    const cz = Math.round(bcz + Math.sin(ang) * rad);
    if (cy > 26) v.sphere(cx, cy, cz, 1 + (R() < 0.4 ? 1 : 0), R() < 0.4 ? ST1 : (R() < 0.5 ? ST2 : STW), 'matte');
  }
  for (let i = 0; i < 26; i++) {                       // wispy translucent edges
    const t = 0.35 + R() * 0.6;
    const ang = R() * Math.PI * 2, rad = 4 + 8 * t;
    const cx = Math.round(-1 - 9 * t * t * t + Math.cos(ang) * rad);
    const cy = Math.round(30 + t * 31 + 3 + Math.sin(ang * 1.3) * rad * 0.5);
    const cz = Math.round(19 - 26 * t - 23 * t * t + Math.sin(ang) * rad);
    v.sphere(cx, cy, cz, 1, R() < 0.6 ? ST3 : ST2, 'glass');
  }
  // small live steams: cylinder cocks + whistle
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++)
    v.sphere(Math.round(s * 7 - s * i), 12 - i * 0.5, 11 - i * 2, 1, i % 2 ? ST1 : ST2, 'matte');
  for (let i = 0; i < 5; i++) v.sphere(Math.round(-1 - 1.4 * i), 23 + i, 1 + i, 1, i % 2 ? STW : ST1, 'matte');
}
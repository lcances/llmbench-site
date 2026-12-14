function build(v) {
  const R = Math.random;
  const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const pick = (a) => a[(R() * a.length) | 0];
  const ch = (p) => R() < p;

  /* ---------------- palette ---------------- */
  const SNOW = "#e9f1fa", SNOWW = "#ffffff", SNOWS = "#d1dcec";
  const ICE = "#c8e5f8";
  const ROCK = "#6c6357", ROCKD = "#4d453d", ROCKL = "#8a8073";
  const TIMB = "#4c3625", TIMBD = "#33231a", TIMBL = "#6e4d32";
  const PLAS = "#f2e5ca", PLASS = "#dbc8a4";
  const WOOD = "#b3854f", WOODD = "#7c5733";
  const SHNG = "#39302a", SHNGL = "#4c3f34";
  const GLOW = "#ffc35a", GLOWS = "#ffe6b0";
  const IRON = "#3b3b42";
  const GRN1 = "#1d4a2b", GRN2 = "#2a6337", GRN3 = "#153821";
  const TRUNK = "#4a3323";
  const stoneCol = () => pick([ROCKL, ROCK, ROCK, ROCKD, ROCK]);

  /* ---------------- terrain ---------------- */
  function th(x, z) {
    if (Math.abs(x) <= 27 && Math.abs(z) <= 20) return 0;
    let h = 1.4 * Math.sin(x * 0.12) + 1.1 * Math.cos(z * 0.14) + 0.8 * Math.sin((x + z) * 0.08);
    const d1 = Math.hypot((x + 30) / 25, (z + 34) / 22);
    if (d1 < 1) h += (1 - d1) * 10;
    const d2 = Math.hypot((x - 34) / 23, (z + 36) / 24);
    if (d2 < 1) h += (1 - d2) * 8;
    const d3 = Math.hypot((x + 4) / 32, (z + 41) / 15);
    if (d3 < 1) h += (1 - d3) * 5;
    return Math.max(-2, Math.min(13, Math.round(h)));
  }
  const RX = 46, RZ = 38;
  for (let x = -RX; x <= RX; x++) {
    for (let z = -RZ; z <= RZ; z++) {
      const wob = 0.05 * Math.sin(x * 0.5) + 0.05 * Math.cos(z * 0.44);
      if (Math.hypot(x / RX, z / RZ) > 1 + wob) continue;
      const h = th(x, z);
      const bot = Math.max(-3, h - 3);
      for (let y = bot; y <= h; y++) {
        let c;
        if (y === h) c = (h > 6 && ch(0.45)) ? ROCKL : (ch(0.25) ? SNOWW : SNOW);
        else if (y === h - 1) c = SNOWS;
        else if (y === h - 2) c = ch(0.5) ? ROCKL : ROCK;
        else c = ROCKD;
        v.set(x, y, z, c);
      }
    }
  }
  // soft drifts
  for (let i = 0; i < 130; i++) {
    const x = ri(-44, 44), z = ri(-36, 36);
    if (Math.abs(x) <= 26 && Math.abs(z) <= 19) continue;
    if (Math.hypot(x / RX, z / RZ) > 0.95) continue;
    v.sphere(x, th(x, z), z, 1.2 + R() * 1.1, ch(0.5) ? SNOW : SNOWW);
  }

  /* ---------------- stone foundation ---------------- */
  function stoneShell(x0, y0, z0, x1, y1, z1) {
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++)
        for (let z = z0; z <= z1; z++) {
          if (y !== y0 && y !== y1 && x !== x0 && x !== x1 && z !== z0 && z !== z1) continue;
          v.set(x, y, z, stoneCol());
        }
  }
  stoneShell(-24, 1, -17, 24, 2, 17);
  for (let x = -24; x <= 24; x++) for (let z = -17; z <= 17; z++) v.set(x, 2, z, stoneCol());
  stoneShell(-22, 3, -15, 22, 4, 15);
  for (let x = -22; x <= 22; x++) for (let z = -15; z <= 15; z++) v.set(x, 4, z, stoneCol());
  // mortar accents
  for (let i = 0; i < 120; i++) {
    const x = ri(-24, 24), z = pick([17, -17]);
    v.set(x, ri(1, 2), z, ROCKD);
  }

  /* ---------------- front wooden steps ---------------- */
  for (let z = 18; z <= 21; z++) for (let x = -5; x <= 5; x++) v.set(x, 1, z, (z % 2) ? WOOD : WOODD);
  for (let z = 16; z <= 17; z++) for (let x = -5; x <= 5; x++) v.set(x, 3, z, (z % 2) ? WOOD : WOODD);
  for (const sx of [-6, 6]) {
    for (let z = 18; z <= 21; z++) for (let y = 1; y <= 2; y++) v.set(sx, y, z, TIMBD);
    v.set(sx, 3, 21, TIMBD);
    v.line(sx, 2, 21, sx, 5, 16, TIMB);
  }
  // back stoop
  for (let x = -4; x <= 4; x++) for (let z = -18; z <= -20; z++) v.set(x, 1, z, stoneCol());

  /* ---------------- ground floor slab + walls ---------------- */
  for (let x = -21; x <= 21; x++) for (let z = -14; z <= 14; z++) v.set(x, 5, z, (z % 2) ? WOOD : WOODD);
  const WX = 20, WZ = 13;
  function ring(y, c) {
    for (let x = -WX; x <= WX; x++) { v.set(x, y, WZ, c); v.set(x, y, -WZ, c); }
    for (let z = -WZ; z <= WZ; z++) { v.set(-WX, y, z, c); v.set(WX, y, z, c); }
  }
  for (let y = 5; y <= 14; y++) ring(y, ch(0.12) ? PLASS : PLAS);
  for (let y = 5; y <= 6; y++) ring(y, stoneCol());
  // mid band
  for (let y = 13; y <= 14; y++) ring(y, TIMB);
  for (let x = -WX; x <= WX; x++) { v.set(x, 5, WZ, TIMB); v.set(x, 5, -WZ, TIMB); }
  for (let z = -WZ; z <= WZ; z++) { v.set(-WX, 5, z, TIMB); v.set(WX, 5, z, TIMB); }
  // corner posts
  for (const sx of [-WX, WX]) for (const sz of [-WZ, WZ]) for (let y = 5; y <= 29; y++) v.set(sx, y, sz, TIMBD);
  // facade posts
  for (const px of [-12, -4, 4, 12]) {
    for (let y = 5; y <= 29; y++) { v.set(px, y, WZ, TIMB); v.set(px, y, -WZ, TIMB); }
  }
  for (const pz of [-5, 5]) {
    for (let y = 5; y <= 29; y++) { v.set(-WX, y, pz, TIMB); v.set(WX, y, pz, TIMB); }
  }
  // knee wall under the eaves
  for (let y = 26; y <= 29; y++) ring(y, PLAS);
  ring(26, TIMB); ring(29, TIMBD);

  /* ---------------- windows ---------------- */
  function paneZ(x0, x1, y0, y1, z, sill) {
    const d = z > 0 ? 1 : -1;
    const cx = (x0 + x1) >> 1, cy = (y0 + y1) >> 1;
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
      const edge = (x === x0 || x === x1 || y === y0 || y === y1);
      if (edge) v.set(x, y, z, TIMBD);
      else v.set(x, y, z, ch(0.7) ? GLOW : GLOWS, "emissive");
    }
    for (let y = y0; y <= y1; y++) v.set(cx, y, z, TIMBD);
    for (let x = x0; x <= x1; x++) v.set(x, cy, z, TIMBD);
    for (let x = x0 - 1; x <= x1 + 1; x++) v.set(x, y1 + 1, z, TIMB);
    if (sill) for (let x = x0 - 1; x <= x1 + 1; x++) v.set(x, y0 - 1, z + d, WOODD);
  }
  function paneX(z0, z1, y0, y1, x, sill) {
    const d = x > 0 ? 1 : -1;
    const cz = (z0 + z1) >> 1, cy = (y0 + y1) >> 1;
    for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) {
      const edge = (z === z0 || z === z1 || y === y0 || y === y1);
      if (edge) v.set(x, y, z, TIMBD);
      else v.set(x, y, z, ch(0.7) ? GLOW : GLOWS, "emissive");
    }
    for (let y = y0; y <= y1; y++) v.set(x, y, cz, TIMBD);
    for (let z = z0; z <= z1; z++) v.set(x, cy, z, TIMBD);
    for (let z = z0 - 1; z <= z1 + 1; z++) v.set(x, y1 + 1, z, TIMB);
    if (sill) for (let z = z0 - 1; z <= z1 + 1; z++) v.set(x + d, y0 - 1, z, WOODD);
  }
  // ground floor
  paneZ(-18, -14, 8, 13, WZ, false); paneZ(14, 18, 8, 13, WZ, false);
  paneZ(-10, -6, 8, 13, WZ, true); paneZ(6, 10, 8, 13, WZ, true);
  paneZ(-18, -14, 8, 13, -WZ, true); paneZ(14, 18, 8, 13, -WZ, true);
  paneZ(-12, -8, 8, 13, -WZ, true); paneZ(8, 12, 8, 13, -WZ, true);
  paneX(-11, -7, 8, 13, -WX, true); paneX(7, 11, 8, 13, -WX, true);
  paneX(-11, -7, 8, 13, WX, true); paneX(7, 11, 8, 13, WX, true);
  // flower boxes under the front ground windows
  for (const bx of [-18, 14]) {
    for (let x = bx; x <= bx + 4; x++) {
      v.set(x, 6, 14, WOODD);
      v.set(x, 7, 14, ch(0.55) ? GRN2 : (ch(0.5) ? "#c8352f" : "#e0574a"));
      if (ch(0.5)) v.set(x, 8, 14, GRN1);
    }
  }

  /* ---------------- balcony slab + railing ---------------- */
  for (let x = -22; x <= 22; x++) for (let z = -15; z <= 17; z++) v.set(x, 15, z, (z % 2) ? WOOD : WOODD);
  for (let x = -22; x <= 22; x++) { v.set(x, 14, 17, TIMBD); v.set(x, 14, -15, TIMBD); }
  for (let z = -15; z <= 17; z++) { v.set(-22, 14, z, TIMBD); v.set(22, 14, z, TIMBD); }
  for (let x = -21; x <= 21; x += 3) for (let z = 14; z <= 16; z++) v.set(x, 14, z, TIMBL);
  for (let x = -18; x <= 18; x += 9) { v.line(x, 10, WZ, x, 14, 17, TIMB); v.line(x, 10, -WZ, x, 14, -15, TIMB); }
  function railRun(dir, fixed, from, to, y0, y1) {
    const put = (a, y, c) => (dir === "x" ? v.set(a, y, fixed, c) : v.set(fixed, y, a, c));
    for (let a = from; a <= to; a++) {
      const post = ((a - from) % 8 === 0) || a === to;
      put(a, y0, TIMB); put(a, y1, TIMB);
      if (post) { for (let y = y0 + 1; y <= y1 + 1; y++) put(a, y, TIMBD); }
      else if ((a - from) % 2 === 0) for (let y = y0 + 1; y <= y1 - 1; y++) put(a, y, TIMBL);
      if (ch(0.62)) put(a, y1 + 1, SNOW);
    }
  }
  railRun("x", 17, -22, 22, 16, 19);
  railRun("x", -15, -22, 22, 16, 19);
  railRun("z", -22, -15, 17, 16, 19);
  railRun("z", 22, -15, 17, 16, 19);
  for (const sx of [-22, 22]) for (let y = 16; y <= 20; y++) { v.set(sx, y, 17, TIMBD); v.set(sx, y, -15, TIMBD); }

  /* ---------------- upper floor ---------------- */
  for (let y = 16; y <= 25; y++) ring(y, ch(0.12) ? PLASS : PLAS);
  ring(16, TIMB); ring(24, TIMB); ring(25, TIMB);
  for (let x = -12; x <= 12; x += 4) { /* noop spacing guard */ }
  // balcony door (front, upper)
  for (let x = -3; x <= 3; x++) for (let y = 16; y <= 24; y++) v.set(x, y, WZ, TIMBD);
  paneZ(-2, 2, 17, 23, WZ, false);
  for (let x = -2; x <= 2; x++) v.set(x, 24, WZ, TIMBD);
  // upper windows
  paneZ(-18, -14, 18, 23, WZ, true); paneZ(14, 18, 18, 23, WZ, true);
  paneZ(-10, -6, 18, 23, WZ, false); paneZ(6, 10, 18, 23, WZ, false);
  paneZ(-18, -14, 18, 23, -WZ, true); paneZ(14, 18, 18, 23, -WZ, true);
  paneZ(-12, -8, 18, 23, -WZ, true); paneZ(8, 12, 18, 23, -WZ, true);
  paneX(-11, -7, 18, 23, -WX, true); paneX(7, 11, 18, 23, -WX, true);
  paneX(-11, -7, 18, 23, WX, true); paneX(7, 11, 18, 23, WX, true);

  /* ---------------- main doorway ---------------- */
  const DX0 = -3, DX1 = 3, DY1 = 12;
  for (let x = DX0; x <= DX1; x++) for (let y = 5; y <= DY1; y++) v.set(x, y, WZ, GLOW, "emissive");
  for (let y = 5; y <= DY1; y++) { v.set(DX0, y, WZ, TIMBD); v.set(DX1, y, WZ, TIMBD); }
  for (let y = 5; y <= 11; y++) v.set(0, y, WZ, TIMBD);
  for (let x = DX0; x <= DX1; x++) v.set(x, 9, WZ, TIMBD);
  for (let y = 5; y <= DY1 + 1; y++) { v.set(DX0 - 1, y, WZ, TIMBD); v.set(DX1 + 1, y, WZ, TIMBD); }
  for (let x = DX0 - 1; x <= DX1 + 1; x++) v.set(x, DY1 + 1, WZ, TIMBD);
  for (let x = DX0; x <= DX1; x++) v.set(x, DY1, WZ, GLOWS, "emissive");
  // wall lantern
  v.set(6, 12, 14, IRON, "metal"); v.set(6, 11, 14, IRON, "metal");
  v.box(6, 9, 14, 6, 10, 14, GLOW, "emissive");
  v.set(6, 8, 14, IRON, "metal"); v.set(6, 11, 14, IRON, "metal");
  // second lantern by the balcony
  v.set(-6, 13, 14, IRON, "metal"); v.box(-6, 12, 14, -6, 12, 14, GLOWS, "emissive");

  /* ---------------- gable ends ---------------- */
  for (const sx of [-WX, WX]) {
    for (let z = -WZ; z <= WZ; z++) {
      const top = 42 - Math.abs(z);
      for (let y = 26; y <= top; y++) v.set(sx, y, z, ch(0.1) ? PLASS : PLAS);
      v.set(sx, top, z, TIMBD); v.set(sx, top - 1, z, TIMB);
    }
    for (let z = -12; z <= 12; z++) v.set(sx, 27, z, TIMB);
    for (let y = 27; y <= 39; y++) v.set(sx, y, 0, TIMBD);
    v.line(sx, 28, -11, sx, 38, -1, TIMB);
    v.line(sx, 28, 11, sx, 38, 1, TIMB);
    // attic window
    for (let z = -2; z <= 2; z++) for (let y = 32; y <= 35; y++) {
      const edge = (z === -2 || z === 2 || y === 32 || y === 35);
      v.set(sx, y, z, edge ? TIMBD : GLOWS, edge ? "matte" : "emissive");
    }
    v.set(sx, 33, 0, TIMBD);
    for (let z = -3; z <= 3; z++) { v.set(sx, 31, z, TIMB); v.set(sx, 36, z, TIMB); }
  }

  /* ---------------- roof ---------------- */
  const RIDGE = 43, EZ = 17;
  for (let x = -23; x <= 23; x++) {
    for (let z = -EZ; z <= EZ; z++) {
      const az = Math.abs(z);
      const y = RIDGE - az;
      const rake = Math.abs(x) === 23;
      v.set(x, y, z, rake ? TIMBD : ((x * 7 + z * 5) % 6 === 0 ? SHNGL : SHNG));
      if (az === EZ) v.set(x, y - 1, z, TIMBD);
      if (az === EZ - 1) v.set(x, y - 1, z, TIMBL);
      let d;
      if (az === 0) d = 1;
      else if (az === 1) d = 3;
      else if (az <= 4) d = 4;
      else if (az <= 8) d = 2 + ri(0, 2);
      else d = 2;
      if (az >= 2 && ch(0.18)) d += 1;
      for (let k = 1; k <= d; k++) v.set(x, y + k, z, k === d ? SNOWW : SNOW);
      // rafter tails under the eaves
      if (az >= EZ - 3 && x % 4 === 0) v.set(x, y - 1, z, TIMBL);
    }
  }
  // snow tongues sliding off the eaves
  for (let i = 0; i < 26; i++) {
    const x = ri(-22, 22), sz = ch(0.5) ? 1 : -1;
    for (let k = 1; k <= ri(1, 3); k++) v.set(x, 26 - k, sz * (EZ + 1), ch(0.6) ? SNOW : SNOWW);
  }
  // icicles
  function icicle(x, y, z, len) {
    for (let i = 0; i < len; i++) v.set(x, y - i, z, i === len - 1 ? "#e8f6ff" : ICE, "glass");
  }
  for (let x = -23; x <= 23; x++) {
    if (ch(0.42)) icicle(x, 24, EZ, ri(2, 5));
    if (ch(0.42)) icicle(x, 24, -EZ, ri(2, 5));
  }
  for (const sx of [-23, 23]) for (let z = -EZ; z <= EZ; z++) {
    const y = RIDGE - Math.abs(z);
    if (ch(0.3)) icicle(sx, y - 1, z, ri(1, 4));
  }
  for (let x = -20; x <= 20; x += 3) if (ch(0.5)) icicle(x, 14, 17, ri(1, 3));
  for (const px of [-18, 14, 6, -10]) { icicle(px, 7, 14, ri(1, 2)); }

  /* ---------------- chimney + smoke ---------------- */
  for (let y = 4; y <= 50; y++)
    for (let x = 7; x <= 12; x++)
      for (let z = -8; z <= -3; z++) v.set(x, y, z, stoneCol());
  for (let x = 6; x <= 13; x++) for (let z = -9; z <= -2; z++) { v.set(x, 51, z, stoneCol()); v.set(x, 52, z, stoneCol()); }
  for (let x = 9; x <= 10; x++) for (let z = -6; z <= -5; z++) { v.clear(x, 51, z); v.clear(x, 52, z); }
  v.box(9, 50, -6, 10, 50, -5, "#241c16");
  for (let x = 6; x <= 13; x++) for (let z = -9; z <= -2; z++) {
    if (x >= 9 && x <= 10 && z >= -6 && z <= -5) continue;
    if (ch(0.45)) v.set(x, 53, z, SNOWW);
  }
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    const cy = 55 + i;
    const cx = 9.5 + Math.sin(i * 0.44) * (1.6 + t * 6.5);
    const cz = -5.5 + Math.cos(i * 0.33) * (1.2 + t * 4.5);
    const r = 1.3 + t * 2.7;
    const col = t < 0.35 ? "#b7bcc4" : (t < 0.7 ? "#c6ccd3" : "#d6dbe1");
    const lim = Math.ceil(r);
    for (let dx = -lim; dx <= lim; dx++) for (let dy = -lim; dy <= lim; dy++) for (let dz = -lim; dz <= lim; dz++) {
      const d = Math.hypot(dx, dy, dz);
      if (d > r) continue;
      if (d > r - 1.3 && ch(0.55)) continue;
      if (d < r - 1.5 && t > 0.3 && ch(0.3)) continue;
      v.set(Math.round(cx + dx), cy + dy, Math.round(cz + dz), col);
    }
  }

  /* ---------------- firewood stack ---------------- */
  function logZ(cx, y0, z0, len) {
    for (let dz = 0; dz < len; dz++) for (let dx = -1; dx <= 1; dx++) for (let dy = 0; dy <= 2; dy++) {
      const face = dz === len - 1;
      v.set(cx + dx, y0 + dy, z0 + dz, face ? (ch(0.5) ? "#d6b27c" : "#c49f68") : (ch(0.5) ? "#6b4c31" : "#7a5837"));
    }
  }
  function logX(cz, y0, x0, len) {
    for (let dx = 0; dx < len; dx++) for (let dz = -1; dz <= 1; dz++) for (let dy = 0; dy <= 2; dy++) {
      const face = dx === len - 1;
      v.set(x0 + dx, y0 + dy, cz + dz, face ? (ch(0.5) ? "#d6b27c" : "#c49f68") : (ch(0.5) ? "#6b4c31" : "#7a5837"));
    }
  }
  const WY = Math.min(th(9, 19), th(15, 19), th(9, 24), th(15, 24)) + 1;
  logZ(9, WY, 18, 7); logZ(14, WY, 18, 7);
  logX(19, WY + 3, 8, 8); logX(23, WY + 3, 8, 8);
  logZ(11, WY + 6, 19, 5);
  for (let x = 7; x <= 16; x++) for (let z = 17; z <= 25; z++) if (ch(0.35)) v.set(x, WY + 9, z, SNOW);
  for (let x = 7; x <= 16; x++) for (const z of [17, 25]) if (ch(0.7)) v.set(x, WY - 1, z, SNOW);

  /* ---------------- snow drifts against the walls ---------------- */
  for (let x = -25; x <= 25; x++) {
    if (Math.abs(x) <= 6) continue;
    for (let k = 1; k <= 3; k++) {
      const n = 4 - k;
      for (let y = 1; y <= n; y++) {
        if (ch(0.9)) { v.set(x, y, 18 + (k - 1), SNOW); v.set(x, y, -18 - (k - 1), SNOW); }
      }
    }
  }
  for (let z = -18; z <= 18; z++) {
    for (let k = 1; k <= 3; k++) {
      const n = 4 - k;
      for (let y = 1; y <= n; y++) {
        if (ch(0.9)) { v.set(-25 - (k - 1), y, z, SNOW); v.set(25 + (k - 1), y, z, SNOW); }
      }
    }
  }
  // stepping stones down the front
  for (let i = 0; i < 9; i++) {
    const z = 22 + i * 2, x = Math.round(2 * Math.sin(i * 0.9));
    v.set(x, 1, z, ROCKL);
    if (ch(0.6)) v.set(x + 1, 1, z, ROCK);
    if (ch(0.4)) v.set(x - 1, 1, z, ch(0.5) ? SNOW : SNOWS);
  }

  /* ---------------- pines ---------------- */
  function pine(cx, cz, h) {
    const by = th(cx, cz);
    const trunkTop = by + Math.max(2, Math.round(h * 0.22));
    for (let y = by - 3; y <= trunkTop; y++) v.set(cx, y, cz, TRUNK);
    const y0 = trunkTop - 1;
    const top = by + h - 1;
    const coneH = top - y0 + 1;
    const maxR = Math.max(3, Math.round(h * 0.25));
    const cells = [];
    for (let i = 0; i < coneH; i++) {
      const t = coneH > 1 ? i / (coneH - 1) : 0;
      const r = maxR * Math.pow(1 - t, 0.72);
      const yy = y0 + i;
      const lim = Math.ceil(r) + 1;
      for (let dx = -lim; dx <= lim; dx++) for (let dz = -lim; dz <= lim; dz++) {
        const d = Math.hypot(dx, dz);
        if (d > r + 0.3) continue;
        if (d > r - 1.1 && ch(0.4)) continue;
        const px = cx + dx, pz = cz + dz;
        v.set(px, yy, pz, pick([GRN1, GRN2, GRN2, GRN3]));
        cells.push([px, yy, pz]);
      }
    }
    const occ = new Set();
    for (const c of cells) occ.add(c[0] + "|" + c[1] + "|" + c[2]);
    for (const c of cells) {
      if (occ.has(c[0] + "|" + (c[1] + 1) + "|" + c[2])) continue;
      if (ch(0.62)) v.set(c[0], c[1] + 1, c[2], ch(0.45) ? SNOWW : SNOW);
    }
    v.sphere(cx, by, cz, 2.2, SNOW);
  }
  const trees = [
    [-38, 12, 24], [-32, -4, 18], [-42, -14, 22], [-36, -28, 16],
    [37, 8, 23], [32, -8, 18], [41, -17, 21], [34, 22, 15],
    [-14, -31, 19], [16, -33, 17], [-26, 23, 14], [28, 24, 13]
  ];
  for (const t of trees) pine(t[0], t[1], t[2]);

  /* ---------------- boulders + signpost ---------------- */
  for (const b of [[-30, 21, 2.4], [26, -24, 2.8], [40, 3, 2.2], [-44, -6, 2.6], [20, 27, 1.9]]) {
    const by = th(b[0], b[1]);
    for (let dx = -3; dx <= 3; dx++) for (let dy = 0; dy <= 3; dy++) for (let dz = -3; dz <= 3; dz++) {
      if (Math.hypot(dx, dy * 1.3, dz) > b[2]) continue;
      v.set(b[0] + dx, by + dy, b[1] + dz, ch(0.5) ? ROCK : (ch(0.5) ? ROCKL : ROCKD));
    }
    v.sphere(b[0], by + Math.round(b[2]) - 1, b[1], b[2] * 0.75, SNOWW);
  }
  for (let y = 1; y <= 6; y++) v.set(8, y, 26, TIMBD);
  v.box(6, 5, 26, 11, 6, 26, WOODD);
  v.box(6, 7, 26, 11, 7, 26, SNOW);
}
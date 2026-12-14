function build(v) {
  "use strict";
  var WX = -4, WZ = -4; // windmill center

  function dOf(x, z) {
    return Math.pow(Math.abs(x) / 15.5, 1.4) + Math.pow(Math.abs(z) / 19.5, 1.4);
  }
  function topOf(x, z) {
    var d = dOf(x, z);
    return d <= 0.3 ? 2 : d <= 0.62 ? 1 : 0; // terraced top: 2 / 1 / 0
  }
  function inPool(px, pz) {
    return (px - 7) * (px - 7) + (pz - 11) * (pz - 11) <= 10.8;
  }
  function zEdge(px) {
    var t = Math.max(0.02, 1 - Math.pow(px / 15.5, 1.4));
    return Math.round(19.5 * Math.pow(t, 1 / 1.4));
  }
  function clearZone(px, pz) {
    if (px >= -6 && px <= 4 && pz >= -2 && pz <= 18) return true; // path / door
    if (px >= 3 && px <= 12 && pz >= 7) return true;              // spring / falls
    return false;
  }

  var x, z, y, d, i;
  var rim = []; // [x, z, top, bottom] for vines / roots

  // ---------------- floating island body ----------------
  for (x = -18; x <= 18; x++) {
    for (z = -22; z <= 22; z++) {
      d = dOf(x, z);
      if (d > 1 + Math.random() * 0.1 - 0.03) continue; // irregular edge
      var top = topOf(x, z);
      var depth = (2 + 20 * Math.pow(Math.max(0, 1 - d), 1.6)) * (0.7 + Math.random() * 0.55);
      var bottom = -Math.max(2, Math.min(24, Math.round(depth)));
      if (d > 0.72) rim.push([x, z, top, bottom]);

      var gr = Math.random();
      v.set(x, top, z, d > 0.8 ? (gr < 0.15 ? "#63b452" : "#4a9439") : (gr < 0.18 ? "#63b452" : "#4f9e3d"), "matte");
      v.set(x, top - 1, z, Math.random() < 0.25 ? "#65452c" : "#6f4b2f", "matte");
      v.set(x, top - 2, z, "#65452c", "matte");
      for (y = top - 3; y >= bottom; y--) {
        var rc = Math.random();
        var col;
        if (y > -6 && Math.random() < 0.15) col = "#4d8a3a";      // moss near cliff top
        else if (rc < 0.1) col = "#635b52";
        else if (rc < 0.22) col = "#867d71";
        else if (y % 3 === 0) col = "#79695a";                    // strata band
        else col = "#7b7267";
        v.set(x, y, z, col, "matte");
      }
    }
  }

  // grass fringe spilling over the cliff edge
  for (x = -17; x <= 17; x++) {
    for (z = -20; z <= 16; z++) {
      var dd = dOf(x, z);
      if (dd >= 1.0 && dd <= 1.12 && Math.random() < 0.3)
        v.set(x, 0, z, Math.random() < 0.5 ? "#47903a" : "#3f8a34", "matte");
    }
  }

  // trailing vines down the cliff
  for (i = 0; i < 34; i++) {
    var c1 = rim[(i * 29) % rim.length];
    if (!c1 || clearZone(c1[0], c1[1])) continue;
    var len = 3 + ((i * 7) % 6);
    var vx = c1[0];
    for (var k = 1; k <= len; k++) {
      if (k > 1 && (i + k) % 4 === 0) vx += ((i + k) % 8 < 4 ? 1 : -1);
      v.set(vx, c1[2] - k, c1[1], (i + k) % 3 === 0 ? "#4d9440" : "#3a7a2c", "matte");
    }
  }
  // dangling roots under the underside
  for (i = 0; i < 34; i += 3) {
    var c2 = rim[(i * 53 + 7) % rim.length];
    if (!c2 || clearZone(c2[0], c2[1]) || c2[3] > -6) continue;
    var rl = 3 + ((i * 11) % 4);
    for (var k2 = 1; k2 <= rl; k2++) {
      v.set(c2[0], c2[3] - k2, c2[1], "#5a4632", "matte");
      if (k2 === rl - 1) v.set(c2[0] + 1, c2[3] - k2, c2[1], "#61503a", "matte");
    }
  }
  // vines hanging over the rim lip
  for (i = 0; i < 34; i++) {
    var c3 = rim[(i * 61 + 13) % rim.length];
    if (!c3 || clearZone(c3[0], c3[1]) || c3[2] !== 0) continue;
    var oz = c3[1] >= 0 ? 1 : -1;
    if (c3[1] <= -2) oz = -1;
    v.set(c3[0], c3[2], c3[1] + oz, "#4d9440", "matte");
    v.set(c3[0], c3[2] - 1, c3[1] + oz, "#3a7a2c", "matte");
  }

  // ---------------- spring, pool, waterfall ----------------
  for (x = 4; x <= 10; x++) {
    var zl = zEdge(x);
    for (z = 7; z <= zl; z++) {
      if (inPool(x, z) || (x >= 6 && x <= 9 && z >= 12) || (x === 5 && z >= 14) || (x === 10 && z >= 10)) {
        v.set(x, 0, z, Math.random() < 0.25 ? "#8ed2f2" : "#5fb8e8", "glass");
        if (inPool(x, z)) v.set(x, -1, z, "#2e5d86", "glass");
      }
    }
    v.set(x, 0, zl, "#f6fcff", "matte");   // foam at the lip
    v.set(x, -1, zl, "#eef8fe", "matte");
  }
  v.set(5, 0, 9, "#8b8578", "matte");      // pebbles in the pool
  v.set(9, 0, 13, "#8b8578", "matte");
  // cascading glass sheet over the cliff
  for (x = 5; x <= 10; x++) {
    var zcw = zEdge(x) + (Math.random() < 0.5 ? 0 : 1);
    var yEnd = -(11 + Math.floor(Math.random() * 4));
    var base = ["#4fb0e8", "#3f9ad8", "#5cbcf0"][x % 3];
    for (y = -1; y >= yEnd; y--) {
      var rw = Math.random();
      v.set(x, y, zcw, rw < 0.12 ? "#eaf7ff" : rw < 0.42 ? "#7ccaf0" : base, "glass");
    }
    // splash
    v.set(x, yEnd, zcw, "#f6fcff", "matte");
    v.set(x, yEnd - 1, zcw + 1, "#bfe6ff", "glass");
    if (Math.random() < 0.6) v.set(x + (Math.random() < 0.5 ? 1 : -1), yEnd, zcw, "#bfe6ff", "glass");
  }

  // ---------------- windmill ----------------
  // stone plinth
  for (x = WX - 5; x <= WX + 5; x++) {
    for (z = WZ - 5; z <= WZ + 5; z++) {
      var qdx = x - WX, qdz = z - WZ;
      if (qdx * qdx + qdz * qdz <= 20.3)
        v.set(x, 1, z, Math.random() < 0.3 ? "#8f887b" : "#98907f", "matte");
    }
  }
  // tapering stone tower y 2..14
  for (y = 2; y <= 14; y++) {
    var rt = 4.2 - (y - 2) * (2.2 / 12);
    for (x = WX - 5; x <= WX + 5; x++) {
      for (z = WZ - 5; z <= WZ + 5; z++) {
        var tdx = x - WX, tdz = z - WZ;
        if (tdx * tdx + tdz * tdz <= rt * rt + 0.4) {
          var sv = Math.random();
          v.set(x, y, z, sv < 0.5 ? "#b9ab92" : sv < 0.75 ? "#c5b79d" : sv < 0.92 ? "#a89a81" : "#8f8168", "matte");
        }
      }
    }
    // diagonal timber ribs
    var ro = Math.round(rt * 0.7071);
    v.set(WX + ro, y, WZ + ro, "#6a4826", "matte");
    v.set(WX - ro, y, WZ + ro, "#6a4826", "matte");
    v.set(WX + ro, y, WZ - ro, "#6a4826", "matte");
    v.set(WX - ro, y, WZ - ro, "#6a4826", "matte");
  }
  // conical shingled roof y 15..20 + apex
  for (y = 15; y <= 20; y++) {
    var rr = 4.9 - (y - 15) * 0.8;
    for (x = WX - 6; x <= WX + 6; x++) {
      for (z = WZ - 6; z <= WZ + 6; z++) {
        var rdx = x - WX, rdz = z - WZ;
        if (rdx * rdx + rdz * rdz <= rr * rr + 0.5) {
          var sh = Math.random();
          var cc = y % 2 === 1 ? (sh < 0.8 ? "#a3543a" : "#bb6a4c") : (sh < 0.8 ? "#8f4831" : "#a3543a");
          v.set(x, y, z, cc, "matte");
        }
      }
    }
  }
  v.set(WX, 21, WZ, "#5e3a26", "matte");

  // warm emissive doorway with timber frame
  for (y = 2; y <= 4; y++) {
    var rd = 4.2 - (y - 2) * (2.2 / 12);
    for (var dxo = -1; dxo <= 1; dxo++)
      v.set(WX + dxo, y, WZ + Math.round(Math.sqrt(rd * rd - dxo * dxo)), "#ffb45e", "emissive");
    v.set(WX + 2, y, WZ + Math.round(Math.sqrt(rd * rd - 4)), "#6a4826", "matte");
    v.set(WX - 2, y, WZ + Math.round(Math.sqrt(rd * rd - 4)), "#6a4826", "matte");
  }
  var rA = 4.2 - 3 * (2.2 / 12); // arch top
  v.set(WX, 5, WZ + Math.round(rA), "#ffd27a", "emissive");
  v.set(WX + 2, 5, WZ + Math.round(Math.sqrt(rA * rA - 4)), "#6a4826", "matte");
  v.set(WX - 2, 5, WZ + Math.round(Math.sqrt(rA * rA - 4)), "#6a4826", "matte");

  // arched windows (left-front, right-front, back) + small oculus
  function winAt(ang) {
    var ca = Math.cos(ang), sa = Math.sin(ang);
    for (var wy = 8; wy <= 9; wy++) {
      var rw2 = 4.2 - (wy - 2) * (2.2 / 12) - 0.35;
      v.set(Math.round(WX + rw2 * ca), wy, Math.round(WZ + rw2 * sa), "#ffd27a", "emissive");
    }
    var rw3 = 4.2 - 8 * (2.2 / 12) - 0.6;
    v.set(Math.round(WX + rw3 * ca), 10, Math.round(WZ + rw3 * sa), "#ffd27a", "emissive");
  }
  winAt(Math.PI * 0.75);
  winAt(Math.PI * 2.25);
  winAt(Math.PI);
  v.set(WX, 13, WZ + Math.round(4.2 - 11 * (2.2 / 12)), "#ffd27a", "emissive");

  // rotating hub projecting from the front face
  v.set(WX, 16, WZ + 5, "#5b6068", "metal");
  v.set(WX, 16, WZ + 6, "#6d727c", "metal");
  v.set(WX - 1, 16, WZ + 5, "#3f2c17", "matte");
  v.set(WX + 1, 16, WZ + 5, "#3f2c17", "matte");

  // four angled lattice sails: dark-wood frame, pale canvas, twisted back
  function sail(th) {
    var c = Math.cos(th), s = Math.sin(th), ly, lx;
    for (ly = 1; ly <= 6; ly++)
      v.set(WX + Math.round(-ly * s), 16 + Math.round(ly * c), WZ + 5, "#3f2c17", "matte"); // spar
    for (ly = 2; ly <= 6; ly++) {
      for (lx = 1; lx <= 4; lx++) {
        var frame = lx === 1 || lx === 4 || ly === 2 || ly === 6 || ly === 4;
        var px2 = Math.round(lx * c - ly * s);
        var py2 = Math.round(lx * s + ly * c);
        var pz2 = WZ + 5 - Math.round(lx * 0.6); // angle / twist of the cloth
        var col2 = frame ? "#5a3d1f" : (Math.random() < 0.3 ? "#e6dbc2" : "#f2e9d2");
        v.set(WX + px2, 16 + py2, pz2, col2, "matte");
      }
    }
  }
  sail(Math.PI * 0.25);
  sail(Math.PI * 0.75);
  sail(Math.PI * 1.25);
  sail(Math.PI * 1.75);

  // ---------------- foliage ----------------
  function tree(tx, tz, h, lr) {
    for (var ty = 1; ty <= h; ty++) v.set(tx, ty, tz, Math.random() < 0.3 ? "#5d3f1f" : "#6a4826", "matte");
    v.set(tx + 1, h, tz, "#6a4826", "matte");
    v.sphere(tx, h + 2, tz, lr, "#3f8f38", "matte");
    v.sphere(tx + Math.max(1, Math.round(lr * 0.5)), h + 3, tz + Math.max(1, Math.round(lr * 0.4)), Math.max(1, lr - 1), "#4da343", "matte");
    v.sphere(tx, h + Math.round(lr) + 1, tz, Math.max(1, lr - 2), "#63b953", "matte");
  }
  tree(11, -9, 4, 3);     // big tree framing the back
  tree(-11, 6, 3, 2.5);   // mid tree on the west
  tree(-2, 14, 2, 2);     // small tree by the path
  v.sphere(13, 0, 1, 1.5, "#4a9440", "matte");
  v.sphere(-11, 0, 10, 1.4, "#3f8434", "matte");
  v.sphere(3, 0, 16, 1.3, "#4a9440", "matte");
  v.sphere(-7, 0, -13, 1.5, "#428a38", "matte");
  v.sphere(-9, 0, 9, 1.6, "#8b8578", "matte");   // boulders / rocks
  v.sphere(9, 1, 3, 1.0, "#7b756a", "matte");
  v.sphere(-1, 2, 5, 1.0, "#948d80", "matte");
  v.sphere(6, 0, -12, 1.3, "#847d70", "matte");

  // ---------------- cobblestone path up to the door ----------------
  function pave(px, pz) {
    var py = topOf(px, pz);
    var qv = Math.random();
    v.set(px, py, pz, qv < 0.3 ? "#a89f8c" : qv < 0.6 ? "#8c8371" : "#9a917f", "matte");
    if (Math.random() < 0.7) {
      var ox = Math.random() < 0.5 ? 1 : -1;
      v.set(px + ox, topOf(px + ox, pz), pz, Math.random() < 0.5 ? "#9a917f" : "#8c8371", "matte");
    }
  }
  function segPath(x0, z0, x1, z1) {
    var st = Math.max(Math.abs(x1 - x0), Math.abs(z1 - z0));
    for (var t = 0; t <= st; t++)
      pave(Math.round(x0 + (x1 - x0) * t / st), Math.round(z0 + (z1 - z0) * t / st));
  }
  segPath(-4, 2, -3, 5);
  segPath(-3, 5, -1, 8);
  segPath(-1, 8, 2, 14);
  segPath(2, 14, 2, 16);

  // ---------------- flowers & grass tufts ----------------
  var fcols = ["#e4574d", "#f2c94c", "#ffffff", "#d869b8", "#f2884b"];
  var planted = 0;
  for (i = 0; i < 70 && planted < 16; i++) {
    var fx = Math.round(Math.random() * 24 - 12);
    var fz = Math.round(Math.random() * 26 - 12);
    if (dOf(fx, fz) > 1 || (Math.abs(fx - WX) < 6 && Math.abs(fz - WZ) < 6)) continue;
    if (inPool(fx, fz) || (fx >= 5 && fx <= 10 && fz >= 9)) continue;
    v.set(fx, topOf(fx, fz) + 1, fz, fcols[Math.floor(Math.random() * fcols.length)], "matte");
    planted++;
  }
  var tufts = 0;
  for (i = 0; i < 90 && tufts < 40; i++) {
    var tx2 = Math.round(Math.random() * 26 - 13);
    var tz2 = Math.round(Math.random() * 30 - 15);
    if (dOf(tx2, tz2) > 1) continue;
    if (inPool(tx2, tz2) || (tx2 >= 5 && tx2 <= 10 && tz2 >= 9 && tz2 <= 17)) continue;
    v.set(tx2, topOf(tx2, tz2) + 1, tz2, "#5fb34f", "matte");
    tufts++;
  }
}
/* Standardized 3D Voxel Viewer (Three.js r149, offline, zero external deps).
 *
 * Reads model JavaScript from <script type="application/json" id="voxel-source">,
 * runs build(v) inside a deterministic seeded Math context, builds a
 * MagicaVoxel-style culled-face mesh with baked vertex AO + 4 materials
 * (matte, metal, glass, emissive), renders studio lighting + soft shadows,
 * and exposes headless capture hooks on window.__VOXEL_READY__,
 * window.__VOXEL_STATS__, and window.__VOXEL_VIEWER__.
 */
(function () {
  "use strict";

  const X_MIN = -64, X_MAX = 64;
  const Y_MIN = -32, Y_MAX = 128;
  const Z_MIN = -64, Z_MAX = 64;
  const MAX_VOXELS = 150000;

  const MAT_MATTE = 0;
  const MAT_METAL = 1;
  const MAT_GLASS = 2;
  const MAT_EMISSIVE = 3;
  const MAT_NAMES = ["matte", "metal", "glass", "emissive"];
  const MAT_MAP = {
    matte: MAT_MATTE,
    metal: MAT_METAL,
    glass: MAT_GLASS,
    emissive: MAT_EMISSIVE,
  };

  const AO_CURVE = [1.0, 0.84, 0.68, 0.50];

  const PRESETS = {
    front: { azDeg: 38, elDeg: 26 },
    back: { azDeg: 218, elDeg: 26 },
    side: { azDeg: 128, elDeg: 22 },
    top: { azDeg: 38, elDeg: 60 },
  };

  // Precompute sRGB [0..255] -> linear float lookup table so vertex colors
  // stay exact under ACESFilmicToneMapping + sRGBEncoding without allocating.
  const SRGB_TO_LINEAR = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    const c = i / 255;
    SRGB_TO_LINEAR[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function packKey(x, y, z) {
    return ((x - X_MIN) << 16) | ((y - Y_MIN) << 8) | (z - Z_MIN);
  }

  function inBounds(x, y, z) {
    return x >= X_MIN && x <= X_MAX && y >= Y_MIN && y <= Y_MAX && z >= Z_MIN && z <= Z_MAX;
  }

  function stripModuleExports(src) {
    return src
      .replace(/^\s*export\s+default\s+/gm, "")
      .replace(/^\s*export\s+(?=(?:function|const|let|var|class)\b)/gm, "");
  }

  function createBuilder() {
    const voxels = new Map();
    const colorCache = new Map();
    const tmpColor = new THREE.Color();
    let clippedVoxels = 0;

    function resolveColor(color) {
      if (color === null || color === undefined) return 0xcccccc;
      const cacheKey = typeof color === "number" ? color : String(color);
      if (colorCache.has(cacheKey)) return colorCache.get(cacheKey);
      let hex = 0xcccccc;
      try {
        tmpColor.set(color);
        hex = tmpColor.getHex(THREE.SRGBColorSpace);
      } catch (e) {
        hex = 0xcccccc;
      }
      colorCache.set(cacheKey, hex);
      return hex;
    }

    function resolveMaterial(mat) {
      if (typeof mat === "string") {
        const key = mat.toLowerCase();
        if (key in MAT_MAP) return MAT_MAP[key];
      }
      return MAT_MATTE;
    }

    function setRaw(x, y, z, rgb24, matId) {
      if (!inBounds(x, y, z)) {
        clippedVoxels++;
        return;
      }
      const key = packKey(x, y, z);
      if (!voxels.has(key) && voxels.size >= MAX_VOXELS) {
        throw new Error("Voxel limit exceeded (max " + MAX_VOXELS + ")");
      }
      voxels.set(key, (matId << 24) | (rgb24 & 0xffffff));
    }

    const api = {
      set(x, y, z, color, mat) {
        const rx = Math.round(x);
        const ry = Math.round(y);
        const rz = Math.round(z);
        if (!Number.isFinite(rx) || !Number.isFinite(ry) || !Number.isFinite(rz)) return;
        setRaw(rx, ry, rz, resolveColor(color), resolveMaterial(mat));
      },

      clear(x, y, z) {
        const rx = Math.round(x);
        const ry = Math.round(y);
        const rz = Math.round(z);
        if (!inBounds(rx, ry, rz)) return;
        voxels.delete(packKey(rx, ry, rz));
      },

      box(x0, y0, z0, x1, y1, z1, color, mat) {
        const rx0 = Math.round(x0), ry0 = Math.round(y0), rz0 = Math.round(z0);
        const rx1 = Math.round(x1), ry1 = Math.round(y1), rz1 = Math.round(z1);
        if (![rx0, ry0, rz0, rx1, ry1, rz1].every(Number.isFinite)) return;
        const ax = Math.min(rx0, rx1), bx = Math.max(rx0, rx1);
        const ay = Math.min(ry0, ry1), by = Math.max(ry0, ry1);
        const az = Math.min(rz0, rz1), bz = Math.max(rz0, rz1);

        const cx0 = Math.max(ax, X_MIN), cx1 = Math.min(bx, X_MAX);
        const cy0 = Math.max(ay, Y_MIN), cy1 = Math.min(by, Y_MAX);
        const cz0 = Math.max(az, Z_MIN), cz1 = Math.min(bz, Z_MAX);

        const total = (bx - ax + 1) * (by - ay + 1) * (bz - az + 1);
        const inside = (cx1 >= cx0 && cy1 >= cy0 && cz1 >= cz0)
          ? (cx1 - cx0 + 1) * (cy1 - cy0 + 1) * (cz1 - cz0 + 1)
          : 0;
        clippedVoxels += Math.max(0, total - inside);
        if (inside === 0) return;

        const rgb24 = resolveColor(color);
        const matId = resolveMaterial(mat);
        for (let x = cx0; x <= cx1; x++) {
          for (let y = cy0; y <= cy1; y++) {
            for (let z = cz0; z <= cz1; z++) {
              setRaw(x, y, z, rgb24, matId);
            }
          }
        }
      },

      hollowBox(x0, y0, z0, x1, y1, z1, color, mat) {
        const rx0 = Math.round(x0), ry0 = Math.round(y0), rz0 = Math.round(z0);
        const rx1 = Math.round(x1), ry1 = Math.round(y1), rz1 = Math.round(z1);
        if (![rx0, ry0, rz0, rx1, ry1, rz1].every(Number.isFinite)) return;
        const ax = Math.min(rx0, rx1), bx = Math.max(rx0, rx1);
        const ay = Math.min(ry0, ry1), by = Math.max(ry0, ry1);
        const az = Math.min(rz0, rz1), bz = Math.max(rz0, rz1);

        const cx0 = Math.max(ax, X_MIN - 1), cx1 = Math.min(bx, X_MAX + 1);
        const cy0 = Math.max(ay, Y_MIN - 1), cy1 = Math.min(by, Y_MAX + 1);
        const cz0 = Math.max(az, Z_MIN - 1), cz1 = Math.min(bz, Z_MAX + 1);
        const rgb24 = resolveColor(color);
        const matId = resolveMaterial(mat);

        for (let x = cx0; x <= cx1; x++) {
          for (let y = cy0; y <= cy1; y++) {
            for (let z = cz0; z <= cz1; z++) {
              if (x === ax || x === bx || y === ay || y === by || z === az || z === bz) {
                setRaw(x, y, z, rgb24, matId);
              }
            }
          }
        }
      },

      cylinder(cx, y0, cz, radius, height, color, mat) {
        const rcx = Math.round(cx), ry0 = Math.round(y0), rcz = Math.round(cz);
        const r = Math.max(0, Number(radius) || 0);
        const h = Math.round(height);
        if (!Number.isFinite(rcx) || !Number.isFinite(ry0) || !Number.isFinite(rcz) || h <= 0) return;
        const ir = Math.min(Math.ceil(r), 128);
        const r2 = r * r + 0.25;
        const rgb24 = resolveColor(color);
        const matId = resolveMaterial(mat);
        for (let dy = 0; dy < h; dy++) {
          const y = ry0 + dy;
          if (y < Y_MIN || y > Y_MAX) {
            for (let dx = -ir; dx <= ir; dx++) {
              for (let dz = -ir; dz <= ir; dz++) {
                if (dx * dx + dz * dz <= r2) clippedVoxels++;
              }
            }
            continue;
          }
          for (let dx = -ir; dx <= ir; dx++) {
            for (let dz = -ir; dz <= ir; dz++) {
              if (dx * dx + dz * dz <= r2) {
                setRaw(rcx + dx, y, rcz + dz, rgb24, matId);
              }
            }
          }
        }
      },

      sphere(cx, cy, cz, radius, color, mat) {
        const rcx = Math.round(cx), rcy = Math.round(cy), rcz = Math.round(cz);
        const r = Math.max(0, Number(radius) || 0);
        if (!Number.isFinite(rcx) || !Number.isFinite(rcy) || !Number.isFinite(rcz)) return;
        const ir = Math.min(Math.ceil(r), 128);
        const r2 = r * r + 0.25;
        const rgb24 = resolveColor(color);
        const matId = resolveMaterial(mat);
        for (let dx = -ir; dx <= ir; dx++) {
          for (let dy = -ir; dy <= ir; dy++) {
            for (let dz = -ir; dz <= ir; dz++) {
              if (dx * dx + dy * dy + dz * dz <= r2) {
                setRaw(rcx + dx, rcy + dy, rcz + dz, rgb24, matId);
              }
            }
          }
        }
      },

      line(x0, y0, z0, x1, y1, z1, color, mat) {
        const rx0 = Math.round(x0), ry0 = Math.round(y0), rz0 = Math.round(z0);
        const rx1 = Math.round(x1), ry1 = Math.round(y1), rz1 = Math.round(z1);
        if (![rx0, ry0, rz0, rx1, ry1, rz1].every(Number.isFinite)) return;
        const dx = rx1 - rx0, dy = ry1 - ry0, dz = rz1 - rz0;
        const steps = Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz));
        const rgb24 = resolveColor(color);
        const matId = resolveMaterial(mat);
        if (steps === 0) {
          setRaw(rx0, ry0, rz0, rgb24, matId);
          return;
        }
        const maxSteps = Math.min(steps, 1024);
        for (let i = 0; i <= maxSteps; i++) {
          const t = i / maxSteps;
          setRaw(
            Math.round(rx0 + dx * t),
            Math.round(ry0 + dy * t),
            Math.round(rz0 + dz * t),
            rgb24,
            matId
          );
        }
      },
    };

    return {
      api,
      voxels,
      getClippedCount() {
        return clippedVoxels;
      },
    };
  }

  // Face descriptors where T1 x T2 = N (CCW winding from outside).
  const FACES = [
    { nx: 1, ny: 0, nz: 0, t1x: 0, t1y: 1, t1z: 0, t2x: 0, t2y: 0, t2z: 1, shade: 0.92 },
    { nx: -1, ny: 0, nz: 0, t1x: 0, t1y: 0, t1z: 1, t2x: 0, t2y: 1, t2z: 0, shade: 0.92 },
    { nx: 0, ny: 1, nz: 0, t1x: 0, t1y: 0, t1z: 1, t2x: 1, t2y: 0, t2z: 0, shade: 1.00 },
    { nx: 0, ny: -1, nz: 0, t1x: 1, t1y: 0, t1z: 0, t2x: 0, t2y: 0, t2z: 1, shade: 0.82 },
    { nx: 0, ny: 0, nz: 1, t1x: 1, t1y: 0, t1z: 0, t2x: 0, t2y: 1, t2z: 0, shade: 0.96 },
    { nx: 0, ny: 0, nz: -1, t1x: 0, t1y: 1, t1z: 0, t2x: 1, t2y: 0, t2z: 0, shade: 0.96 },
  ];

  const CORNERS = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];

  function buildMeshesAndStats(voxels, clippedVoxels, buildError) {
    const matCounts = { matte: 0, metal: 0, glass: 0, emissive: 0 };
    const uniqueColors = new Set();
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

    for (const [key, val] of voxels.entries()) {
      const x = ((key >> 16) & 0xff) + X_MIN;
      const y = ((key >> 8) & 0xff) + Y_MIN;
      const z = (key & 0xff) + Z_MIN;
      const matId = (val >> 24) & 0x3;
      const rgb24 = val & 0xffffff;
      matCounts[MAT_NAMES[matId]]++;
      uniqueColors.add(rgb24);
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (z < minZ) minZ = z;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
      if (z > maxZ) maxZ = z;
    }

    const count = voxels.size;
    const stats = {
      voxels: count,
      unique_colors: uniqueColors.size,
      materials: matCounts,
      bounds: count > 0 ? { min: [minX, minY, minZ], max: [maxX, maxY, maxZ] } : null,
      span: count > 0 ? [maxX - minX + 1, maxY - minY + 1, maxZ - minZ + 1] : [0, 0, 0],
      clipped_voxels: clippedVoxels,
      build_error: buildError || null,
    };

    if (count === 0) {
      return { stats, group: new THREE.Group() };
    }

    const buckets = [
      { pos: [], norm: [], col: [], idx: [] },
      { pos: [], norm: [], col: [], idx: [] },
      { pos: [], norm: [], col: [], idx: [] },
      { pos: [], norm: [], col: [], idx: [] },
    ];

    function getMatAt(x, y, z) {
      if (!inBounds(x, y, z)) return -1;
      const val = voxels.get(packKey(x, y, z));
      return val === undefined ? -1 : (val >> 24) & 0x3;
    }

    function isOccluding(x, y, z) {
      const m = getMatAt(x, y, z);
      return m !== -1 && m !== MAT_GLASS ? 1 : 0;
    }

    for (const [key, val] of voxels.entries()) {
      const x = ((key >> 16) & 0xff) + X_MIN;
      const y = ((key >> 8) & 0xff) + Y_MIN;
      const z = (key & 0xff) + Z_MIN;
      const matId = (val >> 24) & 0x3;
      const rLin = SRGB_TO_LINEAR[(val >> 16) & 0xff];
      const gLin = SRGB_TO_LINEAR[(val >> 8) & 0xff];
      const bLin = SRGB_TO_LINEAR[val & 0xff];
      const bucket = buckets[matId];
      const isGlass = matId === MAT_GLASS;
      const isEmissive = matId === MAT_EMISSIVE;

      for (let f = 0; f < 6; f++) {
        const face = FACES[f];
        const nx = x + face.nx, ny = y + face.ny, nz = z + face.nz;
        const nMat = getMatAt(nx, ny, nz);
        if (nMat !== -1) {
          if (isGlass) {
            // Glass culls against any neighbor (glass or opaque) to avoid inner walls.
            continue;
          } else if (nMat !== MAT_GLASS) {
            // Opaque culls against opaque; stays visible behind glass.
            continue;
          }
        }

        const baseVertex = bucket.pos.length / 3;
        const aoFactors = [1.0, 1.0, 1.0, 1.0];

        for (let c = 0; c < 4; c++) {
          const u = CORNERS[c][0];
          const v = CORNERS[c][1];
          const px = x + 0.5 * face.nx + 0.5 * u * face.t1x + 0.5 * v * face.t2x;
          const py = y + 0.5 * face.ny + 0.5 * u * face.t1y + 0.5 * v * face.t2y;
          const pz = z + 0.5 * face.nz + 0.5 * u * face.t1z + 0.5 * v * face.t2z;
          bucket.pos.push(px, py, pz);
          bucket.norm.push(face.nx, face.ny, face.nz);

          let factor = 1.0;
          if (!isEmissive) {
            const s1 = isOccluding(nx + u * face.t1x, ny + u * face.t1y, nz + u * face.t1z);
            const s2 = isOccluding(nx + v * face.t2x, ny + v * face.t2y, nz + v * face.t2z);
            const corner = isOccluding(
              nx + u * face.t1x + v * face.t2x,
              ny + u * face.t1y + v * face.t2y,
              nz + u * face.t1z + v * face.t2z
            );
            const occ = s1 && s2 ? 3 : s1 + s2 + corner;
            aoFactors[c] = AO_CURVE[occ];
            factor = aoFactors[c] * face.shade;
          }
          bucket.col.push(rLin * factor, gLin * factor, bLin * factor);
        }

        if (aoFactors[0] + aoFactors[2] < aoFactors[1] + aoFactors[3]) {
          bucket.idx.push(
            baseVertex + 1, baseVertex + 2, baseVertex + 3,
            baseVertex + 1, baseVertex + 3, baseVertex + 0
          );
        } else {
          bucket.idx.push(
            baseVertex + 0, baseVertex + 1, baseVertex + 2,
            baseVertex + 0, baseVertex + 2, baseVertex + 3
          );
        }
      }
    }

    const materials = [
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.04 }),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.78 }),
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
      }),
      new THREE.MeshBasicMaterial({ vertexColors: true }),
    ];

    const group = new THREE.Group();
    for (let m = 0; m < 4; m++) {
      const b = buckets[m];
      if (b.idx.length === 0) continue;
      const geom = new THREE.BufferGeometry();
      geom.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3));
      geom.setAttribute("normal", new THREE.Float32BufferAttribute(b.norm, 3));
      geom.setAttribute("color", new THREE.Float32BufferAttribute(b.col, 3));
      geom.setIndex(b.idx);
      const mesh = new THREE.Mesh(geom, materials[m]);
      mesh.castShadow = m !== MAT_GLASS && m !== MAT_EMISSIVE;
      mesh.receiveShadow = m !== MAT_EMISSIVE;
      if (m === MAT_GLASS) mesh.renderOrder = 1;
      group.add(mesh);
    }

    return { stats, group };
  }

  function createHud(stats, onPreset, onToggleSpin) {
    const hud = document.createElement("div");
    hud.className = "voxel-hud";
    hud.style.cssText = [
      "position:fixed",
      "left:12px",
      "bottom:12px",
      "display:flex",
      "flex-wrap:wrap",
      "align-items:center",
      "gap:6px",
      "padding:6px 10px",
      "background:rgba(28,32,38,0.82)",
      "color:#f2f4f7",
      "border-radius:8px",
      "font:12px/1.3 system-ui,-apple-system,sans-serif",
      "backdrop-filter:blur(6px)",
      "z-index:10",
      "user-select:none",
    ].join(";");

    const btnCss = [
      "background:rgba(255,255,255,0.12)",
      "border:1px solid rgba(255,255,255,0.22)",
      "color:#f2f4f7",
      "border-radius:5px",
      "padding:3px 8px",
      "font-size:11px",
      "cursor:pointer",
    ].join(";");

    const presetNames = [
      ["front", "Front"],
      ["back", "Back"],
      ["side", "Side"],
      ["top", "Top"],
    ];
    for (const [key, label] of presetNames) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = label;
      btn.style.cssText = btnCss;
      btn.addEventListener("click", () => onPreset(key));
      hud.appendChild(btn);
    }

    const spinBtn = document.createElement("button");
    spinBtn.type = "button";
    spinBtn.textContent = "Spin";
    spinBtn.style.cssText = btnCss;
    spinBtn.addEventListener("click", () => {
      const spinning = onToggleSpin();
      spinBtn.style.background = spinning ? "rgba(74,123,166,0.85)" : "rgba(255,255,255,0.12)";
    });
    hud.appendChild(spinBtn);

    const pill = document.createElement("span");
    pill.style.cssText = "margin-left:4px;opacity:0.86;font-variant-numeric:tabular-nums;";
    const spanText = stats.voxels > 0 ? stats.span.join("×") : "empty";
    pill.textContent =
      stats.voxels.toLocaleString("en-US") +
      " voxels · " +
      spanText +
      " · " +
      stats.unique_colors +
      " colors";
    hud.appendChild(pill);

    document.body.appendChild(hud);
    return hud;
  }

  function createErrorBanner(errText) {
    const banner = document.createElement("div");
    banner.className = "voxel-error";
    banner.style.cssText = [
      "position:fixed",
      "top:12px",
      "left:12px",
      "right:12px",
      "padding:10px 14px",
      "background:rgba(166,61,61,0.94)",
      "color:#fff",
      "border-radius:6px",
      "font:13px/1.4 ui-monospace,monospace",
      "z-index:20",
      "white-space:pre-wrap",
      "word-break:break-word",
    ].join(";");
    banner.textContent = "Build error: " + errText;
    document.body.appendChild(banner);
    return banner;
  }

  function boot() {
    THREE.ColorManagement.legacyMode = false;

    const sourceEl = document.getElementById("voxel-source");
    const rawCode = sourceEl ? JSON.parse(sourceEl.textContent || '""') : "";
    const builder = createBuilder();
    const seededRandom = mulberry32(0x564f5845);
    const seededMath = Object.create(Math, {
      random: { value: seededRandom, writable: false, configurable: true },
    });

    let buildError = null;
    try {
      const body = stripModuleExports(rawCode) + "\nif (typeof build === 'function') { build(v); }";
      const fn = new Function("v", "Math", body);
      fn(builder.api, seededMath);
    } catch (err) {
      buildError = err && err.stack ? String(err.message || err) : String(err);
      console.error("voxel build error:", err);
    }

    const { stats, group } = buildMeshesAndStats(
      builder.voxels,
      builder.getClippedCount(),
      buildError
    );

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#e9eef4");

    const width = window.innerWidth || 1280;
    const height = window.innerHeight || 800;
    const fov = 36;
    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 2000);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100vw";
    renderer.domElement.style.height = "100vh";
    document.body.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xf4f8ff, 0xc8bfb0, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff6e8, 1.15);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.04;
    scene.add(keyLight);
    scene.add(keyLight.target);

    const rimLight = new THREE.DirectionalLight(0xd4e6ff, 0.40);
    scene.add(rimLight);
    scene.add(rimLight.target);

    scene.add(group);

    // Compute bounding center + radius for auto-framing & shadow frustum.
    let center = new THREE.Vector3(0, 0, 0);
    let radius = 8;
    let minY = 0;
    if (stats.bounds) {
      const bMin = stats.bounds.min;
      const bMax = stats.bounds.max;
      center.set(
        (bMin[0] + bMax[0]) * 0.5,
        (bMin[1] + bMax[1]) * 0.5,
        (bMin[2] + bMax[2]) * 0.5
      );
      const dx = (bMax[0] - bMin[0] + 1) * 0.5;
      const dy = (bMax[1] - bMin[1] + 1) * 0.5;
      const dz = (bMax[2] - bMin[2] + 1) * 0.5;
      radius = Math.max(2, Math.sqrt(dx * dx + dy * dy + dz * dz));
      minY = bMin[1];

      const groundGeom = new THREE.PlaneGeometry(radius * 12, radius * 12);
      const groundMat = new THREE.ShadowMaterial({ opacity: 0.22 });
      const ground = new THREE.Mesh(groundGeom, groundMat);
      ground.rotation.x = -Math.PI / 2;
      ground.position.set(center.x, minY - 0.5, center.z);
      ground.receiveShadow = true;
      scene.add(ground);
    }

    // Position key + rim lights around bounding sphere and tightly fit shadows.
    const lightDist = radius * 3.0;
    keyLight.position.set(center.x + lightDist * 0.65, center.y + lightDist * 0.95, center.z + lightDist * 0.55);
    keyLight.target.position.copy(center);
    keyLight.shadow.camera.left = -radius * 1.35;
    keyLight.shadow.camera.right = radius * 1.35;
    keyLight.shadow.camera.top = radius * 1.35;
    keyLight.shadow.camera.bottom = -radius * 1.35;
    keyLight.shadow.camera.near = Math.max(0.5, lightDist - radius * 2.5);
    keyLight.shadow.camera.far = lightDist + radius * 3.0;
    keyLight.shadow.camera.updateProjectionMatrix();

    rimLight.position.set(center.x - lightDist * 0.75, center.y + lightDist * 0.45, center.z - lightDist * 0.65);
    rimLight.target.position.copy(center);

    const fovRad = (fov * Math.PI) / 180;
    const defaultDist = (radius / Math.sin(fovRad / 2)) * 1.18;
    let az = (PRESETS.front.azDeg * Math.PI) / 180;
    let el = (PRESETS.front.elDeg * Math.PI) / 180;
    let dist = defaultDist;
    let autoSpin = false;

    function updateCamera() {
      const cosEl = Math.cos(el);
      camera.position.set(
        center.x + dist * cosEl * Math.sin(az),
        center.y + dist * Math.sin(el),
        center.z + dist * cosEl * Math.cos(az)
      );
      camera.lookAt(center);
    }

    function renderNow() {
      updateCamera();
      renderer.render(scene, camera);
    }

    function setPreset(name) {
      const p = PRESETS[name] || PRESETS.front;
      az = (p.azDeg * Math.PI) / 180;
      el = (p.elDeg * Math.PI) / 180;
      dist = defaultDist;
      autoSpin = false;
      renderNow();
    }

    // Orbit interaction (mouse + touch + wheel + dblclick reset).
    let dragging = false;
    let lastX = 0, lastY = 0;
    const dom = renderer.domElement;

    dom.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.setPointerCapture(e.pointerId);
    });
    dom.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      az -= dx * 0.008;
      el = Math.max(-1.45, Math.min(1.48, el + dy * 0.008));
      renderNow();
    });
    dom.addEventListener("pointerup", (e) => {
      dragging = false;
      try { dom.releasePointerCapture(e.pointerId); } catch (_) {}
    });
    dom.addEventListener("wheel", (e) => {
      e.preventDefault();
      const scale = e.deltaY > 0 ? 1.1 : 0.9;
      dist = Math.max(radius * 0.8, Math.min(radius * 12, dist * scale));
      renderNow();
    }, { passive: false });
    dom.addEventListener("dblclick", () => setPreset("front"));

    window.addEventListener("resize", () => {
      const w = window.innerWidth || 1280;
      const h = window.innerHeight || 800;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderNow();
    });

    const hud = createHud(stats, setPreset, () => {
      autoSpin = !autoSpin;
      if (autoSpin) requestAnimationFrame(tick);
      return autoSpin;
    });
    const errorBanner = buildError ? createErrorBanner(buildError) : null;

    function tick() {
      if (!autoSpin) return;
      az += 0.008;
      renderNow();
      requestAnimationFrame(tick);
    }

    renderNow();

    function setAngles(azDeg, elDeg, zoom) {
      az = (azDeg * Math.PI) / 180;
      if (typeof elDeg === "number") el = (elDeg * Math.PI) / 180;
      dist = defaultDist / (typeof zoom === "number" && zoom > 0 ? zoom : 1);
      autoSpin = false;
      renderNow();
    }

    window.__VOXEL_STATS__ = stats;
    window.__VOXEL_VIEWER__ = {
      setPreset,
      setAngles,
      setCaptureMode(enabled) {
        const display = enabled ? "none" : "flex";
        hud.style.display = display;
        if (errorBanner) errorBanner.style.display = enabled ? "none" : "block";
        renderNow();
      },
    };
    window.__VOXEL_READY__ = true;
  }

  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(boot, 0);
  });
})();

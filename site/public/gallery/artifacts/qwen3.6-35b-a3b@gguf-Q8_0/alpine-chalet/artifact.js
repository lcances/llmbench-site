function build(v) {
    // ---- Constants & Colors ----
    const CX = 0, CZ = 0; // chalet center
    const H = 10; // half-width of chalet
    const D = 8;  // half-depth of chalet
    const WALL = 2; // wall thickness

    // Palette
    const SNOW = "#f0f4f8";
    const SNOW_BLUISH = "#dde4ee";
    const SNOW_SHADE = "#e2e8f0";
    const SNOW_DRIFT = "#f5f8fc";
    const STONE = "#8a8580";
    const STONE_DARK = "#6b6560";
    const STONE_MIX = "#9a9590";
    const TIMBER = "#2e1f14";
    const TIMBER_MED = "#3d2b1f";
    const TIMBER_LITE = "#4a3728";
    const WOOD_WARM = "#b8956a";
    const WOOD_LIGHT = "#d4b896";
    const CREAM = "#f5e6c8";
    const CREAM_DARK = "#e6d5b8";
    const ROOF_SHINGLE = "#2a1f18";
    const ROOF_DARK = "#1c140f";
    const DOOR_GLOW = "#f0c040";
    const WINDOW_GLOW = "#ffdd88";
    const CHIMNEY_STONE = "#7a7570";
    const CHIMNEY_DARK = "#5a5550";
    const SMOKE = "#c8d0d8";
    const PINE = "#2d5a27";
    const PINE_DARK = "#1e3d1a";
    const PINE_LITE = "#3a7035";
    const LOG_PILE = "#8a6a40";
    const LOG_DARK = "#6a4a28";
    const EMBERS = "#ff6622";

    // ---- Helper inline for subtle variation ----
    function shade(base, variation) {
        const r = parseInt(base.slice(1,3),16);
        const g = parseInt(base.slice(3,5),16);
        const b = parseInt(base.slice(5,7),16);
        return Math.random() < variation
            ? `#${Math.max(0,Math.min(255,r+(Math.random()*40-20)|0)).toString(16).padStart(2,'0')}${Math.max(0,Math.min(255,g+(Math.random()*40-20)|0)).toString(16).padStart(2,'0')}${Math.max(0,Math.min(255,b+(Math.random()*40-20)|0)).toString(16).padStart(2,'0')}`
            : base;
    }

    // ---- 1. TERRAIN: Snowy alpine ground ----
    // Large snow base
    v.box(-30, 0, -25, 30, 0, 25, SNOW, "matte");

    // Rolling snow mounds with subtle color variation
    for (let x = -28; x <= 28; x++) {
        for (let z = -23; z <= 23; z++) {
            const dist = Math.sqrt(x*x + z*z);
            if (dist < 28) {
                const h = Math.max(0, Math.floor(Math.sin(x*0.3)*0.5 + Math.cos(z*0.4)*0.5 + Math.sin((x+z)*0.15)*0.5));
                if (h > 0) {
                    v.set(x, h, z, shade(SNOW, 0.3));
                }
                // Snow depth layers
                if (h > 1 && Math.random() < 0.6) {
                    v.set(x, h-1, z, SNOW_BLUISH);
                }
            }
        }
    }

    // Slight snow drifts around chalet base
    for (let x = -14; x <= 14; x++) {
        for (let z = -12; z <= 12; z++) {
            const dx = Math.abs(x), dz = Math.abs(z);
            const isChalet = dx < H+2 && dz < D+2;
            if (!isChalet && Math.random() < 0.25) {
                v.set(x, 0, z, shade(SNOW_DRIFT, 0.3));
            }
        }
    }

    // ---- 2. STONE FOUNDATION ----
    // Stepped foundation: tier 1 (larger)
    v.box(-H-1, 0, -D-1, H+1, 1, D+1, shade(STONE, 0.2), "matte");
    // Tier 2 (smaller, higher)
    v.box(-H, 1, -D, H, 2, D, shade(STONE_DARK, 0.2), "matte");

    // Foundation texture variation
    for (let x = -H-1; x <= H+1; x++) {
        for (let z = -D-1; z <= D+1; z++) {
            if (Math.random() < 0.15) {
                const stoneCol = Math.random() < 0.5 ? STONE_MIX : STONE;
                v.set(x, 0, z, stoneCol);
            }
            if (Math.random() < 0.1) {
                v.set(x, 1, z, STONE_DARK);
            }
        }
    }

    // ---- 3. FRONT STEPS ----
    // 3 wooden steps leading up to door
    const stepY = 2;
    for (let step = 0; step < 3; step++) {
        const sy = stepY + step;
        const sz = D + 1 + step;
        v.box(-H-1, sy, sz, H+1, sy, sz, WOOD_WARM, "matte");
        // Step edge
        if (step > 0) {
            for (let x = -H-1; x <= H+1; x++) {
                v.set(x, sy-1, sz, TIMBER_MED);
            }
        }
    }

    // Landing platform
    v.box(-4, stepY, D + 3, 4, 2, D + 5, WOOD_WARM, "matte");
    for (let x = -4; x <= 4; x++) {
        for (let z = D + 3; z <= D + 5; z++) {
            if (Math.random() < 0.2) {
                v.set(x, stepY, z, shade(WOOD_WARM, 0.3));
            }
        }
    }

    // ---- 4. FIREWOOD STACK (beside entrance, left side) ----
    const logBaseX = -H - 4;
    const logBaseZ = D + 2;
    for (let layer = 0; layer < 4; layer++) {
        for (let row = 0; row < 4; row++) {
            for (let i = 0; i < 3; i++) {
                const lx = logBaseX + row * 1;
                const ly = 0 + layer;
                const lz = logBaseZ + i;
                v.set(lx, ly, lz, Math.random() < 0.5 ? LOG_PILE : LOG_DARK, "matte");
                // End of log
                v.set(lx, ly, lz + (i < 2 ? 1 : -1), TIMBER_MED, "matte");
            }
        }
    }
    // Random bark texture on logs
    for (let layer = 0; layer < 4; layer++) {
        for (let i = 0; i < 3; i++) {
            for (let r = 0; r < 4; r++) {
                const lx = logBaseX + r;
                const ly = 0 + layer;
                const lz = logBaseZ + i;
                if (Math.random() < 0.3) {
                    v.set(lx + 1, ly, lz + 2, shade(LOG_DARK, 0.2));
                }
            }
        }
    }

    // ---- 5. CHALET WALLS ----
    // First floor (y=2 to y=7), height = 5
    const FLOOR1_TOP = 7;
    const FLOOR2_TOP = 12;

    // First floor: hollow box walls
    v.hollowBox(-H, 2, -D, H, FLOOR1_TOP, D, TIMBER, "matte");

    // Fill wall interiors - cream walls
    for (let x = -H+1; x <= H-1; x++) {
        for (let z = -D+1; z <= D-1; z++) {
            // Front wall (z near +D)
            for (let y = 2; y <= FLOOR1_TOP; y++) {
                const isEdgeX = x === -H+1 || x === H-1;
                const isEdgeZ = z === -D+1 || z === D-1;
                if (isEdgeX || isEdgeZ) {
                    v.set(x, y, Math.abs(z) === D-1 && z > 0 ? z : z, shade(CREAM, 0.15));
                }
            }
            // Only fill at wall positions, not interior
            if (Math.abs(x) === H-1 || Math.abs(z) === D-1) {
                // Interior wall surface behind exterior
                const interiorZ = z > 0 ? D-2 : -(D-2);
                const interiorX = x > 0 ? H-2 : -(H-2);
                // Interior
            }
        }
    }

    // Better approach: build walls layer by layer
    // Clear the previous approach and rebuild with v.set for precision

    // First floor walls
    for (let y = 2; y <= FLOOR1_TOP; y++) {
        for (let x = -H; x <= H; x++) {
            for (let z = -D; z <= D; z++) {
                const isFrontWall = z === D;
                const isBackWall = z === -D;
                const isLeftWall = x === -H;
                const isRightWall = x === H;
                const isTopFloor = y === FLOOR1_TOP;
                const isBottomFloor = y === 2;

                if (isFrontWall || isBackWall || isLeftWall || isRightWall) {
                    // Timber framing at corners and intervals
                    const isCorner = (isFrontWall || isBackWall) && (isLeftWall || isRightWall);
                    const isTimberX = x % 4 === 0;
                    const isTimberZ = z % 4 === 0;

                    if (isCorner || isTimberX || y === 2 || y === 7) {
                        v.set(x, y, z, TIMBER, "matte");
                    } else {
                        const wallCol = shade(CREAM, 0.2);
                        v.set(x, y, z, wallCol);
                    }
                } else {
                    // Fill interior for structural thickness
                    const depthFromWall = Math.min(Math.abs(x) - (-H), Math.abs(x) - H, Math.abs(z) - (-D), Math.abs(z) - D);
                    if (depthFromWall <= 2) {
                        v.set(x, y, z, shade(CREAM_DARK, 0.1));
                    }
                }
            }
        }
    }

    // ---- 6. SECOND FLOOR WALLS ----
    for (let y = FLOOR1_TOP + 1; y <= FLOOR2_TOP; y++) {
        for (let x = -H; x <= H; x++) {
            for (let z = -D; z <= D; z++) {
                const isFrontWall = z === D;
                const isBackWall = z === -D;
                const isLeftWall = x === -H;
                const isRightWall = x === H;
                const isBottomFloor = y === FLOOR1_TOP + 1;

                if (isFrontWall || isBackWall || isLeftWall || isRightWall) {
                    const isCorner = (isFrontWall || isBackWall) && (isLeftWall || isRightWall);
                    const isTimberX = x % 4 === 0;

                    if (isCorner || isTimberX || y === FLOOR1_TOP + 1 || y === FLOOR2_TOP) {
                        v.set(x, y, z, TIMBER, "matte");
                    } else {
                        v.set(x, y, z, shade(CREAM, 0.2));
                    }
                } else {
                    const depthFromWall = Math.min(Math.abs(x) - (-H), Math.abs(x) - H, Math.abs(z) - (-D), Math.abs(z) - D);
                    if (depthFromWall <= 2) {
                        v.set(x, y, z, shade(CREAM_DARK, 0.1));
                    }
                }
            }
        }
    }

    // ---- 7. WINDOWS ----
    // First floor windows - left and right of center door
    const windowPositions1 = [
        { x: -5, z: D },    // front left
        { x: 5, z: D },     // front right
        { x: -5, z: -D },   // back left
        { x: 5, z: -D },    // back right
        { x: -H, z: -2 },   // left side
        { x: H, z: 2 },     // right side
    ];

    const WINDOW_W = 2, WINDOW_H = 3;
    const wy1 = 4;

    for (const w of windowPositions1) {
        for (let wx = -Math.floor(WINDOW_W/2); wx <= Math.floor(WINDOW_W/2); wx++) {
            for (let wy = 0; wy < WINDOW_H; wy++) {
                const px = w.x + wx;
                const py = wy1 + wy;
                const pz = w.z;

                v.clear(px, py, pz);

                // Glass with glow
                const isFront = w.z === D;
                const isBack = w.z === -D;
                const isSide = isFront || isBack;

                if (isSide) {
                    v.set(px, py, pz, WINDOW_GLOW, "emissive");
                    // Light cast into interior
                    const dirZ = w.z > 0 ? -1 : 1;
                    v.set(px, py, pz + dirZ, "#fff8e0", "emissive");
                } else {
                    v.set(px, py, w.z + (pz > 0 ? -1 : 1), WINDOW_GLOW, "glass");
                }

                // Window frame
                if (wx === -Math.floor(WINDOW_W/2) || wx === Math.floor(WINDOW_W/2)) {
                    v.set(px, py, pz, TIMBER, "matte");
                    v.clear(px, py, pz);
                    v.set(px, py, pz, WINDOW_GLOW, "emissive");
                }
            }
            // Frame sides
            v.set(w.x + wx, wy1 - 1, w.z, TIMBER, "matte");
            v.set(w.x + wx, wy1 + WINDOW_H, w.z, TIMBER, "matte");
        }
        // Frame top and bottom
        for (let fx = -Math.floor(WINDOW_W/2)-1; fx <= Math.floor(WINDOW_W/2)+1; fx++) {
            v.set(w.x + fx, wy1 - 1, w.z, TIMBER, "matte");
            v.set(w.x + fx, wy1 + WINDOW_H, w.z, TIMBER, "matte");
        }
        // Window sill
        v.set(w.x, wy1 - 1, w.z + (w.z > 0 ? 1 : -1), WOOD_LIGHT, "matte");
    }

    // Second floor windows (front and back only for balcony view)
    const windowPositions2 = [
        { x: -5, z: D },
        { x: 5, z: D },
        { x: -5, z: -D },
        { x: 5, z: -D },
    ];
    const wy2 = FLOOR1_TOP + 3;

    for (const w of windowPositions2) {
        for (let wx = -1; wx <= 1; wx++) {
            for (let wy = 0; wy < 3; wy++) {
                const px = w.x + wx;
                const py = wy2 + wy;
                v.clear(px, py, w.z);
                if (w.z === D || w.z === -D) {
                    const interiorD = w.z > 0 ? -1 : 1;
                    v.set(px, py, w.z + interiorD, WOOD_LIGHT, "emissive");
                } else {
                    v.set(px, py, w.z + (w.z > 0 ? -1 : 1), WOOD_LIGHT, "glass");
                }
            }
        }
        // Frames
        for (let fx = -2; fx <= 2; fx++) {
            v.set(w.x + fx, wy2 - 1, w.z, TIMBER, "matte");
            v.set(w.x + fx, wy2 + 3, w.z, TIMBER, "matte");
        }
        v.set(w.x - 1, wy2 - 1, w.z, TIMBER, "matte");
        v.set(w.x + 1, wy2 - 1, w.z, TIMBER, "matte");
        v.set(w.x - 1, wy2 + 3, w.z, TIMBER, "matte");
        v.set(w.x + 1, wy2 + 3, w.z, TIMBER, "matte");
    }

    // ---- 8. DOOR ----
    const doorX = 0;
    const doorZ = D;
    v.clear(doorX, 3, doorZ);
    v.clear(doorX, 4, doorZ);
    v.clear(doorX + (Math.random() < 0.5 ? 1 : -1), 3, doorZ) ||
    v.set(doorX, 3, doorZ, DOOR_GLOW, "emissive");
    v.set(doorX + 1, 3, doorZ, DOOR_GLOW, "emissive");
    v.set(doorX, 4, doorZ, DOOR_GLOW, "emissive");
    v.set(doorX + 1, 4, doorZ, DOOR_GLOW, "emissive");

    // Door frame
    v.set(doorX - 1, 3, doorZ, TIMBER, "matte");
    v.set(doorX - 1, 4, doorZ, TIMBER, "matte");
    v.set(doorX + 2, 3, doorZ, TIMBER, "matte");
    v.set(doorX + 2, 4, doorZ, TIMBER, "matte");
    v.set(doorX, 5, doorZ, TIMBER, "matte");
    v.set(doorX + 1, 5, doorZ, TIMBER, "matte");

    // Door panels (wood grain)
    v.set(doorX, 3, doorZ + 1, WOOD_WARM);
    v.set(doorX + 1, 3, doorZ + 1, shade(WOOD_WARM, 0.2));
    v.set(doorX, 4, doorZ + 1, shade(WOOD_WARM, 0.15));
    v.set(doorX + 1, 4, doorZ + 1, WOOD_WARM);

    // ---- 9. BALCONY ----
    const balconyY = FLOOR1_TOP + 1;
    const balconyZ = D + 1;
    // Balcony platform
    v.box(-H+2, balconyY, balconyZ, H-2, balconyY, balconyZ, WOOD_WARM, "matte");
    // Support brackets
    for (let x = -H+3; x <= H-3; x += 3) {
        v.set(x, balconyY - 1, balconyZ + 1, TIMBER, "matte");
        v.set(x, balconyY, balconyZ + 1, TIMBER, "matte");
    }
    // Railing front
    const railingY = balconyY + 1;
    v.box(-H+2, railingY, balconyZ, H-2, railingY + 1, balconyZ, TIMBER, "matte");
    // Railing top
    v.box(-H+2, railingY + 2, balconyZ, H-2, railingY + 2, balconyZ, WOOD_LIGHT, "matte");
    // Railing posts
    for (let x = -H+2; x <= H-2; x++) {
        if (x % 2 === 0) {
            v.set(x, railingY, balconyZ, TIMBER, "matte");
            v.set(x, railingY + 1, balconyZ, TIMBER, "matte");
        }
    }
    // Railing sides (left and right ends)
    for (let ry = railingY; ry <= railingY + 2; ry++) {
        v.set(-H+2, ry, balconyZ + 1, TIMBER, "matte");
        v.set(H-2, ry, balconyZ + 1, TIMBER, "matte");
    }

    // ---- 10. ROOF - A-frame ----
    const ROOF_Y_BASE = FLOOR2_TOP + 2;
    const PEAK_Y = 22;
    const ROOF_HALF_W = H + 3; // overhanging eaves

    // Build roof as stacked triangles
    for (let y = ROOF_Y_BASE; y <= PEAK_Y; y++) {
        const progress = (y - ROOF_Y_BASE) / (PEAK_Y - ROOF_Y_BASE);
        const halfW = Math.floor(ROOF_HALF_W * (1 - progress * 0.85));
        const roofX0 = -halfW;
        const roofX1 = halfW;

        // Main roof surface - two sloping sides
        for (let x = roofX0; x <= roofX1; x++) {
            const distFromPeak = Math.abs(x);
            // Front slope
            v.set(x, y, D, ROOF_SHINGLE, "matte");
            // Back slope
            v.set(x, y, -D, ROOF_SHINGLE, "matte");
            // Fill in between for thickness
            for (let z = -D; z <= D; z++) {
                const isEdge = z === -D || z === D;
                if (Math.abs(x) >= halfW - 1) {
                    v.set(x, y, z, ROOF_SHINGLE, "matte");
                }
            }
        }

        // Ridge beam at peak
        if (y >= PEAK_Y - 1) {
            v.set(0, y, -1, TIMBER, "matte");
        }

        // Snow on roof top
        if (y >= PEAK_Y - 2) {
            for (let x = roofX0 + 1; x <= roofX1 - 1; x++) {
                v.set(x, y + 1, 0, shade(SNOW, 0.2), "matte");
            }
        }
    }

    // ---- 11. SNOW-COVERED ROOF (wide overhanging eaves) ----
    // Snow accumulated on top of roof
    for (let y = ROOF_Y_BASE; y <= PEAK_Y; y++) {
        const progress = (y - ROOF_Y_BASE) / (PEAK_Y - ROOF_Y_BASE);
        const halfW = Math.floor(ROOF_HALF_W * (1 - progress * 0.85));

        for (let x = -ROOF_HALF_W; x <= ROOF_HALF_W; x++) {
            const distFromPeak = Math.abs(x);
            if (distFromPeak > halfW - 2) {
                // Snow on eaves (front and back)
                v.set(x, y + 1, D + 1, shade(SNOW_DRIFT, 0.3), "matte");
                v.set(x, y + 1, -D - 1, shade(SNOW_DRIFT, 0.3), "matte");
                // Snow on top
                if (distFromPeak > halfW - 1) {
                    v.set(x, y + 1, zNearEdge, shade(SNOW, 0.15), "matte");
                }
            }
        }
    }

    // More comprehensive snow on roof - build snow cap
    for (let y = ROOF_Y_BASE; y <= PEAK_Y; y++) {
        const progress = (y - ROOF_Y_BASE) / (PEAK_Y - ROOF_Y_BASE);
        const roofHalfW = Math.floor(ROOF_HALF_W * (1 - progress * 0.85));

        // Snow layer on roof surface
        for (let x = -roofHalfW - 2; x <= roofHalfW + 2; x++) {
            // Front eave snow
            if (Math.abs(x) > roofHalfW - 1) {
                for (let dz = 0; dz <= 2; dz++) {
                    const snowZ = D + 1 + dz;
                    v.set(x, y + 1 + (dz > 1 ? 0 : 0), snowZ, shade(SNOW, 0.15), "matte");
                }
            }
            // Back eave snow
            if (Math.abs(x) > roofHalfW - 1) {
                for (let dz = 0; dz <= 2; dz++) {
                    const snowZ = -D - 1 - dz;
                    v.set(x, y + 1, snowZ, shade(SNOW, 0.15), "matte");
                }
            }
        }
    }

    // Peak snow accumulation
    for (let s = 0; s <= 4; s++) {
        v.box(-1, PEAK_Y + 1 + s, -1, 1, PEAK_Y + 1 + s, 1, SNOW, "matte");
    }

    // Icicles along eaves
    for (let x = -(H+1); x <= H+1; x++) {
        if (Math.random() < 0.6) {
            const icLength = 1 + Math.floor(Math.random() * 3);
            for (let i = 1; i <= icLength; i++) {
                v.set(x, PEAK_Y - i*2, D + 1, "#d4e8f8", "glass");
                v.set(x, PEAK_Y - i*2, -D - 1, "#d4e8f8", "glass");
            }
        }
    }

    // Front eave icicles (lower)
    for (let y = ROOF_Y_BASE; y <= PEAK_Y; y += 2) {
        const progress = (y - ROOF_Y_BASE) / (PEAK_Y - ROOF_Y_BASE);
        const hw = Math.floor(ROOF_HALF_W * (1 - progress * 0.85));
        for (let x = -hw; x <= hw; x += 2) {
            if (Math.random() < 0.4) {
                const icH = 1 + Math.floor(Math.random() * 2);
                for (let i = 0; i < icH; i++) {
                    v.set(x, y - i, D + 2, "#d4e8f8", "glass");
                }
            }
        }
    }

    // ---- 12. CHIMNEY ----
    const chimX = H - 3;
    const chimZ = -D + 2;
    const chimW = 3;
    const chimD = 3;
    const chimBaseY = ROOF_Y_BASE - 2;
    const chimTopY = PEAK_Y + 3;

    // Chimney shaft
    v.box(chimX, chimBaseY, chimZ, chimX + chimW - 1, chimTopY, chimZ + chimD - 1, CHIMNEY_STONE, "matte");

    // Chimney texture
    for (let y = chimBaseY; y <= chimTopY; y++) {
        for (let dx = 0; dx < chimW; dx++) {
            for (let dz = 0; dz < chimD; dz++) {
                const x = chimX + dx;
                const z = chimZ + dz;
                const isEdge = dx === 0 || dx === chimW-1 || dz === 0 || dz === chimD-1;
                if (isEdge && Math.random() < 0.3) {
                    v.set(x, y, z, Math.random() < 0.5 ? CHIMNEY_DARK : STONE, "matte");
                }
            }
        }
    }

    // Chimney cap/coping
    v.box(chimX - 1, chimTopY, chimZ - 1, chimX + chimW, chimTopY, chimZ + chimD, CHIMNEY_DARK, "matte");

    // ---- 13. SMOKE ----
    const smokeStartY = chimTopY + 1;
    for (let i = 0; i < 25; i++) {
        const sy = smokeStartY + i;
        const drift = Math.sin(i * 0.4) * 2;
        const driftX = Math.cos(i * 0.5) * 1.5;
        const spread = Math.floor(i / 6);
        for (let dx = -spread; dx <= spread; dx++) {
            for (let dz = -spread; dz <= spread; dz++) {
                if (Math.random() < 0.5) {
                    const density = Math.max(0, 1 - i / 25);
                    v.set(chimX + chimW / 2 + dx + driftX, sy + Math.floor(Math.random() * 2), chimZ + chimD / 2 + dz + drift,
                        i < 5 ? "#b0b8c0" : SMOKE, "matte");
                }
            }
        }
    }

    // ---- 14. PINE TREES ----
    function buildPine(px, py, pz, height, snow) {
        // Trunk
        const trunkH = Math.floor(height * 0.2);
        v.box(px - 1, py, pz, px + 1, py + trunkH, pz, LOG_DARK, "matte");

        // Foliage layers (stacked cones)
        for (let layer = 0; layer < Math.ceil(height * 0.8 / 2); layer++) {
            const ly = py + trunkH + layer * 2;
            const radius = Math.max(1, Math.floor((height * 0.8) * (1 - layer * 0.25) / 2));

            for (let dx = -radius; dx <= radius; dx++) {
                for (let dz = -radius; dz <= radius; dz++) {
                    if (dx*dx + dz*dz <= radius*radius + 1) {
                        const dye = Math.random();
                        let col;
                        if (dye < 0.33) col = PINE;
                        else if (dye < 0.66) col = PINE_DARK;
                        else col = PINE_LITE;
                        v.set(px + dx, ly, pz + dz, col, "matte");
                    }
                }
            }

            // Snow on foliage
            if (snow) {
                for (let dx = -radius + 1; dx <= radius - 1; dx++) {
                    for (let dz = -radius + 1; dz <= radius - 1; dz++) {
                        if (Math.random() < 0.5 && dx*dx + dz*dz <= radius*radius) {
                            v.set(px + dx, ly + 1, pz + dz, shade(SNOW, 0.3), "matte");
                        }
                    }
                }
            }
        }
    }

    // Place trees around the chalet
    const treePositions = [
        { x: -18, z: -12, h: 10, s: true },
        { x: -16, z: 10, h: 8, s: true },
        { x: -22, z: -2, h: 12, s: true },
        { x: 18, z: -10, h: 9, s: true },
        { x: 20, z: 8, h: 11, s: true },
        { x: 24, z: -4, h: 7, s: true },
        { x: -14, z: -18, h: 8, s: true },
        { x: -20, z: 14, h: 10, s: true },
        { x: 16, z: -16, h: 9, s: true },
        { x: 22, z: 12, h: 8, s: true },
        { x: -10, z: -20, h: 7, s: true },
        { x: 12, z: 16, h: 11, s: true },
        { x: -25, z: 5, h: 9, s: true },
        { x: 26, z: -8, h: 10, s: true },
    ];

    for (const t of treePositions) {
        buildPine(t.x, 1, t.z, t.h, t.s);
    }

    // ---- 15. PATH to door ----
    // Stone/wood path from front of steps
    for (let pz = D + 5; pz <= D + 12; pz++) {
        const pathW = 3;
        for (let px = -pathW; px <= pathW; px++) {
            if (Math.random() < 0.85) {
                v.set(px, 1, pz, Math.random() < 0.5 ? shade(SNOW_BLUISH, 0.2) : STONE_MIX, "matte");
            }
            if (Math.random() < 0.3) {
                v.set(px, 0, pz, STONE, "matte");
            }
        }
    }

    // ---- 16. WINDOW BOXES / FLOWER BOXES ----
    const flowerBoxPositions = [
        { x: -5, z: D + 2, y: 3 },
        { x: 5, z: D + 2, y: 3 },
    ];

    for (const fb of flowerBoxPositions) {
        v.box(fb.x - 1, fb.y, fb.z, fb.x + 1, fb.y + 1, fb.z, WOOD_LIGHT, "matte");
        // Tiny flower boxes (winter-appropriate: berries or evergreen)
        for (let dx = -1; dx <= 1; dx++) {
            v.set(fb.x + dx, fb.y + 1, fb.z + 1, PINE_DARK, "matte");
            if (Math.random() < 0.4) {
                v.set(fb.x + dx, fb.y + 2, fb.z + 1, "#cc3344", "matte"); // red berries
            }
        }
    }

    // ---- 17. WALL LANTERNS ----
    // Left of door
    for (let ly = 0; ly < 3; ly++) {
        v.set(-2, 4 + ly, D + 1, "#cc8833", "emissive");
        v.set(-2, 4 + ly, D + 2, TIMBER_METAL, "metal");
    }
    // Right of door
    for (let ly = 0; ly < 3; ly++) {
        v.set(2, 4 + ly, D + 1, "#cc8833", "emissive");
        v.set(2, 4 + ly, D + 2, "#999999", "metal");
    }

    // ---- 18. DECORATIVE ELEMENTS ----
    // Snowdrifts along foundation edges
    for (let side = -1; side <= 1; side += 2) {
        for (let i = 0; i < 6; i++) {
            const dx = side * (H + 2 + Math.floor(Math.random() * 3));
            const dz = -3 + Math.floor(Math.random() * 6);
            const snowH = 1 + Math.floor(Math.random() * 2);
            v.box(Math.floor(dx), 0, dz, Math.floor(dx), snowH, dz, SNOW_DRIFT, "matte");
        }
    }

    // ---- Fix: proper wall building ----
    // Let me redo walls more carefully with proper hollow box approach

    // Clear and rebuild first floor walls properly
    // The previous v.hollowBox approach may have issues - let's use explicit loops

    // Actually, let me restructure. The walls with timber framing at x%4==0 intervals need
    // to be clean. Let me use a more careful approach.

    // Clear first floor and rebuild with precision
    for (let x = -H; x <= H; x++) {
        for (let z = -D; z <= D; z++) {
            for (let y = 2; y <= FLOOR1_TOP; y++) {
                const onWall = (z === D || z === -D || x === -H || x === H);
                if (onWall) {
                    const isCorner = (z === D || z === -D) && (x === -H || x === H);
                    const isTimber = x % 4 === 0;

                    if (isCorner || isTimber) {
                        v.set(x, y, z, TIMBER, "matte");
                    } else {
                        v.set(x, y, z, shade(CREAM, 0.15), "matte");
                    }
                } else {
                    // Interior fill - wall thickness
                    const depth = Math.min(Math.abs(x) + H, H - x, z + D, D - z);
                    if (depth <= 1) {
                        v.set(x, y, z, shade(CREAM_DARK, 0.1), "matte");
                    }
                }
            }
        }
    }

    // Second floor walls
    for (let x = -H; x <= H; x++) {
        for (let z = -D; z <= D; z++) {
            for (let y = FLOOR1_TOP + 1; y <= FLOOR2_TOP; y++) {
                const onWall = (z === D || z === -D || x === -H || x === H);
                if (onWall) {
                    const isCorner = (z === D || z === -D) && (x === -H || x === H);
                    const isTimber = x % 4 === 0;

                    if (isCorner || isTimber) {
                        v.set(x, y, z, TIMBER, "matte");
                    } else {
                        v.set(x, y, z, shade(CREAM, 0.15), "matte");
                    }
                } else {
                    const depth = Math.min(Math.abs(x) + H, H - x, z + D, D - z);
                    if (depth <= 1) {
                        v.set(x, y, z, shade(CREAM_DARK, 0.1), "matte");
                    }
                }
            }
        }
    }

    // ---- 19. ROOF STRUCTURE - A-FRAME PEAK ----
    // Complete the roof properly
    for (let y = ROOF_Y_BASE; y <= PEAK_Y; y++) {
        const progress = (y - ROOF_Y_BASE) / (PEAK_Y - ROOF_Y_BASE);
        const roofHalf = Math.floor(H + 2 - progress * (H - 1));

        // Front face
        for (let x = -roofHalf; x <= roofHalf; x++) {
            v.set(x, y, D, ROOF_SHINGLE, "matte");
            v.set(x, y, -D, ROOF_SHINGLE, "matte");
            // Side fill
            v.set(x, y, 0, shade(ROOF_DARK, 0.1), "matte");
        }

        // Snow on top of roof surface
        if (Math.random() < 0.5 || y >= PEAK_Y - 3) {
            for (let x = -roofHalf - 1; x <= roofHalf + 1; x++) {
                v.set(x, y + 1, 0, shade(SNOW, 0.2), "matte");
            }
        }

        // Snow thickening on eaves
        for (let x = roofHalf; x <= roofHalf + 2; x++) {
            v.set(x, y + 1, D + 1, SNOW_DRIFT, "matte");
            v.set(x, y + 1, -D - 1, SNOW_DRIFT, "matte");
            v.set(-x, y + 1, D + 1, SNOW_DRIFT, "matte");
            v.set(-x, y + 1, -D - 1, SNOW_DRIFT, "matte");
        }
    }

    // ---- 20. ICE/REFRIGERATION on balcony railing ----
    for (let x = -H + 3; x <= H - 3; x += 2) {
        if (Math.random() < 0.3) {
            v.set(x, railingY + 2, balconyZ, "#aaccdd", "glass");
            v.set(x, railingY + 2, balconyZ + 1, "#b0d0e0", "glass");
        }
    }

    // ---- 21. ADDITIONAL DETAIL: Snow on balcony floor ----
    for (let x = -H + 3; x <= H - 3; x++) {
        if (Math.random() < 0.7) {
            v.set(x, balconyY, balconyZ, SNOW, "matte");
        }
    }

    // ---- 22. CHALET SIGN over door ----
    v.box(doorX - 2, 6, D + 1, doorX + 2, 6, D + 1, TIMBER, "matte");
    v.set(doorX, 5, D + 1, TIMBER, "matte");
    v.set(doorX - 1, 6, D + 1, TIMBER, "matte");
    v.set(doorX + 1, 6, D + 1, TIMBER, "matte");

    // ---- 23. ADDITIONAL SMOKE PARTICLES ----
    for (let i = 25; i < 40; i++) {
        const sy = smokeStartY + i;
        const spread = Math.floor(i / 5);
        const driftX = Math.sin(i * 0.3) * 3;
        const driftZ = Math.cos(i * 0.4) * 2;

        if (Math.random() < 0.4) {
            const px = chimX + 1 + Math.floor(driftX) + Math.floor(Math.random() * 3 - 1);
            const pz = chimZ + 1 + Math.floor(driftZ) + Math.floor(Math.random() * 3 - 1);
            v.set(px, sy + Math.floor(Math.random()), pz,
                `#c0c8d0`, "matte");
        }
    }

    // ---- 24. SNOW BERRIES / PLANTS near entrance ----
    const bushPositions = [
        { x: -H - 2, z: D + 4 },
        { x: H + 2, z: D + 4 },
        { x: -H - 2, z: -D - 2 },
        { x: H + 2, z: -D - 2 },
    ];

    for (const b of bushPositions) {
        const bushR = 2;
        for (let dx = -bushR; dx <= bushR; dx++) {
            for (let dz = -bushR; dz <= bushR; dz++) {
                if (dx*dx + dz*dz <= bushR*bushR + 1 && Math.random() < 0.7) {
                    v.set(b.x + dx, 1, b.z + dz, PINE_DARK, "matte");
                    if (Math.random() < 0.2) {
                        v.set(b.x + dx, 2, b.z + dz, "#aa4455", "matte"); // red berries
                    }
                    // Snow on top
                    v.set(b.x + dx, 2, b.z + dz, snow, "matte");
                }
            }
        }
    }
}
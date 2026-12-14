function build(v) {
    const colors = {
        grass: "#5a8c42",
        grass_light: "#6ea056",
        soil: "#8b6f47",
        stone_gray: "#a8a8a8",
        stone_dark: "#7a7a7a",
        stone_brown: "#8d7c68",
        water: "#5ba8d9",
        water_foam: "#e8f4ff",
        wood_dark: "#5a3a24",
        wood_frame: "#6b4a32",
        canvas_sail: "#f5ebd8",
        roof_tile: "#986a42",
        roof_tile2: "#b88858",
        door_glow: "#ffcc66",
        lantern_glow: "#ffaa44",
        vine: "#3a6832",
        root: "#5c4032",
        path: "#9e8d78",
        shrub: "#4a7a36",
        tree_leaf: "#4a7a36",
        rock: "#757575"
    };
    
    const matStone = "matte";
    const matWood = "matte";
    const matGlass = "glass";
    const matEmissive = "emissive";
    
    const cx = 0, cz = 0;
    const islandTopY = 3;
    const minY = -22;
    
    // Build the floating island
    function buildIsland() {
        const maxRadius = 24;
        const innerRadius = 18;
        
        for (let x = -maxRadius; x <= maxRadius; x++) {
            for (let z = -maxRadius; z <= maxRadius; z++) {
                const dist = Math.sqrt(x * x + z * z);
                if (dist > maxRadius) continue;
                
                // Height map - terraced with irregular edges
                let height = 0;
                let edgeDist = Math.max(0, maxRadius - dist);
                let terracing = Math.floor(edgeDist / 3);
                
                // Inner plateau
                if (dist < innerRadius - terracing) {
                    height = islandTopY;
                }
                
                // Terraced drop
                height = Math.max(0, islandTopY - terracing + 1);
                if (height < 0) height = 0;
                
                // Build from bottom up
                for (let y = minY; y < height; y++) {
                    let color = colors.soil;
                    let layer = y + Math.abs(minY);
                    
                    if (y >= height - 2) {
                        color = colors.grass;
                    } else if (y >= 0) {
                        color = colors.stone_brown;
                    } else {
                        // Stone underside - irregular
                        color = (Math.abs(y) + Math.abs(x) + Math.abs(z)) % 3 === 0 ? colors.stone_dark : colors.stone_gray;
                    }
                    v.set(x, y, z, color, matStone);
                }
            }
        }
        
        // Add roots from underside (hanging down)
        const numRoots = 35;
        for (let i = 0; i < numRoots; i++) {
            const angle = (i / numRoots) * Math.PI * 1.5 + Math.PI * 0.75;
            const radius = innerRadius - 4 + Math.random() * 6;
            const rootX = Math.floor(Math.cos(angle) * radius);
            const rootZ = Math.floor(Math.sin(angle) * radius);
            
            let x = rootX;
            let z = rootZ;
            let y = 0;
            
            for (let len = 0; len < 6 + Math.random() * 10; len++) {
                v.set(x, y, z, colors.root, matStone);
                
                // Wiggle
                x += Math.floor((Math.random() - 0.5) * 2);
                z += Math.floor((Math.random() - 0.5) * 2);
                y -= 1;
            }
        }
        
        // Add hanging vines from the island edge
        const numVines = 28;
        for (let i = 0; i < numVines; i++) {
            const angle = (i / numVines) * Math.PI * 2;
            const radius = innerRadius + 2 + Math.random() * 4;
            const vineX = Math.floor(Math.cos(angle) * radius);
            const vineZ = Math.floor(Math.sin(angle) * radius);
            
            let x = vineX;
            let z = vineZ;
            let y = 0;
            
            const vineLen = 5 + Math.random() * 8;
            for (let len = 0; len < vineLen; len++) {
                if (Math.random() > 0.3 || len > 3) {
                    v.set(x, y, z, colors.vine, "matte");
                }
                x += Math.floor((Math.random() - 0.5) * 2);
                z += Math.floor((Math.random() - 0.5) * 2);
                y -= 1;
            }
        }
    }
    
    function buildWaterfall() {
        const poolX = 16, poolZ = 6;
        const edgeZ = 17;
        
        // Small pool on the island
        const poolRadius = 4;
        for (let x = -poolRadius; x <= poolRadius; x++) {
            for (let z = -poolRadius; z <= poolRadius; z++) {
                if (x * x + z * z <= poolRadius * poolRadius) {
                    v.set(poolX + x, islandTopY, poolZ + z, colors.water, matGlass);
                    // Edge
                    if (x * x + z * z >= (poolRadius - 1) * (poolRadius - 1)) {
                        v.set(poolX + x, islandTopY + 1, poolZ + z, colors.water_foam, matGlass);
                    }
                }
            }
        }
        
        // Carve channel to edge
        for (let z = poolZ + 2; z < edgeZ; z++) {
            const x = Math.floor((z - poolZ) / 1.5);
            v.set(poolX + x, islandTopY, z, colors.water_foam, matGlass);
        }
        
        // Build waterfall cascade
        for (let z = edgeZ; z <= edgeZ + 1; z++) {
            for (let x = poolX - 1; x <= poolX + 1; x++) {
                for (let y = minY + 2; y < islandTopY; y++) {
                    v.set(x, y, z, colors.water, matGlass);
                    // Foam at leading edge
                    if (Math.random() > 0.75) {
                        v.set(x, y, z + 1, colors.water_foam, matGlass);
                    }
                }
                v.set(x, islandTopY, z + 0, colors.water_foam, matGlass);
            }
        }
        
        // Pool at bottom
        for (let x = -3; x <= 3; x++) {
            for (let z = -2; z <= 4; z++) {
                v.set(poolX + x, minY + 2, edgeZ + z, colors.water, matGlass);
                if (Math.random() > 0.8) {
                    v.set(poolX + x, minY + 3, edgeZ + z, colors.water_foam, matGlass);
                }
            }
        }
    }
    
    function buildWindmill() {
        const towerBaseX = 6;
        const towerBaseY = islandTopY + 4;
        const towerBaseZ = -8;
        const towerWidth = 6;
        
        // Tower - tapering stone structure
        for (let level = 0; level < 18; level++) {
            const y = towerBaseY + level;
            const taper = Math.floor(level / 6);
            const w = Math.max(2, towerWidth/2 - taper);
            
            // Stone walls
            for (let dx = -w; dx <= w; dx++) {
                for (let dz = -w; dz <= w; dz++) {
                    const absX = Math.abs(dx);
                    const absZ = Math.abs(dz);
                    
                    // Checkerboard pattern
                    if ((absX + absZ) % 2 === 0) {
                        v.set(towerBaseX + dx, y, towerBaseZ + dz, colors.stone_gray, matStone);
                    } else if (dx === -w || dz === -w || dx === w || dz === w) {
                        v.set(towerBaseX + dx, y, towerBaseZ + dz, colors.stone_brown, matStone);
                    }
                }
            }
            
            // Hollow inside
            for (let dx = -Math.max(0, w - 1); dx <= w - 1; dx++) {
                for (let dz = -Math.max(0, w - 1); dz <= w - 1; dz++) {
                    if (dx * dx + dz * dz < w * w * 0.6) {
                        v.clear(towerBaseX + dx, y, towerBaseZ + dz);
                    }
                }
            }
        }
        
        // Conical roof
        const roofStartY = towerBaseY + 18;
        for (let level = 0; level < 10; level++) {
            const y = roofStartY + level;
            const radius = 4 - Math.floor(level / 2);
            for (let dx = -radius; dx <= radius; dx++) {
                for (let dz = -radius; dz <= radius; dz++) {
                    if (Math.sqrt(dx * dx + dz * dz) <= radius + 0.5) {
                        const color = (dx + dz) % 2 === 0 ? colors.roof_tile : colors.roof_tile2;
                        v.set(towerBaseX + dx, y, towerBaseZ + dz, color, matStone);
                    }
                }
            }
        }
        
        // Doorway with arch
        const doorY = towerBaseY;
        const doorZ = towerBaseZ + w;
        const doorW = 3;
        
        for (let y = doorY; y <= doorY + 4; y++) {
            for (let x = -1; x <= 1; x++) {
                v.set(towerBaseX + x, y, doorZ, colors.soil, matStone);
                if (y === doorY) {
                    v.set(towerBaseX + 0, y, doorZ - 1, colors.door_glow, matEmissive);
                    v.set(towerBaseX + 1, y, doorZ - 1, colors.door_glow, matEmissive);
                }
            }
        }
        
        // Window with glow
        const windowY = towerBaseY + 4;
        const windowZ = towerBaseZ + w;
        for (let y = windowY; y <= windowY + 2; y++) {
            for (let x = -1; x <= 1; x++) {
                v.set(towerBaseX + x, windowY, windowZ + x, colors.window_glow, matEmissive);
                v.set(towerBaseX + x, windowY + 1, windowZ + x, colors.window_glow, matEmissive);
                v.set(towerBaseX + x, windowY + 2, windowZ + x, colors.wood_frame, matWood);
            }
            for (let x = -1; x <= 1; x++) {
                v.set(towerBaseX + x, windowY, windowZ, colors.stone_gray, matStone);
                v.set(towerBaseX + x, windowY + 1, windowZ, colors.stone_gray, matStone);
                v.set(towerBaseX + x, windowY + 2, windowZ, colors.wood_frame, matWood);
            }
        }
        
        // Cobblestone path
        for (let dx = -2; dx <= 2; dx++) {
            for (let dz = 0; dz <= 6; dz++) {
                v.set(towerBaseX + dx, islandTopY, towerBaseZ + dz, colors.path, matStone);
                if (Math.random() > 0.5) {
                    v.set(towerBaseX + dx, islandTopY + 1, towerBaseZ + dz, colors.path, matStone);
                }
            }
        }
        
        // Wall around pathway
        const towerHalfW = Math.floor(towerWidth / 2);
        for (let dz = 4; dz <= towerHalfW + 2; dz++) {
            v.set(towerBaseX - towerHalfW - 1, islandTopY, towerBaseZ + dz, colors.stone_brown, matStone);
            v.set(towerBaseX + towerHalfW, islandTopY + 1, towerBaseZ + dz, colors.stone_brown, matStone);
            for (let dy = 0; dy <= 1; dy++) {
                v.set(towerBaseX - towerHalfW - 1, islandTopY + 1, towerBaseZ + dz, colors.stone_gray, matStone);
            }
        }
        
        // Windmill hub and sails frame
        const hubY = towerBaseY + 16;
        const hubX = towerBaseX + towerHalfW + 2;
        const hubZ = towerBaseZ;
        
        // Hub
        v.set(hubX, hubY, hubZ, colors.wood_frame, matWood);
        v.set(hubX + 1, hubY, hubZ, colors.wood_frame, matWood);
        v.set(hubX, hubY, hubZ + 1, colors.wood_frame, matWood);
        v.set(hubX, hubY + 1, hubZ, colors.wood_frame, matWood);
        
        // Sails - 4 angled lattice sails
        const sailLen = 8;
        const sailYBase = hubY - 3;
        
        for (let i = 0; i < 4; i++) {
            const angleBase = (i / 4) * Math.PI * 2;
            
            for (let s = 0; s < sailLen; s++) {
                const sFactor = s / sailLen;
                
                // Main diagonal arm
                const armX = Math.floor(Math.cos(angleBase) * s);
                const armY = Math.floor(Math.sin(angleBase) * s * 1.2);
                const armZ = Math.floor(Math.sin(angleBase) * s);
                
                // Two rails with spacing
                const perpX = -Math.sin(angleBase) * 1;
                const perpZ = Math.cos(angleBase) * 1;
                
                // Left rail
                for (let rail = -1; rail <= 1; rail++) {
                    if (rail === 0) continue;
                    const rX = armX + perpX * rail * 0.5;
                    const rY = hubY + armY;
                    const rZ = armZ + perpZ * rail * 0.5;
                    v.set(hubX + rX, rY, hubZ + rZ, colors.wood_frame, matWood);
                    
                    // Crossbar connection
                    for (let c = 0; c < sailLen; c += 2) {
                        const t = c / sailLen;
                        const cX = armX * t;
                        const cY = armY * t;
                        const cZ = armZ * t;
                        v.set(hubX + Math.round(cX) + perpX * rail * 0.5, hubY + Math.round(cY), hubZ + Math.round(cZ) + perpZ * rail * 0.5, colors.wood_frame, matWood);
                    }
                }
            }
            
            // Canvas sails
            const perpX = -Math.sin(angleBase);
            const perpZ = Math.cos(angleBase);
            
            for (let s = 2; s < sailLen - 2; s += 2) {
                const midX = Math.round(Math.cos(angleBase) * s);
                const midY = Math.round(Math.sin(angleBase) * s * 1.2);
                
                for (let w = -1; w <= 1; w++) {
                    for (let d = 2; d < sailLen - 1; d += 2) {
                        const dx = Math.round(Math.cos(angleBase) * d) + perpX * w;
                        const dy = Math.round(Math.sin(angleBase) * d * 1.2);
                        const dz = Math.round(Math.sin(angleBase) * d) + perpZ * w;
                        if (Math.random() > 0.3) {
                            v.set(hubX + dx, hubY + dy, hubZ + dz, colors.canvas_sail, "matte");
                        }
                    }
                }
            }
        }
    }
    
    function buildFoliage() {
        // Stylized tree
        const treeX = -12, treeZ = -12;
        
        // Trunk
        for (let y = 0; y < 6; y++) {
            v.set(treeX, islandTopY + y, treeZ, colors.wood_dark, matWood);
            if (y > 2) {
                v.set(treeX + 1, islandTopY + y, treeZ, colors.wood_dark, matWood);
                v.set(treeX, islandTopY + y, treeZ + 1, colors.wood_dark, matWood);
            }
        }
        
        // Leaves
        for (let dy = -1; dy <= 2; dy++) {
            for (let dx = -2; dx <= 2; dx++) {
                for (let dz = -2; dz <= 2; dz++) {
                    if (Math.random() > 0.3) {
                        v.set(treeX + dx, islandTopY + 4 + dy, treeZ + dz, colors.tree_leaf, "matte");
                    }
                }
            }
        }
        
        // Smaller trees
        for (const [tx, tz] of [[-16, 8], [14, -10], [10, 16]]) {
            for (let y = 0; y < 4 + Math.random() * 2; y++) {
                v.set(tx, islandTopY + y, tz, colors.wood_dark, matWood);
            }
            for (let dy = 0; dy <= 2; dy++) {
                for (let dx = -2; dx <= 2; dx++) {
                    for (let dz = -2; dz <= 2; dz++) {
                        if (dx*dx + dy*dy + dz*dz <= 5 && Math.random() > 0.4) {
                            v.set(tx + dx, islandTopY + 3 + dy, tz + dz, colors.tree_leaf, "matte");
                        }
                    }
                }
            }
        }
        
        // Shrubs
        const shrubLocs = [[-8, -16], [-6, 14], [8, -14], [16, 14], [-20, 0], [20, -8]];
        for (const [sx, sz] of shrubLocs) {
            for (let dy = 0; dy <= 2; dy++) {
                for (let dx = -1; dx <= 1; dx++) {
                    for (let dz = -1; dz <= 1; dz++) {
                        if (dx*dx + dz*dz <= 2 && (dx + dy + dz) > 0) {
                            v.set(sx + dx, islandTopY + dy, sz + dz, colors.shrub, "matte");
                        }
                    }
                }
            }
        }
        
        // Rocks scattered around
        const rockLocs = [[-14, -8], [12, 8], [-8, 12], [6, -16], [-18, 6], [18, -6]];
        for (const [rx, rz] of rockLocs) {
            const size = 2 + Math.floor(Math.random() * 3);
            for (let dy = 0; dy < size; dy++) {
                for (let dx = -Math.floor(size/2); dx <= Math.floor(size/2); dx++) {
                    for (let dz = -Math.floor(size/2); dz <= Math.floor(size/2); dz++) {
                        if (dx*dx + dy*dy*2 + dz*dz <= size*1.5) {
                            const color = Math.random() > 0.5 ? colors.stone_gray : colors.stone_dark;
                            v.set(rx + dx, islandTopY + dy, rz + dz, color, matStone);
                        }
                    }
                }
            }
        }
    }
    
    // Build all features
    buildIsland();
    buildWaterfall();
    buildWindmill();
    buildFoliage();
}
function build(v) {
    Math.seed(12345);
    
    // --- OCEAN & WATER ---
    for (let x = -50; x <= 50; x++) {
        for (let z = -50; z <= 50; z++) {
            const dist = Math.sqrt(x * x + z * z);
            if (dist > 48) {
                v.set(x, 1, z, "#3498db", "glass"); // Blue water layer
                v.set(x, 2, z, "#2980b9", "glass"); // Deeper water
            }
        }
    }
    
    // Sea foam waves (white)
    for (let x = -45; x <= 45; x++) {
        for (let z = -45; z <= 45; z++) {
            const dist = Math.sqrt(x * x + z * z);
            if (dist > 5 && dist < 40) {
                if (Math.random() > 0.5) {
                    v.set(x, 2, z, "rgba(255,255,255,0.6)", "matte"); // Foam
                }
            }
        }
    }
    
    // --- ROCKY CLIFF ---
    // Main cliff structure with basalt
    for (let x = -38; x <= 38; x++) {
        for (let z = -38; z <= 38; x++) {
            const dist = Math.sqrt(x * x + z * z);
            if (dist < 42) {
                let baseHeight = 8 + Math.floor(Math.random() * 35);
                // Add erosion variation
                if (Math.random() < 0.2 && baseHeight > 12) baseHeight--;
                if (Math.random() < 0.1 && baseHeight > 5) baseHeight++;
                
                // Fill from ground up to top
                for (let y = 8; y <= baseHeight; y++) {
                    let color = "#1a1510";
                    if (y < 15) color = "#0d0d0d"; // Dark basalt base
                    if (y > baseHeight - 5) color = "#2a2520"; // Weathering top
                    v.set(x, y, z, color, "stone");
                }
                
                // Add edge roughness
                if (Math.random() < 0.08 && Math.abs(x) > 10 && Math.abs(z) > 10) {
                    if (baseHeight < 40) v.set(x, baseHeight + 1, z, "#3d3d3d", "stone");
                }
            }
        }
    }
    
    // Cliff grass for coastal vegetation
    for (let x = -36; x <= 36; x++) {
        for (let z = -36; z <= 36; x++) {
            const dist = Math.sqrt(x * x + z * z);
            if (dist < 42) {
                v.set(x, 42, z, "#4a7c2e", "matte"); // Coastal grass patches
                if (Math.random() < 0.3) v.set(x, 43, z, "#3d6b24", "stone"); // Grass tufts
            }
        }
    }
    
    // --- LIGHTHOUSE TOWER ---
    const lx = 0;
    const lz = 2;
    const ly = 25;
    const radius = 6;
    const height = 18;
    
    // Base platform on cliff
    v.box(lx - 1, ly - 1, lz - 1, lx + 1, ly, lz + 1, "#5c4d3c", "stone");
    
    // Main cylindrical tower shell
    v.hollowBox(lx - radius, ly, lz - radius, lx + radius, ly + height - 1, lz + radius, "#e74c3c", "matte");
    
    // Red and white horizontal stripes
    for (let stripe = 0; stripe < 8; stripe++) {
        const cy = ly + stripe * 2.25;
        const isRed = stripe % 2 === 0;
        for (let x = lx - radius + 1; x <= lx + radius - 1; x++) {
            for (let z = lz - radius + 1; z <= lz + radius - 1; z++) {
                if (y >= y + stripe * 2.25 && y < y + (stripe + 1) * 2.25) {
                    v.set(x, Math.floor(cy), z, isRed ? "#cc3322" : "#f5e6c8", "matte");
                }
            }
        }
    }
    
    // Vertical windows
    for (let w = -5; w <= 5; w++) {
        const wx = lx - 5 + Math.abs(w);
        const wy = ly + height - 5;
        v.set(wx, wy, lz - radius, "#4ecdc4", "glass");
        v.set(wx, wy, lz + radius, "#4ecdc4", "glass");
    }
    
    // Observation gallery (metal railing around top)
    v.hollowBox(lx - 9, ly + height + 1, lz - 9, lx + 9, ly + height + 2, lz + 9, "#1a1a1a", "metal");
    v.hollowBox(lx - 10, ly + height, lz - 10, lx + 10, ly + height + 1, lz + 10, "#2d2d2d", "glass");
    
    // --- LANTER ROOM ---
    const lanternY = ly + height + 2;
    v.hollowBox(lx - 5, lanternY - 1, lz - 5, lx + 5, lanternY, lz + 5, "#1a1a2e", "metal"); // Metal cage
    v.hollowBox(lx - 4, lanternY - 2, lz - 4, lx + 4, lanternY - 1, lz + 4, "#8b4513", "glass"); // Glass enclosure
    
    // Beacon core (glowing)
    v.sphere(lx, lanternY + 3, lz, 3, "#ffaa77", "emissive");
    
    // Lantern cap/finial
    v.sphere(lx, lanternY + 8, lz, 4, "#1a1a1a", "metal");
    v.sphere(lx, lanternY + 10, lz, 6, "#ccffff", "emissive");
    
    // --- DOORWAY ---
    v.clear(lx - 1, ly + 2, lz - 1);
    v.clear(lx + 1, ly + 2, lz - 1);
    v.clear(lx - 1, ly + 2, lz + 1);
    v.clear(lx + 1, ly + 2, lz + 1);
    
    // Door slab
    v.box(lx - 2, ly + 3, lz - 3, lx + 2, ly + 6, lz - 3, "#8b6f47", "wood");
    
    // --- SMALL WINDOWS ---
    for (let w = -4; w <= -8; w++) {
        const wx = lx - 8 + w;
        v.set(wx, ly + height - 10, lz - 1, "#87ceeb", "glass");
    }
    
    // --- KEEPER'S COTTAGE ---
    const cx = 25;
    const cz = -15;
    const cy = 20;
    
    // Foundation
    v.box(cx - 5, cy - 2, cz - 5, cx + 6, cy, cz + 6, "#5d4037", "stone");
    
    // Walls
    v.box(cx - 5, cy, cz - 5, cx + 6, cy + 5, cz + 6, "#8d6e63", "stone");
    
    // Timber framing and panels
    v.box(cx - 4, cy + 2, cz - 4, cx + 5, cy + 5, cz + 5, "#3e2723", "wood");
    
    // Pitched roof
    for (let ty = 6; ty <= 10; ty++) {
        const roofSize = 12;
        v.box(cx - roofSize, ty, cz - roofSize, cx + roofSize, ty, cz + roofSize, "#4e342e", "wood");
    }
    
    // Chimney
    v.box(cx + 8, cy + 7, cz - 2, cx + 9, cy + 11, cz - 1, "#3e2723", "stone");
    
    // Warm lit window
    v.box(cx - 2, cy + 3, cz - 4, cx - 1, cy + 4, cz - 3, "#ffaa77", "emissive");
    
    // Door
    v.clear(cx - 4, cy + 2, cz);
    v.box(cx - 5, cy + 3, cz, cx - 5, cy + 4, cz + 1, "#8b6f47", "wood");
    
    // --- JETTY (Dock) ---
    for (let dx = -10; dx >= -4; dx++) {
        // Dock floor
        v.box(dx, 2, -5, dx + 1, 4, -1, "#6d4c41", "wood");
        
        // Pillars
        v.cylinder(dx - 0.5, 1, -4, 0.5, 3, "#5d4037", "wood");
        v.cylinder(dx, 1, -3, 0.5, 3, "#5d4037", "wood");
        v.cylinder(dx + 0.5, 1, -4, 0.5, 3, "#5d4037", "wood");
    }
    
    // Jetty railing
    v.line(-10, 5, -3, -4, 5, -3, "#6d4c41", "wood");
}
function build(v) {
    // ============= CASTLE TOWER =============
    const towerR = 11;
    const towerH = 32;
    const stone = ["#6b7280", "#71717a", "#52525b", "#81818c", "#4b5563"];
    const moss = ["#16a34a", "#15803d", "#22c55e", "#4ade80"];
    const brick = ["#7f1d1d", "#991b1b", "#b91c1c", "#d97706"];

    // Main octagonal tower body
    for (let y = 0; y < towerH; y++) {
        const wallThick = towerR - (y < towerH - 3 ? 2 : 1);
        for (let x = -towerR; x <= towerR; x++) {
            for (let z = -towerR; z <= towerR; z++) {
                const dist = Math.sqrt(x * x + z * z);
                if (dist > wallThick && dist <= towerR) {
                    let colorIdx = Math.floor((Math.random() * stone.length));
                    let color = stone[colorIdx];
                    if (Math.random() > 0.92 && y < 28) color = moss[Math.floor(Math.random() * moss.length)];
                    if (Math.random() > 0.98 && y < 15) color = brick[Math.floor(Math.random() * brick.length)];
                    v.set(x, y, z, color);
                }
            }
        }
    }

    // Hollow inside
    for (let y = 0; y < towerH; y++) {
        for (let x = -towerR + 3; x <= towerR - 3; x++) {
            for (let z = -towerR + 3; z <= towerR - 3; z++) {
                if (Math.sqrt(x * x + z * z) < towerR - 2) v.clear(x, y, z);
            }
        }
    }

    // Broken crenellations on top
    for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const cx = Math.round(towerR * Math.cos(angle));
        const cz = Math.round(towerR * Math.sin(angle));
        if (i !== 3) { // broken section
            v.box(cx - 1, towerH, cz - 1, cx + 1, towerH + 3, cz + 1, stone[2]);
        }
    }

    // Rubble at base
    if (typeof Math.random === 'function') {
        for (let i = 0; i < 30; i++) {
            const angle = Math.random() * Math.PI * 2;
            const rad = towerR + 2 + Math.random() * 4;
            const rx = Math.round(rad * Math.cos(angle));
            const rz = Math.round(rad * Math.sin(angle));
            const rh = 1 + Math.floor(Math.random() * 2);
            v.box(rx, 0, rz, rx + (Math.random() > 0.5 ? 1 : 0), rh, rz + (Math.random() > 0.5 ? 1 : 0), stone[Math.floor(Math.random() * stone.length)]);
        }
    }

    // Arched doorway
    const doorH = 7;
    const doorW = 4;
    for (let y = 0; y < doorH; y++) {
        for (let z = -doorW; z <= doorW; z++) {
            const top = doorH - 2 - Math.round(Math.sqrt(doorW * doorW - z * z));
            if (y <= top || Math.abs(z) > doorW - 1) v.clear(towerR - 1, y, z);
        }
    }

    // Creeping vines
    for (let i = 0; i < 20; i++) {
        const angle = (i / 20) * Math.PI * 2;
        const cx = Math.round(towerR * Math.cos(angle));
        const cz = Math.round(towerR * Math.sin(angle));
        const height = 5 + Math.floor(Math.random() * 20);
        for (let y = 0; y < height; y++) {
            if (Math.random() > 0.6) v.set(cx, y, cz, moss[Math.floor(Math.random() * moss.length)]);
        }
    }

    // ============= DRAGON =============
    const dPrimary = "#dc2626";
    const dDarker = "#991b1b";
    const dLight = "#fdba74";
    const dGold = "#fbbf24";
    const dScale = "#ea580c";

    // Dragon body - perched on tower top
    const bx = 0, by = 33, bz = -2;
    v.box(bx - 4, by, bz - 3, bx + 8, by + 4, bz + 3, dPrimary);

    // Segmented armor plates
    for (let i = 0; i < 6; i++) {
        v.box(bx - 3 + i * 2 - 1, by + 1, bz - 2, bx - 2 + i * 2, by + 3, bz + 2, dDarker);
    }

    // Spinal ridges
    for (let i = -3; i <= 7; i++) {
        const sx = bx + i;
        const offset = Math.sin(i * 0.5) * 2;
        v.set(sx, by + 5 + offset, bz, dDarker);
        v.set(sx, by + 6 + offset, bz, dDarker);
        if (i % 3 === 0) {
            v.set(sx, by + 7 + offset, bz, dGold);
        }
    }

    // Tail - curving around tower
    const tailPoints = [
        {x: bx - 5, y: by, z: bz},
        {x: bx - 6, y: by - 1, z: bz + 2},
        {x: bx - 7, y: by - 2, z: bz + 4},
        {x: bx - 8, y: by - 3, z: bz + 5},
        {x: bx - 7, y: by - 4, z: bz + 6},
        {x: bx - 5, y: by - 5, z: bz + 6},
        {x: bx - 3, y: by - 5, z: bz + 5},
        {x: bx - 2, y: by - 4, z: bz + 5},
        {x: bx - 1, y: by - 5, z: bz + 8},
        {x: bx + 1, y: by - 6, z: bz + 9},
        {x: bx + 3, y: by - 7, z: bz + 8},
        {x: bx + 5, y: by - 7, z: bz + 6},
    ];
    for (let i = 0; i < tailPoints.length - 1; i++) {
        const p0 = tailPoints[i];
        const p1 = tailPoints[i + 1];
        const len = Math.sqrt((p1.x - p0.x) ** 2 + (p1.y - p0.y) ** 2 + (p1.z - p0.z) ** 2);
        const steps = len > 1 ? Math.ceil(len) : 1;
        for (let t = 0; t < steps; t++) {
            const a = t / steps;
            const tx = Math.round(p0.x + (p1.x - p0.x) * a);
            const ty = Math.round(p0.y + (p1.y - p0.y) * a);
            const tz = Math.round(p0.z + (p1.z - p0.z) * a + Math.sin(a * Math.PI) * 2);
            const scaleType = i < tailPoints.length - 4 ? dScale : dDarker;
            v.box(tx - 1, ty - 1, tz - 1, tx + 1, ty + 1, tz + 1, dPrimary);
            v.set(tx, ty + 1, tz, scaleType);
            if (i % 3 === 0) v.set(tx, ty + 2, tz, dGold);
        }
    }

    // Clawed feet gripping tower ramparts
    const feetPositions = [
        {x: 3, y: 30, z: 4},
        {x: 5, y: 29, z: 6},
        {x: -2, y: 30, z: -5},
        {x: 0, y: 31, z: -7}
    ];
    for (const fp of feetPositions) {
        v.box(fp.x - 1, fp.y - 2, fp.z - 1, fp.x + 1, fp.y + 1, fp.z + 1, dPrimary);
        v.set(fp.x, fp.y - 2, fp.z, dDarker);
        v.set(fp.x, fp.y - 3, fp.z, dDarker);
    }

    // Neck - arched forward
    const neckStart = {x: bx + 9, y: by + 3, z: bz};
    const neckEnd = {x: 14, y: 45, z: bz + 8};
    const neckSteps = 12;
    for (let i = 0; i < neckSteps; i++) {
        const a = i / neckSteps;
        const nx = Math.round(neckStart.x + (neckEnd.x - neckStart.x) * a + Math.sin(a * Math.PI) * 3);
        const ny = Math.round(neckStart.y + (neckEnd.y - neckStart.y) * a);
        const nz = Math.round(neckStart.z + (neckEnd.z - neckStart.z) * a);
        v.box(nx - 2, ny - 2, nz - 2, nx + 2, ny + 2, nz + 2, dPrimary);
        if (i % 2 === 0) v.set(nx, ny + 3, nz, dScale);
    }

    // Dragon head
    const hx = 16, hy = 46, hz = bz + 10;
    v.box(hx - 4, hy - 1, hz - 3, hx + 6, hy + 3, hz + 3, dPrimary);
    v.box(hx - 2, hy, hz + 3, hx + 2, hy + 2, hz + 8, dPrimary);

    // Horns - multiple pairs
    v.box(hx - 1, hy + 3, hz - 1, hx + 1, hy + 7, hz, dDarker);
    v.box(hx - 2, hy + 3, hz + 1, hx - 1, hy + 6, hz + 3, dDarker);
    v.box(hx + 1, hy + 3, hz + 1, hx + 2, hy + 6, hz + 3, dDarker);
    v.box(hx - 2, hy + 4, hz + 4, hx + 2, hy + 8, hz + 6, dGold);

    // Snout details
    v.box(hx - 1, hy - 1, hz + 5, hx + 1, hy, hz + 8, dDarker);
    v.set(hx - 1, hy - 1, hz + 9, dPrimary);
    v.set(hx + 1, hy - 1, hz + 9, dPrimary);

    // Glowing eyes
    v.set(hx - 1, hy + 1, hz + 5, "#ffd", "emissive");
    v.set(hx - 1, hy + 2, hz + 5, "#ffd", "emissive");
    v.set(hx + 1, hy + 1, hz + 5, "#ffd", "emissive");
    v.set(hx + 1, hy + 2, hz + 5, "#ffd", "emissive");
    v.set(hx - 1, hy + 1, hz + 4, "#ff0", "emissive");
    v.set(hx + 1, hy + 1, hz + 4, "#ff0", "emissive");

    // ============= WINGS =============
    // Left wing - spread high and back
    const leftWingBase = {x: bx + 2, y: by + 3, z: bz + 2};
    for (let rib = 0; rib < 6; rib++) {
        const ribLen = 18 + rib * 2;
        const dyBase = -rib * 2;
        const dzBase = rib * 4;
        for (let r = 1; r <= ribLen; r++) {
            const wx = Math.round(leftWingBase.x + r * 1.5 - Math.sin(r * 0.15) * 3);
            const wy = Math.round(leftWingBase.y + dyBase + dyBase * r / 5 - Math.sin(r * 0.1) * 4);
            const wz = Math.round(leftWingBase.z + dzBase + dzBase * r / 8 + Math.cos(r * 0.15) * 2);
            v.set(wx, wy, wz, "#3a1");
            // Wing membrane
            if (rib < 5) {
                const nextRibLen = ribLen + rib * 2;
                const dx = (leftWingBase.x + 1 * r) - wx;
                const dz2 = leftWingBase.z + (rib + 1) * 4;
                for (let m = 1; m <= 5; m++) {
                    if (Math.random() > 0.2) v.set(wx + Math.floor(dx * m / 5), wy, wz + Math.floor((dz2 - wz) * m / 5), "#534");
                }
            }
        }
    }

    // Right wing - spread slightly lower, more dramatic angle
    const rightWingBase = {x: bx + 2, y: by + 2, z: bz - 4};
    for (let rib = 0; rib < 6; rib++) {
        const ribLen = 16 + rib;
        const dyBase = -rib * 2.5;
        const dzBase = -rib * 5;
        for (let r = 1; r <= ribLen; r++) {
            const wx = Math.round(rightWingBase.x + r * 1.3 - Math.sin(r * 0.18) * 2);
            const wy = Math.round(rightWingBase.y + Math.sin(r * 0.2) * 6 + dyBase - dyBase * r / 6);
            const wz = Math.round(rightWingBase.z + dzBase + dzBase * r / 7 - Math.sin(r * 0.12) * 4);
            v.set(wx, wy, wz, "#3a1");
            if (rib < 5) {
                for (let m = 1; m <= 5; m++) {
                    if (Math.random() > 0.25) v.set(wx + Math.floor(1 * r * m / 6), wy, wz + Math.floor((Math.cos(r * 0.1) * 3) * m / 6), "#534");
                }
            }
        }
    }

    // Wing arm bones
    v.box(leftWingBase.x - 2, leftWingBase.y - 3, leftWingBase.z - 1, leftWingBase.x + 2, leftWingBase.y + 1, leftWingBase.z + 3, dPrimary);
    v.box(rightWingBase.x - 2, rightWingBase.y - 4, rightWingBase.z - 3, rightWingBase.x + 2, rightWingBase.y, rightWingBase.z + 1, dPrimary);

    // ============= FIRE BREATH =============
    const mouthPos = {x: hx + 2, y: hy, z: hz + 10};
    const fireColors = ["#ffd700", "#ff8c00", "#ff4500", "#ff6347", "#8b0000"];
    let fireX = mouthPos.x + 1;
    let fireY = mouthPos.y;
    let fireZ = mouthPos.z + 2;
    const fireEnd = {x: fireX + 12, y: fireY + 6, z: fireZ - 8};

    // Main fire burst cone
    for (let d = 0; d < 15; d++) {
        const progress = d / 15;
        const width = 4 - progress * 2;
        for (let dx = -Math.floor(width); dx <= Math.floor(width); dx++) {
            for (let dy = -Math.floor(width); dy <= Math.floor(width); dy++) {
                for (let dz = -Math.floor(width); dz <= Math.floor(width); dz++) {
                    const noise = Math.random();
                    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
                    if (dist < width) {
                        const colorIdx = Math.min(Math.floor(noise * fireColors.length), 4);
                        const fx = Math.round(fireX + dx + (fireEnd.x - fireX) * progress + Math.sin(d * 0.3) * 3);
                        const fy = Math.round(fireY + dy + (fireEnd.y - fireY) * progress + Math.cos(d * 0.25) * 2);
                        const fz = Math.round(fireZ + dz + (fireEnd.z - fireZ) * progress + Math.sin(d * 0.2) * 2);
                        v.set(fx, fy, fz, fireColors[colorIdx], "emissive");
                    }
                }
            }
        }
    }

    // Core white-hot fire
    for (let d = 0; d < 8; d++) {
        const cx = Math.round(fireX + (fireEnd.x - fireX) * (d / 15));
        const cy = Math.round(fireY + (fireEnd.y - fireY) * (d / 15) + Math.sin(d * 0.4) * 1.5);
        const cz = Math.round(fireZ + (fireEnd.z - fireZ) * (d / 15) + Math.cos(d * 0.35) * 1.5);
        v.set(cx, cy, cz, "#fff", "emissive");
        v.set(cx + Math.round(Math.sin(d * 0.5)), cy, cz, "#ffff80", "emissive");
        v.set(cx, cy + Math.round(Math.cos(d * 0.5)), cz, "#fff080", "emissive");
    }

    // Embers and sparks
    for (let i = 0; i < 40; i++) {
        const ex = Math.round(fireX + 10 + Math.random() * 6 - 3);
        const ey = Math.round(fireY + 4 + Math.random() * 6 - 3);
        const ez = Math.round(fireZ - 4 + Math.random() * 6 - 3);
        v.set(ex, ey, ez, Math.random() > 0.5 ? "#ff0000" : "#ff4500", "emissive");
    }
}
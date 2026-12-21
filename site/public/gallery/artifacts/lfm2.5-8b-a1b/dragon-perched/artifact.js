function build(v) {
    // Helper to ensure within bounds and not exceed limit
    const pad = 1;
    const mx = 64;
    const mxMinus1 = 63;
    const mz = 64;
    const mzMinus1 = 63;
    const yb = 128;
    const yMinus1 = 127;
    const zb = 64;
    const zbMinus1 = 63;

    // Define colors
    const gray = "#8b8c8e";
    const mossyStone = "#c6a89f";
    const emer = "#ffd700";

    // Clear any existing voxels (ensures clean scene)
    v.clear(0, 0, 0, 0, 0, 0, "", "");

    // ---- Castle ruins ----
    const towerRadius = 10;
    const towerHeight = 12;
    // Tower base (circular)
    v.box(-towerRadius, -yb, towerRadius, -towerRadius + towerHeight, 0, emer, "matte");
    v.set(towerRadius, 0, towerRadius, -yb + towerHeight - 1, grey, emer, "matte");
    v.set(-towerRadius, 0, -1, towerRadius, -yb + towerHeight - 1, mossyStone, "matte");
    // Crumbling arch doorway
    const archY0 = -towerRadius - 5;
    const archY1 = -towerRadius + 5;
    v.box(-towerRadius, -yb, archY0, towerRadius, -yb, 0, "#69696e", "matte");
    v.set(towerRadius, -yb, -archY0, towerRadius, -yb, 0, "#2e5a27", "matte");
    // Vines and moss accents
    v.set(towerRadius, -yb, -archY0, towerRadius, -yb, 0, "#4a7b59", "matte");
    v.set(-towerRadius, -yb, -archY1, towerRadius, -yb, 0, "#2c3e50", "matte");

    // ---- Dragon body ----
    // Torso (segmented)
    const torsoX0 = 0;
    const torsoX1 = 2 * towerRadius + 2;
    const torsoY0 = -towerHeight - 8;
    const torsoY1 = -towerHeight + 8;
    v.box(torsoX0, torsoY0, torsoX1, torsoX1, torsoY1, emer, "matte");

    // Head
    const headX0 = -towerHeight - 12;
    const headX1 = 2 * towerHeight + 2;
    const headY0 = -towerHeight - 12;
    const headY1 = -towerHeight + 12;
    v.box(headX0, headY0, headX1, headX1, headY1, emer, "matte");

    // Claws
    const clawX0 = headX0 - 2;
    const clawX1 = headX1 + 2;
    v.set(clawX0, headY0, clawX1, headY1, 0, emer, "matte");

    // Armored plates
    const armX0 = headX0 - 3;
    const armX1 = headX1 + 3;
    v.box(armX0, headY0, armX1, armX1, headY1, emer, "matte");

    // Tail
    const tailX0 = headX1 + clawX1;
    v.set(tailX0, headY0, tailX0 + 6, headY1, 0, emer, "matte");

    // ---- Dragon wings ----
    v.line(tailX0, headY1, -towerRadius - 4, -towerHeight - 2, gray, emer, "matte");
    v.line(tailX0, headY1, 2 * towerRadius + 4, headY1 - 4, gray, emer, "matte");

    // ---- Eyes ----
    const eyeX0 = -towerHeight - 3;
    const eyeY0 = -towerHeight + 7;
    v.set(eyeX0, eyeY0, eyeX0 + 1, eyeY0 - 0.5, emer, "matte");
    v.set(eyeX0 + 0.5, eyeY0 - 0.5, headX1 + 0.5, eyeY0 - 1.5, emer, "matte");

    // ---- Fiery breath ----
    const flameX0 = 0;
    const flameY0 = -towerHeight + 2;
    const flameX1 = headX1;
    const flameY1 = headY0 - 4;
    v.line(flameX0, flameY0, flameX1, flameY1, emer, "#ff4500", "matte");
}
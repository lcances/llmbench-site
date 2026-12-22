function build(v) {
    const stone = 0x6b6f6b;
    const darkStone = 0x555855;
    const mossGreen = 0x4a8245;
    const brick = 0x7f6652;
    const wood = '#4e2a15';
    const leather = 0x5c4033;
    const wingMembrane = 0x8B3118;
    const fire = 0xffaa00;
    const flameYellow = 0xffdd55;
    const dragonGreen = 0x456832;
    const gold = 0xffd700;

    // Castle tower
    v.cylinder(0, -8, 0, 10, 28, stone, "matte");
    v.cylinder(2, -8, 1, 8, 26, darkStone, "matte");
    v.box(2, 6, 2, 7, 20, 7, darkStone, "matte");
    v.cylinder(4, 26, 4, 8, 4, brick, "matte");
    v.hollowBox(2, 6, 2, 7, 22, 7, darkStone, "matte");
    v.set(4, 12, 6, 0x3a3a3a);
    v.line(11, 24, 11, 11, 11, 26, brick, "matte");
    v.line(-11, 24, -11, -11, 11, 10, brick, "matte");
    v.sphere(-13, 27, -9, 3, mossGreen, "matte");
    v.sphere(13, 27, -12, 2, mossGreen, "matte");
    v.box(-9, 30, -4, -2, 34, 9, mossGreen, "matte");
    v.set(9, 13, -8, 0x335522);
    v.box(-6, 24, 8, 2, 26, 14, mossGreen, "matte");

    // Dragon body
    v.box(-4, 26, -3, 3, 30, 4, dragonGreen, "matte");
    v.sphere(3, 28, 1, 4, dragonGreen, "matte");
    v.line(4, 27, 2, 2, 33, 4, dragonGreen, "matte");
    v.line(3, 27, 2, 5, 33, 3, dragonGreen, "matte");
    v.box(-5, 29, -8, 7, 32, -4, dragonGreen, "matte");
    v.line(-9, 34, -8, -4, 34, -4, dragonGreen, "matte");
    v.line(8, 34, -8, 4, 34, -4, dragonGreen, "matte");
    v.set(0, 31, -6, gold);
}
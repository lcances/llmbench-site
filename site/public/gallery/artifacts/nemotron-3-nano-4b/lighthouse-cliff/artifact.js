function build(v) {
  // Ocean translucent water layers at y=0
  v.box(-32, 0, -32, 32, 0, 32, "0x0aaf9f", "glass");
  v.box(-16, 0, -16, 16, 0, 16, "0x00c8cc", "glass");
  v.box(-8, 0, -8, 8, 0, 8, "0x00b3d5", "glass");

  // Sea foam crest at y=0
  v.box(-16, 0, -16, 16, 0, 16, "0xffffff", "matte");
  v.box(-8, 0, -8, 8, 0, 8, "0xffffff", "matte");

  // Rocky cliff foundation
  v.box(-48, 0, -48, 48, 0, 48, "0x5c4a3a", "matte");

  // Lighthouse cylinder
  v.box(-8, 20, 32, 8, 20 + 60 - 1, 32, "0xcc3322", "glass");

  // Upper red stripe
  v.box(-8, 20 + 56, 32, 8, 20 + 56, 32, "0xcc3322", "glass");

  // White top cap
  v.box(-8, 20 + 59, 32, 8, 20 + 59, 32, "0xffffff", "glass");

  // Lantern glass housing
  v.box(-4, 20 + 58, 36, 4, 20 + 58, 36, "0xffffff", "glass");

  // Metal cap (bottom of housing)
  v.box(-4, 20 + 58, 36, 4, 20 + 58, 36, "0x333333", "metal");

  // Emissive beacon core
  v.set(0, 20 + 59, 36, "0xffd700", "emissive");

  // Two glass windows inside lighthouse
  v.box(-1, 20 + 58, 35, 1, 20 + 58, 35, "0xffffff", "glass");
  v.box(1, 20 + 58, 35, 1, 20 + 58, 35, "0xffffff", "glass");

  // Observer gallery wall and windows
  v.hollowBox(-8, 20 + 57, 32, 8, 20 + 58, 32, "0x666666", "matte");
  v.box(-2, 20 + 57, 34, 1, 20 + 58, 29, "0xffffff", "glass");
  v.box(2, 20 + 57, 34, 1, 20 + 58, 29, "0xffffff", "glass");

  // Keeper's cottage
  v.box(-32, 40, 30, -28, 45, 34, "0x9b6d76", "matte");
  v.hollowBox(-32, 44, 30, -28, 44, 34, "0xffffff", "matte");
  v.set(-30, 43, 32, "0xffcc00", "emissive");

  // Weathered wooden dock/jetty
  v.box(-36, -2, 0, 36, -1, 6, "0x5c4a3a", "matte");
}
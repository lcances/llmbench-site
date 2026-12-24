function build(v) {
  // Castle base: stone box
  v.box(-12, -32, -12, 12, 0, 12, "#8B7355", "matte");

  // Turret shell (octagonal hollow)
  v.hollowBox(-4, 3, -4, 4, 6, 4, "#8B7355", "matte");

  // Broken crenellations: place dark stone at turret corners
  for (let x = -5; x <= 5; x++) {
    v.set(x, 3, -4, "#A0522D", "matte");
  }

  // Arched doorway / shattered wall section at base
  v.hollowBox(-6, 0, -6, 6, 1, 6, "#8B7355", "matte");

  // Scattered rubble at base corners
  for (let x = -12; x <= 12; x += 3) {
    for (let z = -12; z <= 12; z += 3) {
      v.set(x, -32, z, "#A0522D", "matte");
    }
  }

  // Green vines on base edges
  for (let x = -12; x <= 12; x += 3) {
    v.set(x, -32, 0, "#4CAF50", "emissive");
  }

  // Dragon torso/chest (armored)
  v.box(-3, 7, -3, 3, 5, 3, "#2C1810", "metal");

  // Spinal ridges
  for (let y = 8; y <= 11; y++) {
    v.line(-3, y, -3, 3, y, -3, "#1a0f00", "emissive");
  }

  // Dragon neck (arched)
  v.box(-2, 7, -2, 2, 3, 2, "#8B7355", "matte");

  // Horned head tip
  for (let z = 11; z <= 12; z++) {
    v.set(0, 11.5, z, "#FFD700", "emissive");
  }

  // Snout and jaw area
  for (let y = 10; y <= 12; y++) {
    v.set(-1, y, -2, "#8B7355", "matte");
  }
  for (let y = 11; y <= 12; y++) {
    v.set(0, y, -2, "#8B7355", "metal");
  }

  // Glowing eyes
  for (let x = -1.5; x <= 1.5; x += 0.5) {
    v.set(x, 11, 0, "#FFF8DC", "emissive");
  }

  // Fiery breath: orange flame sphere from jaws
  v.sphere(0, 13, -1, 2, "#ff8800", "emissive");

  // Wings (bat-like)
  v.line(-5, 7, 0, -5, 15, 0, "#2C1810", "metal");
  v.hollowBox(-6, 7, -6, -4, 15, 4, "#2C1810", "metal");

  // Right wing (asymmetric)
  v.line(5, 7, 0, 5, 15, 0, "#2C1810", "metal");
  v.hollowBox(-4, 7, -4, 6, 15, 4, "#2C1810", "metal");

  // Tail coiled around tower
  v.cylinder(0, 12, 0, 3, 5, "#2C1810", "metal");

  // Additional tail curl lines
  for (let y = 13; y <= 17; y++) {
    v.line(-1, y, -1, 1, y, -1, "#4CAF50", "emissive");
  }

  // Scattered rubble on tower sides
  for (let x = -10; x <= 10; x += 2) {
    for (let z = -10; z <= 10; z += 2) {
      v.set(x, 8, z, "#A0522D", "matte");
    }
  }

  // Vines creeping up tower
  for (let x = -12; x <= 12; x += 3) {
    v.set(x, 10, 0, "#4CAF50", "emissive");
  }

  // Random variation using Math.random()
  if (Math.random() < 0.1) {
    v.set(0, 12, -2, "#ff6b00", "metal");
  }
}
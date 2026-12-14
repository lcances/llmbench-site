function build(v) {
  const seed = Math.random() * 1000000;
  const seedShuffled = Math.random().toString(36).substring(0, 6);

  // Sea foam
  v.set(-300, -310, -600, '#f5e6c8', '#f5e6c8');
  v.set(-300, -310, -590, '#e8cfa8', '#e8cfa8');

  // Ocean (glass blue teal)
  v.box(-60, -32, -60, 60, -28, -60, '#dceaf5', 'glass');
  v.box(-60, -32, -60, 60, -28, -55, '#dceaf5', 'glass');

  // Ocean foam waves
  v.box(59, -31, -63, 64, 26, -63, '#f5e6c8', '#f5e6c8');
  v.clear(59, -31, -60, 64, 27, -63, '#e0d5c8');

  // Rocky cliff left - darker, craggy
  v.box(-70, -30, -68, 60, 45, -68, '#555555', '#444');
  v.clear(-69, -29, -68, 61, 46, -68, '#999999', '#111');

  // Rocky cliff top peaks
  v.box(-45, -29, -68, 56, 48, -68, '#aaa', '#444');
  v.box(-45, -29, -67, 56, 47, -67, '#999', '#222');
  v.box(-70, -29, -68, 60, 49, -68, '#bbb', '#000');

  // Lighthouse tower base
  v.box(-65, 3, -64, 69, 50, -64, '#cc3322', '#cc3322');

  // Striped lighthouse
  for (let i = 0; i <= 30; i += 4) {
    v.set(-62 + i, 3, -64, 69, 50, -64, '#ffffff', '#cc3322');
    v.set(-62 - i, 3, -64, 69, 50, -64, '#ffffff', '#cc3322');
  }
  v.set(-62, 3, -64, 69, 50, -64, '#cc3322', '#cc3322');
  v.set(-64, 3, -64, 69, 50, -64, '#cc3322', '#cc3322');

  // Lantern
  v.box(-60, 12, -60, 102, 27, -60, '#ffffff', '#33231a');
  v.set(-60, 12, -60, 102, 27, -60, '#cc220b', '#cc220b');
  v.set(-61, 12, -61, 102, 28, -61, '#cf0b09', '#cf0b09');

  // Beacon core - emissive
  v.set(-60, 12, -60, 102, 27, -60, '#ffaa00', '#ffaa00');
  v.box(-67, -33, -67, 28, -35, -68, '#ff8000', '#ff8000');
  v.clear(-61, -33, -67, 29, -32, -68, '#ffaa00', '#ffaa00');

  // Keeper's cottage
  v.box(-40, -45, -90, 58, 55, -90, '#8b9388', '#8b9388');

  // Cottage wall details
  v.set(-45, -15, -88, 52, 55, -88, '#70757a', '#70757a');
  v.clear(-45, -18, -88, 58, 60, -88, '#8b4513', '#8b4513');

  // Cottage roof
  v.box(-50, -89, -96, 52, 72, -96, '#8b9388', '#8b9388');

  // Cottage window - light
  v.box(-43, -28, -90, 52, 28, -90, '#ffecd2', '#ffecd2');

  // Gate/jetty wood
  v.set(-52, -88, -88, 52, 66, -88, '#8b7355', '#8b7355');
  v.clear(-70, -88, -85, 66, 68, -85, '#8b7355', '#8b7355');

  // Jetty railing
  for (let i = -33; i <= 33; i += 2) {
    v.set(-87, -90, -83 + i, 60, 62, -83 + i, '#8b7355', '#8b7355');
    v.set(-87, -90, -83 - i, 60, 62, -83 - i, '#8b7355', '#8b7355');
  }

  // Cliff edges
  v.box(-80, -32, -65, 65, 58, -65, '#555555', '#444');

  // Add organic detail with seeded randomness
  for (let i = 0; i < 2000; i++) {
    if (Math.random() < 0.2) {
      v.clear(-64 + Math.floor(Math.random() * 40), 0, -80 + Math.floor(Math.random() * 40), 60, 20, Math.random() * 100, '#cccccc');
    }
  }
}
function build(v) {
  // Ocean water - translucent glass blue
  const WATER_COLOR = "#1a7bcf";
  const FOAM_COLOR = "#ffffff";
  
  // Cliff colors
  const ROCK_COLOR = "#5c5852";
  const BASALT_COLOR = "#2a2a2a";
  const GRASS_COLOR = "#4a8c3a";
  
  // Lighthouse colors
  const RED_STRIP = "#cc3322";
  const WHITE_STRIP = "#f5f5f5";
  const DOOR_COLOR = "#4a3728";
  const WINDOW_COLOR = "#87ceeb";
  const RAIL_COLOR = "#8b7355";
  
  // Lantern room
  const GLASS_COLOR = "#a8d8e8";
  const CAP_COLOR = "#444444";
  const BEACON_COLOR = "#ffdd44";
  
  // Cottage colors
  const COTTAGE_WOOD = "#785638";
  const COTTAGE_STONE = "#7d7568";
  const ROOF_COLOR = "#4a4a4a";
  const LIGHT_WINDOW_COLOR = "#ffdd77";
  
  // Jetty colors
  const WOOD_COLOR = "#6b5342";
  const WOOD_DARK = "#523e2f";
  
  // Helper: random number for organic textures
  const rnd = () => Math.random();
  
  // ============ OCEAN & WAVES ============
  // Water base around the periphery
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      const dist2 = x * x + z * z;
      if (dist2 > 10240) {
        // Outer ring of water
        v.set(x, 0, z, WATER_COLOR, "glass");
        v.set(x, -1, z, WATER_COLOR, "glass");
      }
    }
  }
  
  // White sea foam crests at water line
  const foamPoints = [
    {x: -58, z: -42}, {x: -52, z: -38}, {x: -45, z: -45},
    {x: 55, z: -50}, {x: 50, z: -45}, {x: 48, z: -58},
    {x: -50, z: 48}, {x: -55, z: 52}, {x: 45, z: 55},
    {x: -60, z: 0}, {x: -63, z: 30}, {x: -62, z: -35},
    {x: 60, z: 10}, {x: 62, z: -25}, {x: 63, z: 40}
  ];
  
  foamPoints.forEach((p) => {
    v.set(p.x, 0, p.z, FOAM_COLOR, "matte");
    if (rnd() > 0.5) v.set(p.x + 1, 0, p.z, FOAM_COLOR, "matte");
    if (rnd() > 0.7) v.set(p.x, 0, p.z + 1, FOAM_COLOR, "matte");
    if (rnd() > 0.6 && rnd() > 0.5) v.set(p.x, 1, p.z, FOAM_COLOR, "matte");
  });
  
  // ============ ROCKY CLIFF ============
  const CENTER_X = 0;
  const CENTER_Z = 20;
  
  // Main cliff volume - irregular craggy shape
  for (let y = 0; y < 48; y++) {
    let radius = 20 - (y * 0.25);
    if (radius < 8) radius = 8;
    const heightProgress = y / 48;
    
    for (let x = -radius - 15; x <= radius + 15; x++) {
      for (let z = CENTER_Z - radius - 15; z <= CENTER_Z + radius + 15; z++) {
        const distFromCenterX = Math.abs(x - CENTER_X);
        const distFromCenterZ = Math.abs(z - CENTER_Z);
        const distortedX = x + Math.sin(y * 0.3) * 2;
        const distortedZ = z + Math.cos(y * 0.4) * 2;
        
        const dx = Math.abs(distortedX - CENTER_X);
        const dz = Math.abs(distortedZ - CENTER_Z);
        
        // Jagged elliptical shape
        const shapeFactor = (dx * dx) / ((radius + 8) ** 2) +
                           (dz * dz) / (radius ** 2);
        
        // Asymmetric - more on one side (where lighthouse sits)
        const sideFactor = distortedZ > CENTER_Z ? 0.85 : 1.15;
        
        if (shapeFactor < sideFactor && rnd() > 0.02) {
          // Base colors for cliff
          let color = ROCK_COLOR;
          // Black basalt patches for organic texture
          if (y < 15 && rnd() > 0.8) color = BASALT_COLOR;
          // Lighter weathered rocks near top
          if (heightProgress > 0.7) color = "#6e6a62";
          
          v.set(Math.round(distortedX), y, distortedZ, color, "matte");
          
          // Add some noise for rocky crags
          if (radius < 12 && rnd() > 0.85) {
            v.set(Math.round(distortedX) + 1, y, distortedZ, color, "matte");
          }
        }
      }
    }
  }
  
  // Grass patches on top of cliff
  for (let x = -8; x <= 8; x++) {
    for (let z = CENTER_Z - 6; z <= CENTER_Z + 6; z++) {
      const y = 48;
      if (rnd() > 0.3) {
        v.set(CENTER_X + x, y, z, GRASS_COLOR, "matte");
      }
      // Small tufts of grass
      if (rnd() > 0.85) {
        v.set(CENTER_X + x, y + 1, z, GRASS_COLOR, "matte");
      }
    }
  }
  
  // ============ LIGHTHOUSE TOWER ============
  const LIGHOUSE_BASE_Y = 46;
  const TOWER_RADIUS = 5;
  const TOWER_HEIGHT = 35;
  
  // Main tower cylinder with stripes
  stripeHeight = 4;
  for (let y = 0; y < TOWER_HEIGHT; y++) {
    let baseY = LIGHOUSE_BASE_Y + y;
    let cylinderRadius = TOWER_RADIUS - (y * 0.05); // slightly tapered
    if (cylinderRadius < 4) cylinderRadius = 4;
    
    // Determine stripe color
    const stripeIndex = Math.floor(y / stripeHeight);
    const stripeColor = (stripeIndex % 2 === 0) ? RED_STRIP : WHITE_STRIP;
    
    for (let angle = 0; angle < 2 * Math.PI; angle += 0.3) {
      const px = CENTER_X + Math.cos(angle) * cylinderRadius;
      const pz = CENTER_Z + Math.sin(angle) * cylinderRadius;
      
      // Only draw outer ring
      v.set(Math.round(px), baseY, Math.round(pz), stripeColor, "matte");
      
      // Fill interior occasionally
      if (angle > 0.3) {
        if (rnd() > 0.7) {
          for (let r = 1; r < cylinderRadius; r++) {
            const inX = CENTER_X + Math.cos(angle) * r;
            const inZ = CENTER_Z + Math.sin(angle) * r;
            v.set(Math.round(inX), baseY, Math.round(inZ), stripeColor, "matte");
          }
        }
      }
    }
  }
  
  // Recessed doorway at base of tower
  const DOOR_Y = LIGHOUSE_BASE_Y + 2;
  v.clear(CENTER_X, DOOR_Y, CENTER_Z + TOWER_RADIUS + 1);
  v.clear(CENTER_X, DOOR_Y, CENTER_Z + TOWER_RADIUS + 2);
  v.clear(CENTER_X + 1, DOOR_Y, CENTER_Z + TOWER_RADIUS + 1);
  v.clear(CENTER_X + 1, DOOR_Y, CENTER_Z + TOWER_RADIUS + 2);
  v.set(CENTER_X, DOOR_Y, CENTER_Z + TOWER_RADIUS + 3, DOOR_COLOR, "matte");
  v.set(CENTER_X + 1, DOOR_Y, CENTER_Z + TOWER_RADIUS + 3, DOOR_COLOR, "matte");
  
  // Small windows around tower
  const windowYs = [LIGHOUSE_BASE_Y + 10, LIGHOUSE_BASE_Y + 15, LIGHOUSE_BASE_Y + 22];
  windowYs.forEach(wy => {
    const angles = [0.4, 2.0, 3.5, 5.0];
    angles.forEach(angle => {
      const wx = CENTER_X + Math.cos(angle) * TOWER_RADIUS;
      const wz = CENTER_Z + Math.sin(angle) * TOWER_RADIUS;
      v.set(Math.round(wx), wy, Math.round(wz), WINDOW_COLOR, "glass");
      if (rnd() > 0.4) v.set(Math.round(wx), wy, Math.round(wz), WINDOW_COLOR, "glass");
    });
  });
  
  // ============ OBSERVATION GALLERY ============
  const GALLERY_Y = LIGHOUSE_BASE_Y + TOWER_HEIGHT - 6;
  
  // Railing
  for (let angle = 0; angle < 2 * Math.PI; angle += 0.25) {
    const railX = CENTER_X + Math.cos(angle) * (TOWER_RADIUS + 1);
    const railZ = CENTER_Z + Math.sin(angle) * (TOWER_RADIUS + 1);
    
    v.set(Math.round(railX), GALLERY_Y, Math.round(railZ), RAIL_COLOR, "matte");
    v.set(Math.round(railX), GALLERY_Y + 1, Math.round(railZ), RAIL_COLOR, "matte");
    
    // Vertical railing posts every few degrees
    if (angle % 0.7 < 0.25) {
      v.line(Math.round(railX), GALLERY_Y - 1, Math.round(railZ),
             Math.round(railX), GALLERY_Y + 1, Math.round(railZ), RAIL_COLOR, "matte");
    }
  }
  
  // Gallery floor
  v.box(CENTER_X - TOWER_RADIUS, GALLERY_Y - 1, CENTER_Z - TOWER_RADIUS,
        CENTER_X + TOWER_RADIUS, GALLERY_Y - 1, CENTER_Z + TOWER_RADIUS,
        "#8b7355", "matte");
  
  // ============ LANTERN ROOM ============
  const LANTERN_START_Y = LIGHOUSE_BASE_Y + TOWER_HEIGHT - 2;
  
  // Glass lantern room - 8-sided
  const LANTERN_HEIGHT = 6;
  const GLASS_RADIUS = TOWER_RADIUS + 1;
  
  for (let y = 0; y < LANTERN_HEIGHT; y++) {
    const currentY = LANTERN_START_Y + y;
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI / 4) * i;
      const nextAngle = (Math.PI / 4) * (i + 1);
      
      const x1 = CENTER_X + Math.cos(angle) * GLASS_RADIUS;
      const z1 = CENTER_Z + Math.sin(angle) * GLASS_RADIUS;
      const x2 = CENTER_X + Math.cos(nextAngle) * GLASS_RADIUS;
      const z2 = CENTER_Z + Math.sin(nextAngle) * GLASS_RADIUS;
      
      // Face between these angles
      for (let d = 0; d < 4; d++) {
        const t = d / 3;
        const fx = x1 + (x2 - x1) * t;
        const fz = z1 + (z2 - z1) * t;
        v.set(Math.round(fx), currentY, Math.round(fz), GLASS_COLOR, "glass");
      }
    }
    
    // Inner fill
    for (let r = 0; r < GLASS_RADIUS - 1; r++) {
      v.set(CENTER_X, currentY, CENTER_Z, GLASS_COLOR, "glass");
    }
  }
  
  // Dark metal cap on top
  v.set(CENTER_X, LANTERN_START_Y + LANTERN_HEIGHT, CENTER_Z, CAP_color, "metal");
  v.set(CENTER_X + 1, LANTERN_START_Y + LANTERN_HEIGHT, CENTER_Z, CAP_color, "metal");
  v.set(CENTER_X - 1, LANTERN_START_Y + LANTERN_HEIGHT, CENTER_Z, CAP_color, "metal");
  v.set(CENTER_X, LANTERN_START_Y + LANTERN_HEIGHT, CENTER_Z + 1, CAP_color, "metal");
  v.set(CENTER_X, LANTERN_START_Y + LANTERN_HEIGHT, CENTER_Z - 1, CAP_color, "metal");
  
  // Beacon - bright emissive core
  v.set(CENTER_X, LANTERN_START_Y + LANTERN_HEIGHT - 1, CENTER_Z, BEACON_COLOR, "emissive");
  v.set(CENTER_X + 1, LANTERN_START_Y + LANTERN_HEIGHT - 1, CENTER_Z, BEACON_COLOR, "emissive");
  v.set(CENTER_X - 1, LANTERN_START_Y + LANTERN_HEIGHT - 1, CENTER_Z, BEACON_COLOR, "emissive");
  v.set(CENTER_X, LANTERN_START_Y + LANTERN_HEIGHT - 1, CENTER_Z + 1, BEACON_COLOR, "emissive");
  v.set(CENTER_X, LANTERN_START_Y + LANTERN_HEIGHT - 1, CENTER_Z - 1, BEACON_COLOR, "emissive");
  v.set(CENTER_X, LANTERN_START_Y + LANTERN_HEIGHT - 1, CENTER_Z, "#ffaa00", "emissive");
  
  // ============ KEEPER'S COTTAGE ============
  const COTTAGE_X = CENTER_X - 15;
  const COTTAGE_Z = CENTER_Z + 8;
  const COTTAGE_Y = LIGHOUSE_BASE_Y;
  
  // Cottage walls - stone and timber
  v.box(COTTAGE_X - 5, COTTAGE_Y, COTTAGE_Z - 4, COTTAGE_X + 5, COTTAGE_Y + 6, COTTAGE_Z + 2,
        COTTAGE_STONE, "matte");
  
  // Half timber effect on one wall
  for (let x = COTTAGE_X - 4; x <= COTTAGE_X + 4; x += 2) {
    v.line(x, COTTAGE_Y, COTTAGE_Z - 4, x, COTTAGE_Y + 6, COTTAGE_Z - 4,
          COTTAGE_WOOD, "matte");
  }
  
  // Pitched roof - triangular
  for (let i = 0; i <= 10; i++) {
    const height = 6 + i;
    v.box(COTTAGE_X - 6, COTTAGE_Y + height, COTTAGE_Z - 5, 
          COTTAGE_X + 6, COTTAGE_Y + height, COTTAGE_Z - 5,
          ROOF_COLOR, "matte");
    v.box(COTTAGE_X - 6, COTTAGE_Y + height, COTTAGE_Z + 3,
          COTTAGE_X + 6, COTTAGE_Y + height, COTTAGE_Z + 3,
          ROOF_COLOR, "matte");
    v.box(COTTAGE_X - 6 + Math.floor(i/2), COTTAGE_Y + height, COTTAGE_Z - 4,
          COTTAGE_X + 6 - Math.floor(i/2), COTTAGE_Y + height, COTTAGE_Z + 2,
          ROOF_COLOR, "matte");
  }
  
  // Warm lit window
  v.line(COTTAGE_X - 2, COTTAGE_Y + 3, COTTAGE_Z + 3,
         COTTAGE_X + 2, COTTAGE_Y + 3, COTTAGE_Z + 3,
         LIGHT_WINDOW_COLOR, "emissive");
  
  // Front door
  v.set(COTTAGE_X + 3, COTTAGE_Y + 2, COTTAGE_Z - 5, DOOR_COLOR, "matte");
  v.set(COTTAGE_X + 4, COTTAGE_Y + 2, COTTAGE_Z - 5, DOOR_COLOR, "matte");
  
  // ============ JETTY / DOCK ============
  const JETT_Y = 1;
  
  // Wooden dock extending from shore into water
  for (let i = 0; i < 24; i++) {
    const dx = -64 + (i * 0.5);
    
    // Main walkway
    v.set(Math.round(dx), JETT_Y, -40, WOOD_COLOR, "matte");
    v.set(Math.round(dx), JETT_Y, -39, WOOD_COLOR, "matte");
    
    // Planks texture variation
    if (i % 3 === 0) v.set(Math.round(dx), JETT_Y, -40, WOOD_DARK, "matte");
    if (i % 5 === 0) v.set(Math.round(dx), JETT_Y, -39, WOOD_DARK, "matte");
    
    // Rails
    v.set(Math.round(dx), JETT_Y + 1, -40, RAIL_COLOR, "matte");
    v.set(Math.round(dx), JETT_Y + 1, -39, RAIL_COLOR, "matte");
  }
  
  // Vertical pilings
  for (let i = 0; i < 8; i++) {
    const pilingX = -50 - (i * 6);
    for (let py = 0; py < 2; py++) {
      v.set(Math.round(pilingX), py, -40, "#3e2e1f", "matte");
      v.set(Math.round(pilingX), py, -39, "#3e2e1f", "matte");
    }
  }
  
  // ============ DETAILS & DECORATIONS ============
  
  // Seagulls flying
  const birdPositions = [
    {x: -40, y: 50, z: -30},
    {x: -35, y: 48, z: -28},
    {x: -42, y: 52, z: -32}
  ];
  
  birdPositions.forEach(p => {
    v.set(p.x, p.y, p.z, "#ffffff", "matte");
    v.set(p.x + 1, p.y, p.z, "#ffffff", "matte");
    v.set(p.x - 1, p.y, p.z, "#ffffff", "matte");
    v.set(p.x, p.y, p.z + 1, "#ffffff", "matte");
  });
  
  // Rocks around water edge
  const edgeRocks = [
    {x: -55, z: -35}, {x: -57, z: -30}, {x: -53, z: -38},
    {x: -52, z: -45}, {x: -48, z: -32}, {x: -45, z: -40}
  ];
  
  edgeRocks.forEach(r => {
    v.set(r.x, 1, r.z, ROCK_COLOR, "matte");
    if (rnd() > 0.5) v.set(r.x, 2, r.z, ROCK_COLOR, "matte");
    if (rnd() > 0.6) v.set(r.x + 2, 0, r.z, ROCK_COLOR, "matte");
  });
}
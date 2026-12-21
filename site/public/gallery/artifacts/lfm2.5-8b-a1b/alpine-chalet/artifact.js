(function v) {
    // Stone foundation
    v.box(-8, -2, 0, 8, 2, 0, "#cc3322", "matte");
    v.box(-6, -2, 2, 6, 4, 0, "#f5e6c8", "matte");
    
    // Front wooden steps (2 risers)
    v.set(0, -0.5, 0, "#cc3322", "matte");
    v.set(-2, -0.5, 0, "#cc3322", "matte");
    v.set(1, -0.5, 0, "#cc3322", "matte");
    
    // Log framing for lower wall
    v.box(2, -1, -2, 4, 1, 2, "#f5e6c8", "matte");
    
    // Upper wooden balcony
    v.set(1, 1, -1, "#f5e6c8", "matte");
    v.set(3, 1, -1, "#f5e6c8", "matte");
    
    // Steep A‑frame roof
    v.cylinder(0, 4, -5, 4, 2, "#f5e6c8", "metal");
    
    // Tall stone chimney
    v.set(0, 7, -2, "#333333", "metal");
    v.line(0, 7, 0, 0, 9, "#666666", "emissive");
    
    // Snow‑covered ground
    v.box(-64, -32, 0, 64, 32, 0, "#ffffff", "matte");
    
    // Snow‑dusted pines flanking the chalet
    v.set(2, 0, -6, "#2a9d8f", "matte");
    v.cylinder(2, 0, 5, 1, 3, "#2a9d8f", "wood"); // trunk
    v.set(2, -1, 5, "#2a9d8f", "matte");               // branch
    v.cylinder(3, 0, 6, 1, 5, "#2a9d8f", "wood");      // branch
    v.set(4, -1, 5, "#2a9d8f", "matte");
    v.cylinder(4, 0, 6, 1, 5, "#2a9d8f", "wood");
} on v;
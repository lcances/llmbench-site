function build(v) {
  // 1. Snowy alpine ground at y = 0, wide patch around the origin
  v.box(-40, -32, -40, 40, 128, 40, "#eaf6ff", "landscape");
  
  // 2. Stepped stone foundation at y = 0
  v.box(-20, -32, -20, 20, 10, 20, "#9a9bb0", "stone");
  v.box(-15, -32, -15, 15, 5, 15, "#5f6a4e", "stone");
  v.box(-10, -32, -10, 10, 2, 15, "#2b3340", "stone");
  
  // 3. Wooden steps at front (+z) facing the viewer
  v.box(-6, 12, 27, 0, 22, 40, "#8a9a6b", "wood");
  v.box(-5, 18, 27, -1, 24, 40, "#8a9a6b", "wood");
  
  // 4. Cut firewood beside entrance (x = -12)
  v.box(-13, 0, 0, -9, 3, 2, "#d9c2a8", "wood");
  v.box(-9, 0, 0, -6, 3, 2, "#d9c2a8", "wood");
  
  // 5. Two-story chalet body
  v.box(-7, 15, 30, 7, 18, 30, "#a0906a", "wood");
  v.box(0, 15, 30, 0, 18, 30, "#a0906a", "wood");
  v.box(-7, 15, 30, 7, 20, 30, "#c8b89e", "wood");
  v.box(0, 15, 30, 0, 20, 30, "#c8b89e", "wood");
  v.box(-7, 15, 30, 7, 20, 32, "#c8b89e", "wood");
  v.box(0, 15, 30, 0, 20, 32, "#c8b89e", "wood");
  
  // 6. Stone outer wall + inner timber frame
  v.box(-7, 15, 30, 7, 20, 32, "#5f6a4e", "stone");
  v.box(0, 15, 30, 0, 20, 32, "#5f6a4e", "stone");
  v.line(0, 17, 31, 0, 19, 31, "#6b5d3c", "wood");
  v.line(0, 17, 31, 6, 19, 31, "#6b5d3c", "wood");
  
  // 7. Emissive windows on the front facade
  v.box(1, 18, 30, 3, 19, 31, "emissive", "glass");
  v.box(-1, 18, 30, -2, 19, 31, "emissive", "glass");
  v.box(1, 18, 30, 3, 19, 31, "emissive", "glass");
  v.box(-1, 18, 30, -2, 19, 31, "emissive", "glass");
  
  // 8. Doorway with emissive window
  v.box(3, 15, 30, 6, 17, 31, "emissive", "glass");
  v.box(0, 15, 30, 0, 18, 31, "emissive", "glass");
  
  // 9. Carved balcony railing on +z facade
  v.line(0, 22, 34, 0, 26, 34, "#3a3a3a", "metal");
  v.line(2, 22, 34, 2, 26, 34, "#3a3a3a", "metal");
  
  // 10. A-frame / gabled roof at y = 28-50
  v.box(-12, 28, 30, 12, 38, 50, "#b8a98e", "stone");
  v.hollowBox(-10, 30, 30, 10, 36, 50, "#b8a98e", "stone");
  
  // 11. Stone chimney rising from the roof slope
  v.cylinder(2, 38, 32, 3, 21, "#5f6a4e", "stone");
  
  // 12. Snow drifts above the A-frame roof
  v.box(-20, 44, 30, -8, 50, 44, "#f5e6c8", "snow");
  v.box(-10, 44, 30, 8, 50, 44, "#f5e6c8", "snow");
  
  // 13. Snow-dusted pines flanking the chalet at x = -16
  v.box(-15, -30, -15, -9, 9, -9, "#e8f0dd", "foliage");
  v.box(-9, -30, -15, -5, 7, -5, "#e8f0dd", "foliage");
  v.box(-12, -30, -15, -7, 9, -7, "#e8f0dd", "foliage");
  v.box(-15, -30, -15, -10, 8, -8, "#e8f0dd", "foliage");
  v.box(-15, -30, -15, -11, 6, -9, "#2b3340", "foliage");
  v.box(-18, -30, -15, -13, 5, -11, "#2b3340", "foliage");
  v.box(-4, -30, -15, -9, 6, -4, "#2b3340", "foliage");
  
  // 14. Pine branch tips
  v.line(-18, -32, -15, -18, -34, -15, "#3a3a3a", "foliage");
  v.line(-16, -32, -15, -16, -34, -15, "#3a3a3a", "foliage");
  
  // 15. Snow on top of the pines
  v.box(-16, -22, -15, -9, 3, -5, "#f5e6c8", "snow");
  
  // 16. Windblown snow above the chalet body
  for (let x = -30; x <= 30; x++) {
    for (let y = 44; y <= 48; y++) {
      v.set(x, y, 30, "#f5e6c8", "snow");
    }
  }
  
  // 17. Iceberg at far left
  v.box(-70, -40, -70, -60, 10, -60, "#f7f4da", "ice");
}
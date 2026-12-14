function build(v) {
  // Create floating island - lush terraced grassy top around y=0
  // Terraced grassy slope
  v.box(-60, -16, -24, 0, -10, 24, "#2b8a15", "matte")
  v.box(-60, -10, -24, 20, -10, 24, "#2b8a15", "matte")
  v.box(-60, 0, -24, 16, 0, 16, "#409a95", "matte")
  v.box(-16, 0, -24, 0, -10, 16, "#409a95", "matte")
  v.box(-24, 0, -42, -6, 10, -6, "#409a95", "matte")
  
  // Rocky underside tapering to negative y
  v.box(-60, -20, -20, 0, -10, -48, "#555555", "metal")
  v.box(-60, -10, -28, 16, -10, -36, "#555555", "metal")
  v.box(-16, -20, -36, -6, 10, -32, "#555555", "metal")
  v.box(-32, -20, -40, 0, 6, -42, "#555555", "metal")
  v.box(-32, -18, -44, 4, 10, -40, "#555555", "metal")
  // Root-like hanging elements
  v.box(-50, -12, -28, 6, 8, -20, "#2b8a15", "matte")
  v.box(-50, -14, -32, 2, 6, -32, "#2b8a15", "matte")
  v.box(-48, -14, -38, 6, 8, -30, "#2b8a15", "matte")
  v.box(-58, -10, -28, 8, 6, -20, "#2b8a15", "matte")
  v.box(-58, -12, -32, 6, 8, -30, "#2b8a15", "matte")
  
  // Waterfall - glass material spilling over cliff edge
  v.box(-40, 12, -20, 16, 14, 8, "#6a8aff", "glass")
  v.box(-60, 20, -25, 2, 10, -20, "#ffffff", "glass")
  v.box(-40, 25, -15, 4, 8, -15, "#ffffff", "glass") // Foam at lip
  v.box(-30, 25, -20, 6, 8, -20, "#ffffff", "glass") // Foam at lip
  v.box(-50, 25, -25, 8, 20, -22, "#ffffff", "glass") // Foam at lip
  v.box(-44, 25, -30, 10, 25, -44, "#eaeff0", "glass") // Glass waterfall pool
  
  // Windmill tower - stone
  v.box(-40, -16, -20, 0, 32, 42, "#6a5e8b", "matte")
  // Stone texture - rough
  v.box(-40, -16, -20, 0, 32, 42, "#5a5e8a", "matte")
  
  // Timber accents on side
  v.box(-40, -16, -20, 0, 16, 20, "#4a3e3a", "matte")
  v.box(-40, -16, -20, 0, 16, 20, "#3f2e2a", "matte")
  
  // Shingled roof - conical stone with warm roof section
  v.box(-35, -8, -20, 20, 14, 18, "#6b7590", "matte")
  v.box(-30, -12, -18, 12, 9, 14, "#8b4540", "matte")
  v.box(-25, -12, -28, 20, 10, 16, "#65432e", "matte")
  v.box(-32, -18, -25, 12, 7, 12, "#808080", "matte")
  
  // Warm emissive doorway
  v.box(-35, -26, -22, 3, 4, 4, "#ffea70", "emissive")
  
  // Arched windows on front face
  v.box(-28, -24, -22, 4, 4, 4, "#ffffff", "glass")
  v.box(-30, -22, -21, 5, 4, 5, "#7980bd", "glass")
  v.box(-32, -22, -20, 4, 4, 4, "#7980bd", "glass")
  
  // Glass windows frame
  v.box(-38, -22, -23, 4, 5, 5, "#cccccc", "glass")
  v.box(-38, -22, -21, 4, 6, 6, "#888888", "glass")
  
  // Cobblestone path up to door - dark wood
  v.box(-35, -24, -22, 0, 3, 3, "#3e2723", "matte")
  v.box(-35, -24, -22, 0, 3, 3, "#2d1e1a", "matte")
  v.box(-35, -24, -22, 0, 3, 3, "#504c34", "matte")
  
  // Four angled sails - laced
  v.box(-48, 10, -20, 0, 30, 38, "#4e342e", "matte")
  v.box(-52, 10, -20, 0, 30, 38, "#3d2d2a", "matte")
  
  // Dark wood frames
  v.box(-48, 10, -20, 0, 5, 5, "#2a1412", "matte")
  
  // Windmill hub projector - dark wood
  v.box(-55, 0, -22, 0, 10, 10, "#2a1412", "matte")
  
  // Rotated lattice detail on front
  v.box(-49, 10, -19, 0, 6, 6, "#3d2d2a", "matte")
  v.box(-51, 8, -18, 0, 6, 6, "#3d2d2a", "matte")
  v.box(-50, 12, -22, 0, 5, 5, "#3d2d2a", "matte")
  
  // Rotating hub details
  v.box(-52, 10, -19, 0, 15, 15, "#2a1412", "matte")
  v.box(-50, 10, -19, 0, 8, 8, "#2a1412", "matte")
  
  // Glass canopy over sails
  v.box(-52, 10, -20, 0, 15, 15, "#cc3322", "glass")
  
  // Windmill hub - dark wood
  v.box(-53, 0, -20, 0, 8, 8, "#2a1412", "matte")
  
  // Rotated wooden texture
  v.box(-55, 0, -20, 0, 4, 4, "#2a1412", "matte")
  
  // Tall timber pole
  v.box(-52, 12, -18, 0, 20, 20, "#5d4037", "matte")
  
  // Windmill tower base
  v.box(-55, 10, -18, 0, 10, 10, "#401410", "metal")
  
  // Rotating sail detail
  v.box(-55, 0, -18, 0, 10, 10, "#2a1412", "matte")
  
  // Island framing - stones
  v.box(-60, -10, -28, 0, 5, 5, "#5a5a5a", "matte")
  v.box(-60, -10, -28, 0, 5, 5, "#606060", "matte")
  
  // Foliage detail - Stylized tree
  v.box(-25, 5, -22, 8, 12, -12, "#2d5a15", "matte")
  v.box(-25, 5, -22, 15, 16, -22, "#1d3f18", "matte")
  v.box(-25, 5, -22, 15, 10, -18, "#1d5f22", "matte")
  v.box(-50, 5, -30, 0, 8, 8, "#164a14", "matte")
  v.box(-50, 5, -30, 8, 12, -16, "#2d3f15", "matte")
  
  // Rock formation framing right side
  v.box(-62, -22, -30, 0, 12, 12, "#555555", "metal")
  v.box(-60, -24, -28, 0, 8, 8, "#606060", "metal")
  v.box(-58, -24, -28, 0, 12, 12, "#555555", "metal")
  v.box(-60, -24, -28, 0, 12, 12, "#606060", "metal")
  
  // Bushes and bushes below tree
  v.box(-48, 5, -28, 0, 10, 10, "#2d8a2b", "matte")
  v.box(-45, 5, -28, 2, 5, 5, "#1d3f18", "matte")
  v.box(-48, 5, -30, 0, 5, 5, "#1d3f18", "matte")
  v.box(-45, 5, -28, 0, 10, 10, "#1d3f18", "matte")
  
  // Hanging vines and vines below
  v.box(-50, 8, -28, 0, 10, 10, "#2d5f22", "matte")
  v.box(-48, 8, -28, 0, 8, 8, "#1d3f18", "matte")
  
  // Decorative rocks on right side ground
  v.box(-64, -22, -25, 0, 15, 15, "#404040", "matte")
  v.box(-64, -24, -22, 0, 10, 10, "#505050", "matte")
  
  // Green foliage details around island
  v.box(-42, 5, -25, 0, 10, 10, "#1d3f18", "matte")
  v.box(-40, 5, -25, 0, 8, 8, "#1d3f18", "matte")
  
  v.box(-40, 5, -22, 0, 8, 8, "#1d3f18", "matte")
}
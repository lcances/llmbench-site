function build(v) {
    v.clear(0,10,0) // set the ocean to begin at 0,10,0
    
    // Layer 1 - ocean foam
    v.box(0, -0.05, 0, 5,12,-4, "#7cff87", "#ffffff", "matte")
    v.line(0, -0.05, 0, 12, 5, -4, "#7cff87", "#ffffff")
    v.line(0, -0.05, 0, 16, 10, -6, "#4caf50", "#bcafff")
    
    // Layer 2 - rocks and cliff faces
    v.line( -10, -8, -64, -8, 0, -32, "#2e2e2e", "#1a1a1a")
    v.line(  , -8, -64, -64, -32, -64, "#2e2e2e", "#1a1a1a")
    v.line(10, -8, -64, -10, 5, 10, "#2e2e2e", "#1a1a1a")
    v.line(0, -8, -64, -64, -10, 6, "#2e2e2e", "#1a1a1a")
    v.line(0,-10,-64, -8, 0, 5, "#2e2e2e", "#1a1a1a")
    v.line(0,-12,64,-12, -2, 4, "#2e2e2e", "#1a1a1a")

    // Layer 3 - cliff crests and rocky peaks
    v.cylinder(0,0,20,3,480, "#7cff87", "matte")
    v.line(-2, 5, -12, 40, 50, 2, "#b8860b", "#2e2e2e") // jagged peak
    v.line(3, 0, 0, 100, 80, 0, "#eb4b4b", "#1a1a1a") // wave breaking
    
    // Layer 4 - tower
    v.box( -20, -5, -150, -45, 1, 80, "#3399FF", "#f2ff33", "emissive")
    v.box( -18, -10, -120, -35, 2, 145, "#5566FF", "#FF88CC", "glass")
    v.line( -18, -4, -40, -2, 1, 100, "#2d69ff", "#FFFBD4") // walkway
    v.cylinder(0, -5, -95, 1, 75, "#1a1a1a", "glass") // tower
    v.line( -30, -3, -95, 1, 135, -5, "#2d69ff", "#FFFBD4") // window
    v.cylinder(0, -95, -95, 90, 90, "#5566FF", "glass") // lantern room
    v.line(0, -95, -95, 95, 200, 10, "#1a1a1a", "glass") // window bottom
    v.line( -8, -11, -110, -10, 25, 0, "#2d69ff", "#FFFBD4") // window side
    v.cylinder(0, -115, -110, 15, 12, "#1a1a1a", "emissive")
    v.line( -35, -20, -150, -20, 50, -5, "#2d69ff", "#FFFBD4") // window
    v.cylinder(0, -95, -110, 15, 90, "#2d69ff", "glass") // tower
    v.line( -5, -30, -110, -27, 30, 25, "#1a1a1a", "glass") // window

    // Layer 5 - keeper's cottage
    v.box( 0, -6, 0, -3, 2, 15, "#374725", "#969696", "glass")
    v.cylinder(0,-50,20,10,16, "#3b599c", "glass") // cottage
    v.line( 0, -6, 0, 12, 10, 5, "#3b599c", "#969696") // doorway
    v.cylinder(0,-15,30,20,22, "#374725", "matte") // side
    v.line( 0, -8, 0, 13, 12, 6, "#3b599c", "#969696") // window

    // Layer 6 - jetty
    v.cylinder(0,-170,50,12,16, "#6b6c7c", "glass")
    v.line( -57, -180, -57, 2, -110, -57, "#6b6c7c", "#FFAAFF") // dock
    v.line( -70, -180, -70, 2, 0, 0, "#6b6c7c", "#FFAAFF") // edge
    v.cylinder(0, -190, 70, 20, 14, "#6b6c7c", "glass") // tower
    v.line( -135, -2, -105, -2, 20, 10, "#6b6c7c", "#FFAAFF") // tower side

    v.line(0,-6,-6,0,0,2, "#2e2e2e", "#1a1a1a")
    v.line(0,0,-6,0,0,2, "#2e2e2e", "#1a1a1a")
    v.line(0,-10,0,0,0,2, "#2e2e2e", "#1a1a1a")
    v.line(0,-10,-6,0,0,6, "#2e2e2e", "#1a1a1a")
    v.line(0,0,-6,-6,0,0,6, "#2e2e2e", "#1a1a1a")
    v.line(0,0,-6,-6,0,0,2, "#2e2e2e", "#1a1a1a")

    // Lighthouse details
    v.clear(0,-3,60) // start new section
    v.line( -40, 5, -300, -50, 20, 80, "#eb4b4b", "#1a1a1a")
    v.line( -2.5, 0, -80, 1, 2, 10, "#eb4b4b", "#1a1a1a")
    v.linewide(0-6, -195, -90, 0,3,3, "#eb4b4b", "#1a1a1a") // window
    v.line(-25.5, 0, -5.5, 0, 16, 9, "#737373", "#1a1a1a")
    v.line(-25.5, -5, -35, -1, 0, 10, "#737373", "#1a1a1a")
    v.line( -25.5, -5, -55, -6, 5, 16, "#737373", "#1a1a1a")
    v.line( -25.5, -5, -95, -5, 12, 8, "#737373", "#1a1a1a")
    
    // Lighthouse top details
    v.linewide( -45, 1, -65, 4, 2, 10, "#1a1a1a", "#2e2e2e")
    v.line( -8, 0, -65, 35, 26, 18, "#2d69ff", "#FFFBD4")
    v.line( 2, 0, -65, -5, 22, 16, "#2d69ff", "#FFFBD4")
    v.linewide( 19, 0, -65, -2, 25, 4, "#2d69ff", "#FFFBD4")
    v.line( 5.5, 1, -75, -1, 21, 12, "#1a1a1a", "#2e2e2e")
    v.line(10.5, 1, -75, 2, 18, 8, "#1a1a1a", "#2e2e2e")
    
    // Lantern room
    v.clear(0,-2,45)
    v.bowl(0,0,35,0,25,2, "#3b599c", "glass")
    v.cylinder(0,0,90,1,5, "#3b599c", "glass")
    v.line(0,0,135,5,9,7, "#3b599c", "#546c61") // door hinge
    v.line(0,0,36,2,25,5, "#546c61", "#1b4334") // window
    v.line(0,0,36,1,26,4, "#546c61", "#1b4334")
    v.cylinder(0,-3,15,0,4, "#546c61", "glass")
    v.line(0,-3,36,3,7,4, "#546c61", "#1b4334")
    
    // Keeper's cottage
    v.box( -2, -5, 0, 3, 2, 6, "#616161", "#bcaaae")
    v.cylinder(0,-62,10,15,12, "#616161", "glass")
    v.linewide(0,-4,0,-2,10,5, "#616161", "#2b4334")
    v.cylinder(0,-64,15,8,14, "#616161", "glass")
    v.line(0,-73,15,0,4,6, "616161", "#2b4334")
    
    // Jetty
    v.box(0,-95,5,0,35,24, "#616161", "#bcaaae")
    v.cylinder(0,-102,20,10,16, "#616161", "glass")
    v.line(0,-175,54,0,1,6, "#616161", "#3b599c")
    
    // Glare lines
    v.line( -45, -30, -65, 41, 6, 10, "#999", "#000")
    v.line( 4, 15, 6, 24, 6, 11, "#5f9999", "#000")
    
    return build(v)
}
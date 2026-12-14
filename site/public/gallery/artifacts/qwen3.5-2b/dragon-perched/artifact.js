function build(v) {
  const colors = {
    "#cc3322": "#cc3322",
    "#f0f0f0": "#f5e6c8",
    "#f5e6c8": "#f5e6c8",
    "#e8e8e8": "#f0f0f0",
    "#b8b8b8": "#f5e6c8",
    "#d4d4d4": "#f0f0f0"
  };
  
  const mat = "matte";
  
  // Castle turret (Stone)
  v.set(-20, -25, 0, colors[1], mat);
  v.set(20, -25, 0, colors[1], mat);
  v.set(0, -25, 0, colors[1], mat);
  
  // Tower base
  v.clear(-15, -35, 0, 15, -35, 0, colors[2], mat);
  
  // Tower walls
  v.set(-20, -15, 0, colors[1], mat);
  v.set(20, -15, 0, colors[1], mat);
  v.set(0, -15, 0, colors[1], mat);
  
  // Turret dome
  v.hollowBox(-21, -13, 0, -21, -11, 0, colors[1], mat);
  
  // Broken battlements
  v.set(-35, -21, 0, colors[1], mat);
  v.set(35, -21, 0, colors[1], mat);
  
  // Dragon body
  v.set(-25, -25, 0, colors[2], mat);
  v.set(-15, -15, 0, colors[3], mat);
  v.set(15, -15, 0, colors[3], mat);
  
  // Dragon head with horns
  v.set(-35, -29, 0, colors[4], mat);
  v.set(37, -29, 0, colors[4], mat);
  v.clear(-30, -30, 0, 85, -32, 0, colors[5], mat);
  
  // Dragon claws (attached to tower)
  v.set(-35, -30, 0, colors[6], mat);
  v.set(-36, -29, 0, colors[7], mat);
  v.set(-35, -29, 0, colors[7], mat);
  v.set(37, -30, 0, colors[8], mat);
  v.set(36, -29, 0, colors[9], mat);
  v.set(37, -29, 0, colors[10], mat);
  
  // Wings (ribbed bat wings) - spread right side
  v.box(-45, -25, 0, -45, -35, 0, colors[11], mat);
  v.set(-46, -25, 0, colors[11], mat);
  v.set(-34, -25, 0, colors[11], mat);
  v.set(-35, -35, 0, colors[12], mat);
  v.set(-36, -35, 0, colors[13], mat);
  
  // Wings - spread left side
  v.set(-31, -25, 0, colors[14], mat);
  v.set(-32, -25, 0, colors[15], mat);
  v.set(-30, -25, 0, colors[16], mat);
  v.hollowBox(-33, -26, 0, -33, -25, 0, colors[17], mat);
  v.set(-34, -25, 0, colors[18], mat);
  v.set(-34, -25, 0, colors[18], mat);
  v.set(-34, -25, 0, colors[18], mat);
  
  // Dragon tail (spined)
  v.hollowBox(-60, -40, -20, 60, -40, 0, colors[19], mat);
  v.set(-65, -45, 0, colors[20], mat);
  
  // Fiery Breath (emissive)
  v.set(10, -28, 0, colors[21], "emissive");
  v.set(-15, -28, 0, colors[22], "emissive");
  v.set(5, -28, 0, colors[23], "emissive");
  v.set(-10, -28, 0, colors[24], "emissive");
  v.hollowBox(7, -27, 0, 12, -27, 0, colors[25], "emissive");
  v.set(-15, -28, 0, colors[26], mat);
  
  // Dragon eye glow
  v.clear(-45, -27, 0, 10, -28, 0, "#fc9872", "emissive");
  
  // Spinal ridges - spine going up
  v.hollowBox(-20, -25, 0, -20, -24, 0, colors[3], mat);
  v.clear(-21, -23, 0, 21, -22, 0, colors[32], mat);
  
  // Horns
  v.clear(-40, -29, 0, 35, -30, 0, colors[28], mat);
  v.set(-30, -29, 0, colors[28], mat);
  v.set(-31, -28, 0, colors[29], mat);
  v.set(-30, -28, 0, colors[29], mat);
  
  // Dragon's jaws
  v.clear(-35, -28, 0, 10, -28, 0, colors[30], mat);
  v.set(-35, -27, 0, colors[30], mat);
  v.set(-36, -27, 0, colors[30], mat);
  
  // Dragon's neck leading to head
  v.hollowBox(-32, -25, 0, -32, -24, 0, colors[31], mat);
  
  // Clawed feet on the rampart
  v.clear(-40, -29, 0, 100, -31, 0, colors[33], mat);
  v.set(-45, -28, 0, colors[33], mat);
  v.set(-46, -27, 0, colors[33], mat);
  v.set(-47, -28, 0, colors[33], mat);
  
  // Stone wall texture detail
  v.set(-40, -30, 0, colors[34], mat);
  v.set(-40, -31, 0, colors[35], mat);
  v.set(-41, -30, 0, colors[35], mat);
  v.set(-41, -31, 0, colors[35], mat);
  
  // Doorway/Portal
  v.set(-45, -29, 0, colors[36], mat);
  v.set(-45, -30, 0, colors[36], mat);
  v.set(-45, -29, 0, "#f5e6c8", mat); // Portal glass
  v.set(-46, -30, 0, "#f5e6c8", mat);
  
  // Broken arch support
  v.set(-50, -31, 0, colors[37], mat);
  v.set(-51, -31, 0, colors[37], mat);
  v.set(-52, -31, 0, colors[37], mat);
  
  return v;
}
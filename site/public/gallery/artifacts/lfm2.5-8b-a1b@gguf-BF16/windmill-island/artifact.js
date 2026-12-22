function build(v){
  // Island floor
  v.box(-64,-20,0,64,0,64,"denseStone","matte");
  // Grassy top
  v.set(-5,0,-5,5,5,"#90ee90","matte");
  // Rocky underside
  v.set(-10,-2,-10,10,-2,"#556b2f","matte");
  // Glass waterfall
  v.cylinder(0,0,-64,0,40,"#3e8cbf","matte");
  v.set(0,0,-64,10,10,"white Foam","matte");
  // Windmill tower
  v.set(-120,70,-120,-70,70,"#7b1fa2","matte");
  v.set(-120,70,-120,0,0,"darkBrown","matte");
  v.set(-60,100,-60,-40,120,"goldenrod","matte");
  v.sphere(-60,80,-60,-50,130,"goldenrod","metal");
  // Four angled sails
  const sH=30;
  for(let i=0;i<4;i++){
    v.line(-120,i*10,0,-120,i*10,"#7b1fa2","matte");
  }
  // Foliage
  v.set(10,0,10,30,10,"#2dd4be","matte");
  v.set(-10,0,10,30,-10,"#2dd4be","matte");
  v.set(-5,-10,10,15,15,"forestGreen","matte");
  v.set(-15,-5,10,20,-15,"#6b8E23","matte");
}
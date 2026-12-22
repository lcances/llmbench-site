function build(v){
  const w = "#2dd4bf";
  const foam = "#f5e6c8";
  const stone = "#8f979f";
  const cliffg = "#5a6e73";
  const met = "#2c3e50";
  const red = "#c0392b";
  const orange = "#FFA500";
  const glassc = "#add8e6";

  // water base
  v.box(-60, -5, -12, 60, 5, -12, w, "glass");

  // rocky cliff
  for(x=0;x<=15;x++){
    for(z=-10;z<=8;z++){
      v.set(x,0,z,cliffg);
    }
  }
  v.set(2,0,2,cliffg); v.set(5,0,4,cliffg); v.set(9,0,2,cliffg); v.set(20,0,15,cliffg);

  // lighthouse (cylindrical tower)
  const towerY0 = 9;
  const towerH = 15;
  v.cylinder(2, towerY0, towerY0 + towerH - 1, 5, towerH, red, met);

  // stripes
  const ys = [10,15,20];
  for(y = ys[0]; y <= towerY0; y += 5){
    v.cylinder(0, y, 2 + towerH - 1, 2, 5, orange, met);
  }

  // lantern room
  const lanY = towerY0 + towerH;
  v.set(2, lanY - 2, 1, glassc, "mat");
  v.set(2, lanY - 2, 0, met, "mat");
  v.set(2, lanY - 1, 1, orange, "emissive");

  // keeper's cottage
  v.box(0, lanY + 6, 0, 3, 6, stone, met);

  // jetty
  v.box(-10, -4, -2, -2, 0, met, "mat");
}
function build(v) {
  const gravity = 0.0;
  const direction = [0, 1, 0, -1];
  const scene = v.xyz;

  if (scene[0] < -64 || scene[1] > 64 || scene[2] < -32 || scene[3] > 128) {
    throw new Error("Scene must be within grid bounds");
  }

  if (v.material) {
    const material = v.material;
    if (material === "matte") {
      // Stone
      material = "stone";
    } else if (material === "metal") {
      material = "metal";
    } else if (material === "glass") {
      material = "glass";
    } else if (material === "emissive") {
      material = "emissive";
    } else {
      material = "default";
    }
  }

  const materialOptions = {
    mat?: "matte",
    metal?: "metal",
    glass?: "glass",
    emissive?: "emissive"
  };
  
  for (const [x, y, z] of v.xyz) {
    const color = materialOptions[materialOptions.mat || "default"];
    const xp = v.xp;
    const yp = vyp;
    const zp = vzp;
    v.set(xp, yp, z, color, true);
  }
}
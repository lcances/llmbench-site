function build(v) {
  // Ocean water: layered translucent glass blue/teal at y=0 (base)
  const waterColor = "#00bfff";
  const waterMat = "glass";
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      v.set(x, 0, z, waterColor, waterMat);
    }
  }

  // Sea foam: white matte cresting at y=1
  const foamColor = "#ffffff";
  const foamMat = "matte";
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      v.set(x, 1, z, foamColor, foamMat);
    }
  }

  // Rocky cliff: dark basalt stone rising from water
  const rockColor = "#2c3e50";
  const rockMat = "matte";
  v.box(-64, 0, -64, 64, 10, 64, rockColor, rockMat);

  // Asymmetric protrusions: extra blocks on left side (x=-64..-30)
  for (let x = -64; x <= -30; x++) {
    for (let z = -64; z <= 64; z++) {
      v.set(x, 0, z, rockColor, rockMat);
    }
  }

  // Patches of coastal grass on top of cliff at y=12
  const grassColor = "#27ae60";
  const grassMat = "matte";
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      v.set(x, 12, z, grassColor, grassMat);
    }
  }

  // Striped lighthouse tower: vertical cylinder centered at (0,15,5) radius 2 height 10
  const towerCx = 0;
  const towerCy = 15;
  const towerCz = 5;
  const towerRadius = 2;
  const towerHeight = 10;
  v.cylinder(towerCx, towerCy, towerCz, towerRadius, towerHeight, "metal", "metal");
  // Red/white horizontal stripes by alternating layers
  for (let y = towerCy - towerHeight / 2 + 1; y <= towerCy + towerHeight / 2; y++) {
    const color = (y % 2 === 0) ? "#e74c3c" : "#ecf0f1";
    v.set(towerCx, y, towerCz, color, "metal");
  }

  // Recessed doorway: clear interior of cylinder at center line
  for (let x = towerCx - towerRadius; x <= towerCx + towerRadius; x++) {
    for (let z = towerCz - towerRadius; z <= towerCz + towerRadius; z++) {
      v.clear(x, towerCy, z);
    }
  }

  // Small glass windows on sides of tower
  const windowColor = "#87ceeb";
  for (let x = towerCx - 1; x <= towerCx + 1; x++) {
    for (let z = towerCz - 1; z <= towerCz + 1; z++) {
      v.set(x, towerCy, z, windowColor, "glass");
    }
  }

  // Railed observation gallery near top: horizontal line at y=towerCy+5
  const galleryY = towerCy + 5;
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      v.set(x, galleryY, z, "#e74c3c", "metal");
    }
  }

  // Lantern room & beacon: glass lantern housing with dark metal cap and warm emissive beacon core
  const lanternSphereColor = "#8b0000";
  v.sphere(towerCx, towerCy, towerCz, 2, lanternSphereColor, "metal");
  // Glass cap on top of lantern (small box)
  for (let x = towerCx - 1; x <= towerCx + 1; x++) {
    for (let y = towerCy - 1; y <= towerCy + 2; y++) {
      for (let z = towerCz - 1; z <= towerCz + 1; z++) {
        v.set(x, y, z, "#87ceeb", "glass");
      }
    }
  }
  // Beacon core: emissive warm at center of lantern
  for (let x = towerCx; x <= towerCx; x++) {
    for (let y = towerCy - 1; y <= towerCy + 2; y++) {
      for (let z = towerCz - 1; z <= towerCz + 1; z++) {
        v.set(x, y, z, "#ffa500", "emissive");
      }
    }
  }

  // Keeper's cottage: small stone-and-timber structure beside the tower
  const cottageColor = "#8b4513";
  const cottageMat = "matte";
  v.box(2, 28, -6, 4, 30, 0, cottageColor, cottageMat);

  // Jetty: weathered wooden dock down by water (y=-5)
  for (let x = -64; x <= 64; x++) {
    for (let z = -64; z <= 64; z++) {
      v.set(x, -5, z, "#2c3e50", "matte");
    }
  }

  // Sea foam cresting against rocks already set at y=1.
}
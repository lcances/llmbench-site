function build(v) {
  // Colors
  const stoneDark = "#5a5a5a"
  const stoneLight = "#7a7a7a"
  const stoneMoss = "#5a6f5a"
  const vine = "#2d5a2d"
  const dragonBody = "#3a4a3f"
  const dragonBelly = "#5c4a3c"
  const dragonSpines = "#1a2a2a"
  const dragonWing = "#1a1d2e"
  const dragonWingRibs = "#5a4a7a"
  const horn = "#3a2a2a"
  const eye = "#ffaa00"
  const eyeGlow = "#ff8800"
  const fire = "#ff6622"
  const fireInner = "#ffff66"
  const claw = "#1a1a1a"
  const rubble = "#4a4a44"
  
  // ============ TOWER ============
  const topY = 22
  const radius = 6
  const towerCenterY = topY - 12

  // Main tower cylinder
  for (let y = 0; y < topY; y++) {
    const r = (y < 14) ? radius : radius - 1
    for (let x = -7; x <= 7; x++) {
      for (let z = -7; z <= 7; z++) {
        const dist = Math.sqrt(x*x + z*z)
        const isWet = dist <= r && dist > r - 0.7
        const color = dist <= r ? (isWet ? stoneMoss : (Math.random() > 0.3 ? stoneDark : stoneLight)) : null
        if (color) v.set(x, y, z, color, "matte")
        
        // Hollow out interior
        if (color === null && dist <= r - 3) {
          v.clear(x, y, z)
        }
      }
    }
  }
  
  // Arched doorway at front
  v.box(2, 4, 9, 6, 8, 15, stoneDark, "matte") // Left side
  v.box(-2, 4, 9, -6, 8, 15, stoneDark, "matte") // Right side
  v.box(-1, 8, 9, 1, 20, 15, stoneDark, "matte") // Lintels
  for (let i = 0; i < 10; i++) {
    const angle = Math.PI/2 + i * 0.15
    v.set(Math.round(3.2 * Math.cos(angle)), 7 + i, 14, stoneDark, "matte")
  }
  
  // Broken/crumbled wall section on back side
  for (let y = 8; y < 16; y += 3) {
    for (let x = -5; x <= 5; x++) {
      const zDist = 6 + Math.abs(x) * 0.3
      if (Math.random() > 0.5 && x*x + 4*4 < zDist*zDist) {
        v.clear(x, y, zDist)
      }
    }
  }
  
  // Crenellations at top with gaps and damage
  for (let angle = 0; angle < Math.PI * 2; angle += 0.3) {
    const cx = Math.floor(Math.cos(angle) * radius)
    const cz = Math.floor(Math.sin(angle) * radius)
    if (cx === 0 && cz === 0) continue
    if (Math.random() > 0.4) { // Some gaps
      v.box(cx, topY + 1, cz, cx + 1, topY + 2, cz + 1, stoneLight, "matte")
      v.box(cx, topY, cz, cx + 1, topY + 3, cz + 1, stoneDark, "matte")
    }
  }
  
  // Moss in crenellation gaps (y = topY + 3 to topY + 5)
  for (let x = -radius-1; x <= radius+1; x++) {
    for (let z = -radius-1; z <= radius+1; z++) {
      const dist = Math.sqrt(x*x + z*z)
      if (dist <= radius + 0.5 && dist > radius - 0.5) {
        if (Math.random() > 0.5) v.set(x, topY + 4, z, stoneMoss, "matte")
      }
    }
  }
  
  // Rubble at base
  for (let y = 0; y < 5; y++) {
    for (let x = -12; x <= 12; x++) {
      for (let z = -12; z <= 12; z++) {
        const dist = Math.sqrt(x*x + z*z)
        if (dist >= radius + 1 && dist <= radius + 5 && Math.random() > 0.7) {
          v.set(x, y, z, rubble, "matte")
        }
      }
    }
  }
  
  // More scattered rubbles
  for (let i = 0; i < 30; i++) {
    const angle = Math.random() * Math.PI * 2
    const dist = radius + 3 + Math.random() * 6
    v.set(Math.round(Math.cos(angle) * dist), i % 4, Math.round(Math.sin(angle) * dist), rubble, "matte")
  }
  
  // Vines climbing tower
  for (let y = 5; y < topY; y += 2) {
    const angles = [0.4, 2.1, 4.7, 5.9] // Four vine positions
    for (const angle of angles) {
      if (Math.random() > 0.6) continue // Some gaps
      const x = Math.floor(Math.cos(angle) * radius)
      const z = Math.floor(Math.sin(angle) * radius)
      // Grow vine up
      for (let vy = y; vy < Math.min(y + 6, topY); vy++) {
        const spread = (vy - y) * 0.8
        const offsetX = Math.round(Math.cos(angle + 0.5) * Math.random() * spread)
        const offsetZ = Math.round(Math.sin(angle + 0.5) * Math.random() * spread)
        if (Math.random() > 0.3) v.set(x + offsetX, vy, z + offsetZ, vine, "matte")
      }
    }
  }

  // ============ DRAGON BODY ============
  const dragonY = topY - 2
  const dragonZ = 0

  // Main body segment (torso)
  for (let i = 0; i < 20; i++) {
    const width = Math.max(2, 5 - i * 0.15)
    const height = Math.min(6, 5 + (i < 5 ? i * 0.2 : 0))
    for (let w = -width; w <= width; w++) {
      for (let h = 0; h < height; h++) {
        const isUpper = h > height * 0.5
        const color = isUpper ? dragonBody : dragonBelly
        v.set(1 + i, dragonY + h, w, color, "matte")
        // Random variation
        if (Math.random() > 0.7) v.set(1 + i + (w>0?1:-1), dragonY + h, w, Math.random() > 0.5 ? dragonBody : dragonBelly, "matte")
      }
    }
  }
  
  // Spinal ridge along torso
  for (let i = 3; i < 15; i++) {
    const spikeHeight = 3 + (i % 6)
    v.set(1 + i, dragonY - 1, 0, dragonSpines, "matte")
    v.set(1 + i, dragonY, 0, dragonSpines, "matte")
    v.set(1 + i, dragonY + 1, 0, dragonSpines, "matte")
  }

  // Tail coiling around tower (back side)
  let tailX = 1, tailZ = 0, tailY = dragonY - 2
  for (let i = 15; i < 40; i++) {
    const width = Math.max(1, 4 - i * 0.08)
    const height = Math.max(1, 4 - i * 0.06)
    const cx = tailX + Math.cos(i * 1.2) * (width + 1)
    const cz = tailZ + Math.sin(i * 1.2) * (width + 1)
    for (let w = -width; w <= width; w++) {
      for (let h = 0; h < height; h++) {
        v.set(Math.round(cx), tailY + h, Math.round(cz) + w, dragonBody, "matte")
      }
    }
    // Add claws gripping tower in tail curl
    if (i > 25 && i < 35) {
      v.set(Math.round(cx - 3), tailY + 1, Math.round(cz), claw, "matte")
    }
  }

  // ============ DRAGON NECK & HEAD ============
  // Neck arching upward and forward
  for (let segment = 0; segment < 6; segment++) {
    const neckY = dragonY + 3 + segment * 2.2
    const neckZ = segment * 1.5
    const neckX = 1 + segment * 0.3
    const neckWidth = Math.max(1, 3 - segment * 0.25)
    for (let x = -neckWidth; x <= neckWidth; x++) {
      for (let w = -1; w <= 2; w++) {
        v.set(Math.round(neckX + x), neckY + w, Math.round(neckZ), neckY > dragonY + 8 ? dragonBody : dragonBelly, "matte")
      }
    }
  }

  // Head structure
  const headY = dragonY + 16
  const headX = 4
  const headZ = 8
  
  // Skull/mass
  v.box(headX, headY - 2, headZ - 2, headX + 4, headY + 3, headZ + 3, dragonBody, "matte")
  
  // Upper jaw/snout
  v.box(headX + 2, headY - 2, headZ + 2, headX + 6, headY + 1, headZ + 5, dragonBody, "matte")
  // Nostrils
  v.set(headX + 6, headY, headZ + 5, dragonBody, "matte")
  v.set(headX + 6, headY + 1, headZ + 5, dragonBody, "matte")
  
  // Lower jaw
  v.box(headX + 3, headY - 4, headZ + 2, headX + 6, headY - 2, headZ + 5, dragonBody, "matte")
  
  // Glowing eyes - emissive
  const eyeSize = 1
  const eyeMargin = 0.5
  v.set(headX + 3, headY + 1, headZ + 3 - eyeMargin, eye, "emissive")
  v.set(headX + 3, headY + 1, headZ + 3 + eyeMargin, eye, "emissive")
  v.set(headX + 3, headY + 2, headZ + 2 - eyeMargin, eyeGlow, "emissive")
  v.set(headX + 3, headY + 2, headZ + 2 + eyeMargin, eyeGlow, "emissive")
  v.set(headX + 2, headY + 1, headZ + 2 - eyeMargin, eye, "emissive")
  v.set(headX + 2, headY + 1, headZ + 2 + eyeMargin, eye, "emissive")
  
  // Horns
  v.line(headX + 1, headY + 3, headZ - 2, headX + 4, headY + 6, headZ, horn, "matte")
  v.line(headX + 1, headY + 3, headZ + 2, headX + 4, headY + 6, headZ, horn, "matte")
  v.line(headX + 1, headY + 4, headZ - 2, headX + 5, headY + 8, headZ - 1, horn, "matte")
  v.line(headX + 1, headY + 4, headZ + 2, headX + 5, headY + 8, headZ + 1, horn, "matte")
  
  // Fiery breath - burst from mouth
  const breathStart = {x: headX + 6, y: headY - 1, z: headZ + 4}
  const breathEnd = {x: headX + 12, y: headY, z: headZ + 8}
  for (let t = 0; t < 20; t++) {
    const ratio = t / 20
    const bx = breathStart.x + t * 0.3 + (Math.random() - 0.5) * ratio * 3
    const by = breathStart.y + t * 0.2 + (Math.random() - 0.5) * ratio * 2
    const bz = breathStart.z + t * 0.2 + (Math.random() - 0.5) * ratio * 3
    const color = Math.random() > 0.6 ? fireInner : fire
    v.set(Math.round(bx), Math.round(by), Math.round(bz), color, "emissive")
  }
  // Fire base near mouth
  v.set(headX + 7, headY, headZ + 4, fireInner, "emissive")
  v.set(headX + 6, headY, headZ + 4, fireInner, "emissive")
  v.set(headX + 5, headY - 1, headZ + 5, fire, "emissive")

  // ============ DRAGON WINGS ============
  // Left wing
  let wingBaseY = dragonY + 1
  let wingBaseX = -1
  let wingBaseZ = 0
  
  // Left wing ribs (7 ribs spreading out)
  const leftRibs = [
    {xStart: 0, zStart: 0, angle: Math.PI / 2, length: 10},
    {xStart: 1, zStart: 0, angle: Math.PI / 2 - 0.3, length: 11},
    {xStart: 2, zStart: 0, angle: Math.PI / 2 - 0.5, length: 12},
    {xStart: 3, zStart: 0, angle: Math.PI / 2 - 0.7, length: 11},
    {xStart: 4, zStart: 0, angle: Math.PI / 2 - 0.9, length: 10},
    {xStart: 4, zStart: 1, angle: Math.PI / 2 - 0.6, length: 9},
    {xStart: 3, zStart: 2, angle: Math.PI / 2 - 0.4, length: 8}
  ]
  
  for (const rib of leftRibs) {
    for (let i = 0; i < rib.length; i++) {
      const ratio = i / rib.length
      const rx = wingBaseX + Math.cos(rib.angle) * i + (Math.random() - 0.5) * (1 - ratio) * 0.8
      const ry = wingBaseY + Math.sin(rib.angle * 0.5 + 0.3) * i * 0.2 + (Math.random() - 0.5) * 0.5
      const rz = wingBaseZ + Math.sin(rib.angle) * i + (Math.random() - 0.5) * (1 - ratio) * 0.8
      const thickness = 2 + (i * ratio * 0.5)
      v.set(Math.round(rx), Math.round(ry), Math.round(rz), dragonWing, "matte")
      if (Math.random() > 0.5) {
        v.set(Math.round(rx), Math.round(ry), Math.round(rz) + 1, dragonWingRibs, "matte")
      }
    }
  }
  
  // Right wing (more asymmetrical for 3D depth)
  const rightRibs = [
    {xStart: 0, zStart: 0, angle: -Math.PI / 2, length: 11},
    {xStart: -1, zStart: 0, angle: -Math.PI / 2 + 0.35, length: 12},
    {xStart: -2, zStart: 0, angle: -Math.PI / 2 + 0.6, length: 14},
    {xStart: -3, zStart: 0, angle: -Math.PI / 2 + 0.8, length: 13},
    {xStart: -4, zStart: 0, angle: -Math.PI / 2 + 1.0, length: 12},
    {xStart: -4, zStart: -1, angle: -Math.PI / 2 + 0.7, length: 10},
    {xStart: -3, zStart: -2, angle: -Math.PI / 2 + 0.45, length: 9}
  ]
  
  for (const rib of rightRibs) {
    for (let i = 0; i < rib.length; i++) {
      const ratio = i / rib.length
      const rx = wingBaseX + Math.cos(rib.angle) * i + (Math.random() - 0.5) * (1 - ratio) * 0.8
      const ry = wingBaseY + Math.sin(rib.angle * 0.7 + 0.5) * i * 0.3 + (Math.random() - 0.5) * 0.5
      const rz = wingBaseZ + Math.sin(rib.angle) * i + (Math.random() - 0.5) * (1 - ratio) * 0.8
      v.set(Math.round(rx), Math.round(ry), Math.round(rz), dragonWing, "matte")
      if (Math.random() > 0.4 || i < 3) {
        v.set(Math.round(rx), Math.round(ry), Math.round(rz) - 1, dragonWingRibs, "matte")
      }
    }
  }

  // ============ DRAGON CLAWS ON TOWER ============
  // Front claws gripping tower on left side
  const clawPositions = [
    {x: 5, y: topY - 3, z: 5},
    {x: 5, y: topY - 1, z: 3},
    {x: 4, y: topY, z: 6},
    {x: 4, y: topY + 1, z: 4}
  ]
  for (const cp of clawPositions) {
    v.set(cp.x, cp.y, cp.z - 1, claw, "matte")
    v.set(cp.x, cp.y - 1, cp.z - 1, claw, "matte")
    v.set(cp.x, cp.y - 2, cp.z - 1 + (Math.random() > 0.5 ? 1 : -1), claw, "matte")
  }

  // Additional body details - scale texture
  for (let y = dragonY - 2; y < dragonY + 6; y++) {
    for (let x = 8; x < 20; x++) {
      const segment = (x - 8) % 4
      if (segment === 0 && Math.random() > 0.5) {
        v.set(x, y, 0, dragonBelly, "matte")
      }
    }
  }
}
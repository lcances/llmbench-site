function build(v) {
    let scene = new v.Box(x: 0, y: -32, z: -128, c: "#a23896", m: "metal", o: { "metal": true }); // Bottom bed
    v.extend([x: 64, y: -64, z: -128, c: "#c0a35c", m: "metal", o: { "metal": true }]); // Bottom bed
    v.extend([x: 64, y: -64, z: -128, c: "#ff3333", m: "metal", o: { "metal": true }]); // Bottom bed
    v.extend([x: 64, y: -64, z: -128, c: "#111111", m: "metal", o: { "metal": true }]); // Bottom bed

    // Main track
    v.extend([x: 32, y: 0, z: 0, c: "#cc5522", m: "metal", o: { "metal": true }]); // Gravel bed
    v.extend([x: -8, y: 64, z: 0, c: "#cc0000", m: "matte", o: { "metal": true }]); // CTS

    // CTS
    v.extend([x: 2, y: 1, z: 5, c: "#cc0000", m: "metal", o: { "metal": true }]);
    v.extend([x: -8, y: 1, z: 5, c: "#cc0000", m: "metal", o: { "metal": true }]);

    // Rails
    const rail0 = new v.Cylinder(x: 32, y: 0, z: 0, radius: 1.5, c: "#ffaa00", m: "metal"); // Left rail
    v.extend([x: 32, y: 0, z: 0, c: "#442200", m: "matte", o: { "metal": true }]);
    v.extend([x: -8, y: 0, z: 0, c: "#442200", m: "matte", o: { "metal": true }]);
    v.extend([x: 5, y: 0, z: 0, c: "#222200", m: "matte", o: { "metal": true }]);

    const rail1 = new v.Cylinder(x: -8, y: 0, z: 0, radius: 1.5, c: "#222200", m: "metal"); // Right rail
    v.extend([x: -8, y: 0, z: 0, c: "#777777", m: "glass", o: { "glass": true, "emissive": true, "glow": { "color": "#ffffaa", "size": 2 }}]);
    v.extend([x: 5, y: 0, z: 0, c: "#666666", m: "glass", o: { "glass": true, "emissive": true, "glow": { "color": "#ffffaa", "size": 2 }}]);

    // Boiler (black/charcoal iron)
    const boiler = new v.Cylinder(x: 0, y: -10, z: 0, r: 0.9, c: "#440000", m: "metal", o: { "metal": true });
    v.extend([x: 64, y: -10, z: 0, c: "#440000", m: "metal", o: { "metal": true }]);
    const top = new v.Box(x: -2, y: 4, z: 6, c: "#333333", m: "metal", o: { "metal": true });
    const bottom = new v.Box(x: -2, y: -4, z: -6, c: "#333333", m: "metal", o: { "metal": true });
    v.extend([x: 0, y: 0, z: 0, c: "#333333", m: "metal", o: { "metal": true }]);

    // Brass band
    const band = new v.Box(x: -3, y: 6, z: -4, c: "#8d5500", m: "metal", o: { "metal": true });

    // Fire/Headlight
    const light = new v.Box(x: 0, y: 7, z: 4, c: "#ff0000", m: "metal", o: { "metal": true });
    const headlight = new v.Sphere(x: 7, y: 7, z: 6, c: "#ff0000", m: "metal", o: { "metal": true });
    const torch = new v.Sphere(x: 5, y: 7, z: 5, c: "#ffffaa", m: "metal", o: { "metal": true });
    v.extend([x: 30, y: 7, z: 0.5, c: "#5e2f00", m: "metal", o: { "metal": true }]);

    // Steam dome
    const dome = new v.Box(x: 0, y: -15, z: -10, c: "#000000", m: "metal", o: { "metal": true });
    const domeTop = new v.Box(x: -4, y: -6, z: -5, c: "#000000", m: "metal");
    const domeBottom = new v.Box(x: -4, y: -10, z: -9, c: "#000000", m: "metal");

    // Steam plume
    const plume = new v.Box(x: -5, y: 15, z: -10, c: "#fff6f5", m: "metal", o: { "metal": true });

    // Steam trail
    const trail = new v.Box(x: -10, y: 15, z: -10, c: "#ffffff", m: "emissive", o: { "emissive": true });

    // Wobble/curtain on cab
    const wobble = new v.Box(x: 7, y: -2, z: 4, c: "#ffffff", m: "metal", o: { "metal": true });

    // Cables/rods
    const cables = new v.Sphere(x: -15, y: -2, z: 10, r: 0.9, c: "#ff6600", m: "metal", o: { "metal": true });
    const rods = new v.Cylinder(x: -5, y: -6, z: 10, r: 1.0, c: "#ff6600", m: "metal");
    v.extend([x: 15, y: -2, z: 10, c: "#ff0000", m: "metal", o: { "metal": true }]);

    // Engager & coal tender
    const engager = new v.Box(x: -15, y: 3, z: 5, c: "#ffaa00", m: "metal", o: { "metal": true });
    const tender = new v.Cylinder(x: -5, y: 8, z: 0, r: 0.9, c: "#732200", m: "metal");
    const coal = new v.Box(x: -15, y: 10, z: -10, c: "#8b7a53", m: "meta", o: { "material": "metal", "box": { "metal": true } });

    v.extend([x: 20, y: 8, z: -5, c: "#e83343", m: "metal", o: { "metal": true }]);

    // Coal
    const coalPart1 = new v.Box(x: -20, y: 20, z: -15, c: "#8b7a53", m: "meta", o: { "material": "metal", "box": { "metal": true } });
    const coalPart2 = new v.Box(x: -12, y: 15, z: -30, c: "#8b7a53", m: "meta", o: { "material": "metal", "box": { "metal": true } });
    const coalPart3 = new v.Box(x: -2, y: 8, z: -50, c: "#8b7a53", m: "meta", o: { "material": "metal", "box": { "metal": true } });
    v.extend([x: -20, y: 10, z: 5, c: "#8b7a53", m: "metal", o: { "material": "metal", "box": { "metal": true } });

    // CTS
    const cts = new v.Cylinder(x: 2, y: 6, z: 8, r: 0.9, c: "#8b7a53", m: "metal");
    v.extend([x: -10, y: 6, z: 8, c: "#8b7a53", m: "metal", o: { "material": "metal", "box": { "metal": true } }];
    v.extend([x: 10, y: 6, z: 8, c: "#8b7a53", m: "metal", o: { "material": "metal", "box": { "metal": true } }];

    // Engine blocks
    const engineBlock1 = new v.Block(x: -20, y: -5, z: 6, f: 10, c: "#ff0000", m: "metal", o: { "material": "metal", "flood": "metal", "flood": "16,0,0" });
    const engineBlock2 = new v.Block(x: 8, y: -4, z: 6, f: 10, c: "#001100", m: "metal", o: { "material": "metal", "flood": "metal", "flood": "0,0,0" });

    // Cab roof
    const cabRoof = new v.Box(x: -5, y: -3, z: 0, c: "#000000", m: "metal", o: { "metal": true });
    const roofLeft = new v.Box(x: -15, y: 1, z: -6, c: "#000000", m: "metal");
    const roofRight = new v.Box(x: 30, y: 1, z: -6, c: "#000000", m: "metal");

    // Engineer's windows
    const cabWindows = new v.Box(x: -5, y: 0, z: -4, c: "#000000", m: "metal", o: { "metal": true });
    const cabWindowsFront = new v.Box(x: -5, y: -1, z: -5, c: "#000000", m: "glass", o: { "glass": "exterior", "light": true, "glow": true, "size": 2.5, "material": "metal", "box": { } });
    const cabWindowsBack = new v.Box(x: -2, y: 1, z: -5, c: "#000000", m: "glass", o: { "glass": "exterior", "light": true, "glow": true, "size": 2.5, "material": "metal", "box": { } });
    const cabWindowsFrontTop = new v.Box(x: -5, y: -2, z: -5, c: "#fff", m: "glass", o: { "glass": "exterior", "light": true, "glow": true, "size": 2, "color": "#fff", material: "metal", box: { } });
    const cabWindowsFrontBottom = new v<Box(x: -3, y: -1, z: -5, c: "#fff", m: "glass", o: { "glass": "exterior", "light": true, "glow": true, "size": 2, "color": "#fff", material: "metal", box: { } });
    const cabWindowsBackTop = new v.Box(x: -2, y: 0, z: -5, c: "#fff", m: "glass", o: { "glass": "exterior", "light": true, "glow": true, "size": 2, "color": "#fff", material: "metal", box: { } });
    const cabWindowsBackBottom = new v.Box(x: -3, y: 1, z: -5, c: "#fff", m: "glass", o: { "glass": "exterior", "light": true, "glow": true, "size": 2, "color": "#fff", material: "metal", box: { } });

    // Firelight on cab
    const firelight = new v.Cylinder(x: -2, y: 6, z: -1, c: "#ff0000", m: "metal");
    v.extend([x: 0, y: 7, z: -1, c: "#111111", m: "metal", o: { "metal": true }]);

    // Smokestack
    const smokeStack = new v.Box(x: 8, y: -6, z: -8, c: "#000000", m: "metal", o: { "metal": true });
    const top = new v.Box(x: 9, y: -4, z: -8, c: "#000000", m: "metal");
    const bottom = new v.Box(x: 7, y: -6, z: -8, c: "#000000", m: "metal");
    const stack = new v.Box(x: 7, y: -5, z: -8, c: "#553322", m: "metal");
    v.extend([x: 12, y: -6, z: -8, c: "#553322", m: "metal", o: { "metal": true }]);

    // Plume from steam
    smokeStack.Top = smokeStack.Top;
    smokeStack.Top = smokeStack.Top;
    smokeStack.Bottom = smokeStack.Top;
    smokeStack.Bottom = smokeStack.Bottom;
    smokeStack = smokeStack;

    // Plume line
    const plumeLine = new v.Box(x: 9, y: -7, z: -10, c: "#8b7a53", m: "metal", o: { "material": "metal", "box": { "metal": true } });
    v.extend([x: 10, y: -7, z: 10, c: "#8b7a53", m: "metal", o: { "material": "metal", "box": { "metal": true } }]);

    const steamWire = new v.Cylinder(x: -5, y: -8, z: 5, r: 1, c: "#ffaa00", m: "metal", o: { "metal": true });

    // Coal texture
    const coalMaterial = {
        "metal": true
    };

    // Steam
    const steamFill = new v.Box(x: -15, y: 0, z: -6, c: "#000000", m: "metal", o: { "metal": true });
    const steamTop = new v.Box(x: -15, y: -20, z: -6, c: "#000000", m: "metal");
    const steamBottom = new v.Box(x: -15, y: -10, z: -6, c: "#000000", m: "metal");

    const plumeFill = new v.Box(x: 0, y: 15, z: -10, c: "#ffaa00", m: "metal", o: { "metal": true });
    const plumeTop = new v.Box(x: 0, y: 15, z: -10, c: "#ffaa00", m: "metal");
    const plumeBottom = new v.Box(x: 0, y: 15, z: -10, c: "#ffaa00", m: "metal");

    // Bedrail
    const bedRail = new v.Box(x: -6, y: 9, z: 10, c: "#cc0000", m: "metal", o: { "metal": true });
    const bedBed = new v.Box(x: -6, y: 9, z: 10, c: "#cc0000", m: "metal");
    
    // CTS
    const ctsBed = new v.Box(x: 2, y: 10, z: 10, c: "#8b4513", m: "metal", o: { "metal": true });
    const ctsBed2 = new v.Box(x: 2, y: 10, z: 10, c: "#8b4513", m: "metal");

    // Draw everything
    v.set(0, -32, -128, "#a23896", "metal");
    v.set(0, -32, -128, "#a23896", "metal");
    v.set(0, -32, -128, "#a23896", "metal");
    v.set(0, -32, -128, "#a23896", "metal");
    v.set(0, -32, -128, "#a23896", "metal");
    v.set(0, -32, -128, "#a23896", "metal");
    v.set(0, -32, -128, "#a23896", "metal");

    const tracks = [v, v, v];
    const tracks.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    const tracks2 = [v, v, v];
    const tracks2.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    const tracks3 = [v, v, v];
    const tracks3.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    
    // Draw lines for tracks
    const lines1 = [
        v, v,
        v, v,
        v, v,
        v, v,
        v, v,
    ];

    lines1.forEach(t => { for(let i=1; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });

    const lines2 = [
        v, v,
        v, v,
        v, v,
        v, v,
        v, v,
    ];

    lines2.forEach(t => { for(let i=1; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });

    const lines3 = [
        v, v,
        v, v,
        v, v,
        v, v,
    ];

    lines3.forEach(t => { for(let i=1; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });

    // Build completed
    scene.set(0, -32, -128, "#000000", "metal");
    v.set(0, -32, -128, "#a23896", "metal", o: { "metal": true });
    v.set(0, -32, -128, "#a23896", "metal", o: { "metal": true });
    v.set(0, -32, -128, "#a23896", "metal", o: { "metal": true });
    v.set(0, -32, -128, "#a23896", "metal", o: { "metal": true });
    v.set(0, -32, -128, "#a23896", "metal", o: { "metal": true });
    v.set(0, -32, -128, "#a23896", "metal", o: { "metal": true });
    v.set(0, -32, -128, "#a23896", "metal", o: { "metal": true });
    v.set(0, -32, -128, "#a23896", "metal", o: { "metal": true });
    v.set(0, -32, -128, "#a23896", "metal", o: { "metal": true });
    v.set(0, -32, -128, "#a23896", "metal", o: { "metal": true });
    v.set(0, -32, -128, "#a23896", "metal", o: { "metal": true });
    v.set(0, -32, -128, "#a23896", "metal", o: { "metal": true });
    
    // Steam
    const steamFill = new v.Box(x: -15, y: 0, z: -6, #000000, "metal", o: { "metal": true });
    const steamTop = new v.Box(x: -15, y: -20, z: -6, #000000, "metal");
    const steamBottom = new v.Box(x: -15, y: -10, z: -6, #000000, "metal");
    
    // Steam plume
    const plume = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal", o: { "metal": true });
    const plumeTop = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal");
    const plumeBottom = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal");
    
    // Smokestack
    const smokeStack = new v.Box(x: 8, y: -6, z: -8, #000000, "metal", o: { "metal": true });
    const top = new v.Box(x: 9, y: -4, z: -8, #000000, "metal");
    const bottom = new v.Box(x: 7, y: -6, z: -8, #000000, "metal");
    const stack = new v.Box(x: 7, y: -5, z: -8, #553322, "metal");
    v.extend([x: 12, y: -6, z: -8, #553322, "metal", o: { "metal": true }]);
    smokeStack.Top = smokeStack.Top;
    smokeStack.Top = smokeStack.Top;
    smokeStack.Bottom = smokeStack.Bottom;
    smokeStack.Bottom = smokeStack.Bottom;
    
    // Plume line
    const plumeLine = new v.Box(x: 9, y: -7, z: -10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } });
    v.extend([x: 10, y: -7, z: 10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } }] + [x: 8.5, y: -7, z: 10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } }]);
    
    const steamWire = new v.Cylinder(x: -5, y: -8, z: 5, r: 1, #ffaa00, "metal", o: { "metal": true });
    
    const engager = new v.Box(x: -15, y: 3, z: 5, #ffaa00, "metal", o: { "metal": true });
    const tender = new v.Cylinder(x: -5, y: 8, z: 0, #732200, "metal");
    const coal = new v.Box(x: -15, y: 10, z: -10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } });
    
    [engager, tender, coal].forEach(tier => { [tier].forEach(t => t.set(0, -30, -7, "#e83343", "metal", o: { "metal": true })); });
    
    const scene.set(0, -32, -128, "#000000", "metal");
    v.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true });
    
    const tracks = [v, v, v];
    const tracks.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    const tracks2 = [v, v, v];
    const tracks2.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    const tracks3 = [v, v, v];
    const tracks3.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    
    const lines1 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines1.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });
    
    const lines2 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines2.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });
    
    const lines3 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines3.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });

    const steamFill = new v.Box(x: -15, y: 0, z: -6, #000000, "metal", o: { "metal": true });
    const steamTop = new v.Box(x: -15, y: -20, z: -6, #000000, "metal");
    const steamBottom = new v.Box(x: -15, y: -10, z: -6, #000000, "metal");
    
    const plume = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal", o: { "metal": true });
    const plumeTop = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal");
    const plumeBottom = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal");
    
    const smokeStack = new v.Box(x: 8, y: -6, z: -8, #000000, "metal", o: { "metal": true });
    const top = new v.Box(x: 9, y: -4, z: -8, #000000, "metal");
    const bottom = new v.Box(x: 7, y: -6, z: -8, #000000, "metal");
    const stack = new v.Box(x: 7, y: -5, z: -8, #553322, "metal");
    v.extend([x: 12, y: -6, z: -8, #553322, "metal", o: { "metal": true }]);
    smokeStack.Top = smokeStack.Top;
    smokeStack.Top = smokeStack.Top;
    smokeStack.Bottom = smokeStack.Bottom;
    smokeStack.Bottom = smokeStack.Bottom;

    const plumeLine = new v.Box(x: 9, y: -7, z: -10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } });
    v.extend([x: 10, y: -7, z: 10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } }]);

    const steamWire = new v.Cylinder(x: -5, y: -8, z: 5, r: 1, #ffaa00, "metal", o: { "metal": true });

    const engager = new v.Box(x: -15, y: 3, z: 5, #ffaa00, "metal", o: { "metal": true });
    const tender = new v.Cylinder(x: -5, y: 8, z: 0, #732200, "metal");
    const coal = new v.Box(x: -15, y: 10, z: -10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } });
    
    [engager, tender, coal].forEach(tier => { [tier].forEach(t => t.set(0, -30, -7, "#e83343", "metal", o: { "metal": true })); });
    
    const scene.set(0, -32, -128, "#000000", "metal");
    v.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true });
    
    const tracks = [v, v, v];
    const tracks.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    const tracks2 = [v, v, v];
    const tracks2.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    const tracks3 = [v, v, v];
    const tracks3.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    
    const lines1 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines1.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });
    
    const lines2 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines2.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });
    
    const lines3 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines3.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });

    const steamFill = new v.Box(x: -15, y: 0, z: -6, #000000, "metal", o: { "metal": true });
    const steamTop = new v.Box(x: -15, y: -20, z: -6, #000000, "metal");
    const steamBottom = new v.Box(x: -15, y: -10, z: -6, #000000, "metal");
    
    const plume = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal", o: { "metal": true });
    const plumeTop = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal");
    const plumeBottom = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal");
    
    const smokeStack = new v.Box(x: 8, y: -6, z: -8, #000000, "metal", o: { "metal": true });
    const top = new v.Box(x: 9, y: -4, z: -8, #000000, "metal");
    const bottom = new v.Box(x: 7, y: -6, z: -8, #000000, "metal");
    const stack = new v.Box(x: 7, y: -5, z: -8, #553322, "metal");
    v.extend([x: 12, y: -6, z: -8, #553322, "metal", o: { "metal": true }]);
    smokeStack.Top = smokeStack.Top;
    smokeStack.Top = smokeStack.Top;
    smokeStack.Bottom = smokeStack.Bottom;
    smokeStack.Bottom = smokeStack.Bottom;

    const plumeLine = new v.Box(x: 9, y: -7, z: -10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } });
    v.extend([x: 10, y: -7, z: 10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } }]);

    const steamWire = new v.Cylinder(x: -5, y: -8, z: 5, r: 1, #ffaa00, "metal", o: { "metal": true });

    const engager = new v.Box(x: -15, y: 3, z: 5, #ffaa00, "metal", o: { "metal": true });
    const tender = new v.Cylinder(x: -5, y: 8, z: 0, #732200, "metal");
    const coal = new v.Box(x: -15, y: 10, z: -10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } });
    
    [engager, tender, coal].forEach(tier => { [tier].forEach(t => t.set(0, -30, -7, "#e83343", "metal", o: { "metal": true })); });
    
    const scene.set(0, -32, -128, "#000000", "metal");
    v.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true });
    
    const tracks = [v, v, v];
    const tracks.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    const tracks2 = [v, v, v];
    const tracks2.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    const tracks3 = [v, v, v];
    const tracks3.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    
    const lines1 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines1.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });
    
    const lines2 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines2.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });
    
    const lines3 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines3.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });

    const steamFill = new v.Box(x: -15, y: 0, z: -6, #000000, "metal", o: { "metal": true });
    const steamTop = new v.Box(x: -15, y: -20, z: -6, #000000, "metal");
    const steamBottom = new v.Box(x: -15, y: -10, z: -6, #000000, "metal");
    
    const plume = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal", o: { "metal": true });
    const plumeTop = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal");
    const plumeBottom = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal");
    
    const smokeStack = new v.Box(x: 8, y: -6, z: -8, #000000, "metal", o: { "metal": true });
    const top = new v.Box(x: 9, y: -4, z: -8, #000000, "metal");
    const bottom = new v.Box(x: 7, y: -6, z: -8, #000000, "metal");
    const stack = new v.Box(x: 7, y: -5, z: -8, #553322, "metal");
    v.extend([x: 12, y: -6, z: -8, #553322, "metal", o: { "metal": true }]);
    smokeStack.Top = smokeStack.Top;
    smokeStack.Top = smokeStack.Top;
    smokeStack.Bottom = smokeStack.Bottom;
    smokeStack.Bottom = smokeStack.Bottom;

    const plumeLine = new v.Box(x: 9, y: -7, z: -10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } });
    v.extend([x: 10, y: -7, z: 10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } }]);

    const steamWire = new v.Cylinder(x: -5, y: -8, z: 5, r: 1, #ffaa00, "metal", o: { "metal": true });

    const engager = new v.Box(x: -15, y: 3, z: 5, #ffaa00, "metal", o: { "metal": true });
    const tender = new v.Cylinder(x: -5, y: 8, z: 0, #732200, "metal");
    const coal = new v.Box(x: -15, y: 10, z: -10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } });
    
    [engager, tender, coal].forEach(tier => { [tier].forEach(t => t.set(0, -30, -7, "#e83343", "metal", o: { "metal": true })); });
    
    const scene.set(0, -32, -128, "#000000", "metal");
    v.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true });
    
    const tracks = [v, v, v];
    const tracks.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    const tracks2 = [v, v, v];
    const tracks2.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    const tracks3 = [v, v, v];
    const tracks3.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    
    const lines1 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines1.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });
    
    const lines2 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines2.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });
    
    const lines3 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines3.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });

    const steamFill = new v.Box(x: -15, y: 0, z: -6, #000000, "metal", o: { "metal": true });
    const steamTop = new v.Box(x: -15, y: -20, z: -6, #000000, "metal");
    const steamBottom = new v.Box(x: -15, y: -10, z: -6, #000000, "metal");
    
    const plume = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal", o: { "metal": true });
    const plumeTop = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal");
    const plumeBottom = new v.Box(x: 0, y: 15, z: -10, #ffaa00, "metal");
    
    const smokeStack = new v.Box(x: 8, y: -6, z: -8, #000000, "metal", o: { "metal": true });
    const top = new v.Box(x: 9, y: -4, z: -8, #000000, "metal");
    const bottom = new v.Box(x: 7, y: -6, z: -8, #000000, "metal");
    const stack = new v.Box(x: 7, y: -5, z: -8, #553322, "metal");
    v.extend([x: 12, y: -6, z: -8, #553322, "metal", o: { "metal": true }]);
    smokeStack.Top = smokeStack.Top;
    smokeStack.Top = smokeStack.Top;
    smokeStack.Bottom = smokeStack.Bottom;
    smokeStack.Bottom = smokeStack.Bottom;

    const plumeLine = new v.Box(x: 9, y: -7, z: -10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } });
    v.extend([x: 10, y: -7, z: 10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } }]);

    const steamWire = new v.Cylinder(x: -5, y: -8, z: 5, r: 1, #ffaa00, "metal", o: { "metal": true });

    const engager = new v.Box(x: -15, y: 3, z: 5, #ffaa00, "metal", o: { "metal": true });
    const tender = new v.Cylinder(x: -5, y: 8, z: 0, #732200, "metal");
    const coal = new v.Box(x: -15, y: 10, z: -10, #8b7a53, "metal", o: { "material": "metal", "box": { "metal": true } });
    
    [engager, tender, coal].forEach(tier => { [tier].forEach(t => t.set(0, -30, -7, "#e83343", "metal", o: { "metal": true })); });
    
    const scene.set(0, -32, -128, "#000000", "metal");
    v.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true });
    
    const tracks = [v, v, v];
    const tracks.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    const tracks2 = [v, v, v];
    const tracks2.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    const tracks3 = [v, v, v];
    const tracks3.forEach(t => t.set(0, -32, -128, "#cc3322", "metal", o: { "metal": true }));
    
    const lines1 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines1.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });
    
    const lines2 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines2.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });
    
    const lines3 = [
        [v, v, v],
        [v, v, v],
        [v, v, v],
    ];

    lines3.forEach(t => { for(let i=0; i<3; i++) { t.line(0, 0, 0, 1, 0, 1, "#ff6600", "metal"); t.line(1, 0, 1, 0, 1, 1, "#ff6600", "metal"); } });
}
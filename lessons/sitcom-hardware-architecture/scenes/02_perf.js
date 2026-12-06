/* Scene 2: Performance, embedded & I/O sensors.
   SHOWPIECE #2A: Clock/Cores/Cache Performance Dashboard (animated GHz pulse + overclocking heat,
   multi-core channel overhead, L1/L2/L3 SRAM cache hits)
   + Input/Touchscreen Triad + Output Hardware Matrix + Monitoring vs Control
   + SHOWPIECE #2B: Animated 6-Step Closed-Loop Sensor Feedback Circuit. */
scene('perf', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('bit'); d.who('gate'); d.who('mr_teo'); d.who('priya'); d.who('trace');

  // SHOWPIECE #2A: Clock / Cores / Cache Performance Dashboard
  const dash = G(d.fg);
  E('rect', { x: -372, y: -228, width: 744, height: 462, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.accent, 'stroke-width': 4 }, dash);
  const dashHead = T(dash, 0, -188, 'CPU PERFORMANCE DASHBOARD', { size: 24, weight: 800, anchor: 'middle', fill: CS11.accent });

  // Top subpanel: Clock speed & Overclocking
  const pClock = G(dash);
  E('rect', { x: -344, y: -164, width: 688, height: 154, rx: 16, fill: '#070D1D', stroke: '#38BDF8', 'stroke-width': 2.5 }, pClock);
  T(pClock, -324, -134, '1. CLOCK SPEED (GHz)', { size: 20, weight: 800, fill: '#38BDF8' });
  const clkVal = T(pClock, 324, -134, '1.0 GHz = 1 billion/s', { size: 20, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const clkWave = sineWave(pClock, { w: 430, amp: 24, wl: 72, color: '#22D3EE', width: 4 });
  tr(clkWave, -322, -74);
  const ocHeat = heatWaves(pClock, { n: 4, h: 52, spacing: 18, color: '#FF6B6B', width: 4 });
  tr(ocHeat, 225, -44);
  const ocTag = chip(pClock, 'OVERCLOCK: CRASH + HEAT!', { size: 17, fill: '#991B1B', stroke: '#FCA5A5', sw: 2, color: '#FFFFFF' });
  tr(ocTag, 210, -34);

  // Bottom-left subpanel: Multi-Core overhead
  const pCore = G(dash);
  E('rect', { x: -344, y: 6, width: 334, height: 206, rx: 16, fill: '#070D1D', stroke: '#A78BFA', 'stroke-width': 2.5 }, pCore);
  T(pCore, -177, 36, '2. NUMBER OF CORES', { size: 19, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  const coreCoords = [[-255, 86], [-99, 86], [-255, 146], [-99, 146]];
  // Inter-core overhead dashed lines
  E('line', { x1: -210, y1: 86, x2: -144, y2: 86, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, pCore);
  E('line', { x1: -210, y1: 146, x2: -144, y2: 146, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, pCore);
  E('line', { x1: -255, y1: 108, x2: -255, y2: 124, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, pCore);
  E('line', { x1: -99, y1: 108, x2: -99, y2: 124, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, pCore);
  const coreBoxes = coreCoords.map(([cx, cy], i) => {
    const cg = G(pCore); tr(cg, cx, cy);
    const r = E('rect', { x: -46, y: -22, width: 92, height: 44, rx: 10, fill: '#2E1065', stroke: '#C4B5FD', 'stroke-width': 2.5 }, cg);
    T(cg, 0, 7, 'Core ' + (i + 1), { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return r;
  });
  T(pCore, -177, 194, '2→4 cores ≠ 2× (comms + sequential!)', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom-right subpanel: On-die SRAM Cache (L1, L2, L3)
  const pCache = G(dash);
  E('rect', { x: 10, y: 6, width: 334, height: 206, rx: 16, fill: '#070D1D', stroke: '#56D69B', 'stroke-width': 2.5 }, pCache);
  T(pCache, 177, 36, '3. ON-DIE SRAM CACHE', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const mL1 = meter(pCache, { w: 280, h: 20, color: '#56D69B', label: 'L1 · Fastest (inside core)', labelSize: 15, labelFill: '#A7F3D0' });
  tr(mL1, 37, 74);
  const mL2 = meter(pCache, { w: 280, h: 20, color: '#22D3EE', label: 'L2 / L3 · More Cache Hits', labelSize: 15, labelFill: '#A5F3FC' });
  tr(mL2, 37, 134);
  T(pCache, 177, 194, 'Fewer slow bus trips to main DRAM!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Line 3: Embedded Systems vs General Purpose + Stamp
  const cEmbed = cs11Compare(d.fg,
    { title: 'EMBEDDED (1 TASK)', body: 'Microcontroller + firmware\n**ABS brakes** (50+/car),\nwashing machine, microwave\nLow power · Hard to upgrade', col: CS11.good },
    { title: 'GENERAL PURPOSE', body: '**Laptops, tablets & phones**\nRun many different apps!\n**NEVER** call a smartphone\nan embedded system!', col: CS11.bad },
    { w: 730 }
  );
  const stmpEmb = cs11Stamp(d.fg, 'NOT EMBEDDED!', '#EF4444');

  // Line 4: Input Devices & Touchscreen Triad
  const inPanel = G(d.fg);
  E('rect', { x: -370, y: -222, width: 740, height: 448, rx: 22, fill: 'rgba(11,16,32,0.97)', stroke: CS11.gold, 'stroke-width': 4 }, inPanel);
  T(inPanel, 0, -182, 'INPUT HARDWARE & TOUCHSCREEN TRIAD', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -344, y: -158, width: 688, height: 84, rx: 14, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 2.5 }, inPanel);
  T(inPanel, 0, -124, 'Barcodes: white reflects, dark absorbs  ·  QR: 3 corner squares, error correction', { size: 18, weight: 800, anchor: 'middle', fill: '#A5F3FC', font: FB });
  T(inPanel, 0, -94, '2D Scanner + OCR → editable text   ·   3D Scanner → (x, y, z) CAD model', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const tCols = [
    ['CAPACITIVE', '#22D3EE', ['Electrostatic field', 'Bare finger draws charge', '✓ Multi-touch & crisp', '✗ Fails with wool gloves!']],
    ['RESISTIVE', '#F5B731', ['2 flexible layers + gap', 'Pressure closes circuit', '✓ Cheap, works w/ gloves', '✗ No multi-touch']],
    ['INFRARED (IR)', '#A78BFA', ['Invisible X-Y LED grid', 'Finger breaks beams', '✓ Gloves & multi-touch', '✗ Pricier, dust sensitive']],
  ];
  tCols.forEach(([title, col, rows], i) => {
    const cx = -234 + i * 234;
    E('rect', { x: cx - 108, y: -56, width: 216, height: 256, rx: 14, fill: '#070D1D', stroke: col, 'stroke-width': 3 }, inPanel);
    T(inPanel, cx, -22, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    rows.forEach((ln, k) => T(inPanel, cx, 26 + k * 42, ln, { size: 16, weight: 700, anchor: 'middle', fill: ln.startsWith('✗') ? '#FCA5A5' : (ln.startsWith('✓') ? '#56D69B' : '#F8FAFC'), font: FB }));
  });

  // Line 5: Output Hardware Matrix (2x2)
  const outPanel = G(d.fg);
  E('rect', { x: -370, y: -222, width: 740, height: 448, rx: 22, fill: 'rgba(11,16,32,0.97)', stroke: CS11.violet, 'stroke-width': 4 }, outPanel);
  T(outPanel, 0, -182, 'CORE CIE 0478 OUTPUT HARDWARE', { size: 23, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  const oTiles = [
    [-178, -68, 'INKJET & 3D PRINTERS', '#22D3EE', ['Inkjet: thermal bubble / piezo', 'Liquid droplets line-by-line (photos)', '3D: additive 0.1 mm CAD layers']],
    [178, -68, 'LASER PRINTER', '#F5B731', ['Charged photosensitive drum', 'Powdered toner + heated fuser', 'Fast high-volume whole pages']],
    [-178, 112, 'DLP vs LCD PROJECTORS', '#A78BFA', ['DLP: DMD micro-mirrors + RGB wheel', 'LCD: dichroic mirrors + 3 panels', 'Recombined through a prism']],
    [178, 112, 'SCREENS & SPEAKERS', '#56D69B', ['LCD needs LED backlight', 'OLED self-emits (deeper blacks)', 'Speakers: digital → DAC → cone']],
  ];
  oTiles.forEach(([cx, cy, title, col, rows]) => {
    E('rect', { x: cx - 168, y: cy - 80, width: 336, height: 160, rx: 14, fill: '#070D1D', stroke: col, 'stroke-width': 3 }, outPanel);
    T(outPanel, cx, cy - 46, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    rows.forEach((ln, k) => T(outPanel, cx, cy - 6 + k * 34, ln, { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
  });

  // Line 6: Monitoring vs Control
  const cMonCtrl = cs11Compare(d.fg,
    { title: 'MONITORING', body: 'ICU pulse (**< 50 bpm**) or\n**Humidity** weather logger\nRecords & alerts ONLY\n**NO** environment change!', col: CS11.gold },
    { title: 'CONTROL', body: '**24 °C** greenhouse or **30%**\nsoil **Moisture** irrigation\nDrives an **Actuator**\n**Closed feedback loop!**', col: CS11.good },
    { w: 730 }
  );
  const cSensorWarn = chip(d.fg, 'NEVER "water" or "heat" sensor → MOISTURE / HUMIDITY / TEMPERATURE!', { size: 17, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });

  // SHOWPIECE #2B: Animated 6-Step Closed-Loop Sensor Feedback Circuit
  const loopRig = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 452, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.good, 'stroke-width': 4 }, loopRig);
  T(loopRig, 0, -182, '6-STEP CIE CONTROL SYSTEM FEEDBACK LOOP', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const lNode = (x, y, w, h, stroke, fill, t1, t2) => {
    const g = G(loopRig); tr(g, x, y);
    const r = E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill, stroke, 'stroke-width': 3 }, g);
    T(g, 0, -6, t1, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 20, t2, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { g, r, baseStroke: stroke, baseFill: fill };
  };

  const nSens = lNode(-255, -72, 184, 88, '#38BDF8', '#0C2D48', '1. NAMED SENSOR', 'Analogue reading');
  const nADC = lNode(-28, -72, 136, 88, '#F5B731', '#3B2506', '2. ADC', 'Analogue → Digital');
  const nMPU = lNode(225, -72, 226, 88, '#A78BFA', '#2E1065', '3. MICROPROCESSOR', 'Checks Stored Preset');
  const nAct = lNode(225, 96, 226, 88, '#56D69B', '#064E3B', '4. ACTUATOR (+DAC)', 'Motor / Heater / Valve');
  const nEnv = lNode(-80, 96, 250, 88, '#FF6B6B', '#450A0A', '5. ENVIRONMENT', 'Physically altered!');

  // Connecting arrows
  arrow(loopRig, -163, -72, -100, -72, { color: '#38BDF8', width: 4 });
  arrow(loopRig, 40, -72, 108, -72, { color: '#F5B731', width: 4 });
  arrow(loopRig, 225, -28, 225, 48, { color: '#56D69B', width: 4 });
  arrow(loopRig, 112, 96, 49, 96, { color: '#FF6B6B', width: 4 });
  // Dashed feedback loop line back from Environment -> Sensor
  E('path', { d: 'M-205,96 L-255,96 L-255,-20', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-dasharray': '9 6' }, loopRig);
  E('polygon', { points: '-255,-26 -264,-10 -246,-10', fill: '#FF6B6B' }, loopRig);
  const fbBadge = chip(loopRig, '6. CONTINUOUS FEEDBACK LOOP (Control ONLY)', { size: 19, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2.5, color: '#FFE45C' });
  tr(fbBadge, 0, 184);

  // Moving feedback pulse dot
  const loopOrb = E('circle', { cx: -255, cy: -72, r: 10, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 3 }, loopRig);

  d.shot(0, { set: 'stage', cast: { bit: { x: 185, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('cores') - 0.05, { set: 'stage', cast: { gate: { x: 185, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('embed') - 0.05, { set: 'room', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('touch') - 0.05, { set: 'room', cast: { priya: { x: 195, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('outdev') - 0.05, { set: 'stage', cast: { gate: { x: 185, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('monctrl') - 0.05, { conf: 'trace', cast: { trace: { x: 245, y: 445, s: 1.02, mood: 'happy' } } })
    .shot(at('loop6') - 0.05, { set: 'stage', cast: { mr_teo: { x: 185, y: 490, s: 0.94, mood: 'happy' } } });

  d.pop(cEmbed, at('embed') + 0.08, end('embed') + 0.2, 770, 385);
  d.pop(stmpEmb, mid('embed', 0.68), end('embed') + 0.2, 955, 225);
  d.pop(inPanel, at('touch') + 0.08, end('touch') + 0.2, 770, 388);
  d.pop(outPanel, at('outdev') + 0.08, end('outdev') + 0.2, 770, 388);
  d.pop(cMonCtrl, at('monctrl') + 0.08, end('monctrl') + 0.2, 785, 355);
  d.pop(cSensorWarn, mid('monctrl', 0.45), end('monctrl') + 0.2, 785, 575);

  const lNodes = [nSens, nADC, nMPU, nAct, nEnv];
  const ptsLoop = [[-255, -72], [-28, -72], [225, -72], [225, 96], [-80, 96], [-255, 96], [-255, -72]];

  return t => {
    d.upd(t);
    const inDash = t < at('embed') - 0.05;
    op(dash, inDash ? 1 : 0);
    if (inDash) {
      tr(dash, 770, 390);
      if (t < at('cores') - 0.05) {
        const p = clamp((t - at('clock')) / Math.max(0.1, end('clock') - at('clock')));
        const oc = p > 0.52;
        setText(dashHead, oc ? 'OVERCLOCKING WARNING · BEYOND FACTORY RATING!' : 'CPU PERFORMANCE · CLOCK SPEED (GHz)');
        setText(clkVal, oc ? 'OVERCLOCKED!' : (p > 0.25 ? '3.5 GHz = 3.5 billion/s' : '1.0 GHz = 1 billion/s'));
        clkVal.setAttribute('fill', oc ? '#FF6B6B' : '#FFE45C');
        clkWave.set({ amp: oc ? 28 : 22, wl: oc ? 36 : (p > 0.25 ? 48 : 78), phase: t * (oc ? 4.2 : 1.6) });
        op(ocHeat, oc ? 1 : 0);
        if (oc) ocHeat.upd(t);
        op(ocTag, oc ? 1 : 0);
        op(pCore, 0.35); op(pCache, 0.35);
        mL1.set(0.3); mL2.set(0.25);
      } else {
        setText(dashHead, 'CPU PERFORMANCE · CORES & ON-DIE SRAM CACHE');
        setText(clkVal, '3.5 GHz (stable)');
        clkVal.setAttribute('fill', '#38BDF8');
        clkWave.set({ amp: 18, wl: 54, phase: t * 1.4 });
        op(ocHeat, 0); op(ocTag, 0);
        op(pCore, 1); op(pCache, 1);
        const p = clamp((t - at('cores')) / Math.max(0.1, end('cores') - at('cores')));
        coreBoxes.forEach((r, i) => {
          const pulse = 0.5 + 0.5 * Math.sin(t * 6 + i * 1.5);
          r.setAttribute('stroke', pulse > 0.65 ? '#FFE45C' : '#C4B5FD');
        });
        mL1.set(clamp(p * 1.3));
        mL2.set(clamp((p - 0.15) * 1.15));
      }
    }

    if (t >= mid('embed', 0.68) && t < at('touch')) stmpEmb.set(P(t, mid('embed', 0.68), 0.3, linear));

    const inLoop = t >= at('loop6') - 0.05;
    op(loopRig, inLoop ? 1 : 0);
    if (inLoop) {
      tr(loopRig, 770, 390);
      const p = clamp((t - at('loop6')) / Math.max(0.1, end('loop6') - at('loop6')));
      const activeStep = Math.min(5, Math.floor(p * 6));
      lNodes.forEach((n, i) => {
        const on = i === activeStep || (activeStep === 5 && i === 0);
        n.r.setAttribute('stroke', on ? '#FFE45C' : n.baseStroke);
        n.r.setAttribute('stroke-width', on ? 5 : 3);
      });
      const segF = ((t * 0.55) % 1) * (ptsLoop.length - 1);
      const si = Math.min(ptsLoop.length - 2, Math.floor(segF));
      const f = segF - si;
      attr(loopOrb, 'cx', lerp(ptsLoop[si][0], ptsLoop[si + 1][0], f));
      attr(loopOrb, 'cy', lerp(ptsLoop[si][1], ptsLoop[si + 1][1], f));
    }
  };
});

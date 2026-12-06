/* Scene 3: Universal Serial Bus (USB).
   Showpiece: Animated 4-Wire Shielded USB Cable Cross-Section + Live 3-Step Plug-and-Play Voltage & Driver Handshake. */
scene('usb', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('priya'); d.who('trace');

  const cWhat = cs11Card(d.fg, '**UNIVERSAL SERIAL BUS (USB):**\n• Industry-standard **asynchronous serial** interface (**1 bit at a time**).\n• Connects keyboards, mice, printers, flash drives, and smartphones.\n• Exam Trap: NEVER write **"System Bus"** or **"parallel"**!', { w: 710, size: 27, stroke: CS11.accent, tab: 'WHAT IS USB?', tabCol: '#0E7490', boldFill: '#FFE45C' });

  const cPros = cs11Compare(d.fg,
    { title: '✓ USB BENEFITS (LEARN 4+)', body: '• **Automatic plug-and-play** & driver load\n• **Industry standard** across OSes\n• Supplies **+5V power** to small devices\n• Foolproof plugs (**USB-A** 1-way; **USB-C** reversible) & backward compatible', col: CS11.good },
    { title: '✗ USB DRAWBACKS', body: '• Passive cable max **~5 metres** before signal degrades\n• Slower than dedicated **internal motherboard buses**', col: CS11.bad },
    { w: 740 }
  );

  const cPower = cs11Card(d.fg, '**TWO CIE 0478 USB EXAM CAVEATS:**\n• **Cable Length:** **3.5 m** printer link fits cleanly inside **5 m**; longer runs need a **powered USB hub or repeater**.\n• **+5V Power:** runs **small peripherals** (mice, keyboards, flash drives, phones) — NOT a heavy laser-printer heater!', { w: 710, size: 26, icon: 'tick', stroke: CS11.gold, tab: 'EXAM CAVEATS', tabCol: '#B45309', boldFill: '#FFE45C' });

  // SHOWPIECE 3: 4-Wire Shielded USB Cable + Live 3-Step Plug-and-Play Stage
  const usbLab = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, usbLab);
  const uHead = T(usbLab, 0, -178, '4-WIRE SHIELDED USB CABLE & PLUG-AND-PLAY', { size: 24, weight: 800, anchor: 'middle', fill: CS11.gold });

  // Left half: Shielded 4-wire cutaway
  E('rect', { x: -350, y: -150, width: 334, height: 348, rx: 16, fill: '#070D1C', stroke: '#475569', 'stroke-width': 3, 'stroke-dasharray': '10 6' }, usbLab);
  T(usbLab, -183, -120, 'FOIL / BRAID SHIELD', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const wires = [
    { y: -74, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', txt: '1. RED: +5V Power (VBUS)', tcol: '#FCA5A5' },
    { y: -14, fill: 'rgba(248,250,252,0.14)', stroke: '#E2E8F0', txt: '2. WHITE: D− Serial Data', tcol: '#FFFFFF' },
    { y: 46, fill: 'rgba(34,197,94,0.2)', stroke: '#22C55E', txt: '3. GREEN: D+ Serial Data', tcol: '#86EFAC' },
    { y: 106, fill: 'rgba(51,65,85,0.45)', stroke: '#94A3B8', txt: '4. BLACK: Earth / Ground', tcol: '#CBD5E1' },
  ].map(w => {
    const wg = G(usbLab); tr(wg, -183, w.y);
    const box = E('rect', { x: -146, y: -22, width: 292, height: 44, rx: 10, fill: w.fill, stroke: w.stroke, 'stroke-width': 2.5 }, wg);
    T(wg, 0, 7, w.txt, { size: 18, weight: 800, anchor: 'middle', fill: w.tcol, font: FB });
    return { wg, box, stroke: w.stroke };
  });
  const usbcTag = chip(usbLab, 'USB-C: Symmetrical & Reversible!', { size: 17, fill: '#312E81', stroke: '#A78BFA', sw: 2.5, color: '#EDE9FE' });
  tr(usbcTag, -183, 166);

  // Right half: Live voltage oscilloscope + 3-step plug-and-play cards
  E('rect', { x: 4, y: -150, width: 346, height: 348, rx: 16, fill: '#070D1C', stroke: CS11.accent, 'stroke-width': 2.5 }, usbLab);
  T(usbLab, 177, -122, 'CIE 3-STEP PLUG-AND-PLAY', { size: 19, weight: 800, anchor: 'middle', fill: CS11.accent });

  // Mini oscilloscope box
  E('rect', { x: 22, y: -108, width: 310, height: 58, rx: 10, fill: '#050914', stroke: '#334155', 'stroke-width': 2 }, usbLab);
  const scopeFlat = E('path', { d: 'M32,-86 L322,-86', fill: 'none', stroke: '#475569', 'stroke-width': 2.5 }, usbLab);
  const scopeWave = E('path', { d: 'M32,-86 L118,-86 L132,-102 L146,-74 L162,-100 L178,-86 L322,-86', fill: 'none', stroke: '#22D3EE', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, usbLab);
  const scopeLbl = T(usbLab, 177, -56, 'D+/D− LINE IDLE', { size: 13.5, weight: 800, anchor: 'middle', fill: '#64748B' });

  const steps = [
    { y: -12, col: '#22D3EE', t1: '1. VOLTAGE CHANGE DETECTED', t2: 'Small shift on D+/D− alerts OS' },
    { y: 66, col: '#56D69B', t1: '2. DEVICE RECOGNISED', t2: 'Descriptor read; OS looks up driver' },
    { y: 144, col: '#F5B731', t1: '3. DEVICE DRIVER LOADED', t2: 'Loads driver or prompts user install' },
  ].map(s => {
    const sg = G(usbLab); tr(sg, 177, s.y);
    const box = E('rect', { x: -155, y: -32, width: 310, height: 64, rx: 12, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2.5 }, sg);
    const h1 = T(sg, 0, -5, s.t1, { size: 17.5, weight: 800, anchor: 'middle', fill: s.col });
    const h2 = T(sg, 0, 20, s.t2, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { sg, box, h1, h2, col: s.col };
  });

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('wires') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('pnp1') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('pnp2') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('pros') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('power') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'smug' } } });

  d.pop(cWhat, at('what') + 0.08, end('what') + 0.2, 775, 375);
  d.pop(cPros, at('pros') + 0.08, end('pros') + 0.2, 778, 375);
  d.pop(cPower, at('power') + 0.08, end('power') + 0.25, 785, 375);

  return t => {
    d.upd(t);
    const inLab = t >= at('wires') - 0.05 && t < at('pros') - 0.05;
    op(usbLab, inLab ? 1 : 0);
    if (!inLab) return;
    tr(usbLab, 775, 385);

    const inWires = t < at('pnp1');
    const inPnp1 = t >= at('pnp1') && t < at('pnp2');
    const inPnp2 = t >= at('pnp2');

    if (inWires) {
      setText(uHead, 'INSIDE A 4-WIRE SHIELDED USB CABLE');
      const p = clamp((t - at('wires')) / Math.max(0.1, end('wires') - at('wires')));
      const hi = Math.min(3, Math.floor(p * 4.5));
      wires.forEach((w, i) => w.box.setAttribute('stroke-width', i <= hi ? '3.5' : '2'));
      op(scopeWave, 0); op(scopeFlat, 1);
      setText(scopeLbl, 'WAIT FOR PLUG-IN...');
      scopeLbl.setAttribute('fill', '#64748B');
      steps.forEach(s => { s.box.setAttribute('stroke', '#334155'); s.box.setAttribute('fill', '#0F172A'); });
    } else if (inPnp1) {
      setText(uHead, 'PLUG-AND-PLAY STEP 1: VOLTAGE CHANGE DETECTED');
      op(scopeWave, 1); op(scopeFlat, 0.25);
      setText(scopeLbl, '⚡ VOLTAGE CHANGE ON D+/D−!');
      scopeLbl.setAttribute('fill', '#22D3EE');
      steps.forEach((s, i) => {
        s.box.setAttribute('stroke', i === 0 ? s.col : '#334155');
        s.box.setAttribute('fill', i === 0 ? 'rgba(34,211,238,0.18)' : '#0F172A');
      });
    } else if (inPnp2) {
      const p2 = clamp((t - at('pnp2')) / Math.max(0.1, end('pnp2') - at('pnp2')));
      const step3 = p2 >= 0.45;
      setText(uHead, step3 ? 'PLUG-AND-PLAY STEP 3: DEVICE DRIVER LOADED ✓' : 'PLUG-AND-PLAY STEP 2: DEVICE RECOGNISED');
      op(scopeWave, 1); op(scopeFlat, 0.25);
      setText(scopeLbl, step3 ? 'DRIVER READY · COMMUNICATING ✓' : 'OS READING DEVICE DESCRIPTOR...');
      scopeLbl.setAttribute('fill', '#56D69B');
      steps.forEach((s, i) => {
        const active = (i === 0) || (i === 1) || (i === 2 && step3);
        s.box.setAttribute('stroke', active ? s.col : '#334155');
        s.box.setAttribute('fill', active ? 'rgba(86,214,155,0.16)' : '#0F172A');
      });
    }
  };
});

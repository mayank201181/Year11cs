/* Scene 0: Cold open (no card). Room C3: Priya's 8 GiB laptop hits 10 GiB disk thrashing
   while thick wool ski gloves baffle her capacitive touchscreen -> Mr Teo roasts her mock ->
   Bit, Gate & Trace intro -> Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, {
      size: o.size || 27, fill: o.fill || 'rgba(11,16,32,0.92)',
      stroke: o.stroke || CS11.accent, sw: 3, color: o.color || '#FFFFFF',
    });
  };

  d.add('room', cs11Room(d.bg));
  d.add('title', cs11Title(d.bg, 'Episode 4: The Thrashing Laptop'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  const cLoc = pill('Room C3 · Singapore · CIE 0478 Paper 1 · Chapter 3', { stroke: CS11.gold });

  // Bespoke prop: Priya's Thrashing Laptop (10 GiB on 8 GiB RAM + Wool Glove vs Capacitive Screen)
  const laptopBox = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, laptopBox);
  E('rect', { x: -320, y: -152, width: 640, height: 40, rx: 10, fill: 'rgba(34,211,238,0.16)' }, laptopBox);
  T(laptopBox, 0, -125, 'PRIYA\'S LAPTOP · 8 GiB PHYSICAL RAM', { size: 22, weight: 800, anchor: 'middle', fill: CS11.accent });

  // RAM bar track (scale: 1 GiB = 54 px; 8 GiB = 432 px; 10 GiB = 540 px)
  E('rect', { x: -290, y: -88, width: 580, height: 74, rx: 12, fill: '#070D1D', stroke: '#334155', 'stroke-width': 3 }, laptopBox);
  const segOS = E('rect', { x: -284, y: -82, width: 162, height: 62, rx: 8, fill: '#0284C7' }, laptopBox);
  T(laptopBox, -203, -44, 'OS · 3 GiB', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const segEd = E('rect', { x: -118, y: -82, width: 216, height: 62, rx: 8, fill: '#7C3AED' }, laptopBox);
  T(laptopBox, -10, -44, 'Editor · 4 GiB', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const segBr = E('rect', { x: 102, y: -82, width: 162, height: 62, rx: 8, fill: '#E11D48' }, laptopBox);
  T(laptopBox, 183, -44, 'Browser · 3', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // 8 GiB physical wall line at x = -284 + 8*54 = +148
  E('line', { x1: 152, y1: -98, x2: 152, y2: -2, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, laptopBox);
  T(laptopBox, 152, 22, '8 GiB LIMIT ↑', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ramReadout = T(laptopBox, -120, 74, '10 GiB / 8 GiB → SWAPPING!', { size: 25, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const gloveBadge = chip(laptopBox, 'WOOL GLOVES ✗ TOUCH', { size: 20, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(gloveBadge, 185, 68, 1, -4);
  T(laptopBox, 0, 134, 'Capacitive glass needs bare-finger charge — thick wool insulates!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const stmp = cs11Stamp(d.fg, 'DISK THRASHING!', '#EF4444');
  const cMock = cs11Card(d.fg, '**Priya\'s Chapter 3 Mock Slips:**\n• "PC counts run instructions" — **FALSE!**\n• "Smartphone = embedded" · "RAM saves photos"\n• "Water sensor" — **NEVER WRITE THAT!**', { w: 680, size: 26, stroke: CS11.bad, tab: 'MOCK FEEDBACK', tabCol: '#B91C1C', boldFill: '#FCA5A5' });
  const cRoad = cs11Card(d.fg, '**CIE 0478 Chapter 3 Hardware:**\nVon Neumann CPU · FDE & Buses · Sensors & I/O · RAM/ROM & Storage · Virtual Memory · MAC & IP', { w: 690, size: 27, stroke: CS11.gold, tab: 'CHAPTER 3 ROADMAP', tabCol: '#0E7490', boldFill: '#FFE45C' });
  const cBit = cs11Card(d.fg, '**BIT — Binary LED Cube:**\nFires addresses down **system buses**, traps **electrons** in flash cells, and audits **32 / 48 / 128-bit** IDs!', { w: 680, size: 28, stroke: CS11.accent, boldFill: '#22D3EE' });
  const cGate = cs11Card(d.fg, '**GATE — Logic-Circuit Shield:**\nGuards the **Control Unit**, **ALU**, **embedded microcontrollers**, and **closed-loop actuators**.', { w: 680, size: 28, stroke: CS11.violet, boldFill: '#C4B5FD' });
  const cTrace = cs11Card(d.fg, '**TRACE — Trace-Table Orb:**\nTraces every register step of the **Fetch–Decode–Execute cycle** before Cambridge takes a mark!', { w: 680, size: 28, stroke: CS11.good, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('priya1') - 0.05, { set: 'room', cast: { priya: { x: 200, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('teo1') - 0.05, { set: 'room', cast: { mr_teo: { x: 200, y: 490, s: 0.95, mood: 'deadpan' }, priya: { x: 1025, y: 505, s: 0.86, mood: 'shock' } } })
    .shot(at('priya2') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('bit1') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 440, s: 1.04, mood: 'happy' } } })
    .shot(at('gate1') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 440, s: 1.02, mood: 'smug' } } })
    .shot(at('trace1') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 440, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      priya: { x: 200, y: 635, s: 0.43, mood: 'happy' },
      mr_teo: { x: 400, y: 635, s: 0.43, mood: 'deadpan' },
      bit: { x: 600, y: 635, s: 0.44, mood: 'happy' },
      gate: { x: 800, y: 635, s: 0.42, mood: 'smug' },
      trace: { x: 1000, y: 635, s: 0.42, mood: 'happy' },
    } });

  d.lower('priya', at('priya1') + 0.1, 2.8);
  d.lower('mr_teo', at('teo1') + 0.1, 2.8);
  d.lower('bit', at('bit1') + 0.1, 2.8);
  d.lower('gate', at('gate1') + 0.1, 2.8);
  d.lower('trace', at('trace1') + 0.1, 2.8);
  d.shake(at('teo1') + 0.1, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(laptopBox, at('priya1') + 0.08, end('priya1') + 0.2, 770, 365);
  d.pop(stmp, at('teo1') + 0.1, mid('teo1', 0.36), 605, 240);
  d.pop(cMock, mid('teo1', 0.36), end('teo1') + 0.2, 605, 375);
  d.pop(cRoad, at('priya2') + 0.08, end('priya2') + 0.2, 785, 375);
  d.pop(cBit, at('bit1') + 0.08, end('bit1') + 0.2, 785, 375);
  d.pop(cGate, at('gate1') + 0.08, end('gate1') + 0.2, 785, 375);
  d.pop(cTrace, at('trace1') + 0.08, end('trace1') + 0.25, 785, 375);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('priya1') && t < at('teo1')) {
      const p1 = P(t, at('priya1') + 0.2, 0.7, easeOut);
      const p2 = P(t, mid('priya1', 0.24), 0.7, easeOut);
      const p3 = P(t, mid('priya1', 0.48), 0.7, easeOut);
      op(segOS, p1); op(segEd, p2); op(segBr, p3);
      const blink = 0.82 + 0.18 * Math.sin(t * 10);
      op(ramReadout, p3 * blink);
      const wob = Math.sin(t * 12) * 5;
      tr(gloveBadge, 185, 68 + wob, 1, -4 + wob * 0.4);
      op(gloveBadge, P(t, mid('priya1', 0.68), 0.35, pop));
    }
    if (t >= at('teo1') && t < mid('teo1', 0.40)) stmp.set(P(t, at('teo1') + 0.1, 0.32, linear));
  };
});

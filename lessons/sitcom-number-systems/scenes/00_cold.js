/* Scene 0: Cold open (no card). Room C3: Priya's hawker queue overflows 200 + 60 -> 4;
   Mr Teo roasts her mock paper -> Bit, Gate & Trace introduce themselves -> Title card. */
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
  d.add('title', cs11Title(d.bg, 'Episode 1: The Ninth Bit'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  const cLoc = pill('Room C3 · Singapore · CIE 0478 Paper 1 (No Calculators)', { stroke: CS11.gold });

  // Bespoke prop: Hawker Queue 8-Bit LED Counter (200 + 60 -> 004?!)
  const queueBox = G(d.fg);
  E('rect', { x: -330, y: -155, width: 660, height: 310, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, queueBox);
  E('rect', { x: -306, y: -132, width: 612, height: 42, rx: 10, fill: 'rgba(34,211,238,0.16)' }, queueBox);
  T(queueBox, 0, -104, 'HAWKER STALL QUEUE COUNTER · 8-BIT REGISTER', { size: 22, weight: 800, anchor: 'middle', fill: CS11.accent });
  E('rect', { x: -290, y: -74, width: 580, height: 128, rx: 14, fill: '#050914', stroke: '#334155', 'stroke-width': 3 }, queueBox);
  const qExpr = T(queueBox, -105, -24, '200 + 60 =', { size: 32, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  const qNum = T(queueBox, 130, 8, '260?', { size: 78, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const qSub = T(queueBox, 0, 108, '9th bit (256) spilled out — register shows 00000100!', { size: 23, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const qGhost = chip(queueBox, 'LOST: 256', { size: 22, fill: '#B91C1C', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(qGhost, -210, 22, 1, -6);

  const stmp = cs11Stamp(d.fg, '8-BIT OVERFLOW!', '#EF4444');
  const cMock = cs11Card(d.fg, '**Priya\'s Paper 1 Mock Slips:**\n• "Hexadecimal saves RAM" — **FALSE!**\n• "10000101 equals −5" — **FALSE!**', { w: 660, size: 28, stroke: CS11.bad, tab: 'MOCK FEEDBACK', tabCol: '#B91C1C', boldFill: '#FCA5A5' });
  const cNoCalc = cs11Card(d.fg, '**CIE 0478 Paper 1 (Non-Calculator):**\nBinary · Denary · Hexadecimal · 8-Bit Addition · Logical Shifts · Two\'s Complement', { w: 690, size: 28, stroke: CS11.gold, tab: 'PAPER 1 ROADMAP', tabCol: '#0E7490', boldFill: '#FFE45C' });
  const cBit = cs11Card(d.fg, '**BIT — Binary LED Cube:**\nFlips **0s and 1s**, packs **4-bit nibbles** into hex, shifts registers, and wields **−128**!', { w: 680, size: 29, stroke: CS11.accent, boldFill: '#22D3EE' });
  const cGate = cs11Card(d.fg, '**GATE — Logic-Circuit Shield:**\nGuards billions of **transistor switches** — **ON (1)** high voltage or **OFF (0)** low voltage.', { w: 680, size: 29, stroke: CS11.violet, boldFill: '#C4B5FD' });
  const cTrace = cs11Card(d.fg, '**TRACE — Trace-Table Orb:**\nCatches **missing carries**, **dropped zeros**, and **examiner traps** before Cambridge does!', { w: 680, size: 29, stroke: CS11.good, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('priya1') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.96, mood: 'annoyed' } } })
    .shot(at('teo1') - 0.05, { set: 'room', cast: { mr_teo: { x: 205, y: 490, s: 0.96, mood: 'deadpan' }, priya: { x: 1020, y: 505, s: 0.88, mood: 'shock' } } })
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
  d.pop(queueBox, at('priya1') + 0.08, end('priya1') + 0.2, 770, 355);
  d.pop(stmp, at('teo1') + 0.1, mid('teo1', 0.42), 605, 240);
  d.pop(cMock, mid('teo1', 0.42), end('teo1') + 0.2, 605, 365);
  d.pop(cNoCalc, at('priya2') + 0.08, end('priya2') + 0.2, 785, 375);
  d.pop(cBit, at('bit1') + 0.08, end('bit1') + 0.2, 785, 375);
  d.pop(cGate, at('gate1') + 0.08, end('gate1') + 0.2, 785, 375);
  d.pop(cTrace, at('trace1') + 0.08, end('trace1') + 0.25, 785, 375);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('priya1') && t < at('teo1')) {
      const wrapped = t >= mid('priya1', 0.52);
      setText(qNum, wrapped ? '004!' : '260?');
      qNum.setAttribute('fill', wrapped ? '#FF6B6B' : '#FFE45C');
      setText(qExpr, wrapped ? '200 + 60 →' : '200 + 60 =');
      op(qGhost, wrapped ? 1 : 0);
      op(qSub, wrapped ? 1 : 0);
    }
    if (t >= at('teo1') && t < mid('teo1', 0.45)) stmp.set(P(t, at('teo1') + 0.1, 0.35, linear));
  };
});

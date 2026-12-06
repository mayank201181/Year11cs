/* Scene 0: Cold open (no card). Room C3: Priya panics over Prettyprint, zero-click bank URL redirect,
   and a chatbot that won't fetch notes -> Mr Teo calls out 4 CIE 0478 traps -> Bit, Gate & Trace introduce
   their Paper 1 missions -> Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, {
      size: o.size || 26, fill: o.fill || 'rgba(11,16,32,0.92)',
      stroke: o.stroke || CS11.accent, sw: 3, color: o.color || '#FFFFFF',
    });
  };

  d.add('room', cs11Room(d.bg));
  d.add('title', cs11Title(d.bg, 'Episode 5: Zero-Click Chaos'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  const cLoc = pill('Room C3 · Singapore · CIE 0478 Paper 1 (Ch 4, 5 & 6)', { stroke: CS11.gold });

  // Bespoke prop: Priya's Morning Panic Terminal (3 blunders lighting up in sequence)
  const panicBox = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.bad, 'stroke-width': 4 }, panicBox);
  E('rect', { x: -321, y: -152, width: 642, height: 42, rx: 10, fill: 'rgba(255,107,107,0.18)' }, panicBox);
  T(panicBox, 0, -124, 'ROOM C3 LAB MONITOR · PRIYA ALERT LOG', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const rows = [
    ['PRETTYPRINT', 'Paper tray output: 0 SHEETS!', '#F5B731'],
    ['BANK URL', 'Redirected to fake site (0 CLICKS!)', '#FF6B6B'],
    ['CHATBOT', '"Fetch my notes?" → NO ARMS!', '#A78BFA'],
  ].map(([tag, msg, col], i) => {
    const rg = G(panicBox); tr(rg, 0, -56 + i * 86);
    E('rect', { x: -315, y: -32, width: 630, height: 68, rx: 14, fill: '#070C18', stroke: col, 'stroke-width': 3 }, rg);
    E('rect', { x: -301, y: -20, width: 172, height: 44, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -215, 8, tag, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(rg, -112, 8, msg, { size: 23, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });

  const stmp = cs11Stamp(d.fg, '4 EXAM TRAPS!', '#EF4444');
  const cTraps = cs11Card(d.fg, '**Mr Teo\'s Pre-Assembly Audit:**\n• **Prettyprinting** = colour & indent on screen\n• Zero-click redirect = **Pharming** (not phishing)\n• **Cookies** = text files · **Chatbot** = not a robot!', { w: 690, size: 26, stroke: CS11.bad, tab: 'PAPER 1 TRAPS', tabCol: '#B91C1C', boldFill: '#FFE45C' });
  const cRoadmap = cs11Card(d.fg, '**CIE 0478 PAPER 1 — CHAPTERS 4, 5 & 6:**\nOS & Interrupts · Translators & IDEs · DNS & HTTPS · Cyber Security & Encryption · Robotics & AI', { w: 700, size: 27, stroke: CS11.gold, tab: 'EXAM MISSION', tabCol: '#0E7490', boldFill: '#FFE45C' });
  const cBit = cs11Card(d.fg, '**BIT — Systems & Translators:**\nBoots the **OS from ROM**, traces **ISR** interrupts, and races **compilers** against **interpreters**!', { w: 690, size: 28, stroke: CS11.accent, boldFill: '#22D3EE' });
  const cGate = cs11Card(d.fg, '**GATE — Web & Cyber Shield:**\nGuards every **DNS** lookup, **SSL/TLS** padlock, **firewall**, **proxy server**, and **asymmetric** key pair!', { w: 690, size: 28, stroke: CS11.violet, boldFill: '#C4B5FD' });
  const cTrace = cs11Card(d.fg, '**TRACE — Automation & AI:**\nWires **sensor-to-actuator** loops, tests the **3 robot traits**, and separates **Expert Systems** from **ML**!', { w: 690, size: 28, stroke: CS11.good, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('priya1') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('teo1') - 0.05, { set: 'room', cast: { mr_teo: { x: 205, y: 490, s: 0.96, mood: 'deadpan' }, priya: { x: 1020, y: 505, s: 0.88, mood: 'sad' } } })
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
  d.pop(panicBox, at('priya1') + 0.08, end('priya1') + 0.2, 770, 360);
  d.pop(stmp, at('teo1') + 0.1, mid('teo1', 0.36), 605, 240);
  d.pop(cTraps, mid('teo1', 0.36), end('teo1') + 0.2, 605, 365);
  d.pop(cRoadmap, at('priya2') + 0.08, end('priya2') + 0.2, 785, 375);
  d.pop(cBit, at('bit1') + 0.08, end('bit1') + 0.2, 785, 375);
  d.pop(cGate, at('gate1') + 0.08, end('gate1') + 0.2, 785, 375);
  d.pop(cTrace, at('trace1') + 0.08, end('trace1') + 0.25, 785, 375);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('priya1') && t < at('teo1')) {
      const p = clamp((t - at('priya1')) / Math.max(0.1, end('priya1') - at('priya1')));
      rows.forEach((rg, i) => op(rg, P(p, i * 0.28, 0.18, linear)));
    }
    if (t >= at('teo1') && t < mid('teo1', 0.4)) stmp.set(P(t, at('teo1') + 0.1, 0.32, linear));
  };
});

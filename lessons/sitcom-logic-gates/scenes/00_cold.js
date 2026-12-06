/* Scene 0: Cold open (no card). Room C3: Priya's 3-error Paper 2 circuit mock (missing NOT bubble,
   1 OR 1 = 0 canteen logic, illegal 3-wire AND gate) -> Gate claims her starring episode -> Title card. */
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
  d.add('title', cs11Title(d.bg, 'Episode 6: The Missing Bubble'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  const cLoc = pill('Room C3 · Singapore · CIE 0478 Paper 2 · Section 10', { stroke: CS11.gold });

  // Bespoke prop: Priya's 3-Error Paper 2 Mock Board
  const mockBox = G(d.fg);
  E('rect', { x: -355, y: -180, width: 710, height: 360, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.bad, 'stroke-width': 4 }, mockBox);
  E('rect', { x: -332, y: -158, width: 664, height: 42, rx: 10, fill: 'rgba(239,68,68,0.18)' }, mockBox);
  T(mockBox, 0, -130, "PRIYA'S PAPER 2 MOCK · −3 MARKS?!", { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const errCards = [];
  // Err 1: Triangle without bubble
  const e1 = G(mockBox); tr(e1, -220, 20);
  const e1Box = E('rect', { x: -102, y: -112, width: 204, height: 224, rx: 14, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3 }, e1);
  T(e1, 0, -82, 'SLIP 1: NOT?', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gNoBub = lgGate(e1, 'NOT', { s: 0.78, noBubble: true, label: '?' }); tr(gNoBub, -6, -8);
  const missRing = E('circle', { cx: 24, cy: -8, r: 9, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '4 3' }, e1);
  T(e1, 0, 56, 'No bubble!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(e1, 0, 84, '= plain buffer', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  errCards.push(e1Box);

  // Err 2: 1 OR 1 = 0?
  const e2 = G(mockBox); tr(e2, 0, 20);
  const e2Box = E('rect', { x: -102, y: -112, width: 204, height: 224, rx: 14, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3 }, e2);
  T(e2, 0, -82, 'SLIP 2: OR?', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(e2, 0, -14, '1 OR 1 = 0?!', { size: 27, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(e2, 0, 32, '“Tea OR coffee”', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(e2, 0, 62, 'Boolean OR is', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(e2, 0, 88, 'INCLUSIVE (= 1)!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  errCards.push(e2Box);

  // Err 3: Illegal 3-input AND gate
  const e3 = G(mockBox); tr(e3, 220, 20);
  const e3Box = E('rect', { x: -102, y: -112, width: 204, height: 224, rx: 14, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3 }, e3);
  T(e3, 0, -82, 'SLIP 3: 3-WIRE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [-18, 0, 18].forEach(yy => E('line', { x1: -66, y1: -8 + yy, x2: -32, y2: -8 + yy, stroke: '#FF6B6B', 'stroke-width': 3 }, e3));
  const g3 = lgGate(e3, 'AND', { s: 0.72, stroke: '#FF6B6B', fill: 'rgba(239,68,68,0.16)' }); tr(g3, 4, -8);
  const xMark = cross(e3, 18, '#FF6B6B'); tr(xMark, 46, -42);
  T(e3, 0, 56, 'CIE rule:', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(e3, 0, 84, '2-input gates only!', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  errCards.push(e3Box);

  const stmp = cs11Stamp(d.fg, 'BUBBLE MISSING!', '#EF4444');
  const cTeoFix = cs11Card(d.fg, '**Three Paper 2 Fixes:**\n• **NOT** needs its **inversion bubble** (output circle)\n• **OR** is **inclusive** (**1 OR 1 = 1**)\n• Cascade **2-input** gates (never 3-input!)', { w: 660, size: 27, stroke: CS11.gold, tab: 'MR TEO VERDICT', tabCol: '#B91C1C', boldFill: '#FFE45C' });

  // Bespoke prop: Gate's 6-Gate CIE Gallery Badge Card
  const galBox = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.violet, 'stroke-width': 4 }, galBox);
  T(galBox, 0, -148, 'ALL SIX CIE 0478 LOGIC GATES', { size: 25, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  const SIX = ['NOT', 'AND', 'OR', 'NAND', 'NOR', 'XOR'];
  SIX.forEach((k, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const cx = -215 + col * 215, cy = -44 + row * 155;
    E('rect', { x: cx - 94, y: cy - 64, width: 188, height: 128, rx: 14, fill: '#0F172A', stroke: LG_COL[k].stroke, 'stroke-width': 2.5 }, galBox);
    const gg = lgGate(galBox, k, { s: 0.82, glowBubble: true }); tr(gg, cx - 2, cy - 8);
    T(galBox, cx, cy + 48, k, { size: 20, weight: 800, anchor: 'middle', fill: LG_COL[k].text });
  });

  // Bit transistor card
  const bitBox = G(d.fg);
  E('rect', { x: -335, y: -165, width: 670, height: 330, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, bitBox);
  T(bitBox, 0, -118, 'BILLIONS OF CPU TRANSISTOR SWITCHES', { size: 23, weight: 800, anchor: 'middle', fill: CS11.accent });
  const swOff = E('rect', { x: -295, y: -74, width: 270, height: 150, rx: 16, fill: '#0F172A', stroke: '#475569', 'stroke-width': 3.5 }, bitBox);
  T(bitBox, -160, -28, 'OFF', { size: 32, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(bitBox, -160, 24, '0  /  FALSE', { size: 32, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(bitBox, -160, 58, 'Low voltage state', { size: 19, weight: 700, anchor: 'middle', fill: '#64748B', font: FB });
  const swOn = E('rect', { x: 25, y: -74, width: 270, height: 150, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 3.5 }, bitBox);
  T(bitBox, 160, -28, 'ON', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bitBox, 160, 24, '1  /  TRUE', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bitBox, 160, 58, 'High voltage state', { size: 19, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(bitBox, 0, 122, 'Boolean values: only TWO possible states (0 or 1)!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cTrace = cs11Card(d.fg, '**TRACE — Intermediate-Wire Method:**\nLabel internal wires **P** and **Q**, sweep each 8-row column vertically, and lock in **4 out of 4 marks**!', { w: 680, size: 28, stroke: CS11.good, boldFill: '#56D69B' });
  const cRoad = cs11Card(d.fg, '**EPISODE 6 ROADMAP (CIE 0478 §10):**\n• **6 Standard Gates:** NOT, AND, OR, NAND, NOR, XOR\n• **3-Input Truth Tables** with wires **P & Q**\n• **Precedence & Real-World Safety Controllers**', { w: 690, size: 27, stroke: CS11.gold, tab: 'SECTION 10', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('priya1') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.96, mood: 'annoyed' } } })
    .shot(at('teo1') - 0.05, { set: 'room', cast: { mr_teo: { x: 205, y: 490, s: 0.96, mood: 'deadpan' }, priya: { x: 1030, y: 505, s: 0.86, mood: 'shock' } } })
    .shot(at('gate1') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 440, s: 1.05, mood: 'smug' } } })
    .shot(at('bit1') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 440, s: 1.04, mood: 'happy' } } })
    .shot(at('trace1') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 440, s: 1.04, mood: 'happy' } } })
    .shot(at('priya2') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      priya: { x: 200, y: 635, s: 0.43, mood: 'happy' },
      mr_teo: { x: 400, y: 635, s: 0.43, mood: 'deadpan' },
      gate: { x: 600, y: 625, s: 0.48, mood: 'smug' },
      bit: { x: 800, y: 635, s: 0.43, mood: 'happy' },
      trace: { x: 1000, y: 635, s: 0.43, mood: 'happy' },
    } });

  d.lower('priya', at('priya1') + 0.1, 2.8);
  d.lower('mr_teo', at('teo1') + 0.1, 2.8);
  d.lower('gate', at('gate1') + 0.1, 2.8);
  d.lower('bit', at('bit1') + 0.1, 2.8);
  d.lower('trace', at('trace1') + 0.1, 2.8);
  d.shake(at('teo1') + 0.1, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(mockBox, at('priya1') + 0.08, end('priya1') + 0.2, 775, 365);
  d.pop(stmp, at('teo1') + 0.08, mid('teo1', 0.44), 605, 245);
  d.pop(cTeoFix, mid('teo1', 0.42), end('teo1') + 0.2, 605, 375);
  d.pop(galBox, at('gate1') + 0.08, end('gate1') + 0.2, 785, 375);
  d.pop(bitBox, at('bit1') + 0.08, end('bit1') + 0.2, 785, 375);
  d.pop(cTrace, at('trace1') + 0.08, end('trace1') + 0.2, 785, 375);
  d.pop(cRoad, at('priya2') + 0.08, end('priya2') + 0.25, 785, 375);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('priya1') && t < at('teo1')) {
      const p = clamp((t - at('priya1')) / Math.max(0.1, end('priya1') - at('priya1')));
      const hi = p < 0.34 ? 0 : (p < 0.68 ? 1 : 2);
      errCards.forEach((b, i) => b.setAttribute('stroke', i === hi ? '#FF6B6B' : '#334155'));
      op(missRing, 0.4 + 0.6 * wave(t, 0.7));
    }
    if (t >= at('teo1') && t < mid('teo1', 0.46)) stmp.set(P(t, at('teo1') + 0.08, 0.32, linear));
    if (t >= at('bit1') && t < at('trace1')) {
      const onHi = t >= mid('bit1', 0.52);
      swOff.setAttribute('stroke', onHi ? '#475569' : '#22D3EE');
      swOn.setAttribute('stroke', onHi ? '#56D69B' : '#334155');
    }
  };
});

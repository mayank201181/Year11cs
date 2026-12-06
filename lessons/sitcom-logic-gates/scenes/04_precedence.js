/* Scene 4: Expressions, brackets & drawing.
   Showpieces: Operator Precedence Clash (A OR B AND C at 1,0,0 -> Naughty Ants Order),
   Circuit-to-Expression Reader ((A NOR B) NAND (B XOR C) at 0,0,1), and CIE 2-Input Cascade Rule. */
scene('precedence', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('priya'); d.who('mr_teo'); d.who('gate'); d.who('trace');

  // Visual 1: Operator Precedence Clash + Naughty Ants Order (clash + order)
  const prec = G(d.fg);
  E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, prec);
  T(prec, 0, -180, 'UNBRACKETED CLASH:  X = A OR B AND C', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prec, 0, -146, 'Test inputs:  A = 1,  B = 0,  C = 0', { size: 22, weight: 800, anchor: 'middle', fill: '#A5F3FC' });

  // Left: wrong left-to-right
  const pLBox = E('rect', { x: -335, y: -116, width: 320, height: 190, rx: 18, fill: '#0F172A', stroke: '#475569', 'stroke-width': 3.5 }, prec);
  T(prec, -195, -80, 'LEFT-TO-RIGHT', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(prec, -175, -42, '(A OR B) AND C', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(prec, -175, -4, '(1 OR 0) AND 0', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(prec, -175, 42, '=  1 AND 0  =  0', { size: 26, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const pLX = cross(prec, 15, '#FF6B6B'); tr(pLX, -42, -88);

  // Right: correct precedence
  const pRBox = E('rect', { x: 15, y: -116, width: 320, height: 190, rx: 18, fill: '#0F172A', stroke: '#475569', 'stroke-width': 3.5 }, prec);
  T(prec, 155, -80, 'AND BEFORE OR', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(prec, 175, -42, 'A OR (B AND C)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(prec, 175, -4, '1 OR (0 AND 0)', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(prec, 175, 42, '=  1 OR 0  =  1', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const pRT = tick(prec, 16, '#56D69B'); tr(pRT, 306, -88);

  // Bottom precedence bar: Naughty Ants Order
  const naoBar = G(prec);
  E('rect', { x: -335, y: 94, width: 670, height: 108, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: CS11.gold, 'stroke-width': 2.5 }, naoBar);
  T(naoBar, 0, 128, 'NAUGHTY ANTS ORDER (LIKE BODMAS):', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const n1 = chip(naoBar, '1st: NOT', { size: 22, fill: '#0E7490', stroke: '#22D3EE', sw: 2.5, color: '#FFFFFF' }); tr(n1, -200, 170);
  T(naoBar, -100, 178, '→', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const n2 = chip(naoBar, '2nd: AND', { size: 22, fill: '#15803D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' }); tr(n2, 0, 170);
  T(naoBar, 100, 178, '→', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const n3 = chip(naoBar, '3rd: OR', { size: 22, fill: '#B45309', stroke: '#F5B731', sw: 2.5, color: '#FFFFFF' }); tr(n3, 200, 170);

  // Card 2: Brackets & X = rule
  const cBrack = cs11Compare(d.fg,
    { title: 'NOT A AND B', body: '**NOT** binds tightest!\nMeans **(NOT A) AND B**\nCol: **0, 1, 0, 0** (NOT NAND!)', col: CS11.bad },
    { title: 'CIE GOLDEN RULE ✓', body: 'Always write **brackets**!\n**X = NOT (A AND B)**\nAnd always start with **X =**!', col: CS11.good },
    { w: 720 }
  );

  // Visual 3: Reading a Circuit Backwards ((A NOR B) NAND (B XOR C) at 0,0,1)
  const reader = G(d.fg);
  E('rect', { x: -365, y: -220, width: 730, height: 440, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, reader);
  T(reader, 0, -176, 'READING A CIRCUIT: BRACKET EACH GATE LEFT → RIGHT', { size: 22, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  // Circuit
  const rWA = lgWire(reader, 'M-292,-96 L-145,-96', 4.5);
  const rWB = lgWire(reader, 'M-292,-12 L-198,-12 L-198,-64 L-145,-64 M-198,-12 L-198,42 L-148,42', 4.5);
  const rWC = lgWire(reader, 'M-292,74 L-148,74', 4.5);
  E('circle', { cx: -198, cy: -12, r: 7, fill: '#FFE45C' }, reader);
  const rWP = lgWire(reader, 'M-64,-80 L45,-80 L45,-28 L108,-28', 4.5);
  const rWQ = lgWire(reader, 'M-72,58 L45,58 L45,6 L108,6', 4.5);
  const rWX = lgWire(reader, 'M192,-11 L262,-11', 4.5);

  const rgNor  = lgGate(reader, 'NOR',  { s: 0.85, glowBubble: true }); tr(rgNor, -108, -80);
  const rgXor  = lgGate(reader, 'XOR',  { s: 0.85 }); tr(rgXor, -104, 58);
  const rgNand = lgGate(reader, 'NAND', { s: 0.88, glowBubble: true }); tr(rgNand, 152, -11);

  T(reader, -315, -89, 'A', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(reader, -315, -4,  'B', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(reader, -315, 82,  'C', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const rbA = lgBitPill(reader, -276, -96, 15);
  const rbB = lgBitPill(reader, -276, -12, 15);
  const rbC = lgBitPill(reader, -276, 74, 15);
  const rbP = lgBitPill(reader, -12, -80, 16);
  const rbQ = lgBitPill(reader, -12, 58, 16);
  const rbX = lgBitPill(reader, 274, -11, 20);
  T(reader, 274, 34, 'X', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(reader, -12, -112, '(A NOR B)', { size: 18, weight: 800, anchor: 'middle', fill: '#FBCFE8' });
  T(reader, -12, 92, '(B XOR C)', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  E('rect', { x: -335, y: 112, width: 670, height: 88, rx: 14, fill: '#070C18', stroke: '#334155', 'stroke-width': 2.5 }, reader);
  T(reader, 0, 146, 'X = (A NOR B) NAND (B XOR C)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rTest = T(reader, 0, 182, 'Test (0, 0, 1):  0 NOR 0 = 1,  0 XOR 1 = 1  →  1 NAND 1 = 0!', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Card 4: Innermost brackets outward steps
  const cDraw = cs11Steps(d.fg, 'DRAWING A CIRCUIT FROM AN EXPRESSION', [
    ['Step 1', 'Start with the **innermost brackets** on the left'],
    ['Step 2', 'Each bracketed pair becomes **one physical gate**'],
    ['Step 3', 'Wire left to right, ending at the **outermost gate → X**'],
  ], { w: 710, stroke: CS11.violet });

  // Visual 5: CIE 2-Input Gate Rule (Cascade vs Illegal 3-Input)
  const casc = G(d.fg);
  E('rect', { x: -365, y: -215, width: 730, height: 430, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, casc);
  T(casc, 0, -172, 'CIE 2-INPUT GATE RULE: DRAWING A AND B AND C', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Illegal 3-wire gate
  E('rect', { x: -338, y: -140, width: 270, height: 292, rx: 18, fill: '#0F172A', stroke: '#FF6B6B', 'stroke-width': 3.5 }, casc);
  T(casc, -203, -104, 'FORBIDDEN ✗', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  [-24, 0, 24].forEach((yy, idx) => {
    E('line', { x1: -292, y1: 6 + yy, x2: -222, y2: 6 + yy, stroke: '#FF6B6B', 'stroke-width': 4 }, casc);
    T(casc, -308, 12 + yy, ['A', 'B', 'C'][idx], { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  });
  const bad3 = lgGate(casc, 'AND', { s: 0.9, stroke: '#FF6B6B', fill: 'rgba(239,68,68,0.16)' }); tr(bad3, -184, 6);
  E('line', { x1: -160, y1: 6, x2: -115, y2: 6, stroke: '#FF6B6B', 'stroke-width': 4 }, casc);
  const badX = cross(casc, 28, '#FF6B6B'); tr(badX, -184, 6);
  T(casc, -203, 98, 'Never draw 3-wire', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(casc, -203, 128, 'AND / OR gates!', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Right: Cascaded 2-input gates
  E('rect', { x: -46, y: -140, width: 384, height: 292, rx: 18, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 3.5 }, casc);
  T(casc, 146, -104, 'CASCADE TWO 2-INPUT GATES ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -6, y1: -44, x2: 52, y2: -44, stroke: '#56D69B', 'stroke-width': 4 }, casc);
  E('line', { x1: -6, y1: -14, x2: 52, y2: -14, stroke: '#56D69B', 'stroke-width': 4 }, casc);
  E('path', { d: 'M-6,48 L156,48 L156,28 L194,28', fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, casc);
  E('path', { d: 'M110,-29 L156,-29 L156,-4 L194,-4', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, casc);
  E('line', { x1: 252, y1: 12, x2: 298, y2: 12, stroke: '#56D69B', 'stroke-width': 4 }, casc);
  T(casc, -24, -38, 'A', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(casc, -24, -8,  'B', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(casc, -24, 54,  'C', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(casc, 314, 19,  'X', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cG1 = lgGate(casc, 'AND', { s: 0.78 }); tr(cG1, 86, -29);
  const cG2 = lgGate(casc, 'AND', { s: 0.78 }); tr(cG2, 228, 12);
  T(casc, 146, 102, '(A AND B) feeds a 2nd AND gate with C!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(casc, 146, 132, 'CIE 0478: 1-input NOT & 2-input gates only', { size: 16.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(casc, 0, 186, 'Cascade two 2-input OR gates the same way for (A OR B OR C)!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Card 6: Neat Drawing checklist
  const cNeat = cs11Card(d.fg, '**DISTINCTIVE CIE DRAWING CHECKLIST:**\n• Exaggerate **flat vertical back** on **AND / NAND**\n• Exaggerate **curved crescent back** on **OR / NOR / XOR**\n• **NEVER** draw rectangular boxes like [AND] or leave floating wires!', { w: 710, size: 26, icon: 'tick', stroke: CS11.good, tab: 'CLEAN DIAGRAMS', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('order') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('brack') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('read') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('draw') - 0.05, { set: 'room', cast: { gate: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('twoin') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('neat') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'happy' } } });

  d.pop(cBrack, at('brack') + 0.06, end('brack') + 0.2, 785, 380);
  d.pop(cDraw, at('draw') + 0.06, end('draw') + 0.2, 775, 385);
  d.pop(cNeat, at('neat') + 0.06, end('neat') + 0.25, 785, 380);

  return t => {
    d.upd(t);

    // 1. Precedence clash + order
    const showPrec = t >= at('clash') - 0.05 && t < at('brack') - 0.05;
    op(prec, showPrec ? 1 : 0);
    if (showPrec) {
      tr(prec, 775, 395);
      const solved = t >= at('order') - 0.05;
      pLBox.setAttribute('stroke', solved ? '#FF6B6B' : '#475569');
      pRBox.setAttribute('stroke', solved ? '#56D69B' : '#475569');
      op(pLX, solved ? P(t, at('order') + 0.1, 0.3, linear) : 0);
      op(pRT, solved ? P(t, at('order') + 0.1, 0.3, linear) : 0);
      op(naoBar, solved ? P(t, at('order') + 0.05, 0.35, linear) : 0);
    }

    // 2. Circuit reader (0, 0, 1) -> 1, 1 -> 0
    const showRead = t >= at('read') - 0.05 && t < at('draw') - 0.05;
    op(reader, showRead ? 1 : 0);
    if (showRead) {
      tr(reader, 775, 395);
      const p = clamp((t - at('read')) / Math.max(0.1, end('read') - at('read')));
      const testOn = p > 0.48;
      rWA.set(0, '#F06A8A'); rWB.set(0, '#FFE45C'); rWC.set(testOn ? 1 : 0, '#38BDF8');
      rWP.set(testOn ? 1 : 0, '#F06A8A'); rWQ.set(testOn ? 1 : 0, '#38BDF8'); rWX.set(0, '#A78BFA');
      rbA.set(0); rbB.set(0); rbC.set(testOn ? 1 : null, '#38BDF8');
      rbP.set(testOn ? 1 : null, '#F06A8A'); rbQ.set(testOn ? 1 : null, '#38BDF8'); rbX.set(testOn ? 0 : null, '#56D69B');
      op(rTest, testOn ? 1 : 0);
    }

    // 3. Cascade 2-input rule
    const showCasc = t >= at('twoin') - 0.05 && t < at('neat') - 0.05;
    op(casc, showCasc ? 1 : 0);
    if (showCasc) tr(casc, 775, 395);
  };
});

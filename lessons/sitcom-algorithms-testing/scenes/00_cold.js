/* Scene 0: Cold open (no card). Room C3: Priya's 3-error Paper 2 mock (Arctic MaxTemp <- 0,
   impossible Mark < 0 AND Mark > 100, Validation = "correct") -> Trace claims Ep 7 spotlight -> Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('title', cs11Title(d.bg, 'Episode 7: The Off-by-One Audit'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  const cLoc = atPill(d.fg, 'Room C3 · Singapore · CIE 0478 Paper 2 · Section 7', { stroke: CS11.gold, size: 25 });

  // Bespoke prop: Priya's 3-Disaster Paper 2 Mock Board
  const mockBox = G(d.fg);
  E('rect', { x: -355, y: -182, width: 710, height: 364, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.bad, 'stroke-width': 4 }, mockBox);
  E('rect', { x: -332, y: -160, width: 664, height: 42, rx: 10, fill: 'rgba(239,68,68,0.18)' }, mockBox);
  T(mockBox, 0, -132, "PRIYA'S PAPER 2 MOCK · 3 BUGS!", { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const errCards = [];
  // Bug 1: Arctic MaxTemp <- 0
  const e1 = G(mockBox); tr(e1, -220, 22);
  const e1Box = E('rect', { x: -102, y: -116, width: 204, height: 232, rx: 14, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3 }, e1);
  T(e1, 0, -86, 'BUG 1: ARCTIC', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(e1, 0, -44, 'MaxTemp ← 0', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8', font: AT_MONO });
  T(e1, 0, -6, '−12, −5, −19', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: AT_MONO });
  T(e1, 0, 22, '−8, −14 °C', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: AT_MONO });
  T(e1, 0, 62, 'OUTPUT: 0 °C?!', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(e1, 0, 92, 'Fake max!', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  errCards.push(e1Box);

  // Bug 2: Mark < 0 AND Mark > 100
  const e2 = G(mockBox); tr(e2, 0, 22);
  const e2Box = E('rect', { x: -102, y: -116, width: 204, height: 232, rx: 14, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3 }, e2);
  T(e2, 0, -86, 'BUG 2: RANGE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(e2, 0, -34, 'Mark < 0 AND', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: AT_MONO });
  T(e2, 0, -4, 'Mark > 100', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: AT_MONO });
  T(e2, 0, 38, '−5 & 120 pass!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(e2, 0, 70, 'Always FALSE!', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(e2, 0, 96, 'Needs OR!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  errCards.push(e2Box);

  // Bug 3: Validation = "correct"
  const e3 = G(mockBox); tr(e3, 220, 22);
  const e3Box = E('rect', { x: -102, y: -116, width: 204, height: 232, rx: 14, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3 }, e3);
  T(e3, 0, -86, 'BUG 3: DEF', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(e3, 0, -34, '“Validation', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(e3, 0, -4, 'checks data', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(e3, 0, 26, 'is correct”', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const x3 = cross(e3, 12, '#FF6B6B'); tr(x3, 76, 20);
  T(e3, 0, 68, 'CIE wants:', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(e3, 0, 96, 'REASONABLE!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  errCards.push(e3Box);

  const stmp = cs11Stamp(d.fg, 'AUDIT TIME!', '#EF4444');
  const cTeoFix = cs11Card(d.fg, '**Three Paper 2 Fixes:**\n• Set **Max/Min** to the **first reading** (not 0!)\n• Reject outside limits with **OR** (not **AND**)\n• **Validation** checks **reasonableness**, not accuracy!', { w: 660, size: 26, stroke: CS11.gold, tab: 'MR TEO VERDICT', tabCol: '#B91C1C', boldFill: '#FFE45C' });

  // Bespoke prop: Trace's Starring Episode Spotlight Card (mini live trace table!)
  const traceBox = G(d.fg);
  E('rect', { x: -340, y: -188, width: 680, height: 376, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, traceBox);
  T(traceBox, 0, -142, 'STARRING TRACE · OFF-BY-ONE HUNTER', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -304, y: -112, width: 608, height: 42, rx: 10, fill: 'rgba(86,214,155,0.18)' }, traceBox);
  const TCH = [-225, -75, 75, 225];
  ['Count', 'Num', 'Best', 'OUTPUT'].forEach((h, i) => T(traceBox, TCH[i], -84, h, { size: 21, weight: 800, anchor: 'middle', fill: i === 3 ? '#FFE45C' : '#A7F3D0', font: AT_MONO }));
  const TR_DEMO = [
    ['—', '—', '0', ''],
    ['1', '14', '14', ''],
    ['2', '29', '29', ''],
    ['3', '18', '', '29'],
  ];
  const trRowBgs = TR_DEMO.map((row, r) => {
    const yy = -42 + r * 46;
    const bg = E('rect', { x: -304, y: yy - 22, width: 608, height: 38, rx: 8, fill: r % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.015)' }, traceBox);
    row.forEach((v, c) => T(traceBox, TCH[c], yy + 4, v, { size: 22, weight: 800, anchor: 'middle', fill: c === 3 ? '#FFE45C' : '#F8FAFC', font: AT_MONO }));
    return bg;
  });
  T(traceBox, 0, 156, 'Dry-running line by line catches every hidden logic bug!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Gate confessional prop: Decision Diamond + AND vs OR
  const gateBox = G(d.fg);
  E('rect', { x: -335, y: -172, width: 670, height: 344, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.violet, 'stroke-width': 4 }, gateBox);
  T(gateBox, 0, -126, 'GATE · DECISION DIAMONDS & RANGE LOGIC', { size: 22, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  const gd = atFlowShape(gateBox, 'dec', 'X < 0 OR X > 100?', { w: 290, h: 108, size: 19 }); tr(gd, -120, 6);
  E('line', { x1: 25, y1: 6, x2: 120, y2: 6, stroke: '#56D69B', 'stroke-width': 4 }, gateBox);
  T(gateBox, 74, -8, 'Yes', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gateBox, 212, 13, 'Reject!', { size: 24, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('line', { x1: -120, y1: 60, x2: -120, y2: 112, stroke: '#F5B731', 'stroke-width': 4 }, gateBox);
  T(gateBox, -92, 92, 'No → Valid!', { size: 20, weight: 800, fill: '#FFE45C' });
  T(gateBox, 0, 146, 'Always label Yes / No — and reject outside with OR!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bit confessional prop: 1-Based Array + Temp swap cup
  const bitBox = G(d.fg);
  E('rect', { x: -335, y: -168, width: 670, height: 336, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, bitBox);
  T(bitBox, 0, -120, 'BIT · 1-BASED CIE ARRAYS & TEMP SWAP', { size: 23, weight: 800, anchor: 'middle', fill: CS11.accent });
  [42, 17, 35, 9].forEach((val, idx) => {
    const cx = -210 + idx * 140;
    E('rect', { x: cx - 54, y: -62, width: 108, height: 84, rx: 14, fill: '#0F172A', stroke: idx < 2 ? '#FFE45C' : '#38BDF8', 'stroke-width': 3.5 }, bitBox);
    T(bitBox, cx, -8, String(val), { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: AT_MONO });
    T(bitBox, cx, 54, `Arr[${idx + 1}]`, { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8', font: AT_MONO });
  });
  E('rect', { x: -125, y: 84, width: 250, height: 52, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: CS11.gold, 'stroke-width': 3 }, bitBox);
  T(bitBox, 0, 118, 'Temp ← Arr[1]  (42)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', font: AT_MONO });

  const cRoad = cs11Card(d.fg, '**EPISODE 7 ROADMAP (CIE 0478 §7):**\n• **PDLC, Structure Diagrams, Flowcharts & Loops**\n• **Min/Max, Linear Search & Bubble Sort**\n• **Validation vs Verification, Test Data & Trace Tables**', { w: 700, size: 26, stroke: CS11.gold, tab: 'SECTION 7', tabCol: '#047857', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('priya1') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.96, mood: 'annoyed' } } })
    .shot(at('teo1') - 0.05, { set: 'room', cast: { mr_teo: { x: 205, y: 490, s: 0.96, mood: 'deadpan' }, priya: { x: 1030, y: 505, s: 0.86, mood: 'shock' } } })
    .shot(at('trace1') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 440, s: 1.06, mood: 'smug' } } })
    .shot(at('gate1') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 440, s: 1.04, mood: 'happy' } } })
    .shot(at('bit1') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 440, s: 1.04, mood: 'happy' } } })
    .shot(at('priya2') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      priya: { x: 200, y: 635, s: 0.43, mood: 'happy' },
      mr_teo: { x: 400, y: 635, s: 0.43, mood: 'deadpan' },
      trace: { x: 600, y: 625, s: 0.50, mood: 'smug' },
      gate: { x: 800, y: 635, s: 0.43, mood: 'happy' },
      bit: { x: 1000, y: 635, s: 0.43, mood: 'happy' },
    } });

  d.lower('priya', at('priya1') + 0.1, 2.8);
  d.lower('mr_teo', at('teo1') + 0.1, 2.8);
  d.lower('trace', at('trace1') + 0.1, 2.8);
  d.lower('gate', at('gate1') + 0.1, 2.8);
  d.lower('bit', at('bit1') + 0.1, 2.8);
  d.shake(at('teo1') + 0.1, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(mockBox, at('priya1') + 0.08, end('priya1') + 0.2, 775, 370);
  d.pop(stmp, at('teo1') + 0.08, mid('teo1', 0.42), 605, 245);
  d.pop(cTeoFix, mid('teo1', 0.40), end('teo1') + 0.2, 605, 375);
  d.pop(traceBox, at('trace1') + 0.08, end('trace1') + 0.2, 785, 375);
  d.pop(gateBox, at('gate1') + 0.08, end('gate1') + 0.2, 785, 375);
  d.pop(bitBox, at('bit1') + 0.08, end('bit1') + 0.2, 785, 375);
  d.pop(cRoad, at('priya2') + 0.08, end('priya2') + 0.25, 785, 375);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('priya1') && t < at('teo1')) {
      const p = clamp((t - at('priya1')) / Math.max(0.1, end('priya1') - at('priya1')));
      const hi = p < 0.34 ? 0 : (p < 0.68 ? 1 : 2);
      errCards.forEach((b, i) => b.setAttribute('stroke', i === hi ? '#FF6B6B' : '#334155'));
    }
    if (t >= at('teo1') && t < mid('teo1', 0.46)) stmp.set(P(t, at('teo1') + 0.08, 0.32, linear));
    if (t >= at('trace1') && t < at('gate1')) {
      const p = clamp((t - at('trace1')) / Math.max(0.1, end('trace1') - at('trace1')));
      const hi = Math.min(3, Math.floor(p * 4));
      trRowBgs.forEach((bg, i) => {
        bg.setAttribute('stroke', i === hi ? '#56D69B' : 'none');
        bg.setAttribute('stroke-width', 2);
      });
    }
  };
});

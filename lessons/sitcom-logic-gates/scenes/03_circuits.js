/* Scene 3: 3-input circuits & truth tables.
   Showpiece: Animated 3-Input Circuit Signal-Propagation Diagram for X = (A AND B) OR (NOT C)
   tracing glowing 0/1 wire pulses into a live-filling 8-row truth table (A,B,C | P | Q | X),
   plus Solder-Dot Branching showcase and Working-Backwards deduction. */
scene('circuits', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('trace'); d.who('bit'); d.who('gate'); d.who('priya');

  // Panel 1: 3-Input Binary Rhythm (2^3 = 8 rows)
  const rhythm = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, rhythm);
  T(rhythm, 0, -182, 'MAX 3 INPUTS (A, B, C)  →  2³ = 8 ROWS (000 TO 111)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const RCOLS = [-210, -70, 70, 225];
  E('rect', { x: -320, y: -156, width: 640, height: 42, rx: 10, fill: 'rgba(34,211,238,0.16)' }, rhythm);
  ['A (every 4)', 'B (every 2)', 'C (every 1)', 'Denary'].forEach((h, i) => T(rhythm, RCOLS[i], -128, h, { size: 20, weight: 800, anchor: 'middle', fill: i === 3 ? '#94A3B8' : '#A5F3FC' }));
  const rRows = [];
  for (let i = 0; i < 8; i++) {
    const a = (i >> 2) & 1, b = (i >> 1) & 1, c = i & 1;
    const yy = -84 + i * 38;
    const bg = E('rect', { x: -320, y: yy - 22, width: 640, height: 34, rx: 8, fill: i % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.015)' }, rhythm);
    const tA = T(rhythm, RCOLS[0], yy + 2, String(a), { size: 22, weight: 800, anchor: 'middle', fill: a ? '#FFE45C' : '#64748B' });
    const tB = T(rhythm, RCOLS[1], yy + 2, String(b), { size: 22, weight: 800, anchor: 'middle', fill: b ? '#56D69B' : '#64748B' });
    const tC = T(rhythm, RCOLS[2], yy + 2, String(c), { size: 22, weight: 800, anchor: 'middle', fill: c ? '#22D3EE' : '#64748B' });
    T(rhythm, RCOLS[3], yy + 2, String(i), { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    rRows.push({ bg, tA, tB, tC });
  }

  // Panel 2: CIE 4-Mark Grading Ladder
  const cMarks = cs11Steps(d.fg, 'CIE 0478 TRUTH-TABLE MARK SCHEME (4 MARKS)', [
    ['8 / 8 rows', '**4 marks** — full marks via P, Q, R columns!'],
    ['6–7 rows',   '**3 marks** — one mental slip costs a mark!'],
    ['4–5 rows',   '**2 marks** — half credit lost to rushing'],
    ['2–3 rows',   '**1 mark** — ALWAYS sweep vertically!'],
  ], { w: 710, stroke: CS11.gold });

  // SHOWPIECE: 3-Input Circuit Signal-Propagation + Live 8-Row Truth Table (side-by-side in wide stage!)
  const showp = G(d.fg);

  // Left box: Circuit Diagram (x: 245..695, y: 112..678 -> 450 x 566)
  const cir = G(showp);
  E('rect', { x: 245, y: 112, width: 450, height: 566, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, cir);
  T(cir, 470, 150, 'X = (A AND B) OR (NOT C)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cirSub = T(cir, 470, 180, 'Step 1: Label internal wires P & Q', { size: 19, weight: 700, anchor: 'middle', fill: '#A5F3FC', font: FB });

  // Wires for circuit (local coordinates inside stage: x ~ 280..665, y ~ 230..530)
  const wA = lgWire(cir, 'M296,264 L366,264', 4.5);
  const wB = lgWire(cir, 'M296,298 L366,298', 4.5);
  const wC = lgWire(cir, 'M296,424 L364,424', 4.5);
  const wP = lgWire(cir, 'M436,281 L498,281 L498,335 L536,335', 4.5);
  const wQ = lgWire(cir, 'M451,424 L498,424 L498,369 L536,369', 4.5);
  const wX = lgWire(cir, 'M604,352 L646,352', 4.5);

  const gAnd = lgGate(cir, 'AND', { s: 0.85 }); tr(gAnd, 408, 281);
  const gNot = lgGate(cir, 'NOT', { s: 0.85, glowBubble: true }); tr(gNot, 408, 424);
  const gOr  = lgGate(cir, 'OR',  { s: 0.85 }); tr(gOr,  572, 352);

  // Input & Output bit pills + labels
  T(cir, 266, 271, 'A', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cir, 266, 305, 'B', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cir, 266, 431, 'C', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const pA = lgBitPill(cir, 308, 264, 15);
  const pB = lgBitPill(cir, 308, 298, 15);
  const pC = lgBitPill(cir, 308, 424, 15);
  const pP = lgBitPill(cir, 476, 281, 15);
  const pQ = lgBitPill(cir, 476, 424, 15);
  const pX = lgBitPill(cir, 654, 352, 20);

  // Wire P & Wire Q chips
  const chP = chip(cir, 'Wire P', { size: 17, fill: 'rgba(86,214,155,0.2)', stroke: '#56D69B', sw: 2, color: '#A7F3D0' }); tr(chP, 470, 232);
  const chQ = chip(cir, 'Wire Q', { size: 17, fill: 'rgba(34,211,238,0.2)', stroke: '#22D3EE', sw: 2, color: '#A5F3FC' }); tr(chQ, 470, 470);
  T(cir, 654, 398, 'X', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Live trace box at bottom of Left Panel
  E('rect', { x: 268, y: 514, width: 404, height: 140, rx: 16, fill: '#070C18', stroke: '#334155', 'stroke-width': 2.5 }, cir);
  const traceL1 = T(cir, 470, 556, 'P = A AND B   |   Q = NOT C', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const traceL2 = T(cir, 470, 594, 'X = P OR Q', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const traceL3 = T(cir, 470, 632, 'Sweep one column vertically!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right box: Live 8-Row Truth Table (x: 715..1165, y: 112..678 -> 450 x 566)
  const tab = G(showp);
  E('rect', { x: 715, y: 112, width: 450, height: 566, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, tab);
  T(tab, 940, 150, '8-ROW TRUTH TABLE (P, Q → X)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const TCOLS = [756, 808, 860, 932, 1012, 1106];
  E('rect', { x: 732, y: 168, width: 416, height: 42, rx: 10, fill: 'rgba(86,214,155,0.16)' }, tab);
  ['A', 'B', 'C', 'P', 'Q', 'X'].forEach((h, i) => {
    const col = i === 3 ? '#56D69B' : (i === 4 ? '#22D3EE' : (i === 5 ? '#FFE45C' : '#FFFFFF'));
    T(tab, TCOLS[i], 196, h, { size: 22, weight: 800, anchor: 'middle', fill: col });
  });
  const TDATA = [
    [0, 0, 0, 0, 1, 1],
    [0, 0, 1, 0, 0, 0],
    [0, 1, 0, 0, 1, 1],
    [0, 1, 1, 0, 0, 0],
    [1, 0, 0, 0, 1, 1],
    [1, 0, 1, 0, 0, 0],
    [1, 1, 0, 1, 1, 1],
    [1, 1, 1, 1, 0, 1],
  ];
  const tRows = TDATA.map((row, r) => {
    const yy = 246 + r * 49;
    const bg = E('rect', { x: 732, y: yy - 24, width: 416, height: 42, rx: 8, fill: r % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.015)' }, tab);
    for (let c = 0; c < 3; c++) T(tab, TCOLS[c], yy + 4, String(row[c]), { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    const tP = T(tab, TCOLS[3], yy + 4, String(row[3]), { size: 24, weight: 800, anchor: 'middle', fill: row[3] ? '#56D69B' : '#64748B' });
    const tQ = T(tab, TCOLS[4], yy + 4, String(row[4]), { size: 24, weight: 800, anchor: 'middle', fill: row[4] ? '#22D3EE' : '#64748B' });
    const tX = T(tab, TCOLS[5], yy + 4, String(row[5]), { size: 25, weight: 800, anchor: 'middle', fill: row[5] ? '#FFE45C' : '#64748B' });
    return { bg, tP, tQ, tX, row };
  });
  const tabFoot = T(tab, 940, 656, 'X = 1, 0, 1, 0, 1, 0, 1, 1  (4/4 MARKS!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 4: Solder-Dot Branching Wire Showcase (P = A NAND B, Q = B NOR C, X = P XOR Q)
  const sold = G(d.fg);
  E('rect', { x: -365, y: -220, width: 730, height: 440, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.violet, 'stroke-width': 4 }, sold);
  T(sold, 0, -176, 'BRANCHING WIRES (SOLDER DOTS): SHARED WIRE B', { size: 23, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Circuit inside solder box
  E('line', { x1: -285, y1: -96, x2: -145, y2: -96, stroke: '#A78BFA', 'stroke-width': 4 }, sold);
  E('path', { d: 'M-285,-12 L-190,-12 L-190,-64 L-145,-64 M-190,-12 L-190,42 L-138,42', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5 }, sold);
  E('line', { x1: -285, y1: 74, x2: -138, y2: 74, stroke: '#F06A8A', 'stroke-width': 4 }, sold);
  const dotHalo = E('circle', { cx: -190, cy: -12, r: 22, fill: glow('#FFE45C') }, sold);
  E('circle', { cx: -190, cy: -12, r: 8, fill: '#FFE45C', stroke: '#0B1020', 'stroke-width': 2.5 }, sold);
  T(sold, -308, -89, 'A', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sold, -308, -4,  'B', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sold, -308, 82,  'C', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const sNand = lgGate(sold, 'NAND', { s: 0.85, glowBubble: true }); tr(sNand, -104, -80);
  const sNor  = lgGate(sold, 'NOR',  { s: 0.85, glowBubble: true }); tr(sNor,  -104, 58);
  E('path', { d: 'M-64,-80 L45,-80 L45,-28 L108,-28', fill: 'none', stroke: '#A78BFA', 'stroke-width': 4 }, sold);
  E('path', { d: 'M-58,58 L45,58 L45,6 L108,6', fill: 'none', stroke: '#F06A8A', 'stroke-width': 4 }, sold);
  const sXor  = lgGate(sold, 'XOR',  { s: 0.88 }); tr(sXor, 152, -11);
  E('line', { x1: 184, y1: -11, x2: 260, y2: -11, stroke: '#38BDF8', 'stroke-width': 4.5 }, sold);
  T(sold, 282, -3, 'X', { size: 28, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(sold, -2, -96, 'P = A NAND B', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(sold, -2, 82, 'Q = B NOR C', { size: 18, weight: 800, anchor: 'middle', fill: '#FBCFE8' });
  // Output summary bar
  E('rect', { x: -335, y: 108, width: 670, height: 92, rx: 14, fill: '#070C18', stroke: '#334155', 'stroke-width': 2.5 }, sold);
  T(sold, 0, 140, 'P: 1,1,1,1,1,1,0,0   |   Q: 1,0,0,0,1,0,0,0', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(sold, 0, 178, 'X = P XOR Q (000..111):  0, 1, 1, 1, 0, 1, 0, 0', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Panel 5: Working Backwards card
  const cBack = cs11Card(d.fg, '**WORKING BACKWARDS: X = (A AND B) NOR C**\nGiven **A = 1** and final output **X = 1**:\n• **NOR = 1** ONLY when **BOTH** inputs are **0**!\n• Therefore **C = 0** AND **(1 AND B) = 0** → **B = 0**!', { w: 705, size: 27, icon: 'tick', stroke: CS11.good, tab: 'ANCHOR FACT', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('marks') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('step1') - 0.05, { set: 'stage', cast: { trace: { x: 120, y: 475, s: 0.78, mood: 'happy' } } })
    .shot(at('colp') - 0.05, { set: 'stage', cast: { bit: { x: 120, y: 475, s: 0.78, mood: 'happy' } } })
    .shot(at('colq') - 0.05, { set: 'stage', cast: { gate: { x: 120, y: 475, s: 0.78, mood: 'smug' } } })
    .shot(at('colx') - 0.05, { set: 'stage', cast: { trace: { x: 120, y: 475, s: 0.78, mood: 'happy' } } })
    .shot(at('solder') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('back') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'smug' } } });

  d.pop(cMarks, at('marks') + 0.06, end('marks') + 0.2, 785, 385);
  d.pop(cBack, at('back') + 0.06, end('back') + 0.25, 785, 380);

  return t => {
    d.upd(t);

    // 1. Rhythm panel
    const showR = t >= at('limit') - 0.05 && t < at('marks') - 0.05;
    op(rhythm, showR ? 1 : 0);
    if (showR) {
      tr(rhythm, 775, 395);
      const hi = Math.floor(clamp((t - at('limit')) / Math.max(0.1, end('limit') - at('limit'))) * 8);
      rRows.forEach((r, i) => {
        r.bg.setAttribute('stroke', i === Math.min(7, hi) ? '#22D3EE' : 'none');
        r.bg.setAttribute('stroke-width', 2);
      });
    }

    // 2. Showpiece: Circuit + 8-Row Truth Table (step1, colp, colq, colx)
    const showSP = t >= at('step1') - 0.05 && t < at('solder') - 0.05;
    op(showp, showSP ? 1 : 0);
    if (showSP) {
      let rowIdx = 6; // default showcase row 110
      let pVis = 0, qVis = 0, xVis = 0;
      if (t < at('colp')) {
        setText(cirSub, 'Step 1: Label wires P = A AND B, Q = NOT C');
        setText(traceL1, 'P = A AND B   |   Q = NOT C');
        setText(traceL2, 'X = P OR Q');
        setText(traceL3, 'Fill ONE column vertically from 000 to 111!');
        rowIdx = 6;
      } else if (t < at('colq')) {
        const p = clamp((t - at('colp')) / Math.max(0.1, end('colp') - at('colp')));
        pVis = Math.min(8, Math.floor(p * 9));
        rowIdx = Math.min(7, Math.floor(p * 8));
        setText(cirSub, 'Step 2: Sweep column P = A AND B vertically');
        setText(traceL1, `Row ${TDATA[rowIdx].slice(0, 3).join('')}: A=${TDATA[rowIdx][0]}, B=${TDATA[rowIdx][1]}`);
        setText(traceL2, `P = ${TDATA[rowIdx][0]} AND ${TDATA[rowIdx][1]} = ${TDATA[rowIdx][3]}`);
        setText(traceL3, 'P = 1 ONLY on rows 110 and 111!');
      } else if (t < at('colx')) {
        pVis = 8;
        const p = clamp((t - at('colq')) / Math.max(0.1, end('colq') - at('colq')));
        qVis = Math.min(8, Math.floor(p * 9));
        rowIdx = Math.min(7, Math.floor(p * 8));
        setText(cirSub, 'Step 3: Sweep column Q = NOT C vertically');
        setText(traceL1, `Row ${TDATA[rowIdx].slice(0, 3).join('')}: C = ${TDATA[rowIdx][2]}`);
        setText(traceL2, `Q = NOT ${TDATA[rowIdx][2]} = ${TDATA[rowIdx][4]}`);
        setText(traceL3, 'Flip every C bit: 1, 0, 1, 0, 1, 0, 1, 0!');
      } else {
        pVis = 8; qVis = 8;
        const p = clamp((t - at('colx')) / Math.max(0.1, end('colx') - at('colx')));
        xVis = Math.min(8, Math.floor(p * 9));
        rowIdx = Math.min(7, Math.floor(p * 8));
        setText(cirSub, 'Step 4: Combine X = P OR Q vertically!');
        setText(traceL1, `Row ${TDATA[rowIdx].slice(0, 3).join('')}: P=${TDATA[rowIdx][3]}, Q=${TDATA[rowIdx][4]}`);
        setText(traceL2, `X = ${TDATA[rowIdx][3]} OR ${TDATA[rowIdx][4]} = ${TDATA[rowIdx][5]}`);
        setText(traceL3, xVis >= 8 ? 'All 8 rows verified — 4/4 CIE marks!' : 'Any 1 into OR immediately outputs 1!');
      }
      const [va, vb, vc, vp, vq, vx] = TDATA[rowIdx];
      wA.set(va, '#56D69B'); wB.set(vb, '#56D69B'); wC.set(vc, '#22D3EE');
      wP.set(vp, '#56D69B'); wQ.set(vq, '#22D3EE'); wX.set(vx, '#FFE45C');
      pA.set(va, '#56D69B'); pB.set(vb, '#56D69B'); pC.set(vc, '#22D3EE');
      pP.set(vp, '#56D69B'); pQ.set(vq, '#22D3EE'); pX.set(vx, '#FFE45C');
      gNot.setGlow(0.55 + 0.45 * wave(t, 0.8));

      tRows.forEach((tr_, r) => {
        op(tr_.tP, r < pVis ? 1 : 0);
        op(tr_.tQ, r < qVis ? 1 : 0);
        op(tr_.tX, r < xVis ? 1 : 0);
        tr_.bg.setAttribute('stroke', r === rowIdx && pVis > 0 ? '#FFE45C' : 'none');
        tr_.bg.setAttribute('stroke-width', 2);
      });
      op(tabFoot, xVis >= 8 ? 1 : 0);
    }

    // 3. Solder-dot branching
    const showSold = t >= at('solder') - 0.05 && t < at('back') - 0.05;
    op(sold, showSold ? 1 : 0);
    if (showSold) {
      tr(sold, 775, 395);
      op(dotHalo, 0.45 + 0.55 * wave(t, 0.75));
    }
  };
});

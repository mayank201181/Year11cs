/* Scene 1: NOT, AND & OR gates.
   Showpiece: Series vs Parallel Switch Lab + Animated Core Gate Gallery (NOT with glowing bubble,
   flat-back AND, curved-back OR) + Live 4-Row X = (NOT A) AND B Truth-Table Builder. */
scene('basic', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('gate'); d.who('mr_teo'); d.who('bit'); d.who('trace');

  // Card 1: Definition & 2^n rows
  const cDef = cs11Card(d.fg, '**LOGIC GATE:** Combines binary inputs (**0 / 1**) into **1** output.\n**TRUTH TABLE:** Lists all **2ⁿ** input combinations in binary order:\n• **1 input:** 2¹ = **2** rows (0, 1)\n• **2 inputs:** 2² = **4** rows (00, 01, 10, 11)\n• **3 inputs:** 2³ = **8** rows (000 to 111)', { w: 710, size: 26, stroke: CS11.accent, tab: 'DEFINITIONS', tabCol: '#0E7490', boldFill: '#FFE45C' });

  // Bespoke Visual 1: Series (AND) vs Parallel (OR) Switch Lab
  const swLab = G(d.fg);
  E('rect', { x: -365, y: -220, width: 730, height: 440, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, swLab);
  T(swLab, 0, -176, 'SWITCH DISCOVERY: SERIES (AND) VS PARALLEL (OR)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top lane: Series = AND
  E('rect', { x: -335, y: -152, width: 670, height: 156, rx: 16, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 2.5 }, swLab);
  T(swLab, -312, -120, 'SERIES = AND', { size: 22, weight: 800, fill: '#56D69B' });
  T(swLab, 312, -120, 'Lamp ON only if BOTH closed', { size: 20, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  const serW1 = lgWire(swLab, 'M-295,-58 L-160,-58 M-90,-58 L20,-58 M90,-58 L235,-58', 5);
  const serA = E('line', { x1: -160, y1: -58, x2: -92, y2: -86, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, swLab);
  const serB = E('line', { x1: 20, y1: -58, x2: 88, y2: -86, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, swLab);
  [-160, -90, 20, 90].forEach(x => E('circle', { cx: x, cy: -58, r: 5.5, fill: '#FFFFFF' }, swLab));
  T(swLab, -125, -24, 'Switch A', { size: 19, weight: 800, anchor: 'middle', fill: '#A5F3FC' });
  T(swLab, 55, -24, 'Switch B', { size: 19, weight: 800, anchor: 'middle', fill: '#A5F3FC' });
  const lampSerHalo = E('circle', { cx: 268, cy: -58, r: 44, fill: glow('#FFE45C') }, swLab);
  const lampSer = E('circle', { cx: 268, cy: -58, r: 24, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 3.5 }, swLab);
  const lampSerT = T(swLab, 268, -50, '0', { size: 24, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  // Bottom lane: Parallel = OR
  E('rect', { x: -335, y: 24, width: 670, height: 174, rx: 16, fill: '#0F172A', stroke: '#F5B731', 'stroke-width': 2.5 }, swLab);
  T(swLab, -312, 56, 'PARALLEL = INCLUSIVE OR', { size: 22, weight: 800, fill: '#F5B731' });
  T(swLab, 312, 56, 'A, B, or BOTH light lamp X!', { size: 20, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  const parTop = lgWire(swLab, 'M-295,126 L-190,126 L-190,94 L-90,94 M-10,94 L110,94 L110,126 L235,126', 4.5);
  const parBot = lgWire(swLab, 'M-190,126 L-190,162 L-90,162 M-10,162 L110,162 L110,126', 4.5);
  const parA = E('line', { x1: -90, y1: 94, x2: -14, y2: 72, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, swLab);
  const parB = E('line', { x1: -90, y1: 162, x2: -14, y2: 140, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, swLab);
  [[-90, 94], [-10, 94], [-90, 162], [-10, 162]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 5, fill: '#FFFFFF' }, swLab));
  T(swLab, -140, 84, 'A', { size: 20, weight: 800, anchor: 'middle', fill: '#A5F3FC' });
  T(swLab, -140, 152, 'B', { size: 20, weight: 800, anchor: 'middle', fill: '#A5F3FC' });
  const lampParHalo = E('circle', { cx: 268, cy: 126, r: 44, fill: glow('#FFE45C') }, swLab);
  const lampPar = E('circle', { cx: 268, cy: 126, r: 24, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 3.5 }, swLab);
  const lampParT = T(swLab, 268, 134, '0', { size: 24, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const swState = chip(swLab, 'A = 1, B = 0', { w: 162, size: 19, fill: '#1E293B', stroke: CS11.accent, sw: 2.5, color: '#FFFFFF' });
  tr(swState, -248, 168);

  // SHOWPIECE: Animated Core Gate Gallery (NOT, AND, OR)
  const gallery = G(d.fg);
  E('rect', { x: -372, y: -232, width: 744, height: 464, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, gallery);
  const galTitle = T(gallery, 0, -188, 'CIE 0478 CORE LOGIC GATES: NOT, AND & OR', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const GSPECS = [
    { k: 'NOT', cx: -238, sub: '1 INPUT ONLY', expr: 'X = NOT A', rule: 'Flips 0 → 1, 1 → 0', col: 'Col: 1, 0', shape: 'Triangle + Bubble' },
    { k: 'AND', cx: 0,    sub: 'FLAT D-BACK',  expr: 'X = A AND B', rule: '1 ONLY if both 1', col: 'Col: 0, 0, 0, 1', shape: 'Flat spine (anD)' },
    { k: 'OR',  cx: 238,  sub: 'CURVED BACK',  expr: 'X = A OR B',  rule: '1 if ≥ 1 input is 1', col: 'Col: 0, 1, 1, 1', shape: 'Crescent mOon' },
  ];
  const gCards = GSPECS.map(sp => {
    const cg = G(gallery); tr(cg, sp.cx, 12);
    const box = E('rect', { x: -110, y: -174, width: 220, height: 348, rx: 18, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3.5 }, cg);
    T(cg, 0, -142, sp.k, { size: 27, weight: 800, anchor: 'middle', fill: LG_COL[sp.k].stroke });
    T(cg, 0, -114, sp.sub, { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8' });
    // wires
    let wA, wB = null, wOut;
    if (sp.k === 'NOT') {
      wA = lgWire(cg, 'M-92,-38 L-42,-38', 4);
      wOut = lgWire(cg, 'M38,-38 L88,-38', 4);
    } else if (sp.k === 'AND') {
      wA = lgWire(cg, 'M-92,-53 L-40,-53', 4);
      wB = lgWire(cg, 'M-92,-23 L-40,-23', 4);
      wOut = lgWire(cg, 'M24,-38 L88,-38', 4);
    } else {
      wA = lgWire(cg, 'M-92,-53 L-33,-53', 4);
      wB = lgWire(cg, 'M-92,-23 L-33,-23', 4);
      wOut = lgWire(cg, 'M29,-38 L88,-38', 4);
    }
    const sym = lgGate(cg, sp.k, { s: 0.9, glowBubble: sp.k === 'NOT' }); tr(sym, 0, -38);
    const bA = lgBitPill(cg, -84, sp.k === 'NOT' ? -38 : -53, 14);
    const bB = sp.k === 'NOT' ? null : lgBitPill(cg, -84, -23, 14);
    const bX = lgBitPill(cg, 82, -38, 15);
    T(cg, 0, 34, sp.expr, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 68, sp.rule, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('rect', { x: -94, y: 88, width: 188, height: 36, rx: 10, fill: 'rgba(255,255,255,0.06)' }, cg);
    T(cg, 0, 112, sp.col, { size: 19, weight: 800, anchor: 'middle', fill: LG_COL[sp.k].text });
    T(cg, 0, 152, sp.shape, { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    return { cg, box, sym, wA, wB, wOut, bA, bB, bX, k: sp.k };
  });
  const galFoot = T(gallery, 0, 208, '', { size: 18.5, weight: 700, anchor: 'middle', fill: '#A5F3FC', font: FB });

  // Short-circuit card
  const cShort = cs11Card(d.fg, '**SHORT-CIRCUIT SCAN:**\n• Any **0** into **AND** → instantly **0**!\n• Any **1** into **OR** → instantly **1**!\n**Mystery Basic Gate:** outputs **1** on **(0, 1)** → MUST be **OR** → **(1, 1)** also gives **1**!', { w: 695, size: 27, stroke: CS11.accent, tab: 'SPEED HACK', tabCol: '#0E7490', boldFill: '#FFE45C' });

  // Live 4-Row Worked Table: X = (NOT A) AND B
  const tbl = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, tbl);
  T(tbl, 0, -166, 'WORKED EXAMPLE: X = (NOT A) AND B', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const COLS_X = [-260, -145, 25, 225];
  const HEADS = ['A', 'B', 'P = NOT A', 'X = P AND B'];
  E('rect', { x: -325, y: -136, width: 650, height: 48, rx: 10, fill: 'rgba(86,214,155,0.16)' }, tbl);
  HEADS.forEach((h, i) => T(tbl, COLS_X[i], -104, h, { size: 22, weight: 800, anchor: 'middle', fill: i >= 2 ? '#FFE45C' : '#FFFFFF' }));
  const ROWS_W = [
    [0, 0, 1, 0],
    [0, 1, 1, 1],
    [1, 0, 0, 0],
    [1, 1, 0, 0],
  ];
  const tblCells = ROWS_W.map((row, r) => {
    const yy = -52 + r * 58;
    const bg = E('rect', { x: -325, y: yy - 28, width: 650, height: 48, rx: 10, fill: r === 1 ? 'rgba(86,214,155,0.14)' : 'rgba(255,255,255,0.03)' }, tbl);
    T(tbl, COLS_X[0], yy + 4, String(row[0]), { size: 26, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    T(tbl, COLS_X[1], yy + 4, String(row[1]), { size: 26, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    const pTxt = T(tbl, COLS_X[2], yy + 4, String(row[2]), { size: 28, weight: 800, anchor: 'middle', fill: '#22D3EE' });
    const xTxt = T(tbl, COLS_X[3], yy + 4, String(row[3]), { size: 28, weight: 800, anchor: 'middle', fill: row[3] ? '#56D69B' : '#94A3B8' });
    return { bg, pTxt, xTxt, row };
  });
  const tblFoot = T(tbl, 0, 184, 'Output column (00 to 11): 0, 1, 0, 0  (X = 1 ONLY when A = 0, B = 1)', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Syntax compare card
  const cSyn = cs11Compare(d.fg,
    { title: 'NEVER WRITE ✗', body: 'Algebraic symbols:\n**X = A.B + C\'**\nLowercase Python:\n**x = a and not b**', col: CS11.bad },
    { title: 'CIE 0478 SYNTAX ✓', body: 'Uppercase keywords:\n**X = (NOT A) AND B**\nAlways write **NOT**, **AND**, **OR** in CAPITALS!', col: CS11.good },
    { w: 720 }
  );

  d.shot(0, { set: 'room', cast: { gate: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('switch') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('notg') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('short') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('work') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('syntax') - 0.05, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 775, 375);
  d.pop(cShort, at('short') + 0.06, end('short') + 0.2, 785, 375);
  d.pop(cSyn, at('syntax') + 0.06, end('syntax') + 0.25, 775, 380);

  return t => {
    d.upd(t);

    // 1. Switch Discovery Lab
    const showSw = t >= at('switch') - 0.05 && t < at('notg') - 0.05;
    op(swLab, showSw ? 1 : 0);
    if (showSw) {
      tr(swLab, 775, 395);
      const p = clamp((t - at('switch')) / Math.max(0.1, end('switch') - at('switch')));
      // cycle (1,0) -> (1,1)
      const aC = 1, bC = p > 0.48 ? 1 : 0;
      const serOn = aC && bC, parOn = aC || bC;
      attr(serA, 'y2', aC ? -58 : -86); attr(serB, 'y2', bC ? -58 : -86);
      attr(parA, 'y2', aC ? 94 : 72);   attr(parB, 'y2', bC ? 162 : 140);
      serW1.set(serOn, '#56D69B');
      parTop.set(aC || parOn, '#F5B731');
      parBot.set(bC, '#F5B731');
      op(lampSerHalo, serOn ? 0.95 : 0);
      lampSer.setAttribute('fill', serOn ? '#FFE45C' : '#1E293B');
      setText(lampSerT, serOn ? '1' : '0'); lampSerT.setAttribute('fill', serOn ? '#0B1020' : '#94A3B8');
      op(lampParHalo, parOn ? 0.95 : 0);
      lampPar.setAttribute('fill', parOn ? '#FFE45C' : '#1E293B');
      setText(lampParT, parOn ? '1' : '0'); lampParT.setAttribute('fill', parOn ? '#0B1020' : '#94A3B8');
      setText(swState.label, `A = ${aC}, B = ${bC}`);
    }

    // 2. Core Gate Gallery (notg, andg, org)
    const showGal = t >= at('notg') - 0.05 && t < at('short') - 0.05;
    op(gallery, showGal ? 1 : 0);
    if (showGal) {
      tr(gallery, 780, 395);
      const activeIdx = t < at('andg') ? 0 : (t < at('org') ? 1 : 2);
      const PAIRS = [[0, 0], [0, 1], [1, 0], [1, 1]];
      const step = Math.floor(t * 0.9) % 4;
      const [va, vb] = PAIRS[step];
      gCards.forEach((c, idx) => {
        const hi = idx === activeIdx;
        op(c.cg, hi ? 1 : 0.45);
        c.box.setAttribute('stroke', hi ? LG_COL[c.k].stroke : '#334155');
        c.box.setAttribute('stroke-width', hi ? 4.5 : 2.5);
        if (c.k === 'NOT') {
          const inV = step % 2, outV = 1 - inV;
          c.wA.set(inV, '#22D3EE'); c.wOut.set(outV, '#22D3EE');
          c.bA.set(inV, '#22D3EE'); c.bX.set(outV, '#22D3EE');
          c.sym.setGlow(hi ? 0.55 + 0.45 * wave(t, 0.9) : 0.25);
        } else if (c.k === 'AND') {
          const outV = va & vb;
          c.wA.set(va, '#56D69B'); c.wB.set(vb, '#56D69B'); c.wOut.set(outV, '#56D69B');
          c.bA.set(va, '#56D69B'); c.bB.set(vb, '#56D69B'); c.bX.set(outV, '#56D69B');
        } else {
          const outV = va | vb;
          c.wA.set(va, '#F5B731'); c.wB.set(vb, '#F5B731'); c.wOut.set(outV, '#F5B731');
          c.bA.set(va, '#F5B731'); c.bB.set(vb, '#F5B731'); c.bX.set(outV, '#F5B731');
        }
      });
      setText(galFoot, activeIdx === 0
        ? 'Never drop the bubble — a plain triangle is a buffer, NOT an inverter!'
        : activeIdx === 1
          ? 'Flat vertical back = D in anD  ·  Outputs 1 ONLY on row (1, 1)!'
          : 'Curved crescent back = mOon  ·  Inclusive OR means 1 OR 1 = 1!');
    }

    // 3. Worked Table: X = (NOT A) AND B
    const showTbl = t >= at('work') - 0.05 && t < at('syntax') - 0.05;
    op(tbl, showTbl ? 1 : 0);
    if (showTbl) {
      tr(tbl, 775, 395);
      const p = clamp((t - at('work')) / Math.max(0.1, end('work') - at('work')));
      const pShow = Math.floor(clamp(p / 0.45) * 4.5);
      const xShow = Math.floor(clamp((p - 0.45) / 0.45) * 4.5);
      tblCells.forEach((c, r) => {
        op(c.pTxt, r < pShow ? 1 : 0);
        op(c.xTxt, r < xShow ? 1 : 0);
        c.bg.setAttribute('stroke', r === 1 && xShow >= 2 ? '#56D69B' : 'none');
        c.bg.setAttribute('stroke-width', 2.5);
      });
      op(tblFoot, p > 0.72 ? 1 : 0);
    }
  };
});

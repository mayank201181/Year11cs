/* Scene 2: NAND, NOR & XOR gates.
   Showpieces: Two-Way Staircase Light -> Derived Gate Gallery (XOR, NAND, NOR with glowing inversion bubbles)
   -> Animated 2-Input OR vs XOR Showdown on (1, 1) -> De Morgan Trap -> Universal NAND Builder. */
scene('derived', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('priya'); d.who('gate'); d.who('trace'); d.who('bit');

  // Visual 1: Two-Way Staircase Light (XOR discovery)
  const stair = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.sky, 'stroke-width': 4 }, stair);
  T(stair, 0, -166, 'TWO-WAY STAIRCASE LIGHT  =  XOR!', { size: 25, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Stylized stairs
  E('path', { d: 'M-250,105 L-170,105 L-170,55 L-90,55 L-90,5 L-10,5 L-10,-45 L70,-45 L70,-95 L165,-95', fill: 'none', stroke: '#475569', 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, stair);
  const stBulbHalo = E('circle', { cx: -35, cy: -102, r: 52, fill: glow('#FFE45C') }, stair);
  const stBulb = E('circle', { cx: -35, cy: -102, r: 26, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 4 }, stair);
  const stBulbT = T(stair, -35, -93, '0', { size: 28, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const swBot = chip(stair, 'Bottom A: 0', { size: 21, fill: '#0F172A', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' }); tr(swBot, -225, 145);
  const swTop = chip(stair, 'Top B: 0', { size: 21, fill: '#0F172A', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' }); tr(swTop, 175, -126);
  const stMsg = T(stair, 165, 58, 'Flip BOTH → OFF!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stSub = T(stair, 165, 96, '1 XOR 1 = 0', { size: 26, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const stStrip = T(stair, 0, 185, '0,0 → OFF  |  0,1 → ON  |  1,0 → ON  |  1,1 → BACK OFF!', { size: 21, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // SHOWPIECE 1: Derived Gate Gallery (XOR, NAND, NOR)
  const dGal = G(d.fg);
  E('rect', { x: -372, y: -232, width: 744, height: 464, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.violet, 'stroke-width': 4 }, dGal);
  T(dGal, 0, -188, 'DERIVED & EXCLUSIVE GATES: XOR, NAND & NOR', { size: 24, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  const DSPECS = [
    { k: 'XOR',  cx: -238, sub: 'DOUBLE CURVE · NO BUBBLE', expr: 'X = A XOR B', rule: '1 when A ≠ B', col: 'Col: 0, 1, 1, 0', hook: 'eXactly one' },
    { k: 'NAND', cx: 0,    sub: 'D-SHAPE + BUBBLE',         expr: 'NOT (A AND B)', rule: '0 ONLY on 1, 1', col: 'Col: 1, 1, 1, 0', hook: '0 NAND 0 = 1' },
    { k: 'NOR',  cx: 238,  sub: 'CURVED + BUBBLE',          expr: 'NOT (A OR B)',  rule: '1 ONLY on 0, 0', col: 'Col: 1, 0, 0, 0', hook: 'Neither one' },
  ];
  const dCards = DSPECS.map(sp => {
    const cg = G(dGal); tr(cg, sp.cx, 12);
    const box = E('rect', { x: -110, y: -174, width: 220, height: 348, rx: 18, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3.5 }, cg);
    T(cg, 0, -142, sp.k, { size: 27, weight: 800, anchor: 'middle', fill: LG_COL[sp.k].stroke });
    T(cg, 0, -114, sp.sub, { size: 13.5, weight: 800, anchor: 'middle', fill: '#94A3B8' });
    const wAx = sp.k === 'XOR' ? -41 : (sp.k === 'NAND' ? -40 : -33);
    const wOutX = sp.k === 'XOR' ? 32 : (sp.k === 'NAND' ? 40 : 45);
    const wA = lgWire(cg, `M-94,-53 L${wAx},-53`, 4);
    const wB = lgWire(cg, `M-94,-23 L${wAx},-23`, 4);
    const wOut = lgWire(cg, `M${wOutX},-38 L92,-38`, 4);
    const sym = lgGate(cg, sp.k, { s: 0.88, glowBubble: sp.k !== 'XOR' }); tr(sym, sp.k === 'NOR' ? -4 : 0, -38);
    const bA = lgBitPill(cg, -84, -53, 14);
    const bB = lgBitPill(cg, -84, -23, 14);
    const bX = lgBitPill(cg, 82, -38, 15);
    T(cg, 0, 34, sp.expr, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 68, sp.rule, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('rect', { x: -94, y: 88, width: 188, height: 36, rx: 10, fill: 'rgba(255,255,255,0.06)' }, cg);
    T(cg, 0, 112, sp.col, { size: 19, weight: 800, anchor: 'middle', fill: LG_COL[sp.k].text });
    T(cg, 0, 152, sp.hook, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return { cg, box, sym, wA, wB, wOut, bA, bB, bX, k: sp.k };
  });
  const dGalFoot = T(dGal, 0, 208, '', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // SHOWPIECE 2: Animated 2-Input OR vs XOR Showdown on (1, 1)
  const duel = G(d.fg);
  E('rect', { x: -372, y: -232, width: 744, height: 464, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, duel);
  T(duel, 0, -188, 'OR  VS  XOR  SHOWDOWN — WATCH ROW (1, 1)!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const duelInputChip = chip(duel, 'INPUTS: A = 1, B = 1  ·  CLASH!', { w: 410, size: 21, fill: '#1E293B', stroke: CS11.accent, sw: 3, color: '#FFFFFF' });
  tr(duelInputChip, 0, -138);

  // Left half: OR
  const dOrBox = E('rect', { x: -342, y: -96, width: 325, height: 222, rx: 18, fill: '#0F172A', stroke: '#F5B731', 'stroke-width': 3.5 }, duel);
  T(duel, -180, -60, 'INCLUSIVE OR', { size: 23, weight: 800, anchor: 'middle', fill: '#F5B731' });
  const doWA = lgWire(duel, 'M-305,-15 L-220,-15', 5);
  const doWB = lgWire(duel, 'M-305,21 L-220,21', 5);
  const doWX = lgWire(duel, 'M-142,3 L-58,3', 5);
  const doSym = lgGate(duel, 'OR', { s: 1.08 }); tr(doSym, -180, 3);
  const doBA = lgBitPill(duel, -305, -15, 17);
  const doBB = lgBitPill(duel, -305, 21, 17);
  const doBX = lgBitPill(duel, -58, 3, 22);
  const doLab = T(duel, -180, 96, '1 OR 1 = 1  (INCLUSIVE ✓)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right half: XOR
  const dXorBox = E('rect', { x: 17, y: -96, width: 325, height: 222, rx: 18, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3.5 }, duel);
  T(duel, 180, -60, 'EXCLUSIVE XOR', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const dxWA = lgWire(duel, 'M55,-15 L130,-15', 5);
  const dxWB = lgWire(duel, 'M55,21 L130,21', 5);
  const dxWX = lgWire(duel, 'M218,3 L302,3', 5);
  const dxSym = lgGate(duel, 'XOR', { s: 1.08 }); tr(dxSym, 180, 3);
  const dxBA = lgBitPill(duel, 55, -15, 17);
  const dxBB = lgBitPill(duel, 55, 21, 17);
  const dxBX = lgBitPill(duel, 302, 3, 22);
  const dxLab = T(duel, 180, 96, '1 XOR 1 = 0  (DIFFER ONLY!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // CPU ALU & Encryption footer inside showdown
  E('rect', { x: -342, y: 144, width: 684, height: 68, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, duel);
  T(duel, 0, 172, 'CPU ALU Adder: A XOR B = Sum bit  ·  A AND B = Carry bit', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(duel, 0, 200, 'Encryption & RAID-5: (A XOR K) XOR K = A  (reversible inverter!)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // De Morgan compare card
  const cDeM = cs11Compare(d.fg,
    { title: 'NOT (A AND B) = NAND', body: 'Compute **AND** first, flip second:\nCol: **1, 1, 1, 0**\nEquals **(NOT A) OR (NOT B)**', col: CS11.violet },
    { title: '(NOT A) AND (NOT B) = NOR!', body: 'Flipping inputs BEFORE AND gives:\nCol: **1, 0, 0, 0**\nThat is **A NOR B** (neither A nor B)!', col: CS11.bad },
    { w: 720 }
  );

  // Worked table: X = (A XOR B) AND A
  const xTbl = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.sky, 'stroke-width': 4 }, xTbl);
  T(xTbl, 0, -162, 'WORKED CHECK: X = (A XOR B) AND A', { size: 25, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const XCX = [-260, -145, 25, 225];
  E('rect', { x: -325, y: -132, width: 650, height: 48, rx: 10, fill: 'rgba(56,189,248,0.16)' }, xTbl);
  ['A', 'B', 'P = A XOR B', 'X = P AND A'].forEach((h, i) => T(xTbl, XCX[i], -100, h, { size: 22, weight: 800, anchor: 'middle', fill: i >= 2 ? '#FFE45C' : '#FFFFFF' }));
  const XROWS = [[0, 0, 0, 0], [0, 1, 1, 0], [1, 0, 1, 1], [1, 1, 0, 0]];
  const xCells = XROWS.map((row, r) => {
    const yy = -48 + r * 58;
    const bg = E('rect', { x: -325, y: yy - 28, width: 650, height: 48, rx: 10, fill: r === 2 ? 'rgba(86,214,155,0.14)' : 'rgba(255,255,255,0.03)' }, xTbl);
    T(xTbl, XCX[0], yy + 4, String(row[0]), { size: 26, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    T(xTbl, XCX[1], yy + 4, String(row[1]), { size: 26, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    const pT = T(xTbl, XCX[2], yy + 4, String(row[2]), { size: 28, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    const xT = T(xTbl, XCX[3], yy + 4, String(row[3]), { size: 28, weight: 800, anchor: 'middle', fill: row[3] ? '#56D69B' : '#94A3B8' });
    return { bg, pT, xT };
  });
  const xFoot = T(xTbl, 0, 180, 'Output column: 0, 0, 1, 0  (X = 1 ONLY on row 10!)', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Universal NAND Builder panel
  const univBox = G(d.fg);
  E('rect', { x: -365, y: -215, width: 730, height: 430, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.violet, 'stroke-width': 4 }, univBox);
  T(univBox, 0, -172, 'UNIVERSAL GATES: BUILDING NOT & AND FROM NAND', { size: 23, weight: 800, anchor: 'middle', fill: '#DDD6FE' });

  // Top lane: A NAND A = NOT A
  E('rect', { x: -335, y: -146, width: 670, height: 128, rx: 16, fill: '#0F172A', stroke: '#A78BFA', 'stroke-width': 2.5 }, univBox);
  T(univBox, -310, -114, '1. INSTANT NOT GATE:', { size: 20, weight: 800, fill: '#FFE45C' });
  T(univBox, 312, -114, 'A NAND A = NOT A', { size: 21, weight: 800, anchor: 'end', fill: '#22D3EE' });
  E('path', { d: 'M-240,-66 L-155,-66 L-155,-83 L-90,-83 M-155,-66 L-155,-49 L-90,-49', fill: 'none', stroke: '#A78BFA', 'stroke-width': 4 }, univBox);
  E('circle', { cx: -155, cy: -66, r: 6, fill: '#FFE45C' }, univBox);
  T(univBox, -264, -58, 'A', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const uG1 = lgGate(univBox, 'NAND', { s: 0.84, glowBubble: true }); tr(uG1, -52, -66);
  E('line', { x1: -14, y1: -66, x2: 115, y2: -66, stroke: '#22D3EE', 'stroke-width': 4 }, univBox);
  T(univBox, 130, -58, 'NOT A', { size: 23, weight: 800, fill: '#22D3EE' });

  // Bottom lane: (A NAND B) NAND (A NAND B) = A AND B
  E('rect', { x: -335, y: 2, width: 670, height: 146, rx: 16, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 2.5 }, univBox);
  T(univBox, -310, 34, '2. AND GATE:', { size: 19, weight: 800, fill: '#FFE45C' });
  T(univBox, 312, 34, '(A NAND B) NAND (A NAND B) = A AND B', { size: 18, weight: 800, anchor: 'end', fill: '#56D69B' });
  E('line', { x1: -265, y1: 72, x2: -195, y2: 72, stroke: '#A78BFA', 'stroke-width': 4 }, univBox);
  E('line', { x1: -265, y1: 104, x2: -195, y2: 104, stroke: '#A78BFA', 'stroke-width': 4 }, univBox);
  T(univBox, -285, 79, 'A', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(univBox, -285, 111, 'B', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const uG2 = lgGate(univBox, 'NAND', { s: 0.82, glowBubble: true }); tr(uG2, -160, 88);
  E('path', { d: 'M-123,88 L-40,88 L-40,72 L20,72 M-40,88 L-40,104 L20,104', fill: 'none', stroke: '#A78BFA', 'stroke-width': 4 }, univBox);
  E('circle', { cx: -40, cy: 88, r: 6, fill: '#FFE45C' }, univBox);
  const uG3 = lgGate(univBox, 'NAND', { s: 0.82, glowBubble: true }); tr(uG3, 56, 88);
  E('line', { x1: 93, y1: 88, x2: 185, y2: 88, stroke: '#56D69B', 'stroke-width': 4 }, univBox);
  T(univBox, 200, 96, 'A AND B', { size: 23, weight: 800, fill: '#56D69B' });

  T(univBox, 0, 188, 'Powers NAND Flash SSDs & USB drives — every gate from NAND alone!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('xorg') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('showdown') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('nandg') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('demorgan') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('xorwork') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('univ') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } });

  d.pop(cDeM, at('demorgan') + 0.06, end('demorgan') + 0.2, 785, 380);
  d.shake(mid('showdown', 0.35), 7);

  return t => {
    d.upd(t);

    // 1. Staircase switch discovery
    const showSt = t >= at('stair') - 0.05 && t < at('xorg') - 0.05;
    op(stair, showSt ? 1 : 0);
    if (showSt) {
      tr(stair, 775, 395);
      const p = clamp((t - at('stair')) / Math.max(0.1, end('stair') - at('stair')));
      const st = p < 0.28 ? [0, 0] : (p < 0.56 ? [1, 0] : [1, 1]);
      const lit = st[0] ^ st[1];
      setText(swBot.label, `Bottom A: ${st[0]}`);
      setText(swTop.label, `Top B: ${st[1]}`);
      op(stBulbHalo, lit ? 0.95 : 0);
      stBulb.setAttribute('fill', lit ? '#FFE45C' : '#1E293B');
      setText(stBulbT, lit ? '1' : '0'); stBulbT.setAttribute('fill', lit ? '#0B1020' : '#94A3B8');
      op(stMsg, p > 0.56 ? 1 : 0); op(stSub, p > 0.56 ? 1 : 0);
    }

    // 2. Derived Gate Gallery (xorg, nandg, norg)
    const inXor = t >= at('xorg') - 0.05 && t < at('showdown') - 0.05;
    const inNandNor = t >= at('nandg') - 0.05 && t < at('demorgan') - 0.05;
    const showDGal = inXor || inNandNor;
    op(dGal, showDGal ? 1 : 0);
    if (showDGal) {
      tr(dGal, 780, 395);
      const activeIdx = inXor ? 0 : (t < at('norg') ? 1 : 2);
      const PAIRS = [[0, 0], [0, 1], [1, 0], [1, 1]];
      const [va, vb] = PAIRS[Math.floor(t * 0.9) % 4];
      dCards.forEach((c, idx) => {
        const hi = idx === activeIdx;
        op(c.cg, hi ? 1 : 0.45);
        c.box.setAttribute('stroke', hi ? LG_COL[c.k].stroke : '#334155');
        c.box.setAttribute('stroke-width', hi ? 4.5 : 2.5);
        const outV = c.k === 'XOR' ? (va ^ vb) : (c.k === 'NAND' ? (1 - (va & vb)) : (1 - (va | vb)));
        const col = LG_COL[c.k].stroke;
        c.wA.set(va, col); c.wB.set(vb, col); c.wOut.set(outV, col);
        c.bA.set(va, col); c.bB.set(vb, col); c.bX.set(outV, col);
        if (c.k !== 'XOR') c.sym.setGlow(hi ? 0.55 + 0.45 * wave(t, 0.85) : 0.25);
      });
      setText(dGalFoot, activeIdx === 0
        ? 'XOR has a DOUBLE curved back and NO output bubble (bubble = XNOR!)'
        : activeIdx === 1
          ? 'NAND = AND + bubble: compute AND (0001), flip to 1110  ·  0 NAND 0 = 1!'
          : 'NOR = OR + bubble: flip 0111 to 1000  ·  XOR = eXactly one, NOR = Neither one!');
    }

    // 3. OR vs XOR Showdown
    const showDuel = t >= at('showdown') - 0.05 && t < at('nandg') - 0.05;
    op(duel, showDuel ? 1 : 0);
    if (showDuel) {
      tr(duel, 780, 395);
      const p = clamp((t - at('showdown')) / Math.max(0.1, end('showdown') - at('showdown')));
      const [va, vb] = p < 0.22 ? [0, 1] : (p < 0.34 ? [1, 0] : [1, 1]);
      const orV = va | vb, xorV = va ^ vb, clash = va === 1 && vb === 1;
      setText(duelInputChip.label, `INPUTS: A = ${va}, B = ${vb}` + (clash ? '  ⚡ CLASH!' : '  (Match)'));
      duelInputChip.box.setAttribute('stroke', clash ? '#FFE45C' : CS11.accent);
      doWA.set(va, '#F5B731'); doWB.set(vb, '#F5B731'); doWX.set(orV, '#56D69B');
      doBA.set(va, '#F5B731'); doBB.set(vb, '#F5B731'); doBX.set(orV, '#56D69B');
      dxWA.set(va, '#38BDF8'); dxWB.set(vb, '#38BDF8'); dxWX.set(xorV, xorV ? '#56D69B' : '#FF6B6B');
      dxBA.set(va, '#38BDF8'); dxBB.set(vb, '#38BDF8'); dxBX.set(xorV, xorV ? '#56D69B' : '#FF6B6B');
      dOrBox.setAttribute('stroke', clash ? '#56D69B' : '#F5B731');
      dXorBox.setAttribute('stroke', clash ? '#FF6B6B' : '#38BDF8');
      setText(doLab, clash ? '1 OR 1 = 1  (INCLUSIVE ✓)' : `${va} OR ${vb} = ${orV}`);
      setText(dxLab, clash ? '1 XOR 1 = 0  (EXCLUSIVE!)' : `${va} XOR ${vb} = ${xorV}`);
      dxLab.setAttribute('fill', clash ? '#FF6B6B' : '#BAE6FD');
    }

    // 4. Worked table: X = (A XOR B) AND A
    const showXT = t >= at('xorwork') - 0.05 && t < at('univ') - 0.05;
    op(xTbl, showXT ? 1 : 0);
    if (showXT) {
      tr(xTbl, 775, 395);
      const p = clamp((t - at('xorwork')) / Math.max(0.1, end('xorwork') - at('xorwork')));
      const pShow = Math.floor(clamp(p / 0.45) * 4.5);
      const xShow = Math.floor(clamp((p - 0.45) / 0.45) * 4.5);
      xCells.forEach((c, r) => {
        op(c.pT, r < pShow ? 1 : 0);
        op(c.xT, r < xShow ? 1 : 0);
        c.bg.setAttribute('stroke', r === 2 && xShow >= 3 ? '#56D69B' : 'none');
        c.bg.setAttribute('stroke-width', 2.5);
      });
      op(xFoot, p > 0.72 ? 1 : 0);
    }

    // 5. Universal NAND Builder
    const showU = t >= at('univ') - 0.05;
    op(univBox, showU ? 1 : 0);
    if (showU) {
      tr(univBox, 775, 395);
      const gl = 0.55 + 0.45 * wave(t, 0.9);
      uG1.setGlow(gl); uG2.setGlow(gl); uG3.setGlow(gl);
    }
  };
});

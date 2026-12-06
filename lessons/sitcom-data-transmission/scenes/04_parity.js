/* Scene 4: Parity bits, 2D parity blocks, checksum & echo check.
   Showpieces: (1) Animated 8-Bit Parity Calculator (1011001 Even/Odd, 1101000 Odd, 2-bit blind spot);
   (2) Hero 4x8 Even Parity Block Crosshair pinpointing & auto-correcting (Byte 3, Bit 5). */
scene('parity', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('bit'); d.who('priya'); d.who('gate'); d.who('trace');

  const cNoise = cs11Card(d.fg, '**WHY TRANSMISSION BIT FLIPS HAPPEN:**\n• Electrical interference, **crosstalk**, power surges, or hardware faults flip **0 ↔ 1**.\n• Four CIE 0478 checks: **Parity Bit** · **2D Parity Block** · **Checksum** · **Echo Check**.', { w: 710, size: 27, stroke: CS11.accent, tab: 'TRANSMISSION ERRORS', tabCol: '#B91C1C', boldFill: '#FFE45C' });

  const cCheck = cs11Steps(d.fg, 'CHECKSUM: BLOCK TRANSMISSION CHECK', [
    ['1. COMPUTE', 'Sender computes a **summary** on a **byte block**'],
    ['2. SEND', 'Sender transmits **data block + checksum** together'],
    ['3. RECALC', 'Receiver recalculates with the **same algorithm**'],
    ['4. COMPARE', 'Match → **accepted ✓**  ·  Mismatch → **resend ✗**'],
  ], { w: 745, stroke: CS11.gold });

  const cEcho = cs11Compare(d.fg,
    { title: 'HOW ECHO CHECK WORKS', body: '• Receiver immediately sends an **exact copy back** to sender.\n• **Sender** compares returned copy with original & retransmits on mismatch.', col: CS11.accent },
    { title: '✗ TWO BIG CIE DRAWBACKS', body: '• **Doubles network traffic** (sent twice!)\n• **Cannot tell** if error happened **outward** (S→R) or on the **return echo** (R→S)!', col: CS11.bad },
    { w: 730 }
  );

  // SHOWPIECE 4A: Animated 8-Bit Parity Calculator + 2-Bit Blind Spot
  const pBox = G(d.fg);
  E('rect', { x: -375, y: -218, width: 750, height: 436, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, pBox);
  const pHead = T(pBox, 0, -172, 'SINGLE PARITY BIT CALCULATOR (MSB + 7 DATA BITS)', { size: 23, weight: 800, anchor: 'middle', fill: CS11.gold });
  const pSub = T(pBox, 0, -138, '', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const parTag = chip(pBox, 'PARITY (MSB)', { size: 17, fill: '#7C3AED', stroke: '#DDD6FE', sw: 2, color: '#FFFFFF' });
  tr(parTag, -280, -84);
  const dataTag = chip(pBox, '7 DATA BITS', { size: 17, fill: '#0E7490', stroke: '#A5F3FC', sw: 2, color: '#FFFFFF' });
  tr(dataTag, 40, -84);

  const pCells = Array.from({ length: 8 }, (_, i) => {
    const cx = -280 + i * 80;
    const cg = G(pBox); tr(cg, cx, 8);
    const box = E('rect', { x: -34, y: -56, width: 68, height: 112, rx: 12, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3 }, cg);
    const idx = T(cg, 0, -28, i === 0 ? 'P' : 'D' + (7 - i), { size: 17, weight: 800, anchor: 'middle', fill: i === 0 ? '#C4B5FD' : '#94A3B8' });
    const val = T(cg, 0, 26, '0', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { box, idx, val };
  });

  const pFootBg = E('rect', { x: -346, y: 92, width: 692, height: 100, rx: 16, fill: '#070D1C', stroke: CS11.accent, 'stroke-width': 2.5 }, pBox);
  const pFoot1 = T(pBox, 0, 134, '', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pFoot2 = T(pBox, 0, 172, '', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const setPByte = (bits, parityCol, badIdx) => {
    for (let i = 0; i < 8; i++) {
      const b = bits[i];
      const isBad = badIdx && badIdx.includes(i);
      setText(pCells[i].val, b);
      pCells[i].box.setAttribute('stroke', isBad ? '#EF4444' : (i === 0 ? parityCol : (b === '1' ? '#22D3EE' : '#334155')));
      pCells[i].box.setAttribute('fill', isBad ? 'rgba(239,68,68,0.28)' : (i === 0 ? 'rgba(139,92,246,0.22)' : (b === '1' ? 'rgba(34,211,238,0.16)' : '#0F172A')));
      pCells[i].val.setAttribute('fill', isBad ? '#FCA5A5' : (i === 0 ? '#FFE45C' : (b === '1' ? '#FFFFFF' : '#64748B')));
    }
  };

  // SHOWPIECE 4B: Hero 4x8 Even Parity Block Crosshair (exact SVG_PARITY_BLOCK bits!)
  const blkBox = G(d.fg);
  E('rect', { x: -380, y: -225, width: 760, height: 450, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, blkBox);
  const bHead = T(blkBox, 0, -180, '2D EVEN PARITY BLOCK: PINPOINTING THE FLIPPED BIT', { size: 23, weight: 800, anchor: 'middle', fill: CS11.gold });

  // Matrix panel left (-356..+136, y=-150..+188)
  E('rect', { x: -356, y: -152, width: 494, height: 346, rx: 16, fill: '#070D1C', stroke: '#334155', 'stroke-width': 2.5 }, blkBox);
  const colX = Array.from({ length: 8 }, (_, c) => -234 + c * 44);
  const rowY = [-86, -42, 2, 46, 102]; // Byte 1..4, Parity row
  const rowNames = ['Byte 1', 'Byte 2', 'Byte 3', 'Byte 4', 'Parity'];
  const GRID = [
    [1, 0, 1, 1, 0, 0, 1, 0],
    [0, 1, 1, 0, 0, 1, 1, 0],
    [1, 1, 0, 0, 1, 0, 0, 0], // Byte 3, Bit 5 (index 4) is corrupted 1!
    [0, 0, 1, 1, 0, 1, 1, 0],
    [0, 0, 1, 0, 0, 0, 1, 0], // Parity byte
  ];

  // Crosshair highlights (behind text)
  const rowBand = E('rect', { x: -346, y: -18, width: 474, height: 38, rx: 8, fill: 'rgba(239,68,68,0.24)', stroke: '#EF4444', 'stroke-width': 2 }, blkBox);
  const colBand = E('rect', { x: colX[4] - 20, y: -112, width: 40, height: 246, rx: 8, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2 }, blkBox);
  const hitBox = E('rect', { x: colX[4] - 20, y: -18, width: 40, height: 38, rx: 8, fill: 'rgba(239,68,68,0.45)', stroke: '#FFE45C', 'stroke-width': 3.5 }, blkBox);

  // Headers & divider
  T(blkBox, -310, -124, 'ROW', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  colX.forEach((cx, c) => T(blkBox, cx, -124, 'B' + (c + 1), { size: 16, weight: 800, anchor: 'middle', fill: c === 4 ? '#FCA5A5' : '#94A3B8' }));
  T(blkBox, 114, -124, '1s', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  E('line', { x1: -344, y1: 73, x2: 126, y2: 73, stroke: '#475569', 'stroke-width': 2 }, blkBox);

  // Populate grid text nodes
  const cellNodes = GRID.map((row, r) => {
    T(blkBox, -310, rowY[r] + 7, rowNames[r], { size: 17, weight: 800, anchor: 'middle', fill: r === 4 ? '#22D3EE' : (r === 2 ? '#FCA5A5' : '#E2E8F0') });
    return row.map((v, c) => T(blkBox, colX[c], rowY[r] + 8, String(v), { size: 22, weight: 800, anchor: 'middle', fill: r === 4 ? '#22D3EE' : '#F8FAFC' }));
  });
  const rowStats = ['✓4', '✓4', '✗3', '✓4', '✓2'].map((s, r) =>
    T(blkBox, 114, rowY[r] + 7, s, { size: 17, weight: 800, anchor: 'middle', fill: r === 2 ? '#FF6B6B' : '#56D69B' })
  );
  const colStats = ['✓', '✓', '✓', '✓', '✗1', '✓', '✓', '✓'].map((s, c) =>
    T(blkBox, colX[c], 148, s, { size: 17, weight: 800, anchor: 'middle', fill: c === 4 ? '#FF6B6B' : '#56D69B' })
  );
  T(blkBox, -110, 178, 'Tip: Always check if exam columns start at Bit 1 or Bit 0!', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right diagnostic panel (+150..+362, w=212)
  const diagBg = E('rect', { x: 150, y: -152, width: 212, height: 346, rx: 16, fill: '#0F172A', stroke: '#EF4444', 'stroke-width': 3 }, blkBox);
  const diagTitle = T(blkBox, 256, -116, 'FAULT ISOLATION', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const diagR1 = T(blkBox, 256, -68, 'Byte 3 has THREE 1s', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const diagR2 = T(blkBox, 256, -42, '(odd → fails even ✗)', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const diagC1 = T(blkBox, 256, 12, 'Bit 5 col has ONE 1', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const diagC2 = T(blkBox, 256, 38, '(odd → fails even ✗)', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const diagHit = T(blkBox, 256, 102, 'HIT: (Byte 3, Bit 5)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const diagFix = T(blkBox, 256, 146, 'Flip 1 → 0  FIXED ✓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pcalc') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('podd') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('blind') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'shock' } } })
    .shot(at('block1') - 0.05, { set: 'stage', cast: { trace: { x: 190, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('block2') - 0.05, { set: 'stage', cast: { trace: { x: 190, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('checksum') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('echo') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'annoyed' } } });

  d.shake(at('blind') + 0.45, 7);

  d.pop(cNoise, at('noise') + 0.08, end('noise') + 0.2, 775, 375);
  d.pop(cCheck, at('checksum') + 0.08, end('checksum') + 0.2, 778, 380);
  d.pop(cEcho, at('echo') + 0.08, end('echo') + 0.25, 785, 375);

  return t => {
    d.upd(t);
    const inP = t >= at('pcalc') - 0.05 && t < at('block1') - 0.05;
    op(pBox, inP ? 1 : 0);
    if (inP) {
      tr(pBox, 775, 385);
      if (t < at('podd')) {
        const oddPhase = t >= mid('pcalc', 0.62);
        setText(pHead, oddPhase ? 'ODD PARITY ON 1011001  (TOTAL 1s MUST BE ODD)' : 'EVEN PARITY ON 1011001  (TOTAL 1s MUST BE EVEN)');
        setText(pSub, 'Data bits 1011001 contain FOUR 1s (1 + 0 + 1 + 1 + 0 + 0 + 1 = 4)');
        setPByte(oddPhase ? '11011001' : '01011001', oddPhase ? '#F5B731' : '#56D69B', null);
        pFootBg.setAttribute('stroke', oddPhase ? '#F5B731' : '#56D69B');
        setText(pFoot1, oddPhase ? 'Odd Parity: need 5 ones → MSB = 1  →  11011001' : 'Even Parity: 4 is already even → MSB = 0  →  01011001');
        setText(pFoot2, 'Count ALL 8 bits including the MSB parity bit!');
        pFoot2.setAttribute('fill', '#56D69B');
      } else if (t < at('blind')) {
        setText(pHead, 'PRIYA\'S CHECK: ODD PARITY ON 1101000');
        setText(pSub, 'Data bits 1101000 already contain THREE 1s (3 is odd!)');
        setPByte('01101000', '#56D69B', null);
        pFootBg.setAttribute('stroke', '#56D69B');
        setText(pFoot1, 'Odd Parity bit = 0  →  01101000  (3 ones total ✓)');
        setText(pFoot2, 'Do NOT add another 1 when the count is already odd!');
        pFoot2.setAttribute('fill', '#56D69B');
      } else {
        const swapped = t >= mid('blind', 0.34);
        setText(pHead, 'FATAL BLIND SPOT: 2-BIT FLIP / TRANSPOSITION!');
        setText(pSub, 'If ANY even number of bits flip (2, 4, 6, 8), parity stays unchanged!');
        setPByte(swapped ? '01101001' : '01011001', '#EF4444', swapped ? [2, 3] : null);
        pFootBg.setAttribute('stroke', '#EF4444');
        setText(pFoot1, swapped ? '01011001 → 01101001: STILL 4 ONES → ERROR UNDETECTED!' : 'Watching 2 bits swap (01 → 10) inside an Even Parity byte...');
        setText(pFoot2, 'And even on 1 bit flip, single parity CANNOT locate which bit broke!');
        pFoot2.setAttribute('fill', '#FCA5A5');
      }
    }

    const inBlk = t >= at('block1') - 0.05 && t < at('checksum') - 0.05;
    op(blkBox, inBlk ? 1 : 0);
    if (inBlk) {
      tr(blkBox, 775, 385);
      const inB2 = t >= at('block2');
      const fixed = inB2 && t >= mid('block2', 0.55);
      op(rowBand, 1);
      op(colBand, inB2 ? 1 : 0);
      op(hitBox, inB2 ? 1 : 0);
      op(diagC1, inB2 ? 1 : 0); op(diagC2, inB2 ? 1 : 0);
      op(diagHit, inB2 ? 1 : 0);
      op(diagFix, fixed ? 1 : 0);
      setText(bHead, fixed ? 'INTERSECTION (BYTE 3, BIT 5) FLIPPED 1 → 0 · FIXED ✓' : (inB2 ? 'COLUMN SCAN: BIT 5 FAILS → CROSSHAIR LOCKED!' : 'ROW SCAN: BYTE 3 HAS THREE 1s (FAILS EVEN PARITY ✗)'));
      setText(cellNodes[2][4], fixed ? '0' : '1');
      cellNodes[2][4].setAttribute('fill', fixed ? '#56D69B' : '#FFE45C');
      setText(rowStats[2], fixed ? '✓2' : '✗3');
      rowStats[2].setAttribute('fill', fixed ? '#56D69B' : '#FF6B6B');
      setText(colStats[4], fixed ? '✓0' : '✗1');
      colStats[4].setAttribute('fill', fixed ? '#56D69B' : '#FF6B6B');
      hitBox.setAttribute('stroke', fixed ? '#56D69B' : '#FFE45C');
      hitBox.setAttribute('fill', fixed ? 'rgba(34,197,94,0.38)' : 'rgba(239,68,68,0.45)');
      diagBg.setAttribute('stroke', fixed ? '#56D69B' : '#EF4444');
      setText(diagTitle, fixed ? 'AUTO-CORRECTED ✓' : 'FAULT ISOLATION');
      diagTitle.setAttribute('fill', fixed ? '#56D69B' : '#FCA5A5');
    }
  };
});

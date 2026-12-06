/* Scene 3: 1D & 2D arrays & nested loops.
   Showpiece: Animated 2D Array Grid Marks[1:3, 1:4] with a live Nested-Loop Scanner Cursor,
   [Row, Col] = 88 crosshair (CIE Marks[2, 3] <-> Python marks[1][2]), live RowTotal ticker
   (308, 298, 337), and animated RowTotal <- 0 reset trap (606 bug vs 298 fix!). */
scene('arrays', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('bit'); d.who('trace'); d.who('mr_teo'); d.who('priya'); d.who('gate');

  // 1. 1D Array Strip
  const arr1d = G(d.fg);
  E('rect', { x: -365, y: -200, width: 730, height: 400, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.accent, 'stroke-width': 4 }, arr1d);
  T(arr1d, 0, -156, '1D ARRAY: DECLARE Scores : ARRAY[1:30] OF INTEGER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(arr1d, 0, -124, 'Fixed-length · Same data type · Single identifier · Accessed by integer index', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const SLOTS = [['1', '72'], ['2', '65'], ['3', '91'], ['4', '80'], ['...', '...'], ['30', '84']];
  const slotEls = SLOTS.map(([idx, val], i) => {
    const g = G(arr1d); tr(g, -275 + i * 110, -24);
    T(g, 0, -48, '[' + idx + ']', { size: 20, weight: 800, anchor: 'middle', fill: '#22D3EE' });
    E('rect', { x: -44, y: -34, width: 88, height: 74, rx: 12, fill: '#0C1E2E', stroke: '#38BDF8', 'stroke-width': 3 }, g);
    T(g, 0, 14, val, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });
  E('rect', { x: -332, y: 66, width: 664, height: 102, rx: 14, fill: '#070C18', stroke: '#22C55E', 'stroke-width': 2.5 }, arr1d);
  T(arr1d, 0, 102, 'Python: scores = [0] * 30   (0-indexed list: scores[0] .. scores[29])', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(arr1d, 0, 140, 'One 4-line FOR loop replaces 500 separate variables (Temp1..Temp500)!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Lower Bound & Element Count Card
  const cBounds = cs11Card(d.fg, '**ARRAY ELEMENT COUNT = Upper − Lower + 1**\n• **ARRAY[0:9]** → 9 − 0 + 1 = **10 items** (NOT 9!)\n• **ARRAY[0:4, 1:6]** → 5 rows × 6 cols = **30 items**\nAlways check whether CIE starts at **0** or **1**!', { w: 710, size: 26, stroke: CS11.gold, tab: 'BOUND TRAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3. SHOWPIECE: Animated 2D Array Grid Marks[1:3, 1:4] + Nested-Loop Scanner Cursor
  const gridBox = G(d.fg);
  E('rect', { x: -378, y: -234, width: 756, height: 468, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.accent, 'stroke-width': 4 }, gridBox);
  const gHead = T(gridBox, 0, -190, '2D ARRAY GRID: Marks[1:3, 1:4]   (ROW FIRST, COL SECOND)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gSub = T(gridBox, 0, -158, 'CIE 1-based: Marks[Row, Col]   ·   Python 0-based: marks[row][col]', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Grid origin on left side of panel: x = -270..+40, y = -98..+112
  const DATA = [
    [72, 65, 91, 80],
    [59, 74, 88, 77],
    [84, 90, 68, 95],
  ];
  const ROW_SUMS = [308, 298, 337];

  // Column headers
  for (let c = 0; c < 4; c++) {
    const cx = -212 + c * 82;
    T(gridBox, cx, -114, 'Col ' + (c + 1), { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    T(gridBox, cx, -94, '[' + c + ']', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  }
  // Row headers + 12 cells
  const gCells = [];
  for (let r = 0; r < 3; r++) {
    const cy = -48 + r * 72;
    T(gridBox, -310, cy - 2, 'Row ' + (r + 1), { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    T(gridBox, -310, cy + 20, 'py [' + r + ']', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    for (let c = 0; c < 4; c++) {
      const cx = -212 + c * 82;
      const cg = G(gridBox); tr(cg, cx, cy);
      const rect = E('rect', { x: -35, y: -29, width: 70, height: 58, rx: 10, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2.5 }, cg);
      const txt = T(cg, 0, 10, String(DATA[r][c]), { size: 26, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
      gCells.push({ r, c, cx, cy, rect, txt, val: DATA[r][c] });
    }
  }
  // Animated Scanner Cursor
  const cursor = E('rect', { x: -39, y: -33, width: 78, height: 66, rx: 12, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5 }, gridBox);

  // Right-side Live Code / Status Panel (x: 100..356)
  E('rect', { x: 96, y: -124, width: 256, height: 266, rx: 14, fill: '#070C18', stroke: '#334155', 'stroke-width': 2.5 }, gridBox);
  const sideTitle = T(gridBox, 224, -92, 'COORDINATE CHECK', { size: 18, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  const sideL1 = T(gridBox, 112, -52, '', { size: 17, weight: 800, fill: '#FFFFFF' });
  const sideL2 = T(gridBox, 112, -20, '', { size: 17, weight: 800, fill: '#56D69B' });
  const sideL3 = T(gridBox, 112, 14, '', { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
  const sideL4 = T(gridBox, 112, 48, '', { size: 17, weight: 700, fill: '#FFE45C', font: FB });
  const sideBox = E('rect', { x: 112, y: 74, width: 224, height: 52, rx: 10, fill: '#09241B', stroke: '#22C55E', 'stroke-width': 2.5 }, gridBox);
  const sideVal = T(gridBox, 224, 108, '', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom readout bar across full width
  E('rect', { x: -350, y: 156, width: 700, height: 58, rx: 12, fill: '#070C18', stroke: CS11.gold, 'stroke-width': 2.5 }, gridBox);
  const botMsg = T(gridBox, 0, 193, '', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 4. Airline Seat Map Real-World Card
  const cAir = cs11Card(d.fg, '**REAL-WORLD 2D ARRAY: AIRLINE CABIN MAP**\n**SeatTaken[Row, SeatCol]** stores **BOOLEAN** flags (**TRUE** = booked, **FALSE** = free) before committing confirmed bookings to a database!', { w: 700, size: 26, stroke: CS11.violet, tab: 'REAL WORLD', tabCol: '#6D28D9', boldFill: '#C4B5FD' });

  d.shot(0, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('bounds') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('grid2d') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('nested') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('reset') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('airline') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(arr1d, at('what1d') + 0.06, end('what1d') + 0.2, 775, 385);
  d.pop(cBounds, at('bounds') + 0.06, end('bounds') + 0.2, 785, 380);
  d.pop(cAir, at('airline') + 0.06, end('airline') + 0.25, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('what1d') && t < at('bounds')) {
      const p = clamp((t - at('what1d')) / Math.max(0.1, end('what1d') - at('what1d')));
      slotEls.forEach((s, i) => op(s, P(p, 0.05 + i * 0.07, 0.12, linear)));
    }
    const inGrid = t >= at('grid2d') - 0.05 && t < at('airline') - 0.05;
    op(gridBox, inGrid ? 1 : 0);
    if (!inGrid) return;
    tr(gridBox, 775, 390);

    if (t < at('nested') - 0.05) {
      // grid2d: spotlight Marks[2, 3] = 88 <-> Python marks[1][2] == 88
      setText(gHead, '2D ARRAY GRID: Marks[1:3, 1:4]   (ROW FIRST, COL SECOND)');
      setText(gSub, 'CIE 1-based: Marks[Row, Col]   ·   Python 0-based: marks[row][col]');
      gCells.forEach(c => {
        const hit = c.r === 1 && c.c === 2;
        c.rect.setAttribute('fill', hit ? 'rgba(34,197,94,0.28)' : '#0F172A');
        c.rect.setAttribute('stroke', hit ? '#22C55E' : '#334155');
        c.txt.setAttribute('fill', hit ? '#FFE45C' : '#CBD5E1');
      });
      op(cursor, 1);
      tr(cursor, -212 + 2 * 82, -48 + 1 * 72);
      setText(sideTitle, 'CELL LOOKUP');
      setText(sideL1, 'CIE: Marks[2, 3]');
      setText(sideL2, 'Python: marks[1][2]');
      setText(sideL3, 'Row 2, Column 3');
      setText(sideL4, 'Temps[4, 2] = Day 4, #2');
      sideBox.setAttribute('stroke', '#22C55E');
      setText(sideVal, 'Value = 88');
      setText(botMsg, 'Always index ROW FIRST, COLUMN SECOND — never swap them!');
      botMsg.setAttribute('fill', '#56D69B');
    } else if (t < at('reset') - 0.05) {
      // nested: live scanner stepping through all 12 cells across 3 rows
      setText(gHead, 'NESTED FOR LOOPS: SCANNING EVERY CELL ROW-BY-ROW');
      setText(gSub, 'Outer loop: Row ← 1 TO 3   ·   Inner loop: Col ← 1 TO 4');
      const p = clamp((t - at('nested')) / Math.max(0.1, end('nested') - at('nested')));
      const idx = Math.min(11, Math.floor(p * 12.2));
      const curR = Math.floor(idx / 4), curC = idx % 4;
      let runSum = 0;
      for (let k = 0; k <= curC; k++) runSum += DATA[curR][k];
      gCells.forEach((c, i) => {
        const doneRow = c.r < curR;
        const doneInRow = c.r === curR && c.c <= curC;
        c.rect.setAttribute('fill', doneInRow ? 'rgba(34,211,238,0.24)' : (doneRow ? 'rgba(34,197,94,0.14)' : '#0F172A'));
        c.rect.setAttribute('stroke', i === idx ? '#FFE45C' : (doneInRow ? '#22D3EE' : (doneRow ? '#22C55E' : '#334155')));
        c.txt.setAttribute('fill', i === idx ? '#FFE45C' : '#F8FAFC');
      });
      op(cursor, 1);
      tr(cursor, -212 + curC * 82, -48 + curR * 72);
      setText(sideTitle, 'LIVE NESTED TRACE');
      setText(sideL1, 'FOR Row ← 1 TO 3');
      setText(sideL2, '  RowTotal ← 0');
      setText(sideL3, '  FOR Col ← 1 TO 4');
      setText(sideL4, `Row=${curR + 1}, Col=${curC + 1} (+${DATA[curR][curC]})`);
      sideBox.setAttribute('stroke', '#22D3EE');
      setText(sideVal, 'RowTotal = ' + runSum);
      setText(botMsg, `Row totals: Row 1 = 308  ·  Row 2 = 298  ·  Row 3 = 337`);
      botMsg.setAttribute('fill', '#22D3EE');
    } else {
      // reset: accumulator reset trap (wrong 606 vs right 298)
      const p = clamp((t - at('reset')) / Math.max(0.1, end('reset') - at('reset')));
      const showBug = p >= 0.48;
      setText(gHead, showBug ? 'TRAP: RowTotal ← 0 OUTSIDE BOTH LOOPS!' : 'CORRECT: RowTotal ← 0 INSIDE OUTER LOOP');
      setText(gSub, showBug ? 'Row 2 wrongly piles onto Row 1 (308 + 298 = 606)!' : 'Resets cleanly to 0 before each student row starts!');
      gCells.forEach(c => {
        const hi = showBug ? c.r <= 1 : c.r === 1;
        c.rect.setAttribute('fill', hi ? (showBug ? 'rgba(239,68,68,0.22)' : 'rgba(34,197,94,0.22)') : '#0F172A');
        c.rect.setAttribute('stroke', hi ? (showBug ? '#EF4444' : '#22C55E') : '#334155');
        c.txt.setAttribute('fill', hi ? '#FFFFFF' : '#64748B');
      });
      op(cursor, 0);
      setText(sideTitle, showBug ? '✗ ACCUMULATOR BUG' : '✓ CLEAN RESET');
      setText(sideL1, showBug ? 'RowTotal ← 0  (BAD!)' : 'FOR Row ← 1 TO 3');
      setText(sideL2, showBug ? 'FOR Row ← 1 TO 3' : '  RowTotal ← 0 (OK!)');
      setText(sideL3, '  FOR Col ← 1 TO 4');
      setText(sideL4, showBug ? 'Row 2 = 308 + 298!' : 'Row 2 starts at 0!');
      sideBox.setAttribute('stroke', showBug ? '#EF4444' : '#22C55E');
      setText(sideVal, showBug ? 'Prints 606 ✗' : 'Prints 298 ✓');
      setText(botMsg, showBug ? 'Putting RowTotal ← 0 at top corrupts every row after Row 1!' : 'Place RowTotal ← 0 between the outer FOR and inner FOR!');
      botMsg.setAttribute('fill', showBug ? '#FCA5A5' : '#56D69B');
    }
  };
});

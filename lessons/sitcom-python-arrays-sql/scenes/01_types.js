/* Scene 1: Data types, DIV, MOD & loops.
   Showpieces: 5-row CIE Data Types & Casting table; Animated DIV/MOD Quotient-Remainder Splitter
   (195 -> 3 mins 15 secs & (389 DIV 10) MOD 10 = 8); Inclusive FOR vs Exclusive range();
   Animated WHILE vs REPEAT..UNTIL Dual Execution Flowcard + live X/Total trace -> 14. */
scene('types', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('bit'); d.who('priya'); d.who('trace'); d.who('gate');

  // 1. Variable vs Constant
  const cVars = cs11Compare(d.fg,
    { title: 'VARIABLE (CAN CHANGE)', body: 'Named memory location\nValue **alters** at runtime\n**DECLARE Score : INTEGER**\nPython: **score = 42**', col: CS11.accent },
    { title: 'CONSTANT (FIXED)', body: 'Fixed **once set**\nEasy to update in **1 place**\n**CONSTANT Pi ← 3.14159**\nNo DECLARE or colon!', col: CS11.gold },
    { w: 730 }
  );

  // 2. Five CIE Data Types + Casting + Leading-Zero Trap
  const dtBox = G(d.fg);
  E('rect', { x: -370, y: -235, width: 740, height: 470, rx: 22, fill: 'rgba(11,16,32,0.97)', stroke: CS11.accent, 'stroke-width': 4 }, dtBox);
  T(dtBox, 0, -192, '5 CIE 0478 DATA TYPES + PYTHON CASTING', { size: 23, weight: 800, anchor: 'middle', fill: CS11.accent });
  const DROWS = [
    ['INTEGER', 'int', 'Whole numbers: 42, -7, 0', '#38BDF8'],
    ['REAL', 'float', 'Decimals: 3.14, -0.5, 12.0', '#22D3EE'],
    ['CHAR', '1-char str', "Single character: 'A', '7', '#'", '#A78BFA'],
    ['STRING', 'str', 'Text: "Maya", "07700900123", ""', '#56D69B'],
    ['BOOLEAN', 'bool', 'Two states only: TRUE or FALSE', '#F5B731'],
  ];
  const dtEls = DROWS.map(([cie, py, ex, col], i) => {
    const g = G(dtBox); tr(g, 0, -138 + i * 56);
    E('rect', { x: -344, y: -22, width: 688, height: 46, rx: 10, fill: '#070C18', stroke: col, 'stroke-width': 2 }, g);
    T(g, -326, 7, cie, { size: 20, weight: 800, fill: col });
    T(g, -188, 7, py, { size: 19, weight: 700, fill: '#FFE45C', font: FB });
    T(g, -60, 7, ex, { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });
  const dtTrap = G(dtBox); tr(dtTrap, 0, 178);
  E('rect', { x: -344, y: -36, width: 688, height: 74, rx: 12, fill: 'rgba(185,28,28,0.22)', stroke: '#EF4444', 'stroke-width': 2.5 }, dtTrap);
  T(dtTrap, 0, -8, "CASTING: int('42') → 42   |   EXAM TRAP: Phone / Code '0042'", { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dtTrap, 0, 22, 'Store leading-zero IDs as STRING — INTEGER strips 0042 down to 42!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. Operator Translation Bridge (Priya conquers = vs ==!)
  const cOps = cs11Compare(d.fg,
    { title: 'CIE 0478 PSEUDOCODE', body: 'Assign:  **Score ← 10**\nEqual test:  **IF Score = 10**\nNot equal:  **Score <> 0**\nDiv / Mod:  **DIV** and **MOD**', col: CS11.gold },
    { title: 'PYTHON EQUIVALENT', body: 'Assign:  **score = 10**\nEqual test:  **if score == 10:**\nNot equal:  **score != 0**\nDiv / Mod:  **//** and **%**', col: CS11.good },
    { w: 730 }
  );

  // 4. SHOWPIECE 1: Animated DIV / MOD Splitter (195 ÷ 60 and (389 DIV 10) MOD 10)
  const divBox = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.gold, 'stroke-width': 4 }, divBox);
  const divHead = T(divBox, 0, -180, 'INTEGER DIVISION (DIV) vs MODULUS (MOD)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const divSub = T(divBox, 0, -146, '17 / 5 = 3.4 (REAL)  ·  17 DIV 5 = 3 (//)  ·  17 MOD 5 = 2 (%)', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Part A: 195 seconds visual bar (3 blocks of 60 + 1 leftover block of 15)
  const partA = G(divBox);
  T(partA, 0, -92, 'TotalSeconds = 195  →  3 × 60 + 15 = 195', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const blk60 = [0, 1, 2].map(i => {
    const g = G(partA); tr(g, -225 + i * 165, -24);
    E('rect', { x: -72, y: -36, width: 144, height: 72, rx: 12, fill: 'rgba(34,197,94,0.22)', stroke: '#22C55E', 'stroke-width': 3 }, g);
    T(g, 0, -2, '60 s', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 24, 'Min ' + (i + 1), { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
    return g;
  });
  const blk15 = G(partA); tr(blk15, 255, -24);
  E('rect', { x: -64, y: -36, width: 128, height: 72, rx: 12, fill: 'rgba(245,183,49,0.25)', stroke: '#F5B731', 'stroke-width': 3.5 }, blk15);
  T(blk15, 0, -2, '+15 s', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(blk15, 0, 24, 'Remainder', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  E('rect', { x: -335, y: 42, width: 320, height: 144, rx: 16, fill: '#071B14', stroke: '#22C55E', 'stroke-width': 3 }, partA);
  T(partA, -175, 82, '195 DIV 60 = 3', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(partA, -175, 118, 'Python: 195 // 60', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(partA, -175, 154, 'Whole quotient (drops decimal)', { size: 19, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  E('rect', { x: 15, y: 42, width: 320, height: 144, rx: 16, fill: '#211806', stroke: '#F5B731', 'stroke-width': 3 }, partA);
  T(partA, 175, 82, '195 MOD 60 = 15', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(partA, 175, 118, 'Python: 195 % 60', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(partA, 175, 154, 'Leftover integer remainder', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Part B: Digit extractor (389 DIV 10) MOD 10 = 8
  const partB = G(divBox);
  E('rect', { x: -335, y: -112, width: 670, height: 86, rx: 14, fill: '#070C18', stroke: CS11.accent, 'stroke-width': 2.5 }, partB);
  T(partB, 0, -76, 'EVEN CHECK: N MOD 2 = 0  (ODD if MOD 2 = 1)', { size: 22, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  T(partB, 0, -42, 'SMALLER DIVIDEND:  4 DIV 10 = 0   ·   4 MOD 10 = 4', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const step1 = G(partB); tr(step1, -180, 56);
  E('rect', { x: -150, y: -56, width: 300, height: 112, rx: 14, fill: '#0D1E2E', stroke: '#38BDF8', 'stroke-width': 3 }, step1);
  T(step1, 0, -20, 'STEP 1: 389 DIV 10', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(step1, 0, 18, '= 38', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(step1, 0, 44, 'Drops units digit 9', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  const stepArr = arrow(partB, -24, 56, 24, 56, { color: CS11.gold, width: 5 });

  const step2 = G(partB); tr(step2, 180, 56);
  E('rect', { x: -150, y: -56, width: 300, height: 112, rx: 14, fill: '#092218', stroke: '#22C55E', 'stroke-width': 3.5 }, step2);
  T(step2, 0, -20, 'STEP 2: 38 MOD 10', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(step2, 0, 18, '= 8', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(step2, 0, 44, 'Isolates tens digit of 389!', { size: 18, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  T(partB, 0, 162, 'Formula: (Code DIV 10) MOD 10 always extracts the middle tens digit!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Selection Compare
  const cSelect = cs11Compare(d.fg,
    { title: 'IF .. THEN .. ELSE .. ENDIF', body: 'Best for **ranges** or **compound**\nBooleans (**AND / OR / NOT**)\nComparing **two variables**\nPython: **if / elif / else**', col: CS11.accent },
    { title: 'CASE OF .. OTHERWISE', body: 'Discrete values of **1 variable**\nMenu choices **\'A\', \'B\', \'C\'**\nRemember colon **:** per case\n**OTHERWISE** = catch-all!', col: CS11.violet },
    { w: 730 }
  );

  // 6. Inclusive FOR vs Exclusive Python range()
  const forBox = G(d.fg);
  E('rect', { x: -365, y: -200, width: 730, height: 400, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.accent, 'stroke-width': 4 }, forBox);
  T(forBox, 0, -156, 'INCLUSIVE FOR..TO  vs  EXCLUSIVE PYTHON range()', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(forBox, -330, -96, 'CIE: FOR i ← 1 TO 5   (5 runs — BOTH ends inclusive!)', { size: 21, weight: 800, fill: '#56D69B' });
  const cieSlots = [1, 2, 3, 4, 5].map((v, i) => {
    const g = G(forBox); tr(g, -220 + i * 110, -44);
    const r = E('rect', { x: -42, y: -32, width: 84, height: 64, rx: 12, fill: 'rgba(34,197,94,0.2)', stroke: '#22C55E', 'stroke-width': 3 }, g);
    T(g, 0, 11, String(v), { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { g, r };
  });

  T(forBox, -330, 38, 'Python: for k in range(1, 5):   (4 runs — stops BEFORE 5!)', { size: 21, weight: 800, fill: '#FCA5A5' });
  const pySlots = [1, 2, 3, 4, 5].map((v, i) => {
    const g = G(forBox); tr(g, -220 + i * 110, 90);
    const excl = v === 5;
    E('rect', { x: -42, y: -32, width: 84, height: 64, rx: 12, fill: excl ? 'rgba(239,68,68,0.18)' : 'rgba(56,189,248,0.2)', stroke: excl ? '#EF4444' : '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': excl ? '6 4' : '' }, g);
    T(g, 0, 11, excl ? '✗ 5' : String(v), { size: 30, weight: 800, anchor: 'middle', fill: excl ? '#FCA5A5' : '#FFFFFF' });
    return g;
  });
  T(forBox, 0, 162, 'range(1, 5) sum = 1 + 2 + 3 + 4 = 10   ·   Use range(1, 6) to include 5!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. SHOWPIECE 2: Animated WHILE vs REPEAT..UNTIL Flowcard + Live Trace
  const loopBox = G(d.fg);
  E('rect', { x: -370, y: -230, width: 740, height: 460, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.violet, 'stroke-width': 4 }, loopBox);
  T(loopBox, 0, -186, 'PRE-CONDITION (WHILE) vs POST-CONDITION (REPEAT..UNTIL)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: WHILE
  const wCol = G(loopBox); tr(wCol, -180, -56);
  E('rect', { x: -168, y: -102, width: 336, height: 214, rx: 16, fill: '#0C1A2E', stroke: '#38BDF8', 'stroke-width': 3 }, wCol);
  T(wCol, 0, -68, 'WHILE Count < 5 DO', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(wCol, 0, -34, 'Tests FIRST · 0+ runs', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(wCol, 0, -2, 'Stops when FALSE', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -146, y: 18, width: 292, height: 74, rx: 10, fill: '#070C18', stroke: '#334155', 'stroke-width': 2 }, wCol);
  T(wCol, 0, 48, 'Start Count = 10 → 10 < 5 FALSE', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(wCol, 0, 78, '0 runs → Count stays 10', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right: REPEAT..UNTIL
  const rCol = G(loopBox); tr(rCol, 180, -56);
  E('rect', { x: -168, y: -102, width: 336, height: 214, rx: 16, fill: '#221506', stroke: '#F5B731', 'stroke-width': 3 }, rCol);
  T(rCol, 0, -68, 'REPEAT ... UNTIL Count >= 5', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rCol, 0, -34, 'Runs FIRST · 1+ runs always!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(rCol, 0, -2, 'Stops when TRUE!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('rect', { x: -146, y: 18, width: 292, height: 74, rx: 10, fill: '#070C18', stroke: '#334155', 'stroke-width': 2 }, rCol);
  T(rCol, 0, 48, 'Runs once (11) → 11 >= 5 TRUE', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(rCol, 0, 78, '1 run → Count becomes 11!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom bar: De Morgan + Live X/Total trace
  E('rect', { x: -348, y: 74, width: 696, height: 132, rx: 14, fill: '#070C18', stroke: '#56D69B', 'stroke-width': 2.5 }, loopBox);
  T(loopBox, 0, 106, "De Morgan flip: WHILE s < 0 OR s > 100  ↔  UNTIL s >= 0 AND s <= 100", { size: 18, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });
  const trLine = T(loopBox, 0, 146, 'Trace (X ← 2, Total ← 0, double X UNTIL X > 10):', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const trVal = T(loopBox, 0, 184, '', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('dtypes') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('ops') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'smug' } } })
    .shot(at('divmod') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('digits') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('select') - 0.05, { set: 'room', cast: { gate: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('forloop') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.98, mood: 'annoyed' } } })
    .shot(at('loops') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'happy' } } });

  d.pop(cVars, at('vars') + 0.06, end('vars') + 0.2, 770, 385);
  d.pop(dtBox, at('dtypes') + 0.06, end('dtypes') + 0.2, 775, 390);
  d.pop(cOps, at('ops') + 0.06, end('ops') + 0.2, 785, 385);
  d.pop(cSelect, at('select') + 0.06, end('select') + 0.2, 770, 385);
  d.pop(forBox, at('forloop') + 0.06, end('forloop') + 0.2, 775, 385);
  d.pop(loopBox, at('loops') + 0.06, end('loops') + 0.25, 775, 390);

  const TR_STEPS = [
    'Iter 1: Total = 2, X = 4  (4 > 10 FALSE → repeat)',
    'Iter 2: Total = 6, X = 8  (8 > 10 FALSE → repeat)',
    'Iter 3: Total = 14, X = 16  (16 > 10 TRUE → STOP! OUTPUT 14)',
  ];

  return t => {
    d.upd(t);
    if (t >= at('dtypes') && t < at('ops')) {
      const p = clamp((t - at('dtypes')) / Math.max(0.1, end('dtypes') - at('dtypes')));
      dtEls.forEach((el, i) => op(el, P(p, i * 0.1, 0.12, linear)));
      op(dtTrap, P(p, 0.52, 0.14, linear));
    }
    const inDiv = t >= at('divmod') - 0.05 && t < at('select') - 0.05;
    op(divBox, inDiv ? 1 : 0);
    if (inDiv) {
      tr(divBox, 775, 390);
      const isB = t >= at('digits') - 0.05;
      op(partA, isB ? 0 : 1);
      op(partB, isB ? 1 : 0);
      if (!isB) {
        setText(divHead, 'INTEGER DIVISION (DIV) vs MODULUS (MOD)');
        setText(divSub, '17 / 5 = 3.4 (REAL)  ·  17 DIV 5 = 3 (//)  ·  17 MOD 5 = 2 (%)');
        const p = clamp((t - at('divmod')) / Math.max(0.1, end('divmod') - at('divmod')));
        blk60.forEach((b, i) => op(b, P(p, 0.18 + i * 0.12, 0.14, linear)));
        op(blk15, P(p, 0.56, 0.15, linear));
      } else {
        setText(divHead, 'DIGIT EXTRACTION & CLASSIC MOD PATTERNS');
        setText(divSub, 'Evaluate (Code DIV 10) MOD 10 when Code = 389');
        const p = clamp((t - at('digits')) / Math.max(0.1, end('digits') - at('digits')));
        op(step1, P(p, 0.2, 0.16, linear));
        stepArr.set(P(p, 0.42, 0.14, linear));
        op(step2, P(p, 0.52, 0.16, linear));
      }
    }
    if (t >= at('forloop') && t < at('loops')) {
      const p = clamp((t - at('forloop')) / Math.max(0.1, end('forloop') - at('forloop')));
      cieSlots.forEach((s, i) => op(s.g, P(p, 0.05 + i * 0.07, 0.1, linear)));
      pySlots.forEach((g, i) => op(g, P(p, 0.42 + i * 0.07, 0.1, linear)));
    }
    if (t >= at('loops')) {
      const p = clamp((t - at('loops')) / Math.max(0.1, end('loops') - at('loops')));
      const idx = p < 0.62 ? 0 : (p < 0.78 ? 1 : 2);
      setText(trVal, p < 0.45 ? 'Flip OR ↔ AND when converting WHILE to REPEAT..UNTIL' : TR_STEPS[idx]);
      trVal.setAttribute('fill', p >= 0.78 ? '#FFE45C' : '#56D69B');
      setText(trLine, p < 0.45 ? 'De Morgan Validation Rule:' : 'Live Trace (X ← 2, Total ← 0, double X UNTIL X > 10):');
    }
  };
});

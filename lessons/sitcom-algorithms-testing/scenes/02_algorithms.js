/* Scene 2: Standard Algorithms (Totalling, Counting, Min/Max, Linear Search & Bubble Sort).
   Showpiece: Animated Bubble Sort Swap Bars on [42, 17, 35, 9] (Pass 1) and [15, 8, 22, 30]
   (Optimised 2-pass early exit with Swap flag & shrinking Last). */
scene('algorithms', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('priya'); d.who('trace'); d.who('bit');

  // Panel 1: Totalling, Counting & Average (totcnt)
  const totBox = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, totBox);
  T(totBox, 0, -154, 'TOTALLING, COUNTING & AVERAGE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const totCode = atCodeBox(totBox, [
    'Total ← 0  ;  PassCount ← 0      // BEFORE loop!',
    'FOR i ← 1 TO Count',
    '  INPUT Mark',
    '  Total ← Total + Mark           // Accumulate',
    '  IF Mark >= 50 THEN PassCount ← PassCount + 1',
    'NEXT i',
    'Average ← Total / Count          // AFTER loop!',
  ], { x: -328, y: -124, w: 656, rowH: 38, fontSize: 17 });
  totCode.hi([0, 6]);

  // Panel 2: Arctic Weather Bug (arctic)
  const arcBox = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.bad, 'stroke-width': 4 }, arcBox);
  T(arcBox, 0, -150, 'WHY MaxTemp ← 0 FAILS IN THE ARCTIC!', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Zero ceiling line
  E('line', { x1: -310, y1: -72, x2: 310, y2: -72, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '10 6' }, arcBox);
  T(arcBox, 305, -84, 'MaxTemp ← 0 °C (WRONG!)', { size: 18, weight: 800, anchor: 'end', fill: '#FFE45C' });
  [-12, -5, -19, -8, -14].forEach((val, i) => {
    const cx = -230 + i * 115, bh = Math.abs(val) * 7.5;
    E('rect', { x: cx - 32, y: -72, width: 64, height: bh, rx: 8, fill: val === -5 ? 'rgba(86,214,155,0.35)' : 'rgba(56,189,248,0.28)', stroke: val === -5 ? '#56D69B' : '#38BDF8', 'stroke-width': 3 }, arcBox);
    T(arcBox, cx, -72 + bh + 28, `${val}°C`, { size: 21, weight: 800, anchor: 'middle', fill: val === -5 ? '#56D69B' : '#BAE6FD', font: AT_MONO });
  });
  T(arcBox, 0, 146, 'Every reading < 0 → outputs fake 0 °C (true max = −5 °C)!', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Panel 3: Safe Max & Min Initialisation (minmax)
  const cMinMax = cs11Compare(d.fg,
    { title: 'BEST METHOD (Safe Always)', body: 'Set BOTH to the **first item**:\n**Max ← Scores[1]**\n**Min ← Scores[1]**\nThen loop from **2 TO N**!', col: CS11.good },
    { title: 'OPPOSITE SENTINELS', body: 'If not using first item:\n**Max ← −9999** (tiny)\n**Min ← 9999** (huge)\nNEVER **Min ← 0** on scores!', col: CS11.gold },
    { w: 720 }
  );

  // Panel 4: Animated Linear Search Scanner on 1D Unsorted Array (linear)
  const linBox = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, linBox);
  T(linBox, 0, -154, 'LINEAR SEARCH · UNSORTED 1D ARRAY (Target = "Kai")', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const NAMES = ['Zoe', 'Ben', 'Kai', 'Mei', 'Raj'];
  const linSlots = NAMES.map((nm, i) => {
    const cx = -240 + i * 120;
    const r = E('rect', { x: cx - 50, y: -76, width: 100, height: 86, rx: 14, fill: '#0F172A', stroke: '#475569', 'stroke-width': 3 }, linBox);
    T(linBox, cx, -24, nm, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(linBox, cx, 36, `[${i + 1}]`, { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8', font: AT_MONO });
    return r;
  });
  const linPtr = G(linBox);
  E('polygon', { points: '0,-86 -12,-108 12,-108', fill: '#FFE45C' }, linPtr);
  const linPtrTxt = T(linPtr, 0, -114, 'Index = 1', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: AT_MONO });
  E('rect', { x: -322, y: 66, width: 644, height: 108, rx: 14, fill: '#070C18', stroke: '#334155', 'stroke-width': 2 }, linBox);
  const linStatus = T(linBox, 0, 106, 'Checking Names[1] ("Zoe") = "Kai"?  FALSE', { size: 21, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(linBox, 0, 146, 'UNTIL Found = TRUE OR Index > Length  (works UNSORTED!)', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: AT_MONO });

  // Panel 5: 3-Line Temp Swap Triangle (swap3)
  const swBox = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, swBox);
  T(swBox, 0, -154, 'THE 3-LINE TEMP SWAP (NEVER OVERWRITE A!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Three cups: A (left), Temp (top-center), B (right)
  E('rect', { x: -290, y: -20, width: 156, height: 82, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3 }, swBox);
  T(swBox, -212, -32, 'A  (Arr[i])', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  const swValA = T(swBox, -212, 32, '42', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: AT_MONO });

  E('rect', { x: -78, y: -112, width: 156, height: 74, rx: 14, fill: 'rgba(245,183,49,0.20)', stroke: '#FFE45C', 'stroke-width': 3 }, swBox);
  T(swBox, 0, -122, 'Temp', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const swValT = T(swBox, 0, -64, '—', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C', font: AT_MONO });

  E('rect', { x: 134, y: -20, width: 156, height: 82, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, swBox);
  T(swBox, 212, -32, 'B  (Arr[i+1])', { size: 18, weight: 800, anchor: 'middle', fill: '#A7F3D0' });
  const swValB = T(swBox, 212, 32, '17', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: AT_MONO });

  const swStepLines = [
    '1. Temp ← A     (save 42 safely in Temp)',
    '2. A ← B        (move 17 into A)',
    '3. B ← Temp     (restore 42 into B!)',
  ];
  const swRows = swStepLines.map((ln, i) => {
    const yy = 94 + i * 32;
    return T(swBox, 0, yy, ln, { size: 20, weight: 800, anchor: 'middle', fill: '#94A3B8', font: AT_MONO });
  });

  // Panel 6 (SHOWPIECE): Animated Bubble Sort Swap Bars — Pass 1 on [42, 17, 35, 9] (pass1)
  const bs1 = G(d.fg);
  E('rect', { x: -362, y: -222, width: 724, height: 444, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, bs1);
  T(bs1, 0, -180, 'BUBBLE SORT PASS 1 · [42, 17, 35, 9] → ASCENDING', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const BS1_X = [-225, -75, 75, 225];
  // 4 movable bar groups for values [42, 17, 35, 9]
  const BS1_VALS = [42, 17, 35, 9];
  const bs1Bars = BS1_VALS.map(v => {
    const bg = G(bs1);
    const bh = 38 + v * 3.8;
    const rect = E('rect', { x: -46, y: 76 - bh, width: 92, height: bh, rx: 12, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3.5 }, bg);
    T(bg, 0, 76 - bh / 2 + 11, String(v), { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: AT_MONO });
    return { g: bg, rect, v };
  });
  // Index labels fixed along bottom
  BS1_X.forEach((cx, i) => T(bs1, cx, 108, `[${i + 1}]`, { size: 20, weight: 800, anchor: 'middle', fill: '#94A3B8', font: AT_MONO }));
  // Status banner at bottom
  E('rect', { x: -330, y: 126, width: 660, height: 76, rx: 14, fill: '#070C18', stroke: '#334155', 'stroke-width': 2.5 }, bs1);
  const bs1Msg = T(bs1, 0, 158, 'Compare 42 > 17 → SWAP! (Swap ← TRUE)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bs1Cnt = T(bs1, 0, 188, 'Comparisons: 1   |   Swaps: 1   |   Last = 3', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: AT_MONO });

  // Panel 7: Two CIE Optimisations (opt2)
  const cOpt2 = cs11Compare(d.fg,
    { title: '1. SHRINKING BOUND', body: '**Last ← Last − 1** after each pass!\nPass 1 locks **Arr[N]**; Pass 2 locks **Arr[N−1]**.\nNever re-compare the already-sorted tail!', col: CS11.accent },
    { title: '2. SWAP BOOLEAN FLAG', body: 'Reset **Swap ← FALSE** at start of pass.\nSet **Swap ← TRUE** on any swap.\n**UNTIL Swap = FALSE** stops early when 0 swaps occur!', col: CS11.good },
    { w: 720 }
  );

  // Panel 8 (SHOWPIECE PART 2): Optimised 2-Pass Trace on [15, 8, 22, 30] (worked_bs)
  const bs2 = G(d.fg);
  E('rect', { x: -362, y: -222, width: 724, height: 444, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, bs2);
  T(bs2, 0, -180, 'OPTIMISED BUBBLE SORT · [15, 8, 22, 30] (Last ← 3)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bs2Flag = atPill(bs2, 'Swap = FALSE', { size: 19, stroke: '#56D69B', color: '#A7F3D0', w: 226 }); tr(bs2Flag, -190, -132);
  const bs2Last = atPill(bs2, 'Last = 3', { size: 19, stroke: '#38BDF8', color: '#BAE6FD', w: 226 }); tr(bs2Last, 190, -132);

  const BS2_VALS = [15, 8, 22, 30];
  const bs2Bars = BS2_VALS.map(v => {
    const bg = G(bs2);
    const bh = 38 + v * 4.5;
    const rect = E('rect', { x: -46, y: 76 - bh, width: 92, height: bh, rx: 12, fill: 'rgba(167,139,250,0.28)', stroke: '#A78BFA', 'stroke-width': 3.5 }, bg);
    T(bg, 0, 76 - bh / 2 + 11, String(v), { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: AT_MONO });
    return { g: bg, rect, v };
  });
  BS1_X.forEach((cx, i) => T(bs2, cx, 108, `[${i + 1}]`, { size: 20, weight: 800, anchor: 'middle', fill: '#94A3B8', font: AT_MONO }));
  E('rect', { x: -330, y: 126, width: 660, height: 76, rx: 14, fill: '#070C18', stroke: '#334155', 'stroke-width': 2.5 }, bs2);
  const bs2Msg = T(bs2, 0, 158, 'Pass 1: (15, 8) → SWAP!  [8, 15, 22, 30]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bs2Cnt = T(bs2, 0, 188, 'Pass 1: 3 comparisons, 1 swap  →  Last ← 2', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: AT_MONO });

  // Panel 9: Scoreboard Totals (bs_total)
  const cBsTot = cs11Card(d.fg, '**OPTIMISED BUBBLE SORT SCOREBOARD:**\n• **2 passes** (Pass 2 = mandatory **0-swap check pass**!)\n• **5 comparisons** (**3** in Pass 1 + **2** in Pass 2) & **1 swap**\n• Worst-case shrinking bound: **n(n − 1) / 2** comparisons', { w: 710, size: 26, icon: 'tick', stroke: CS11.good, tab: 'EXAM TOTALS', tabCol: '#047857', boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('arctic') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('minmax') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('linear') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('swap3') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pass1') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('opt2') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('workedbs') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('bstotal') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'happy' } } });

  d.pop(totBox, at('totcnt') + 0.06, end('totcnt') + 0.2, 780, 385);
  d.pop(arcBox, at('arctic') + 0.06, end('arctic') + 0.2, 780, 385);
  d.pop(cMinMax, at('minmax') + 0.06, end('minmax') + 0.2, 780, 385);
  d.pop(linBox, at('linear') + 0.06, end('linear') + 0.2, 780, 385);
  d.pop(swBox, at('swap3') + 0.06, end('swap3') + 0.2, 780, 385);
  d.pop(bs1, at('pass1') + 0.06, end('pass1') + 0.2, 780, 390);
  d.pop(cOpt2, at('opt2') + 0.06, end('opt2') + 0.2, 780, 385);
  d.pop(bs2, at('workedbs') + 0.06, end('workedbs') + 0.2, 780, 390);
  d.pop(cBsTot, at('bstotal') + 0.06, S.D + 2, 785, 385);

  return t => {
    d.upd(t);

    // Animate Linear Search scanner (stops on index 3: "Kai")
    if (t >= at('linear') && t < at('swap3')) {
      const p = clamp((t - at('linear')) / Math.max(0.1, end('linear') - at('linear')));
      const step = p < 0.30 ? 0 : (p < 0.60 ? 1 : 2);
      tr(linPtr, -240 + step * 120, 0);
      setText(linPtrTxt, `Index = ${step + 1}`);
      linSlots.forEach((r, i) => {
        if (i === step && step === 2) { r.setAttribute('stroke', '#56D69B'); r.setAttribute('fill', 'rgba(86,214,155,0.26)'); }
        else if (i === step) { r.setAttribute('stroke', '#FFE45C'); r.setAttribute('fill', 'rgba(245,183,49,0.16)'); }
        else { r.setAttribute('stroke', '#475569'); r.setAttribute('fill', '#0F172A'); }
      });
      setText(linStatus, step === 2 ? 'Names[3] ("Kai") = "Kai" → Found ← TRUE! STOP!' : `Names[${step + 1}] ("${NAMES[step]}") ≠ "Kai" → Index ← ${step + 2}`);
    }

    // Animate 3-Line Temp Swap
    if (t >= at('swap3') && t < at('pass1')) {
      const p = clamp((t - at('swap3')) / Math.max(0.1, end('swap3') - at('swap3')));
      const st = p < 0.34 ? 0 : (p < 0.67 ? 1 : 2);
      setText(swValT, '42');
      setText(swValA, st >= 1 ? '17' : '42');
      setText(swValB, st >= 2 ? '42' : '17');
      swRows.forEach((el, i) => el.setAttribute('fill', i <= st ? (i === st ? '#FFE45C' : '#56D69B') : '#64748B'));
    }

    // SHOWPIECE 1: Animate Bubble Sort Pass 1 on [42, 17, 35, 9]
    if (t >= at('pass1') && t < at('opt2')) {
      const p = clamp((t - at('pass1')) / Math.max(0.1, end('pass1') - at('pass1')));
      // 3 swaps across [0..0.28], [0.28..0.56], [0.56..0.84], locked at [0.84..1.0]
      let pos = [0, 1, 2, 3]; // slot indices of [42, 17, 35, 9]
      let lift42 = 0, locked = false;
      if (p < 0.28) {
        const q = ease(clamp(p / 0.24));
        pos = [lerp(0, 1, q), lerp(1, 0, q), 2, 3];
        lift42 = -Math.sin(q * Math.PI) * 18;
        setText(bs1Msg, 'Cmp 1: 42 > 17 → SWAP!  [17, 42, 35, 9]');
        setText(bs1Cnt, 'Comparisons: 1   |   Swaps: 1   |   Swap ← TRUE');
      } else if (p < 0.56) {
        const q = ease(clamp((p - 0.28) / 0.24));
        pos = [lerp(1, 2, q), 0, lerp(2, 1, q), 3];
        lift42 = -Math.sin(q * Math.PI) * 18;
        setText(bs1Msg, 'Cmp 2: 42 > 35 → SWAP!  [17, 35, 42, 9]');
        setText(bs1Cnt, 'Comparisons: 2   |   Swaps: 2   |   Swap ← TRUE');
      } else if (p < 0.84) {
        const q = ease(clamp((p - 0.56) / 0.24));
        pos = [lerp(2, 3, q), 0, 1, lerp(3, 2, q)];
        lift42 = -Math.sin(q * Math.PI) * 18;
        setText(bs1Msg, 'Cmp 3: 42 > 9  → SWAP!  [17, 35, 9, 42]');
        setText(bs1Cnt, 'Comparisons: 3   |   Swaps: 3   |   Swap ← TRUE');
      } else {
        pos = [3, 0, 1, 2];
        locked = true;
        setText(bs1Msg, 'End Pass 1: [17, 35, 9, 42] — 42 LOCKED AT END!');
        setText(bs1Cnt, '3 comparisons · 3 swaps · Next pass Last ← 2!');
      }
      bs1Bars.forEach((b, i) => {
        const xPos = lerp(BS1_X[0], BS1_X[3], pos[i] / 3);
        tr(b.g, xPos, i === 0 ? lift42 : 0);
        if (i === 0) {
          b.rect.setAttribute('fill', locked ? 'rgba(86,214,155,0.34)' : 'rgba(245,183,49,0.34)');
          b.rect.setAttribute('stroke', locked ? '#56D69B' : '#FFE45C');
        }
      });
    }

    // SHOWPIECE 2: Animate Optimised Bubble Sort on [15, 8, 22, 30]
    if (t >= at('workedbs') && t < at('bstotal')) {
      const p = clamp((t - at('workedbs')) / Math.max(0.1, end('workedbs') - at('workedbs')));
      // values order in bs2Bars: 0->15, 1->8, 2->22, 3->30
      let pos = [0, 1, 2, 3];
      if (p < 0.25) {
        const q = ease(clamp(p / 0.20));
        pos = [lerp(0, 1, q), lerp(1, 0, q), 2, 3];
        setText(bs2Flag.label, 'Swap = TRUE');
        setText(bs2Last.label, 'Last = 3');
        setText(bs2Msg, 'Pass 1 Cmp 1: 15 > 8 → SWAP!  [8, 15, 22, 30]');
        setText(bs2Cnt, 'Pass 1 running: 1 swap so far');
      } else if (p < 0.52) {
        pos = [1, 0, 2, 3];
        setText(bs2Flag.label, 'Swap = TRUE');
        setText(bs2Last.label, 'Last = 3 → 2');
        setText(bs2Msg, 'Pass 1 Cmp 2–3: (15,22) & (22,30) OK — 30 locked!');
        setText(bs2Cnt, 'End Pass 1: 3 comparisons, 1 swap  →  Last ← 2');
      } else {
        pos = [1, 0, 2, 3];
        setText(bs2Flag.label, 'Swap = FALSE!');
        setText(bs2Last.label, 'Last = 2 (EXIT!)');
        setText(bs2Msg, 'Pass 2: (8,15) OK, (15,22) OK → 0 swaps! STOP!');
        setText(bs2Cnt, 'Total: 2 passes · 5 comparisons (3+2) · 1 swap!');
      }
      bs2Bars.forEach((b, i) => {
        const xPos = lerp(BS1_X[0], BS1_X[3], pos[i] / 3);
        tr(b.g, xPos, 0);
        const done = p >= 0.52 || (i === 3 && p >= 0.35);
        b.rect.setAttribute('fill', done ? 'rgba(86,214,155,0.28)' : 'rgba(167,139,250,0.28)');
        b.rect.setAttribute('stroke', done ? '#56D69B' : '#A78BFA');
      });
    }
  };
});

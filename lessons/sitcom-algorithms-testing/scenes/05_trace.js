/* Scene 5: Trace Tables & Debugging Logic Errors (TRACE'S GRAND SHOWPIECE!).
   Showpieces: (1) Live Step-by-Step Highlighting Pseudocode + CIE Trace Table (inputs 14, 29, 18),
               (2) Live WHILE X >= 4 Dry-Run (X = 13 -> OUTPUT 3),
               (3) Surgical 3-Bug Lightest-Weight Code Patcher. */
scene('trace', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('stage', cs11StageBg(d.bg));
  d.who('trace'); d.who('bit'); d.who('gate'); d.who('mr_teo'); d.who('priya');

  // Panel 1: Trace's 5 Golden Rules (rules)
  const cRules = cs11Steps(d.fg, "TRACE'S 5 GOLDEN RULES FOR CIE TRACE TABLES", [
    ['1. Init',     'Write starting values assigned **before** the loop first'],
    ['2. Changes',  'Fill cells **only** when ← or INPUT updates a variable'],
    ['3. New Row',  'Start a **new row** on each iteration / new INPUT'],
    ['4. OUTPUT',   'Exact printed value **ONLY** — no quotes or working!'],
  ], { w: 710, stroke: CS11.good });

  // SHOWPIECE 1: Wide Side-by-Side Pseudocode + Live Highlighting Trace Table (dry1a + dry1b)
  const sp1 = G(d.fg);
  // Left Code Panel (x: 235..640, y: 118..672)
  const sp1Code = atCodeBox(sp1, [
    'Best ← 0',
    'FOR Count ← 1 TO 3',
    '  INPUT Num',
    '  IF Num > Best THEN',
    '    Best ← Num',
    '  ENDIF',
    'NEXT Count',
    'OUTPUT Best',
  ], { x: 235, y: 118, w: 405, h: 416, title: 'CIE PSEUDOCODE DRY-RUN', rowH: 41, fontSize: 19, stroke: CS11.accent });

  // Input Tray below Code Panel (x: 235..640, y: 550..672)
  E('rect', { x: 235, y: 550, width: 405, height: 122, rx: 18, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 3 }, sp1);
  T(sp1, 437, 580, 'TEST INPUT QUEUE (CROSS OFF!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const IN_VALS = ['14', '29', '18'];
  const inChips = IN_VALS.map((v, i) => {
    const cx = 315 + i * 122;
    const cg = G(sp1); tr(cg, cx, 628);
    const box = E('rect', { x: -42, y: -24, width: 84, height: 48, rx: 12, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, cg);
    const txt = T(cg, 0, 9, v, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: AT_MONO });
    const slash = E('line', { x1: -34, y1: 16, x2: 34, y2: -16, stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, cg);
    op(slash, 0);
    return { box, txt, slash };
  });

  // Right Trace Table Panel (x: 660..1168, y: 118..672)
  E('rect', { x: 660, y: 118, width: 508, height: 554, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, sp1);
  T(sp1, 914, 158, 'CIE 0478 TRACE TABLE', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const TT_COLS = [734, 846, 958, 1084];
  E('rect', { x: 680, y: 178, width: 468, height: 48, rx: 10, fill: 'rgba(86,214,155,0.18)' }, sp1);
  ['Count', 'Num', 'Best', 'OUTPUT'].forEach((h, i) => {
    T(sp1, TT_COLS[i], 210, h, { size: 21, weight: 800, anchor: 'middle', fill: i === 3 ? '#FFE45C' : '#A7F3D0', font: AT_MONO });
  });
  const TT_ROWS = [
    ['',  '',   '0',  ''],
    ['1', '14', '14', ''],
    ['2', '29', '29', ''],
    ['3', '18', '',   '29'],
  ];
  const ttCells = TT_ROWS.map((row, r) => {
    const yy = 268 + r * 74;
    const bg = E('rect', { x: 680, y: yy - 30, width: 468, height: 60, rx: 10, fill: r % 2 ? 'rgba(255,255,255,0.045)' : 'rgba(255,255,255,0.015)' }, sp1);
    const vals = row.map((v, c) => T(sp1, TT_COLS[c], yy + 9, v, {
      size: 27, weight: 800, anchor: 'middle',
      fill: c === 3 ? '#FF6B6B' : (c === 2 ? '#56D69B' : '#F8FAFC'), font: AT_MONO,
    }));
    return { bg, vals };
  });
  E('rect', { x: 680, y: 558, width: 468, height: 92, rx: 14, fill: '#070C18', stroke: '#334155', 'stroke-width': 2 }, sp1);
  const ttNote1 = T(sp1, 914, 594, 'Init: Best ← 0', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ttNote2 = T(sp1, 914, 628, 'Watch unchanged cells stay cleanly blank!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // SHOWPIECE 2: Live WHILE X >= 4 Dry-Run on X = 13 (dry2)
  const sp2 = G(d.fg);
  const sp2Code = atCodeBox(sp2, [
    'X ← 13  ;  Count ← 0',
    'WHILE X >= 4 DO',
    '  X ← X - 4',
    '  Count ← Count + 1',
    'ENDWHILE',
    'OUTPUT Count',
  ], { x: 235, y: 158, w: 405, h: 356, title: 'WHILE LOOP DRY-RUN (X = 13)', rowH: 45, fontSize: 19, stroke: CS11.gold });

  E('rect', { x: 660, y: 158, width: 508, height: 472, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, sp2);
  T(sp2, 914, 198, 'TRACE TABLE · WHILE X >= 4', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const W_COLS = [742, 858, 982, 1094];
  E('rect', { x: 680, y: 218, width: 468, height: 44, rx: 10, fill: 'rgba(56,189,248,0.18)' }, sp2);
  ['X', 'Count', 'X >= 4?', 'OUTPUT'].forEach((h, i) => {
    T(sp2, W_COLS[i], 247, h, { size: 19, weight: 800, anchor: 'middle', fill: i === 3 ? '#FFE45C' : '#BAE6FD', font: AT_MONO });
  });
  const W_ROWS = [
    ['13', '0', 'TRUE',  ''],
    ['9',  '1', 'TRUE',  ''],
    ['5',  '2', 'TRUE',  ''],
    ['1',  '3', 'FALSE', '3'],
  ];
  const wCells = W_ROWS.map((row, r) => {
    const yy = 304 + r * 66;
    const bg = E('rect', { x: 680, y: yy - 26, width: 468, height: 54, rx: 10, fill: r % 2 ? 'rgba(255,255,255,0.045)' : 'rgba(255,255,255,0.015)' }, sp2);
    const vals = row.map((v, c) => T(sp2, W_COLS[c], yy + 8, v, {
      size: 24, weight: 800, anchor: 'middle',
      fill: c === 3 ? '#FFE45C' : (v === 'FALSE' ? '#FF6B6B' : (v === 'TRUE' ? '#56D69B' : '#FFFFFF')), font: AT_MONO,
    }));
    return { bg, vals };
  });
  const sp2Foot = T(sp2, 914, 594, '1 >= 4 is FALSE → Loop stops → OUTPUT prints 3!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 4: De Morgan's Range-Logic Repair (demorgan)
  const dmBox = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.violet, 'stroke-width': 4 }, dmBox);
  T(dmBox, 0, -148, 'RANGE LOGIC TRAP · AND vs OR', { size: 24, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Bad box
  E('rect', { x: -322, y: -112, width: 644, height: 84, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 3 }, dmBox);
  T(dmBox, -296, -72, '✗  IF Mark < 0 AND Mark > 100', { size: 22, weight: 800, fill: '#FCA5A5', font: AT_MONO });
  T(dmBox, -296, -42, 'IMPOSSIBLE! No number is both < 0 AND > 100 (always FALSE!)', { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
  // Good Inside (AND)
  E('rect', { x: -322, y: -6, width: 644, height: 78, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, dmBox);
  T(dmBox, -296, 30, '✓  ACCEPT INSIDE:   Mark >= 0 AND Mark <= 100', { size: 21, weight: 800, fill: '#56D69B', font: AT_MONO });
  T(dmBox, -296, 58, 'Both ends must hold simultaneously → use AND!', { size: 18, weight: 700, fill: '#A7F3D0', font: FB });
  // Good Outside (OR)
  E('rect', { x: -322, y: 92, width: 644, height: 78, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: '#FFE45C', 'stroke-width': 3 }, dmBox);
  T(dmBox, -296, 128, '✓  REJECT OUTSIDE:  Mark < 0 OR Mark > 100', { size: 21, weight: 800, fill: '#FFE45C', font: AT_MONO });
  T(dmBox, -296, 156, 'Either side is invalid → use OR!', { size: 18, weight: 700, fill: '#FDE68A', font: FB });

  // SHOWPIECE 3: Surgical 3-Bug Lightest-Weight Patcher (buggy, fix12, fix3)
  const bugPanel = G(d.fg);
  const bugCode = atCodeBox(bugPanel, [
    'Min ← 0',
    'Count ← 1',
    'REPEAT',
    '  INPUT Weight',
    '  IF Weight > Min THEN Min ← Weight ENDIF',
    '  Count ← Count + 1',
    'UNTIL Count = 50',
    'OUTPUT Min',
  ], { x: -355, y: -215, w: 710, h: 356, title: 'SURGICAL AUDIT · LIGHTEST OF 50 POSITIVE WEIGHTS', rowH: 36, fontSize: 18, lineNums: true, stroke: CS11.bad });
  E('rect', { x: -355, y: 152, width: 710, height: 68, rx: 14, fill: '#070C18', stroke: '#334155', 'stroke-width': 2.5 }, bugPanel);
  const bugFoot = T(bugPanel, 0, 194, 'Spot the 3 logic bugs on Lines 1, 5, and 2/7!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Panel 6: Mr Teo's 4-Suspect Debugging Checklist (suspects)
  const cSusp = cs11Steps(d.fg, '4-SUSPECT CIE PAPER 2 DEBUGGING CHECKLIST', [
    ['1. Init',    'Check **Min ← 0** / **Max ← 0** (use **Arr[1]** or **999999**)'],
    ['2. Loops',   'Test **off-by-one** counts (0 vs 1, **<** vs **<=**, 49 vs 50)'],
    ['3. Logic',   'Verify **< vs >** direction and **AND vs OR** range checks'],
    ['4. Inside',  'Check **Total ← 0** / **OUTPUT** not trapped inside loop!'],
  ], { w: 720, stroke: CS11.gold });

  d.shot(0, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('dry1a') - 0.05, { set: 'stage', cast: { trace: { x: 118, y: 480, s: 0.78, mood: 'happy' } } })
    .shot(at('dry1b') - 0.05, { set: 'stage', cast: { trace: { x: 118, y: 480, s: 0.78, mood: 'smug' } } })
    .shot(at('dry2') - 0.05, { set: 'stage', cast: { bit: { x: 118, y: 480, s: 0.78, mood: 'happy' } } })
    .shot(at('demorgan') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('buggy') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('fix12') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('fix3') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('suspects') - 0.05, { conf: 'mr_teo', cast: { mr_teo: { x: 255, y: 450, s: 1.04, mood: 'happy' } } });

  d.pop(cRules, at('rules') + 0.06, end('rules') + 0.2, 780, 385);
  d.pop(dmBox, at('demorgan') + 0.06, end('demorgan') + 0.2, 780, 385);
  d.pop(bugPanel, at('buggy') + 0.06, end('fix3') + 0.2, 780, 390);
  d.pop(cSusp, at('suspects') + 0.06, S.D + 2, 785, 385);

  return t => {
    d.upd(t);

    // SHOWPIECE 1: Trace Table 1 (dry1a + dry1b)
    const showSP1 = t >= at('dry1a') - 0.05 && t < at('dry2') - 0.05;
    op(sp1, showSP1 ? 1 : 0);
    if (showSP1) {
      let step = 0; // 0=init, 1=iter1(14), 2=iter2(29), 3=iter3(18 no update), 4=OUTPUT 29
      if (t < at('dry1b')) {
        const p = clamp((t - at('dry1a')) / Math.max(0.1, end('dry1a') - at('dry1a')));
        step = p < 0.35 ? 0 : 1;
      } else {
        const p = clamp((t - at('dry1b')) / Math.max(0.1, end('dry1b') - at('dry1b')));
        step = p < 0.36 ? 2 : (p < 0.72 ? 3 : 4);
      }
      // Highlight code line
      const codeHi = [0, 4, 4, 3, 7][step];
      sp1Code.hi(codeHi);
      // Cross off consumed inputs
      inChips.forEach((ch, i) => {
        const used = (i === 0 && step >= 1) || (i === 1 && step >= 2) || (i === 2 && step >= 3);
        op(ch.slash, used ? 1 : 0);
        ch.box.setAttribute('stroke', used ? '#475569' : '#38BDF8');
      });
      // Reveal table rows
      ttCells.forEach((r, idx) => {
        const visRow = idx <= Math.min(3, step);
        r.vals.forEach((v, c) => {
          const showCell = visRow && !(idx === 3 && c === 3 && step < 4);
          op(v, showCell ? 1 : 0);
        });
        r.bg.setAttribute('stroke', idx === Math.min(3, step) ? '#FFE45C' : 'none');
        r.bg.setAttribute('stroke-width', 2);
      });
      const notes = [
        ['Init: Best ← 0', 'Always record starting initialisations in top row!'],
        ['Count = 1, Num = 14: 14 > 0 TRUE → Best ← 14', 'Cross off 14 from the input queue!'],
        ['Count = 2, Num = 29: 29 > 14 TRUE → Best ← 29', 'Cross off 29 — new best maximum found!'],
        ['Count = 3, Num = 18: 18 > 29 FALSE!', 'Best unchanged → leave Best cell cleanly BLANK!'],
        ['Loop ends → OUTPUT prints exact value: 29', 'No quotes or extra text in the OUTPUT column!'],
      ];
      setText(ttNote1, notes[step][0]);
      setText(ttNote2, notes[step][1]);
    }

    // SHOWPIECE 2: WHILE X >= 4 (dry2)
    const showSP2 = t >= at('dry2') - 0.05 && t < at('demorgan') - 0.05;
    op(sp2, showSP2 ? 1 : 0);
    if (showSP2) {
      const p = clamp((t - at('dry2')) / Math.max(0.1, end('dry2') - at('dry2')));
      const step = p < 0.22 ? 0 : (p < 0.44 ? 1 : (p < 0.66 ? 2 : (p < 0.84 ? 3 : 4)));
      sp2Code.hi([0, 2, 2, 3, 5][step]);
      wCells.forEach((r, idx) => {
        const vis = idx <= Math.min(3, step);
        r.vals.forEach((v, c) => {
          const ok = vis && !(idx === 3 && c === 3 && step < 4);
          op(v, ok ? 1 : 0);
        });
        r.bg.setAttribute('stroke', idx === Math.min(3, step) ? '#FFE45C' : 'none');
        r.bg.setAttribute('stroke-width', 2);
      });
      op(sp2Foot, step >= 3 ? 1 : 0);
    }

    // SHOWPIECE 3: 3-Bug Lightest-Weight Patcher (buggy, fix12, fix3)
    if (t >= at('buggy') - 0.05 && t < at('suspects') - 0.05) {
      if (t < at('fix12')) {
        bugCode.setLine(0, 'Min ← 0                                    ✗ BUG 1', '#FCA5A5');
        bugCode.setLine(1, 'Count ← 1                                  ✗ BUG 3?', '#FCA5A5');
        bugCode.setLine(4, '  IF Weight > Min THEN Min ← Weight ENDIF  ✗ BUG 2', '#FCA5A5');
        bugCode.setLine(6, 'UNTIL Count = 50                           ✗ 49×!', '#FCA5A5');
        bugCode.hi([0, 1, 4, 6], 'rgba(239,68,68,0.26)');
        setText(bugFoot, 'Find 3 logic errors in this 50-weight lightest finder!');
        bugFoot.setAttribute('fill', '#FCA5A5');
      } else if (t < at('fix3')) {
        const f2 = t >= mid('fix12', 0.48);
        bugCode.setLine(0, 'Min ← 999999   // FIXED! (or 1st weight)   ✓', '#56D69B');
        bugCode.setLine(1, 'Count ← 1                                  ✗ BUG 3?', '#FCA5A5');
        bugCode.setLine(4, f2 ? '  IF Weight < Min THEN Min ← Weight ENDIF  ✓' : '  IF Weight > Min THEN Min ← Weight ENDIF  ✗ BUG 2', f2 ? '#56D69B' : '#FCA5A5');
        bugCode.setLine(6, 'UNTIL Count = 50                           ✗ 49×!', '#FCA5A5');
        bugCode.hi(f2 ? [0, 4] : [0]);
        setText(bugFoot, f2 ? 'Bug 1 fixed (Min ← 999999) · Bug 2 fixed (Weight < Min)!' : 'Bug 1 fixed: Min ← 999999 so positive weights are smaller!');
        bugFoot.setAttribute('fill', '#56D69B');
      } else {
        bugCode.setLine(0, 'Min ← 999999   // FIXED!                   ✓', '#56D69B');
        bugCode.setLine(1, 'Count ← 0      // FIXED! (0..50 = 50×!)    ✓', '#56D69B');
        bugCode.setLine(4, '  IF Weight < Min THEN Min ← Weight ENDIF  ✓', '#56D69B');
        bugCode.setLine(6, 'UNTIL Count = 50   (or Count ← 1..> 50)    ✓', '#56D69B');
        bugCode.hi([1, 6]);
        setText(bugFoot, 'Bug 3 fixed: Count ← 0 (or UNTIL Count > 50) loops all 50×!');
        bugFoot.setAttribute('fill', '#FFE45C');
      }
    }
  };
});

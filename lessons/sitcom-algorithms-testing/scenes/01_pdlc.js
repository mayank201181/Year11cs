/* Scene 1: Computational Thinking, PDLC, Structure Diagrams, Flowcharts & Loop Gates.
   Showpieces: (A) CIE 0478 Flowchart Symbol Kit + Decision Diamond Warning,
               (B) Animated WHILE (Pre-Condition, 0+ runs) vs REPEAT..UNTIL (Post-Condition, >=1 run) Loop Gates! */
scene('pdlc', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('trace'); d.who('priya'); d.who('gate'); d.who('bit');

  // Panel 1: Singapore MRT Abstraction visual (ct)
  const mrtBox = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, mrtBox);
  T(mrtBox, 0, -148, 'COMPUTATIONAL THINKING · SINGAPORE MRT MAP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: messy curved geography
  E('rect', { x: -322, y: -116, width: 280, height: 220, rx: 14, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2.5 }, mrtBox);
  T(mrtBox, -182, -84, 'REAL TRACKS (CLUTTERED)', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  E('path', { d: 'M-292,62 C-260,-30 -210,75 -170,-18 C-135,-70 -95,48 -68,-44', fill: 'none', stroke: '#EF4444', 'stroke-width': 4.5, 'stroke-dasharray': '7 5' }, mrtBox);
  E('path', { d: 'M-282,-36 C-220,-10 -195,70 -120,42 C-90,30 -78,66 -62,54', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, opacity: 0.6 }, mrtBox);
  T(mrtBox, -182, 86, 'Streets, bends, true km', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Arrow between
  arrow(mrtBox, -28, -8, 28, -8, { color: '#FFE45C', width: 5 });
  // Right: clean schematic MRT map
  E('rect', { x: 42, y: -116, width: 280, height: 220, rx: 14, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 3 }, mrtBox);
  T(mrtBox, 182, -84, 'ABSTRACTION (SCHEMATIC)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M72,36 L146,36 L202,-20 L292,-20', fill: 'none', stroke: '#22C55E', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, mrtBox);
  E('path', { d: 'M146,-46 L146,66', fill: 'none', stroke: '#EF4444', 'stroke-width': 7, 'stroke-linecap': 'round' }, mrtBox);
  [[72, 36], [146, 36], [202, -20], [292, -20], [146, -46], [146, 66]].forEach(([sx, sy]) => {
    E('circle', { cx: sx, cy: sy, r: 8, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 3 }, mrtBox);
  });
  T(mrtBox, 182, 86, 'Stations & interchanges ONLY', { size: 17, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(mrtBox, 0, 152, 'Strip clutter so problems solve in clean, finite steps!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Panel 2: Abstraction vs Decomposition + Structure Diagram (absdec)
  const sdBox = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, sdBox);
  T(sdBox, 0, -170, 'DECOMPOSITION · TOP-DOWN STRUCTURE DIAGRAM', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Top node
  E('rect', { x: -135, y: -144, width: 270, height: 46, rx: 10, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 3 }, sdBox);
  T(sdBox, 0, -114, 'Exam Grading System', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Tree lines level 1
  E('path', { d: 'M0,-98 L0,-72 M-220,-72 L220,-72 M-220,-72 L-220,-48 M0,-72 L0,-48 M220,-72 L220,-48', fill: 'none', stroke: '#94A3B8', 'stroke-width': 3 }, sdBox);
  [[-220, 'Input Marks'], [0, 'Process Stats'], [220, 'Output Report']].forEach(([cx, lbl]) => {
    E('rect', { x: cx - 94, y: -48, width: 188, height: 44, rx: 9, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2.5 }, sdBox);
    T(sdBox, cx, -20, lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  });
  // Tree lines level 2 under Process Stats
  E('path', { d: 'M0,-4 L0,22 M-110,22 L110,22 M-110,22 L-110,44 M110,22 L110,44', fill: 'none', stroke: '#94A3B8', 'stroke-width': 3 }, sdBox);
  [[-110, 'Calc Average'], [110, 'Find Max / Min']].forEach(([cx, lbl]) => {
    E('rect', { x: cx - 96, y: 44, width: 192, height: 42, rx: 9, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 2.5 }, sdBox);
    T(sdBox, cx, 71, lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#A7F3D0' });
  });
  // Bottom comparison strip
  E('rect', { x: -328, y: 112, width: 656, height: 78, rx: 14, fill: '#070C18', stroke: '#334155', 'stroke-width': 2 }, sdBox);
  T(sdBox, 0, 144, 'ABSTRACTION = hide irrelevant detail (keep essentials)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sdBox, 0, 174, 'DECOMPOSITION = split big system into testable sub-systems', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Panel 3: Iterative PDLC 4 Stages (pdlc4)
  const pdlcBox = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, pdlcBox);
  T(pdlcBox, 0, -170, 'ITERATIVE PDLC · A-D-C-T', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const PDLC_STAGES = [
    ['1. ANALYSIS', 'Abstraction, decomposition, requirements spec', '#F5B731'],
    ['2. DESIGN',   'Structure diagrams, flowcharts, pseudocode', '#56D69B'],
    ['3. CODING',   'Write high-level code & iterative module tests', '#A78BFA'],
    ['4. TESTING',  'Trace tables + Normal/Abnormal/Extreme/Boundary', '#F06A8A'],
  ];
  const pdlcRows = PDLC_STAGES.map(([st, desc, col], i) => {
    const yy = -108 + i * 76;
    const rg = G(pdlcBox);
    const box = E('rect', { x: -322, y: yy - 28, width: 575, height: 56, rx: 12, fill: '#0F172A', stroke: col, 'stroke-width': 3 }, rg);
    T(rg, -304, yy + 7, st, { size: 20, weight: 800, fill: col });
    T(rg, -148, yy + 7, desc, { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
    if (i < 3) E('path', { d: `M-40,${yy + 28} L-40,${yy + 48}`, stroke: '#94A3B8', 'stroke-width': 3 }, rg);
    return box;
  });
  // Iterative feedback arrow on the right
  E('path', { d: 'M258,120 C318,120 318,-108 258,-108', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, pdlcBox);
  E('polygon', { points: '254,-108 270,-116 270,-100', fill: '#FF6B6B' }, pdlcBox);
  const iterT = T(pdlcBox, 304, 12, 'LOOP', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pdlcBox, 0, 184, 'Hook: Architects Design Before Carpenters Test (A-D-C-T)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 4: Smart Canteen App worked mapping (stages)
  const cCanteen = cs11Steps(d.fg, 'SMART CANTEEN APP · PDLC MAPPING', [
    ['Analysis', 'Interview staff; drop table colours (**abstraction**)'],
    ['Design',   '**Structure diagram**, **flowcharts**, **pseudocode**'],
    ['Coding',   'Build Order Menu, Balance Check & Kitchen modules'],
    ['Testing',  'Bugs found? **Loop back** to refine Design/Analysis!'],
  ], { w: 710, stroke: CS11.good });

  // Panel 5 (SHOWPIECE A): 5 Standard CIE 0478 Flowchart Symbols (shapes)
  const fcBox = G(d.fg);
  E('rect', { x: -362, y: -222, width: 724, height: 444, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, fcBox);
  T(fcBox, 0, -178, 'FIVE STANDARD CIE 0478 FLOWCHART SYMBOLS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fcShapes = [];
  const f1 = atFlowShape(fcBox, 'term', 'START / STOP', { w: 186, h: 52, size: 18 }); tr(f1, -225, -86);
  T(fcBox, -225, -36, 'Terminator (Oval)', { size: 18, weight: 800, anchor: 'middle', fill: '#FBCFE8' });
  fcShapes.push(f1);

  const f2 = atFlowShape(fcBox, 'io', 'INPUT / OUTPUT', { w: 196, h: 52, size: 17 }); tr(f2, 0, -86);
  T(fcBox, 0, -36, 'Parallelogram (I/O)', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  fcShapes.push(f2);

  const f3 = atFlowShape(fcBox, 'proc', 'Total ← Total + X', { w: 194, h: 52, size: 17 }); tr(f3, 228, -86);
  T(fcBox, 228, -36, 'Process (Rectangle)', { size: 18, weight: 800, anchor: 'middle', fill: '#A7F3D0' });
  fcShapes.push(f3);

  const f4 = atFlowShape(fcBox, 'dec', 'Mark >= 50?', { w: 204, h: 92, size: 18 }); tr(f4, -155, 62);
  E('line', { x1: -53, y1: 62, x2: -10, y2: 62, stroke: '#56D69B', 'stroke-width': 3.5 }, fcBox);
  T(fcBox, -32, 50, 'Yes', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -155, y1: 108, x2: -155, y2: 142, stroke: '#FF6B6B', 'stroke-width': 3.5 }, fcBox);
  T(fcBox, -132, 134, 'No', { size: 17, weight: 800, fill: '#FF6B6B' });
  T(fcBox, -155, 174, 'Decision Diamond (Yes/No!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  fcShapes.push(f4);

  const f5 = atFlowShape(fcBox, 'sub', 'CheckValid(X)', { w: 218, h: 62, size: 17 }); tr(f5, 165, 62);
  T(fcBox, 165, 128, 'Subroutine (Double Bars)', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(fcBox, 165, 156, 'Pre-defined procedure/function', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  fcShapes.push(f5);

  // Panel 6: Decision Diamond & Flowchart Rules (diamond)
  const diaBox = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, diaBox);
  T(diaBox, 0, -148, 'FLOWCHART EXAM RULES · ZERO DROPPED MARKS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Bad vs Good I/O
  E('rect', { x: -325, y: -116, width: 290, height: 215, rx: 14, fill: '#0F172A', stroke: '#FF6B6B', 'stroke-width': 2.5 }, diaBox);
  T(diaBox, -180, -82, 'NEVER RECTANGLE FOR I/O', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const badR = atFlowShape(diaBox, 'proc', 'INPUT Score', { w: 168, h: 44, size: 17, stroke: '#FF6B6B', fill: 'rgba(239,68,68,0.16)', textCol: '#FCA5A5' }); tr(badR, -200, -26);
  const bx1 = cross(diaBox, 14, '#FF6B6B'); tr(bx1, -86, -26);
  const okIO = atFlowShape(diaBox, 'io', 'INPUT Score', { w: 176, h: 46, size: 17 }); tr(okIO, -200, 46);
  const bt1 = tick(diaBox, 15, '#56D69B'); tr(bt1, -86, 46);
  // Right: Diamond with Yes/No + Upward Loop Arrow
  E('rect', { x: -10, y: -116, width: 335, height: 215, rx: 14, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 2.5 }, diaBox);
  T(diaBox, 158, -82, 'UPWARD ARROW = LOOP!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const dLoop = atFlowShape(diaBox, 'dec', 'Count = 10?', { w: 176, h: 78, size: 17 }); tr(dLoop, 148, 2);
  // Upward loop line (No)
  E('path', { d: 'M60,2 L20,2 L20,-54 L148,-54 L148,-37', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, diaBox);
  E('polygon', { points: '148,-35 141,-47 155,-47', fill: '#FFE45C' }, diaBox);
  T(diaBox, 42, -10, 'No', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Downward exit (Yes)
  E('line', { x1: 148, y1: 41, x2: 148, y2: 84, stroke: '#56D69B', 'stroke-width': 3.5 }, diaBox);
  E('polygon', { points: '148,88 141,76 155,76', fill: '#56D69B' }, diaBox);
  T(diaBox, 178, 70, 'Yes', { size: 17, weight: 800, fill: '#56D69B' });
  T(diaBox, 0, 148, '1 arrow IN, 2 labelled exits OUT (Yes/No) + arrowheads!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Panel 7: CIE Pseudocode Syntax Essentials (pseudo)
  const cPseudo = cs11Steps(d.fg, 'CIE 0478 PSEUDOCODE SYNTAX ESSENTIALS', [
    ['Assign  ←',  'Total ← 0   (left arrow, NOT = or ==)'],
    ['Compare',    '**=** equals · **<>** not equal (Python uses !=)'],
    ['Boolean',    'Uppercase **AND**, **OR**, **NOT** · **IF..ENDIF**'],
    ['Arrays',     '**1-based** in CIE: **Arr[1]** (Python starts at 0!)'],
  ], { w: 710, stroke: CS11.accent });

  // Panel 8: CASE OF & FOR count-controlled (loops)
  const cLoops = cs11Compare(d.fg,
    { title: 'CASE OF (Multi-Way)', body: 'Clean alternative to nested IFs:\n**CASE OF** Grade\n  \'A\' : OUTPUT "Top"\n  **OTHERWISE** : OUTPUT "Try"\n**ENDCASE**', col: CS11.violet },
    { title: 'FOR (Count-Controlled)', body: 'Runs an **exact known** count:\n**FOR** Count ← 1 **TO** 10\n  Total ← Total + Num\n**NEXT** Count\n(Always 10 loops here!)', col: CS11.accent },
    { w: 720 }
  );

  // Panel 9 (SHOWPIECE B): Animated WHILE vs REPEAT..UNTIL Loop Gate Comparison (while_rep)
  const gateComp = G(d.fg);
  E('rect', { x: -362, y: -222, width: 724, height: 444, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, gateComp);
  T(gateComp, 0, -178, 'CONDITION-CONTROLLED LOOP GATES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: WHILE (Pre-Condition)
  E('rect', { x: -336, y: -148, width: 322, height: 344, rx: 16, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, gateComp);
  T(gateComp, -175, -112, 'WHILE … DO … ENDWHILE', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gateComp, -175, -84, 'PRE-CONDITION (Checks at TOP)', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const wDec = atFlowShape(gateComp, 'dec', 'Cond TRUE?', { w: 162, h: 68, size: 16 }); tr(wDec, -175, -18);
  const wBody = atFlowShape(gateComp, 'proc', 'Loop Body', { w: 144, h: 44, size: 17 }); tr(wBody, -175, 76);
  // Arrows for WHILE
  E('line', { x1: -175, y1: 16, x2: -175, y2: 52, stroke: '#56D69B', 'stroke-width': 3 }, gateComp);
  T(gateComp, -148, 40, 'Yes', { size: 15, weight: 800, fill: '#56D69B' });
  E('path', { d: 'M-247,76 L-298,76 L-298,-18 L-256,-18', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3 }, gateComp);
  E('path', { d: 'M-94,-18 L-42,-18 L-42,126', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3 }, gateComp);
  T(gateComp, -68, -28, 'No', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const wDot = E('circle', { r: 9, fill: '#FFE45C', stroke: '#0B1020', 'stroke-width': 2.5 }, gateComp);
  E('rect', { x: -316, y: 132, width: 282, height: 48, rx: 10, fill: 'rgba(56,189,248,0.16)' }, gateComp);
  T(gateComp, -175, 163, 'Runs 0 OR MORE times!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: REPEAT..UNTIL (Post-Condition)
  E('rect', { x: 14, y: -148, width: 322, height: 344, rx: 16, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 3 }, gateComp);
  T(gateComp, 175, -112, 'REPEAT … UNTIL', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gateComp, 175, -84, 'POST-CONDITION (Checks at BOTTOM)', { size: 17, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  const rBody = atFlowShape(gateComp, 'proc', 'Loop Body', { w: 144, h: 44, size: 17 }); tr(rBody, 175, -24);
  const rDec = atFlowShape(gateComp, 'dec', 'Cond TRUE?', { w: 162, h: 68, size: 16 }); tr(rDec, 175, 68);
  // Arrows for REPEAT
  E('line', { x1: 175, y1: -2, x2: 175, y2: 34, stroke: '#56D69B', 'stroke-width': 3 }, gateComp);
  E('path', { d: 'M94,68 L48,68 L48,-24 L103,-24', fill: 'none', stroke: '#F5B731', 'stroke-width': 3 }, gateComp);
  T(gateComp, 72, 56, 'No', { size: 15, weight: 800, anchor: 'middle', fill: '#F5B731' });
  E('path', { d: 'M256,68 L302,68 L302,126', fill: 'none', stroke: '#56D69B', 'stroke-width': 3 }, gateComp);
  T(gateComp, 282, 56, 'Yes', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const rDot = E('circle', { r: 9, fill: '#56D69B', stroke: '#0B1020', 'stroke-width': 2.5 }, gateComp);
  E('rect', { x: 34, y: 132, width: 282, height: 48, rx: 10, fill: 'rgba(86,214,155,0.16)' }, gateComp);
  T(gateComp, 175, 163, 'ALWAYS runs AT LEAST 1×!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('absdec') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('pdlc4') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('stages') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'happy' } } })
    .shot(at('shapes') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('diamond') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('pseudo') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('loops') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('whilerep') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'smug' } } });

  d.pop(mrtBox, at('ct') + 0.06, end('ct') + 0.2, 780, 385);
  d.pop(sdBox, at('absdec') + 0.06, end('absdec') + 0.2, 780, 390);
  d.pop(pdlcBox, at('pdlc4') + 0.06, end('pdlc4') + 0.2, 780, 390);
  d.pop(cCanteen, at('stages') + 0.06, end('stages') + 0.2, 785, 385);
  d.pop(fcBox, at('shapes') + 0.06, end('shapes') + 0.2, 780, 390);
  d.pop(diaBox, at('diamond') + 0.06, end('diamond') + 0.2, 780, 385);
  d.pop(cPseudo, at('pseudo') + 0.06, end('pseudo') + 0.2, 785, 385);
  d.pop(cLoops, at('loops') + 0.06, end('loops') + 0.2, 780, 385);
  d.pop(gateComp, at('whilerep') + 0.06, S.D + 2, 780, 390);

  return t => {
    d.upd(t);
    // Highlight PDLC stages progressively
    if (t >= at('pdlc4') && t < at('stages')) {
      const p = clamp((t - at('pdlc4')) / Math.max(0.1, end('pdlc4') - at('pdlc4')));
      const hi = Math.min(3, Math.floor(p * 4.2));
      pdlcRows.forEach((b, i) => b.setAttribute('fill', i === hi ? 'rgba(245,183,49,0.14)' : '#0F172A'));
      op(iterT, 0.5 + 0.5 * wave(t, 0.9));
    }
    // Highlight each of the 5 flowchart symbols on cue
    if (t >= at('shapes') && t < at('diamond')) {
      const p = clamp((t - at('shapes')) / Math.max(0.1, end('shapes') - at('shapes')));
      const hi = Math.min(4, Math.floor(p * 5));
      fcShapes.forEach((sh, i) => sh.setHi(i === hi));
    }
    // Animate token dot cycling through WHILE (top test -> exit) vs REPEAT (body first -> bottom test)
    if (t >= at('whilerep') - 0.05) {
      const ph = ((t - at('whilerep')) * 0.45) % 1;
      // WHILE dot: top test (-175,-18) -> either exits right if false! Show top test -> body -> loop back
      const wx = ph < 0.35 ? lerp(-175, -175, ph / 0.35) : (ph < 0.65 ? lerp(-175, -298, (ph - 0.35) / 0.3) : lerp(-298, -175, (ph - 0.65) / 0.35));
      const wy = ph < 0.35 ? lerp(-18, 76, ph / 0.35) : (ph < 0.65 ? 76 : lerp(76, -18, (ph - 0.65) / 0.35));
      tr(wDot, wx, wy);
      // REPEAT dot: starts at body (175,-24) -> bottom test (175,68) -> loops back left
      const rx = ph < 0.35 ? 175 : (ph < 0.65 ? lerp(175, 48, (ph - 0.35) / 0.3) : lerp(48, 175, (ph - 0.65) / 0.35));
      const ry = ph < 0.35 ? lerp(-24, 68, ph / 0.35) : (ph < 0.65 ? 68 : lerp(68, -24, (ph - 0.65) / 0.35));
      tr(rDot, rx, ry);
      const repFocus = t >= mid('whilerep', 0.46);
      wDec.setHi(!repFocus);
      rDec.setHi(repFocus);
    }
  };
});

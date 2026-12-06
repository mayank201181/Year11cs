/* Scene 2: High/Low-Level Languages, Compilers vs Interpreters & IDEs.
   Showpiece: Animated Compiler vs Interpreter vs Assembler Factory Line + Live Prettyprint IDE panel. */
scene('translators', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('gate'); d.who('mr_teo'); d.who('priya'); d.who('bit'); d.who('trace');

  // 1. HLL vs Assembly compare
  const cLevels = cs11Compare(d.fg,
    { title: 'HIGH-LEVEL (HLL)', body: 'English-like (**if score >= 50**)\n• **Portable** across CPUs\n• **1-to-many** · Easy to debug', col: CS11.accent },
    { title: 'LOW-LEVEL ASSEMBLY', body: 'Mnemonics (**LDA, ADD, STO**)\n• **CPU-dependent** · **1-to-1**\n• Direct hardware register control', col: CS11.good },
    { w: 740 }
  );

  // 2. Assembler 1-to-1 Microcontroller Rig (32 KiB ROM washing machine)
  const asmRig = G(d.fg);
  E('rect', { x: -370, y: -210, width: 740, height: 420, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, asmRig);
  T(asmRig, 0, -166, 'ASSEMBLER (1-TO-1) · WASHING MACHINE CHIP (32 KiB ROM)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const asmRows = [
    ['LDA #5', '00100101', 'Load cycle code'],
    ['ADD 20', '01010100', 'Check temp offset'],
    ['STO 80', '10010000', 'Open water valve'],
  ].map(([mn, bin, desc], i) => {
    const rg = G(asmRig); tr(rg, 0, -76 + i * 84);
    E('rect', { x: -335, y: -28, width: 146, height: 56, rx: 12, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 2.5 }, rg);
    T(rg, -262, 8, mn, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    arrow(rg, -182, 0, -118, 0, { color: '#56D69B', width: 4 });
    E('rect', { x: -112, y: -28, width: 174, height: 56, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, rg);
    T(rg, -25, 8, bin, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(rg, 82, 8, desc, { size: 20, weight: 700, fill: '#CBD5E1', font: FB });
    return rg;
  });
  T(asmRig, 0, 174, 'Compact memory footprint · Fastest execution · Direct register access', { size: 20, weight: 700, anchor: 'middle', fill: '#A5F3FC', font: FB });

  // 3. NovaGames 50,000-line game dilemma card
  const cStudio = cs11Card(d.fg, '**NOVAGAMES 50,000-LINE GAME DILEMMA:**\n• **During coding:** Stop immediately on the exact buggy line!\n• **At commercial launch:** Run fast + **hide secret source code**!\nOne translator cannot do both ideally.', { w: 710, size: 27, stroke: CS11.gold, tab: 'CASE STUDY', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 4. SHOWPIECE: Compiler vs Interpreter Factory Line
  const fac = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, fac);
  const facHead = T(fac, 0, -182, 'COMPILER VS INTERPRETER FACTORY LINE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top Lane: Compiler
  const compLane = G(fac); tr(compLane, 0, -68);
  const compBg = E('rect', { x: -346, y: -74, width: 692, height: 148, rx: 18, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, compLane);
  T(compLane, -326, -42, 'COMPILER (WHOLE PROGRAM AT ONCE)', { size: 20, weight: 800, fill: '#38BDF8' });
  E('rect', { x: -326, y: -22, width: 152, height: 68, rx: 12, fill: '#1E293B', stroke: '#93C5FD', 'stroke-width': 2 }, compLane);
  T(compLane, -250, 8, '50,000 Lines', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(compLane, -250, 32, 'HLL Source', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const compA1 = arrow(compLane, -166, 12, -96, 12, { color: '#38BDF8', width: 4 });
  E('rect', { x: -88, y: -22, width: 168, height: 68, rx: 12, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3 }, compLane);
  T(compLane, -4, 8, 'COMPILER', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(compLane, -4, 32, 'Full error list', { size: 16, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  const compA2 = arrow(compLane, 88, 12, 156, 12, { color: '#56D69B', width: 4 });
  const exeBox = G(compLane); tr(exeBox, 244, 12);
  E('rect', { x: -80, y: -34, width: 160, height: 68, rx: 12, fill: 'rgba(86,214,155,0.2)', stroke: '#56D69B', 'stroke-width': 3 }, exeBox);
  T(exeBox, 0, -4, 'GAME.EXE', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(exeBox, 0, 22, 'Fast · Standalone', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const compOrb = E('circle', { cx: -250, cy: 12, r: 11, fill: '#38BDF8' }, compLane);

  // Bottom Lane: Interpreter
  const intLane = G(fac); tr(intLane, 0, 108);
  const intBg = E('rect', { x: -346, y: -74, width: 692, height: 148, rx: 18, fill: '#0F172A', stroke: '#F5B731', 'stroke-width': 3 }, intLane);
  T(intLane, -326, -42, 'INTERPRETER (LINE-BY-LINE EXECUTION)', { size: 20, weight: 800, fill: '#FFE45C' });
  const lineBoxes = ['Line 1 ✓', 'Line 2 ✓', 'Line 3 ✗'].map((lbl, i) => {
    const lb = G(intLane); tr(lb, -268 + i * 120, 14);
    const bad = i === 2;
    const rect = E('rect', { x: -54, y: -30, width: 108, height: 60, rx: 12, fill: bad ? 'rgba(255,107,107,0.22)' : '#1E293B', stroke: bad ? '#FF6B6B' : '#56D69B', 'stroke-width': 2.5 }, lb);
    T(lb, 0, 8, lbl, { size: 19, weight: 800, anchor: 'middle', fill: bad ? '#FCA5A5' : '#56D69B' });
    return { lb, rect };
  });
  const haltPill = chip(intLane, 'HALTS AT 1ST ERROR!', { size: 18, fill: '#B91C1C', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(haltPill, 186, -2);
  T(intLane, 186, 42, 'No .exe · Needed every run', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // 5. IDE Features steps
  const ideSteps = cs11Steps(d.fg, 'INTEGRATED DEVELOPMENT ENVIRONMENT (IDE)', [
    ['EDITOR', 'Write & edit **source code** in one window'],
    ['TRANSLATE', 'Built-in **interpreter** and/or **compiler**'],
    ['ERRORS', 'Underlines **syntax errors** & line numbers'],
    ['COMPLETE', 'Suggests identifiers & closes brackets'],
    ['CORRECT', 'Auto-fixes minor typos in **keywords**'],
  ], { w: 745, stroke: CS11.accent });

  // 6. Runtime environment & debugger card
  const cDebug = cs11Card(d.fg, '**IDE RUNTIME ENVIRONMENT & DEBUGGER:**\n• **Single-stepping:** execute one line at a time\n• **Breakpoints:** pause execution at a chosen line\n• **Variable watch window:** inspect live values as code runs!', { w: 710, size: 27, stroke: CS11.good, tab: 'FEATURE 6: DEBUGGER', tabCol: '#15803D', boldFill: '#56D69B' });

  // 7. Prettyprinting visual + NOT A PRINTER stamp
  const prettyRig = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, prettyRig);
  T(prettyRig, 0, -132, 'IDE FEATURE 7: PRETTYPRINTING (ON SCREEN!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -96, width: 630, height: 184, rx: 14, fill: '#050914', stroke: '#334155', 'stroke-width': 3 }, prettyRig);
  T(prettyRig, -285, -48, '# Colour-coded keywords + automatic indentation', { size: 21, weight: 700, fill: '#94A3B8', font: FB });
  T(prettyRig, -285, -4, '**if** score >= 50:', { size: 25, weight: 800, fill: '#FFFFFF', boldFill: '#C4B5FD' });
  T(prettyRig, -235, 38, '**print**("Passed CIE Paper 1!")', { size: 25, weight: 800, fill: '#56D69B', boldFill: '#38BDF8' });
  T(prettyRig, -285, 74, '→ Indent guide shows code block structure clearly!', { size: 19, weight: 700, fill: '#F5B731', font: FB });
  T(prettyRig, 0, 134, 'Zero paper · Zero laser printers · Pure screen readability!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const stmpPrint = cs11Stamp(d.fg, 'NOT A PRINTER!', '#EF4444');

  d.shot(0, { set: 'room', cast: { gate: { x: 200, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('asm') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('studio') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'neutral' } } })
    .shot(at('comp') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('interp') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('ide1') - 0.05, { set: 'room', cast: { priya: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ide2') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('pretty') - 0.05, { set: 'room', cast: { mr_teo: { x: 200, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.shake(at('pretty') + 0.1, 7);
  d.pop(cLevels, at('levels') + 0.08, end('levels') + 0.2, 775, 380);
  d.pop(asmRig, at('asm') + 0.08, end('asm') + 0.2, 775, 385);
  d.pop(cStudio, at('studio') + 0.08, end('studio') + 0.2, 785, 380);
  d.pop(ideSteps, at('ide1') + 0.08, end('ide1') + 0.2, 775, 385);
  d.pop(cDebug, at('ide2') + 0.08, end('ide2') + 0.2, 785, 380);
  d.pop(prettyRig, at('pretty') + 0.08, end('pretty') + 0.25, 775, 395);
  d.pop(stmpPrint, at('pretty') + 0.12, mid('pretty', 0.45), 775, 195);

  return t => {
    d.upd(t);
    if (t >= at('asm') && t < at('studio')) {
      const p = clamp((t - at('asm')) / Math.max(0.1, end('asm') - at('asm')));
      asmRows.forEach((rg, i) => op(rg, P(p, i * 0.24, 0.2, linear)));
    }
    const inFac = t >= at('comp') - 0.05 && t < at('ide1') - 0.05;
    op(fac, inFac ? 1 : 0);
    if (inFac) {
      tr(fac, 775, 385);
      if (t < at('interp')) {
        const p = clamp((t - at('comp')) / Math.max(0.1, end('comp') - at('comp')));
        setText(facHead, 'COMPILER: WHOLE PROGRAM → STANDALONE EXECUTABLE');
        op(compLane, 1); op(intLane, 0.28);
        compBg.setAttribute('stroke-width', '4.5');
        attr(compOrb, 'cx', lerp(-164, 152, ease(clamp(p / 0.72))));
        op(compOrb, p > 0.04 && p < 0.70 ? 1 : 0);
        op(exeBox, P(p, 0.45, 0.25, pop));
        lineBoxes.forEach(x => op(x.lb, 0.4));
        op(haltPill, 0.3);
      } else {
        const p = clamp((t - at('interp')) / Math.max(0.1, end('interp') - at('interp')));
        setText(facHead, 'INTERPRETER: LINE-BY-LINE · HALTS ON FIRST ERROR');
        op(compLane, 0.28); op(intLane, 1);
        compBg.setAttribute('stroke-width', '2.5');
        intBg.setAttribute('stroke-width', '4.5');
        op(compOrb, 0);
        lineBoxes.forEach((x, i) => op(x.lb, P(p, i * 0.22, 0.18, pop)));
        op(haltPill, P(p, 0.56, 0.22, pop));
      }
    }
    if (t >= at('ide1') && t < at('ide2')) {
      const p = clamp((t - at('ide1')) / Math.max(0.1, end('ide1') - at('ide1')));
      ideSteps.step(1 + p * 5);
    }
    if (t >= at('pretty') && t < end('pretty') + 0.2) stmpPrint.set(P(t, at('pretty') + 0.12, 0.32, linear));
  };
});

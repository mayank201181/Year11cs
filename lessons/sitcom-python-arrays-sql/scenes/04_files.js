/* Scene 4: File handling & maintainable code.
   Showpiece: Volatile RAM vs Non-Volatile Secondary Storage + Animated File-Handling Lifecycle Pipeline
   (OPENFILE -> READFILE/WRITEFILE -> CLOSEFILE) with flashing WRITE WIPE ALERT! and 4-pillar Maintainable Code checklist. */
scene('files', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('bit'); d.who('mr_teo'); d.who('priya'); d.who('gate');

  // 1. Volatile RAM vs Non-Volatile Secondary Storage
  const ramBox = G(d.fg);
  E('rect', { x: -370, y: -205, width: 740, height: 410, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.accent, 'stroke-width': 4 }, ramBox);
  T(ramBox, 0, -160, 'WHY TEXT FILES? VOLATILE RAM vs SECONDARY STORAGE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: RAM (fades out)
  const ramSide = G(ramBox); tr(ramSide, -176, 18);
  E('rect', { x: -162, y: -140, width: 324, height: 280, rx: 16, fill: '#220D14', stroke: '#EF4444', 'stroke-width': 3 }, ramSide);
  T(ramSide, 0, -104, 'VOLATILE RAM', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ramSide, 0, -72, 'Variables & Arrays', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const ramData = G(ramSide);
  E('rect', { x: -130, y: -44, width: 260, height: 84, rx: 10, fill: '#070C18', stroke: '#475569', 'stroke-width': 2 }, ramData);
  T(ramData, 0, -10, 'Scores = [72, 88, 95]', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ramData, 0, 22, 'Health = 100', { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const ramOff = T(ramSide, 0, 80, 'Power off / exit → LOST!', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(ramSide, 0, 114, 'Cleared when program ends', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Secondary storage (stays glowing)
  const diskSide = G(ramBox); tr(diskSide, 176, 18);
  E('rect', { x: -162, y: -140, width: 324, height: 280, rx: 16, fill: '#072219', stroke: '#22C55E', 'stroke-width': 3.5 }, diskSide);
  T(diskSide, 0, -104, 'NON-VOLATILE STORAGE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(diskSide, 0, -72, 'Text Files on Disk', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -130, y: -44, width: 260, height: 84, rx: 10, fill: '#070C18', stroke: '#22C55E', 'stroke-width': 2.5 }, diskSide);
  T(diskSide, 0, -10, 'savegame.txt', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(diskSide, 0, 22, 'Survives power-off & reload', { size: 17, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(diskSide, 0, 80, 'Saved Permanently ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(diskSide, 0, 114, 'Reusable across runs & apps', { size: 17, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // 2. SHOWPIECE: Animated File-Handling Open -> Read/Write -> Close Lifecycle Pipeline
  const pipeBox = G(d.fg);
  E('rect', { x: -376, y: -232, width: 752, height: 464, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.gold, 'stroke-width': 4 }, pipeBox);
  const pHead = T(pipeBox, 0, -188, 'FILE LIFECYCLE: OPENFILE → READ / WRITE → CLOSEFILE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 Pipeline Nodes across top (y = -104)
  const makeNode = (x, num, label, sub, col) => {
    const g = G(pipeBox); tr(g, x, -104);
    const box = E('rect', { x: -102, y: -48, width: 204, height: 96, rx: 14, fill: '#070C18', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -18, num, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 10, label, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 34, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    return { g, box };
  };
  const nOpen = makeNode(-244, 'STEP 1', 'OPENFILE', 'READ or WRITE', '#38BDF8');
  const nRW = makeNode(0, 'STEP 2', 'READ / WRITE', 'LineText stream', '#F5B731');
  const nClose = makeNode(244, 'STEP 3', 'CLOSEFILE', 'Flush & unlock', '#22C55E');
  const a1 = arrow(pipeBox, -138, -104, -106, -104, { color: CS11.accent, width: 4 });
  const a2 = arrow(pipeBox, 106, -104, 138, -104, { color: CS11.good, width: 4 });

  // Sub-panel A: Quartet CIE vs Python syntax
  const subQuart = G(pipeBox);
  E('rect', { x: -348, y: -32, width: 696, height: 242, rx: 16, fill: '#070C18', stroke: '#334155', 'stroke-width': 2.5 }, subQuart);
  T(subQuart, -165, 2, 'CIE 0478 PSEUDOCODE', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(subQuart, 175, 2, 'PYTHON EQUIVALENT', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 8, y1: -18, x2: 8, y2: 196, stroke: '#334155', 'stroke-width': 2 }, subQuart);
  const QROWS = [
    ['OPENFILE "scores.txt" FOR READ', 'f = open("scores.txt", "r")'],
    ['READFILE "scores.txt", LineText', 'line = f.readline().strip()'],
    ['OPENFILE "out.txt" FOR WRITE', 'f = open("out.txt", "w")'],
    ['WRITEFILE "out.txt", LineText', 'f.write(line + "\\n")'],
    ['CLOSEFILE "out.txt"', 'f.close()  or  with open(...) as f:'],
  ];
  QROWS.forEach(([cie, py], i) => {
    const yy = 36 + i * 38;
    T(subQuart, -332, yy, cie, { size: 16, weight: 800, fill: '#E2E8F0' });
    T(subQuart, 22, yy, py, { size: 16, weight: 700, fill: '#86EFAC', font: FB });
  });

  // Sub-panel B: WRITE OVERWRITES! WIPE ALERT!
  const subWipe = G(pipeBox);
  const wipeGlow = E('rect', { x: -348, y: -32, width: 696, height: 242, rx: 16, fill: 'rgba(185,28,28,0.2)', stroke: '#EF4444', 'stroke-width': 4 }, subWipe);
  const wipeBadge = chip(subWipe, 'WRITE MODE OVERWRITES FROM SCRATCH!', { size: 22, fill: '#B91C1C', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  tr(wipeBadge, 0, 8);
  T(subWipe, -172, 68, 'FOR WRITE  /  Python "w"', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(subWipe, -172, 100, 'Wipes existing file to 0 bytes!\nCreates a fresh file from line 1.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(subWipe, 172, 68, 'APPEND  /  Python "a"', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(subWipe, 172, 100, 'Preserves old records!\nAdds new lines at the very end.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -334, y: 146, width: 668, height: 48, rx: 10, fill: '#070C18', stroke: '#F5B731', 'stroke-width': 2.5 }, subWipe);
  T(subWipe, 0, 177, 'QUOTE RULE: Wrap "data.txt" in double quotes in EVERY CIE command!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Sub-panel C: CLOSEFILE safety lock
  const subClose = G(pipeBox);
  E('rect', { x: -348, y: -32, width: 696, height: 242, rx: 16, fill: '#062118', stroke: '#22C55E', 'stroke-width': 3.5 }, subClose);
  T(subClose, 0, 12, 'WHY CLOSEFILE (OR Python with open...) IS MANDATORY', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cReasons = [
    '1. Flushes buffered writes safely from RAM onto disk',
    '2. Prevents incomplete writes and data corruption',
    '3. Releases the OS file lock so other programs can access it',
  ];
  cReasons.forEach((r, i) => {
    T(subClose, -322, 64 + i * 48, '✓  ' + r, { size: 19, weight: 700, fill: i === 0 ? '#FFE45C' : '#FFFFFF', font: FB });
  });

  // 3. Maintainable Code 4-Mark Checklist
  const cMaint = cs11Steps(d.fg, 'WRITING MAINTAINABLE PROGRAMS (4 EASY MARKS!)', [
    ['1. NAMES', 'Meaningful identifiers (**StudentAverage**, not **x**)'],
    ['2. COMMENTS', 'Explain tricky logic (**//** in CIE, **#** in Python)'],
    ['3. INDENT', 'Consistent indentation & whitespace for loops'],
    ['4. MODULAR', '**PROCEDURE / FUNCTION** & named **CONSTANT**s'],
  ], { w: 740, stroke: CS11.good });

  d.shot(0, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('quartet') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('wipe') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'shock', sweat: 1 } } })
    .shot(at('close') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('maint1') - 0.05, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('maint2') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(ramBox, at('whyfile') + 0.06, end('whyfile') + 0.2, 775, 385);
  d.pop(cMaint, at('maint1') + 0.06, end('maint2') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('whyfile') && t < at('quartet')) {
      const p = clamp((t - at('whyfile')) / Math.max(0.1, end('whyfile') - at('whyfile')));
      op(ramData, p < 0.4 ? 1 : lerp(1, 0.16, clamp((p - 0.4) / 0.3)));
      op(ramOff, P(p, 0.38, 0.2, linear));
    }
    const inPipe = t >= at('quartet') - 0.05 && t < at('maint1') - 0.05;
    op(pipeBox, inPipe ? 1 : 0);
    if (inPipe) {
      tr(pipeBox, 775, 390);
      const isWipe = t >= at('wipe') - 0.05 && t < at('close') - 0.05;
      const isClose = t >= at('close') - 0.05;
      op(subQuart, !isWipe && !isClose ? 1 : 0);
      op(subWipe, isWipe ? 1 : 0);
      op(subClose, isClose ? 1 : 0);
      a1.set(1); a2.set(1);
      nOpen.box.setAttribute('stroke-width', !isWipe && !isClose ? 4.5 : 2.5);
      nRW.box.setAttribute('stroke', isWipe ? '#EF4444' : '#F5B731');
      nRW.box.setAttribute('stroke-width', isWipe ? 5 : 3);
      nClose.box.setAttribute('stroke-width', isClose ? 5 : 3);
      if (isWipe) {
        setText(pHead, 'DANGER: FOR WRITE ("w") OVERWRITES EXISTING DATA!');
        wipeGlow.setAttribute('stroke-opacity', S.reduce ? '1' : (0.55 + 0.45 * wave(t, 0.9)).toFixed(2));
      } else if (isClose) {
        setText(pHead, 'STEP 3: ALWAYS FINISH WITH CLOSEFILE!');
      } else {
        setText(pHead, 'FILE LIFECYCLE: OPENFILE → READ / WRITE → CLOSEFILE');
      }
    }
    if (t >= at('maint1')) {
      const n = t < at('maint2') ? (t < mid('maint1', 0.55) ? 1 : 2) : (t < mid('maint2', 0.5) ? 3 : 4);
      cMaint.step(n);
    }
  };
});

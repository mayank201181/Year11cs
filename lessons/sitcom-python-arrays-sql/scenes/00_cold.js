/* Scene 0: Cold open (no card). Room C3 Season Finale: Priya's Club App hits three Paper 2 bugs
   (= instead of ==, WRITE wiping scores.txt, broken SQL OR); Mr Teo roasts them; cast rallies; Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, {
      size: o.size || 26, fill: o.fill || 'rgba(11,16,32,0.92)',
      stroke: o.stroke || CS11.accent, sw: 3, color: o.color || '#FFFFFF',
    });
  };

  d.add('room', cs11Room(d.bg));
  d.add('title', cs11Title(d.bg, 'Episode 8: The Double-Equals Finale'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  const cLoc = pill('Room C3 · Singapore · CIE 0478 Paper 2 Season Finale', { stroke: CS11.gold });

  // Bespoke prop: Room C3 Club App Crash Console showing 3 Paper 2 bugs at once
  const crashBox = G(d.fg);
  E('rect', { x: -350, y: -175, width: 700, height: 350, rx: 22, fill: 'rgba(11,16,32,0.97)', stroke: CS11.bad, 'stroke-width': 4 }, crashBox);
  E('rect', { x: -326, y: -152, width: 652, height: 42, rx: 10, fill: 'rgba(239,68,68,0.2)' }, crashBox);
  T(crashBox, 0, -124, 'ROOM C3 CLUB APP · CRASH LOG (3 BUGS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const makeBugRow = (y, tag, code, err, col) => {
    const g = G(crashBox); tr(g, 0, y);
    E('rect', { x: -322, y: -34, width: 644, height: 70, rx: 12, fill: '#070C18', stroke: col, 'stroke-width': 2.5 }, g);
    E('rect', { x: -308, y: -20, width: 106, height: 38, rx: 8, fill: col }, g);
    T(g, -255, 6, tag, { size: 19, weight: 800, anchor: 'middle', fill: '#0B1020' });
    T(g, -186, -4, code, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(g, -186, 24, err, { size: 18, weight: 700, fill: col, font: FB });
    return g;
  };
  const bug1 = makeBugRow(-62, 'BUG 1', 'if paid = True:', 'SyntaxError! Single = assigns instead of ==', '#FF6B6B');
  const bug2 = makeBugRow(26, 'BUG 2', 'OPENFILE "scores.txt" FOR WRITE', 'OVERWRITE! File wiped to 0 bytes!', '#F5B731');
  const bug3 = makeBugRow(114, 'BUG 3', "WHERE Club = 'Coding' OR 'Robotics'", 'SQL error! Field name not repeated after OR!', '#A78BFA');

  const stmp = cs11Stamp(d.fg, 'PAPER 2 CRASH!', '#EF4444');
  const cTeo = cs11Card(d.fg, '**Triple Paper 2 Meltdown:**\n• Python compares with **==** (single **=** assigns!)\n• **FOR WRITE** overwrites files from scratch\n• Repeat field names after SQL **AND / OR**', { w: 630, size: 25, stroke: CS11.bad, tab: 'MR TEO DIAGNOSIS', tabCol: '#B91C1C', boldFill: '#FFE45C' });
  const cRoad = cs11Card(d.fg, '**SEASON FINALE MISSION (CHAPTERS 8 & 9):**\nTypes & DIV/MOD · Loops · Strings & Scope · 1D/2D Arrays · Files · Single-Table SQL', { w: 690, size: 27, stroke: CS11.gold, tab: 'CURSE BREAKER', tabCol: '#7C3AED', boldFill: '#FFE45C' });
  const cBit = cs11Card(d.fg, '**BIT — Integer & Grid Specialist:**\nSplits **DIV** / **MOD**, patrols **1D & 2D arrays**, and guards non-volatile text files!', { w: 680, size: 28, stroke: CS11.accent, boldFill: '#22D3EE' });
  const cGate = cs11Card(d.fg, '**GATE — Condition & SQL Sentinel:**\nGuards **IF / CASE / WHILE / REPEAT..UNTIL** plus strict **SQL WHERE** logic!', { w: 680, size: 28, stroke: CS11.violet, boldFill: '#C4B5FD' });
  const cTrace = cs11Card(d.fg, '**TRACE — Off-by-One Hunter:**\nCatches **range()** bounds, **1-indexed SUBSTRING**, and row-total reset traps!', { w: 680, size: 28, stroke: CS11.good, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('priya1') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('teo1') - 0.05, { set: 'room', cast: { mr_teo: { x: 205, y: 490, s: 0.96, mood: 'deadpan' }, priya: { x: 1030, y: 505, s: 0.86, mood: 'sad' } } })
    .shot(at('priya2') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'happy' } } })
    .shot(at('bit1') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 440, s: 1.04, mood: 'happy' } } })
    .shot(at('gate1') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 440, s: 1.02, mood: 'smug' } } })
    .shot(at('trace1') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 440, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      priya: { x: 200, y: 635, s: 0.43, mood: 'happy' },
      mr_teo: { x: 400, y: 635, s: 0.43, mood: 'deadpan' },
      bit: { x: 600, y: 635, s: 0.44, mood: 'happy' },
      gate: { x: 800, y: 635, s: 0.42, mood: 'smug' },
      trace: { x: 1000, y: 635, s: 0.42, mood: 'happy' },
    } });

  d.lower('priya', at('priya1') + 0.1, 2.8);
  d.lower('mr_teo', at('teo1') + 0.1, 2.8);
  d.lower('bit', at('bit1') + 0.1, 2.8);
  d.lower('gate', at('gate1') + 0.1, 2.8);
  d.lower('trace', at('trace1') + 0.1, 2.8);
  d.shake(at('teo1') + 0.08, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(crashBox, at('priya1') + 0.06, end('priya1') + 0.2, 775, 375);
  d.pop(stmp, at('teo1') + 0.08, mid('teo1', 0.36), 605, 240);
  d.pop(cTeo, mid('teo1', 0.36), end('teo1') + 0.2, 605, 345);
  d.pop(cRoad, at('priya2') + 0.08, end('priya2') + 0.2, 785, 375);
  d.pop(cBit, at('bit1') + 0.08, end('bit1') + 0.2, 785, 375);
  d.pop(cGate, at('gate1') + 0.08, end('gate1') + 0.2, 785, 375);
  d.pop(cTrace, at('trace1') + 0.08, end('trace1') + 0.25, 785, 375);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('priya1') && t < at('teo1')) {
      op(bug1, P(t, at('priya1') + 0.1, 0.3, linear));
      op(bug2, P(t, mid('priya1', 0.36), 0.3, linear));
      op(bug3, P(t, mid('priya1', 0.7), 0.3, linear));
    }
    if (t >= at('teo1') && t < mid('teo1', 0.4)) stmp.set(P(t, at('teo1') + 0.08, 0.32, linear));
  };
});

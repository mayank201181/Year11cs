/* Scene 5: 8-bit Two's Complement.
   Showpiece: Animated Two's Complement -128 Flip-and-Add-1 Machine
   (MSB = -128 + range -128..+127, +5 + (-5) = 0, Flip+Add-1 for -75 -> 10110101,
    -128 cross-check & -93, decode 11100101 = -27 & 10000101 = -123, 4 landmarks & positive trap). */
scene('twos', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('gate'); d.who('mr_teo'); d.who('bit'); d.who('priya'); d.who('trace');

  const cSignFail = cs11Card(d.fg, '**WHY A SIMPLE MINUS-SIGN BIT FAILS:**\n• If +5 = **00000101** and −5 = **10000101**:\n• Adding them gives **10001010** (**−10**, NOT 0!)\n• Plus **two wasted zeros**: **00000000** (+0) and **10000000** (−0)!', { w: 710, size: 27, stroke: CS11.bad, tab: 'BROKEN DESIGN', tabCol: '#B91C1C', boldFill: '#FCA5A5' });

  // SHOWPIECE: Two's Complement -128 Flip-and-Add-1 Machine
  const mach = G(d.fg);
  const WEIGHTS = ['−128', '+64', '+32', '+16', '+8', '+4', '+2', '+1'];
  E('rect', { x: -380, y: -225, width: 760, height: 450, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, mach);
  const mHead = T(mach, 0, -180, '8-BIT TWO\'S COMPLEMENT MACHINE (MSB = −128)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mStep = T(mach, 0, -145, '', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const signPill = chip(mach, 'SIGN / MSB = −128', { size: 18, fill: '#991B1B', stroke: '#FCA5A5', sw: 2, color: '#FFFFFF' });
  tr(signPill, -264, -104);
  const posPill = chip(mach, 'POSITIVE WEIGHTS (+64 .. +1)', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#56D69B' });
  tr(posPill, 118, -104);

  // 8 bit tiles with vertical flip support
  const tiles = WEIGHTS.map((w, i) => {
    const cx = -294 + i * 84;
    const outer = G(mach); tr(outer, cx, -18);
    const inner = G(outer);
    const isMsb = i === 0;
    const box = E('rect', { x: -36, y: -58, width: 72, height: 116, rx: 12, fill: isMsb ? 'rgba(185,28,28,0.28)' : '#0F172A', stroke: isMsb ? '#EF4444' : '#334155', 'stroke-width': 3.5 }, inner);
    const wTxt = T(inner, 0, -28, w, { size: isMsb ? 20 : 21, weight: 800, anchor: 'middle', fill: isMsb ? '#FCA5A5' : '#94A3B8' });
    const bTxt = T(inner, 0, 30, '0', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { outer, inner, box, wTxt, bTxt, isMsb };
  });

  const plusOne = chip(mach, '+ 1', { size: 22, fill: '#B45309', stroke: '#FFE45C', sw: 3, color: '#FFFFFF' });
  tr(plusOne, 294, 72);

  // Calculation & status panel at bottom of machine
  const mFootBg = E('rect', { x: -352, y: 108, width: 704, height: 96, rx: 14, fill: '#070D1C', stroke: CS11.accent, 'stroke-width': 2.5 }, mach);
  const mLine1 = T(mach, 0, 146, '', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mLine2 = T(mach, 0, 182, '', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const setTiles = (bits, flipSy) => {
    const sy = flipSy === undefined ? 1 : flipSy;
    for (let i = 0; i < 8; i++) {
      const tl = tiles[i], on = bits[i] === '1';
      setText(tl.bTxt, bits[i]);
      tl.inner.setAttribute('transform', `scale(1 ${Math.max(0.05, sy).toFixed(3)})`);
      if (tl.isMsb) {
        tl.box.setAttribute('fill', on ? 'rgba(239,68,68,0.34)' : 'rgba(15,23,42,0.95)');
        tl.box.setAttribute('stroke', on ? '#FF6B6B' : '#64748B');
        tl.bTxt.setAttribute('fill', on ? '#FCA5A5' : '#64748B');
      } else {
        tl.box.setAttribute('fill', on ? 'rgba(34,197,94,0.22)' : '#0F172A');
        tl.box.setAttribute('stroke', on ? '#56D69B' : '#334155');
        tl.wTxt.setAttribute('fill', on ? '#56D69B' : '#94A3B8');
        tl.bTxt.setAttribute('fill', on ? '#FFFFFF' : '#64748B');
      }
    }
  };

  // Four Landmarks + Positive Number Trap Panel
  const edgeBox = G(d.fg);
  E('rect', { x: -365, y: -205, width: 730, height: 410, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, edgeBox);
  T(edgeBox, 0, -158, 'FOUR LANDMARK BYTES TO MEMORISE COLD', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const EDGES = [
    ['10000000', '= −128', 'Most negative 8-bit signed integer', '#FF6B6B'],
    ['11111111', '= −1', 'NEVER −127 and NEVER 255! (−128 + 127)', '#F5B731'],
    ['00000000', '= 0', 'One single clean zero', '#22D3EE'],
    ['01111111', '= +127', 'Max positive (+128 CANNOT be stored!)', '#56D69B'],
  ];
  EDGES.forEach(([bits, val, note, col], i) => {
    const yy = -104 + i * 62;
    E('rect', { x: -335, y: yy - 24, width: 670, height: 50, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2 }, edgeBox);
    T(edgeBox, -318, yy + 8, bits, { size: 24, weight: 800, fill: '#FFFFFF' });
    T(edgeBox, -162, yy + 8, val, { size: 24, weight: 800, fill: col });
    T(edgeBox, -56, yy + 7, note, { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
  });
  E('rect', { x: -335, y: 126, width: 670, height: 56, rx: 12, fill: 'rgba(20,83,45,0.45)', stroke: CS11.good, 'stroke-width': 2.5 }, edgeBox);
  T(edgeBox, 0, 162, 'NEVER flip a positive integer!  +42 stays 00101010 (MSB = 0)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { gate: { x: 205, y: 485, s: 0.95, mood: 'annoyed' } } })
    .shot(at('msb128') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('range') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('flip75') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('check75') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('decode') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('edges') - 0.05, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(cSignFail, at('signfail') + 0.08, end('signfail') + 0.2, 770, 375);
  d.pop(edgeBox, at('edges') + 0.08, end('edges') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    const inMach = t >= at('msb128') - 0.05 && t < at('edges') - 0.05;
    op(mach, inMach ? 1 : 0);
    if (!inMach) return;
    tr(mach, 780, 385);
    op(plusOne, 0);

    if (t < at('range')) {
      setText(mHead, '8-BIT TWO\'S COMPLEMENT PLACE VALUES');
      setText(mStep, 'Only ONE column weight changes: MSB becomes −128');
      setTiles('10000000', 1);
      mFootBg.setAttribute('stroke', CS11.gold);
      setText(mLine1, 'MSB 0: non-negative (0..+127)  ·  MSB 1: negative (−128..−1)');
      setText(mLine2, 'Weights:  −128, +64, +32, +16, +8, +4, +2, +1');
    } else if (t < at('flip75')) {
      const p = clamp((t - at('range')) / Math.max(0.1, end('range') - at('range')));
      setText(mHead, 'EXACT RANGE: −128 TO +127  (+128 CANNOT FIT!)');
      setText(mStep, p < 0.55 ? '10000000 (−128) up to 01111111 (+127) = 256 signed values' : 'Why it works: −5 + (+5) naturally sums to 00000000!');
      setTiles(p < 0.45 ? '01111111' : '11111011', 1);
      mFootBg.setAttribute('stroke', CS11.accent);
      setText(mLine1, p < 0.5 ? 'Range: −128 (10000000) to +127 (01111111)  ·  +128 impossible!' : '−5 (11111011) + +5 (00000101)  =  (1)00000000  =  0 ✓');
      setText(mLine2, p < 0.5 ? '128 negative + 1 zero + 127 positive = 256 values' : 'Standard binary adder handles subtraction with zero extra hardware!');
    } else if (t < at('check75')) {
      const p = clamp((t - at('flip75')) / Math.max(0.1, end('flip75') - at('flip75')));
      setText(mHead, 'ENCODE −75: POSITIVE → FLIP → +1');
      if (p < 0.34) {
        setText(mStep, 'STEP 1: Write positive +75 in 8-bit binary (64 + 8 + 2 + 1)');
        setTiles('01001011', 1);
        setText(mLine1, '+75  =  01001011₂');
        setText(mLine2, 'Always start with an 8-bit positive number (MSB = 0)');
      } else if (p < 0.72) {
        const fp = clamp((p - 0.34) / 0.16);
        const sy = Math.abs(Math.cos(fp * Math.PI));
        setText(mStep, 'STEP 2: Flip every bit (0 ↔ 1) — One\'s Complement (DO NOT STOP!)');
        setTiles(fp < 0.5 ? '01001011' : '10110100', sy);
        setText(mLine1, 'Inverted (One\'s Complement):  10110100₂');
        setText(mLine2, 'Stopping here leaves your answer off by 1!');
      } else {
        setText(mStep, 'STEP 3: Add 1 to the LSB → Two\'s Complement −75!');
        setTiles('10110101', 1);
        op(plusOne, P(p, 0.72, 0.12, pop));
        setText(mLine1, '10110100 + 1  =  10110101₂  (= −75 ✓)');
        setText(mLine2, 'Now cross-check with −128 + positive weights!');
      }
      mFootBg.setAttribute('stroke', CS11.good);
    } else if (t < at('decode')) {
      const p = clamp((t - at('check75')) / Math.max(0.1, end('check75') - at('check75')));
      const show93 = p > 0.58;
      setText(mHead, show93 ? 'RIGHTMOST-1 SHORTCUT: −93 → 10100011' : 'BULLETPROOF −128 CROSS-CHECK FOR −75');
      setText(mStep, show93 ? 'Copy from right up to first 1, flip all bits left of it!' : 'Sum −128 plus every active positive column');
      setTiles(show93 ? '10100011' : '10110101', 1);
      mFootBg.setAttribute('stroke', CS11.good);
      setText(mLine1, show93 ? '+93 = [0101110]1  →  flip left  →  −93 = [1010001]1' : '−128 + 32 + 16 + 4 + 1  =  −128 + 53  =  −75 ✓');
      setText(mLine2, show93 ? 'Check: −128 + 32 + 2 + 1 = −128 + 35 = −93 ✓' : 'Two methods matching makes an exam slip impossible!');
    } else {
      const p = clamp((t - at('decode')) / Math.max(0.1, end('decode') - at('decode')));
      const mock = p > 0.52;
      setText(mHead, mock ? 'PRIYA\'S MOCK BYTE BUSTED: 10000101 ≠ −5!' : 'DECODE TWO\'S COMPLEMENT → DENARY: 11100101');
      setText(mStep, mock ? 'MSB is −128, NOT a minus sign!' : 'MSB is 1 (−128) + active positives (64 + 32 + 4 + 1)');
      setTiles(mock ? '10000101' : '11100101', 1);
      mFootBg.setAttribute('stroke', mock ? CS11.bad : CS11.accent);
      setText(mLine1, mock ? '10000101  =  −128 + 4 + 1  =  −123  (NOT −5!)' : '11100101  =  −128 + 101  =  −27 ✓');
      setText(mLine2, mock ? 'Real −5 in Two\'s Complement is 11111011 (−128 + 123)' : 'Fastest exam check: −128 plus every 1-bit to its right!');
    }
  };
});

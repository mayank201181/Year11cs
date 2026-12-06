/* Scene 1: Binary, denary & place values.
   Showpiece: Animated 8-Bit Place-Value LED Register lighting up 128..1, greedy subtraction for 173 -> 10101101,
   binary -> denary for 11010110 -> 214, and LSB parity sanity check. */
scene('bases', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('gate'); d.who('bit'); d.who('trace'); d.who('priya'); d.who('mr_teo');

  // Transistor ON/OFF + Denary vs Binary card
  const cTrans = cs11Compare(d.fg,
    { title: 'DENARY (BASE 10)', body: 'Everyday counting\nDigits **0 to 9**\nWeights: **1000, 100, 10, 1**', col: CS11.gold },
    { title: 'UNSIGNED BINARY (BASE 2)', body: 'Transistor switches\n**ON = 1** (high voltage)\n**OFF = 0** (low voltage)', col: CS11.accent },
    { w: 720 }
  );

  // Range card
  const cRange = cs11Card(d.fg, '**UNSIGNED INTEGER RANGES:**\n• **8-bit byte:** 0 (00000000) to **255** (11111111) → **256 distinct values** (2⁸)\n• **16-bit word:** 0 to **65,535** → **65,536 values** (2¹⁶)\nWatch the exam trap: **256 values**, max value **255**!', { w: 710, size: 27, stroke: CS11.gold, tab: 'COUNT TRAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Parity sanity check card
  const cParity = cs11Card(d.fg, '**PARITY SANITY CHECK (LSB = 1s column):**\n• LSB = **1** → **ODD** integer (e.g. 1010110**1** = 173)\n• LSB = **0** → **EVEN** integer (e.g. 1101011**0** = 214)', { w: 700, size: 28, icon: 'tick', stroke: CS11.good, tab: 'EXAM CHECK', tabCol: '#15803D', boldFill: '#56D69B' });

  // SHOWPIECE: Bespoke Animated 8-Bit Place-Value LED Register
  const reg = G(d.fg);
  const WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, reg);
  const regHead = T(reg, 0, -168, '8-BIT UNSIGNED PLACE-VALUE LED REGISTER', { size: 24, weight: 800, anchor: 'middle', fill: CS11.accent });
  const regSub = T(reg, 0, -134, 'Each column doubles right to left (2⁷ down to 2⁰)', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // MSB and LSB tags
  const msbTag = chip(reg, 'MSB (128)', { size: 19, fill: '#7C3AED', stroke: '#DDD6FE', sw: 2, color: '#FFFFFF' });
  tr(msbTag, -294, -84);
  const lsbTag = chip(reg, 'LSB (1)', { size: 19, fill: '#0E7490', stroke: '#A5F3FC', sw: 2, color: '#FFFFFF' });
  tr(lsbTag, 294, -84);

  // 8 LED bit cells (dx = 84, centered around 0 -> -294 .. +294)
  const cells = WEIGHTS.map((w, i) => {
    const cx = -294 + i * 84;
    const cg = G(reg); tr(cg, cx, 12);
    const box = E('rect', { x: -36, y: -62, width: 72, height: 124, rx: 12, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3 }, cg);
    const halo = E('circle', { cx: 0, cy: -36, r: 22, fill: glow('#22D3EE') }, cg);
    const led = E('circle', { cx: 0, cy: -36, r: 10, fill: '#334155', stroke: '#0B1020', 'stroke-width': 2 }, cg);
    const wTxt = T(cg, 0, -2, String(w), { size: 21, weight: 800, anchor: 'middle', fill: '#94A3B8' });
    const bTxt = T(cg, 0, 44, '0', { size: 42, weight: 800, anchor: 'middle', fill: '#64748B' });
    return { box, halo, led, wTxt, bTxt, w };
  });

  // Bottom readout bar inside register
  E('rect', { x: -345, y: 98, width: 690, height: 92, rx: 16, fill: '#070C18', stroke: '#334155', 'stroke-width': 2.5 }, reg);
  const regLine1 = T(reg, 0, 136, '', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const regLine2 = T(reg, 0, 172, '', { size: 22, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const setCell = (i, val, active, hiCol) => {
    const c = cells[i];
    const col = hiCol || '#22D3EE';
    setText(c.bTxt, val === null ? '·' : String(val));
    const on = val === 1;
    c.box.setAttribute('stroke', active ? '#FFE45C' : (on ? col : '#334155'));
    c.box.setAttribute('fill', on ? 'rgba(34,211,238,0.16)' : '#0F172A');
    c.led.setAttribute('fill', on ? col : '#1E293B');
    op(c.halo, on ? 0.9 : 0);
    c.wTxt.setAttribute('fill', on ? '#FFE45C' : '#94A3B8');
    c.bTxt.setAttribute('fill', val === null ? '#475569' : (on ? '#FFFFFF' : '#64748B'));
  };

  d.shot(0, { set: 'room', cast: { gate: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('weights') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('range') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('greedy1') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('greedy2') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('b2d') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('parity') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(cTrans, at('trans') + 0.08, end('trans') + 0.2, 770, 375);
  d.pop(cRange, at('range') + 0.08, end('range') + 0.2, 785, 375);
  d.pop(cParity, at('parity') + 0.08, end('parity') + 0.25, 785, 375);

  const BITS_173 = [1, 0, 1, 0, 1, 1, 0, 1];
  const REM_173 = [
    '173 ≥ 128 → write 1, rem 45',
    '45 < 64 → write 0, rem 45',
    '45 ≥ 32 → write 1, rem 13',
    '13 < 16 → write 0, rem 13',
    '13 ≥ 8 → write 1, rem 5',
    '5 ≥ 4 → write 1, rem 1',
    '1 < 2 → write 0, rem 1',
    '1 ≥ 1 → write 1, rem 0',
  ];
  const BITS_214 = [1, 1, 0, 1, 0, 1, 1, 0];

  return t => {
    d.upd(t);
    const inWeights = t >= at('weights') - 0.05 && t < at('range') - 0.05;
    const inGreedy = t >= at('greedy1') - 0.05 && t < at('parity') - 0.05;
    const showReg = inWeights || inGreedy;
    op(reg, showReg ? 1 : 0);
    if (!showReg) return;
    tr(reg, 775, 385);

    if (inWeights) {
      setText(regHead, '8-BIT UNSIGNED PLACE-VALUE LED REGISTER');
      setText(regSub, 'Place values double from right (LSB = 1) to left (MSB = 128)');
      const lit = Math.floor(clamp((t - at('weights')) / Math.max(0.1, end('weights') - at('weights'))) * 9);
      for (let i = 0; i < 8; i++) setCell(i, 7 - i < lit ? 1 : 0, 7 - i === lit - 1, '#22D3EE');
      setText(regLine1, '128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255');
      setText(regLine2, 'MSB = leftmost (highest weight)  ·  LSB = rightmost (1s column)');
    } else if (t < at('greedy2')) {
      setText(regHead, 'GREEDY SUBTRACTION: DENARY 173 → BINARY');
      setText(regSub, 'Upper nibble: test 128, 64, 32, 16 from left to right');
      const p = clamp((t - at('greedy1')) / Math.max(0.1, end('greedy1') - at('greedy1')));
      const step = Math.min(3, Math.floor(p * 4));
      for (let i = 0; i < 8; i++) setCell(i, i <= step ? BITS_173[i] : null, i === step, '#FFE45C');
      setText(regLine1, REM_173[step]);
      setText(regLine2, 'Upper nibble locked so far: ' + BITS_173.slice(0, step + 1).join(''));
    } else if (t < at('b2d')) {
      setText(regHead, 'GREEDY SUBTRACTION: DENARY 173 → 10101101');
      setText(regSub, 'Lower nibble: test 8, 4, 2, 1 → complete 8-bit byte!');
      const p = clamp((t - at('greedy2')) / Math.max(0.1, end('greedy2') - at('greedy2')));
      const step = Math.min(7, 4 + Math.floor(p * 4.5));
      for (let i = 0; i < 8; i++) setCell(i, i <= step ? BITS_173[i] : null, i === step && p < 0.85, '#56D69B');
      setText(regLine1, p >= 0.72 ? '10101101₂  =  128 + 32 + 8 + 4 + 1  =  173' : REM_173[step]);
      setText(regLine2, p >= 0.72 ? 'Check passed: active weights sum cleanly to 173!' : 'Remaining bits sliding into place...');
    } else {
      setText(regHead, 'BINARY → DENARY: 11010110₂');
      setText(regSub, 'Add every column weight where the bit is 1');
      const p = clamp((t - at('b2d')) / Math.max(0.1, end('b2d') - at('b2d')));
      const reveal = Math.floor(p * 9);
      for (let i = 0; i < 8; i++) setCell(i, BITS_214[i], i < reveal && BITS_214[i] === 1, '#56D69B');
      setText(regLine1, p > 0.55 ? '128 + 64 + 16 + 4 + 2  =  214' : '11010110₂  →  summing active LEDs...');
      setText(regLine2, 'LSB is 0 → confirms 214 is an EVEN integer!');
    }
  };
});

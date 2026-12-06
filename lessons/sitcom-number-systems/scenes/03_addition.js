/* Scene 3: Binary addition & overflow errors.
   Showpiece: 8-Bit Binary Adder with Glowing Carry Row & Flashing 9th-Bit Overflow Siren
   (Mode A: 91 + 54 = 145 safe; Mode B: 180 + 108 = 288 -> 9th bit spills out leaving 32). */
scene('addition', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('trace'); d.who('bit'); d.who('priya');

  const cRules = cs11Steps(d.fg, 'FOUR BINARY ADDITION RULES (RIGHT → LEFT)', [
    ['0 + 0', '= **0**  (carry 0)'],
    ['1 + 0', '= **1**  (carry 0)'],
    ['1 + 1', '= **0**  carry **1**  (10₂ = denary 2)'],
    ['1 + 1 + 1', '= **1**  carry **1**  (11₂ = denary 3)'],
  ], { w: 720, stroke: CS11.accent });

  // SHOWPIECE: Bespoke 8-Bit Binary Adder + Carry Row + 9th-Bit Overflow Siren
  const adder = G(d.fg);
  E('rect', { x: -380, y: -225, width: 760, height: 450, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, adder);
  const addHead = T(adder, 0, -180, '8-BIT BINARY ADDER & CARRY ROW', { size: 25, weight: 800, anchor: 'middle', fill: CS11.accent });

  // 9th-bit overflow chamber (left)
  const ovBox = G(adder);
  const ovRect = E('rect', { x: -358, y: -146, width: 92, height: 246, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, ovBox);
  const ovHalo = E('circle', { cx: -312, cy: 14, r: 46, fill: glow('#FF4D4D') }, ovBox);
  const ovLbl = T(ovBox, -312, -116, '9th BIT!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const ovSub = T(ovBox, -312, -92, '(256)', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const ovBit = T(ovBox, -312, 34, '1', { size: 54, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const ovCar = T(ovBox, -312, 82, 'OVERFLOW', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 8-bit CPU register frame
  E('rect', { x: -252, y: -146, width: 516, height: 246, rx: 14, fill: '#070D1C', stroke: CS11.accent, 'stroke-width': 3 }, adder);
  T(adder, 6, -118, '8-BIT CPU REGISTER (MAX UNSIGNED = 255)', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(adder, -234, -22, '+', { size: 32, weight: 800, anchor: 'middle', fill: CS11.accent });
  E('line', { x1: -236, y1: -4, x2: 248, y2: -4, stroke: '#475569', 'stroke-width': 3 }, adder);

  // Right denary column
  const denA = T(adder, 318, -68, '= 91', { size: 24, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const denB = T(adder, 318, -22, '= 54', { size: 24, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const denS = T(adder, 318, 36, '= 145', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 8 columns inside register: x from -198 to +212 (dx = 58)
  const cols = [];
  for (let i = 0; i < 8; i++) {
    const cx = -196 + i * 58;
    const aT = T(adder, cx, -66, '0', { size: 34, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
    const bT = T(adder, cx, -20, '0', { size: 34, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
    const sT = T(adder, cx, 38, '0', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
    const cPill = G(adder); tr(cPill, cx, 78);
    const cBg = E('rect', { x: -20, y: -15, width: 40, height: 28, rx: 8, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 2 }, cPill);
    const cTxt = T(cPill, 0, 6, 'c:1', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    cols.push({ aT, bT, sT, cPill, cBg, cTxt });
  }

  // Footer status banner inside adder
  const footBg = E('rect', { x: -358, y: 120, width: 716, height: 82, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: CS11.good, 'stroke-width': 2.5 }, adder);
  const footL1 = T(adder, 0, 154, '', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const footL2 = T(adder, 0, 186, '', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Real-world overflows card
  const cReal = cs11Card(d.fg, '**FAMOUS OVERFLOWS:**\n• **Hawker Queue:** 200 + 60 = 260 (1 00000100₂) → register shows **4**!\n• **Pac-Man Level 256:** 8-bit level counter wraps to **00000000**, corrupting the screen!\n• **Ariane 5 Rocket (1996):** 16-bit signed overflow (max +32,767) destroyed the launch!', { w: 720, size: 26, stroke: CS11.bad, tab: 'REAL-WORLD BUGS', tabCol: '#B91C1C', boldFill: '#FFE45C' });

  // CIE 2-Mark Overflow Blueprint
  const cDef = cs11Card(d.fg, '**CIE 0478 — 2-MARK OVERFLOW DEFINITION**\n✗ Never just write "the number is too big"!\n✓ **Mark 1:** Sum exceeds **255**, generating a **9th carry-out bit** past the MSB.\n✓ **Mark 2:** Exceeds the **maximum value** that can fit in an **8-bit register**.', { w: 720, size: 27, icon: 'tick', stroke: CS11.good, tab: '2 FULL MARKS', tabCol: '#15803D', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('clean') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('over1') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'shock' } } })
    .shot(at('over2') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'shock', sweat: 1 } } })
    .shot(at('hawker') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.05, mood: 'happy' } } })
    .shot(at('def2m') - 0.05, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.shake(at('over2') + 0.25, 11);

  d.pop(cRules, at('rules') + 0.08, end('rules') + 0.2, 770, 380);
  d.pop(cReal, at('hawker') + 0.08, end('hawker') + 0.2, 785, 375);
  d.pop(cDef, at('def2m') + 0.08, end('def2m') + 0.25, 775, 375);

  // Data: Mode A (91 + 54 = 145) & Mode B (180 + 108 = 288 -> [1] 00100000 = 32)
  // carries[i] = carry ENTERING column i from column i+1 (i=0 is MSB 128s, i=7 is LSB 1s)
  const MA = { a: '01011011', b: '00110110', s: '10010001', cin: [1, 1, 1, 1, 1, 1, 0, 0] };
  const MB = { a: '10110100', b: '01101100', s: '00100000', cin: [1, 1, 1, 1, 1, 0, 0, 0] };

  return t => {
    d.upd(t);
    if (t >= at('rules') && t < at('clean')) {
      const p = clamp((t - at('rules')) / Math.max(0.1, end('rules') - at('rules')));
      cRules.step(1 + p * 3.8);
    }
    const inAdder = t >= at('clean') - 0.05 && t < at('hawker') - 0.05;
    op(adder, inAdder ? 1 : 0);
    if (!inAdder) return;
    tr(adder, 780, 385);

    if (t < at('over1')) {
      setText(addHead, 'SAFE 8-BIT ADDITION: 91 + 54 = 145');
      op(ovBox, 0.16); op(ovHalo, 0); op(ovBit, 0); op(ovCar, 0);
      setText(denA, '= 91'); setText(denB, '= 54');
      const p = clamp((t - at('clean')) / Math.max(0.1, end('clean') - at('clean')));
      const doneCols = Math.floor(p * 12.5); // right-to-left count (completes by ~65% of line)
      for (let i = 0; i < 8; i++) {
        setText(cols[i].aT, MA.a[i]);
        setText(cols[i].bT, MA.b[i]);
        const rIdx = 7 - i; // 0 at LSB, 7 at MSB
        const vis = rIdx < doneCols;
        op(cols[i].sT, vis ? 1 : 0);
        setText(cols[i].sT, MA.s[i]);
        cols[i].sT.setAttribute('fill', '#56D69B');
        op(cols[i].cPill, vis && MA.cin[i] ? 1 : 0);
      }
      setText(denS, doneCols >= 8 ? '= 145' : '= ...');
      denS.setAttribute('fill', '#56D69B');
      footBg.setAttribute('fill', 'rgba(20,83,45,0.45)');
      footBg.setAttribute('stroke', CS11.good);
      setText(footL1, 'NO OVERFLOW · 10010001₂ = 128 + 16 + 1 = 145 ✓');
      footL1.setAttribute('fill', '#56D69B');
      setText(footL2, 'Always show the carry row for CIE method marks + denary check!');
    } else {
      const fired = t >= at('over2') + 0.2;
      setText(addHead, fired ? 'OVERFLOW ERROR! 180 + 108 = 288 > 255' : '8-BIT ADDITION: 180 + 108 (WATCH THE CARRIES!)');
      setText(denA, '= 180'); setText(denB, '= 108');
      const p1 = clamp((t - at('over1')) / Math.max(0.1, end('over1') - at('over1')));
      const doneCols = t < at('over2') ? Math.min(7, Math.floor(p1 * 7.5)) : 8;
      for (let i = 0; i < 8; i++) {
        setText(cols[i].aT, MB.a[i]);
        setText(cols[i].bT, MB.b[i]);
        const rIdx = 7 - i;
        const vis = rIdx < doneCols;
        op(cols[i].sT, vis ? 1 : 0);
        setText(cols[i].sT, MB.s[i]);
        cols[i].sT.setAttribute('fill', fired ? '#FFE45C' : '#56D69B');
        op(cols[i].cPill, vis && MB.cin[i] ? 1 : 0);
      }
      const pulse = fired ? 0.65 + 0.35 * wave(t, 0.55) : 0;
      op(ovBox, fired ? 1 : 0.35);
      op(ovHalo, pulse);
      op(ovBit, fired ? 1 : 0);
      op(ovCar, fired ? 1 : 0);
      ovRect.setAttribute('fill', fired ? 'rgba(239,68,68,0.28)' : 'rgba(239,68,68,0.08)');
      setText(denS, fired ? '= 32?!' : '= ...');
      denS.setAttribute('fill', fired ? '#FF6B6B' : '#94A3B8');
      footBg.setAttribute('fill', fired ? 'rgba(127,29,29,0.55)' : 'rgba(30,41,59,0.75)');
      footBg.setAttribute('stroke', fired ? '#EF4444' : '#F5B731');
      setText(footL1, fired ? '9th BIT (256) DROPPED — REGISTER KEEPS 00100000 (32)!' : 'Carries rippling from bit 2 straight into column 128...');
      footL1.setAttribute('fill', fired ? '#FCA5A5' : '#FFE45C');
      setText(footL2, fired ? 'True sum 288 = 1 00100000₂  ·  288 − 256 = 32' : 'Watch what happens when 1 + 0 + carry 1 hits the MSB!');
    }
  };
});

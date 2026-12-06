/* Scene 4: Logical binary shifts.
   Showpiece: Animated Logical Shift Conveyor Belt showing left shift (26 -> 104, x4),
   left-shift MSB overflow (80 -> 64), and right shift (92 -> 11, /8) with dropped LSB 1-bit & Loss of Precision. */
scene('shifts', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('bit'); d.who('priya'); d.who('gate'); d.who('mr_teo');

  const cIntro = cs11Card(d.fg, '**LOGICAL BINARY SHIFT (BY n PLACES):**\n• Slide every bit **left** or **right** by **n** columns.\n• Bits pushed past the edge are **discarded**.\n• Newly vacated slots are **ALWAYS padded with 0s**!', { w: 710, size: 28, stroke: CS11.accent, tab: 'DEFINITION', tabCol: '#0E7490', boldFill: '#FFE45C' });

  const cHook = cs11Compare(d.fg,
    { title: '✗ NEVER 2 × n', body: 'Shift left by **3** places\nis **NOT** × 6 (2 × 3)!\nEach single hop scales by **2**.', col: CS11.bad },
    { title: '✓ LEFT = LARGER (× 2ⁿ)', body: '**L**eft = **L**arger (**× 2ⁿ**)\n**R**ight = **R**educed (**÷ 2ⁿ**)\nShift by **3** → **2³ = 8**!', col: CS11.good },
    { w: 720 }
  );

  const cCross = cs11Card(d.fg, '**EXAM TACTIC — CROSS-AND-PAD:**\n1. Lightly **cross out** the **n** bits falling off one edge.\n2. Copy the remaining **8 − n** bits across.\n3. Write **n** fresh **0s** at the opposite edge (always keep **8 bits**!).\nGame engines run **x << 3** instead of **x × 8** in **1 CPU clock cycle**!', { w: 720, size: 26, icon: 'tick', stroke: CS11.gold, tab: 'CROSS-AND-PAD', tabCol: '#0E7490', boldFill: '#FFE45C' });

  // SHOWPIECE: Bespoke Logical Shift Conveyor Belt
  const conv = G(d.fg);
  E('rect', { x: -380, y: -225, width: 760, height: 450, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, conv);
  const cvHead = T(conv, 0, -180, 'LOGICAL SHIFT CONVEYOR BELT', { size: 25, weight: 800, anchor: 'middle', fill: CS11.accent });
  const cvSub = T(conv, 0, -146, '', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Top "Before" strip
  E('rect', { x: -348, y: -122, width: 696, height: 52, rx: 12, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, conv);
  const beforeTxt = T(conv, 0, -88, '', { size: 23, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  // Conveyor rail + animated chevrons
  E('rect', { x: -348, y: -52, width: 696, height: 146, rx: 16, fill: '#070D1C', stroke: CS11.accent, 'stroke-width': 3 }, conv);
  const chevL = T(conv, -322, -26, '◀◀', { size: 18, weight: 800, anchor: 'start', fill: CS11.accent });
  const chevR = T(conv, 322, -26, '▶▶', { size: 18, weight: 800, anchor: 'end', fill: CS11.gold });
  const railLbl = T(conv, 0, -26, '8-BIT UNSIGNED REGISTER', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  // 8 register slots (dx = 78 -> -273 .. +273)
  const WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];
  const slots = WEIGHTS.map((w, i) => {
    const sx = -273 + i * 78;
    const g = G(conv); tr(g, sx, 30);
    const box = E('rect', { x: -33, y: -42, width: 66, height: 84, rx: 10, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3 }, g);
    T(g, 0, -20, String(w), { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    const bitT = T(g, 0, 26, '0', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { g, box, bitT };
  });

  // Dropped bits & status footer
  const dropChip = chip(conv, 'DROPPED: 00', { size: 20, w: 344, fill: '#1E293B', stroke: CS11.accent, sw: 2.5, color: '#FFFFFF' });
  tr(dropChip, -174, 122);
  const padChip = chip(conv, 'PADDED: 00', { size: 20, w: 280, fill: '#14532D', stroke: CS11.good, sw: 2.5, color: '#56D69B' });
  tr(padChip, 206, 122);

  const cvFootBg = E('rect', { x: -348, y: 152, width: 696, height: 56, rx: 12, fill: 'rgba(20,83,45,0.45)', stroke: CS11.good, 'stroke-width': 2.5 }, conv);
  const cvFoot = T(conv, 0, 188, '', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const renderReg = (bits, padStart, padEnd, hiCol) => {
    for (let i = 0; i < 8; i++) {
      const isPad = i >= padStart && i <= padEnd;
      setText(slots[i].bitT, bits[i]);
      slots[i].box.setAttribute('stroke', isPad ? '#56D69B' : (bits[i] === '1' ? hiCol : '#334155'));
      slots[i].box.setAttribute('fill', isPad ? 'rgba(34,197,94,0.22)' : (bits[i] === '1' ? 'rgba(34,211,238,0.16)' : '#0F172A'));
      slots[i].bitT.setAttribute('fill', isPad ? '#56D69B' : (bits[i] === '1' ? '#FFFFFF' : '#64748B'));
    }
  };

  d.shot(0, { set: 'room', cast: { bit: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('hook') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'smug' } } })
    .shot(at('left2') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('leftfail') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'shock' } } })
    .shot(at('right3') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'neutral' } } })
    .shot(at('prec') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('crosspad') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(at('leftfail') + 0.55, 8);
  d.shake(at('prec') + 0.3, 7);

  d.pop(cIntro, at('intro') + 0.08, end('intro') + 0.2, 770, 375);
  d.pop(cHook, at('hook') + 0.08, end('hook') + 0.2, 785, 375);
  d.pop(cCross, at('crosspad') + 0.08, end('crosspad') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const inConv = t >= at('left2') - 0.05 && t < at('crosspad') - 0.05;
    op(conv, inConv ? 1 : 0);
    if (!inConv) return;
    tr(conv, 780, 385);

    if (t < at('leftfail')) {
      const p = clamp((t - at('left2')) / Math.max(0.1, end('left2') - at('left2')));
      const shifted = p > 0.36;
      setText(cvHead, 'LOGICAL LEFT SHIFT BY 2 PLACES  (× 2² = × 4)');
      setText(cvSub, 'Slide bits left 2 slots · Drop leftmost 00 · Pad rightmost 00');
      setText(beforeTxt, 'BEFORE:  00011010₂  (16 + 8 + 2 = 26)');
      op(chevL, 1); op(chevR, 0.2);
      setText(railLbl, shifted ? 'AFTER LEFT SHIFT BY 2' : 'SHIFTING LEFT ◀◀◀');
      renderReg(shifted ? '01101000' : '00011010', shifted ? 6 : 9, shifted ? 7 : 9, '#22D3EE');
      setText(dropChip.label, 'LEFT DROPPED: 00 (SAFE)');
      dropChip.box.setAttribute('fill', '#1E293B'); dropChip.box.setAttribute('stroke', CS11.accent);
      setText(padChip.label, 'RIGHT PADDED: 00');
      cvFootBg.setAttribute('fill', 'rgba(20,83,45,0.45)'); cvFootBg.setAttribute('stroke', CS11.good);
      setText(cvFoot, shifted ? 'AFTER: 01101000₂ = 64 + 32 + 8 = 104  (26 × 4 = 104 ✓)' : 'No 1-bits fall off the MSB → clean × 4 multiply!');
      cvFoot.setAttribute('fill', '#56D69B');
    } else if (t < at('right3')) {
      const p = clamp((t - at('leftfail')) / Math.max(0.1, end('leftfail') - at('leftfail')));
      const shifted = p > 0.35;
      setText(cvHead, 'LEFT-SHIFT FAILURE: MSB 1-BIT LOST → OVERFLOW!');
      setText(cvSub, '80 × 4 should be 320 (> 255), so a 1-bit falls off the left!');
      setText(beforeTxt, 'BEFORE:  01010000₂  (64 + 16 = 80)');
      op(chevL, 1); op(chevR, 0.2);
      setText(railLbl, shifted ? 'CORRUPTED BY OVERFLOW!' : 'SHIFTING LEFT BY 2...');
      renderReg(shifted ? '01000000' : '01010000', shifted ? 6 : 9, shifted ? 7 : 9, shifted ? '#FF6B6B' : '#FFE45C');
      setText(dropChip.label, 'MSB LOST: 01 (1-BIT LOST!)');
      dropChip.box.setAttribute('fill', '#7F1D1D'); dropChip.box.setAttribute('stroke', '#EF4444');
      setText(padChip.label, 'RIGHT PADDED: 00');
      cvFootBg.setAttribute('fill', 'rgba(127,29,29,0.55)'); cvFootBg.setAttribute('stroke', '#EF4444');
      setText(cvFoot, shifted ? 'AFTER: 01000000₂ = 64 (WRONG! 320 > 255 → OVERFLOW)' : 'Watch the 1 in the 64s column drop off the MSB edge!');
      cvFoot.setAttribute('fill', '#FCA5A5');
    } else {
      const p = clamp((t - at('right3')) / Math.max(0.1, end('right3') - at('right3')));
      const shifted = t >= at('prec') || p > 0.35;
      const inPrec = t >= at('prec');
      setText(cvHead, inPrec ? 'RIGHT-SHIFT FAILURE: LOSS OF PRECISION!' : 'LOGICAL RIGHT SHIFT BY 3 PLACES  (÷ 2³ = ÷ 8)');
      setText(cvSub, inPrec ? '92 ÷ 8 = 11.5 → .5 truncated because a 1-bit fell off the LSB!' : 'Slide bits right 3 slots · Pad leftmost 000 · Drop rightmost 100');
      setText(beforeTxt, 'BEFORE:  01011100₂  (64 + 16 + 8 + 4 = 92)');
      op(chevL, 0.2); op(chevR, 1);
      setText(railLbl, shifted ? 'AFTER RIGHT SHIFT BY 3' : 'SHIFTING RIGHT ▶▶▶');
      renderReg(shifted ? '00001011' : '01011100', shifted ? 0 : 9, shifted ? 2 : 9, '#F5B731');
      setText(dropChip.label, 'LSB DROPPED: 100 (1 LOST!)');
      dropChip.box.setAttribute('fill', '#7F1D1D'); dropChip.box.setAttribute('stroke', '#EF4444');
      setText(padChip.label, 'LEFT PADDED: 000');
      cvFootBg.setAttribute('fill', inPrec ? 'rgba(127,29,29,0.58)' : 'rgba(30,41,59,0.85)');
      cvFootBg.setAttribute('stroke', inPrec ? '#EF4444' : '#F5B731');
      setText(cvFoot, inPrec ? 'LOSS OF PRECISION: 92 ÷ 8 = 11.5 TRUNCATED TO 11!' : 'AFTER: 00001011₂ = 8 + 2 + 1 = 11 (Check exact 92 ÷ 8...)');
      cvFoot.setAttribute('fill', inPrec ? '#FCA5A5' : '#FFE45C');
    }
  };
});

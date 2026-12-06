/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional CIE 0478 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.who('mr_teo'); d.who('priya'); d.who('gate'); d.who('bit'); d.who('trace');

  const banner = cs11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree non-calculator hooks + six CIE 0478 examiner traps', { w: 710, size: 31, stroke: CS11.gold, boldFill: '#FFE45C' });
  const hk1 = cs11Card(d.fg, '**HEX:** All Boys Can Do Exam Finals (**A=10 .. F=15**)', { w: 720, size: 25, icon: 'tick', stroke: CS11.accent, boldFill: '#22D3EE' });
  const hk2 = cs11Card(d.fg, '**SHIFTS:** **L**eft = **L**arger (**× 2ⁿ**) · **R**ight = **R**educed (**÷ 2ⁿ**)', { w: 720, size: 25, icon: 'tick', stroke: CS11.good, boldFill: '#56D69B' });
  const hk3 = cs11Card(d.fg, '**TWO\'S COMP:** **Positive → Flip → +1** · check with **−128**', { w: 720, size: 25, icon: 'tick', stroke: CS11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  "Hexadecimal takes up less RAM / memory."\n✓  Computers store **BINARY ONLY** — hex makes binary **shorter & less error-prone for humans**!'],
    ['t2', 'TRAP 2', '✗  Dropping leading zeros (**3F → 111111**) or writing **A = 11**\n✓  Every hex digit = **4 full bits** (**3F → 0011 1111**) and **A = 10**!'],
    ['t3', 'TRAP 3', '✗  Hiding the carry row or writing "overflow = too big"\n✓  Show carries + state: **exceeds 255**, **9th bit**, **cannot fit in 8-bit register**!'],
    ['t4', 'TRAP 4', '✗  Multiplying shift by **2 × n** (left 3 = ×6?) or padding **1s**\n✓  Logical shifts scale by **2ⁿ** (left 3 = **× 8**) and **ALWAYS pad 0s**!'],
    ['t5', 'TRAP 5', '✗  Treating MSB as a minus sign (**10000101 = −5?**) or skipping **+1**\n✓  MSB weighs **−128** (**10000101 = −123**) — never stop at One\'s Complement!'],
    ['t6', 'TRAP 6', '✗  Flipping a **positive** byte or claiming **+128** fits in 8 signed bits\n✓  Positive bytes start with **0** (don\'t flip!) · Max is **+127**, **11111111 = −1**!'],
  ].map(([id, tab, text]) => [id, cs11Card(d.fg, text, { w: 695, size: 27, tab, tabCol: '#C62828', stroke: CS11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'mr_teo', cast: { mr_teo: { x: 255, y: 450, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 770, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 770, 205);
  d.pop(hk2, mid('hooks', 0.35), end('hooks') + 0.25, 770, 360);
  d.pop(hk3, mid('hooks', 0.70), end('hooks') + 0.25, 770, 515);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

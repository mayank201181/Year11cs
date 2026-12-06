/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional CIE 0478 Paper 2 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.who('trace'); d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate');

  const banner = cs11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six CIE 0478 Section 7 traps', { w: 710, size: 30, stroke: CS11.gold, boldFill: '#FFE45C' });
  const hk1 = cs11Card(d.fg, '**PDLC:** **A-D-C-T** — Analysis → Design → Coding → Testing', { w: 710, size: 25, icon: 'tick', stroke: CS11.accent, boldFill: '#22D3EE' });
  const hk2 = cs11Card(d.fg, '**6 VALIDATION:** **R-L-T-P-F-C** (Range, Length, Type, Presence, Format, Check digit)', { w: 710, size: 23, icon: 'tick', stroke: CS11.good, boldFill: '#56D69B' });
  const hk3 = cs11Card(d.fg, '**EXTREME** = **Edge ACCEPTED** · **BOUNDARY** = **BOTH sides of Border**', { w: 710, size: 24, icon: 'tick', stroke: CS11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying validation checks data is **correct**, **accurate**, or **valid**\n✓  Write **reasonable / sensible** (automated); **Double entry / Visual** = **verification**!'],
    ['t2', 'TRAP 2', '✗  Calling **0 & 101** extreme for **1..100**, or giving one number for boundary\n✓  **Extreme** = **1 & 100** (accepted); **Boundary** = **pair** (**0 & 1**, **100 & 101**)!'],
    ['t3', 'TRAP 3', '✗  Setting **Min ← 0** on positive data, or **Total ← 0** / **OUTPUT** inside loop\n✓  Set **Min ← Arr[1]** (or **9999**), initialise **before** loop, output **after**!'],
    ['t4', 'TRAP 4', '✗  Swapping without **Temp** (overwrites first item!), or missing **0-swap pass**\n✓  Use **Temp ← A; A ← B; B ← Temp**, and count Bubble Sort’s final **0-swap** pass!'],
    ['t5', 'TRAP 5', '✗  Putting **INPUT/OUTPUT** in a Rectangle, or unlabelled Decision exits\n✓  Use a slanted **Parallelogram** for I/O and label every Diamond **Yes / No**!'],
    ['t6', 'TRAP 6', '✗  Rejecting out-of-range with **AND** (**< 0 AND > 100**), or quotes in OUTPUT\n✓  Reject outside with **OR** (**< 0 OR > 100**), and keep trace **OUTPUT** exact!'],
  ].map(([id, tab, text]) => [id, cs11Card(d.fg, text, { w: 705, size: 25, tab, tabCol: '#C62828', stroke: CS11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { trace: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mr_teo', cast: { mr_teo: { x: 255, y: 450, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 770, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 770, 218);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 770, 370);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 770, 522);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

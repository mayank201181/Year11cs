/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional CIE 0478 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.who('gate'); d.who('priya'); d.who('trace'); d.who('bit'); d.who('mr_teo');

  const banner = cs11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six CIE 0478 Section 10 traps', { w: 710, size: 31, stroke: CS11.gold, boldFill: '#FFE45C' });
  const hk1 = cs11Card(d.fg, '**SHAPES:** **AND** = flat **D-shape** · **OR** = curved **crescent moon**', { w: 710, size: 25, icon: 'tick', stroke: CS11.accent, boldFill: '#22D3EE' });
  const hk2 = cs11Card(d.fg, '**PRECEDENCE:** **Naughty Ants Order** (**NOT → AND → OR**)', { w: 710, size: 25, icon: 'tick', stroke: CS11.good, boldFill: '#56D69B' });
  const hk3 = cs11Card(d.fg, '**XOR** = **exactly one** (**0110**) · **NOR** = **neither one** (**1000**)', { w: 710, size: 25, icon: 'tick', stroke: CS11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Dropping the **NOT** bubble (buffer!), or adding a bubble to **XOR** (**XNOR**!)\n✓  **NOT** = triangle + bubble · **XOR** = double input curve, **NO** output bubble!'],
    ['t2', 'TRAP 2', '✗  Claiming **1 OR 1 = 0** from everyday English ("tea or coffee")\n✓  Boolean **OR** is **inclusive** (**1 OR 1 = 1**); only **XOR** gives **1 XOR 1 = 0**!'],
    ['t3', 'TRAP 3', '✗  Computing **A NAND B** as **(NOT A) AND (NOT B)** (column **1000** = **NOR**!)\n✓  Compute base gate **AND** first, flip second (**1110**) — "neither" is **NOR**!'],
    ['t4', 'TRAP 4', '✗  Tracing 3-input circuits mentally row by row (1 slip = **3/4** marks)\n✓  Label internal wires **P, Q, R** and sweep **one column vertically**!'],
    ['t5', 'TRAP 5', '✗  Dropping brackets, forgetting **X =**, algebraic dots, or **3-input gates**\n✓  Write uppercase **NOT/AND/OR**, clear brackets, **X =**, and cascade **2-input** gates!'],
    ['t6', 'TRAP 6', '✗  Forgetting **NOT** on a sensor condition defined as **= 0** (e.g. T = 0 safe)\n✓  Circle every **= 0** state in the sensor table first — **= 0** ALWAYS needs **NOT**!'],
  ].map(([id, tab, text]) => [id, cs11Card(d.fg, text, { w: 700, size: 26, tab, tabCol: '#C62828', stroke: CS11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { gate: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'mr_teo', cast: { mr_teo: { x: 255, y: 450, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 770, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 770, 205);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 770, 360);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 770, 515);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

/* Scene 6: Save yourself some marks (3 Paper 2 memory hooks + 6 rapid confessional CIE 0478 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.who('mr_teo'); d.who('priya'); d.who('gate'); d.who('bit'); d.who('trace');

  const banner = cs11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree Paper 2 hooks + six CIE 0478 examiner traps', { w: 710, size: 31, stroke: CS11.gold, boldFill: '#FFE45C' });
  const hk1 = cs11Card(d.fg, '**DIV / MOD:** **DIV** Drops decimal (19 DIV 5 = **3**) · **MOD** = Remainder (**4**)', { w: 725, size: 23, icon: 'tick', stroke: CS11.accent, boldFill: '#22D3EE' });
  const hk2 = cs11Card(d.fg, '**SUBSTRING(S, P, L):** **S**tring, **P**osition (from **1**!), **L**ength', { w: 725, size: 24, icon: 'tick', stroke: CS11.good, boldFill: '#56D69B' });
  const hk3 = cs11Card(d.fg, '**SQL ORDER:** **S**ome **F**rogs **W**ear **O**vercoats (**SELECT → FROM → WHERE → ORDER BY**)', { w: 725, size: 22, icon: 'tick', stroke: CS11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Mixing **=** and **==** / **←**, or thinking **range(1, 5)** hits **5**\n✓  Python: **=** assigns, **==** compares, **range(1, 5)** stops at **4** (CIE **1 TO 5** includes **5**)!'],
    ['t2', 'TRAP 2', '✗  Stopping **REPEAT..UNTIL** when its condition is **FALSE**\n✓  **REPEAT..UNTIL** always runs **1+ times** and exits when condition turns **TRUE**!'],
    ['t3', 'TRAP 3', '✗  Starting **SUBSTRING** at **0**, or writing **CALL** before a **FUNCTION**\n✓  CIE **SUBSTRING** is **1-indexed + length**; **CALL** is ONLY for **PROCEDURE**!'],
    ['t4', 'TRAP 4', '✗  Resetting **RowTotal ← 0** outside both loops or miscounting **ARRAY[0:9]**\n✓  Reset **inside** outer loop · Index **Grid[Row, Col]** · **0:9** holds **10** items!'],
    ['t5', 'TRAP 5', '✗  Claiming arrays save **permanently**, dropping quotes, or skipping **CLOSEFILE**\n✓  RAM is **volatile**; wrap **"filename"** in quotes and always **CLOSEFILE**!'],
    ['t6', 'TRAP 6', '✗  **WHERE House = \'Red\' OR \'Blue\'**, quoting numbers, **COUNT** vs **SUM**\n✓  Repeat field name · Quote **\'Text\'** only · **ORDER BY** ALWAYS comes last!'],
  ].map(([id, tab, text]) => [id, cs11Card(d.fg, text, { w: 705, size: 25, tab, tabCol: '#C62828', stroke: CS11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'smug' } } })
    .shot(at('t2') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'mr_teo', cast: { mr_teo: { x: 255, y: 450, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 770, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 775, 200);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 775, 360);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 775, 520);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

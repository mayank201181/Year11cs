/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional CIE 0478 Paper 1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.who('mr_teo'); d.who('priya'); d.who('bit'); d.who('gate'); d.who('trace');

  const banner = cs11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six CIE 0478 Paper 1 traps', { w: 710, size: 31, stroke: CS11.gold, boldFill: '#FFE45C' });
  const hk1 = cs11Card(d.fg, '**INTERRUPTS:** **F-P-S-I-R** (Finish FDE, Priority, Stack, ISR, Restore)', { w: 710, size: 26, icon: 'tick', stroke: CS11.accent, boldFill: '#22D3EE' });
  const hk2 = cs11Card(d.fg, '**PHISHING vs PHARMING:** Email **hook** to click vs poisoned **DNS soil**', { w: 710, size: 26, icon: 'tick', stroke: CS11.good, boldFill: '#56D69B' });
  const hk3 = cs11Card(d.fg, '**EXPERT SYSTEM:** **U-I-K-R** (User, Inference, Knowledge, Rules)', { w: 710, size: 26, icon: 'tick', stroke: CS11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Naming brands ("Microsoft Word") or pausing mid-instruction\n✓  Write **generic names** + CPU finishes **current FDE cycle** first!'],
    ['t2', 'TRAP 2', '✗  Calling **prettyprinting** a paper printer feature\n✓  Colour-codes & indents on screen · **Compiler** = .exe, **Interpreter** = 1st error!'],
    ['t3', 'TRAP 3', '✗  "Internet = WWW" or "Cookies are viruses"\n✓  Internet = **physical network** · WWW = **web pages** · Cookies = **text data**!'],
    ['t4', 'TRAP 4', '✗  Mixing **phishing** with **pharming**, or **virus** with **worm**\n✓  Pharming = **auto-redirect (0 clicks)** · Worm = **standalone network spreader**!'],
    ['t5', 'TRAP 5', '✗  "Encryption prevents interception" or wrong asymmetric key\n✓  Makes data **unreadable** · Encrypt: **recipient\'s Public** · Decrypt: **Private**!'],
    ['t6', 'TRAP 6', '✗  Calling a software chatbot a **robot**, or mixing AI bases\n✓  Robot needs **mechanical body** · **KB** = facts, **RB** = IF–THEN, **IE** = brain!'],
  ].map(([id, tab, text]) => [id, cs11Card(d.fg, text, { w: 700, size: 26, tab, tabCol: '#C62828', stroke: CS11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mr_teo', cast: { mr_teo: { x: 255, y: 450, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 770, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 770, 205);
  d.pop(hk2, mid('hooks', 0.35), end('hooks') + 0.25, 770, 360);
  d.pop(hk3, mid('hooks', 0.70), end('hooks') + 0.25, 770, 515);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

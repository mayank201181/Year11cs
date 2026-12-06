/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional CIE 0478 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.who('mr_teo'); d.who('priya'); d.who('trace'); d.who('gate'); d.who('bit');

  const banner = cs11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree Chapter 3 memory hooks + six CIE 0478 examiner traps', { w: 710, size: 30, stroke: CS11.gold, boldFill: '#FFE45C' });
  const hk1 = cs11Card(d.fg, '**FDE FETCH:** Please Make My Coffee Immediately (**PC → MAR → MDR → CIR** + PC+1)', { w: 715, size: 25, icon: 'tick', stroke: CS11.accent, boldFill: '#22D3EE' });
  const hk2 = cs11Card(d.fg, '**BUSES:** **A-One, D-Two, C-Two** (Address 1-way · Data & Control 2-way)', { w: 715, size: 25, icon: 'tick', stroke: CS11.good, boldFill: '#56D69B' });
  const hk3 = cs11Card(d.fg, '**NET BITS:** **IPv4 = 32** (4×8) · **MAC = 48** (6×8) · **IPv6 = 128** (8×16)', { w: 715, size: 25, icon: 'tick', stroke: CS11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  "PC counts instructions / holds current one" & "Control Bus is 1-way"\n✓  **PC** = **NEXT** address · **CIR** = **CURRENT** instruction · **Control Bus = BIDIRECTIONAL**!'],
    ['t2', 'TRAP 2', '✗  "Smartphones are embedded" & "4 cores run twice as fast as 2"\n✓  Phones = **general-purpose**! Cores face **inter-core overhead** & **sequential code**!'],
    ['t3', 'TRAP 3', '✗  Writing "water sensor" / "heat sensor" or skipping ADC & feedback\n✓  Name **moisture / humidity / temperature** + **ADC → Preset → Actuator → Feedback**!'],
    ['t4', 'TRAP 4', '✗  "RAM stores the user\'s saved files and photos"\n✓  Volatile **RAM** = **currently running OS, programs & data in use** · **ROM** = **BIOS / bootstrap**!'],
    ['t5', 'TRAP 5', '✗  Mixing **concentric** HDD tracks with optical **spiral**, or "fewer moving parts" on SSD\n✓  SSDs have **NO moving parts** and trap electrons in **Control + Floating Gate** transistors!'],
    ['t6', 'TRAP 6', '✗  "CPU executes from HDD in virtual memory" or "Cloud has no hard drives"\n✓  Pages swap **BACK into RAM** · Cloud = **remote physical servers** · Router = **Dest IP + Routing Table**!'],
  ].map(([id, tab, text]) => [id, cs11Card(d.fg, text, { w: 700, size: 25, tab, tabCol: '#C62828', stroke: CS11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('t2') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'mr_teo', cast: { mr_teo: { x: 255, y: 450, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 770, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 770, 205);
  d.pop(hk2, mid('hooks', 0.28), end('hooks') + 0.25, 770, 360);
  d.pop(hk3, mid('hooks', 0.56), end('hooks') + 0.25, 770, 515);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

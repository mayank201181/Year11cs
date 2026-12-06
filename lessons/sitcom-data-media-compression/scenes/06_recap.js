/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional CIE 0478 examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  const banner = cs11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree CIE 0478 memory hooks + six Paper 1 examiner traps', { w: 710, size: 30, stroke: CS11.gold, boldFill: '#FFE45C' });
  const hk1 = cs11Card(d.fg, '**King Milo Gave Tara Pure Energy:** KiB → MiB → GiB → TiB → PiB → EiB (÷ 8 then ÷ 1024)', { w: 710, size: 25, icon: 'tick', stroke: CS11.good, boldFill: CS11.good });
  const hk2 = cs11Card(d.fg, '**Some Rabbits Run Swiftly, Champ!:** Sample Rate × Resolution × Seconds × Channels', { w: 710, size: 25, icon: 'tick', stroke: CS11.accent, boldFill: CS11.accent });
  const hk3 = cs11Card(d.fg, '**2^Depth = Colours:** Depth is the EXPONENT (2⁸ = 256 → 8 bits, NEVER 256!)', { w: 710, size: 25, icon: 'tick', stroke: CS11.accent2, boldFill: CS11.accent2 });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Dividing by 1000 for KiB / MiB — or forgetting ÷ 8 first!\n✓  Always **bits ÷ 8 → Bytes ÷ 1024 → KiB ÷ 1024 → MiB**'],
    ['t2', 'TRAP 2', '✗  Multiplying Width × Height by 256 colours\n✓  Convert colours to bits first: **2⁸ = 256 → 8 bits/pixel**'],
    ['t3', 'TRAP 3', '✗  Defining sample rate as "bits per second"\n✓  **Sample rate = samples/sec (Hz)** · **Resolution = bits/sample**'],
    ['t4', 'TRAP 4', '✗  Leaving audio in minutes, kHz, or forgetting stereo\n✓  Convert **minutes × 60**, **kHz × 1000**, and **stereo × 2**!'],
    ['t5', 'TRAP 5', '✗  Merging non-adjacent RLE runs or saying RLE always shrinks\n✓  **AAABBBAAAA → 3A 3B 4A** · Alternating data can **double**!'],
    ['t6', 'TRAP 6', '✗  Recommending lossy compression for Python code or databases\n✓  Text, code & spreadsheets **MUST use lossless** (ZIP / RLE)!'],
  ].map(([id, tab, text]) => [id, cs11Card(d.fg, text, { w: 690, size: 27, tab, tabCol: '#DC2626', stroke: CS11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'mr_teo', cast: { mr_teo: { x: 255, y: 450, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.02, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 445, s: 1.02, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'mr_teo', cast: { mr_teo: { x: 255, y: 450, s: 1.02, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 760, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 205);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 765, 365);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 765, 525);

  TRAPS.forEach(([id, cardEl], idx) => {
    const tEnd = idx === TRAPS.length - 1 ? S.D + 5 : end(id) + 0.2;
    d.pop(cardEl, at(id) + 0.06, tEnd, 780, 380);
  });

  return t => { d.upd(t); };
});

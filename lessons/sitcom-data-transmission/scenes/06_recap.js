/* Scene 6: Save yourself some marks (3 guide mnemonics + 6 rapid confessional CIE 0478 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.who('mr_teo'); d.who('priya'); d.who('gate'); d.who('bit'); d.who('trace');

  const banner = cs11Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six CIE 0478 transmission traps', { w: 710, size: 31, stroke: CS11.gold, boldFill: '#FFE45C' });
  const hk1 = cs11Card(d.fg, '**PACKETS:** **H-P-T** = Header (IPs + #) · Payload (~64 KiB) · Trailer (CRC)', { w: 725, size: 25, icon: 'tick', stroke: CS11.accent, boldFill: '#22D3EE' });
  const hk2 = cs11Card(d.fg, '**ROADS:** **One-Way** (Simplex) · **Bridge** (Half-Duplex) · **Dual** (Full-Duplex)', { w: 725, size: 25, icon: 'tick', stroke: CS11.good, boldFill: '#56D69B' });
  const hk3 = cs11Card(d.fg, '**ARQ:** **A-T-R-L** = ACK/NAK · Timeout · Retransmit · Retry Limit', { w: 725, size: 25, icon: 'tick', stroke: CS11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  "The CRC error check is stored in the packet header."\n✓  **Header** = IPs, sequence #, hop count · **Trailer** = end marker + **CRC**!'],
    ['t2', 'TRAP 2', '✗  Omitting **simultaneously** or saying parallel wires "get tangled"\n✓  State **simultaneously** for Full-Duplex/Parallel; name **data skew & crosstalk**!'],
    ['t3', 'TRAP 3', '✗  "USB is Universal System Bus / parallel" or "parallel is always faster"\n✓  **USB** = **Universal Serial Bus** (asynchronous serial, max **~5 m** passive)!'],
    ['t4', 'TRAP 4', '✗  "A single parity bit catches all errors and fixes the broken bit."\n✓  Misses **even counts** of flips (e.g. 2 bits) — need a **2D Parity Block** to pinpoint 1 flip!'],
    ['t5', 'TRAP 5', '✗  Mixing up **Check Digits** with **Checksums**, or writing ISBN check digit **10**\n✓  **Check Digits** catch human entry errors · When **r = 0**, write **0** (NEVER 10)!'],
    ['t6', 'TRAP 6', '✗  Describing **ARQ** without **timeout**, or forgetting Echo Check\'s flaw\n✓  Lost packets bring no NAK → **timeout** resends! **Echo** can\'t tell outward vs return!'],
  ].map(([id, tab, text]) => [id, cs11Card(d.fg, text, { w: 705, size: 26, tab, tabCol: '#C62828', stroke: CS11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'mr_teo', cast: { mr_teo: { x: 255, y: 450, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 770, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 775, 200);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 775, 365);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 775, 530);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

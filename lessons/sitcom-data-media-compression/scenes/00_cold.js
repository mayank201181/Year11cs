/* Scene 0: Cold open (no card). Room C3: Priya panics over her "1 TB -> 931 GiB" drive and suggests
   lossy JPEG on Python + dividing KiB by 1000 -> Mr Teo, Bit, Gate & Trace launch an emergency binary audit ->
   Title card STACK OVERFLOWED Episode 2: The Missing 69 GiB. */
scene('cold', S => {
  const { at, end } = S;
  const d = cs11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(11,16,32,0.94)', stroke: o.stroke || CS11.accent, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', cs11Room(d.bg));
  d.add('title', cs11Title(d.bg, 'Episode 2: The Missing 69 GiB'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  // Bespoke prop: 1 TB Box vs 931 GiB OS Readout panel
  const drivePanel = G(d.fg);
  E('rect', { x: -340, y: -150, width: 680, height: 300, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, drivePanel);
  T(drivePanel, 0, -104, 'NEW EXTERNAL DRIVE DIAGNOSTIC', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1.5 });
  // Box box
  E('rect', { x: -305, y: -76, width: 270, height: 122, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: CS11.sky, 'stroke-width': 3 }, drivePanel);
  T(drivePanel, -170, -40, 'BOX LABEL (SI)', { size: 19, weight: 800, anchor: 'middle', fill: CS11.sky });
  T(drivePanel, -170, 14, '1 TB', { size: 52, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Arrow
  T(drivePanel, 0, -2, '→', { size: 46, weight: 800, anchor: 'middle', fill: CS11.gold });
  // OS readout box
  E('rect', { x: 35, y: -76, width: 270, height: 122, rx: 14, fill: 'rgba(255,107,107,0.16)', stroke: CS11.bad, 'stroke-width': 3 }, drivePanel);
  T(drivePanel, 170, -40, 'LAPTOP OS (IEC)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(drivePanel, 170, 14, '931 GiB', { size: 48, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  // Alert bar
  E('rect', { x: -290, y: 68, width: 580, height: 54, rx: 12, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 2.5 }, drivePanel);
  T(drivePanel, 0, 103, 'PRIYA ALERT: "WHERE DID 69 GiB GO?!"', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cLoc = pill('Room C3 · Singapore · CIE 0478 Paper 1', { stroke: CS11.accent });
  const cBadPlan = cs11Card(d.fg, '**PRIYA\'S EMERGENCY PLAN:**\n1. Run **lossy JPEG** on **project.py**?\n2. Divide bytes by **1000** to get **KiB**?', { w: 670, size: 28, tab: 'BAD IDEA', tabCol: '#DC2626', stroke: CS11.bad, boldFill: '#FCA5A5' });
  const stmp = cs11Stamp(d.fg, 'STEP AWAY!', '#EF4444');
  const cTeo = cs11Card(d.fg, '**TWO BUGS IN FIVE SECONDS:**\n• Missing 69 GiB = **1000 (SI)** vs **1024 (IEC)**\n• Lossy compression **wrecks Python on line 1**!', { w: 635, size: 26, stroke: CS11.accent, boldFill: '#FFE45C' });
  const cBit = cs11Card(d.fg, '**INSIDE EVERY CPU:**\nSwitches only know **0** and **1** — yet binary represents **text, sampled audio, and bitmap images**.', { w: 680, size: 28, stroke: CS11.sky, boldFill: '#22D3EE' });
  const cAudit = cs11Steps(d.fg, 'ROOM C3 BINARY AUDIT (CIE 0478)', [
    ['1. TEXT', 'ASCII (7/8-bit) vs Unicode (16/32-bit)'],
    ['2. SOUND', 'ADC sampling: Rate (Hz) & Resolution (bits)'],
    ['3. IMAGES', 'Bitmap pixels, Resolution & Colour Depth'],
    ['4. UNITS', 'IEC binary ladder (÷ 8 then ÷ 1024)'],
    ['5. SHRINK', 'Lossless (RLE / ZIP) vs Lossy (MP3 / JPEG)'],
  ], { w: 710, stroke: CS11.accent2 });
  const cTrace = cs11Card(d.fg, '**NO CALCULATORS ON PAPER 1!**\nAudit every **÷ 8** (bits → Bytes) and **÷ 1024** (Bytes → KiB → MiB) by cancelling powers of 2!', { w: 680, size: 27, tab: 'TRACE RULE', tabCol: '#047857', stroke: CS11.good, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('priya1') - 0.05, { set: 'room', cast: { priya: { x: 210, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('priya2') - 0.05, { set: 'room', cast: { priya: { x: 210, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('teo1') - 0.05, { set: 'room', cast: { mr_teo: { x: 210, y: 465, s: 0.94, mood: 'deadpan' }, priya: { x: 1030, y: 495, s: 0.78, mood: 'shock' } } })
    .shot(at('bit1') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 425, s: 1.02, mood: 'happy' } } })
    .shot(at('gate1') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 425, s: 1.02, mood: 'smug' } } })
    .shot(at('trace1') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 425, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      priya: { x: 190, y: 635, s: 0.44, mood: 'shock' },
      mr_teo: { x: 395, y: 635, s: 0.44, mood: 'deadpan' },
      bit: { x: 600, y: 635, s: 0.42, mood: 'happy' },
      gate: { x: 805, y: 635, s: 0.42, mood: 'smug' },
      trace: { x: 1010, y: 635, s: 0.42, mood: 'happy' },
    } });

  d.lower('priya', at('priya1') + 0.1, 2.7);
  d.lower('mr_teo', at('teo1') + 0.1, 2.7);
  d.lower('bit', at('bit1') + 0.1, 2.7);
  d.lower('gate', at('gate1') + 0.1, 2.7);
  d.lower('trace', at('trace1') + 0.1, 2.7);
  d.shake(at('teo1') + 0.06, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(drivePanel, at('priya1') + 0.08, end('priya1') + 0.2, 765, 330);
  d.pop(cBadPlan, at('priya2') + 0.08, end('priya2') + 0.2, 765, 345);
  d.pop(cTeo, at('teo1') + 0.08, end('teo1') + 0.22, 635, 365);
  d.pop(stmp, at('teo1') + 0.12, end('teo1') + 0.2, 635, 175);
  d.pop(cBit, at('bit1') + 0.08, end('bit1') + 0.2, 775, 345);
  d.pop(cAudit, at('gate1') + 0.06, end('gate1') + 0.2, 775, 345);
  d.pop(cTrace, at('trace1') + 0.08, end('trace1') + 0.22, 775, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('teo1') && t < at('bit1')) stmp.set(P(t, at('teo1') + 0.12, 0.32, linear));
    if (t >= at('gate1') && t < at('trace1')) {
      const p = clamp((t - at('gate1')) / Math.max(0.1, end('gate1') - at('gate1')));
      cAudit.step(1 + p * 4.5);
    }
  };
});

/* Scene 2: Hexadecimal & the nibble bridge.
   Showpiece: 4-Bit Nibble-to-Hex Converter Bridge (16-bit crash dump -> B4E3 & 8-bit 10101101 -> AD),
   A-F lookup strip, leading-zero nibble trap, 5 CIE real uses with #FF8800 swatch, and RAM myth bust. */
scene('hex', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('priya'); d.who('bit'); d.who('trace'); d.who('gate');

  const cWhy = cs11Card(d.fg, '**HEXADECIMAL (BASE 16) — COMPACT HUMAN SHORTHAND**\n• **1 hex digit** = **4 binary bits** (**1 nibble**)\n• **2 hex digits** = **8 binary bits** (**1 byte**)\n• Because **16 = 2⁴**, binary converts to hex in exact 4-bit blocks!', { w: 710, size: 28, stroke: CS11.accent, tab: 'BASE 16', tabCol: '#0E7490', boldFill: '#FFE45C' });

  // Animated A-F Lookup Strip
  const afPanel = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, afPanel);
  T(afPanel, 0, -124, 'ALL BOYS CAN DO EXAM FINALS', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(afPanel, 0, -86, 'Memorise A–F cold (NEVER write A = 11!)', { size: 22, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const AF = [['A', '10', '1010'], ['B', '11', '1011'], ['C', '12', '1100'], ['D', '13', '1101'], ['E', '14', '1110'], ['F', '15', '1111']];
  const afBoxes = AF.map(([ch, dec, bin], i) => {
    const bx = -275 + i * 110;
    const g = G(afPanel); tr(g, bx, 18);
    const r = E('rect', { x: -48, y: -64, width: 96, height: 142, rx: 14, fill: '#15223B', stroke: CS11.accent, 'stroke-width': 3 }, g);
    T(g, 0, -16, ch, { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 24, '= ' + dec, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 58, bin, { size: 19, weight: 700, anchor: 'middle', fill: CS11.accent, font: FB });
    return { g, r };
  });
  T(afPanel, 0, 140, 'Digits 0–9 stay 0–9 · Letters A–F represent 10–15', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // SHOWPIECE 1: 16-Bit 4-Nibble Converter Bridge (1011 0100 1110 0011 -> B4E3)
  const bridge16 = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, bridge16);
  T(bridge16, 0, -168, '4-BIT NIBBLE BRIDGE: 16-BIT CRASH DUMP → HEX', { size: 24, weight: 800, anchor: 'middle', fill: CS11.accent });
  T(bridge16, 0, -134, 'Split into four 4-bit nibbles (weights 8, 4, 2, 1) — skip denary!', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const NIBS16 = [
    { bits: '1 0 1 1', sum: '8+2+1 = 11', hex: 'B', col: '#22D3EE' },
    { bits: '0 1 0 0', sum: '4 = 4', hex: '4', col: '#A78BFA' },
    { bits: '1 1 1 0', sum: '8+4+2 = 14', hex: 'E', col: '#F5B731' },
    { bits: '0 0 1 1', sum: '2+1 = 3', hex: '3', col: '#56D69B' },
  ];
  const n16Els = NIBS16.map((n, i) => {
    const cx = -264 + i * 176;
    const g = G(bridge16); tr(g, cx, -26);
    E('rect', { x: -80, y: -82, width: 160, height: 132, rx: 14, fill: '#0F172A', stroke: n.col, 'stroke-width': 3 }, g);
    T(g, 0, -54, '8  4  2  1', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    T(g, 0, -10, n.bits, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 30, n.sum, { size: 19, weight: 700, anchor: 'middle', fill: n.col, font: FB });
    const ar = arrow(g, 0, 56, 0, 88, { color: n.col, width: 4, head: 11 });
    const out = G(g); tr(out, 0, 126);
    E('rect', { x: -46, y: -32, width: 92, height: 64, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: '#FFE45C', 'stroke-width': 3.5 }, out);
    T(out, 0, 16, n.hex, { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return { g, ar, out };
  });
  const b16Foot = chip(bridge16, '1011010011100011₂  =  B4E3₁₆', { size: 24, fill: '#15223B', stroke: '#56D69B', sw: 3, color: '#56D69B' });
  tr(b16Foot, 0, 176);

  // SHOWPIECE 2: 8-Bit Byte Bridge (10101101 -> AD = 173)
  const bridge8 = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, bridge8);
  T(bridge8, 0, -172, '8-BIT BYTE → TWO NIBBLES → HEXADECIMAL', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const drawNib8 = (cx, title, bits, math, hex, col) => {
    const g = G(bridge8); tr(g, cx, -32);
    E('rect', { x: -162, y: -104, width: 324, height: 176, rx: 16, fill: '#0F172A', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -72, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -36, '8     4     2     1', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    T(g, 0, 10, bits, { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 52, math, { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    const badge = G(g); tr(badge, 0, 118);
    E('rect', { x: -56, y: -32, width: 112, height: 64, rx: 14, fill: 'rgba(245,183,49,0.2)', stroke: col, 'stroke-width': 3.5 }, badge);
    T(badge, 0, 16, hex, { size: 46, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { g, badge };
  };
  const nibU = drawNib8(-178, 'UPPER NIBBLE (16s)', '1  0  1  0', '8 + 2 = 10 → Hex A', 'A', '#22D3EE');
  const nibL = drawNib8(178, 'LOWER NIBBLE (1s)', '1  1  0  1', '8 + 4 + 1 = 13 → Hex D', 'D', '#F5B731');
  const b8Foot = T(bridge8, 0, 180, 'Base-16 Check:  10 × 16 + 13  =  160 + 13  =  173₁₀', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Leading-zero compare card
  const cPad = cs11Compare(d.fg,
    { title: '✗ DROPPED ZEROS', body: 'Hex **3F** → **111111** (6 bits!)\nHex **52** → **10110** (wrong!)\nAlways keep **4 bits per digit**!', col: CS11.bad },
    { title: '✓ FULL 4-BIT NIBBLES', body: 'Hex **3F** → **0011 1111**\nHex **52** → **0101 0010**\n16-bit **16AF** = **5,807**', col: CS11.good },
    { w: 720 }
  );

  // Real-world 5 CIE uses panel with #FF8800 live swatch
  const usesBox = G(d.fg);
  E('rect', { x: -365, y: -205, width: 730, height: 410, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, usesBox);
  T(usesBox, 0, -160, 'FIVE CIE 0478 REAL USES OF HEXADECIMAL', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Swatch row for #FF8800
  E('rect', { x: -335, y: -136, width: 670, height: 74, rx: 14, fill: '#15223B', stroke: '#FF8800', 'stroke-width': 2.5 }, usesBox);
  E('rect', { x: -318, y: -122, width: 46, height: 46, rx: 10, fill: '#FF8800', stroke: '#FFFFFF', 'stroke-width': 2.5 }, usesBox);
  T(usesBox, -254, -104, '1. HTML / CSS Colours:  #FF8800', { size: 23, weight: 800, fill: '#FFFFFF' });
  T(usesBox, -254, -74, 'FF (255) Red · 88 (136) Green · 00 (0) Blue  (24 bits)', { size: 19, weight: 700, fill: '#FDBA74', font: FB });
  const otherUses = [
    ['2. MAC Addresses:', '48-bit NIC ID  (00:1A:2B:3C:4D:5E)'],
    ['3. IPv6 Addresses:', '128-bit network address (eight 4-hex groups)'],
    ['4. Error Codes:', 'Compact fault codes  (0xC0000005)'],
    ['5. Memory Dumps:', 'Inspecting RAM & assembly (2 hex = 1 byte)'],
  ];
  otherUses.forEach(([k, v], i) => {
    const yy = -26 + i * 54;
    E('rect', { x: -335, y: yy - 24, width: 670, height: 44, rx: 10, fill: 'rgba(255,255,255,0.05)' }, usesBox);
    T(usesBox, -316, yy + 6, k, { size: 21, weight: 800, fill: CS11.accent });
    T(usesBox, -102, yy + 6, v, { size: 21, weight: 700, fill: '#F8FAFC', font: FB });
  });

  // Myth + Myth Bust
  const cMyth = cs11Card(d.fg, '**PRIYA\'S MOCK ANSWER:**\n"Programmers use hexadecimal because it takes up **less space in RAM**."', { w: 680, size: 29, stroke: CS11.bad, tab: '0 MARKS!', tabCol: '#B91C1C', boldFill: '#FCA5A5' });
  const cMythFix = cs11Card(d.fg, '**EXAM TRUTH:** Computers store **BINARY ONLY** in hardware!\nHex saves **zero RAM** — it makes binary **4× shorter**, **easier for humans to read & debug**, and **less error-prone**.', { w: 700, size: 28, icon: 'tick', stroke: CS11.good, tab: 'EXAMINER RULE', tabCol: '#15803D', boldFill: '#56D69B' });
  const stmpRam = cs11Stamp(d.fg, 'SAVES ZERO RAM!', '#EF4444');

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('letters') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('crash') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('byte173') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('padzero') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('uses') - 0.05, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('myth') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.05, mood: 'shock' } } })
    .shot(at('mythfix') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'deadpan' } } });

  d.shake(at('mythfix') + 0.12, 8);

  d.pop(cWhy, at('why') + 0.08, end('why') + 0.2, 770, 375);
  d.pop(afPanel, at('letters') + 0.06, end('letters') + 0.2, 775, 380);
  d.pop(bridge16, at('crash') + 0.06, end('crash') + 0.2, 775, 385);
  d.pop(bridge8, at('byte173') + 0.06, end('byte173') + 0.2, 775, 385);
  d.pop(cPad, at('padzero') + 0.08, end('padzero') + 0.2, 785, 375);
  d.pop(usesBox, at('uses') + 0.08, end('uses') + 0.2, 775, 385);
  d.pop(cMyth, at('myth') + 0.08, end('myth') + 0.2, 785, 375);
  d.pop(cMythFix, at('mythfix') + 0.08, end('mythfix') + 0.25, 785, 420);
  d.pop(stmpRam, at('mythfix') + 0.12, end('mythfix') + 0.25, 785, 195);

  return t => {
    d.upd(t);
    if (t >= at('letters') && t < at('crash')) {
      const p = clamp((t - at('letters')) / Math.max(0.1, end('letters') - at('letters')));
      afBoxes.forEach((b, i) => {
        const on = p * 7 >= i + 0.5;
        b.r.setAttribute('stroke', on ? '#FFE45C' : '#334155');
        b.r.setAttribute('fill', on ? 'rgba(245,183,49,0.22)' : '#15223B');
      });
    }
    if (t >= at('crash') && t < at('byte173')) {
      const p = clamp((t - at('crash')) / Math.max(0.1, end('crash') - at('crash')));
      n16Els.forEach((el, i) => {
        const q = P(p, 0.15 + i * 0.16, 0.18, pop);
        el.ar.set(clamp((p - (0.1 + i * 0.16)) / 0.14));
        op(el.out, clamp(q * 2));
      });
      op(b16Foot, P(p, 0.78, 0.16, linear));
    }
    if (t >= at('byte173') && t < at('padzero')) {
      const p = clamp((t - at('byte173')) / Math.max(0.1, end('byte173') - at('byte173')));
      op(nibU.badge, P(p, 0.18, 0.2, pop));
      op(nibL.badge, P(p, 0.45, 0.2, pop));
      op(b8Foot, P(p, 0.72, 0.2, linear));
    }
    if (t >= at('mythfix')) stmpRam.set(P(t, at('mythfix') + 0.12, 0.35, linear));
  };
});

/* Scene 1: Text: ASCII & Unicode. Character sets, 7/8-bit ASCII vs 16/32-bit Unicode animated comparison table,
   consecutive ASCII codes ('0'=48, 'A'=65, 'a'=97, '7'=55 vs Bell=7), deducing 'E'=69 (01000101 / 45 hex) + bit-5 case flip,
   Unicode misconception bust, and 4096-character file size calculation (4 KiB vs 8 KiB). */
scene('text', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  // Bespoke Animated Visual 1: ASCII vs Unicode Character Table
  function buildAsciiUnicodeTable(parent) {
    const g = G(parent);
    E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 3.5 }, g);
    T(g, 0, -182, 'ASCII (7 / 8-BIT) vs UNICODE (16 / 32-BIT)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });

    // Left column: ASCII
    const asc = G(g);
    E('rect', { x: -340, y: -158, width: 325, height: 356, rx: 16, fill: 'rgba(34,211,238,0.10)', stroke: CS11.accent, 'stroke-width': 3 }, asc);
    T(asc, -177, -124, 'ASCII (1 Byte / Char)', { size: 22, weight: 800, anchor: 'middle', fill: CS11.accent });
    T(asc, -322, -88, '• 7-bit Standard: 2⁷ = 128', { size: 20, weight: 700, fill: '#F8FAFC', font: FB });
    T(asc, -322, -56, '• 8-bit Extended: 2⁸ = 256', { size: 20, weight: 700, fill: '#F8FAFC', font: FB });
    E('rect', { x: -322, y: -34, width: 288, height: 140, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: 'rgba(34,211,238,0.45)', 'stroke-width': 2 }, asc);
    T(asc, -306, -4, "'0' = 48   00110000", { size: 20, weight: 700, fill: '#E2E8F0', font: FB });
    T(asc, -306, 28, "'7' = 55   00110111", { size: 20, weight: 700, fill: '#FFE45C', font: FB });
    T(asc, -306, 60, "'A' = 65   01000001", { size: 20, weight: 700, fill: '#56D69B', font: FB });
    T(asc, -306, 92, "'a' = 97   01100001 (+32)", { size: 20, weight: 700, fill: '#38BDF8', font: FB });
    T(asc, -177, 140, '✓ Compact: 1 byte/char', { size: 19, weight: 800, anchor: 'middle', fill: CS11.good, font: FB });
    T(asc, -177, 172, '✗ English / Latin only', { size: 19, weight: 800, anchor: 'middle', fill: CS11.bad, font: FB });

    // Right column: Unicode
    const uni = G(g);
    E('rect', { x: 15, y: -158, width: 325, height: 356, rx: 16, fill: 'rgba(167,139,250,0.12)', stroke: CS11.accent2, 'stroke-width': 3 }, uni);
    T(uni, 177, -124, 'UNICODE (2–4 Bytes)', { size: 22, weight: 800, anchor: 'middle', fill: CS11.accent2 });
    T(uni, 32, -88, '• 16-bit: 2¹⁶ = 65,536', { size: 20, weight: 700, fill: '#F8FAFC', font: FB });
    T(uni, 32, -56, '• 32-bit: 2³² ≈ 4.3 billion', { size: 20, weight: 700, fill: '#F8FAFC', font: FB });
    E('rect', { x: 32, y: -34, width: 288, height: 140, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: 'rgba(167,139,250,0.5)', 'stroke-width': 2 }, uni);
    T(uni, 48, -4, "U+0041 → 'A' (= ASCII!)", { size: 20, weight: 700, fill: '#56D69B', font: FB });
    T(uni, 48, 30, "U+4E2D → 中  (Chinese)", { size: 20, weight: 700, fill: '#F8FAFC', font: FB });
    T(uni, 48, 64, "U+0639 → ع   (Arabic)", { size: 20, weight: 700, fill: '#F8FAFC', font: FB });
    T(uni, 48, 96, "U+1F680 → 🚀 (Emojis)", { size: 20, weight: 700, fill: '#FFE45C', font: FB });
    T(uni, 177, 140, '✓ All world scripts & emojis', { size: 19, weight: 800, anchor: 'middle', fill: CS11.good, font: FB });
    T(uni, 177, 172, '✗ Uses more bits → larger file', { size: 19, weight: 800, anchor: 'middle', fill: CS11.bad, font: FB });

    g.setUni = p => op(uni, clamp(p));
    g.setUni(0);
    return g;
  }

  // Bespoke Animated Visual 2: Consecutive ASCII Code & Bit-5 Case Flip Register
  function buildBitFlipBoard(parent) {
    const g = G(parent);
    E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 3.5 }, g);
    T(g, 0, -162, "DEDUCE 'E' FROM 'A' = 65  &  BIT-5 CASE FLIP", { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Consecutive strip A -> B -> C -> D -> E
    const letters = [['A', 65], ['B', 66], ['C', 67], ['D', 68], ['E', 69]];
    const boxes = letters.map(([ch, code], i) => {
      const bx = -260 + i * 130;
      const b = G(g); tr(b, bx, -95);
      const r = E('rect', { x: -50, y: -38, width: 100, height: 76, rx: 12, fill: i === 4 ? 'rgba(86,214,155,0.22)' : 'rgba(56,189,248,0.14)', stroke: i === 4 ? CS11.good : CS11.sky, 'stroke-width': i === 4 ? 3.5 : 2 }, b);
      T(b, 0, -4, `'${ch}'`, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      T(b, 0, 26, String(code), { size: 22, weight: 800, anchor: 'middle', fill: i === 4 ? CS11.good : '#FFE45C', font: FB });
      return { b, r };
    });

    // 8-bit binary register for 'E' (69 = 01000101) / 'e' (101 = 01100101)
    const weights = [128, 64, 32, 16, 8, 4, 2, 1];
    const bitsE = [0, 1, 0, 0, 0, 1, 0, 1];
    const bitTexts = [], bitRects = [];
    weights.forEach((w, i) => {
      const x = -280 + i * 80;
      T(g, x, -4, String(w), { size: 17, weight: 700, anchor: 'middle', fill: i === 2 ? '#FFE45C' : '#94A3B8', font: FB });
      const rect = E('rect', { x: x - 31, y: 8, width: 62, height: 64, rx: 10, fill: i === 2 ? 'rgba(245,183,49,0.18)' : 'rgba(30,41,59,0.9)', stroke: i === 2 ? CS11.gold : '#475569', 'stroke-width': i === 2 ? 3 : 2 }, g);
      const txt = T(g, x, 50, String(bitsE[i]), { size: 32, weight: 800, anchor: 'middle', fill: bitsE[i] ? CS11.good : '#CBD5E1' });
      bitRects.push(rect); bitTexts.push(txt);
    });

    const summary = T(g, 0, 118, "'E' = 69 (64 + 4 + 1)  =  0100 0101₂  =  45₁₆", { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
    const flipNote = T(g, 0, 162, "Flip bit 5 (+32):  'E' (69) → 'e' (101)  ·  'A' (65) → 'a' (97)", { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

    g.setMode = (stepP, flipOn) => {
      boxes.forEach(({ b }, i) => op(b, clamp(stepP * 5 - i)));
      setText(bitTexts[2], flipOn ? '1' : '0');
      attr(bitTexts[2], 'fill', flipOn ? '#FFE45C' : '#CBD5E1');
      attr(bitRects[2], 'fill', flipOn ? 'rgba(245,183,49,0.34)' : 'rgba(245,183,49,0.14)');
      setText(summary, flipOn ? "'e' = 101 (64 + 32 + 4 + 1)  =  0110 0101₂  =  65₁₆" : "'E' = 69 (64 + 4 + 1)  =  0100 0101₂  =  45₁₆");
      op(flipNote, flipOn ? 1 : 0.45);
    };
    g.setMode(1, false);
    return g;
  }

  const cDef = cs11Card(d.fg, '**CHARACTER SET (CIE 0478)**\nA standardised table mapping every letter, digit, punctuation mark, space (**32**), and control code to a **unique binary number**.', { w: 700, size: 28, tab: 'DEFINITION', tabCol: '#0284C7', stroke: CS11.accent, boldFill: '#FFE45C' });
  const tblAsc = buildAsciiUnicodeTable(d.fg);
  const tblUni = buildAsciiUnicodeTable(d.fg);
  const cConsec = cs11Card(d.fg, '**CONSECUTIVE ASCII CODES**\n• **\'0\' = 48**  →  **\'7\' = 48 + 7 = 55** (00110111)\n• NOT integer 7 (**00000111** = ASCII Bell control code!)\n• **\'A\' = 65**  ·  **\'a\' = 97**  (difference = **+32**)', { w: 700, size: 27, tab: 'KEY PATTERN', tabCol: '#047857', stroke: CS11.good, boldFill: '#FFE45C' });
  const bitBoard = buildBitFlipBoard(d.fg);
  const cMyth = cs11Card(d.fg, '**PRIYA\'S GUESS:**\n"Unicode is newer, so it uses **fewer** bits per character than ASCII?"', { w: 660, size: 29, tab: 'MYTH CHECK', tabCol: '#DC2626', stroke: CS11.bad, boldFill: '#FCA5A5' });
  const cmpTrade = cs11Compare(d.fg,
    { title: 'ASCII (7 / 8-BIT)', body: '• **1 byte** per character\n• **128 / 256** codes\n• Compact files, **English/Latin only**', col: CS11.sky },
    { title: 'UNICODE (16 / 32-BIT)', body: '• **2–4 bytes** (UTF-8: 1–4 B)\n• Up to **4.3 billion** codes\n• All scripts + emojis, **larger files**', col: CS11.accent2 },
    { w: 730 }
  );
  const cCalc = cs11Steps(d.fg, 'WORKED EXAMPLE: 4096-CHARACTER DOCUMENT', [
    ['SPACES', 'Spaces & newlines count too! (Space = ASCII 32)'],
    ['8-BIT ASCII', '1 byte/char → 4096 B ÷ 1024 = **4 KiB**'],
    ['16-BIT UNI', '2 bytes/char → (4096 × 2) = 8192 B ÷ 1024 = **8 KiB**'],
    ['TAKEAWAY', 'Unicode covers the world — at **2× the storage**!'],
  ], { w: 720, stroke: CS11.good });

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 200, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('ascii') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('consec') - 0.05, { set: 'room', cast: { trace: { x: 195, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('exE') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('uni') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('myth') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 445, s: 1.02, mood: 'happy' } } })
    .shot(at('trade') - 0.05, { set: 'room', cast: { mr_teo: { x: 200, y: 480, s: 0.94, mood: 'deadpan' } } })
    .shot(at('calcT') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.92, mood: 'happy' } } });

  d.pop(cDef, at('cset') + 0.06, end('cset') + 0.2, 765, 370);
  d.pop(tblAsc, at('ascii') + 0.06, end('ascii') + 0.2, 770, 385);
  d.pop(cConsec, at('consec') + 0.06, end('consec') + 0.2, 765, 375);
  d.pop(bitBoard, at('exE') + 0.06, end('exE') + 0.2, 770, 385);
  d.pop(tblUni, at('uni') + 0.06, end('uni') + 0.2, 770, 385);
  d.pop(cMyth, at('myth') + 0.06, end('myth') + 0.2, 780, 375);
  d.pop(cmpTrade, at('trade') + 0.06, end('trade') + 0.2, 765, 380);
  d.pop(cCalc, at('calcT') + 0.06, S.D + 5, 765, 385);

  return t => {
    d.upd(t);
    tblAsc.setUni(0);
    if (t >= at('uni') - 0.05) tblUni.setUni(P(t, at('uni') + 0.12, 0.45, ease));

    if (t >= at('exE') - 0.05 && t < at('uni')) {
      const pStep = P(t, at('exE') + 0.08, 1.8, linear);
      const flipOn = t >= mid('exE', 0.62);
      bitBoard.setMode(pStep, flipOn);
    }
    if (t >= at('calcT') - 0.05) {
      const p = clamp((t - at('calcT')) / Math.max(0.1, end('calcT') - at('calcT')));
      cCalc.step(1 + p * 3.4);
    }
  };
});

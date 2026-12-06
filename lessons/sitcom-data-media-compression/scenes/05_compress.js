/* Scene 5: Lossless (RLE) vs lossy compression. Why compress (3 CIE reasons), bespoke animated Lossless RLE Compressor
   vs Lossy JPEG/MP3 Shredder, MP3 perceptual music shaping + auditory masking (3-mark favourite), JPEG vs ZIP,
   animated RLE pixel row with Run-Boundary Slash Test (G G G G G | W W W | G G: 10 B -> 6 B, 4 B saved),
   and RLE failure alert (ABABABAB: 8 B -> 16 B DOUBLED!). */
scene('compress', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  // Bespoke Animated Visual 1: Lossless Compressor vs Lossy Shredder
  function buildCompressionMachine(parent) {
    const g = G(parent);
    E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 3.5 }, g);
    T(g, 0, -182, 'LOSSLESS COMPRESSOR  vs  LOSSY SHREDDER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.8 });

    // Left Chamber: LOSSLESS
    const leftC = G(g);
    E('rect', { x: -345, y: -156, width: 332, height: 356, rx: 16, fill: 'rgba(34,197,94,0.10)', stroke: CS11.good, 'stroke-width': 3 }, leftC);
    T(leftC, -179, -122, 'LOSSLESS (RLE · ZIP · PNG)', { size: 20, weight: 800, anchor: 'middle', fill: CS11.good });
    // Mini lossless loop icon (File <-> Zip <-> Exact File)
    E('rect', { x: -322, y: -96, width: 112, height: 52, rx: 10, fill: '#1E293B', stroke: CS11.good, 'stroke-width': 2 }, leftC);
    T(leftC, -266, -64, 'code.py', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(leftC, -179, -64, '⇄', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
    E('rect', { x: -148, y: -96, width: 112, height: 52, rx: 10, fill: 'rgba(86,214,155,0.22)', stroke: CS11.good, 'stroke-width': 2 }, leftC);
    T(leftC, -92, -64, '100% EXACT', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
    T(leftC, -326, -10, '• Zero data lost (bit-for-bit)', { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
    T(leftC, -326, 22, '• Uses RLE & dictionary coding', { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
    T(leftC, -326, 54, '• ~20%–60% smaller (FLAC/ZIP)', { size: 19, weight: 700, fill: '#CBD5E1', font: FB });
    E('rect', { x: -326, y: 78, width: 294, height: 96, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: CS11.good, 'stroke-width': 2 }, leftC);
    T(leftC, -179, 108, 'MANDATORY FOR:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(leftC, -179, 136, 'Python code · Text · Databases', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
    T(leftC, -179, 162, 'Spreadsheets · Executables', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

    // Right Chamber: LOSSY SHREDDER
    const rightC = G(g);
    E('rect', { x: 13, y: -156, width: 332, height: 356, rx: 16, fill: 'rgba(255,107,107,0.10)', stroke: CS11.bad, 'stroke-width': 3 }, rightC);
    T(rightC, 179, -122, 'LOSSY (MP3 · JPEG · MP4)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    // Mini shredder graphic
    E('rect', { x: 38, y: -96, width: 282, height: 52, rx: 10, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2 }, rightC);
    const shredBars = [];
    for (let i = 0; i < 6; i++) {
      shredBars.push(E('rect', { x: 56 + i * 44, y: -86, width: 22, height: 32, rx: 4, fill: '#EF4444', opacity: 0.7 }, rightC));
    }
    T(rightC, 179, -64, 'PERMANENTLY DELETED', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(rightC, 32, -10, '• Original CANNOT be restored', { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
    T(rightC, 32, 22, '• Drops imperceptible details', { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
    T(rightC, 32, 54, '• 70%–95% smaller files!', { size: 19, weight: 800, fill: '#FFE45C', font: FB });
    E('rect', { x: 32, y: 78, width: 294, height: 96, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: CS11.bad, 'stroke-width': 2 }, rightC);
    T(rightC, 179, 108, 'IDEAL FOR:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rightC, 179, 136, 'Streaming music (MP3 / AAC)', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
    T(rightC, 179, 162, 'Web photos (JPEG) · Video (MP4)', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

    g.setStage = (showRight, t) => {
      op(rightC, showRight ? 1 : 0.12);
      shredBars.forEach((b, i) => {
        const yOff = showRight ? ((t * 28 + i * 7) % 14) - 7 : 0;
        tr(b, 0, yOff * 0.4);
      });
    };
    g.setStage(false, 0);
    return g;
  }

  // Bespoke Animated Visual 2: RLE Pixel Row & Run-Boundary Slash Test (G G G G G | W W W | G G -> 6 B)
  function buildRleAnimator(parent) {
    const g = G(parent);
    E('rect', { x: -365, y: -215, width: 730, height: 430, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 3.5 }, g);
    T(g, 0, -172, 'RUN-LENGTH ENCODING (RLE): SLASH-TEST WORKED EXAMPLE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, -134, 'RAW PIXEL ROW (10 × 1-byte pixels = 10 bytes):', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

    // 10 pixel boxes: 5 G, 3 W, 2 G (centred symmetrically -307..+307)
    const row = ['G', 'G', 'G', 'G', 'G', 'W', 'W', 'W', 'G', 'G'];
    row.forEach((ch, i) => {
      const px = -307 + i * 62;
      const isG = ch === 'G';
      E('rect', { x: px, y: -112, width: 56, height: 56, rx: 8, fill: isG ? '#16A34A' : '#F8FAFC', stroke: '#0B1020', 'stroke-width': 2.5 }, g);
      T(g, px + 28, -75, ch, { size: 26, weight: 800, anchor: 'middle', fill: isG ? '#FFFFFF' : '#0F172A' });
    });

    // Animated gold slash bars centred in gaps after index 4 (x=0) and index 7 (x=186)
    const slash1 = E('line', { x1: 0, y1: -124, x2: 0, y2: -44, stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
    const slash2 = E('line', { x1: 186, y1: -124, x2: 186, y2: -44, stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);

    T(g, 0, -14, '▼  Encode each CONSECUTIVE run as (count, value)  ▼', { size: 20, weight: 800, anchor: 'middle', fill: CS11.accent, font: FB });

    // 3 output RLE pair boxes
    const pairs = [
      ['(5, G)', '2 bytes', -220],
      ['(3, W)', '2 bytes', 0],
      ['(2, G)', '2 bytes', 220],
    ];
    const pairEls = pairs.map(([lbl, sub, cx]) => {
      const pg = G(g); tr(pg, cx, 50);
      E('rect', { x: -86, y: -38, width: 172, height: 76, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: CS11.good, 'stroke-width': 3 }, pg);
      T(pg, 0, 2, lbl, { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
      T(pg, 0, 28, sub, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
      return pg;
    });

    // Bottom summary bar
    const resBar = G(g); tr(resBar, 0, 152);
    E('rect', { x: -335, y: -36, width: 670, height: 72, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: CS11.gold, 'stroke-width': 2.5 }, resBar);
    T(resBar, 0, -4, '3 pairs × 2 bytes = 6 bytes  (SAVED: 10 − 6 = 4 bytes!)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
    T(resBar, 0, 24, 'NEVER merge separated Gs into (7, G) — only ADJACENT runs!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

    g.setRle = p => {
      op(slash1, clamp(p * 4));
      op(slash2, clamp((p - 0.15) * 4));
      pairEls.forEach((pg, i) => op(pg, clamp((p - 0.25 - i * 0.15) * 4)));
      op(resBar, clamp((p - 0.65) * 3.5));
    };
    g.setRle(0);
    return g;
  }

  const cWhy = cs11Steps(d.fg, 'WHY COMPRESS DATA? (3 CIE REASONS)', [
    ['STORAGE', 'Less space required on drives & cloud servers'],
    ['SPEED', 'Faster transmission (shorter upload & download)'],
    ['BANDWIDTH', 'Less network bandwidth (no buffering, fits email)'],
  ], { w: 720, stroke: CS11.accent });
  const compMach = buildCompressionMachine(d.fg);
  const cMp3 = cs11Card(d.fg, '**CIE 3-MARK MP3 MECHANISM (LOSSY):**\n1. Uses **perceptual music shaping** (permanently deletes data).\n2. Removes frequencies **outside human hearing** (**< 20 Hz** or **> 20 kHz**).\n3. **Auditory masking**: drops **quieter sounds masked by simultaneous louder sounds**.', { w: 720, size: 25, tab: '3-MARK FAVOURITE', tabCol: '#7C3AED', stroke: CS11.accent2, boldFill: '#FFE45C' });
  const cJpeg = cs11Card(d.fg, '**RIGHT TOOL FOR THE RIGHT FILE:**\n• **JPEG (Lossy):** merges near-identical pixel shades human eyes barely notice.\n• **ZIP / PNG (Lossless):** protects every single bit of **Python code & text**!', { w: 710, size: 26, tab: 'SMART CHOICE', tabCol: '#047857', stroke: CS11.good, boldFill: '#56D69B' });
  const cRleDef = cs11Card(d.fg, '**RUN-LENGTH ENCODING (RLE — LOSSLESS)**\nReplaces **consecutive identical** data values (characters or pixels) with **(count, value)** pairs.\nExample: **AAAAABBBCCCCCC** (14 B) → **5A 3B 6C** (6 B)!', { w: 710, size: 27, tab: 'ALGORITHM', tabCol: '#0284C7', stroke: CS11.sky, boldFill: '#FFE45C' });
  const rleViz = buildRleAnimator(d.fg);
  const cRleFail = cs11Card(d.fg, '**WHEN RLE BACKFIRES (NO REPEATS!):**\nRaw: **A B A B A B A B** = **8 bytes**\nRLE: **1A 1B 1A 1B 1A 1B 1A 1B** = 8 pairs × 2 B = **16 bytes**!\nFile size **DOUBLED** — RLE needs long consecutive runs.', { w: 710, size: 26, tab: 'RLE TRAP', tabCol: '#DC2626', stroke: CS11.bad, boldFill: '#FCA5A5' });

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 200, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('lossless') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('lossy') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('mp3') - 0.05, { set: 'room', cast: { mr_teo: { x: 200, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('jpeg') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 445, s: 1.02, mood: 'happy' } } })
    .shot(at('rleDef') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('rleEx') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('rleFail') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 440, s: 1.02, mood: 'shock' } } });

  d.pop(cWhy, at('whyC') + 0.06, end('whyC') + 0.2, 765, 375);
  d.pop(compMach, at('lossless') + 0.06, end('lossy') + 0.2, 770, 385);
  d.pop(cMp3, at('mp3') + 0.06, end('mp3') + 0.2, 765, 375);
  d.pop(cJpeg, at('jpeg') + 0.06, end('jpeg') + 0.2, 780, 375);
  d.pop(cRleDef, at('rleDef') + 0.06, end('rleDef') + 0.2, 765, 375);
  d.pop(rleViz, at('rleEx') + 0.06, end('rleEx') + 0.2, 770, 385);
  d.pop(cRleFail, at('rleFail') + 0.06, S.D + 5, 775, 380);

  return t => {
    d.upd(t);
    if (t >= at('whyC') - 0.05 && t < at('lossless')) {
      const p = clamp((t - at('whyC')) / Math.max(0.1, end('whyC') - at('whyC')));
      cWhy.step(1 + p * 2.5);
    }
    if (t >= at('lossless') - 0.05 && t < at('mp3')) {
      compMach.setStage(t >= at('lossy') - 0.05, t);
    }
    if (t >= at('rleEx') - 0.05 && t < at('rleFail')) {
      rleViz.setRle(P(t, at('rleEx') + 0.1, Math.max(1.5, end('rleEx') - at('rleEx') - 0.6), linear));
    }
  };
});

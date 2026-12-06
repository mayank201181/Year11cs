/* Scene 3: Bitmap images & colour depth. Bespoke animated 4x4 Pixel Grid & Colour Depth Bit-Box
   (1-bit to 24-bit True Colour), 14-colour sprite discovery (4 bits = 16 colours, 2 spare), metadata header,
   Trap #1 ("256 colours -> 8 bits, NEVER x256!"), 1024x512 -> 512 KiB, and 2048x1536 24-bit -> 9 MiB. */
scene('images', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  // Bespoke Animated Visual: Pixel Grid & Colour Depth Bit-Box
  function buildPixelGridDepthViz(parent) {
    const g = G(parent);
    E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 3.5 }, g);
    T(g, 0, -184, 'BITMAP PIXEL GRID (W × H) & COLOUR DEPTH (2ⁿ)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.8 });

    // 4x4 pixel sprite on left
    const cols = [
      '#0E7490', '#22D3EE', '#22D3EE', '#0E7490',
      '#22D3EE', '#FACC15', '#FACC15', '#22D3EE',
      '#22D3EE', '#F97316', '#F97316', '#22D3EE',
      '#0E7490', '#22D3EE', '#22D3EE', '#0E7490',
    ];
    const gx = -325, gy = -142, cell = 58;
    const pixRects = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const idx = r * 4 + c;
        const pr = E('rect', {
          x: gx + c * cell, y: gy + r * cell, width: cell, height: cell,
          fill: cols[idx], stroke: '#0B1020', 'stroke-width': 2.5,
        }, g);
        pixRects.push(pr);
      }
    }
    const hlBox = E('rect', { x: gx + cell, y: gy + cell, width: cell, height: cell, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4.5 }, g);
    T(g, gx + cell * 2, gy + cell * 4 + 32, 'Resolution = W × H pixels', { size: 20, weight: 800, anchor: 'middle', fill: '#22D3EE', font: FB });
    T(g, gx + cell * 2, gy + cell * 4 + 60, '1 pixel = binary code (e.g. 1011)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

    // Right side: Colour Depth Bit-Box Ladder
    const depthBox = G(g);
    E('rect', { x: -55, y: -146, width: 395, height: 298, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: CS11.gold, 'stroke-width': 2.5 }, depthBox);
    T(depthBox, 142, -114, 'COLOUR DEPTH (n bits → 2ⁿ)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const rows = [
      ['1-bit', '2¹ = 2 colours (B & W)', '#94A3B8'],
      ['4-bit', '2⁴ = 16 colours', '#38BDF8'],
      ['8-bit', '2⁸ = 256 colours (1 B/px)', '#22D3EE'],
      ['16-bit', '2¹⁶ = 65,536 (2 B/px)', '#A78BFA'],
      ['24-bit', '2²⁴ = 16.77M RGB (3 B/px)', '#56D69B'],
    ];
    const rowEls = rows.map(([bits, desc, col], i) => {
      const rg = G(depthBox); tr(rg, -38, -74 + i * 48);
      E('rect', { x: 0, y: -20, width: 82, height: 34, rx: 8, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2 }, rg);
      T(rg, 41, 4, bits, { size: 18, weight: 800, anchor: 'middle', fill: col, font: FB });
      T(rg, 96, 4, desc, { size: 19, weight: 700, fill: '#F8FAFC', font: FB });
      return rg;
    });
    T(g, 0, 192, 'Size (bits) = Width × Height × Colour Depth', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

    g.setStage = (gridP, depthP) => {
      pixRects.forEach((r, i) => op(r, clamp(gridP * 17 - i)));
      op(hlBox, gridP > 0.7 ? 1 : 0);
      op(depthBox, depthP > 0.01 ? 1 : 0);
      rowEls.forEach((rg, i) => op(rg, clamp(depthP * 5.5 - i)));
    };
    g.setStage(1, 0);
    return g;
  }

  const pixViz = buildPixelGridDepthViz(d.fg);
  const cSprite = cs11Compare(d.fg,
    { title: '3 BITS PER PIXEL (✗)', body: '• **2³ = 8 colours**\n• Too few for a **14-colour** sprite!', col: CS11.bad },
    { title: '4 BITS PER PIXEL (✓)', body: '• **2⁴ = 16 colours**\n• Fits all 14 colours + **2 spare**!', col: CS11.good },
    { w: 720 }
  );
  const cMeta = cs11Card(d.fg, '**IMAGE METADATA HEADER**\nStored alongside pixels: **file format, width, height, colour depth, date & camera settings** so software rebuilds the 2D grid.\nIn CIE 0478 maths, ignore metadata unless its size is given!', { w: 710, size: 26, tab: 'METADATA', tabCol: '#0284C7', stroke: CS11.sky, boldFill: '#FFE45C' });
  const cTrapI = cs11Card(d.fg, '**PRIYA\'S BANNER (1024 × 512, 256 COLOURS):**\n"Size = 1024 × 512 × **256** bits?!"', { w: 660, size: 29, stroke: CS11.bad, boldFill: '#FCA5A5' });
  const stmp = cs11Stamp(d.fg, 'TRAP #1: USE BITS!', '#EF4444');
  const cFixI = cs11Steps(d.fg, 'FIX: 1024 × 512 · 256 COLOURS → KiB', [
    ['2ⁿ CHECK', '2⁸ = 256 → Colour Depth = **8 bits** (1 B/px)!'],
    ['BYTES', '(1024 × 512 × 8) ÷ 8 = **1024 × 512** B'],
    ['÷ 1024', '(1024 × 512) ÷ 1024 = **512 KiB**!'],
  ], { w: 710, stroke: CS11.good });
  const cPhoto = cs11Steps(d.fg, 'BYTES-FIRST: 2048 × 1536 · 24-BIT → MiB', [
    ['BYTES/PX', '24 bits ÷ 8 = **3 bytes** per pixel'],
    ['TO KiB', '(2048 ÷ 1024) × 1536 × 3 = **2 × 1536 × 3** KiB'],
    ['SPOT 3072', '2 × 1536 = 3072 = **3 × 1024**'],
    ['TO MiB', '(3072 ÷ 1024) × 3 = 3 × 3 = **9 MiB**!'],
  ], { w: 720, stroke: CS11.accent });

  d.shot(0, { set: 'stage', cast: { mr_teo: { x: 195, y: 480, s: 0.92, mood: 'neutral' } } })
    .shot(at('resI') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('depth') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('sprite') - 0.05, { set: 'room', cast: { priya: { x: 200, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('meta') - 0.05, { set: 'room', cast: { mr_teo: { x: 200, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('trapI') - 0.05, { set: 'room', cast: { priya: { x: 200, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('fixI') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 440, s: 1.02, mood: 'annoyed' } } })
    .shot(at('photo') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.92, mood: 'happy' } } });

  d.shake(mid('trapI', 0.55), 10);

  d.pop(pixViz, at('bmp') + 0.06, end('depth') + 0.2, 770, 385);
  d.pop(cSprite, at('sprite') + 0.06, end('sprite') + 0.2, 765, 380);
  d.pop(cMeta, at('meta') + 0.06, end('meta') + 0.2, 765, 375);
  d.pop(cTrapI, at('trapI') + 0.06, end('trapI') + 0.2, 765, 375);
  d.pop(stmp, mid('trapI', 0.52), end('trapI') + 0.2, 765, 210);
  d.pop(cFixI, at('fixI') + 0.06, end('fixI') + 0.2, 775, 380);
  d.pop(cPhoto, at('photo') + 0.06, S.D + 5, 765, 385);

  return t => {
    d.upd(t);
    if (t >= at('bmp') - 0.05 && t < at('sprite')) {
      const gridP = P(t, at('bmp') + 0.08, 1.4, linear);
      const depthP = t < at('depth') ? 0 : P(t, at('depth') + 0.1, 2.2, linear);
      pixViz.setStage(gridP, depthP);
    }
    if (t >= mid('trapI', 0.52) && t < at('fixI')) stmp.set(P(t, mid('trapI', 0.52), 0.3, linear));
    if (t >= at('fixI') - 0.05 && t < at('photo')) {
      const p = clamp((t - at('fixI')) / Math.max(0.1, end('fixI') - at('fixI')));
      cFixI.step(1 + p * 2.4);
    }
    if (t >= at('photo') - 0.05) {
      const p = clamp((t - at('photo')) / Math.max(0.1, end('photo') - at('photo')));
      cPhoto.step(1 + p * 3.4);
    }
  };
});

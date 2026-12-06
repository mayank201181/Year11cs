/* Scene 4: IEC storage units & 1024 maths. Solves the 1 TB -> 931 GiB mystery, animated Binary Unit Ladder
   (bits -> ÷8 -> Bytes -> ÷1024 -> KiB -> MiB -> GiB -> TiB -> PiB -> EiB), King Milo Gave Tara Pure Energy mnemonic,
   1000 vs 1024 exam trap, 1024 factor pairs, 32-photo cancellation -> 32 MiB, and 4-min audio working expression. */
scene('units', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  // Bespoke Animated Visual: Binary Unit Ladder (bits -> ÷8 -> Bytes -> ÷1024 -> KiB..EiB)
  function buildIecLadderViz(parent) {
    const g = G(parent);
    E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 3.5 }, g);
    T(g, 0, -182, 'CIE 0478 IEC BINARY UNIT LADDER (÷ 8, THEN ÷ 1024)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.7 });

    // Top row: bits -> Bytes -> KiB -> MiB -> GiB -> TiB
    const rungs = [
      ['bit', '0 or 1', '#38BDF8'],
      ['Byte', '8 bits', '#22D3EE'],
      ['KiB', '1024 B', '#56D69B'],
      ['MiB', '1024 KiB', '#56D69B'],
      ['GiB', '1024 MiB', '#56D69B'],
      ['TiB', '1024 GiB', '#56D69B'],
    ];
    const rungEls = rungs.map(([sym, sub, col], i) => {
      const rx = -295 + i * 118;
      const rg = G(g); tr(rg, rx, -28);
      const box = E('rect', { x: -46, y: -44, width: 92, height: 88, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 3 }, rg);
      T(rg, 0, -4, sym, { size: 26, weight: 800, anchor: 'middle', fill: col });
      T(rg, 0, 26, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
      // Arrows to next rung
      if (i < rungs.length - 1) {
        const divTxt = i === 0 ? '÷ 8 ▶' : '÷ 1024 ▶';
        const mulTxt = i === 0 ? '◀ × 8' : '◀ × 1024';
        T(g, rx + 59, -88, divTxt, { size: 17, weight: 800, anchor: 'middle', fill: i === 0 ? '#FF6B6B' : '#22D3EE', font: FB });
        T(g, rx + 59, 48, mulTxt, { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
      }
      return { rg, box, col };
    });

    // Nibble + PiB / EiB footer strip
    E('rect', { x: -340, y: 68, width: 680, height: 52, rx: 12, fill: 'rgba(34,211,238,0.12)', stroke: 'rgba(34,211,238,0.4)', 'stroke-width': 2 }, g);
    T(g, 0, 102, 'Also know: 1 Nibble = 4 bits  ·  PiB (1024 TiB)  ·  EiB (1024 PiB)', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

    // Mnemonic banner
    const hookBanner = G(g); tr(hookBanner, 0, 162);
    E('rect', { x: -340, y: -32, width: 680, height: 64, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: CS11.gold, 'stroke-width': 2.5 }, hookBanner);
    T(hookBanner, 0, -4, 'King Milo Gave Tara Pure Energy', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(hookBanner, 0, 22, 'KiB  →  MiB  →  GiB  →  TiB  →  PiB  →  EiB   (× 1024 each step)', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

    g.setStage = (climbP, showHook) => {
      rungEls.forEach(({ rg, box }, i) => {
        const v = clamp(climbP * 6.5 - i);
        op(rg, 0.22 + 0.78 * v);
        attr(box, 'fill', v > 0.75 ? 'rgba(86,214,155,0.22)' : 'rgba(15,23,42,0.95)');
      });
      op(hookBanner, showHook ? 1 : 0);
    };
    g.setStage(1, false);
    return g;
  }

  // Bespoke Animated Visual: Live Non-Calculator Cancellation Board (32 photos -> 32 MiB)
  function buildCancelBoard(parent) {
    const g = G(parent);
    E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 3.5 }, g);
    T(g, 0, -156, '32 PHOTOS · 1024 × 512 · 16-BIT → MiB', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    // Numerator factors at explicit X positions so strike-throughs land dead-centre
    T(g, -225, -72, '32', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(g, -162, -72, '×', { size: 30, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    T(g, -78, -72, '1024', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 8, -72, '×', { size: 30, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    T(g, 86, -72, '512', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 158, -72, '×', { size: 30, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    T(g, 218, -72, '16', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    const twoNote = T(g, 218, -108, '2', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

    E('line', { x1: -285, y1: -48, x2: 285, y2: -48, stroke: CS11.gold, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);

    // Denominator factors at explicit X positions
    T(g, -162, -4, '8', { size: 34, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    T(g, -104, -4, '×', { size: 30, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    T(g, -18, -4, '1024', { size: 34, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    T(g, 68, -4, '×', { size: 30, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    T(g, 154, -4, '1024', { size: 34, weight: 800, anchor: 'middle', fill: '#38BDF8' });

    // Exact aligned strike-throughs
    const s1Top = strike(g, -124, -84, -32, '#FF6B6B');
    const s1Bot = strike(g, -64, -16, 28, '#FF6B6B');
    const s2Top = strike(g, 192, -84, 244, '#FFE45C');
    const s2Bot = strike(g, -180, -16, -144, '#FFE45C');
    const s3Top = strike(g, 50, -84, 122, '#22D3EE');
    const s3Bot = strike(g, 108, -16, 200, '#22D3EE');
    const note1 = T(g, 0, 54, '1. Cancel 1024 ÷ 1024 = 1     2. Cancel 16 ÷ 8 = 2', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    const note2 = T(g, 0, 94, '3. 512 × 2 = 1024  →  cancels the second 1024!', { size: 22, weight: 700, anchor: 'middle', fill: '#22D3EE', font: FB });
    const ansChip = chip(g, 'ONLY 32 REMAINS → 32 MiB!', { size: 28, fill: 'rgba(86,214,155,0.2)', stroke: CS11.good, sw: 3, color: '#56D69B' });
    tr(ansChip, 0, 150);

    g.setCancel = p => {
      s1Top.set(clamp(p * 3.5));
      s1Bot.set(clamp(p * 3.5));
      s2Top.set(clamp((p - 0.22) * 3.5));
      s2Bot.set(clamp((p - 0.22) * 3.5));
      op(twoNote, clamp((p - 0.3) * 4));
      s3Top.set(clamp((p - 0.45) * 3.5));
      s3Bot.set(clamp((p - 0.45) * 3.5));
      op(note1, clamp(p * 2.5));
      op(note2, clamp((p - 0.44) * 3));
      op(ansChip, clamp((p - 0.68) * 3.5));
    };
    g.setCancel(0);
    return g;
  }

  const cmpHeist = cs11Compare(d.fg,
    { title: 'DRIVE BOX (SI DECIMAL)', body: '• Powers of **1000** (10³)\n• **1 TB** = 1,000,000,000,000 B\n• Marketing label on boxes', col: CS11.sky },
    { title: 'COMPUTER OS (IEC BINARY)', body: '• Powers of **1024** (2¹⁰)\n• **1 GiB** = 1024³ = 1,073,741,824 B\n• Used strictly on **CIE 0478**!', col: CS11.good },
    { w: 730 }
  );
  const cSolve = cs11Card(d.fg, '**THE MISSING 69 GiB — SOLVED!**\n1,000,000,000,000 bytes ÷ 1024³  =  **931.3 GiB**!\nEvery single byte arrived safely — decimal 1000 just met binary 1024.', { w: 700, size: 27, stroke: CS11.good, boldFill: '#56D69B' });
  const stmpClosed = cs11Stamp(d.fg, 'CASE CLOSED!', '#22C55E');
  const ladViz = buildIecLadderViz(d.fg);
  const cTrapU = cs11Card(d.fg, '**PAPER 1\'S #1 MARK-LOSER:**\n✗ NEVER divide by **1000** for **KiB, MiB, GiB, TiB**!\n✓ Keep **1000** for SI (**kB, MB**) & **kHz → Hz**.\n✓ Keep **1024** for IEC (**KiB → EiB**)!', { w: 700, size: 27, tab: 'EXAM TRAP', tabCol: '#DC2626', stroke: CS11.bad, boldFill: '#FFE45C' });
  const cPairs = cs11Steps(d.fg, '1024 NON-CALCULATOR FACTOR PAIRS', [
    ['512 × 2', '1024   (512 = half of 1024)'],
    ['256 × 4', '1024   (1536 = 1.5 × 1024)'],
    ['128 × 8', '1024   (2048 = 2 × 1024)'],
    ['64 × 16', '1024   (4096 = 4 × 1024)'],
    ['32 × 32', '1024   (Cancel powers of 2 FIRST!)'],
  ], { w: 700, stroke: CS11.gold });
  const cancelViz = buildCancelBoard(d.fg);
  const cShowW = cs11Card(d.fg, '**BANK METHOD MARKS (4-MIN MONO 44,100 Hz, 16-BIT):**\n1. Convert minutes first: **4 × 60 = 240 seconds**!\n2. Write full working before cancelling:\n**(44,100 × 16 × 240) ÷ (8 × 1024 × 1024) MiB**', { w: 720, size: 26, tab: 'SHOW WORKING', tabCol: '#0284C7', stroke: CS11.accent, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 200, y: 480, s: 0.94, mood: 'smug' } } })
    .shot(at('solve') - 0.05, { set: 'room', cast: { trace: { x: 200, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('ladder') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('hookU') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 480, s: 0.92, mood: 'happy' } } })
    .shot(at('trapU') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 440, s: 1.02, mood: 'annoyed' } } })
    .shot(at('pairs') - 0.05, { set: 'room', cast: { mr_teo: { x: 200, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('ex32') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('showW') - 0.05, { set: 'room', cast: { mr_teo: { x: 200, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(cmpHeist, at('heist') + 0.06, end('heist') + 0.2, 765, 380);
  d.pop(cSolve, at('solve') + 0.06, end('solve') + 0.2, 765, 395);
  d.pop(stmpClosed, mid('solve', 0.4), end('solve') + 0.2, 765, 200);
  d.pop(ladViz, at('ladder') + 0.06, end('hookU') + 0.2, 770, 385);
  d.pop(cTrapU, at('trapU') + 0.06, end('trapU') + 0.2, 775, 375);
  d.pop(cPairs, at('pairs') + 0.06, end('pairs') + 0.2, 765, 385);
  d.pop(cancelViz, at('ex32') + 0.06, end('ex32') + 0.2, 770, 385);
  d.pop(cShowW, at('showW') + 0.06, S.D + 5, 765, 380);

  return t => {
    d.upd(t);
    if (t >= mid('solve', 0.4) && t < at('ladder')) stmpClosed.set(P(t, mid('solve', 0.4), 0.35, linear));
    if (t >= at('ladder') - 0.05 && t < at('trapU')) {
      const climbP = P(t, at('ladder') + 0.1, 2.5, linear);
      ladViz.setStage(climbP, t >= at('hookU'));
    }
    if (t >= at('pairs') - 0.05 && t < at('ex32')) {
      const p = clamp((t - at('pairs')) / Math.max(0.1, end('pairs') - at('pairs')));
      cPairs.step(1 + p * 4.5);
    }
    if (t >= at('ex32') - 0.05 && t < at('showW')) {
      cancelViz.setCancel(P(t, at('ex32') + 0.15, Math.max(1.5, end('ex32') - at('ex32') - 0.6), linear));
    }
  };
});

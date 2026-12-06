/* Scene 2: Sound sampling, rate & resolution. Bespoke animated ADC Sound Wave Quantisation Staircase
   (smooth red analogue wave + vertical Sample Rate ticks + horizontal Sample Resolution levels & blue staircase),
   quality vs file size trade-off, Sample Rate vs Bit Rate trap, formula mnemonic, and 16000 Hz x 16-bit x 32s = 1000 KiB. */
scene('sound', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  // Bespoke Animated Visual: ADC Sound Wave Quantisation Staircase
  function buildSoundAdcViz(parent) {
    const g = G(parent);
    E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 3.5 }, g);
    T(g, 0, -184, 'ADC SOUND SAMPLING: RATE (Hz) & RESOLUTION (BITS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.8 });

    // Oscilloscope plot bounds: x [-260 .. 320], y [-114 .. 120]
    const x0 = -260, x1 = 320, yTop = -114, yBot = 120;
    // Axes
    E('line', { x1: x0, y1: yTop - 6, x2: x0, y2: yBot, stroke: '#E2E8F0', 'stroke-width': 3 }, g);
    E('line', { x1: x0, y1: yBot, x2: x1 + 10, y2: yBot, stroke: '#E2E8F0', 'stroke-width': 3 }, g);

    // Horizontal amplitude levels (3-bit quantisation illustration: 001..111)
    const resLayer = G(g);
    const levels = [
      { y: -96, code: '111' },
      { y: -56, code: '110' },
      { y: -16, code: '101' },
      { y: 24, code: '100' },
      { y: 64, code: '011' },
      { y: 104, code: '001' },
    ];
    levels.forEach(lv => {
      E('line', { x1: x0, y1: lv.y, x2: x1, y2: lv.y, stroke: 'rgba(56,189,248,0.28)', 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, resLayer);
      T(resLayer, x0 - 12, lv.y + 6, lv.code, { size: 17, weight: 800, anchor: 'end', fill: '#38BDF8', font: FB });
    });
    const resLbl = T(resLayer, -330, 4, 'RESOLUTION', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
    attr(resLbl, 'transform', 'rotate(-90 -330 4)');

    // Smooth analogue wave function
    const waveY = x => {
      const u = (x - x0) / (x1 - x0);
      return 4 - 78 * Math.sin(u * TAU * 1.45) * Math.cos(u * Math.PI * 0.45) - 20 * Math.sin(u * TAU * 2.9);
    };
    const anaPts = [];
    for (let i = 0; i <= 80; i++) {
      const x = lerp(x0, x1, i / 80);
      anaPts.push([x, clamp(waveY(x), yTop + 6, yBot - 8)]);
    }
    const anaPath = E('path', { d: openPath(anaPts), fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, g);

    // Vertical sample ticks + quantised staircase
    const rateLayer = G(g);
    const nSamp = 12;
    const dx = (x1 - x0) / nSamp;
    const sampleItems = [];
    const quantY = y => {
      let best = levels[0].y, dist = 1e9;
      levels.forEach(lv => { const dd = Math.abs(lv.y - y); if (dd < dist) { dist = dd; best = lv.y; } });
      return best;
    };

    const stairLayer = G(g);
    let stairD = '';
    for (let i = 0; i <= nSamp; i++) {
      const sx = x0 + i * dx;
      const ay = clamp(waveY(sx), yTop + 6, yBot - 8);
      const qy = quantY(ay);
      const tickLine = E('line', { x1: sx, y1: yBot, x2: sx, y2: ay, stroke: 'rgba(245,183,49,0.55)', 'stroke-width': 2.2, 'stroke-dasharray': '4 4' }, rateLayer);
      const dot = E('circle', { cx: sx, cy: qy, r: 6.5, fill: '#22D3EE', stroke: '#0B1020', 'stroke-width': 2 }, stairLayer);
      sampleItems.push({ tickLine, dot, sx, qy });
      if (i === 0) stairD += `M${sx.toFixed(1)},${qy.toFixed(1)} `;
      else {
        const prevQ = quantY(clamp(waveY(x0 + (i - 1) * dx), yTop + 6, yBot - 8));
        stairD += `L${sx.toFixed(1)},${prevQ.toFixed(1)} L${sx.toFixed(1)},${qy.toFixed(1)} `;
      }
    }
    const stairPath = E('path', { d: stairD, fill: 'none', stroke: '#22D3EE', 'stroke-width': 4, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, stairLayer);

    // Bottom axis caption + legend
    T(g, 30, 154, 'TIME → Sample Rate = Samples Taken Per Second (Hz)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    const legend = T(g, 0, 194, 'Red = Analogue wave  ·  Gold ticks = Sample Rate (Hz)  ·  Cyan = Digital steps', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    const cdChip = chip(g, 'CD Audio: 44.1 kHz = 44,100 Hz · 16-bit = 65,536 levels', { size: 17, fill: 'rgba(20,184,166,0.22)', stroke: CS11.teal, sw: 2, color: '#99F6E4' });
    tr(cdChip, 25, -148);

    g.setStage = (rateP, resP, showCd) => {
      op(anaPath, 1);
      op(rateLayer, rateP > 0.01 ? 1 : 0);
      sampleItems.forEach((it, i) => {
        op(it.tickLine, clamp(rateP * (nSamp + 1) - i));
        op(it.dot, clamp(resP * (nSamp + 1) - i));
      });
      op(resLayer, clamp(resP * 2));
      op(stairLayer, resP > 0.01 ? 1 : 0);
      attr(stairPath, 'stroke-dashoffset', (1 - clamp(resP)).toFixed(4));
      op(cdChip, showCd ? 1 : 0);
      op(legend, 1);
    };
    g.setStage(0, 0, false);
    return g;
  }

  const adcViz = buildSoundAdcViz(d.fg);
  const cTrade = cs11Card(d.fg, '**QUALITY vs FILE-SIZE TRADE-OFF**\n• ↑ **Sample Rate (Hz)** → captures rapid pitch changes cleanly\n• ↑ **Sample Resolution (bits)** → less quantisation hiss & wider dynamic range\n• **Both increase file size** (8-bit → 16-bit **doubles** size!)', { w: 710, size: 26, tab: 'TRADE-OFF', tabCol: '#7C3AED', stroke: CS11.accent2, boldFill: '#FFE45C' });
  const cWrong = cs11Card(d.fg, '**PRIYA\'S GUESS:**\n"So **sample rate** means **bits per second**, right?"', { w: 650, size: 30, tab: 'EXAM TRAP', tabCol: '#DC2626', stroke: CS11.bad, boldFill: '#FCA5A5' });
  const cmpRate = cs11Compare(d.fg,
    { title: 'SAMPLE RATE vs RESOLUTION', body: '• **Sample Rate** = samples **per second** (Hz)\n• **Sample Resolution** = bits **per sample**', col: CS11.good },
    { title: 'BIT RATE (DIFFERENT!)', body: '• **Bit Rate** = bits **per second**\n• Equals: Rate × Resolution × Channels', col: CS11.bad },
    { w: 730 }
  );
  const cForm = cs11Card(d.fg, '**SOME RABBITS RUN SWIFTLY, CHAMP!**\n**Size (bits)** = **Sample Rate (Hz)** × **Resolution (bits)** × **Seconds** × **Channels**\n• Mono = **× 1**   ·   Stereo = **× 2**   ·   1 kHz = **1000 Hz**', { w: 720, size: 26, tab: 'FORMULA', tabCol: '#0284C7', stroke: CS11.gold, boldFill: '#56D69B' });
  const cCalc = cs11Steps(d.fg, 'MONO: 16,000 Hz · 16-BIT · 32 s → KiB', [
    ['FRACTION', '(16,000 × 16 × 32) ÷ (8 × 1024)'],
    ['÷ 8 (BYTES)', '16 ÷ 8 = 2  →  16,000 × 2 × 32 = 16,000 × 64 B'],
    ['÷ 1024', '1024 ÷ 64 = 16  →  16,000 ÷ 16'],
    ['ANSWER', '**1000 KiB** (zero long multiplication!)'],
  ], { w: 745, stroke: CS11.good });

  d.shot(0, { set: 'stage', cast: { mr_teo: { x: 195, y: 480, s: 0.92, mood: 'neutral' } } })
    .shot(at('rate') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 480, s: 0.92, mood: 'happy' } } })
    .shot(at('res') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('tradeS') - 0.05, { set: 'room', cast: { gate: { x: 200, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('wrongS') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 445, s: 1.02, mood: 'smug' } } })
    .shot(at('fixS') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 440, s: 1.02, mood: 'annoyed' } } })
    .shot(at('formS') - 0.05, { set: 'room', cast: { mr_teo: { x: 200, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('calcS') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.92, mood: 'happy' } } });

  d.pop(adcViz, at('adc') + 0.06, end('res') + 0.2, 770, 385);
  d.pop(cTrade, at('tradeS') + 0.06, end('tradeS') + 0.2, 765, 375);
  d.pop(cWrong, at('wrongS') + 0.06, end('wrongS') + 0.2, 780, 375);
  d.pop(cmpRate, at('fixS') + 0.06, end('fixS') + 0.2, 775, 380);
  d.pop(cForm, at('formS') + 0.06, end('formS') + 0.2, 765, 375);
  d.pop(cCalc, at('calcS') + 0.06, S.D + 5, 765, 385);

  return t => {
    d.upd(t);
    if (t >= at('adc') - 0.05 && t < at('tradeS')) {
      const rateP = t < at('rate') ? 0 : P(t, at('rate') + 0.1, 1.8, ease);
      const resP = t < at('res') ? 0 : P(t, at('res') + 0.1, 2.0, ease);
      adcViz.setStage(rateP, resP, t >= mid('rate', 0.45));
    }
    if (t >= at('calcS') - 0.05) {
      const p = clamp((t - at('calcS')) / Math.max(0.1, end('calcS') - at('calcS')));
      cCalc.step(1 + p * 3.4);
    }
  };
});

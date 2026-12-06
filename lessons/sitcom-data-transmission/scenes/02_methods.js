/* Scene 2: Serial vs parallel & direction modes (Simplex, Half-Duplex, Full-Duplex).
   Showpieces: (1) Animated Direction Traffic Highway Panel (One-Way / Single-Lane Bridge / Dual Carriageway);
   (2) Animated Serial 1-Lane Track vs Parallel Multi-Lane Skew & Crosstalk Race. */
scene('methods', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('gate'); d.who('priya'); d.who('bit'); d.who('trace');

  const cChoice = cs11Card(d.fg, '**TWO INDEPENDENT TRANSMISSION CHOICES:**\n1. **Direction:** Simplex, Half-Duplex, or Full-Duplex.\n2. **Wire Count / Method:** Serial (1 wire) or Parallel (many wires).\nAlways check if an exam question asks for **direction**, **method**, or **both**!', { w: 710, size: 27, stroke: CS11.accent, tab: 'CIE 0478 FRAMEWORK', tabCol: '#0E7490', boldFill: '#FFE45C' });

  const cSimTrap = cs11Compare(d.fg,
    { title: '✗ MARK-SCHEME TRAP', body: '"Half-duplex is one direction and full-duplex is two directions."\n**ZERO MARKS** — misses timing!', col: CS11.bad },
    { title: '✓ EXACT CIE WORDING', body: '• **Half-Duplex:** both ways, **NOT at the same time**\n• **Full-Duplex:** both ways **SIMULTANEOUSLY**!', col: CS11.good },
    { w: 720 }
  );

  const stMyth = cs11Stamp(d.fg, 'NOT ALWAYS FASTER!', '#EF4444');
  const cMyth = cs11Card(d.fg, '**SERIAL vs PARALLEL SPEED NUANCE:**\n• Never say "wires get tangled" — name **data skew** & **crosstalk**!\n• Parallel is faster **at the same clock speed over very short runs** (< 1–2 m).\n• Externally, **serial** clocks far higher cleanly with **zero skew**!', { w: 690, size: 26, stroke: CS11.gold, tab: 'MISCONCEPTION BUSTED', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cClassify = cs11Steps(d.fg, 'REAL-WORLD CIE 0478 LINK CLASSIFICATION', [
    ['CPU ↔ RAM', '32-bit internal bus (mm) → **Half-Duplex Parallel**'],
    ['50 km FIBRE', 'Subsea video call → **Full-Duplex Serial**'],
    ['2-WAY RADIO', 'Walkie-talkie taking turns → **Half-Duplex**'],
  ], { w: 745, stroke: CS11.good });

  // SHOWPIECE 2A: Animated Direction Traffic Highway Panel
  const dirBox = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, dirBox);
  T(dirBox, 0, -178, 'DIRECTION MODES: ROADS & SIGNAL FLOW', { size: 25, weight: 800, anchor: 'middle', fill: CS11.gold });

  const makeRoad = (cy, title, hook, ex, col) => {
    const rg = G(dirBox); tr(rg, 0, cy);
    E('rect', { x: -346, y: -52, width: 692, height: 104, rx: 14, fill: '#0B1325', stroke: col, 'stroke-width': 3 }, rg);
    T(rg, -326, -24, title, { size: 20, weight: 800, fill: col });
    T(rg, 326, -24, hook, { size: 18, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    // Device A & B boxes
    E('rect', { x: -326, y: -10, width: 42, height: 34, rx: 8, fill: '#1E293B', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -305, 14, 'A', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    E('rect', { x: 284, y: -10, width: 42, height: 34, rx: 8, fill: '#1E293B', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, 305, 14, 'B', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(rg, 0, 44, ex, { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    return rg;
  };
  const rSim = makeRoad(-102, 'SIMPLEX (One Direction Only)', 'One-Way Street', 'Examples: Keyboard → CPU · Microphone · Broadcast Radio / TV', '#22D3EE');
  const rHalf = makeRoad(18, 'HALF-DUPLEX (Both Ways, Taking Turns)', 'Single-Lane Bridge', 'NOT at the same time · Example: Walkie-Talkie ("Over!")', '#F5B731');
  const rFull = makeRoad(138, 'FULL-DUPLEX (Both Ways SIMULTANEOUSLY)', 'Dual Carriageway', 'Exact same time · Examples: Broadband Internet · Phone Call', '#56D69B');

  // Animated pulses in Simplex (L->R)
  E('line', { x1: -280, y1: 7, x2: 280, y2: 7, stroke: '#22D3EE', 'stroke-width': 4, opacity: 0.45 }, rSim);
  const simDots = [0, 0.33, 0.66].map(() => E('circle', { r: 7, cy: 7, fill: '#22D3EE' }, rSim));

  // Animated pulse in Half-Duplex (alternates L->R then R->L)
  E('line', { x1: -280, y1: 7, x2: 280, y2: 7, stroke: '#F5B731', 'stroke-width': 4, opacity: 0.45 }, rHalf);
  const halfDot = E('circle', { r: 8, cy: 7, fill: '#FFE45C' }, rHalf);
  const halfDirLbl = T(rHalf, 0, -2, 'A  ▶▶▶  B  (TURN 1)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated pulses in Full-Duplex (2 lanes simultaneous)
  E('line', { x1: -280, y1: -1, x2: 280, y2: -1, stroke: '#56D69B', 'stroke-width': 3.5, opacity: 0.5 }, rFull);
  E('line', { x1: -280, y1: 15, x2: 280, y2: 15, stroke: '#22D3EE', 'stroke-width': 3.5, opacity: 0.5 }, rFull);
  const fullTop = [0, 0.5].map(() => E('circle', { r: 6.5, cy: -1, fill: '#56D69B' }, rFull));
  const fullBot = [0.25, 0.75].map(() => E('circle', { r: 6.5, cy: 15, fill: '#22D3EE' }, rFull));

  // SHOWPIECE 2B: Serial 1-Lane vs Parallel Multi-Lane Skew Race
  const raceBox = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, raceBox);
  const rcHead = T(raceBox, 0, -178, 'WIRE COUNT: SERIAL (1 WIRE) vs PARALLEL (MANY WIRES)', { size: 23, weight: 800, anchor: 'middle', fill: CS11.accent });

  // Top lane: Serial
  const serFrame = E('rect', { x: -346, y: -150, width: 692, height: 126, rx: 14, fill: '#071521', stroke: '#22D3EE', 'stroke-width': 3 }, raceBox);
  T(raceBox, -326, -122, 'SERIAL: 1 bit at a time · 1 wire · ZERO SKEW', { size: 19, weight: 800, fill: '#22D3EE' });
  E('rect', { x: -326, y: -102, width: 52, height: 48, rx: 8, fill: '#0F172A', stroke: '#22D3EE', 'stroke-width': 2.5 }, raceBox);
  T(raceBox, -300, -71, 'TX', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 274, y: -102, width: 52, height: 48, rx: 8, fill: '#0F172A', stroke: '#22D3EE', 'stroke-width': 2.5 }, raceBox);
  T(raceBox, 300, -71, 'RX', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -274, y1: -78, x2: 274, y2: -78, stroke: '#22D3EE', 'stroke-width': 5 }, raceBox);
  const serBits = ['1', '0', '1', '1', '0'].map(b => {
    const bg = G(raceBox);
    E('circle', { r: 16, fill: '#0B1020', stroke: '#56D69B', 'stroke-width': 3 }, bg);
    T(bg, 0, 7, b, { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
    return bg;
  });
  T(raceBox, 0, -34, 'Thinner, cheaper · Minimal crosstalk · Best for LONG runs (USB, Fibre)', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Bottom lane: Parallel + Data Skew + Crosstalk
  const parFrame = E('rect', { x: -346, y: -10, width: 692, height: 214, rx: 14, fill: '#180B14', stroke: '#EF4444', 'stroke-width': 3 }, raceBox);
  T(raceBox, -326, 18, 'PARALLEL: Multiple bits SIMULTANEOUSLY · Multiple wires', { size: 19, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -326, y: 34, width: 52, height: 122, rx: 8, fill: '#0F172A', stroke: '#F5B731', 'stroke-width': 2.5 }, raceBox);
  T(raceBox, -300, 102, 'TX', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 274, y: 34, width: 52, height: 122, rx: 8, fill: '#0F172A', stroke: '#F5B731', 'stroke-width': 2.5 }, raceBox);
  T(raceBox, 300, 102, 'RX', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const wireY = [50, 80, 110, 140];
  const wireSpeed = [1.0, 0.72, 0.91, 0.58];
  const wireLabels = ['1', '0', '1', '1'];
  const parBits = wireY.map((wy, i) => {
    E('line', { x1: -274, y1: wy, x2: 274, y2: wy, stroke: '#F5B731', 'stroke-width': 3, opacity: 0.7 }, raceBox);
    const bg = G(raceBox);
    E('circle', { r: 12, fill: '#0B1020', stroke: '#FF6B6B', 'stroke-width': 2.5 }, bg);
    T(bg, 0, 5, wireLabels[i], { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return bg;
  });
  // Crosstalk lightning sparks between wires
  const xtSparks = [[-80, 65], [30, 95], [140, 125]].map(([x, y]) => {
    const sp = E('path', { d: `M${x - 8},${y - 10} L${x + 2},${y} L${x - 4},${y} L${x + 8},${y + 10}`, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-linecap': 'round' }, raceBox);
    return sp;
  });
  const skewBadge = chip(raceBox, 'DATA SKEW + CROSSTALK!', { size: 18, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(skewBadge, 128, 178);
  T(raceBox, -165, 184, 'Fast ONLY internally (< 1–2 m CPU buses)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('dir') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('simtrap') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'annoyed' } } })
    .shot(at('serial') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('parallel') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'shock' } } })
    .shot(at('myth') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('classify') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.98, mood: 'happy' } } });

  d.shake(at('parallel') + 0.55, 7);

  d.pop(cChoice, at('choice') + 0.08, end('choice') + 0.2, 775, 375);
  d.pop(cSimTrap, at('simtrap') + 0.08, end('simtrap') + 0.2, 785, 375);
  d.pop(stMyth, at('myth') + 0.08, mid('myth', 0.35), 785, 225);
  d.pop(cMyth, mid('myth', 0.35), end('myth') + 0.2, 785, 385);
  d.pop(cClassify, at('classify') + 0.08, end('classify') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    const inDir = t >= at('dir') - 0.05 && t < at('simtrap') - 0.05;
    op(dirBox, inDir ? 1 : 0);
    if (inDir) {
      tr(dirBox, 775, 385);
      simDots.forEach((dot, i) => {
        const f = ((t * 0.45) + i / 3) % 1;
        attr(dot, 'cx', lerp(-270, 270, f));
      });
      const cyc = (t * 0.55) % 2;
      const right = cyc < 1;
      attr(halfDot, 'cx', right ? lerp(-270, 270, cyc) : lerp(270, -270, cyc - 1));
      setText(halfDirLbl, right ? 'A  ▶▶▶  B  (TAKING TURNS)' : 'A  ◀◀◀  B  (TAKING TURNS)');
      fullTop.forEach((dot, i) => attr(dot, 'cx', lerp(-270, 270, ((t * 0.52) + i * 0.5) % 1)));
      fullBot.forEach((dot, i) => attr(dot, 'cx', lerp(270, -270, ((t * 0.52) + i * 0.5) % 1)));
    }

    const inRace = t >= at('serial') - 0.05 && t < at('myth') - 0.05;
    op(raceBox, inRace ? 1 : 0);
    if (inRace) {
      tr(raceBox, 775, 385);
      const isPar = t >= at('parallel');
      setText(rcHead, isPar ? 'PARALLEL OVER DISTANCE: DATA SKEW & CROSSTALK!' : 'SERIAL TRANSMISSION: 1 BIT AT A TIME, ZERO SKEW');
      serFrame.setAttribute('stroke-width', isPar ? '2' : '4');
      parFrame.setAttribute('stroke-width', isPar ? '4' : '2');
      serBits.forEach((bg, i) => {
        const f = ((t * 0.28) + i * 0.19) % 1;
        tr(bg, lerp(-255, 255, f), -78);
      });
      const rp = isPar ? clamp(((t - at('parallel')) * 0.34) % 1.15, 0, 1) : 0.18;
      parBits.forEach((bg, i) => {
        tr(bg, lerp(-255, 255, clamp(rp * wireSpeed[i])), wireY[i]);
      });
      const flash = isPar && Math.sin(t * 14) > 0 ? 1 : (isPar ? 0.35 : 0.1);
      xtSparks.forEach(sp => op(sp, flash));
      op(skewBadge, isPar ? 1 : 0.2);
    }
    if (t >= at('myth') && t < mid('myth', 0.38)) stMyth.set(P(t, at('myth') + 0.08, 0.32, linear));
  };
});

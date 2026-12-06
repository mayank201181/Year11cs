/* Scene 5: Real-world sensor controllers.
   Showpiece: Animated Word-Problem-to-Circuit Translator for the Hydraulic Safety Press
   (G, T, M -> X = (G AND (NOT T)) OR M) spotlighting the Sensor = 0 -> NOT T trap,
   plus Chemical Reactor Alarm sanity-check at (0, 0, 0) and English 'either...or' trap. */
scene('problems', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('trace'); d.who('gate'); d.who('priya'); d.who('bit');

  // Panel 1: 4 Representations Hub
  const hub = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, hub);
  T(hub, 0, -160, 'FOUR EQUIVALENT CIE 0478 REPRESENTATIONS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const HUBS = [
    [-168, -56, '1. SENSOR SPEC', 'Written English rules', '#22D3EE'],
    [168,  -56, '2. EXPRESSION',  'X = (G AND NOT T) OR M', '#56D69B'],
    [168,   92, '3. CIRCUIT',     'Standard 2-input gates', '#A78BFA'],
    [-168,  92, '4. TRUTH TABLE', '8 binary rows (000..111)', '#F5B731'],
  ];
  HUBS.forEach(([x, y, t1, t2, col]) => {
    E('rect', { x: x - 148, y: y - 50, width: 296, height: 100, rx: 16, fill: '#0F172A', stroke: col, 'stroke-width': 3 }, hub);
    T(hub, x, y - 10, t1, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(hub, x, y + 24, t2, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  T(hub, 0, -48, '↔', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hub, 0, 100, '↔', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hub, -168, 28, '↕', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hub, 168, 28,  '↕', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // SHOWPIECE: Word-Problem-to-Circuit Translator (Hydraulic Safety Press)
  const press = G(d.fg);
  E('rect', { x: -374, y: -234, width: 748, height: 468, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, press);
  const prHead = T(press, 0, -190, 'HYDRAULIC SAFETY PRESS CONTROLLER (X = 1 RUNS PRESS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Sensor Table Badges (x: -350..-144)
  const sGBox = E('rect', { x: -352, y: -154, width: 208, height: 74, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, press);
  T(press, -248, -124, 'G = 1: Guard Closed', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(press, -248, -98,  'G = 0: Guard Open', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  const sTBox = E('rect', { x: -352, y: -48, width: 208, height: 84, rx: 12, fill: 'rgba(34,211,238,0.14)', stroke: '#22D3EE', 'stroke-width': 3 }, press);
  T(press, -248, -18, 'T = 1: Temp > 80 °C', { size: 18, weight: 800, anchor: 'middle', fill: '#A5F3FC' });
  const sTSafe = T(press, -248, 10, 'T = 0: Temp ≤ 80 °C', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const trapBadge = chip(press, 'T = 0 → NOT T!', { size: 18, fill: '#B91C1C', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  tr(trapBadge, -248, 44);

  const sMBox = E('rect', { x: -352, y: 74, width: 208, height: 74, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3 }, press);
  T(press, -248, 104, 'M = 1: Override ON', { size: 18, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(press, -248, 130, 'M = 0: Override OFF', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right Circuit Group (animates on in trap0 / build!)
  const prCir = G(press);
  const pwT1 = lgWire(prCir, 'M-144,-6 L-94,-6', 4);
  const pgNot = lgGate(prCir, 'NOT', { s: 0.78, glowBubble: true }); tr(pgNot, -56, -6);
  const pwG  = lgWire(prCir, 'M-144,-116 L24,-116 L24,-78 L58,-78', 4);
  const pwNT = lgWire(prCir, 'M-22,-6 L24,-6 L24,-46 L58,-46', 4);
  const pgAnd = lgGate(prCir, 'AND', { s: 0.80 }); tr(pgAnd, 94, -62);
  const pwAnd = lgWire(prCir, 'M116,-62 L176,-62 L176,-12 L208,-12', 4);
  const pwM   = lgWire(prCir, 'M-144,110 L176,110 L176,20 L208,20', 4);
  const pgOr  = lgGate(prCir, 'OR', { s: 0.82 }); tr(pgOr, 238, 4);
  const pwOut = lgWire(prCir, 'M266,4 L298,4', 4.5);

  const outBox = E('rect', { x: 298, y: -32, width: 64, height: 72, rx: 12, fill: '#050914', stroke: '#56D69B', 'stroke-width': 3 }, prCir);
  T(prCir, 330, -2, 'X=1', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(prCir, 330, 22, 'RUN', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Spec text overlay shown during 'press' before circuit builds
  const prSpec = G(press);
  E('rect', { x: -120, y: -146, width: 470, height: 286, rx: 18, fill: '#0F172A', stroke: '#334155', 'stroke-width': 3 }, prSpec);
  T(prSpec, 115, -104, 'ENGLISH SPECIFICATION:', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prSpec, 115, -56, 'The press runs (X = 1) if:', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(prSpec, 115, -14, '• safety guard is CLOSED', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(prSpec, 115, 24,  'AND temp is 80 °C or BELOW', { size: 21, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  T(prSpec, 115, 62,  'OR manual override is ON.', { size: 21, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(prSpec, 115, 110, 'Watch the sensor table before writing!', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom bar inside Press translator
  E('rect', { x: -352, y: 164, width: 704, height: 52, rx: 12, fill: '#070C18', stroke: '#334155', 'stroke-width': 2.5 }, press);
  const prFoot = T(press, 0, 198, '', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 3: Chemical Reactor Alarm + Sanity-Check (reactor + test)
  const reac = G(d.fg);
  E('rect', { x: -365, y: -220, width: 730, height: 440, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.bad, 'stroke-width': 4 }, reac);
  T(reac, 0, -176, 'CHEMICAL REACTOR ALARM (X = 1 SOUNDS ALARM)', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const R_PILLS = [
    [-225, -108, 'P = 1: High Press', '→  P', '#F5B731'],
    [0,    -108, 'F = 0: Fan OFF',    '→  NOT F', '#22D3EE'],
    [225,  -108, 'L = 0: Low Acid',   '→  NOT L', '#A78BFA'],
  ];
  R_PILLS.forEach(([x, y, s1, s2, col]) => {
    E('rect', { x: x - 104, y: y - 40, width: 208, height: 80, rx: 14, fill: '#0F172A', stroke: col, 'stroke-width': 2.5 }, reac);
    T(reac, x, y - 8, s1, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(reac, x, y + 24, s2, { size: 22, weight: 800, anchor: 'middle', fill: col });
  });

  E('rect', { x: -335, y: -44, width: 670, height: 64, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: CS11.gold, 'stroke-width': 2.5 }, reac);
  T(reac, 0, -4, 'X = (P AND NOT F) OR (NOT F AND NOT L)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Sanity-check test row box (lights up in 'test')
  const testBox = G(reac);
  E('rect', { x: -335, y: 40, width: 670, height: 158, rx: 16, fill: '#070C18', stroke: '#56D69B', 'stroke-width': 3 }, testBox);
  T(testBox, 0, 74, 'SANITY-CHECK ROW:  (P, F, L) = (0, 0, 0)', { size: 22, weight: 800, anchor: 'middle', fill: '#A5F3FC' });
  T(testBox, 0, 114, 'P = 0   |   NOT F = 1   |   NOT L = 1', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const testRes = T(testBox, 0, 158, '(0 AND 1) OR (1 AND 1)  =  0 OR 1  =  1  (ALARM ON!)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Panel 4: English 'either ... or ...' trap
  const cEng = cs11Compare(d.fg,
    { title: 'XOR ALARM ✗ (DANGER!)', body: 'If **BOTH** faults strike:\n**1 XOR 1 = 0**\nAlarm turns **OFF** during double emergency!', col: CS11.bad },
    { title: 'INCLUSIVE OR ✓ (SAFE!)', body: 'If **BOTH** faults strike:\n**1 OR 1 = 1**\nAlarm **STAYS ON**! Only use XOR if "but not both" is stated.', col: CS11.good },
    { w: 720 }
  );

  d.shot(0, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('press') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.92, mood: 'neutral' } } })
    .shot(at('trap0') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('build') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('reactor') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('test') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('eng') - 0.05, { conf: 'mr_teo', cast: { mr_teo: { x: 255, y: 450, s: 1.04, mood: 'deadpan' } } });

  d.pop(cEng, at('eng') + 0.06, end('eng') + 0.25, 785, 380);
  d.shake(at('trap0') + 0.08, 7);

  return t => {
    d.upd(t);

    // 1. 4 representations hub
    const showHub = t >= at('four') - 0.05 && t < at('press') - 0.05;
    op(hub, showHub ? 1 : 0);
    if (showHub) tr(hub, 775, 395);

    // 2. Hydraulic Safety Press Translator (press, trap0, build)
    const showPr = t >= at('press') - 0.05 && t < at('reactor') - 0.05;
    op(press, showPr ? 1 : 0);
    if (showPr) {
      tr(press, 780, 395);
      const inTrap = t >= at('trap0') - 0.05 && t < at('build') - 0.05;
      const inBuild = t >= at('build') - 0.05;
      op(prSpec, inBuild ? 0 : 1);
      op(prCir, inBuild ? P(t, at('build'), 0.45, linear) : 0);
      op(trapBadge, (inTrap || inBuild) ? 1 : 0);
      sTBox.setAttribute('stroke', inTrap ? '#FF6B6B' : '#22D3EE');
      sTBox.setAttribute('stroke-width', inTrap ? 4.5 : 3);
      if (inBuild) {
        const p = clamp((t - at('build')) / Math.max(0.1, end('build') - at('build')));
        // Show safe state G=1, T=0 (-> NOT T = 1), M=0 -> X=1
        pwT1.set(0, '#22D3EE');
        pwNT.set(p > 0.22 ? 1 : 0, '#22D3EE');
        pwG.set(p > 0.15 ? 1 : 0, '#56D69B');
        pwAnd.set(p > 0.48 ? 1 : 0, '#56D69B');
        pwM.set(0, '#F5B731');
        pwOut.set(p > 0.68 ? 1 : 0, '#56D69B');
        pgNot.setGlow(0.6 + 0.4 * wave(t, 0.8));
        outBox.setAttribute('fill', p > 0.68 ? 'rgba(86,214,155,0.22)' : '#050914');
        setText(prFoot, 'CIE Expression:  X = (G AND (NOT T)) OR M');
      } else if (inTrap) {
        setText(prFoot, 'SENSOR = 0 TRAP: Temp ≤ 80 °C is T = 0  →  MUST write NOT T!');
      } else {
        setText(prFoot, 'Check BOTH 1 and 0 meanings in the sensor table first!');
      }
    }

    // 3. Reactor Alarm + Test (reactor, test)
    const showRe = t >= at('reactor') - 0.05 && t < at('eng') - 0.05;
    op(reac, showRe ? 1 : 0);
    if (showRe) {
      tr(reac, 775, 395);
      const inTest = t >= at('test') - 0.05;
      op(testBox, inTest ? P(t, at('test'), 0.35, linear) : 0);
      op(testRes, inTest ? P(t, mid('test', 0.42), 0.3, linear) : 0);
    }
  };
});

/* Scene 5: Automated Systems, Robotics & Artificial Intelligence.
   Showpiece A: Continuous Automated Feedback Loop (Sensor -> ADC -> Microprocessor -> DAC -> Actuator).
   Showpiece B: 4-Component AI Expert System (User Interface <-> Inference Engine <-> Knowledge Base + Rule Base)
   + Machine Learning X-Ray Accuracy Curve (78% -> 97%). */
scene('ai', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('bit'); d.who('priya'); d.who('mr_teo'); d.who('trace'); d.who('gate');

  // 1. SHOWPIECE A: Automated System Feedback Loop
  const autoRig = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, autoRig);
  T(autoRig, 0, -172, 'AUTOMATED SYSTEM · CONTINUOUS FEEDBACK LOOP', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Loop rail + orbiting pulse BEHIND the 4 stage boxes so pulse glides cleanly along wires
  E('rect', { x: -245, y: -96, width: 490, height: 224, rx: 32, fill: 'none', stroke: '#334155', 'stroke-width': 6, 'stroke-dasharray': '10 8' }, autoRig);
  arrow(autoRig, -72, -96, 72, -96, { color: '#38BDF8', width: 4 });
  arrow(autoRig, 245, -48, 245, 80, { color: '#FFE45C', width: 4 });
  arrow(autoRig, 72, 128, -72, 128, { color: '#56D69B', width: 4 });
  arrow(autoRig, -245, 80, -245, -48, { color: '#C4B5FD', width: 4 });
  const loopOrb = E('circle', { cx: -210, cy: -96, r: 12, fill: '#22D3EE', stroke: '#FFFFFF', 'stroke-width': 3 }, autoRig);
  // 4 Nodes (drawn on top of rail & pulse)
  const autoNodes = [
    [-210, -96, '1. SENSORS', 'Temp, moisture, light', '#38BDF8'],
    [210, -96, '2. ADC + CPU', 'Checks preset rules', '#FFE45C'],
    [210, 128, '3. ACTUATORS', 'Motors, valves, heaters', '#56D69B'],
    [-210, 128, '4. ENVIRONMENT', 'Change feeds back!', '#C4B5FD'],
  ].map(([nx, ny, head, sub, col]) => {
    const ng = G(autoRig); tr(ng, nx, ny);
    E('rect', { x: -134, y: -44, width: 268, height: 88, rx: 14, fill: '#0F172A', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -8, head, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 22, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ng;
  });
  T(autoRig, 0, 18, 'FEEDBACK\nLOOP', { size: 22, weight: 800, anchor: 'middle', fill: '#A5F3FC', lh: 26 });

  // 2. Pros vs Cons compare
  const cAutoPro = cs11Compare(d.fg,
    { title: 'ADVANTAGES', body: '• Faster **reaction times**\n• Consistent **24/7** operation\n• Safe in **hazardous zones**\n• Optimises resource efficiency', col: CS11.good },
    { title: 'DISADVANTAGES', body: '• High **initial capital cost**\n• Specialist maintenance\n• **Cyberattack / sensor** risk\n• Struggles with unforeseen events', col: CS11.bad },
    { w: 740 }
  );

  // 3. 3 Mandatory Robot Traits + Chatbot NOT A ROBOT stamp
  const robRig = G(d.fg);
  E('rect', { x: -370, y: -210, width: 740, height: 420, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, robRig);
  T(robRig, 0, -166, '3 MANDATORY CIE CHARACTERISTICS OF A ROBOT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const robTraits = [
    ['1. MECHANICAL STRUCTURE', 'Physical framework: gears, motors, actuators, limbs'],
    ['2. ELECTRICAL COMPONENTS', 'Sensors, microprocessor, power supply, circuitry'],
    ['3. PROGRAMMABLE', 'Controlled by a stored, modifiable program'],
  ].map(([head, desc], i) => {
    const rg = G(robRig); tr(rg, 0, -96 + i * 78);
    E('rect', { x: -335, y: -30, width: 670, height: 62, rx: 14, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 2.5 }, rg);
    tr(tick(rg, 13, '#56D69B'), -304, 0);
    T(rg, -276, -4, head, { size: 19, weight: 800, fill: '#56D69B' });
    T(rg, -276, 20, desc, { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
    return rg;
  });
  E('rect', { x: -335, y: 120, width: 670, height: 68, rx: 14, fill: 'rgba(255,107,107,0.16)', stroke: '#FF6B6B', 'stroke-width': 3 }, robRig);
  T(robRig, -312, 150, 'Software Chatbot / Spam Filter:', { size: 19, weight: 800, fill: '#FCA5A5' });
  T(robRig, -312, 175, 'Missing mechanical structure (Trait #1)!', { size: 17, weight: 700, fill: '#FFFFFF', font: FB });
  const stmpBot = cs11Stamp(d.fg, 'NOT A ROBOT!', '#EF4444');

  // 4. Independent vs Dependent Robots compare
  const cIndep = cs11Compare(d.fg,
    { title: 'INDEPENDENT ROBOTS', body: 'Operate **autonomously** with no direct human control\n• **Warehouse robot**\n• **Mars rover**', col: CS11.accent },
    { title: 'DEPENDENT ROBOTS', body: 'Human directly **interfaces / guides** them\n• **Surgical robotic arm**\n• Factory **cobot**', col: CS11.violet },
    { w: 740 }
  );

  // 5. AI Capability Ladder
  const aiSteps = cs11Steps(d.fg, 'ARTIFICIAL INTELLIGENCE (AI) LEVELS', [
    ['NARROW', 'Outperforms humans in **one task** (chess)'],
    ['GENERAL', 'Matches humans across **broad tasks**'],
    ['STRONG', '**Surpasses** human cognitive domains'],
  ], { w: 745, stroke: CS11.violet });

  // 6. SHOWPIECE B: 4-Component AI Expert System Architecture (U-I-K-R)
  const expRig = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.violet, 'stroke-width': 4 }, expRig);
  const expHead = T(expRig, 0, -188, 'AI EXPERT SYSTEM ARCHITECTURE (HOOK: U-I-K-R)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // User Interface (left)
  const uiBox = E('rect', { x: -350, y: -72, width: 172, height: 168, rx: 16, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, expRig);
  T(expRig, -264, -36, 'USER', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(expRig, -264, -10, 'INTERFACE', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(expRig, -264, 28, 'Yes / No Qs\n& Diagnosis', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });

  // Inference Engine (center)
  const infBox = E('rect', { x: -122, y: -96, width: 224, height: 216, rx: 18, fill: 'rgba(139,92,246,0.22)', stroke: '#C4B5FD', 'stroke-width': 4 }, expRig);
  T(expRig, -10, -56, 'INFERENCE ENGINE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(expRig, -10, -26, 'The Reasoning Brain', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(expRig, -10, 16, 'Applies IF–THEN rules\nto domain facts\n+ user answers', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  // Knowledge Base (top right)
  const kbBox = E('rect', { x: 152, y: -146, width: 200, height: 126, rx: 16, fill: '#0F172A', stroke: '#22D3EE', 'stroke-width': 3 }, expRig);
  T(expRig, 252, -112, 'KNOWLEDGE BASE', { size: 18, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  T(expRig, 252, -74, 'Expert Facts:\n400 car model\nvoltage specs', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 23 });

  // Rule Base (bottom right)
  const rbBox = E('rect', { x: 152, y: 12, width: 200, height: 132, rx: 16, fill: '#0F172A', stroke: '#F5B731', 'stroke-width': 3 }, expRig);
  T(expRig, 252, 46, 'RULE BASE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(expRig, 252, 80, 'IF volt < 11.5\nAND clicks=TRUE\nTHEN alternator', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB, lh: 22 });

  // Connectors
  arrow(expRig, -176, 12, -124, 12, { color: '#38BDF8', width: 4 });
  arrow(expRig, 150, -82, 104, -36, { color: '#22D3EE', width: 4 });
  arrow(expRig, 150, 74, 104, 34, { color: '#F5B731', width: 4 });

  // Bottom diagnosis banner inside Expert System rig
  E('rect', { x: -350, y: 164, width: 700, height: 48, rx: 12, fill: '#070C18', stroke: '#56D69B', 'stroke-width': 2.5 }, expRig);
  const expDiag = T(expRig, 0, 196, '', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 7. Machine Learning Adaptation Rig (78% -> 97% across 500,000 X-rays)
  const mlRig = G(d.fg);
  E('rect', { x: -375, y: -210, width: 750, height: 420, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, mlRig);
  T(mlRig, 0, -166, 'MACHINE LEARNING · ADAPTS FROM TRAINING DATA', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -335, y: -124, width: 670, height: 84, rx: 14, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 2.5 }, mlRig);
  T(mlRig, 0, -88, 'Training Dataset: 500,000 Hospital X-Ray Scans', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(mlRig, 0, -56, 'Model adjusts its own internal weights — NO explicit reprogramming!', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const mlMeter = meter(mlRig, { w: 540, h: 36, color: '#56D69B', label: 'Tumour Detection Accuracy', labelSize: 21, labelFill: '#FFE45C' });
  tr(mlMeter, -310, 14);
  const mlPct = T(mlRig, 290, 42, '78%', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const mlUses = ['Spam Filters', 'Fraud Detection', 'Recommendations'].map((lbl, i) => {
    const ch = chip(mlRig, lbl, { size: 19, fill: '#0F172A', stroke: '#C4B5FD', sw: 2.5, color: '#E2E8F0' });
    tr(ch, -230 + i * 230, 134);
    return ch;
  });

  d.shot(0, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('autopro') - 0.05, { set: 'room', cast: { priya: { x: 200, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('robot') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('indep') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('aitypes') - 0.05, { set: 'room', cast: { gate: { x: 200, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('expert1') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('expert2') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ml') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(mid('robot', 0.68), 7);
  d.pop(autoRig, at('auto') + 0.06, end('auto') + 0.2, 775, 385);
  d.pop(cAutoPro, at('autopro') + 0.08, end('autopro') + 0.2, 775, 385);
  d.pop(robRig, at('robot') + 0.06, end('robot') + 0.2, 775, 385);
  d.pop(stmpBot, mid('robot', 0.68), end('robot') + 0.2, 955, 538, 0.68);
  d.pop(cIndep, at('indep') + 0.08, end('indep') + 0.2, 785, 385);
  d.pop(aiSteps, at('aitypes') + 0.08, end('aitypes') + 0.2, 775, 385);
  d.pop(mlRig, at('ml') + 0.06, end('ml') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    // Orbiting feedback loop pulse
    if (t >= at('auto') && t < at('autopro')) {
      const f = (t * 0.42) % 1;
      let ox, oy;
      if (f < 0.25) { ox = lerp(-245, 245, f * 4); oy = -96; }
      else if (f < 0.5) { ox = 245; oy = lerp(-96, 128, (f - 0.25) * 4); }
      else if (f < 0.75) { ox = lerp(245, -245, (f - 0.5) * 4); oy = 128; }
      else { ox = -245; oy = lerp(128, -96, (f - 0.75) * 4); }
      attr(loopOrb, 'cx', ox); attr(loopOrb, 'cy', oy);
    }
    // Robot 3 traits + chatbot stamp
    if (t >= at('robot') && t < at('indep')) {
      const p = clamp((t - at('robot')) / Math.max(0.1, end('robot') - at('robot')));
      robTraits.forEach((rg, i) => op(rg, P(p, i * 0.2, 0.18, pop)));
      if (t >= mid('robot', 0.68)) stmpBot.set(P(t, mid('robot', 0.68), 0.3, linear));
    }
    if (t >= at('aitypes') && t < at('expert1')) {
      const p = clamp((t - at('aitypes')) / Math.max(0.1, end('aitypes') - at('aitypes')));
      aiSteps.step(1 + p * 3);
    }
    // Expert System Architecture
    const inExp = t >= at('expert1') - 0.05 && t < at('ml') - 0.05;
    op(expRig, inExp ? 1 : 0);
    if (inExp) {
      tr(expRig, 775, 385);
      if (t < at('expert2')) {
        setText(expHead, 'EXPERT SYSTEM: USER INTERFACE ↔ INFERENCE ENGINE');
        uiBox.setAttribute('stroke-width', '4.5'); infBox.setAttribute('stroke-width', '5');
        kbBox.setAttribute('stroke-width', '2.5'); rbBox.setAttribute('stroke-width', '2.5');
        setText(expDiag, 'U-I-K-R: Users Inquire, Knowledge & Rules reply!');
      } else {
        const p = clamp((t - at('expert2')) / Math.max(0.1, end('expert2') - at('expert2')));
        setText(expHead, 'CAR-FAULT DIAGNOSIS: RULE BASE + KNOWLEDGE BASE');
        kbBox.setAttribute('stroke-width', '4.5'); rbBox.setAttribute('stroke-width', '4.5');
        setText(expDiag, p > 0.55 ? '✓ DIAGNOSIS OUTPUT: FAULTY ALTERNATOR!' : 'Applying IF-THEN rules to 400 car model specs...');
      }
    }
    // Machine Learning accuracy bar 78% -> 97%
    if (t >= at('ml')) {
      const p = clamp((t - at('ml')) / Math.max(0.1, end('ml') - at('ml')));
      const pct = Math.round(lerp(78, 97, ease(clamp(p / 0.72))));
      mlMeter.set(pct / 100);
      setText(mlPct, pct + '%');
      mlUses.forEach((ch, i) => op(ch, P(p, 0.45 + i * 0.14, 0.2, pop)));
    }
  };
});

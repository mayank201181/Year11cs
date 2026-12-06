/* Scene 3: Validation vs Verification.
   Showpiece: Validation 6-Check Funnel (R-L-T-P-F-C) vs Verification Accuracy Mirror
   contrasting automated reasonableness checks against human/dual-entry accurate copying. */
scene('validation', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('priya'); d.who('gate'); d.who('trace');

  // Panel 1: Hospital Desk Scenario (nurse)
  const nurseBox = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.bad, 'stroke-width': 4 }, nurseBox);
  T(nurseBox, 0, -148, 'HOSPITAL DESK · WHY VALIDATION MISSED A TYPO', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Paper chart
  E('rect', { x: -322, y: -102, width: 196, height: 158, rx: 14, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, nurseBox);
  T(nurseBox, -224, -66, 'PAPER CHART', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(nurseBox, -224, -10, 'Age:', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(nurseBox, -224, 38, '28', { size: 46, weight: 800, anchor: 'middle', fill: '#38BDF8', font: AT_MONO });
  arrow(nurseBox, -118, -22, -62, -22, { color: '#FF6B6B', width: 5 });
  T(nurseBox, -90, -40, 'Slip!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Typed input
  E('rect', { x: -54, y: -102, width: 176, height: 158, rx: 14, fill: '#0F172A', stroke: '#FF6B6B', 'stroke-width': 3 }, nurseBox);
  T(nurseBox, 34, -66, 'TYPED INPUT', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(nurseBox, 34, -10, 'Age:', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(nurseBox, 34, 38, '82', { size: 46, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: AT_MONO });
  arrow(nurseBox, 130, -22, 178, -22, { color: '#56D69B', width: 5 });
  // Range check accepts!
  const rcBox = E('rect', { x: 186, y: -102, width: 142, height: 158, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, nurseBox);
  T(nurseBox, 257, -64, 'RANGE CHECK', { size: 16, weight: 800, anchor: 'middle', fill: '#A7F3D0' });
  T(nurseBox, 257, -24, '0 .. 120', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: AT_MONO });
  T(nurseBox, 257, 26, 'PASSES!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nurseBox, 0, 114, '82 IS A SENSIBLE HUMAN AGE — SO VALIDATION ACCEPTS IT!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nurseBox, 0, 150, 'Validation checks reasonableness, NEVER truthfulness!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Panel 2: Validation Definition (valdef)
  const cValDef = cs11Compare(d.fg,
    { title: '✗ NEVER WRITE THIS', body: '“Checks data is **correct**”\n“Checks data is **accurate**”\n“Checks data is **valid**”\n(Circular = **0 CIE marks!**)', col: CS11.bad },
    { title: '✓ CIE 0478 DEFINITION', body: '**Automated software check** that entered data is **reasonable / sensible** and follows defined rules before acceptance.', col: CS11.good },
    { w: 720 }
  );

  // Panel 3: R-L-T-P-F-C Mnemonic Ribbon (sixhook)
  const sixBox = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, sixBox);
  T(sixBox, 0, -148, '6 CIE VALIDATION CHECKS · R-L-T-P-F-C', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sixBox, 0, -110, '“Real Lions Take Pride Finding Cheetahs”', { size: 22, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const SIX_ITEMS = [
    ['R', 'Range', '#38BDF8'],
    ['L', 'Length', '#56D69B'],
    ['T', 'Type', '#FFE45C'],
    ['P', 'Presence', '#A78BFA'],
    ['F', 'Format', '#F06A8A'],
    ['C', 'Check Digit', '#22D3EE'],
  ];
  const sixTiles = SIX_ITEMS.map(([ltr, nm, col], i) => {
    const colIdx = i % 3, rowIdx = Math.floor(i / 3);
    const cx = -215 + colIdx * 215, cy = -18 + rowIdx * 116;
    const bx = E('rect', { x: cx - 96, y: cy - 44, width: 192, height: 88, rx: 14, fill: '#0F172A', stroke: col, 'stroke-width': 3 }, sixBox);
    T(sixBox, cx - 56, cy + 12, ltr, { size: 38, weight: 800, anchor: 'middle', fill: col });
    T(sixBox, cx + 22, cy + 8, nm, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return bx;
  });

  // Panel 4 (SHOWPIECE A): Validation 6-Check Funnel (val123 + val456)
  const funnel = G(d.fg);
  E('rect', { x: -362, y: -222, width: 724, height: 444, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, funnel);
  T(funnel, 0, -180, 'THE 6-CHECK AUTOMATED VALIDATION FUNNEL', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const FUN_ROWS = [
    ['1. RANGE',       'Min <= X <= Max  (Mark 0..100, Month 1..12)', '#38BDF8'],
    ['2. LENGTH',      'Character count  (Password >= 8, 6-char ID)', '#56D69B'],
    ['3. TYPE',        'Right data type  (INTEGER rejects 2.5 / "three")', '#FFE45C'],
    ['4. PRESENCE',    'Not left blank   (Input <> "" on mandatory field)', '#A78BFA'],
    ['5. FORMAT',      'Letter/digit pattern  (DD/MM/YYYY or AB1234)', '#F06A8A'],
    ['6. CHECK DIGIT', 'Calculated final digit (ISBN-13 / Modulo-11)', '#22D3EE'],
  ];
  const funItems = FUN_ROWS.map(([name, desc, col], i) => {
    const yy = -126 + i * 58;
    const inset = i * 5;
    const rg = G(funnel);
    const box = E('rect', { x: -334 + inset, y: yy - 23, width: 668 - inset * 2, height: 46, rx: 11, fill: '#0F172A', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -318 + inset, yy + 7, name, { size: 17, weight: 800, fill: col });
    T(rg, -138 + inset * 0.4, yy + 7, desc, { size: 17, weight: 700, fill: '#F8FAFC', font: FB });
    return { rg, box, col };
  });

  // Panel 5 (SHOWPIECE B): Verification Accuracy Mirror (verdef)
  const mirror = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, mirror);
  T(mirror, 0, -154, 'VERIFICATION MIRROR · CHECKING ACCURATE COPYING', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Left source
  E('rect', { x: -316, y: -108, width: 226, height: 190, rx: 16, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, mirror);
  T(mirror, -203, -72, 'ORIGINAL SOURCE', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(mirror, -203, -8, 'Age: 28', { size: 36, weight: 800, anchor: 'middle', fill: '#38BDF8', font: AT_MONO });
  T(mirror, -203, 52, 'Paper chart', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Center Mirror Bar
  const mirLine = E('rect', { x: -12, y: -114, width: 24, height: 202, rx: 12, fill: 'rgba(245,183,49,0.28)', stroke: '#FFE45C', 'stroke-width': 3 }, mirror);
  T(mirror, 0, -4, '≠', { size: 38, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  // Right typed screen
  E('rect', { x: 90, y: -108, width: 226, height: 190, rx: 16, fill: '#0F172A', stroke: '#FF6B6B', 'stroke-width': 3 }, mirror);
  T(mirror, 203, -72, 'COPIED TO SCREEN', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mirror, 203, -8, 'Age: 82', { size: 36, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: AT_MONO });
  T(mirror, 203, 52, 'Typo caught!', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  E('rect', { x: -316, y: 106, width: 632, height: 68, rx: 14, fill: '#070C18', stroke: '#334155', 'stroke-width': 2 }, mirror);
  T(mirror, 0, 136, 'VERIFICATION = checks data was COPIED ACCURATELY', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mirror, 0, 162, '(Does NOT check whether the source itself was sensible!)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Panel 6: Two Verification Methods (ver2)
  const cVer2 = cs11Compare(d.fg,
    { title: '1. DOUBLE ENTRY', body: 'Data typed **twice** independently.\nSoftware compares both copies and flags mismatches.\n**Verification**, NEVER validation!', col: CS11.accent },
    { title: '2. VISUAL / SCREEN CHECK', body: 'Human reads data displayed on **screen** and compares against the **paper source** before clicking confirm.', col: CS11.gold },
    { w: 720 }
  );

  // Panel 7: Banking Password Sign-Up Combo (combo)
  const bankBox = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.violet, 'stroke-width': 4 }, bankBox);
  T(bankBox, 0, -148, 'BANKING PASSWORD SIGN-UP · BOTH WORKING TOGETHER', { size: 22, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  E('rect', { x: -315, y: -112, width: 630, height: 118, rx: 14, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, bankBox);
  T(bankBox, -292, -78, 'New Password:  ••••••••••••••', { size: 22, weight: 800, fill: '#FFFFFF', font: AT_MONO });
  const cP = atPill(bankBox, 'Presence ✓', { size: 18, stroke: '#A78BFA', color: '#DDD6FE' }); tr(cP, -210, -26);
  const cL = atPill(bankBox, 'Length >= 12 ✓', { size: 18, stroke: '#56D69B', color: '#A7F3D0' }); tr(cL, -10, -26);
  const cF = atPill(bankBox, 'Format ✓', { size: 18, stroke: '#F06A8A', color: '#FBCFE8' }); tr(cF, 185, -26);
  T(bankBox, 294, -78, 'VALIDATION', { size: 17, weight: 800, anchor: 'end', fill: '#38BDF8' });

  E('rect', { x: -315, y: 28, width: 630, height: 108, rx: 14, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 3 }, bankBox);
  T(bankBox, -292, 66, 'Confirm Password:  ••••••••••••••', { size: 22, weight: 800, fill: '#FFFFFF', font: AT_MONO });
  T(bankBox, 294, 66, 'VERIFICATION', { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(bankBox, 0, 112, 'Double entry checks BOTH typed passwords match!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('valdef') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('sixhook') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'happy' } } })
    .shot(at('val123') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('val456') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('verdef') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('ver2') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('combo') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'happy' } } });

  d.pop(nurseBox, at('nurse') + 0.06, end('nurse') + 0.2, 780, 385);
  d.pop(cValDef, at('valdef') + 0.06, end('valdef') + 0.2, 780, 385);
  d.pop(sixBox, at('sixhook') + 0.06, end('sixhook') + 0.2, 785, 385);
  d.pop(funnel, at('val123') + 0.06, end('val456') + 0.2, 780, 390);
  d.pop(mirror, at('verdef') + 0.06, end('verdef') + 0.2, 780, 385);
  d.pop(cVer2, at('ver2') + 0.06, end('ver2') + 0.2, 780, 385);
  d.pop(bankBox, at('combo') + 0.06, S.D + 2, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('nurse') && t < at('valdef')) {
      rcBox.setAttribute('stroke-width', 3 + 2 * wave(t, 0.7));
    }
    if (t >= at('sixhook') && t < at('val123')) {
      const p = clamp((t - at('sixhook')) / Math.max(0.1, end('sixhook') - at('sixhook')));
      const hi = Math.min(5, Math.floor(p * 6));
      sixTiles.forEach((b, i) => b.setAttribute('fill', i <= hi ? 'rgba(245,183,49,0.12)' : '#0F172A'));
    }
    if (t >= at('val123') && t < at('verdef')) {
      let hi = 0;
      if (t < at('val456')) {
        const p = clamp((t - at('val123')) / Math.max(0.1, end('val123') - at('val123')));
        hi = Math.min(2, Math.floor(p * 3));
      } else {
        const p = clamp((t - at('val456')) / Math.max(0.1, end('val456') - at('val456')));
        hi = 3 + Math.min(2, Math.floor(p * 3));
      }
      funItems.forEach((it, i) => {
        const active = i === hi;
        const past = i < hi;
        op(it.rg, i <= hi ? 1 : 0.35);
        it.box.setAttribute('fill', active ? 'rgba(245,183,49,0.18)' : (past ? 'rgba(86,214,155,0.08)' : '#0F172A'));
        it.box.setAttribute('stroke-width', active ? 4 : 2.5);
      });
    }
    if (t >= at('verdef') && t < at('ver2')) {
      mirLine.setAttribute('stroke-width', 3 + 2 * wave(t, 0.7));
    }
  };
});

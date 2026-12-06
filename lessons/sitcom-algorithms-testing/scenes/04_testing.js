/* Scene 4: Test Data Categories (Normal, Abnormal, Extreme & Boundary).
   Showpiece: Animated CIE Test-Data Number Line (1..100 inclusive) cleanly separating
   Normal, Abnormal, Extreme (1 & 100 ONLY, BOTH ACCEPTED) and Boundary pairs ((0,1) & (100,101)). */
scene('testing', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('stage', cs11StageBg(d.bg));
  d.who('trace'); d.who('bit'); d.who('mr_teo'); d.who('priya');

  // SHOWPIECE: Continuous Animated CIE Test-Data Number Line (setup, normab, extreme, boundary)
  const nl = G(d.fg);
  E('rect', { x: -362, y: -222, width: 724, height: 444, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, nl);
  T(nl, 0, -180, 'CIE 0478 TEST DATA · VALID RANGE 1 TO 100 (INCLUSIVE)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Main 3 zones across x: -332 .. 332 (total 664)
  // Left Rejected: -332 .. -186 (w=146) | Middle Accepted: -186 .. 186 (w=372) | Right Rejected: 186 .. 332 (w=146)
  E('rect', { x: -332, y: -36, width: 146, height: 64, rx: 10, fill: 'rgba(239,68,68,0.22)', stroke: '#FF6B6B', 'stroke-width': 3 }, nl);
  T(nl, -259, 3, 'REJECTED (< 1)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: -186, y: -36, width: 372, height: 64, rx: 10, fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 3.5 }, nl);
  T(nl, 0, 3, 'ACCEPTED VALID RANGE  (1 .. 100)', { size: 19, weight: 800, anchor: 'middle', fill: '#A7F3D0' });

  E('rect', { x: 186, y: -36, width: 146, height: 64, rx: 10, fill: 'rgba(239,68,68,0.22)', stroke: '#FF6B6B', 'stroke-width': 3 }, nl);
  T(nl, 259, 3, 'REJECTED (> 100)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Normal & Abnormal pin layer (normab)
  const grpNA = G(nl);
  // Normal pins: 45 (-20), 73 (+86)
  [[-22, '45'], [72, '73']].forEach(([px, lbl]) => {
    E('circle', { cx: px, cy: -36, r: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, grpNA);
    T(grpNA, px, -56, lbl, { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8', font: AT_MONO });
  });
  const tagNorm = atPill(grpNA, 'NORMAL: 45, 73 (Accept)', { size: 17, stroke: '#38BDF8', color: '#BAE6FD' }); tr(tagNorm, 24, -104);
  // Abnormal pins: -12 (-292), 250 (290)
  [[-292, '−12'], [290, '250']].forEach(([px, lbl]) => {
    E('circle', { cx: px, cy: -36, r: 9, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, grpNA);
    T(grpNA, px, -56, lbl, { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: AT_MONO });
  });
  const tagAbn = atPill(grpNA, 'ABNORMAL: −12, 250, "Pass" (Reject)', { size: 17, stroke: '#FF6B6B', color: '#FCA5A5' }); tr(tagAbn, 0, 74);

  // Extreme pins layer (extreme): ONLY 1 (-154) and 100 (150)
  const grpExt = G(nl);
  const extRings = [-154, 150].map((px, i) => {
    const halo = E('circle', { cx: px, cy: -36, r: 22, fill: glow('#56D69B') }, grpExt);
    E('circle', { cx: px, cy: -36, r: 10, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 3 }, grpExt);
    T(grpExt, px, -56, i === 0 ? '1' : '100', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', font: AT_MONO });
    return halo;
  });
  const tagExt = atPill(grpExt, 'EXTREME: 1 & 100 ONLY (BOTH ACCEPTED!)', { size: 18, stroke: '#56D69B', color: '#A7F3D0' }); tr(tagExt, 0, 74);

  // Boundary pair brackets layer (boundary): (0, 1) around -186 and (100, 101) around 186
  const grpBnd = G(nl);
  // 0 at -220, 101 at +222
  [[-220, '0'], [222, '101']].forEach(([px, lbl]) => {
    E('circle', { cx: px, cy: -36, r: 9, fill: '#FF6B6B', stroke: '#FFE45C', 'stroke-width': 2.5 }, grpBnd);
    T(grpBnd, px, -56, lbl, { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: AT_MONO });
  });
  // Glowing amber pair brackets above (0, 1) and (100, 101)
  E('rect', { x: -256, y: -136, width: 138, height: 42, rx: 12, fill: 'rgba(245,183,49,0.22)', stroke: '#FFE45C', 'stroke-width': 3 }, grpBnd);
  T(grpBnd, -187, -108, 'Pair: 0 & 1', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 112, y: -136, width: 156, height: 42, rx: 12, fill: 'rgba(245,183,49,0.22)', stroke: '#FFE45C', 'stroke-width': 3 }, grpBnd);
  T(grpBnd, 190, -108, 'Pair: 100 & 101', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Dynamic bottom summary box inside Number Line
  E('rect', { x: -332, y: 112, width: 664, height: 92, rx: 14, fill: '#070C18', stroke: '#334155', 'stroke-width': 2.5 }, nl);
  const nlFoot1 = T(nl, 0, 148, '4 CIE Test Data Categories: Normal · Abnormal · Extreme · Boundary', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const nlFoot2 = T(nl, 0, 184, 'Watch where each value lands relative to the 1 and 100 borders!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Panel 2: Why Boundary Testing Matters + Avionics (whyoff)
  const offBox = G(d.fg);
  E('rect', { x: -355, y: -198, width: 710, height: 396, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.bad, 'stroke-width': 4 }, offBox);
  T(offBox, 0, -152, 'WHY BOUNDARY PAIRS CATCH OFF-BY-ONE BUGS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -116, width: 644, height: 68, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, offBox);
  T(offBox, 0, -86, 'BUGGY CODE:  IF Mark > 1 AND Mark < 100', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: AT_MONO });
  T(offBox, 0, -58, '(Forgot >= and <= — accidentally rejects 1 and 100!)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -322, y: -26, width: 310, height: 112, rx: 14, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2.5 }, offBox);
  T(offBox, -167, 8, 'Normal (50) → Accept ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(offBox, -167, 38, 'Abnormal (200) → Reject ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(offBox, -167, 70, 'Bug stays INVISIBLE!', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  E('rect', { x: 12, y: -26, width: 310, height: 112, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, offBox);
  T(offBox, 167, 8, 'Boundary (0,1) & (100,101)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(offBox, 167, 38, 'Tests 1 & 100 fail!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(offBox, 167, 70, 'OFF-BY-ONE CAUGHT!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -322, y: 108, width: 644, height: 64, rx: 14, fill: '#070C18', stroke: '#38BDF8', 'stroke-width': 2.5 }, offBox);
  T(offBox, 0, 148, 'Real world: Avionics tests 9999 ft vs 10000 ft autopilot limits!', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Panel 3: Worked Example — Group Tickets 2..20 inclusive (tickets)
  const cTix = cs11Steps(d.fg, 'WORKED EXAMPLE · GROUP TICKETS (2 TO 20 INCLUSIVE)', [
    ['Normal',   '**10**  →  Accepted (safely inside 2..20)'],
    ['Abnormal', '**55** or **"ten"**  →  Rejected (out of range / type)'],
    ['Extreme',  '**2** and **20**  →  BOTH Accepted (exact limits!)'],
    ['Boundary', 'Upper pair: **20 (Accepted)** & **21 (Rejected)**'],
  ], { w: 720, stroke: CS11.gold });

  // Panel 4: Golden Takeaway Card (hookeb)
  const cHook = cs11Card(d.fg, '**MEMORY HOOK · EXTREME vs BOUNDARY:**\n• **EXTREME** = **Edge ACCEPTED** (**1 & 100** ONLY!)\n• **BOUNDARY** = **BOTH sides of the Border** (**0 & 1**, **100 & 101**)\nAlways state **BOTH values** AND **Accepted / Rejected**!', { w: 710, size: 26, icon: 'tick', stroke: CS11.good, tab: 'LOCK IT IN', tabCol: '#047857', boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('normab') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('extreme') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('boundary') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('whyoff') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tickets') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'happy' } } })
    .shot(at('hookeb') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 445, s: 1.04, mood: 'smug' } } });

  d.pop(nl, at('setup') + 0.06, end('boundary') + 0.2, 780, 390);
  d.pop(offBox, at('whyoff') + 0.06, end('whyoff') + 0.2, 780, 385);
  d.pop(cTix, at('tickets') + 0.06, end('tickets') + 0.2, 785, 385);
  d.pop(cHook, at('hookeb') + 0.06, S.D + 2, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('setup') - 0.05 && t < at('whyoff') - 0.05) {
      const inNorm = t >= at('normab') && t < at('extreme');
      const inExt  = t >= at('extreme') && t < at('boundary');
      const inBnd  = t >= at('boundary');

      op(grpNA, inNorm ? 1 : 0);
      op(grpExt, (inExt || inBnd) ? 1 : 0);
      op(tagExt, inExt ? 1 : 0);
      op(grpBnd, inBnd ? 1 : 0);

      if (inExt) {
        const pulse = 0.55 + 0.45 * wave(t, 0.7);
        extRings.forEach(h => op(h, pulse));
        setText(nlFoot1, 'EXTREME DATA: 1 and 100 ONLY (BOTH ACCEPTED!)');
        setText(nlFoot2, '0 and 101 are REJECTED — so they are NOT extreme data!');
      } else if (inBnd) {
        extRings.forEach(h => op(h, 0.35));
        setText(nlFoot1, 'BOUNDARY PAIRS: (0 Reject, 1 Accept) & (100 Accept, 101 Reject)');
        setText(nlFoot2, 'Always name the TWO-NUMBER PAIR straddling the limit!');
      } else if (inNorm) {
        setText(nlFoot1, 'NORMAL: 45, 73 (Accept)  ·  ABNORMAL: −12, 250, "Pass" (Reject)');
        setText(nlFoot2, 'Tests typical valid inputs plus out-of-range / wrong-type inputs.');
      } else {
        setText(nlFoot1, '4 CIE Test Data Categories: Normal · Abnormal · Extreme · Boundary');
        setText(nlFoot2, 'Example rule: whole-number exam marks from 1 to 100 inclusive.');
      }
    }
  };
});

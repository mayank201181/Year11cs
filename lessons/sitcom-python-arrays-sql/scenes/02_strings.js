/* Scene 2: Strings, subroutines & scope.
   Showpieces:
   1) Dual-Ruler String Slicer on "COMPUTER" (1-indexed CIE vs 0-indexed Python -> "PUT") & "ALGORITHM" ("GORI" vs "O")
   2) Procedure-vs-Function Return-Value Pipeline (CALL PrintBanner vs Area <- CalcArea(5, 8) returning glowing 40)
   3) Local vs Global Scope Bubble (protective inner bubble shielding local vars vs outer global scope). */
scene('strings', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('trace'); d.who('priya'); d.who('gate'); d.who('bit');

  // 1. String functions table
  const cStrFns = cs11Steps(d.fg, 'STRING OPERATIONS ON S = "PYTHON"', [
    ['LENGTH(S)', 'Python **len(s)**  →  **6** characters'],
    ['UCASE(S)', 'Python **s.upper()**  →  **"PYTHON"**'],
    ['LCASE(S)', 'Python **s.lower()**  →  **"python"**'],
    ['SUBSTRING', 'CIE **1-indexed + length** vs Python **0-indexed**!'],
  ], { w: 730, stroke: CS11.accent });

  // 2. SHOWPIECE 1: Dual-Ruler String Slicer
  const strBox = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.accent, 'stroke-width': 4 }, strBox);
  const sHead = T(strBox, 0, -184, 'DUAL-RULER STRING SLICER: Word = "COMPUTER"', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sSub = T(strBox, 0, -150, 'CIE SUBSTRING(S, start, length) is 1-indexed  ·  Python s[start:stop] is 0-indexed', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // COMPUTER tiles (8 letters)
  const compG = G(strBox);
  T(compG, -342, -92, 'CIE (1-idx):', { size: 18, weight: 800, fill: '#38BDF8' });
  T(compG, -342, 46, 'Python (0):', { size: 18, weight: 800, fill: '#F5B731' });
  const COMP = 'COMPUTER'.split('');
  const cTiles = COMP.map((ch, i) => {
    const cx = -168 + i * 70;
    const g = G(compG); tr(g, cx, -24);
    const hit = i >= 3 && i <= 5;
    T(g, 0, -68, String(i + 1), { size: 22, weight: 800, anchor: 'middle', fill: hit ? '#56D69B' : '#38BDF8' });
    const box = E('rect', { x: -29, y: -44, width: 58, height: 76, rx: 10, fill: '#0F172A', stroke: '#475569', 'stroke-width': 3 }, g);
    const letT = T(g, 0, 8, ch, { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 70, i === 6 ? '6 (stop)' : String(i), { size: i === 6 ? 15 : 22, weight: 800, anchor: 'middle', fill: i === 6 ? '#FF6B6B' : (hit ? '#56D69B' : '#F5B731') });
    return { box, letT, hit };
  });
  const hlFrame = E('rect', { x: 8, y: -74, width: 208, height: 88, rx: 14, fill: 'none', stroke: '#56D69B', 'stroke-width': 5 }, compG);
  E('rect', { x: -346, y: 78, width: 334, height: 124, rx: 14, fill: '#0A1E33', stroke: '#38BDF8', 'stroke-width': 2.5 }, compG);
  T(compG, -179, 114, 'SUBSTRING(Word, 4, 3)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(compG, -179, 148, 'Start pos 4 (P), length 3 → "PUT"', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(compG, -179, 180, 'Hook S-P-L: String, Pos (1), Len', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 12, y: 78, width: 334, height: 124, rx: 14, fill: '#221706', stroke: '#F5B731', 'stroke-width': 2.5 }, compG);
  T(compG, 179, 114, 'word[3:6] == "PUT"', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(compG, 179, 148, 'Start idx 3 (P), stop BEFORE 6', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(compG, 179, 180, 'Formula: s[p - 1 : p - 1 + k]', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // ALGORITHM + AMate panel
  const algoG = G(strBox);
  const ALGO = 'ALGORITHM'.split('');
  ALGO.forEach((ch, i) => {
    const cx = -280 + i * 70;
    const g = G(algoG); tr(g, cx, -58);
    const inCie = i >= 2 && i <= 5;
    const inPy = i === 3;
    T(g, 0, -56, String(i + 1), { size: 19, weight: 800, anchor: 'middle', fill: inCie ? '#56D69B' : '#38BDF8' });
    E('rect', { x: -29, y: -36, width: 58, height: 64, rx: 9, fill: inCie ? 'rgba(34,197,94,0.2)' : '#0F172A', stroke: inPy ? '#FF6B6B' : (inCie ? '#22C55E' : '#475569'), 'stroke-width': inPy ? 4 : 2.5 }, g);
    T(g, 0, 8, ch, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 56, String(i), { size: 19, weight: 800, anchor: 'middle', fill: inPy ? '#FF6B6B' : '#F5B731' });
  });
  E('rect', { x: -346, y: 26, width: 334, height: 74, rx: 12, fill: '#071F16', stroke: '#22C55E', 'stroke-width': 2.5 }, algoG);
  T(algoG, -179, 56, 'CIE: SUBSTRING(Word, 3, 4)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(algoG, -179, 86, 'Pos 3, length 4  →  "GORI"', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 12, y: 26, width: 334, height: 74, rx: 12, fill: '#260E14', stroke: '#EF4444', 'stroke-width': 2.5 }, algoG);
  T(algoG, 179, 56, 'Python: word[3:4]', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(algoG, 179, 86, 'Idx 3 only (stop 4)  →  "O"', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const userBar = G(algoG); tr(userBar, 0, 158);
  E('rect', { x: -346, y: -44, width: 692, height: 88, rx: 14, fill: '#070C18', stroke: CS11.gold, 'stroke-width': 2.5 }, userBar);
  T(userBar, 0, -12, 'UCASE(SUBSTRING("amara", 1, 2)) + LCASE(SUBSTRING("Patel", 2, 3))', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(userBar, 0, 22, '"AM"  +  "ate"   =   "AMate"', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 3. SHOWPIECE 2: Procedure-vs-Function Return-Value Pipeline
  const pfBox = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.gold, 'stroke-width': 4 }, pfBox);
  T(pfBox, 0, -180, 'PROCEDURE vs FUNCTION · RETURN-VALUE PIPELINE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top lane: PROCEDURE (no return)
  E('rect', { x: -346, y: -146, width: 692, height: 140, rx: 16, fill: '#12182B', stroke: CS11.violet, 'stroke-width': 3 }, pfBox);
  T(pfBox, -326, -110, 'PROCEDURE  (Action only — NO return value)', { size: 21, weight: 800, fill: '#C4B5FD' });
  E('rect', { x: -332, y: -88, width: 274, height: 60, rx: 10, fill: '#070C18', stroke: '#A78BFA', 'stroke-width': 2 }, pfBox);
  T(pfBox, -195, -51, 'CALL PrintBanner("Welcome")', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const procArr = arrow(pfBox, -52, -58, 18, -58, { color: '#A78BFA', width: 4 });
  E('rect', { x: 24, y: -88, width: 162, height: 60, rx: 10, fill: '#1E1B4B', stroke: '#A78BFA', 'stroke-width': 2 }, pfBox);
  T(pfBox, 105, -51, 'Prints Banner', { size: 18, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  E('rect', { x: 198, y: -88, width: 134, height: 60, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2 }, pfBox);
  T(pfBox, 265, -61, 'NO RETURN', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pfBox, 265, -38, 'Uses CALL', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom lane: FUNCTION (returns value along animated pipe)
  E('rect', { x: -346, y: 14, width: 692, height: 186, rx: 16, fill: '#071F1A', stroke: '#22C55E', 'stroke-width': 3 }, pfBox);
  T(pfBox, -326, 50, 'FUNCTION  (MUST RETURN a value into an expression!)', { size: 21, weight: 800, fill: '#56D69B' });
  E('rect', { x: -326, y: 70, width: 224, height: 64, rx: 10, fill: '#070C18', stroke: '#22D3EE', 'stroke-width': 2.5 }, pfBox);
  T(pfBox, -214, 96, 'CalcArea(5, 8)', { size: 20, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  T(pfBox, -214, 122, 'RETURNS INTEGER', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Pipe track
  E('rect', { x: -96, y: 92, width: 228, height: 20, rx: 10, fill: '#0F2E28', stroke: '#22C55E', 'stroke-width': 2 }, pfBox);
  const pkt = G(pfBox);
  E('rect', { x: -46, y: -22, width: 92, height: 44, rx: 12, fill: '#FFE45C', stroke: '#0B1020', 'stroke-width': 3 }, pkt);
  T(pkt, 0, 8, 'RET 40', { size: 19, weight: 800, anchor: 'middle', fill: '#0B1020' });
  E('rect', { x: 138, y: 70, width: 190, height: 64, rx: 10, fill: '#0A2E20', stroke: '#56D69B', 'stroke-width': 3 }, pfBox);
  T(pfBox, 233, 98, 'Area ← 40', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pfBox, 233, 123, 'Assigned / Output', { size: 15, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(pfBox, 0, 178, '✗ NEVER write CALL CalcArea(5, 8)  —  CALL is ONLY for PROCEDURE!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4. Parameters vs Arguments
  const cParams = cs11Compare(d.fg,
    { title: 'PARAMETERS (HEADER)', body: 'Placeholder variables in\nthe subroutine **definition**\n\n**PROCEDURE Greet(Name : STRING)**', col: CS11.accent },
    { title: 'ARGUMENTS (CALL)', body: 'Actual values passed in\nwhen **calling** the routine\n\n**CALL Greet("Tara")**', col: CS11.good },
    { w: 730 }
  );

  // 5. SHOWPIECE 3: Local vs Global Scope Bubble
  const scopeBox = G(d.fg);
  E('rect', { x: -370, y: -225, width: 740, height: 450, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.violet, 'stroke-width': 4 }, scopeBox);
  T(scopeBox, 0, -182, 'LOCAL vs GLOBAL VARIABLE SCOPE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Outer Global container
  E('rect', { x: -340, y: -146, width: 680, height: 342, rx: 18, fill: 'rgba(139,92,246,0.12)', stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '10 6' }, scopeBox);
  T(scopeBox, -320, -116, 'GLOBAL SCOPE (Main Program)', { size: 19, weight: 800, fill: '#C4B5FD' });
  const gChip1 = chip(scopeBox, 'Global: HighScore', { size: 20, fill: '#3B1F6E', stroke: '#C4B5FD', sw: 2, color: '#FFFFFF' });
  tr(gChip1, -205, -54);
  const gChip2 = chip(scopeBox, 'Risk: Accidental edits!', { size: 19, fill: '#4C1D24', stroke: '#FCA5A5', sw: 2, color: '#FCA5A5' });
  tr(gChip2, -205, 10);
  T(scopeBox, -205, 76, 'Visible everywhere —\nharder to debug if\nmodules mutate it!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Inner Local Scope Bubble (pulsing shield)
  const localBub = G(scopeBox); tr(localBub, 132, 34);
  const bubGlow = E('ellipse', { cx: 0, cy: 0, rx: 190, ry: 144, fill: glow('#22C55E') }, localBub);
  E('rect', { x: -178, y: -128, width: 356, height: 256, rx: 36, fill: '#06211A', stroke: '#56D69B', 'stroke-width': 4 }, localBub);
  T(localBub, 0, -88, 'LOCAL SCOPE BUBBLE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(localBub, 0, -60, 'Inside Subroutine Only', { size: 18, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  const lChip = chip(localBub, 'Local: Temp, Area', { size: 20, fill: '#0F4A36', stroke: '#56D69B', sw: 2, color: '#FFE45C' });
  tr(lChip, 0, -14);
  T(localBub, 0, 36, '✓ Protected from overwrites', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(localBub, 0, 68, '✓ Self-contained & reusable', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(localBub, 0, 100, '✓ Memory freed on exit!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Standard CIE Library Routines
  const cStd = cs11Steps(d.fg, 'CIE 0478 STANDARD LIBRARY ROUTINES', [
    ['DIV / MOD', '**DIV(a, b)** integer quotient · **MOD(a, b)** remainder'],
    ['ROUND(x, p)', 'Rounds to **p** d.p.: **ROUND(3.146, 2) = 3.15**'],
    ['RANDOM()', 'Returns a random **REAL** between **0** and **1** inclusive'],
  ], { w: 730, stroke: CS11.good });

  d.shot(0, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('slice') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('algo') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('procfunc') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('params') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('scope') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('stdlib') - 0.05, { set: 'room', cast: { trace: { x: 205, y: 485, s: 0.95, mood: 'happy' } } });

  d.pop(cStrFns, at('strfns') + 0.06, end('strfns') + 0.2, 775, 380);
  d.pop(pfBox, at('procfunc') + 0.06, end('procfunc') + 0.2, 775, 390);
  d.pop(cParams, at('params') + 0.06, end('params') + 0.2, 785, 385);
  d.pop(scopeBox, at('scope') + 0.06, end('scope') + 0.2, 775, 390);
  d.pop(cStd, at('stdlib') + 0.06, end('stdlib') + 0.25, 770, 385);

  return t => {
    d.upd(t);
    if (t >= at('strfns') && t < at('slice')) {
      const p = clamp((t - at('strfns')) / Math.max(0.1, end('strfns') - at('strfns')));
      cStrFns.step(1 + p * 4);
    }
    const inStr = t >= at('slice') - 0.05 && t < at('procfunc') - 0.05;
    op(strBox, inStr ? 1 : 0);
    if (inStr) {
      tr(strBox, 775, 390);
      const isAlgo = t >= at('algo') - 0.05;
      op(compG, isAlgo ? 0 : 1);
      op(algoG, isAlgo ? 1 : 0);
      if (!isAlgo) {
        setText(sHead, 'DUAL-RULER STRING SLICER: Word = "COMPUTER"');
        setText(sSub, 'CIE SUBSTRING(S, start, length) is 1-indexed  ·  Python s[start:stop] is 0-indexed');
        const p = P(t, at('slice') + 0.15, 0.7, easeOut);
        cTiles.forEach(ct => {
          ct.box.setAttribute('fill', ct.hit && p > 0.4 ? 'rgba(34,197,94,0.22)' : '#0F172A');
          ct.box.setAttribute('stroke', ct.hit && p > 0.4 ? '#22C55E' : '#475569');
        });
        op(hlFrame, p);
        tr(hlFrame, lerp(-160, 0, p), 0);
      } else {
        setText(sHead, 'INDEX TRAP: "ALGORITHM" + USERNAME BUILDER');
        setText(sSub, 'SUBSTRING(Word, 3, 4) = "GORI"  vs  Python word[3:4] = "O"');
        op(userBar, P(t, mid('algo', 0.44), 0.35, linear));
      }
    }
    if (t >= at('procfunc') && t < at('params')) {
      procArr.set(P(t, at('procfunc') + 0.25, 0.45, linear));
      const p = clamp((t - mid('procfunc', 0.42)) / Math.max(0.2, end('procfunc') - mid('procfunc', 0.42)));
      const cyc = (p * 1.4) % 1;
      op(pkt, t >= mid('procfunc', 0.4) ? 1 : 0);
      tr(pkt, lerp(-50, 86, ease(cyc)), 102);
    }
    if (t >= at('scope') && t < at('stdlib')) {
      const k = 0.88 + 0.14 * wave(t, 1.8);
      op(bubGlow, S.reduce ? 0.4 : 0.35 + 0.3 * wave(t, 1.8));
      tr(bubGlow, 0, 0, S.reduce ? 1 : k);
    }
    if (t >= at('stdlib')) {
      const p = clamp((t - at('stdlib')) / Math.max(0.1, end('stdlib') - at('stdlib')));
      cStd.step(1 + p * 3);
    }
  };
});

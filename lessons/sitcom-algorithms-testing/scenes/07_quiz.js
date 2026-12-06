/* Scene 7: Quick-fire quiz + stinger (Priya's 100 vs 101 upper-boundary callback). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, panel);
  T(panel, 0, -130, 'UPPER BOUNDARY TEST · RE-TEST SCORE', { size: 24, weight: 800, anchor: 'middle', fill: '#A7F3D0', ls: 1.5 });
  const big = T(panel, 0, -24, 'SCORE:  100  →  101?', { size: 50, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const midLine = T(panel, 0, 52, '101 = REJECTED UPPER BOUNDARY!', { size: 32, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const sub = T(panel, 0, 122, '“Stick to 100 — the largest accepted extreme value!” — Trace', { size: 22, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const base = cs11QuizScene(S, {
    accent: CS11.good,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      cs11Pop(panel, t, at('sting1'), 760, 395);
      const gotcha = t >= at('sting2') - 0.05;
      const extTip = t >= mid('sting2', 0.45);
      setText(big, extTip ? '100 ✓   |   101 ✗' : 'SCORE:  100  →  101?');
      big.setAttribute('fill', extTip ? '#56D69B' : '#FFE45C');
      op(midLine, gotcha ? P(t, at('sting2'), 0.3, linear) : 0);
      op(sub, extTip ? P(t, mid('sting2', 0.45), 0.3, linear) : 0);
    },
  });
  return base;
});

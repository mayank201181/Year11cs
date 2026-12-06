/* Scene 7: Quick-fire quiz + stinger (Priya's canteen 'tea OR coffee' inclusive-OR callback). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.violet, 'stroke-width': 4 }, panel);
  T(panel, 0, -130, 'CANTEEN BOOLEAN ORDER', { size: 25, weight: 800, anchor: 'middle', fill: '#DDD6FE', ls: 2 });
  const big = T(panel, 0, -24, 'TEA  OR  COFFEE?', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const midLine = T(panel, 0, 52, '1 OR 1 = 1  →  BOTH CUPS!', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 122, '“Unless you meant TEA XOR COFFEE!” — Gate', { size: 23, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });

  const base = cs11QuizScene(S, {
    accent: CS11.violet,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      cs11Pop(panel, t, at('sting1'), 760, 395);
      const gotcha = t >= at('sting2') - 0.05;
      const xorTip = t >= mid('sting2', 0.58);
      setText(big, xorTip ? 'TEA  XOR  COFFEE!' : 'TEA  OR  COFFEE?');
      big.setAttribute('fill', xorTip ? '#38BDF8' : '#FFE45C');
      op(midLine, gotcha ? P(t, at('sting2'), 0.3, linear) : 0);
      op(sub, xorTip ? P(t, mid('sting2', 0.58), 0.3, linear) : 0);
    },
  });
  return base;
});

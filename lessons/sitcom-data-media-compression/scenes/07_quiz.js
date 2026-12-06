/* Scene 7: Quick-fire quiz + stinger (Mr Teo closes the 69 GiB case; Priya tries RLE on ABABABAB and doubles her homework!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'ROOM C3 AUDIT COMPLETE', { size: 26, weight: 800, anchor: 'middle', fill: CS11.gold, ls: 2 });
  const okRow = T(panel, 0, -56, '✓ 69 GiB Found  ·  ✓ .py Zipped  ·  ✓ ÷1024', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const alertBox = G(panel); tr(alertBox, 0, 56);
  E('rect', { x: -305, y: -64, width: 610, height: 138, rx: 16, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, alertBox);
  T(alertBox, 0, -24, 'RLE HOMEWORK ALERT', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5', ls: 1.5 });
  T(alertBox, 0, 18, 'ABABABAB (8 B) → 1A1B1A1B1A1B1A1B (16 B)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(alertBox, 0, 52, '"Wait — RLE just DOUBLED my homework!" — Priya', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const base = cs11QuizScene(S, {
    accent: CS11.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      cs11Pop(panel, t, at('sting1'), 760, 395);
      op(okRow, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(alertBox, P(t, mid('sting2', 0.25), 0.35, pop));
    },
  });
  return base;
});

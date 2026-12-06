/* Scene 7: Quick-fire quiz + Season Finale stinger (Priya finally breaks her = vs == curse!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.gold, 'stroke-width': 4 }, panel);
  const badge = chip(panel, 'SEASON FINALE · ROOM C3 MOCK AUDIT', { size: 22, fill: '#0E7490', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  tr(badge, 0, -132);
  const line1 = T(panel, 0, -56, 'if score == 100:   CLOSEFILE   ✓', { size: 30, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  const bigRes = T(panel, 0, 26, 'cursed == False  →  TRUE!', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 114, '“Room C3 is officially ready for Cambridge!” — Mr Teo', { size: 24, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = cs11QuizScene(S, {
    accent: CS11.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      cs11Pop(panel, t, at('sting1'), 760, 395);
      const passed = t >= at('sting2') - 0.05;
      setText(bigRes, passed ? 'cursed == False  →  TRUE!' : 'Checking for single "="...');
      bigRes.setAttribute('fill', passed ? '#56D69B' : '#FFE45C');
      op(line1, P(t, at('sting1') + 0.15, 0.35, linear));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});

/* Scene 7: Quick-fire quiz + stinger (Priya removes her wool ski gloves to unlock her capacitive
   touchscreen, closes 20 browser tabs to free 3 GiB RAM, and Mr Teo notes the gloves stopped her overclocking!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -178, width: 690, height: 356, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -120, 'ROOM C3 · CAPACITIVE SCREEN UNLOCKED', { size: 24, weight: 800, anchor: 'middle', fill: CS11.accent, ls: 1.5 });
  const ramStatus = T(panel, 0, -28, 'GLOVES OFF → TOUCH READY!', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ramDrop = T(panel, 0, 36, 'RAM: 10 GiB → 7 GiB / 8 GiB ✓', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const ocBtn = chip(panel, 'OVERCLOCK CPU — BLOCKED BY GLOVES!', { size: 20, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(ocBtn, 0, 118, 1, -2);

  const base = cs11QuizScene(S, {
    accent: CS11.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      cs11Pop(panel, t, at('sting1'), 760, 395);
      const closed = t >= at('sting2') - 0.05;
      setText(ramStatus, closed ? '−20 TABS · THRASHING STOPPED!' : 'GLOVES OFF → TOUCH READY!');
      ramStatus.setAttribute('fill', closed ? '#56D69B' : '#FFE45C');
      op(ramDrop, P(t, at('sting2'), 0.35, linear));
      op(ocBtn, P(t, mid('sting2', 0.42), 0.35, pop));
    },
  });
  return base;
});

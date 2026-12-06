/* Scene 7: Quick-fire quiz + stinger (Priya & Mr Teo plot an 8-bit hawker queue overflow exploit for chicken rice). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -112, 'HAWKER QUEUE · 8-BIT COUNTER', { size: 26, weight: 800, anchor: 'middle', fill: CS11.accent, ls: 2 });
  const counter = T(panel, 0, 12, '255  →  000!', { size: 68, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 108, '“Unsigned overflow exploit — chicken rice first!” — Mr Teo', { size: 24, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = cs11QuizScene(S, {
    accent: CS11.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      cs11Pop(panel, t, at('sting1'), 760, 395);
      const rolled = t >= mid('sting1', 0.45);
      setText(counter, rolled ? '255  →  000!' : 'TICKET 255...');
      counter.setAttribute('fill', rolled ? '#56D69B' : '#FFE45C');
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});

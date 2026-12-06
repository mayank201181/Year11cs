/* Scene 7: Quick-fire quiz + stinger (Priya blames Room C3's empty printer on a DDoS attack;
   Mr Teo diagnoses a high-priority hardware interrupt — and reminds her Prettyprint still won't print paper!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -350, y: -175, width: 700, height: 350, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -112, 'ROOM C3 PRINTER · SYSTEM STATUS', { size: 25, weight: 800, anchor: 'middle', fill: CS11.accent, ls: 2 });
  const statusTxt = T(panel, 0, 8, 'DDOS ATTACK?!', { size: 54, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const sub = T(panel, 0, 86, '“Hardware interrupt: higher priority than your excuses.\nAnd Prettyprint still will not print on paper!”', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 28 });

  const base = cs11QuizScene(S, {
    accent: CS11.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      cs11Pop(panel, t, at('sting1'), 760, 395);
      const fixed = t >= at('sting2') - 0.02;
      setText(statusTxt, fixed ? 'HARDWARE INTERRUPT!' : 'OUT OF PAPER · DDOS?!');
      statusTxt.setAttribute('fill', fixed ? '#56D69B' : '#FF6B6B');
      op(sub, P(t, mid('sting2', 0.2), 0.35, linear));
    },
  });
  return base;
});

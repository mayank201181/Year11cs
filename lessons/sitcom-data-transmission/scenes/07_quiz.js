/* Scene 7: Quick-fire quiz + stinger (Priya's canteen order arrives as CHICKEN PLEASE RICE
   until Mr Teo reorders it by header sequence numbers 1, 2, 3). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -350, y: -180, width: 700, height: 360, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'CANTEEN PACKET REASSEMBLY BUFFER', { size: 25, weight: 800, anchor: 'middle', fill: CS11.accent, ls: 1.5 });

  // 3 lunch packet chips that reorder from #1 #3 #2 -> #1 #2 #3
  const makeFood = (tag, word, col) => {
    const fg = G(panel);
    E('rect', { x: -96, y: -42, width: 192, height: 84, rx: 14, fill: '#0F172A', stroke: col, 'stroke-width': 3 }, fg);
    T(fg, 0, -12, tag, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(fg, 0, 24, word, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return fg;
  };
  const f1 = makeFood('PKT #1', 'CHICKEN', '#22D3EE');
  const f2 = makeFood('PKT #2', 'RICE', '#56D69B');
  const f3 = makeFood('PKT #3', 'PLEASE', '#F5B731');

  const banner = T(panel, 0, 74, 'CHICKEN PLEASE RICE?!', { size: 34, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const sub = T(panel, 0, 126, '“Sort by Header sequence # 1, 2, 3 — and unplug that parallel cable!”', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = cs11QuizScene(S, {
    accent: CS11.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      cs11Pop(panel, t, at('sting1'), 760, 395);
      const pSort = P(t, mid('sting2', 0.15), 0.75, ease);
      tr(f1, -214, -36);
      tr(f3, lerp(0, 214, pSort), -36);
      tr(f2, lerp(214, 0, pSort), -36);
      const sorted = pSort > 0.65;
      setText(banner, sorted ? 'CHICKEN RICE PLEASE ✓' : 'CHICKEN PLEASE RICE?!');
      banner.setAttribute('fill', sorted ? '#56D69B' : '#FF6B6B');
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});

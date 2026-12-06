/* Scene 0: Cold open (no card). Room C3: Priya's COMPUTING arrives scrambled as COMINGPUT
   and her 10 m parallel cable skews a byte; Mr Teo roasts her mock -> cast intros -> Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, {
      size: o.size || 27, fill: o.fill || 'rgba(11,16,32,0.92)',
      stroke: o.stroke || CS11.accent, sw: 3, color: o.color || '#FFFFFF',
    });
  };

  d.add('room', cs11Room(d.bg));
  d.add('title', cs11Title(d.bg, 'Episode 3: The COMINGPUT Incident'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('priya'); d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace');

  const cLoc = pill('Room C3 · Singapore · CIE 0478 Paper 1', { stroke: CS11.gold });

  // Bespoke prop: Lab Network Monitor showing COMPUTING -> COMINGPUT!
  const mon = G(d.fg);
  E('rect', { x: -335, y: -165, width: 670, height: 330, rx: 22, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, mon);
  E('rect', { x: -311, y: -142, width: 622, height: 42, rx: 10, fill: 'rgba(34,211,238,0.16)' }, mon);
  T(mon, 0, -114, 'ROOM C3 LAB MONITOR · INCOMING PACKETS', { size: 22, weight: 800, anchor: 'middle', fill: CS11.accent });

  // Three packet badges arriving out of order: #1 COM, #3 ING, #2 PUT
  const pkts = [
    { x: -198, tag: 'PKT #1', txt: 'COM', col: '#22D3EE' },
    { x: 0, tag: 'PKT #3', txt: 'ING', col: '#A78BFA' },
    { x: 198, tag: 'PKT #2', txt: 'PUT', col: '#F5B731' },
  ].map(p => {
    const pg = G(mon); tr(pg, p.x, -44);
    E('rect', { x: -84, y: -38, width: 168, height: 76, rx: 12, fill: '#0F172A', stroke: p.col, 'stroke-width': 3 }, pg);
    T(pg, 0, -10, p.tag, { size: 17, weight: 800, anchor: 'middle', fill: p.col });
    T(pg, 0, 24, p.txt, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return pg;
  });

  E('rect', { x: -295, y: 12, width: 590, height: 84, rx: 14, fill: '#050914', stroke: '#334155', 'stroke-width': 3 }, mon);
  const monWord = T(mon, 0, 68, 'COMPUTING', { size: 54, weight: 800, anchor: 'middle', fill: '#56D69B', ls: 3 });
  const monSub = T(mon, 0, 132, 'Out-of-order packets + 10 m parallel cable skew!', { size: 22, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const stmp = cs11Stamp(d.fg, 'SKEWED & SCRAMBLED!', '#EF4444');
  const cMock = cs11Card(d.fg, '**Priya\'s Paper 1 Mock Slips:**\n• "CRC lives in the packet header" — **FALSE!**\n• "USB uses parallel transmission" — **FALSE!**\n• "One parity bit catches all flips" — **FALSE!**', { w: 610, size: 26, stroke: CS11.bad, tab: 'MOCK FEEDBACK', tabCol: '#B91C1C', boldFill: '#FCA5A5' });
  const cRoad = cs11Card(d.fg, '**CIE 0478 — Data Transmission Roadmap:**\nPackets & Switching · Serial vs Parallel & Duplex · USB · Parity Blocks, Checksums & Echo · ISBN-13 & ARQ', { w: 690, size: 28, stroke: CS11.gold, tab: 'EPISODE 3 PLAN', tabCol: '#0E7490', boldFill: '#FFE45C' });
  const cBit = cs11Card(d.fg, '**BIT — Binary LED Cube:**\nRides inside **packet payloads**, marches single-file down **serial wires**, and flips **parity bits**!', { w: 680, size: 29, stroke: CS11.accent, boldFill: '#22D3EE' });
  const cGate = cs11Card(d.fg, '**GATE — Logic-Circuit Shield:**\nDirects **routers**, **Simplex / Duplex lanes**, and **USB voltage handshakes**!', { w: 680, size: 29, stroke: CS11.violet, boldFill: '#C4B5FD' });
  const cTrace = cs11Card(d.fg, '**TRACE — Trace-Table Orb:**\nAudits **2D parity crosshairs**, **ISBN-13 sums**, and **ARQ timeouts** before Cambridge does!', { w: 680, size: 29, stroke: CS11.good, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('priya1') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('teo1') - 0.05, { set: 'room', cast: { mr_teo: { x: 200, y: 495, s: 0.93, mood: 'deadpan' }, priya: { x: 1025, y: 505, s: 0.86, mood: 'shock' } } })
    .shot(at('priya2') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('bit1') - 0.05, { conf: 'bit', cast: { bit: { x: 255, y: 440, s: 1.04, mood: 'happy' } } })
    .shot(at('gate1') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 440, s: 1.02, mood: 'smug' } } })
    .shot(at('trace1') - 0.05, { conf: 'trace', cast: { trace: { x: 255, y: 440, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      priya: { x: 200, y: 635, s: 0.43, mood: 'happy' },
      mr_teo: { x: 400, y: 635, s: 0.43, mood: 'deadpan' },
      bit: { x: 600, y: 635, s: 0.44, mood: 'happy' },
      gate: { x: 800, y: 635, s: 0.42, mood: 'smug' },
      trace: { x: 1000, y: 635, s: 0.42, mood: 'happy' },
    } });

  d.lower('priya', at('priya1') + 0.1, 2.8);
  d.lower('mr_teo', at('teo1') + 0.1, 2.8);
  d.lower('bit', at('bit1') + 0.1, 2.8);
  d.lower('gate', at('gate1') + 0.1, 2.8);
  d.lower('trace', at('trace1') + 0.1, 2.8);
  d.shake(at('teo1') + 0.1, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(mon, at('priya1') + 0.08, end('priya1') + 0.2, 775, 365);
  d.pop(stmp, at('teo1') + 0.1, mid('teo1', 0.36), 605, 240);
  d.pop(cMock, mid('teo1', 0.36), end('teo1') + 0.2, 605, 375);
  d.pop(cRoad, at('priya2') + 0.08, end('priya2') + 0.2, 785, 375);
  d.pop(cBit, at('bit1') + 0.08, end('bit1') + 0.2, 785, 375);
  d.pop(cGate, at('gate1') + 0.08, end('gate1') + 0.2, 785, 375);
  d.pop(cTrace, at('trace1') + 0.08, end('trace1') + 0.25, 785, 375);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('priya1') && t < at('teo1')) {
      const p = clamp((t - at('priya1')) / Math.max(0.1, end('priya1') - at('priya1')));
      pkts.forEach((pg, i) => op(pg, P(t, at('priya1') + 0.25 + i * 0.45, 0.3, linear)));
      const scrambled = p >= 0.42;
      setText(monWord, scrambled ? 'COMINGPUT!' : 'SENT: COMPUTING');
      monWord.setAttribute('fill', scrambled ? '#FF6B6B' : '#56D69B');
      op(monSub, scrambled ? 1 : 0);
    }
    if (t >= at('teo1') && t < mid('teo1', 0.4)) stmp.set(P(t, at('teo1') + 0.1, 0.35, linear));
  };
});

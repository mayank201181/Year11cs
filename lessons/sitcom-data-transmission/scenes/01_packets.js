/* Scene 1: Data packets & packet switching.
   Showpieces: (1) Animated Packet Anatomy Bar (Header | Payload ~64 KiB | Trailer + CRC) with H-P-T hook;
   (2) Animated Multi-Route Router Mesh sending P1 (COM), P2 (PUT), P3 (ING) around congestion and reordering into COMPUTING. */
scene('packets', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('bit'); d.who('gate'); d.who('trace'); d.who('priya');

  const cSplit = cs11Card(d.fg, '**WHY SLICE FILES INTO DATA PACKETS?**\n• Reserving one continuous wire blocks other users.\n• One broken cable restarts a whole transfer from **0%**.\n• Solution: split data into **~64 KiB numbered packets**!', { w: 700, size: 28, stroke: CS11.accent, tab: 'DATA PACKETS', tabCol: '#0E7490', boldFill: '#FFE45C' });

  const cCount = cs11Steps(d.fg, 'WORKED EXAMPLE: 2 MiB FILE ÷ 64 KiB PACKETS', [
    ['1. CONVERT', '1 MiB = **1024 KiB** → 2 × 1024 = **2048 KiB**'],
    ['2. DIVIDE', '2048 ÷ 64 = 1024 ÷ 32 = 512 ÷ 16 = **32 packets**'],
    ['3. SHORTCUT', '1024 ÷ 64 = **16 packets / MiB** → 3 MiB = **48**!'],
  ], { w: 725, stroke: CS11.gold });

  const cPros = cs11Compare(d.fg,
    { title: '✓ PACKET SWITCHING PROS', body: '• No dedicated single line tied up\n• Auto-detours around **failed / busy** cables\n• High shared **network bandwidth**', col: CS11.good },
    { title: '✗ DRAWBACKS', body: '• Packets can be **lost** and re-sent\n• Reordering adds **latency & jitter**\n• Tricky for live voice/video without buffering', col: CS11.bad },
    { w: 720 }
  );

  // SHOWPIECE 1A: Animated Packet Anatomy Bar (Header | Payload | Trailer)
  const pktBar = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, pktBar);
  T(pktBar, 0, -174, 'DATA PACKET ANATOMY  ·  HOOK: H-P-T', { size: 25, weight: 800, anchor: 'middle', fill: CS11.gold });
  const pkSub = T(pktBar, 0, -140, 'Head (Header) · Pack (Payload) · Tail (Trailer)', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const makeSec = (cx, w, col, title, lines) => {
    const sg = G(pktBar); tr(sg, cx, -24);
    const box = E('rect', { x: -w / 2, y: -88, width: w, height: 176, rx: 14, fill: '#0F172A', stroke: col, 'stroke-width': 3.5 }, sg);
    const hdr = E('rect', { x: -w / 2, y: -88, width: w, height: 38, rx: 12, fill: col, opacity: 0.24 }, sg);
    T(sg, 0, -61, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    lines.forEach((ln, k) => T(sg, 0, -18 + k * 28, ln, { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return { sg, box, hdr, col };
  };
  const secH = makeSec(-234, 224, '#22D3EE', 'HEADER', ['Sender IP address', 'Destination IP', 'Packet # & Total', 'Hop Count (TTL)']);
  const secP = makeSec(4, 224, '#56D69B', 'PAYLOAD', ['Actual user data', 'Typically ~64 KiB', '01001000 01101001', 'File / email slice']);
  const secT = makeSec(238, 214, '#F5B731', 'TRAILER', ['End-of-packet', 'marker', 'CRC error-check', '(NOT in Header!)']);

  const pkFootBg = E('rect', { x: -346, y: 88, width: 692, height: 108, rx: 16, fill: '#070D1C', stroke: CS11.accent, 'stroke-width': 2.5 }, pktBar);
  const pkFoot1 = T(pktBar, 0, 130, '', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pkFoot2 = T(pktBar, 0, 168, '', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // SHOWPIECE 1B: Animated Multi-Route Router Mesh
  const mesh = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, mesh);
  const mHead = T(mesh, 0, -176, 'PACKET SWITCHING ACROSS INDEPENDENT ROUTERS', { size: 24, weight: 800, anchor: 'middle', fill: CS11.accent });
  const mSub = T(mesh, 0, -142, '', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Topology arena (-345..+345, y=-118..+105)
  E('rect', { x: -346, y: -120, width: 692, height: 224, rx: 16, fill: '#070D1C', stroke: '#334155', 'stroke-width': 2 }, mesh);

  // Links: upper fast path (Sender -> R1 -> R2 -> Receiver), lower detour (Sender -> R3 -> R4 -> Receiver)
  const ptsU = [[-265, -8], [-125, -52], [75, -52], [220, -8]];
  const ptsL = [[-265, 10], [-78, 68], [116, 58], [220, 10]];
  for (let i = 0; i < 3; i++) {
    E('line', { x1: ptsU[i][0], y1: ptsU[i][1], x2: ptsU[i + 1][0], y2: ptsU[i + 1][1], stroke: '#22D3EE', 'stroke-width': 4, opacity: 0.7 }, mesh);
    E('line', { x1: ptsL[i][0], y1: ptsL[i][1], x2: ptsL[i + 1][0], y2: ptsL[i + 1][1], stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '9 6', opacity: 0.75 }, mesh);
  }
  E('line', { x1: 220, y1: -8, x2: 260, y2: -8, stroke: '#22D3EE', 'stroke-width': 4, opacity: 0.7 }, mesh);
  E('line', { x1: 220, y1: 10, x2: 260, y2: 10, stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '9 6', opacity: 0.75 }, mesh);

  // Sender & Receiver nodes
  const drawEnd = (cx, lbl, sub, col) => {
    const ng = G(mesh); tr(ng, cx, 0);
    E('rect', { x: -58, y: -42, width: 116, height: 84, rx: 12, fill: '#0F172A', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -6, lbl, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 22, sub, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return ng;
  };
  drawEnd(-284, 'SENDER', 'P1 P2 P3', '#22D3EE');
  drawEnd(282, 'RECEIVER', 'Reorders', '#56D69B');

  // Routers R1..R4
  [['R1', -125, -52, '#22D3EE'], ['R2', 75, -52, '#22D3EE'], ['R3', -78, 68, '#F5B731'], ['R4', 116, 58, '#F5B731']].forEach(([lbl, cx, cy, col]) => {
    const rg = G(mesh); tr(rg, cx, cy);
    E('circle', { r: 24, fill: '#0F172A', stroke: col, 'stroke-width': 3.5 }, rg);
    T(rg, 0, 7, lbl, { size: 19, weight: 800, anchor: 'middle', fill: col });
  });
  const busyTag = chip(mesh, 'BUSY!', { size: 15, fill: '#991B1B', stroke: '#FCA5A5', sw: 2, color: '#FFFFFF' });
  tr(busyTag, -78, 28);

  // Moving packet tokens
  const makeTok = (lbl, col) => {
    const tg = G(mesh);
    E('rect', { x: -44, y: -17, width: 88, height: 34, rx: 9, fill: col, stroke: '#0B1020', 'stroke-width': 2.5 }, tg);
    T(tg, 0, 6, lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#0B1020' });
    return tg;
  };
  const tok1 = makeTok('#1 COM', '#22D3EE');
  const tok2 = makeTok('#2 PUT', '#F5B731');
  const tok3 = makeTok('#3 ING', '#C4B5FD');

  const hopPill = chip(mesh, 'HOP COUNTER (TTL): 3', { size: 16, w: 265, fill: '#1E293B', stroke: CS11.gold, sw: 2.5, color: '#FFE45C' });
  tr(hopPill, 0, -102);

  const mFootBg = E('rect', { x: -346, y: 118, width: 692, height: 86, rx: 14, fill: '#070D1C', stroke: CS11.accent, 'stroke-width': 2.5 }, mesh);
  const mFoot1 = T(mesh, 0, 154, '', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mFoot2 = T(mesh, 0, 188, '', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const pathPos = (pts, frac) => {
    const f = clamp(frac) * 3;
    const idx = Math.min(2, Math.floor(f));
    const local = f - idx;
    return [lerp(pts[idx][0], pts[idx + 1][0], local), lerp(pts[idx][1], pts[idx + 1][1], local)];
  };

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('header') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('payload') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('count') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('switch1') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('switch2') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'shock' } } })
    .shot(at('reasm') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pros') - 0.05, { conf: 'mr_teo', cast: { mr_teo: { x: 255, y: 450, s: 1.04, mood: 'neutral' } } });

  d.pop(cSplit, at('split') + 0.08, end('split') + 0.2, 775, 375);
  d.pop(cCount, at('count') + 0.08, end('count') + 0.2, 775, 380);
  d.pop(cPros, at('pros') + 0.08, end('pros') + 0.25, 785, 375);

  return t => {
    d.upd(t);
    const inBar = t >= at('header') - 0.05 && t < at('count') - 0.05;
    op(pktBar, inBar ? 1 : 0);
    if (inBar) {
      tr(pktBar, 775, 385);
      const isHdr = t < at('payload');
      secH.box.setAttribute('fill', isHdr ? 'rgba(34,211,238,0.2)' : '#0F172A');
      secP.box.setAttribute('fill', !isHdr ? 'rgba(86,214,155,0.18)' : '#0F172A');
      secT.box.setAttribute('fill', !isHdr ? 'rgba(245,183,49,0.2)' : '#0F172A');
      if (isHdr) {
        setText(pkSub, 'HEADER: Routing addresses, ordering numbers & hop limit');
        pkFootBg.setAttribute('stroke', '#22D3EE');
        setText(pkFoot1, 'HEADER = Sender IP · Dest IP · Packet # · Total · Hop (TTL)');
        setText(pkFoot2, 'Lets routers steer each packet & receiver reassemble in order!');
      } else {
        setText(pkSub, 'PAYLOAD (~64 KiB data)  +  TRAILER (End Marker & CRC Check)');
        pkFootBg.setAttribute('stroke', '#F5B731');
        setText(pkFoot1, 'TRAILER = End-of-Packet Marker + CRC Error-Checking Value');
        setText(pkFoot2, 'Exam Trap: NEVER place CRC inside the Packet Header!');
      }
    }

    const inMesh = t >= at('switch1') - 0.05 && t < at('pros') - 0.05;
    op(mesh, inMesh ? 1 : 0);
    if (inMesh) {
      tr(mesh, 775, 385);
      const dur12 = Math.max(0.1, end('switch2') - at('switch1'));
      const pAll = clamp((t - at('switch1')) / dur12);
      const p1 = clamp(pAll * 1.45);
      const p3 = clamp((pAll - 0.16) * 1.45);
      const p2 = clamp((pAll - 0.08) * 0.98);
      const [x1, y1] = pathPos(ptsU, p1);
      const [x3, y3] = pathPos(ptsU, p3);
      const [x2, y2] = pathPos(ptsL, p2);
      if (t >= at('reasm')) {
        const ps = P(t, at('reasm') + 0.1, 0.85, ease);
        tr(tok1, lerp(x1, -110, ps), lerp(y1 - 14, 0, ps));
        tr(tok2, lerp(x2, 0, ps), lerp(y2, 0, ps));
        tr(tok3, lerp(x3, 110, ps), lerp(y3 + 18, 0, ps));
      } else {
        tr(tok1, x1, y1 - 16);
        tr(tok3, x3, y3 + 18);
        tr(tok2, x2, y2);
      }

      if (t < at('switch2')) {
        setText(mHead, 'PACKET SWITCHING: INDEPENDENT ROUTER HOPS');
        setText(mSub, 'Routers read Destination IP in each Header → choose fastest path');
        setText(hopPill.label, 'HOP COUNTER (TTL): 3 → 2');
        mFootBg.setAttribute('stroke', CS11.accent);
        setText(mFoot1, 'P1 (COM) & P3 (ING) take fast R1→R2 · P2 (PUT) detours R3→R4');
        setText(mFoot2, 'Packets from one file travel completely independent routes!');
      } else if (t < at('reasm')) {
        setText(mHead, 'HOP COUNTER (TTL) & OUT-OF-ORDER ARRIVAL');
        setText(mSub, 'Hop count hits 0 → lost zombie packet discarded cleanly');
        setText(hopPill.label, 'HOP COUNTER (TTL): 2 → 1 → 0');
        mFootBg.setAttribute('stroke', '#F5B731');
        setText(mFoot1, 'Arrival Order:  #1 COM  →  #3 ING  →  #2 PUT  (COMINGPUT?!)');
        setText(mFoot2, 'Different path congestion makes packets arrive out of order!');
      } else {
        setText(mHead, 'CRC TRAILER CHECK & SEQUENCE-NUMBER REASSEMBLY');
        setText(mSub, 'Receiver verifies CRC, buffers all 3, and sorts by Header Packet #');
        setText(hopPill.label, 'REORDERED: #1 → #2 → #3 ✓');
        mFootBg.setAttribute('stroke', '#56D69B');
        setText(mFoot1, 'COM (#1)  +  PUT (#2)  +  ING (#3)  =  COMPUTING ✓');
        setText(mFoot2, 'Every trailer CRC passed and Header sequence numbers restored order!');
        mFoot1.setAttribute('fill', '#56D69B');
      }
      if (t < at('reasm')) mFoot1.setAttribute('fill', '#FFE45C');
    }
  };
});

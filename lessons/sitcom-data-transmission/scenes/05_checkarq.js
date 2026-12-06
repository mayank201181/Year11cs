/* Scene 5: Check digits (ISBN-13) & Automatic Repeat Query (ARQ).
   Showpieces: (1) Animated ISBN-13 Weighted Calculator Board (978052168046 -> check digit 2);
   (2) Hero ARQ Sender <-> Receiver Ping-Timeout-ACK Loop with live circular Timeout Ring. */
scene('checkarq', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('priya'); d.who('bit'); d.who('trace'); d.who('gate');

  const cDiff = cs11Compare(d.fg,
    { title: 'NETWORK TRANSMISSION', body: '**Parity, Checksums, Echo Check**\nDetect bit flips caused by **electrical noise** across wires and networks.', col: CS11.accent },
    { title: 'HUMAN DATA-ENTRY', body: '**Check Digits (ISBN-13, Barcodes, VINs)**\nValidation digit appended before entry to catch **typing & scanning errors**!', col: CS11.gold },
    { w: 730 }
  );

  const cFour = cs11Steps(d.fg, '4 DATA-ENTRY ERRORS CAUGHT BY CHECK DIGITS', [
    ['1. WRONG', 'Incorrect digit: typing **5327** instead of **5827**'],
    ['2. SWAP', 'Adjacent transposition: **5872** instead of **5827**'],
    ['3. LENGTH', '**Omitted** (**582**) or **extra** (**58827**) digits'],
    ['4. PHONETIC', 'Dictation slip: **13** ("thirteen") vs **30** ("thirty")'],
  ], { w: 740, stroke: CS11.gold });

  const cWeights = cs11Compare(d.fg,
    { title: '✗ PLAIN SUM (NO WEIGHTS)', body: '**8 + 0 = 8**  and  **0 + 8 = 8**\nExact same sum — adjacent swaps slip straight through!', col: CS11.bad },
    { title: '✓ ISBN-13 WEIGHTS (×1, ×3)', body: 'Odd pos **×1**, Even pos **×3**:\n**8×1 + 0×3 = 8**  vs  **0×1 + 8×3 = 24**\nWeighted total changes → **swap caught!**', col: CS11.good },
    { w: 730 }
  );

  const cArqDef = cs11Card(d.fg, '**AUTOMATIC REPEAT QUERY (ARQ):**\n• NOT a bit sum like parity — an **error-control protocol**!\n• Combines **CRC / checksum** with:\n  1. **Positive & Negative Acknowledgements (ACK / NAK)**\n  2. **Timeout** timer triggering **automatic retransmission**!', { w: 715, size: 26, stroke: CS11.accent, tab: 'ERROR-CONTROL PROTOCOL', tabCol: '#0E7490', boldFill: '#FFE45C' });

  // SHOWPIECE 5A: Animated ISBN-13 Weighted Calculator Board (9 7 8 0 5 2 1 6 8 0 4 6 -> 2)
  const isbnBox = G(d.fg);
  E('rect', { x: -380, y: -222, width: 760, height: 444, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, isbnBox);
  const iHead = T(isbnBox, 0, -176, 'ISBN-13 CHECK DIGIT: 9 7 8 0 5 2 1 6 8 0 4 6', { size: 24, weight: 800, anchor: 'middle', fill: CS11.gold });
  const iSub = T(isbnBox, 0, -142, 'Odd positions ×1 (cyan)  ·  Even positions ×3 (amber)', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const DIGS = [9, 7, 8, 0, 5, 2, 1, 6, 8, 0, 4, 6];
  const dCells = DIGS.map((dig, i) => {
    const cx = -326 + i * 54;
    const isOdd = (i % 2) === 0; // 1-indexed odd positions: i=0,2,4,6,8,10
    const col = isOdd ? '#22D3EE' : '#F5B731';
    const cg = G(isbnBox); tr(cg, cx, -44);
    T(cg, 0, -48, String(i + 1), { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    const box = E('rect', { x: -23, y: -36, width: 46, height: 64, rx: 10, fill: '#0F172A', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, 12, String(dig), { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 52, isOdd ? '×1' : '×3', { size: 16, weight: 800, anchor: 'middle', fill: col });
    return { box, isOdd, col };
  });
  // 13th Check Digit Box
  const chkG = G(isbnBox); tr(chkG, 326, -44);
  T(chkG, 0, -48, '13', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const chkBox = E('rect', { x: -26, y: -36, width: 52, height: 64, rx: 10, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 3.5 }, chkG);
  const chkTxt = T(chkG, 0, 12, '?', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chkG, 0, 52, 'CHK', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Live Working Board
  E('rect', { x: -350, y: 34, width: 700, height: 168, rx: 16, fill: '#070D1C', stroke: '#334155', 'stroke-width': 2.5 }, isbnBox);
  const iLine1 = T(isbnBox, 0, 76, '', { size: 22, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  const iLine2 = T(isbnBox, 0, 118, '', { size: 22, weight: 800, anchor: 'middle', fill: '#F5B731' });
  const iLine3 = T(isbnBox, 0, 158, '', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const iLine4 = T(isbnBox, 0, 190, '', { size: 16.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // SHOWPIECE 5B: Hero ARQ Sender <-> Receiver Ping-Timeout-ACK Loop
  const arqBox = G(d.fg);
  E('rect', { x: -378, y: -225, width: 756, height: 450, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, arqBox);
  const aHead = T(arqBox, 0, -182, 'ARQ: ACKNOWLEDGEMENTS & TIMEOUT LOOP', { size: 24, weight: 800, anchor: 'middle', fill: CS11.gold });

  // SENDER & RECEIVER headers & vertical lifelines
  E('rect', { x: -288, y: -156, width: 136, height: 40, rx: 10, fill: 'rgba(34,211,238,0.18)', stroke: '#22D3EE', 'stroke-width': 3 }, arqBox);
  T(arqBox, -220, -130, 'SENDER', { size: 20, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  E('rect', { x: 152, y: -156, width: 136, height: 40, rx: 10, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, arqBox);
  T(arqBox, 220, -130, 'RECEIVER', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -220, y1: -116, x2: -220, y2: 146, stroke: '#64748B', 'stroke-width': 3 }, arqBox);
  E('line', { x1: 220, y1: -116, x2: 220, y2: 146, stroke: '#64748B', 'stroke-width': 3 }, arqBox);

  // Live Timeout Ring beside Sender
  const tmRing = ring(arqBox, 30, '#F5B731');
  tr(tmRing, -312, -32);
  const tmLbl = T(arqBox, -312, 22, 'TIMER', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4 ARQ Sequence Rows
  const arq1G = G(arqBox);
  const arr1 = arrow(arq1G, -214, -90, 212, -68, { color: '#EF4444', width: 4 });
  T(arq1G, 0, -96, '1. Send Packet 1 + Start Timer (Corrupted / Lost!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const zap = bolt(arq1G, 0.34, '#FF6B6B'); tr(zap, 12, -79, 0.34);

  const arq2G = G(arqBox);
  const arr2 = arrow(arq2G, 212, -32, -214, -10, { color: '#F5B731', width: 4 });
  T(arq2G, 0, -38, '2. Negative ACK (NAK) — OR Timeout Expires!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const arq3G = G(arqBox);
  const arr3 = arrow(arq3G, -214, 34, 212, 56, { color: '#22D3EE', width: 4 });
  T(arq3G, 0, 28, '3. Sender Automatically Retransmits + Resets Timer', { size: 17.5, weight: 800, anchor: 'middle', fill: '#22D3EE' });

  const arq4G = G(arqBox);
  const arr4 = arrow(arq4G, 212, 92, -214, 114, { color: '#56D69B', width: 4.5 });
  T(arq4G, 0, 86, '4. CRC Clean ✓  →  Positive ACK Returned!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom hook banner
  E('rect', { x: -348, y: 156, width: 696, height: 50, rx: 12, fill: '#070D1C', stroke: CS11.gold, 'stroke-width': 2.5 }, arqBox);
  const aFoot = T(arqBox, 0, 188, 'HOOK A-T-R-L:  ACK/NAK · Timeout · Retransmit · Retry Limit', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fourerr') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('weights') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('isbn1') - 0.05, { set: 'stage', cast: { trace: { x: 190, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('isbn2') - 0.05, { set: 'stage', cast: { trace: { x: 190, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('arqdef') - 0.05, { set: 'room', cast: { gate: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('arq1') - 0.05, { set: 'stage', cast: { gate: { x: 190, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('arq2') - 0.05, { set: 'stage', cast: { bit: { x: 190, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(cDiff, at('cdiff') + 0.08, end('cdiff') + 0.2, 778, 375);
  d.pop(cFour, at('fourerr') + 0.08, end('fourerr') + 0.2, 778, 380);
  d.pop(cWeights, at('weights') + 0.08, end('weights') + 0.2, 778, 375);
  d.pop(cArqDef, at('arqdef') + 0.08, end('arqdef') + 0.2, 775, 375);

  return t => {
    d.upd(t);
    const inIsbn = t >= at('isbn1') - 0.05 && t < at('arqdef') - 0.05;
    op(isbnBox, inIsbn ? 1 : 0);
    if (inIsbn) {
      tr(isbnBox, 775, 385);
      const in2 = t >= at('isbn2');
      const p1 = clamp((t - at('isbn1')) / Math.max(0.1, end('isbn1') - at('isbn1')));
      const hiEven = in2 || p1 > 0.5;
      dCells.forEach(c => {
        const bright = in2 || (c.isOdd ? !hiEven : hiEven);
        c.box.setAttribute('fill', bright ? (c.isOdd ? 'rgba(34,211,238,0.22)' : 'rgba(245,183,49,0.22)') : '#0F172A');
      });
      setText(chkTxt, in2 ? '2' : '?');
      chkBox.setAttribute('fill', in2 ? 'rgba(34,197,94,0.34)' : 'rgba(34,197,94,0.12)');
      if (!in2) {
        setText(iHead, 'ISBN-13 STEP 1 & 2: WEIGHTED ODD & EVEN SUMS');
        setText(iLine1, 'ODD pos (×1):  9 + 8 + 5 + 1 + 8 + 4  =  35');
        setText(iLine2, hiEven ? 'EVEN pos (×3):  (7 + 0 + 2 + 6 + 0 + 6) × 3  =  21 × 3  =  63' : 'Counting odd positions first (positions 1, 3, 5, 7, 9, 11)...');
        setText(iLine3, '');
        setText(iLine4, 'Next: add both totals and take MOD 10...');
      } else {
        setText(iHead, 'ISBN-13 COMPLETE: 978-0-521-68046-2 ✓');
        setText(iLine1, 'Total = 35 + 63 = 98   ·   Remainder: 98 MOD 10 = 8');
        setText(iLine2, 'Check Digit = 10 − 8 = 2   →   978-0-521-68046-2 ✓');
        setText(iLine3, 'TRAP: If Remainder = 0, Check Digit is 0 (NEVER 10!)');
        setText(iLine4, 'Modulo-11: weights 2, 3, 4 right-to-left · X for 10, 0 for 11');
      }
    }

    const inArq = t >= at('arq1') - 0.05;
    op(arqBox, inArq ? 1 : 0);
    if (inArq) {
      tr(arqBox, 775, 385);
      const p1 = P(t, at('arq1') + 0.1, 1.4, ease);
      const p2 = P(t, mid('arq1', 0.45), 1.4, ease);
      const p3 = P(t, at('arq2') + 0.1, 1.4, ease);
      const p4 = P(t, mid('arq2', 0.42), 1.4, ease);
      op(arq1G, p1 > 0.01 ? 1 : 0); arr1.set(p1);
      op(arq2G, p2 > 0.01 ? 1 : 0); arr2.set(p2);
      op(arq3G, p3 > 0.01 ? 1 : 0); arr3.set(p3);
      op(arq4G, p4 > 0.01 ? 1 : 0); arr4.set(p4);
      if (t < at('arq2')) {
        const tp = clamp((t - at('arq1')) / Math.max(0.1, end('arq1') - at('arq1')));
        tmRing.set(tp);
        setText(tmLbl, tp > 0.72 ? 'TIMEOUT!' : 'TIMER');
        tmLbl.setAttribute('fill', tp > 0.72 ? '#FF6B6B' : '#FFE45C');
        setText(aHead, 'ARQ STEP 1 & 2: ERROR / TIMEOUT TRIGGERS RESEND');
      } else {
        const tp = clamp((t - at('arq2')) / Math.max(0.1, end('arq2') - at('arq2')));
        tmRing.set(tp * 0.45);
        setText(tmLbl, p4 > 0.7 ? 'ACK ✓' : 'RESET');
        tmLbl.setAttribute('fill', p4 > 0.7 ? '#56D69B' : '#22D3EE');
        setText(aHead, 'ARQ STEP 3 & 4: AUTO-RETRANSMIT → POSITIVE ACK ✓');
      }
    }
  };
});

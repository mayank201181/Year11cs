/* Scene 5: Single-table databases & SQL.
   Showpiece: Live SQL Query Filter Engine on Table ClubMembers (M01 Tara, M02 Zain, M03 Chloe),
   highlighting Primary Key, Fields vs Records, strict 4-clause order (Some Frogs Wear Overcoats),
   live row filtering + ORDER BY DESC sorting (Zain 35, Tara 20), and COUNT = 2 vs SUM = 40! */
scene('sql', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('priya'); d.who('gate'); d.who('trace'); d.who('bit');

  // SHOWPIECE: Live SQL Query Filter Engine
  const sqlBox = G(d.fg);
  E('rect', { x: -378, y: -236, width: 756, height: 472, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.accent, 'stroke-width': 4 }, sqlBox);
  const sHead = T(sqlBox, 0, -194, 'TABLE: ClubMembers  (FIELD = COLUMN · RECORD = ROW)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column headers for ClubMembers (total width 700, x = -350..+350)
  const COLS = [
    { x: -350, w: 158, label: 'MemberID (PK)', pk: true },
    { x: -192, w: 138, label: 'Name' },
    { x: -54, w: 164, label: 'Club' },
    { x: 110, w: 108, label: 'Fee' },
    { x: 218, w: 132, label: 'Paid' },
  ];
  COLS.forEach(c => {
    E('rect', { x: c.x, y: -168, width: c.w, height: 42, fill: c.pk ? '#3A2807' : '#0E243B', stroke: c.pk ? '#F5B731' : '#38BDF8', 'stroke-width': 2 }, sqlBox);
    T(sqlBox, c.x + c.w / 2, -140, c.label, { size: 17, weight: 800, anchor: 'middle', fill: c.pk ? '#FFE45C' : '#E0F2FE' });
  });

  // 3 Records
  const RECORDS = [
    ['M01', 'Tara', 'Coding', '20', 'TRUE'],
    ['M02', 'Zain', 'Robotics', '35', 'TRUE'],
    ['M03', 'Chloe', 'Coding', '20', 'FALSE'],
  ];
  const rowEls = RECORDS.map((vals, r) => {
    const g = G(sqlBox); tr(g, 0, -126 + r * 44);
    const bg = E('rect', { x: -350, y: 0, width: 700, height: 44, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, g);
    vals.forEach((v, c) => {
      const col = COLS[c];
      const fill = c === 4 ? (v === 'TRUE' ? '#56D69B' : '#FCA5A5') : (c === 0 ? '#FFE45C' : '#FFFFFF');
      T(g, col.x + col.w / 2, 29, v, { size: 19, weight: c === 0 || c === 4 ? 800 : 700, anchor: 'middle', fill, font: c === 0 ? FD : FB });
    });
    return { g, bg };
  });

  // Bottom Live Console Area (y = 20..216)
  E('rect', { x: -350, y: 20, width: 700, height: 196, rx: 16, fill: '#070C18', stroke: '#334155', 'stroke-width': 2.5 }, sqlBox);

  // Mode 1: Anatomy callout
  const mAnat = G(sqlBox);
  T(mAnat, 0, 58, 'SINGLE-TABLE (FLAT-FILE) ANATOMY', { size: 20, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  T(mAnat, -320, 98, '• RECORD (Row): All details for 1 entity (e.g. M02 Zain)', { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
  T(mAnat, -320, 134, '• FIELD (Column): 1 attribute, same data type across all rows', { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
  T(mAnat, -320, 170, '• PRIMARY KEY (MemberID): Unique per record, NEVER NULL!', { size: 19, weight: 800, fill: '#FFE45C', font: FB });

  // Mode 2: Strict 4-Clause Order (Some Frogs Wear Overcoats)
  const mOrder = G(sqlBox);
  T(mOrder, 0, 52, 'EXACT SQL CLAUSE ORDER — "Some Frogs Wear Overcoats"', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const CLAUSES = [
    ['1. SELECT', 'Fields, COUNT, SUM', '#38BDF8'],
    ['2. FROM', 'TableName', '#A78BFA'],
    ['3. WHERE', 'Filter condition', '#F5B731'],
    ['4. ORDER BY', 'ASC / DESC (LAST!)', '#56D69B'],
  ];
  const clEls = CLAUSES.map(([kw, desc, col], i) => {
    const cx = -258 + i * 172;
    const g = G(mOrder); tr(g, cx, 126);
    E('rect', { x: -80, y: -48, width: 160, height: 108, rx: 12, fill: '#0F172A', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -14, kw, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 20, desc, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // Mode 3: Live Filter + Sort (Paid = TRUE AND Fee >= 20 ORDER BY Fee DESC)
  const mFilter = G(sqlBox);
  T(mFilter, -330, 54, 'SELECT Name, Fee', { size: 19, weight: 800, fill: '#38BDF8' });
  T(mFilter, -330, 86, 'FROM ClubMembers', { size: 19, weight: 800, fill: '#A78BFA' });
  T(mFilter, -330, 118, 'WHERE Paid = TRUE AND Fee >= 20', { size: 19, weight: 800, fill: '#FFE45C' });
  T(mFilter, -330, 150, 'ORDER BY Fee DESC;', { size: 19, weight: 800, fill: '#56D69B' });
  T(mFilter, -330, 190, 'Chloe (FALSE) filtered out!', { size: 17, weight: 700, fill: '#FCA5A5', font: FB });
  E('rect', { x: 42, y: 38, width: 290, height: 160, rx: 12, fill: '#062118', stroke: '#22C55E', 'stroke-width': 3 }, mFilter);
  T(mFilter, 187, 68, 'SORTED OUTPUT (DESC)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const outR1 = T(mFilter, 187, 114, '1. Zain     35', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const outR2 = T(mFilter, 187, 156, '2. Tara     20', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Mode 4: Aggregate Functions COUNT vs SUM
  const mAgg = G(sqlBox);
  T(mAgg, 0, 52, "AGGREGATE FUNCTIONS WHERE Club = 'Coding'  (Tara: 20, Chloe: 20)", { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -332, y: 72, width: 320, height: 92, rx: 12, fill: '#0C1E33', stroke: '#38BDF8', 'stroke-width': 3 }, mAgg);
  T(mAgg, -172, 102, 'SELECT COUNT(MemberID)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(mAgg, -172, 142, '= 2  (matching rows)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 12, y: 72, width: 320, height: 92, rx: 12, fill: '#062118', stroke: '#22C55E', 'stroke-width': 3 }, mAgg);
  T(mAgg, 172, 102, 'SELECT SUM(Fee)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mAgg, 172, 142, '= 40  (20 + 20 total)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mAgg, 0, 196, "Books table: SELECT SUM(Copies) FROM Books WHERE Genre = 'Science';", { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Confessional / Room C3 cards for pkfail, traps, declar
  const cPk = cs11Card(d.fg, '**PRIMARY KEY & 6 CIE DATABASE TYPES:**\n• Never use **StudentName** — two pupils can both be **\'Liam Tan\'**!\n• Types: **TEXT / ALPHANUMERIC** (IDs, phones), **CHAR**, **BOOLEAN**, **INTEGER**, **REAL**, **DATE/TIME**.', { w: 710, size: 25, stroke: CS11.gold, tab: 'PRIMARY KEY TRAP', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cTraps = cs11Card(d.fg, '**3 NON-NEGOTIABLE CIE SQL RULES:**\n1. Single quotes on **\'Text\'** ONLY (NO quotes on numbers / booleans)\n2. Repeat field after **AND/OR**: **YearGroup = 10 OR YearGroup = 11**\n3. List ONLY asked fields (avoid lazy **SELECT** *) · **>= 50** = at least 50!', { w: 720, size: 24, stroke: CS11.bad, tab: 'EXAM RULES', tabCol: '#B91C1C', boldFill: '#FFE45C' });
  const cDeclar = cs11Card(d.fg, '**DECLARATIVE SQL IN ACTION (E-COMMERCE):**\nState **what** you want — the engine scans and sorts reliably:\n**SELECT ItemName, Price FROM Products**\n**WHERE Price < 30 AND InStock = TRUE ORDER BY Price DESC;**', { w: 720, size: 24, stroke: CS11.good, tab: 'REAL WORLD', tabCol: '#15803D', boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pkfail') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'annoyed' } } })
    .shot(at('order') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('filter') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('agg') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('traps') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('declar') - 0.05, { set: 'room', cast: { priya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cPk, at('pkfail') + 0.06, end('pkfail') + 0.2, 785, 380);
  d.pop(cTraps, at('traps') + 0.06, end('traps') + 0.2, 785, 385);
  d.pop(cDeclar, at('declar') + 0.06, end('declar') + 0.25, 770, 380);

  return t => {
    d.upd(t);
    const inAnat = t < at('pkfail') - 0.05;
    const inOrder = t >= at('order') - 0.05 && t < at('filter') - 0.05;
    const inFilter = t >= at('filter') - 0.05 && t < at('agg') - 0.05;
    const inAgg = t >= at('agg') - 0.05 && t < at('traps') - 0.05;
    const showSql = inAnat || inOrder || inFilter || inAgg;
    op(sqlBox, showSql ? 1 : 0);
    if (!showSql) return;
    tr(sqlBox, 775, 392);

    op(mAnat, inAnat ? 1 : 0);
    op(mOrder, inOrder ? 1 : 0);
    op(mFilter, inFilter ? 1 : 0);
    op(mAgg, inAgg ? 1 : 0);

    if (inAnat) {
      setText(sHead, 'TABLE: ClubMembers  (FIELD = COLUMN · RECORD = ROW)');
      rowEls.forEach((r, i) => {
        op(r.g, 1);
        r.bg.setAttribute('fill', i === 1 ? 'rgba(34,211,238,0.16)' : '#0F172A');
        r.bg.setAttribute('stroke', i === 1 ? '#22D3EE' : '#334155');
      });
    } else if (inOrder) {
      setText(sHead, 'LIVE SQL ENGINE · MANDATORY 4-CLAUSE ORDER');
      rowEls.forEach(r => { op(r.g, 1); r.bg.setAttribute('fill', '#0F172A'); r.bg.setAttribute('stroke', '#334155'); });
      const p = clamp((t - at('order')) / Math.max(0.1, end('order') - at('order')));
      clEls.forEach((el, i) => op(el, P(p, 0.08 + i * 0.14, 0.14, linear)));
    } else if (inFilter) {
      setText(sHead, 'LIVE QUERY: WHERE Paid = TRUE AND Fee >= 20 ORDER BY Fee DESC');
      const p = clamp((t - at('filter')) / Math.max(0.1, end('filter') - at('filter')));
      const filtered = p > 0.35;
      rowEls.forEach((r, i) => {
        const match = i < 2;
        op(r.g, filtered && !match ? 0.28 : 1);
        r.bg.setAttribute('fill', filtered && match ? 'rgba(34,197,94,0.2)' : '#0F172A');
        r.bg.setAttribute('stroke', filtered && match ? '#22C55E' : '#334155');
      });
      op(outR1, P(p, 0.45, 0.2, linear));
      op(outR2, P(p, 0.65, 0.2, linear));
    } else {
      setText(sHead, "LIVE AGGREGATE: COUNT vs SUM WHERE Club = 'Coding'");
      rowEls.forEach((r, i) => {
        const match = i === 0 || i === 2;
        op(r.g, match ? 1 : 0.28);
        r.bg.setAttribute('fill', match ? 'rgba(245,183,49,0.2)' : '#0F172A');
        r.bg.setAttribute('stroke', match ? '#F5B731' : '#334155');
      });
    }
  };
});

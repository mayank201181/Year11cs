/* Episode 7 shared SVG helpers for 'The Off-by-One Audit' (Algorithms, Validation, Testing & Trace Tables).
   All top-level identifiers start with `at` / `AT_` to avoid collisions with lib.js, kit.js, sitcom.js, cs11.js. */

const AT_COL = {
  term: { stroke: '#F06A8A', fill: 'rgba(240,106,138,0.20)', text: '#FBCFE8' },
  io:   { stroke: '#38BDF8', fill: 'rgba(56,189,248,0.20)',  text: '#BAE6FD' },
  proc: { stroke: '#56D69B', fill: 'rgba(86,214,155,0.20)',  text: '#A7F3D0' },
  dec:  { stroke: '#F5B731', fill: 'rgba(245,183,49,0.20)',  text: '#FDE68A' },
  sub:  { stroke: '#A78BFA', fill: 'rgba(167,139,250,0.22)', text: '#DDD6FE' },
  code: '#070C18',
};

const AT_MONO = "'SF Mono', 'Menlo', 'Consolas', monospace";

/* Crisp CIE 0478 standard flowchart symbol centered at (0,0).
   kind: 'term' | 'io' | 'proc' | 'dec' | 'sub'
   Returns <g> with g.setHi(on) to highlight active stroke & glow. */
function atFlowShape(parent, kind, label, o) {
  o = o || {};
  const col = AT_COL[kind] || AT_COL.proc;
  const g = G(parent);
  const w = o.w || (kind === 'dec' ? 190 : 186);
  const h = o.h || (kind === 'dec' ? 96 : 56);
  const stroke = o.stroke || col.stroke;
  const fill = o.fill || col.fill;
  const sw = o.sw || 3.5;
  let body;

  if (kind === 'term') {
    body = E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill, stroke, 'stroke-width': sw }, g);
  } else if (kind === 'io') {
    const sk = 18;
    const pts = `${-w / 2 + sk},${-h / 2} ${w / 2},${-h / 2} ${w / 2 - sk},${h / 2} ${-w / 2},${h / 2}`;
    body = E('polygon', { points: pts, fill, stroke, 'stroke-width': sw, 'stroke-linejoin': 'round' }, g);
  } else if (kind === 'proc') {
    body = E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 6, fill, stroke, 'stroke-width': sw }, g);
  } else if (kind === 'dec') {
    const pts = `0,${-h / 2} ${w / 2},0 0,${h / 2} ${-w / 2},0`;
    body = E('polygon', { points: pts, fill, stroke, 'stroke-width': sw, 'stroke-linejoin': 'round' }, g);
  } else if (kind === 'sub') {
    body = E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 6, fill, stroke, 'stroke-width': sw }, g);
    E('line', { x1: -w / 2 + 16, y1: -h / 2, x2: -w / 2 + 16, y2: h / 2, stroke, 'stroke-width': sw }, g);
    E('line', { x1: w / 2 - 16, y1: -h / 2, x2: w / 2 - 16, y2: h / 2, stroke, 'stroke-width': sw }, g);
  }

  const txt = T(g, 0, 7, label || '', { size: o.size || 19, weight: 800, anchor: 'middle', fill: o.textCol || col.text });
  g.body = body;
  g.label = txt;
  g.setHi = on => {
    body.setAttribute('stroke', on ? '#FFE45C' : stroke);
    body.setAttribute('stroke-width', on ? sw + 2 : sw);
  };
  return g;
}

/* Styled dark pill badge centered at (0,0). */
function atPill(parent, text, o) {
  o = o || {};
  return chip(parent, text, {
    size: o.size || 24,
    fill: o.fill || 'rgba(11,16,32,0.92)',
    stroke: o.stroke || CS11.accent,
    sw: o.sw || 3,
    color: o.color || '#FFFFFF',
    w: o.w,
  });
}

/* Monospace pseudocode panel with row highlight support.
   lines: array of strings. o: { x, y, w, h, title, rowH, fontSize, lineNums }.
   Returns <g> with g.hi(idx, col) and g.setLine(idx, str, col). */
function atCodeBox(parent, lines, o) {
  o = o || {};
  const x = o.x || 0, y = o.y || 0, w = o.w || 420;
  const rowH = o.rowH || 34, fs = o.fontSize || 17;
  const topPad = o.title ? 54 : 20;
  const h = o.h || (topPad + lines.length * rowH + 18);
  const g = G(parent);
  E('rect', { x, y, width: w, height: h, rx: 18, fill: AT_COL.code, stroke: o.stroke || CS11.accent, 'stroke-width': 3.5 }, g);
  if (o.title) {
    E('rect', { x: x + 12, y: y + 10, width: w - 24, height: 34, rx: 9, fill: 'rgba(34,211,238,0.14)' }, g);
    T(g, x + w / 2, y + 33, o.title, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  }
  const rows = lines.map((ln, i) => {
    const ry = y + topPad + i * rowH;
    const bg = E('rect', { x: x + 12, y: ry, width: w - 24, height: rowH - 3, rx: 7, fill: 'rgba(255,255,255,0)' }, g);
    let numT = null;
    if (o.lineNums) {
      numT = T(g, x + 26, ry + rowH * 0.68, String(i + 1), { size: fs - 1, weight: 700, fill: '#64748B', font: AT_MONO });
    }
    const tx = T(g, x + (o.lineNums ? 52 : 24), ry + rowH * 0.68, ln, { size: fs, weight: 700, fill: '#E2E8F0', font: AT_MONO });
    return { bg, tx, numT };
  });
  g.hi = (idx, col) => {
    rows.forEach((r, i) => {
      const on = Array.isArray(idx) ? idx.includes(i) : i === idx;
      r.bg.setAttribute('fill', on ? (col || 'rgba(245,183,49,0.24)') : 'rgba(255,255,255,0)');
      r.bg.setAttribute('stroke', on ? (col === 'rgba(239,68,68,0.26)' ? '#FF6B6B' : '#FFE45C') : 'none');
      r.bg.setAttribute('stroke-width', on ? 1.8 : 0);
    });
  };
  g.setLine = (idx, text, col) => {
    if (!rows[idx]) return;
    setText(rows[idx].tx, text);
    if (col) rows[idx].tx.setAttribute('fill', col);
  };
  g.rows = rows;
  g.w = w; g.h = h;
  return g;
}

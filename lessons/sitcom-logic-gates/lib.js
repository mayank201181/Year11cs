/* Episode 6 shared SVG helpers for 'The Missing Bubble' (Boolean Logic & Logic Circuits).
   All top-level identifiers start with `lg` / `LG` to avoid collisions with lib.js, kit.js, sitcom.js, cs11.js. */

const LG_COL = {
  NOT:  { stroke: '#22D3EE', fill: 'rgba(34,211,238,0.18)', text: '#A5F3FC' },
  AND:  { stroke: '#56D69B', fill: 'rgba(86,214,155,0.18)', text: '#A7F3D0' },
  OR:   { stroke: '#F5B731', fill: 'rgba(245,183,49,0.18)', text: '#FDE68A' },
  NAND: { stroke: '#A78BFA', fill: 'rgba(167,139,250,0.20)', text: '#DDD6FE' },
  NOR:  { stroke: '#F06A8A', fill: 'rgba(240,106,138,0.20)', text: '#FBCFE8' },
  XOR:  { stroke: '#38BDF8', fill: 'rgba(56,189,248,0.20)', text: '#BAE6FD' },
};

/* Crisp CIE 0478 distinctive logic-gate symbol centered at (0,0).
   kind: 'NOT' | 'AND' | 'OR' | 'NAND' | 'NOR' | 'XOR'
   o: { s, label, noBubble, badBubble, glowBubble }
   Returns <g> with g.halo (bubble glow, if bubble present), g.body, g.bubble. */
function lgGate(parent, kind, o) {
  o = o || {};
  const col = LG_COL[kind] || LG_COL.AND;
  const g = G(parent);
  const inner = G(g);
  if (o.s && o.s !== 1) tr(inner, 0, 0, o.s);
  const stroke = o.stroke || col.stroke;
  const fill = o.fill || col.fill;
  const sw = o.sw || 4;
  let bx = null;

  if (kind === 'NOT') {
    g.body = E('polygon', { points: '-46,-32 -46,32 24,0', fill, stroke, 'stroke-width': sw, 'stroke-linejoin': 'round' }, inner);
    if (!o.noBubble) bx = 33;
  } else if (kind === 'AND' || kind === 'NAND') {
    g.body = E('path', { d: 'M-44,-34 L-8,-34 A34,34 0 0,1 -8,34 L-44,34 Z', fill, stroke, 'stroke-width': sw, 'stroke-linejoin': 'round' }, inner);
    if (kind === 'NAND') bx = 35;
  } else if (kind === 'OR' || kind === 'NOR') {
    g.body = E('path', { d: 'M-44,-34 Q-24,0 -44,34 Q4,34 32,0 Q4,-34 -44,-34 Z', fill, stroke, 'stroke-width': sw, 'stroke-linejoin': 'round' }, inner);
    if (kind === 'NOR') bx = 41;
  } else if (kind === 'XOR') {
    g.arc = E('path', { d: 'M-53,-34 Q-33,0 -53,34', fill: 'none', stroke, 'stroke-width': sw + 0.6, 'stroke-linecap': 'round' }, inner);
    g.body = E('path', { d: 'M-41,-34 Q-21,0 -41,34 Q7,34 35,0 Q7,-34 -41,-34 Z', fill, stroke, 'stroke-width': sw, 'stroke-linejoin': 'round' }, inner);
    if (o.badBubble) bx = 44;
  }

  if (bx !== null) {
    g.halo = E('circle', { cx: bx, cy: 0, r: 22, fill: glow(o.badBubble ? '#FF6B6B' : '#FFE45C') }, inner);
    op(g.halo, o.glowBubble ? 0.9 : 0.35);
    g.bubble = E('circle', { cx: bx, cy: 0, r: 8.5, fill: '#0B1020', stroke: o.badBubble ? '#FF6B6B' : '#FFE45C', 'stroke-width': 3.5 }, inner);
  }
  if (o.label !== false) {
    const lx = kind === 'NOT' ? -20 : (kind === 'XOR' ? -3 : -8);
    T(inner, lx, 6, o.label || kind, { size: kind.length > 3 ? 16 : 18, weight: 800, anchor: 'middle', fill: col.text });
  }
  g.setGlow = v => { if (g.halo) op(g.halo, clamp(v)); };
  return g;
}

/* Signal bit pill ('0' or '1') with instant live state switching via g.set(bit, colOn). */
function lgBitPill(parent, x, y, r) {
  r = r || 18;
  const g = G(parent); tr(g, x, y);
  const bg = E('circle', { r, fill: '#1E293B', stroke: '#475569', 'stroke-width': 3 }, g);
  const txt = T(g, 0, r * 0.36, '0', { size: Math.round(r * 1.15), weight: 800, anchor: 'middle', fill: '#94A3B8' });
  g.set = (val, colOn) => {
    const on = val === 1 || val === '1';
    const c = colOn || '#56D69B';
    bg.setAttribute('fill', on ? 'rgba(86,214,155,0.22)' : '#0F172A');
    bg.setAttribute('stroke', on ? c : '#475569');
    setText(txt, val === null || val === undefined ? '·' : String(val));
    txt.setAttribute('fill', on ? '#FFFFFF' : '#64748B');
  };
  return g;
}

/* Wire path whose colour switches cleanly between 0 (slate) and 1 (glowing active colour). */
function lgWire(parent, d, sw) {
  const p = E('path', { d, fill: 'none', stroke: '#475569', 'stroke-width': sw || 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent);
  p.set = (on, col) => {
    p.setAttribute('stroke', on ? (col || '#56D69B') : '#475569');
    p.setAttribute('stroke-width', on ? (sw || 4) + 1.2 : (sw || 4));
  };
  return p;
}

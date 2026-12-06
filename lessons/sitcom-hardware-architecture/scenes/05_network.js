/* Scene 5: NIC, MAC, IPv4, IPv6 & Routers.
   SHOWPIECE #5: MAC-vs-IP Router Packet Handoff Visualizer —
   Top 48-bit MAC Dissector (24-bit Manufacturer ID OUI + 24-bit Unique Device Serial)
   + Bottom Animated Packet Handoff (Home LAN -> Router inspecting Dest IP & Routing Table -> WAN/Internet)
   + Post-Office Analogy + IPv4 vs IPv6 + Static vs Dynamic + Worked Address Validator. */
scene('network', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('bit'); d.who('mr_teo'); d.who('trace'); d.who('gate'); d.who('priya');

  // SHOWPIECE #5: MAC-vs-IP Router Packet Handoff Visualizer (760 x 465)
  const netRig = G(d.fg);
  E('rect', { x: -380, y: -230, width: 760, height: 465, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.accent, 'stroke-width': 4 }, netRig);
  const netHead = T(netRig, 0, -190, '48-BIT MAC ADDRESS & ROUTER PACKET HANDOFF', { size: 23, weight: 800, anchor: 'middle', fill: CS11.accent });

  // TOP SECTION: 48-bit MAC Address Dissector inside NIC
  const macSec = G(netRig);
  E('rect', { x: -352, y: -166, width: 704, height: 152, rx: 16, fill: '#1C1408', stroke: '#F5B731', 'stroke-width': 3 }, macSec);
  T(macSec, 0, -138, '48-BIT MAC ADDRESS (6 HEX PAIRS = 12 HEX DIGITS · HARDCODED IN NIC)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -120, width: 306, height: 56, rx: 10, fill: '#451A03', stroke: '#F5B731', 'stroke-width': 2.5 }, macSec);
  T(macSec, -169, -82, '00 : 1C : B3', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(macSec, -169, -38, '24 bits: Manufacturer ID (OUI)', { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  E('rect', { x: 16, y: -120, width: 306, height: 56, rx: 10, fill: '#422006', stroke: '#FACC15', 'stroke-width': 2.5 }, macSec);
  T(macSec, 169, -82, '4F : 2A : 09', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(macSec, 169, -38, '24 bits: Unique Device Serial', { size: 16, weight: 800, anchor: 'middle', fill: '#FEF08A', font: FB });

  // BOTTOM SECTION: Home LAN -> Router -> WAN / Internet
  const rtrSec = G(netRig);
  // Home LAN box
  E('rect', { x: -352, y: 8, width: 204, height: 186, rx: 14, fill: '#0C2442', stroke: '#38BDF8', 'stroke-width': 3 }, rtrSec);
  T(rtrSec, -250, 38, 'HOME LAN', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(rtrSec, -250, 66, 'NIC + Static MAC', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(rtrSec, -250, 96, '192.168.1.14', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rtrSec, -250, 124, '(DHCP local IPv4)', { size: 14, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(rtrSec, -250, 158, '32-bit denary dots', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Router box (center)
  const rtrBox = E('rect', { x: -100, y: 8, width: 200, height: 186, rx: 14, fill: '#063B27', stroke: '#56D69B', 'stroke-width': 3.5 }, rtrSec);
  T(rtrSec, 0, 38, 'ROUTER', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rtrSec, 0, 68, 'Reads Dest IP in', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rtrSec, 0, 90, 'Packet Header', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const rtTbl = E('rect', { x: -80, y: 104, width: 160, height: 34, rx: 8, fill: '#052E16', stroke: '#56D69B', 'stroke-width': 2 }, rtrSec);
  T(rtrSec, 0, 127, 'Routing Table', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rtrSec, 0, 160, 'Fastest next hop', { size: 14, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(rtrSec, 0, 182, '+ Local DHCP & NAT', { size: 13, weight: 700, anchor: 'middle', fill: '#6EE7B7', font: FB });

  // WAN / Internet box (right)
  E('rect', { x: 148, y: 8, width: 204, height: 186, rx: 14, fill: '#241242', stroke: '#A78BFA', 'stroke-width': 3 }, rtrSec);
  T(rtrSec, 250, 38, 'WAN / INTERNET', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(rtrSec, 250, 68, 'Web Server Static IP', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(rtrSec, 250, 98, '203.0.113.80', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rtrSec, 250, 128, '2001:0db8:...:7334', { size: 14, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(rtrSec, 250, 158, 'IPv6 = 128-bit hex', { size: 14, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });

  // Connecting arrows
  arrow(rtrSec, -148, 100, -104, 100, { color: '#38BDF8', width: 4 });
  arrow(rtrSec, 100, 100, 144, 100, { color: '#56D69B', width: 4 });

  // Animated flying packet pill across LAN -> Router -> WAN
  const pkt = G(rtrSec);
  E('rect', { x: -58, y: -16, width: 116, height: 32, rx: 10, fill: '#FFE45C', stroke: '#0B1020', 'stroke-width': 3 }, pkt);
  const pktTxt = T(pkt, 0, 5, 'IP → 203.0...', { size: 14, weight: 800, anchor: 'middle', fill: '#0B1020' });

  const netFoot = T(netRig, 0, 218, 'Physical static MAC on LAN  ·  Logical IP routed across networks', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Line 2: Post-Office Analogy (IP vs MAC)
  const cPost = cs11Compare(d.fg,
    { title: 'IP = STREET ADDRESS', body: '**Logical** network location\nAssigned by **network / ISP**\n(often via **DHCP**)\n**Changes** when you move!', col: CS11.accent },
    { title: 'MAC = PASSPORT ID', body: '**Physical** hardware ID\nHardcoded into the **NIC**\n**48-bit hex** on local LAN\n**Stays** tied to that device!', col: CS11.gold },
    { w: 730 }
  );

  // Line 3: IPv4 vs IPv6
  const cIP46 = cs11Compare(d.fg,
    { title: 'IPv4 (32-BIT)', body: '2³² ≈ **4.3 billion** (exhausted!)\n**4 denary octets (0–255)**\nSeparated by **dots (.)**\nE.g. **192.168.1.254**', col: CS11.gold },
    { title: 'IPv6 (128-BIT)', body: '2¹²⁸ ≈ **3.4 × 10³⁸** addresses!\n**8 groups of 4 hex digits**\nSeparated by **colons (:)**\nE.g. **2001:0db8:...:7334**', col: CS11.good },
    { w: 735 }
  );

  // Line 4: Static vs Dynamic IP
  const cStatDyn = cs11Compare(d.fg,
    { title: 'STATIC IP (FIXED)', body: '**Permanently assigned**\nVital for **web, DNS, FTP**\nservers & remote printers\nEasier to track / **DDoS**', col: CS11.violet },
    { title: 'DYNAMIC IP (DHCP)', body: '**Leased temporarily** per session\nAssigned by a **DHCP server**\nBetter **privacy** & reuses\nscarce **IPv4** address pools!', col: CS11.good },
    { w: 730 }
  );

  // Line 6: Worked Address Validator
  const cVal = cs11Steps(d.fg, 'ADDRESS CHECK · IPv4 = 32 · MAC = 48 · IPv6 = 128', [
    ['INVALID ✗', '192.168.**300**.12 → octet **300 > 255**!'],
    ['VALID MAC ✓', '**A4:83:E7:19:0B:5C** → 6 hex pairs = **48 bits**'],
    ['VALID IPv6 ✓', '**2001:0db8:...:7334** → 8 × 4 hex = **128 bits**'],
  ], { w: 735, stroke: CS11.gold });

  d.shot(0, { set: 'stage', cast: { bit: { x: 185, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ipdef') - 0.05, { set: 'room', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('ipv4v6') - 0.05, { set: 'stage', cast: { trace: { x: 185, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('statdyn') - 0.05, { set: 'room', cast: { gate: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('router') - 0.05, { set: 'stage', cast: { bit: { x: 185, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('validate') - 0.05, { conf: 'priya', cast: { priya: { x: 245, y: 450, s: 1.02, mood: 'happy' } } });

  d.pop(cPost, at('ipdef') + 0.08, end('ipdef') + 0.2, 770, 385);
  d.pop(cIP46, at('ipv4v6') + 0.08, end('ipv4v6') + 0.2, 770, 385);
  d.pop(cStatDyn, at('statdyn') + 0.08, end('statdyn') + 0.2, 770, 385);
  d.pop(cVal, at('validate') + 0.08, end('validate') + 0.25, 785, 385);

  return t => {
    d.upd(t);
    const inMAC = t < at('ipdef') - 0.05;
    const inRtr = t >= at('router') - 0.05 && t < at('validate') - 0.05;
    const showNet = inMAC || inRtr;
    op(netRig, showNet ? 1 : 0);
    if (showNet) {
      tr(netRig, 770, 392);
      if (inMAC) {
        setText(netHead, 'NIC / WNIC & 48-BIT PHYSICAL MAC ADDRESS');
        op(macSec, 1);
        op(rtrSec, 0.36);
        op(pkt, 0);
        setText(netFoot, '6 hex pairs = 48 bits · Physical & static hardware ID on the LAN');
      } else {
        setText(netHead, 'ROUTER: PACKET HANDOFF FROM LAN TO WAN / INTERNET');
        op(macSec, 0.42);
        op(rtrSec, 1);
        const cyc = (t * 0.48) % 1;
        if (cyc < 0.34) {
          op(pkt, 1);
          tr(pkt, lerp(-196, -110, ease(cyc / 0.34)), 100);
          setText(pktTxt, 'IP → 203.0...');
          rtrBox.setAttribute('stroke', '#56D69B');
          rtTbl.setAttribute('stroke', '#56D69B');
          rtTbl.setAttribute('fill', '#052E16');
        } else if (cyc < 0.66) {
          op(pkt, 0);
          rtrBox.setAttribute('stroke', '#FFE45C');
          rtTbl.setAttribute('stroke', '#FFE45C');
          rtTbl.setAttribute('fill', 'rgba(245,183,49,0.28)');
        } else {
          op(pkt, 1);
          tr(pkt, lerp(110, 196, ease((cyc - 0.66) / 0.34)), 100);
          setText(pktTxt, 'FORWARDED →');
          rtrBox.setAttribute('stroke', '#56D69B');
          rtTbl.setAttribute('stroke', '#56D69B');
          rtTbl.setAttribute('fill', '#052E16');
        }
        setText(netFoot, 'Router inspects Destination IP in packet header → picks fastest hop');
      }
    }
    if (t >= at('validate')) {
      const p = clamp((t - at('validate')) / Math.max(0.1, end('validate') - at('validate')));
      cVal.step(1 + p * 3.5);
    }
  };
});

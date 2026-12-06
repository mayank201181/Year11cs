/* Scene 3: The Internet, WWW, URLs, DNS, HTTPS (SSL/TLS) & Cookies.
   Showpiece: Animated URL Dissector + Live Browser <-> DNS Server <-> Web Server HTTPS/TLS Pipeline. */
scene('web', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('priya'); d.who('bit'); d.who('gate'); d.who('trace');

  // 1. Internet vs WWW compare
  const cNetWww = cs11Compare(d.fg,
    { title: 'THE INTERNET', body: 'Global **physical infrastructure**\n• Routers, switches, servers\n• Fibre-optic cables & satellites', col: CS11.accent },
    { title: 'WORLD WIDE WEB', body: 'Collection of **web pages & media**\n• Stored on web servers\n• Accessed via **HTTP / HTTPS**', col: CS11.good },
    { w: 740 }
  );

  // 2. Animated URL Dissector
  const urlRig = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, urlRig);
  T(urlRig, 0, -152, 'UNIFORM RESOURCE LOCATOR (URL) ANATOMY', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Three colour-coded URL segments
  E('rect', { x: -348, y: -102, width: 132, height: 64, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 3 }, urlRig);
  T(urlRig, -282, -62, 'https://', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -206, y: -102, width: 288, height: 64, rx: 12, fill: 'rgba(34,211,238,0.18)', stroke: '#22D3EE', 'stroke-width': 3 }, urlRig);
  T(urlRig, -62, -62, 'shop.tanglinbooks.sg', { size: 23, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  E('rect', { x: 92, y: -102, width: 256, height: 64, rx: 12, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, urlRig);
  T(urlRig, 220, -62, '/cart/checkout.html', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const urlParts = [
    [-282, -236, '1. PROTOCOL', 'Encrypted HTTP\ntransfer rules', '#FFE45C'],
    [-62, 0, '2. DOMAIN NAME', 'Human-readable\nweb server name', '#22D3EE'],
    [220, 236, '3. PATH & FILE', 'Folder path &\nHTML web page', '#56D69B'],
  ].map(([sx, bx, head, desc, col]) => {
    const pg = G(urlRig);
    E('path', { d: `M${sx},-38 L${sx},-10 L${bx},-10 L${bx},20`, fill: 'none', stroke: col, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, pg);
    const box = G(pg); tr(box, bx, 80);
    E('rect', { x: -108, y: -60, width: 216, height: 120, rx: 14, fill: '#0F172A', stroke: col, 'stroke-width': 2.5 }, box);
    T(box, 0, -24, head, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(box, 0, 12, desc, { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });
    return pg;
  });

  // 3. Web Browser card
  const cBrowser = cs11Card(d.fg, '**WEB BROWSER (APPLICATION SOFTWARE):**\n• Interprets & **renders HTML** (plus CSS & JavaScript)\n• Navigation bar, back/forward, **multiple tabs**\n• Stores **bookmarks**, **browsing history**, and **cookies**', { w: 710, size: 27, stroke: CS11.accent, tab: 'BROWSER FUNCTIONS', tabCol: '#0E7490', boldFill: '#22D3EE' });

  // 4. SHOWPIECE: Live DNS Lookup + HTTPS (SSL/TLS) Handshake Pipeline
  const pipe = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, pipe);
  const pipeHead = T(pipe, 0, -188, 'DNS LOOKUP & HTTPS (SSL/TLS) HANDSHAKE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Node 1: Web Browser (Left)
  E('rect', { x: -348, y: -74, width: 196, height: 224, rx: 16, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, pipe);
  T(pipe, -250, -40, 'WEB BROWSER', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const brStatus = T(pipe, -250, -4, 'Needs IP address', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Padlock icon inside browser
  const lockG = G(pipe); tr(lockG, -250, 68);
  E('path', { d: 'M-16,-6 L-16,-20 A16,16 0 0 1 16,-20 L16,-6', fill: 'none', stroke: '#56D69B', 'stroke-width': 5 }, lockG);
  E('rect', { x: -24, y: -6, width: 48, height: 38, rx: 8, fill: '#56D69B', stroke: '#0B1020', 'stroke-width': 3 }, lockG);
  T(lockG, 0, 56, 'HTTPS PADLOCK', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Node 2: DNS Server (Top-Center)
  const dnsBox = E('rect', { x: -102, y: -158, width: 204, height: 112, rx: 16, fill: '#0F172A', stroke: '#F5B731', 'stroke-width': 3 }, pipe);
  T(pipe, 0, -126, 'DNS SERVER', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pipe, 0, -98, 'Domain → IP Index', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const dnsIp = T(pipe, 0, -68, '203.0.113.42', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Node 3: Web Server (Right)
  const srvBox = E('rect', { x: 152, y: -74, width: 196, height: 224, rx: 16, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 3 }, pipe);
  T(pipe, 250, -40, 'WEB SERVER', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pipe, 250, -8, '203.0.113.42', { size: 19, weight: 800, anchor: 'middle', fill: '#A5F3FC' });
  const srvLine1 = T(pipe, 250, 34, 'Digital Certificate', { size: 17, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });
  const srvLine2 = T(pipe, 250, 64, '+ Public Key', { size: 17, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });
  const srvLine3 = T(pipe, 250, 102, 'Encrypted HTML', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Connecting rails
  E('line', { x1: -152, y1: -42, x2: -102, y2: -94, stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, pipe);
  E('line', { x1: -152, y1: 42, x2: 152, y2: 42, stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, pipe);
  E('line', { x1: 152, y1: 102, x2: -152, y2: 102, stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, pipe);

  // Moving animated packet badge
  const pkt = G(pipe);
  const pktBox = E('rect', { x: -64, y: -20, width: 128, height: 40, rx: 20, fill: '#F5B731', stroke: '#0B1020', 'stroke-width': 3 }, pkt);
  const pktTxt = T(pkt, 0, 6, 'Domain?', { size: 16, weight: 800, anchor: 'middle', fill: '#0B1020' });

  // Bottom status bar inside pipeline
  E('rect', { x: -348, y: 168, width: 696, height: 46, rx: 12, fill: '#070C18', stroke: '#334155', 'stroke-width': 2 }, pipe);
  const pipeCap = T(pipe, 0, 198, '', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Cookie Myth + Session vs Persistent Compare
  const cCookieMyth = cs11Card(d.fg, '**PRIYA\'S COOKIE MYTH:**\n"Cookies are tiny spyware programs that act like viruses!"\n**FALSE!** Cookies are **plain-text key-value data** — NOT executable code!', { w: 700, size: 27, stroke: CS11.bad, tab: 'MYTH BUSTED', tabCol: '#B91C1C', boldFill: '#FCA5A5' });
  const stmpCookie = cs11Stamp(d.fg, 'PLAIN TEXT ONLY!', '#56D69B');
  const cCookies = cs11Compare(d.fg,
    { title: 'SESSION COOKIE', body: 'Stored in temporary **RAM**\n• **Deleted** when browser closes\n• Online **shopping basket**', col: CS11.accent },
    { title: 'PERSISTENT COOKIE', body: 'Stored on **SSD / HDD**\n• Stays until **expiry / deletion**\n• Saved **logins & preferences**', col: CS11.gold },
    { w: 740 }
  );

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('url') - 0.05, { set: 'stage', cast: { priya: { x: 195, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('browser') - 0.05, { set: 'room', cast: { bit: { x: 200, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('dns') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('tls') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('render') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('cookie1') - 0.05, { conf: 'priya', cast: { priya: { x: 255, y: 450, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('cookie2') - 0.05, { set: 'room', cast: { trace: { x: 200, y: 485, s: 0.96, mood: 'happy' } } });

  d.pop(cNetWww, at('netwww') + 0.08, end('netwww') + 0.2, 775, 380);
  d.pop(urlRig, at('url') + 0.06, end('url') + 0.2, 775, 385);
  d.pop(cBrowser, at('browser') + 0.08, end('browser') + 0.2, 775, 380);
  d.pop(cCookieMyth, at('cookie1') + 0.08, end('cookie1') + 0.2, 785, 420);
  d.pop(stmpCookie, mid('cookie1', 0.45), end('cookie1') + 0.2, 785, 200);
  d.pop(cCookies, at('cookie2') + 0.08, end('cookie2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    if (t >= at('url') && t < at('browser')) {
      const p = clamp((t - at('url')) / Math.max(0.1, end('url') - at('url')));
      urlParts.forEach((pg, i) => op(pg, P(p, i * 0.26, 0.2, pop)));
    }
    if (t >= mid('cookie1', 0.45) && t < at('cookie2')) stmpCookie.set(P(t, mid('cookie1', 0.45), 0.3, linear));

    const inPipe = t >= at('dns') - 0.05 && t < at('cookie1') - 0.05;
    op(pipe, inPipe ? 1 : 0);
    if (!inPipe) return;
    tr(pipe, 775, 385);

    if (t < at('tls')) {
      const p = clamp((t - at('dns')) / Math.max(0.1, end('dns') - at('dns')));
      setText(pipeHead, 'STEPS 1–3: DNS LOOKUP (DOMAIN NAME → IP ADDRESS)');
      op(lockG, 0);
      dnsBox.setAttribute('stroke-width', '4.5'); srvBox.setAttribute('stroke-width', '2.5');
      if (p < 0.5) {
        const m = ease(p / 0.5);
        tr(pkt, lerp(-210, 0, m), lerp(-20, -100, m));
        pktBox.setAttribute('fill', '#F5B731'); setText(pktTxt, 'Domain?');
        setText(brStatus, 'Querying DNS...');
        setText(pipeCap, '1. Browser sends domain name to nearest DNS server');
      } else {
        const m = ease((p - 0.5) / 0.5);
        tr(pkt, lerp(0, -210, m), lerp(-100, -20, m));
        pktBox.setAttribute('fill', '#38BDF8'); setText(pktTxt, '203.0.113.42');
        setText(brStatus, 'Got IP: 203.0.113.42');
        setText(pipeCap, '2–3. DNS searches index & returns matching IP address!');
      }
    } else if (t < at('render')) {
      const p = clamp((t - at('tls')) / Math.max(0.1, end('tls') - at('tls')));
      setText(pipeHead, 'STEPS 4–5: HTTPS REQUEST & SSL/TLS CERTIFICATE HANDSHAKE');
      dnsBox.setAttribute('stroke-width', '2.5'); srvBox.setAttribute('stroke-width', '4.5');
      if (p < 0.45) {
        const m = ease(p / 0.45);
        tr(pkt, lerp(-82, 82, m), 42);
        pktBox.setAttribute('fill', '#56D69B'); setText(pktTxt, 'HTTPS Req');
        op(lockG, 0);
        setText(brStatus, 'Connecting HTTPS...');
        setText(pipeCap, '4. Browser sends HTTPS request to Web Server IP');
      } else {
        const m = ease((p - 0.45) / 0.55);
        tr(pkt, lerp(82, -82, m), 42);
        pktBox.setAttribute('fill', '#C4B5FD'); setText(pktTxt, 'Digital Cert');
        op(lockG, P(p, 0.72, 0.24, pop));
        setText(brStatus, p > 0.72 ? 'Cert Verified!' : 'Checking Cert...');
        setText(pipeCap, '5. SSL/TLS cert verified → encrypted session keys agreed!');
      }
    } else {
      const p = clamp((t - at('render')) / Math.max(0.1, end('render') - at('render')));
      setText(pipeHead, 'STEP 6: ENCRYPTED HTML SENT & RENDERED ON SCREEN');
      op(lockG, 1);
      const m = ease(p);
      tr(pkt, lerp(82, -82, m), 102);
      pktBox.setAttribute('fill', '#22D3EE'); setText(pktTxt, p > 0.7 ? 'HTML Page!' : 'Ciphertext');
      setText(brStatus, p > 0.7 ? 'Page Rendered!' : 'Decrypting HTML...');
      setText(pipeCap, '6. Encrypted HTML/CSS decrypted & rendered under padlock!');
    }
  };
});

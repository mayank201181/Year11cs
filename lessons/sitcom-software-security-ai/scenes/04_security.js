/* Scene 4: Cyber Security Threats, Defences & Symmetric vs Asymmetric Encryption.
   Showpiece A: Phishing vs Pharming Split & DDoS Botnet vs Proxy Server Shield + Malware Trio.
   Showpiece B: Symmetric (Key-Exchange Risk) vs Asymmetric (Priya -> Dr Chen Public/Private Key Vault). */
scene('security', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('gate'); d.who('trace'); d.who('bit'); d.who('mr_teo'); d.who('priya');

  // 1. SHOWPIECE A1: Phishing vs Pharming Split Panel
  const phishRig = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.gold, 'stroke-width': 4 }, phishRig);
  T(phishRig, 0, -172, 'PHISHING VS PHARMING · ZERO-CLICK DISTINCTION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Phishing
  const phLeft = G(phishRig); tr(phLeft, -184, 10);
  E('rect', { x: -168, y: -146, width: 336, height: 292, rx: 18, fill: '#0F172A', stroke: '#FF6B6B', 'stroke-width': 3 }, phLeft);
  T(phLeft, 0, -110, 'PHISHING', { size: 25, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('rect', { x: -136, y: -84, width: 272, height: 52, rx: 10, fill: 'rgba(255,107,107,0.16)', stroke: '#FCA5A5', 'stroke-width': 2 }, phLeft);
  T(phLeft, 0, -51, 'Fake Legit-Looking Email', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(phLeft, 0, -28, 0, 12, { color: '#FF6B6B', width: 4 });
  const clickChip = chip(phLeft, 'USER CLICKS LINK', { size: 18, fill: '#B91C1C', stroke: '#FCA5A5', sw: 2, color: '#FFFFFF' });
  tr(clickChip, 0, 40);
  T(phLeft, 0, 96, 'Leads to bogus site\nCheck URL & spam filters', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 25 });

  // Right: Pharming
  const phRight = G(phishRig); tr(phRight, 184, 10);
  E('rect', { x: -168, y: -146, width: 336, height: 292, rx: 18, fill: '#0F172A', stroke: '#A78BFA', 'stroke-width': 3 }, phRight);
  T(phRight, 0, -110, 'PHARMING', { size: 25, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('rect', { x: -136, y: -84, width: 272, height: 52, rx: 10, fill: 'rgba(167,139,250,0.18)', stroke: '#C4B5FD', 'stroke-width': 2 }, phRight);
  T(phRight, 0, -51, 'Malware / Poisoned DNS', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(phRight, 0, -28, 0, 12, { color: '#A78BFA', width: 4 });
  const zeroChip = chip(phRight, 'AUTO-REDIRECT (0 CLICKS)', { size: 17, fill: '#6D28D9', stroke: '#DDD6FE', sw: 2, color: '#FFFFFF' });
  tr(zeroChip, 0, 40);
  T(phRight, 0, 96, 'Genuine typed URL hijacked!\nCheck HTTPS cert & padlock', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 25 });

  // 2. Four More Threats steps
  const atkSteps = cs11Steps(d.fg, 'FOUR MORE CYBER THREATS & COUNTERMEASURES', [
    ['BRUTE', 'Guesses passwords → **lockout & 2FA**'],
    ['SNIFFER', '**Data interception** → defend via **encryption**'],
    ['HACKING', 'Unauthorised access → **firewall & roles**'],
    ['SOCIAL', 'Exploits human trust → **staff training**'],
  ], { w: 745, stroke: CS11.bad });

  // 3. SHOWPIECE A2: DDoS Botnet Flood vs Proxy Server Shield
  const ddosRig = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, ddosRig);
  T(ddosRig, 0, -172, 'DDOS BOTNET FLOOD VS PROXY SERVER SHIELD', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Botnet zombies (left)
  const bots = [-95, -25, 45, 115].map((y, i) => {
    const bg = G(ddosRig); tr(bg, -278, y);
    E('rect', { x: -58, y: -24, width: 116, height: 48, rx: 10, fill: 'rgba(255,107,107,0.2)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, bg);
    T(bg, 0, 7, 'Zombie #' + (i + 1), { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    return { y };
  });
  // Flood packets
  const floodDots = bots.map((b, i) => E('circle', { cx: -210, cy: b.y, r: 9, fill: '#FF6B6B', stroke: '#FFE4E6', 'stroke-width': 2 }, ddosRig));
  // Genuine user packet (bottom)
  const realDot = E('circle', { cx: -210, cy: 162, r: 10, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, ddosRig);
  T(ddosRig, -278, 168, 'Real User ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Proxy Server Shield (center)
  E('rect', { x: -46, y: -128, width: 148, height: 298, rx: 18, fill: 'rgba(34,211,238,0.16)', stroke: '#22D3EE', 'stroke-width': 4 }, ddosRig);
  T(ddosRig, 28, -82, 'PROXY', { size: 23, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  T(ddosRig, 28, -54, 'SERVER', { size: 23, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  T(ddosRig, 28, -4, 'Filters &\nAbsorbs\nDDoS Flood!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });
  T(ddosRig, 28, 128, 'Hides IPs\n& Caches', { size: 17, weight: 700, anchor: 'middle', fill: '#A5F3FC', font: FB, lh: 22 });

  // Web Server (right)
  E('rect', { x: 176, y: -64, width: 166, height: 184, rx: 16, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 3 }, ddosRig);
  T(ddosRig, 259, -20, 'WEB SERVER', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ddosRig, 259, 18, 'ONLINE ✓', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ddosRig, 259, 64, 'Protected from\noverload!', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });

  // 4. Malware Trio Matrix (Virus / Worm / Trojan)
  const malRig = G(d.fg);
  E('rect', { x: -375, y: -200, width: 750, height: 400, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.violet, 'stroke-width': 4 }, malRig);
  T(malRig, 0, -158, 'NEVER BLUR THESE THREE MALWARE TYPES!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const malCols = [
    [-236, 'VIRUS', '#FF6B6B', '• Attaches to\n  **host file**\n• Needs **human**\n  action to run\n• Corrupts files'],
    [0, 'WORM', '#F5B731', '• **Standalone**\n  program\n• Self-replicates\n  **over networks**\n• Clogs bandwidth'],
    [236, 'TROJAN', '#A78BFA', '• **Disguised** as\n  useful software\n• Does **NOT**\n  self-replicate\n• Opens backdoor'],
  ].map(([cx, title, col, body]) => {
    const cg = G(malRig); tr(cg, cx, 16);
    E('rect', { x: -110, y: -136, width: 220, height: 274, rx: 16, fill: '#0F172A', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -98, title, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(cg, -94, -56, body, { size: 19, weight: 700, fill: '#F8FAFC', boldFill: col, font: FB, lh: 28 });
    return cg;
  });

  // 5. Three more malware + exact defences
  const mal2Steps = cs11Steps(d.fg, 'SPYWARE, RANSOMWARE & ADWARE', [
    ['SPYWARE', 'Keylogger → **on-screen virtual keyboard**'],
    ['RANSOM', 'Encrypts files → **offline backups**'],
    ['ADWARE', 'Floods unwanted **pop-ups**, slows device'],
  ], { w: 745, stroke: CS11.gold });

  // 6. Layered Defences
  const defSteps = cs11Steps(d.fg, 'MULTI-LAYERED CYBER DEFENCE STACK', [
    ['FIREWALL', 'Checks traffic vs **rules & IP blocklists**'],
    ['PROXY', 'Caches pages, hides IPs & **screens DDoS**'],
    ['2FA', 'Password + **phone code** or **biometrics**'],
    ['ROLES', '**Access levels** limit each user account'],
  ], { w: 745, stroke: CS11.good });

  // 7. Encryption Rule card + stamp
  const cEncRule = cs11Card(d.fg, '**ENCRYPTION: PLAINTEXT + KEY → CIPHERTEXT**\n• Scrambles data so eavesdroppers see **meaningless ciphertext**\n• Does **NOT** prevent hacking or packet interception!', { w: 710, size: 27, stroke: CS11.gold, tab: 'CRITICAL CIE RULE', tabCol: '#B91C1C', boldFill: '#FFE45C' });
  const stmpEnc = cs11Stamp(d.fg, 'UNREADABLE ONLY!', '#EF4444');

  // 8. SHOWPIECE B: Symmetric vs Asymmetric Key Vault
  const vault = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, vault);
  const vaultHead = T(vault, 0, -188, 'SYMMETRIC VS ASYMMETRIC ENCRYPTION VAULT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top lane: Symmetric
  const symLane = G(vault); tr(symLane, 0, -76);
  const symBg = E('rect', { x: -348, y: -74, width: 696, height: 148, rx: 18, fill: '#0F172A', stroke: '#FF6B6B', 'stroke-width': 3 }, symLane);
  T(symLane, -328, -42, 'SYMMETRIC: ONE SHARED SECRET KEY K', { size: 20, weight: 800, fill: '#FF6B6B' });
  E('rect', { x: -328, y: -20, width: 158, height: 68, rx: 12, fill: '#1E293B', stroke: '#FCA5A5', 'stroke-width': 2 }, symLane);
  T(symLane, -249, 10, 'Plaintext', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(symLane, -249, 34, '+ Key K', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  arrow(symLane, -164, 14, -96, 14, { color: '#FF6B6B', width: 4 });
  E('rect', { x: -88, y: -20, width: 176, height: 68, rx: 12, fill: 'rgba(255,107,107,0.18)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, symLane);
  T(symLane, 0, 10, 'Cipher: 9X#Q!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE4E6' });
  const eveWarn = T(symLane, 0, 34, '⚠ Eve steals Key K!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  arrow(symLane, 96, 14, 164, 14, { color: '#FF6B6B', width: 4 });
  E('rect', { x: 170, y: -20, width: 158, height: 68, rx: 12, fill: '#1E293B', stroke: '#FCA5A5', 'stroke-width': 2 }, symLane);
  T(symLane, 249, 10, 'Plaintext', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(symLane, 249, 34, 'Same Key K', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom lane: Asymmetric (Priya -> Dr Chen)
  const asymLane = G(vault); tr(asymLane, 0, 108);
  const asymBg = E('rect', { x: -348, y: -82, width: 696, height: 174, rx: 18, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 3 }, asymLane);
  T(asymLane, -328, -50, 'ASYMMETRIC (PRIYA → DR CHEN): LINKED KEY PAIR', { size: 20, weight: 800, fill: '#56D69B' });
  E('rect', { x: -328, y: -28, width: 186, height: 84, rx: 12, fill: '#1E293B', stroke: '#38BDF8', 'stroke-width': 2.5 }, asymLane);
  T(asymLane, -235, -2, 'Priya Encrypts', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(asymLane, -235, 22, 'DR CHEN PUBLIC', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(asymLane, -235, 44, '(Shared openly)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  arrow(asymLane, -134, 14, -84, 14, { color: '#56D69B', width: 4 });
  E('rect', { x: -78, y: -28, width: 156, height: 84, rx: 12, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 2.5 }, asymLane);
  T(asymLane, 0, 4, '7K@M$...', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(asymLane, 0, 32, 'Public key\ncannot unlock!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 19 });
  arrow(asymLane, 84, 14, 134, 14, { color: '#56D69B', width: 4 });
  E('rect', { x: 142, y: -28, width: 186, height: 84, rx: 12, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 3 }, asymLane);
  T(asymLane, 235, -2, 'Dr Chen Decrypts', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(asymLane, 235, 22, 'DR CHEN PRIVATE', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(asymLane, 235, 44, '(Never leaves Chen!)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const asymOrb = E('circle', { cx: -235, cy: 74, r: 10, fill: '#56D69B' }, asymLane);

  d.shot(0, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('attacks') - 0.05, { set: 'room', cast: { trace: { x: 200, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('ddos') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('mal1') - 0.05, { set: 'stage', cast: { mr_teo: { x: 195, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('mal2') - 0.05, { set: 'room', cast: { priya: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('defend') - 0.05, { set: 'room', cast: { gate: { x: 200, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('encrule') - 0.05, { set: 'room', cast: { mr_teo: { x: 200, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('sym') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('asym') - 0.05, { set: 'stage', cast: { gate: { x: 195, y: 475, s: 0.96, mood: 'happy' } } });

  d.shake(at('encrule') + 0.12, 7);
  d.pop(phishRig, at('phish') + 0.06, end('phish') + 0.2, 775, 385);
  d.pop(atkSteps, at('attacks') + 0.08, end('attacks') + 0.2, 775, 385);
  d.pop(ddosRig, at('ddos') + 0.06, end('ddos') + 0.2, 775, 385);
  d.pop(malRig, at('mal1') + 0.06, end('mal1') + 0.2, 775, 385);
  d.pop(mal2Steps, at('mal2') + 0.08, end('mal2') + 0.2, 775, 385);
  d.pop(defSteps, at('defend') + 0.08, end('defend') + 0.2, 775, 385);
  d.pop(cEncRule, at('encrule') + 0.08, end('encrule') + 0.2, 775, 420);
  d.pop(stmpEnc, at('encrule') + 0.14, mid('encrule', 0.55), 775, 200);

  return t => {
    d.upd(t);
    if (t >= at('phish') && t < at('attacks')) {
      const p = clamp((t - at('phish')) / Math.max(0.1, end('phish') - at('phish')));
      op(phLeft, P(p, 0, 0.25, pop));
      op(phRight, P(p, 0.42, 0.25, pop));
    }
    if (t >= at('attacks') && t < at('ddos')) {
      const p = clamp((t - at('attacks')) / Math.max(0.1, end('attacks') - at('attacks')));
      atkSteps.step(1 + p * 4);
    }
    if (t >= at('ddos') && t < at('mal1')) {
      floodDots.forEach((dot, i) => {
        const f = ((t * 1.15) + i * 0.24) % 1;
        attr(dot, 'cx', lerp(-205, -52, f));
        op(dot, f < 0.9 ? 1 : 0);
      });
      const fg = (t * 0.65) % 1;
      attr(realDot, 'cx', lerp(-205, 174, fg));
    }
    if (t >= at('mal1') && t < at('mal2')) {
      const p = clamp((t - at('mal1')) / Math.max(0.1, end('mal1') - at('mal1')));
      malCols.forEach((cg, i) => op(cg, P(p, i * 0.28, 0.2, pop)));
    }
    if (t >= at('mal2') && t < at('defend')) {
      const p = clamp((t - at('mal2')) / Math.max(0.1, end('mal2') - at('mal2')));
      mal2Steps.step(1 + p * 3);
    }
    if (t >= at('defend') && t < at('encrule')) {
      const p = clamp((t - at('defend')) / Math.max(0.1, end('defend') - at('defend')));
      defSteps.step(1 + p * 4);
    }
    if (t >= at('encrule') && t < at('sym')) stmpEnc.set(P(t, at('encrule') + 0.14, 0.3, linear));

    const inVault = t >= at('sym') - 0.05;
    op(vault, inVault ? 1 : 0);
    if (!inVault) return;
    tr(vault, 775, 385);
    if (t < at('asym')) {
      setText(vaultHead, 'SYMMETRIC: FAST, BUT VULNERABLE KEY EXCHANGE');
      op(symLane, 1); op(asymLane, 0.25);
      symBg.setAttribute('stroke-width', '4.5');
      op(eveWarn, 0.55 + 0.45 * wave(t, 0.7));
      op(asymOrb, 0);
    } else {
      const p = clamp((t - at('asym')) / Math.max(0.1, end('asym') - at('asym')));
      setText(vaultHead, 'ASYMMETRIC: RECIPIENT PUBLIC KEY → RECIPIENT PRIVATE KEY');
      op(symLane, 0.25); op(asymLane, 1);
      symBg.setAttribute('stroke-width', '2.5');
      asymBg.setAttribute('stroke-width', '4.5');
      op(asymOrb, 1);
      attr(asymOrb, 'cx', lerp(-235, 235, ease(p)));
    }
  };
});

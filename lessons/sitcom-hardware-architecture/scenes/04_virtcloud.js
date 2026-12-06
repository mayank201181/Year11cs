/* Scene 4: Virtual memory & cloud storage.
   SHOWPIECE #4: Virtual Memory Paging Bridge & Disk Thrashing Meter
   (8 GiB Physical RAM + 3/4/3 GiB overflow -> inactive pages sliding BOTH WAYS across bridge
   to HDD/SSD Swap Space -> Disk Thrashing red spike) + Remote Data-Centre Cloud Rack Visual. */
scene('virtcloud', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('priya'); d.who('trace'); d.who('mr_teo'); d.who('gate'); d.who('bit');

  // SHOWPIECE #4: Virtual Memory Paging Bridge & Disk Thrashing Gauge
  const vmRig = G(d.fg);
  E('rect', { x: -376, y: -230, width: 752, height: 465, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.accent, 'stroke-width': 4 }, vmRig);
  const vmHead = T(vmRig, 0, -190, 'VIRTUAL MEMORY · PAGING BRIDGE', { size: 24, weight: 800, anchor: 'middle', fill: CS11.accent });
  const vmSub = T(vmRig, 0, -162, '10 GiB open (OS 3 + Editor 4 + Browser 3) on 8 GiB physical RAM', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // CPU badge above Physical RAM (proving CPU ONLY accesses RAM!)
  E('rect', { x: -346, y: -142, width: 224, height: 48, rx: 12, fill: '#064E3B', stroke: '#56D69B', 'stroke-width': 3 }, vmRig);
  T(vmRig, -234, -112, 'CPU (Direct RAM Bus)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(vmRig, -234, -94, -234, -56, { color: '#56D69B', width: 4 });
  arrow(vmRig, -206, -56, -206, -94, { color: '#56D69B', width: 4 });

  // Physical RAM box (left: x = -346 .. -122, y = -52 .. 124)
  E('rect', { x: -346, y: -52, width: 224, height: 176, rx: 14, fill: '#0F172A', stroke: '#22D3EE', 'stroke-width': 3.5 }, vmRig);
  T(vmRig, -234, -24, 'PHYSICAL RAM (8 GiB)', { size: 17, weight: 800, anchor: 'middle', fill: '#22D3EE' });
  E('rect', { x: -332, y: -8, width: 196, height: 34, rx: 7, fill: '#0284C7' }, vmRig);
  T(vmRig, -234, 15, 'OS · 3 GiB (Active)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -332, y: 34, width: 196, height: 36, rx: 7, fill: '#7C3AED' }, vmRig);
  T(vmRig, -234, 57, 'Editor · 4 GiB (Active)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -332, y: 78, width: 196, height: 34, rx: 7, fill: '#0E7490', stroke: '#FFE45C', 'stroke-width': 2 }, vmRig);
  const ramSlot3 = T(vmRig, -234, 100, 'Browser · 1 GiB (Active)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Two-way Paging Bridge arrows between RAM (x=-122) and Swap Space (x=122)
  arrow(vmRig, -112, 8, 114, 8, { color: '#F5B731', width: 5 });
  T(vmRig, 0, -24, 'SWAP INACTIVE OUT →', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(vmRig, 114, 76, -112, 76, { color: '#56D69B', width: 5 });
  T(vmRig, 0, 114, '← SWAP NEEDED BACK IN', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Animated Page tiles sliding on the two lanes
  const makePage = (lbl, fill) => {
    const pg = G(vmRig);
    E('rect', { x: -42, y: -16, width: 84, height: 32, rx: 8, fill, stroke: '#FFFFFF', 'stroke-width': 2 }, pg);
    T(pg, 0, 6, lbl, { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return pg;
  };
  const pageOut = makePage('PAGE B2', '#E11D48');
  const pageIn = makePage('PAGE B1', '#10B981');

  // Secondary Storage Swap Space (right: x = 122 .. 346, y = -52 .. 124)
  E('rect', { x: 122, y: -52, width: 224, height: 176, rx: 14, fill: '#0F172A', stroke: '#A78BFA', 'stroke-width': 3.5 }, vmRig);
  T(vmRig, 234, -24, 'HDD / SSD SWAP SPACE', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('rect', { x: 136, y: -8, width: 196, height: 36, rx: 7, fill: '#3B0764', stroke: '#A78BFA', 'stroke-width': 2 }, vmRig);
  T(vmRig, 234, 16, 'Inactive Page B2 (1 GiB)', { size: 14, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });
  E('rect', { x: 136, y: 36, width: 196, height: 36, rx: 7, fill: '#3B0764', stroke: '#A78BFA', 'stroke-width': 2 }, vmRig);
  T(vmRig, 234, 60, 'Inactive Page B3 (1 GiB)', { size: 14, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });
  T(vmRig, 234, 102, '✗ CPU CANNOT RUN HERE!', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Bottom Thrashing Meter inside vmRig
  E('rect', { x: -346, y: 140, width: 692, height: 78, rx: 14, fill: '#070D1D', stroke: '#334155', 'stroke-width': 2.5 }, vmRig);
  const thrLbl = T(vmRig, -326, 170, 'PAGING ACTIVITY: NORMAL (prevents Out-of-Memory crash)', { size: 17, weight: 800, fill: '#56D69B' });
  const thrBar = meter(vmRig, { w: 652, h: 22, color: '#56D69B' });
  tr(thrBar, -326, 184);

  const stmpRAM = cs11Stamp(d.fg, 'CPU ONLY READS RAM!', '#F5B731');

  // Line 4: Remote Physical Data-Centre Cloud Visual
  const cloudRig = G(d.fg);
  E('rect', { x: -370, y: -222, width: 740, height: 448, rx: 22, fill: 'rgba(11,16,32,0.97)', stroke: CS11.sky, 'stroke-width': 4 }, cloudRig);
  T(cloudRig, 0, -182, 'CLOUD STORAGE = REMOTE PHYSICAL SERVERS', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Left crossed-out myth
  E('rect', { x: -344, y: -146, width: 220, height: 266, rx: 16, fill: '#1E1B2E', stroke: '#EF4444', 'stroke-width': 3 }, cloudRig);
  T(cloudRig, -234, -110, '✗ THE MYTH', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('path', { d: 'M-278,-20 Q-298,-20 -298,-40 Q-298,-60 -276,-62 Q-268,-88 -238,-88 Q-208,-88 -198,-62 Q-176,-60 -176,-40 Q-176,-20 -196,-20 Z', fill: '#94A3B8', opacity: 0.45 }, cloudRig);
  const mythX = cross(cloudRig, 36, '#EF4444'); tr(mythX, -234, -52);
  T(cloudRig, -234, 34, '"Files float wirelessly', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(cloudRig, -234, 62, 'in the sky with NO', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(cloudRig, -234, 90, 'physical hard drives"', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Right truth: Two Mirrored Server Racks
  E('rect', { x: -102, y: -146, width: 446, height: 266, rx: 16, fill: '#071B29', stroke: '#56D69B', 'stroke-width': 3 }, cloudRig);
  T(cloudRig, 121, -110, '✓ THE HARDWARE REALITY', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const drawRack = (rx, label) => {
    const rg = G(cloudRig); tr(rg, rx, -16);
    E('rect', { x: -64, y: -66, width: 128, height: 140, rx: 10, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 2.5 }, rg);
    for (let i = 0; i < 4; i++) {
      E('rect', { x: -52, y: -52 + i * 30, width: 104, height: 20, rx: 4, fill: '#1E293B', stroke: '#475569', 'stroke-width': 1.5 }, rg);
      E('circle', { cx: -38, cy: -42 + i * 30, r: 4, fill: '#56D69B' }, rg);
      E('circle', { cx: -24, cy: -42 + i * 30, r: 4, fill: '#22D3EE' }, rg);
    }
    T(rg, 0, 98, label, { size: 16, weight: 800, anchor: 'middle', fill: '#A5F3FC' });
  };
  drawRack(24, 'Site A (HDD / SSD)');
  drawRack(218, 'Site B (Mirrored)');
  arrow(cloudRig, 94, -18, 148, -18, { color: '#FFE45C', width: 4 });
  T(cloudRig, 121, -38, 'Redundancy', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cloudRig, 0, 172, 'Managed by a third-party hosting provider · Accessed over the Internet', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Line 5: Public / Private / Hybrid Cloud
  const cModels = cs11Steps(d.fg, 'THREE CIE 0478 CLOUD MODELS', [
    ['PUBLIC', 'Shared third-party servers (**Google Drive, iCloud, Dropbox**)'],
    ['PRIVATE', 'Dedicated servers behind **one firm\'s own firewall**'],
    ['HYBRID', '**Sensitive data** on Private + scalable tasks on **Public**'],
  ], { w: 725, stroke: CS11.accent });

  // Line 6: Cloud Pros & Cons
  const cCloudPros = cs11Compare(d.fg,
    { title: 'CLOUD ADVANTAGES', body: '✓ Access **anywhere / any device**\n✓ Real-time **collaboration**\n✓ **No upfront** server hardware\n✓ **Scalable** + **off-site backups**', col: CS11.good },
    { title: 'CLOUD DISADVANTAGES', body: '✗ **Needs Internet** & bandwidth\n✗ **Recurring subscription** fees\n✗ **Third-party security / privacy**\n✗ Risk of provider shutdown!', col: CS11.bad },
    { w: 735 }
  );

  d.shot(0, { set: 'stage', cast: { priya: { x: 185, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('vm2') - 0.05, { set: 'stage', cast: { trace: { x: 185, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('thrash') - 0.05, { set: 'stage', cast: { mr_teo: { x: 185, y: 490, s: 0.94, mood: 'deadpan' } } })
    .shot(at('cloud1') - 0.05, { set: 'stage', cast: { gate: { x: 185, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('cloud2') - 0.05, { set: 'room', cast: { bit: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('cloudpros') - 0.05, { conf: 'priya', cast: { priya: { x: 245, y: 450, s: 1.02, mood: 'happy' } } });

  d.shake(at('thrash') + 0.12, 7);
  d.pop(stmpRAM, mid('vm2', 0.56), end('vm2') + 0.2, 995, 294, 0.56);
  d.pop(cloudRig, at('cloud1') + 0.08, end('cloud1') + 0.2, 770, 390);
  d.pop(cModels, at('cloud2') + 0.08, end('cloud2') + 0.2, 770, 385);
  d.pop(cCloudPros, at('cloudpros') + 0.08, end('cloudpros') + 0.25, 785, 385);

  return t => {
    d.upd(t);
    const inVM = t < at('cloud1') - 0.05;
    op(vmRig, inVM ? 1 : 0);
    if (inVM) {
      tr(vmRig, 770, 392);
      if (t < at('vm2') - 0.05) {
        setText(vmHead, 'VIRTUAL MEMORY · SWAPPING INACTIVE PAGES OUT');
        setText(vmSub, 'OS (3 GiB) + Editor (4 GiB) + Browser (3 GiB) = 10 GiB on 8 GiB RAM');
        const q = (t * 0.65) % 1;
        op(pageOut, 1); tr(pageOut, lerp(-92, 92, ease(q)), 6);
        op(pageIn, 0);
        setText(thrLbl, 'PAGING ACTIVITY: NORMAL (frees RAM — prevents crash!)');
        thrLbl.setAttribute('fill', '#56D69B');
        thrBar.set(0.32);
      } else if (t < at('thrash') - 0.05) {
        setText(vmHead, 'VIRTUAL MEMORY · BOTH DIRECTIONS REQUIRED!');
        setText(vmSub, 'Needed pages MUST swap BACK into RAM before the CPU can use them');
        const q = (t * 0.85) % 1;
        op(pageOut, 1); tr(pageOut, lerp(-92, 92, ease(q)), 6);
        op(pageIn, 1); tr(pageIn, lerp(92, -92, ease(q)), 78);
        setText(thrLbl, 'BIDIRECTIONAL PAGING: Swap out inactive → swap needed page BACK IN');
        thrLbl.setAttribute('fill', '#FFE45C');
        thrBar.set(0.55);
        if (t >= mid('vm2', 0.56)) stmpRAM.set(P(t, mid('vm2', 0.56), 0.3, linear));
      } else {
        setText(vmHead, 'DISK THRASHING! · EXCESSIVE PAGE SWAPPING');
        setText(vmSub, 'Fix: Install MORE physical RAM (or move swap from HDD to SSD)');
        const q = (t * 2.6) % 1;
        op(pageOut, 1); tr(pageOut, lerp(-92, 92, q), 6);
        op(pageIn, 1); tr(pageIn, lerp(92, -92, q), 78);
        setText(thrLbl, 'THRASHING POINT! System crawls · HDD heads wear · SSD cycles burn');
        thrLbl.setAttribute('fill', '#FF6B6B');
        thrBar.set(0.95);
        setText(ramSlot3, 'THRASHING! SWAP LOOP!');
      }
    }
    if (t >= at('cloud2') && t < at('cloudpros')) {
      const p = clamp((t - at('cloud2')) / Math.max(0.1, end('cloud2') - at('cloud2')));
      cModels.step(1 + p * 3.5);
    }
  };
});

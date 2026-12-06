/* Scene 3: Primary RAM/ROM & secondary storage.
   SHOWPIECE #3: Secondary Storage Physics Trio — Spinning Magnetic HDD Platters (concentric tracks/sectors),
   Optical Disc (single spiral track of pits & lands + 780/650/405 nm laser shift), and Solid-State SSD
   (NAND Flash Control Gate + Floating Gate trapping glowing e- electrons with ZERO moving parts!). */
scene('storage', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('priya'); d.who('gate'); d.who('bit'); d.who('trace');

  // Line 1: Primary Memory & Volatility
  const cPrimChip = chip(d.fg, 'PRIMARY MEMORY (RAM + ROM) = ONLY STORAGE DIRECTLY CPU-ADDRESSABLE', { size: 19, fill: '#0E7490', stroke: '#A5F3FC', sw: 2.5, color: '#FFFFFF' });
  const cVol = cs11Compare(d.fg,
    { title: 'VOLATILE (RAM)', body: 'Contents are **LOST**\nwhen power switches off\nFast read & write', col: CS11.bad },
    { title: 'NON-VOLATILE (ROM)', body: 'Contents are **RETAINED**\nwithout electrical power\nPermanent firmware', col: CS11.good },
    { w: 720 }
  );

  // Line 2: RAM vs ROM exact CIE wording
  const cRamRom = cs11Compare(d.fg,
    { title: 'RAM (8–64 GiB)', body: '**Volatile** · Read & Write\nHolds **currently running OS,**\n**programs & data in use**\n✗ NEVER "saved files"!', col: CS11.accent },
    { title: 'ROM (4–32 MiB)', body: '**Non-volatile** · Read-Only\nHolds **bootstrap loader /**\n**BIOS / start-up firmware**\nRuns POST & loads OS!', col: CS11.gold },
    { w: 730 }
  );

  // Line 3: DRAM vs SRAM
  const cDramSram = cs11Compare(d.fg,
    { title: 'DRAM (MAIN RAM)', body: '**1 capacitor + 1 transistor**\nCapacitors leak charge →\n**MUST constantly refresh!**\nCheaper & higher density', col: CS11.sky },
    { title: 'SRAM (CPU CACHE)', body: '**4–6 transistor flip-flops**\n**NO refreshing** needed!\nMuch **faster** & pricier\nUsed in **L1 / L2 / L3** cache', col: CS11.good },
    { w: 730 }
  );

  // SHOWPIECE #3: Secondary Storage Physics Trio (760 x 460)
  const trio = G(d.fg);
  E('rect', { x: -380, y: -230, width: 760, height: 465, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.accent, 'stroke-width': 4 }, trio);
  const trioHead = T(trio, 0, -190, 'SECONDARY STORAGE · NON-VOLATILE PHYSICS TRIO', { size: 23, weight: 800, anchor: 'middle', fill: CS11.accent });

  // Column 1: Magnetic HDD (cx = -246)
  const colHDD = G(trio); tr(colHDD, -246, 22);
  const hddBox = E('rect', { x: -114, y: -182, width: 228, height: 376, rx: 16, fill: '#070D1D', stroke: '#3B82F6', 'stroke-width': 3 }, colHDD);
  T(colHDD, 0, -150, 'MAGNETIC (HDD)', { size: 20, weight: 800, anchor: 'middle', fill: '#60A5FA' });
  const platter = G(colHDD); tr(platter, 0, -44);
  E('circle', { r: 72, fill: '#1E3A8A', stroke: '#60A5FA', 'stroke-width': 3 }, platter);
  E('circle', { r: 52, fill: 'none', stroke: '#93C5FD', 'stroke-width': 2, 'stroke-dasharray': '7 4' }, platter);
  E('circle', { r: 32, fill: 'none', stroke: '#93C5FD', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, platter);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    E('line', { x1: Math.cos(a) * 16, y1: Math.sin(a) * 16, x2: Math.cos(a) * 72, y2: Math.sin(a) * 72, stroke: '#3B82F6', 'stroke-width': 1.8 }, platter);
  }
  E('circle', { r: 16, fill: '#93C5FD', stroke: '#1E40AF', 'stroke-width': 2 }, platter);
  const rwArm = G(colHDD); tr(rwArm, 72, 18);
  E('line', { x1: 0, y1: 0, x2: -60, y2: -54, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, rwArm);
  E('circle', { cx: 0, cy: 0, r: 8, fill: '#EF4444' }, rwArm);
  E('circle', { cx: -60, cy: -54, r: 6, fill: '#FFE45C' }, rwArm);
  T(colHDD, 0, 62, 'Concentric tracks', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(colHDD, 0, 88, '& wedge sectors', { size: 17, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(colHDD, 0, 120, 'Electromagnet head', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(colHDD, 0, 150, '4–20 TiB · Cheap/TiB', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(colHDD, 0, 178, 'MOVING PARTS!', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Column 2: Optical (CD / DVD / Blu-ray) (cx = 0)
  const colOpt = G(trio); tr(colOpt, 0, 22);
  const optBox = E('rect', { x: -114, y: -182, width: 228, height: 376, rx: 16, fill: '#070D1D', stroke: '#A78BFA', 'stroke-width': 3 }, colOpt);
  T(colOpt, 0, -150, 'OPTICAL DISC', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const disc = G(colOpt); tr(disc, 0, -56);
  E('circle', { r: 60, fill: '#2E1065', stroke: '#A78BFA', 'stroke-width': 3 }, disc);
  E('path', { d: 'M14,0 A14,14 0 1 1 -14,0 A26,26 0 1 1 26,0 A38,38 0 1 1 -38,0 A50,50 0 1 1 50,0', fill: 'none', stroke: '#C4B5FD', 'stroke-width': 2 }, disc);
  E('circle', { r: 12, fill: '#070D1D', stroke: '#A78BFA', 'stroke-width': 2 }, disc);
  // Pits & lands + laser beam
  const laserLine = E('line', { x1: -24, y1: 6, x2: 0, y2: 34, stroke: '#EF4444', 'stroke-width': 4 }, colOpt);
  const laserRefl = E('line', { x1: 0, y1: 34, x2: 24, y2: 6, stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '4 3' }, colOpt);
  E('rect', { x: -78, y: 34, width: 32, height: 10, fill: '#A78BFA' }, colOpt);
  E('rect', { x: -46, y: 40, width: 26, height: 4, fill: '#4C1D95' }, colOpt);
  E('rect', { x: -20, y: 34, width: 40, height: 10, fill: '#A78BFA' }, colOpt);
  E('rect', { x: 20, y: 40, width: 26, height: 4, fill: '#4C1D95' }, colOpt);
  E('rect', { x: 46, y: 34, width: 32, height: 10, fill: '#A78BFA' }, colOpt);
  T(colOpt, 0, 70, 'Single spiral track', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(colOpt, 0, 96, 'Pits scatter · Lands reflect', { size: 15, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });
  const optSpec = T(colOpt, 0, 128, 'CD 700 MiB · DVD 4.7 GiB', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const optBlue = T(colOpt, 0, 154, 'Blu-ray 25 GiB (405 nm)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(colOpt, 0, 178, 'SHORTER BLUE LASER!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column 3: Solid-State SSD (cx = +246)
  const colSSD = G(trio); tr(colSSD, 246, 22);
  const ssdBox = E('rect', { x: -114, y: -182, width: 228, height: 376, rx: 16, fill: '#070D1D', stroke: '#10B981', 'stroke-width': 3 }, colSSD);
  T(colSSD, 0, -150, 'SOLID-STATE (SSD)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Control Gate + Insulated Oxide + Floating Gate + Source/Drain
  E('rect', { x: -72, y: -116, width: 144, height: 34, rx: 7, fill: '#059669', stroke: '#6EE7B7', 'stroke-width': 2.5 }, colSSD);
  T(colSSD, 0, -93, 'Control Gate', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -82, y: -74, width: 164, height: 64, rx: 8, fill: 'rgba(16,185,129,0.14)', stroke: '#34D399', 'stroke-width': 2, 'stroke-dasharray': '5 3' }, colSSD);
  E('rect', { x: -64, y: -62, width: 128, height: 40, rx: 7, fill: '#854D0E', stroke: '#FFE45C', 'stroke-width': 2.5 }, colSSD);
  T(colSSD, 0, -36, 'Floating Gate', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -84, y: 0, width: 64, height: 30, rx: 6, fill: '#065F46', stroke: '#34D399', 'stroke-width': 2 }, colSSD);
  T(colSSD, -52, 20, 'Source', { size: 14, weight: 700, anchor: 'middle', fill: '#A7F3D0' });
  E('rect', { x: 20, y: 0, width: 64, height: 30, rx: 6, fill: '#065F46', stroke: '#34D399', 'stroke-width': 2 }, colSSD);
  T(colSSD, 52, 20, 'Drain', { size: 14, weight: 700, anchor: 'middle', fill: '#A7F3D0' });
  // Animated tunnelling electrons (e-)
  const electrons = [-34, 0, 34].map(ex => {
    const eg = G(colSSD);
    E('circle', { r: 10, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 2 }, eg);
    T(eg, 0, 4, 'e−', { size: 12, weight: 800, anchor: 'middle', fill: '#1E293B' });
    return { eg, ex };
  });
  T(colSSD, 0, 62, 'NAND Flash cells', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(colSSD, 0, 88, 'Traps e− without power', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(colSSD, 0, 120, 'Silent · Shockproof · Fast', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(colSSD, 0, 148, 'Finite write/erase cycles', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(colSSD, 0, 178, 'ZERO MOVING PARTS!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Line 7: IEC Worked Calculation
  const cIEC = cs11Steps(d.fg, 'IEC BACKUP CALCULATION (1 GiB = 1,024 MiB)', [
    ['TOTAL MiB', '128 RAW photos × 32 MiB = **4,096 MiB**'],
    ['TO GiB', '4,096 ÷ 1,024 = **4 GiB** (gibb-ee-bytes)'],
    ['MEDIA', '16 GiB **USB Flash (SSD)** beats 4.7 GiB DVD'],
    ['WHY USB?', '**Zero moving parts**, scratch-proof, faster!'],
  ], { w: 720, stroke: CS11.gold });

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('ramrom') - 0.05, { set: 'room', cast: { priya: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('dramsram') - 0.05, { set: 'stage', cast: { gate: { x: 185, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('hdd') - 0.05, { set: 'stage', cast: { bit: { x: 185, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('optical') - 0.05, { set: 'stage', cast: { trace: { x: 185, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ssd') - 0.05, { set: 'stage', cast: { bit: { x: 185, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('iec') - 0.05, { conf: 'priya', cast: { priya: { x: 245, y: 450, s: 1.02, mood: 'happy' } } });

  d.pop(cPrimChip, at('primary') + 0.06, end('primary') + 0.2, 770, 200);
  d.pop(cVol, at('primary') + 0.12, end('primary') + 0.2, 770, 410);
  d.pop(cRamRom, at('ramrom') + 0.08, end('ramrom') + 0.2, 770, 385);
  d.pop(cDramSram, at('dramsram') + 0.08, end('dramsram') + 0.2, 770, 385);
  d.pop(cIEC, at('iec') + 0.08, end('iec') + 0.25, 785, 385);

  return t => {
    d.upd(t);
    const inTrio = t >= at('hdd') - 0.05 && t < at('iec') - 0.05;
    op(trio, inTrio ? 1 : 0);
    if (inTrio) {
      tr(trio, 770, 392);
      // Spin platter & optical disc continuously
      tr(platter, 0, -44, 1, (t * 90) % 360);
      tr(rwArm, 72, 18, 1, Math.sin(t * 3.5) * 14);
      tr(disc, 0, -56, 1, (t * 65) % 360);

      const isHDD = t < at('optical') - 0.05;
      const isOpt = !isHDD && t < at('ssd') - 0.05;
      const isSSD = !isHDD && !isOpt;

      op(colHDD, isHDD ? 1 : 0.42);
      op(colOpt, isOpt ? 1 : 0.42);
      op(colSSD, isSSD ? 1 : 0.42);
      hddBox.setAttribute('stroke', isHDD ? '#FFE45C' : '#3B82F6');
      optBox.setAttribute('stroke', isOpt ? '#FFE45C' : '#A78BFA');
      ssdBox.setAttribute('stroke', isSSD ? '#FFE45C' : '#10B981');

      if (isHDD) setText(trioHead, 'SECONDARY STORAGE · MAGNETIC HDD PLATTERS');
      else if (isOpt) {
        const p = clamp((t - at('optical')) / Math.max(0.1, end('optical') - at('optical')));
        const blue = p > 0.52;
        setText(trioHead, blue ? 'OPTICAL · 405 nm BLUE-VIOLET LASER = TIGHTER PITS!' : 'OPTICAL · SINGLE SPIRAL TRACK OF PITS & LANDS');
        laserLine.setAttribute('stroke', blue ? '#38BDF8' : '#EF4444');
        laserRefl.setAttribute('stroke', blue ? '#60A5FA' : '#FCA5A5');
      } else {
        setText(trioHead, 'SOLID-STATE (SSD) · FLOATING GATE + ZERO MOVING PARTS!');
      }

      // Animate electrons tunnelling into Floating Gate during SSD
      const pSSD = isSSD ? clamp((t - at('ssd')) / Math.max(0.1, end('ssd') - at('ssd'))) : 0.8;
      electrons.forEach(({ eg, ex }, i) => {
        const q = isSSD ? clamp((pSSD - i * 0.14) * 2.2) : 1;
        const ey = lerp(10, -42, easeOut(q)) + Math.sin(t * 5 + i) * 2.5;
        tr(eg, ex, ey);
      });
    }
    if (t >= at('iec')) {
      const p = clamp((t - at('iec')) / Math.max(0.1, end('iec') - at('iec')));
      cIEC.step(1 + p * 4.5);
    }
  };
});

/* Scene 1: System vs Application Software, OS Functions & Interrupts.
   Showpiece A: Software Boot Hierarchy (Hardware -> Firmware/ROM -> OS in RAM -> Applications).
   Showpiece B: Live CPU Interrupt & ISR Handshake Rig (F-P-S-I-R with animated PC/ACC pushing to RAM Stack). */
scene('os', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('bit'); d.who('priya'); d.who('trace'); d.who('gate');

  // 1. System vs Application Software compare + no brand names pill
  const cStack = cs11Compare(d.fg,
    { title: 'SYSTEM SOFTWARE', body: 'Manages **hardware** & platform\n• **Operating System (OS)**\n• Utilities, Drivers, Translators', col: CS11.accent },
    { title: 'APPLICATION SOFTWARE', body: 'Performs **user tasks**\n• Word processor, Spreadsheet\n• Web browser (**no brand names!**)', col: CS11.good },
    { w: 740 }
  );

  // 2. SHOWPIECE A: Boot-Up Software Hierarchy Stack
  const bootRig = G(d.fg);
  E('rect', { x: -370, y: -220, width: 740, height: 440, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.accent, 'stroke-width': 4 }, bootRig);
  T(bootRig, 0, -176, 'SOFTWARE STACK · BOOT SEQUENCE (ROM → RAM)', { size: 23, weight: 800, anchor: 'middle', fill: CS11.accent });
  const bootLayers = [
    ['APPLICATION SOFTWARE', 'Word processor, browser, games (User Tasks)', '#38BDF8', '#0C2D48'],
    ['SYSTEM SOFTWARE (OS + UTILITIES)', 'OS kernel copied from SSD into volatile RAM', '#56D69B', '#0E3325'],
    ['FIRMWARE / BOOTLOADER (ROM)', 'Non-volatile BIOS / UEFI runs POST self-checks', '#F5B731', '#3B2806'],
    ['PHYSICAL HARDWARE', 'CPU, empty RAM, SSD, Keyboard, NIC', '#94A3B8', '#1E293B'],
  ].map(([title, sub, col, bg], i) => {
    const lg = G(bootRig); tr(lg, -24, -104 + i * 86);
    const box = E('rect', { x: -290, y: -32, width: 580, height: 68, rx: 14, fill: bg, stroke: col, 'stroke-width': 3 }, lg);
    T(lg, 0, -4, title, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(lg, 0, 22, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { lg, box, col };
  });
  // Rising boot arrow on right side of stack
  const bootTrack = E('line', { x1: 306, y1: 158, x2: 306, y2: -102, stroke: '#334155', 'stroke-width': 8, 'stroke-linecap': 'round' }, bootRig);
  const bootPulse = E('circle', { cx: 306, cy: 158, r: 15, fill: '#FFE45C', stroke: '#0B1020', 'stroke-width': 3 }, bootRig);
  T(bootRig, 306, 194, 'BOOT', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. GUI vs CLI compare
  const cHci = cs11Compare(d.fg,
    { title: 'GUI (WIMP)', body: '**Windows, Icons, Menus, Pointers**\n• Intuitive, no syntax to memorise\n• Uses **more RAM & CPU**', col: CS11.accent },
    { title: 'CLI (COMMAND LINE)', body: 'User types **exact text commands**\n• **Low memory & faster**\n• Direct, scriptable admin control', col: CS11.gold },
    { w: 740 }
  );

  // 4. Five more OS functions steps
  const osSteps = cs11Steps(d.fg, 'FIVE MORE CORE OPERATING SYSTEM FUNCTIONS', [
    ['MEMORY', 'Allocates **RAM** & virtual memory cleanly'],
    ['MULTITASK', 'Gives CPU **time slices** by priority'],
    ['DRIVERS', 'Translates OS calls for **peripherals**'],
    ['FILES', 'Creates, saves, moves files & **permissions**'],
    ['SECURITY', 'Manages **logins**, roles & firewall rules'],
  ], { w: 745, stroke: CS11.accent });

  // 5. Hardware vs Software Interrupts compare
  const cIntDef = cs11Compare(d.fg,
    { title: 'HARDWARE INTERRUPT', body: 'Sent by an **external device**\n• Keyboard key press (**k**)\n• Printer **paper jam** / out of paper', col: CS11.gold },
    { title: 'SOFTWARE INTERRUPT', body: 'Triggered by a **running program**\n• **Division by zero** error\n• Two tasks clashing in **RAM**', col: CS11.violet },
    { w: 740 }
  );
  const intBanner = chip(d.fg, 'INTERRUPT = Signal pausing CPU (avoids constant polling!)', { size: 22, fill: 'rgba(11,16,32,0.95)', stroke: CS11.accent, sw: 3, color: '#FFE45C' });

  // 6. SHOWPIECE B: Live CPU Interrupt & ISR Handshake Rig (F-P-S-I-R)
  const isrRig = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 24, fill: 'rgba(11,16,32,0.96)', stroke: CS11.good, 'stroke-width': 4 }, isrRig);
  T(isrRig, 0, -188, 'CPU INTERRUPT & ISR HANDSHAKE (F-P-S-I-R)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: CPU & Current FDE Cycle
  E('rect', { x: -348, y: -154, width: 228, height: 244, rx: 16, fill: '#0F172A', stroke: CS11.accent, 'stroke-width': 3 }, isrRig);
  T(isrRig, -234, -124, 'CPU REGISTERS', { size: 20, weight: 800, anchor: 'middle', fill: CS11.accent });
  const fdeBar = meter(isrRig, { w: 184, h: 18, color: '#22D3EE', label: 'Current FDE Cycle', labelSize: 17, labelFill: '#CBD5E1' });
  tr(fdeBar, -326, -82);
  const cpuStatus = T(isrRig, -234, 68, 'Running Video App', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Middle box: RAM Stack (LIFO)
  E('rect', { x: -94, y: -154, width: 196, height: 244, rx: 16, fill: '#0F172A', stroke: CS11.violet, 'stroke-width': 3 }, isrRig);
  T(isrRig, 4, -124, 'RAM STACK', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(isrRig, 4, -98, '(Saved State)', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  for (let k = 0; k < 3; k++) E('rect', { x: -74, y: -74 + k * 50, width: 156, height: 40, rx: 8, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, isrRig);

  // Right box: Priority Queue + ISR Handler
  const priBox = E('rect', { x: 126, y: -154, width: 224, height: 102, rx: 16, fill: '#0F172A', stroke: '#F5B731', 'stroke-width': 3 }, isrRig);
  T(isrRig, 238, -124, 'INTERRUPT QUEUE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const priTxt = T(isrRig, 238, -92, 'Printer: Out of Paper', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const priBadge = T(isrRig, 238, -66, 'Priority: HIGHER!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const isrBox = E('rect', { x: 126, y: -32, width: 224, height: 122, rx: 16, fill: '#0F172A', stroke: '#475569', 'stroke-width': 3 }, isrRig);
  T(isrRig, 238, 0, 'ISR HANDLER', { size: 20, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const isrTxt1 = T(isrRig, 238, 34, 'Waiting...', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const isrTxt2 = T(isrRig, 238, 62, '', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Animated register packet (PC + ACC) moving between CPU (-234, -18) and RAM Stack (4, 0)
  const regPkt = G(isrRig);
  E('rect', { x: -72, y: -42, width: 144, height: 84, rx: 10, fill: 'rgba(139,92,246,0.3)', stroke: '#C4B5FD', 'stroke-width': 3 }, regPkt);
  T(regPkt, 0, -10, 'PC  ·  ACC', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(regPkt, 0, 20, 'MAR · MDR', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C' });

  // 5-Step F-P-S-I-R bottom bar
  const steps5 = ['F: Finish FDE', 'P: Priority', 'S: Save Stack', 'I: Run ISR', 'R: Restore'].map((lbl, i) => {
    const sg = G(isrRig); tr(sg, -288 + i * 144, 146);
    const b = E('rect', { x: -66, y: -24, width: 132, height: 48, rx: 10, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2.5 }, sg);
    const tx = T(sg, 0, 7, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
    return { b, tx };
  });
  const isrCaption = T(isrRig, 0, 204, '', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Nested Interrupt LIFO card
  const cNested = cs11Card(d.fg, '**NESTED INTERRUPTS (LIFO STACK):**\n1. Video app paused → snapshot pushed to stack\n2. Critical **power-fail** arrives → 2nd snapshot pushed **on top**\n3. Power-fail ISR runs first → pops back down **in reverse order**!', { w: 710, size: 26, stroke: CS11.violet, tab: 'WHY A STACK?', tabCol: '#6D28D9', boldFill: '#C4B5FD' });

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('boot') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('hci') - 0.05, { set: 'room', cast: { priya: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('osjobs') - 0.05, { set: 'room', cast: { mr_teo: { x: 200, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('intdef') - 0.05, { set: 'stage', cast: { bit: { x: 195, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('isr1') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('isr2') - 0.05, { set: 'stage', cast: { trace: { x: 195, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('nested') - 0.05, { conf: 'gate', cast: { gate: { x: 255, y: 445, s: 1.04, mood: 'smug' } } });

  d.pop(cStack, at('stack') + 0.08, end('stack') + 0.2, 775, 380);
  d.pop(bootRig, at('boot') + 0.06, end('boot') + 0.2, 775, 385);
  d.pop(cHci, at('hci') + 0.08, end('hci') + 0.2, 775, 380);
  d.pop(osSteps, at('osjobs') + 0.08, end('osjobs') + 0.2, 775, 385);
  d.pop(intBanner, at('intdef') + 0.08, end('intdef') + 0.2, 775, 190);
  d.pop(cIntDef, at('intdef') + 0.14, end('intdef') + 0.2, 775, 415);
  d.pop(cNested, at('nested') + 0.08, end('nested') + 0.25, 785, 385);

  return t => {
    d.upd(t);
    // Boot pulse animation
    if (t >= at('boot') && t < at('hci')) {
      const p = clamp((t - at('boot')) / Math.max(0.1, end('boot') - at('boot')));
      attr(bootPulse, 'cy', lerp(158, -102, ease(p)));
      const activeIdx = 3 - Math.min(3, Math.floor(p * 4));
      bootLayers.forEach((L, i) => {
        L.box.setAttribute('stroke-width', i === activeIdx ? '5' : '2.5');
        op(L.lg, i >= activeIdx ? 1 : 0.45);
      });
    }
    // OS 5-step reveal
    if (t >= at('osjobs') && t < at('intdef')) {
      const p = clamp((t - at('osjobs')) / Math.max(0.1, end('osjobs') - at('osjobs')));
      osSteps.step(1 + p * 5);
    }
    // Live ISR Handshake Rig
    const inIsr = t >= at('isr1') - 0.05 && t < at('nested') - 0.05;
    op(isrRig, inIsr ? 1 : 0);
    if (!inIsr) return;
    tr(isrRig, 775, 385);

    let stage = 0;
    if (t < at('isr2')) {
      const p = clamp((t - at('isr1')) / Math.max(0.1, end('isr1') - at('isr1')));
      stage = p < 0.55 ? 0 : 1;
      fdeBar.set(clamp(p / 0.55));
      tr(regPkt, -234, -4);
      setText(cpuStatus, p < 0.55 ? 'Finishing FDE cycle...' : 'Checking priority...');
      op(priBadge, p >= 0.55 ? 1 : 0);
      isrBox.setAttribute('stroke', '#475569');
      setText(isrTxt1, 'Standby');
      setText(isrTxt2, '');
      setText(isrCaption, stage === 0 ? '1. Finish current FDE cycle (never stop mid-instruction!)' : '2. Check priority: Printer interrupt > current task!');
    } else {
      const p = clamp((t - at('isr2')) / Math.max(0.1, end('isr2') - at('isr2')));
      fdeBar.set(1);
      op(priBadge, 1);
      if (p < 0.34) {
        stage = 2;
        const m = ease(p / 0.34);
        tr(regPkt, lerp(-234, 4, m), lerp(-4, 16, m));
        setText(cpuStatus, 'Saving PC, ACC...');
        isrBox.setAttribute('stroke', '#475569');
        setText(isrTxt1, 'Loading ISR...');
        setText(isrTxt2, '');
        setText(isrCaption, '3. Push registers (PC, ACC, MAR, MDR) onto Stack in RAM!');
      } else if (p < 0.72) {
        stage = 3;
        tr(regPkt, 4, 16);
        setText(cpuStatus, 'PC → ISR Address');
        isrBox.setAttribute('stroke', '#56D69B');
        setText(isrTxt1, 'Alert: Out of Paper!');
        setText(isrTxt2, 'ISR Executing...');
        setText(isrCaption, '4. Execute Interrupt Service Routine (ISR)!');
      } else {
        stage = 4;
        const m = ease((p - 0.72) / 0.28);
        tr(regPkt, lerp(4, -234, m), lerp(16, -4, m));
        setText(cpuStatus, 'Video App Resumed!');
        isrBox.setAttribute('stroke', '#475569');
        setText(isrTxt1, 'ISR Complete');
        setText(isrTxt2, 'Control returned');
        setText(isrCaption, '5. Restore registers from RAM stack — resume seamlessly!');
      }
    }
    steps5.forEach((s, i) => {
      const on = i <= stage, cur = i === stage;
      s.b.setAttribute('stroke', cur ? '#FFE45C' : (on ? '#56D69B' : '#334155'));
      s.b.setAttribute('fill', cur ? 'rgba(245,183,49,0.22)' : (on ? 'rgba(86,214,155,0.12)' : '#0F172A'));
      s.tx.setAttribute('fill', cur ? '#FFE45C' : (on ? '#56D69B' : '#64748B'));
    });
  };
});

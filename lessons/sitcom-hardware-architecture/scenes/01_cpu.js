/* Scene 1: Von Neumann CPU & the FDE cycle.
   SHOWPIECE #1: Von Neumann CPU Blueprint with glowing animated Fetch-Decode-Execute pulses
   cycling PC -> MAR -> Address Bus (1-way) -> RAM -> Data Bus (2-way) -> MDR -> CIR -> CU/ALU/ACC
   and live register trace for PC=200, ACC=15, 200: ADD 205, 205: 9 -> ACC=24. */
scene('cpu', S => {
  const { at, end, mid } = S;
  const d = cs11Director(S);

  d.add('room', cs11Room(d.bg));
  d.add('stage', cs11StageBg(d.bg));
  d.who('mr_teo'); d.who('trace'); d.who('bit'); d.who('gate'); d.who('priya');

  // Line 1: ENIAC vs Von Neumann Stored-Program Concept
  const cStored = cs11Compare(d.fg,
    { title: '1940s ENIAC (FIXED)', body: 'Rewired with **plugboards**\nTook **days** per new task\nNo stored program in RAM', col: CS11.bad },
    { title: '1945 VON NEUMANN', body: '**Stored-program concept**\n**Instructions + Data** share\nthe **same RAM** & buses!', col: CS11.good },
    { w: 730 }
  );

  // SHOWPIECE #1: Bespoke Animated Von Neumann CPU Blueprint
  const rig = G(d.fg);
  E('rect', { x: -380, y: -232, width: 760, height: 472, rx: 24, fill: 'rgba(11,16,32,0.97)', stroke: CS11.accent, 'stroke-width': 4 }, rig);
  const rigHead = T(rig, 0, -192, 'VON NEUMANN CPU BLUEPRINT', { size: 24, weight: 800, anchor: 'middle', fill: CS11.accent });
  const rigSub = T(rig, 0, -162, 'Registers, CU, ALU & System Buses linked to shared RAM', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // CPU container (left: -356 .. -56, y: -142 .. 138)
  E('rect', { x: -356, y: -142, width: 300, height: 280, rx: 16, fill: 'rgba(30,58,138,0.22)', stroke: '#3B82F6', 'stroke-width': 3 }, rig);
  T(rig, -342, -118, 'CPU (Microprocessor)', { size: 17, weight: 800, fill: '#93C5FD' });

  const makeBox = (x, y, w, h, fill, stroke, label, sub, valInit) => {
    const g = G(rig); tr(g, x, y);
    const r = E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill, stroke, 'stroke-width': 2.5 }, g);
    const t1 = T(g, 0, sub ? -8 : (valInit !== undefined ? -6 : 6), label, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    const t2 = sub ? T(g, 0, 14, sub, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }) : null;
    const tv = valInit !== undefined ? T(g, 0, 18, valInit, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' }) : null;
    return { g, r, t1, t2, tv, baseStroke: stroke, baseFill: fill };
  };

  // CU & ALU + ACC (left column inside CPU: x = -282)
  const bCU = makeBox(-282, -68, 128, 72, '#172554', '#60A5FA', 'CU', 'Decode · Clock');
  const bALU = makeBox(-282, 46, 128, 126, '#052E16', '#34D399', 'ALU', '');
  T(bALU.g, 0, -34, 'ALU', { size: 18, weight: 800, anchor: 'middle', fill: '#6EE7B7' });
  setText(bALU.t1, '');
  T(bALU.g, 0, -14, 'Maths & Logic', { size: 13, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  const bACC = makeBox(-282, 74, 108, 48, '#064E3B', '#56D69B', 'ACC', null, '15');

  // 4 Register stack (right column inside CPU: x = -134)
  const bPC = makeBox(-134, -84, 134, 48, '#2E1F08', '#F5B731', 'PC (Next)', null, '200');
  const bMAR = makeBox(-134, -24, 134, 48, '#2E1F08', '#F5B731', 'MAR (Addr)', null, '—');
  const bMDR = makeBox(-134, 36, 134, 48, '#2E1F08', '#F5B731', 'MDR (Data)', null, '—');
  const bCIR = makeBox(-134, 96, 134, 48, '#2E1F08', '#F5B731', 'CIR (Curr)', null, '—');

  // RAM container (right: x = 166 .. 356, y = -142 .. 138)
  E('rect', { x: 166, y: -142, width: 190, height: 280, rx: 16, fill: 'rgba(88,28,135,0.25)', stroke: '#A78BFA', 'stroke-width': 3 }, rig);
  T(rig, 261, -112, 'RAM', { size: 22, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(rig, 261, -90, 'Instructions & Data', { size: 14, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });
  const ram200 = makeBox(261, -46, 162, 42, '#1E1B4B', '#8B5CF6', '200: ADD 205', null);
  const ram201 = makeBox(261, 10, 162, 42, '#1E1B4B', '#6D28D9', '201: SUB 206', null);
  const ram205 = makeBox(261, 66, 162, 42, '#1E1B4B', '#8B5CF6', '205: 9', null);
  T(rig, 261, 118, 'Shared Main Memory', { size: 13, weight: 700, anchor: 'middle', fill: '#A78BFA', font: FB });

  // Three System Buses between CPU (x=-56) and RAM (x=166)
  // 1. Address Bus (y=-24, UNIDIRECTIONAL -> only!)
  const busAddr = E('line', { x1: -56, y1: -24, x2: 154, y2: -24, stroke: '#EF4444', 'stroke-width': 5 }, rig);
  E('polygon', { points: '164,-24 148,-33 148,-15', fill: '#EF4444' }, rig);
  const lblAddr = T(rig, 55, -36, 'Address Bus (→ 1-way)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 2. Data Bus (y=36, BIDIRECTIONAL <->)
  const busData = E('line', { x1: -44, y1: 36, x2: 154, y2: 36, stroke: '#22D3EE', 'stroke-width': 5 }, rig);
  E('polygon', { points: '164,36 148,27 148,45', fill: '#22D3EE' }, rig);
  E('polygon', { points: '-54,36 -38,27 -38,45', fill: '#22D3EE' }, rig);
  const lblData = T(rig, 55, 24, 'Data Bus (↔ 2-way)', { size: 15, weight: 800, anchor: 'middle', fill: '#A5F3FC' });

  // 3. Control Bus (y=108, BIDIRECTIONAL <->)
  const busCtrl = E('line', { x1: -44, y1: 108, x2: 154, y2: 108, stroke: '#A78BFA', 'stroke-width': 5 }, rig);
  E('polygon', { points: '164,108 148,99 148,117', fill: '#A78BFA' }, rig);
  E('polygon', { points: '-54,108 -38,99 -38,117', fill: '#A78BFA' }, rig);
  const lblCtrl = T(rig, 55, 96, 'Control Bus (↔ 2-way)', { size: 15, weight: 800, anchor: 'middle', fill: '#DDD6FE' });

  // Animated signal orbs on the 3 buses
  const orbAddr = E('circle', { cx: 0, cy: -24, r: 9, fill: '#FFE45C', stroke: '#EF4444', 'stroke-width': 3 }, rig);
  const orbData = E('circle', { cx: 0, cy: 36, r: 9, fill: '#FFFFFF', stroke: '#22D3EE', 'stroke-width': 3 }, rig);
  const orbCtrl = E('circle', { cx: 0, cy: 108, r: 9, fill: '#DDD6FE', stroke: '#7C3AED', 'stroke-width': 3 }, rig);

  // Bottom readout panel inside rig
  E('rect', { x: -356, y: 150, width: 712, height: 76, rx: 14, fill: '#070D1D', stroke: '#334155', 'stroke-width': 2.5 }, rig);
  const status1 = T(rig, 0, 182, '', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const status2 = T(rig, 0, 212, '', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const hi = (box, on, col) => {
    box.r.setAttribute('stroke', on ? (col || '#FFE45C') : box.baseStroke);
    box.r.setAttribute('stroke-width', on ? 4.5 : 2.5);
    box.r.setAttribute('fill', on ? 'rgba(245,183,49,0.28)' : box.baseFill);
  };
  const resetBoxes = () => [bCU, bALU, bACC, bPC, bMAR, bMDR, bCIR, ram200, ram201, ram205].forEach(b => hi(b, false));

  d.shot(0, { set: 'room', cast: { mr_teo: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('regs') - 0.05, { set: 'stage', cast: { trace: { x: 185, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('buses') - 0.05, { set: 'stage', cast: { bit: { x: 185, y: 470, s: 0.98, mood: 'happy' } } })
    .shot(at('fde1') - 0.05, { set: 'stage', cast: { trace: { x: 185, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('fde2') - 0.05, { set: 'stage', cast: { gate: { x: 185, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('traceex') - 0.05, { set: 'stage', cast: { priya: { x: 185, y: 490, s: 0.94, mood: 'happy' } } });

  d.pop(cStored, at('stored') + 0.08, end('stored') + 0.2, 770, 380);

  return t => {
    d.upd(t);
    const showRig = t >= at('regs') - 0.05;
    op(rig, showRig ? 1 : 0);
    if (!showRig) return;
    tr(rig, 770, 392);
    resetBoxes();
    op(orbAddr, 0); op(orbData, 0); op(orbCtrl, 0);

    if (t < at('buses') - 0.05) {
      // Spotlight CU, ALU, PC, MAR, MDR, CIR, ACC in sequence
      setText(rigHead, 'VON NEUMANN CPU · CU, ALU & FIVE REGISTERS');
      setText(rigSub, 'Registers = tiny, ultra-fast internal memory slots inside the CPU');
      const p = clamp((t - at('regs')) / Math.max(0.1, end('regs') - at('regs')));
      const seq = [bCU, bALU, bPC, bMAR, bMDR, bCIR, bACC];
      const idx = Math.min(seq.length - 1, Math.floor(p * seq.length));
      hi(seq[idx], true, '#FFE45C');
      setText(bPC.tv, 'Next Addr'); setText(bMAR.tv, 'Curr Addr'); setText(bMDR.tv, 'Data/Instr'); setText(bCIR.tv, 'Curr Instr'); setText(bACC.tv, 'ALU Res');
      const notes = [
        ['CU (Control Unit): decodes instructions, holds clock, sends control signals', 'Coordinates every component across the Control Bus'],
        ['ALU (Arithmetic & Logic Unit): +, −, shifts, AND, OR, NOT, comparisons', 'Paired with the Accumulator (ACC) for intermediate results'],
        ['PC (Program Counter): memory address of the NEXT instruction', 'Trap alert: NEVER write "counts executed instructions"!'],
        ['MAR (Memory Address Register): address currently read or written', 'Sends addresses one-way along the Address Bus to RAM'],
        ['MDR (Memory Data Register): data/instruction just fetched or waiting to write', 'Connected two-way to RAM via the Data Bus'],
        ['CIR (Current Instruction Register): holds CURRENT instruction being decoded', 'Split by the CU into Opcode (operation) + Operand (data/addr)'],
        ['ACC (Accumulator): temporarily stores intermediate ALU results', 'Inside/paired with the ALU during Execute!'],
      ];
      setText(status1, notes[idx][0]);
      setText(status2, notes[idx][1]);
    } else if (t < at('fde1') - 0.05) {
      // Buses: A-One, D-Two, C-Two + 16-bit = 64 KiB
      setText(rigHead, 'THREE SYSTEM BUSES · HOOK: A-ONE, D-TWO, C-TWO');
      setText(rigSub, 'ONLY Address Bus is unidirectional (→); Data & Control are bidirectional (↔)');
      setText(bPC.tv, '200'); setText(bMAR.tv, '200'); setText(bMDR.tv, 'Data'); setText(bCIR.tv, 'Instr'); setText(bACC.tv, '15');
      const cyc = (t * 0.85) % 1;
      op(orbAddr, 1); attr(orbAddr, 'cx', lerp(-48, 146, cyc));
      op(orbData, 1); attr(orbData, 'cx', lerp(-42, 146, Math.abs(Math.sin(t * 2.2))));
      op(orbCtrl, 1); attr(orbCtrl, 'cx', lerp(146, -42, Math.abs(Math.sin(t * 1.8 + 1))));
      hi(bMAR, true, '#EF4444'); hi(bMDR, true, '#22D3EE'); hi(bCU, true, '#A78BFA');
      setText(status1, 'Address (1-way →)  ·  Data (2-way ↔)  ·  Control (2-way ↔)');
      setText(status2, '16-bit Address Bus: 2¹⁶ = 65,536 bytes ÷ 1,024 = 64 KiB directly addressable!');
    } else if (t < at('fde2') - 0.05) {
      // FDE Fetch steps 1..4 animated
      setText(rigHead, 'FETCH: PLEASE MAKE MY COFFEE IMMEDIATELY');
      setText(rigSub, 'PC → MAR → Address Bus (+ READ) → RAM → Data Bus → MDR → CIR; PC ← PC + 1');
      const p = clamp((t - at('fde1')) / Math.max(0.1, end('fde1') - at('fde1')));
      setText(bPC.tv, p > 0.78 ? '201' : '200');
      setText(bMAR.tv, p > 0.12 ? '200' : '—');
      setText(bMDR.tv, p > 0.56 ? 'ADD 205' : '—');
      setText(bCIR.tv, p > 0.78 ? 'ADD 205' : '—');
      setText(bACC.tv, '15');
      if (p < 0.25) {
        hi(bPC, true, '#FFE45C'); hi(bMAR, true, '#FFE45C');
        setText(status1, 'Step 1 (Fetch): Copy next instruction address from PC → MAR');
        setText(status2, 'PC (200) copied into MAR (200)');
      } else if (p < 0.52) {
        hi(bMAR, true, '#EF4444'); hi(bCU, true, '#A78BFA'); hi(ram200, true, '#A78BFA');
        const q = (p - 0.25) / 0.27;
        op(orbAddr, 1); attr(orbAddr, 'cx', lerp(-48, 146, q));
        op(orbCtrl, 1); attr(orbCtrl, 'cx', lerp(-42, 146, q));
        setText(status1, 'Step 2 (Fetch): MAR sends 200 on Address Bus + CU sends READ on Control Bus');
        setText(status2, 'Address Bus carries address one-way from CPU to RAM');
      } else if (p < 0.78) {
        hi(ram200, true, '#22D3EE'); hi(bMDR, true, '#22D3EE');
        const q = (p - 0.52) / 0.26;
        op(orbData, 1); attr(orbData, 'cx', lerp(146, -42, q));
        setText(status1, 'Step 3 (Fetch): RAM puts instruction onto Data Bus → loaded into MDR');
        setText(status2, 'MDR now holds ADD 205 fetched from address 200');
      } else {
        hi(bMDR, true, '#56D69B'); hi(bCIR, true, '#56D69B'); hi(bPC, true, '#FFE45C');
        setText(status1, 'Step 4 (Fetch): Copy MDR → CIR, and INCREMENT PC by 1 (200 → 201)!');
        setText(status2, 'PC now points to the next instruction in sequence');
      }
    } else if (t < at('traceex') - 0.05) {
      // Decode & Execute
      setText(rigHead, 'DECODE & EXECUTE · OPCODE + OPERAND');
      setText(rigSub, 'CU decodes CIR via Instruction Set (x86 / ARM) → ALU executes into ACC');
      const p = clamp((t - at('fde2')) / Math.max(0.1, end('fde2') - at('fde2')));
      setText(bPC.tv, '201'); setText(bCIR.tv, 'ADD 205');
      if (p < 0.48) {
        hi(bCIR, true, '#FFE45C'); hi(bCU, true, '#60A5FA');
        setText(bMAR.tv, '200'); setText(bMDR.tv, 'ADD 205'); setText(bACC.tv, '15');
        setText(status1, 'Step 5 (Decode): CU splits CIR into Opcode (ADD) + Operand (205)');
        setText(status2, 'Decoded against the CPU\'s wired binary Instruction Set (x86 / ARM)');
      } else {
        hi(bCU, true, '#A78BFA'); hi(bMAR, true, '#EF4444'); hi(bMDR, true, '#22D3EE'); hi(bALU, true, '#56D69B'); hi(bACC, true, '#56D69B');
        const q = (p - 0.48) / 0.52;
        op(orbAddr, q < 0.5 ? 1 : 0); attr(orbAddr, 'cx', lerp(-48, 146, clamp(q * 2)));
        op(orbData, q >= 0.5 ? 1 : 0); attr(orbData, 'cx', lerp(146, -42, clamp((q - 0.5) * 2)));
        setText(bMAR.tv, '205'); setText(bMDR.tv, '9'); setText(bACC.tv, q > 0.7 ? '24' : '15');
        setText(status1, 'Step 6 (Execute): Fetch operand via MAR/MDR → ALU computes → save in ACC');
        setText(status2, 'Then the next Fetch–Decode–Execute cycle starts automatically!');
      }
    } else {
      // Live Worked Example Trace: PC=200, ACC=15, 200: ADD 205, 205: 9 -> final PC=201, CIR=ADD 205, MAR=205, MDR=9, ACC=24
      setText(rigHead, 'WORKED TRACE: PC=200, ACC=15 · 200: ADD 205 · 205: 9');
      setText(rigSub, 'Watching every register update across one complete FDE cycle');
      const p = clamp((t - at('traceex')) / Math.max(0.1, end('traceex') - at('traceex')));
      if (p < 0.36) {
        hi(bPC, true, '#FFE45C'); hi(bACC, true, '#56D69B'); hi(ram200, true, '#A78BFA');
        setText(bPC.tv, '200'); setText(bMAR.tv, '—'); setText(bMDR.tv, '—'); setText(bCIR.tv, '—'); setText(bACC.tv, '15');
        setText(status1, 'Start: PC = 200, ACC = 15  ·  RAM[200] = ADD 205  ·  RAM[205] = 9');
        setText(status2, 'Ready to fetch instruction from memory address 200');
      } else if (p < 0.68) {
        hi(bMAR, true, '#FFE45C'); hi(bMDR, true, '#22D3EE'); hi(bCIR, true, '#22D3EE'); hi(bPC, true, '#56D69B'); hi(ram200, true, '#22D3EE');
        const q = (p - 0.36) / 0.32;
        op(orbData, 1); attr(orbData, 'cx', lerp(146, -42, q));
        setText(bPC.tv, '201'); setText(bMAR.tv, '200'); setText(bMDR.tv, 'ADD 205'); setText(bCIR.tv, 'ADD 205'); setText(bACC.tv, '15');
        setText(status1, 'Fetch done: MAR = 200 · MDR = ADD 205 · CIR = ADD 205 · PC = 201');
        setText(status2, 'CU decodes ADD 205 → needs data stored at memory address 205');
      } else {
        hi(bMAR, true, '#EF4444'); hi(ram205, true, '#22D3EE'); hi(bMDR, true, '#22D3EE'); hi(bALU, true, '#56D69B'); hi(bACC, true, '#FFE45C');
        const q = (p - 0.68) / 0.32;
        op(orbData, q < 0.55 ? 1 : 0); attr(orbData, 'cx', lerp(146, -42, clamp(q / 0.55)));
        setText(bPC.tv, '201'); setText(bMAR.tv, '205'); setText(bMDR.tv, '9'); setText(bCIR.tv, 'ADD 205'); setText(bACC.tv, '24');
        setText(status1, 'Execute: MAR = 205 · MDR = 9 · ALU: 15 + 9 = 24 → ACC = 24!');
        setText(status2, 'Final: PC = 201 · CIR = ADD 205 · MAR = 205 · MDR = 9 · ACC = 24');
      }
    }
  };
});

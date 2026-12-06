/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Disk thrashing", "Slowdown when programs exceed physical RAM, forcing constant swapping with storage."], ["Capacitive touchscreen", "Touchscreen requiring a conductive bare finger; fails with insulating wool gloves."]],
      qs: [
        { q: "Which hardware issue causes a laptop to crawl when open programs require more memory than its physical RAM can hold?", o: ["Capacitive interference", "Disk thrashing", "Overclocking", "Data redundancy"], a: 1, e: "Disk thrashing occurs when active programs exceed physical RAM, forcing constant slow swapping with secondary storage." },
        { q: "A student runs three apps needing 5 GiB, 3 GiB, and 2 GiB on a laptop with 8 GiB of RAM while tapping its capacitive screen in wool gloves. Which problems occur?", o: ["Only the screen fails, because 10 GiB fits inside 8 GiB of RAM.", "Only disk thrashing occurs, because capacitive screens respond through thick wool gloves.", "Disk thrashing occurs (10 GiB exceeds 8 GiB RAM), and the capacitive screen ignores the wool gloves.", "Neither occurs, because wool gloves conduct charge and RAM expands automatically to 10 GiB."], a: 2, e: "5 + 3 + 2 = 10 GiB exceeds 8 GiB of RAM (causing disk thrashing), and capacitive screens ignore insulating wool gloves." }
      ]
    },
    cpu: {
      title: "Von Neumann CPU & the FDE cycle",
      words: [["Von Neumann architecture", "Stored-program design keeping both instructions and data in the same RAM."], ["Program Counter (PC)", "Register holding the memory address of the next instruction to fetch."], ["MAR & MDR", "MAR holds the current memory address; MDR holds fetched or written data."], ["CIR & ACC", "CIR holds the current instruction to decode; ACC stores intermediate ALU results."], ["System buses", "Unidirectional Address Bus; bidirectional Data Bus and Control Bus linking CPU and RAM."], ["Fetch–Decode–Execute cycle", "CPU cycle fetching instructions into CIR, incrementing PC, decoding via CU, and executing."]],
      qs: [
        { q: "In Von Neumann architecture, which statement correctly describes the direction of the three system buses?", o: ["Only the Address Bus is unidirectional; both Data and Control Buses are bidirectional.", "Only the Data Bus is bidirectional; both Address and Control Buses are unidirectional.", "All three system buses are unidirectional, carrying signals only from CPU to RAM.", "Only the Control Bus is unidirectional; both Address and Data Buses are bidirectional."], a: 0, e: "Remember A-One, D-Two, C-Two: only the Address Bus is one-way (CPU to RAM/I/O), while Data and Control Buses are two-way." },
        { q: "At the start of an FDE cycle, PC = 310 and ACC = 40. Address 310 holds SUB 320 (subtract value at address 320 from ACC), and address 320 holds 12. What are PC, MAR, MDR, and ACC right after execution?", o: ["PC = 310, MAR = 310, MDR = 12, ACC = 28", "PC = 311, MAR = 310, MDR = SUB 320, ACC = 28", "PC = 321, MAR = 320, MDR = 12, ACC = 52", "PC = 311, MAR = 320, MDR = 12, ACC = 28"], a: 3, e: "Fetch increments PC to 311 and loads SUB 320 into CIR; Execute sets MAR to 320, reads 12 into MDR, and stores 40 − 12 = 28 in ACC." }
      ]
    },
    perf: {
      title: "Performance, embedded & I/O sensors",
      words: [["Clock speed & cores", "FDE pulses per second in GHz; extra cores add parallelism with communication overhead."], ["SRAM cache", "Fast on-chip CPU memory storing frequent instructions and data for cache hits."], ["Embedded system", "Microcontroller and firmware performing one dedicated task inside a larger device."], ["Touchscreen types", "Capacitive senses bare fingers; resistive presses two layers; infrared breaks X-Y beams."], ["Monitoring vs control", "Monitoring only logs or warns; control drives actuators that alter the environment."], ["ADC & actuator", "ADC converts analogue sensor input to digital; actuators physically change the environment."]],
      qs: [
        { q: "Why does upgrading from a dual-core CPU to a quad-core CPU NOT automatically double processing speed?", o: ["Cores spend overhead communicating with each other, and sequential code cannot be split across cores.", "Extra cores divide the factory clock speed equally, halving GHz per core.", "Only two cores can read RAM while additional cores are restricted to ROM.", "Additional cores disable on-die SRAM cache to prevent severe overheating."], a: 0, e: "Cores incur communication overhead coordinating with each other, and sequential programs where steps depend on earlier results cannot split across cores." },
        { q: "An automated farm waters crops whenever soil water content drops below 30%. Which CIE 0478 description correctly gives the sensor, system type, and hardware sequence?", o: ["Water sensor; monitoring system; sensor sends digital data directly to the pump actuator.", "Moisture sensor; control system; analogue readings pass through an ADC to a microprocessor that compares against 30% and signals a pump actuator.", "Humidity sensor; control system; sensor sends analogue data to a DAC, which checks a preset and triggers an alarm.", "Moisture sensor; monitoring system; analogue readings pass through an ADC to a microprocessor that only logs soil levels."], a: 1, e: "Soil water content requires a moisture sensor (never 'water sensor'), and using an ADC-fed microprocessor to trigger a pump actuator forms a closed-loop control system." }
      ]
    },
    storage: {
      title: "Primary RAM/ROM & secondary storage",
      words: [["Primary vs secondary", "Primary memory is directly CPU-accessible; secondary storage is non-volatile and indirect."], ["RAM vs ROM", "Volatile RAM holds running OS and programs; non-volatile ROM holds the bootstrap loader."], ["DRAM vs SRAM", "DRAM capacitors need constant refresh (main RAM); SRAM flip-flops need none (CPU cache)."], ["Magnetic HDD", "Spinning platters with concentric tracks, sectors, and electromagnet heads; cheap but fragile."], ["Optical storage", "Single spiral track of pits and lands read by red or blue-violet lasers."], ["Solid-State (SSD)", "Zero moving parts; control and floating gates trap electrons in NAND flash."]],
      qs: [
        { q: "Which statement accurately contrasts DRAM and SRAM in a computer system?", o: ["DRAM is non-volatile and stores the BIOS, whereas SRAM is volatile and stores user files.", "DRAM uses transistor flip-flops needing no refresh, whereas SRAM uses capacitors that need constant refreshing.", "DRAM uses capacitors that must be constantly refreshed for main RAM, whereas SRAM uses flip-flops needing no refresh for CPU cache.", "DRAM has zero moving parts for long-term backups, whereas SRAM uses spinning platters for CPU cache."], a: 2, e: "DRAM uses 1 capacitor + 1 transistor that leak charge and need constant refreshing (main RAM), while SRAM uses 4–6 transistor flip-flops needing no refresh (CPU cache)." },
        { q: "A camera records 8 video clips of 512 MiB each. What is the total size in GiB, and why is a 16 GiB USB flash drive better than a 4.7 GiB single-layer DVD for carrying them?", o: ["4.096 GiB; a USB drive uses a shorter 405 nm blue-violet laser to pack tighter pits.", "4 GiB; a USB drive is directly CPU-addressable primary memory requiring no refresh.", "8 GiB; a DVD cannot hold 8 GiB, and USB drives use concentric magnetic platters.", "4 GiB; a solid-state USB drive has zero moving parts, resists scratches, and accesses data faster."], a: 3, e: "8 × 512 MiB = 4,096 MiB, and 4,096 ÷ 1,024 = 4 GiB; a solid-state USB drive has zero moving parts, resists scratches, and reads/writes faster than an optical DVD." }
      ]
    },
    virtcloud: {
      title: "Virtual memory & cloud storage",
      words: [["Virtual memory", "Moves inactive pages out of full RAM to storage and swaps them back."], ["Disk thrashing", "Constant page swapping when RAM is overloaded, stalling execution and wearing out drives."], ["Cloud storage", "Data stored on remote physical servers in data centres via the Internet."], ["Data redundancy", "Mirroring cloud data across multiple remote servers to protect against hardware failure."], ["Public, private & hybrid cloud", "Public shares provider servers; private dedicates servers behind a firewall; hybrid combines both."]],
      qs: [
        { q: "How does virtual memory allow a computer to keep running when physical RAM becomes full?", o: ["The CPU executes inactive programs directly from the HDD or SSD without loading them into RAM.", "The OS moves inactive pages from full RAM to swap space on HDD/SSD, and swaps them back into RAM when needed.", "The OS writes active programs permanently into ROM so they run without power.", "The computer automatically moves inactive pages onto a public cloud server over the Internet."], a: 1, e: "Virtual memory moves inactive pages from full RAM to HDD/SSD swap space and loads them back into RAM when needed, because the CPU never executes directly from secondary storage." },
        { q: "A hospital keeps confidential patient records strictly behind its own firewall while scaling its public website during flu-season traffic spikes. Which cloud model fits, and what physically stores the files?", o: ["Hybrid cloud; files are stored on remote physical servers containing arrays of HDDs and SSDs.", "Public cloud; files float wirelessly in the sky with no physical storage drives required.", "Private cloud; files are kept in volatile DRAM chips so staff can access them without Internet.", "Hybrid cloud; files require no Internet connection and never incur recurring subscription fees."], a: 0, e: "A hybrid cloud keeps confidential data on dedicated private servers behind a firewall while scaling public workloads on shared public servers, all using remote physical HDD/SSD arrays." }
      ]
    },
    network: {
      title: "NIC, MAC, IPv4, IPv6 & Routers",
      words: [["MAC address", "Hardcoded 48-bit hex NIC address: 24-bit manufacturer ID and 24-bit serial."], ["IPv4 address", "32-bit logical address of four denary octets (0–255) separated by dots."], ["IPv6 address", "128-bit logical address of eight groups of four hex digits with colons."], ["Static vs dynamic IP", "Static IPs stay fixed for servers; dynamic IPs are leased temporarily by DHCP."], ["DHCP", "Service automatically leasing temporary dynamic IP addresses when devices join a network."], ["Router", "Connects different networks, reading packet destination IPs and routing tables to forward packets."]],
      qs: [
        { q: "What is the primary role of a router when connecting a home LAN to the Internet?", o: ["It burns a permanent 48-bit hexadecimal MAC address into every newly manufactured NIC.", "It converts analogue audio waves from a microphone into digital packets using an ADC.", "It inspects the destination IP address in each packet header and uses a routing table to forward packets between different networks.", "It permanently replaces a device's physical MAC address with a static 128-bit IPv4 address."], a: 2, e: "A router links different networks by reading the destination IP address in each packet header and checking its routing table for the fastest hop." },
        { q: "A network technician audits four candidate addresses. Which option gives a VALID address paired with its correct type?", o: ["172.16.256.4 — valid 32-bit IPv4 address", "3C:9A:77:0F:12:G8 — valid 48-bit MAC address", "2001:0db8:85a3:0000:0000:8a2e:0370:7334 — valid 48-bit MAC address", "B8:27:EB:4A:91:0C — valid 48-bit MAC address"], a: 3, e: "B8:27:EB:4A:91:0C has 6 valid hex pairs (48 bits); 256 exceeds 255 for IPv4, G is not a hex digit, and 8 groups of 4 hex digits is 128-bit IPv6." }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

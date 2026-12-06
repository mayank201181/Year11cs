/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Out-of-order packets", "Packets arriving in a different sequence from the order they were sent."], ["Data skew", "Parallel bits arriving unsynchronised over a long cable, scrambling a byte."], ["CRC", "A packet error check that must never be placed in the header."], ["USB", "A serial interface, never parallel, sending bits single-file with voltage handshakes."]],
      qs: [
        { q: "What technical cause explains why Priya's ten-metre parallel cable scrambled a byte?", o: ["Out-of-order packets", "Data skew", "A USB voltage handshake", "An ARQ timeout"], a: 1, e: "Over a long ten-metre parallel cable, bits arrive unsynchronised due to data skew, scrambling the byte." },
        { q: "A student sends COMPUTING in three packets and it arrives as COMINGPUT, while their mock exam calls USB parallel. Which pair correctly diagnoses both issues?", o: ["Data skew caused COMINGPUT, and USB is actually serial.", "A CRC error caused COMINGPUT, and USB is actually parallel.", "Out-of-order packets caused COMINGPUT, and USB is actually serial.", "Out-of-order packets caused COMINGPUT, and USB is actually parallel."], a: 2, e: "COMPUTING arriving as COMINGPUT is caused by out-of-order packets, and calling USB parallel is a mock-exam trap because USB is serial." }
      ]
    },
    packets: {
      title: "Data packets & packet switching",
      words: [["Packet header", "Holds sender IP, destination IP, sequence number, total packets, and hop counter (TTL)."], ["Payload", "The section of a data packet carrying the actual user data, around 64 KiB."], ["Packet trailer", "Holds the end-of-packet marker and an error check such as a CRC."], ["Packet switching", "Splitting data into packets routed independently by routers, then reordered at the destination."], ["Router", "Network device reading each header's destination IP to forward packets along the fastest route."], ["Hop counter (TTL)", "Header value decremented at each router; packets reaching 0 are discarded."]],
      qs: [
        { q: "In a CIE 0478 data packet, where is the Cyclic Redundancy Check (CRC) stored?", o: ["In the packet trailer alongside the end-of-packet marker", "In the packet header alongside the destination IP address", "Inside the 64 KiB payload alongside the user data", "Inside the router's hop counter table"], a: 0, e: "The packet trailer stores the end-of-packet marker and the CRC error check; the header holds IPs, sequence number, and hop counter." },
        { q: "A 5 MiB audio file is split into data packets each carrying 64 KiB of payload. How many packets are needed (using 1 MiB = 1024 KiB)?", o: ["40 packets", "64 packets", "320 packets", "80 packets"], a: 3, e: "5 MiB = 5 × 1024 = 5120 KiB, and 5120 ÷ 64 = 80 packets (16 packets per MiB × 5 = 80)." }
      ]
    },
    methods: {
      title: "Serial, parallel & direction modes",
      words: [["Simplex", "Data travels in one direction only, from sender to receiver (e.g. keyboard, radio)."], ["Half-Duplex", "Data travels in both directions, but not at the same time (e.g. walkie-talkies)."], ["Full-Duplex", "Data travels in both directions simultaneously (e.g. broadband internet and phone calls)."], ["Serial transmission", "Sends one bit at a time along a single wire, avoiding data skew."], ["Parallel transmission", "Sends multiple bits simultaneously down several wires; suits very short internal CPU buses."], ["Crosstalk", "Electromagnetic interference leaking between adjacent wires in a parallel cable."]],
      qs: [
        { q: "Which statement accurately defines Half-Duplex data transmission?", o: ["Data travels in one direction only, from sender to receiver.", "Data travels in both directions, but not simultaneously.", "Data travels in both directions simultaneously over a single wire.", "Multiple bits travel simultaneously along several separate wires."], a: 1, e: "Half-Duplex sends data in both directions, but not at the same time (devices take turns, like walkie-talkies)." },
        { q: "A hospital links two buildings 200 metres apart for live two-way voice calls and simultaneous file transfers. Which transmission mode is best?", o: ["Full-duplex serial", "Half-duplex parallel", "Full-duplex parallel", "Simplex serial"], a: 0, e: "Two-way simultaneous calls require full-duplex, and a 200-metre cable requires serial transmission to avoid data skew and crosstalk." }
      ]
    },
    usb: {
      title: "Universal Serial Bus (USB)",
      words: [["Universal Serial Bus (USB)", "Industry-standard asynchronous serial interface sending one bit at a time to connect peripherals."], ["4-wire USB cable", "Red (positive 5V power), Black (Ground), and shielded twisted White/Green serial data wires."], ["Voltage-change detection", "A small voltage change on data wires that triggers automatic USB device detection."], ["Device driver", "Hardware translator software loaded by the OS (or requested) for a recognised device."], ["USB-C", "Modern USB connector featuring a symmetrical, reversible plug that fits either way up."], ["5-metre cable limit", "Maximum passive USB cable length before signal loss needs a powered hub or repeater."]],
      qs: [
        { q: "What is the correct sequence of events when a USB device is plugged into a computer?", o: ["User installs the driver → voltage changes on data wires → device is recognised", "Device draws mains power → parallel pins align → OS restarts to detect hardware", "Voltage change detected on data wires → device automatically recognised → OS loads or prompts for device driver", "OS scans all IP addresses → CRC verifies the plug → serial cable switches to parallel"], a: 2, e: "The computer detects a small voltage change on the data wires, automatically recognises the device, and loads (or prompts to install) the device driver." },
        { q: "A lab technician needs to connect a mouse 8 metres away from a PC using USB. What is required for a reliable connection?", o: ["A single standard passive USB cable, because USB works cleanly up to 15 metres.", "Switching from serial USB to an 8-metre parallel cable to eliminate signal loss.", "A mains power adapter for the mouse, because USB cables carry data without power.", "A powered USB hub or repeater, because passive USB cables cap at about 5 metres."], a: 3, e: "Standard passive USB cables are limited to about 5 metres due to signal loss, so an 8-metre run needs a powered USB hub or repeater." }
      ]
    },
    parity: {
      title: "Parity, parity blocks, checksum & echo",
      words: [["Even & Odd Parity", "Parity bit keeps total 1s in a byte even (Even) or odd (Odd)."], ["Single parity blind spot", "An even number of bit flips (or 01 to 10 swaps) goes undetected."], ["2D Parity Block", "Row parity plus a bottom Parity Byte that pinpoints a single flipped bit."], ["Checksum", "Summary value sent with a byte block; receiver recalculates using the same algorithm."], ["Echo Check", "Receiver returns data to sender; doubles traffic and cannot tell outward from return errors."]],
      qs: [
        { q: "What are the two main drawbacks of an Echo Check?", o: ["It doubles network traffic and cannot tell whether an error occurred outward or on the return journey.", "It only works on 7-bit ASCII bytes and ignores the most significant bit.", "It uses different algorithms at the sender and receiver so valid blocks always mismatch.", "It automatically flips corrupted bits without checking whether two bits swapped places."], a: 0, e: "Returning a copy to the sender doubles traffic and makes it impossible to know if corruption happened outward or on the return echo." },
        { q: "A 7-bit data value 1101011 is sent in an 8-bit byte using Even Parity, with the parity bit in the leftmost (MSB) position. What is the complete 8-bit byte?", o: ["01101011", "11010110", "11101011", "11010111"], a: 2, e: "1101011 has five 1s (odd), so Even Parity sets the leftmost MSB parity bit to 1, giving 11101011 (six 1s total)." }
      ]
    },
    checkarq: {
      title: "Check digits (ISBN-13) & ARQ",
      words: [["Check digit", "Validation digit appended to barcodes or ISBNs to catch human typing and scanning errors."], ["Transposition error", "Mistake where two adjacent digits are swapped, such as typing 5872 instead of 5827."], ["ISBN-13 check digit", "Weights odd positions by 1, even by 3, modulo 10; remainder 0 gives 0."], ["Automatic Repeat Query (ARQ)", "Error-control protocol using error detection, acknowledgements, and timeout to automatically retransmit failed packets."], ["Acknowledgement (ACK / NAK)", "Receiver reply confirming clean arrival (Positive ACK) or requesting retransmission after corruption (Negative NAK)."], ["Timeout", "Pre-set timer triggering automatic retransmission if no acknowledgement arrives before it expires."]],
      qs: [
        { q: "In Automatic Repeat Query (ARQ), what happens if a packet is completely lost in transit so the receiver never receives it?", o: ["The receiver calculates a Modulo-11 check digit and sends X to the sender.", "No acknowledgement arrives before the timeout expires, so the sender automatically retransmits the packet.", "The receiver sends a Positive ACK after waiting for the hop counter to reach zero.", "The sender switches to an Echo Check and stops using CRC error detection."], a: 1, e: "When a packet is completely lost, no ACK or NAK returns; once the timeout expires, the sender automatically retransmits (up to the retry limit)." },
        { q: "Using the ISBN-13 rule (odd positions ×1, even positions ×3), what is the 13th check digit for the 12-digit prefix 9 7 8 0 1 4 1 0 3 6 1 2?", o: ["10", "2", "8", "0"], a: 3, e: "Odd sum = 9+8+1+1+3+1 = 23; even sum = (7+0+4+0+6+2)×3 = 57; total = 80; 80 MOD 10 = 0, so the check digit is 0 (never 10)." }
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

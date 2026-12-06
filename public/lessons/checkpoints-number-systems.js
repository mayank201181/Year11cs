/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Transistor switches", "Two-state electronic switches, ON (1) or OFF (0), storing all digital data."], ["8-bit overflow error", "Error when an 8-bit calculation result exceeds what 8 bits can store."], ["Hexadecimal", "Shorthand grouping nibbles for humans; it does not save space in RAM."]],
      qs: [
        { q: "According to Gate, how are photos, songs, and messages represented inside a computer?", o: ["As hexadecimal characters stored directly in RAM to save memory", "As billions of transistor switches set to ON (1) or OFF (0)", "As denary digits 0 to 9 held in decimal switches", "As variable-voltage signals with ten distinct states per switch"], a: 1, e: "Every photo, song, and message is represented by billions of two-state transistor switches: ON (1) or OFF (0)." },
        { q: "A queue counter adds 60 to ticket 200 and flashes 4 instead of 260, while a student claims hexadecimal saves RAM. Which statement is correct?", o: ["The display subtracted 196, and hexadecimal compresses RAM usage", "The display had an 8-bit overflow error, and hexadecimal halves RAM usage", "The display had an 8-bit overflow error, and hexadecimal does not save RAM", "The display used negative binary, and hexadecimal stores data using ten states"], a: 2, e: "200 + 60 flashing 4 is an 8-bit overflow error, and claiming hexadecimal saves RAM is a classic exam error." }
      ]
    },
    bases: {
      title: "Binary, denary & place values",
      words: [["Unsigned binary", "Base-2 system (0 and 1) for non-negative integers; denary is base 10."], ["8-bit place values", "Weights from MSB to LSB: 128, 64, 32, 16, 8, 4, 2, 1."], ["MSB & LSB", "Leftmost most significant bit (MSB) and rightmost least significant bit (LSB)."], ["8-bit unsigned range", "0 to 255 (256 distinct values, 2⁸); 16-bit holds 0 to 65,535."], ["Greedy subtraction", "Convert denary to binary by subtracting fitting weights from 128 to 1."], ["Parity sanity check", "Unsigned binary is odd only when its rightmost LSB is 1."]],
      qs: [
        { q: "How many distinct unsigned values can an 8-bit byte store, and what is its range?", o: ["256 distinct values, from 0 to 255", "255 distinct values, from 0 to 255", "256 distinct values, from 1 to 256", "128 distinct values, from 0 to 127"], a: 0, e: "Eight unsigned bits hold 2⁸ = 256 distinct values, ranging from 0 (00000000) up to a maximum of 255 (11111111)." },
        { q: "Convert the denary number 181 into an 8-bit unsigned binary integer.", o: ["10110100", "10101101", "11010101", "10110101"], a: 3, e: "Greedy subtraction gives 128 + 32 + 16 + 4 + 1 = 181, which is 10110101 (and LSB 1 confirms it is odd)." }
      ]
    },
    hex: {
      title: "Hexadecimal & the nibble bridge",
      words: [["Hexadecimal", "Base-16 system using 0–9 and A–F (10–15) as compact binary shorthand."], ["Nibble", "4 binary bits representing 1 hex digit; 2 hex digits equal 1 byte."], ["Hex letters A–F", "A to F represent denary 10 to 15; never write A as 11."], ["Leading zeros", "Every hex digit expands to 4 bits; keep leading zeros (3 becomes 0011)."], ["Uses of hexadecimal", "HTML/CSS colours, MAC addresses, IPv6 addresses, error codes, and memory dumps."], ["Why programmers use hex", "Saves zero RAM; makes binary 4× shorter, easier to read, and less error-prone."]],
      qs: [
        { q: "Why do computer scientists use hexadecimal instead of raw binary for memory dumps and error codes?", o: ["Hexadecimal takes four times less RAM inside computer hardware", "CPUs process hexadecimal directly without converting it into binary", "It is 4× shorter, easier for humans to read and debug, and less error-prone", "Each hexadecimal digit stores 8 bits instead of 4 bits"], a: 2, e: "Computers only store binary in hardware; hex saves zero RAM but is 4× shorter, easier for humans to read, and less error-prone." },
        { q: "Convert the hexadecimal value 3E into an 8-bit binary byte.", o: ["111110", "00111110", "00111111", "00111101"], a: 1, e: "Expand each hex digit into a full 4-bit nibble without dropping leading zeros: 3 = 0011 and E (14) = 1110, giving 00111110." }
      ]
    },
    addition: {
      title: "Binary addition & overflow errors",
      words: [["Binary addition rules", "Add right to left: 1+1=10₂ (0 carry 1); 1+1+1=11₂ (1 carry 1)."], ["Carry row", "Working row showing carried 1s from LSB to MSB for CIE method marks."], ["9th carry-out bit", "Extra bit (weight 256) produced past the MSB when sum exceeds 255."], ["Overflow error", "Result exceeds 255, generating a 9th bit that cannot fit in 8 bits."], ["Dropped 9th bit", "An 8-bit register discards the 256 bit, keeping only the lower 8 bits."]],
      qs: [
        { q: "Which explanation earns full CIE marks for why an overflow error occurs in an 8-bit unsigned addition?", o: ["The number is simply too big for the computer to calculate", "Two 1-bits were added together in the rightmost LSB column", "A carry bit was written into the carry row during working", "The result exceeds 255, generating a 9th carry-out bit that cannot fit in an 8-bit register"], a: 3, e: "CIE mark schemes require both points: the result exceeds 255 (creating a 9th carry-out bit) and cannot fit in an 8-bit register." },
        { q: "Add the unsigned 8-bit binary numbers 10101111 (175) and 01100110 (102). What stays in the 8-bit register, and does overflow occur?", o: ["00010101 (21), with an overflow error", "00010101 (21), with no overflow error", "00010001 (17), with an overflow error", "10010101 (149), with no overflow error"], a: 0, e: "175 + 102 = 277 (1 00010101); the 9th carry-out bit (256) overflows, leaving 00010101 (21) in the 8-bit register." }
      ]
    },
    shifts: {
      title: "Logical binary shifts",
      words: [["Logical binary shift", "Slides bits left or right by n places, padding vacated slots with zeros."], ["Logical left shift", "Multiplies unsigned binary by 2ⁿ, padding 0s on the right (LSB)."], ["Logical right shift", "Divides unsigned binary by 2ⁿ, padding 0s on the left (MSB)."], ["Left-shift overflow", "Occurs when a 1-bit shifts off the leftmost MSB end (value exceeds 255)."], ["Loss of precision", "Occurs when a right shift drops a 1-bit off the LSB, truncating fractions."], ["Cross-and-Pad", "Cross off n edge bits, copy the rest, and pad n zeros."]],
      qs: [
        { q: "What happens when a logical right shift of 3 places pushes a 1-bit off the rightmost (LSB) end of an unsigned 8-bit integer?", o: ["The value is divided by 6, causing an overflow error", "The value is divided by 8, with truncation causing loss of precision", "The value is multiplied by 8, and the dropped 1 wraps to the MSB", "The value is divided by 8 accurately because 1s are padded on the left"], a: 1, e: "A logical right shift by 3 divides by 2³ = 8 (padding 0s left), and dropping a 1-bit from the LSB truncates the fraction, causing loss of precision." },
        { q: "Perform a logical left shift of 3 places on the unsigned 8-bit binary integer 00010110 (22). What is the resulting 8-bit binary and denary value?", o: ["00000010 (2)", "10110000 (132)", "10110000 (176)", "10110111 (183)"], a: 2, e: "Cross off the leftmost 000 and pad 000 on the right to get 10110000, multiplying 22 by 2³ = 8 to give 176." }
      ]
    },
    twos: {
      title: "8-bit Two's Complement",
      words: [["Two's Complement weights", "MSB weighs −128; bits 6–0 keep +64, +32, +16, +8, +4, +2, +1."], ["8-bit signed range", "−128 (10000000) to +127 (01111111); +128 cannot be stored in 8 bits."], ["Positive → Flip → +1", "Write positive binary, invert all bits (One's Complement), then add 1."], ["Rightmost-1 shortcut", "Copy right-to-left up to the first 1, then flip every bit left."], ["Key landmarks", "10000000 is −128, 11111111 is −1, 00000000 is 0, and 01111111 is +127."], ["Positive integer rule", "MSB 0 means 0 to +127; never flip a positive integer's bits."]],
      qs: [
        { q: "In 8-bit Two's Complement, what is the representable denary range, and what value does 11111111 represent?", o: ["−127 to +128, and 11111111 represents −127", "−128 to +128, and 11111111 represents −1", "−128 to +127, and 11111111 represents −127", "−128 to +127, and 11111111 represents −1"], a: 3, e: "8-bit Two's Complement spans −128 (10000000) to +127 (01111111), and 11111111 equals −128 + 127 = −1." },
        { q: "Convert the denary integer −54 into 8-bit Two's Complement binary.", o: ["11001010", "11001001", "10110110", "00110110"], a: 0, e: "+54 is 00110110; flipping every bit gives 11001001 and adding 1 gives 11001010 (−128 + 64 + 8 + 2 = −54)." }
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

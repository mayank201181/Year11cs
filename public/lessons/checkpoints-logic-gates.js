/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Boolean values", "Two binary transistor states: OFF (0, FALSE) and ON (1, TRUE)."], ["Six CIE gates", "The six CIE 0478 logic gates: NOT, AND, OR, NAND, NOR, and XOR."], ["Inversion bubble", "Small circle at a NOT gate output; a plain triangle is a buffer."], ["Inclusive OR", "Boolean OR includes both inputs being 1, so 1 OR 1 = 1."]],
      qs: [
        { q: "In a CIE 0478 logic diagram, what does a triangle drawn without an output inversion bubble represent?", o: ["A standard NOT gate", "A buffer, not a NOT gate", "A two-input NAND gate", "An inclusive OR gate"], a: 1, e: "A NOT gate requires an output inversion bubble; a plain triangle without a bubble is only a buffer." },
        { q: "A CPU transistor switches from OFF to ON, and two ON signals enter a Boolean OR gate. What are the transistor's new Boolean value and the OR gate's output?", o: ["0 (TRUE) and 0", "1 (TRUE) and 0", "1 (TRUE) and 1", "0 (FALSE) and 1"], a: 2, e: "ON represents the Boolean value 1 (TRUE), and because Boolean OR is inclusive, 1 OR 1 outputs 1." }
      ]
    },
    basic: {
      title: "NOT, AND & OR gates",
      words: [["Truth table", "Table listing all 2ⁿ binary input rows in order with their outputs."], ["NOT gate", "CIE's only 1-input gate (triangle plus bubble) that flips the input bit."], ["AND gate", "Flat-backed D-shaped gate outputting 1 only when both inputs are 1 (0001)."], ["OR gate", "Curved-back gate outputting 1 if at least one input is 1 (0111)."], ["Short-Circuit Scan", "Any 0 into AND forces 0; any 1 into OR forces 1."], ["CIE logic notation", "Write uppercase NOT, AND, OR keywords; never algebraic symbols or lowercase Python."]],
      qs: [
        { q: "Which description matches the CIE 0478 symbol and 4-row output column (00 to 11) of an AND gate?", o: ["Flat vertical back (D-shape) with no bubble; outputs 0, 0, 0, 1", "Concave curved back and pointed tip with no bubble; outputs 0, 1, 1, 1", "Flat vertical back (D-shape) with an output bubble; outputs 0, 0, 0, 1", "Triangle with an output bubble; outputs 1, 0"], a: 0, e: "An AND gate has a flat vertical back like D in anD (no bubble) and outputs 1 only when both inputs are 1 (0, 0, 0, 1)." },
        { q: "Using a helper column for NOT B, what is the 4-row output column for X = A OR (NOT B) across (A, B) = 00, 01, 10, 11?", o: ["0, 1, 0, 0", "1, 0, 0, 1", "0, 1, 1, 1", "1, 0, 1, 1"], a: 3, e: "NOT B gives 1, 0, 1, 0; OR-ing with A (0, 0, 1, 1) gives 1, 0, 1, 1 (including 1 OR 1 = 1 on row 10)." }
      ]
    },
    derived: {
      title: "NAND, NOR & XOR gates",
      words: [["XOR gate", "Double curved input back, no bubble; outputs 1 when inputs differ (0110)."], ["NAND gate", "AND D-shape plus bubble; outputs 0 only when both inputs are 1 (1110)."], ["NOR gate", "OR shield plus bubble; outputs 1 only when both inputs are 0 (1000)."], ["Universal gates", "NAND and NOR gates, because any logic gate can be built from them alone."], ["De Morgan's Law", "Shows (NOT A) AND (NOT B) equals A NOR B, never A NAND B."]],
      qs: [
        { q: "On which input pair do OR and XOR produce different outputs, and what are their outputs on that row?", o: ["On (0, 0): 0 OR 0 = 1, while 0 XOR 0 = 0", "On (0, 1): 0 OR 1 = 0, while 0 XOR 1 = 1", "On (1, 1): 1 OR 1 = 1, while 1 XOR 1 = 0", "On (1, 1): 1 OR 1 = 0, while 1 XOR 1 = 1"], a: 2, e: "OR and XOR match on 00, 01, and 10, differing only on (1, 1) where inclusive 1 OR 1 = 1 but exclusive 1 XOR 1 = 0." },
        { q: "What is the 4-row output column for X = (A XOR B) NAND A across (A, B) = 00, 01, 10, 11?", o: ["0, 0, 1, 0", "1, 1, 0, 1", "1, 0, 0, 1", "1, 1, 1, 0"], a: 1, e: "P = A XOR B gives 0, 1, 1, 0; P AND A gives 0, 0, 1, 0, and inverting for NAND gives 1, 1, 0, 1." }
      ]
    },
    circuits: {
      title: "3-input circuits & truth tables",
      words: [["3-input truth table", "Eight binary rows (000 to 111) for CIE's maximum of 3 inputs."], ["Intermediate working columns", "Helper columns (P, Q, R) for internal wires, completed one gate column vertically."], ["Block marking", "CIE truth-table grading: 4 marks (8/8), 3 (6–7), 2 (4–5), 1 (2–3)."], ["Branching wires", "Wire splitting at a junction dot so every branch carries the exact same bit."], ["Working backwards", "Deducing unknown inputs from a given output X using gate rules."]],
      qs: [
        { q: "In an 8-row CIE 0478 truth table ordered from 000 to 111, how often do columns A, B, and C alternate?", o: ["A flips every 4 rows, B every 2 rows, and C every 1 row", "A flips every 1 row, B every 2 rows, and C every 4 rows", "A flips every 8 rows, B every 4 rows, and C every 2 rows", "A flips every 2 rows, B every 4 rows, and C every 1 row"], a: 0, e: "Counting from 000 to 111, A alternates every 4 rows (00001111), B every 2 rows (00110011), and C every 1 row (01010101)." },
        { q: "Working backwards on X = (A NAND B) NOR C, which single input combination (A, B, C) produces X = 1?", o: ["(0, 0, 0)", "(1, 1, 0)", "(1, 1, 1)", "(0, 0, 1)"], a: 1, e: "NOR = 1 forces both inputs to 0, so C = 0 and A NAND B = 0, which occurs only when A = 1 and B = 1." }
      ]
    },
    precedence: {
      title: "Expressions, brackets & drawing",
      words: [["Operator precedence", "Evaluation order without brackets: NOT first, AND second, OR last (Naughty Ants Order)."], ["Explicit brackets", "Parentheses around each gate stage, starting with X =, to prevent ambiguity."], ["Innermost brackets outward", "Method for drawing a circuit left to right, ending at output X."], ["CIE 2-Input Gate Rule", "Combine three signals by cascading two 2-input gates; never draw 3-input gates."], ["Distinctive CIE shapes", "Curved or D-shaped gate symbols, never rectangular boxes or unconnected floating wires."]],
      qs: [
        { q: "When brackets are omitted from a Boolean logic expression, what is the standard operator precedence from highest to lowest?", o: ["OR first, then AND, then NOT", "AND first, then NOT, then OR", "Strictly left to right regardless of operator", "NOT first, then AND, then OR"], a: 3, e: "Standard Boolean precedence is NOT first, AND second, and OR last (Naughty Ants Order)." },
        { q: "Applying Boolean operator precedence, which bracketed CIE expression is equivalent to X = A OR NOT B AND C?", o: ["X = A OR ((NOT B) AND C)", "X = (A OR (NOT B)) AND C", "X = A OR (NOT (B AND C))", "X = NOT ((A OR B) AND C)"], a: 0, e: "NOT binds tightest to B first, then AND joins (NOT B) with C, and OR combines A with that result last." }
      ]
    },
    problems: {
      title: "Real-world sensor controllers",
      words: [["Four representations", "Written specification, logic expression, circuit diagram, and 8-row truth table."], ["Sensor = 0 rule", "Required condition mapped to sensor value 0 must be inverted with NOT."], ["Sanity-check row", "Testing one realistic input combination to verify a logic expression matches the specification."], ["Inclusive OR in alarms", "Use OR, not XOR, in alarms so simultaneous faults still trigger output 1."]],
      qs: [
        { q: "In a sensor table where T = 1 means temperature > 80 °C and T = 0 means temperature ≤ 80 °C, how must 'temperature is 80 °C or below' be written in a logic expression?", o: ["T, because safe conditions are always written without NOT", "T = 0, because CIE expressions put equals signs inside gates", "NOT T, because sensor state 0 must be inverted to output 1 (TRUE) when satisfied", "T XOR 0, because XOR inverts a sensor reading of 0"], a: 2, e: "Any required condition mapped to sensor value 0 must be inverted with NOT so that 0 produces 1 (TRUE)." },
        { q: "A greenhouse misting valve X opens (X = 1) if temperature is high (T = 1) AND roof window is closed (W = 0, where W = 1 means open), OR manual switch is ON (S = 1) AND roof window is closed (W = 0). Which expression and sanity-check result at (T, W, S) = (1, 0, 1) are correct?", o: ["X = (T AND W) OR (S AND W); at (1, 0, 1), X = 0", "X = (T AND NOT W) XOR (S AND NOT W); at (1, 0, 1), X = 0", "X = (T AND NOT W) OR (S AND NOT W); at (1, 0, 1), X = 0", "X = (T AND NOT W) OR (S AND NOT W); at (1, 0, 1), X = 1"], a: 3, e: "Window closed (W = 0) requires NOT W and inclusive OR joins both clauses, so at (1, 0, 1): (1 AND 1) OR (1 AND 1) = 1." }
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

/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Bad initialisation", "Starting MaxTemp at 0 fails when every reading is below zero."], ["AND vs OR range check", "Mark < 0 AND Mark > 100 is impossible logic that never triggers."], ["Validation trap", "Never claim that validation checks whether entered data is correct."], ["1-based CIE arrays", "CIE 0478 arrays index their first element at slot 1."]],
      qs: [
        { q: "Why did Mr Teo cross out Priya's claim that validation checks whether entered data is 'correct'?", o: ["Validation only checks whether data was typed twice without typos", "Validation cannot prove that entered data is correct or accurate", "Validation only runs after a program has finished executing", "Validation only checks numeric ranges and ignores text inputs"], a: 1, e: "Mr Teo rejected Priya's definition because validation never proves entered data is correct or accurate." },
        { q: "A program sets MaxTemp ← 0 and checks five freezer readings (−8, −3, −15, −6, −11) using IF Temp > MaxTemp THEN MaxTemp ← Temp. What does it output?", o: ["−3", "−15", "0", "−11"], a: 2, e: "Every sub-zero reading is less than 0, so MaxTemp never updates and falsely outputs 0." }
      ]
    },
    pdlc: {
      title: "PDLC, flowcharts & loop gates",
      words: [["Abstraction", "Keeping essential details needed for a problem while removing unnecessary distractions."], ["Decomposition", "Breaking a complex system into smaller sub-systems shown in a structure diagram."], ["Iterative PDLC", "Four-stage cycle of Analysis, Design, Coding, and Testing that loops back."], ["Flowchart shapes", "Terminator, Parallelogram (I/O), Rectangle (process), labelled Decision Diamond, and double-barred Subroutine."], ["CIE pseudocode operators", "Uses ← for assignment, = for equals, and <> for not equal."], ["WHILE vs REPEAT loops", "WHILE tests before running (0+ times); REPEAT tests after (at least once)."]],
      qs: [
        { q: "In the CIE 0478 Program Development Life Cycle (PDLC), which stage produces structure diagrams, flowcharts, and pseudocode?", o: ["Analysis", "Testing", "Coding", "Design"], a: 3, e: "Structure diagrams, flowcharts, and pseudocode are all created in the Design stage before Coding begins." },
        { q: "A menu loop must always display options at least once and stop when Choice = 0 becomes TRUE. Which CIE 0478 construct fits best?", o: ["REPEAT ... UNTIL Choice = 0", "WHILE Choice = 0 DO ... ENDWHILE", "FOR Choice ← 1 TO 0 ... NEXT Choice", "CASE OF Choice ... OTHERWISE ... ENDCASE"], a: 0, e: "REPEAT ... UNTIL is a post-condition loop that runs at least once and exits when Choice = 0 becomes TRUE." }
      ]
    },
    algorithms: {
      title: "Standard algorithms & Bubble Sort",
      words: [["Totalling & counting", "Set Total and Count to 0 before looping; calculate Average after the loop."], ["Max & Min initialisation", "Start Max and Min at the first item (Scores[1]), or extreme opposite values."], ["Linear Search", "Checks array items sequentially from index 1 on sorted or unsorted lists."], ["3-line Temp swap", "Swaps A and B via Temp so A is never overwritten."], ["Optimised Bubble Sort", "Swaps adjacent pairs, shrinks Last each pass, and exits once Swap stays FALSE."]],
      qs: [
        { q: "Which two CIE 0478 optimisations make Bubble Sort finish sooner and skip unnecessary comparisons?", o: ["Initialising Min ← 0 and computing Average inside the inner loop", "Shrinking Last ← Last − 1 each pass and using a Swap flag to exit after a 0-swap pass", "Sorting the array beforehand and skipping index 1 on every pass", "Removing Temp and swapping adjacent items with A ← B followed by B ← A"], a: 1, e: "Shrinking Last skips the already-sorted tail each pass, and resetting Swap ← FALSE exits early once a pass makes 0 swaps." },
        { q: "After Pass 1 of an ascending Bubble Sort on [20, 12, 35, 9], what is the array order and how many swaps took place?", o: ["[9, 12, 20, 35] with 3 swaps", "[12, 9, 20, 35] with 3 swaps", "[12, 20, 35, 9] with 1 swap", "[12, 20, 9, 35] with 2 swaps"], a: 3, e: "Pass 1 swaps (20, 12) to [12, 20, 35, 9], leaves (20, 35), then swaps (35, 9) to [12, 20, 9, 35] — 2 swaps total." }
      ]
    },
    validation: {
      title: "Validation vs verification",
      words: [["Validation", "Automated software check that entered data is reasonable or sensible, never proving accuracy."], ["Six CIE validation checks", "Range, Length, Type, Presence, Format, and Check digit."], ["Format vs Length check", "Format checks a character pattern (AB1234); Length checks only the character count."], ["Check digit", "Calculated final digit (like ISBN-13) detecting mistyped or transposed digits."], ["Verification", "Checking data was copied accurately from source using Double entry or Visual check."]],
      qs: [
        { q: "Which statement matches exact CIE 0478 mark-scheme wording for validation and verification?", o: ["Validation checks that data is reasonable or sensible; verification checks that data was copied accurately.", "Validation checks that data is valid and correct; verification checks that data lies within a range.", "Double entry is a validation check; a range check is a verification method.", "Validation confirms data matches the paper chart; verification tests the data type."], a: 0, e: "Validation is an automated check for reasonableness (never 'correct' or 'valid'), while verification checks accurate copying." },
        { q: "A portal requires student IDs to follow 2 letters then 4 digits (e.g. AB1234) and uses a Confirm Password box requiring users to type their password twice. Which checks are applied?", o: ["Length check (validation) and Visual check (verification)", "Type check (validation) and Presence check (validation)", "Format check (validation) and Double entry (verification)", "Format check (validation) and Check digit (validation)"], a: 2, e: "Enforcing a letter-digit pattern like AB1234 is a Format check (validation), while typing a password twice is Double entry (verification)." }
      ]
    },
    testing: {
      title: "Normal, abnormal, extreme & boundary",
      words: [["Normal data", "Typical valid input well inside the acceptable range that should be accepted."], ["Abnormal (erroneous) data", "Invalid input outside the limits or wrong data type that should be rejected."], ["Extreme data", "Only the smallest and largest accepted values right on the valid limits."], ["Boundary data", "A pair straddling a limit: one accepted value plus one adjacent rejected value."]],
      qs: [
        { q: "For valid integer marks from 1 to 100 inclusive, how do CIE extreme data and boundary data differ?", o: ["Extreme data is 0 and 101 (both rejected), whereas boundary data is 1 and 100 (both accepted).", "Extreme data is any large value like 250, whereas boundary data is a single edge value like 100.", "Extreme data tests the wrong data type like 'Pass', whereas boundary data tests middle values like 50.", "Extreme data is 1 and 100 (both accepted), whereas boundary data is an accepted/rejected pair straddling a limit (0 & 1, or 100 & 101)."], a: 3, e: "Extreme data is strictly the smallest and largest accepted edge values (1 and 100), whereas boundary data is a pair on both sides of a limit." },
        { q: "A school bus pass accepts whole-number ages from 5 to 16 inclusive. Which option gives the LOWER boundary test data pair with expected outcomes?", o: ["5 (accepted) and 16 (accepted)", "4 (rejected) and 5 (accepted)", "5 (accepted) and 6 (accepted)", "16 (accepted) and 17 (rejected)"], a: 1, e: "At the lower limit of 5 to 16 inclusive, the boundary pair straddles the edge: 4 (rejected) and 5 (accepted)." }
      ]
    },
    trace: {
      title: "Trace tables & debugging logic",
      words: [["Trace table", "Dry-run table recording initialisations, variable changes by row, and exact OUTPUT."], ["AND vs OR range logic", "Accept inside a range using AND; reject outside a range using OR."], ["Off-by-one error", "Loop running one time too few or too many from start/stop bounds."], ["Inverted comparison bug", "Using > instead of < finds the maximum instead of the minimum."], ["Inside-loop reset bug", "Putting Total ← 0 inside a loop resets the running total every pass."]],
      qs: [
        { q: "When completing a CIE 0478 trace table, which procedure is correct?", o: ["Record initialisations first, write only changed values on new rows per loop, and write exact OUTPUT without quotes", "Skip all pre-loop initialisations and put quotation marks around every printed number", "Overwrite variable values inside a single row so every loop shares one line", "Leave the OUTPUT column blank and record only final variable values after termination"], a: 0, e: "CIE trace tables list initialisations first, record only updates on new rows per iteration, and copy exact OUTPUT without extra quotes." },
        { q: "Dry-run this CIE pseudocode: X ← 15; Count ← 0; WHILE X >= 5 DO X ← X - 5; Count ← Count + 1 ENDWHILE; OUTPUT Count. What value is output?", o: ["0", "2", "3", "4"], a: 2, e: "Steps give (X, Count) as (10, 1), (5, 2), then 5 >= 5 is TRUE giving (0, 3); 0 >= 5 is FALSE so OUTPUT prints 3." }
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

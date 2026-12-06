/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["= vs == (Python)", "Single = assigns a value; double == compares equality in Python conditions."], ["WRITE file mode", "Overwrites an existing file from scratch, wiping all previously saved contents."], ["SQL WHERE with OR", "Must repeat the field name after OR rather than listing bare values."]],
      qs: [
        { q: "What happens when a program opens an existing file in WRITE mode?", o: ["It adds new data to the end while keeping existing contents.", "It overwrites the file from scratch, wiping all existing contents.", "It locks the file as read-only so nothing can be edited.", "It creates a backup copy before saving any new lines."], a: 1, e: "Opening a file in WRITE mode overwrites it from scratch, wiping all previously saved contents." },
        { q: "Priya's Python club app crashes on: if paid = True: — which corrected line fixes the bug?", o: ["if paid != True:", "if paid ← True:", "if paid == True:", "if paid = 'True':"], a: 2, e: "In Python, single = assigns a value, so checking equality in an if condition requires double ==." }
      ]
    },
    types: {
      title: "Data types, DIV, MOD & loops",
      words: [["Variable vs Constant", "A variable can change at runtime; a constant stays fixed once set."], ["Five CIE data types", "INTEGER, REAL, CHAR, STRING (preserves leading zeros), and BOOLEAN."], ["DIV (//) and MOD (%)", "DIV returns the whole integer quotient; MOD returns the integer remainder."], ["CASE OF vs IF", "CASE OF checks one variable's discrete values; IF handles ranges or compound booleans."], ["FOR..TO vs range()", "CIE FOR 1 TO 5 includes 5; Python range(1, 5) excludes 5."], ["WHILE vs REPEAT..UNTIL", "WHILE runs 0+ times (exits FALSE); REPEAT..UNTIL runs 1+ times (exits TRUE)."]],
      qs: [
        { q: "Which statement accurately describes a CIE 0478 REPEAT..UNTIL loop?", o: ["It checks the condition at the end, runs 1 or more times, and stops when TRUE.", "It checks the condition at the start, runs 0 or more times, and stops when FALSE.", "It checks the condition at the end, runs 1 or more times, and stops when FALSE.", "It checks the condition at the start, runs 1 or more times, and stops when TRUE."], a: 0, e: "REPEAT..UNTIL is a post-condition loop: its body always runs at least once and terminates when its condition becomes TRUE." },
        { q: "Given Code ← 573 in CIE pseudocode, what integer is returned by (Code DIV 10) MOD 10?", o: ["3", "5", "57", "7"], a: 3, e: "573 DIV 10 drops the units digit to give 57, and 57 MOD 10 gives the remainder 7 (the tens digit)." }
      ]
    },
    strings: {
      title: "Strings, subroutines & scope",
      words: [["LENGTH, UCASE, LCASE", "String functions returning character count (len), uppercase (.upper), and lowercase (.lower)."], ["SUBSTRING(S, P, L)", "1-indexed CIE slice taking L characters, unlike 0-indexed Python s[start:stop]."], ["PROCEDURE vs FUNCTION", "PROCEDURE returns no value (uses CALL); FUNCTION must RETURN a value without CALL."], ["Parameters vs Arguments", "Parameters are header placeholder variables; arguments are actual values passed at call time."], ["Local vs Global scope", "Local variables live in one subroutine (safe, freed on exit); globals span everywhere."], ["ROUND() and RANDOM()", "ROUND(x, n) rounds decimals; RANDOM() returns a real between 0 and 1 inclusive."]],
      qs: [
        { q: "In CIE 0478 pseudocode, how does a FUNCTION differ from a PROCEDURE?", o: ["A FUNCTION takes no parameters and uses CALL; a PROCEDURE always requires parameters.", "A FUNCTION uses CALL and returns nothing; a PROCEDURE returns a value into an expression.", "A FUNCTION must RETURN a value without CALL; a PROCEDURE returns nothing and uses CALL.", "A FUNCTION only uses global variables; a PROCEDURE only uses local variables."], a: 2, e: "A FUNCTION must RETURN a value inside an expression or assignment (never using CALL), whereas a PROCEDURE returns nothing and uses CALL." },
        { q: "Let Word ← \"SINGAPORE\". What does CIE SUBSTRING(Word, 4, 3) return, and which Python slice gives the exact same result?", o: ["\"GAP\" and word[3:6]", "\"APO\" and word[4:7]", "\"GAP\" and word[4:6]", "\"GA\" and word[3:5]"], a: 0, e: "CIE SUBSTRING is 1-indexed with length 3 (positions 4, 5, 6 = \"GAP\"), matching 0-indexed Python word[3:6] (indices 3, 4, 5)." }
      ]
    },
    arrays: {
      title: "1D & 2D arrays & nested loops",
      words: [["Array", "Stores multiple items of the same data type under one identifier using indices."], ["Lower bound & size", "Count equals Upper − Lower + 1; CIE starts at 0 or 1."], ["2D array indexing", "Grid indexed row first, column second: Marks[Row, Col] in CIE, marks[row][col] in Python."], ["Nested FOR loops", "Outer loop iterates rows while inner loop scans every column per row."], ["Row accumulator reset", "Reset RowTotal ← 0 inside the outer loop, right before the inner loop."]],
      qs: [
        { q: "How are elements stored and indexed in a CIE 0478 2D array such as Marks[Row, Col]?", o: ["Different data types can be mixed, indexed column first and row second.", "All elements share the same data type, indexed column first and row second.", "Different data types can be mixed, indexed row first and column second.", "All elements share the same data type, indexed row first and column second."], a: 3, e: "Every element in a CIE array must have the same data type, and 2D arrays are always indexed Row first, Column second." },
        { q: "How many INTEGER elements can be stored in DECLARE Grid : ARRAY[0:3, 1:5] OF INTEGER?", o: ["15", "20", "12", "24"], a: 1, e: "Rows 0 to 3 give 3 - 0 + 1 = 4 rows and columns 1 to 5 give 5 columns, so 4 × 5 = 20 elements." }
      ]
    },
    files: {
      title: "File handling & maintainable code",
      words: [["Non-volatile file storage", "Stores data permanently on secondary storage, unlike arrays lost in volatile RAM."], ["CIE file commands", "OPENFILE (READ/WRITE), READFILE, WRITEFILE, and CLOSEFILE, always putting double quotes around filenames."], ["WRITE ('w') vs Append ('a')", "WRITE ('w') overwrites existing data; append ('a') adds new lines at the end."], ["CLOSEFILE", "Flushes buffered writes to disk, prevents data corruption, and unlocks the file."], ["Maintainable code (4 pillars)", "Meaningful identifiers, comments (// or #), consistent indentation, and modular subroutines with constants."]],
      qs: [
        { q: "Which group lists four CIE 0478 practices for writing maintainable programs?", o: ["Meaningful identifiers, comments, consistent indentation, and modular subroutines with constants.", "Short single-letter names, comments, consistent indentation, and global variables everywhere.", "Meaningful identifiers, omitting indentation to save space, global variables, and subroutines.", "Comments, hard-coded values instead of constants, consistent indentation, and single-letter names."], a: 0, e: "The four CIE maintainability pillars are meaningful identifiers, comments (// or #), consistent indentation, and modular subroutines with named constants." },
        { q: "Which CIE 0478 pseudocode sequence correctly saves PlayerName to a file named savegame.txt?", o: ["OPENFILE savegame.txt FOR WRITE / WRITEFILE savegame.txt, PlayerName / CLOSEFILE savegame.txt", "OPENFILE \"savegame.txt\" FOR READ / WRITEFILE \"savegame.txt\", PlayerName / CLOSEFILE \"savegame.txt\"", "OPENFILE \"savegame.txt\" FOR WRITE / READFILE \"savegame.txt\", PlayerName / CLOSEFILE \"savegame.txt\"", "OPENFILE \"savegame.txt\" FOR WRITE / WRITEFILE \"savegame.txt\", PlayerName / CLOSEFILE \"savegame.txt\""], a: 3, e: "CIE file commands must put double quotes around filenames, open FOR WRITE to save with WRITEFILE, and finish with CLOSEFILE." }
      ]
    },
    sql: {
      title: "Single-table databases & SQL",
      words: [["Record, Field, Primary Key", "Record: row; Field: column; Primary Key uniquely identifies every record (never NULL)."], ["Six database data types", "TEXT/ALPHANUMERIC, CHAR, BOOLEAN, INTEGER, REAL, and DATE/TIME."], ["SQL clause order", "Always SELECT, FROM, WHERE, then ORDER BY (ASC default, DESC descending)."], ["COUNT() vs SUM()", "COUNT counts matching rows; SUM adds the numeric values inside one field."], ["SQL quotes & compound WHERE", "Quote 'Text' only (never numbers/booleans); always repeat the field name after AND/OR."], ["Declarative SQL", "States what data you want; the database engine handles filtering and sorting automatically."]],
      qs: [
        { q: "What is the mandatory CIE 0478 SQL clause order, and what is the default sort direction of ORDER BY?", o: ["SELECT, WHERE, FROM, ORDER BY — default ASC", "SELECT, FROM, WHERE, ORDER BY — default ASC", "SELECT, FROM, ORDER BY, WHERE — default DESC", "FROM, SELECT, WHERE, ORDER BY — default DESC"], a: 1, e: "SQL clauses must appear in the exact order SELECT, FROM, WHERE, ORDER BY (Some Frogs Wear Overcoats), with ASC as the default." },
        { q: "A table Members has fields Name (TEXT), Club (TEXT), and Fee (INTEGER). Which SQL query returns only Name and Fee for members in 'Coding' or 'Robotics', sorted highest Fee first?", o: ["SELECT Name, Fee FROM Members WHERE Club = 'Coding' OR 'Robotics' ORDER BY Fee DESC;", "SELECT * FROM Members WHERE Club = 'Coding' OR Club = 'Robotics' ORDER BY Fee DESC;", "SELECT Name, Fee FROM Members WHERE Club = 'Coding' OR Club = 'Robotics' ORDER BY Fee DESC;", "SELECT Name, Fee FROM Members WHERE Club = Coding OR Club = Robotics ORDER BY Fee DESC;"], a: 2, e: "Select only the requested fields (Name, Fee), quote text literals, repeat Club = after OR, and sort highest first with DESC." }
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

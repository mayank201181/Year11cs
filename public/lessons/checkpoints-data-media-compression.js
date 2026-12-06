/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Binary (0 and 1)", "CPU switches only know 0 and 1, encoding text, sound, and images."], ["Binary 1024 vs decimal 1000", "Storage units like KiB and GiB use binary 1024, not decimal 1000."], ["Lossy compression on code", "Lossy compression wrecks Python code on line one and corrupts programs."]],
      qs: [
        { q: "Why does Priya's 1 TB hard drive show only 931 GiB on her computer?", o: ["69 GiB of storage was reserved by the operating system's recycle bin", "Decimal 1000 on the drive box collided with binary 1024 used by the computer", "Lossy compression automatically deleted 69 GiB of unused files", "CPU switches can only store 931 binary numbers per terabyte"], a: 1, e: "Drive manufacturers use decimal 1000 for TB while computers use binary 1024 for GiB, so 1 TB displays as 931 GiB." },
        { q: "Priya wants to email her Python file and convert its byte size into KiB. Which choice avoids both mistakes Mr Teo warned her against?", o: ["Avoid lossy compression on the Python file, and divide bytes by 1024 for KiB", "Apply lossy JPEG compression to the Python file, and divide bytes by 1024 for KiB", "Avoid lossy compression on the Python file, and divide bytes by 1000 for KiB", "Apply lossy compression to the Python file, and divide bytes by 8 for KiB"], a: 0, e: "Lossy compression wrecks Python code on line one, and converting bytes to KiB requires dividing by binary 1024 instead of decimal 1000." }
      ]
    },
    text: {
      title: "Text: ASCII & Unicode",
      words: [["Character set", "Table mapping every character, digit, space, and control code to a unique binary number."], ["Standard ASCII", "7-bit character set holding 128 English letters, digits, punctuation, and control codes."], ["Extended ASCII", "8-bit (1-byte) character set holding 256 codes, adding accented Western European letters."], ["Unicode", "16- or 32-bit set covering all world scripts and emojis, producing larger files."], ["Consecutive ASCII codes", "Codes run sequentially: '0' is 48, 'A' is 65, 'a' is 97."]],
      qs: [
        { q: "How does Unicode compare with 7-bit or 8-bit ASCII?", o: ["Unicode uses fewer bits per character, creating smaller text files", "Unicode represents only 256 Western European characters using 8 bits", "Unicode uses more bits per character (16–32 bits) to represent world scripts and emojis, creating larger files", "Unicode assigns completely different codes from ASCII for the first 128 English characters"], a: 2, e: "Unicode uses 16–32 bits (1–4 bytes in UTF-8) to cover all world scripts and emojis, matching ASCII's first 128 codes at the cost of larger files." },
        { q: "In 8-bit ASCII, lowercase 'a' has denary code 97. What is the 8-bit binary ASCII code for 'd'?", o: ["01000100", "01100011", "01100101", "01100100"], a: 3, e: "'d' is 3 letters after 'a' (97 + 3 = 100), and 100 in 8-bit binary is 64 + 32 + 4 = 01100100." }
      ]
    },
    sound: {
      title: "Sound sampling, rate & resolution",
      words: [["Analogue-to-Digital Converter (ADC)", "Samples a continuously varying analogue sound wave at regular intervals into binary numbers."], ["Sample rate", "Number of sound amplitude samples taken per second, measured in Hertz (Hz)."], ["Sample resolution", "Bits stored per sample; higher resolution reduces quantisation error and widens dynamic range."], ["Bit rate", "Number of bits per second: sample rate × sample resolution × channels."], ["Sound file-size formula", "Bits = Sample Rate × Resolution × Seconds × Channels (1 mono, 2 stereo)."]],
      qs: [
        { q: "Which statement correctly defines sample rate and sample resolution for digital sound?", o: ["Sample rate is bits per second; sample resolution is samples per second in Hz", "Sample rate is samples taken per second (Hz); sample resolution is bits stored per sample", "Sample rate is the number of audio channels; sample resolution is the duration in seconds", "Sample rate is bits stored per sample; sample resolution is samples taken per second (Hz)"], a: 1, e: "Sample rate is amplitude samples taken per second (Hz), sample resolution is bits stored per sample, and bits per second is bit rate." },
        { q: "A stereo (2-channel) sound clip is recorded at 8192 Hz with a 16-bit sample resolution for 10 seconds. What is its uncompressed file size in KiB?", o: ["160 KiB", "640 KiB", "320 KiB", "2560 KiB"], a: 2, e: "Bits = 8192 × 16 × 10 × 2; dividing by 8 × 1024 gives (8192 ÷ 1024) × (16 ÷ 8) × 10 × 2 = 8 × 2 × 20 = 320 KiB." }
      ]
    },
    images: {
      title: "Bitmap images & colour depth",
      words: [["Bitmap image & pixels", "Grid of pixels (picture elements — smallest addressable coloured dots) stored as binary."], ["Image resolution", "Pixel dimensions (Width × Height); higher resolution reduces pixelation and increases file size."], ["Colour depth", "Bits used per pixel; n bits represent up to 2ⁿ distinct colours."], ["Pixelation", "Visible blocky squares seen when a low-resolution bitmap image is enlarged."], ["Metadata", "Header data (format, width, height, colour depth, date) letting software rebuild the pixel grid."]],
      qs: [
        { q: "Why does a real bitmap image file include a metadata header alongside its pixel data?", o: ["To double the colour depth from 8 bits to 16 bits automatically", "To stop pixelation when a low-resolution bitmap image is enlarged", "To convert the image into 1-bit monochrome during storage", "To store details like width, height, colour depth, and format so software can rebuild the 2D grid"], a: 3, e: "Metadata stores file format, width, height, colour depth, and capture details so software can reconstruct the 2D pixel grid." },
        { q: "A bitmap game icon measures 128 × 64 pixels and uses 16 colours. Ignoring metadata, what is its uncompressed file size in KiB?", o: ["4 KiB", "8 KiB", "16 KiB", "32 KiB"], a: 0, e: "16 colours require 4 bits per pixel (2⁴ = 16), so size = (128 × 64 × 4) ÷ (8 × 1024) = 4096 ÷ 1024 = 4 KiB." }
      ]
    },
    units: {
      title: "IEC storage units & 1024 maths",
      words: [["IEC binary units", "KiB, MiB, GiB, TiB, PiB, EiB scale by 1024 (2¹⁰) at each step."], ["SI decimal units", "kB, MB, GB, TB scale by 1000, as do kHz to Hz conversions."], ["Nibble and Byte", "1 nibble equals 4 bits; 1 Byte equals 8 bits (2 nibbles)."], ["1024 factor pairs", "512×2, 256×4, 128×8, 64×16, and 32×32 cancel 1024 cleanly without a calculator."], ["Method-mark expression", "Convert minutes to seconds (×60) and write the full ÷(8×1024×1024) MiB fraction first."]],
      qs: [
        { q: "Which list shows CIE 0478's IEC binary storage units in ascending order from smallest to largest?", o: ["KiB, MiB, GiB, PiB, TiB, EiB", "KiB, MiB, GiB, TiB, PiB, EiB", "MiB, KiB, GiB, TiB, PiB, EiB", "KiB, GiB, MiB, TiB, EiB, PiB"], a: 1, e: "King Milo Gave Tara Pure Energy gives the ascending IEC order: KiB < MiB < GiB < TiB < PiB < EiB, scaling by 1024 each step." },
        { q: "How many 512 KiB files can be stored on a completely empty 2 GiB memory card?", o: ["1024", "2048", "4000", "4096"], a: 3, e: "2 GiB = 2 × 1024 MiB = 2048 MiB, and since 512 KiB = 0.5 MiB, 2048 ÷ 0.5 = 4096 files fit." }
      ]
    },
    compress: {
      title: "Lossless (RLE) vs lossy compression",
      words: [["Reasons to compress", "Uses less storage space, allows faster transmission, and consumes less network bandwidth."], ["Lossless compression", "Reduces size with zero data lost, restoring the exact original (RLE, ZIP, PNG, FLAC)."], ["Lossy compression", "Permanently deletes perceptually redundant data for much smaller files; original cannot return (MP3, JPEG)."], ["Perceptual music shaping", "MP3 removes frequencies outside 20 Hz–20 kHz and quieter sounds masked by louder ones."], ["Run-Length Encoding (RLE)", "Lossless algorithm replacing consecutive identical values with (count, value) pairs; can enlarge alternating data."]],
      qs: [
        { q: "How does MP3 lossy compression shrink the file size of a music recording?", o: ["Perceptual music shaping permanently removes frequencies outside human hearing and quieter sounds masked by louder ones", "Run-Length Encoding replaces repeated sound waves so the 100% identical original can always be restored", "Dictionary coding replaces repeated musical notes with short tokens with zero loss of audio data", "It halves the recording's duration by deleting every second sample from the track"], a: 0, e: "MP3 uses perceptual music shaping to permanently delete frequencies outside 20 Hz–20 kHz and quieter sounds masked by simultaneous louder sounds." },
        { q: "A 12-byte row of 8-bit pixels has colour codes B B B B R R R B B B B B. If each RLE (count, value) pair takes 2 bytes, what is the RLE encoding and compressed size?", o: ["(9, B), (3, R) — 4 bytes", "(4, B), (3, R), (5, B) — 3 bytes", "(4, B), (3, R), (5, B) — 6 bytes", "(4, B), (3, R), (5, B) — 24 bytes"], a: 2, e: "RLE groups only consecutive identical runs—(4, B), (3, R), (5, B) without merging separated Bs—so 3 pairs × 2 bytes = 6 bytes." }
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

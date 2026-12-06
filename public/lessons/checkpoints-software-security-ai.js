/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Prettyprinting", "Formats source code on screen for readability, not for printing onto paper."], ["Pharming", "Redirects a genuine URL automatically to a fake website with zero clicks."], ["Cookies", "Plain-text files stored by browsers; they are not executable code or viruses."], ["Software chatbot", "Pure software AI program, not a robot, because it has no physical body."]],
      qs: [
        { q: "Which term describes an attack that redirects a genuine URL to a fake website with zero clicks?", o: ["Phishing", "Pharming", "Prettyprinting", "Cookie hijacking"], a: 1, e: "Pharming automatically redirects a genuine typed URL to a fake website without requiring the user to click any link." },
        { q: "A student hits 'Prettyprint' in a code editor expecting their program to print onto paper. What actually happens?", o: ["The editor sends a formatted copy straight to the nearest printer", "The editor redirects the source code to a remote web server", "The editor formats the code neatly on screen with zero paper printed", "The editor compiles the code into a printable virus-checked file"], a: 2, e: "Prettyprinting only formats source code visually on screen for readability and has no connection to paper printers." }
      ]
    },
    os: {
      title: "Software, OS functions & interrupts",
      words: [["System vs application software", "System software manages hardware; application software performs user tasks (use generic names, not brands)."], ["Firmware (BIOS/UEFI)", "Non-volatile ROM bootloader running POST checks and loading the OS kernel into RAM."], ["GUI vs CLI", "GUI uses WIMP (intuitive, higher RAM); CLI uses typed commands (fast, low memory)."], ["Operating System (OS)", "System software managing HCI, memory, multitasking, peripheral drivers, files, and user security."], ["Interrupt", "Hardware or software signal requesting the CPU to temporarily pause its current task."], ["Interrupt Service Routine (ISR)", "Services an interrupt after finishing FDE, checking priority, and saving registers onto a RAM stack."]],
      qs: [
        { q: "When a computer is switched on, where is the bootloader firmware stored and what does it load into RAM?", o: ["Stored in non-volatile ROM; loads the Operating System kernel from secondary storage into RAM", "Stored in volatile RAM; loads application software from ROM into the CPU", "Stored on the SSD; loads POST hardware checks into non-volatile ROM", "Stored in CPU registers; loads device drivers directly into the BIOS"], a: 0, e: "At startup volatile RAM is empty, so non-volatile ROM firmware (BIOS/UEFI) runs POST checks and loads the OS kernel from secondary storage into RAM." },
        { q: "A printer paper-jam hardware interrupt arrives while the CPU is halfway through decoding a video instruction. What must the CPU do FIRST?", o: ["Pause immediately mid-instruction and jump straight to the printer ISR", "Copy the Operating System kernel back into ROM to prevent data loss", "Restore previously saved registers from the RAM stack before checking priority", "Finish the current Fetch–Decode–Execute cycle, then check the interrupt's priority"], a: 3, e: "Under F-P-S-I-R, the CPU never pauses mid-instruction: it finishes the current FDE cycle first, checks priority, saves registers to a RAM stack, runs the ISR, and restores registers." }
      ]
    },
    translators: {
      title: "Languages, translators & IDEs",
      words: [["High-level vs assembly language", "High-level is portable and readable; assembly uses mnemonics for compact, direct hardware control."], ["Assembler", "Translates low-level assembly mnemonics 1-to-1 into compact binary machine code."], ["Compiler", "Translates an entire high-level program once into a fast, standalone machine-code executable."], ["Interpreter", "Translates and runs high-level code line by line, halting at the first error."], ["IDE", "Integrated Development Environment combining editor, translators, diagnostics, auto-completion, auto-correction, debugger, and prettyprinting."], ["Prettyprinting", "IDE feature formatting code on screen with syntax colour-coding and automatic indentation."]],
      qs: [
        { q: "Which statement accurately describes how an interpreter translates a high-level program?", o: ["It translates the entire program once and outputs a standalone executable file", "It translates and runs code line by line, halting at the first error without producing an executable", "It maps low-level assembly mnemonics 1-to-1 into binary machine code for ROM", "It prints a complete error report at the end and hides the original source code"], a: 1, e: "An interpreter translates and executes high-level code line by line, halting at the first error to pinpoint bugs, and produces no standalone executable." },
        { q: "A game studio finishes coding a 50,000-line game in a high-level language and wants fast execution with hidden source code at commercial launch. Which translator should it use?", o: ["A compiler, because it builds a fast standalone executable that runs without exposing source code", "An interpreter, because it executes line by line and hides source code on the customer's device", "An assembler, because it translates high-level game code 1-to-1 into compact binary", "Prettyprinting, because it colour-codes and encrypts high-level code before release"], a: 0, e: "A compiler translates the whole high-level program once into a fast standalone machine-code executable that runs without exposing source code or needing the compiler." }
      ]
    },
    web: {
      title: "Internet, WWW, DNS, HTTPS & cookies",
      words: [["Internet vs WWW", "Internet is the global physical network; WWW is web pages accessed via HTTP/HTTPS."], ["URL", "Text web address made of protocol, domain name, and file path."], ["Web browser", "Application software rendering HTML, CSS, and JavaScript while managing tabs, bookmarks, history, and cookies."], ["DNS server", "Looks up a domain name in its database and returns the matching IP address."], ["HTTPS (SSL/TLS)", "Verifies a server's digital certificate and agrees session keys to transmit encrypted web pages."], ["Session vs persistent cookies", "Plain-text: session cookies clear on close (RAM); persistent cookies remain until expiry (SSD/HDD)."]],
      qs: [
        { q: "What is the role of a DNS server when a user types a URL into a web browser?", o: ["It encrypts HTML, CSS, and media files using SSL/TLS before sending them to the browser", "It stores temporary session cookies in RAM to keep an online shopping basket active", "It looks up the domain name and returns the web server's numerical IP address", "It interprets and renders HTML, CSS, and JavaScript onto the user's screen"], a: 2, e: "A DNS server looks up a human-readable domain name in its database and returns the matching numerical IP address so routers can forward packets to the web server." },
        { q: "A student visits https://portal.cie-notes.org/revision/paper1.html. Which part of this URL is the domain name?", o: ["https", "/revision/paper1.html", "https://portal.cie-notes.org", "portal.cie-notes.org"], a: 3, e: "A URL splits into protocol (https), domain name (portal.cie-notes.org), and file path (/revision/paper1.html)." }
      ]
    },
    security: {
      title: "Cyber threats, defences & encryption",
      words: [["Phishing vs pharming", "Phishing requires clicking fake email links; pharming redirects URLs automatically via malware or poisoned DNS."], ["DDoS & proxy server", "Botnet floods a server blocking users; a proxy server filters and absorbs the surge."], ["Virus, worm & Trojan", "Virus needs host files; worm spreads standalone across networks; Trojan disguises as useful software."], ["Firewall", "Checks incoming and outgoing traffic against rules and blocklists, blocking unauthorised connections."], ["Encryption", "Scrambles plaintext into meaningless ciphertext; it prevents reading stolen data, not interception."], ["Symmetric vs asymmetric encryption", "Symmetric shares one key; asymmetric encrypts with recipient's Public Key, decrypts with their Private Key."]],
      qs: [
        { q: "Which type of malware is standalone and self-replicates automatically across networks without needing a host file or human action?", o: ["Worm", "Virus", "Trojan horse", "Adware"], a: 0, e: "A worm is standalone and self-replicates automatically across networks without a host file or human action, unlike a virus (needs host file and human action) or Trojan (disguised as useful software)." },
        { q: "Alice wants to send a confidential bank PIN to Bob using asymmetric encryption so only Bob can read it. Which keys must be used?", o: ["Alice encrypts with Alice's Private Key; Bob decrypts with Alice's Public Key", "Alice encrypts with Bob's Public Key; Bob decrypts with Bob's Private Key", "Alice encrypts with Bob's Private Key; Bob decrypts with Bob's Public Key", "Alice and Bob both encrypt and decrypt using one shared Public Key"], a: 1, e: "In asymmetric encryption, a confidential message is encrypted using the recipient's Public Key (Bob's) so that only the recipient's secret Private Key (Bob's) can decrypt it." }
      ]
    },
    ai: {
      title: "Automated systems, robotics & AI",
      words: [["Automated system", "Sensors, ADC, microprocessor, and actuators operating in a feedback loop without constant human input."], ["Robot (3 traits)", "Machine having a mechanical structure, electrical components, and programmability (software chatbots are excluded)."], ["Independent vs dependent robot", "Independent robots act autonomously without human control; dependent robots are directly guided by humans."], ["Expert System (U-I-K-R)", "Mimics a specialist using User Interface, Inference Engine, Knowledge Base (facts), and Rule Base."], ["Inference Engine", "Reasoning brain applying Rule Base IF–THEN rules to facts in the Knowledge Base."], ["Machine Learning (ML)", "AI subset that adapts its own models from training data without explicit reprogramming."]],
      qs: [
        { q: "Which component of an Expert System acts as the reasoning brain, applying IF–THEN rules to domain facts to deduce a conclusion?", o: ["Knowledge Base", "Rule Base", "Inference Engine", "User Interface"], a: 2, e: "The Inference Engine is the reasoning brain of an Expert System, applying IF–THEN rules from the Rule Base to facts in the Knowledge Base." },
        { q: "A hospital AI system scans 500,000 X-rays and improves its tumour-detection accuracy from 78% to 97% without anyone rewriting its rules. Which technology is this?", o: ["An Expert System", "An automated feedback loop", "A dependent robot", "Machine Learning"], a: 3, e: "Machine Learning algorithms are trained on datasets and automatically adapt their own models from experience to improve accuracy without explicit reprogramming." }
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

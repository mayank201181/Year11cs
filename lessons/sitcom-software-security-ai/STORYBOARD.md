# Storyboard — Stack Overflowed · Ep 5: Zero-Click Chaos
**Topic:** Software, Internet, Cyber Security & AI (CIE IGCSE Computer Science 0478, Paper 1 — Chapters 4, 5 & 6)
**Cast:** Priya (`priya`), Mr Teo (`mr_teo`), Bit (`bit`), Gate (`gate`), Trace (`trace`), Narrator (`narr`).
**Kit:** `lib.js`, `kit.js`, `sitcom.js`, `cs11.js` (`cs11Director`, `cs11Room`, `cs11StageBg`, `cs11Title`, `cs11Cast`, `cs11Card`, `cs11Steps`, `cs11Compare`, `cs11Stamp`, `cs11QuizScene`), plus bespoke animated CS system SVG rigs built cleanly inside each scene file.

---

## 00 `cold`: Zero-Click Chaos (No chapter card)
**Layout & art:** `cs11Room` (Room C3, CIE 0478 CS) + animated **Room C3 Panic Terminal** cycling through Priya's three blunders (`Prettyprint → Paper?`, `Zero-Click Redirect!`, `Chatbot = Robot?`) + red `cs11Stamp('4 EXAM TRAPS!')` with camera shake + confessional cuts for Priya, Bit, Gate, and Trace + `cs11Title('Episode 5: Zero-Click Chaos')` with all five cast members along the bottom.
- `open`: Wide push-in on Room C3; location pill `Room C3 · Singapore · CIE 0478 Paper 1 (Ch 4, 5 & 6)`.
- `priya1`: Priya (`annoyed`) beside the animated Room C3 Panic Terminal flashing her three morning disasters (Prettyprint, zero-click bank URL redirect, laptop chatbot).
- `teo1`: Mr Teo (`deadpan`) beside shocked Priya + red `cs11Stamp('4 EXAM TRAPS!')` with camera shake + feedback card correcting prettyprinting, pharming, cookies, and robots.
- `priya2`: Priya confessional (`shock`, sweat) with Paper 1 Chapters 4–6 roadmap card (OS, Translators, DNS/HTTPS, Cyber Security, Encryption, Automation & AI).
- `bit1`: Bit confessional (`happy`) with lower third + software stack, ISR, and compiler/interpreter badge card.
- `gate1`: Gate confessional (`smug`) with lower third + DNS, SSL/TLS padlock, firewall/proxy, and asymmetric key shield card.
- `trace1`: Trace confessional (`happy`) with lower third + automated loop, 3 robot traits, Expert System, and Machine Learning card.
- `title`: Full `cs11Title` **STACK OVERFLOWED — Episode 5: Zero-Click Chaos** with all 5 cast members lined up underneath.

---

## 01 `os`: Software, OS functions & interrupts
**Layout & art:** `cs11Room` + `cs11StageBg` dark spotlight for the **Showpiece: Software Hierarchy Stack & Live CPU Interrupt / ISR Handshake Rig** (left panel: Hardware → ROM Firmware/BIOS → OS & Utilities → Applications; right panel: 5-step `F-P-S-I-R` interrupt cycle with animated `PC` / `ACC` register blocks pushing onto a RAM Stack, jumping to `ISR`, and popping back cleanly!).
- `stack`: Mr Teo on `cs11Room` with `cs11Compare` contrasting **System Software** (OS, utilities, drivers, translators) vs **Application Software** (word processor, spreadsheet, browser — with red pill `No brand names!`).
- `boot`: **SHOWPIECE (Mode A — Boot Stack)** on `cs11StageBg` with Bit: glowing boot arrow rises from **Physical Hardware** → **Firmware (BIOS/UEFI in ROM, POST)** → copying **OS Kernel** from SSD into empty volatile **RAM** → **Applications**.
- `hci`: Priya with `cs11Compare` contrasting **GUI (WIMP)** (Windows, Icons, Menus, Pointers; intuitive, more RAM/CPU) vs **CLI** (typed commands; low memory, faster, scriptable for technicians).
- `osjobs`: Mr Teo presents `cs11Steps` listing the remaining 5 core OS functions (Memory Management, Multitasking time slices, Peripheral/Driver Management, File Management, User Security).
- `intdef`: Bit on `cs11StageBg` defines an **interrupt** (replacing wasteful polling) with side-by-side **Hardware Interrupts** (key press, paper jam) vs **Software Interrupts** (division by zero, memory conflict).
- `isr1`: **SHOWPIECE (Mode B — Live Interrupt & ISR Cycle)** with Trace: steps 1–2 animate (**1. Signal Arrives** → **2. Finish Current FDE Cycle & Check Priority** — never mid-instruction!).
- `isr2`: **SHOWPIECE (Steps 3–5)**: glowing `PC` and `ACC` packets slide onto the **RAM Stack** → **4. Run ISR** ('Out of paper' alert) → **5. Restore Registers** back to CPU!
- `nested`: Gate confessional with LIFO **Nested Interrupt Stack** card showing a higher-priority power-fail snapshot pushing on top and unwinding safely.

---

## 02 `translators`: Languages, translators & IDEs
**Layout & art:** `cs11Room` + `cs11StageBg` featuring the **Showpiece: Compiler vs Interpreter vs Assembler Factory Line** (three animated glowing pipelines: Compiler converting whole source → `.exe` + end error log; Interpreter stepping Line 1 → Line 2 → halting on Line 3 red error; Assembler mapping `LDA #5` 1-to-1 → `00100101`).
- `levels`: Gate on `cs11Room` with `cs11Compare` contrasting **High-Level Language** (English-like, portable, 1-to-many, easy debug) vs **Low-Level Assembly / Machine Code** (mnemonics / binary, CPU-dependent, direct hardware control).
- `asm`: Mr Teo highlights the **32 KiB ROM washing machine microcontroller** worked example alongside the glowing **Assembler 1-to-1 Mnemonic Pipeline** (`LDA / ADD / STO → Binary`).
- `studio`: Priya confessional introducing NovaGames' **50,000-line game** dilemma (fast line-by-line debugging during coding vs fast, hidden-source standalone release).
- `comp`: **SHOWPIECE (Compiler Factory Line)** on `cs11StageBg` with Bit: whole source enters → single pass compiles loops once → outputs standalone **`.exe` Executable** + full error report at end (hides source code!).
- `interp`: **SHOWPIECE (Interpreter Line-by-Line Track)** with Trace: scans Line 1 ✓ → Line 2 ✓ → Line 3 ✗ **HALTS AT FIRST ERROR!** Zero `.exe` produced; interpreter needed every run.
- `ide1`: Priya on `cs11Room` with `cs11Steps` introducing core **IDE** features (Code Editor, Built-in Translators, Error Diagnostics, Auto-completion, Auto-correction).
- `ide2`: Trace confessional showcasing the **Runtime Environment & Debugger** card (Single-stepping, Breakpoints, Variable Watch Window).
- `pretty`: Mr Teo busts Priya's cold-open mistake with red `cs11Stamp('NOT A PRINTER!')` + glowing colour-coded indented code card explaining **Prettyprinting**.

---

## 03 `web`: Internet, WWW, DNS, HTTPS & cookies
**Layout & art:** `cs11Room` + `cs11StageBg` featuring the **Showpiece: URL Anatomy Bar + Live Browser ↔ DNS Server ↔ Web Server HTTPS/TLS Handshake Pipeline** (animated packet orbs travelling step-by-step across nodes with padlock illumination).
- `netwww`: Mr Teo on `cs11Room` with `cs11Compare` separating **The Internet** (global physical network infrastructure: routers, cables, servers) vs **World Wide Web** (web pages accessed via HTTP/HTTPS).
- `url`: Priya on `cs11StageBg` activates the animated **URL Dissector Bar** splitting `https://shop.tanglinbooks.sg/cart/checkout.html` into colour-coded **Protocol**, **Domain Name**, and **File Path / Filename**.
- `browser`: Bit presents a **Web Browser (Application Software)** card (renders HTML/CSS/JS, navigation/tabs, bookmarks, history, cookies).
- `dns`: **SHOWPIECE (Steps 1–3 — DNS Lookup)** with Gate: animated amber query orb flies **Browser → DNS Server** (`shop.tanglinbooks.sg?`) → lookup table flashes **`203.0.113.42`** → IP orb flies back!
- `tls`: **SHOWPIECE (Steps 4–5 — HTTPS & SSL/TLS Handshake)** with Gate: green request hits **Web Server** → server sends **Digital Certificate** (Public Key + CA signature) → browser verifies → golden **Padlock** snaps shut with agreed session keys!
- `render`: **SHOWPIECE (Step 6 — Encrypted HTML Render)** with Bit: encrypted ciphertext packet glides back to Browser, unlocks into clean rendered HTML web page!
- `cookie1`: Priya confessional (`shock`) holding the cookie myth card ("Cookies are spyware viruses?!") with red `cs11Stamp('TEXT DATA ONLY!')`.
- `cookie2`: Trace presents `cs11Compare` contrasting **Session Cookies** (RAM, deleted on browser close, shopping basket) vs **Persistent Cookies** (SSD/HDD, saved until expiry/deletion, logins & preferences).

---

## 04 `security`: Cyber threats, defences & encryption
**Layout & art:** `cs11Room` + `cs11StageBg` featuring two bespoke animated showpieces: **Showpiece A: Cyber Threat vs Defence Shield Matrix** (Phishing vs Pharming, DDoS Botnet → Proxy Shield, Malware Trio) and **Showpiece B: Symmetric vs Asymmetric Key Vault** (Eve sniffing Key K vs Priya → Dr Chen Public/Private Key lock).
- `phish`: **SHOWPIECE A (Phishing vs Pharming Split)** on `cs11StageBg` with Gate: Left shows baited email link requiring a **CLICK** (**Phishing**); Right shows poisoned DNS/device **AUTO-REDIRECTING** a genuine typed URL with **ZERO CLICKS** (**Pharming**).
- `attacks`: Trace displays a crisp 4-row Threat & Countermeasure grid (**Brute-force**, **Data interception / Packet sniffer**, **Hacking**, **Social engineering**).
- `ddos`: **SHOWPIECE A (DDoS Botnet vs Proxy Shield)** with Bit: multiple red zombie botnet dots flood toward a web server, while a glowing cyan **Proxy Server Shield** absorbs and filters the surge!
- `mal1`: Mr Teo on `cs11StageBg` displays the **Malware Distinction Matrix** separating **Virus** (host file + human action), **Worm** (standalone, auto-replicates across networks), and **Trojan Horse** (disguised as useful app, backdoor, no self-replication).
- `mal2`: Priya presents the remaining three malware threats with exact CIE defences: **Spyware / Keylogger** (→ on-screen virtual keyboard / drop-downs), **Ransomware** (→ offline backups), and **Adware** (pop-up flood).
- `defend`: Gate on `cs11Room` displays the **4-Layer Defence Stack** (**Firewall** rules/allowlists, **Proxy Server** cache/IP-hiding/DDoS filter, **2FA & Biometrics**, **Access Levels**).
- `encrule`: Mr Teo stamps **`UNREADABLE, NOT UN-INTERCEPTABLE!`** over Plaintext + Key → Ciphertext card — busting the #1 CIE encryption misconception.
- `sym`: **SHOWPIECE B (Symmetric Vault)** with Bit: single red **Shared Key K** locks plaintext into ciphertext, while Eve intercepts Key K mid-flight (**Key-Exchange Problem**!).
- `asym`: **SHOWPIECE B (Asymmetric Key Pair)** with Gate: Priya locks medical report with **Dr Chen's Public Key** (openly shared) → Eve cannot unlock it → **Dr Chen's Private Key** (never leaves Dr Chen!) unlocks cleanly!

---

## 05 `ai`: Automated systems, robotics & AI
**Layout & art:** `cs11Room` + `cs11StageBg` featuring **Showpiece A: Automated System Continuous Feedback Loop (`Sensor → ADC → Microprocessor → DAC → Actuator`)** and **Showpiece B: 4-Component AI Expert System Inference Diagram (`User Interface ↔ Inference Engine ↔ Knowledge Base + Rule Base`)** + **ML Accuracy Curve (78% → 97%)**.
- `auto`: **SHOWPIECE A** on `cs11StageBg` with Bit: glowing cyan signal pulse circles continuously through **Sensors** (temp/moisture/light) → **ADC** → **Microprocessor** (preset rules) → **DAC** → **Actuators** (motors/valves/heaters) → back to physical environment!
- `autopro`: Priya on `cs11Room` with `cs11Compare` balancing **Automated System Advantages** (fast reaction, 24/7, safe in hazardous zones, efficient) vs **Disadvantages** (high initial cost, specialist maintenance, cyber/sensor risk, unforeseen events).
- `robot`: Mr Teo displays the **3 Mandatory Robot Traits Checklist** (`1. Mechanical structure`, `2. Electrical components`, `3. Programmable`) + red `cs11Stamp('NOT A ROBOT!')` stamped over a software chatbot!
- `indep`: Trace confessional with `cs11Compare` contrasting **Independent (Autonomous) Robots** (warehouse robot, Mars rover) vs **Dependent Robots** (surgical arm, factory cobot).
- `aitypes`: Gate displays the **AI Capability Ladder** (**Narrow AI** → **General AI** → **Strong AI**).
- `expert1`: **SHOWPIECE B (Expert System Architecture)** on `cs11StageBg` with Trace: lights up **User Interface** (Yes/No prompts & diagnosis) connected to the central pulsing **Inference Engine** (reasoning brain) + mnemonic chip **`U-I-K-R`**.
- `expert2`: **SHOWPIECE B (Live Car-Fault Deduction)** with Mr Teo: **Rule Base** (`IF voltage < 11.5 AND starter clicks THEN faulty alternator`) and **Knowledge Base** (voltage specs for 400 car models) feed signals into the **Inference Engine** to flash diagnosis!
- `ml`: Priya on `cs11StageBg` shows a glowing **Machine Learning Adaptation Bar** climbing from **78% → 97%** across **500,000 X-rays** — adapting weights from data without explicit reprogramming (spam filters, fraud detection, recommendations).

---

## 06 `recap`: Save yourself some marks (`short: "★"`)
**Layout & art:** `cs11Room` for 3 stacked Memory Hook cards, then 6 rapid confessional shots (`mr_teo`, `bit`, `gate`, `trace`, `gate`, `priya`) with red-tabbed CIE 0478 Examiner Trap cards.
- `intro`: Mr Teo introduces 3 memory hooks and 6 high-tariff traps across Chapters 4, 5, and 6.
- `hooks`: Three ticked hook cards stack in (**F-P-S-I-R**, **Phishing Hook vs Pharming Soil**, **U-I-K-R**).
- `t1`..`t6`: Six rapid-fire examiner trap cards directly matching `guide.ts` misconceptions and exam mistakes.

---

## 07 `quiz`: Quick-fire quiz (`short: "?"`)
**Layout & art:** `cs11QuizScene(S, ...)` with 5 questions (`q1..q5`, each `pause: 4.0`) and answers (`a1..a5`), `outro` to **Practise**, plus custom stinger overlay (`sting1`, `sting2`) showing Room C3's Printer flashing **`HARDWARE INTERRUPT · OUT OF PAPER (PRIORITY HIGH)`** — *"Not a DDoS — and Prettyprint still won't print it!"*.

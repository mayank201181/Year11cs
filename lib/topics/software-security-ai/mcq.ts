import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "software-security-ai-m1",
    title: "Software, Cyber Security & AI — MCQ Paper 1 (Core Foundations)",
    questions: [
      {
        id: "software-security-ai-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "system-app-interrupts",
        question:
          "Which of the following is an example of **system software** rather than application software?",
        options: [
          "A disk defragmentation utility",
          "A photo-editing program",
          "A spreadsheet package used for household budgets",
          "A web browser used to view news articles",
        ],
        answerIndex: 0,
        hints: [
          "System software maintains or controls the computer's hardware, whereas application software performs everyday tasks directly for the user.",
        ],
        explanation:
          "A disk defragmentation utility reorganises blocks on magnetic storage to maintain hardware performance, making it **system software**. Spreadsheets, photo editors, and web browsers perform user-oriented tasks, so they are **application software**.",
      },
      {
        id: "software-security-ai-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "system-app-interrupts",
        question:
          "When a desktop computer is first switched on and RAM is completely empty, what is the immediate role of the **firmware (BIOS / bootloader)** stored in ROM?",
        options: [
          "To translate domain names into IP addresses before the screen turns on",
          "To compile all high-level user programs into machine code",
          "To permanently store the user's word-processing documents",
          "To run hardware startup checks and copy the Operating System kernel from secondary storage into RAM",
        ],
        answerIndex: 3,
        hints: [
          "Think about why ROM must be non-volatile when power is first applied and where the Operating System normally lives while power is off.",
        ],
        explanation:
          "At power-on, volatile RAM holds nothing, so the CPU executes non-volatile **firmware (BIOS/UEFI bootloader)** in ROM, which checks hardware (POST) and loads part of the **Operating System** from SSD/HDD into RAM. Firmware does not compile user apps, resolve DNS, or store user documents.",
      },
      {
        id: "software-security-ai-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "A network technician prefers a **Command Line Interface (CLI)** over a Graphical User Interface (GUI) when configuring a remote server. Which statement gives a valid CIE reason for choosing a CLI?",
        options: [
          "The technician does not need to learn or type any exact command syntax",
          "A CLI uses WIMP icons and pointers so novices can click menus intuitively",
          "A CLI requires less memory/processing power and gives direct, unrestricted text control over system settings",
          "A CLI prevents any software interrupts from occurring on the server",
        ],
        answerIndex: 2,
        hints: [
          "Compare what a CLI displays (plain text prompts) against a GUI (windows, icons, menus, pointers).",
          "Which interface uses far less RAM and lets an expert script or access settings not exposed in GUI menus?",
        ],
        explanation:
          "A **CLI** uses minimal RAM and CPU overhead because no graphical WIMP elements are rendered, and it allows technicians direct command-level control. Memorising exact syntax is a *disadvantage* of CLI, WIMP belongs to a **GUI**, and neither interface disables software interrupts.",
      },
      {
        id: "software-security-ai-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "Which statement accurately describes **Assembly Language**?",
        options: [
          "It is a portable high-level language that runs unchanged on every CPU architecture",
          "It is written purely in binary 1s and 0s and requires no translator before CPU execution",
          "It is a low-level language using mnemonics that allows direct manipulation of CPU registers and is translated by an assembler",
          "Each single statement translates into dozens of machine-code instructions via an interpreter",
        ],
        answerIndex: 2,
        hints: [
          "Recall the three language tiers: High-Level Language, Assembly Language, and Machine Code.",
          "Assembly sits just above binary machine code and uses short codes like `LDA` and `STO`.",
        ],
        explanation:
          "**Assembly language** is a low-level language using human-readable **mnemonics** (1-to-1 with machine instructions) that gives direct access to hardware registers and is translated by an **assembler**. Pure binary needing no translator is **machine code**, while portable 1-to-many languages are **high-level languages**.",
      },
      {
        id: "software-security-ai-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "languages-translators-ide",
        question:
          "In an Integrated Development Environment (IDE), what does the feature **prettyprinting** do?",
        options: [
          "Sends source code to a physical laser printer with decorative page borders and coloured headers",
          "Applies colour-coding to syntax keywords/strings and automatic indentation to make source code easier to read",
          "Encrypts variable names and comments into ciphertext so hackers cannot read the source code",
          "Translates high-level source code into a standalone binary machine-code executable file for distribution",
        ],
        answerIndex: 1,
        hints: [
          "Don't fall for the word 'printing' — in an IDE this happens entirely on the screen inside the code editor!",
        ],
        explanation:
          "**Prettyprinting** formats code visually inside the IDE editor using **syntax colour-coding** and **automatic indentation** so structure and reserved words stand out clearly. It has nothing to do with physical paper printers, compiling executables, or encryption.",
      },
      {
        id: "software-security-ai-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "A student is still writing and debugging a new Python program and wants execution to pause on the exact line of the very first syntax error. Which translator is best suited for this stage, and why?",
        options: [
          "An interpreter, because it translates and executes code line by line, stopping immediately at the first error",
          "An assembler, because it converts English loops directly into HTML",
          "A device driver, because it manages syntax buffers in RAM",
          "A compiler, because it executes every error-free line after the bug and produces a standalone executable anyway",
        ],
        answerIndex: 0,
        hints: [
          "High-level languages use either a compiler or an interpreter.",
          "Which one translates statement-by-statement and halts right where the first error sits?",
        ],
        explanation:
          "An **interpreter** translates and executes high-level code **line by line**, halting immediately when it hits the first error — making live debugging rapid. A **compiler** scans the whole program first and refuses to build an executable if any syntax error exists.",
      },
      {
        id: "software-security-ai-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "internet-web-protocols",
        question:
          "Consider the URL `https://www.greenhouse-tech.org/sensors/guide.html`. Which part is the **domain name**?",
        options: [
          "guide.html",
          "www.greenhouse-tech.org",
          "/sensors/guide.html",
          "https",
        ],
        answerIndex: 1,
        hints: [
          "Split the URL into `protocol://domain_name/path/filename`.",
        ],
        explanation:
          "In `https://www.greenhouse-tech.org/sensors/guide.html`, `https` is the **protocol**, `www.greenhouse-tech.org` is the **domain name** (web server host), and `/sensors/guide.html` is the **path and filename**.",
      },
      {
        id: "software-security-ai-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "What is the primary distinction between **the Internet** and **the World Wide Web (WWW)**?",
        options: [
          "The Internet is a web browser program, whereas the WWW is a search engine",
          "They are identical terms for wireless Wi-Fi connections",
          "The WWW is a physical network of undersea cables, whereas the Internet is a collection of HTML files",
          "The Internet is the global physical infrastructure of interconnected networks, whereas the WWW is the collection of web pages accessed over the Internet",
        ],
        answerIndex: 3,
        hints: [
          "One is hardware/network infrastructure (routers, cables, TCP/IP); the other is a service of linked HTML documents running on top of it.",
          "Email and file transfer also use the physical network without being web pages.",
        ],
        explanation:
          "**The Internet** is the worldwide physical infrastructure of interconnected networks (routers, switches, fibre cables, servers), whereas **the World Wide Web (WWW)** is the collection of HTTP/HTTPS web pages and multimedia resources accessed *over* that infrastructure.",
      },
      {
        id: "software-security-ai-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "A shopper adds three books to an online basket without logging into an account, then accidentally closes the entire web browser. When they reopen the site, the basket is empty. Which mechanism stored the basket items?",
        options: [
          "A session cookie stored temporarily in RAM and deleted when the browser closed",
          "A hardware interrupt stored inside the CPU accumulator",
          "A persistent cookie stored permanently in non-volatile ROM",
          "A Trojan horse installed by the DNS server",
        ],
        answerIndex: 0,
        hints: [
          "Websites use two kinds of cookies: one survives closing the browser and one disappears immediately when the session ends.",
          "Where is temporary session data kept while the browser is open?",
        ],
        explanation:
          "**Session cookies** are stored in temporary memory (**RAM**) and are automatically deleted as soon as the web browser is closed, which clears an unlogged-in shopping basket. **Persistent cookies** are saved to secondary storage (SSD/HDD, never ROM) and survive browser restarts.",
      },
      {
        id: "software-security-ai-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cyber-threats-encryption",
        question:
          "Which cyber threat relies on sending **legitimate-looking emails** containing a **link** that tricks the recipient into clicking through to a fake website to steal personal details?",
        options: [
          "Brute-force attack",
          "Distributed Denial of Service (DDoS)",
          "Pharming",
          "Phishing",
        ],
        answerIndex: 3,
        hints: [
          "Think of 'casting a bait email hook' that requires the user to click a link.",
        ],
        explanation:
          "**Phishing** uses fraudulent emails impersonating trusted organisations with a clickable link to a bogus site. **Pharming** redirects genuine typed URLs automatically via malicious code on a device or DNS server *without* needing an email click.",
      },
      {
        id: "software-security-ai-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "How does a **worm** differ from a **computer virus**?",
        options: [
          "A worm is a standalone self-replicating program that spreads automatically across networks without needing a host file or human action",
          "A worm requires a spreadsheet host file and a user double-click to spread, whereas a virus spreads without any host file",
          "A worm is hardware firmware stored in ROM, whereas a virus is stored in cache",
          "A worm only displays harmless pop-up adverts, whereas a virus encrypts data for Bitcoin",
        ],
        answerIndex: 0,
        hints: [
          "Ask two questions: Does it attach itself to an existing host program? Does a human have to open that file to trigger replication?",
          "A virus needs both; how does a worm spread across a LAN or the Internet?",
        ],
        explanation:
          "A **worm** is standalone malware that self-replicates automatically across network connections exploiting security flaws, needing **no host program and no human action**. A **virus** attaches itself to a legitimate host file and requires human action (running/opening the host) to execute and spread.",
      },
      {
        id: "software-security-ai-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "What is the **exact security effect** of encrypting sensitive data before transmitting it across a public Wi-Fi network?",
        options: [
          "It physically blocks wireless packet sniffers and eavesdroppers from capturing any radio waves over Wi-Fi",
          "It automatically scans for and permanently deletes spyware or ransomware stored on the sender's internal SSD",
          "It scrambles plaintext into unreadable ciphertext so intercepted packets cannot be understood without the decryption key",
          "It prevents distributed botnets from flooding the Wi-Fi router with millions of fake DDoS connection requests",
        ],
        answerIndex: 2,
        hints: [
          "Remember the classic CIE 0478 mark-scheme trap about encryption and interception!",
          "Can an eavesdropper on Wi-Fi still capture the encrypted packets?",
        ],
        explanation:
          "**Encryption does NOT stop interception** — an eavesdropper can still capture the transmitted packets, but because plaintext has been scrambled into **ciphertext**, the data is meaningless without the matching decryption key.",
      },
      {
        id: "software-security-ai-m1-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "automated-robotics-ai",
        question:
          "Which three core components work together in a continuous feedback loop inside an **automated greenhouse control system**?",
        options: [
          "Compilers, cookies, and web browsers",
          "Sensors, a microprocessor, and actuators",
          "Assemblers, persistent cookies, and optical discs",
          "Keyloggers, firewalls, and proxy servers",
        ],
        answerIndex: 1,
        hints: [
          "One component measures temperature/moisture, one compares readings to preset limits, and one physically opens vents or water valves.",
        ],
        explanation:
          "Every CIE **automated system** combines **sensors** (to capture physical readings via an ADC), a **microprocessor** (to compare readings against stored preset values), and **actuators** (motors/valves/heaters to carry out physical actions).",
      },
      {
        id: "software-security-ai-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "A student claims that a customer-service **chatbot running purely on a cloud server** is a 'robot'. Why would a CIE 0478 examiner award zero marks for calling the chatbot a physical robot?",
        options: [
          "Because physical robots are strictly mechanical devices that are never allowed to contain electrical components",
          "Because robots must operate purely from fixed mechanical gears and cannot be programmed using computer code",
          "Because a robot must have a physical mechanical framework with actuators in addition to electrical components and programmability",
          "Because customer-service chatbots can only be written in low-level assembly language rather than Python",
        ],
        answerIndex: 2,
        hints: [
          "Recall the 3 mandatory CIE characteristics of a robot.",
          "Check: Mechanical structure? Electrical components? Programmable?",
        ],
        explanation:
          "On CIE 0478, a **robot** must have all three characteristics: **1) a mechanical structure/framework**, **2) electrical components** (sensors, microprocessor, actuators), and **3) programmability**. A pure software chatbot has no mechanical body or actuators to move physically.",
      },
      {
        id: "software-security-ai-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "In an AI **Expert System** used for medical diagnosis, which component acts as the 'reasoning brain' that applies `IF...THEN` rules to stored medical facts and patient answers?",
        options: [
          "The user interface",
          "The inference engine",
          "The knowledge base",
          "The bootstrap loader",
        ],
        answerIndex: 1,
        hints: [
          "Separate the four Expert System parts: facts live in the Knowledge Base, `IF...THEN` rules live in the Rule Base, prompts appear on the User Interface.",
          "Which engine combines those rules and facts to deduce a diagnosis?",
        ],
        explanation:
          "The **inference engine** is the reasoning processor of an Expert System: it applies logical rules from the **rule base** to domain facts in the **knowledge base** and user inputs gathered via the **user interface**.",
      },
      {
        id: "software-security-ai-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "On a CIE 0478 exam question asking for **two examples of application software**, why would a student lose marks for writing *'Microsoft Word and Google Chrome'*?",
        options: [
          "Because word-processing tools and web browsers are classified as low-level ROM firmware",
          "Because CIE 0478 only accepts utility software such as disk defragmenters as application software",
          "Because commercial software packages cannot run on top of a modern Operating System",
          "Because CIE 0478 penalises brand names and requires generic categories such as word processor and web browser",
        ],
        answerIndex: 3,
        hints: [
          "Check whether word processors and web browsers really belong to application software — they do! So why were the marks withheld?",
          "Think about the CIE mark-scheme rule regarding commercial product names versus generic software types.",
        ],
        explanation:
          "CIE 0478 mark schemes penalise commercial **brand names** (such as Microsoft Word, Excel, or Google Chrome) and require **generic software categories** like *word processor*, *spreadsheet*, or *web browser*. A common trap is assuming browsers are system software or firmware, when in fact they are application software.",
      },
      {
        id: "software-security-ai-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "How does the **instruction ratio** of a **High-Level Language (HLL)** compare with that of **Assembly Language** when translated into binary machine code?",
        options: [
          "One HLL statement translates into many machine-code instructions (1-to-many), whereas one Assembly mnemonic maps to one machine instruction (1-to-1)",
          "One HLL statement maps to exactly one machine-code instruction (1-to-1), whereas one Assembly mnemonic expands into dozens of binary instructions",
          "Both High-Level Languages and Assembly Language execute directly in the ALU with zero machine-code instructions produced",
          "Each HLL statement translates into a single HTML tag, whereas each Assembly mnemonic translates into an HTTPS packet",
        ],
        answerIndex: 0,
        hints: [
          "Think about a high-level line like `Total = Price * Qty + Tax` — how many tiny CPU register steps (`LDA`, `MUL`, `ADD`, `STO`) does that need?",
          "Now compare that with a single Assembly mnemonic like `ADD 20`.",
        ],
        explanation:
          "A single **High-Level Language** statement abstracts complex logic and translates **1-to-many** into multiple machine instructions, whereas **Assembly Language** has a **1-to-1** correspondence between each mnemonic and one CPU machine instruction. Reversing the ratio is a frequent exam mistake.",
      },
      {
        id: "software-security-ai-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "internet-web-protocols",
        question:
          "In the URL `https://portal.oceanscience.org/data/tides_2026.html`, which component is the **file path and web page filename**?",
        options: [
          "https",
          "portal.oceanscience.org",
          "/data/tides_2026.html",
          "https://portal.oceanscience.org",
        ],
        answerIndex: 2,
        hints: [
          "Split the URL into three parts: `protocol://domain_name/path/filename`.",
        ],
        explanation:
          "In `https://portal.oceanscience.org/data/tides_2026.html`, `/data/tides_2026.html` is the **file path and web page filename** specifying which resource on the server to retrieve. Students often mistakenly pick `portal.oceanscience.org` (which is the **domain name**) or `https` (the **protocol**).",
      },
      {
        id: "software-security-ai-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "After installing a free video converter, a student's laptop is constantly flooded with unwanted pop-up commercials that slow the system down and link to suspicious websites. Which specific type of malware is responsible?",
        options: [
          "Ransomware",
          "A keylogger",
          "A firewall rule",
          "Adware",
        ],
        answerIndex: 3,
        hints: [
          "Notice that files are NOT encrypted for ransom and keystrokes are NOT the main symptom described.",
          "Look at the symptom: floods of unwanted pop-up advertisements.",
        ],
        explanation:
          "**Adware** floods a device with unwanted pop-up advertisements, degrading system performance and potentially redirecting users to unsafe sites. A common trap is confusing adware with **ransomware** (which encrypts files for payment) or a **keylogger** (which silently records keystrokes).",
      },
      {
        id: "software-security-ai-m1-q20",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "automated-robotics-ai",
        question:
          "An AI chess engine defeats human grandmasters consistently, yet it cannot drive a car, translate languages, or diagnose medical scans. How does CIE 0478 classify this level of Artificial Intelligence?",
        options: [
          "Strong AI",
          "Narrow AI",
          "General AI",
          "Firmware AI",
        ],
        answerIndex: 1,
        hints: [
          "Recall the three AI tiers: one excels at a *single* specific task, one matches humans across many tasks, and one surpasses humans across cognitive domains.",
        ],
        explanation:
          "**Narrow AI** outperforms humans in **one specific task** (such as playing chess or facial recognition) but cannot transfer that intelligence elsewhere. Students often confuse it with **Strong AI** (which surpasses human intelligence across broad cognitive domains) or **General AI** (which matches human performance across many tasks).",
      },
    ],
  },
  {
    id: "software-security-ai-m2",
    title: "Software, Cyber Security & AI — MCQ Paper 2 (Mechanisms & Contrasts)",
    questions: [
      {
        id: "software-security-ai-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "Which of the following events triggers a **software interrupt** rather than a hardware interrupt?",
        options: [
          "A user presses the Escape key on a USB keyboard",
          "A running calculation attempts to divide an integer by zero",
          "A user clicks the left button on an optical mouse",
          "A laser printer runs out of toner and signals a paper-tray halt",
        ],
        answerIndex: 1,
        hints: [
          "Hardware interrupts originate from physical external peripheral devices; software interrupts originate from an executing program or OS instruction exception.",
          "Check which option is caused by code execution inside the CPU rather than a peripheral.",
        ],
        explanation:
          "**Division by zero** (alongside two processes accessing the same memory address or a missing-file exception) is generated by executing code, making it a **software interrupt**. Key presses, mouse clicks, and printer faults are **hardware interrupts**.",
      },
      {
        id: "software-security-ai-m2-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "system-app-interrupts",
        question:
          "A CPU is halfway through decoding an instruction when a high-priority keyboard interrupt arrives. What does the CPU do **next**?",
        options: [
          "Ignores the incoming keyboard interrupt completely until the user manually restarts the Operating System",
          "Finishes the current FDE cycle, saves CPU register contents onto a stack in RAM, and loads the ISR address into the PC",
          "Abandons the current instruction immediately mid-decode and permanently resets all CPU registers back to zero",
          "Transfers the keyboard device driver from volatile RAM permanently into read-only ROM before resuming execution",
        ],
        answerIndex: 1,
        hints: [
          "Does a Von Neumann CPU ever stop halfway through a single Fetch–Decode–Execute cycle?",
          "Once the current cycle finishes, how does it remember where to resume after running the ISR?",
        ],
        explanation:
          "The CPU **always completes its current Fetch–Decode–Execute cycle** first. It then checks interrupt priority, pushes current register contents (`PC`, `ACC`, flags) onto a **stack in RAM**, runs the **ISR**, and restores the registers afterwards.",
      },
      {
        id: "software-security-ai-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "Why does an Operating System require a **device driver** whenever a new model of graphics tablet is plugged into the computer?",
        options: [
          "To convert high-voltage alternating current mains electricity into regulated +5V DC power for the USB port",
          "To act as a hardware packet-filtering firewall blocking incoming network requests on encrypted HTTPS port 443",
          "To translate generic Operating System requests into the specific binary control instructions understood by that hardware device",
          "To compress raw stylus bitmap drawings automatically using lossy JPEG compression before saving to the SSD",
        ],
        answerIndex: 2,
        hints: [
          "The OS cannot natively know the proprietary register commands of millions of different peripherals.",
          "Think of a device driver as a bilingual translator between the OS and one specific peripheral.",
        ],
        explanation:
          "A **device driver** is system software that translates generic OS input/output commands into the exact hardware-specific signals and protocols required by a peripheral device (and vice versa).",
      },
      {
        id: "software-security-ai-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "A software company has finished testing its commercial accounting package and wants to sell it to customers so it runs quickly and customers **cannot view or modify the original high-level source code**. Which translator should they use before distribution?",
        options: [
          "A compiler",
          "A prettyprinter",
          "An interpreter",
          "An assembler",
        ],
        answerIndex: 0,
        hints: [
          "The code is written in a high-level language, ruling out an assembler.",
          "Which translator produces a standalone binary executable file that runs without shipping the source code?",
        ],
        explanation:
          "A **compiler** translates the entire high-level program into a standalone machine-code **executable file**. Customers run the executable rapidly without needing a translator installed and without receiving the proprietary source code.",
      },
      {
        id: "software-security-ai-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "A 200-line high-level program contains syntax errors on lines 15, 80, and 140. Contrast what happens when it is processed by a **compiler** versus an **interpreter**.",
        options: [
          "Both translators ignore syntax errors completely, execute lines 1–200 in sequence, and produce a standalone executable file anyway",
          "The compiler automatically repairs all three syntax errors before running; the interpreter skips and deletes line 15 during execution",
          "The compiler checks all 200 lines without running and reports errors on lines 15, 80, and 140; the interpreter runs lines 1–14 and halts at line 15",
          "The compiler stops at line 15 after executing lines 1–14; the interpreter scans all 200 lines and lists all three errors before running line 1",
        ],
        answerIndex: 2,
        hints: [
          "Does a compiler execute any lines before finishing translation of the entire file?",
          "What does a line-by-line interpreter do on lines 1–14 before reaching the syntax error on line 15?",
        ],
        explanation:
          "A **compiler** checks the entire source program first without executing it, producing a complete report of all syntax errors (15, 80, 140) and refusing to generate an executable. An **interpreter** translates and runs lines 1–14 one by one, then stops immediately upon hitting line 15.",
      },
      {
        id: "software-security-ai-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "During debugging inside an IDE, a programmer wants execution to pause automatically at line 42 so they can inspect the current values of `Total` and `Count` in a watch window. Which IDE feature are they setting on line 42?",
        options: [
          "Auto-completion in the code editor",
          "Firmware bootstrapping",
          "A breakpoint inside the runtime debugger",
          "Prettyprinting syntax colouration",
        ],
        answerIndex: 2,
        hints: [
          "Which runtime debugger tool deliberately pauses execution at a chosen line number so variables can be inspected?",
          "Contrast pausing execution with typing assistance (auto-completion) or formatting (prettyprinting).",
        ],
        explanation:
          "A **breakpoint** in an IDE's runtime environment/debugger pauses program execution at a designated line so the developer can inspect variable values and step forward one statement at a time.",
      },
      {
        id: "software-security-ai-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "Place the following events in the correct chronological order when a user visits `https://www.library.edu/index.html`:\n1. Web server sends encrypted HTML files to the browser\n2. Browser sends the domain name `www.library.edu` to a DNS server\n3. Browser verifies the web server's SSL/TLS digital certificate\n4. DNS server returns the matching IP address to the browser",
        options: [
          "2 → 4 → 3 → 1",
          "4 → 2 → 1 → 3",
          "2 → 1 → 4 → 3",
          "3 → 2 → 4 → 1",
        ],
        answerIndex: 0,
        hints: [
          "Can the browser contact the web server to check its SSL certificate before knowing the web server's IP address?",
          "Find the DNS lookup pair first (2 → 4), then handshake vs encrypted transfer (3 → 1).",
        ],
        explanation:
          "First the browser queries the **DNS server** with the domain name (**2**), receiving the **IP address** back (**4**). Next it initiates the HTTPS connection and **verifies the server's SSL/TLS digital certificate** (**3**), after which **encrypted HTML** is transmitted (**1**): **2 → 4 → 3 → 1**.",
      },
      {
        id: "software-security-ai-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "Which statement about **persistent cookies** is true?",
        options: [
          "They are saved on secondary storage (SSD/HDD) until expiry or manual deletion, remembering preferences and logins across visits",
          "They replace the need for DNS servers by storing the IPv4 and IPv6 addresses of every website on the World Wide Web",
          "They are stored exclusively inside volatile RAM and are automatically deleted the instant a browser tab or window closes",
          "They are standalone executable binary programs capable of self-replicating across a Local Area Network like a worm",
        ],
        answerIndex: 0,
        hints: [
          "Contrast 'session' (temporary RAM) with 'persistent' (long-term across visits).",
          "Remember that cookies are plain text data files, never executable code.",
        ],
        explanation:
          "**Persistent cookies** are small text files saved on secondary storage (**SSD/HDD**) carrying an expiry date so websites remember user preferences, language choices, and saved login usernames across separate sessions.",
      },
      {
        id: "software-security-ai-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "A user carefully types the exact, correctly spelled URL `https://www.citybank.com` directly into their browser address bar without clicking any email link, yet their browser silently loads a fake replica website controlled by criminals. Which attack has occurred?",
        options: [
          "Phishing",
          "Brute-force password guessing",
          "Adware pop-up flooding",
          "Pharming",
        ],
        answerIndex: 3,
        hints: [
          "Did the user click a link in a fake email, or was a genuine typed URL redirected automatically?",
          "Malicious code modifying the user's hosts file or poisoning a DNS server causes this redirect.",
        ],
        explanation:
          "**Pharming** uses malicious code installed on the victim's computer or on a **DNS server** to automatically redirect a genuinely typed URL to a fraudulent website — requiring **zero email clicks**.",
      },
      {
        id: "software-security-ai-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "Many online banking portals ask users to enter random digits of their PIN by clicking buttons on an **on-screen virtual keyboard** whose number positions shuffle each visit. Which specific threat is this designed to defeat?",
        options: [
          "Spyware (specifically keyloggers) recording physical keyboard keystrokes",
          "Distributed Denial of Service (DDoS) floods from a botnet",
          "SQL injection on the bank's database server",
          "Lossy compression of bank statements",
        ],
        answerIndex: 0,
        hints: [
          "If you click shuffled on-screen buttons with a mouse instead of pressing physical keys, what data does a keystroke-recording program miss?",
          "Why are the button positions shuffled each time too?",
        ],
        explanation:
          "**Keylogging spyware** intercepts physical keyboard presses to steal passwords/PINs. Clicking a randomised **on-screen virtual keyboard** (or drop-down menus) produces zero keyboard scan codes and prevents mouse-coordinate guessing.",
      },
      {
        id: "software-security-ai-m2-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cyber-threats-encryption",
        question:
          "Amira wants to send a confidential contract to Tariq using **asymmetric encryption** so that **only Tariq** can read the message. Which keys must be used?",
        options: [
          "Amira encrypts with Amira's public key; Tariq decrypts with Tariq's public key",
          "Amira encrypts with Amira's private key; Tariq decrypts with Amira's public key",
          "Amira encrypts with Tariq's public key; Tariq decrypts with Tariq's private key",
          "Amira encrypts with Tariq's private key; Tariq decrypts with Tariq's public key",
        ],
        answerIndex: 2,
        hints: [
          "Ask: Does Amira have access to Tariq's secret private key? Never! Only Tariq has Tariq's private key.",
          "What happened if Amira encrypted with *Amira's* private key? Anyone in the world holding Amira's public key could unlock it!",
        ],
        explanation:
          "For confidentiality, the sender (**Amira**) encrypts the plaintext using the **recipient's (Tariq's) Public Key**, which is openly available. Only **Tariq's mathematically paired Private Key** (kept secret by Tariq) can decrypt the resulting ciphertext.",
      },
      {
        id: "software-security-ai-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "Which network component sits between client browsers and a company's main web server to **cache frequently requested web pages**, **hide internal IP addresses**, and **absorb/filter DDoS traffic floods**?",
        options: [
          "A session cookie",
          "A proxy server",
          "A floating-gate transistor",
          "An assembler",
        ],
        answerIndex: 1,
        hints: [
          "This intermediary acts on behalf of ('by proxy for') clients or web servers.",
          "Unlike a plain packet firewall, it specifically caches web pages in memory and shields web servers from DDoS request floods.",
        ],
        explanation:
          "A **proxy server** acts as a middleman between users and web servers: it caches popular web pages for faster responses, masks internal client IP addresses, enforces web filtering, and absorbs/blocks **DDoS** request floods before they hit the origin web server.",
      },
      {
        id: "software-security-ai-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "A hospital's patient files are suddenly locked into unreadable ciphertext by malware demanding payment in cryptocurrency within 48 hours. Which malware struck, and what is the **most reliable prior preparation** allowing recovery without paying?",
        options: [
          "Trojan horse — solved by switching the hospital servers from a GUI to a CLI",
          "Adware — solved by enabling automatic prettyprinting inside an IDE editor",
          "Phishing — solved by clearing temporary session cookies stored in volatile RAM",
          "Ransomware — solved by restoring clean data from regular offline/disconnected backups",
        ],
        answerIndex: 3,
        hints: [
          "Name the malware that encrypts files and demands a ransom.",
          "Why must the backup be kept *offline* or air-gapped rather than permanently mounted as a network drive?",
        ],
        explanation:
          "**Ransomware** encrypts victim files and demands payment for the decryption key. Maintaining regular **offline (disconnected) backups** allows the hospital to wipe infected machines, patch vulnerabilities, and restore clean data without paying criminals.",
      },
      {
        id: "software-security-ai-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "In an Expert System designed to identify mineral ores for geologists, what is the difference between the **Knowledge Base** and the **Rule Base**?",
        options: [
          "The Knowledge Base displays menus on the monitor, whereas the Rule Base powers mechanical robot motors",
          "The Knowledge Base stores expert domain facts (mineral densities, hardness, crystal data), whereas the Rule Base stores conditional `IF...THEN` inference rules",
          "The Knowledge Base contains Python loops, whereas the Rule Base contains HTML tags",
          "The Knowledge Base encrypts user passwords, whereas the Rule Base resolves DNS addresses",
        ],
        answerIndex: 1,
        hints: [
          "Both are data stores queried by the Inference Engine, but one holds *facts/objects* and the other holds *logical conditions*.",
          "Look for domain facts vs `IF...THEN` statements.",
        ],
        explanation:
          "In a CIE **Expert System**, the **Knowledge Base** is a repository of domain-specific **facts** gathered from human specialists, while the **Rule Base** holds the `IF...THEN` **inference rules** that the Inference Engine applies to those facts.",
      },
      {
        id: "software-security-ai-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "An email service deploys an AI spam detector that analyses millions of messages marked 'spam' or 'not spam' by users, gradually improving its accuracy on brand-new scam formats **without programmers rewriting its rules**. Which branch of AI is this?",
        options: [
          "Symmetric key exchange",
          "Assembly mnemonic translation",
          "A static rule-only Expert System with no learning capability",
          "Machine Learning",
        ],
        answerIndex: 3,
        hints: [
          "Which subset of AI trains on large datasets and automatically adapts its own internal model/weights from experience?",
          "Contrast fixed human-coded `IF...THEN` rules against self-adapting statistical models.",
        ],
        explanation:
          "**Machine Learning (ML)** uses algorithms trained on data so the system **automatically adapts its own processes/models from experience** to improve performance over time without explicit reprogramming.",
      },
      {
        id: "software-security-ai-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "Which core Operating System function is responsible for maintaining **directory trees**, naming, copying, and moving documents, and enforcing **folder access permissions**?",
        options: [
          "Interrupt priority queuing",
          "Hardware peripheral buffering",
          "File management",
          "Virtual memory paging",
        ],
        answerIndex: 2,
        hints: [
          "Look at the specific actions listed: organising directory trees, copying/moving documents, and controlling folder permissions.",
          "Match these actions to the CIE list of Operating System functions.",
        ],
        explanation:
          "**File management** creates, names, saves, copies, moves, and deletes files/folders, maintains directory trees, and enforces file access permissions. A frequent distractor trap is picking **virtual memory paging**, which belongs to **memory management** rather than file organisation.",
      },
      {
        id: "software-security-ai-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "Which statement accurately describes pure **Machine Code** compared with Assembly Language and High-Level Languages?",
        options: [
          "It uses English-like keywords that are portable across every brand of microprocessor",
          "It consists of alphabetical mnemonics like `LDA` and requires an assembler before running",
          "It is automatically translated line by line by an interpreter inside a web browser",
          "It consists of raw binary opcodes and operands, runs directly on the CPU with no translator, and is machine-dependent",
        ],
        answerIndex: 3,
        hints: [
          "What is the ONLY language a CPU's hardware circuits understand directly without any translator?",
          "Contrast raw binary `1`s and `0`s with Assembly mnemonics (`LDA`, `STO`).",
        ],
        explanation:
          "Pure **Machine Code** is raw binary (`1`s and `0`s representing opcodes and operands) executed directly by the CPU with **no translator needed**; it is fastest, hardest for humans to debug, and **machine-dependent**. A common mistake is thinking **Assembly Language** needs no translator, when Assembly still requires an assembler.",
      },
      {
        id: "software-security-ai-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "A student worries that accepting browser **cookies** from a news website could infect their SSD with a self-replicating computer virus. Why is this belief **incorrect**?",
        options: [
          "Cookies are tiny plain-text key-value data files, not executable programs, so they cannot run code or act as viruses",
          "Cookies are stored exclusively inside read-only ROM chips where no virus code can ever be written",
          "Cookies are automatically encrypted with asymmetric private keys that destroy any malware on the network",
          "Cookies can only exist inside a hardware firewall and never reach a user's web browser",
        ],
        answerIndex: 0,
        hints: [
          "Think about what a cookie actually contains: simple text pairs like `lang=en` or `session_id=4821`.",
          "Can a plain text file execute binary CPU instructions by itself?",
        ],
        explanation:
          "**Cookies** are tiny packets of **plain text data** (key-value pairs) stored by the web browser — they are **NOT executable programs** and therefore **cannot act as viruses**. A classic trap is confusing privacy tracking by persistent cookies with malware execution, or falsely claiming cookies live in ROM.",
      },
      {
        id: "software-security-ai-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "An online exam portal automatically locks any user account for 30 minutes after five consecutive incorrect password attempts. Which specific cyber threat is this control primarily designed to defeat?",
        options: [
          "Distributed Denial of Service (DDoS) botnet flooding",
          "Automated brute-force password guessing attacks",
          "DNS server pharming redirection",
          "Passive wireless packet sniffing",
        ],
        answerIndex: 1,
        hints: [
          "Which attack relies on automated software systematically trying thousands or millions of password combinations?",
          "What happens to an automated guessing script if the account locks after just five misses?",
        ],
        explanation:
          "A **brute-force attack** uses automated trial-and-error software to test huge numbers of password combinations rapidly; **account lockout** after a few failed attempts stops it cold (alongside strong passwords and 2FA). Students often confuse this with **packet sniffing** (which is countered by encryption) or **DDoS** (which floods server bandwidth).",
      },
      {
        id: "software-security-ai-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "Inside an automated climate-control chamber, the microprocessor outputs a binary control value that must vary the continuous analogue voltage driving a variable-speed cooling fan motor. Which hardware component is needed between the microprocessor and the fan actuator?",
        options: [
          "An Analogue-to-Digital Converter (ADC)",
          "A Domain Name System (DNS) server",
          "A bootstrap loader stored in ROM",
          "A Digital-to-Analogue Converter (DAC)",
        ],
        answerIndex: 3,
        hints: [
          "Trace the signal direction carefully: **Digital** microprocessor output → **Analogue** variable-speed motor.",
          "Do not mix up the converter used on the *sensor input* side with the converter used on the *actuator output* side!",
        ],
        explanation:
          "When a **digital** microprocessor signal must drive an **analogue** actuator (such as a variable-speed motor or proportional valve), a **DAC (Digital-to-Analogue Converter)** converts digital values into continuous analogue voltage. The classic exam trap is picking **ADC**, which works in the opposite direction (analogue sensor → digital microprocessor).",
      },
    ],
  },
  {
    id: "software-security-ai-m3",
    title: "Software, Cyber Security & AI — MCQ Paper 3 (Exam Scenarios & Mark-Scheme Traps)",
    questions: [
      {
        id: "software-security-ai-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "Four programs are open simultaneously on a single-core laptop: a music player, a code editor, an anti-virus scan, and a web browser. How does the Operating System achieve **multitasking** on that single CPU core?",
        options: [
          "It loads and runs all four applications simultaneously inside non-volatile ROM without allocating any primary RAM",
          "It compiles all four open applications into a single combined HTML document that executes in one browser thread",
          "It rapidly switches the CPU between processes using short time slices prioritized by the scheduler, creating the illusion of simultaneous execution",
          "It physically divides the single silicon Arithmetic Logic Unit into four independent hardware sub-cores on demand",
        ],
        answerIndex: 2,
        hints: [
          "A single Von Neumann core can only execute one instruction at any exact nanosecond.",
          "How does time-slicing make four apps feel simultaneous to a human?",
        ],
        explanation:
          "In **multitasking**, the OS scheduler allocates tiny **CPU time slices** to each process in RAM according to priority, switching context thousands of times per second so all four programs appear to run concurrently.",
      },
      {
        id: "software-security-ai-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "system-app-interrupts",
        question:
          "While the CPU is already executing the **Interrupt Service Routine (ISR)** for a mouse movement (low priority), a critical **power-supply failure interrupt** (very high priority) arrives. What happens in a priority-driven interrupt system?",
        options: [
          "After the current FDE cycle, the CPU pushes the mouse ISR's registers onto the stack, runs the power ISR first, then pops back to finish",
          "Both hardware interrupts cancel each other out on the control bus and immediately force a cold reboot into the ROM BIOS",
          "The power-supply interrupt is permanently discarded because only one interrupt signal can ever be queued inside RAM at once",
          "The lower-priority mouse ISR must finish every remaining buffered peripheral task before any higher-priority interrupt is checked",
        ],
        answerIndex: 0,
        hints: [
          "Why are saved register states stored on a Last-In-First-Out **stack** in RAM rather than a single fixed slot?",
          "Compare the priority of a critical power failure against a routine mouse movement.",
        ],
        explanation:
          "Because saved registers use a **stack**, **nested interrupts** work cleanly: when a higher-priority interrupt arrives, the CPU finishes its current FDE cycle, pushes the lower-priority ISR's registers onto the stack, executes the urgent ISR, and then pops states in reverse order.",
      },
      {
        id: "software-security-ai-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "Which Operating System management task specifically prevents **Program X** from accidentally reading or overwriting the RAM addresses currently allocated to **Program Y**?",
        options: [
          "Optical disc defragmentation",
          "Memory management",
          "Domain Name System resolution",
          "Prettyprinting",
        ],
        answerIndex: 1,
        hints: [
          "Which OS function tracks which blocks of primary memory belong to each active process?",
          "Isolating process address spaces prevents crashes and security leaks.",
        ],
        explanation:
          "OS **memory management** allocates and tracks separate RAM partitions/pages for each running process and enforces memory protection boundaries so one process cannot overwrite another's data.",
      },
      {
        id: "software-security-ai-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "Which feature of an IDE underlines `prnit(\"Hello\")` in red with a syntax warning **while the programmer is still typing**, before they even click 'Run'?",
        options: [
          "Asymmetric public-key decryption",
          "Assembler mnemonic opcode mapping",
          "Session cookie browser caching",
          "Dynamic syntax checking / error diagnostics",
        ],
        answerIndex: 3,
        hints: [
          "Look at the 7 CIE IDE features: which one detects and highlights syntax mistakes in real time?",
          "Note that `prnit` was flagged as an unrecognised identifier rather than silently rewritten.",
        ],
        explanation:
          "**Error diagnostics** (dynamic syntax checking) in an IDE continuously analyses code as it is typed, highlighting syntax errors and undeclared identifiers with line numbers before translation.",
      },
      {
        id: "software-security-ai-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "languages-translators-ide",
        question:
          "Why is **High-Level Language** code described as **portable**, whereas **Assembly Language** code is **not portable**?",
        options: [
          "High-level source files are always smaller than 1 byte so they fit easily on portable USB flash drives",
          "High-level source code executes directly inside any CPU's ALU hardware with zero compiler or interpreter translation",
          "Assembly source files can only be stored on stationary magnetic hard drives and cannot be copied onto portable SSDs",
          "High-level code is abstracted from hardware for different CPUs, whereas Assembly maps directly to one CPU architecture's instruction set",
        ],
        answerIndex: 3,
        hints: [
          "Think about an Intel x86 laptop CPU versus an ARM smartphone CPU — do they share the same binary instruction set and registers?",
          "Why can the same Python or C program run on both once re-translated?",
        ],
        explanation:
          "**High-level languages** are **machine-independent (portable)**: the same source code runs on x86, ARM, or RISC-V processors using a matching compiler/interpreter. **Assembly language** is tied 1-to-1 to one processor family's specific registers and instruction set.",
      },
      {
        id: "software-security-ai-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "During an **HTTPS (SSL/TLS)** handshake between a user's browser and an online store's web server, what does the web server send to prove its identity, and what key is inside it?",
        options: [
          "An ARP broadcast containing the browser's MAC address",
          "A digital certificate (signed by a Certificate Authority) containing the web server's public key",
          "A persistent cookie containing the user's home Wi-Fi password",
          "A Python interpreter containing the server's private key",
        ],
        answerIndex: 1,
        hints: [
          "Would a web server EVER transmit its secret *private* key across the Internet? Never!",
          "What official electronic document binds a domain name to a server's public key?",
        ],
        explanation:
          "In SSL/TLS, the web server sends its **digital certificate**, digitally signed by a trusted Certificate Authority and containing the server's **public key**. The browser verifies the certificate's authenticity and uses it to safely establish encrypted session keys.",
      },
      {
        id: "software-security-ai-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "A student says: *'A web browser's main job is to store all the world's websites on your laptop's hard drive.'* Which correction accurately states the main function of a **web browser**?",
        options: [
          "It acts as the physical undersea fibre-optic cable infrastructure linking web servers across continents",
          "It samples continuous analogue microphone sound waves and quantises them into digital binary audio files",
          "It requests web resources from remote web servers via HTTP/HTTPS and interprets/renders HTML to display web pages on screen",
          "It translates low-level assembly mnemonics one-to-one into binary machine code for the laptop's processor",
        ],
        answerIndex: 2,
        hints: [
          "Web servers host websites; what software on the client computer fetches and displays them?",
          "Look for HTTP/HTTPS retrieval plus interpreting/rendering HTML onto the screen.",
        ],
        explanation:
          "A **web browser** retrieves web pages from web servers using HTTP/HTTPS and **renders HTML** (alongside CSS/scripts) into visual pages, while managing tabs, history, bookmarks, and cookies.",
      },
      {
        id: "software-security-ai-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "A user downloads a free 'PDF Wallpaper Pack' from an untrusted forum. The wallpaper app appears to work normally, does **not** copy itself to other files, yet secretly opens a backdoor allowing a remote attacker access to the PC. Which type of malware is this?",
        options: [
          "A worm",
          "A Trojan horse",
          "A session cookie",
          "A parity check",
        ],
        answerIndex: 1,
        hints: [
          "Notice two clues: it disguised itself as useful/legitimate software, and it does *not* self-replicate.",
          "Think of the wooden horse of Troy!",
        ],
        explanation:
          "A **Trojan horse** disguises itself as legitimate, desirable software to trick the user into installing it, does not self-replicate, and secretly carries a malicious payload such as a remote-access backdoor or spyware.",
      },
      {
        id: "software-security-ai-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "An attacker calls a company helpdesk pretending to be the Chief Financial Officer rushing to catch a flight, pressuring a junior clerk into resetting an admin password over the phone. Which umbrella cyber threat category does this attack exemplify?",
        options: [
          "Packet switching",
          "Social engineering",
          "Symmetric encryption",
          "Disk thrashing",
        ],
        answerIndex: 1,
        hints: [
          "No code exploit was used here — the attacker manipulated human emotions (authority + urgency).",
          "What CIE term describes manipulating people into breaking security procedures or divulging confidential info?",
        ],
        explanation:
          "**Social engineering** exploits human psychology — such as authority, urgency, fear, trust, or curiosity — to manipulate victims into revealing confidential credentials or bypassing security controls.",
      },
      {
        id: "software-security-ai-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "Which combination represents true **Two-Factor Authentication (2FA)**?",
        options: [
          "Entering a secret password (something you know) plus a one-time phone code or fingerprint (something you have or are)",
          "Validating that a newly created account password contains at least 12 characters using an automated length check",
          "Entering a public username followed by entering two separate secret text passwords recalled purely from memory",
          "Typing the exact same text password twice into two boxes during account registration for double-entry verification",
        ],
        answerIndex: 0,
        hints: [
          "Two passwords are just two items from the *same* category ('something you know').",
          "Double entry is verification, and length check is validation — what requires two *independent* authentication categories?",
        ],
        explanation:
          "**Two-Factor Authentication (2FA)** requires evidence from **two distinct factor categories**: something you **know** (password/PIN), something you **have** (phone/authenticator token receiving a one-time code), or something you **are** (**biometrics** like a fingerprint).",
      },
      {
        id: "software-security-ai-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cyber-threats-encryption",
        question:
          "Why is **symmetric encryption** vulnerable when two strangers communicate over the Internet for the first time, and how does **asymmetric encryption** solve that exact weakness?",
        options: [
          "Symmetric uses one shared secret key that can be intercepted in transit; asymmetric encrypts with a public key so the private key never travels",
          "Symmetric encryption requires a physical robotic actuator to scramble data; asymmetric encryption relies solely on a high-level compiler",
          "Symmetric encryption can only scramble alphabetic text strings; asymmetric encryption is restricted strictly to integer numbers",
          "Symmetric encryption keys expire after encrypting a single byte; asymmetric public and private keys are stored inside RAM session cookies",
        ],
        answerIndex: 0,
        hints: [
          "Identify the 'key-exchange problem' of symmetric encryption.",
          "In asymmetric encryption, does the decryption key (the private key) ever leave its owner's device?",
        ],
        explanation:
          "**Symmetric encryption** uses the same key to encrypt and decrypt, so sending that secret key over an untrusted network lets an eavesdropper steal it (**key-exchange problem**). **Asymmetric encryption** shares only the **Public Key** while the **Private Key** never leaves the recipient.",
      },
      {
        id: "software-security-ai-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "How does a **firewall** protect a school's Local Area Network (LAN) connected to the Internet?",
        options: [
          "It converts continuous analogue light-sensor readings from school corridors into digital temperature values via an ADC",
          "It translates high-level Python scripts written by students into standalone binary machine-code executables for the LAN",
          "It monitors server rack temperatures and physically cools overheated network CPUs using liquid cooling fans",
          "It inspects incoming and outgoing network packets against security rules/criteria and blocks unauthorised traffic, ports, or blocklisted IP addresses",
        ],
        answerIndex: 3,
        hints: [
          "Think of a security checkpoint examining traffic in *both* directions between the internal LAN and the external Internet.",
          "It compares packet headers/ports against preset criteria and blocks unauthorized or blocklisted IPs.",
        ],
        explanation:
          "A **firewall** (hardware or software) monitors **incoming and outgoing traffic**, checks packets against preset rules/criteria (ports, protocols, IP allowlists/blocklists), blocks unauthorised connections, and logs attempts.",
      },
      {
        id: "software-security-ai-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "Compare a **surgeon-guided robotic surgical arm** in an operating theatre with an **autonomous Mars rover** navigating craters on its own. How does CIE 0478 classify these two robots?",
        options: [
          "The surgical arm is an independent autonomous robot; the Mars rover is classified as a dependent human-guided robot",
          "Neither machine can be programmed with computer software, so neither device meets the CIE definition of a robot",
          "The surgical arm is a dependent robot (human-guided); the Mars rover is an independent/autonomous robot (no direct human control)",
          "Both machines are pure cloud-based Expert Systems running software rules with no physical mechanical frameworks",
        ],
        answerIndex: 2,
        hints: [
          "Which robot relies on continuous direct human guidance/interaction, and which makes decisions autonomously via sensors?",
          "CIE 0478 contrasts `dependent` robots (human-guided/interfaced) with `independent` (autonomous) robots.",
        ],
        explanation:
          "A **dependent robot** interfaces directly with and supplements a human operator (such as a surgeon guiding a precision surgical robot), whereas an **independent (autonomous) robot** operates without direct human intervention using sensors and onboard control.",
      },
      {
        id: "software-security-ai-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "An automated car-manufacturing paint booth uses robotic arms 24 hours a day instead of human spray-painters. Which option correctly pairs **one valid advantage** and **one valid disadvantage** for the manufacturer?",
        options: [
          "Advantage: robotic arms require zero electrical power to run; Disadvantage: human workers are exposed to more toxic paint fumes",
          "Advantage: factory robots autonomously invent brand-new car designs unprompted; Disadvantage: paint takes much longer to dry",
          "Advantage: consistent 24/7 precision while keeping humans out of toxic fumes; Disadvantage: high initial setup and maintenance cost",
          "Advantage: zero initial purchase or installation cost for the factory; Disadvantage: robotic arms suffer fatigue after two hours",
        ],
        answerIndex: 2,
        hints: [
          "Think of CIE's standard balanced evaluation of industrial robotics: quality/safety/endurance vs setup cost/maintenance/flexibility.",
          "Eliminate false claims like zero purchase cost, robots getting tired, or zero electricity.",
        ],
        explanation:
          "Industrial robots deliver **consistent, tireless 24/7 precision** and remove humans from **hazardous environments** (toxic paint vapour), balanced against **expensive initial purchase/installation** and **specialist maintenance**.",
      },
      {
        id: "software-security-ai-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "automated-robotics-ai",
        question:
          "A bank uses an AI fraud detector that flags unusual credit-card transactions in milliseconds. Over six months, fraudsters invent new spending patterns, and the AI updates its internal weights from newly labelled fraud cases so detection stays accurate **without engineers writing new `IF...THEN` rules**. Why is this **Machine Learning** rather than a traditional static **Expert System**?",
        options: [
          "Machine Learning adapts its own models from training data and experience, whereas a static Expert System relies on fixed human-coded rules",
          "Machine Learning executes completely without electrical components or processors, whereas Expert Systems require multi-core CPUs",
          "Expert Systems can only be implemented using low-level assembly mnemonics, whereas Machine Learning runs directly on raw HTML",
          "Expert Systems cannot store domain facts in a Knowledge Base or interact with bank staff through a User Interface",
        ],
        answerIndex: 0,
        hints: [
          "How does a traditional Expert System get new rules? A human knowledge engineer must manually edit the Rule Base.",
          "How does Machine Learning improve when fed new labelled examples?",
        ],
        explanation:
          "The defining mark-scheme feature of **Machine Learning** is its ability to **automatically adapt its own models/processes from training data (experience)** to improve performance without explicit reprogramming, whereas a traditional **Expert System** only knows the static facts and `IF...THEN` rules entered into its Knowledge Base and Rule Base.",
      },
      {
        id: "software-security-ai-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "system-app-interrupts",
        question:
          "While the CPU is handling a critical high-priority **disk-controller fault ISR**, a **lower-priority** interrupt arrives from a background status indicator. What does a priority-driven interrupt system do after completing the current FDE cycle?",
        options: [
          "Immediately discards the lower-priority signal permanently so it is never handled later",
          "Pauses the critical disk-controller ISR mid-task and runs the lower-priority routine first",
          "Clears all CPU registers to zero and reloads the BIOS firmware from non-volatile ROM",
          "Leaves the lower-priority interrupt waiting in the interrupt queue until the higher-priority routine completes",
        ],
        answerIndex: 3,
        hints: [
          "Recall Step 3 of the CIE ISR sequence: the CPU only suspends the current task if the incoming interrupt has a *higher* priority.",
          "Does a lower-priority interrupt get deleted, or does it wait its turn in the interrupt queue?",
        ],
        explanation:
          "At the end of the FDE cycle, the CPU compares priorities: because the new interrupt has **lower priority** than the active ISR, it **remains queued** in the interrupt register/queue until the higher-priority routine finishes. A common trap is claiming lower-priority interrupts pre-empt running tasks or get permanently lost.",
      },
      {
        id: "software-security-ai-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "languages-translators-ide",
        question:
          "A scientific simulation contains a `FOR` loop that repeats **1,000,000 times**. Why does the **compiled** version of this program execute dramatically faster than running the exact same code through an **interpreter**?",
        options: [
          "Because a compiler skips checking syntax errors inside loops whereas an interpreter checks syntax every second",
          "Because a compiler translates the loop body once ahead of time into native machine code, whereas an interpreter re-analyses and translates it on every iteration",
          "Because a compiled executable runs directly inside ROM without using RAM or CPU registers",
          "Because an interpreter automatically inserts a one-second debugging breakpoint after each loop cycle",
        ],
        answerIndex: 1,
        hints: [
          "Think about how many times the loop's source text gets translated by a compiler vs by a line-by-line interpreter.",
          "1 time ahead of time vs 1,000,000 times during runtime!",
        ],
        explanation:
          "A **compiler** translates the `FOR` loop into native binary machine code **once** ahead of time, so the CPU simply executes raw binary instructions 1,000,000 times. An **interpreter** must re-parse and translate the loop body on **every single iteration**, adding huge overhead. Students sometimes wrongly think compiled code skips error checks or runs inside ROM.",
      },
      {
        id: "software-security-ai-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "internet-web-protocols",
        question:
          "Modern **HTTPS (SSL/TLS)** combines **both** asymmetric and symmetric encryption during a single web session. What exact role does each encryption method perform?",
        options: [
          "Symmetric encryption verifies the web server's DNS record; asymmetric encryption renders HTML tags in the browser",
          "Symmetric encryption safely transmits the server's private key first; asymmetric encryption encrypts all video streams afterwards",
          "Asymmetric encryption safely establishes a shared symmetric session key during the handshake; fast symmetric encryption then secures all bulk session packets",
          "Asymmetric encryption deletes persistent cookies from the SSD; symmetric encryption blocks incoming DDoS botnets",
        ],
        answerIndex: 2,
        hints: [
          "Match each method's strength: asymmetric solves the key-exchange problem, while symmetric is much faster for large bulk data.",
          "Which one runs during the short TLS handshake, and which one encrypts megabytes of HTML and video?",
        ],
        explanation:
          "During the TLS handshake, **asymmetric encryption** safely agrees a fresh random **symmetric session key** without an eavesdropper learning it; afterwards, **fast symmetric encryption** secures all heavy HTML, CSS, and media packets. A tempting distractor swaps the two roles or claims the server's private key is transmitted (it NEVER leaves the server!).",
      },
      {
        id: "software-security-ai-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cyber-threats-encryption",
        question:
          "A company installs a strict hardware **firewall** on its Internet gateway, yet an employee's workstation still becomes infected with a **virus** after plugging in a personal USB flash drive. Why did the firewall fail to prevent this infection?",
        options: [
          "A firewall filters incoming and outgoing network traffic, not local files executed directly from a USB drive — anti-malware scans local drives",
          "Hardware firewalls only examine outgoing packets sent to websites and never inspect incoming packets arriving from external networks",
          "Computer viruses are completely immune to security software unless the workstation switches from a GUI to a Command Line Interface",
          "Network firewalls only monitor social-engineering phone calls and never inspect digital network traffic or TCP/IP port numbers",
        ],
        answerIndex: 0,
        hints: [
          "Did the infected file travel across the Internet gateway where the firewall sits, or did it bypass the network completely?",
          "Distinguish the role of a **firewall** (network traffic filtering) from **anti-virus / anti-malware** (scanning local files and removable drives).",
        ],
        explanation:
          "A **firewall** monitors and filters **incoming and outgoing network packets** between a device/LAN and external networks; it does not scan local files loaded off a physical USB stick — that requires **anti-virus / anti-malware** software. Claiming firewalls delete USB viruses is a classic CIE mark-losing misconception.",
      },
      {
        id: "software-security-ai-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "automated-robotics-ai",
        question:
          "An AI software firm uses the **exact same Inference Engine** program to diagnose tropical plant diseases for farmers on Monday and troubleshoot jet turbine faults for aviation engineers on Tuesday. Which two Expert System components must be swapped to change domains?",
        options: [
          "The Analogue-to-Digital Converter and the Digital-to-Analogue Converter",
          "The operating system bootloader and the device driver",
          "The user interface keyboard and the network proxy server",
          "The Knowledge Base (domain facts) and the Rule Base (`IF...THEN` rules)",
        ],
        answerIndex: 3,
        hints: [
          "The Inference Engine is a generic logical solver — it contains no plant or jet-engine knowledge of its own.",
          "Which two Expert System components store all the domain-specific facts and conditional logic?",
        ],
        explanation:
          "Because an Expert System separates its generic **Inference Engine** from domain data, swapping only the **Knowledge Base** (specialist facts) and **Rule Base** (`IF...THEN` rules) lets the identical reasoning engine solve completely different domains. Confusing the engine with the facts/rules misses why Expert Systems are modular.",
      },
    ],
  },
  {
    id: "software-security-ai-m4",
    title: "Software, Cyber Security & AI — MCQ Paper 4 (OS, Translators & Web Infrastructure)",
    questions: [
      {
        id: "software-security-ai-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "system-app-interrupts",
        question:
          "In the standard computer **software hierarchy** from lowest physical layer up to user-facing tasks, which sequence is in the correct order?",
        options: [
          "Application Software → Operating System → Firmware → Physical Hardware",
          "Physical Hardware → Firmware → Operating System → Application Software",
          "Firmware → Physical Hardware → Application Software → Operating System",
          "Physical Hardware → Application Software → Firmware → Operating System",
        ],
        answerIndex: 1,
        hints: [
          "Start at the physical silicon layer (CPU, RAM, SSD) and work upwards toward everyday user tasks.",
        ],
        explanation:
          "The software stack rises from **Physical Hardware** → **Firmware** (BIOS/UEFI in ROM) → **Operating System** (system software) → **Application Software** (user programs). Students sometimes invert the stack or place applications directly above hardware, forgetting that applications always rely on the OS.",
      },
      {
        id: "software-security-ai-m4-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "A technician installs a **disk-repair tool**, an **anti-virus scanner**, and a **file-compression utility** on a school server. Under CIE 0478, how are all three programs categorised, and why?",
        options: [
          "As application software, because they are launched by clicking desktop icons inside a GUI",
          "As ROM firmware, because they execute before the power supply turns on",
          "As high-level translators, because they convert Python loops into binary machine code",
          "As system software (utility programs), because they maintain, protect, and manage the computer system and hardware",
        ],
        answerIndex: 3,
        hints: [
          "Ask whether these programs create end-user content (like essays or videos) or maintain and protect the computer system itself.",
          "Utility programs sit inside one of the two broad CIE software categories.",
        ],
        explanation:
          "Anti-virus, backup, disk-repair, defragmentation, and file-compression utilities are all **utility programs** within **system software** because they manage and maintain the system. A very common exam mistake is classifying anti-virus or compression tools as **application software** just because users open their windows.",
      },
      {
        id: "software-security-ai-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "During computer startup, BIOS/UEFI firmware performs a **Power-On Self-Test (POST)** before loading the Operating System. What is the exact purpose of POST?",
        options: [
          "To verify that essential hardware components are present and operational before copying the OS kernel into RAM",
          "To encrypt every document on the user's secondary storage drive using an asymmetric private key",
          "To connect automatically to the nearest DNS server and download fresh browser session cookies",
          "To defragment magnetic hard-drive platters so high-level programs compile without syntax errors",
        ],
        answerIndex: 0,
        hints: [
          "Look at the words **Power-On Self-Test** — what is the computer testing about itself right after switching on?",
          "This check happens *before* the firmware locates and loads the OS kernel from SSD/HDD.",
        ],
        explanation:
          "**POST (Power-On Self-Test)** is executed by firmware in non-volatile ROM right at power-on to verify that core hardware components (such as RAM, processor, and storage) are present and operational before loading the OS into RAM. Students sometimes confuse POST with disk maintenance or network startup tasks.",
      },
      {
        id: "software-security-ai-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "Why might a systems engineer avoid installing a full **Graphical User Interface (GUI)** on a tiny low-memory industrial server with limited RAM and processing power?",
        options: [
          "Because a GUI cannot display any English words or file directory paths on a computer monitor",
          "Because a GUI forces technicians to memorise hundreds of obscure typed syntax commands",
          "Because rendering WIMP windows, icons, menus, and pointers consumes considerably more RAM and CPU resources than a CLI",
          "Because a GUI prevents the Operating System from using device drivers or multitasking time slices",
        ],
        answerIndex: 2,
        hints: [
          "Compare the hardware cost of drawing graphical windows and icons versus displaying plain text prompts.",
          "Which disadvantage of a GUI matters most on a low-RAM server?",
        ],
        explanation:
          "While a **GUI (WIMP)** is intuitive for everyday users, rendering graphical windows, icons, menus, and pointers demands **significantly more RAM and CPU overhead** than a text-based **CLI**. Memorising exact syntax is a disadvantage of a **CLI**, not a GUI — reversing those traits is a frequent exam trap.",
      },
      {
        id: "software-security-ai-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "languages-translators-ide",
        question:
          "What is the primary role of the **Code Editor** component inside an Integrated Development Environment (IDE)?",
        options: [
          "To provide an integrated text workspace where programmers write, modify, and save source code without switching to separate software",
          "To convert low-level assembly mnemonics directly into hardware-specific binary machine-code executables",
          "To store remote HTML pages on a web server and verify SSL/TLS digital certificates",
          "To manage physical RAM partitions and hardware print queues across multiple user accounts",
        ],
        answerIndex: 0,
        hints: [
          "Think of the most fundamental panel you type your source code into when opening an IDE.",
        ],
        explanation:
          "The **Code Editor** inside an IDE is the integrated text area where programmers write and edit source code without needing an external editor. Students sometimes confuse the Code Editor with the IDE's **built-in translator** (which compiles or interprets the code after it is written).",
      },
      {
        id: "software-security-ai-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "As a programmer types `calc` inside an IDE, a drop-down list immediately suggests the declared function `calculateDiscount()` and automatically inserts the matching closing parenthesis `)`. Which IDE feature is helping here?",
        options: [
          "Prettyprinting",
          "Single-stepping",
          "Auto-completion",
          "Virtual memory paging",
        ],
        answerIndex: 2,
        hints: [
          "Look closely at what the IDE is doing: *predicting/suggesting* identifier names and *auto-closing* brackets.",
          "Contrast this with syntax colour-coding (prettyprinting) and step-by-step execution (single-stepping).",
        ],
        explanation:
          "**Auto-completion** suggests variable and subroutine identifiers as you type and automatically closes brackets or quotes, reducing typing time and spelling slips. A common trap is confusing auto-completion with **prettyprinting** (which colour-codes and indents code) or **auto-correction** (which silently fixes misspelled reserved keywords).",
      },
      {
        id: "software-security-ai-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "A banking calculation compiles with zero syntax errors, yet outputs the wrong final interest total. Which pair of **IDE runtime debugger** tools lets the programmer execute one instruction at a time while observing how `Interest` and `Balance` change live?",
        options: [
          "Auto-correction and prettyprinting",
          "Single-stepping and a variable watch window",
          "File compression and disk defragmentation",
          "Firmware POST and DNS resolution",
        ],
        answerIndex: 1,
        hints: [
          "Since there are no syntax errors, you need tools inside the **runtime environment / debugger** to trace a logic bug.",
          "Which tool runs strictly one line per click, and which panel displays live variable values?",
        ],
        explanation:
          "Inside an IDE's **runtime debugger**, **single-stepping** executes the program one statement at a time while a **variable watch window** displays live updates to variable values so logic errors stand out immediately. **Prettyprinting** and **auto-correction** only help while editing text, not while tracing live variable state.",
      },
      {
        id: "software-security-ai-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "An automotive engineer is coding firmware for an anti-lock brake controller with only `32 KiB` of ROM that must read wheel-speed hardware registers directly in microseconds. Why is **Assembly Language** preferred over a High-Level Language here?",
        options: [
          "Because Assembly Language is portable across every brand of microcontroller without rewriting",
          "Because Assembly Language uses English-like `IF` statements that require no assembler translation",
          "Because Assembly Language automatically prevents hardware interrupts from reaching the processor",
          "Because Assembly Language allows direct control of hardware registers while producing compact, very fast code for tiny memory",
        ],
        answerIndex: 3,
        hints: [
          "Focus on the two strict constraints in the scenario: tiny `32 KiB` memory and direct hardware-register access at microsecond speed.",
          "Remember that Assembly is *machine-dependent* (NOT portable) and still needs an assembler.",
        ],
        explanation:
          "**Assembly Language** excels in embedded systems and device drivers because it provides **direct manipulation of CPU/hardware registers**, produces **compact code** for tiny ROM footprints, and executes **very fast**. Claiming Assembly is portable or needs no translator are classic CIE misconceptions.",
      },
      {
        id: "software-security-ai-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "internet-web-protocols",
        question:
          "Why is entering payment card numbers on a website using plain **`http://`** far more dangerous than using **`https://`**?",
        options: [
          "HTTP cannot render HTML text, CSS stylesheets, or product photographs inside a desktop web browser",
          "HTTP websites are stored permanently in non-volatile ROM and cannot receive user keyboard input",
          "HTTP sends unencrypted plaintext readable by sniffers, whereas HTTPS adds SSL/TLS encryption and authentication",
          "HTTP bypasses DNS servers completely and forwards every submitted payment form to a random IP address",
        ],
        answerIndex: 2,
        hints: [
          "Compare the extra letter **`S`** in `HTTPS` — what security layer does it add on top of standard HTTP?",
        ],
        explanation:
          "Plain **HTTP** transfers requests and form data in readable **plaintext** that packet sniffers can read easily, whereas **HTTPS** adds **SSL/TLS** to authenticate the server with a digital certificate and encrypt all traffic. A common misconception is thinking HTTP cannot load HTML pages or use DNS — it does both, just without encryption.",
      },
      {
        id: "software-security-ai-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "A student types `https://www.new-robotics-lab.jp` into their browser, and their local **DNS server** does not find that domain name in its local database. What happens next in the DNS lookup process?",
        options: [
          "The local DNS server forwards the query up to a higher-level DNS server to locate the matching IP address",
          "The browser immediately switches to Assembly Language and compiles the website locally on the laptop",
          "The local DNS server invents a brand-new temporary IP address so the user can view a blank page",
          "The user's web browser deletes all persistent cookies from the SSD and restarts the operating system",
        ],
        answerIndex: 0,
        hints: [
          "No single local DNS server holds every domain name on Earth in its own table.",
          "How does the hierarchical Domain Name System resolve an unknown domain name?",
        ],
        explanation:
          "When a local **DNS server** cannot find a requested domain name in its own index, it **forwards the query to a higher-level DNS server** until the authoritative IP address is located and returned to the browser. DNS servers never invent arbitrary IP addresses.",
      },
      {
        id: "software-security-ai-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "A university migrates its online library website to a brand-new cloud data centre with a completely different **IP address**, yet thousands of students' saved browser bookmarks continue working without any changes. Why?",
        options: [
          "Because persistent cookies automatically reprogram every student's home router overnight",
          "Because web browsers physically copy every university web page onto students' internal SSDs",
          "Because SSL/TLS digital certificates permanently lock a web server to one physical building",
          "Because bookmarks store the domain name, so updating one DNS record maps that same domain name to the new IP address",
        ],
        answerIndex: 3,
        hints: [
          "What do student bookmarks save — a raw numerical IP address or a human-readable domain name?",
          "Where is the link between domain name and current IP address maintained?",
        ],
        explanation:
          "Decoupling human-readable **domain names** from numerical **IP addresses** via **DNS** means an organisation can move servers and simply update its DNS record once; every existing bookmark and printed URL resolves automatically to the new IP address. Students sometimes wrongly attribute this continuity to browser cookies or local page storage.",
      },
      {
        id: "software-security-ai-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "In addition to rendering HTML pages, which combination lists genuine CIE 0478 functions of a **web browser**?",
        options: [
          "Allocating CPU multitasking time slices, running POST checks, and managing hardware print queues",
          "Providing navigation controls and tabs, storing bookmarks/favourites and browsing history, and storing/managing cookies",
          "Routing fibre-optic Internet backbone cables and assigning global IPv4 addresses to web servers",
          "Assembling binary machine-code drivers and encrypting secondary storage partitions on boot",
        ],
        answerIndex: 1,
        hints: [
          "Think of the everyday features built into the toolbar and settings of any web browser application.",
          "Avoid mixing up browser functions (application software) with Operating System or Internet router responsibilities.",
        ],
        explanation:
          "A **web browser** is application software that renders HTML/CSS/JavaScript, provides **navigation controls** (back, forward, refresh, address bar, multiple tabs), stores **bookmarks/favourites** and **browsing history**, and manages **cookies**. Multitasking and print queues belong to the **Operating System**, not the browser.",
      },
      {
        id: "software-security-ai-m4-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cyber-threats-encryption",
        question:
          "An attacker sits in a café using a **packet sniffer** to eavesdrop on wireless traffic sent across an open public Wi-Fi hotspot. Which CIE cyber threat is this, and what is the primary defence?",
        options: [
          "Data interception — defended by encryption (such as HTTPS / SSL/TLS / WPA3) so captured packets are unreadable ciphertext",
          "Ransomware — defended by disabling prettyprinting and auto-completion in the code editor",
          "Brute-force attack — defended by removing all session cookies from volatile RAM",
          "Pharming — defended by installing a disk defragmentation utility on the Wi-Fi access point",
        ],
        answerIndex: 0,
        hints: [
          "Match the exact CIE threat name for eavesdropping on wired or wireless transmissions with a packet sniffer.",
        ],
        explanation:
          "Using a **packet sniffer** to eavesdrop on transmitted packets is **data interception**, and its primary defence is **encryption** (SSL/TLS, HTTPS, WPA3) so captured packets become unreadable ciphertext. Remember the CIE trap: encryption makes intercepted packets unreadable rather than stopping the sniffer from capturing radio waves.",
      },
      {
        id: "software-security-ai-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "On a college network, student accounts can only read shared revision slides, teachers can upload marks for their classes, and only network administrators can install software. Why is enforcing **access levels** an effective security defence?",
        options: [
          "It automatically converts every student's plaintext password into an asymmetric digital certificate",
          "It physically prevents distributed botnets from sending DDoS requests to the college web server",
          "It eliminates the need for firewalls, anti-malware scanners, or regular software security patches",
          "It restricts each user to only the data and actions required for their role, limiting damage from accidental deletion or a hacked account",
        ],
        answerIndex: 3,
        hints: [
          "Imagine a hacker steals a Year 11 student's login password — what can they NOT damage if strict role permissions exist?",
          "Access levels protect against both malicious intruders AND honest human mistakes.",
        ],
        explanation:
          "**Access levels** restrict each user account to only the files and actions required for their job role, limiting the blast radius of both **accidental deletion** and a **compromised account**. A common trap is thinking access levels replace firewalls or stop DDoS floods — security must be multi-layered.",
      },
      {
        id: "software-security-ai-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "How does a cybercriminal generate the millions of simultaneous web requests needed to overwhelm a major online retailer during a **Distributed Denial of Service (DDoS)** attack?",
        options: [
          "By manually refreshing web pages at extreme speed inside a single desktop browser window on one laptop",
          "By sending a single fraudulent phishing email that physically severs the retailer's fibre-optic cables",
          "By infecting thousands of devices with malware to form a botnet ('zombies') that flood the server simultaneously",
          "By encrypting the retailer's homepage HTML file using the retailer's own openly published public key",
        ],
        answerIndex: 2,
        hints: [
          "Why is the attack specifically called *Distributed* Denial of Service?",
          "Think of the CIE term for thousands of malware-infected machines acting in unison under an attacker's command.",
        ],
        explanation:
          "In a **DDoS attack**, criminals infect thousands of devices with malware to assemble a **botnet** of remotely controlled **'zombie'** computers, which simultaneously flood the target web server with requests so genuine users are denied access. A single machine flooding a server is merely DoS, not *Distributed* DoS.",
      },
      {
        id: "software-security-ai-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "If asymmetric encryption solves the key-exchange problem, why do organisations still rely on **symmetric encryption** to encrypt massive multi-gigabyte video archives and live session data?",
        options: [
          "Because symmetric encryption requires zero keys and leaves files compressed into plain HTML",
          "Because symmetric encryption is significantly faster and less computationally intensive for encrypting large volumes of bulk data",
          "Because asymmetric encryption can never encrypt numbers or binary image files",
          "Because symmetric keys can be safely posted publicly on websites without any confidentiality risk",
        ],
        answerIndex: 1,
        hints: [
          "Compare the computational speed of single-key scrambling versus complex public/private prime-number mathematics.",
          "Why does HTTPS switch to a symmetric session key right after the asymmetric handshake finishes?",
        ],
        explanation:
          "**Symmetric encryption** uses one shared secret key and is **far faster for bulk data** than asymmetric encryption, which involves heavier mathematical calculations. A classic trap is believing symmetric keys can be shared openly — in fact, exposing a symmetric key destroys confidentiality completely.",
      },
      {
        id: "software-security-ai-m4-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "automated-robotics-ai",
        question:
          "When a doctor uses a medical **Expert System**, which component presents interactive Yes/No or multiple-choice symptom questions on screen and displays the final diagnosis and explanation?",
        options: [
          "The Rule Base",
          "The Knowledge Base",
          "The Inference Engine",
          "The User Interface",
        ],
        answerIndex: 3,
        hints: [
          "Which of the four Expert System components handles direct two-way communication between the human clinician and the computer?",
        ],
        explanation:
          "The **User Interface** allows the human user to interact with an Expert System — posing Yes/No or multiple-choice prompts and displaying deduced diagnoses and explanations. Students often confuse it with the **Inference Engine**, which performs the hidden logical deduction behind the scenes.",
      },
      {
        id: "software-security-ai-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "In an automated smart-building heating system, heaters turn on when temperature drops below `19°C` and switch off once warmth reaches `21°C`. Why is this described as a **continuous feedback loop**?",
        options: [
          "Because actuators physically alter room temperature, which sensors immediately re-measure so the microprocessor continually adjusts output against preset values",
          "Because the system executes only once at 08:00 each morning and shuts down all sensors permanently",
          "Because human staff must manually type every heater voltage change into a Command Line Interface every minute",
          "Because the heaters send high-level Python code back to the sensors to rewrite their physical firmware",
        ],
        answerIndex: 0,
        hints: [
          "Follow the circle: Sensor measures → Microprocessor compares → Actuator heats room → What happens next?",
          "Why does the system know *when* to turn the heater back off again?",
        ],
        explanation:
          "In an automated **feedback loop**, actuator changes alter the physical environment (raising temperature), and **sensors continuously re-measure** the updated variable so the **microprocessor** compares new readings against preset limits and adjusts actuators automatically. Treating automation as a one-shot action misses the feedback cycle.",
      },
      {
        id: "software-security-ai-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "On an aircraft factory floor, a collaborative robotic arm (**cobot**) lifts heavy titanium wing panels while a human technician directly guides its positioning with a hand controller. Under CIE 0478, how is this robot classified?",
        options: [
          "An independent (autonomous) robot operating completely without human involvement",
          "A dependent robot interfacing directly with and guided by a human operator",
          "A non-robot software chatbot because a human is standing nearby",
          "A static Expert System Rule Base because it handles metallic panels",
        ],
        answerIndex: 1,
        hints: [
          "Check whether the robot acts fully autonomously on its own OR interfaces directly with a guiding human.",
          "Recall the CIE distinction between *independent* and *dependent* robots.",
        ],
        explanation:
          "A **dependent robot** interfaces directly with or is guided by a human worker (such as a factory **cobot** or surgeon-guided surgical arm). By contrast, an **independent (autonomous) robot** navigates and decides without direct human control — confusing the two labels is a common exam slip.",
      },
      {
        id: "software-security-ai-m4-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "A video-streaming service recommends increasingly relevant science documentaries to viewers over months as it analyses billions of viewing histories and ratings without engineers manually coding new rules. Which CIE application of **Machine Learning** is this?",
        options: [
          "An automated greenhouse irrigation feedback loop",
          "A hardware-interrupt priority stack inside a CPU",
          "A shopping/streaming recommendation engine adapting its internal model from large datasets",
          "A static Expert System relying exclusively on fixed human-entered mineral facts",
        ],
        answerIndex: 2,
        hints: [
          "Look at the classic CIE Machine Learning examples: spam filters, bank fraud detection, search engine ranking, and recommendations.",
          "Notice the model improves automatically from massive user-behaviour training datasets.",
        ],
        explanation:
          "**Shopping and streaming recommendation engines** are classic CIE **Machine Learning** applications that train on huge datasets of user activity and automatically adapt their models from experience without explicit reprogramming. Confusing them with static **Expert Systems** ignores their self-adapting data-driven learning.",
      },
    ],
  },
  {
    id: "software-security-ai-m5",
    title: "Software, Cyber Security & AI — MCQ Paper 5 (Cyber Defences, Architecture & Applied AI)",
    questions: [
      {
        id: "software-security-ai-m5-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "On a shared school workstation used by dozens of students and teachers each day, which Operating System function manages **separate logins**, **personal home folders**, **password authentication**, and **system security updates**?",
        options: [
          "Multitasking time-slice scheduling",
          "Device driver hardware translation",
          "User account and security management",
          "Disk defragmentation and file compression",
        ],
        answerIndex: 2,
        hints: [
          "Look closely at what is being controlled: individual logins, passwords, personal folders, access levels, and updates.",
          "Match this to the CIE list of Operating System functions.",
        ],
        explanation:
          "**User account and security management** is the OS function that handles separate user accounts, passwords, personal folders, access levels, firewall settings, and system updates. Students sometimes confuse it with **file management** alone, which focuses on naming/moving files and directory trees rather than logins and account security.",
      },
      {
        id: "software-security-ai-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "While a high-speed music player streams audio data to a sound card, the output **buffer becomes nearly empty** and immediately sends a signal to the CPU requesting the next chunk of audio bytes. How does CIE 0478 classify this signal?",
        options: [
          "A hardware interrupt triggered by a peripheral/buffer needing timely CPU service",
          "A software interrupt caused by an illegal division-by-zero instruction inside the ALU",
          "A syntax error flagged by an IDE compiler before audio compilation starts",
          "A persistent cookie stored on the SSD to track favourite songs across visits",
        ],
        answerIndex: 0,
        hints: [
          "Does a buffer-nearly-empty signal come from a physical hardware subsystem or from a coding exception like `x / 0`?",
          "Recall the guide's exact examples of hardware interrupts (key press, mouse click, printer paper jam, buffer nearly empty).",
        ],
        explanation:
          "A **buffer nearly empty** signal originates from hardware/peripheral I/O circuitry asking the CPU to refill the buffer via an ISR, making it a **hardware interrupt**. A common trap is calling any data-transfer signal a **software interrupt**, which instead arises from program execution faults like division by zero.",
      },
      {
        id: "software-security-ai-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "While a student's spreadsheet program runs, a bug causes it to read an **array index out of bounds** and attempt to access a memory location already allocated to another running process. What type of interrupt does this trigger?",
        options: [
          "A hardware interrupt from the USB keyboard controller",
          "A firmware POST check inside non-volatile ROM",
          "A network DNS resolution request",
          "A software interrupt generated by an executing program fault",
        ],
        answerIndex: 3,
        hints: [
          "Check the origin of the error: no physical mouse, keyboard, or printer caused this — executing program code did!",
          "Recall CIE software interrupt examples: division by zero, memory conflict between two processes, out-of-bounds array access.",
        ],
        explanation:
          "Attempting to access an **array index out of bounds**, opening a non-existent file, or two processes colliding on the **same memory address** are all generated by running code, making them **software interrupts**. Students often mistake memory-address exceptions for hardware interrupts because RAM is physical hardware.",
      },
      {
        id: "software-security-ai-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "When a user prints a 40-page illustrated report, why does the Operating System place the print data into a **buffer and print queue** managed via peripheral management rather than forcing the CPU to wait for every paper sheet?",
        options: [
          "Because mechanical printers execute binary machine code faster than the microprocessor's ALU",
          "Because the CPU transfers data rapidly into RAM buffers and returns to other user tasks while the slower printer reads data at its own pace",
          "Because buffers convert English word-processor documents directly into low-level Assembly mnemonics",
          "Because print queues encrypt every printed sheet with an asymmetric public key before toner touches paper",
        ],
        answerIndex: 1,
        hints: [
          "Compare the speed of a modern gigahertz CPU with a mechanical printer printing 15 pages per minute.",
          "How does buffering keep the computer responsive while printing?",
        ],
        explanation:
          "Through **hardware/peripheral management**, the OS uses **buffers and print queues** so the high-speed CPU can offload print data into RAM quickly and continue running other applications while the slower printer drains the buffer at its own speed. A common distractor reverses the speed difference between CPU and printer.",
      },
      {
        id: "software-security-ai-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "While typing source code in an IDE, a student accidentally types `whlie` instead of `while`, and the editor automatically fixes the minor spelling slip in the reserved keyword. Which specific CIE IDE feature performed this fix?",
        options: [
          "Prettyprinting",
          "A runtime breakpoint",
          "An assembler",
          "Auto-correction",
        ],
        answerIndex: 3,
        hints: [
          "Notice the IDE did not merely underline the mistake or colour-code it — it actively *repaired* the spelling slip in a reserved keyword.",
          "Match this to the 7 CIE IDE features listed in the guide.",
        ],
        explanation:
          "**Auto-correction** automatically repairs minor spelling slips in reserved keywords inside an IDE editor. Students often confuse it with **error diagnostics** (which highlights/underlines errors for the user to fix) or **auto-completion** (which suggests identifier names and closes brackets).",
      },
      {
        id: "software-security-ai-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "A hobbyist distributes a finished budget tool purely as an uncompiled Python script meant to be run with an **interpreter**. What is a key **disadvantage** for customers receiving software distributed this way?",
        options: [
          "Customers are completely prevented from reading or modifying a single line of the original source code",
          "Every customer needs both the source code and an interpreter installed every run, and execution is slower",
          "Interpreted Python scripts can only execute on tiny embedded microcontrollers with 32 KiB of ROM",
          "The interpreter automatically erases the high-level source file from the SSD after running line 1 once",
        ],
        answerIndex: 1,
        hints: [
          "Does an interpreter produce a standalone `.exe` binary file?",
          "What two things MUST be present on the customer's PC every single time an interpreted program runs?",
        ],
        explanation:
          "Because an **interpreter** produces **no standalone executable file**, every end user needs **both the source code and the interpreter installed** on every run, execution is slower, and source code is exposed. Claiming interpreted code hides source code confuses interpreters with **compilers**.",
      },
      {
        id: "software-security-ai-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "Why is using a **compiler** less convenient than an interpreter during the early stages of writing and frequently testing a brand-new program?",
        options: [
          "The compiler must scan and recompile the entire program after each edit and produces no executable until every syntax error is resolved",
          "The compiler stops immediately at the very first line containing a syntax error and executes all previous lines anyway",
          "The compiler translates High-Level Language statements into Assembly mnemonics instead of binary machine code",
          "The compiler forces the programmer to write every loop manually in raw binary 1s and 0s",
        ],
        answerIndex: 0,
        hints: [
          "Think about making tiny edits every 30 seconds while prototyping code.",
          "How does a compiler handle syntax errors across the whole source file before letting you run anything?",
        ],
        explanation:
          "During active development, a **compiler** is slower to iterate with because it scans the **entire source file** before running anything, refuses to build an executable if any syntax error exists, and requires recompiling the whole program after each change. Halting on the first error after running prior lines describes an **interpreter**, not a compiler.",
      },
      {
        id: "software-security-ai-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "A team of 18 developers is building a hospital appointment app that must run on Windows laptops, macOS desktops, and ARM tablets. Why is a **High-Level Language** strongly preferred over Assembly Language for this project?",
        options: [
          "Because High-Level Language files run directly in hardware with zero translation overhead",
          "Because High-Level Languages give direct bit-level manipulation of individual CPU control registers",
          "Because English-like syntax makes large programs much easier to read, debug, and maintain, and the code is portable across different CPU families",
          "Because High-Level Languages occupy less ROM memory than tuned low-level Assembly routines",
        ],
        answerIndex: 2,
        hints: [
          "Notice the two key project requirements: a large 18-developer team needing readability/maintenance AND multiple different CPU platforms.",
          "Eliminate traits that belong to Machine Code or Assembly Language.",
        ],
        explanation:
          "**High-Level Languages** use English-like statements that are far **easier to read, write, maintain, and debug** by teams, and are **portable (machine-independent)** across CPU architectures. Direct register control and smallest ROM size are advantages of **Assembly Language**, not high-level languages.",
      },
      {
        id: "software-security-ai-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "On a shared public library computer, a student ticks *'Remember my username and preferences'* on a web portal, then closes the browser without logging out or clearing data. Why can the next library visitor still benefit from those saved settings?",
        options: [
          "Because a session cookie was permanently burned into the library PC's read-only BIOS chip",
          "Because a persistent cookie remains saved on the computer's secondary storage (SSD/HDD) until its expiry date or manual deletion",
          "Because the library's DNS server stores every student's personal browser preferences",
          "Because HTTP requests automatically print user login cookies onto the local network printer",
        ],
        answerIndex: 1,
        hints: [
          "Which type of cookie survives closing the browser completely?",
          "Where on the computer is that cookie stored, and what two things finally remove it?",
        ],
        explanation:
          "Selecting 'Remember me' stores a **persistent cookie** on secondary storage (**SSD/HDD**), where it remains intact even after closing the browser until its **expiry date** is reached or it is **manually deleted**. A classic mistake is claiming persistent cookies live in ROM or are cleared on browser close (that is a **session cookie**).",
      },
      {
        id: "software-security-ai-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "A scientist transfers a 2 GiB telescope dataset directly between two research servers using a file-transfer protocol over TCP/IP without opening any web pages or using HTTP/HTTPS. Which statement accurately describes what is being used?",
        options: [
          "Both the World Wide Web and HTML rendering are being used without touching the Internet",
          "Neither the Internet nor the World Wide Web is involved because no web browser is open",
          "The World Wide Web is carrying the file directly across physical satellite links",
          "The Internet (global physical network infrastructure) is being used without using the World Wide Web (HTTP/HTTPS web pages)",
        ],
        answerIndex: 3,
        hints: [
          "Remember: **the Internet** is the physical network infrastructure; **the WWW** is just one service (web pages over HTTP/HTTPS) running on top of it.",
          "Can services like email or file transfer travel over the Internet without being part of the WWW?",
        ],
        explanation:
          "Direct file transfers and email travel across **the Internet** (the global physical infrastructure of routers, cables, and servers communicating via TCP/IP) without using **the World Wide Web** (which specifically refers to HTTP/HTTPS web pages and multimedia resources). Equating the Internet and WWW is one of CIE's top misconceptions.",
      },
      {
        id: "software-security-ai-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "During an **HTTPS** handshake, why does a web browser trust that a digital certificate genuinely belongs to `www.nationalbank.org` rather than an imposter server?",
        options: [
          "Every legitimate web server attaches its secret private key in plaintext directly inside the URL path",
          "Persistent cookies stored temporarily in RAM automatically inspect the web server's physical ROM BIOS",
          "The certificate carries a verified signature from a trusted Certificate Authority linking the domain to its public key",
          "The nearest local DNS server physically verifies the bank's head-office street address before replying",
        ],
        answerIndex: 2,
        hints: [
          "Who vouches for a web server's identity inside an SSL/TLS digital certificate?",
          "Look for the trusted third-party organisation named in the guide's HTTPS handshake steps.",
        ],
        explanation:
          "A **digital certificate** contains the web server's **public key** and a cryptographic signature from a trusted **Certificate Authority (CA)** confirming domain authenticity. The browser verifies that CA signature before trusting the server. A server NEVER transmits its **private key**, and DNS alone does not prove HTTPS identity.",
      },
      {
        id: "software-security-ai-m5-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "internet-web-protocols",
        question:
          "How do the roles of a **web server** and a **web browser** complement each other when loading a news article?",
        options: [
          "The web server hosts and sends HTML/CSS/media files (and sets cookies), while the web browser requests those resources and renders HTML visually on screen",
          "The web browser permanently hosts every website's database, while the web server displays bookmarks and tabs on the user's monitor",
          "The web server translates high-level Python into Assembly mnemonics, while the web browser acts as a hardware firewall",
          "Both the web server and web browser are identical ROM firmware chips installed inside a Wi-Fi router",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish the *remote host storing the website* from the *client application software on your laptop or phone*.",
        ],
        explanation:
          "The remote **web server** stores and transmits web page files (HTML, CSS, media) and sends cookies, whereas the client **web browser** (application software) sends HTTP/HTTPS requests and **interprets/renders HTML** onto the user's screen. Reversing server and browser roles is a frequent foundational error.",
      },
      {
        id: "software-security-ai-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "An attacker drops ten USB flash drives labelled *'2026 Staff Bonus Spreadsheet'* in a company car park, hoping a curious employee plugs one into a work computer and installs malware. Which attack technique is this, and what is a primary CIE defence?",
        options: [
          "Pharming — defended by checking the SSL/TLS padlock in the browser address bar",
          "Brute-force attack — defended by locking accounts after five failed passwords",
          "DDoS flooding — defended by adding a caching proxy server in front of the web server",
          "Social engineering (USB baiting) — defended by staff cyber-awareness training and strict security protocols",
        ],
        answerIndex: 3,
        hints: [
          "No firewall flaw or password-guessing script was used — what human psychological trigger did the label *'Staff Bonus'* exploit?",
          "Check the guide's exact examples of **social engineering**.",
        ],
        explanation:
          "Dropping enticingly labelled USB drives (**USB baiting**) exploits human **curiosity** to bypass technical perimeter defences, making it a classic **social engineering** attack. Primary CIE defences include **staff cyber-awareness training** and strict verification/security protocols rather than DDoS proxies or DNS checks.",
      },
      {
        id: "software-security-ai-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "Why does enabling **automatic software updates** across an organisation's laptops significantly reduce the risk of **worms** and **hacking**?",
        options: [
          "Because updates automatically encrypt every outgoing email using the recipient's private key",
          "Because updates physically replace the laptop's SSD with read-only ROM chips",
          "Because updates promptly patch newly discovered OS and application security vulnerabilities before attackers or worms can exploit them",
          "Because updates automatically train employees to recognise urgent social-engineering phone calls",
        ],
        answerIndex: 2,
        hints: [
          "How do worms spread automatically across a network, and how do hackers break into systems?",
          "They exploit unpatched *software vulnerabilities* (security bugs)!",
        ],
        explanation:
          "**Automatic software updates** promptly install security patches that close newly discovered **vulnerabilities** in Operating Systems and applications — the exact flaws exploited by **worms** and **hackers**. A common misconception is claiming updates encrypt emails or stop human social engineering.",
      },
      {
        id: "software-security-ai-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        question:
          "To unlock a hospital data vault, engineers must tap a physical **hardware security token** AND complete an **iris scan** (with no typed password). Does this still count as genuine **Two-Factor Authentication (2FA)**?",
        options: [
          "Yes, because it combines two independent factor categories: something you have (hardware token) and something you are (biometric iris scan)",
          "No, because 2FA strictly requires typing a text password as one of the two authentication stages",
          "No, because iris scans are classified as symmetric encryption keys rather than authentication factors",
          "Yes, because any login system requiring two consecutive clicks on a GUI menu automatically qualifies as 2FA",
        ],
        answerIndex: 0,
        hints: [
          "Check the three CIE authentication factor categories: something you **know**, something you **have**, and something you **are**.",
          "How many *distinct* categories are used by a hardware token + iris scan?",
        ],
        explanation:
          "Genuine **2FA** requires any **two distinct authentication factor categories** from *something you know* (password/PIN), *something you have* (phone/hardware token), and *something you are* (biometrics). Hardware token + iris scan uses *have* + *are*, so it IS valid 2FA! Thinking a password is always mandatory is a subtle exam trap.",
      },
      {
        id: "software-security-ai-m5-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cyber-threats-encryption",
        question:
          "Which exact definition matches the CIE 0478 cyber security threat known as **hacking**?",
        options: [
          "Flooding a web server with simultaneous requests from a botnet so legitimate customers cannot connect",
          "Gaining unauthorised access to a computer system or stored data",
          "Displaying repetitive pop-up advertisements inside a web browser to slow down a laptop",
          "Scrambling readable plaintext into ciphertext using an encryption algorithm and key",
        ],
        answerIndex: 1,
        hints: [
          "Look for the concise textbook CIE definition separating *hacking* from DDoS, adware, and encryption.",
        ],
        explanation:
          "On CIE 0478, **hacking** is specifically defined as **gaining unauthorised access to a computer system or data** (defended by firewalls, strong authentication, 2FA, access levels, and automatic updates). Flooding a server with botnet requests is **DDoS**, while pop-ups are **adware**.",
      },
      {
        id: "software-security-ai-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "How does CIE 0478 distinguish **General AI** from **Narrow AI** and **Strong AI**?",
        options: [
          "General AI matches human intellectual performance across a wide range of tasks, whereas Narrow AI excels at one task and Strong AI surpasses human intelligence across domains",
          "General AI runs only inside physical factory robots, whereas Narrow AI and Strong AI run exclusively inside web browsers",
          "General AI uses fixed IF–THEN rules only, whereas Narrow AI surpasses human intelligence across every academic discipline",
          "General AI requires zero training data or hardware, whereas Narrow AI and Strong AI must be coded in pure binary machine code",
        ],
        answerIndex: 0,
        hints: [
          "Place the three tiers in ascending scope: **Narrow** (one task) → **General** (matches humans broadly) → **Strong** (surpasses humans broadly).",
          "Check which option puts *matching human breadth* squarely on General AI.",
        ],
        explanation:
          "CIE 0478 defines **Narrow AI** as outperforming humans in one specific task, **General AI** as **matching human performance across a wide range of intellectual tasks**, and **Strong AI** as **surpassing human intelligence across cognitive domains**. Mixing up General AI (matches) and Strong AI (surpasses) is a classic exam slip.",
      },
      {
        id: "software-security-ai-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "A commercial farm installs an **automated precision irrigation and fertiliser system** driven by soil-moisture sensors, a microprocessor, and solenoid valves. Beyond 24/7 consistency, what key environmental and economic advantage does this provide over fixed human watering schedules?",
        options: [
          "It completely eliminates initial installation costs and never requires specialist sensor maintenance",
          "It allows crops to grow without water, sunlight, or electrical power",
          "It optimises resource efficiency by delivering exact water and fertiliser doses only when sensor readings fall below preset thresholds",
          "It makes the farm completely immune to cyberattacks and faulty sensor readings",
        ],
        answerIndex: 2,
        hints: [
          "Think about what happens when sprinklers run on a blind timer during rainy weather versus watering strictly when soil sensors detect dryness.",
          "Eliminate claims that ignore disadvantages like high setup cost, maintenance, or cyber/sensor risks.",
        ],
        explanation:
          "Automated agricultural systems **optimise resource efficiency** by dosing exact amounts of water and fertiliser strictly when **sensors** indicate need against stored presets, cutting waste. Claiming zero setup cost or total immunity to sensor faults/cyberattacks ignores standard CIE disadvantages of automation.",
      },
      {
        id: "software-security-ai-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "An antique **spring-wound mechanical music box** contains moving metal gears, levers, and a rotating pinned cylinder that physically plays a melody when wound by hand. Why is it **NOT** classified as a **robot** on CIE 0478?",
        options: [
          "Because it lacks a physical mechanical structure or moving gears",
          "Because robots are only allowed to perform industrial welding rather than play music",
          "Because it lacks an Internet connection and an HTTPS digital certificate",
          "Because although it has a mechanical structure, it lacks electrical components and is not programmable",
        ],
        answerIndex: 3,
        hints: [
          "Test the music box against ALL THREE mandatory CIE robot characteristics: 1) mechanical structure, 2) electrical components, 3) programmable.",
          "Which two of the three traits are missing from a purely spring-wound clockwork box?",
        ],
        explanation:
          "To qualify as a **robot** on CIE 0478, a machine must possess **all three** traits: a **mechanical structure**, **electrical components**, and **programmability**. A spring-wound music box has mechanical parts, but lacks both **electrical components** and **programmability**. Unlike a chatbot (which fails the mechanical test), clockwork fails the electrical and programmable tests!",
      },
      {
        id: "software-security-ai-m5-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "An automated highway braking system reacts in milliseconds to standard obstacles, yet becomes confused when an unusual fallen sculpture blocks the lane in heavy fog. Which pair of CIE **disadvantages of automated systems** does this scenario highlight?",
        options: [
          "Slower emergency reaction times than human drivers and rapid physical fatigue after two hours of driving",
          "Poor handling of unforeseen situations outside programmed rules, plus sensor errors causing cascading faults",
          "Zero initial capital expenditure to install hardware and complete inability to run after sunset",
          "Total absence of mechanical actuators and inability to operate microprocessors continuously on highways",
        ],
        answerIndex: 1,
        hints: [
          "Notice the two failure modes in the prompt: an *unexpected/unprogrammed* obstacle AND degraded *foggy sensor* input.",
          "Eliminate human traits like fatigue or slow reaction time — those are *advantages* of automation, not disadvantages!",
        ],
        explanation:
          "Two core CIE disadvantages of automated systems are that they **cannot easily cope with unusual or unforeseen situations** outside their programmed rules, and **sensor faults/degradation** (or cyberattacks) can trigger cascading errors. Saying automated systems get fatigued or react slower than humans gets the advantage/disadvantage table completely backwards.",
      },
    ],
  },
  {
    id: "software-security-ai-m6",
    title: "Software, Cyber Security & AI — MCQ Paper 6 (Grade 9 Synthesis & Examiner Traps)",
    questions: [
      {
        id: "software-security-ai-m6-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "system-app-interrupts",
        question:
          "During desktop boot-up, BIOS firmware copies the **Operating System kernel** from secondary storage (SSD) into **RAM** instead of running the entire OS permanently from ROM or directly off the SSD. Why is this architecture necessary?",
        options: [
          "RAM provides far faster read/write CPU access than an SSD, while ROM is read-only and small, reserved for non-volatile startup firmware",
          "SSDs are volatile memories that erase the Operating System every time electrical power is turned off",
          "The CPU can only fetch binary instructions from secondary storage and cannot address locations in primary RAM",
          "ROM has unlimited storage capacity, whereas RAM is read-only and cannot be modified by running software",
        ],
        answerIndex: 0,
        hints: [
          "Compare three memories: **ROM** (non-volatile, read-only, small), **SSD** (non-volatile, large, slower than RAM), and **RAM** (volatile, fast read/write directly accessed by CPU).",
          "Why does the OS need fast read/write primary memory while running?",
        ],
        explanation:
          "The **OS kernel** is stored long-term on non-volatile SSD/HDD (since RAM empties at power-off) and copied by ROM **firmware** into **RAM** because RAM gives the CPU vastly faster read/write access during execution, whereas ROM is read-only and small. Calling an SSD volatile or RAM read-only reverses fundamental memory properties.",
      },
      {
        id: "software-security-ai-m6-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "system-app-interrupts",
        question:
          "Why do modern Operating Systems rely on **hardware interrupts** rather than having the CPU continuously check (*poll*) whether a keyboard key has been pressed every microsecond?",
        options: [
          "Because physical keyboards cannot transmit binary signals across USB cables unless a software virus is active",
          "Because polling permanently erases the Program Counter and prevents the Operating System from loading into RAM",
          "Because interrupts allow the CPU to stay productive executing active tasks until an event actually occurs, avoiding wasted cycles checking idle devices",
          "Because interrupts execute keyboard checks inside non-volatile ROM without ever saving CPU registers",
        ],
        answerIndex: 2,
        hints: [
          "Imagine rendering a 3D animation while the user hasn't touched the keyboard for 45 seconds.",
          "Compare wasting millions of CPU cycles asking 'Any key yet? No.' against only pausing when a key signal arrives.",
        ],
        explanation:
          "**Interrupts** let the CPU devote nearly all its Fetch–Decode–Execute cycles to active work and only pause briefly via an **ISR** when a peripheral genuinely needs attention, eliminating wasteful constant polling of idle devices. A common trap is thinking interrupts avoid saving registers — in fact, saving registers to the RAM stack is essential.",
      },
      {
        id: "software-security-ai-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "system-app-interrupts",
        question:
          "After finishing the current FDE cycle and pushing current register values (`PC`, `ACC`, `MAR`, `MDR`) onto the stack in RAM, what exact register change causes the CPU to begin executing the **Interrupt Service Routine (ISR)**?",
        options: [
          "The Operating System copies the ISR's binary instructions into the keyboard's physical shift key",
          "The CPU loads the start memory address of the matching ISR into the Program Counter (`PC`)",
          "The CPU resets the Program Counter (`PC`) to zero and repeats the BIOS Power-On Self-Test",
          "The ALU multiplies the Accumulator (`ACC`) by two so the interrupted application terminates permanently",
        ],
        answerIndex: 1,
        hints: [
          "Which CPU register holds the memory address of the *next instruction to be fetched*?",
          "Once the old `PC` is safely preserved on the RAM stack, what new address gets loaded into `PC`?",
        ],
        explanation:
          "To switch execution cleanly to the **ISR**, the CPU loads the **start address of the matching ISR into the Program Counter (`PC`)** so the very next FDE cycle fetches the first ISR instruction; once finished, the old `PC` and other registers are popped back from the stack. Resetting `PC` to zero would crash the interrupted task rather than service the interrupt.",
      },
      {
        id: "software-security-ai-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        question:
          "A video editor, browser with 30 tabs, and database tool are all open simultaneously, filling physical RAM to capacity. Which Operating System function manages **virtual memory paging** and allocates/deallocates RAM blocks as applications open and close?",
        options: [
          "Human–Computer Interface management",
          "File directory management",
          "User account password management",
          "Memory management",
        ],
        answerIndex: 3,
        hints: [
          "Look at the exact tasks mentioned: allocating/deallocating RAM blocks and managing virtual memory paging.",
          "Match this directly to the CIE list of Operating System functions.",
        ],
        explanation:
          "**Memory management** tracks every primary memory address, allocates and deallocates RAM blocks to running programs, isolates each process's address space, and manages **virtual memory paging** when RAM fills up. Students occasionally pick **file management** because virtual memory uses disk space, but paging is strictly a **memory management** duty.",
      },
      {
        id: "software-security-ai-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "languages-translators-ide",
        question:
          "A 10-line high-level program has a `FOR` loop on lines 1–3 that prints `'HI'` **4 times**, followed by a syntax error (`PRNT \"END\"`) on line 8 after the loop finishes. When processed by a pure line-by-line **interpreter**, how many times is `'HI'` displayed before execution stops?",
        options: [
          "0 times, because an interpreter scans all 10 lines first and refuses to run anything if line 8 has a typo",
          "1 time, because an interpreter can only execute a loop body once before halting",
          "4 times, because the interpreter translates and runs lines 1–3 completely before encountering and halting at the syntax error on line 8",
          "8 times, because the interpreter automatically repairs `PRNT` and runs the loop twice",
        ],
        answerIndex: 2,
        hints: [
          "Read carefully: this question specifies a pure line-by-line **interpreter** (NOT a compiler!).",
          "Lines 1–3 contain zero errors — does the interpreter execute them before ever reading line 8?",
        ],
        explanation:
          "A line-by-line **interpreter** translates and executes statements sequentially without scanning ahead, so it executes lines 1–3 completely (printing `'HI'` **4 times**) and only halts when it reaches the syntax error on line 8. Answering **0 times** is the classic trap of confusing an interpreter with a **compiler**, which scans the entire file before running anything.",
      },
      {
        id: "software-security-ai-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "languages-translators-ide",
        question:
          "A compiled payroll program translates with **zero compiler errors**, yet pays staff incorrectly because the programmer wrote `Pay ← Hours / Rate` instead of `Hours * Rate`. Why did the compiler NOT catch this bug, and which IDE component helps trace it?",
        options: [
          "Compilers only detect syntax violations (not logic errors in valid expressions); an IDE runtime debugger with breakpoints, single-stepping, and a watch window helps trace it",
          "Compilers ignore arithmetic lines completely; prettyprinting automatically replaces division symbols with multiplication symbols",
          "Compilers only check spelling inside comments; auto-completion automatically calculates correct employee salaries",
          "Compilers translate Assembly mnemonics only; an assembler must be run afterwards to fix mathematical logic errors",
        ],
        answerIndex: 0,
        hints: [
          "Is `Pay ← Hours / Rate` grammatically valid code according to the language's rules? Yes — it is a **logic error**, not a syntax error!",
          "Which IDE tools let you pause execution and inspect variable values line by line?",
        ],
        explanation:
          "Because `Hours / Rate` follows valid language grammar, a **compiler** reports zero syntax errors — translators cannot judge whether formulas match business intent (**logic errors**). Programmers trace logic bugs using an IDE's **runtime debugger** (breakpoints, single-stepping, and variable watch window). Expecting prettyprinting or compilers to catch logic bugs is a frequent exam trap.",
      },
      {
        id: "software-security-ai-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "languages-translators-ide",
        question:
          "A wearables company wrote heart-rate sensor firmware in **ARM Assembly Language** and now switches hardware to a **RISC-V microprocessor**. Why can the engineers **not** simply run their existing Assembly source file through a RISC-V assembler unchanged?",
        options: [
          "Because assemblers can only translate English high-level Python scripts rather than low-level code",
          "Because RISC-V microprocessors execute raw HTML web pages directly instead of binary machine code",
          "Because Assembly source code is automatically encrypted with the manufacturer's private key upon saving",
          "Because Assembly Language is machine-dependent: its mnemonics and register names map 1-to-1 to one specific CPU architecture's instruction set",
        ],
        answerIndex: 3,
        hints: [
          "Recall the portability row of the CIE language comparison table.",
          "Do ARM CPUs and RISC-V CPUs share the exact same hardware registers and binary instruction opcodes?",
        ],
        explanation:
          "**Assembly Language** is **machine-dependent** (not portable): its mnemonics and register operands map 1-to-1 to one processor family's hardware architecture, so moving from ARM to RISC-V requires rewriting the low-level code. Only **High-Level Languages** are portable across different CPU families once re-translated.",
      },
      {
        id: "software-security-ai-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        question:
          "Why do many professional **Integrated Development Environments (IDEs)** include **both** a built-in **interpreter** and a built-in **compiler**?",
        options: [
          "So the interpreter can assemble low-level mnemonics while the compiler renders HTML web pages visually",
          "To debug line by line quickly with the interpreter during coding, then compile a fast standalone executable for release",
          "So the interpreter can apply syntax prettyprinting while the compiler verifies SSL/TLS digital certificates",
          "So every single high-level statement is translated twice at runtime to double the application's RAM usage",
        ],
        answerIndex: 1,
        hints: [
          "Think about the two distinct phases of a software project: *active development/debugging* vs *commercial release*.",
          "Pair each translator with the phase where it shines!",
        ],
        explanation:
          "Including **both translators** inside an IDE gives developers the best of both worlds: an **interpreter** for rapid line-by-line testing and halting at the first bug during development, plus a **compiler** to produce a fast, standalone machine-code executable (hiding source code) for deployment. Confusing translators with prettyprinting or assemblers is a common error.",
      },
      {
        id: "software-security-ai-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "internet-web-protocols",
        question:
          "A laptop is connected to working broadband Internet, yet typing `https://www.science-daily.org` displays *'Server address could not be found'*. Typing the web server's raw numerical IP address `93.184.216.34` connects immediately. Which specific Internet service has failed?",
        options: [
          "The web browser's built-in HTML and CSS page-rendering engine",
          "The laptop's temporary primary RAM storage holding session cookies",
          "The web server's physical undersea fibre-optic network backbone cable",
          "The Domain Name System (DNS) server mapping domain names to IP addresses",
        ],
        answerIndex: 3,
        hints: [
          "Notice that reaching the server by raw *IP address* works fine — so the physical network and browser HTML renderer are healthy!",
          "What failed was converting the human-readable *domain name* into that IP address.",
        ],
        explanation:
          "Because connecting directly via the numerical IP address succeeds while typing the domain name fails, the physical Internet link and browser renderer are fine — the failure is in **DNS (Domain Name System)** resolution mapping domain names to IP addresses. Students often blame the web browser or physical cables despite the direct IP connection proving both work.",
      },
      {
        id: "software-security-ai-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "Which breakdown accurately separates the URL `https://shop.alpine-gear.ch/winter/skis.html` into its **Protocol**, **Domain Name**, and **File Path / Filename**?",
        options: [
          "Protocol: `shop.alpine-gear.ch` | Domain Name: `https` | File Path: `/winter/skis.html`",
          "Protocol: `https` | Domain Name: `shop.alpine-gear.ch` | File Path: `/winter/skis.html`",
          "Protocol: `https://shop` | Domain Name: `alpine-gear.ch/winter` | File Path: `skis.html`",
          "Protocol: `html` | Domain Name: `https://shop.alpine-gear.ch` | File Path: `/winter`",
        ],
        answerIndex: 1,
        hints: [
          "Apply the exact URL anatomy formula: `protocol://domain_name/path/filename`.",
          "Keep subdomains (`shop.`) inside the domain name and folders (`/winter/`) inside the file path.",
        ],
        explanation:
          "In `https://shop.alpine-gear.ch/winter/skis.html`, `https` is the **protocol**, `shop.alpine-gear.ch` is the complete **domain name** (including subdomain `shop`), and `/winter/skis.html` is the **file path and filename**. Splitting off the subdomain into the protocol or merging the folder into the domain name are frequent mark-losing traps.",
      },
      {
        id: "software-security-ai-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        question:
          "In Step 6 of an **HTTPS** page retrieval, after the SSL/TLS handshake succeeds and encrypted HTML, CSS, and image packets arrive from the web server, what must the **web browser** do next?",
        options: [
          "Decrypt the incoming packets using the agreed session key, then interpret and render the HTML, CSS, and media onto the user's screen",
          "Forward the encrypted ciphertext back to the DNS server so DNS can translate HTML tags into binary machine code",
          "Store the raw encrypted ciphertext directly in non-volatile ROM so future websites load without Wi-Fi",
          "Display the unreadable ciphertext directly to the user so they can manually decrypt it with a public key",
        ],
        answerIndex: 0,
        hints: [
          "Recall the final step of the 6-step DNS + HTTPS retrieval sequence in the guide.",
          "Two actions happen inside the browser: undo encryption with the session key, then turn HTML into a visual web page.",
        ],
        explanation:
          "Once encrypted **HTML, CSS, and media files** arrive over HTTPS, the **web browser decrypts them** using the agreed session key and **interprets/renders the HTML** visually onto the screen. Thinking DNS renders pages or that users decrypt ciphertext manually misunderstands the browser's role.",
      },
      {
        id: "software-security-ai-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "internet-web-protocols",
        question:
          "On an airline website, a traveller selects currency `SGD`, which is still remembered when they reboot their laptop a week later, while their unlogged-in seat-selection hold vanishes the moment they close the browser. Which pair of cookie types handles each feature?",
        options: [
          "Currency preference: Session cookie in RAM | Seat-selection hold: Persistent cookie on SSD",
          "Currency preference: Hardware interrupt in ROM | Seat-selection hold: DNS cache on web server",
          "Currency preference: Persistent cookie on SSD/HDD | Seat-selection hold: Session cookie in RAM",
          "Currency preference: Executable virus in cache | Seat-selection hold: SSL digital certificate",
        ],
        answerIndex: 2,
        hints: [
          "Ask which item survived a full reboot across separate days (secondary storage) and which item vanished when the browser closed (volatile RAM).",
          "Pair *long-term preferences* vs *single-visit temporary state*.",
        ],
        explanation:
          "Remembering language or currency preferences across reboots requires a **persistent cookie** stored on secondary storage (**SSD/HDD**) until expiry or deletion, whereas a temporary booking hold wiped on browser close uses a **session cookie** stored in volatile **RAM**. Swapping the two storage media or lifetimes is a common exam trap.",
      },
      {
        id: "software-security-ai-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cyber-threats-encryption",
        question:
          "Six regional hospital clinics (`A, B, C, D, E, F`) want every distinct pair of clinics to share its own **unique secret symmetric key** (so no third clinic can read another pair's traffic). How many distinct symmetric keys must be created and securely distributed in total?",
        options: [
          "6 keys",
          "15 keys",
          "12 keys",
          "30 keys",
        ],
        answerIndex: 1,
        hints: [
          "Clinic A needs a separate key with B, C, D, E, and F (5 keys); Clinic B then needs new keys with C, D, E, and F (4 more keys).",
          "Sum `5 + 4 + 3 + 2 + 1` (or calculate `6 × 5 ÷ 2`) — do NOT double-count pair `(A, B)` and `(B, A)`!",
        ],
        explanation:
          "Each unique pair among 6 clinics shares one bidirectional symmetric key, giving `5 + 4 + 3 + 2 + 1 = 15` keys (using `6 × 5 ÷ 2 = 15`). Answering **30 keys** is the classic trap of forgetting to divide by 2 and counting `(A, B)` and `(B, A)` as separate keys; answering **6** assumes one key per clinic.",
      },
      {
        id: "software-security-ai-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cyber-threats-encryption",
        question:
          "A finance firm backs up all files nightly to a network drive that remains **permanently connected and writable** from every staff PC. When **ransomware** hits one clerk's computer, why does this backup setup often fail to save the firm?",
        options: [
          "Because ransomware automatically uninstalls every BIOS chip on the continent before encrypting spreadsheets",
          "Because network drives are stored exclusively in volatile RAM and wipe themselves every morning",
          "Because backups cannot be restored unless the firm switches from HTTPS to plain unencrypted HTTP",
          "Because ransomware can traverse connected writable network drives and encrypt the backup copies as well — which is why recovery backups must be kept offline/disconnected",
        ],
        answerIndex: 3,
        hints: [
          "If a clerk's PC has live write access to the backup drive, what can ransomware running on that clerk's PC do to the backup folder?",
          "Why does CIE specifically emphasise **offline / disconnected backups** against ransomware?",
        ],
        explanation:
          "When a backup drive stays permanently connected and writable on the network, **ransomware** spreads across the mapped share and **encrypts the backups alongside live files**. Keeping regular **offline (disconnected) backups** isolates clean copies so the organisation can recover without paying ransom.",
      },
      {
        id: "software-security-ai-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cyber-threats-encryption",
        question:
          "Overnight at 03:00, while the office is completely empty and nobody clicks any links or opens any files, 250 networked PCs become infected and internal LAN bandwidth saturates to 100%. Which specific malware caused this outbreak?",
        options: [
          "A computer virus, because viruses never need human action or host files to spread",
          "A Trojan horse, because Trojans automatically self-replicate across cables without user installation",
          "A worm, because worms are standalone self-replicating malware that spread automatically across networks exploiting vulnerabilities and clogging bandwidth",
          "Adware, because pop-up advertisements physically multiply across unpowered Ethernet switches",
        ],
        answerIndex: 2,
        hints: [
          "Focus on three huge clues: **zero human action** (office empty at 03:00), **automatic spread across 250 networked PCs**, and **saturated LAN bandwidth**.",
          "Eliminate malware that needs a user to run a host file (virus) or install disguised software (Trojan).",
        ],
        explanation:
          "A **worm** is **standalone**, self-replicating malware that spreads **automatically across networks** by exploiting vulnerabilities with **no host file and no human action**, typically clogging network bandwidth. Calling this a **virus** (needs host file + human action) or **Trojan** (does not self-replicate) is a classic CIE examiner trap.",
      },
      {
        id: "software-security-ai-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cyber-threats-encryption",
        question:
          "Which pairing matches the **most targeted CIE defences** separately to **phishing** and **pharming**?",
        options: [
          "Phishing: check sender/URL spelling & avoid email links | Pharming: anti-malware, trusted DNS & check HTTPS padlock",
          "Phishing: install an ADC and DAC on the motherboard | Pharming: switch from a graphical GUI to prettyprinting",
          "Phishing: keep offline disconnected backups only | Pharming: lock user accounts after five keyboard clicks",
          "Phishing: replace a compiler with an assembler | Pharming: delete session cookies from non-volatile ROM",
        ],
        answerIndex: 0,
        hints: [
          "Match each defence to how the attack actually reaches the victim: Phishing = fake email + link click; Pharming = infected device/DNS + silent redirect.",
          "Which defence catches a silently redirected imposter server even when the user typed the exact right URL?",
        ],
        explanation:
          "Because **phishing** relies on fraudulent emails and clickable links, it is countered by **spam filters, inspecting sender addresses/URLs, and never clicking suspicious links**. Because **pharming** hijacks a device or DNS server silently, it is countered by **anti-malware, trusted DNS servers, and verifying the HTTPS padlock/digital certificate**.",
      },
      {
        id: "software-security-ai-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "automated-robotics-ai",
        question:
          "Trace this automotive **Expert System** Rule Base given current facts `BatteryVolts = 10.8`, `HeadlightsDim = TRUE`, and `EngineCranks = FALSE`:\n- **Rule 1**: `IF BatteryVolts < 11.5 AND HeadlightsDim = TRUE THEN LowCharge ← TRUE`\n- **Rule 2**: `IF LowCharge = TRUE AND EngineCranks = FALSE THEN Diagnosis ← \"REPLACE_BATTERY\"`\n- **Rule 3**: `IF LowCharge = FALSE AND EngineCranks = FALSE THEN Diagnosis ← \"STARTER_MOTOR\"`\n\nWhich final `Diagnosis` does the **Inference Engine** deduce?",
        options: [
          "`STARTER_MOTOR`, because `EngineCranks = FALSE` automatically triggers Rule 3 first",
          "`REPLACE_BATTERY`, because Rule 1 sets `LowCharge` to `TRUE` (`10.8 < 11.5` and `HeadlightsDim = TRUE`), which then triggers Rule 2",
          "No diagnosis, because `BatteryVolts` must be strictly greater than `11.5` for any rule to fire",
          "Both `REPLACE_BATTERY` and `STARTER_MOTOR`, because `LowCharge` holds `TRUE` and `FALSE` simultaneously",
        ],
        answerIndex: 1,
        hints: [
          "Evaluate Rule 1 first: is `10.8 < 11.5` TRUE, and is `HeadlightsDim = TRUE`? If both hold, what value does `LowCharge` get?",
          "Now substitute that deduced value of `LowCharge` alongside `EngineCranks = FALSE` into Rule 2 and Rule 3.",
        ],
        explanation:
          "The **Inference Engine** checks Rule 1: `10.8 < 11.5` is TRUE and `HeadlightsDim = TRUE`, so `LowCharge` becomes `TRUE`. Chaining into Rule 2 (`LowCharge = TRUE` AND `EngineCranks = FALSE`) deduces **`REPLACE_BATTERY`**. Rule 3 does not fire because `LowCharge = FALSE` is false — jumping straight to Rule 3 without tracing `LowCharge` is a common tracing error.",
      },
      {
        id: "software-security-ai-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "automated-robotics-ai",
        question:
          "Researchers speculate about a hypothetical future AI that **surpasses the finest human minds simultaneously across physics, surgery, poetry, law, and strategic reasoning**. Which CIE 0478 AI category does this describe?",
        options: [
          "Narrow AI",
          "General AI",
          "A static rule-based Expert System",
          "Strong AI",
        ],
        answerIndex: 3,
        hints: [
          "Notice the key verb: it does not merely *match* human intelligence across tasks — it *surpasses* human intelligence across cognitive domains.",
          "Recall the three CIE AI levels: Narrow AI, General AI, and Strong AI.",
        ],
        explanation:
          "CIE 0478 defines **Strong AI** as AI that **surpasses human intelligence across cognitive domains**. A tempting distractor is **General AI**, which *matches* human performance across a wide range of tasks rather than surpassing it, while **Narrow AI** excels in only one specific task.",
      },
      {
        id: "software-security-ai-m6-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        question:
          "Why do nuclear decommissioning plants and deep-sea pipeline operators invest heavily in programmable robotic arms despite their high purchase and specialist maintenance costs?",
        options: [
          "They keep human workers safely out of hazardous/lethal environments while operating continuously 24/7 with consistent precision",
          "They require zero electrical power and never need sensors or actuators to detect surroundings",
          "They automatically fix every unforeseen mechanical collapse without any human engineering oversight",
          "They cost less initially to buy and install than hiring a single human inspector for one week",
        ],
        answerIndex: 0,
        hints: [
          "Think of the unique environment mentioned: nuclear radiation and crushing deep-sea pressure.",
          "Pair the core safety advantage with 24/7 endurance, avoiding exaggerated false claims.",
        ],
        explanation:
          "Deploying robots in nuclear, deep-sea, or chemical plants **keeps humans safe out of hazardous environments** while operating **24/7 without fatigue**. Claiming robots have low initial cost or handle every unforeseen collapse easily contradicts the known CIE disadvantages of automation.",
      },
      {
        id: "software-security-ai-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "automated-robotics-ai",
        question:
          "A research hospital wants AI to detect subtle early-stage tumour shapes across **500,000 labelled MRI scans**, where doctors cannot easily express exact pixel thresholds as fixed `IF...THEN` statements. Which AI approach is most suitable, and why?",
        options: [
          "A static Expert System, because its Knowledge Base automatically rewrites pixel hardware without any training data",
          "An automated greenhouse actuator, because DAC valves directly classify hospital MRI images",
          "Machine Learning, because algorithms train on the large labelled dataset and automatically adapt internal models to recognise complex patterns without explicit rule programming",
          "An Assembler, because translating mnemonics 1-to-1 detects medical tumours faster than human radiologists",
        ],
        answerIndex: 2,
        hints: [
          "Look at the two giant clues: **500,000 labelled training scans** AND **patterns too complex for fixed `IF...THEN` rules**.",
          "Which AI branch learns complex patterns directly from large labelled or unlabelled datasets?",
        ],
        explanation:
          "**Machine Learning** excels here because it trains on **large labelled datasets** (500,000 MRI scans) and **automatically adapts its internal models** to spot complex visual patterns without doctors explicitly coding every `IF...THEN` rule. A classic trap is choosing a **static Expert System**, which depends on manually authored rules and struggles with raw pixel pattern recognition.",
      },
    ],
  },
];

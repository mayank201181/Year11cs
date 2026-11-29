import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "software-security-ai-p3",
    title: "Written Paper 3: Operating Systems, Translators & Web Protocols",
    questions: [
      {
        id: "software-security-ai-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "system-app-interrupts",
        marks: 3,
        question:
          "**Distinguish** between **system software** and **application software**, and **give** one valid generic CIE example of each (do not use brand names). [3]",
        modelAnswer:
          "System software controls and manages computer hardware while providing a platform for other programs to run. Application software enables the human user to complete specific everyday tasks. Valid generic examples are an operating system (or disk defragmenter / device driver) for system software and a word processor (or spreadsheet / web browser) for application software.",
        markScheme: [
          {
            point: "System software manages/controls computer hardware and provides a platform for applications to run.",
            keywords: ["hardware", "platform", "controls", "manages"],
          },
          {
            point: "Application software allows the user to perform specific everyday tasks.",
            keywords: ["everyday", "specific", "user", "tasks"],
          },
          {
            point: "One valid generic example of each (e.g. operating system / utility / driver AND word processor / spreadsheet / web browser, with no brand names).",
            keywords: ["word processor", "spreadsheet", "web browser", "operating system", "defragmenter", "device driver"],
          },
        ],
        hints: [
          "Contrast *hardware/platform control* against *end-user tasks*, and remember CIE forbids commercial brand names like Microsoft Word or Windows!",
        ],
        commonError:
          "Writing commercial product brand names (such as Microsoft Word, Excel, or Google Chrome) instead of generic categories, or classifying anti-virus utilities as application software.",
      },
      {
        id: "software-security-ai-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        marks: 4,
        question:
          "**Describe** the four-stage **boot sequence** from the moment a desktop computer is powered on until the Operating System takes control. [4]",
        modelAnswer:
          "1. Because volatile RAM is completely empty at startup, the processor executes non-volatile firmware (BIOS/UEFI bootstrap loader) stored permanently in ROM.\n2. The firmware performs a Power-On Self-Test (POST) to verify essential hardware is present and working.\n3. Firmware locates the Operating System kernel stored on secondary storage (SSD or HDD).\n4. The OS kernel is copied into primary RAM and control is handed over to it.",
        markScheme: [
          {
            point: "Volatile RAM is empty at startup, so the CPU executes firmware (BIOS/UEFI/bootloader) permanently stored in non-volatile ROM.",
            keywords: ["firmware", "bios", "uefi", "bootloader", "rom"],
          },
          {
            point: "Firmware runs a Power-On Self-Test (POST) checking hardware is present and operational.",
            keywords: ["post", "self-test", "operational", "checks hardware"],
          },
          {
            point: "Firmware locates the Operating System kernel on secondary storage (SSD/HDD).",
            keywords: ["secondary storage", "ssd", "hdd", "kernel", "locates"],
          },
          {
            point: "OS kernel is copied/loaded into RAM and execution control passes to the OS.",
            keywords: ["copied", "loaded into ram", "into primary ram", "handed over"],
          },
        ],
        hints: [
          "Start by explaining why the CPU cannot run anything from RAM first — where is the startup code stored?",
          "Include the hardware check acronym (`POST`), where the OS lives while powered off (`SSD/HDD`), and where it is copied to run (`RAM`).",
        ],
        commonError:
          "Claiming the full Operating System lives permanently inside ROM, or skipping the POST hardware check and secondary-storage-to-RAM copy step.",
      },
      {
        id: "software-security-ai-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "system-app-interrupts",
        marks: 4,
        question:
          "**Compare** a **Graphical User Interface (GUI)** and a **Command Line Interface (CLI)** by explaining **two advantages of a GUI** for everyday office staff and **two advantages of a CLI** for a server technician. [4]",
        modelAnswer:
          "For office staff: 1) A GUI uses WIMP (Windows, Icons, Menus, Pointers), making visual navigation intuitive. 2) Everyday users do not need to memorise strict text command syntax.\nFor a server technician: 3) A CLI consumes minimal RAM and CPU resources, so it runs faster. 4) A CLI grants direct, unrestricted and scriptable control over the entire system.",
        markScheme: [
          {
            point: "GUI uses WIMP (Windows, Icons, Menus, Pointers), making it intuitive/visual for everyday users.",
            keywords: ["wimp", "intuitive", "icons", "menus"],
          },
          {
            point: "GUI requires no memorising of exact text command syntax.",
            keywords: ["memorise", "memorising", "syntax"],
          },
          {
            point: "CLI consumes minimal RAM/CPU overhead and runs faster.",
            keywords: ["minimal ram", "less memory", "runs faster", "cpu resources"],
          },
          {
            point: "CLI provides direct, scriptable control over system settings.",
            keywords: ["scriptable", "direct", "unrestricted"],
          },
        ],
        hints: [
          "Expand the acronym `WIMP` for the GUI and note what users do *not* have to memorise.",
          "For the CLI, mention both its low hardware footprint (RAM/CPU speed) and its direct/scriptable administration power.",
        ],
        commonError:
          "Writing vague statements like 'GUI is better' or 'CLI is harder' without naming WIMP, memorising syntax, RAM/CPU usage, and direct scriptable control.",
      },
      {
        id: "software-security-ai-p3-q04",
        kind: "written",
        difficulty: "challenge",
        guideRef: "system-app-interrupts",
        marks: 4,
        question:
          "Apart from providing a Human–Computer Interface, **explain** how an Operating System carries out **memory management**, **multitasking**, **peripheral management**, and **file management**. [4]",
        modelAnswer:
          "Memory management allocates and deallocates RAM blocks, tracks addresses so programs cannot overwrite each other, and controls virtual memory paging. Multitasking gives tiny CPU time slices to multiple active processes according to priority so they appear simultaneous. Peripheral management communicates with I/O hardware via device drivers while managing buffers and print queues. File management creates, renames, moves, and deletes documents, maintains directory trees, and enforces access permissions.",
        markScheme: [
          {
            point: "Memory management allocates/tracks RAM blocks, prevents overwriting between processes, and handles virtual memory paging.",
            keywords: ["allocates", "overwrite", "virtual memory", "paging"],
          },
          {
            point: "Multitasking allocates CPU time slices by priority so several programs appear to run simultaneously.",
            keywords: ["time slices", "priority", "simultaneous"],
          },
          {
            point: "Peripheral management uses device drivers to talk to I/O hardware and manages buffers/print queues.",
            keywords: ["device drivers", "buffers", "print queues"],
          },
          {
            point: "File management creates/moves/deletes files, maintains directory trees, and enforces file access permissions.",
            keywords: ["directory trees", "permissions", "deletes", "renames"],
          },
        ],
        hints: [
          "Give one tight, technical CIE sentence per function rather than repeating the function title.",
          "Anchor each point with its signature phrase: `RAM blocks/paging`, `time slices`, `device drivers/buffers`, and `directory trees/permissions`.",
        ],
        commonError:
          "Restating the headings (e.g. 'memory management manages memory') without naming time slices, drivers/buffers, memory isolation, or directory permissions.",
      },
      {
        id: "software-security-ai-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        marks: 4,
        question:
          "An engineer writes control firmware for an industrial boiler microprocessor containing only `16 KiB` of ROM that must access valve hardware registers directly. **State** the most suitable language category, **name** the translator required, and **explain two technical reasons** for this choice. [4]",
        modelAnswer:
          "Low-level Assembly Language is most suitable, translated into binary machine code by an assembler. First, Assembly provides direct manipulation of CPU hardware and special valve registers. Second, its 1-to-1 mnemonic structure produces very compact code that fits easily inside 16 KiB ROM and executes rapidly.",
        markScheme: [
          {
            point: "Identifies low-level / Assembly Language as most suitable.",
            keywords: ["assembly", "low-level"],
          },
          {
            point: "Names an assembler to translate mnemonics into binary machine code.",
            keywords: ["assembler"],
          },
          {
            point: "Allows direct control/manipulation of CPU hardware and special registers.",
            keywords: ["direct", "manipulation", "special"],
          },
          {
            point: "Produces compact memory footprint (fits tiny ROM) and executes faster.",
            keywords: ["compact", "memory footprint", "rapidly", "faster"],
          },
        ],
        hints: [
          "Choose between High-Level Language and Low-Level Assembly Language, then match the exact translator (`assembler`).",
          "Link your two reasons directly to the scenario's two clues: `16 KiB` tiny memory and direct register access.",
        ],
        commonError:
          "Saying Assembly Language needs a 'compiler' instead of an 'assembler', or claiming Assembly is chosen because it is portable.",
      },
      {
        id: "software-security-ai-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "languages-translators-ide",
        marks: 4,
        question:
          "**Explain** how four distinct features of an **Integrated Development Environment (IDE)** help a student code and debug efficiently: **error diagnostics**, **auto-completion**, **prettyprinting**, and **runtime debugger tools**. [4]",
        modelAnswer:
          "Error diagnostics perform dynamic syntax checking that underlines syntax mistakes with line numbers before or during translation. Auto-completion suggests variable or subroutine identifiers while automatically closing brackets and quotes. Prettyprinting colour-codes keywords, strings, and comments alongside automatic indentation for readability. Runtime debugger tools provide breakpoints, single-stepping, and a variable watch window to trace logic bugs.",
        markScheme: [
          {
            point: "Error diagnostics: dynamic syntax checking underlining syntax errors with line numbers.",
            keywords: ["dynamic syntax", "underlines", "line numbers"],
          },
          {
            point: "Auto-completion: suggests variable/subroutine identifiers and auto-closes brackets or quotes.",
            keywords: ["suggests", "identifiers", "brackets", "quotes"],
          },
          {
            point: "Prettyprinting: colour-codes keywords/strings/comments and applies automatic indentation.",
            keywords: ["colour-codes", "color-codes", "indentation"],
          },
          {
            point: "Runtime debugger: supports breakpoints, single-stepping, and a variable watch window.",
            keywords: ["breakpoints", "single-stepping", "watch window"],
          },
        ],
        hints: [
          "Distinguish carefully between flagging errors (`underlines with line numbers`), predicting names (`suggests identifiers/brackets`), visual formatting (`colour-coding/indentation`), and live execution control.",
          "Name at least two concrete debugger tools (`breakpoints`, `single-stepping`, `watch window`).",
        ],
        commonError:
          "Claiming prettyprinting prints code onto paper using a laser printer, or confusing auto-completion with dynamic syntax checking.",
      },
      {
        id: "software-security-ai-p3-q07",
        kind: "written",
        difficulty: "challenge",
        guideRef: "languages-translators-ide",
        marks: 3,
        question:
          "A high-level script contains a `FOR` loop running `500,000` times followed by a syntax mistake on the very last line. **Explain** why the **compiled** program (once fixed) executes far quicker than the **interpreted** program, and **contrast** what each translator does when given the buggy file. [3]",
        modelAnswer:
          "Once fixed, compiled code runs far quicker because the compiler translates the loop body into native binary machine instructions once ahead of time, whereas an interpreter re-analyses and translates the loop body on every single iteration. On the buggy file, the compiler scans all lines, produces an error report, creates no executable, and runs 0 iterations. In contrast, the interpreter executes all 500,000 loop iterations line by line before halting immediately on the final line's error.",
        markScheme: [
          {
            point: "Compiler translates the loop once ahead of time into machine code, whereas an interpreter re-analyses/re-translates every iteration.",
            keywords: ["ahead of time", "once", "every single iteration", "re-analyses"],
          },
          {
            point: "On the buggy file, the compiler checks the whole file, outputs an error report, builds no executable, and executes 0 times.",
            keywords: ["error report", "no executable", "0 iterations", "scans all"],
          },
          {
            point: "On the buggy file, the interpreter runs all 500,000 loop cycles line by line and halts immediately when reaching the final line.",
            keywords: ["line by line", "halting", "halts", "500,000"],
          },
        ],
        hints: [
          "First compare *how many times* the loop instructions get translated: 1 time vs 500,000 times!",
          "Then trace the buggy version under both translators: does the compiler run the loop before checking the last line? What about the interpreter?",
        ],
        commonError:
          "Thinking a compiler executes the valid 500,000-cycle loop before reporting the syntax mistake on the last line — compilers execute zero lines if any syntax error exists.",
      },
      {
        id: "software-security-ai-p3-q08",
        kind: "written",
        difficulty: "warmup",
        guideRef: "internet-web-protocols",
        marks: 4,
        question:
          "**Distinguish** between **the Internet** and **the World Wide Web (WWW)**, and **identify** the three structural parts of the URL `https://learn.astronomy-hub.org/planets/mars.html`. [4]",
        modelAnswer:
          "The Internet is the global physical infrastructure of interconnected networks (routers, switches, fibre-optic cables, and servers) communicating via TCP/IP. The World Wide Web is the collection of web pages, documents, and multimedia resources stored on web servers and accessed over that infrastructure via HTTP/HTTPS. In the given address, the protocol is https, the domain name is learn.astronomy-hub.org, and the file path/filename is /planets/mars.html.",
        markScheme: [
          {
            point: "The Internet is the global physical infrastructure of interconnected networks (routers, cables, servers) using TCP/IP.",
            keywords: ["physical infrastructure", "interconnected", "routers", "cables"],
          },
          {
            point: "The WWW is the collection of web pages/documents/multimedia accessed over the Internet via HTTP/HTTPS.",
            keywords: ["collection of web pages", "web pages", "multimedia", "http/https"],
          },
          {
            point: "Identifies Protocol = `https` and Domain name = `learn.astronomy-hub.org`.",
            keywords: ["protocol is https", "protocol: https", "domain name is learn.astronomy-hub.org", "learn.astronomy-hub.org"],
          },
          {
            point: "Identifies File path / filename = `/planets/mars.html`.",
            keywords: ["/planets/mars.html", "file path"],
          },
        ],
        hints: [
          "Keep *physical network hardware* separate from *web pages accessed via HTTP/HTTPS*, then split the URL into `protocol`, `domain name`, and `file path/filename`.",
        ],
        commonError:
          "Treating the Internet and WWW as synonyms, or leaving `https://` attached inside the domain name.",
      },
      {
        id: "software-security-ai-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "internet-web-protocols",
        marks: 4,
        question:
          "**Compare** **session cookies** and **persistent cookies** by stating where each is stored, how long each lasts, and a typical use for each, and **explain** why cookies cannot act as computer viruses. [4]",
        modelAnswer:
          "Session cookies live in temporary primary memory (RAM) and are deleted automatically when the browser closes, typically holding items in an unlogged-in online shopping basket. Persistent cookies are saved on secondary storage (SSD/HDD) until their expiry date or manual deletion. Websites use persistent cookies to remember saved login usernames, language/currency preferences, or track browsing habits for targeted adverts. Cookies cannot act as viruses because they are tiny plain-text key-value data files, not executable programs.",
        markScheme: [
          {
            point: "Session cookies are stored in temporary RAM, automatically deleted when the browser closes (e.g. online shopping basket).",
            keywords: ["ram", "deleted automatically", "browser closes", "shopping basket"],
          },
          {
            point: "Persistent cookies are stored on secondary storage (SSD/HDD) until their expiry date or manual deletion.",
            keywords: ["secondary storage", "ssd", "hdd", "expiry"],
          },
          {
            point: "Persistent cookies remember saved usernames, language/currency preferences, or track browsing for targeted ads.",
            keywords: ["preferences", "usernames", "targeted", "language"],
          },
          {
            point: "Cookies are tiny plain-text key-value data packets, not executable code/programs, so they cannot run as viruses.",
            keywords: ["plain-text", "text data", "key-value", "not executable"],
          },
        ],
        hints: [
          "Contrast volatile primary memory (`RAM` + browser close) against secondary storage (`SSD/HDD` + expiry date/manual delete).",
          "For the virus misconception, state exactly what file format a cookie actually is.",
        ],
        commonError:
          "Claiming persistent cookies are stored in ROM, or claiming cookies are tiny spyware programs capable of infecting a hard drive with viruses.",
      },
      {
        id: "software-security-ai-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "internet-web-protocols",
        marks: 4,
        question:
          "**State** three distinct functions of a **web browser**, and **explain** why decoupling domain names from IP addresses through **DNS** helps an organisation relocating its website to a new cloud host. [4]",
        modelAnswer:
          "1. A web browser interprets and renders HTML (plus CSS and JavaScript) to display web pages visually on screen.\n2. It provides navigation controls such as back, forward, refresh, an address bar, and multiple tabs.\n3. It stores bookmarks/favourites and browsing history while storing and managing cookies.\n4. Because DNS maps human-readable domain names to numerical IP addresses centrally, moving to a new cloud server with a different IP only requires updating the DNS record — users' saved bookmarks and links continue working seamlessly.",
        markScheme: [
          {
            point: "Interprets and renders HTML (plus CSS/JavaScript) to display web pages visually.",
            keywords: ["renders html", "render html", "interprets"],
          },
          {
            point: "Provides navigation controls (back, forward, refresh, address bar, multiple tabs).",
            keywords: ["navigation", "address bar", "tabs", "refresh"],
          },
          {
            point: "Stores bookmarks/favourites, browsing history, and manages cookies.",
            keywords: ["bookmarks", "favourites", "history", "cookies"],
          },
          {
            point: "Updating one DNS record maps the unchanged domain name to the new IP address so existing bookmarks/URLs do not break.",
            keywords: ["updating", "update", "record", "seamlessly", "do not break"],
          },
        ],
        hints: [
          "List three concrete CIE browser functions (HTML rendering, navigation/tabs, bookmarks/history/cookies).",
          "For the DNS relocation point, explain what stays the same for users (`domain name/bookmarks`) and what single table entry changes (`DNS record → new IP`).",
        ],
        commonError:
          "Saying a web browser is a search engine or stores the entire World Wide Web locally on disk.",
      },
    ],
  },
  {
    id: "software-security-ai-p4",
    title: "Written Paper 4: Cyber Security, Encryption, Robotics & AI",
    questions: [
      {
        id: "software-security-ai-p4-q01",
        kind: "written",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        marks: 4,
        question:
          "**Distinguish** clearly between a **computer virus**, a **worm**, and a **Trojan horse**, and **identify** the malware type that floods a user's screen with unwanted pop-up adverts. [4]",
        modelAnswer:
          "A virus attaches malicious code to a legitimate host file or program and requires human action (such as opening the host) to execute and replicate. A worm is standalone self-replicating malware that spreads automatically across networks by exploiting vulnerabilities without needing a host file or human action, clogging bandwidth. A Trojan horse disguises itself as useful legitimate software to trick the user into installing it, does not self-replicate, and opens a secret backdoor or installs spyware. Flooding screens with unwanted pop-up advertisements is caused by adware.",
        markScheme: [
          {
            point: "Virus attaches to a legitimate host file/program and requires human action to execute and replicate.",
            keywords: ["host file", "attaches", "human action"],
          },
          {
            point: "Worm is standalone self-replicating malware spreading automatically across networks without a host file or human action.",
            keywords: ["standalone", "automatically", "vulnerabilities", "bandwidth"],
          },
          {
            point: "Trojan horse disguises itself as legitimate software, does not self-replicate, and opens a backdoor/installs spyware.",
            keywords: ["disguises", "does not self-replicate", "backdoor"],
          },
          {
            point: "Identifies adware as the malware generating unwanted pop-up advertisements.",
            keywords: ["adware"],
          },
        ],
        hints: [
          "Use the exact CIE differentiators: *host file + human click* vs *standalone network self-replicator* vs *legitimate disguise + no self-replication*.",
          "Remember the 6th CIE malware type that degrades performance with unwanted pop-up commercials.",
        ],
        commonError:
          "Blurring viruses and worms together, or falsely claiming a Trojan horse self-replicates across networks.",
      },
      {
        id: "software-security-ai-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        marks: 4,
        question:
          "A dental clinic worries about **keylogging spyware** on reception PCs and **ransomware** targeting its patient records server. **Explain** how each threat operates and **state one targeted CIE defence** for each. [4]",
        modelAnswer:
          "Keylogging spyware secretly monitors user activity and records physical keyboard keystrokes to steal passwords or payment details and send logs to an attacker. A classic targeted defence is using an on-screen virtual keyboard or drop-down character boxes (alongside anti-malware). Ransomware encrypts victim files into unreadable ciphertext and demands payment for the decryption key. The most reliable recovery preparation is keeping regular offline/disconnected backups so clean files can be restored without paying criminals.",
        markScheme: [
          {
            point: "Keylogger secretly records physical keystrokes to harvest passwords/card details and transmits logs to the attacker.",
            keywords: ["keystrokes", "records", "steal", "passwords"],
          },
          {
            point: "Targeted keylogger defence: on-screen virtual keyboard or drop-down character boxes (plus anti-malware).",
            keywords: ["virtual keyboard", "on-screen", "drop-down"],
          },
          {
            point: "Ransomware encrypts victim files and demands a ransom payment for the decryption key.",
            keywords: ["encrypts", "decryption key", "demands"],
          },
          {
            point: "Targeted ransomware recovery defence: regular offline/disconnected backups.",
            keywords: ["offline", "disconnected", "backups"],
          },
        ],
        hints: [
          "For keyloggers, explain *what* is captured (`keystrokes`) and name the classic banking interface defence (`on-screen virtual keyboard`).",
          "For ransomware, explain *what happens to files* (`encrypted for a payment`) and why recovery backups MUST be `offline / disconnected`.",
        ],
        commonError:
          "Writing 'keep online backups' against ransomware (connected backups get encrypted too!) or forgetting on-screen virtual keyboards against keyloggers.",
      },
      {
        id: "software-security-ai-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        marks: 4,
        question:
          "**Explain** how a **Distributed Denial of Service (DDoS)** attack blocks genuine customers from reaching an online retailer, and **describe two roles** a **proxy server** performs for that retailer. [4]",
        modelAnswer:
          "Malware infects thousands of users' computers to create a remotely controlled botnet of 'zombie' devices. The botnet floods the target web server with millions of simultaneous requests, exhausting its capacity so genuine shoppers are denied access. A proxy server sits in front of the web server to screen, filter, and absorb DDoS request floods before they overwhelm the origin server. During normal traffic, the proxy server also caches frequently requested web pages for faster loading and hides internal IP addresses.",
        markScheme: [
          {
            point: "Malware infects thousands of devices forming a botnet ('zombies').",
            keywords: ["botnet", "zombie", "zombies", "infects"],
          },
          {
            point: "Simultaneous flood of requests overwhelms the web server so legitimate users are denied access.",
            keywords: ["floods", "flood", "simultaneous", "denied access"],
          },
          {
            point: "Proxy server absorbs, screens, or filters DDoS traffic before it reaches the origin web server.",
            keywords: ["absorb", "absorbs", "filter", "filters", "screen", "screens"],
          },
          {
            point: "Proxy server caches frequently requested web pages for faster responses (or hides internal IP addresses / filters blocked sites).",
            keywords: ["caches", "cache", "faster", "hides internal"],
          },
        ],
        hints: [
          "Name the army of infected computers (`botnet` / `zombies`) and state the exact effect on genuine customers (`denied access`).",
          "Give two distinct proxy server roles: shielding against DDoS floods AND caching popular pages / hiding internal IPs.",
        ],
        commonError:
          "Forgetting to explain the botnet ('zombies') that makes the attack *Distributed*, or confusing a proxy server with a DNS server.",
      },
      {
        id: "software-security-ai-p4-q04",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cyber-threats-encryption",
        marks: 5,
        question:
          "**Compare** **symmetric** and **asymmetric encryption**, explaining the **key-exchange problem**, stating **exactly which keys** Maya and Omar use when Maya sends Omar a confidential asymmetric message, and explaining **why HTTPS combines both**. [5]",
        modelAnswer:
          "Symmetric encryption uses one shared secret key for both encryption and decryption, making it very fast for bulk data. However, it suffers from the key-exchange problem: transmitting that secret key over a network risks eavesdropper interception. Asymmetric encryption uses a mathematically linked Public Key (shared openly) and Private Key (kept secret, never transmitted). For confidentiality, Maya encrypts plaintext using Omar's Public Key, and only Omar's Private Key can decrypt the ciphertext. Modern HTTPS uses asymmetric encryption during the TLS handshake to exchange a fresh random symmetric session key safely, then switches to fast symmetric encryption for all bulk web page and video packets.",
        markScheme: [
          {
            point: "Symmetric uses one shared secret key to both encrypt and decrypt (fast for bulk data).",
            keywords: ["one shared", "same", "bulk data", "fast"],
          },
          {
            point: "Key-exchange problem: sending the shared secret key across a network risks interception.",
            keywords: ["interception", "transmitting", "eavesdropper", "intercepted"],
          },
          {
            point: "Asymmetric uses a mathematically linked Public Key (open) and Private Key (kept secret, never sent).",
            keywords: ["mathematically linked", "never transmitted", "kept secret"],
          },
          {
            point: "Maya encrypts with Omar's Public Key and only Omar's Private Key decrypts it.",
            keywords: ["omar's public key", "omar's private key"],
          },
          {
            point: "HTTPS uses asymmetric encryption in the TLS handshake to agree a symmetric session key safely, then fast symmetric encryption for bulk traffic.",
            keywords: ["tls handshake", "session key", "bulk"],
          },
        ],
        hints: [
          "Define single shared key + bulk speed + key-exchange risk for symmetric, then mathematically linked Public/Private pair for asymmetric.",
          "Always specify **whose** key is used: recipient's (`Omar's`) Public Key to lock, recipient's (`Omar's`) Private Key to unlock!",
          "Finish by pairing asymmetric (handshake key exchange) with symmetric (fast bulk session data) in HTTPS.",
        ],
        commonError:
          "Writing that Maya encrypts with Maya's Private Key (which destroys confidentiality because anyone with Maya's Public Key could read it!) or forgetting to name whose key is used.",
      },
      {
        id: "software-security-ai-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        marks: 4,
        question:
          "An online retailer is targeted by both **brute-force attacks** on customer logins and **social engineering** aimed at customer-support staff. **Explain** how each attack works and **give one targeted defence** against each. [4]",
        modelAnswer:
          "A brute-force attack deploys automated trial-and-error software to systematically guess millions of password combinations rapidly. It is countered by enforcing account lockout after repeated failed logins, strong complex passwords, 2FA, or biometrics. Social engineering manipulates human psychology — such as urgency, fear, authority, or curiosity (e.g. pretexting phone calls or dropped USB baiting) — to trick staff into disclosing secrets. It is defended through staff cyber-awareness training, strict identity verification protocols, and two-factor authentication.",
        markScheme: [
          {
            point: "Brute-force uses automated trial-and-error software systematically guessing huge numbers of password combinations.",
            keywords: ["trial-and-error", "automated", "guessing", "combinations"],
          },
          {
            point: "Brute-force defence: account lockout after failed attempts, complex passwords, 2FA, or biometrics.",
            keywords: ["lockout", "complex passwords", "biometrics", "2fa"],
          },
          {
            point: "Social engineering exploits human psychology (urgency, fear, authority, curiosity) to trick people into revealing secrets.",
            keywords: ["psychology", "urgency", "authority", "curiosity", "fear"],
          },
          {
            point: "Social engineering defence: staff cyber-awareness training, strict verification protocols, or two-factor authentication.",
            keywords: ["training", "awareness", "verification protocols"],
          },
        ],
        hints: [
          "For brute-force, emphasise *automated trial-and-error password guessing* and name `account lockout`.",
          "For social engineering, name the human psychological triggers (`urgency`, `fear`, `authority`, `curiosity`) and human-focused defences (`staff training`, `verification protocols`).",
        ],
        commonError:
          "Claiming encryption in transit stops brute-force login guessing or that a firewall alone prevents employees falling for social-engineering phone calls.",
      },
      {
        id: "software-security-ai-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "cyber-threats-encryption",
        marks: 3,
        question:
          "**Explain** how **Two-Factor Authentication (2FA)**, **access levels**, and **automatic software updates** each strengthen a school network against unauthorised access (**hacking**). [3]",
        modelAnswer:
          "Two-Factor Authentication combines two independent factor categories (such as a known password plus a phone one-time code or biometric fingerprint), so stealing a password alone cannot grant entry. Access levels restrict each account role (student, teacher, network admin) strictly to the files and actions needed for that job, limiting damage from accidental deletion or a compromised login. Automatic software updates promptly patch discovered OS and application vulnerabilities before hackers or worms can exploit them.",
        markScheme: [
          {
            point: "2FA combines two independent factor categories (know + have/are), so a stolen password alone fails to log in.",
            keywords: ["independent", "one-time", "biometric", "stolen password"],
          },
          {
            point: "Access levels restrict accounts by role to only required data/actions, limiting damage from mistakes or hacked accounts.",
            keywords: ["role", "restrict", "limiting damage", "compromised"],
          },
          {
            point: "Automatic updates promptly patch security vulnerabilities before attackers or worms exploit them.",
            keywords: ["patch", "vulnerabilities", "exploit"],
          },
        ],
        hints: [
          "Make sure your 2FA point explains *two distinct factor categories* (not just two passwords!).",
          "Link access levels to *job-role permissions limiting damage*, and updates to *patching vulnerabilities*.",
        ],
        commonError:
          "Describing 2FA as typing the same password twice (that is double-entry verification, not 2FA!).",
      },
      {
        id: "software-security-ai-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        marks: 4,
        question:
          "An automated orchard watering system maintains ideal soil moisture 24/7 without human intervention. **Describe** the step-by-step **feedback loop** connecting its **sensors**, **ADC**, **microprocessor**, and **actuators**. [4]",
        modelAnswer:
          "1. Soil-moisture sensors continuously measure physical wetness and output analogue voltage signals.\n2. An Analogue-to-Digital Converter (ADC) converts those analogue readings into binary digital data.\n3. The microprocessor compares the digital moisture values against stored preset target thresholds.\n4. When soil is too dry, control signals (via a DAC if needed) drive solenoid water-valve actuators to irrigate the orchard, and the sensors continually re-measure moisture in an ongoing cycle.",
        markScheme: [
          {
            point: "Sensors continuously measure soil moisture and produce analogue signals.",
            keywords: ["continuously", "analogue", "wetness", "measure"],
          },
          {
            point: "ADC converts analogue sensor signals into digital binary data.",
            keywords: ["converts", "digital", "binary"],
          },
          {
            point: "Microprocessor compares digital readings against stored preset values/thresholds.",
            keywords: ["compares", "preset", "thresholds"],
          },
          {
            point: "Control signals (via DAC if needed) drive actuators (valves/pumps) to irrigate, and sensors re-measure continuously in a cycle.",
            keywords: ["valves", "valve", "re-measure", "dac", "solenoid"],
          },
        ],
        hints: [
          "Trace the exact signal chain in order: Physical soil → Analogue sensor → Digital via `ADC` → Comparison against `stored preset values` → Output to `valves/actuators`.",
          "Explicitly close the loop by noting that sensors re-measure the changed soil moisture continuously!",
        ],
        commonError:
          "Reversing ADC and DAC, or forgetting that the microprocessor compares digital input against *stored preset values*.",
      },
      {
        id: "software-security-ai-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "automated-robotics-ai",
        marks: 4,
        question:
          "**Contrast** **independent (autonomous) robots** and **dependent robots** with **one example** of each, and **explain** why a server-hosted customer chatbot is **not** classified as a physical robot on CIE 0478. [4]",
        modelAnswer:
          "Independent (autonomous) robots operate completely without direct human control by adapting via onboard sensors and AI, such as an autonomous Mars rover or warehouse rover. Dependent robots have a human directly interfacing with or guiding them, such as a surgeon-guided robotic surgical arm or a factory collaborative robot (cobot). To qualify as a robot on CIE 0478, a machine must possess a mechanical structure/framework, electrical components, and programmability. A pure software chatbot lacks any physical mechanical structure or actuators, so it is not a physical robot.",
        markScheme: [
          {
            point: "Independent/autonomous robots operate without direct human control via sensors/AI (e.g. Mars rover / warehouse rover).",
            keywords: ["without direct human", "mars rover", "warehouse rover"],
          },
          {
            point: "Dependent robots have a human directly interfacing with or guiding them (e.g. surgical arm / cobot).",
            keywords: ["guiding", "surgical", "cobot", "interfacing"],
          },
          {
            point: "States all three mandatory CIE robot traits: mechanical structure/framework, electrical components, and programmable.",
            keywords: ["mechanical", "electrical", "programmable"],
          },
          {
            point: "Explains that a pure software chatbot lacks a physical mechanical body/framework and actuators.",
            keywords: ["lacks", "no physical", "actuators", "pure software"],
          },
        ],
        hints: [
          "Pair `independent = no direct human control` (Mars rover) with `dependent = human directly guiding` (surgical arm / cobot).",
          "Name all 3 mandatory robot criteria, then pinpoint the exact one a software chatbot fails (`mechanical structure / actuators`).",
        ],
        commonError:
          "Calling a software chatbot or email spam filter a robot, or forgetting to include concrete examples for independent and dependent robots.",
      },
      {
        id: "software-security-ai-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "automated-robotics-ai",
        marks: 5,
        question:
          "An agricultural institute deploys an AI **Expert System** to diagnose tropical crop diseases. **Explain** the exact function of all **four core components**, and **explain** how the institute can repurpose the same software to troubleshoot irrigation pumps later. [5]",
        modelAnswer:
          "1. The User Interface communicates with the farmer by posing Yes/No or multiple-choice prompts and displaying final diagnoses and explanations.\n2. The Knowledge Base is a database storing specialist domain facts collected from agricultural experts.\n3. The Rule Base holds conditional IF...THEN logical inference statements.\n4. The Inference Engine acts as the reasoning brain, applying rules from the Rule Base to Knowledge Base facts and user responses to deduce conclusions.\n5. Because the generic Inference Engine is separate from domain data, engineers can leave the engine unchanged and simply swap in a new pump Knowledge Base and Rule Base.",
        markScheme: [
          {
            point: "User Interface poses interactive Yes/No or multiple-choice prompts and displays diagnoses/explanations.",
            keywords: ["user interface", "prompts", "displays", "yes/no"],
          },
          {
            point: "Knowledge Base stores specialist domain facts gathered from human experts.",
            keywords: ["knowledge base", "facts", "specialist"],
          },
          {
            point: "Rule Base stores conditional IF...THEN logical inference rules.",
            keywords: ["rule base", "if...then", "if-then", "conditional"],
          },
          {
            point: "Inference Engine is the reasoning brain applying rules to facts and user inputs to deduce conclusions.",
            keywords: ["inference engine", "reasoning", "deduce"],
          },
          {
            point: "Generic Inference Engine stays unchanged while swapping only the Knowledge Base and Rule Base for the new domain.",
            keywords: ["swap", "unchanged", "separate", "generic"],
          },
        ],
        hints: [
          "Cover all four CIE components individually without blurring Knowledge Base (`facts`) and Rule Base (`IF...THEN rules`).",
          "For the repurposing mark, explain *which component stays identical* and *which two components get replaced*.",
        ],
        commonError:
          "Swapping the definitions of Knowledge Base (facts) and Rule Base (IF...THEN rules), or claiming the Inference Engine must be rewritten from scratch for every new subject.",
      },
      {
        id: "software-security-ai-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "automated-robotics-ai",
        marks: 4,
        question:
          "**Distinguish** between **Narrow AI**, **General AI**, and **Strong AI**, and **explain** with **two CIE examples** how **Machine Learning** improves over time compared with explicitly programmed software. [4]",
        modelAnswer:
          "Narrow AI outperforms humans in a single specific task such as chess or facial recognition. General AI matches human capability across a broad range of intellectual tasks, whereas Strong AI surpasses human intelligence across cognitive domains. Machine Learning algorithms train on large labelled or unlabelled datasets and automatically adapt their own internal models from experience without explicit reprogramming. Classic CIE examples include email spam filters learning new scam patterns and bank fraud detection (or search engine ranking / shopping and streaming recommendation engines).",
        markScheme: [
          {
            point: "Narrow AI outperforms humans in one specific task (e.g. chess, facial recognition).",
            keywords: ["single specific", "one specific", "chess", "facial recognition"],
          },
          {
            point: "General AI matches human performance across wide intellectual tasks, whereas Strong AI surpasses human intelligence across cognitive domains.",
            keywords: ["matches", "surpasses", "cognitive domains"],
          },
          {
            point: "Machine Learning trains on large datasets and automatically adapts its own models/processes from experience without explicit reprogramming.",
            keywords: ["datasets", "adapts", "experience", "reprogramming"],
          },
          {
            point: "Gives two valid CIE ML examples (email spam filters, bank fraud detection, search engine ranking, shopping/streaming recommendations).",
            keywords: ["spam", "fraud", "recommendation", "search engine"],
          },
        ],
        hints: [
          "Contrast all three AI tiers precisely: *one task* (`Narrow`), *matches humans broadly* (`General`), *surpasses humans broadly* (`Strong`).",
          "Include the golden CIE ML definition (`trains on large datasets`, `automatically adapts from experience without explicit reprogramming`) plus two concrete textbook examples.",
        ],
        commonError:
          "Confusing General AI (matches humans) with Strong AI (surpasses humans), or omitting that Machine Learning adapts automatically from training data without explicit reprogramming.",
      },
    ],
  },
];

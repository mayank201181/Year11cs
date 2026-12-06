# Storyboard — Stack Overflowed · Ep 4: The Thrashing Laptop
**Topic:** CPU Architecture, Hardware & Storage (CIE IGCSE Computer Science 0478, Chapter 3 · Paper 1)
**Cast:** Priya (`priya`), Mr Teo (`mr_teo`), Bit (`bit`), Gate (`gate`), Trace (`trace`), Narrator (`narr`).
**Kit:** `lib.js`, `kit.js`, `sitcom.js`, `cs11.js` (`cs11Director`, `cs11Room`, `cs11StageBg`, `cs11Title`, `cs11Cast`, `cs11Card`, `cs11Steps`, `cs11Compare`, `cs11Stamp`, `cs11QuizScene`), plus five bespoke animated CS hardware SVG showpieces built cleanly inside each scene file.

---

## 00 `cold`: The Thrashing Laptop (No chapter card)
**Layout & art:** `cs11Room` (Room C3, CIE 0478 CS) + animated **Frozen Laptop & 8 GiB RAM Overflow Meter** (`OS 3 GiB + Editor 4 GiB + Browser 3 GiB = 10 GiB / 8 GiB` + wool-glove capacitive-touch warning) + confessional cuts (`d.shot({ conf: ... })`) + `cs11Title('Episode 4: The Thrashing Laptop')` with all five cast members lined up underneath.
- `open`: Wide push-in on Room C3; location pill `Room C3 · Singapore · CIE 0478 Paper 1 · Chapter 3`.
- `priya1`: Priya (`annoyed`) beside an animated laptop prop whose RAM meter slams past `8 GiB` to `10 GiB` while a wool-glove icon bounces harmlessly off its capacitive touchscreen!
- `teo1`: Mr Teo (`deadpan`) next to Priya (`shock`) + red `cs11Stamp('DISK THRASHING!')` with camera shake (`d.shake`) + her mock-paper red-pen slips (`PC counts instructions?`, `Smartphone = embedded?`, `RAM saves photos?`, `Water sensor?`).
- `priya2`: Priya confessional (`shock`, sweating) holding the Chapter 3 Hardware roadmap card.
- `bit1`: Bit confessional (`happy`) with lower third + glowing bus/flash/IP badge.
- `gate1`: Gate confessional (`smug`) with lower third + CU, ALU, embedded controller & actuator badge.
- `trace1`: Trace confessional (`happy`) with lower third + FDE register-trace & CIE wording badge.
- `title`: Full `cs11Title` **STACK OVERFLOWED — Episode 4: The Thrashing Laptop** with all 5 cast members along the bottom.

---

## 01 `cpu`: Von Neumann CPU & the FDE cycle
**Layout & art:** `cs11Room` + `cs11StageBg` spotlight for **SHOWPIECE #1: Von Neumann CPU Blueprint** — animated CPU die (`CU`, `ALU + ACC`, `PC`, `MAR`, `MDR`, `CIR`) wired to `RAM` across three glowing buses (**Address Bus** red 1-way `→`, **Data Bus** cyan 2-way `↔`, **Control Bus** violet 2-way `↔`) with live moving signal pulses and live register value readouts!
- `stored`: Mr Teo on `cs11Room` comparing 1940s plugboard ENIAC vs 1945 John von Neumann's **stored-program concept** (`Instructions + Data share ONE RAM`).
- `regs`: **SHOWPIECE #1 (Component Spotlight)** on `cs11StageBg` with Trace: defines **register** and highlights `CU`, `ALU`, `PC` (next address), `MAR` (current address), `MDR` (data/instruction), `CIR` (current instruction), and `ACC` (intermediate ALU result).
- `buses`: **SHOWPIECE #1 (Bus Direction Pulses)** with Bit: defines **bus**, flashes **A-One, D-Two, C-Two** (`Address →` 1-way, `Data ↔` 2-way, `Control ↔` 2-way), and overlays the `12`-bit → `16`-bit Address Bus calculation (`2¹⁶ = 65,536 bytes = 64 KiB`).
- `fde1`: **SHOWPIECE #1 (Animated Fetch Pulse)** with Trace: pulses glow live from `PC → MAR → Address Bus (+ CU Read on Control Bus) → RAM → Data Bus → MDR → CIR` and `PC ← PC + 1`, with banner **Please Make My Coffee Immediately**.
- `fde2`: **SHOWPIECE #1 (Decode & Execute Pulse)** with Gate: `CU` splits `CIR` into **opcode** + **operand** using the **instruction set** (`x86` / `ARM`), fetches operand via `MAR`/`MDR`, runs `ALU`, stores result in `ACC`.
- `traceex`: **SHOWPIECE #1 (Live Worked Trace)** with Priya: traces `PC=200, ACC=15`, `200: ADD 205`, `205: 9` step-by-step live in the CPU blueprint to final registers `PC=201`, `CIR=ADD 205`, `MAR=205`, `MDR=9`, `ACC=24`!

---

## 02 `perf`: Performance, embedded & I/O sensors
**Layout & art:** `cs11Room` + `cs11StageBg` spotlight for **SHOWPIECE #2A: CPU Performance Dashboard** (animated GHz clock waveform + overclocking red heat alert, multi-core channel bottleneck visual, L1/L2/L3 SRAM cache hit meter) AND **SHOWPIECE #2B: Closed-Loop 6-Step Sensor Feedback Circuit** (`Sensor → ADC → Microprocessor vs Preset → Actuator → Environment → Feedback`).
- `clock`: **SHOWPIECE #2A (Clock & Overclocking)** on `cs11StageBg` with Bit: animated `1 GHz = 1 billion` pulses/s (`3.5 GHz = 3.5 billion`) accelerating into red **OVERCLOCKING** warning (unsynchronised crashes + overheating).
- `cores`: **SHOWPIECE #2A (Cores & SRAM Cache)** with Gate: multi-core communication channel overhead + sequential code limit, plus on-die `L1 / L2 / L3` **SRAM cache** raising cache hits and cutting slow DRAM bus trips.
- `embed`: Mr Teo on `cs11Room` with `cs11Compare`: true **Embedded Systems** (car ABS brakes — 50+ microcontrollers per car — washing machine, microwave, smart thermostat: one specific task, low power, hard to upgrade, IoT risk) vs general-purpose laptops/smartphones (`cs11Stamp('NOT EMBEDDED!')`).
- `touch`: Priya with **Input & Touchscreen Triad** panel: Barcode (dark absorbs, white reflects) vs QR (`3` corner squares, thousands of chars, error correction), 2D (+ OCR) vs 3D CAD, plus **Capacitive** (electrostatic field, no thick wool gloves!), **Resistive** (two pressed layers, works with gloves, no multi-touch), and **Infrared** (X–Y LED beam grid).
- `outdev`: Gate with **Output Hardware Matrix**: **Inkjet** (thermal bubble / piezoelectric droplets, low-volume photos) vs **Laser** (photosensitive drum, powdered toner, heated fuser, fast high-volume pages) vs **3D printer** (`0.1 mm` additive layers); **DLP** (DMD micro-mirrors + spinning RGB wheel) vs **LCD** projector (dichroic mirrors + 3 LCD panels + prism); LCD backlight vs self-emissive OLED; speakers + **DAC**.
- `monctrl`: Trace confessional with `cs11Compare`: **Monitoring** (ICU heart-rate monitor `< 50 bpm`, humidity weather logger — no environment change) vs **Control** (greenhouse `24 °C`, crop irrigation `< 30%` **moisture** sensor — never "water" or "heat" sensor!).
- `loop6`: **SHOWPIECE #2B (Animated 6-Step Closed Feedback Loop)** on `cs11StageBg` with Mr Teo: glowing pulse travels step-by-step around `1. Named Sensor (Analogue) → 2. ADC (Digital) → 3. Microprocessor vs Stored Preset → 4. DAC/Signal → Actuator → 5. Physical Environment → 6. Continuous Feedback`!

---

## 03 `storage`: Primary RAM/ROM & secondary storage
**Layout & art:** `cs11Room` + `cs11StageBg` spotlight for **SHOWPIECE #3: Secondary Storage Physics Trio** — three live animated cross-sections side-by-side: **Magnetic HDD** (spinning platter, concentric tracks & sectors, moving electromagnet arm), **Optical Disc** (single spiral track of pits & lands, laser beam shifting `780 nm` red → `405 nm` blue-violet), and **Solid-State SSD** (Control Gate + Floating Gate trapping glowing `e−` electrons, ZERO moving parts!).
- `primary`: Mr Teo on `cs11Room` defining **Primary Memory** (only storage directly addressable by CPU) and **volatile** vs **non-volatile**.
- `ramrom`: Priya with `cs11Compare` contrasting **RAM** (volatile, read/write, `8–64 GiB`, currently running OS, programs & data in use — NOT saved files!) vs **ROM** (non-volatile, read-only, `4–32 MiB`, bootstrap loader / BIOS / POST firmware).
- `dramsram`: Gate with `cs11Compare` contrasting **DRAM** (`1` capacitor + `1` transistor, leaks charge → constant refresh, cheap/dense → main RAM) vs **SRAM** (`4–6` transistor flip-flops, no refresh, ultra-fast/pricier → CPU cache).
- `hdd`: **SHOWPIECE #3 (Magnetic HDD highlight)** on `cs11StageBg` with Bit: spinning platter with concentric tracks & wedge sectors, electromagnet R/W head (`N–S` vs `S–N`), huge cheap `4–20 TiB` capacity vs fragile moving parts, seek latency, noise, fragmentation.
- `optical`: **SHOWPIECE #3 (Optical highlight)** with Trace: single spiral track outward from hub, pits scatter vs lands reflect; laser wavelength ladder comparing CD (`700 MiB`, `780 nm`), DVD (`4.7 GiB` / `8.5 GiB`, `650 nm`), and Blu-ray (`25 GiB` / `50 GiB`, `405 nm` shorter blue-violet wavelength → smaller tighter pits & lands!).
- `ssd`: **SHOWPIECE #3 (Solid-State highlight)** with Bit: NAND/NOR flash cell animating `e−` electrons tunnelling into the insulated **Floating Gate** beneath the **Control Gate** — **ZERO moving parts**, shockproof, near-zero latency vs cost/GiB and finite write/erase cycles.
- `iec`: Priya worked IEC calculation card: `128 × 32 MiB = 4,096 MiB ÷ 1,024 = 4 GiB` → why a `16 GiB` solid-state USB drive beats a `4.7 GiB` optical DVD on a field trip!

---

## 04 `virtcloud`: Virtual memory & cloud storage
**Layout & art:** `cs11Room` + `cs11StageBg` spotlight for **SHOWPIECE #4: Virtual Memory Paging Bridge & Thrashing Gauge** (showing `8 GiB` Physical RAM box filling with `3 GiB` OS + `4 GiB` Editor + `3 GiB` Browser, fixed-size pages animated sliding across a two-way bridge to/from HDD/SSD swap space, plus a live Thrashing Meter spiking red!) + **Cloud Data-Centre Architecture** panel.
- `vm1`: **SHOWPIECE #4 (RAM Full → Swap Out)** on `cs11StageBg` with Priya: `3 + 4 + 3 = 10 GiB` overflows `8 GiB` physical RAM; OS slices inactive data into fixed-size **pages** and moves them into **virtual memory** (swap space / pagefile) on HDD/SSD so apps don't crash!
- `vm2`: **SHOWPIECE #4 (Bidirectional Swap Back)** with Trace: highlights arrows BOTH ways — inactive pages swap out AND needed pages swap **back into RAM** before the CPU can use them, with stamp `CPU ONLY READS RAM!`.
- `thrash`: **SHOWPIECE #4 (Disk Thrashing Spike)** with Mr Teo: pages ping-pong furiously, Thrashing Meter hits red zone, CPU execution stalls, HDD heads wear / SSD cycles burn — fix: **install more physical RAM** (or swap on SSD).
- `cloud1`: Gate busts the "files floating in the sky" myth with a glowing **Remote Data-Centre Rack** visual: vast arrays of physical HDDs/SSDs mirrored across sites for **data redundancy**, managed by a third party over the Internet.
- `cloud2`: Bit displays `cs11Steps` comparing **Public Cloud** (shared provider: Google Drive, iCloud, Dropbox), **Private Cloud** (dedicated behind one company's firewall), and **Hybrid Cloud** (sensitive private + scalable public).
- `cloudpros`: Priya displays `cs11Compare` weighing **Cloud Pros** (anywhere access, collaboration, no upfront servers, scalable, off-site backups) vs **Cloud Cons** (Internet/bandwidth required, recurring subscriptions, third-party security/privacy/closure risk).

---

## 05 `network`: NIC, MAC, IPv4, IPv6 & Routers
**Layout & art:** `cs11Room` + `cs11StageBg` spotlight for **SHOWPIECE #5: MAC-vs-IP Router Packet Handoff Visualizer** — top 48-bit MAC dissection bar (`00:1C:B3` Manufacturer OUI | `4F:2A:09` Device Serial); bottom animated network map where a packet hops from Home LAN (`192.168.1.14`) into a **Router** inspecting the **Destination IP** in its **Routing Table**, then forwards onto the WAN/Internet (`203.0.113.80` / IPv6 `2001:0db8:...:7334`).
- `nicmac`: **SHOWPIECE #5 (Top MAC Dissector)** on `cs11StageBg` with Bit: defines **NIC / WNIC** and dissects `48-bit` (`6` hex pairs / `12` hex digits) physical static **MAC address** `00:1C:B3:4F:2A:09` (`24-bit` Manufacturer ID OUI + `24-bit` unique device serial; `UAA` vs rare software `LAA`).
- `ipdef`: Mr Teo defines **IP address** (logical network location assigned by network/ISP via **DHCP**) using the guide's **Post-Office Analogy** card: IP = street address (changes when you move), MAC = passport/name (permanent hardware ID).
- `ipv4v6`: Trace displays `cs11Compare`: **IPv4** (`32-bit`, `2³² ≈ 4.3 billion`, `4` denary octets `0–255` with dots, e.g. `192.168.1.254`) vs **IPv6** (`128-bit`, `2¹²⁸ ≈ 3.4 × 10³⁸`, `8` groups of `4` hex digits `0000–FFFF` with colons — solves IPv4 exhaustion!).
- `statdyn`: Gate displays `cs11Compare`: **Static IP** (fixed — web/DNS/FTP servers, CCTV/printers; easier to target with DDoS) vs **Dynamic IP** (leased by **DHCP**, better privacy, reuses scarce IPv4 pools).
- `router`: **SHOWPIECE #5 (Bottom Router Packet Animation)** on `cs11StageBg` with Bit: animated packet travels from Home LAN (`192.168.1.14`) → **Router** (reads Destination IP in packet header, looks up fastest hop in **Routing Table**, handles local DHCP/NAT) → WAN/Internet server (`203.0.113.80` / IPv6)!
- `validate`: Priya runs the guide's **Address Classifier** (`cs11Steps` + `IPv4 = 32 · MAC = 48 · IPv6 = 128`): `(a) 192.168.300.12` = **INVALID** (`300 > 255`!), `(b) A4:83:E7:19:0B:5C` = **valid 48-bit MAC**, `(c) 2001:0db8:0000:0042:0000:8a2e:0370:7334` = **valid 128-bit IPv6**!

---

## 06 `recap`: Save yourself some marks
**Layout & art:** `cs11Room` for banner + 3 memory-hook cards stacked cleanly (`hooks`), then 6 rapid confessional trap cards (`t1`..`t6`) across the cast.
- `intro`: Mr Teo intro banner (`Three memory hooks + six CIE 0478 Chapter 3 traps`).
- `hooks`: Priya pops all 3 guide mnemonics: **Please Make My Coffee Immediately** (`PC → MAR → MDR → CIR + PC+1`), **A-One, D-Two, C-Two**, and **IPv4 = 32 · MAC = 48 · IPv6 = 128**.
- `t1`..`t6`: Six confessional `✗ / ✓` trap cards covering PC vs CIR & bidirectional Control Bus, embedded vs smartphones & core scaling, exact CIE sensor names & 6-step ADC/preset/actuator loop, RAM vs ROM wording, concentric HDD vs spiral Optical & zero-moving-parts SSD floating/control gates, and virtual memory swap-back + remote physical cloud servers + MAC/IP/Router roles.

---

## 07 `quiz`: Quick-fire quiz
**Layout & art:** `cs11QuizScene` with 5 rapid CIE 0478 questions (`pause: 4.0` countdown ring) + `outro` card (auto-hidden before `sting1`) + custom stinger prop showing Priya removing her wool ski gloves to unlock her capacitive touchscreen, closing 20 browser tabs (`−3 GiB RAM`), and stopping the red **OVERCLOCK CPU** button!
- `intro` → `q1`/`a1` (PC + Address Bus) → `q2`/`a2` (Greenhouse Control + ADC) → `q3`/`a3` (DRAM vs SRAM + SSD control/floating gates) → `q4`/`a4` (Virtual memory inactive pages + disk thrashing) → `q5`/`a5` (`192.168.300.12` invalid + 32/48/128 bits) → `outro` → `sting1`/`sting2` callback!

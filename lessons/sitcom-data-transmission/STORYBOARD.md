# Episode 3 Storyboard — The COMINGPUT Incident (`sitcom-data-transmission`)

**Series:** *Stack Overflowed* (Claude-inspired Sitcom · Year 11 IGCSE Computer Science · CIE 0478 Sections 2.1 & 2.2)
**Cast:** Priya (`priya`), Mr Teo (`mr_teo`), Bit (`bit`), Gate (`gate`), Trace (`trace`), Narrator (`narr`)
**Sets & Kit:** `cs11Director`, `cs11Room`, `cs11StageBg`, `cs11Title`, `cs11Cast`, `cs11Card`, `cs11Compare`, `cs11Stamp`, `cs11QuizScene`

---

## 00 `cold`: The COMINGPUT Incident (`card: False`)
Room C3 cold open leading into confessional cast introductions and title card.
- `open`: Room C3 wide push-in; location pill (`Room C3 · Singapore · CIE 0478 Paper 1`).
- `priya1`: Priya panicked at left; bespoke **Lab Monitor** showing `COMPUTING` split into packets `#1 COM`, `#3 ING`, `#2 PUT` arriving scrambled as **`COMINGPUT`**!
- `teo1`: Mr Teo deadpan opposite shocked Priya; stamp **`DATA SKEW & SCRAMBLED!`** slams in, followed by Mock Feedback card (`CRC in Header? FALSE`, `USB is Parallel? FALSE`, `Single Parity catches 2-bit flips? FALSE`).
- `priya2`: Priya confessional with sweat drops; Episode Roadmap card (`Packets · Serial/Parallel · USB · Parity & Checksum · ISBN-13 & ARQ`).
- `bit1`: Bit confessional; Bit intro card (packet payloads, serial bit trains, and parity flips).
- `gate1`: Gate confessional; Gate intro card (routers, USB voltage handshakes, and duplex channels).
- `trace1`: Trace confessional; Trace intro card (2D parity crosshairs, ISBN-13 modulo maths, and ARQ timeouts).
- `title`: Full-stage **STACK OVERFLOWED** title card (`Episode 3: The COMINGPUT Incident`) with all five cast members lined up across the bottom.

## 01 `packets`: Data packets & packet switching
Stage + Room C3 split; **Showpieces:** Animated **Packet Anatomy Bar** (`Header | Payload | Trailer`) AND Animated **Multi-Route Router Mesh** (`Sender → R1/R2 & R3/R4 → Receiver`) reassembling `COM`, `ING`, `PUT` into `COMPUTING`.
- `split`: Room C3 with Mr Teo; overview card explaining why large files split into ~64 KiB data packets instead of tying up one wire.
- `header`: Stage with Bit; **Packet Anatomy Bar** lights up **HEADER** (Sender IP, Destination IP, Packet sequence #, Total packets, Hop counter / TTL) + **H-P-T** badge.
- `payload`: Stage with Gate; **Packet Anatomy Bar** lights up **PAYLOAD** (~64 KiB actual user data) and **TRAILER** (End-of-packet marker + CRC error check, contrasting Header vs Trailer).
- `count`: Stage with Trace; **Worked Example Card** calculating `2 MiB ÷ 64 KiB`: `2 × 1024 = 2048 KiB`, `2048 ÷ 64 = 1024 ÷ 32 = 512 ÷ 16 = 32` packets (`16` per MiB; `3 MiB = 48`).
- `switch1`: Stage with Gate; **Showpiece Router Mesh** animates packets `P1 (COM)`, `P2 (PUT)`, `P3 (ING)` leaving Sender, inspecting Destination IP at routers `R1..R4`, and taking independent routes around congestion.
- `switch2`: Stage with Bit; hop counter decrements (`TTL 3 → 2 → 1 → 0 discard zombie packet`), `P1` and `P3` arrive ahead of `P2` (`COMINGPUT?!`).
- `reasm`: Stage with Priya; Receiver CRC-checks trailers and reorders packets by header sequence numbers `1 → 2 → 3` into **`COMPUTING`**!
- `pros`: Mr Teo confessional; Compare card (`PACKET SWITCHING PROS` vs `DRAWBACKS: Lost packets & latency/jitter`).

## 02 `methods`: Serial, parallel & direction modes
Stage + Room C3; **Showpieces:** Animated **Direction Traffic Highway Panel** (`Simplex`, `Half-Duplex`, `Full-Duplex`) AND Animated **Serial 1-Lane Track vs Parallel Multi-Lane Skew Race**.
- `choice`: Room C3 with Mr Teo; two-choice framework card (Direction + Wire Count/Method).
- `dir`: Stage with Gate; **Direction Highway Panel** animates Simplex (one-way street `A → B`), Half-Duplex (single-lane bridge alternating `A → B` then `A ← B`, taking turns), and Full-Duplex (dual carriageway simultaneous `A ⇄ B`).
- `simtrap`: Priya confessional; Exam-wording compare card warning NEVER to omit **simultaneously** (or **at the same time**).
- `serial`: Stage with Bit; **Serial vs Parallel Race** highlights top 1-wire Serial lane (`1 → 0 → 1 → 1 → 0` arriving strictly in sequence, zero skew, minimal crosstalk, cheaper over long distances).
- `parallel`: Stage with Bit; bottom Parallel multi-wire lanes fire 8 bits simultaneously at TX — fast over very short internal distances, then bits drift out of sync with red lightning sparks (**data skew** & **crosstalk**) over distance!
- `myth`: Gate confessional; Misconception stamp & card busting `"Parallel is always faster"`.
- `classify`: Stage with Trace; Real-world classification panel contrasting (a) Internal 32-bit CPU–RAM motherboard bus (**Half-duplex parallel**) vs (b) 50 km subsea fibre-optic video call (**Full-duplex serial**) and walkie-talkies (**Half-duplex**).

## 03 `usb`: Universal Serial Bus (USB)
Stage + Room C3; **Showpiece:** Animated **4-Wire Shielded USB Cross-Section** + Live **3-Step Plug-and-Play Voltage & Driver Handshake**.
- `what`: Room C3 with Mr Teo; USB definition card (**Universal Serial Bus**, asynchronous serial — NOT Universal System Bus / parallel).
- `wires`: Stage with Bit; **4-Wire Shielded Cable Cutaway** highlights **Red (`+5V` VBUS power)**, **Black (Ground)**, **White (`D−`) & Green (`D+`)** twisted serial data pair inside foil/braid shield + **USB-C** symmetrical reversible badge.
- `pnp1`: Stage with Gate; **Plug-and-Play Step 1** animates USB plug connecting and a live voltage spike on `D+/D−` alerting the OS.
- `pnp2`: Stage with Gate; **Plug-and-Play Steps 2 & 3** animate automatic device recognition and OS loading the matching **device driver** (or prompting user to install).
- `pros`: Stage with Priya; Compare card listing 4+ CIE **USB Benefits** vs **Drawbacks** (**~5 metre** max passive cable limit before needing a powered hub/repeater, slower than internal buses).
- `power`: Trace confessional; Exam-tip card noting `+5V` powers small peripherals (mice, keyboards, flash drives, phones) — not heavy laser-printer heaters — and `3.5 m` fits cleanly inside `5 m`.

## 04 `parity`: Parity, parity blocks, checksum & echo
Stage + Room C3; **Showpieces:** Animated **8-Bit Parity Calculator** (`1011001` → Even `01011001` / Odd `11011001` + 2-bit blind spot) AND Hero **4×8 Even Parity Block Crosshair** pinpointing `(Byte 3, Bit 5)`.
- `noise`: Room C3 with Mr Teo; electrical interference, crosstalk, and surges flipping `0 ↔ 1`.
- `pcalc`: Stage with Bit; **8-Bit Parity Calculator** counts four `1`s in `1011001`, sets MSB **`0`** for **Even Parity** (`01011001`, 4 ones) and **`1`** for **Odd Parity** (`11011001`, 5 ones), plus notes `1101000` (3 ones) gets Odd parity **`0`** (`01101000`).
- `blind`: Stage with Gate; two bits transpose inside `01011001` → `01101001` (still 4 ones!) — single parity flashes false green **`UNDETECTED!`** (misses any even number of flips and cannot locate which bit flipped).
- `block1`: Stage with Trace; **Hero 2D Even Parity Block** (`Bytes 1–4` + bottom `Parity Byte` across `Bit 1..Bit 8`) lights up horizontal row counts (`4✓`, `4✓`, **`3✗`**, `4✓`).
- `block2`: Stage with Trace; column scan checks `Bit 1..Bit 8` (`Bit 5` has **`1✗`**), red crosshair locks onto **`(Byte 3, Bit 5)`**, flips **`1 → 0`** to auto-correct! (Also calls out reading column labels carefully.)
- `checksum`: Stage with Mr Teo; **Checksum Flow Panel** showing sender computing a mathematical summary on a block of bytes and receiver recalculating with the **exact same algorithm** to compare.
- `echo`: Priya & Gate; **Echo Check Compare Card** showing copy bounced back to sender — **doubles traffic** AND **cannot tell outward vs return corruption**!

## 05 `checkarq`: Check digits (ISBN-13) & ARQ
Stage + Room C3; **Showpieces:** Animated **ISBN-13 Weighted Calculator Board** (`9 7 8 0 5 2 1 6 8 0 4 6` → check digit **`2`**) AND Hero **ARQ Sender–Receiver Ping–Timeout–ACK Loop**.
- `cdiff`: Room C3 with Mr Teo; crucial distinction card — **Check Digits** validate **human data-entry / scanning** (ISBN-13, barcodes, bank accounts, VINs), NOT network interference! Lists 4 errors caught (wrong digit, adjacent transposition, omitted/extra digit, phonetic `13` vs `30`).
- `weights`: Stage with Bit; demonstrates why alternating weights (`×1` odd, `×3` even) catch adjacent swaps (`8×1 + 0×3 = 8` vs `0×1 + 8×3 = 24`).
- `isbn1`: Stage with Trace; **ISBN-13 Calculator Board** highlights odd positions of `9 7 8 0 5 2 1 6 8 0 4 6` (`9+8+5+1+8+4 = 35`) and even positions (`7+0+2+6+0+6 = 21`, `×3 = 63`).
- `isbn2`: Stage with Trace; adds `35 + 63 = 98`, `98 MOD 10 = 8`, `10 − 8 = 2` → stamps **`978-0-521-68046-2`**, flags **`r = 0 → 0` (NEVER 10!)** trap, and notes **Modulo-11** (`'X'` for 10, `'0'` for 11).
- `arqdef`: Room C3 with Gate; **ARQ (Automatic Repeat Query)** definition card — error-control protocol pairing CRC/checksum with **Positive/Negative Acknowledgements (ACK/NAK)** and a **Timeout** timer.
- `arq1`: Stage with Gate; **Hero ARQ Timeline** animates Step 1 (Sender transmits Packet 1 + starts live ticking **Timeout Ring**; packet corrupted/lost!) and Step 2 (Negative ACK returns OR Timeout expires!).
- `arq2`: Stage with Bit; **Hero ARQ Timeline** animates Step 3 (Sender automatically retransmits Packet 1 + resets timer) and Step 4 (CRC passes ✓ → Positive ACK returns green! Stops at Positive ACK or **preset retry limit**, mnemonic **A-T-R-L**).

## 06 `recap`: Save yourself some marks (`short: ★`)
Room C3 + 6 rapid confessionals locking in the 3 mnemonics and 6 top CIE 0478 examiner traps.
- `intro`: Mr Teo in Room C3 with recap banner.
- `hooks`: Priya in Room C3 stacking the 3 guide mnemonics (`H-P-T`, `One-Way / Single-Lane Bridge / Dual Carriageway`, `A-T-R-L`).
- `t1`..`t6`: Six confessional examiner-trap cards cycling through Gate, Bit, Priya, Trace, Mr Teo, and Gate.

## 07 `quiz`: Quick-fire quiz (`short: ?`)
`cs11QuizScene` with 5 rapid IGCSE questions (`pause: 4.0`), outro card pointing to **Practise**, and 2-line sitcom callback stinger.
- `intro`: Bit introduces 5 rapid CIE 0478 questions.
- `q1`/`a1`: Packet Header (sequence #) vs Trailer (CRC).
- `q2`/`a2`: 50 km subsea video call = Full-duplex serial; parallel fault = data skew (& crosstalk).
- `q3`/`a3`: USB 3-step plug-and-play (voltage change → recognised → device driver) + 5 m limit.
- `q4`/`a4`: Even parity on `1011001` = `0` (`01011001`); why single parity misses 2-bit flips.
- `q5`/`a5`: ISBN-13 remainder `0` → check digit `0` (never 10); ARQ lost packet woken by **timeout**.
- `outro`: Mr Teo directs learner to **Practise** (hidden cleanly before `sting1`).
- `sting1`/`sting2`: Bespoke canteen-packet stinger panel (`#1 CHICKEN` · `#3 PLEASE` · `#2 RICE` → reordered `1 → 2 → 3` into **`CHICKEN RICE PLEASE`**!).

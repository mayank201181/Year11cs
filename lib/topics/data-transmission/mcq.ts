import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "data-transmission-m1",
    title: "Data Transmission MCQ Paper 1 — Core Foundations",
    questions: [
      {
        id: "data-transmission-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "packets-packet-switching",
        question: "Which section of a data packet contains the sender's IP address, the destination IP address, and the packet sequence number?",
        options: ["Payload", "Routing table", "Packet trailer", "Packet header"],
        answerIndex: 3,
        hints: ["Think about which part of an envelope tells postal sorting offices where the letter came from and where it is going."],
        explanation:
          "The **packet header** holds routing and sequencing metadata (sender IP, destination IP, packet sequence number, total packet count, and hop limit). The payload holds the user data, while the trailer holds the end-of-packet marker and CRC error check.",
      },
      {
        id: "data-transmission-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "packets-packet-switching",
        question: "What are the two main items stored inside the **trailer** of a data packet?",
        options: [
          "Actual user data (~64 KiB) and packet sequence number",
          "Destination IP address and hop counter",
          "End-of-packet marker and cyclic redundancy check (CRC) error check",
          "Sender MAC address and encryption key",
        ],
        answerIndex: 2,
        hints: ["The trailer comes right at the tail end of the packet after the payload."],
        explanation:
          "The **packet trailer** marks the end of the packet and carries an error-checking value (such as a **CRC**) calculated from the payload. IP addresses and sequence numbers belong in the header.",
      },
      {
        id: "data-transmission-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question:
          "A `4 MiB` data file is split into packets where each packet carries exactly `64 KiB` of payload data (`1 MiB = 1024 KiB`). How many packets are created?",
        options: ["80", "62", "64", "40"],
        answerIndex: 2,
        hints: [
          "Convert `4 MiB` into `KiB` first using `1 MiB = 1024 KiB`.",
          "Divide `4096 KiB` by `64 KiB` per packet.",
        ],
        explanation:
          "`4 MiB = 4 × 1024 = 4096 KiB`. Dividing by `64 KiB` gives `4096 ÷ 64 = 64` packets. Getting `62` comes from using `1 MiB = 1000 KiB` instead of `1024 KiB` (`4000 ÷ 64 ≈ 62`).",
      },
      {
        id: "data-transmission-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "packets-packet-switching",
        question: "During packet switching across the Internet, which network device inspects the destination IP address in each packet header to choose the optimal next path?",
        options: ["Router", "Network Interface Card (NIC)", "Actuator", "Repeater"],
        answerIndex: 0,
        hints: ["Its name comes from choosing the best route between nodes."],
        explanation:
          "A **router** sits at network junctions, reads the destination IP address in each packet's header, consults its routing/congestion metrics, and forwards each packet along the best available route.",
      },
      {
        id: "data-transmission-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "transmission-methods",
        question: "Data travels from a standard wired keyboard to a computer's CPU in **one direction only**. Which term describes this direction of transmission?",
        options: ["Simplex", "Full-duplex", "Half-duplex", "Parallel"],
        answerIndex: 0,
        hints: ["Only one direction is ever used; no data returns along that channel."],
        explanation:
          "**Simplex** transmission sends data in one direction only (sender to receiver). Half-duplex and full-duplex both allow two-way communication, while parallel describes wire count rather than direction.",
      },
      {
        id: "data-transmission-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "transmission-methods",
        question:
          "Two crane operators communicate over walkie-talkies: both can speak and listen, **but only one person can transmit at a time**. Which mode of data transmission is this?",
        options: ["Asynchronous parallel", "Full-duplex", "Half-duplex", "Simplex"],
        answerIndex: 2,
        hints: ["Data goes both ways, just not simultaneously."],
        explanation:
          "**Half-duplex** allows data to travel in both directions, **but not at the same time**. Full-duplex would allow both operators to talk and hear each other simultaneously like a telephone call.",
      },
      {
        id: "data-transmission-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question: "Why is **serial** data transmission more reliable than **parallel** data transmission over a `25`-metre external cable?",
        options: [
          "Serial transmission never needs any parity checks or checksums over long external cables",
          "Serial sends 8 bits simultaneously down parallel wires so electromagnetic interference cancels out",
          "Serial uses thicker 25-wire ribbon cables wrapped in copper shielding that completely blocks noise",
          "Bits travel one at a time along a single channel so they cannot arrive out of order due to data skew",
        ],
        answerIndex: 3,
        hints: [
          "Compare `1` wire carrying bits sequentially against `8` wires carrying bits side-by-side.",
          "Over `25` metres, slight differences between parallel wires cause bits to arrive unsynchronised.",
        ],
        explanation:
          "In **serial** transmission, bits are sent **one after another down a single wire/channel**, completely eliminating **data skew** (unsynchronised arrival across separate wires) and minimising crosstalk. Parallel sends multiple bits simultaneously, which skews over long cables.",
      },
      {
        id: "data-transmission-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "usb-interface",
        question: "What does the acronym **USB** stand for, and what method of data transmission does it use?",
        options: [
          "Unified Synchronous Bus — simplex parallel transmission",
          "Universal Serial Bus — asynchronous serial data transmission",
          "Universal System Bus — parallel data transmission",
          "Universal Storage Buffer — synchronous parallel transmission",
        ],
        answerIndex: 1,
        hints: ["Look closely at the middle letter 'S' in USB!"],
        explanation:
          "**USB** stands for **Universal Serial Bus** and transmits data **serially** (one bit at a time). Calling it 'Universal System Bus' or 'parallel' is a classic CIE exam trap.",
      },
      {
        id: "data-transmission-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question: "How does a computer initially detect that a peripheral has just been plugged into a USB port?",
        options: [
          "A small change in voltage across the USB data wires alerts the computer",
          "The USB cable sends an 8-bit parallel interrupt down eight separate copper tracks",
          "The user must restart the BIOS setup utility to scan all ports",
          "The peripheral overwrites the bootstrap program inside ROM",
        ],
        answerIndex: 0,
        hints: [
          "USB supports hot plug-and-play without rebooting.",
          "Think electrically: what changes on `D+` / `D−` the instant the connector makes contact?",
        ],
        explanation:
          "Plugging in a USB device causes a small **change in voltage** on the data wires, which the computer automatically detects before recognising the device and loading its **device driver**.",
      },
      {
        id: "data-transmission-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question: "Four `8`-bit bytes are received over a link that uses **Even Parity**. Which received byte contains a detected transmission error?",
        options: ["10110010", "11010110", "00000000", "01101100"],
        answerIndex: 1,
        hints: [
          "Count the total number of `1`s in each `8`-bit byte.",
          "Under Even Parity, any byte with an **odd** count of `1`s fails the check (`0` counts as even!).",
        ],
        explanation:
          "`11010110` contains **five** `1`s (`5` is odd), violating Even Parity! Both `10110010` and `01101100` have four `1`s (even), and `00000000` has zero `1`s (`0` is an even number).",
      },
      {
        id: "data-transmission-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question:
          "A system transmits `7`-bit ASCII codes with an **Odd Parity** bit placed in the leftmost (most significant) bit position. Which `8`-bit byte is transmitted for the `7`-bit code `0110101`?",
        options: ["00110101", "10110101", "01101011", "11001010"],
        answerIndex: 1,
        hints: [
          "First count how many `1`s are already in the `7` data bits `0110101`.",
          "Keep `0110101` in the rightmost `7` positions and choose the leftmost bit (`0` or `1`) so the total count of `1`s is odd.",
        ],
        explanation:
          "`0110101` contains **four** `1`s (even). For **Odd Parity**, we need an odd total (`5` ones), so we place `1` in the leftmost MSB slot to get **`10110101`**. `00110101` would be Even Parity.",
      },
      {
        id: "data-transmission-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "parity-checksum-echo",
        question: "In which error-detection method does the receiving computer send an exact copy of the received data straight back to the sending computer for comparison?",
        options: ["Echo check", "Checksum", "Check digit", "Parity block"],
        answerIndex: 0,
        hints: ["Like shouting into a canyon and hearing your own words bounce back."],
        explanation:
          "An **echo check** returns the received data to the sender, which compares it with the original data sent. A checksum sends only a calculated summary number along with the block.",
      },
      {
        id: "data-transmission-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question:
          "Using the standard **ISBN-13** check-digit algorithm (sum of odd positions `1,3,5,7,9,11` plus `3 ×` sum of even positions `2,4,6,8,10,12`, then `MOD 10`, and subtract non-zero remainder from `10`), what is the `13`th check digit for `9 7 8 0 1 9 8 4 2 5 6 0`?",
        options: ["9", "7", "1", "3"],
        answerIndex: 2,
        hints: [
          "Odd positions (`1,3,5,7,9,11`): `9 + 8 + 1 + 8 + 2 + 6 = 34`.",
          "Even positions (`2,4,6,8,10,12`): `7 + 0 + 9 + 4 + 5 + 0 = 25`. Multiply `25 × 3 = 75`, add `34 + 75 = 109`, then take `10 − (109 MOD 10)`.",
        ],
        explanation:
          "Odd-position sum = `34`; even-position sum = `25`, so `25 × 3 = 75`. Total = `34 + 75 = 109`. `109 MOD 10 = 9` (the distractors `9` forgets the final `10 − remainder` step!). Subtracting from `10` gives `10 − 9 = 1`.",
      },
      {
        id: "data-transmission-m1-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "check-digits-arq",
        question: "What is the primary purpose of appending a **check digit** to a product barcode or ISBN book number?",
        options: [
          "To encrypt the product price so hackers cannot read it",
          "To detect human data-entry or barcode-scanning errors such as mistyped or transposed digits",
          "To compress the barcode so it takes half as many bits in RAM",
          "To choose the fastest router path during packet switching",
        ],
        answerIndex: 1,
        hints: ["Check digits are printed on books and parcels before anyone types the code in."],
        explanation:
          "A **check digit** is a validation check calculated from preceding digits to catch **data-entry/scanning errors** (wrong digit, swapped adjacent digits, missing/extra digit). Encryption and routing are unrelated.",
      },
      {
        id: "data-transmission-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question:
          "In **Automatic Repeat Query (ARQ)**, what happens if a transmitted packet disappears completely in transit so the receiver never receives anything?",
        options: [
          "The sender permanently deletes the remaining file packets after waiting one microsecond for a reply",
          "The receiver detects the missing sequence gap right away and sends a negative acknowledgement immediately",
          "The intermediate router reconstructs the missing packet payload automatically from its stored parity bit",
          "The sender's timeout expires without receiving a positive acknowledgement, so the sender automatically retransmits the packet",
        ],
        answerIndex: 3,
        hints: [
          "If the receiver never saw the packet at all, can the receiver send a Negative ACK?",
          "What timer did the sender start the moment it sent the packet?",
        ],
        explanation:
          "Because the receiver never saw the lost packet, it sends nothing back. Once the sender's **timeout** elapses without a **positive acknowledgement**, the sender **automatically retransmits** the packet (up to its retry limit).",
      },
      {
        id: "data-transmission-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "packets-packet-switching",
        question: "Why does a **packet header** include the **sender's (originator's) IP address** alongside the destination IP address?",
        options: [
          "So routers can calculate the payload's cyclic redundancy check before forwarding the packet",
          "So the destination computer can sort scrambled incoming packets into numerical order",
          "So every intermediate router can double the payload capacity above 64 KiB automatically",
          "So the receiving computer knows where to send replies or retransmission requests back to",
        ],
        answerIndex: 3,
        hints: ["Think about what happens if a packet arrives corrupted and the receiver needs to reply."],
        explanation:
          "Storing the **sender's IP address** in the packet header tells the receiving device where to send responses, acknowledgements, or retransmission requests. A common student trap is confusing the sender IP with the **packet sequence number** (which reorders packets) or the **trailer CRC** (which checks payload errors).",
      },
      {
        id: "data-transmission-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "transmission-methods",
        question: "Which pair of everyday communication links BOTH operate using **simplex** data transmission?",
        options: [
          "A computer sending basic display signals to a monitor, and an FM radio station broadcasting to car radios",
          "Two security guards using push-to-talk walkie-talkies, and a live landline telephone conversation",
          "A home fibre-optic broadband connection, and a classic half-duplex Ethernet hub linking two office PCs",
          "A live smartphone video call over 5G, and an interactive online multiplayer game session",
        ],
        answerIndex: 0,
        hints: ["Simplex means data flows strictly in one direction only — never backwards along the link."],
        explanation:
          "Both a basic CPU-to-display signal and broadcast FM radio transmit data in **one direction only** (**simplex**). A common trap is selecting walkie-talkies, which are **half-duplex** (two-way taking turns), or phone/broadband links, which are **full-duplex** (simultaneous two-way).",
      },
      {
        id: "data-transmission-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question:
          "Inside a classic `4`-wire shielded USB cable, why are the **White (`D−`)** and **Green (`D+`)** serial data wires twisted together inside metallic foil shielding?",
        options: [
          "To double the DC supply rail from +5V to +10V so the cable can power heavy laser-printer heaters",
          "To transmit eight parallel data bits simultaneously across separate copper tracks without skew",
          "To reduce external electromagnetic interference so noise hits both wires equally and cancels out",
          "To store the operating system's device driver permanently inside the outer copper braid",
        ],
        answerIndex: 2,
        hints: [
          "Think about external electrical noise around a computer desk.",
          "Why does USB use a shielded twisted pair for differential serial signalling?",
        ],
        explanation:
          "Metallic shielding blocks external interference, and twisting `D+` and `D−` ensures any remaining electromagnetic noise affects both wires almost identically so differential signalling cancels it out. A common trap is assuming the extra wires carry parallel bits or boost power beyond `+5V`.",
      },
      {
        id: "data-transmission-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question:
          "A warehouse terminal transmits `8`-bit status bytes over a serial link configured for **Odd Parity**. Which arriving status byte will the receiving computer **reject** as corrupted?",
        options: ["10010100", "11010010", "00000001", "11111110"],
        answerIndex: 1,
        hints: [
          "Count the total number of `1`s in each `8`-bit status byte.",
          "Under **Odd Parity**, any byte whose total count of `1`s is **even** (`0, 2, 4, 6, 8`) fails the check.",
        ],
        explanation:
          "`11010010` contains **four** `1`s (`4` is even), which violates **Odd Parity** and triggers rejection! By contrast, `10010100` (`3` ones), `00000001` (`1` one), and `11111110` (`7` ones) all have odd counts. A frequent exam trap is misreading Odd Parity as Even Parity or thinking `1` one in `00000001` is invalid.",
      },
      {
        id: "data-transmission-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question:
          "In **Automatic Repeat Query (ARQ)**, a receiving computer runs a CRC check on an arriving data packet and discovers that the payload bits have been corrupted. What does the receiver send back to the sender?",
        options: [
          "A positive acknowledgement confirming that the corrupted packet can be deleted from memory",
          "A complete echoed copy of the entire corrupted 64 KiB payload for the sender to inspect",
          "A router instruction that resets the packet's hop number back to its starting value",
          "A negative acknowledgement requesting that the sender automatically retransmit the packet",
        ],
        answerIndex: 3,
        hints: [
          "ARQ uses two short status messages: one when no error is found, and one when an error IS found.",
          "Contrast ARQ's short reply with an echo check that sends the whole payload back.",
        ],
        explanation:
          "When the receiver's error check detects corruption, ARQ sends back a **negative acknowledgement** (`NAK`) telling the sender to **retransmit** the packet immediately. A classic student trap is confusing ARQ with an **echo check** (which returns the entire data block rather than a compact `ACK`/`NAK`).",
      },
    ],
  },
  {
    id: "data-transmission-m2",
    title: "Data Transmission MCQ Paper 2 — Exam Application & Traps",
    questions: [
      {
        id: "data-transmission-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question:
          "A document is split into `5` packets (`P1` to `P5`) and sent via packet switching. They arrive at the destination in the order `P3, P1, P5, P2, P4`. Why did this happen, and how is the document restored?",
        options: [
          "The host computer's USB driver inverted the packet order; an echo check reverses them back to the original sequence",
          "Routers sent packets along different routes independently; the receiver reorders them using the packet sequence number in each header",
          "Full-duplex collisions scrambled the payload order; vertical parity bits automatically re-number every arriving packet",
          "Parallel data skew shuffled the packets in transit; the trailer's hop counter sorts them back into numerical order",
        ],
        answerIndex: 1,
        hints: [
          "In packet switching, each router picks the least congested link per packet.",
          "Which field in the packet header records `1, 2, 3, 4, 5`?",
        ],
        explanation:
          "Routers route each packet **independently** around busy links, so travel times differ and packets arrive out of sequence. The destination reads the **packet sequence number** in each **packet header** to reassemble `P1..P5` accurately.",
      },
      {
        id: "data-transmission-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question:
          "A packet leaves a sender with its **hop number** (TTL) initialised to `15`. Every router it passes through subtracts `1` from the hop number. What happens if a routing loop causes this packet to visit `15` routers without reaching its destination?",
        options: [
          "The payload is compressed by 50% at each router after hop 15",
          "The router converts the packet into parallel simplex mode",
          "The hop number reaches 0 and the packet is discarded so it cannot circulate on the network forever",
          "The 15th router resets the hop number back to 255 and broadcasts it to every LAN",
        ],
        answerIndex: 2,
        hints: [
          "What would happen to Internet traffic if millions of unroutable packets bounced between routers forever?",
          "Check what routers do the instant `hop count = 0`.",
        ],
        explanation:
          "Decrementing the hop counter at every router ensures that once it hits **`0`**, the router **deletes/discards** the packet — preventing lost packets from clogging network bandwidth endlessly.",
      },
      {
        id: "data-transmission-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question: "Which statement is a genuine **drawback** of packet switching when used for a live real-time video conference?",
        options: [
          "One user monopolises an entire dedicated copper line from start to finish",
          "Packets cannot carry binary image or sound payloads",
          "Variable routing delays and time spent reordering/resending packets cause latency and jitter",
          "A single broken cable between two cities permanently cuts off the entire call",
        ],
        answerIndex: 2,
        hints: [
          "Packet switching easily routes around broken cables and shares lines — those are benefits!",
          "Think about what happens to live speech when packets arrive late or out of sequence.",
        ],
        explanation:
          "Because packets take varying paths and must be buffered/reordered (or retransmitted if lost), packet switching introduces **delay/jitter** at the destination. Dedicated lines and single-cable failure apply to circuit switching, not packet switching.",
      },
      {
        id: "data-transmission-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question:
          "A home laptop streams a live video call over a fibre-optic broadband cable: audio/video travel **to and from** the laptop **at the exact same time**, sent **one light pulse after another** along a single fibre strand per direction. Which pair correctly classifies this link?",
        options: [
          "Full-duplex serial transmission",
          "Simplex parallel transmission",
          "Half-duplex serial transmission",
          "Full-duplex parallel transmission",
        ],
        answerIndex: 0,
        hints: [
          "Both directions at the exact same time → which duplex mode?",
          "One bit after another down a single strand → serial or parallel?",
        ],
        explanation:
          "Simultaneous two-way communication is **full-duplex**, and sending bits sequentially one at a time rather than across `8+` side-by-side wires is **serial** transmission.",
      },
      {
        id: "data-transmission-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question: "Where inside a computer system is **parallel** data transmission STILL preferred over serial data transmission?",
        options: [
          "Across internal CPU and motherboard buses over millimetres where high-speed simultaneous transfer has negligible skew",
          "Transmitting web pages and video streams between continents across long undersea fibre-optic cables",
          "Connecting an external USB flash drive to a laptop via a standard 2-metre shielded peripheral cable",
          "Connecting a battery-powered wireless mouse and keyboard to a desktop across a classroom desk",
        ],
        answerIndex: 0,
        hints: [
          "Parallel transmission only works cleanly when wires are extremely short and matched in length.",
          "Think inside the processor / PCB!",
        ],
        explanation:
          "Over **very short distances** inside integrated circuits and internal CPU/motherboard buses, sending `16`, `32`, or `64` bits simultaneously in **parallel** achieves massive throughput per clock tick before data skew becomes significant.",
      },
      {
        id: "data-transmission-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question: "What is meant by **crosstalk** in parallel data transmission?",
        options: [
          "A router accidentally swapping the sender IP and destination IP in a header",
          "Electromagnetic interference between closely spaced adjacent wires that can corrupt bits on neighbouring lines",
          "Two users speaking at the same time on a telephone call",
          "An operating system loading two device drivers at once",
        ],
        answerIndex: 1,
        hints: [
          "When electric currents switch rapidly on parallel copper wires packed millimetres apart, magnetic fields induce currents in neighbours.",
          "Contrast crosstalk (interference) with data skew (timing drift).",
        ],
        explanation:
          "**Crosstalk** is electromagnetic interference leaking between adjacent parallel wires, potentially flipping `0`s and `1`s on neighbouring tracks. Timing drift between wires is called **data skew**.",
      },
      {
        id: "data-transmission-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question: "Which statement accurately describes a limitation of a standard passive **USB** cable?",
        options: [
          "It can only transmit data in simplex mode from printer to computer",
          "It cannot supply any electrical power to connected peripherals",
          "Its maximum reliable cable length is approximately 5 metres without using powered hubs or repeaters",
          "It requires the user to manually set DIP switches to avoid IRQ conflicts",
        ],
        answerIndex: 2,
        hints: [
          "USB supplies `+5V` power and auto-configures drivers — so eliminate those false statements.",
          "Recall the CIE 0478 standard maximum length for a single passive USB cable.",
        ],
        explanation:
          "Standard passive USB cables are limited to roughly **`5` metres** because high-frequency serial signals attenuate and exceed timing tolerances over longer runs unless regenerated by a hub/active repeater.",
      },
      {
        id: "data-transmission-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question:
          "Byte `01011001` (`4` ones, Even Parity) is transmitted, and electrical noise flips **two** bits so it arrives as `01111000`. Why does the Even Parity check **fail to detect** this corruption?",
        options: [
          "Because `01111000` is a reserved USB control byte",
          "Because `01111000` still contains an even number of `1`s (`4` ones) after one `0→1` flip and one `1→0` flip",
          "Because parity checks can only be used on parallel cables",
          "Because Even Parity only checks the leftmost bit and ignores the other seven bits",
        ],
        answerIndex: 1,
        hints: [
          "Compare `01011001` (`4` ones) with `01111000` (`4` ones): bit 3 flipped `0→1` and bit 8 flipped `1→0`.",
          "Does Even Parity know WHICH bits were `1`, or only whether the total count of `1`s is even?",
        ],
        explanation:
          "Original `01011001` had `4` ones; corrupted `01111000` had **two bits flipped** (`0→1` and `1→0`), leaving **`4` ones** — still even! Single-byte parity NEVER catches an even number (`2, 4, 6, 8`) of bit flips.",
      },
      {
        id: "data-transmission-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question:
          "Three `4`-bit rows and an **Even Parity** row are received (columns numbered `Bit 1` to `Bit 4` from left to right):\n\n" +
          "| Row | Bit 1 | Bit 2 | Bit 3 | Bit 4 |\n" +
          "|---|---|---|---|---|\n" +
          "| Byte 1 | 1 | 0 | 1 | 0 |\n" +
          "| Byte 2 | 0 | 1 | 1 | 1 |\n" +
          "| Byte 3 | 1 | 1 | 0 | 0 |\n" +
          "| Parity | 0 | 0 | 1 | 1 |\n\n" +
          "Which single bit was corrupted during transmission?",
        options: ["Byte 3, Bit 3", "Byte 2, Bit 4", "Byte 2, Bit 2", "Byte 2, Bit 3"],
        answerIndex: 3,
        hints: [
          "Count `1`s across each horizontal row to find which row has an **odd** count of `1`s.",
          "Count `1`s down each vertical column (including the Parity row!) to find which column has an **odd** count of `1`s.",
        ],
        explanation:
          "Row check: Byte 2 (`0 1 1 1`) has **three** `1`s (odd → fails Even Parity), while all other rows have `2` ones. Column check: `Bit 3` column (`1, 1, 0, 1`) has **three** `1`s (odd → fails Even Parity), while columns `1, 2, 4` each have `2` ones. Their intersection is **Byte 2, Bit 3**!",
      },
      {
        id: "data-transmission-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question: "Why is an **echo check** considered unreliable for proving that the receiver holds uncorrupted data?",
        options: [
          "If the returned data differs from the original, the sender cannot tell whether the error happened on the outward journey or on the return journey",
          "Echo checks always require manual human visual verification on a monitor screen before any byte is accepted",
          "Echo checks can only validate 4-bit nibbles on simplex links and cannot compare full 8-bit transmitted bytes",
          "The receiver deletes its entire copy of the incoming data buffer the instant it sends the echo copy back",
        ],
        answerIndex: 0,
        hints: [
          "Trace both legs of the round trip: Sender → Receiver, then Receiver → Sender.",
          "What if the receiver actually received the data 100% cleanly, and noise only hit the echo coming back?",
        ],
        explanation:
          "In an **echo check**, data travels twice (outward and back). If the echoed copy doesn't match, there is **no way to tell whether corruption occurred going to the receiver or returning to the sender** — plus network traffic is doubled.",
      },
      {
        id: "data-transmission-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question: "Which statement accurately describes how a **checksum** detects transmission errors?",
        options: [
          "The operator types the block of bytes twice from a source document and the operating system compares both keyboard entries for discrepancies",
          "Each transmitted byte has its leftmost bit set to 0 or 1 so the total count of 1-bits across every single byte is always odd",
          "Every router along the path subtracts 1 from the checksum counter in the packet trailer and discards the packet once it reaches 0",
          "The sender calculates a summary value from a block of bytes and sends it along; the receiver recalculates it and compares both values",
        ],
        answerIndex: 3,
        hints: [
          "Unlike a check digit on a typed barcode, a checksum accompanies a **block of bytes** across a network.",
          "Both sender and receiver run the exact same calculation on the data block.",
        ],
        explanation:
          "A **checksum** is computed mathematically across a whole block of data bytes and appended to the transmission. The receiver runs the **identical algorithm** on the received bytes: any mismatch between the calculated and received checksums flags a transmission error.",
      },
      {
        id: "data-transmission-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question: "A warehouse clerk types product code `482917` as `489217` by mistake. What is the specific name for this human data-entry error that a weighted check digit is designed to catch?",
        options: ["Data skew error", "Transposition error", "Overflow error", "Crosstalk error"],
        answerIndex: 1,
        hints: [
          "Look at positions 3 and 4: `29` became `92`.",
          "What do CIE mark schemes call swapping two adjacent digits?",
        ],
        explanation:
          "Accidentally swapping two adjacent digits (`29` ↔ `92`) is a **transposition error**. Because check-digit algorithms assign **different weights** to neighbouring positions, swapping them alters the weighted total and invalidates the check digit.",
      },
      {
        id: "data-transmission-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "check-digits-arq",
        question:
          "Calculate the `13`th check digit for the `12`-digit ISBN prefix `9 7 8 0 3 0 6 4 0 6 8 5` using the CIE **ISBN-13** rule: compute `r = (odd-pos sum + 3 × even-pos sum) MOD 10`; if `r = 0` the check digit is `0`, otherwise it is `10 − r`.",
        options: ["5", "9", "1", "0"],
        answerIndex: 3,
        hints: [
          "Odd positions (`1,3,5,7,9,11`): `9 + 8 + 3 + 6 + 0 + 8 = 34`.",
          "Even positions (`2,4,6,8,10,12`): `7 + 0 + 0 + 4 + 6 + 5 = 22`; `22 × 3 = 66`. Total = `34 + 66 = 100`. Watch the `MOD 10 = 0` rule!",
        ],
        explanation:
          "`34 + 66 = 100`, and `100 MOD 10 = 0`. When the remainder is `0`, the ISBN-13 check digit is **`0`** (NEVER `10`, because a check digit must be a single digit `0–9`!).",
      },
      {
        id: "data-transmission-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question: "Which combination of mechanisms is used by **Automatic Repeat Query (ARQ)** to control transmission errors?",
        options: [
          "Error-detection code (such as CRC), positive/negative acknowledgements, and a timeout timer",
          "Double entry verification at the keyboard combined with manual visual screen checks",
          "Multi-wire parallel ribbon cables paired with voltage-change device driver loading",
          "Logical left bit shifts combined with Two's Complement sign-bit inversion checks",
        ],
        answerIndex: 0,
        hints: [
          "ARQ needs a way to spot a bad packet, a way for the receiver to reply, and a timer in case nothing comes back.",
          "Double entry is human verification, not network ARQ!",
        ],
        explanation:
          "**ARQ** pairs an error-detection check (like **CRC** or checksum) with **positive/negative acknowledgements** and a **timeout** so corrupted or missing packets are automatically retransmitted.",
      },
      {
        id: "data-transmission-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question: "Inside a standard `4`-wire shielded USB cable, two wires (`D+` and `D−`) carry serial data. What is the purpose of the other two wires?",
        options: [
          "They store the peripheral's device driver permanently inside shielded copper coils",
          "They carry two extra parallel data bits simultaneously to triple the byte transfer width",
          "They provide `+5V` DC power and Earth/Ground so connected small devices can be powered or charged",
          "They act as duplex glass optical fibres dedicated to high-speed laser Blu-ray signals",
        ],
        answerIndex: 2,
        hints: [
          "Why doesn't a wired USB mouse or thumb drive need its own wall power plug?",
          "Every DC circuit needs a `+5V` supply line and a return Ground line.",
        ],
        explanation:
          "In a `4`-wire USB cable, the **Red** wire supplies **`+5V` DC power** (`VBUS`) and the **Black** wire provides **Earth/Ground**, allowing peripherals like mice, keyboards, and phones to draw power directly from the host port.",
      },
      {
        id: "data-transmission-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question:
          "A packet header records both the **packet sequence number** (for example, packet `4`) and the **total number of packets** (for example, `12`). Why is the total packet count needed by the destination computer?",
        options: [
          "So routers along the path can split the hop counter evenly across all 12 packets",
          "So the destination knows when every packet has arrived or whether final packets are missing",
          "So the receiver can automatically convert serial bits into parallel CPU bus signals",
          "So the packet trailer can omit both the end-of-packet marker and the CRC value",
        ],
        answerIndex: 1,
        hints: [
          "Suppose Packets `1` through `10` arrive safely, but Packets `11` and `12` are dropped in transit.",
          "How does the receiver know the file isn't already finished after Packet `10`?",
        ],
        explanation:
          "Knowing the **total number of packets** (`12`) lets the receiver verify that no trailing packets were lost before reassembling the complete file. A common mistake is thinking sequence numbers alone are enough — without the total count, dropped final packets would go unnoticed.",
      },
      {
        id: "data-transmission-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question:
          "Two computers share a classic **half-duplex** network hub over a single serial link. Computer A is currently transmitting a file to Computer B. What must Computer B do before it can transmit a reply along that link?",
        options: [
          "Switch its network card permanently into simplex mode so data flows from B to A only",
          "Transmit its reply at the exact same instant over the shared link without waiting",
          "Attach seven additional parallel copper conductors so both bytes travel side by side",
          "Wait until Computer A finishes transmitting, because half-duplex cannot send both ways simultaneously",
        ],
        answerIndex: 3,
        hints: [
          "Recall the exact CIE `0478` definition of **half-duplex**.",
          "Think of a single-lane bridge: traffic goes both ways, just never at the exact same moment.",
        ],
        explanation:
          "**Half-duplex** permits data to travel in **both directions, but NOT at the same time**, so Computer B must wait for Computer A to finish before replying. Students often confuse half-duplex with **full-duplex** (simultaneous two-way traffic) or **simplex** (strictly one-way).",
      },
      {
        id: "data-transmission-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question:
          "A graphic designer needs to connect a USB scanner located `9` metres away from a desktop computer, exceeding the `5`-metre passive USB cable limit. Which solution maintains reliable USB signal integrity?",
        options: [
          "Insert a powered USB hub or active repeater between shorter cables to regenerate the serial signal",
          "Replace the USB cable with a 9-metre unshielded 8-wire parallel ribbon cable to remove skew",
          "Disconnect the Red +5V power wire and Black ground wire so all four wires transmit data",
          "Disable automatic device driver lookup in the operating system so voltage drops are ignored",
        ],
        answerIndex: 0,
        hints: [
          "Recall how CIE `0478` extends USB beyond its ~`5`-metre passive cable limit.",
          "Would switching to a `9`-metre parallel cable help or make data skew far worse?",
        ],
        explanation:
          "Beyond ~`5` metres, a passive USB signal degrades, so a **powered USB hub or active repeater** is required to regenerate the signal cleanly. A tempting trap is choosing a `9`-metre parallel ribbon cable, which would actually suffer severe **data skew** and **crosstalk**.",
      },
      {
        id: "data-transmission-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question:
          "A protocol uses an `8`-bit **checksum** computed as `(sum of block bytes) MOD 256`. A sender transmits four bytes alongside checksum `79`, but electrical noise alters one byte so the receiver receives denary bytes `60, 118, 95, 70`. What checksum does the receiver calculate, and what happens next?",
        options: [
          "Checksum `79` — matches the transmitted checksum, so the block is accepted as error-free",
          "Checksum `343` — exceeds `255`, so the receiver automatically switches to Odd Parity",
          "Checksum `87` — differs from `79`, so the receiver automatically repairs byte 2 back to `110`",
          "Checksum `87` — differs from `79`, so an error is flagged and retransmission is requested",
        ],
        answerIndex: 3,
        hints: [
          "Sum the four received bytes (`60 + 118 + 95 + 70`), then subtract `256` to find `Sum MOD 256`.",
          "Can a single block checksum pinpoint and auto-repair which exact byte changed, or only flag an error?",
        ],
        explanation:
          "The received bytes sum to `60 + 118 + 95 + 70 = 343`, and `343 MOD 256 = 343 − 256 = 87`. Because `87 ≠ 79`, the receiver detects corruption and requests **retransmission**. Watch the traps: leaving `343` without taking `MOD 256`, or claiming a checksum can **auto-repair** the corrupted byte (only a 2D parity block pinpoints a single bad bit).",
      },
      {
        id: "data-transmission-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "check-digits-arq",
        question:
          "A bookshop barcode scanner captures four slightly different `13`-digit **ISBN-13** readings. Using the validation rule `((sum of 7 odd positions) + 3 × (sum of 6 even positions)) MOD 10 = 0`, which single `13`-digit ISBN-13 is **valid**?",
        options: [
          "978-0-14-103641-4",
          "978-0-14-103614-6",
          "978-0-14-103614-4",
          "978-0-14-130614-4",
        ],
        answerIndex: 2,
        hints: [
          "Number digits `1` to `13` from left to right (ignoring hyphens): odd positions (`1,3,5,7,9,11,13`) get weight `1`, even positions (`2,4,6,8,10,12`) get weight `3`.",
          "The shared prefix `9 7 8 0 1 4 1` contributes `9+8+1+1 = 19` to odd positions and `7+0+4 = 11` to even positions. Test the remaining six digits!",
        ],
        explanation:
          "For **`978-0-14-103614-4`**, odd positions sum to `9+8+1+1+3+1+4 = 27` and even positions sum to `7+0+4+0+6+4 = 21` (`21 × 3 = 63`), giving `27 + 63 = 90` and `90 MOD 10 = 0` (valid!). The distractors fail: `978-0-14-103641-4` swaps `14→41` (`total = 84`), `978-0-14-130614-4` swaps `03→30` (`total = 96`), and `978-0-14-103614-6` uses the raw remainder `6` instead of `10 − 6 = 4` (`total = 92`).",
      },
    ],
  },
  {
    id: "data-transmission-m3",
    title: "Data Transmission MCQ Paper 3 — Stretch & Exam Mastery",
    questions: [
      {
        id: "data-transmission-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "packets-packet-switching",
        question:
          "A `1.5 MiB` audio clip is transmitted in packets where each packet has a `64 KiB` payload PLUS `64 bytes` of header/trailer overhead (`1 MiB = 1024 KiB`, `1 KiB = 1024 bytes`). How many packets are sent, and what is the **total overhead** across all packets in `KiB`?",
        options: [
          "32 packets and 2 KiB total overhead",
          "24 packets and 24 KiB total overhead",
          "24 packets and 1.5 KiB total overhead",
          "15 packets and 1.5 KiB total overhead",
        ],
        answerIndex: 2,
        hints: [
          "First find packet count: `1.5 MiB = 1.5 × 1024 = 1536 KiB`; divide `1536 ÷ 64`.",
          "Multiply the number of packets by `64 bytes` of overhead per packet, then divide by `1024 bytes/KiB`.",
        ],
        explanation:
          "`1.5 × 1024 = 1536 KiB` of payload. `1536 ÷ 64 = 24` packets. Each packet adds `64 bytes` of header+trailer overhead: `24 × 64 = 1536 bytes`. Converting to `KiB`: `1536 ÷ 1024 = 1.5 KiB`.",
      },
      {
        id: "data-transmission-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question:
          "When a receiving computer checks a packet's **trailer**, how does the **Cyclic Redundancy Check (CRC)** reveal that the payload was corrupted during packet switching?",
        options: [
          "The sender's IP address stored in the packet header no longer matches the intermediate router's physical MAC address",
          "The receiver recalculates the check value from the received payload bits and finds it does not match the CRC value stored in the trailer",
          "The payload length automatically doubles to 128 KiB whenever a single bit flips during transmission across a network link",
          "The hop counter inside the packet header turns into a negative Two's Complement integer after passing through a noisy switch",
        ],
        answerIndex: 1,
        hints: [
          "The sender computed the trailer's CRC from the payload before transmission.",
          "What does the receiver compute on arrival?",
        ],
        explanation:
          "The sender calculates a **CRC** value from the `1`-bits/polynomial of the payload and puts it in the **trailer**. The receiver performs the **same calculation** on the arriving payload; if the result differs from the trailer's CRC, payload corruption is detected.",
      },
      {
        id: "data-transmission-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question:
          "An automated factory controller sends actuator commands TO a robotic arm AND simultaneously receives live position-sensor readings FROM the arm along a single pair of differential twisted wires (one wire pair per direction, `1` bit at a time). How should this link be classified?",
        options: [
          "Half-duplex parallel",
          "Full-duplex parallel",
          "Simplex serial",
          "Full-duplex serial",
        ],
        answerIndex: 3,
        hints: [
          "Commands go out while sensor readings come back **simultaneously** → Full-duplex.",
          "Each stream travels `1` bit at a time rather than `8` bits side-by-side → Serial.",
        ],
        explanation:
          "Because data flows in **both directions at the same time**, it is **full-duplex**; because each direction sends **one bit sequentially** rather than an `8`-bit byte across `8` wires, it is **serial**.",
      },
      {
        id: "data-transmission-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "transmission-methods",
        question:
          "Modern interfaces like **USB 3** and **PCIe / SATA** switched from wide parallel ribbon cables to **serial** lanes, yet achieve *higher* real-world transfer speeds than old parallel cables. Why?",
        options: [
          "Eliminating inter-wire data skew allows serial links to be clocked at vastly higher frequencies without bits overlapping neighbour bytes",
          "Serial cables transmit 64 bits simultaneously side-by-side down a single copper conductor at a fixed 1 Hz clock rate",
          "Serial interfaces skip packet headers, trailers, and all error-detection algorithms to cut transmission overhead to zero",
          "Parallel ribbon wires can only transmit binary 0s over external cables and require a separate serial wire for binary 1s",
        ],
        answerIndex: 0,
        hints: [
          "What stopped engineers from simply cranking up the clock frequency of a `40`-wire parallel ribbon cable?",
          "Without data skew between parallel wires, how fast can a single serial lane switch?",
        ],
        explanation:
          "On a parallel cable, raising the clock speed makes **data skew** fatal because bits on slightly slower wires slip into the next clock cycle! Because a **serial** lane sends `1` bit after another on one channel with **zero inter-wire skew**, its clock rate can scale into gigahertz.",
      },
      {
        id: "data-transmission-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question:
          "A user plugs a brand-new model of graphics tablet into a laptop's USB port for the first time. After detecting the voltage change and identifying the device, the operating system cannot find a matching driver locally. What happens next?",
        options: [
          "The graphics tablet directly rewrites the laptop CPU's native instruction set stored inside non-volatile ROM",
          "The connection automatically switches from asynchronous USB serial mode into Centronics 8-bit parallel mode",
          "The operating system prompts the user to download/install the appropriate device driver (or fetches it automatically online)",
          "The USB host controller permanently disables the port hardware to protect active programs in primary RAM",
        ],
        answerIndex: 2,
        hints: [
          "Recall the 3rd mark point of the CIE USB plug-and-play sequence when the driver is NOT already stored on the machine.",
          "How does the OS get the missing translation software?",
        ],
        explanation:
          "On CIE `0478`, if the required **device driver** is not already installed on the computer, the OS **prompts the user to download/install the appropriate driver** (or automatically downloads it) so communication can begin.",
      },
      {
        id: "data-transmission-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question: "Which advantage applies specifically to modern **USB-C** connectors compared with older **USB-A** connectors, while keeping all standard USB benefits?",
        options: [
          "USB-C is rotationally symmetrical (reversible), so it plugs in either way up without upside-down orientation",
          "USB-C removes the need for device drivers in the operating system",
          "USB-C uses 16-bit parallel data transmission over 50-metre passive cables",
          "USB-C eliminates electromagnetic physics so unshielded string can be used",
        ],
        answerIndex: 0,
        hints: [
          "Think about trying to plug a rectangular USB-A stick in on the first try versus an oval USB-C plug!",
          "Does USB-C still use serial transmission and device drivers? Yes!",
        ],
        explanation:
          "While classic USB-A fits only one way (preventing wrong pin contact), **USB-C** has a symmetrical **reversible** connector that fits cleanly either way up while remaining backward compatible via adapters.",
      },
      {
        id: "data-transmission-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parity-checksum-echo",
        question:
          "An `8`-bit byte `11001010` (`4` ones) is sent over an **Even Parity** link. Electrical interference corrupts **some** bits. Which received byte WILL trigger an Even Parity error alert?",
        options: ["00001010", "11011010", "11111010", "11000110"],
        answerIndex: 1,
        hints: [
          "Even Parity ONLY triggers an error when the received byte has an **odd** total number of `1`s!",
          "Count the `1`s in each candidate: `2`, `6`, `4`, vs `5`.",
        ],
        explanation:
          "`11011010` has **five** `1`s (`1` bit flipped), which is odd — so Even Parity catches it! In contrast, `00001010` (`2` ones, two bits flipped), `11111010` (`6` ones, two bits flipped), and `11000110` (`4` ones, two adjacent bits swapped) all have an **even** count of `1`s and slip past undetected!",
      },
      {
        id: "data-transmission-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parity-checksum-echo",
        question:
          "Three `8`-bit data bytes and an **Odd Parity** byte are received (columns `Bit 1` to `Bit 8` from left to right):\n\n" +
          "| Row | B1 | B2 | B3 | B4 | B5 | B6 | B7 | B8 |\n" +
          "|---|---|---|---|---|---|---|---|---|\n" +
          "| Byte 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |\n" +
          "| Byte 2 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |\n" +
          "| Byte 3 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |\n" +
          "| Parity | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |\n\n" +
          "Every valid row and column must have an **odd** number of `1`s. Which exact bit was corrupted?",
        options: ["Byte 3, Bit 3", "Byte 3, Bit 6", "Parity, Bit 6", "Byte 2, Bit 6"],
        answerIndex: 1,
        hints: [
          "Warning: this system uses **Odd Parity** — valid rows and columns have `1, 3, 5, ...` ones, whereas an **even** count (`0, 2, 4...`) is an ERROR!",
          "Check row totals (`1, 3, 2, 3`) and column totals (`1, 1, 3, 1, 1, 0, 1, 1`). Remember `0` is EVEN!",
        ],
        explanation:
          "Under **Odd Parity**, every row and column needs an odd count of `1`s. **Byte 3** has `2` ones (even ✗), and **Bit 6** column (`0, 0, 0, 0`) has `0` ones (`0` is even ✗!). Their intersection is **Byte 3, Bit 6** — flipping it from `0` to `1` restores both Byte 3 (`3` ones) and Bit 6 (`1` one) to odd parity!",
      },
      {
        id: "data-transmission-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parity-checksum-echo",
        question:
          "Even a **2D Parity Block** cannot detect EVERY multi-bit transmission error. Which specific `4`-bit corruption pattern inside a parity block goes **completely undetected** by both row and column parity checks?",
        options: [
          "Three bits flipping in Byte 1 and one bit flipping in Byte 2",
          "Four bits flipping in the exact same row",
          "Four bits flipping at the four corners of a rectangle (two rows × two columns)",
          "Four consecutive bits flipping in Column 1",
        ],
        answerIndex: 2,
        hints: [
          "For BOTH row checks AND column checks to be fooled, every affected row must suffer an **even** number of flips AND every affected column must suffer an **even** number of flips!",
          "What happens if `(r1, c1), (r1, c2), (r2, c1), (r2, c2)` all flip?",
        ],
        explanation:
          "If four bits flip at the corners of a **rectangle** `(r1, c1), (r1, c2), (r2, c1), (r2, c2)`, row `r1` has `2` flips, row `r2` has `2` flips, column `c1` has `2` flips, and column `c2` has `2` flips — every single row and column parity stays valid! (Four flips in one row would still break `4` separate column checks!)",
      },
      {
        id: "data-transmission-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question:
          "A complete `13`-digit ISBN-13 code `9 7 8 0 5 2 1 6 8 0 4 6 2` is scanned at a library desk. How does the computer verify whether all `13` digits form a valid ISBN-13?",
        options: [
          "It counts whether there is an odd number of digit 9s across the 13-digit barcode before accepting the book",
          "It sums the 7 odd-positioned digits plus 3 times the sum of the 6 even-positioned digits, and checks that the total MOD 10 equals 0",
          "It adds all 13 digits together with equal weight of 1 and checks whether the unweighted sum is an even number",
          "It echoes all 13 scanned digits back to the publisher's remote web server over an ARQ timeout link for verification",
        ],
        answerIndex: 1,
        hints: [
          "Positions `1, 3, 5, 7, 9, 11, 13` get weight `1`; positions `2, 4, 6, 8, 10, 12` get weight `3`.",
          "Remember how the `13`th digit (`10 − r`) was chosen in the first place!",
        ],
        explanation:
          "Because the `13`th check digit (at odd position `13`, weight `1`) was chosen as `10 − (12-digit weighted sum MOD 10)`, adding it into `(sum of all 7 odd positions) + 3 × (sum of all 6 even positions)` produces an exact multiple of `10` (`Total MOD 10 = 0`) whenever the ISBN-13 is valid (`35 + 2 + 63 = 100`).",
      },
      {
        id: "data-transmission-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question: "Which of the following errors CANNOT be detected by a check digit on an order form?",
        options: [
          "Typing a single wrong digit such as 7 instead of 4 inside an item code while keeping the original check digit",
          "Accidentally omitting one digit from the middle of a 10-digit product code before submitting the order form",
          "Swapping two neighbouring digits from 38 to 83 (a transposition error) in a weighted barcode number",
          "Accidentally typing a different customer's valid account number along with that customer's matching check digit",
        ],
        answerIndex: 3,
        hints: [
          "Remember: check digits are a **validation** check (is this a mathematically valid code?), NOT a mind-reader!",
          "If Customer B's account number is genuinely valid, will its check digit pass the formula?",
        ],
        explanation:
          "A check digit is a **validation** rule: it catches mistyped digits, adjacent transpositions, and omitted digits, **but if someone enters another valid code whose check digit matches**, the mathematical formula passes completely! Verification (visual check) is needed to spot the wrong valid code.",
      },
      {
        id: "data-transmission-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "check-digits-arq",
        question:
          "A `4`-digit code `4 1 5 2` uses a **Modulo-11** check digit calculated as follows: multiply the four digits from left to right by weights `5, 4, 3, 2`, add the products, find the remainder when divided by `11`, and subtract that remainder from `11`. What is the check digit?",
        options: ["7", "10 (X)", "1", "4"],
        answerIndex: 2,
        hints: [
          "Compute `4×5 + 1×4 + 5×3 + 2×2`.",
          "`20 + 4 + 15 + 4 = 43`. Now find `43 MOD 11`, and don't forget to subtract the remainder from `11`!",
        ],
        explanation:
          "Weighted sum = `4×5 + 1×4 + 5×3 + 2×2 = 20 + 4 + 15 + 4 = 43`. Dividing `43` by `11` gives `3` remainder **`10`** (`3 × 11 = 33`, `43 − 33 = 10`). Subtracting the remainder from `11` gives `11 − 10 = 1`! (`10 (X)` is the trap if you stop at the remainder without subtracting from `11`.)",
      },
      {
        id: "data-transmission-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question:
          "In an **ARQ** system, Packet 7 arrives at the receiver intact, so the receiver sends back a **positive acknowledgement (ACK)** — but interference destroys that ACK on its way back to the sender! What happens next?",
        options: [
          "The sender's timeout expires without seeing the ACK, so the sender automatically retransmits Packet 7",
          "Packet 7 is converted into an echo check",
          "The router generates a fake positive ACK using Odd Parity",
          "The connection crashes permanently because the receiver already closed its buffer",
        ],
        answerIndex: 0,
        hints: [
          "From the sender's point of view, can it tell the difference between 'Packet 7 was lost' and 'ACK 7 was lost'?",
          "What does the sender always do when its timeout expires before a positive ACK arrives?",
        ],
        explanation:
          "Because the **positive acknowledgement** never reached the sender before the **timeout** expired, the sender assumes Packet 7 failed and **automatically retransmits Packet 7** (the receiver sees duplicate sequence `#7`, discards the duplicate payload, and re-sends the positive ACK!).",
      },
      {
        id: "data-transmission-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question: "Why do practical **ARQ** protocols enforce a **pre-set maximum number of retransmission attempts** rather than retrying forever?",
        options: [
          "Because parity bits inside network interface cards wear out permanently after three error-checking calculations",
          "Because routers automatically delete all stored IPv4 routing entries after five seconds of continuous traffic",
          "Because packet sequence numbers in the header only use 2 bits and therefore cannot count beyond 3 in binary",
          "So that if a network link is dead or unplugged, the sender stops resending endlessly and reports a connection timeout error",
        ],
        answerIndex: 3,
        hints: [
          "Imagine unplugging your Ethernet cable mid-download.",
          "Should your laptop freeze forever resending Packet 1 millions of times?",
        ],
        explanation:
          "If a link is completely severed or the server is offline, no positive acknowledgement will ever arrive. A **retry limit** prevents an infinite loop of hopeless retransmissions and lets the software notify the user that the transmission failed.",
      },
      {
        id: "data-transmission-m3-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question:
          "Which comparison accurately matches **when** each error-checking technique is used in CIE `0478`?",
        options: [
          "Check Digit → human data entry; Checksum & Parity → transmitted blocks/bytes; ARQ → acknowledgement + timeout retransmission",
          "Check Digit → CPU internal bus skew; Checksum → keyboard double-entry verification; ARQ → barcode label printing",
          "Check Digit → router hop counting; Checksum → USB port voltage-change detection; ARQ → lossy audio compression",
          "Check Digit → round-trip echo check; Checksum → simplex link direction control; ARQ → single-byte odd parity",
        ],
        answerIndex: 0,
        hints: [
          "Match each tool to its exact job: human typing/barcodes vs network byte/block corruption vs automatic resending.",
          "Eliminate any option that mixes hardware voltage or compression with error checking.",
        ],
        explanation:
          "**Check digits** validate typed/scanned codes (ISBN/barcodes) at entry; **Parity** and **Checksums** detect bit/block corruption during transmission; and **ARQ** is the protocol using acknowledgements and timeouts to retransmit corrupted or lost packets.",
      },
      {
        id: "data-transmission-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "packets-packet-switching",
        question:
          "A compressed server log file is `200 KiB` in size and must be transmitted in packets whose **maximum payload** is `64 KiB` each. How many packets are sent, and how much payload data is carried in the **final** packet?",
        options: [
          "3 packets, with the leftover 8 KiB discarded as buffer overflow",
          "3 packets, with the final packet stretched to carry 72 KiB",
          "4 packets, with the final packet carrying the remaining 8 KiB",
          "4 packets, with every single packet forced to carry exactly 64 KiB of real data",
        ],
        answerIndex: 2,
        hints: [
          "Check how much data `3` full `64 KiB` packets can carry: `3 × 64 = 192 KiB`.",
          "Since `200 KiB > 192 KiB`, you cannot discard the leftover data — an extra partial packet is needed!",
        ],
        explanation:
          "Three full packets hold `3 × 64 = 192 KiB`, leaving `200 − 192 = 8 KiB` that must travel in a **`4`th packet** carrying `8 KiB` of payload. A common exam trap is rounding `200 ÷ 64 = 3.125` *down* to `3` packets or cramming `72 KiB` above the `64 KiB` payload limit.",
      },
      {
        id: "data-transmission-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "transmission-methods",
        question:
          "A serial telemetry sensor transmits `1` bit per clock cycle at a constant bit rate of `8192 bits per second`. Ignoring packet overhead, how many seconds does it take to transmit a `4 KiB` data file (`1 KiB = 1024 bytes`, `1 byte = 8 bits`)?",
        options: ["0.5 seconds", "2 seconds", "32 seconds", "4 seconds"],
        answerIndex: 3,
        hints: [
          "Convert `4 KiB` into **bytes** first (`4 × 1024 = 4096 bytes`), then into **bits** (`× 8`).",
          "Divide the total number of bits (`32,768`) by the serial bit rate (`8192 bits/s`).",
        ],
        explanation:
          "`4 KiB = 4 × 1024 = 4096 bytes`, which equals `4096 × 8 = 32,768 bits`. Dividing by `8192 bits per second` gives `32,768 ÷ 8192 = 4 seconds`. The trap answer `0.5 seconds` comes from dividing `4096 bytes` by `8192 bits/s` while forgetting to convert bytes into bits (`× 8`)!",
      },
      {
        id: "data-transmission-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question:
          "Which pairing correctly identifies ONE genuine **benefit** and ONE genuine **drawback** of a standard USB 2.0 interface according to CIE `0478`?",
        options: [
          "Benefit: 50-metre passive cable reach; Drawback: requires manual jumper switches to load drivers",
          "Benefit: backward compatibility and automatic driver loading; Drawback: slower than internal buses and ~5 m passive cable limit",
          "Benefit: sends 32 bits simultaneously in parallel; Drawback: cannot supply any DC power to small devices",
          "Benefit: removes the need for OS device drivers completely; Drawback: transmits strictly in simplex mode",
        ],
        answerIndex: 1,
        hints: [
          "Eliminate any choice claiming USB is parallel, simplex-only, driverless, or works passively over `50` metres.",
          "Check the exact CIE `0478` USB benefits vs drawbacks table.",
        ],
        explanation:
          "Standard USB provides **backward compatibility**, **automatic plug-and-play driver loading**, `+5V` power, and industry-wide support, while its key drawbacks are a **~`5`-metre passive cable limit** and lower transfer speeds than dedicated internal motherboard buses. Calling USB parallel or driverless is a frequent exam misconception.",
      },
      {
        id: "data-transmission-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parity-checksum-echo",
        question:
          "During transmission of an **Even Parity Block**, electrical noise flips **two bits in the exact same row** (`Byte 2, Bit 3` and `Byte 2, Bit 7`). How does the 2D Parity Block respond?",
        options: [
          "Byte 2's row parity still passes, but Columns 3 and 7 both fail parity — detecting an error without pinpointing which row failed",
          "Both Byte 2's row parity and Columns 3 and 7 remain valid, so the 2-bit error slips past completely undetected",
          "Byte 2's row parity fails alongside Columns 3 and 7, allowing the receiver to auto-correct both flipped bits immediately",
          "Only Byte 2's row parity fails while all eight column checks remain valid, flagging an uncorrectable single-row fault",
        ],
        answerIndex: 0,
        hints: [
          "Count how many flips hit **Byte 2** (an even number: `2` flips!) versus how many flips hit **Column 3** (`1` flip) and **Column 7** (`1` flip).",
          "If two columns fail parity but ZERO rows fail parity, can the receiver tell which row held the two errors?",
        ],
        explanation:
          "Because `2` bits flipped inside Byte 2, its horizontal count of `1`s stays even, so **Byte 2 passes** row parity. However, Column 3 and Column 7 each suffer `1` flip (odd), so **both columns fail** — detecting that corruption occurred, though the receiver cannot tell *which* row failed and must request retransmission! A common trap is assuming `2` flips in one row go completely undetected as they would with single-byte parity.",
      },
      {
        id: "data-transmission-m3-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question:
          "A library system appends a **Modulo-11** check character to `4`-digit member IDs using positional weights `5, 4, 3, 2` from left to right and computing `11 − (Weighted Sum MOD 11)` (recording `11` as `'0'` and `10` as `'X'`). Which single check character is appended to member ID `3 2 1 4`?",
        options: ["1", "0", "9", "X"],
        answerIndex: 3,
        hints: [
          "Compute the weighted sum: `3×5 + 2×4 + 1×3 + 4×2`.",
          "Find `34 MOD 11`, subtract the remainder from `11`, and check the special symbol rule for `10`!",
        ],
        explanation:
          "Weighted sum = `3×5 + 2×4 + 1×3 + 4×2 = 15 + 8 + 3 + 8 = 34`. Dividing by `11` gives `34 = 3 × 11 + 1`, so remainder `r = 1`. Subtracting from `11` yields `11 − 1 = 10`, which Modulo-11 encodes as the single character **`X`**. Stopping at remainder `1` without subtracting from `11` is the classic exam trap.",
      },
    ],
  },
  {
    id: "data-transmission-m4",
    title: "Data Transmission MCQ Paper 4 — Networks, USB & Error Checks",
    questions: [
      {
        id: "data-transmission-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "packets-packet-switching",
        question: "What is carried inside the **payload** section of a standard CIE `0478` data packet, and roughly how large is it?",
        options: [
          "The sender and destination IP addresses, typically around 64 bytes",
          "The end-of-packet marker and CRC error check, typically around 64 bits",
          "The actual user data slice being transmitted, typically around 64 KiB",
          "The hop limit and router forwarding table, typically around 64 MiB",
        ],
        answerIndex: 2,
        hints: ["Think of a cargo ship: the header is the shipping manifest and the payload is the cargo."],
        explanation:
          "The **payload** holds the actual **user data** (the slice of the file, email, webpage, or audio stream) and is typically around **`64 KiB`** in CIE `0478`. A common trap is confusing the payload with routing metadata in the header or the CRC in the trailer.",
      },
      {
        id: "data-transmission-m4-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question:
          "Why does the Internet rely on **packet switching** instead of reserving one dedicated continuous communication circuit for every user?",
        options: [
          "Many users can share trunk lines efficiently and traffic automatically routes around congested or failed links",
          "Packet switching guarantees zero latency and ensures every packet arrives in strict chronological order",
          "Dedicated circuits are physically unable to carry binary 0s and 1s across copper or fibre cables",
          "Packet switching removes the need for routers, IP addresses, or error-checking trailers completely",
        ],
        answerIndex: 0,
        hints: [
          "Think about what happens to a reserved phone line during moments of silence or if one cable snaps.",
          "Packet switching actually *allows* out-of-order arrival — so eliminate choices claiming strict arrival order.",
        ],
        explanation:
          "**Packet switching** interleaves traffic from millions of users on shared lines and lets **routers** steer around broken or busy cables dynamically. Claiming packet switching gives zero latency or strict arrival order is a classic exam misconception — reordering delay is actually a *drawback* of packet switching.",
      },
      {
        id: "data-transmission-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question:
          "An `8 MiB` high-resolution video clip is split into data packets that each hold exactly `128 KiB` of payload (`1 MiB = 1024 KiB`). How many packets are created?",
        options: ["128", "62", "32", "64"],
        answerIndex: 3,
        hints: [
          "Convert `8 MiB` into `KiB` using `1 MiB = 1024 KiB`: `8 × 1024 = 8192 KiB`.",
          "Divide `8192 KiB` by `128 KiB` (tip: `1024 ÷ 128 = 8`, then multiply by `8`!).",
        ],
        explanation:
          "`8 MiB = 8 × 1024 = 8192 KiB`. Dividing by `128 KiB` per packet gives `8192 ÷ 128 = 64` packets. A common trap is assuming `64 KiB` per packet out of habit (which would give `128` packets) or using `1000 KiB` per `MiB` instead of `1024 KiB` (leading toward `62`).",
      },
      {
        id: "data-transmission-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question: "What is the specific purpose of the **end-of-packet marker** stored inside a packet's **trailer**?",
        options: [
          "To instruct every intermediate router to subtract one from the packet's hop counter",
          "To signal to the receiving device exactly where the current packet finishes in the bit stream",
          "To inform the receiving operating system which packet sequence number arrives next",
          "To trigger a +5V voltage change on the receiver's USB data pair before reassembly",
        ],
        answerIndex: 1,
        hints: [
          "Packets travel as continuous streams of `0`s and `1`s along serial network links.",
          "How does the receiver tell where Packet 1 ends and Packet 2 begins?",
        ],
        explanation:
          "The **end-of-packet marker** in the trailer marks the exact boundary where one packet finishes so the receiver can cleanly separate consecutive packets. Students often confuse this trailer item with the **hop counter** or **sequence number**, which both reside in the **packet header**.",
      },
      {
        id: "data-transmission-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "transmission-methods",
        question: "Which statement gives the exact CIE `0478` definition of **parallel** data transmission?",
        options: [
          "One bit is sent at a time sequentially down a single wire in one direction only",
          "Data travels in both directions down a single fibre strand, taking turns one byte at a time",
          "Packets travel independently across multiple Internet routers and are reordered by sequence number",
          "Multiple bits are transmitted simultaneously across several separate parallel wires or channels",
        ],
        answerIndex: 3,
        hints: ["CIE mark schemes check for two key ideas: how many bits/wires AND whether they travel at the same time."],
        explanation:
          "**Parallel** transmission sends **multiple bits** (such as `8`, `16`, `32`, or `64` bits) **simultaneously** across **several wires/channels**. A common exam mistake is omitting the word **simultaneously** or confusing parallel wires with multi-route packet switching.",
      },
      {
        id: "data-transmission-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question:
          "A weather station `40` metres away from a school science lab transmits temperature readings **strictly one way** from the probe to a wall-mounted data logger along a single cable. Which transmission combination is best suited here?",
        options: [
          "Simplex serial transmission",
          "Simplex parallel transmission",
          "Half-duplex serial transmission",
          "Full-duplex parallel transmission",
        ],
        answerIndex: 0,
        hints: [
          "Data travels strictly from the probe to the logger with no return messages → which direction mode?",
          "Over `40` metres, would you choose `1` wire (`serial`) or `8+` wires (`parallel`)?",
        ],
        explanation:
          "One-way-only transmission is **simplex**, and over a `40`-metre distance **serial** transmission avoids **data skew**, crosstalk, and costly multi-wire cabling. Selecting **simplex parallel** is a classic trap because parallel wires skew severely beyond `1–2` metres.",
      },
      {
        id: "data-transmission-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question: "Why does **data skew** become increasingly severe as the length of a **parallel** cable increases?",
        options: [
          "Longer multi-wire copper cables automatically switch from parallel mode into half-duplex radio mode",
          "Routers positioned along a long parallel ribbon cable scramble the sequence numbers inside every byte",
          "Small physical variations between separate wires make bits drift further out of synchronisation over distance",
          "Parallel cables lose their +5V DC supply rail beyond two metres so odd-numbered bits stop travelling",
        ],
        answerIndex: 2,
        hints: [
          "Think about `8` runners sprinting `10` metres vs running `5` kilometres side-by-side.",
          "Small speed variations between copper conductors accumulate over distance.",
        ],
        explanation:
          "No two copper wires have perfectly identical length, capacitance, and resistance. Over longer distances, tiny propagation-speed differences grow until bits from one byte slip into the next clock cycle (**data skew**). Confusing timing drift (**data skew**) with electromagnetic interference (**crosstalk**) is a frequent CIE slip.",
      },
      {
        id: "data-transmission-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question: "Besides avoiding data skew, why is a `15`-metre **serial** cable significantly cheaper and thinner than a `15`-metre `8`-bit **parallel** cable?",
        options: [
          "Serial cables use plastic string rather than metal conductors because they carry no electrical signal",
          "Serial cables require far fewer internal copper wires instead of eight or more separate shielded data conductors",
          "Serial cables never require any external insulating jacket or error-detection protocols over distance",
          "Serial cables transmit data strictly in half-duplex mode, cutting the required cable length in half",
        ],
        answerIndex: 1,
        hints: [
          "Count how many data conductors must run the full `15` metres in each cable type.",
          "More copper conductors mean higher material cost, thicker insulation, and bulkier connectors.",
        ],
        explanation:
          "Because **serial** transmission sends bits sequentially down a single data channel (typically one wire or twisted pair) rather than `8+` separate data wires, long serial cables use far less copper and are much **thinner and cheaper**. Claiming serial needs no error checking is a common misconception.",
      },
      {
        id: "data-transmission-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "usb-interface",
        question: "In a classic `4`-wire shielded USB cable, which wire colours provide **`+5V` DC power** and **Earth / Ground** respectively?",
        options: [
          "Red for +5V power, and Black for Earth / Ground",
          "White for +5V power, and Green for Earth / Ground",
          "Green for +5V power, and Black for Earth / Ground",
          "Red for +5V power, and White for Earth / Ground",
        ],
        answerIndex: 0,
        hints: ["Red and Black are standard DC power colours; White and Green form the twisted data pair."],
        explanation:
          "Inside a standard `4`-wire USB cable, the **Red** wire supplies **`+5V` DC power (`VBUS`)** and the **Black** wire provides **Earth / Ground (`GND`)**, while **White (`D−`)** and **Green (`D+`)** carry serial data. Mixing up the power pair with the White/Green data pair is a common recall error.",
      },
      {
        id: "data-transmission-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question: "Which sequence lists the **exact CIE `0478` order of events** when a USB mouse is plugged into a running computer?",
        options: [
          "OS prompts for driver → Mouse flashes ROM → Voltage change is generated on the power line",
          "Device driver loads first → Computer reboots into BIOS → USB cable switches from parallel to serial",
          "Mouse sends an echo check → Router assigns an IP address → OS creates a parity block for the port",
          "Voltage change detected on data wires → Device automatically recognised → Matching device driver searched for and loaded",
        ],
        answerIndex: 3,
        hints: [
          "What electrical event happens the *very instant* the plug touches the socket?",
          "Recognition must happen *before* the operating system knows which device driver to look up!",
        ],
        explanation:
          "USB plug-and-play follows three exact CIE steps: (1) a small **change in voltage** on the data wires alerts the host, (2) the peripheral is **automatically recognised**, and (3) the OS searches for and loads the matching **device driver** (or prompts installation). Loading a driver *before* identifying the device is logically impossible.",
      },
      {
        id: "data-transmission-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question:
          "A USB cable powers a wired optical mouse directly without a wall plug, yet a large office laser printer connected by USB still requires its own mains power lead. Why?",
        options: [
          "USB ports automatically shut off their Red power wire whenever a printer driver is detected",
          "Standard USB supplies low-wattage +5V DC power suited to small peripherals, not high-wattage printer heaters",
          "Laser printers use simplex parallel USB cables that omit both the Red power wire and Black ground wire",
          "Standard USB ports only supply power while the computer is switched completely off in standby mode",
        ],
        answerIndex: 1,
        hints: [
          "Compare the electrical power drawn by a tiny mouse LED versus a laser printer's hot fuser unit.",
          "Recall what voltage standard USB provides: `+5V` DC for low-wattage devices.",
        ],
        explanation:
          "Classic USB ports deliver low-wattage **`+5V` DC** power, which is ideal for mice, keyboards, flash drives, and phone charging, but far below the high mains wattage needed by a laser printer's fuser and motors. A common exam mistake is writing vaguely that USB powers *every* peripheral without qualification.",
      },
      {
        id: "data-transmission-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question:
          "A student examines a cut-open classic USB 2.0 cable, counts `4` internal copper wires, and concludes: *'USB must use 4-bit parallel transmission!'* Why is the student mistaken?",
        options: [
          "Because all four internal wires carry +5V DC power while data actually travels wirelessly over Bluetooth",
          "Because USB uses 8-bit parallel transmission by doubling each of the four wires into two bits",
          "Because two wires carry +5V power and Ground, while the remaining twisted pair (D+ and D−) transmits serial data one bit at a time",
          "Because three wires carry simplex parity bits and only the fourth wire transmits packet headers",
        ],
        answerIndex: 2,
        hints: [
          "Remember what each of the `4` wires (`Red`, `Black`, `White`, `Green`) actually carries!",
          "Do `D+` and `D−` carry two independent parallel bits, or one differential serial signal?",
        ],
        explanation:
          "In a `4`-wire USB cable, Red and Black carry **`+5V` power** and **Ground**, and White (`D−`) + Green (`D+`) work together as a single differential twisted pair carrying **asynchronous serial** data (`1` bit at a time). Assuming `4` wires means `4`-bit parallel is a classic hardware misconception.",
      },
      {
        id: "data-transmission-m4-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "parity-checksum-echo",
        question:
          "A `7`-bit ASCII value `1000101` is placed into an `8`-bit byte using **Even Parity**, with the parity bit in the **leftmost** (most significant) position (`_1000101`). Which `8`-bit byte is transmitted?",
        options: ["01000101", "10001011", "01111010", "11000101"],
        answerIndex: 3,
        hints: ["Count how many `1`s are in `1000101`, then choose the leftmost bit (`0` or `1`) to make the total count even."],
        explanation:
          "`1000101` has **three** `1`s (`3` is odd). Under **Even Parity**, we must make the total count of `1`s even (`4`), so we set the leftmost MSB parity bit to **`1`**, producing **`11000101`**. Watch the two traps: `01000101` gives Odd Parity (`3` ones), and `10001011` places the parity bit on the wrong (rightmost) end!",
      },
      {
        id: "data-transmission-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question:
          "Byte `10110010` (`4` ones, Even Parity) suffers a **bit transposition** during transmission so adjacent bits `01` swap to `10`, arriving as `10110100`. Why does the single parity check fail to raise an alert?",
        options: [
          "Swapping a 0 and a 1 keeps the total count of 1-bits unchanged at 4 (still even), so parity appears valid",
          "Single parity checks only inspect the rightmost four bits and ignore changes in the upper nibble",
          "Transposing two bits automatically repairs the payload checksum inside the packet trailer",
          "Even Parity only triggers an error when all eight bits of the byte become 1s simultaneously",
        ],
        answerIndex: 0,
        hints: [
          "Count the `1`s in the original byte `10110010` and in the received byte `10110100`.",
          "A bit swap (`01 → 10`) is really **two** simultaneous bit flips: one `0→1` and one `1→0`!",
        ],
        explanation:
          "Transposing `01 → 10` flips **two** bits in opposite directions, leaving the total count of `1`s identical (`4` ones — still even!). Because single-byte parity only checks whether the count of `1`s is even or odd, any bit swap or even number of flips goes **undetected**. Thinking parity tracks *bit positions* is a common misconception.",
      },
      {
        id: "data-transmission-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question:
          "A greenhouse controller receives three `5`-bit telemetry registers (`Reg 1` to `Reg 3`) followed by a vertical **Even Parity** row (`C1` to `C5` from left to right):\n\n" +
          "| Register | C1 | C2 | C3 | C4 | C5 |\n" +
          "|---|---|---|---|---|---|\n" +
          "| Reg 1 | 1 | 0 | 1 | 1 | 0 |\n" +
          "| Reg 2 | 0 | 1 | 1 | 0 | 0 |\n" +
          "| Reg 3 | 1 | 1 | 0 | 1 | 1 |\n" +
          "| Parity | 0 | 0 | 0 | 1 | 1 |\n\n" +
          "Identify the exact `(Register, Column)` coordinate of the single flipped bit.",
        options: ["Reg 1, C1", "Reg 3, C4", "Reg 1, C4", "Parity, C4"],
        answerIndex: 2,
        hints: [
          "Count `1`s across each horizontal row: only ONE row has an odd number of `1`s!",
          "Count `1`s down every vertical column (`C1` through `C5`, including the Parity row) to find the single odd column.",
        ],
        explanation:
          "Under **Even Parity**, **Reg 1** (`1 0 1 1 0`) has `3` ones (odd ✗), while Reg 2 (`2`), Reg 3 (`4`), and Parity (`2`) are all even. Down the columns, **C4** (`1, 0, 1, 1`) has `3` ones (odd ✗), whereas columns `C1, C2, C3, C5` each have `2` ones. Their intersection is **Reg 1, C4**! A common slip is forgetting to include the bottom Parity row when summing columns.",
      },
      {
        id: "data-transmission-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parity-checksum-echo",
        question:
          "A company backs up a `50 MiB` database nightly across a congested WAN link. Why is a **checksum** far more suitable than an **echo check** for detecting transmission corruption on this transfer?",
        options: [
          "A checksum automatically encrypts the database and repairs every corrupted byte locally without retransmission",
          "A checksum sends only a tiny block value checked on arrival, whereas an echo check doubles traffic and hides which leg failed",
          "An echo check only validates 7-bit ASCII characters and cannot check binary files larger than a single 64 KiB packet",
          "A checksum physically shields copper and fibre-optic cables so electrical interference can never flip bits in transit",
        ],
        answerIndex: 1,
        hints: [
          "Compare how much extra data travels across the congested WAN in each method.",
          "Recall the two CIE drawbacks of an echo check: doubled traffic AND outward-vs-return ambiguity.",
        ],
        explanation:
          "A **checksum** transmits only a tiny mathematical value alongside each block so the receiver can recalculate and spot corruption immediately. By contrast, an **echo check** bounces all `50 MiB` back (`100 MiB` total traffic) AND still cannot determine whether corruption happened going out or coming back. Claiming checksums *prevent* or *auto-repair* bit flips is a common trap.",
      },
      {
        id: "data-transmission-m4-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "check-digits-arq",
        question: "Which human mistake is an example of a **phonetic error** that a weighted **check digit** is designed to detect?",
        options: [
          "Typing `14` ('fourteen') instead of `40` ('forty') while entering a code read aloud over the phone",
          "Swapping two neighbouring digits from `62` to `26` while typing quickly on a numeric keypad",
          "Leaving out the sixth digit of a ten-digit customer reference number on an online form",
          "Electrical noise on a Wi-Fi channel flipping two bits inside a transmitted binary byte",
        ],
        answerIndex: 0,
        hints: ["Think of sound-alike spoken numbers (`13`/`30`, `14`/`40`, `15`/`50`)."],
        explanation:
          "A **phonetic error** occurs when dictated sound-alike numbers — such as `'fourteen'` (`14`) and `'forty'` (`40`) — are confused during data entry. Swapping `62→26` is a **transposition error**, dropping a digit is an **omission error**, and Wi-Fi bit flips are **transmission errors** (not human entry errors).",
      },
      {
        id: "data-transmission-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question:
          "Using the standard **ISBN-13** algorithm (`(sum of odd positions 1,3,5,7,9,11) + 3 × (sum of even positions 2,4,6,8,10,12)`, take `r = Total MOD 10`, check digit is `0` if `r = 0` else `10 − r`), calculate the `13`th check digit for `9 7 8 1 8 4 7 6 2 1 1 5`.",
        options: ["7", "1", "3", "5"],
        answerIndex: 2,
        hints: [
          "Odd positions (`1,3,5,7,9,11`): `9 + 8 + 8 + 7 + 2 + 1 = 35`.",
          "Even positions (`2,4,6,8,10,12`): `7 + 1 + 4 + 6 + 1 + 5 = 24`; multiply by `3` (`72`), add `35 + 72 = 107`, then compute `10 − (107 MOD 10)`.",
        ],
        explanation:
          "Odd-position sum = `35`; even-position sum = `24`, and `24 × 3 = 72`. Total = `35 + 72 = 107`, so `107 MOD 10 = 7`, and `10 − 7 = 3`. Watch two major traps: choosing **`7`** forgets the `10 − r` subtraction, while choosing **`1`** comes from multiplying the *odd* positions by `3` instead of the *even* positions (`3×35 + 24 = 129`, `10 − 9 = 1`)!",
      },
      {
        id: "data-transmission-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "check-digits-arq",
        question:
          "A network engineer misconfigures an **ARQ** link so the sender's **timeout** interval is *shorter* than the normal round-trip time needed for a packet and its positive acknowledgement to travel back and forth. What problem will occur?",
        options: [
          "Every packet trailer will automatically switch from CRC error checking to an ISBN-13 check digit",
          "The receiver will stop checking packets for bit errors and accept corrupted payloads blindly",
          "The sender will wait forever for a negative acknowledgement and freeze after sending Packet 1",
          "The timeout will expire before healthy positive acknowledgements return, triggering needless duplicate retransmissions and congestion",
        ],
        answerIndex: 3,
        hints: [
          "Trace what happens when a packet arrives safely, the receiver sends a positive ACK, and the sender's timer runs out while that ACK is still halfway back!",
          "Does the sender know a healthy ACK is still in flight?",
        ],
        explanation:
          "If the **timeout** is shorter than the round-trip travel time, the timer fires *before* valid positive acknowledgements can arrive back at the sender. The sender repeatedly assumes packets were lost and floods the link with **unnecessary duplicate retransmissions**. Conversely, setting the timeout *too long* wastes time waiting when real packet loss occurs.",
      },
      {
        id: "data-transmission-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "check-digits-arq",
        question:
          "Why does the **ISBN-13** check-digit algorithm multiply alternating positions by different weights (`×1` and `×3`) instead of simply adding all `12` digits together with equal weight `1`?",
        options: [
          "Equal weights would make the sum too small to divide by 10 using integer arithmetic",
          "With equal weights of 1, swapping any two adjacent digits leaves the sum unchanged, so transposition errors would never be caught",
          "Multiplying even positions by 3 converts the barcode into binary Even Parity automatically",
          "Alternating weights allow the barcode scanner to repair missing digits without re-scanning the label",
        ],
        answerIndex: 1,
        hints: [
          "Compare `8 + 2` versus `2 + 8` (equal weights) against `8×1 + 2×3` versus `2×1 + 8×3` (alternating weights)!",
          "Which classic human typing error swaps two neighbouring digits?",
        ],
        explanation:
          "Because addition is commutative (`a + b = b + a`), an unweighted check digit would NEVER detect **transposition errors** (swapping adjacent digits). Giving neighbouring positions distinct weights (`1` and `3`) changes the weighted sum whenever almost any adjacent pair is swapped (`8×1 + 2×3 = 14` vs `2×1 + 8×3 = 26`). Check digits detect errors — they do not auto-repair omitted digits.",
      },
    ],
  },
  {
    id: "data-transmission-m5",
    title: "Data Transmission MCQ Paper 5 — Calculations, Scenarios & Diagnostics",
    questions: [
      {
        id: "data-transmission-m5-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question:
          "Four packets arrive at a destination computer in the order `(Seq 4: ION)`, `(Seq 2: NSM)`, `(Seq 1: TRA)`, `(Seq 3: ISS)`, and **Packet 3 fails its trailer CRC check**. What must the receiver do before displaying the complete word?",
        options: [
          "Display `IONNSMTRAISS` immediately because all four packets arrived before their hop limits reached zero",
          "Request retransmission of Packet 3, then reorder all four error-free payloads by sequence number `1→2→3→4` to form `TRANSMISSION`",
          "Discard Packets 1, 2, and 4 immediately and ask every intermediate router to open a dedicated circuit line",
          "Invert the corrupted bits of Packet 3 using a single Odd Parity bit and assemble the text without resending",
        ],
        answerIndex: 1,
        hints: [
          "Packets 1, 2, and 4 passed their CRC check — only Packet 3 is corrupted.",
          "Once Packet 3 arrives error-free, which header field guides the final reassembly order?",
        ],
        explanation:
          "The receiver keeps intact packets (`1, 2, 4`), requests **retransmission of only corrupted Packet 3**, and then sorts all four valid payloads by their **packet sequence numbers** (`1→2→3→4`) to reconstruct **`TRANSMISSION`**. A common misconception is thinking one corrupted packet forces the entire file to be discarded or that a single parity bit can auto-repair a CRC failure.",
      },
      {
        id: "data-transmission-m5-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "packets-packet-switching",
        question:
          "A `3 MiB` presentation is split into packets where each packet holds `64 KiB` of payload PLUS `128 bytes` of combined header and trailer overhead (`1 MiB = 1024 KiB`, `1 KiB = 1024 bytes`). What is the **total header and trailer overhead** across all packets in `KiB`?",
        options: ["3 KiB", "48 KiB", "12 KiB", "6 KiB"],
        answerIndex: 3,
        hints: [
          "First find the packet count: `3 MiB = 3 × 1024 = 3072 KiB`; divide `3072 ÷ 64 = 48` packets.",
          "Multiply `48` packets by `128 bytes`, then divide by `1024 bytes/KiB` (shortcut: `128 bytes = 1/8 KiB`!).",
        ],
        explanation:
          "`3 MiB = 3 × 1024 = 3072 KiB`, which splits into `3072 ÷ 64 = 48` packets. Multiplying `48 × 128 bytes` gives `6144 bytes`, and dividing by `1024` gives **`6 KiB`** of total overhead. Watch the traps: **`48 KiB`** treats `48` packets as `1 KiB` of overhead each, and **`3 KiB`** assumes `64 bytes` of overhead instead of `128 bytes`.",
      },
      {
        id: "data-transmission-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question:
          "A data packet arrives at its destination computer with a **hop number (TTL)** of `9` in its header after passing through `16` routers, each of which subtracted `1` from the hop number. What initial hop number did the sender set?",
        options: ["25", "7", "16", "24"],
        answerIndex: 0,
        hints: [
          "Each of the `16` routers reduced the hop number by `1`.",
          "Work backwards from the arrival value (`9`): what number minus `16` equals `9`?",
        ],
        explanation:
          "Because each of the `16` routers decremented the hop number by `1`, the starting value was `9 + 16 = 25`. The classic trap is choosing **`7`** (`16 − 9`) by subtracting in the wrong direction instead of working backwards by adding.",
      },
      {
        id: "data-transmission-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "packets-packet-switching",
        question: "Why does a broken fibre cable between two intermediate cities rarely interrupt a file download that uses **packet switching**?",
        options: [
          "The destination computer automatically switches from serial packets to an internal parallel motherboard bus",
          "The sender freezes all routers worldwide until engineers physically splice the damaged trunk cable",
          "Routers detect the failed link and automatically forward subsequent packets along alternative available routes",
          "Packet trailers regenerate the broken optical cable using cyclic redundancy check pulses",
        ],
        answerIndex: 2,
        hints: ["Think of how a sat-nav redirects cars around a closed road junction."],
        explanation:
          "A major benefit of **packet switching** is fault tolerance: **routers** independently evaluate live paths at each node and automatically **reroute** packets around failed or congested cables. By contrast, a dedicated circuit-switched line fails completely if any link along its fixed path snaps.",
      },
      {
        id: "data-transmission-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "transmission-methods",
        question:
          "Two ships communicate over a digital marine push-to-talk radio channel that sends bits one after another along a single radio frequency, where **only one ship can transmit at any instant**. How is this link classified?",
        options: [
          "Half-duplex serial transmission",
          "Simplex serial transmission",
          "Full-duplex serial transmission",
          "Half-duplex parallel transmission",
        ],
        answerIndex: 0,
        hints: ["Both ships can talk, taking turns (`half-duplex`), one bit at a time (`serial`)."],
        explanation:
          "Two-way communication where devices take turns (not simultaneous) is **half-duplex**, and sending bits one after another over a single channel is **serial**. Students often fall for **simplex serial** (forgetting both ships can transmit) or **full-duplex serial** (ignoring that only one ship transmits at a time).",
      },
      {
        id: "data-transmission-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question:
          "At an **identical clock frequency** over a `3`-centimetre motherboard trace, why does a `64`-bit **parallel** data bus achieve a much higher transfer rate than a single **serial** track?",
        options: [
          "Because parallel motherboard buses skip binary representation and transfer denary digits directly",
          "Because a single serial track over 3 centimetres suffers catastrophic data skew and crosstalk",
          "Because parallel tracks automatically run in simplex mode without needing CPU clock signals",
          "Because parallel transfers 64 bits simultaneously per clock cycle instead of 1 bit per cycle, with negligible skew over millimetres",
        ],
        answerIndex: 3,
        hints: [
          "Compare how many bits cross the bus on ONE clock tick when clock speeds are identical.",
          "Remember why data skew is NOT an issue over a few centimetres on a PCB.",
        ],
        explanation:
          "Over very short PCB distances, wire lengths are tightly matched so skew is negligible; at the same clock speed, a `64`-bit **parallel** bus transfers **`64` bits per clock cycle** simultaneously versus **`1` bit per cycle** on a single serial track. Claiming serial suffers skew is backwards — serial has *zero* inter-wire skew!",
      },
      {
        id: "data-transmission-m5-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "transmission-methods",
        question:
          "Link X is an `8`-bit **parallel** bus transferring `8` bits per clock cycle at `50 MHz`. Link Y is a single-lane **serial** link transferring `1` bit per clock cycle at `1000 MHz`. How does Link Y's bit-transfer rate compare with Link X's?",
        options: [
          "Link Y is 20 times faster than Link X",
          "Link Y is 2.5 times faster than Link X",
          "Link X is 4 times faster than Link Y",
          "Link Y is 5 times faster than Link X",
        ],
        answerIndex: 1,
        hints: [
          "Calculate total bit rate = `(bits per cycle) × (clock frequency)` for BOTH links.",
          "Link X = `8 × 50 = 400 Mbit/s`; Link Y = `1 × 1000 = 1000 Mbit/s`. Now divide `1000 ÷ 400`!",
        ],
        explanation:
          "Link X transfers `8 × 50 = 400 Mbit/s`, whereas Link Y transfers `1 × 1000 = 1000 Mbit/s`. Dividing `1000 ÷ 400 = 2.5`, so **Link Y is `2.5` times faster**! Watch two classic traps: choosing `20 times faster` ignores Link X's `8` parallel wires (`1000 ÷ 50 = 20`), while assuming Link X must win reflects the misconception that parallel is *always* faster than serial.",
      },
      {
        id: "data-transmission-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question: "Which pairing accurately distinguishes **data skew** from **crosstalk** in a long multi-wire parallel cable?",
        options: [
          "Data skew = two users talking at once; Crosstalk = packets arriving out of sequence across routers",
          "Data skew = electromagnetic interference between wires; Crosstalk = bits arriving unsynchronised in time",
          "Data skew = bits arriving unsynchronised on separate wires; Crosstalk = electromagnetic interference leaking between adjacent wires",
          "Data skew = voltage drop on a 5-metre USB cable; Crosstalk = missing operating system device drivers",
        ],
        answerIndex: 2,
        hints: [
          "One term is about **timing synchronisation** across wires; the other is about **electromagnetic interference** between neighbouring wires.",
          "Be careful not to swap the two definitions!",
        ],
        explanation:
          "**Data skew** is timing drift where bits on separate parallel wires arrive out of synchronisation, whereas **crosstalk** is electromagnetic interference leaking between closely spaced adjacent wires. Reversing these two technical terms is a very common CIE Paper 1 mark loser.",
      },
      {
        id: "data-transmission-m5-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "usb-interface",
        question: "What is the primary computing role of the **Universal Serial Bus (USB)** standard on CIE `0478`?",
        options: [
          "Routing packets between autonomous wide-area networks across undersea fibre cables",
          "Connecting the CPU arithmetic logic unit directly to internal cache registers on the silicon die",
          "Validating typed 13-digit book barcodes at supermarket tills using alternating weights",
          "Providing an industry-standard asynchronous serial interface to connect external peripherals to a host computer",
        ],
        answerIndex: 3,
        hints: ["Think of keyboards, mice, printers, webcams, flash drives, and smartphones."],
        explanation:
          "**USB** is an industry-standard **asynchronous serial** interface designed specifically for connecting **external peripherals** (keyboards, mice, printers, flash drives, webcams) to computers. Internal CPU registers use ultra-short parallel buses, while WAN routing uses routers and IP packets.",
      },
      {
        id: "data-transmission-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question:
          "A teacher plugs a `10`-year-old **USB 2.0** flash drive into a modern laptop's **USB 3.x** port. Because USB is **backward compatible**, what happens?",
        options: [
          "The port automatically supports the older device's compatible data rate so the flash drive works normally",
          "The USB 3.x port permanently refuses the flash drive until a parallel Centronics adapter is attached",
          "The laptop's +5V power wire overheats the older flash drive because USB 2.0 uses 240V mains power",
          "The operating system reformats the flash drive automatically so its files match USB 3.x packet sizes",
        ],
        answerIndex: 0,
        hints: [
          "What does **backward compatibility** mean when older hardware meets a newer standard?",
          "Recall that USB supports multiple data transmission rates.",
        ],
        explanation:
          "Because USB supports **multiple data transmission rates** and is **backward compatible**, a newer USB port automatically communicates with an older USB 2.0 peripheral at a mutually supported speed without damaging hardware or erasing files. Thinking newer standards reject older peripherals misunderstands backward compatibility.",
      },
      {
        id: "data-transmission-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question:
          "On CIE `0478`, why is the fact that a classic **USB-A** plug only fits into a socket **one way round** counted as a practical benefit (despite occasionally needing a second try)?",
        options: [
          "It allows the cable to operate reliably up to 50 metres without needing repeaters",
          "It doubles the number of serial data bits transmitted during every clock cycle",
          "It prevents the connector from being wired upside down, protecting pins such as +5V power and Ground from misconnection",
          "It eliminates the need for the operating system to detect voltage changes or load device drivers",
        ],
        answerIndex: 2,
        hints: [
          "What would happen electrically if you accidentally connected the `+5V` power pin directly to the `D+` data pin?",
          "Physical keying stops miswiring even before USB-C made plugs reversible!",
        ],
        explanation:
          "Keying a classic USB-A connector so it fits only one way prevents users from connecting power, ground, and data pins **upside down / wrongly**, protecting both host and peripheral. (Modern **USB-C** keeps this protection while adding rotational symmetry so it works either way up!)",
      },
      {
        id: "data-transmission-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question:
          "A musician plugs a brand-new USB studio audio interface into a desktop PC. Windows pops up a message confirming new hardware was detected, yet recording software still cannot communicate with it. Based on the CIE USB sequence, what is the most likely missing step?",
        options: [
          "The USB cable is missing its Black ground wire, preventing the voltage change from occurring",
          "The appropriate device driver for that specific model has not yet been installed or loaded by the operating system",
          "The computer's CPU has not yet converted the audio interface from simplex mode to Even Parity mode",
          "The studio interface exceeded the router hop counter while searching for an IPv4 address",
        ],
        answerIndex: 1,
        hints: [
          "The popup proves Step 1 (voltage change) and Step 2 (detection/recognition) ALREADY happened!",
          "What is Step 3 of the CIE USB plug-and-play sequence?",
        ],
        explanation:
          "Because the PC already detected the voltage change and recognised the new USB device, the missing final step is loading the matching **device driver** (if not locally available, the user must download/install it). Guessing the voltage change failed contradicts the fact that Windows already detected the hardware.",
      },
      {
        id: "data-transmission-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question:
          "A `7`-bit data value `1100110` is transmitted as an `8`-bit byte using **Odd Parity**, with the parity bit placed in the **RIGHTMOST** (least significant) bit position (`1100110_`). Which `8`-bit byte is transmitted?",
        options: ["11001101", "11001100", "11100110", "01100110"],
        answerIndex: 0,
        hints: [
          "Count `1`s in `1100110`: there are `4` ones (even), so Odd Parity needs an extra `1` to reach `5` ones.",
          "Read the position carefully: place the parity bit at the **rightmost** end (`1100110` + `_`)!",
        ],
        explanation:
          "The `7` data bits `1100110` contain `4` ones (even). For **Odd Parity**, we need an odd total (`5` ones), so the parity bit is **`1`**. Placing it in the specified **rightmost** slot yields **`11001101`**. Watch two traps: `11001100` uses Even Parity, and `11100110` mistakenly puts the parity bit on the leftmost end!",
      },
      {
        id: "data-transmission-m5-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parity-checksum-echo",
        question:
          "Three `8`-bit data bytes and an **Odd Parity** byte are received (columns `B1` to `B8` from left to right):\n\n" +
          "| Row | B1 | B2 | B3 | B4 | B5 | B6 | B7 | B8 |\n" +
          "|---|---|---|---|---|---|---|---|---|\n" +
          "| Byte 1 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |\n" +
          "| Byte 2 | 0 | 1 | 0 | 1 | 1 | 1 | 0 | 0 |\n" +
          "| Byte 3 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |\n" +
          "| Parity | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 1 |\n\n" +
          "One single bit in a data byte was corrupted. What is the **corrected `8`-bit value** of that corrupted data byte?",
        options: ["01011100", "01011000", "00011100", "01010100"],
        answerIndex: 3,
        hints: [
          "Under **Odd Parity**, every valid row and column must have an **odd** number of `1`s (`1, 3, 5...`).",
          "Find the row with an **even** count of `1`s (`Byte 2` has `4` ones!) and the column with an **even** count (`B5` has `2` ones!), then flip that intersection bit!",
        ],
        explanation:
          "Row `1`-counts are Byte 1 = `3`, **Byte 2 = `4` (even ✗)**, Byte 3 = `3`, Parity = `3`. Column `1`-counts across all four rows are `1, 1, 3, 3, 2, 1, 1, 1` → **Column `B5` (`2` ones, even ✗)**. Flipping `(Byte 2, B5)` from `1` back to `0` restores Byte 2 to **`01010100`** (`3` ones ✓). Picking `01011100` repeats the uncorrected corrupted byte!",
      },
      {
        id: "data-transmission-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question:
          "A simple `8`-bit checksum sums all denary byte values in a block modulo `256`. A block containing bytes `100` and `50` suffers interference in transit so they arrive as `105` and `45`. What happens at the receiver?",
        options: [
          "The receiver rejects the block immediately because odd-numbered bytes always fail checksum validation",
          "The recalculated checksum still equals 150 and matches the sent checksum, so the compensating error goes undetected",
          "The receiver automatically corrects both bytes back to 100 and 50 using the checksum remainder",
          "The checksum overflows 256 and triggers an automatic switch to an echo check",
        ],
        answerIndex: 1,
        hints: [
          "Calculate `(100 + 50) MOD 256` and compare it with `(105 + 45) MOD 256`.",
          "If the two totals are identical, can the receiver spot any difference?",
        ],
        explanation:
          "Both the original block (`100 + 50 = 150`) and the corrupted block (`105 + 45 = 150`) produce the exact same checksum **`150`**, so the two opposite shifts (`+5` and `−5`) cancel out and go **undetected**! A common misconception is assuming checksums catch 100% of all multi-byte corruption patterns or can auto-repair bytes.",
      },
      {
        id: "data-transmission-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question: "Why can a **single parity bit** per `8`-bit byte detect a `1`-bit flip, yet **cannot automatically correct** that flipped bit?",
        options: [
          "Because parity bits are stored inside the packet header rather than alongside each data byte",
          "Because flipping a bit back requires switching the serial cable temporarily into parallel mode",
          "Because a failed byte parity check only proves an odd number of bits changed without revealing WHICH bit position flipped",
          "Because single parity bits are discarded by intermediate routers whenever the hop counter decreases",
        ],
        answerIndex: 2,
        hints: [
          "Suppose Even Parity receives `10110000` (`3` ones). Was it originally `00110000`, `11110000`, `10010000`, or `10110001`?",
          "Contrast a single parity bit with a **2D Parity Block** (row + column intersection).",
        ],
        explanation:
          "A single parity bit tells the receiver *that* an odd number of bits flipped inside the byte, but gives zero clue **which of the `8` bit positions** was corrupted — so the receiver must request retransmission rather than guessing. Pinpointing and auto-correcting a single bad bit requires a **2D Parity Block**.",
      },
      {
        id: "data-transmission-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "check-digits-arq",
        question:
          "A `5`-digit identifier `1 3 3 4 5` uses a **Modulo-11** check digit calculated by multiplying digits from left to right by weights `6, 5, 4, 3, 2`, finding `r = Sum MOD 11`, and taking `11 − r` (recording `11` as `'0'` and `10` as `'X'`). What is the check digit?",
        options: ["X", "1", "5", "0"],
        answerIndex: 3,
        hints: [
          "Calculate `1×6 + 3×5 + 3×4 + 4×3 + 5×2` carefully.",
          "Sum = `55`, which is an exact multiple of `11` (`55 = 5 × 11 + 0`)! Check the rule when `11 − 0 = 11`.",
        ],
        explanation:
          "Weighted sum = `6 + 15 + 12 + 12 + 10 = 55`. Since `55 ÷ 11 = 5` remainder **`0`**, `11 − 0 = 11`, which Modulo-11 records as the single digit **`0`**! A classic trap is confusing `11` (`'0'`) with `10` (`'X'`), or writing two digits (`11`) as a check digit.",
      },
      {
        id: "data-transmission-m5-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "check-digits-arq",
        question:
          "At a supermarket checkout, a scratched milk carton barcode causes the optical scanner to misread one digit, so the till immediately beeps an error and refuses to ring up the item. Which validation mechanism caught the misread bar?",
        options: [
          "An Automatic Repeat Query timeout",
          "A check digit printed at the end of the barcode",
          "A 2D Even Parity Block across the product price",
          "An echo check sent back to the dairy factory",
        ],
        answerIndex: 1,
        hints: ["Which CIE error-checking technique protects printed barcodes and ISBN numbers against scanning or typing errors?"],
        explanation:
          "Product barcodes end with a calculated **check digit** that validates scanned or typed digits immediately at the point of entry — rejecting misread bars before processing. Parity blocks, echo checks, and ARQ are **network transmission** methods, not barcode data-entry validation checks.",
      },
      {
        id: "data-transmission-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "check-digits-arq",
        question:
          "Sender A sends Packet 1 to Receiver B using **ARQ**. One-way travel takes `25 ms` each way (`0 ms` processing), and Sender A's timeout is `120 ms`. Attempt 1 leaves at `t = 0 ms` and reaches B **corrupted**, so B immediately returns a **Negative ACK (NAK)**; upon receiving the NAK, A immediately retransmits Attempt 2, which arrives intact and its Positive ACK returns cleanly. At what time (`ms`) does Sender A receive the Positive ACK?",
        options: ["100 ms", "170 ms", "75 ms", "50 ms"],
        answerIndex: 0,
        hints: [
          "Because Attempt 1 *arrived* (corrupted), Receiver B immediately sends a **NAK** — so Sender A does NOT wait for the `120 ms` timeout!",
          "Trace each `25 ms` leg: Attempt 1 arrives at `25 ms`, NAK returns at `50 ms`, Attempt 2 arrives at `75 ms`, and Positive ACK returns at `...`!",
        ],
        explanation:
          "Attempt 1 reaches B at `25 ms`, B's **Negative ACK** returns to A at `50 ms` (cancelling the `120 ms` timeout!), Attempt 2 leaves A at `50 ms` and reaches B at `75 ms`, and B's **Positive ACK** reaches A at **`100 ms`**. Watch two huge traps: **`170 ms`** wrongly waits out the `120 ms` timeout as if the packet had vanished, and **`75 ms`** forgets the `25 ms` return leg of the final Positive ACK!",
      },
      {
        id: "data-transmission-m5-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question:
          "A **valid** `13`-digit **ISBN-13** has one ink-blotted digit `d` at **position `7`** (counting from `1` on the left): `9 7 8 0 1 9 d 4 2 5 6 0 1`. Using `((sum of 7 odd positions) + 3 × (sum of 6 even positions)) MOD 10 = 0`, what is the missing digit `d`?",
        options: ["2", "6", "8", "4"],
        answerIndex: 2,
        hints: [
          "Notice position `7` is an **odd** position, so `d` carries weight **`1`** (not `3`)!",
          "Known odd positions (`1,3,5,9,11,13`) sum to `27`, and `3 ×` even positions (`2,4,6,8,10,12`) = `3 × 25 = 75`. Solve `(27 + d + 75) MOD 10 = 0`!",
        ],
        explanation:
          "Known odd positions (`9+8+1+2+6+1`) = `27`, so odd sum = `27 + d`. Even positions (`7+0+9+4+5+0`) = `25`, giving `3 × 25 = 75`. Total = `102 + d`, which is divisible by `10` (`110`) when **`d = 8`**. The classic trap is choosing **`6`** by mistakenly multiplying odd-positioned `d` by `3` (`102 + 3×6 = 120`)!",
      },
    ],
  },
  {
    id: "data-transmission-m6",
    title: "Data Transmission MCQ Paper 6 — Synoptic Mastery & Edge Cases",
    questions: [
      {
        id: "data-transmission-m6-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "packets-packet-switching",
        question:
          "Exactly `40` completely full packets are sent across a custom network. Each packet has a **total size of `1024 bytes`**, which includes a `32-byte` header and a `32-byte` trailer (`1 KiB = 1024 bytes`). What is the total **payload** size transmitted in `KiB`?",
        options: ["40 KiB", "38.4 KiB", "38.75 KiB", "37.5 KiB"],
        answerIndex: 3,
        hints: [
          "Subtract BOTH the `32-byte` header AND the `32-byte` trailer from `1024 bytes` to find usable payload per packet (`960 bytes`).",
          "Multiply `40 × 960 = 38,400 bytes`, then divide by `1024` (NOT `1000`!) to convert into `KiB`.",
        ],
        explanation:
          "Each packet carries `1024 − (32 + 32) = 960 bytes` of actual payload. Across `40` packets, total payload is `40 × 960 = 38,400 bytes`, and `38,400 ÷ 1024 = 37.5 KiB`. Watch three classic traps: **`40 KiB`** forgets to subtract overhead, **`38.75 KiB`** subtracts only the `32-byte` header, and **`38.4 KiB`** divides by `1000` instead of `1024`!",
      },
      {
        id: "data-transmission-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question:
          "Why do live voice and video-calling apps hold arriving packets briefly inside a small **receiving buffer** before playing them back over a packet-switched network?",
        options: [
          "To convert incoming binary payloads into unweighted check digits before rendering video frames",
          "To smooth out variable routing delays (jitter) and reorder slightly out-of-sequence packets before playback",
          "To increase every arriving packet's hop number back to 64 so routers can reuse the same circuit",
          "To transform full-duplex broadband cables into one-way simplex channels during voice calls",
        ],
        answerIndex: 1,
        hints: [
          "Recall a key drawback of packet switching for real-time audio/video.",
          "Packets arrive at slightly uneven intervals and occasionally out of order — how does buffering help?",
        ],
        explanation:
          "Because packet-switched routes vary in speed, packets suffer variable arrival delays (**jitter**) and arrive out of sequence. A small **buffer** absorbs timing variations and lets the app sort sequence numbers smoothly before playback. Buffering does not alter router hop counts or turn broadband into simplex mode.",
      },
      {
        id: "data-transmission-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        question:
          "As a single data packet travels across `5` Internet routers from a web server in Tokyo to a laptop in London, which packet header field is **updated at every router**, while the other listed header fields stay constant?",
        options: [
          "The destination IP address is updated at every router, while the hop number stays constant",
          "The packet sequence number is updated at every router, while the hop number stays constant",
          "The hop number (TTL) is decremented at every router, while sender IP, destination IP, and sequence number remain constant",
          "The total number of packets is doubled at every router, while the payload is discarded",
        ],
        answerIndex: 2,
        hints: [
          "Think about which header field tracks how many router hops remain before an undeliverable packet is discarded.",
          "Does the packet's final destination IP or sequence `#` change just because it passed Router 2?",
        ],
        explanation:
          "Every router decrements the **hop number (TTL)** by `1` to prevent infinite routing loops, whereas the **sender IP**, **destination IP**, and **packet sequence number** remain constant end-to-end so the destination can reassemble and reply accurately. Thinking routers rewrite the sequence number is a frequent misconception.",
      },
      {
        id: "data-transmission-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "packets-packet-switching",
        question:
          "Why is it harder for an eavesdropper tapping a single intermediate cable to reconstruct an entire confidential document sent via **packet switching** than via a dedicated circuit-switched line?",
        options: [
          "Packets from the same file travel independently along different routes across routers rather than all crossing one single cable",
          "Packet switching replaces every user byte with a single Odd Parity bit that cannot be reversed",
          "Intermediate cables only carry packet trailers while payloads travel exclusively across parallel motherboard buses",
          "Routers automatically strip out all sequence numbers before packets leave the sender's local area network",
        ],
        answerIndex: 0,
        hints: [
          "On a dedicated circuit, 100% of the file crosses every wire on that single fixed path.",
          "What happens to Packets `1, 2, 3, ...` at busy Internet routers?",
        ],
        explanation:
          "In **packet switching**, routers dynamically steer different packets of the same file down **separate independent paths**, so tapping one intermediate trunk cable typically captures only isolated fragments rather than the complete message. (Encryption is still essential for confidentiality, and routers never strip sequence numbers.)",
      },
      {
        id: "data-transmission-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question: "Which transport analogy accurately maps **Simplex**, **Half-Duplex**, and **Full-Duplex** data transmission in that exact order?",
        options: [
          "Dual carriageway → One-way street → Single-lane bridge",
          "Single-lane bridge → Dual carriageway → One-way street",
          "One-way street → Single-lane bridge → Dual carriageway",
          "One-way street → Dual carriageway → Single-lane bridge",
        ],
        answerIndex: 2,
        hints: [
          "Match `1` direction only, `2` directions taking turns, and `2` directions simultaneously.",
          "Read the exact order requested: Simplex first, Half-Duplex second, Full-Duplex third.",
        ],
        explanation:
          "**Simplex** = **one-way street** (one direction only), **Half-Duplex** = **single-lane bridge** (both directions, taking turns — never simultaneously), and **Full-Duplex** = **dual carriageway** (both directions simultaneously). Swapping Half-Duplex and Full-Duplex is one of the commonest exam slips.",
      },
      {
        id: "data-transmission-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "transmission-methods",
        question:
          "A student argues: *'An `8`-wire parallel cable sends `8` bits per clock tick, so it must ALWAYS transfer data `8` times faster than a `1`-wire serial cable.'* Why is this reasoning flawed for modern external links?",
        options: [
          "Inter-wire data skew and crosstalk cap a parallel cable's safe clock speed, whereas a skew-free serial lane can be clocked far more than 8 times faster",
          "Parallel cables can only operate in simplex mode while serial cables always transmit 8 bits down a single wire simultaneously",
          "Parallel wires carry denary values that take eight clock cycles to convert into binary at the receiver",
          "Serial links ignore all packet headers and error-checking codes so they transfer eight times more payload automatically",
        ],
        answerIndex: 0,
        hints: [
          "Does the student's argument assume BOTH cables run at the exact same clock frequency?",
          "Why can USB 3, SATA, and fibre-optic serial lanes run at gigahertz clock rates that parallel ribbon cables cannot sustain?",
        ],
        explanation:
          "Parallel only beats serial by `8×` if both run at the **identical clock frequency**. On external cables, **data skew** and **crosstalk** severely cap parallel clock speeds, whereas a **serial** channel eliminates inter-wire skew and scales to gigahertz frequencies — easily surpassing legacy parallel throughput! Assuming equal clock rates is the student's hidden fallacy.",
      },
      {
        id: "data-transmission-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "transmission-methods",
        question: "Which set of three properties accurately describes a modern internal `32`-bit data bus connecting the CPU and RAM on a motherboard?",
        options: [
          "Serial transmission, simplex one-way direction, spanning up to 5 metres passively",
          "Serial transmission, half-duplex direction, routed dynamically across Internet routers",
          "Parallel transmission, simplex one-way direction, suffering severe skew across kilometres",
          "Parallel transmission, bidirectional (half-duplex) transfer, operating over very short PCB distances of millimetres",
        ],
        answerIndex: 3,
        hints: [
          "The CPU both **reads** from RAM and **writes** to RAM.",
          "An internal `32`-bit data bus consists of `32` parallel copper tracks etched millimetres apart on the motherboard.",
        ],
        explanation:
          "An internal `32`-bit CPU–RAM data bus sends `32` bits simultaneously (**parallel**), supports reading and writing (**bidirectional, taking turns between reads and writes**), and works reliably because traces are only **millimetres** long so skew is negligible. Calling a CPU–RAM data bus **simplex** forgets that the CPU must both read and write memory!",
      },
      {
        id: "data-transmission-m6-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "transmission-methods",
        question: "Which real-world scenario specifically requires **full-duplex** rather than **half-duplex** or **simplex** data transmission?",
        options: [
          "A battery-powered wireless remote control sending an open signal one way to a garage door motor",
          "An online team voice call where players call out alerts while simultaneously hearing teammates' replies",
          "Two mountain hikers using push-to-talk radios where each person says 'Over' before letting the other speak",
          "A television broadcast tower transmitting live evening news signals to rooftop aerials across a city",
        ],
        answerIndex: 1,
        hints: ["Look for the scenario where communication flows in **both directions at the exact same time**."],
        explanation:
          "An interactive voice call where both sides speak and listen **simultaneously** requires **full-duplex** transmission. Push-to-talk radios take turns (**half-duplex**), while garage remotes and TV broadcasts travel strictly one way (**simplex**).",
      },
      {
        id: "data-transmission-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question: "Which statement is **TRUE** for BOTH classic **USB 2.0** and modern **USB-C** connections?",
        options: [
          "Both use symmetrical oval plugs that fit cleanly either way up without checking orientation",
          "Both switch automatically from serial transmission into 16-bit parallel mode over 20-metre cables",
          "Both transmit data using asynchronous serial transmission and automatically trigger device recognition and driver loading",
          "Both forbid supplying electrical power so every connected smartphone needs a separate wall charger",
        ],
        answerIndex: 2,
        hints: [
          "Reversible oval connectors were introduced with **USB-C**, NOT classic USB-A 2.0!",
          "Which core CIE `0478` USB features remain true across all USB generations?",
        ],
        explanation:
          "All USB generations use **asynchronous serial** transmission, deliver DC power, and support automatic **plug-and-play device recognition and driver loading**. Claiming USB 2.0 USB-A connectors are reversible is a common trap — reversibility is a specific upgrade of **USB-C**.",
      },
      {
        id: "data-transmission-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "usb-interface",
        question:
          "Copper wires conduct electricity across hundreds of metres in house wiring, yet a standard passive **USB** cable is limited to roughly **`5` metres**. Why?",
        options: [
          "Because USB's Red +5V power wire overheats and physically melts if manufactured longer than 5 metres",
          "Because operating system device drivers deliberately refuse serial bytes arriving from more than 5 metres away",
          "Because classic USB cables use 8-wire parallel ribbon conductors that suffer severe data skew beyond 5 metres",
          "Because high-speed serial signals attenuate and exceed round-trip timing tolerances beyond ~5 metres passively",
        ],
        answerIndex: 3,
        hints: [
          "USB is **serial**, NOT parallel — so immediately rule out parallel ribbon skew!",
          "Think about high-frequency signal strength (attenuation) and strict protocol timing windows.",
        ],
        explanation:
          "High-speed serial USB pulses lose strength (**attenuation**) and exceed strict round-trip protocol timing budgets beyond **~`5` metres**, so longer runs require a powered USB hub or active repeater to regenerate the signal. Blaming parallel data skew is a classic trap because USB is strictly **serial**.",
      },
      {
        id: "data-transmission-m6-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "usb-interface",
        question: "Inside a classic shielded USB cable, what specific feature surrounds the twisted serial data pair (`D+` and `D−`) to protect signals from external electromagnetic noise?",
        options: [
          "Metallic foil and braided shielding wrapped inside the outer cable jacket",
          "Eight additional parallel copper data wires carrying redundant copies of each byte",
          "A built-in Internet router microchip that decrements hop counters along the wire",
          "An optical glass prism that converts +5V DC power into visible laser pulses",
        ],
        answerIndex: 0,
        hints: ["Look at the phrase *'classic 4-wire **shielded** USB cable'* in the syllabus."],
        explanation:
          "Standard USB cables wrap the twisted `D+` / `D−` pair inside **metallic foil and braid shielding** to block external electromagnetic interference from motors, mains cables, and nearby electronics. USB cables do not contain routers or parallel 8-bit ribbons.",
      },
      {
        id: "data-transmission-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "usb-interface",
        question:
          "Even though **USB** is a universal industry standard shared by virtually every computer and peripheral, why must the operating system still load a specific **device driver** when you plug in a USB photo printer?",
        options: [
          "Because the device driver is required to generate the initial +5V DC supply on the Red power wire",
          "Because USB standardises the physical link, whereas the driver translates OS commands for that specific printer",
          "Because without a matching device driver, USB ports fall back to simplex parallel mode and suffer crosstalk",
          "Because the device driver must compute ISBN-13 check digits for every page transferred from main RAM",
        ],
        answerIndex: 1,
        hints: [
          "A USB mouse, webcam, and photo printer all share the same USB socket, yet behave completely differently!",
          "What exact translation role does a device driver perform for the operating system?",
        ],
        explanation:
          "USB provides the shared connector, power, and serial data transport, while the **device driver** supplies the hardware-specific software instructions that let the OS control a particular printer's nozzles, paper tray, and status messages. Hardware voltage detection happens *before* the driver is even searched for.",
      },
      {
        id: "data-transmission-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parity-checksum-echo",
        question:
          "An industrial controller receives three `5`-bit messages (`Msg 1` to `Msg 3`) followed by a vertical **Even Parity** row (`C1` to `C5` from left to right):\n\n" +
          "| Row | C1 | C2 | C3 | C4 | C5 |\n" +
          "|---|---|---|---|---|---|\n" +
          "| Msg 1 | 1 | 1 | 0 | 0 | 0 |\n" +
          "| Msg 2 | 0 | 1 | 1 | 1 | 1 |\n" +
          "| Msg 3 | 1 | 0 | 0 | 0 | 1 |\n" +
          "| Parity | 0 | 1 | 1 | 1 | 0 |\n\n" +
          "Where did the single-bit error occur, and what does this mean for the three data messages?",
        options: [
          "Error at Msg 1, C2 — Msg 1 is corrupted and must be flipped before use",
          "Error at Msg 2, C2 — Msg 2 is corrupted and must be flipped before use",
          "Error at Parity, C2 — all three data messages arrived completely intact",
          "Error at Msg 3, C4 — Msg 3 is corrupted and must be flipped before use",
        ],
        answerIndex: 2,
        hints: [
          "Don't forget to check the horizontal parity of the **bottom Parity row** itself (`0 1 1 1 0`)!",
          "Count `1`s in all four rows (`2, 4, 2, 3`) and all five columns (`2, 3, 2, 2, 2`).",
        ],
        explanation:
          "Msg 1 (`2` ones), Msg 2 (`4` ones), and Msg 3 (`2` ones) ALL pass Even Parity — it is the **Parity row itself** (`0 1 1 1 0`, `3` ones) that fails, intersecting with **column `C2`** (`1, 1, 0, 1`, `3` ones)! Therefore all three data messages arrived intact. A major exam trap is skipping the horizontal check on the Parity row and wrongly blaming Msg 1 or Msg 2.",
      },
      {
        id: "data-transmission-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "parity-checksum-echo",
        question:
          "An `8`-bit byte is protected by a single **Odd Parity** bit. Out of all possible non-zero numbers of bit flips inside that single byte (`1, 2, 3, 4, 5, 6, 7`, or `8` flipped bits), which counts of bit flips WILL be detected?",
        options: [
          "Only `1, 3, 5`, or `7` bit flips (any odd number of flipped bits)",
          "Only `2, 4, 6`, or `8` bit flips (any even number of flipped bits)",
          "Only a `1`-bit flip, because Odd Parity breaks down whenever two or more bits change",
          "Every count from `1` through `7` bit flips, failing only if all `8` bits invert together",
        ],
        answerIndex: 0,
        hints: [
          "Each single bit flip changes the parity of the total `1`-count between odd and even.",
          "Start from an odd count of `1`s: after `3` flips is the count even (detected!) or odd (missed)?",
        ],
        explanation:
          "Every bit flip toggles the total `1`-count between odd and even. Therefore **any odd number of flips (`1, 3, 5, 7`)** turns an odd count into an even count and **IS detected**, whereas **any even number of flips (`2, 4, 6, 8`)** returns the count to odd and slips past undetected! Students often wrongly assume only `1`-bit flips are caught, or confuse 'Odd Parity' with detecting even flips.",
      },
      {
        id: "data-transmission-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question: "Consider the `8`-bit received byte `00000000`. How do **Even Parity** and **Odd Parity** evaluate this byte?",
        options: [
          "It fails BOTH Even Parity and Odd Parity because every valid byte must contain at least one `1`",
          "It passes BOTH Even Parity and Odd Parity because zero is neither positive nor negative",
          "It passes Odd Parity and fails Even Parity because zero `1`-bits counts as an odd total",
          "It passes Even Parity and fails Odd Parity because `0` is an even number (`0 MOD 2 = 0`)",
        ],
        answerIndex: 3,
        hints: [
          "How many `1`s are in `00000000`? Exactly `0`!",
          "In mathematics and computing, is `0` an even integer or an odd integer?",
        ],
        explanation:
          "`00000000` contains **`0`** ones, and **`0` is even** (`0 MOD 2 = 0`), so it **passes Even Parity** and **fails Odd Parity**! A classic exam trap is thinking `0` is 'neither even nor odd' and flagging `00000000` as an Even Parity error.",
      },
      {
        id: "data-transmission-m6-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        question:
          "Using an **echo check**, Sender A transmits byte `10110010` to Receiver B. Receiver B receives `10110010` **completely error-free**, but electrical noise corrupts the return echo so Sender A receives `10110011`. What does Sender A do?",
        options: [
          "Sender A deduces that corruption happened only on the return leg and accepts the transmission without resending",
          "Sender A sees a mismatch with its original byte and unnecessarily retransmits data that Receiver B already held intact",
          "Sender A uses the echoed byte's column parity to auto-repair bit 8 at Receiver B remotely",
          "Sender A ignores the single-bit mismatch because echo checks only flag errors when two or more bits differ",
        ],
        answerIndex: 1,
        hints: [
          "Sender A ONLY sees its original byte (`10110010`) and the returned copy (`10110011`).",
          "Can Sender A possibly tell whether the flip occurred on the outward journey or the return journey?",
        ],
        explanation:
          "Because Sender A **cannot tell** whether the error struck on the outward journey or on the return echo, seeing `10110011 ≠ 10110010` forces Sender A to **retransmit unnecessarily**, wasting even more bandwidth on top of already doubling traffic. Claiming the sender can tell which direction failed contradicts the core weakness of echo checks.",
      },
      {
        id: "data-transmission-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "check-digits-arq",
        question:
          "Why does a **Modulo-11** check digit catch **100%** of all adjacent transposition errors, whereas **ISBN-13 (Modulo-10)** misses adjacent swaps whose digits differ by `5`?",
        options: [
          "Because Modulo-11 multiplies every digit by the identical weight `11`, whereas ISBN-13 picks random weights",
          "Because Modulo-11 automatically retransmits misread barcodes across an ARQ link until every digit matches",
          "Because prime `11` never divides a non-zero digit gap, whereas in Mod-10 weight gap `2` cancels with `5` (`2×5=10`)",
          "Because Modulo-11 forbids digits `5` through `9` on printed labels, making a digit difference of `5` impossible",
        ],
        answerIndex: 2,
        hints: [
          "Look at the difference between adjacent weights in ISBN-13 (`3 − 1 = 2`) modulo `10`: `2 × 5 = 10 ≡ 0 (mod 10)`!",
          "Now compare with adjacent weights differing by `1` modulo prime **`11`**: can `1 × (a − b)` ever be divisible by `11` for distinct digits `0..9`?",
        ],
        explanation:
          "In **Modulo-11**, adjacent positional weights differ by `1` and **`11` is prime**, so swapping two distinct digits `0–9` changes the sum by `±(a − b)` (between `1` and `9`), which is NEVER divisible by `11`. In **ISBN-13**, adjacent weights differ by `2`, and since `2` divides `10`, any swap differing by `5` changes the sum by `±10 ≡ 0 (mod 10)`! The trade-off is that Modulo-11 needs `'X'` to represent `10`.",
      },
      {
        id: "data-transmission-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "check-digits-arq",
        question:
          "The `13`-digit **ISBN-13** `978-0-521-68046-2` is valid (`Total = 100`, `100 MOD 10 = 0`). Which single typing error below will **SLIP UNDETECTED** past the ISBN-13 validation check?",
        options: [
          "Swapping adjacent digits `0` and `5` at positions 4 and 5 to enter `978-5-021-68046-2`",
          "Swapping adjacent digits `5` and `2` at positions 5 and 6 to enter `978-0-251-68046-2`",
          "Mistyping digit `6` as `7` at position 8 to enter `978-0-521-78046-2`",
          "Omitting digit `0` at position 10 to enter the 12-digit code `978-0-521-6846-2`",
        ],
        answerIndex: 0,
        hints: [
          "Recall the exact ISBN-13 transposition blind spot: swapping two adjacent digits that differ by **`5`** leaves `Total MOD 10` unchanged!",
          "Check `978-5-021-68046-2`: odd positions (`9+8+0+1+8+4+2 = 32`) + `3 ×` even positions (`7+5+2+6+0+6 = 26` → `78`) = `110`!",
        ],
        explanation:
          "Swapping `0` and `5` (`|5 − 0| = 5`) at positions `4` and `5` gives `32 + 3 × 26 = 32 + 78 = 110`, and `110 MOD 10 = 0` — so **`978-5-021-68046-2` passes validation undetected**! By contrast, swapping `5` and `2` (`total = 106`), changing `6 → 7` (`total = 103`), or omitting a digit are all immediately rejected. Many students wrongly think ISBN-13 catches *every* transposition.",
      },
      {
        id: "data-transmission-m6-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "check-digits-arq",
        question: "Why does CIE `0478` classify **Automatic Repeat Query (ARQ)** as an **error-control protocol** rather than a standalone error-detection calculation?",
        options: [
          "Because ARQ prevents electromagnetic interference from ever flipping binary bits across Wi-Fi channels",
          "Because ARQ pairs a separate check (like CRC) with acknowledgements and timeouts to manage retransmission",
          "Because ARQ is used exclusively to validate human keyboard entries on supermarket barcodes before checkout",
          "Because ARQ replaces every Internet router with a single dedicated parallel circuit for each file transfer",
        ],
        answerIndex: 1,
        hints: [
          "Does ARQ itself specify how to count `1`-bits or compute a CRC polynomial?",
          "What three components work together inside ARQ: error detection + `ACK/NAK` + `timeout`?",
        ],
        explanation:
          "**ARQ** is a communication **protocol** that sits on top of an error-detection check (such as a trailer **CRC** or **checksum**) and coordinates **positive/negative acknowledgements**, **timeouts**, and **automatic retransmission**. A classic exam misconception is calling ARQ an error-detection calculation like parity or Modulo-11.",
      },
      {
        id: "data-transmission-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "check-digits-arq",
        question:
          "Sender A uses **ARQ** with a **timeout of `80 ms`** and a policy allowing `1` initial transmission plus up to `3` automatic retransmissions (`4` timeout intervals in total) before reporting a link failure. The network cable is unplugged at `t = 0 ms` just as Attempt 1 begins. At what time (`ms`) does Sender A stop retrying and report a connection failure?",
        options: ["80 ms", "240 ms", "400 ms", "320 ms"],
        answerIndex: 3,
        hints: [
          "Count every `80 ms` timeout window: Attempt 1 times out at `80 ms`, Retry 1 at `160 ms`, Retry 2 at `240 ms`...",
          "Don't forget Retry `3` ALSO runs for a full `80 ms` timeout window before Sender A gives up!",
        ],
        explanation:
          "Attempt 1 runs `0→80 ms`, Retry 1 runs `80→160 ms`, Retry 2 runs `160→240 ms`, and Retry 3 runs `240→320 ms`. When Retry 3 times out at **`320 ms`** (`4 × 80 ms`) without a positive ACK, the retry limit is reached and Sender A reports a failure. Choosing **`240 ms`** is the off-by-one trap (`3 × 80 ms`, forgetting either the initial send or the final retry's timeout window).",
      },
    ],
  },
];

import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "data-transmission-p3",
    title: "Data Transmission Written Paper 3 — Core Exam Explanations",
    questions: [
      {
        id: "data-transmission-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "packets-packet-switching",
        marks: 3,
        question:
          "A school server sends a large email attachment across the Internet split into data packets. State what is contained inside each of the **three main sections** of a data packet and briefly state the purpose of each section.",
        hints: [
          "Recall the three parts in order from front to back: **Header**, **Payload**, and **Trailer**.",
        ],
        modelAnswer:
          "First, the packet header holds the sender IP address, destination IP address, packet sequence number, total packet count, and hop limit so routers can route the unit and the receiver can reassemble and reply. Second, the payload carries the actual user data slice (typically around 64 KiB) of the email attachment. Third, the packet trailer contains the end-of-packet marker and a cyclic redundancy check (CRC) error-checking value so the receiver knows where the unit ends and verifies payload integrity.",
        markScheme: [
          {
            point: "Packet header: holds sender/destination IP addresses, packet sequence number, total packets, and hop limit for routing and reassembly",
            keywords: ["header", "destination ip", "sequence number", "routing", "reassemble"],
          },
          {
            point: "Payload: holds the actual user data (~64 KiB) being transmitted",
            keywords: ["payload", "user data", "actual data", "64 kib"],
          },
          {
            point: "Packet trailer: holds end-of-packet marker and CRC error-checking value to mark the end and detect corruption",
            keywords: ["trailer", "end-of-packet", "end of packet", "crc", "cyclic redundancy"],
          },
        ],
        commonError:
          "Placing the CRC error check inside the packet header instead of the packet trailer, or forgetting the end-of-packet marker.",
      },
      {
        id: "data-transmission-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        marks: 3,
        question:
          "Explain how the **hop number (TTL)** stored in a packet header prevents an undeliverable packet from circulating endlessly during a routing loop.",
        hints: [
          "Describe what value the sender assigns initially and what every router along the journey does to that value.",
          "State what happens once the counter reaches `0` and why that protects the network.",
        ],
        modelAnswer:
          "Before transmission, the sender initialises the hop counter to a finite positive limit. Every router that forwards the packet along the network subtracts one (decrements the counter) before passing it onward. If a routing loop causes the value to reach zero, that router immediately discards and deletes the packet so lost zombie packets cannot clog network bandwidth forever.",
        markScheme: [
          {
            point: "Sender sets the hop number / counter to a starting positive value",
            keywords: ["initialises", "initializes", "starting", "positive limit", "finite"],
          },
          {
            point: "Each router decrements / subtracts 1 from the hop counter as the packet passes through",
            keywords: ["decrements", "decrement", "subtracts one", "subtracts 1", "reduces by 1"],
          },
          {
            point: "When the hop counter reaches 0, the packet is discarded/deleted so it does not clog bandwidth forever",
            keywords: ["reaches zero", "hits 0", "reaches 0", "discards", "discarded", "deleted"],
          },
        ],
        commonError:
          "Saying the router sends the packet back to the sender when the hop counter reaches `0` instead of **discarding/deleting** it.",
      },
      {
        id: "data-transmission-p3-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "transmission-methods",
        marks: 3,
        question:
          "Distinguish between **Simplex**, **Half-Duplex**, and **Full-Duplex** data transmission, giving one suitable real-world example of each direction mode.",
        hints: [
          "Always state explicitly whether data travels one way, both ways taking turns, or both ways **simultaneously**.",
        ],
        modelAnswer:
          "In simplex mode, data travels in one direction only from sender to receiver, such as a keyboard sending keystrokes to a CPU or a radio broadcast. In half-duplex mode, data travels in both directions but not at the same time so devices take turns, such as two-way push-to-talk walkie-talkies. In full-duplex mode, data travels in both directions simultaneously, such as a broadband internet connection or a telephone call.",
        markScheme: [
          {
            point: "Simplex: one direction only + valid example (e.g. keyboard to CPU, microphone to amplifier, broadcast radio/TV)",
            keywords: ["one direction only", "keyboard", "radio", "microphone", "broadcast"],
          },
          {
            point: "Half-duplex: both directions but NOT at the same time / taking turns + valid example (e.g. walkie-talkie)",
            keywords: ["not at the same time", "not simultaneously", "take turns", "walkie-talkie", "walkie-talkies"],
          },
          {
            point: "Full-duplex: both directions simultaneously / at the same time + valid example (e.g. telephone call, broadband)",
            keywords: ["simultaneously", "broadband", "telephone", "fibre-optic"],
          },
        ],
        commonError:
          "Defining half-duplex as 'one direction' or forgetting the word **simultaneously** (or **at the same time**) when contrasting half-duplex and full-duplex.",
      },
      {
        id: "data-transmission-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "transmission-methods",
        marks: 4,
        question:
          "Explain TWO technical problems that degrade **parallel** transmission over a `20`-metre external cable, and explain how **serial** transmission avoids both problems.",
        hints: [
          "Name and define the exact CIE technical terms for timing drift across wires and interference between neighbouring wires.",
          "Contrast `8+` side-by-side conductors against sending `1` bit sequentially down a single wire or twisted pair.",
        ],
        modelAnswer:
          "Over twenty metres, parallel transmission suffers from data skew because bits sent along separate wires travel at slightly different speeds and arrive unsynchronised, corrupting the byte. It also suffers from crosstalk, where electromagnetic interference leaks between closely spaced adjacent conductors and flips neighbouring bits. Serial transmission sends one bit at a time sequentially down a single wire or channel, eliminating inter-wire skew completely and minimising crosstalk with a thinner, cheaper cable.",
        markScheme: [
          {
            point: "Data skew: bits on separate wires arrive at slightly different times / unsynchronised",
            keywords: ["data skew", "skew", "unsynchronised", "unsynchronized"],
          },
          {
            point: "Crosstalk: electromagnetic interference between adjacent wires corrupts neighbouring bits",
            keywords: ["crosstalk", "electromagnetic interference", "adjacent conductors", "adjacent wires"],
          },
          {
            point: "Serial transmits one bit at a time sequentially along a single wire/channel",
            keywords: ["one bit at a time", "1 bit at a time", "sequentially", "single wire"],
          },
          {
            point: "Result: bits arrive strictly in order with zero inter-wire skew and minimal crosstalk",
            keywords: ["eliminating", "no skew", "zero", "minimising crosstalk", "in order"],
          },
        ],
        commonError:
          "Writing vague phrases like 'the wires get tangled' instead of naming and defining **data skew** and **crosstalk**.",
      },
      {
        id: "data-transmission-p3-q05",
        kind: "written",
        difficulty: "warmup",
        guideRef: "usb-interface",
        marks: 3,
        question:
          "Describe the internal construction of a classic `4`-wire shielded **USB** cable, explaining the purpose of its wires and outer metallic shielding.",
        hints: [
          "Account for all four internal wires (Red, Black, White, Green) plus the protective foil/braid wrap.",
        ],
        modelAnswer:
          "Inside a classic shielded cable, the red wire carries +5V DC power (VBUS) to power low-wattage peripherals and charge batteries, while the black wire serves as the earth/ground return line. The white (D−) and green (D+) wires form a twisted pair carrying asynchronous serial data between the host and device. Wrapping the wires inside metallic foil and braided shielding protects those serial signals from external electromagnetic interference.",
        markScheme: [
          {
            point: "Red wire supplies +5V DC power (VBUS) to power small peripherals / charge devices",
            keywords: ["red wire", "+5v", "vbus", "dc power"],
          },
          {
            point: "Black wire provides Earth / Ground (GND)",
            keywords: ["black wire", "earth", "ground", "gnd"],
          },
          {
            point: "White (D−) and Green (D+) twisted pair carry serial data inside foil/braid shielding to reduce electromagnetic interference",
            keywords: ["twisted pair", "serial data", "shielding", "electromagnetic interference"],
          },
        ],
        commonError:
          "Claiming all four wires transmit `4` parallel data bits simultaneously instead of two power/ground lines and one twisted serial data pair.",
      },
      {
        id: "data-transmission-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "usb-interface",
        marks: 4,
        question:
          "State TWO benefits and TWO drawbacks of using a standard **USB** interface to connect peripherals to office desktop computers.",
        hints: [
          "Benefits: think about industry-standard compatibility, `+5V` power, plug-and-play detection, backward compatibility, or keyed connectors.",
          "Drawbacks: recall the maximum passive cable length AND how USB compares with internal buses or older non-reversible plugs.",
        ],
        modelAnswer:
          "One benefit is automatic plug-and-play detection that recognises new hardware and loads its device driver without rebooting. A second benefit is that USB is a backward-compatible industry standard that also delivers +5V power to low-wattage devices such as mice and keyboards. One drawback is that standard passive cable length is limited to roughly 5 metres before signals degrade and require powered hubs or repeaters. A second drawback is that USB transfer rates remain slower than dedicated internal motherboard buses (and older USB-A plugs are non-reversible).",
        markScheme: [
          {
            point: "Benefit 1: Automatic plug-and-play detection and device driver loading (or fits one way / prevents miswiring)",
            keywords: ["plug-and-play", "device driver", "automatic", "one way"],
          },
          {
            point: "Benefit 2: Industry standard / backward compatible / supplies +5V power / supports multiple speeds",
            keywords: ["industry standard", "backward-compatible", "backward compatible", "+5v", "multiple"],
          },
          {
            point: "Drawback 1: Passive cable length limited to ~5 metres without hubs or repeaters",
            keywords: ["5 metres", "five metres", "5 m", "repeaters", "hubs"],
          },
          {
            point: "Drawback 2: Slower than dedicated internal motherboard buses OR older USB-A connectors are non-reversible",
            keywords: ["motherboard buses", "internal", "non-reversible", "slower"],
          },
        ],
        commonError:
          "Writing 'USB cables are expensive' or 'USB cannot send errors' instead of citing the CIE ~`5`-metre passive cable limit and speed compared with internal buses.",
      },
      {
        id: "data-transmission-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        marks: 4,
        question:
          "A `7`-bit ASCII character `1010011` is sent inside an `8`-bit byte using **Even Parity**, with the parity bit in the leftmost (most significant) bit position. Explain how both the sender and receiver apply Even Parity to this byte.",
        hints: [
          "Count how many `1`s are already in `1010011` — decide whether the leftmost parity bit should be `0` or `1`.",
          "Explain what the receiver counts on arrival and how it decides whether corruption occurred.",
        ],
        modelAnswer:
          "First, both devices agree in advance to enforce Even Parity so every valid 8-bit byte must contain an even total number of 1-bits. Counting the seven data bits 1010011 gives four 1s, which is already even, so the sender places 0 in the leftmost bit to transmit 01010011. Upon arrival, the receiver recounts every 1-bit across all eight bits (including the parity bit). If the total count of 1s is odd, a transmission error is flagged and retransmission is requested; if even, the byte passes the check.",
        markScheme: [
          {
            point: "Sender and receiver agree on Even Parity (total number of 1-bits across the 8-bit byte must be even)",
            keywords: ["agree", "even total", "even number of 1", "even"],
          },
          {
            point: "Data bits 1010011 contain four 1s (already even), so leftmost parity bit is set to 0 giving 01010011",
            keywords: ["01010011", "four 1s", "4 ones", "already even"],
          },
          {
            point: "Receiver recounts the total number of 1s in the received 8-bit byte including the parity bit",
            keywords: ["recounts", "counts", "eight bits", "including the parity"],
          },
          {
            point: "An odd count of 1s flags a transmission error (requesting retransmission), whereas an even count is accepted",
            keywords: ["odd", "flagged", "error", "retransmission"],
          },
        ],
        commonError:
          "Forgetting to include the parity bit itself when counting `1`s at the receiver, or wrongly setting the parity bit to `1` (`11010011`) when the `7` data bits already have `4` ones.",
      },
      {
        id: "data-transmission-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        marks: 4,
        question:
          "Explain how a **2D Parity Block (Parity Byte)** detects and pinpoints a single-bit transmission error, and state what action the receiver can take once the faulty bit is located.",
        hints: [
          "Describe both the horizontal check on every data byte AND the extra vertical Parity Byte sent at the bottom.",
          "Explain what happens to row and column counts when `1` bit flips, and how the intersection enables auto-correction.",
        ],
        modelAnswer:
          "A block of bytes is transmitted where every horizontal row (byte) includes its own parity bit, and an extra vertical parity byte is appended at the bottom providing parity for every bit column from Bit 1 to Bit 8. If a single bit flips during transmission, both its horizontal row parity check and its vertical column parity check fail simultaneously. The intersection of the failing row and failing column pinpoints the exact coordinates of the faulty bit. Because a binary bit has only two states, the receiver can automatically flip that bit back (0 to 1 or 1 to 0) to correct the error without retransmission.",
        markScheme: [
          {
            point: "Each horizontal row (byte) carries a parity bit",
            keywords: ["horizontal", "each row", "every row", "row"],
          },
          {
            point: "An extra vertical Parity Byte at the bottom gives parity for each bit column",
            keywords: ["vertical", "parity byte", "each column", "every bit column", "bit column"],
          },
          {
            point: "A single flipped bit causes BOTH its row parity and its column parity to fail, pinpointing the exact intersection",
            keywords: ["intersection", "both", "pinpoints", "failing row", "failing column"],
          },
          {
            point: "Receiver can automatically flip/invert that bit back to auto-correct the byte",
            keywords: ["flip", "invert", "auto-correct", "correct the error", "automatically"],
          },
        ],
        commonError:
          "Explaining only row parity without mentioning the vertical **Parity Byte** across bit columns, or forgetting that pinpointing the exact intersection lets the receiver **flip the bit back**.",
      },
      {
        id: "data-transmission-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "check-digits-arq",
        marks: 4,
        question:
          "Show step-by-step how to calculate the `13`th **ISBN-13** check digit for the `12`-digit prefix `9 7 8 0 1 4 0 2 8 3 3 3`.",
        hints: [
          "Label positions `1` to `12` from left to right: sum odd positions (`×1`) separately from even positions (`×3`).",
          "Add both subtotals, find `Total MOD 10`, and subtract any non-zero remainder from `10`.",
        ],
        modelAnswer:
          "First, sum all six odd-positioned digits (positions 1, 3, 5, 7, 9, 11): 9 + 8 + 1 + 0 + 8 + 3 = 29. Next, sum all six even-positioned digits (positions 2, 4, 6, 8, 10, 12): 7 + 0 + 4 + 2 + 3 + 3 = 19, and multiply by 3 to get 57. Adding both results gives 29 + 57 = 86, and taking 86 MOD 10 yields remainder 6. Finally, because the remainder is non-zero, subtract from 10: 10 − 6 = 4, so the 13th check digit is 4.",
        markScheme: [
          {
            point: "Sum of odd-positioned digits (9 + 8 + 1 + 0 + 8 + 3) = 29",
            keywords: ["29"],
          },
          {
            point: "Sum of even-positioned digits (19) multiplied by 3 = 57",
            keywords: ["57", "19"],
          },
          {
            point: "Combined total = 86 and remainder 86 MOD 10 = 6",
            keywords: ["86", "remainder 6", "mod 10"],
          },
          {
            point: "Subtract non-zero remainder from 10 (10 − 6) to obtain check digit 4",
            keywords: ["10 - 6", "10 − 6", "digit is 4", "= 4"],
          },
        ],
        commonError:
          "Multiplying the *odd* positions by `3` instead of the *even* positions, or stopping at the remainder `6` without subtracting from `10`.",
      },
      {
        id: "data-transmission-p3-q10",
        kind: "written",
        difficulty: "core",
        guideRef: "check-digits-arq",
        marks: 3,
        question:
          "Contrast the purpose of a **check digit** with that of a **checksum**, clearly stating when each is calculated and what category of error each detects.",
        hints: [
          "Think about human keyboard/barcode entry BEFORE processing versus binary byte blocks sent ACROSS a network.",
          "Recall how each value is verified (single appended validation digit vs recalculated block summary).",
        ],
        modelAnswer:
          "A check digit is a single validation digit calculated from preceding digits before an identification code (such as an ISBN or barcode) is printed or entered. It detects human data-entry or scanning mistakes like wrong digits, adjacent transpositions, omitted/extra digits, or phonetic errors. By contrast, a checksum is a mathematical summary computed across a whole block of bytes immediately before network transmission, then recalculated and compared by the receiver to detect bit corruption caused during transmission.",
        markScheme: [
          {
            point: "Check digit is a single validation digit appended to ID codes/barcodes/ISBNs prior to entry",
            keywords: ["validation", "barcode", "isbn", "single"],
          },
          {
            point: "Check digit detects human data-entry or scanning errors (wrong digit, transposition, omitted/extra, phonetic)",
            keywords: ["data-entry", "data entry", "scanning", "transpositions", "phonetic"],
          },
          {
            point: "Checksum is computed across a block of bytes and recalculated/compared at the receiver to catch network transmission corruption",
            keywords: ["block of bytes", "recalculated", "network transmission", "transmission"],
          },
        ],
        commonError:
          "Claiming check digits catch electrical interference on cables, or confusing a single barcode check digit with a network block checksum.",
      },
    ],
  },
  {
    id: "data-transmission-p4",
    title: "Data Transmission Written Paper 4 — Applied Analysis & Evaluation",
    questions: [
      {
        id: "data-transmission-p4-q01",
        kind: "written",
        difficulty: "core",
        guideRef: "packets-packet-switching",
        marks: 4,
        question:
          "Explain how the **Cyclic Redundancy Check (CRC)** stored in a packet trailer verifies payload integrity during packet switching, and describe what the destination computer does if Packet `7` out of `20` fails its CRC check.",
        hints: [
          "Describe what the sender computes from the payload bits and stores in the trailer, and what the receiver computes on arrival.",
          "Explain how the receiver handles Packet `7` specifically without discarding the other `19` intact packets.",
        ],
        modelAnswer:
          "Before transmission, the sending computer computes a CRC value by counting or hashing the 1-bits in the payload and stores that value inside the packet trailer. When the packet arrives, the receiving computer recalculates the CRC from the arriving payload bits using the identical method. It compares its recalculated value against the trailer value: a mismatch proves the payload was corrupted in transit. The destination then uses the sender IP and sequence number 7 to request retransmission of only Packet 7 while holding the remaining 19 intact packets for final ordered reassembly.",
        markScheme: [
          {
            point: "Sender calculates a CRC value from the payload bits and stores it in the packet trailer",
            keywords: ["computes", "calculates", "1-bits", "stores", "trailer"],
          },
          {
            point: "Receiver recalculates the CRC from the received payload using the same algorithm",
            keywords: ["recalculates", "identical method", "same method", "same algorithm"],
          },
          {
            point: "Receiver compares recalculated CRC with trailer CRC; a mismatch flags payload corruption",
            keywords: ["compares", "mismatch", "corrupted"],
          },
          {
            point: "Receiver requests retransmission of only Packet 7 (using sequence number / sender IP) before reassembling all 20 packets",
            keywords: ["retransmission", "only packet 7", "sequence number", "reassembly"],
          },
        ],
        commonError:
          "Stating that the CRC lives in the packet header, or claiming the entire `20`-packet file must be resent when only Packet `7` fails.",
      },
      {
        id: "data-transmission-p4-q02",
        kind: "written",
        difficulty: "challenge",
        guideRef: "packets-packet-switching",
        marks: 4,
        question:
          "A hospital uses a packet-switched network both to download a `6 MiB` X-ray image (using `64 KiB` payloads per packet, `1 MiB = 1024 KiB`) and to run a live telehealth video consultation. Calculate how many packets the `6 MiB` X-ray requires, and explain why packet switching's drawbacks disrupt the live video call far more than the image download.",
        hints: [
          "Convert `6 MiB` to `KiB` using `1024` (NOT `1000`!) and divide by `64 KiB`.",
          "Contrast waiting for lost/out-of-order packets (`latency` and `jitter`) during continuous live video versus downloading a static image file.",
        ],
        modelAnswer:
          "Converting 6 MiB using IEC units gives 6 × 1024 = 6144 KiB, and dividing 6144 by 64 KiB yields exactly 96 packets. In packet switching, packets travel via independent router paths, frequently arriving out of order or getting dropped so they must be retransmitted, which introduces variable delay (latency and jitter). During a live video consultation, waiting to reorder late arrivals or resend lost frames causes audible stutter and frozen video without buffering, whereas a static X-ray download can simply wait until all 96 packets arrive and reassemble cleanly.",
        markScheme: [
          {
            point: "Converts 6 MiB to 6144 KiB using 1 MiB = 1024 KiB",
            keywords: ["6144", "1024"],
          },
          {
            point: "Divides 6144 ÷ 64 to get exactly 96 packets",
            keywords: ["96"],
          },
          {
            point: "Identifies packet-switching drawback: out-of-order arrival / lost packets cause reordering delay, latency, and jitter",
            keywords: ["out of order", "latency", "jitter", "retransmitted"],
          },
          {
            point: "Contrasts real-time video (late/reordered frames cause stutter/freezes) with static image download (can wait to reassemble all packets intact)",
            keywords: ["stutter", "frozen", "static", "reassemble"],
          },
        ],
        commonError:
          "Using `6000 ÷ 64` instead of `6 × 1024 ÷ 64 = 96`, or listing packet-switching *benefits* instead of explaining **jitter/latency** on real-time calls.",
      },
      {
        id: "data-transmission-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "transmission-methods",
        marks: 4,
        question:
          "Legacy external printer ports and hard-drive ribbons used wide **parallel** cables, yet modern external standards such as **USB 3** and **SATA** switched to **serial** lanes and actually achieve *higher* real-world transfer speeds. Explain why.",
        hints: [
          "Explain what happens if engineers try to crank up the clock frequency on a long multi-wire parallel ribbon cable.",
          "Explain why eliminating inter-wire skew lets a single serial lane switch at gigahertz speeds.",
        ],
        modelAnswer:
          "Over external cable lengths, parallel ribbons suffer from data skew (bits drifting out of synchronisation into neighbouring clock cycles) and electromagnetic crosstalk between adjacent conductors. These physical limits cap the maximum safe clock frequency a parallel cable can sustain reliably. A serial lane sends one bit at a time along a single channel with zero inter-wire skew and minimal interference. Consequently, modern serial interfaces can be clocked at vastly higher frequencies (gigahertz), transferring far more bits per second overall than legacy parallel ribbons.",
        markScheme: [
          {
            point: "Parallel cables suffer data skew and crosstalk over external distances",
            keywords: ["data skew", "skew", "crosstalk"],
          },
          {
            point: "Skew/crosstalk limits/caps the maximum clock frequency of parallel cables",
            keywords: ["caps", "cap", "limits", "clock frequency", "clock rate"],
          },
          {
            point: "Serial sends 1 bit at a time on a single channel, eliminating inter-wire skew",
            keywords: ["one bit at a time", "1 bit at a time", "zero inter-wire skew", "no skew", "eliminating"],
          },
          {
            point: "Serial links can therefore run at much higher clock frequencies (GHz) to achieve higher total bit rates",
            keywords: ["higher frequencies", "gigahertz", "higher clock", "bits per second"],
          },
        ],
        commonError:
          "Repeating the misconception that 'parallel is always faster than serial' without recognising the role of **clock frequency limits** caused by skew.",
      },
      {
        id: "data-transmission-p4-q04",
        kind: "written",
        difficulty: "challenge",
        guideRef: "transmission-methods",
        marks: 4,
        question:
          "State and justify BOTH the **direction mode** and the **transmission method (`Serial` or `Parallel`)** best suited for:\n" +
          "(a) two mountain rescue teams sharing a single push-to-talk radio frequency over `10 km`;\n" +
          "(b) a `300 km` undersea fibre-optic trunk cable carrying live international voice calls.",
        hints: [
          "For (a), check whether both rescue teams speak at the exact same moment, and consider long-range single-channel radio.",
          "For (b), check whether callers talk and listen simultaneously, and consider `300 km` cable cost and skew.",
        ],
        modelAnswer:
          "For (a), the link uses half-duplex transmission because both rescue teams communicate in both directions, taking turns rather than speaking at the same time; it uses serial transmission, sending one bit at a time along a single radio channel reliably over long distance. For (b), live voice calls require full-duplex transmission so callers speak and hear each other simultaneously; across 300 km, serial transmission down fibre-optic strands avoids catastrophic data skew, crosstalk, and the huge cost of multi-wire parallel cables.",
        markScheme: [
          {
            point: "(a) Half-duplex justified: both directions, taking turns / not at the same time",
            keywords: ["half-duplex", "taking turns", "not at the same time", "rather than speaking at the same time"],
          },
          {
            point: "(a) Serial justified: 1 bit at a time over a single channel / long 10 km distance",
            keywords: ["one bit at a time", "single radio channel", "long distance"],
          },
          {
            point: "(b) Full-duplex justified: both directions simultaneously / at the same time",
            keywords: ["full-duplex", "simultaneously"],
          },
          {
            point: "(b) Serial justified: prevents data skew, crosstalk, and prohibitive multi-wire cable cost over 300 km",
            keywords: ["data skew", "skew", "crosstalk", "cost"],
          },
        ],
        commonError:
          "Giving only the direction mode (`half-duplex` / `full-duplex`) and forgetting to state AND justify `serial` vs `parallel` for both scenarios.",
      },
      {
        id: "data-transmission-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "usb-interface",
        marks: 4,
        question:
          "A retail store wants to connect a USB barcode scanner `8` metres away from a checkout PC, and also plans to migrate its peripherals from classic **USB-A** to **USB-C**. Explain why a single `8`-metre passive USB cable is unsuitable, state how to extend the USB connection reliably, and give TWO advantages of modern **USB-C** over USB-A.",
        hints: [
          "Recall the CIE maximum length for a single passive USB cable (`~5 m`) and what hardware regenerates signals beyond it.",
          "Think about connector orientation/symmetry, power wattage, and speed lanes on USB-C.",
        ],
        modelAnswer:
          "A single 8-metre passive cable exceeds USB's ~5-metre maximum reliable length, so high-speed serial signals attenuate and degrade before reaching the PC. To cover 8 metres cleanly, the store should place a powered USB hub or active repeater midway between shorter cables to regenerate the signal. Upgrading to USB-C offers a symmetrical reversible plug that inserts cleanly either way up, plus higher Power Delivery wattages and faster full-duplex data lanes while staying backward compatible via adapters.",
        markScheme: [
          {
            point: "8 metres exceeds the ~5-metre passive USB limit, causing signal attenuation/degradation",
            keywords: ["5-metre", "5 metres", "five metres", "attenuate", "degrade"],
          },
          {
            point: "Solution: use a powered USB hub or active repeater to regenerate the signal",
            keywords: ["hub", "repeater", "regenerate"],
          },
          {
            point: "USB-C advantage 1: symmetrical / reversible connector fits either way up",
            keywords: ["reversible", "symmetrical", "either way"],
          },
          {
            point: "USB-C advantage 2: higher Power Delivery wattages and/or faster full-duplex data speeds (backward compatible via adapters)",
            keywords: ["power delivery", "wattages", "full-duplex", "faster", "backward compatible"],
          },
        ],
        commonError:
          "Claiming USB-C eliminates device drivers or switches from serial to parallel transmission, instead of citing **reversibility**, **higher Power Delivery**, and **faster lanes**.",
      },
      {
        id: "data-transmission-p4-q06",
        kind: "written",
        difficulty: "challenge",
        guideRef: "usb-interface",
        marks: 3,
        question:
          "Explain how twisted `D+` / `D−` wires and shielding keep USB serial data clean during transit, and explain why a newly plugged-in USB graphics tablet still fails to work if no matching **device driver** is installed.",
        hints: [
          "Explain BOTH the role of metallic shielding AND differential signalling across twisted `D+` and `D−` wires.",
          "Explain what system-software role a device driver plays once the OS recognises the device.",
        ],
        modelAnswer:
          "Foil and braided shielding blocks external electromagnetic noise from reaching the conductors. Twisting the D+ and D− pair ensures any residual interference affects both wires equally so differential signalling cancels it out at the receiver. Even with clean hardware signals and voltage-change recognition, the operating system needs the matching device driver to translate OS commands into hardware-specific instructions for that tablet (prompting the user to download or install it if absent).",
        markScheme: [
          {
            point: "Foil/braid shielding blocks external electromagnetic interference/noise",
            keywords: ["shielding", "blocks", "electromagnetic", "noise"],
          },
          {
            point: "Twisted D+/D− pair uses differential signalling so external noise hits both wires equally and cancels out",
            keywords: ["differential", "cancels", "equally", "twisted"],
          },
          {
            point: "Without the matching device driver, the OS cannot translate commands/communicate with the tablet (must prompt user to download/install it)",
            keywords: ["translate", "communicate", "download", "install", "prompt"],
          },
        ],
        commonError:
          "Confusing physical wire shielding with software error checking, or failing to state that the OS prompts the user to download/install a missing driver.",
      },
      {
        id: "data-transmission-p4-q07",
        kind: "written",
        difficulty: "challenge",
        guideRef: "parity-checksum-echo",
        marks: 5,
        question:
          "Three `4`-bit data bytes and an **Even Parity** row are received (columns numbered `Bit 1` to `Bit 4` from left to right):\n\n" +
          "| Row | Bit 1 | Bit 2 | Bit 3 | Bit 4 |\n" +
          "|---|---|---|---|---|\n" +
          "| Byte 1 | 1 | 0 | 1 | 0 |\n" +
          "| Byte 2 | 0 | 1 | 1 | 0 |\n" +
          "| Byte 3 | 0 | 0 | 1 | 0 |\n" +
          "| Parity | 1 | 1 | 1 | 1 |\n\n" +
          "(a) Identify the corrupted row and column with brief working, and give the **corrected `4`-bit value** of the faulty byte.\n" +
          "(b) Describe ONE specific `4`-bit error pattern that would go **completely undetected** by this 2D Parity Block and explain why.",
        hints: [
          "Count `1`s across every horizontal row AND down every vertical column (don't forget the bottom Parity row!).",
          "For part (b), think of a geometric shape where EVERY affected row suffers `2` flips AND EVERY affected column suffers `2` flips!",
        ],
        modelAnswer:
          "(a) Checking horizontal rows under Even Parity, Byte 1 (2 ones), Byte 2 (2 ones), and Parity (4 ones) pass, while Byte 3 (0 0 1 0) has 1 one (odd) and fails. Checking vertical columns across all four rows, Bit 1 (2), Bit 2 (2), and Bit 3 (4) pass, while Bit 4 (0, 0, 0, 1) has 1 one (odd) and fails. Flipping the intersection (Byte 3, Bit 4) from 0 to 1 gives corrected Byte 3 = 0011. (b) If four bits flip at the four corners of a rectangle (two rows intersecting two columns), every affected row and every affected column suffers two flips (an even number), keeping every horizontal and vertical parity count even so the error passes completely undetected.",
        markScheme: [
          {
            point: "Identifies failing row as Byte 3 (odd count of 1 one)",
            keywords: ["byte 3", "1 one", "odd"],
          },
          {
            point: "Identifies failing column as Bit 4 (odd count of 1 one including Parity row)",
            keywords: ["bit 4", "column 4", "0, 0, 0, 1"],
          },
          {
            point: "States corrected Byte 3 is 0011 (flips Bit 4 from 0 to 1)",
            keywords: ["0011"],
          },
          {
            point: "Names undetected 4-bit pattern: four bits flipped at the corners of a rectangle (2 rows × 2 columns)",
            keywords: ["rectangle", "corners"],
          },
          {
            point: "Explains why undetected: every affected row and column has 2 flips (even), leaving all row and column parities valid",
            keywords: ["two flips", "2 flips", "even number", "parities", "parity count even"],
          },
        ],
        commonError:
          "Forgetting to include the bottom Parity row when summing columns, or claiming `4` flips in a *single* row go undetected (they would still break `4` separate column checks!).",
      },
      {
        id: "data-transmission-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "parity-checksum-echo",
        marks: 4,
        question:
          "A deep-space satellite transmits large scientific telemetry blocks back to Earth over a slow, noisy radio link. Evaluate why an **echo check** is unsuitable here, explain how a **checksum** improves efficiency, and note ONE edge case where a basic additive checksum can still miss corruption.",
        hints: [
          "State BOTH classic CIE drawbacks of an echo check (doubled traffic AND outward-vs-return ambiguity).",
          "Describe checksum recalculation at Earth, then consider two bytes changing by `+k` and `−k`.",
        ],
        modelAnswer:
          "An echo check is poorly suited because Earth would have to bounce every full telemetry block back to the satellite, doubling traffic and transmission delay across the slow link. Worse, if the returned copy differs, the satellite cannot determine whether noise struck on the outward journey or on the return echo. Using a checksum appends only a tiny calculated mathematical summary to each block; Earth recalculates the checksum using the same algorithm and flags a mismatch immediately. However, a basic additive checksum can still miss compensating errors where two bytes shift in opposite directions (such as +5 and −5), producing the exact same sum.",
        markScheme: [
          {
            point: "Echo check bounces full data back, doubling network traffic / transmission time",
            keywords: ["doubling", "double", "bounce", "full telemetry"],
          },
          {
            point: "Echo check cannot distinguish whether corruption occurred on the outward journey or the return leg",
            keywords: ["outward", "return echo", "return journey", "which direction"],
          },
          {
            point: "Checksum sends only a small calculated value; receiver recalculates using the same algorithm and compares for mismatch",
            keywords: ["tiny calculated", "recalculates", "same algorithm", "mismatch"],
          },
          {
            point: "Limitation: compensating byte errors (e.g. +5 and −5) can yield the identical checksum and go undetected",
            keywords: ["compensating", "opposite directions", "same sum", "identical checksum"],
          },
        ],
        commonError:
          "Criticising echo checks only for being 'slow' without naming the crucial **outward vs return corruption ambiguity**.",
      },
      {
        id: "data-transmission-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "check-digits-arq",
        marks: 5,
        question:
          "Explain why **ISBN-13** assigns alternating weights (`×1` and `×3`) to digit positions, explain why swapping two adjacent digits that differ by `5` (such as `1` and `6`) still escapes ISBN-13 validation, and explain how **Modulo-11** avoids this flaw (including its special character rule).",
        hints: [
          "Compare unweighted addition against alternating `×1` and `×3` weights when swapping neighbours like `2` and `4`.",
          "Check `1×1 + 6×3 = 19` vs `6×1 + 1×3 = 9` modulo `10`, then recall why prime `11` has no divisor `2` and uses `'X'` for `10`.",
        ],
        modelAnswer:
          "Assigning alternating multipliers of 1 and 3 gives adjacent positions different weights, so swapping most neighbouring digits alters the weighted sum modulo 10 and catches transposition errors. However, the weight difference is 2, so swapping two adjacent digits differing by 5 (such as 1 and 6) changes the total by 2 × 5 = 10, leaving Total MOD 10 unchanged and slipping past undetected. Modulo-11 multiplies digits by ascending positional weights (2, 3, 4, ...) and divides by prime 11, catching 100% of single-digit and adjacent-transposition mistakes. Because subtracting a remainder of 1 from 11 gives 10, Modulo-11 encodes 10 as the single character 'X' (and 11 as '0'). Even so, any check digit is only a validation rule and still cannot detect someone typing a completely different valid code.",
        markScheme: [
          {
            point: "Alternating weights (1 and 3) give neighbouring positions different multipliers so transpositions change the weighted sum MOD 10",
            keywords: ["different weights", "multipliers", "transposition"],
          },
          {
            point: "If adjacent digits differ by 5 (e.g. 1 and 6), the change of ±10 (2 × 5) leaves Total MOD 10 unchanged so the swap goes undetected",
            keywords: ["2 × 5", "unchanged", "mod 10", "slipping past"],
          },
          {
            point: "Modulo-11 uses ascending positional weights (2, 3, 4...) and prime 11, catching 100% of adjacent transpositions",
            keywords: ["ascending", "prime 11", "100%", "modulo-11"],
          },
          {
            point: "Modulo-11 uses 'X' when 11 − remainder = 10 (and '0' when 11 − 0 = 11)",
            keywords: ["'x'", "character 'x'", "encodes 10", "11 as '0'"],
          },
          {
            point: "Check digits only validate mathematical format and cannot catch entering another completely valid identification code",
            keywords: ["validation", "different valid", "valid code"],
          },
        ],
        commonError:
          "Claiming ISBN-13 catches *every* transposition error, or forgetting that Modulo-11 uses **`'X'`** for `10` and **`'0'`** for `11`.",
      },
      {
        id: "data-transmission-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "check-digits-arq",
        marks: 5,
        question:
          "Trace step-by-step what happens in an **Automatic Repeat Query (ARQ)** protocol in two separate fault situations:\n" +
          "(a) Packet `5` arrives intact at the receiver, so the receiver returns a **positive acknowledgement**, but interference destroys that acknowledgement in transit;\n" +
          "(b) a network cable is completely cut so no packets can reach the receiver at all.",
        hints: [
          "For (a), consider what the sender observes when its timer expires, and how the receiver handles receiving Packet `5` a second time.",
          "For (b), explain what prevents ARQ from retrying forever when a link is dead.",
        ],
        modelAnswer:
          "When transmitting Packet 5, the sender starts a timeout timer. In situation (a), because the positive acknowledgement is destroyed in transit, the sender's timeout expires without confirmation, causing the sender to automatically retransmit Packet 5. When the second copy reaches the receiver, it inspects the packet sequence number, recognises Packet 5 as a duplicate, discards the redundant payload, and resends a positive acknowledgement. In situation (b), repeated timeouts trigger automatic retransmissions until a pre-set maximum retry limit is reached. Once that retry limit expires, the sender halts further attempts and reports a connection or transmission failure rather than looping forever.",
        markScheme: [
          {
            point: "Sender starts a timeout timer when transmitting Packet 5",
            keywords: ["timeout timer", "starts a timeout", "timer"],
          },
          {
            point: "(a) Without receiving the lost positive ACK before timeout expires, sender automatically retransmits Packet 5",
            keywords: ["expires", "automatically retransmit", "retransmits", "retransmit"],
          },
          {
            point: "(a) Receiver spots duplicate sequence number 5, discards duplicate payload, and resends positive ACK",
            keywords: ["duplicate", "sequence number", "resends"],
          },
          {
            point: "(b) Repeated timeouts trigger retries until a pre-set maximum retry limit is reached",
            keywords: ["retry limit", "pre-set", "maximum"],
          },
          {
            point: "(b) Sender stops retrying endlessly and reports a connection/transmission failure",
            keywords: ["reports", "failure", "halts", "looping forever"],
          },
        ],
        commonError:
          "Assuming a lost ACK causes the connection to crash immediately, or omitting the **preset retry limit** that stops infinite retransmissions on a dead cable.",
      },
    ],
  },
];

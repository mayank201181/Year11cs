import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "hardware-architecture-m1",
    title: "Paper 1: Core CPU, Sensors, Storage & Network Essentials",
    questions: [
      {
        id: "hardware-architecture-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "von-neumann-fde",
        question:
          "In Von Neumann architecture, what is the exact role of the **Program Counter (`PC`)**?",
        options: [
          "It counts the total number of instructions executed since the computer booted.",
          "It holds the memory address of the next instruction to be fetched from RAM.",
          "It holds the current instruction while the Control Unit decodes its opcode.",
          "It temporarily stores intermediate results produced by the Arithmetic and Logic Unit.",
        ],
        answerIndex: 1,
        hints: [
          "Despite its name, `PC` stores a memory address rather than a running tally.",
          "Distinguish `PC` (next address) from `CIR` (current instruction).",
        ],
        explanation:
          "The **Program Counter (`PC`)** stores the **memory address of the next instruction** to be fetched. `CIR` holds the current instruction being decoded, `ACC` holds intermediate ALU results, and no CPU register counts total instructions since boot.",
      },
      {
        id: "hardware-architecture-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "von-neumann-fde",
        question:
          "Which statement accurately describes the **directions** of the three system buses in a Von Neumann computer?",
        options: [
          "Address Bus is unidirectional; Data Bus and Control Bus are bidirectional.",
          "Address Bus is bidirectional; Data Bus and Control Bus are unidirectional.",
          "Address Bus and Control Bus are unidirectional; Data Bus is bidirectional.",
          "All three system buses (Address, Data, and Control) are bidirectional.",
        ],
        answerIndex: 0,
        hints: [
          "Only the CPU initiates memory addresses by placing them in `MAR`.",
          "Devices send interrupt and acknowledgement signals back to the `CU` along the Control Bus.",
        ],
        explanation:
          "Only the **Address Bus** is **unidirectional** (`CPU → Memory/I/O`). Both the **Data Bus** (reading/writing data) and the **Control Bus** (timing, read/write, and hardware interrupt/acknowledgement signals) are **bidirectional**.",
      },
      {
        id: "hardware-architecture-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "von-neumann-fde",
        question:
          "Which device below is a true example of an **embedded system** according to CIE 0478?",
        options: [
          "An anti-lock braking system (ABS) controller built inside a car.",
          "A lightweight touchscreen tablet used for web browsing, gaming, and spreadsheets.",
          "A desktop gaming PC fitted with a dedicated graphics card.",
          "A general-purpose laptop running a multi-user operating system.",
        ],
        answerIndex: 0,
        hints: [
          "An embedded system performs **one dedicated task** inside a larger mechanical or electrical system.",
          "Devices where users freely install diverse apps are general-purpose computers.",
        ],
        explanation:
          "An **ABS braking controller** combines a dedicated microprocessor and firmware to perform **one specific function** inside a vehicle. Tablets, laptops, and desktop PCs are **general-purpose** computers, never embedded systems.",
      },
      {
        id: "hardware-architecture-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "During the **Fetch** stage of the Fetch–Decode–Execute cycle, which register receives the instruction directly from the **Data Bus** before copying it into the `CIR`?",
        options: [
          "Accumulator (`ACC`)",
          "Memory Data Register (`MDR`)",
          "Program Counter (`PC`)",
          "Memory Address Register (`MAR`)",
        ],
        answerIndex: 1,
        hints: [
          "`MAR` holds the location's *address*, not its contents.",
          "Which register acts as the buffer for data or instructions arriving from RAM?",
        ],
        explanation:
          "RAM places the fetched binary instruction onto the **Data Bus**, which delivers it directly into the **Memory Data Register (`MDR`)**, from where it is copied into `CIR`. `MAR` only holds the memory address.",
      },
      {
        id: "hardware-architecture-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "input-output-sensors",
        question:
          "Why must an **Analogue-to-Digital Converter (`ADC`)** be placed between a temperature sensor and a microprocessor?",
        options: [
          "The ADC amplifies digital signals so they can drive heavy electric motors directly.",
          "Microprocessors only accept analogue voltages, whereas sensors output digital packets.",
          "Sensors output continuous analogue voltages, whereas microprocessors only process discrete binary data.",
          "Sensors output binary data too quickly for the microprocessor's system clock to read.",
        ],
        answerIndex: 2,
        hints: [
          "What kind of physical signal does a real-world temperature sensor produce?",
          "What is the only representation a digital microprocessor's logic gates understand?",
        ],
        explanation:
          "Physical quantities like temperature produce **continuous analogue** electrical signals, whereas microprocessors only process **digital binary** (`0`s and `1`s). Converting digital back to analogue to drive variable-speed actuators is the job of a **DAC**, not an ADC.",
      },
      {
        id: "hardware-architecture-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "A surgeon wearing thick sterile rubber gloves needs to operate an operating-theatre monitor touchscreen. Which touchscreen technology will **fail** to register the gloved touch?",
        options: [
          "Capacitive touchscreen",
          "Pressure-plate resistive membrane",
          "Resistive touchscreen",
          "Infrared (IR) beam-grid touchscreen",
        ],
        answerIndex: 0,
        hints: [
          "Which touchscreen relies on an **electrostatic field** disturbed by an electrical conductor?",
          "Rubber gloves are electrical insulators, though they can still exert pressure or block light beams.",
        ],
        explanation:
          "**Capacitive touchscreens** detect changes in electrostatic charge caused by a **conductive** bare finger (or special conductive stylus), so insulating rubber gloves fail. **Resistive** screens respond to physical pressure and **Infrared** screens respond to any object breaking the LED beam grid.",
      },
      {
        id: "hardware-architecture-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "What is the defining difference between a **monitoring system** and a **control system**?",
        options: [
          "Control systems require human operators to press a button every time a sensor reading changes.",
          "Control systems use actuators whose physical output alters the environment and affects the next sensor reading.",
          "Monitoring systems do not require an ADC, whereas control systems always require an ADC.",
          "Monitoring systems only run for a few minutes, whereas control systems run continuously.",
        ],
        answerIndex: 1,
        hints: [
          "Both monitoring and control systems run continuously and use sensors + ADCs.",
          "Think about **feedback loops** and **actuators**.",
        ],
        explanation:
          "In a **control system**, microprocessor signals drive **actuators** (heaters, valves, motors) that physically alter the environment, creating a **feedback loop** that changes subsequent sensor readings. **Monitoring systems** also use ADCs and run continuously, but only log data or sound alarms without changing the measured variable.",
      },
      {
        id: "hardware-architecture-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "input-output-sensors",
        question:
          "An automated farm measures the **water content inside the soil** around tomato roots and the **acidity** of the soil. Which pair of CIE sensors should be used?",
        options: [
          "Humidity sensor and gas sensor",
          "Level sensor and flow sensor",
          "Moisture sensor and pH sensor",
          "Proximity sensor and pressure sensor",
        ],
        answerIndex: 2,
        hints: [
          "Careful: *humidity* measures water vapour in the *air*, not water inside soil!",
          "Which chemical scale measures acidity vs alkalinity?",
        ],
        explanation:
          "A **moisture sensor** measures water content in soil, and a **pH sensor** measures soil acidity/alkalinity. A **humidity sensor** measures water vapour in the *air*, which is a classic CIE distractor.",
      },
      {
        id: "hardware-architecture-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "primary-secondary-storage",
        question:
          "Which statement accurately contrasts **RAM** and **ROM** on CIE 0478?",
        options: [
          "RAM is read-only during normal use; ROM can be both read from and written to at gigahertz speeds.",
          "RAM is volatile and stores currently running programs and data; ROM is non-volatile and stores the bootstrap/BIOS.",
          "RAM is secondary storage connected via USB; ROM is virtual memory on the hard disk.",
          "RAM is non-volatile and stores user documents permanently; ROM is volatile and stores CPU cache.",
        ],
        answerIndex: 1,
        hints: [
          "Which memory loses its contents when power is switched off (**volatile**)?",
          "Where is the permanent start-up firmware (**bootstrap loader / BIOS**) kept?",
        ],
        explanation:
          "**RAM** is **volatile**, read/write primary memory storing the **currently running OS, active programs, and data in use**. **ROM** is **non-volatile**, read-only primary memory storing the **bootstrap loader / BIOS** needed to start up the computer.",
      },
      {
        id: "hardware-architecture-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "Why is **SRAM** chosen for **CPU cache** instead of **DRAM**?",
        options: [
          "SRAM uses capacitors that are much cheaper per GiB and denser than DRAM.",
          "SRAM stores data magnetically on microscopic spinning platters inside the ALU.",
          "SRAM is non-volatile, so the CPU keeps its cache contents when the laptop is unplugged.",
          "SRAM uses transistor flip-flops that do not need constant refreshing, giving much faster access times.",
        ],
        answerIndex: 3,
        hints: [
          "Which type of RAM leaks charge from capacitors and needs constant refreshing?",
          "Cache sits right next to CPU cores and needs nanosecond speed.",
        ],
        explanation:
          "**SRAM** builds each bit from **transistor flip-flops** that hold state without needing refresh cycles, making it **significantly faster** than capacitor-based **DRAM** (though too expensive and bulky for multi-GiB main RAM). Both SRAM and DRAM are volatile.",
      },
      {
        id: "hardware-architecture-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "How does a **Solid-State Drive (`SSD`)** physically store binary data without power?",
        options: [
          "Capacitors are recharged thousands of times per second by a dedicated motherboard battery.",
          "A 405 nm blue-violet laser burns microscopic pits and lands along a single spiral track.",
          "Electrons are forced onto and trapped inside insulated floating-gate transistors controlled by control gates.",
          "Electromagnets magnetise north–south domains along concentric tracks on spinning platters.",
        ],
        answerIndex: 2,
        hints: [
          "SSDs have **zero moving parts** — rule out platters and spinning optical tracks!",
          "Recall the two transistor gates in NAND flash memory.",
        ],
        explanation:
          "**SSDs** use **NAND/NOR flash memory** with **zero moving parts**, applying voltage across a **control gate** so **electrons tunnel onto an insulated floating gate** and remain trapped when power is removed. Platters describe HDDs, and spiral pits/lands describe Blu-ray discs.",
      },
      {
        id: "hardware-architecture-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "primary-secondary-storage",
        question:
          "Why can a single-layer **Blu-ray** disc (`~25 GB`) store roughly five times as much data as a single-layer **DVD** (`~4.7 GB`) of the exact same physical diameter?",
        options: [
          "Blu-ray uses a shorter-wavelength blue-violet laser (405 nm) instead of a red laser (650 nm), allowing smaller, more tightly packed pits and lands.",
          "Blu-ray stores binary charges inside microscopic floating-gate NAND transistors embedded within the polycarbonate plastic disc.",
          "Blu-ray organises its surface into concentric magnetic tracks divided into sectors rather than using a single optical spiral track.",
          "Blu-ray drives spin discs in reverse using twin magnetic read/write actuator heads on both surfaces simultaneously.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the colour and **wavelength** of light used in DVD vs Blu-ray drives.",
          "A narrower laser spot can read much smaller pits along a tighter spiral.",
        ],
        explanation:
          "Blu-ray's **`405 nm` blue-violet laser** has a **shorter wavelength** than DVD's **`650 nm` red laser**, focusing to a smaller spot so **pits and lands can be made smaller and packed closer together**.",
      },
      {
        id: "hardware-architecture-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "What happens during **virtual memory** operation when physical RAM becomes completely full?",
        options: [
          "The CPU switches its Address Bus directly to the hard disk and executes programs straight from magnetic platters.",
          "Active pages are permanently deleted from RAM so the operating system never slows down.",
          "Inactive pages of data are moved from RAM to swap space on secondary storage, and swapped back into RAM when needed by the CPU.",
          "Extra volatile space is unlocked inside the motherboard's ROM chip to hold overflowing user apps.",
        ],
        answerIndex: 2,
        hints: [
          "Remember: the CPU can **only** execute instructions and read data directly from primary memory (`RAM`).",
          "Where are **inactive pages** parked temporarily, and what happens when the CPU needs one again?",
        ],
        explanation:
          "The OS moves **inactive pages** from full **RAM** into dedicated **swap space** on **secondary storage (HDD/SSD)**, freeing RAM for active tasks, and **swaps pages back into RAM** whenever the CPU needs them again.",
      },
      {
        id: "hardware-architecture-m1-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "virtual-cloud-networking",
        question:
          "Which statement accurately describes a **MAC (Media Access Control) address**?",
        options: [
          "A 32-bit denary address assigned temporarily by a DHCP server each time you join Wi-Fi.",
          "A 128-bit hexadecimal logical routing address separated into 8 groups by colons.",
          "An encrypted password used by cloud servers to compress files before transmission.",
          "A 48-bit hexadecimal hardware identifier hardcoded into the NIC, split into a 24-bit manufacturer ID and a 24-bit device serial number.",
        ],
        answerIndex: 3,
        hints: [
          "MAC addresses have `6` pairs of hex digits (`6 × 8` bits).",
          "What do the first `3` pairs vs the last `3` pairs identify?",
        ],
        explanation:
          "A **MAC address** is a **48-bit hexadecimal** physical address (`6` pairs of hex digits) stored in the **NIC**: the first `24` bits identify the **manufacturer** and the second `24` bits are the **unique device serial number**. `32`-bit denary is IPv4 and `128`-bit hex is IPv6.",
      },
      {
        id: "hardware-architecture-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "Which of the following is a **valid IPv4 address**?",
        options: [
          "`192.168.256.10`",
          "`10.0.14.99.2`",
          "`00:1A:2B:3C:4D:5E`",
          "`172.16.254.1`",
        ],
        answerIndex: 3,
        hints: [
          "An IPv4 address consists of **exactly 4** denary octets separated by dots.",
          "Each 8-bit octet must lie between `0` and `255` inclusive!",
        ],
        explanation:
          "`172.16.254.1` has **4 denary numbers**, all within **`0–255`**, separated by dots (`32` bits total). `192.168.256.10` is invalid because **`256 > 255`**, `10.0.14.99.2` has 5 numbers instead of 4, and `00:1A:2B:3C:4D:5E` is a 48-bit MAC address.",
      },
      {
        id: "hardware-architecture-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "von-neumann-fde",
        question:
          "What is the defining principle of the **stored-program concept** in Von Neumann architecture?",
        options: [
          "Program instructions are held permanently in ROM while only numeric data may enter RAM.",
          "Program instructions and the data they process share one common primary memory and system buses.",
          "Program instructions travel across the Address Bus while numeric data uses the Control Bus.",
          "Program instructions execute straight from magnetic HDD platters without loading into primary memory.",
        ],
        answerIndex: 1,
        hints: [
          "Ask yourself how many separate RAM banks a classic Von Neumann machine uses for code vs data.",
          "Instructions and data travel along the same shared bus pathways from one main memory.",
        ],
        explanation:
          "In **Von Neumann architecture**, both **program instructions and data** reside together in **one common primary memory (`RAM`)** and share the same system buses. A common student trap is assuming instructions live exclusively in `ROM` (only start-up firmware lives in `ROM`) or that the CPU executes directly from an HDD.",
      },
      {
        id: "hardware-architecture-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "von-neumann-fde",
        question:
          "Which component inside a Von Neumann CPU contains the **system clock** and sends timing and control signals along the **Control Bus** to coordinate all other components?",
        options: [
          "Arithmetic and Logic Unit (`ALU`)",
          "Memory Address Register (`MAR`)",
          "Current Instruction Register (`CIR`)",
          "Control Unit (`CU`)",
        ],
        answerIndex: 3,
        hints: [
          "Think of the 'conductor' inside the CPU that manages fetch, decode, and execute timing.",
          "Its name directly matches the bus carrying read, write, and clock signals.",
        ],
        explanation:
          "The **Control Unit (`CU`)** houses the **system clock**, decodes instructions, and sends timing and **control signals** along the Control Bus. Students often confuse the `CU` with the `ALU` (which carries out arithmetic and logical comparisons) or `CIR` (which merely holds the current instruction).",
      },
      {
        id: "hardware-architecture-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "How does a **1D barcode scanner** convert printed parallel black-and-white stripes into digital item numbers at a shop till?",
        options: [
          "A red laser or LED illuminates the barcode; dark bars absorb light while white spaces reflect light back to a photodiode sensor.",
          "An electromagnet sweeps across metallic ink stripes to detect alternating north and south magnetic polarities.",
          "Three corner alignment squares trigger a smartphone camera to decrypt thousands of characters stored inside the barcode.",
          "A heated printhead vaporises dark stripes on the label so an acoustic sensor can record the resulting pops.",
        ],
        answerIndex: 0,
        hints: [
          "Think about what dark ink and white paper do when struck by red light.",
          "Which optical sensor turns reflected light intensity into an electrical binary waveform?",
        ],
        explanation:
          "A **barcode scanner** shines a **red laser or LED** onto the bars: **dark bars absorb light** while **white spaces reflect light** back to a **photodiode**, generating a binary waveform converted into digits for a stock database lookup. A common trap is confusing 1D barcodes with 2D QR codes (which use three corner squares and hold thousands of characters).",
      },
      {
        id: "hardware-architecture-m1-q19",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "primary-secondary-storage",
        question:
          "Which statement accurately distinguishes **primary memory** from **secondary storage** in a computer system?",
        options: [
          "Primary memory is always non-volatile, whereas all secondary storage loses data when power is switched off.",
          "Primary memory stores only archived photos, whereas secondary storage holds CPU registers and L1 cache.",
          "Primary memory (RAM and ROM) is directly addressable by the CPU, whereas secondary storage is not directly accessible by the CPU.",
          "Primary memory connects via external USB ports, whereas secondary storage is wired straight to the CPU's Address Bus.",
        ],
        answerIndex: 2,
        hints: [
          "Can the CPU fetch an instruction directly from an HDD or SSD over its Address Bus?",
          "Remember that primary memory includes **both** `RAM` (volatile) and `ROM` (non-volatile).",
        ],
        explanation:
          "**Primary memory (`RAM` and `ROM`)** is the only storage **directly addressed by the CPU** via its Address and Data Buses, whereas **secondary storage** (`HDD`, `SSD`, optical discs) must copy data into RAM first. A frequent exam trap is claiming primary memory is *always volatile* — forgetting that `ROM` is non-volatile primary memory.",
      },
      {
        id: "hardware-architecture-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "Why was **IPv6** introduced to succeed **IPv4** across the global Internet?",
        options: [
          "IPv4 addresses were hardcoded into NICs at the factory and could never be leased dynamically by DHCP.",
          "IPv4 required 48-bit hexadecimal pairs that routers could not store inside their routing tables.",
          "IPv4 packets could only travel over local wired Ethernet cables and could not pass through Wi-Fi routers.",
          "IPv4's 32-bit address space (about 4.3 billion addresses) was running out, whereas IPv6's 128-bit space provides vastly more unique addresses.",
        ],
        answerIndex: 3,
        hints: [
          "Compare {{2^32}} (~4.3 billion) against the tens of billions of phones, laptops, and IoT devices worldwide.",
          "How many bits wide is an IPv6 address compared to IPv4?",
        ],
        explanation:
          "**IPv4** uses `32` bits ({{2^32}} ≈ `4.3 billion` addresses), causing global **address exhaustion** as connected devices multiplied; **IPv6** expands to `128` bits ({{2^128}} ≈ `3.4 × 10³⁸` addresses). A common trap is confusing IPv4 with `48`-bit factory-hardcoded **MAC** addresses.",
      },
    ],
  },
  {
    id: "hardware-architecture-m2",
    title: "Paper 2: CIE 0478 Exam Application & Register Tracing",
    questions: [
      {
        id: "hardware-architecture-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "At the start of an FDE cycle, `PC = 104` and `ACC = 20`. Memory location `104` holds the instruction `ADD 110`, and memory location `110` holds the denary value `7`. What are the contents of `PC` and `ACC` immediately after this single FDE cycle finishes?",
        options: [
          "`PC = 105`, `ACC = 27`",
          "`PC = 105`, `ACC = 130`",
          "`PC = 104`, `ACC = 27`",
          "`PC = 110`, `ACC = 27`",
        ],
        answerIndex: 0,
        hints: [
          "During Fetch, `PC` increments by `1` to point to the next sequential instruction.",
          "`ADD 110` adds the *contents* stored at address `110` (`7`) to `ACC` (`20`), not the address `110` itself!",
        ],
        explanation:
          "During Fetch, `PC` increments from `104` to **`105`**. During Execute, the value `7` at address `110` is fetched via `MAR`/`MDR` and added to `ACC`: `20 + 7 =` **`27`**. Adding the address `110` (`20 + 110 = 130`) confuses the operand address with its stored value.",
      },
      {
        id: "hardware-architecture-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "A student upgrades a laptop from a **2-core 3.0 GHz** CPU to a **4-core 3.0 GHz** CPU (same cache size), expecting a single-threaded Python script to finish in **half the time**. Why does execution time barely change?",
        options: [
          "Adding extra processor cores cuts the physical width of the unidirectional Address Bus in half, halving addressable main RAM.",
          "A 4-core processor automatically halves each core's clock frequency to 1.5 GHz whenever all four cores are powered simultaneously.",
          "Sequential instructions in a single-threaded script depend on earlier steps and cannot be split across cores, plus inter-core overhead.",
          "Additional processor cores only accelerate non-volatile ROM bootstrap checks and cannot execute instructions fetched from RAM.",
        ],
        answerIndex: 2,
        hints: [
          "Can Core 2 calculate step 2 if step 2 needs the output that Core 1 hasn't finished computing in step 1?",
          "Also recall the coordination overhead between cores.",
        ],
        explanation:
          "Software that is **not written for parallel processing** (where each instruction depends on the previous result) runs on a **single core**, and even multi-threaded tasks spend time **communicating/synchronising between cores** via channels.",
      },
      {
        id: "hardware-architecture-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "Which risk is directly caused by **overclocking** a CPU beyond its manufacturer-rated clock frequency?",
        options: [
          "Instructions execute out of sync before the previous operation finishes (causing crashes/corruption) alongside dangerous overheating.",
          "Capacitor-based DRAM permanently transforms into SRAM flip-flops and cuts the computer's main memory capacity in half.",
          "The unidirectional Address Bus reverses electrical direction and continuously overwrites the Program Counter (`PC`) register.",
          "Non-volatile ROM loses its permanent firmware retention and erases the bootstrap loader whenever clock speed exceeds 4 GHz.",
        ],
        answerIndex: 0,
        hints: [
          "What happens if the next clock pulse fires *before* signals have finished travelling through the ALU?",
          "Faster switching of billions of transistors also dissipates much more thermal energy.",
        ],
        explanation:
          "**Overclocking** triggers the next clock tick before transistor pathways finish settling — causing **unsynchronised operations (system crashes / corrupted data)** — and generates excessive heat (**overheating**) that can permanently damage CPU hardware.",
      },
      {
        id: "hardware-architecture-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "An embedded controller has a **14-bit unidirectional Address Bus**, and each addressable memory location holds `1 byte`. How many **KiB** of primary memory can this CPU directly address? (Use CIE IEC `1 KiB = 1024 bytes`.)",
        options: [
          "`4 KiB`",
          "`14 KiB`",
          "`64 KiB`",
          "`16 KiB`",
        ],
        answerIndex: 3,
        hints: [
          "A 14-bit Address Bus addresses {{2^14}} byte locations.",
          "Since `1 KiB = 1024 =` {{2^10}} bytes, divide {{2^14}} by {{2^10}} using laws of indices!",
        ],
        explanation:
          "Total locations = {{2^14}} `= 16,384` bytes. Dividing by `1024` ({{2^10}}) gives {{2^4}} **`= 16 KiB`**. (`64 KiB` would require a `16`-bit Address Bus, and `4 KiB` would come from a `12`-bit bus.)",
      },
      {
        id: "hardware-architecture-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "How does a **DLP (Digital Light Processing)** projector create a colour image on a classroom wall?",
        options: [
          "Dichroic mirrors split white light into separate red, green, and blue beams passing through three liquid-crystal panels and a prism.",
          "Three separate coloured lasers scan line-by-line across a photosensitive toner drum.",
          "Self-emissive organic LEDs mounted on the wall glow when struck by infrared beams.",
          "Millions of microscopic tilting mirrors on a DMD chip reflect white light through a spinning RGB colour wheel toward the lens.",
        ],
        answerIndex: 3,
        hints: [
          "DLP stands for *Digital Light Processing* and uses a **DMD** (Digital Micromirror Device) chip.",
          "Dichroic mirrors + 3 monochrome panels + prism is the mechanism of an **LCD** projector!",
        ],
        explanation:
          "A **DLP projector** uses millions of tiny **tilting micro-mirrors** (`ON`/`OFF` tilt angles control brightness/greyscale) paired with a **spinning RGB colour wheel**. Splitting light with dichroic mirrors into 3 panels + a prism describes an **LCD projector**.",
      },
      {
        id: "hardware-architecture-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "In a **laser printer**, what is the exact function of the heated **fuser** rollers near the paper exit?",
        options: [
          "They apply a uniform positive electrostatic charge across the photosensitive drum before the laser scans.",
          "They melt and press the powdered toner permanently into the fibres of the paper so it does not smudge.",
          "They vaporise liquid ink into tiny bubbles inside the moving printhead nozzles.",
          "They slice a 3D CAD file into 0.1 mm horizontal layers of molten plastic.",
        ],
        answerIndex: 1,
        hints: [
          "Laser printers use dry **powdered toner**, not liquid ink.",
          "After toner transfers from the drum onto oppositely charged paper, it is only sitting loosely on the surface until the final step!",
        ],
        explanation:
          "The **heated fuser rollers** apply heat and pressure to **melt the dry powdered toner permanently onto the paper**. Vaporising liquid ink into bubbles is a **thermal bubble inkjet** mechanism.",
      },
      {
        id: "hardware-architecture-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "Which statement accurately describes two genuine technical advantages of **QR codes** over traditional **1D barcodes** at an airport boarding gate?",
        options: [
          "QR codes store binary domains magnetically in metallic ink so scanners can still read them in complete darkness without any optical camera.",
          "QR codes contain microscopic volatile DRAM cells embedded inside boarding-pass paper to update departure gate numbers automatically.",
          "QR codes hold thousands of characters directly without a database lookup and include built-in error correction if partially damaged.",
          "QR codes require a specialized 650 nm red laser barcode wand and can only decode successfully when held strictly upright.",
        ],
        answerIndex: 2,
        hints: [
          "A 1D barcode holds ~`30` digits; how much data fits in a 2D QR matrix?",
          "Why can a crumpled or smudged QR code still scan cleanly from any angle?",
        ],
        explanation:
          "**QR codes** store **far more data** (~`4,000+` characters vs ~`30` digits), feature **3 corner alignment squares** so smartphone cameras can scan them from **any orientation** without a laser, and include **error-correction** redundancy so smudged codes still decode.",
      },
      {
        id: "hardware-architecture-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "A car's anti-lock braking system (`ABS`) detects whether one wheel is locking up and skidding by measuring changes in a toothed iron ring rotating past the axle. Which sensor is most suitable?",
        options: [
          "Humidity sensor",
          "Magnetic field sensor",
          "Gas sensor",
          "pH sensor",
        ],
        answerIndex: 1,
        hints: [
          "As iron teeth pass a magnet on the wheel hub, which physical field fluctuates?",
          "CIE 0478 explicitly lists ABS wheel-speed detection as a classic application of this sensor!",
        ],
        explanation:
          "A **magnetic field sensor** detects the changing magnetic flux as the toothed ferromagnetic wheel hub spins, allowing the ABS microprocessor to spot a locking wheel immediately.",
      },
      {
        id: "hardware-architecture-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "Which row correctly matches **Magnetic HDD** and **Optical Disc** track geometries?",
        options: [
          "Magnetic HDD: Concentric circular tracks divided into sectors | Optical Disc: Single spiral track of pits and lands",
          "Magnetic HDD: Concentric tracks without sectors | Optical Disc: Dual electromagnetic platters",
          "Magnetic HDD: Single spiral track | Optical Disc: Concentric circular tracks",
          "Magnetic HDD: Floating-gate matrix | Optical Disc: Magnetic sectors",
        ],
        answerIndex: 0,
        hints: [
          "Think of a vinyl record / CD playing continuously from the hub outward vs an HDD head jumping between rings.",
          "HDD platters divide rings into wedge-shaped **sectors**.",
        ],
        explanation:
          "A **Magnetic HDD** organises spinning platters into **concentric circular tracks** subdivided into **sectors**. An **Optical Disc** (`CD`/`DVD`/`Blu-ray`) uses **one continuous spiral track** of **pits and lands** starting from the centre.",
      },
      {
        id: "hardware-architecture-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "A student brings an **ultrabook laptop** onto a bumpy school bus every morning. Why is an **SSD** strongly preferred over a **magnetic HDD** inside this laptop?",
        options: [
          "An SSD uses a 405 nm blue laser that ignores bus vibrations.",
          "An SSD has zero moving parts so vibrations cannot cause a mechanical head crash, plus it boots faster and uses less battery power.",
          "An SSD is cheaper per TiB than an HDD and has unlimited write/erase cycles forever.",
          "An SSD is primary memory directly connected to the CPU's `MAR` so no RAM is needed.",
        ],
        answerIndex: 1,
        hints: [
          "What happens to a spinning HDD platter if the read/write head touches the surface during a jolt?",
          "Check cost per GiB and write endurance — those are HDD advantages, not SSD advantages!",
        ],
        explanation:
          "Because an **SSD** uses solid-state NAND flash transistors with **no moving mechanical parts**, bus bumps cannot cause a **head crash**, while giving **much faster boot/load speeds**, silent operation, lighter weight, and lower battery drain.",
      },
      {
        id: "hardware-architecture-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "When you press the power button on a completely switched-off PC, what is the **very first software** executed by the CPU, and where is it stored?",
        options: [
          "The full Windows/macOS graphical desktop stored in volatile DRAM.",
          "User application code stored inside the CPU's SRAM L1 cache.",
          "The bootstrap loader / BIOS firmware stored in non-volatile ROM.",
          "A swap page stored in virtual memory on the magnetic hard drive.",
        ],
        answerIndex: 2,
        hints: [
          "At the instant power turns on, volatile DRAM and SRAM cache are completely empty!",
          "Which non-volatile **primary** memory chip can the CPU address immediately?",
        ],
        explanation:
          "Because RAM and cache are volatile (empty at power-on), the CPU immediately fetches the **bootstrap loader / BIOS** from **non-volatile ROM**, which runs hardware checks and loads the operating system from secondary storage into RAM.",
      },
      {
        id: "hardware-architecture-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "A user opens 25 heavy browser tabs and a 3D renderer on a PC with only `4 GiB` of RAM. The hard drive activity light stays solid red and every mouse click takes 10 seconds to respond. What is this phenomenon called, and what is the most effective hardware upgrade to stop it?",
        options: [
          "Disk thrashing — install more physical RAM so fewer pages need constant swapping to secondary storage.",
          "Packet collision — assign a static IPv6 address on the router.",
          "Data skew — replace parallel internal buses with a serial USB cable.",
          "Clock overclocking — lower the CPU clock speed in the BIOS.",
        ],
        answerIndex: 0,
        hints: [
          "When RAM is tiny compared to open apps, the OS spends almost 100% of its time swapping pages in and out of virtual memory.",
          "What CIE 0478 term describes that constant page-swapping bottleneck?",
        ],
        explanation:
          "Excessive, continuous swapping of pages between full RAM and much slower HDD/SSD virtual memory is called **disk thrashing**. Installing **more physical RAM** keeps working pages in fast DRAM and eliminates the constant swapping.",
      },
      {
        id: "hardware-architecture-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "A hospital stores strictly confidential patient X-rays on remote servers owned, hosted, and ring-fenced **exclusively for that hospital** behind its own enterprise firewall, while using a third-party cloud vendor only for public appointment brochures. Which cloud deployment model is the hospital using overall?",
        options: [
          "Offline optical storage",
          "Local volatile cache",
          "Hybrid cloud",
          "Public cloud only",
        ],
        answerIndex: 2,
        hints: [
          "Dedicated single-organisation cloud = **Private cloud**; shared multi-tenant provider = **Public cloud**.",
          "What do we call combining both models?",
        ],
        explanation:
          "A **Hybrid cloud** keeps confidential data on a dedicated **private cloud** while leveraging a cost-effective **public cloud** for non-sensitive workloads.",
      },
      {
        id: "hardware-architecture-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "Why must a company's public **e-commerce web server** use a **static IP address** rather than a dynamic IP address leased from DHCP?",
        options: [
          "Because static IP addresses double the bandwidth of fibre-optic cables.",
          "So DNS records and customers can reliably reach the server at the same unchanging network address without connection failures when leases renew.",
          "Because dynamic IP addresses are 48-bit MAC addresses that only work on wired Ethernet cables.",
          "Because routers block all packets sent from dynamic IP addresses onto the Internet.",
        ],
        answerIndex: 1,
        hints: [
          "What would happen if the web server's IP address changed every 12 hours while DNS servers still pointed to yesterday's IP?",
          "Dynamic IPs work fine on the Internet for client laptops, just not for servers people need to find!",
        ],
        explanation:
          "A **static IP** never changes, ensuring **DNS servers** and external clients always locate the web/FTP/email server reliably without downtime caused by changing DHCP leases.",
      },
      {
        id: "hardware-architecture-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "When a **router** receives a data packet arriving from a home LAN destined for an overseas web server, how does it decide where to send the packet next?",
        options: [
          "It converts continuous analogue telephone tones into digital binary packets without inspecting any header IP addresses.",
          "It opens and reads the payload's HTML text and broadcasts identical copies of the packet to every device on the LAN.",
          "It permanently overwrites the sender's factory-assigned 48-bit NIC MAC address inside ROM before forwarding the packet.",
          "It inspects the destination IP address in the header and consults its routing table to forward the packet to the best next hop.",
        ],
        answerIndex: 3,
        hints: [
          "Which part of a packet carries routing addresses — header, payload, or trailer?",
          "What internal table does a router check to pick the optimal next hop?",
        ],
        explanation:
          "A **router** reads the **destination IP address** inside the **packet header** and looks up its **routing table** to forward the packet along the optimal next network hop toward its destination.",
      },
      {
        id: "hardware-architecture-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "During the **Decode** stage of the FDE cycle, the Control Unit splits the binary instruction inside `CIR` into two parts. What are those two parts and their meanings?",
        options: [
          "The address bus header (bus direction) and the clock divider (CPU frequency in GHz).",
          "The manufacturer ID (first 24 bits) and the device serial number (last 24 bits).",
          "The opcode (specifying the operation to perform) and the operand (specifying the data value or memory address).",
          "The cache tag (SRAM refresh rate) and the accumulator flag (current ALU total).",
        ],
        answerIndex: 2,
        hints: [
          "Look at an example instruction such as `ADD 205`: one part says *what to do* and the other says *what to act on*.",
          "Both terms start with `op...`!",
        ],
        explanation:
          "When decoding `CIR`, the `CU` separates the **opcode** (the binary command specifying *what operation* to perform, such as `ADD`) from the **operand** (the *data or memory address* used by that operation). A common trap is confusing these instruction fields with the `24`-bit halves of a **MAC address** or mixing up opcode and operand.",
      },
      {
        id: "hardware-architecture-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "An automated hospital dosing unit must measure the **rate at which liquid medicine moves along a drip tube** and the **height of liquid remaining inside the storage tank**. Which pair of CIE sensors is required?",
        options: [
          "Flow sensor and level sensor",
          "Moisture sensor and humidity sensor",
          "Acoustic sensor and accelerometer",
          "Magnetic field sensor and pH sensor",
        ],
        answerIndex: 0,
        hints: [
          "One sensor measures liquid/gas *rate* through a pipe; the other measures liquid *height* in a tank.",
          "Avoid moisture/humidity — those measure soil dampness and air water vapour!",
        ],
        explanation:
          "A **flow sensor** measures the **rate of liquid or gas** moving through a hospital drip or fuel pipe, and a **level sensor** measures the **height of liquid** in a tank or vat. Many students fall into the trap of picking **moisture** or **humidity** sensors whenever a question mentions liquids.",
      },
      {
        id: "hardware-architecture-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "How does a **digital camera** convert light from a photograph subject into digital RGB pixel values?",
        options: [
          "A 650 nm red laser scans across the scene and measures reflection differences from pits and lands.",
          "A vibrating diaphragm moves a magnetic coil behind the lens while a DAC converts digital bytes into light rays.",
          "A spinning RGB colour wheel bounces sunlight off millions of tilting micro-mirrors onto photographic film.",
          "Light passes through a lens onto a CCD or CMOS grid of photodiodes, and an ADC converts each pixel's charge into RGB values.",
        ],
        answerIndex: 3,
        hints: [
          "What light-sensitive photodiode array sits behind a digital camera's lens?",
          "Electrical charge on each photodiode is analogue — which converter turns it into binary RGB values?",
        ],
        explanation:
          "In a **digital camera**, light focuses through a lens onto a **CCD/CMOS** sensor grid of millions of photodiodes, and an **ADC** converts each pixel's analogue electrical charge into digital **RGB** values. Students often confuse this with a **DLP projector** (spinning RGB wheel + micro-mirrors) or mistakenly name a **DAC** instead of an **ADC**.",
      },
      {
        id: "hardware-architecture-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "Why do large archival data centres frequently choose **magnetic Hard Disk Drives (`HDDs`)** over **Solid-State Drives (`SSDs`)** for storing petabytes of long-term NAS backups?",
        options: [
          "HDDs contain zero moving parts, giving them near-zero seek latency and total immunity to physical drops.",
          "HDDs offer a much lower cost per TiB, huge single-drive capacities, and high read/write longevity for archival workloads.",
          "HDDs connect directly to the CPU's unidirectional Address Bus so archival backups bypass main RAM completely.",
          "HDDs encode data optically with a 405 nm blue-violet laser, making them completely immune to strong magnetic fields.",
        ],
        answerIndex: 1,
        hints: [
          "Think about budget and capacity when storing `100+ TiB` in a stationary server rack.",
          "Recall which drive type has limited flash write/erase endurance and costs more per GiB.",
        ],
        explanation:
          "**Magnetic HDDs** provide a **very low cost per TiB**, massive capacities (`4–20 TiB` per drive), and **high read/write longevity**, making them ideal for stationary archival servers and NAS backups. A common misconception is assuming SSDs beat HDDs on every metric — forgetting that SSDs cost more per GiB and have finite flash write endurance.",
      },
      {
        id: "hardware-architecture-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "In the factory-assigned MAC address `B8:27:EB:4C:91:0A`, what does the **second half** (`4C:91:0A`) specifically identify?",
        options: [
          "The 24-bit Manufacturer ID (OUI) identifying the company that built the hardware.",
          "The dynamic IPv4 subnet mask temporarily leased by the local Wi-Fi router's DHCP server.",
          "The 32-bit global routing location assigned by the user's Internet Service Provider.",
          "The 24-bit unique serial number assigned to that specific Network Interface Card (`NIC`).",
        ],
        answerIndex: 3,
        hints: [
          "A 48-bit MAC address splits into two equal `24`-bit halves (`3` hex pairs each).",
          "The *first* three hex pairs (`B8:27:EB`) identify the manufacturer — what must the *last* three pairs identify?",
        ],
        explanation:
          "In a `48`-bit **MAC address**, the first `24` bits (`B8:27:EB`) are the **Manufacturer ID (OUI)**, and the **second `24` bits (`4C:91:0A`)** are the **unique device serial number** of that specific `NIC`. Students frequently reverse the two halves and pick Manufacturer ID for the second half.",
      },
    ],
  },
  {
    id: "hardware-architecture-m3",
    title: "Paper 3: Grade 9 Stretch, Edge Cases & Examiner Traps",
    questions: [
      {
        id: "hardware-architecture-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "von-neumann-fde",
        question:
          "Trace **two consecutive** FDE cycles carefully. Initially `PC = 50` and `ACC = 10`. Memory holds:\n- Address `50`: `LOAD 60` (load value at address `60` into `ACC`)\n- Address `51`: `ADD 61` (add value at address `61` to `ACC`)\n- Address `60`: `25`\n- Address `61`: `8`\n\nWhat are the values in `MAR`, `MDR`, `PC`, and `ACC` right after **both** cycles finish?",
        options: [
          "`MAR = 61`, `MDR = 8`, `PC = 52`, `ACC = 43`",
          "`MAR = 61`, `MDR = 8`, `PC = 51`, `ACC = 33`",
          "`MAR = 61`, `MDR = 8`, `PC = 52`, `ACC = 33`",
          "`MAR = 51`, `MDR = ADD 61`, `PC = 52`, `ACC = 43`",
        ],
        answerIndex: 2,
        hints: [
          "Careful: `LOAD 60` *replaces* `ACC` (`10` is overwritten by `25`, NOT added!).",
          "During the Execute phase of cycle 2 (`ADD 61`), operand `61` is placed in `MAR` and `8` is read into `MDR` while `PC` already incremented to `52` during Fetch.",
        ],
        explanation:
          "Cycle 1 (`LOAD 60`): `PC → 51`, `ACC` becomes `25` (overwriting `10`!). Cycle 2 (`ADD 61`): Fetch increments `PC →` **`52`**; Execute puts operand address **`61`** in `MAR`, fetches **`8`** into `MDR`, and computes `25 + 8 =` **`33`** in `ACC`.",
      },
      {
        id: "hardware-architecture-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "von-neumann-fde",
        question:
          "During execution of a conditional jump instruction (jump to address `400` if a condition is met) stored at address `212`, `PC` was incremented to `213` during the **Fetch** stage. If the branch condition is **TRUE**, what happens during the **Execute** stage?",
        options: [
          "`MAR` automatically increments `213` to `214` and discards the target address `400` without branching.",
          "The bidirectional Data Bus becomes unidirectional so the literal operand `400` can be added directly into `ACC`.",
          "The address `400` is written into `PC` (overwriting `213`), so the next Fetch cycle reads from address `400`.",
          "`CIR` is cleared to `0` immediately while `PC` stays fixed at `213` for the rest of the running program.",
        ],
        answerIndex: 2,
        hints: [
          "How does a CPU jump to a non-sequential part of a program (like a `WHILE` loop or `IF` branch)?",
          "Whichever address is in `PC` at the start of the *next* Fetch cycle is the instruction that runs next!",
        ],
        explanation:
          "Normally `PC` increments by `1` during Fetch (`212 → 213`), assuming sequential execution. When a jump/branch executes, it **overwrites `PC` with the target address (`400`)**, redirecting the next Fetch cycle to `400`.",
      },
      {
        id: "hardware-architecture-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "von-neumann-fde",
        question:
          "A CPU designer widens the **Address Bus** from `20` bits to `24` bits and widens the **Data Bus** from `16` bits to `32` bits. What is the exact combined hardware effect?",
        options: [
          "Addressable memory locations increase by a factor of `4`, and `2` bytes (`16` bits) are transferred per memory bus read.",
          "Addressable memory locations increase by a factor of `16` ({{2^4}}), and twice as many bits (`32` vs `16`) transfer per memory operation.",
          "Addressable memory locations increase by a factor of `2`, and the bidirectional Control Bus becomes strictly unidirectional.",
          "Addressable memory locations increase by only `+4` extra bytes, while the CPU system clock speed doubles automatically.",
        ],
        answerIndex: 1,
        hints: [
          "Adding `4` extra address wires multiplies addressable locations by {{2^4}}, NOT by `4`!",
          "Data Bus width determines word size transferred in parallel per read/write.",
        ],
        explanation:
          "Increasing Address Bus width by `4` bits multiplies addressable locations by {{2^24 / 2^20}} = {{2^4}} **`= 16` times**, while doubling the Data Bus from `16` to `32` bits lets **twice as many bits** travel in parallel per cycle.",
      },
      {
        id: "hardware-architecture-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "Which statement best defines a CPU's **instruction set**?",
        options: [
          "The complete list of binary machine-code commands (opcodes) that a specific CPU model can decode and execute natively.",
          "The user manual printed inside a motherboard box explaining how to install RAM sticks.",
          "The collection of IPv4 addresses stored in a home router's routing table.",
          "A high-level Python script written by the user and saved on an external SSD.",
        ],
        answerIndex: 0,
        hints: [
          "Think about what the Control Unit (`CU`) looks up when decoding the binary opcode inside `CIR`.",
          "Why won't `x86` machine code run directly on an `ARM` chip without translation/emulation?",
        ],
        explanation:
          "An **instruction set** is the complete set of **machine-code operations (opcodes + addressing modes)** built into a processor family's hardware decoder (`CU`).",
      },
      {
        id: "hardware-architecture-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "input-output-sensors",
        question:
          "A smart street-lamp controller turns lamps ON when ambient dusk light falls below `50 lux` and OFF above `80 lux`. A student claims: *'Because the street lamp shines light into the street, it is a monitoring system, not a control system.'* Which critique is **most accurate** on CIE 0478?",
        options: [
          "The student is wrong because automated street lamps rely on pH and humidity sensors rather than ambient light sensors.",
          "The student is right because analogue light sensors transmit digital lux values directly to the CPU without needing an ADC.",
          "The student is right because street lamps switch solid-state LEDs electronically rather than moving mechanical electric motors.",
          "The student is wrong: the microprocessor triggers a relay/switch actuator to turn the lamp ON/OFF from light-sensor comparisons.",
        ],
        answerIndex: 3,
        hints: [
          "Does the microprocessor automatically switch hardware output ON/OFF without human intervention?",
          "Why is the light sensor mounted on *top* of the lamp pointing at the sky?",
        ],
        explanation:
          "Automatic street lighting is a **control system**: a **light sensor + ADC** feeds a microprocessor that compares lux against preset thresholds and triggers a **switch/relay actuator** to control the lamp (mounting the sensor on top avoids false feedback from the lamp's own bulb!).",
      },
      {
        id: "hardware-architecture-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "How do **thermal bubble** and **piezoelectric** inkjet printheads differ in the way they eject microscopic droplets of ink?",
        options: [
          "Thermal bubble heats a tiny resistor to vaporise ink into an expanding bubble; piezoelectric applies voltage to flex a crystal behind the nozzle.",
          "Thermal bubble freezes liquid ink droplets using Peltier coolers; piezoelectric melts solid coloured wax sticks onto the page.",
          "Thermal bubble scans a negatively charged laser drum; piezoelectric projects white light through a spinning RGB colour wheel.",
          "Thermal bubble exposes an entire A4 page in a single UV flash; piezoelectric fuses dry powdered toner onto the paper with heated rollers.",
        ],
        answerIndex: 0,
        hints: [
          "*Thermal* = heat creating a vapour bubble.",
          "*Piezoelectric* = a crystal flexing mechanically when voltage is applied.",
        ],
        explanation:
          "**Thermal bubble** printheads heat tiny resistors to vaporise ink into an expanding gas bubble that forces a droplet out; **piezoelectric** printheads apply voltage to a **piezo crystal** so it flexes/vibrates, ejecting ink without heating it.",
      },
      {
        id: "hardware-architecture-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "An outdoor bank ATM in a snowy city needs a touchscreen that **works with thick winter gloves**, **supports multi-touch**, and **keeps working even if the thick glass front gets scratched**. Which touchscreen technology best meets all three criteria?",
        options: [
          "Thermal inkjet screen",
          "Standard 2-layer resistive plastic touchscreen",
          "Capacitive touchscreen",
          "Infrared (IR) touchscreen",
        ],
        answerIndex: 3,
        hints: [
          "Capacitive fails with thick ordinary winter gloves.",
          "Standard resistive has a soft plastic top layer that scratches easily and lacks standard multi-touch.",
        ],
        explanation:
          "An **Infrared (IR) touchscreen** projects an invisible X–Y LED beam grid across durable glass: **any gloved finger** breaks the beams, it supports **multi-touch**, and minor surface scratches do not break an electrical membrane.",
      },
      {
        id: "hardware-architecture-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "input-output-sensors",
        question:
          "A chemical plant maintains a reaction vat strictly at `pH 7.0` and `65 °C`. Which statement would **lose marks** in a CIE 0478 6-mark control-system explanation?",
        options: [
          "\"Signals are sent to valve and heater actuators to adjust conditions in a continuous feedback loop.\"",
          "\"An acid sensor and heat sensor send readings directly to the CPU, which turns on the acid tap and heater.\"",
          "\"The microprocessor compares incoming digital values against stored preset thresholds for pH 7.0 and 65 °C.\"",
          "\"pH and temperature sensors send analogue signals to an ADC, which converts them into digital data for the microprocessor.\"",
        ],
        answerIndex: 1,
        hints: [
          "Spot **three** classic CIE mark-scheme blunders packed into one sentence!",
          "Check the sensor names (*acid/heat* vs *pH/temperature*), missing *ADC*, and missing *preset comparison / actuator*.",
        ],
        explanation:
          "Writing *'acid sensor'* and *'heat sensor'* instead of **pH sensor** and **temperature sensor**, claiming sensors connect *directly* to the CPU **without an ADC**, and omitting **stored preset comparison** and **actuators** loses nearly every mark on CIE 0478!",
      },
      {
        id: "hardware-architecture-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "primary-secondary-storage",
        question:
          "Why must **DRAM** cells be **refreshed** thousands of times every second, whereas **SSD NAND flash** cells retain data for years with the power completely off?",
        options: [
          "DRAM stores each bit as charge on a tiny leaky capacitor that discharges rapidly, whereas SSD floating gates are surrounded by an insulating oxide layer that traps electrons.",
          "DRAM uses volatile 650 nm red optical lasers that fade when power drops, whereas SSDs permanently align magnetic north–south domains with electromagnets.",
          "DRAM stores binary bits on spinning glass platters that slow down due to air friction, whereas SSDs rely on battery-backed SRAM flip-flops.",
          "DRAM is external secondary storage exposed directly to room air, whereas SSD flash memory chips are sealed permanently inside the CPU's ALU.",
        ],
        answerIndex: 0,
        hints: [
          "What electrical component holds the charge in a `1T1C` DRAM cell, and why does it lose that charge in milliseconds?",
          "What keeps electrons from escaping an SSD's **floating gate**?",
        ],
        explanation:
          "Each **DRAM** cell uses a microscopic **capacitor** whose charge leaks away within milliseconds, requiring constant recharge (**refresh**) cycles. In **SSD NAND flash**, electrons tunnel through a dielectric **oxide insulator** onto a **floating gate**, staying trapped without power.",
      },
      {
        id: "hardware-architecture-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "Inside solid-state flash memory, some embedded systems use **NOR** flash rather than **NAND** flash to execute boot code. How does **NOR** flash compare to **NAND** flash?",
        options: [
          "NOR flash is volatile primary memory that loses all stored boot firmware immediately whenever the computer shuts down.",
          "NOR flash stores bits magnetically on spinning platters and therefore costs significantly less per GiB than NAND flash.",
          "NOR flash wires cells in parallel for faster random byte-level reads, but costs more per GiB and has lower density than NAND.",
          "NOR flash uses a 650 nm red optical laser to read microscopic pits and lands along a single continuous spiral track.",
        ],
        answerIndex: 2,
        hints: [
          "NAND stacks cells in series (like a NAND gate) for high density and low cost in SSDs.",
          "NOR connects cells in parallel for fast random code execution, at higher cost.",
        ],
        explanation:
          "**NOR flash** provides **faster random read access** (great for executing firmware/BIOS code), whereas **NAND flash** achieves much **higher density and lower cost per GiB** (making NAND standard for high-capacity SSDs, USB drives, and SD cards).",
      },
      {
        id: "hardware-architecture-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "primary-secondary-storage",
        question:
          "A school server backs up `32` classroom virtual-machine images, each `16 GiB` in size, plus `1024` student folders, each `512 MiB` in size. What is the **exact total backup size in TiB**? (Use CIE IEC `1 TiB = 1024 GiB` and `1 GiB = 1024 MiB`.)",
        options: [
          "`2 TiB`",
          "`1 TiB`",
          "`1.024 TiB`",
          "`0.5 TiB`",
        ],
        answerIndex: 1,
        hints: [
          "Calculate the VM images in GiB first: `32 × 16 GiB`.",
          "Convert the student folders into GiB: `1024 × 512 MiB ÷ 1024`, then add both and divide by `1024 GiB/TiB`!",
        ],
        explanation:
          "VM images = `32 × 16 = 512 GiB`. Student folders = `1024 × 512 MiB ÷ 1024 = 512 GiB`. Total = `512 + 512 = 1024 GiB =` **`1 TiB`**.",
      },
      {
        id: "hardware-architecture-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        question:
          "Examine these four network strings carefully:\n1. `2001:0db8:85a3:0000:0000:8a2e:0370:7334`\n2. `3C:22:FB:A9:04:11`\n3. `192.168.0.255`\n4. `FE80:0000:0000:0000:0202:B3FF:FE1E:832G`\n\nWhich string is **completely invalid**, and why?",
        options: [
          "String 1 (`2001:0db8:...`), because IPv6 only allows 4 groups of digits.",
          "String 2 (`3C:22:FB:A9:04:11`), because MAC addresses cannot contain both letters and numbers.",
          "String 3 (`192.168.0.255`), because `255` exceeds the 8-bit maximum.",
          "String 4 (`...832G`), because hexadecimal only uses digits `0–9` and letters `A–F`, so `G` is not a valid hex digit.",
        ],
        answerIndex: 3,
        hints: [
          "Is `255` valid in 8 bits (`2⁸ − 1 = 255`)? Yes!",
          "Check every character in String 4 against valid base-16 hexadecimal symbols (`0–9`, `A–F`).",
        ],
        explanation:
          "Hexadecimal only uses **`0–9` and `A–F`**, so the trailing **`G`** in String 4 makes it **invalid**! String 1 is a valid 128-bit IPv6 address (`8` groups of `4` hex digits), String 2 is a valid 48-bit MAC address (`6` hex pairs), and `255` (`11111111₂`) is the valid maximum of an 8-bit IPv4 octet.",
      },
      {
        id: "hardware-architecture-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        question:
          "You carry your laptop from your **home Wi-Fi** in Singapore to a **hotel Wi-Fi** in Tokyo without changing any hardware settings. How do your laptop's **MAC address** and **public/local IP address** behave?",
        options: [
          "The NIC's 48-bit MAC address remains unchanged, while the Tokyo hotel's DHCP server assigns a new dynamic IP address for the hotel network.",
          "Both the MAC address and the IP address stay identical in Tokyo.",
          "Both the MAC address and IP address are erased when the laptop sleeps on the flight.",
          "The MAC address changes via DHCP in Tokyo, while the home IP address stays hardcoded in the NIC.",
        ],
        answerIndex: 0,
        hints: [
          "Which address is **physical hardware identity** burned into the WNIC?",
          "Which address is **logical network location** leased by the local router's DHCP server?",
        ],
        explanation:
          "Your WNIC's **48-bit MAC address** is a **static physical hardware identifier** that stays with the laptop, whereas the **IP address** is a **logical location identifier** dynamically reassigned by the hotel's **DHCP** server so packets route to Tokyo instead of Singapore.",
      },
      {
        id: "hardware-architecture-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "A student says: *'When RAM fills up, virtual memory speeds up the computer because SSDs hold 1 TiB whereas RAM only holds 8 GiB.'* Why is this statement **wrong**?",
        options: [
          "Virtual memory can only swap inactive pages onto removable optical CD-ROM discs rather than internal solid-state drives.",
          "Virtual memory is actually allocated inside the CPU's L1 SRAM cache, which holds far less data than main physical RAM.",
          "Virtual memory prevents crashes when RAM fills up, but it is always slower than physical RAM because secondary storage has higher latency.",
          "Virtual memory works by permanently deleting parts of the operating system kernel from primary RAM to free up space.",
        ],
        answerIndex: 2,
        hints: [
          "Compare DRAM nanosecond access speed on the memory bus against SSD/HDD swap transfers.",
          "Virtual memory solves *capacity crashes*, never *speed*!",
        ],
        explanation:
          "Virtual memory **prevents 'out of memory' crashes** when physical RAM is full, but swapping pages to/from **secondary storage (SSD/HDD)** is **much slower** than keeping everything in physical DRAM — and heavy use causes **disk thrashing**.",
      },
      {
        id: "hardware-architecture-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        question:
          "How many **more bits** does an **IPv6** address contain than a **MAC** address, and how many **more bits** than an **IPv4** address?",
        options: [
          "`16` more bits than a MAC address, and `32` more bits than an IPv4 address.",
          "`80` more bits than a MAC address, and `96` more bits than an IPv4 address.",
          "`96` more bits than a MAC address, and `80` more bits than an IPv4 address.",
          "`64` more bits than a MAC address, and `64` more bits than an IPv4 address.",
        ],
        answerIndex: 1,
        hints: [
          "Recall exact bit lengths: `IPv4 = 32`, `MAC = 48`, `IPv6 = 128`.",
          "Subtract carefully: `128 − 48` and `128 − 32`!",
        ],
        explanation:
          "`IPv6 = 128` bits, `MAC = 48` bits (`128 − 48 =` **`80`** more bits), and `IPv4 = 32` bits (`128 − 32 =` **`96`** more bits).",
      },
      {
        id: "hardware-architecture-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "von-neumann-fde",
        question:
          "During the **Execute** stage of `STORE 350` (writing the contents of `ACC` into RAM address `350`), which exact sequence of register and bus actions takes place?",
        options: [
          "The value in `ACC` is placed in `MAR`, address `350` is placed in `MDR`, and `CU` sends a read signal on the Control Bus.",
          "Address `350` is written into `PC` and sent along the bidirectional Address Bus while `CIR` copies `ACC` directly to RAM.",
          "Address `350` is sent along the Control Bus while `ACC` transfers across the unidirectional Data Bus without using `MDR`.",
          "Address `350` goes into `MAR` via the Address Bus, `ACC` goes into `MDR` via the Data Bus, and `CU` sends a write signal on the Control Bus.",
        ],
        answerIndex: 3,
        hints: [
          "Remember what each register holds: `MAR` holds the *memory address*, while `MDR` buffers the *data* being read or written.",
          "Because we are *storing* data into RAM, which signal must the `CU` send along the Control Bus?",
        ],
        explanation:
          "Writing `ACC` to address `350` loads **`350` into `MAR`** (sent on the **Address Bus**), copies **`ACC` into `MDR`** (sent on the **Data Bus**), and triggers a **write signal** from `CU` on the **Control Bus**. A classic exam trap is swapping `MAR` and `MDR` or saying `CU` sends a *read* signal during a `STORE` operation.",
      },
      {
        id: "hardware-architecture-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "input-output-sensors",
        question:
          "Why can a **true OLED screen** display deeper blacks and use less power on dark interfaces than a traditional **LED-backlit LCD screen**?",
        options: [
          "OLED pixels are self-emissive organic diodes that switch completely off to emit zero light for black, whereas LCDs rely on a continuous backlight.",
          "OLED screens contain millions of tilting DMD micro-mirrors behind a spinning RGB wheel, whereas LCDs use heated fuser rollers.",
          "OLED screens shine a 405 nm blue-violet laser across polarised glass, whereas LCDs use capacitive electrostatic fields to block pixels.",
          "OLED pixels trap electrons inside floating-gate NAND flash cells, whereas LCD screens must refresh leaky DRAM capacitors constantly.",
        ],
        answerIndex: 0,
        hints: [
          "Does an LCD pixel generate its own light, or does it twist liquid crystals to block light from behind?",
          "What happens to power draw and brightness when a self-emissive organic diode turns `OFF`?",
        ],
        explanation:
          "True **OLED** displays use **self-emissive organic diodes** — an `OFF` black pixel emits **zero light** and draws no power, producing deeper blacks and thinner panels. **LCD** screens require a **backlight** (often an LED array) shining behind twisting liquid crystals, so some light leaks through dark pixels. Students often confuse *LED-backlit LCD* monitors with true self-emissive OLED/LED screens.",
      },
      {
        id: "hardware-architecture-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "primary-secondary-storage",
        question:
          "A server administrator observes that an ageing **SSD** handling continuous heavy database writes eventually wears out, whereas a rack-mounted **HDD** tolerates far more total write cycles. What physical mechanism causes the SSD's finite write endurance?",
        options: [
          "Spinning magnetic platters gradually demagnetise as the actuator arm scratches concentric sectors during continuous writes.",
          "Leaky DRAM capacitors inside the SSD lose their ability to hold charge after a few thousand refresh cycles.",
          "Repeated program/erase voltages gradually degrade the thin insulating oxide layer around floating gates until electrons can no longer stay trapped.",
          "The internal 650 nm red optical laser dims after prolonged use and can no longer burn sharp pits along the spiral track.",
        ],
        answerIndex: 2,
        hints: [
          "Recall how an SSD traps electrons inside a **floating gate**: what ultra-thin layer do electrons tunnel through?",
          "Rule out any mechanism involving spinning platters, optical lasers, or DRAM capacitors!",
        ],
        explanation:
          "Each SSD program/erase cycle forces electrons through an ultra-thin **silicon dioxide insulating layer** around the **floating gate**; over thousands of write/erase cycles this oxide insulation degrades so cells can no longer trap electrons reliably. A common trap is confusing SSD wear-out with HDD mechanical platter wear or DRAM capacitor leakage.",
      },
      {
        id: "hardware-architecture-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        question:
          "Which statement accurately contrasts a **Universally Administered Address (`UAA`)** with a **Locally Administered Address (`LAA`)** in MAC addressing?",
        options: [
          "A `UAA` is a 128-bit global IPv6 address assigned by an ISP, whereas an `LAA` is a 32-bit private IPv4 address leased by DHCP.",
          "A `UAA` is a temporary MAC address regenerated on every boot, whereas an `LAA` is permanently fused into the motherboard's ROM chip.",
          "A `UAA` identifies only wireless WNIC adapters, whereas an `LAA` identifies only wired Ethernet cables inside a home LAN.",
          "A `UAA` is the permanent MAC address burned into the NIC at the factory, whereas an `LAA` is a MAC address temporarily overridden in software.",
        ],
        answerIndex: 3,
        hints: [
          "Both `UAA` and `LAA` are `48`-bit **MAC** addresses — not IPv4 or IPv6 addresses!",
          "*Universally* = globally unique from the factory; *Locally* = changed locally on a network via software.",
        ],
        explanation:
          "A **`UAA` (Universally Administered Address)** is the standard factory-assigned, globally unique 48-bit MAC address hardcoded into the `NIC`, whereas an **`LAA` (Locally Administered Address)** is a software-overridden MAC address set locally by an administrator or OS. Students frequently confuse `UAA`/`LAA` with public/private **IP** addresses.",
      },
      {
        id: "hardware-architecture-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        question:
          "A software firm hosts confidential payroll records on dedicated servers behind its own corporate firewall used exclusively by its staff, while placing public product brochures on a shared third-party hosting platform. If a student labels the payroll servers alone a **public cloud**, what misconception have they fallen into?",
        options: [
          "They forgot that payroll records must be stored exclusively on offline 700 MiB CD-ROMs rather than networked servers.",
          "They assumed any remote networked server is a public cloud, ignoring that single-organisation dedicated servers behind a firewall form a private cloud.",
          "They confused cloud storage with virtual memory paging because both involve moving data away from a laptop's physical DRAM.",
          "They assumed public cloud servers do not use physical HDD or SSD arrays inside commercial data centres.",
        ],
        answerIndex: 1,
        hints: [
          "Check who owns/uses the payroll servers: *one single organisation behind its own firewall*.",
          "Public cloud shares infrastructure across *multiple client companies*.",
        ],
        explanation:
          "Dedicated remote servers behind a company's own firewall used **exclusively by one organisation** define a **private cloud** (combining it with a shared platform for brochures creates a **hybrid cloud** overall). A frequent student error is calling any remote networked storage a **public cloud**, which specifically means shared multi-tenant third-party infrastructure.",
      },
    ],
  },
  {
    id: "hardware-architecture-m4",
    title: "MCQ Paper 4: CPU Architecture, Peripherals & Storage Mechanisms",
    questions: [
      {
        id: "hardware-architecture-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "von-neumann-fde",
        question:
          "Which operations are carried out specifically by the **Arithmetic and Logic Unit (`ALU`)** inside a Von Neumann processor?",
        options: [
          "Storing the memory address of the next instruction to fetch and incrementing it sequentially after each read.",
          "Generating system clock pulses and transmitting read or write signals across the bidirectional Control Bus.",
          "Performing arithmetic operations (addition, subtraction, shifting) and logical comparisons (`AND`, `OR`, `NOT`, `=`, `<`, `>`).",
          "Holding the permanent bootstrap firmware required to load the operating system kernel from secondary storage.",
        ],
        answerIndex: 2,
        hints: [
          "Read the unit's full name carefully: *Arithmetic* and *Logic* Unit.",
          "Do not mix up the `ALU` with the `CU` (clock & control signals) or `PC` (next instruction address)!",
        ],
        explanation:
          "The **`ALU`** performs **arithmetic calculations** (`+`, `−`, bit shifting) and **logical operations/comparisons** (`AND`, `OR`, `NOT`, `=`, `<`, `>`), storing intermediate results in `ACC`. A common trap is crediting the `ALU` with generating clock pulses or sending control signals — those belong to the **Control Unit (`CU`)**.",
      },
      {
        id: "hardware-architecture-m4-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "A washing machine uses an **embedded microcontroller** with dedicated firmware stored in ROM/flash to control spin speeds and water valves. What is a genuine **disadvantage** of this embedded system compared with a general-purpose PC?",
        options: [
          "Its dedicated firmware is difficult or impossible to upgrade or reprogram without specialist tools or replacing the circuit board.",
          "It consumes far more electrical power and occupies more physical space than a full desktop tower computer.",
          "It reacts too slowly to real-time sensor readings because it must first boot a multi-user desktop operating system.",
          "It costs significantly more to mass-produce per unit than installing a general-purpose multi-core laptop inside the machine.",
        ],
        answerIndex: 0,
        hints: [
          "Low power, small size, low mass-production cost, and fast real-time response are *advantages* of embedded systems!",
          "Think about what happens if the manufacturer discovers a bug in the washing machine's firmware after shipping.",
        ],
        explanation:
          "Embedded systems are **hard or impossible to upgrade/reprogram** (often requiring specialist hardware or swapping the whole control board) and have limited memory. Students frequently fall for the trap of picking *high power draw* or *slow sensor response*, when low power, small size, low cost, and fast real-time response are actually the main **advantages** of embedded systems.",
      },
      {
        id: "hardware-architecture-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "Modern CPUs include `L1`, `L2`, and `L3` **cache** built onto the processor die. What happens when a requested instruction results in a **cache hit**?",
        options: [
          "The CPU bypasses the Control Unit completely and runs the instruction straight from magnetic HDD platters.",
          "The operating system immediately swaps inactive browser tabs into virtual memory on the solid-state drive.",
          "The CPU temporarily increases its clock frequency past factory limits by overclocking the system clock.",
          "The CPU retrieves the instruction directly from ultra-fast on-die SRAM without a slower trip across the bus to main DRAM.",
        ],
        answerIndex: 3,
        hints: [
          "What type of fast memory is CPU cache built from, and what slower memory does it help avoid?",
          "A *hit* means the needed item was already waiting inside the cache!",
        ],
        explanation:
          "A **cache hit** means the required instruction or data is already stored in ultra-fast on-chip **SRAM cache**, avoiding a much slower bus trip to main **DRAM**. A common misconception is thinking cache pulls instructions straight from secondary storage or increases the CPU's GHz clock speed.",
      },
      {
        id: "hardware-architecture-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "A developer compiles a game into native binary machine code for an **`x86`** desktop processor and copies the executable onto an **`ARM`** microcontroller. Why will the executable fail to run natively?",
        options: [
          "Because `ARM` processors contain no Arithmetic and Logic Unit and can only store passive text files.",
          "Because `x86` and `ARM` use different hardware instruction sets, so `ARM`'s Control Unit cannot decode `x86` binary opcodes.",
          "Because compiled binary files lose all their bits whenever copied from volatile DRAM onto an embedded chip.",
          "Because `ARM` processors use a bidirectional Address Bus whereas `x86` processors use a unidirectional Data Bus.",
        ],
        answerIndex: 1,
        hints: [
          "Recall how the Control Unit decodes binary opcodes inside `CIR`.",
          "Every CPU architecture is physically wired for its own specific set of machine-code commands.",
        ],
        explanation:
          "Each CPU family (`x86`, `ARM`) is physically wired around its own **instruction set** of binary opcodes; software compiled for `x86` cannot be decoded natively by an `ARM` Control Unit. Students sometimes blame bus directions or volatile memory instead of **instruction-set incompatibility**.",
      },
      {
        id: "hardware-architecture-m4-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "von-neumann-fde",
        question:
          "A factory robotic-arm board upgrades its **Address Bus** from **`15` wires** to **`17` wires** (storing `1 byte` per memory cell). How does its maximum directly addressable memory change? (Use `1 KiB = 1024 bytes`.)",
        options: [
          "It quadruples from `32 KiB` to `128 KiB`.",
          "It doubles from `32 KiB` to `64 KiB`.",
          "It increases linearly by `2 KiB`, from `15 KiB` to `17 KiB`.",
          "It quadruples from `16 KiB` to `64 KiB`.",
        ],
        answerIndex: 0,
        hints: [
          "Compute {{2^15 / 2^10}} for `15` wires and {{2^17 / 2^10}} for `17` wires.",
          "Each single extra Address Bus wire *doubles* addressable locations, so `2` extra wires multiply capacity by {{2^2}} `= 4`!",
        ],
        explanation:
          "A `15`-wire Address Bus addresses {{2^15}} `= 32,768` bytes (`32,768 ÷ 1024 =` **`32 KiB`**). Adding `2` wires gives {{2^17}} `= 131,072` bytes (`131,072 ÷ 1024 =` **`128 KiB`**), which is **`4` times** larger ({{2^2}}). A classic trap is assuming `+2` wires only *doubles* memory (`64 KiB`) or adds `+2 KiB` linearly.",
      },
      {
        id: "hardware-architecture-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "input-output-sensors",
        question:
          "How does a modern **optical mouse** measure hand movement across a desk without using a rolling rubber ball?",
        options: [
          "An ultrasonic acoustic speaker bounces echoes off the desk edges to calculate the user's grip strength.",
          "Two flexible polyester conductive sheets underneath the mouse press together whenever the wrist moves.",
          "A red LED illuminates the surface while a CMOS sensor captures thousands of surface images per second to track `(Δx, Δy)`.",
          "A magnetic field sensor detects iron-oxide domains pre-recorded along concentric circular tracks inside the mouse mat.",
        ],
        answerIndex: 2,
        hints: [
          "Flip an optical mouse upside down — what colour light shines onto the desk?",
          "A tiny image sensor rapidly compares consecutive snapshots of the desk surface texture.",
        ],
        explanation:
          "An **optical mouse** shines a **red LED** onto the surface while a **CMOS sensor** captures thousands of tiny surface frames per second, comparing shifts to compute **`(Δx, Δy)`** motion. Students sometimes confuse it with a **resistive touchscreen** (two flexible conductive sheets) or an **HDD** (concentric magnetic tracks).",
      },
      {
        id: "hardware-architecture-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "A school archive scans `200` printed historical letters on a flatbed **2D scanner** so students can search, copy, and edit the words inside a document editor. Which software must be paired with the 2D scanner?",
        options: [
          "CAD (Computer-Aided Design) software to generate `(x, y, z)` 3D printer slices.",
          "OCR (Optical Character Recognition) software to convert scanned letter images into editable text.",
          "DHCP (Dynamic Host Configuration Protocol) software to assign dynamic network addresses.",
          "BIOS (Basic Input/Output System) firmware to execute Power-On Self-Test checks.",
        ],
        answerIndex: 1,
        hints: [
          "A raw 2D scan produces a flat image of pixels — you need software that *recognises characters* optically!",
          "Rule out `CAD` (that pairs with **3D** scanners and 3D printers).",
        ],
        explanation:
          "Flatbed **2D scanners** capture images onto a CCD/CMOS array and pair with **OCR (Optical Character Recognition)** software to turn scanned letter shapes into **editable text**. A common student trap is choosing **CAD** software, which is paired with **3D scanners** to produce 3D geometric models.",
      },
      {
        id: "hardware-architecture-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "How does a **microphone** capture a musician's voice so a computer can record it as binary sound data?",
        options: [
          "A DAC sends binary audio to a paper cone that pushes air molecules forward as longitudinal waves.",
          "A CCD photodiode array measures room brightness and converts pixel intensities into audio frequencies.",
          "A red laser scans pits and lands inside the microphone grille and reflects binary pulses to a sensor.",
          "Sound waves vibrate a diaphragm moving a coil near a magnet, inducing an analogue current that an ADC converts into digital binary.",
        ],
        answerIndex: 3,
        hints: [
          "Trace the physical chain from vibrating air → diaphragm/coil → electrical current → binary.",
          "Is converting *analogue* audio into *digital* binary the job of an `ADC` or a `DAC`?",
        ],
        explanation:
          "Incoming sound waves vibrate a **diaphragm** attached to a **coil near a magnet**, inducing a continuous **analogue current** that an **`ADC`** converts into digital binary samples. A frequent trap is reversing microphone and **speaker** mechanics (naming a `DAC` vibrating a cone, which is an *output* device).",
      },
      {
        id: "hardware-architecture-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "A biomedical clinic fabricates custom prosthetics layer-by-layer (`0.1 mm` slices) from CAD designs on a **3D printer**. What manufacturing principle is this, and how do **direct** and **binder** 3D printing differ?",
        options: [
          "Subtractive carving — direct 3D printing uses a red laser to cut away blocks while binder 3D printing sprays inkjet photos.",
          "Electrostatic fusing — direct 3D printing melts powdered toner with fuser rollers while binder 3D printing tilts micro-mirrors.",
          "Additive manufacturing — direct 3D printing extrudes heated material (such as plastic filament), whereas binder 3D printing joins powder layers with a liquid binding agent (glue).",
          "Magnetic layering — direct 3D printing aligns iron-oxide platters while binder 3D printing traps electrons inside floating gates.",
        ],
        answerIndex: 2,
        hints: [
          "Building an object up slice-by-slice *adds* material rather than cutting it away.",
          "Think about *filament extrusion* (direct) vs *bonding powder layers* (binder).",
        ],
        explanation:
          "**3D printing** is **additive manufacturing** (`0.1 mm` slices built layer-by-layer): **direct 3D printing** deposits heated material (such as plastic filament), whereas **binder 3D printing** binds powder layers using a liquid binding agent (glue). Students often confuse additive 3D printing with *subtractive* cutting or laser-printer toner fusing.",
      },
      {
        id: "hardware-architecture-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "How do **speakers** convert digital audio data stored in RAM into audible music in a classroom?",
        options: [
          "Digital audio passes through a DAC and amplifier to drive a coil in a magnetic field, vibrating a cone to produce longitudinal sound waves.",
          "Digital audio passes through an ADC and photodiode to project visible light waves across an LCD prism.",
          "Digital audio passes directly into floating-gate transistors that vibrate polycarbonate optical discs at audio frequency.",
          "Digital audio passes through a piezoelectric ink nozzle that sprays microscopic acoustic droplets into the air.",
        ],
        answerIndex: 0,
        hints: [
          "Audio in RAM is *digital*, while a speaker cone moves smoothly in the *analogue* physical world.",
          "Which converter turns digital data into an analogue signal before amplification?",
        ],
        explanation:
          "**Speakers** pass digital audio through a **`DAC` (Digital-to-Analogue Converter)** and amplifier to drive an electromagnetic **coil** inside a magnetic field, vibrating a **cone** to create **longitudinal sound waves**. A common exam trap is writing **`ADC`** instead of **`DAC`** on the output side.",
      },
      {
        id: "hardware-architecture-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "primary-secondary-storage",
        question:
          "What two essential start-up tasks are carried out by the **BIOS / bootstrap loader** stored in motherboard **ROM** immediately after power-on?",
        options: [
          "Defragmenting scattered HDD sectors and compressing user videos onto cloud servers.",
          "Leasing dynamic IPv6 addresses via DHCP and building the home router's routing table.",
          "Refreshing leaky DRAM capacitors and compiling Python scripts into ARM machine code.",
          "Running POST hardware checks and loading the operating system kernel from secondary storage into RAM.",
        ],
        answerIndex: 3,
        hints: [
          "When power switches on, RAM is empty — what must happen before the desktop OS can run?",
          "First it tests essential hardware (`POST`), then it loads the OS from secondary storage.",
        ],
        explanation:
          "The **bootstrap loader / BIOS** in non-volatile **ROM** runs **POST (Power-On Self-Test)** hardware checks and **loads the OS kernel from secondary storage into volatile RAM**. Students often wrongly assume BIOS manages ongoing runtime tasks like DRAM capacitor refreshing or network DHCP routing.",
      },
      {
        id: "hardware-architecture-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "During a sudden power outage, a student loses the last twenty minutes of unsaved edits in a word processor, yet the installed word-processor application itself launches normally once power returns. Why did this happen?",
        options: [
          "Unsaved edits were stored inside non-volatile ROM, whereas the installed application was held in CPU SRAM cache.",
          "Unsaved edits were held in volatile RAM (erased when power failed), whereas the installed application remained in non-volatile secondary storage.",
          "Unsaved edits were written straight onto optical lands, whereas the installed application was refreshed inside DRAM capacitors.",
          "Unsaved edits were automatically erased by the BIOS POST routine, whereas the application was downloaded from the NIC's MAC chip.",
        ],
        answerIndex: 1,
        hints: [
          "Where do *active, unsaved* edits live while you type before clicking Save?",
          "Where do *installed programs* live permanently so they survive power-off?",
        ],
        explanation:
          "Active documents and unsaved edits live in **volatile RAM** (lost instantly without power), whereas installed software and previously saved files are stored permanently in **non-volatile secondary storage (`SSD`/`HDD`)**. A frequent misconception is claiming installed applications are stored in motherboard **ROM** (which only stores small start-up firmware).",
      },
      {
        id: "hardware-architecture-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "How do the read/write heads inside a **magnetic Hard Disk Drive (`HDD`)** physically store binary `0`s and `1`s on spinning platters?",
        options: [
          "A 780 nm red laser melts microscopic pits and flat reflective lands along a single spiral polycarbonate track.",
          "High voltage forces electrons to tunnel across silicon dioxide into insulated floating-gate transistors.",
          "Four-to-six-transistor flip-flop latches lock electric current around concentric copper rings on the platter.",
          "Electromagnets on an actuator arm magnetise tiny iron-oxide regions on concentric tracks and sectors into opposite polarities.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what physical property *magnetic* platters actually change to store `0` vs `1`.",
          "Match the drive to *electromagnets*, *iron-oxide regions*, and *concentric tracks & sectors*.",
        ],
        explanation:
          "An **HDD** uses **electromagnets** on read/write heads to magnetise tiny **iron-oxide regions** (`North–South` vs `South–North`) along **concentric tracks and wedge-shaped sectors** on spinning platters. A classic exam trap is mixing up HDD magnetic polarity with **optical** pits/lands or **SSD** floating-gate electron trapping.",
      },
      {
        id: "hardware-architecture-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "Compare a standard single-layer **CD (`700 MiB`)** and a single-layer **DVD (`4.7 GiB`)**. Why does the DVD store nearly seven times more data on a disc of identical physical size?",
        options: [
          "A DVD replaces the single optical spiral with concentric magnetic sectors read by an actuator arm.",
          "A DVD uses a 405 nm blue-violet laser that packs floating-gate NAND flash cells inside polycarbonate.",
          "A DVD uses a shorter-wavelength 650 nm red laser (versus 780 nm for CD), focusing a tighter spot onto smaller pits along a closer spiral track.",
          "A DVD spins seven times slower than a CD so each pit can represent seven simultaneous binary digits.",
        ],
        answerIndex: 2,
        hints: [
          "Check the exact laser wavelengths in CIE 0478: CD = `780 nm`, DVD = `650 nm`, Blu-ray = `405 nm`.",
          "A shorter wavelength lets the lens focus a narrower beam onto tighter spiral grooves.",
        ],
        explanation:
          "A **DVD** uses a **`650 nm` red laser** (shorter than a **CD**'s **`780 nm`** red/infrared laser), enabling a **tighter spiral track** with smaller pits and lands (plus optional dual layers). A common trap is mistakenly crediting DVDs with Blu-ray's **`405 nm` blue-violet laser**.",
      },
      {
        id: "hardware-architecture-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "primary-secondary-storage",
        question:
          "A documentary film crew records `40` raw video clips, each `512 MiB` in size. What is the **exact total size in GiB**, and what is the **smallest single-disc CIE 0478 optical format** that can hold all `40` clips on one disc? (Use `1 GiB = 1024 MiB`.)",
        options: [
          "`20 GiB` — fits onto one single-layer `25 GiB` Blu-ray disc.",
          "`20.48 GiB` — requires one dual-layer `50 GiB` Blu-ray disc.",
          "`40 GiB` — requires one dual-layer `50 GiB` Blu-ray disc.",
          "`10 GiB` — fits onto one dual-layer `8.5 GiB` DVD.",
        ],
        answerIndex: 0,
        hints: [
          "Notice `512 MiB` is exactly half of `1 GiB` (`1024 MiB`).",
          "Multiply `40 × 512 ÷ 1024`, then compare the result in `GiB` against `700 MiB` CD, `4.7 / 8.5 GiB` DVD, and `25 / 50 GiB` Blu-ray.",
        ],
        explanation:
          "Total size = `40 × 512 MiB = 20,480 MiB`. Dividing by `1024` (`1 GiB = 1024 MiB`) gives **`20 GiB`**, which fits neatly onto **one single-layer `25 GiB` Blu-ray disc**. A common trap is dividing `20,480` by `1000` (`20.48`) or miscalculating `40 × 512` as `40 GiB`.",
      },
      {
        id: "hardware-architecture-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "virtual-cloud-networking",
        question:
          "Where are your school projects **physically** stored when you upload them to a commercial **cloud storage** service?",
        options: [
          "Inside wireless radio waves orbiting continuously between mobile phone towers without any physical hard drives.",
          "On remote physical servers containing vast arrays of HDDs and SSDs inside third-party data centres accessed over the Internet.",
          "Inside the permanent read-only ROM chip soldered onto your home Wi-Fi router's circuit board.",
          "Inside volatile L3 SRAM cache chips distributed across your laptop's multi-core processor.",
        ],
        answerIndex: 1,
        hints: [
          "'The cloud' is a metaphor — digital bits still require physical non-volatile storage media somewhere on Earth!",
          "Who operates the huge server farms holding those HDD/SSD arrays?",
        ],
        explanation:
          "**Cloud storage** keeps data on **remote physical servers** (large arrays of **HDDs and SSDs** in third-party data centres) accessed over the Internet. A famous CIE misconception is believing cloud files float wirelessly 'in the sky' without physical storage drives.",
      },
      {
        id: "hardware-architecture-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "Why do major **cloud storage** providers mirror customer files across **multiple geographically separated data centres**?",
        options: [
          "So customers can open and edit their cloud documents locally even when completely disconnected from the Internet.",
          "So the customer's laptop never needs local volatile RAM when running memory-intensive video editors.",
          "So every customer receives a free permanent static IPv4 address burned into their NIC at no extra fee.",
          "To provide data redundancy and disaster recovery so files survive if one data centre suffers fire, flood, or hardware failure.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happens if a single building holding all copies of your files catches fire or loses power.",
          "Look for the exact cloud concept: **data redundancy** and **disaster recovery**.",
        ],
        explanation:
          "Mirroring data across multiple distant data centres delivers **data redundancy and automatic off-site disaster recovery**, ensuring files remain intact even if one site fails. Students sometimes mistakenly think mirroring removes the need for an **Internet connection** to reach cloud files.",
      },
      {
        id: "hardware-architecture-m4-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "virtual-cloud-networking",
        question:
          "What two essential hardware roles does a **Wireless Network Interface Card (`WNIC`)** perform inside a laptop?",
        options: [
          "It converts binary data into radio signals to connect to a wireless network AND holds the laptop's hardcoded 48-bit MAC address.",
          "It consults global Internet routing tables AND permanently assigns static IPv6 addresses to overseas web servers.",
          "It stores the motherboard's BIOS bootstrap loader AND executes POST checks whenever the laptop powers on.",
          "It swaps inactive virtual-memory pages from full DRAM onto remote cloud drives whenever RAM reaches 100%.",
        ],
        answerIndex: 0,
        hints: [
          "Think about both the *physical signal conversion* (binary ↔ radio waves) and the *factory hardware identifier* inside a `NIC`/`WNIC`.",
          "Routing between different networks is the job of a **router**, not a `WNIC`!",
        ],
        explanation:
          "A **`NIC`/`WNIC`** enables a device to connect to a network by converting **binary data into electrical or radio signals**, and it holds the factory-burned **`48`-bit MAC address**. A common trap is confusing a `WNIC` with a **router** (which reads destination IPs and consults a routing table between networks).",
      },
      {
        id: "hardware-architecture-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        question:
          "A PC with only **`4 GiB` of physical RAM** regularly opens `10 GiB` of apps and suffers severe **disk thrashing**. The owner swaps the old **HDD** virtual-memory drive for a fast **SSD** while keeping RAM at `4 GiB`. What is the exact outcome?",
        options: [
          "The CPU stops needing DRAM completely and runs all `10 GiB` of applications straight across the Address Bus from the SSD.",
          "Virtual memory swapping disappears completely because SSDs have zero moving parts and unlimited capacity.",
          "Page-swap latency improves compared with an HDD, but heavy continuous swapping still occurs and accelerates SSD write-endurance wear until more RAM is installed.",
          "Disk thrashing becomes even slower than on an HDD because SSDs must refresh leaky capacitors thousands of times per second.",
        ],
        answerIndex: 2,
        hints: [
          "Did switching from HDD to SSD increase the `4 GiB` of physical RAM available for `10 GiB` of apps?",
          "Recall how an SSD's faster speed helps latency, yet what continuous heavy swapping does to flash write endurance!",
        ],
        explanation:
          "Moving swap space from an HDD to an **SSD** reduces swap latency, but because physical RAM is still only `4 GiB` for `10 GiB` of apps, heavy swapping continues and **degrades SSD write endurance faster** — the real fix is **installing more physical RAM**. A classic misconception is thinking an SSD eliminates the need for RAM or lets the CPU execute straight from secondary storage.",
      },
      {
        id: "hardware-architecture-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        question:
          "Which of the following is a **valid, full uncompressed IPv6 address**?",
        options: [
          "`192.168.10.42:8080:0001:0002:0003`",
          "`2001:0db8:0000:1a2b:0000:ff00:0042:8329`",
          "`2001:0db8:85a3:0000:8a2e:0370`",
          "`FE80:0000:0000:0000:0202:B3FF:FE1E:99H1`",
        ],
        answerIndex: 1,
        hints: [
          "An uncompressed IPv6 address has **exactly `8` groups** of `4` hexadecimal digits separated by colons (`:`).",
          "Check BOTH the group count (`8`) AND that every single letter lies within valid hexadecimal (`0–9`, `A–F`)!",
        ],
        explanation:
          "`2001:0db8:0000:1a2b:0000:ff00:0042:8329` has **`8` colon-separated groups** of **`4` valid hexadecimal digits** (`128` bits total). Traps to spot: `...0370` has only **`6` groups**, `...99H1` contains illegal non-hex letter **`H`**, and `192.168...` mixes dot-separated IPv4 notation with colons.",
      },
    ],
  },
  {
    id: "hardware-architecture-m5",
    title: "MCQ Paper 5: Embedded Systems, Sensors, Memory & Network Addressing",
    questions: [
      {
        id: "hardware-architecture-m5-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "Which signals travel **back from hardware components to the Control Unit** along the **Control Bus**, demonstrating that the Control Bus is **bidirectional**?",
        options: [
          "64-bit binary memory addresses generated inside RAM and forwarded upward into the Program Counter.",
          "Hardware interrupt requests and status or bus-grant acknowledgement signals sent from peripherals back to the CU.",
          "Intermediate floating-point arithmetic results travelling directly from secondary storage into the Accumulator.",
          "48-bit hexadecimal MAC addresses broadcast by the system clock to synchronise external monitors.",
        ],
        answerIndex: 1,
        hints: [
          "The `CU` sends read, write, and clock signals *out* — what signals do I/O controllers send *back* to get the CPU's attention?",
          "Think about hardware **interrupt requests** and acknowledgements.",
        ],
        explanation:
          "While the `CU` sends clock, read, and write signals out, peripherals send **interrupt requests** and **status/bus-grant acknowledgements** back to the `CU`, proving the **Control Bus is bidirectional**. A common student trap is assuming only the `CU` ever sends signals on the Control Bus and wrongly calling it unidirectional.",
      },
      {
        id: "hardware-architecture-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "A single-core **`2.0 GHz`** CPU and a single-core **`3.5 GHz`** CPU share the same instruction set and cache size. How many **more** clock pulses per second does the `3.5 GHz` processor generate?",
        options: [
          "`1.5 million` more clock pulses per second",
          "`5.5 billion` more clock pulses per second",
          "`150 million` more clock pulses per second",
          "`1.5 billion` more clock pulses per second",
        ],
        answerIndex: 3,
        hints: [
          "Recall `1 GHz = 1 billion` ({{10^9}}) clock pulses per second.",
          "Subtract `2.0 GHz` from `3.5 GHz` carefully.",
        ],
        explanation:
          "`3.5 GHz − 2.0 GHz = 1.5 GHz`, and because `1 GHz = 1 billion` ({{10^9}}) pulses per second, the faster CPU generates **`1.5 billion`** more clock pulses per second. Students often confuse `GHz` (billions) with `MHz` (`1.5 million`) or accidentally add the two speeds (`5.5 billion`).",
      },
      {
        id: "hardware-architecture-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "During the **Fetch** stage, why is the **Program Counter (`PC`)** incremented by `1` as soon as the fetched instruction is copied toward `CIR`?",
        options: [
          "So `PC` already points to the next sequential memory address ready for the following Fetch cycle unless a branch overwrites it.",
          "So `PC` keeps a running count of how many total instructions the computer has executed since booting.",
          "So `MAR` automatically deletes the old instruction from volatile RAM to prevent memory overflow.",
          "So the ALU can add `1` to the intermediate arithmetic total currently held inside the Accumulator.",
        ],
        answerIndex: 0,
        hints: [
          "Programs usually execute instructions stored at consecutive memory locations (`200`, `201`, `202`...).",
          "Remember the misconception: `PC` holds an *address*, NOT a count of executed instructions!",
        ],
        explanation:
          "Incrementing **`PC` by `1`** during Fetch ensures `PC` points straight to the **next sequential instruction address** for the upcoming cycle (unless a jump/branch instruction later overwrites `PC` during Execute). A classic exam misconception is thinking `PC` counts how many instructions have run since boot.",
      },
      {
        id: "hardware-architecture-m5-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "von-neumann-fde",
        question:
          "At the start of execution, `PC = 300` and `ACC = 12`. RAM holds:\n- Address `300`: `ADD 305`\n- Address `301`: `SUB 306`\n- Address `305`: `18`\n- Address `306`: `5`\n\nImmediately after **two** complete FDE cycles finish, what are the values of `CIR`, `PC`, and `ACC`?",
        options: [
          "`CIR = ADD 305`, `PC = 302`, `ACC = 25`",
          "`CIR = SUB 306`, `PC = 301`, `ACC = 35`",
          "`CIR = SUB 306`, `PC = 302`, `ACC = 25`",
          "`CIR = SUB 306`, `PC = 302`, `ACC = 11`",
        ],
        answerIndex: 2,
        hints: [
          "Cycle 1 fetches `ADD 305` (`PC → 301`) and computes `ACC = 12 + 18 = 30`.",
          "Cycle 2 fetches `SUB 306` into `CIR` (`PC → 302`) and subtracts RAM[`306`] (`5`) from `ACC` (`30`).",
        ],
        explanation:
          "Cycle 1 executes `ADD 305` (`PC → 301`, `ACC = 12 + 18 = 30`). Cycle 2 loads **`SUB 306`** into **`CIR`**, increments **`PC` to `302`**, and subtracts `5` from `30` to leave **`ACC = 25`**. Common traps are leaving `CIR` as the first instruction (`ADD 305`), forgetting to increment `PC` a second time (`301`), or adding `5` instead of subtracting (`35`).",
      },
      {
        id: "hardware-architecture-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "A smart home thermostat is built as an internet-connected (`IoT`) **embedded system**. Which security drawback is specifically linked to network-connected embedded systems on CIE 0478?",
        options: [
          "Embedded ROM chips automatically broadcast the home router's administrator password in plain text every second.",
          "Embedded microcontrollers cannot connect to IPv4 routers because they lack a Control Bus.",
          "Embedded firmware permanently deletes itself from flash memory whenever the Wi-Fi connection drops.",
          "Because embedded firmware is difficult or impossible to patch regularly, internet-connected devices remain vulnerable to remote hacking.",
        ],
        answerIndex: 3,
        hints: [
          "Think about how easy it is to install weekly security updates on a laptop vs a sealed smart appliance.",
          "What happens if a security flaw is found in an internet-facing embedded device that never receives patches?",
        ],
        explanation:
          "If an embedded system is **internet-connected (`IoT`)**, its firmware is often **hard or impossible to patch**, leaving it **vulnerable to hacking** if security flaws go unpatched. Students sometimes wrongly assume embedded devices cannot connect to networks or wipe their non-volatile ROM when offline.",
      },
      {
        id: "hardware-architecture-m5-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "input-output-sensors",
        question:
          "A supermarket installs **automatic sliding entrance doors** while an underground coal mine installs a **methane leak detector**. Which pair of exact CIE 0478 sensors fits these two applications?",
        options: [
          "Moisture sensor and pressure sensor",
          "Infra-red sensor and gas sensor",
          "Humidity sensor and pH sensor",
          "Level sensor and magnetic field sensor",
        ],
        answerIndex: 1,
        hints: [
          "Supermarket doors detect approaching shoppers' body heat or broken IR beams.",
          "Methane (`CH₄`), `CO₂`, and `O₂` levels in mines are measured by which named sensor?",
        ],
        explanation:
          "An **infra-red sensor** (active or passive) detects approaching customers at **automatic supermarket doors**, and a **gas sensor** monitors **methane levels (and other gases such as `CO₂`/`O₂`) in mines**. Students frequently lose marks by writing vague non-CIE labels like 'movement sensor' or 'air sensor', or confusing **gas** with **humidity**.",
      },
      {
        id: "hardware-architecture-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "During a voice call, a smartphone automatically disables its touchscreen whenever the user holds the handset against their ear so their cheek does not press buttons. Which exact CIE 0478 sensor detects the ear's closeness?",
        options: [
          "Proximity sensor",
          "Accelerometer",
          "pH sensor",
          "Flow sensor",
        ],
        answerIndex: 0,
        hints: [
          "This sensor measures how *close* an object is without physical contact — also used in robot collision avoidance.",
          "Careful: do not confuse it with the sensor that detects screen rotation/tilt!",
        ],
        explanation:
          "A **proximity sensor** detects nearby objects (turning off a phone screen next to the user's ear or helping robots avoid obstacles). A very common student trap is choosing **accelerometer**, which measures orientation tilt and sudden acceleration rather than nearness to an ear.",
      },
      {
        id: "hardware-architecture-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "A bakery installs a **resistive touchscreen** beside a dusty flour mixer because staff wear thick food-safe gloves. Which set of **disadvantages** of resistive touchscreens must the bakery accept?",
        options: [
          "Very high purchase cost, total failure when touched by gloved hands, and sensitivity to ambient infrared glare.",
          "Requires a conductive bare finger, breaks completely if scratched, and consumes more power than a CRT monitor.",
          "Poor visibility in bright sunlight, no multi-touch support, and a flexible plastic top layer that scratches easily.",
          "Cannot resist surface dust or water splashes, and requires a 405 nm blue-violet laser behind the display.",
        ],
        answerIndex: 2,
        hints: [
          "Resistive screens are *cheap*, work with *gloves/styli*, and resist *surface dust/water* — rule out options claiming otherwise!",
          "Think about pinching to zoom, viewing outdoors in sunlight, and the soft polyester top sheet.",
        ],
        explanation:
          "**Resistive touchscreens** are cheap, glove-friendly, and resist dust/water, but suffer from **poor sunlight visibility**, **no multi-touch**, and a **soft flexible polyester top layer that scratches easily**. A common trap is assigning **capacitive** flaws (failing with gloves) or **infrared** flaws (high cost, ambient IR interference) to resistive screens.",
      },
      {
        id: "hardware-architecture-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "A modern car triggers its **airbags** upon detecting sudden extreme deceleration in a crash, while a city water utility listens for the **hissing noise of underground pipe leaks**. Which pair of CIE 0478 sensors matches these two systems?",
        options: [
          "Accelerometer and acoustic (sound) sensor",
          "Light sensor and humidity sensor",
          "Gas sensor and level sensor",
          "Moisture sensor and pH sensor",
        ],
        answerIndex: 0,
        hints: [
          "Which sensor detects sudden changes in velocity/acceleration during a crash?",
          "Which sensor detects footsteps or the sound of a leaking pipe?",
        ],
        explanation:
          "An **accelerometer** detects sudden crash deceleration for **car airbags**, and an **acoustic / sound sensor** picks up the noise of **leaking pipes** (or footsteps in security systems). Students sometimes fall for the trap of picking **moisture** for pipe leaks even when the scenario explicitly specifies listening for *hissing noise*.",
      },
      {
        id: "hardware-architecture-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "input-output-sensors",
        question:
          "After six years of daily operation in a dusty university hall, an **LCD projector** produces noticeably yellowed whites and faint dark dust spots. Why does CIE 0478 note this weakness in LCD projectors compared with **DLP projectors**?",
        options: [
          "LCD projectors rely on a spinning mechanical RGB colour wheel that rusts quickly when exposed to classroom dust.",
          "LCD projectors fuse powdered toner onto projection glass using heated fuser rollers that scorch over time.",
          "LCD projectors tilt millions of exposed micro-mirrors on a DMD chip that bend permanently after prolonged heat.",
          "LCD projector optics collect dust more easily and their three liquid-crystal panels gradually degrade (yellowing) over years, whereas DLP uses sealed optics.",
        ],
        answerIndex: 3,
        hints: [
          "Check which projector uses *sealed optics* + a *DMD micro-mirror chip* + a *spinning RGB wheel* (`DLP`).",
          "Which internal panels inside an **LCD** projector gradually suffer yellowing degradation?",
        ],
        explanation:
          "**LCD projectors** offer sharp colour saturation, but their **monochrome LCD panels gradually degrade (yellowing)** over years and their optics collect dust, whereas **DLP projectors** use **sealed optics** that resist dust. A classic trap is attributing a *spinning RGB colour wheel* or *DMD micro-mirrors* to an LCD projector instead of DLP.",
      },
      {
        id: "hardware-architecture-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "primary-secondary-storage",
        question:
          "Inside a desktop computer, why is **`DRAM`** chosen for `16 GiB` of main system memory while **`SRAM`** is reserved for a few MiB of `L1`/`L2`/`L3` CPU cache?",
        options: [
          "DRAM is non-volatile and needs no refreshing, whereas SRAM loses data every millisecond unless refreshed.",
          "DRAM uses only 1 capacitor and 1 transistor per bit (high density, cheap per GiB), whereas SRAM uses 4–6 transistor flip-flops (faster, but expensive and bulkier).",
          "DRAM connects directly inside the ALU registers, whereas SRAM sits externally inside the secondary storage bay.",
          "DRAM stores bits using floating-gate flash transistors, whereas SRAM stores bits on spinning magnetic platters.",
        ],
        answerIndex: 1,
        hints: [
          "Compare cell complexity: `1` capacitor + `1` transistor vs `4–6` transistors per flip-flop.",
          "Why would building `16 GiB` entirely out of `SRAM` be prohibitively expensive and physically huge?",
        ],
        explanation:
          "**DRAM** requires just **1 capacitor + 1 transistor** per bit — giving high density and **much lower cost per GiB** for main RAM — while **SRAM** uses **4–6 transistor flip-flops** (no refresh needed, ultra-fast for CPU cache, but expensive and bulky). Students frequently reverse the two by claiming DRAM needs no refresh or is non-volatile.",
      },
      {
        id: "hardware-architecture-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "Why can placing a strong loudspeaker magnet next to a **magnetic HDD** corrupt stored files, whereas placing the same magnet onto a **CD or Blu-ray disc** causes zero data loss?",
        options: [
          "Optical discs store binary data as trapped electrons inside silicon-dioxide floating gates that shield against magnetism.",
          "Optical discs continuously refresh their bits using flip-flop transistors powered by ambient room light.",
          "HDDs store bits as magnetised iron-oxide domains that strong magnets can disturb, whereas optical discs store physical pits and lands read by laser light.",
          "HDDs have zero moving parts exposed to magnetic interference, whereas polycarbonate optical discs are made of solid iron.",
        ],
        answerIndex: 2,
        hints: [
          "Compare the *physical medium* representing `0` and `1` on an HDD vs an optical disc.",
          "Does a magnet alter microscopic indentations (`pits`) pressed into plastic polycarbonate?",
        ],
        explanation:
          "**Magnetic HDDs** encode binary bits as **magnetised iron-oxide domains** (`N–S` vs `S–N`), which strong external magnetic fields can corrupt; **optical discs** store data physically as **microscopic pits and lands** in polycarbonate read by a laser, making them **immune to magnetic fields**. Students sometimes confuse optical discs with floating-gate **SSDs**.",
      },
      {
        id: "hardware-architecture-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "In a mock exam, a student writes: *'RAM permanently stores the user's saved essays, and the internal SSD is primary memory because the operating system boots from it.'* Which correction fixes **both** mistakes accurately?",
        options: [
          "Volatile RAM holds only the currently running OS, active programs, and data in use; the SSD is non-volatile secondary storage not directly addressable by the CPU.",
          "Volatile RAM holds only BIOS start-up firmware; the internal SSD is volatile primary memory directly connected to the CPU's MAR.",
          "Non-volatile RAM permanently stores saved essays; the internal SSD is offline optical storage read by a 405 nm laser.",
          "Volatile RAM holds active programs while the motherboard's ROM permanently stores all the user's saved essays and installed apps.",
        ],
        answerIndex: 0,
        hints: [
          "Check the exact CIE wording for what `RAM` stores vs what `secondary storage` stores.",
          "Can the CPU directly address an `SSD` over its Address Bus? No — only `RAM` and `ROM` are primary memory!",
        ],
        explanation:
          "**RAM** is **volatile primary memory** holding the **currently running OS, active programs, and data in use** — never permanent user essays. An **SSD** is **non-volatile secondary storage** (not directly addressable by the CPU) that permanently stores the OS, installed apps, and saved files. A common trap is calling an internal SSD 'primary memory' because it is fast and built inside the laptop.",
      },
      {
        id: "hardware-architecture-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "Over months of repeatedly saving, editing, and deleting large video files, why does a **magnetic HDD** slow down noticeably compared with an **SSD**?",
        options: [
          "HDD floating-gate transistors run out of trapped electrons and must recharge every millisecond.",
          "Files become fragmented across non-contiguous sectors, forcing mechanical read/write heads to incur repeated seek and platter-rotation latency.",
          "HDD lasers gradually lengthen their wavelength from 405 nm to 780 nm, reading fewer pits per revolution.",
          "HDDs automatically convert their primary DRAM cells into slower ROM chips whenever free space drops below half.",
        ],
        answerIndex: 1,
        hints: [
          "What happens physically inside an HDD when pieces of one file end up scattered across different concentric tracks?",
          "Unlike SSDs (electronic, near-zero seek latency), HDDs must move a mechanical actuator arm and wait for platters to spin!",
        ],
        explanation:
          "Magnetic HDDs suffer from **file fragmentation**, forcing the mechanical actuator arm and spinning platters to spend extra **seek time and rotational latency** jumping between scattered tracks and sectors. Students sometimes mistakenly attribute HDD slowdown to SSD floating-gate wear or DRAM refresh cycles.",
      },
      {
        id: "hardware-architecture-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "primary-secondary-storage",
        question:
          "A wildlife photographer captures `192` uncompressed RAW photos, each `16 MiB` in size. What is the **exact total size in GiB**, and why is a `16 GiB` USB flash drive still a better field-trip choice than a single-layer `4.7 GiB` DVD? (Use `1 GiB = 1024 MiB`.)",
        options: [
          "`3.072 GiB` — a USB flash drive is better because optical DVDs use volatile capacitors that lose photos in transit.",
          "`6 GiB` — a USB flash drive is essential because `6 GiB` exceeds the `4.7 GiB` capacity of a single-layer DVD.",
          "`3 GiB` — a USB flash drive is better because it uses spinning magnetic platters that cost less per TiB than DVDs.",
          "`3 GiB` — although it fits on a `4.7 GiB` DVD, a solid-state USB drive has zero moving parts (shockproof, faster, and scratch-resistant).",
        ],
        answerIndex: 3,
        hints: [
          "Multiply `192 × 16 = 3072 MiB`, then divide by **`1024`** (not `1000`!).",
          "Compare `3 GiB` against `4.7 GiB` — it *does* fit on a DVD, so think about **durability, scratches, and speed** on a field trip!",
        ],
        explanation:
          "`192 × 16 = 3072 MiB`, and `3072 ÷ 1024 =` **`3 GiB`**. Even though `3 GiB` fits on a `4.7 GiB` DVD, optical discs are **slow and easily scratched**, whereas a solid-state **USB flash drive** has **zero moving parts**, making it **shockproof, faster, and rugged** outdoors. A classic trap is dividing `3072` by `1000` (`3.072 GiB`) instead of `1024`.",
      },
      {
        id: "hardware-architecture-m5-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "virtual-cloud-networking",
        question:
          "Which statement accurately describes a **dynamic IP address**?",
        options: [
          "A permanent 48-bit hexadecimal identifier factory-burned into every Ethernet and Wi-Fi network card.",
          "A fixed logical address manually reserved for public DNS and web servers so their location never changes.",
          "A temporary logical IP address automatically leased by a DHCP server when a device joins a network, improving privacy and IPv4 reuse.",
          "A 128-bit encryption key stored inside motherboard ROM to protect cloud files from third-party breaches.",
        ],
        answerIndex: 2,
        hints: [
          "*Dynamic* means changing / temporary rather than permanent!",
          "Which protocol automatically leases these temporary addresses on Wi-Fi or ISP connections?",
        ],
        explanation:
          "A **dynamic IP address** is **temporarily leased by a `DHCP` server** each time a device connects, offering **greater privacy** and efficient reuse of scarce **IPv4** address pools. Students often mix up dynamic IPs with permanent **static IPs** (used by web/DNS servers) or factory-burned **48-bit MAC addresses**.",
      },
      {
        id: "hardware-architecture-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "A film studio with a slow rural Internet upload link considers moving `40 TiB` of raw cinema footage from local NAS drives onto **public cloud storage**. Which pair of disadvantages will impact the studio most severely?",
        options: [
          "Total absence of remote access from other cities and complete inability to collaborate online.",
          "Painfully slow uploads/downloads on low bandwidth (no offline access) and high ongoing recurring subscription costs for `40 TiB`.",
          "Need to buy and maintain expensive local cooling towers inside the studio and zero off-site disaster recovery.",
          "Cloud drives store files in volatile DRAM, causing all `40 TiB` of footage to vanish whenever the studio turns off its lights.",
        ],
        answerIndex: 1,
        hints: [
          "Remote access, collaboration, no local server upfront cost, and automatic off-site backups are cloud *advantages*!",
          "Think about pushing `40 TiB` up a *slow Internet connection* and paying monthly rent forever.",
        ],
        explanation:
          "For massive `40 TiB` volumes over low bandwidth, **uploading/downloading is very slow** (with **zero access if Internet drops**), and **ongoing recurring subscription costs** can surpass buying local drives. Students often confuse cloud *pros* (off-site backups, no upfront server hardware) with cloud *cons*.",
      },
      {
        id: "hardware-architecture-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "Why is a **static IP address** slightly easier for attackers to target with tracking or repeated **DDoS attacks** than a **dynamic IP address**?",
        options: [
          "Because static IP addresses bypass every router's routing table and disable hardware firewalls automatically.",
          "Because static IP addresses contain only 16 bits instead of 32 bits, making them quick to guess.",
          "Because static IP addresses force the computer's NIC to broadcast its BIOS firmware across the public Internet.",
          "Because a static IP stays permanently assigned to the same host, whereas a dynamic IP changes periodically when a new DHCP lease is issued.",
        ],
        answerIndex: 3,
        hints: [
          "Compare how consistently an attacker can locate a server whose address *never changes* vs a user whose IP changes on reconnection.",
          "Static vs dynamic does NOT change bit length (`32` or `128`) or bypass routers!",
        ],
        explanation:
          "Because a **static IP** is **permanently fixed** to the same server or connection, attackers can reliably track or aim repeated **DDoS traffic** at that unchanging address, whereas **dynamic IPs** rotate across **DHCP** leases. A common trap is thinking static IPs have fewer bits or bypass routing tables.",
      },
      {
        id: "hardware-architecture-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        question:
          "A student argues: *'Since every NIC's 48-bit MAC address is already globally unique, the Internet does not actually need IP addresses.'* Why is this argument technically flawed?",
        options: [
          "MAC addresses only identify physical hardware on a local LAN and carry no hierarchical network-location structure, whereas IP addresses let routers forward packets across different networks.",
          "MAC addresses are only 16 bits long and run out after 65,536 laptops are manufactured worldwide.",
          "MAC addresses change every time a laptop connects to a different Wi-Fi access point via DHCP, preventing reliable delivery.",
          "MAC addresses are written in denary octets separated by dots, which core Internet routers cannot parse.",
        ],
        answerIndex: 0,
        hints: [
          "Use the post-office analogy: your *name/passport* (`MAC`) is unique, yet postal sorting hubs still need a *street address & post code* (`IP`)!",
          "Can a router tell which country or ISP network a laptop is currently visiting just from its factory Manufacturer ID + serial number?",
        ],
        explanation:
          "A **MAC address** is a flat, static **physical hardware ID** for a **local LAN** — it gives no clue where the device is currently located globally. An **IP address** is a **logical network location** that **routers** inspect via **routing tables** to forward packets across different networks. Students often wrongly think MAC addresses change via DHCP or are shorter than IPv4 (`48 > 32` bits!).",
      },
      {
        id: "hardware-architecture-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        question:
          "A home **router** connects ten wireless devices inside a family **LAN** to the ISP's **WAN / Internet**. Besides inspecting destination IP headers and consulting its routing table, what local addressing task does the router's built-in **DHCP** service perform?",
        options: [
          "It permanently overwrites each phone's factory-hardcoded 48-bit NIC MAC address inside non-volatile ROM.",
          "It converts analogue microphone sound waves from Wi-Fi laptops into digital binary audio samples.",
          "It automatically leases local private dynamic IP addresses to devices as they join the home LAN.",
          "It moves inactive virtual-memory pages from full laptop RAM onto remote cloud storage arrays.",
        ],
        answerIndex: 2,
        hints: [
          "Recall what a home router's built-in `DHCP` server hands out automatically when your phone connects to home Wi-Fi.",
          "It deals with *local private IP addresses*, never permanently rewriting factory MAC addresses!",
        ],
        explanation:
          "Alongside forwarding packets between the **LAN** and **WAN** using its **routing table**, a home router's built-in **DHCP** server automatically assigns **local private dynamic IP addresses** (e.g. `192.168.1.x`) to devices joining the LAN. A common misconception is claiming DHCP rewrites a device's factory **MAC address**.",
      },
    ],
  },
  {
    id: "hardware-architecture-m6",
    title: "MCQ Paper 6: Grade 9 Applied Synthesis, Calculations & Examiner Traps",
    questions: [
      {
        id: "hardware-architecture-m6-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "Why does a car manufacturer build an engine fuel-injection controller as an **embedded microcontroller** rather than installing a general-purpose desktop PC inside the engine bay?",
        options: [
          "An embedded controller lets drivers easily install spreadsheets, web browsers, and third-party games onto the engine.",
          "An embedded controller offers huge multi-terabyte volatile DRAM and unlimited firmware storage compared with a PC.",
          "An embedded controller eliminates the need for any ADC converters because car sensors output digital binary directly.",
          "An embedded controller gives low power consumption, compact size, low mass-production cost, and fast real-time sensor response.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the four CIE 0478 advantages of **embedded systems** over general-purpose computers.",
          "Engine timing requires split-second real-time control in a tiny, low-power, mass-produced package!",
        ],
        explanation:
          "**Embedded systems** excel in dedicated mechanical/electrical tasks because they offer **low power consumption**, **small physical size**, **low mass-production cost**, and **fast real-time response to sensors**. Students sometimes fall for the distractor claiming embedded chips have huge RAM or skip ADCs — embedded chips actually have *limited* memory and still require ADCs for analogue sensors.",
      },
      {
        id: "hardware-architecture-m6-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "von-neumann-fde",
        question:
          "A hardware team needs a byte-addressable CPU (`1 byte` per location) to directly address exactly **`256 KiB`** of RAM. What is the **minimum Address Bus width in bits** required? (Use `1 KiB = 1024 bytes`.)",
        options: [
          "`8` bits",
          "`18` bits",
          "`16` bits",
          "`20` bits",
        ],
        answerIndex: 1,
        hints: [
          "Rewrite `256` and `1024` as powers of `2`: `256 =` {{2^8}} and `1024 =` {{2^10}}.",
          "Add the exponents (`8 + 10`) because {{2^8 * 2^10}} `=` {{2^18}} byte locations!",
        ],
        explanation:
          "`256 KiB = 256 × 1024 =` {{2^8 * 2^10}} `=` {{2^18}} bytes, requiring a minimum **`18`-bit** Address Bus. Common traps are picking **`8` bits** (forgetting the `1024 =` {{2^10}} factor in `KiB`), **`16` bits** (which only addresses `64 KiB`), or **`20` bits** (`1 MiB`).",
      },
      {
        id: "hardware-architecture-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "von-neumann-fde",
        question:
          "A Von Neumann processor begins with `PC = 120` and `ACC = 40`. Memory holds:\n- `120`: `SUB 130` (subtract value at `130` from `ACC`)\n- `121`: `STORE 131` (write `ACC` into RAM location `131`)\n- `130`: `15`\n- `131`: `0`\n\nOnce both instructions complete execution, what values remain in `RAM[131]`, `PC`, and `MDR`?",
        options: [
          "`RAM[131] = 25`, `PC = 122`, `MDR = 15`",
          "`RAM[131] = 40`, `PC = 122`, `MDR = 40`",
          "`RAM[131] = 25`, `PC = 122`, `MDR = 25`",
          "`RAM[131] = 25`, `PC = 121`, `MDR = 131`",
        ],
        answerIndex: 2,
        hints: [
          "Cycle 1 (`SUB 130`): `PC → 121`, `ACC` becomes `40 − 15 = 25`.",
          "Cycle 2 (`STORE 131`): `PC → 122`; to write `ACC` (`25`) into RAM address `131`, which register buffers data *waiting to be written to memory*?",
        ],
        explanation:
          "Cycle 1 computes `ACC = 40 − 15 = 25` (`PC → 121`). Cycle 2 fetches `STORE 131` (`PC →` **`122`**), places `131` in `MAR`, copies **`25`** from `ACC` into **`MDR`** to send across the Data Bus, and writes **`25`** into **`RAM[131]`**. A subtle trap is leaving `MDR = 15` from Cycle 1, forgetting that `MDR` also buffers data *written out* to RAM!",
      },
      {
        id: "hardware-architecture-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        question:
          "A workstation upgrades from `2 MiB` to `32 MiB` of **CPU cache** while keeping its `3.6 GHz` clock speed and `4` cores unchanged. Why do repetitive video-filter loops now finish much faster?",
        options: [
          "Far more frequently used instructions and pixel data remain inside ultra-fast on-die SRAM, boosting cache hits and avoiding slower main-DRAM fetches.",
          "The extra 30 MiB of SRAM automatically overclocks all four cores past 3.6 GHz without raising processor temperature.",
          "The CPU saves finished video files permanently inside non-volatile CPU cache so the SSD never needs to be written to.",
          "Widening on-die cache doubles the physical number of wires in the external Address Bus to address 16× more DRAM.",
        ],
        answerIndex: 0,
        hints: [
          "What does a *larger SRAM cache* hold so the CPU visits main DRAM less often?",
          "Rule out overclocking, permanent storage (SRAM is volatile!), and external Address Bus wiring.",
        ],
        explanation:
          "Larger on-die **SRAM cache** holds more **frequently used instructions and data**, increasing **cache hits** and avoiding far slower trips across the system bus to main **DRAM**. Students often fall into the trap of claiming cache raises the GHz clock speed or stores files permanently like an SSD.",
      },
      {
        id: "hardware-architecture-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "von-neumann-fde",
        question:
          "A scientific processor frequently reads `64`-bit data words from RAM into `MDR`. If designers widen the **Data Bus** from **`32` bits** to **`64` bits** (keeping clock speed and Address Bus unchanged), how does memory performance improve?",
        options: [
          "The CPU can directly address twice as many unique memory locations inside main RAM.",
          "Each `64`-bit word transfers across the bidirectional Data Bus in a single clock pulse instead of requiring two separate `32`-bit transfers.",
          "The unidirectional Address Bus becomes bidirectional so instructions and operands no longer use `MAR`.",
          "DRAM capacitors stop leaking electrical charge and no longer need constant refresh cycles.",
        ],
        answerIndex: 1,
        hints: [
          "Distinguish carefully between **Address Bus width** (how many locations can be addressed) and **Data Bus width** (how many bits travel per pulse)!",
          "How many trips does a `32`-bit bus need to move `64` bits vs a `64`-bit bus?",
        ],
        explanation:
          "Widening the **Data Bus** from `32` to `64` bits doubles the **word size transferred per clock pulse**, letting a `64`-bit value move into `MDR` in **one transfer instead of two**. A classic CIE trap is confusing **Data Bus width** with **Address Bus width** and claiming it doubles the number of addressable RAM locations.",
      },
      {
        id: "hardware-architecture-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "A smart multi-storey car park detects whether a metal vehicle is parked inside an individual **parking bay** AND measures a lorry's weight on an entrance **weighbridge**. Which pair of CIE 0478 sensors fits best?",
        options: [
          "Moisture sensor and light sensor",
          "Humidity sensor and gas sensor",
          "pH sensor and flow sensor",
          "Magnetic field sensor and pressure sensor",
        ],
        answerIndex: 3,
        hints: [
          "A large steel car body disturbs the magnetic flux above a buried bay coil.",
          "A weighbridge measures downward physical force per unit area from heavy tyres!",
        ],
        explanation:
          "A **magnetic field sensor** detects vehicles in **car park bays** (and ABS wheel hubs), and a **pressure sensor** measures heavy loads on **vehicle weighbridges** (as well as industrial pipes and burglar pads). Students sometimes pick vague terms or confuse weighbridges with **level** or **flow** sensors.",
      },
      {
        id: "hardware-architecture-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "In a greenhouse control system, why does the microprocessor sometimes send its output through a **`DAC` (Digital-to-Analogue Converter)** before reaching a variable-speed cooling fan **actuator**?",
        options: [
          "Because the fan actuator outputs continuous analogue temperature readings that must be digitised for the CPU.",
          "Because the microprocessor's binary signal must be encrypted into 128-bit IPv6 packets before driving the motor.",
          "Because the microprocessor outputs discrete binary signals, whereas varying an analogue motor's speed smoothly requires a continuous analogue voltage.",
          "Because a `DAC` stores the preset threshold temperatures in non-volatile ROM whenever power is interrupted.",
        ],
        answerIndex: 2,
        hints: [
          "Check the signal direction on the *output* side: `Microprocessor (Digital) → ??? → Variable-speed Actuator (Analogue)`.",
          "Do not reverse `ADC` (input from sensor) and `DAC` (output to actuator)!",
        ],
        explanation:
          "A microprocessor produces discrete **digital** outputs, so driving a variable-speed analogue actuator smoothly requires a **`DAC`** to convert binary commands into a **continuous analogue voltage**. A frequent exam mistake is describing the job of an **`ADC`** (digitising analogue sensor inputs) when asked about a **`DAC`**.",
      },
      {
        id: "hardware-architecture-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "input-output-sensors",
        question:
          "An aerospace engineer uses a **3D scanner** to digitise a damaged metal turbine blade and reproduce it on a **3D printer**. What geometric data does the 3D scanner capture, and what digital model bridges it to the 3D printer?",
        options: [
          "It scans across multiple angles using lasers, X-rays, or white light to record `(x, y, z)` coordinates, producing a digital 3D `CAD` model.",
          "It shines a single flat light bar across the blade onto a CMOS strip and runs `OCR` software to output editable ASCII text.",
          "It captures three corner alignment squares in a 2D matrix and stores the turbine blade inside a QR code with error correction.",
          "It magnetises concentric tracks on the blade surface and transfers iron-oxide coordinates straight into motherboard ROM.",
        ],
        answerIndex: 0,
        hints: [
          "How many spatial coordinate axes (`x`, `y`, `z`) define a solid 3D shape?",
          "Contrast **`OCR`** (paired with 2D document scanners) against **`CAD`** (paired with 3D scanners & 3D printers)!",
        ],
        explanation:
          "A **3D scanner** sweeps lasers, X-rays, or white light across multiple angles to record **`(x, y, z)` coordinates**, building a digital **3D `CAD` model** that a 3D printer slices into thin layers. A common trap is confusing 3D scanner **`CAD`** workflows with 2D flatbed scanner **`OCR`** text recognition.",
      },
      {
        id: "hardware-architecture-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "input-output-sensors",
        question:
          "How does a standard computer **keyboard** convert a physical key press into character data sent to the processor?",
        options: [
          "A bare finger disrupts an electrostatic field on glass so four corner sensors triangulate `(x, y)` coordinates.",
          "A red LED and CMOS chip photograph the underside of each plastic keycap thousands of times per second.",
          "Pressing a key vibrates a magnetic coil near a diaphragm so an ADC can record the click sound wave.",
          "Pressing a key closes a switch onto a conductive circuit matrix, mapping the keystroke to a binary ASCII or Unicode scan code.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what lies beneath the keycaps inside a keyboard: a grid (**circuit matrix**) of electrical switches.",
          "What standard character-encoding codes represent typed letters and symbols in binary?",
        ],
        explanation:
          "Each key presses a switch down onto a **conductive circuit matrix**, mapping the exact row/column contact to a binary **ASCII or Unicode scan code**. Students sometimes confuse keyboard circuitry with **capacitive touchscreens** (electrostatic corner sensors) or **optical mice** (red LED + CMOS camera).",
      },
      {
        id: "hardware-architecture-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "input-output-sensors",
        question:
          "A museum gallery uses a passive **infra-red sensor** and window **acoustic sensors** connected via an `ADC` to a microprocessor. If an intruder breaks glass at night, the microprocessor triggers a loud alarm siren and alerts security guards, with no automated locks or climate actuators attached. How must this system be classified on CIE 0478?",
        options: [
          "A control system, because switching on an audible siren automatically counts as a physical environmental feedback loop.",
          "A monitoring system, because it continuously samples sensors and warns humans without using actuators to alter the measured physical conditions.",
          "Neither monitoring nor control, because security alarms do not compare digital readings against stored preset values.",
          "A closed-loop control system, because passive infra-red sensors only operate inside feedback loops with DAC motors.",
        ],
        answerIndex: 1,
        hints: [
          "Ask the decisive CIE test: does the siren output change the measured intruder/glass variable inside an automated feedback loop?",
          "Compare this directly with an ICU hospital alarm buzzer — warning humans with no physical corrective actuator!",
        ],
        explanation:
          "On CIE 0478, a system that observes, logs, or triggers an **alarm/warning** without using **actuators to physically alter the measured variable** in a feedback loop is a **monitoring system**. A classic exam trap is labelling any system with a buzzer or siren as a **control system** simply because it has an output device.",
      },
      {
        id: "hardware-architecture-m6-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "primary-secondary-storage",
        question:
          "While reading an **optical disc** (`CD`, `DVD`, or `Blu-ray`), how does the drive's photodiode distinguish flat **lands** from sunken **pits** along the spinning spiral track?",
        options: [
          "Flat lands reflect laser light strongly back to the photodiode, whereas sunken pits scatter the laser beam (creating detectable pit–land transitions).",
          "Sunken pits reflect laser light strongly back to the photodiode, whereas flat lands absorb 100% of the beam.",
          "Flat lands carry a north–south magnetic charge while sunken pits carry a south–north magnetic charge read by an electromagnet.",
          "Sunken pits store trapped electrons on floating gates while flat lands hold charge inside tiny leaky capacitors.",
        ],
        answerIndex: 0,
        hints: [
          "Think of a mirror-flat surface (`land`) versus a tiny indentation (`pit`) scattering light.",
          "Optical drives use laser reflection and a **photodiode** — never electromagnets or floating gates!",
        ],
        explanation:
          "On an optical disc, **flat lands reflect laser light strongly** back to the **photodiode**, whereas microscopic **pits scatter light** (producing detectable reflection changes at pit–land transitions). A very frequent student mistake is reversing the two and claiming pits reflect strongly while lands scatter light.",
      },
      {
        id: "hardware-architecture-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "A dual-layer **Blu-ray** disc stores `50 GiB`, whereas a single-layer **CD** stores only `700 MiB` on the exact same physical disc size. Which combination of factors explains this `>70×` capacity jump?",
        options: [
          "Blu-ray uses spinning iron-oxide platters inside polycarbonate and replaces the spiral track with concentric magnetic sectors.",
          "Blu-ray doubles the physical diameter of the plastic disc and spins ten times faster than a CD drive.",
          "Blu-ray uses a much shorter-wavelength 405 nm blue-violet laser for far smaller, denser pits and lands across two stacked polycarbonate data layers.",
          "Blu-ray stores bits electronically in NAND floating-gate chips embedded beneath a red 780 nm laser guide layer.",
        ],
        answerIndex: 2,
        hints: [
          "Compare `405 nm` (Blu-ray) against `780 nm` (CD) AND notice the words *dual-layer* (`25 GiB × 2 = 50 GiB`)!",
          "CD, DVD, and Blu-ray all share the exact same physical disc diameter (`12 cm`).",
        ],
        explanation:
          "A **dual-layer Blu-ray** combines a shorter-wavelength **`405 nm` blue-violet laser** (focusing onto tiny, tightly packed pits and lands vs CD's `780 nm` laser) with **two polycarbonate recording layers** (`25 GiB × 2 = 50 GiB`). Students sometimes wrongly claim Blu-ray discs have a larger diameter or use concentric magnetic tracks.",
      },
      {
        id: "hardware-architecture-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "primary-secondary-storage",
        question:
          "A workstation contains **`16 GiB` of main DRAM**, **`32 MiB` of SRAM cache**, **`16 MiB` of motherboard ROM**, and a **`2 TiB` NAND SSD**. How much **volatile primary memory** and how much **non-volatile primary memory** are directly addressable by the CPU?",
        options: [
          "`16 GiB` volatile primary memory (`DRAM` only) and `2 TiB + 16 MiB` non-volatile primary memory (`SSD + ROM`).",
          "`16 GiB + 32 MiB` volatile primary memory (`DRAM + SRAM`) and `16 MiB` non-volatile primary memory (`ROM` only).",
          "`16 GiB + 48 MiB` volatile primary memory (`DRAM + SRAM + ROM`) and `2 TiB` non-volatile primary memory (`SSD` only).",
          "`32 MiB` volatile primary memory (`SRAM` only) and `16 GiB + 16 MiB` non-volatile primary memory (`DRAM + ROM`).",
        ],
        answerIndex: 1,
        hints: [
          "First classify each of the four items: is an **SSD** primary memory or secondary storage?",
          "Are **both** `DRAM` and `SRAM` volatile? Yes! And `ROM` is the only *non-volatile primary* memory listed.",
        ],
        explanation:
          "**Volatile primary memory** comprises **`16 GiB` DRAM + `32 MiB` SRAM cache**, while **`16 MiB` ROM** is the sole **non-volatile primary memory**. The **`2 TiB` SSD** is **secondary storage** (not directly addressable by the CPU) — including the SSD inside 'non-volatile primary memory' is one of the biggest CIE 0478 exam traps!",
      },
      {
        id: "hardware-architecture-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        question:
          "Why does a microwave oven's embedded controller store its cooking firmware in **ROM / solid-state flash** rather than on a spinning **magnetic HDD**?",
        options: [
          "ROM/flash is non-volatile, compact, low-power, shockproof with zero moving parts, and starts executing firmware instantly at power-on.",
          "ROM/flash is volatile primary DRAM that wipes all cooking presets clean every time the kitchen plug is switched off.",
          "Magnetic HDDs cannot retain data without electricity, whereas ROM uses spinning optical pits read by a blue laser.",
          "ROM/flash offers lower cost per TiB than magnetic HDDs and is needed to hold multi-terabyte cooking videos.",
        ],
        answerIndex: 0,
        hints: [
          "Think about size, heat/vibration inside a kitchen appliance, power draw, and instant boot time.",
          "Remember: a microwave's firmware only needs kilobytes/megabytes, never terabytes!",
        ],
        explanation:
          "**ROM / solid-state flash** is **non-volatile, tiny, low-power, shockproof (zero moving parts)**, and boots dedicated firmware **instantly** — whereas a spinning magnetic HDD would be bulky, fragile, high-power, and overkill. A common trap is wrongly claiming HDDs are volatile or that flash is cheaper per TiB than HDDs.",
      },
      {
        id: "hardware-architecture-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "primary-secondary-storage",
        question:
          "A research team needs to archive **`96`** laboratory sensor databases, each **`256 MiB`** in size, onto single-layer **`4.7 GiB` DVDs**. What is the exact total size in **GiB**, and what is the **minimum number of `4.7 GiB` DVDs** needed? (Use `1 GiB = 1024 MiB`.)",
        options: [
          "`24 GiB` total, requiring `5` single-layer DVDs.",
          "`24.576 GiB` total, requiring `5` single-layer DVDs.",
          "`24 GiB` total, requiring `6` single-layer DVDs.",
          "`12 GiB` total, requiring `3` single-layer DVDs.",
        ],
        answerIndex: 2,
        hints: [
          "Notice `256 MiB` is exactly one-quarter of `1 GiB` (`1024 ÷ 256 = 4`), so `96 × 256 ÷ 1024 = 96 ÷ 4`.",
          "Multiply `5 × 4.7 GiB` — does `23.5 GiB` hold the full `24 GiB` archive? Remember to round **UP** to whole discs!",
        ],
        explanation:
          "Total size = `(96 × 256) ÷ 1024 = 24,576 ÷ 1024 =` **`24 GiB`**. Five `4.7 GiB` DVDs only hold `5 × 4.7 = 23.5 GiB` (leaving `0.5 GiB` unarchived), so a minimum of **`6` DVDs** (`28.2 GiB`) is required. The classic trap is rounding `24 ÷ 4.7 = 5.11` *down* to `5` discs or dividing `24,576` by `1000`.",
      },
      {
        id: "hardware-architecture-m6-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "virtual-cloud-networking",
        question:
          "Which summary accurately matches the **bit length** and **written format** of `IPv4`, `MAC`, and `IPv6` addresses?",
        options: [
          "`IPv4` = 48-bit hex with colons; `MAC` = 32-bit denary with dots; `IPv6` = 128-bit denary with dots.",
          "`IPv4` = 32-bit hex with colons; `MAC` = 48-bit denary with dots; `IPv6` = 64-bit hex with hyphens.",
          "`IPv4` = 32-bit denary with dots; `MAC` = 128-bit hex (8 groups); `IPv6` = 48-bit hex (6 pairs).",
          "`IPv4` = 32-bit denary (4 octets, dots); `MAC` = 48-bit hex (6 pairs, colons/hyphens); `IPv6` = 128-bit hex (8 groups of 4, colons).",
        ],
        answerIndex: 3,
        hints: [
          "Order the bit lengths from smallest to largest: `32` (`IPv4`) < `48` (`MAC`) < `128` (`IPv6`).",
          "Only `IPv4` uses base-10 denary numbers (`0–255`) separated by dots — both `MAC` and `IPv6` use hexadecimal!",
        ],
        explanation:
          "**`IPv4`** is **`32`-bit** (`4` dot-separated denary octets `0–255`), **`MAC`** is **`48`-bit** (`6` hex pairs separated by colons/hyphens), and **`IPv6`** is **`128`-bit** (`8` colon-separated groups of `4` hex digits). Students frequently swap `32`-bit and `48`-bit or claim `IPv6` uses denary notation.",
      },
      {
        id: "hardware-architecture-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        question:
          "During a live voice call (`VoIP`) and multiplayer game, a residential ISP's **dynamic IP** lease expires and assigns a fresh IP address mid-session. What happens, and why do ISPs still favour dynamic IPs for home users?",
        options: [
          "The live session suffers a brief reconnection hiccup or drop when the IP changes, yet ISPs prefer dynamic leases to reuse scarce IPv4 pools efficiently and enhance privacy.",
          "The user's NIC permanently burns out and must be replaced, yet ISPs use dynamic leases to increase Wi-Fi clock speed.",
          "Nothing changes during the match because dynamic IP addresses never change once assigned by a DHCP server.",
          "The laptop's 48-bit MAC address is erased from ROM, forcing the user to upgrade to a private cloud server.",
        ],
        answerIndex: 0,
        hints: [
          "Think about an active real-time connection (`VoIP` / gaming) if your network endpoint address suddenly switches mid-stream!",
          "Recall the two CIE 0478 benefits of dynamic IP leasing for ISPs and home customers.",
        ],
        explanation:
          "If a **dynamic IP** lease changes mid-session, real-time services like **VoIP or online gaming** can suffer a **reconnection hiccup/drop**; nonetheless, ISPs rely on dynamic DHCP leases for **efficient reuse of limited IPv4 pools** and **better user privacy**. A common misconception is claiming dynamic IPs never change after first connection.",
      },
      {
        id: "hardware-architecture-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        question:
          "A shop owner installs a remote-access **CCTV security camera** so she can check live footage from her phone while travelling without the camera's Internet address ever changing. Which IP type should she configure, and why?",
        options: [
          "A dynamic IPv4 address from DHCP, because changing addresses every hour keeps live CCTV streams faster.",
          "A 48-bit MAC address alone, because global Internet routers forward WAN packets strictly by MAC serial numbers.",
          "A static IP address, because remote-access CCTV cameras require a permanent, unchanging address so clients can always reconnect reliably.",
          "A Locally Administered Address (`LAA`), because software-overridden MAC addresses automatically resolve DNS names.",
        ],
        answerIndex: 2,
        hints: [
          "What would break if the CCTV camera's address changed every night while the owner is abroad?",
          "Recall the CIE 0478 list of devices needing a **static IP**: web/DNS/FTP servers and remote-access **CCTV/printers**.",
        ],
        explanation:
          "Remote-access **CCTV cameras**, networked printers, and web/DNS/FTP servers require a **static IP address** so external clients always find them at the same fixed network location. A common student trap is suggesting a **48-bit MAC address** for global remote access across WAN routers.",
      },
      {
        id: "hardware-architecture-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        question:
          "An international bank refuses to place sensitive account databases on shared multi-tenant servers, yet connects its branches across `12` cities to dedicated remote servers behind its own corporate firewall used exclusively by the bank. Which cloud model is this, and what trade-off applies compared with a **public cloud**?",
        options: [
          "Public cloud — it eliminates Internet bandwidth requirements while sharing hardware costs with competing banks.",
          "Hybrid cloud — it places all sensitive account databases on free third-party storage to avoid buying firewalls.",
          "Virtual memory cloud — it uses local laptop RAM across all twelve branches so no HDDs or SSDs are required.",
          "Private cloud — it gives tighter security and compliance control, but sacrifices the public cloud's low upfront hardware and maintenance cost.",
        ],
        answerIndex: 3,
        hints: [
          "Check whether *any* workload is placed on a shared third-party public cloud — none is mentioned here!",
          "Dedicated infrastructure for **one organisation behind its own firewall** = **Private cloud**.",
        ],
        explanation:
          "Dedicated servers behind an organisation's own firewall used **exclusively by one company** form a **private cloud** — offering tighter **security and compliance control**, at the trade-off of higher **upfront server hardware and maintenance costs** than a shared **public cloud**. Students often wrongly pick **hybrid cloud** even when no public cloud workload is used.",
      },
      {
        id: "hardware-architecture-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        question:
          "Inspect these four network identifiers carefully:\n1. `00:1A:2B:3C:4D:5E:6F`\n2. `10.255.0.1`\n3. `192.168.1.-5`\n4. `2001:0db8:85a3:0000:0000:8a2e:0370:7334:1111`\n\nWhich **single** identifier is strictly valid under standard CIE 0478 addressing rules?",
        options: [
          "`00:1A:2B:3C:4D:5E:6F` — a valid 48-bit MAC address.",
          "`10.255.0.1` — a valid 32-bit IPv4 address whose four denary octets all lie in `0–255`.",
          "`192.168.1.-5` — a valid 32-bit IPv4 address using signed negative octets.",
          "`2001:0db8:85a3:0000:0000:8a2e:0370:7334:1111` — a valid 128-bit IPv6 address.",
        ],
        answerIndex: 1,
        hints: [
          "Count carefully: a MAC address has **`6`** hex pairs (not `7`!), and an IPv6 address has **`8`** groups (not `9`!).",
          "Can an IPv4 octet be negative (`-5`)? No — unsigned `8`-bit octets run from `0` to `255` inclusive (`0` and `255` are both valid!).",
        ],
        explanation:
          "`10.255.0.1` is a **valid 32-bit IPv4 address**: it has **`4` dot-separated denary numbers**, all within **`0–255`** inclusive. Traps hidden in the others: `00:1A:...:6F` has **`7` hex pairs** (`56` bits, not `48`), `192.168.1.-5` contains a **negative octet** (`< 0`), and `2001:...:1111` has **`9` hex groups** (`144` bits, not `128`).",
      },
    ],
  },
];

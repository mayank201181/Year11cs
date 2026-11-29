import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "hardware-architecture-p3",
    title: "Written Paper 3: Von Neumann Architecture, I/O Devices & Control Systems",
    questions: [
      {
        id: "hardware-architecture-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "von-neumann-fde",
        marks: 3,
        question:
          "**Explain** the **stored-program concept** in Von Neumann architecture, and **state** the exact roles of the **Control Unit (`CU`)** and **Arithmetic and Logic Unit (`ALU`)**.",
        modelAnswer:
          "Under this design, program instructions and the data they process reside together in one common primary memory (RAM) and share the same system buses. The CU fetches, decodes, and coordinates execution by sending timing and control signals along the control bus and contains the system clock. The ALU performs arithmetic operations (+, −, shifting) and logical comparisons (AND, OR, NOT, =, <, >).",
        markScheme: [
          {
            point: "Stored-program concept: instructions and data share one common primary memory (RAM) and system buses.",
            keywords: ["common primary memory", "same primary memory", "instructions and data", "share the same"],
          },
          {
            point: "CU fetches/decodes/coordinates execution by sending control signals and houses the system clock.",
            keywords: ["control signals", "system clock", "coordinates"],
          },
          {
            point: "ALU carries out arithmetic operations (+, −, shifting) and logical comparisons (AND, OR, NOT, =, <, >).",
            keywords: ["arithmetic", "logical", "comparisons"],
          },
        ],
        hints: [
          "For the stored-program concept, state where **both** program instructions and data live together.",
          "Contrast the `CU` (clock, decode, control signals) against the `ALU` (maths calculations and logic comparisons).",
        ],
        commonError:
          "Writing that instructions live permanently in ROM while only data uses RAM, or attributing arithmetic calculations to the Control Unit.",
      },
      {
        id: "hardware-architecture-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        marks: 4,
        question:
          "**Compare** the three system buses (**Address Bus**, **Data Bus**, and **Control Bus**) by stating the **direction** and **purpose** of each, and **explain** the effect of adding one extra wire to the Address Bus.",
        modelAnswer:
          "The Address Bus is unidirectional (CPU to memory/I/O) and carries memory addresses from MAR. The Data Bus is bidirectional and transfers binary instructions and data both ways between MDR, RAM, and I/O devices. The Control Bus is bidirectional and carries read/write, clock, and interrupt signals between the CU and hardware. Adding one extra wire doubles the number of unique addressable memory locations (from 2^n to 2^(n+1)).",
        markScheme: [
          {
            point: "Address Bus is unidirectional (CPU → memory/I/O) carrying memory addresses from MAR.",
            keywords: ["unidirectional", "one-way", "from mar"],
          },
          {
            point: "Data Bus is bidirectional carrying binary instructions and data between MDR, RAM, and I/O.",
            keywords: ["bidirectional", "instructions and data", "mdr"],
          },
          {
            point: "Control Bus is bidirectional carrying read/write, clock, or interrupt/acknowledgement signals.",
            keywords: ["interrupt", "read/write", "clock", "control signals"],
          },
          {
            point: "Adding 1 extra wire to the Address Bus doubles addressable memory locations ({{2^n}} → {{2^(n+1)}}).",
            keywords: ["doubles", "double", "twice as many"],
          },
        ],
        hints: [
          "Only **one** of the three buses is unidirectional — make sure you explicitly state direction for all three!",
          "Recall the binary address formula {{2^n}}: how does multiplying by `2` change capacity when `n` increases by `1`?",
        ],
        commonError:
          "Calling the Control Bus unidirectional because only the CU issues commands, or claiming one extra address wire adds only `+1` memory location instead of doubling capacity.",
      },
      {
        id: "hardware-architecture-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        marks: 4,
        question:
          "Once an `ADD 205` instruction has been loaded into `CIR`, **describe** what takes place during the **Decode** and **Execute** stages of the FDE cycle, naming the registers and CPU components involved.",
        modelAnswer:
          "During Decode, the Control Unit inspects the binary instruction inside CIR using the processor's instruction set, splitting it into the opcode (ADD) and the operand (memory address 205). During Execute, the CU sends control signals so address 205 goes into MAR to fetch the stored value via the data bus into MDR. Finally, the ALU adds that value to the Accumulator (ACC) and saves the intermediate result in ACC.",
        markScheme: [
          {
            point: "CU decodes the instruction in CIR using the CPU's instruction set.",
            keywords: ["instruction set", "decodes", "inspects"],
          },
          {
            point: "Separates the opcode (operation to perform) from the operand (data/memory address).",
            keywords: ["opcode", "operand"],
          },
          {
            point: "Places operand address in MAR and fetches the data from RAM into MDR.",
            keywords: ["mar", "mdr"],
          },
          {
            point: "ALU adds the fetched value and stores the intermediate result in ACC (coordinated by CU control signals).",
            keywords: ["alu", "accumulator", "acc"],
          },
        ],
        hints: [
          "In **Decode**, name the two parts split out of `CIR` (`opcode` and `operand`) and what the `CU` looks them up against.",
          "In **Execute**, trace how the data stored at address `205` is retrieved (`MAR` → `MDR`) before the `ALU` updates `ACC`.",
        ],
        commonError:
          "Saying the ALU adds the literal address `205` straight into `ACC` instead of fetching the operand value stored at address `205` through `MAR` and `MDR`.",
      },
      {
        id: "hardware-architecture-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "von-neumann-fde",
        marks: 3,
        question:
          "A video editor upgrades from a dual-core processor to a quad-core processor running at the exact same clock speed. **Explain** how extra cores boost performance, and give **two** reasons why doubling core count does **not** double speed.",
        modelAnswer:
          "Each core is an independent processing unit containing its own CU, ALU, and registers, enabling simultaneous parallel processing and multitasking across threads. However, doubling cores never doubles speed because cores lose overhead time communicating and synchronising with each other via channels, and sequential programs where later steps depend on earlier results cannot be split across multiple cores.",
        markScheme: [
          {
            point: "Each core is an independent processing unit (CU + ALU + registers) enabling parallel processing / multitasking.",
            keywords: ["independent", "parallel", "simultaneous", "multitasking"],
          },
          {
            point: "Cores incur overhead communicating and synchronising with each other via channels.",
            keywords: ["communicating", "communication", "channels", "overhead", "synchronising"],
          },
          {
            point: "Sequential code where later steps depend on earlier results cannot be split across cores.",
            keywords: ["sequential", "depend", "cannot be split"],
          },
        ],
        hints: [
          "First define what one CPU **core** contains (`CU` + `ALU` + registers) and what multiple cores can run at once.",
          "Then name the two classic CIE 0478 bottlenecks: **inter-core communication** and **sequential code dependencies**.",
        ],
        commonError:
          "Writing simply '4 cores makes the PC twice as fast' or blaming clock speed instead of naming inter-core communication channels and sequential programs.",
      },
      {
        id: "hardware-architecture-p3-q05",
        kind: "written",
        difficulty: "challenge",
        guideRef: "von-neumann-fde",
        marks: 4,
        question:
          "**Define** an **embedded system**, give **one** valid example (explaining why a smartphone is **not** one), and state **one advantage** and **one disadvantage** of embedded designs.",
        modelAnswer:
          "An embedded system combines microprocessor hardware with dedicated firmware (in ROM/flash) designed to perform one specific function inside a larger mechanical or electrical device. Car ABS brakes are a valid example, whereas a smartphone is a general-purpose computer running diverse user apps. A key advantage is low power consumption (or compact size, low mass-production cost, and fast real-time sensor response), while a key disadvantage is that firmware is difficult or impossible to upgrade (or unpatched IoT devices risk hacking).",
        markScheme: [
          {
            point: "Combines microprocessor/microcontroller hardware and dedicated firmware for one specific task inside a larger system.",
            keywords: ["dedicated firmware", "one specific", "specific function", "specific task"],
          },
          {
            point: "Gives a valid CIE example (e.g. ABS brakes, washing machine, microwave, smart thermostat, vending machine) AND notes smartphones are general-purpose.",
            keywords: ["general-purpose", "general purpose"],
          },
          {
            point: "States one valid advantage: low power, small size, low mass-production cost, or fast real-time response.",
            keywords: ["low power", "small", "compact", "low cost", "mass-production", "real-time"],
          },
          {
            point: "States one valid disadvantage: hard/impossible to upgrade firmware, limited memory, or IoT hacking vulnerability if unpatched.",
            keywords: ["upgrade", "reprogram", "limited memory", "hacking", "unpatched"],
          },
        ],
        hints: [
          "Emphasise **one specific function** inside a **larger mechanical/electrical system** — and explicitly contrast with **general-purpose** smartphones.",
          "Pick one clear pro (power/size/cost/real-time speed) and one clear con (firmware upgrades / limited memory / IoT security).",
        ],
        commonError:
          "Listing a smartphone, tablet, or smartwatch running user-installed apps as an embedded system simply because it is physically small.",
      },
      {
        id: "hardware-architecture-p3-q06",
        kind: "written",
        difficulty: "warmup",
        guideRef: "input-output-sensors",
        marks: 4,
        question:
          "**Compare** **capacitive**, **resistive**, and **infrared** touchscreens by explaining how each physically detects touch, and state **one** practical limitation of capacitive displays.",
        modelAnswer:
          "Capacitive screens coat glass with a transparent conductive layer holding an electrostatic field; a conductive bare finger draws charge so corner sensors calculate (x, y). Resistive screens press a flexible top polyester conductive layer across a tiny air gap onto a bottom glass layer, completing a circuit. Infrared screens emit an invisible grid of IR LED beams across the bezel so any touching object breaks the X and Y beams. Capacitive screens fail when operated with thick non-conductive gloves or ordinary plastic styli.",
        markScheme: [
          {
            point: "Capacitive: transparent conductive layer with electrostatic field; bare conductive finger changes charge/capacitance.",
            keywords: ["electrostatic", "capacitance", "draws charge", "bare finger"],
          },
          {
            point: "Resistive: two flexible conductive layers separated by a gap are physically pressed together to complete a circuit.",
            keywords: ["flexible", "pressed", "press", "completing a circuit", "complete a circuit"],
          },
          {
            point: "Infrared: grid of invisible IR LED beams and photodetectors broken by any touching finger or object.",
            keywords: ["beams", "breaks", "broken", "photodetectors"],
          },
          {
            point: "Capacitive limitation: does not work with thick ordinary gloves or non-conductive plastic stylus.",
            keywords: ["gloves", "non-conductive", "plastic stylus"],
          },
        ],
        hints: [
          "Link each technology to its exact physical trigger: **electrostatic charge** vs **pressing two layers** vs **breaking light beams**.",
          "Remember what happens when a surgeon or winter commuter taps a capacitive screen wearing insulating gloves!",
        ],
        commonError:
          "Saying capacitive screens respond to finger *pressure* (that is resistive!) or claiming resistive screens support multi-touch pinch-to-zoom.",
      },
      {
        id: "hardware-architecture-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "input-output-sensors",
        marks: 4,
        question:
          "**Explain** how both a **DLP projector** and an **LCD projector** create a colour image on a screen, and state **one** operational benefit of DLP over LCD.",
        modelAnswer:
          "A DLP projector uses a DMD chip covered in millions of microscopic tilting micro-mirrors that angle toward the lens (ON) or away (OFF) to vary greyscale brightness, shining white light through a spinning RGB colour wheel. An LCD projector uses dichroic mirrors to split white light into separate red, green, and blue beams that pass through three monochrome liquid-crystal panels before recombining in a prism. DLP projectors feature sealed optics that resist dust (as well as higher contrast and compact, quiet bodies).",
        markScheme: [
          {
            point: "DLP uses a DMD chip with millions of microscopic tilting micro-mirrors (ON toward lens / OFF away).",
            keywords: ["dmd", "micro-mirrors", "micromirrors", "tilting"],
          },
          {
            point: "DLP passes light through a spinning RGB colour wheel.",
            keywords: ["colour wheel", "color wheel", "spinning"],
          },
          {
            point: "LCD splits white light via dichroic mirrors through three monochrome LCD panels and recombines them in a prism.",
            keywords: ["dichroic", "three", "prism"],
          },
          {
            point: "Valid DLP advantage: sealed optics resist dust, higher contrast, compact/quiet, or no LCD panel yellowing.",
            keywords: ["sealed optics", "dust", "contrast", "compact", "quiet", "yellowing"],
          },
        ],
        hints: [
          "For **DLP**, remember **DMD micro-mirrors** + **spinning RGB colour wheel**.",
          "For **LCD**, remember **dichroic mirrors** → **3 monochrome LCD panels** → **prism**, then add one DLP strength.",
        ],
        commonError:
          "Swapping the two mechanisms — crediting dichroic mirrors and a prism to DLP, or crediting a spinning RGB colour wheel to an LCD projector.",
      },
      {
        id: "hardware-architecture-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "input-output-sensors",
        marks: 3,
        question:
          "**Explain** how a **1D barcode** is read at a supermarket till, and give **two** technical reasons why airlines prefer **2D QR codes** over 1D barcodes for boarding passes.",
        modelAnswer:
          "A red laser or LED shines across the barcode: dark bars absorb light while white spaces reflect light back to a photodiode, creating a binary pattern converted into digits to look up the item price in a stock database. Airlines prefer QR codes because they hold thousands of characters (far more than ~30 digits in a 1D barcode) and include built-in error correction so partially smudged passes still scan reliably (plus three corner alignment squares allow any smartphone camera to scan them from any angle).",
        markScheme: [
          {
            point: "Red laser/LED illuminates bars; dark bars absorb light and white spaces reflect light to a photodiode for database lookup.",
            keywords: ["absorb", "reflect", "photodiode"],
          },
          {
            point: "QR codes store far more data (thousands of characters vs ~30 digits in 1D barcodes).",
            keywords: ["thousands", "more data", "more characters"],
          },
          {
            point: "QR codes feature built-in error correction (readable if smudged) OR 3 corner alignment squares allowing any-orientation smartphone camera scanning.",
            keywords: ["error correction", "alignment", "smartphone camera", "any angle", "smudged"],
          },
        ],
        hints: [
          "For the 1D scanner, mention light **absorption** by dark bars, **reflection** by white spaces, and the **photodiode** sensor.",
          "For QR codes, compare **character capacity** AND either **built-in error correction** or **3 corner squares / camera scanning**.",
        ],
        commonError:
          "Saying barcode scanners 'read the black ink directly as numbers' without mentioning dark-bar absorption, white-space reflection, and a photodiode.",
      },
      {
        id: "hardware-architecture-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "input-output-sensors",
        marks: 5,
        question:
          "A pharmaceutical vat holds a liquid batch that must stay strictly between `pH 6.5` and `pH 7.5`. If acidity falls outside that range, a solenoid valve opens to add neutralising alkali. **Explain** step-by-step how this automated control system maintains the correct acidity.",
        modelAnswer:
          "A pH sensor continuously measures the analogue acidity of the liquid inside the vat. An ADC converts this analogue electrical signal into digital binary data for the microprocessor. The microprocessor compares each digital reading against the stored preset range (6.5 to 7.5). If the value is outside acceptable limits, the microprocessor sends control signals (via a DAC if needed) to the solenoid valve actuator to open and add alkali. This physically changes the vat's acidity, altering the next sensor reading in a continuous feedback loop.",
        markScheme: [
          {
            point: "Names a pH sensor continuously taking analogue readings.",
            keywords: ["ph sensor", "analogue"],
          },
          {
            point: "ADC converts the analogue signal into digital binary data for the microprocessor.",
            keywords: ["adc", "analogue-to-digital", "analogue to digital", "digital"],
          },
          {
            point: "Microprocessor compares incoming readings against stored preset / threshold values.",
            keywords: ["compares", "compare", "preset", "threshold"],
          },
          {
            point: "Microprocessor signals the solenoid valve actuator to open and release alkali when out of range.",
            keywords: ["actuator", "valve"],
          },
          {
            point: "Continuous feedback loop where added alkali alters physical acidity and changes the next sensor reading.",
            keywords: ["feedback", "continuous", "next sensor"],
          },
        ],
        hints: [
          "Follow the universal CIE 0478 control template: exact sensor (`pH sensor`) → `ADC` → microprocessor preset comparison.",
          "Finish by naming the **actuator** (`solenoid valve`) and explaining the **continuous feedback loop**.",
        ],
        commonError:
          "Writing 'acid sensor' instead of `pH sensor`, or omitting the `ADC` and preset comparison — instantly forfeiting 2–3 easy CIE marks.",
      },
      {
        id: "hardware-architecture-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "input-output-sensors",
        marks: 4,
        question:
          "An aerospace firm replicates a vintage metal turbine bracket by scanning the original and printing a prototype. **Describe** how a **3D scanner** captures the geometry, how a **3D printer** constructs the object using **additive manufacturing**, and **distinguish** direct from binder 3D printing.",
        modelAnswer:
          "A 3D scanner sweeps lasers, X-rays, or white light across multiple angles to measure (x, y, z) coordinates across the bracket's surface, generating a digital 3D CAD model. Software slices that CAD model into thin horizontal layers (around 0.1 mm), and the 3D printer builds the solid part layer-by-layer (additive manufacturing). Direct 3D printing extrudes heated material such as molten plastic filament, whereas binder 3D printing joins layers of fine powder together by spraying a liquid binding agent (glue) onto each layer.",
        markScheme: [
          {
            point: "3D scanner uses lasers, X-rays, or white light across multiple angles to record (x, y, z) coordinates.",
            keywords: ["(x, y, z)", "x, y, z", "coordinates", "multiple angles"],
          },
          {
            point: "Produces a digital 3D CAD model sliced into thin layers (e.g. 0.1 mm).",
            keywords: ["cad", "slices", "0.1 mm"],
          },
          {
            point: "3D printer builds the solid object layer-by-layer (additive manufacturing).",
            keywords: ["layer-by-layer", "layer by layer"],
          },
          {
            point: "Direct 3D printing deposits heated plastic filament whereas binder 3D printing bonds powder layers with a liquid binding agent (glue).",
            keywords: ["filament", "powder", "glue"],
          },
        ],
        hints: [
          "Start with the scanner's `(x, y, z)` coordinates and the digital **`CAD`** file handed to the printer.",
          "Explain **layer-by-layer** construction (`0.1 mm` slices), then contrast **heated filament** (`direct`) vs **powder + liquid binding agent/glue** (`binder`).",
        ],
        commonError:
          "Confusing 3D scanners with 2D flatbed `OCR` scanners, or describing 3D printing as carving away a solid block (subtractive) instead of building layer-by-layer.",
      },
    ],
  },
  {
    id: "hardware-architecture-p4",
    title: "Written Paper 4: Memory Hierarchy, Secondary Storage, Cloud & Networking",
    questions: [
      {
        id: "hardware-architecture-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "primary-secondary-storage",
        marks: 4,
        question:
          "**Compare** **`DRAM`** and **`SRAM`** across four technical features: cell circuitry, refreshing need, speed versus cost, and primary role inside a computer.",
        modelAnswer:
          "Each DRAM cell uses 1 capacitor and 1 transistor per bit, whereas each SRAM cell uses a flip-flop latch built from 4–6 transistors. DRAM must be constantly refreshed thousands of times per second because its capacitors leak charge, while SRAM requires no refreshing as long as power remains on. SRAM delivers much faster access but is expensive and bulkier per MiB, whereas DRAM is slower yet denser and far cheaper per GiB. Consequently, DRAM forms main system RAM while SRAM is used for CPU cache (L1, L2, L3) and registers.",
        markScheme: [
          {
            point: "DRAM uses 1 capacitor + 1 transistor per bit; SRAM uses a 4–6 transistor flip-flop latch.",
            keywords: ["capacitor", "flip-flop", "flip flop"],
          },
          {
            point: "DRAM must be constantly refreshed (leaky capacitors); SRAM needs no refreshing while powered.",
            keywords: ["refreshed", "refresh", "leak"],
          },
          {
            point: "SRAM is faster and pricier/bulkier per MiB; DRAM is slower, denser, and cheaper per GiB.",
            keywords: ["faster", "cheaper", "expensive", "denser"],
          },
          {
            point: "DRAM is used for main system RAM; SRAM is used for CPU cache (L1/L2/L3) and registers.",
            keywords: ["main system ram", "main ram", "cache"],
          },
        ],
        hints: [
          "Contrast `1 capacitor + 1 transistor` (`DRAM`) against `4–6 transistor flip-flops` (`SRAM`).",
          "Connect leaky capacitors to **constant refreshing**, and finish by assigning each to **main RAM** vs **CPU cache**.",
        ],
        commonError:
          "Claiming SRAM is non-volatile because it does not require refreshing — both DRAM and SRAM are volatile primary memory!",
      },
      {
        id: "hardware-architecture-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        marks: 4,
        question:
          "**Explain** how a **magnetic Hard Disk Drive (`HDD`)** physically stores and reads binary data, and give **two** disadvantages of installing an HDD inside a handheld tablet.",
        modelAnswer:
          "An HDD contains spinning magnetic platters divided into concentric circular tracks and wedge-shaped sectors. Read/write heads mounted on an actuator arm use electromagnets to magnetise microscopic iron-oxide domains into opposite polarities (North–South vs South–North) representing 0s and 1s. Inside a tablet, moving mechanical parts make an HDD fragile if dropped (risking a head crash) and heavier/noisy, while mechanical seek latency and higher battery power drain degrade portability.",
        markScheme: [
          {
            point: "Spinning magnetic platters organised into concentric circular tracks and wedge-shaped sectors.",
            keywords: ["platters", "concentric", "sectors"],
          },
          {
            point: "Read/write heads on an actuator arm use electromagnets to magnetise iron-oxide domains into opposite polarities.",
            keywords: ["electromagnets", "electromagnet", "iron-oxide", "magnetise", "polarities"],
          },
          {
            point: "Disadvantage 1: moving mechanical parts make it fragile if dropped (head crash), noisy, or heavier.",
            keywords: ["moving", "fragile", "dropped", "head crash", "heavier", "noisy"],
          },
          {
            point: "Disadvantage 2: slower seek/latency time, higher battery power consumption, or file fragmentation.",
            keywords: ["latency", "seek", "battery", "power", "fragmentation"],
          },
        ],
        hints: [
          "Describe both the platter layout (**concentric tracks & sectors**) and the recording mechanism (**electromagnets** magnetising iron-oxide domains).",
          "Give two distinct mobile drawbacks (drop fragility/weight AND power draw/slow seek latency).",
        ],
        commonError:
          "Writing that magnetic HDDs use a 'single spiral track' (that describes optical discs — HDDs always use concentric circular tracks divided into sectors!).",
      },
      {
        id: "hardware-architecture-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        marks: 4,
        question:
          "**Explain** how an optical drive reads binary data from a spinning disc, and **explain** why a single-layer **Blu-ray** (`25 GiB`) holds vastly more data than a **CD** (`700 MiB`) or **DVD** (`4.7 GiB`).",
        modelAnswer:
          "Data is encoded along one continuous spiral track running outward from the centre hub as microscopic sunken pits and flat reflective lands. As the polycarbonate disc spins, a laser shines onto the track: flat lands reflect light strongly back to a photodiode while pits scatter light, producing binary signals. Blu-ray uses a 405 nm blue-violet laser instead of DVD's 650 nm red or CD's 780 nm red/infrared laser. Because blue light has a much shorter wavelength, the beam focuses to a smaller spot, packing far smaller pits and lands closer together on a tighter spiral.",
        markScheme: [
          {
            point: "Single spiral track from centre outward containing microscopic pits and flat lands.",
            keywords: ["spiral", "pits", "lands"],
          },
          {
            point: "Laser shines on track; flat lands reflect light strongly to a photodiode while pits scatter light.",
            keywords: ["reflect", "scatter", "photodiode"],
          },
          {
            point: "Blu-ray uses a 405 nm blue-violet laser compared with 650 nm red (DVD) and 780 nm red/infrared (CD).",
            keywords: ["405", "blue-violet", "blue laser"],
          },
          {
            point: "Shorter wavelength focuses a smaller spot, allowing smaller pits and lands packed closer together.",
            keywords: ["shorter wavelength", "smaller pits", "packed closer", "tighter"],
          },
        ],
        hints: [
          "Start with the **single spiral track** of **pits and lands** and contrast what each does to laser light reaching the **photodiode**.",
          "Connect Blu-ray's **`405 nm` blue-violet laser** explicitly to **shorter wavelength → smaller spot → smaller, closer-packed pits and lands**.",
        ],
        commonError:
          "Saying simply 'Blu-ray uses a stronger/more powerful blue laser' without explaining that its **shorter wavelength** focuses a smaller spot for denser pits and lands.",
      },
      {
        id: "hardware-architecture-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "primary-secondary-storage",
        marks: 3,
        question:
          "A game studio must buy secondary storage for (a) a stationary office archival NAS storing `32 TiB` of old project builds, and (b) portable laptops carried daily by travelling testers. **Recommend** either **HDD** or **SSD** for each case with justification, and state **one** technical limitation of SSDs.",
        modelAnswer:
          "For the 32 TiB stationary NAS archive, magnetic HDDs are recommended because they offer very low cost per TiB, huge capacities, and high read/write longevity. For the travelling testers' laptops, SSDs are recommended because having zero moving parts makes them shockproof when carried, lightweight, low-power, and much faster to boot. A key limitation of SSDs is their higher cost per GiB (and limited write/erase endurance as oxide insulation degrades over thousands of cycles).",
        markScheme: [
          {
            point: "Recommends HDD for the 32 TiB NAS archive justified by low cost per TiB, huge capacity, or archival read/write longevity.",
            keywords: ["cost per tib", "lower cost", "cheaper", "longevity", "capacities"],
          },
          {
            point: "Recommends SSD for travelling laptops justified by zero moving parts (shockproof), fast access/boot, lightweight, or low power.",
            keywords: ["zero moving parts", "no moving parts", "shockproof", "low-power", "faster"],
          },
          {
            point: "States one SSD limitation: higher cost per GiB than HDD OR limited write/erase endurance (oxide degradation).",
            keywords: ["cost per gib", "more expensive", "endurance", "write/erase", "degrades"],
          },
        ],
        hints: [
          "Match stationary `32 TiB` archival capacity/budget to **HDD**, and mobile impact resistance + speed/battery to **SSD**.",
          "Do not forget the final mark: state **one** genuine **SSD** drawback (`cost per GiB` or `limited write/erase endurance`)!",
        ],
        commonError:
          "Writing 'SSDs have fewer moving parts' instead of '**zero / no** moving parts', or forgetting to include an SSD technical limitation.",
      },
      {
        id: "hardware-architecture-p4-q05",
        kind: "written",
        difficulty: "challenge",
        guideRef: "primary-secondary-storage",
        marks: 3,
        question:
          "A biomedical laboratory records `64` microscope scans, each `128 MiB` in size. **Show** your working to calculate the exact total file size in **GiB** (using CIE IEC `1 GiB = 1024 MiB`), and **justify** whether the batch fits onto a single-layer `4.7 GiB` DVD or needs a `25 GiB` Blu-ray disc.",
        modelAnswer:
          "First multiply 64 scans by 128 MiB per scan to get 8192 MiB. Next convert MiB to GiB using the IEC binary factor 1024: 8192 ÷ 1024 = 8 GiB. Because 8 GiB exceeds the 4.7 GiB capacity of a single-layer DVD, a 25 GiB single-layer Blu-ray disc is required to store the entire batch on one disc.",
        markScheme: [
          {
            point: "Calculates total size in MiB: 64 × 128 = 8192 MiB.",
            keywords: ["8192"],
          },
          {
            point: "Divides by 1024 to obtain exactly 8 GiB.",
            keywords: ["8 gib", "8"],
          },
          {
            point: "Concludes 8 GiB exceeds 4.7 GiB, so a 25 GiB Blu-ray disc is required.",
            keywords: ["exceeds", "blu-ray", "bluray"],
          },
        ],
        hints: [
          "Start by multiplying `64 × 128` to find the total size in **MiB**.",
          "Divide by **`1024`** (never `1000`!) to convert **MiB** to **GiB**, then compare against `4.7 GiB` and `25 GiB`.",
        ],
        commonError:
          "Dividing `8192` by `1000` (`8.192 GiB`) instead of the mandatory CIE IEC binary divisor `1024` (`8 GiB`), or forgetting to state which optical disc is required.",
      },
      {
        id: "hardware-architecture-p4-q06",
        kind: "written",
        difficulty: "warmup",
        guideRef: "virtual-cloud-networking",
        marks: 3,
        question:
          "**Explain** the differences between **Public Cloud**, **Private Cloud**, and **Hybrid Cloud** storage, giving **one** clear reason an organisation might select a Hybrid Cloud.",
        modelAnswer:
          "In a public cloud, the client and third-party hosting provider are different companies and remote server infrastructure is shared across many customers (such as Google Drive or Dropbox). A private cloud uses dedicated remote servers behind a company's own firewall exclusively for that single organisation. A hybrid cloud combines both models so an organisation keeps confidential or regulated data secure on its private cloud while scaling non-sensitive workloads affordably onto a public cloud.",
        markScheme: [
          {
            point: "Public cloud: client and provider are separate companies; remote infrastructure is shared across multiple customers.",
            keywords: ["shared", "different companies", "third-party", "many customers"],
          },
          {
            point: "Private cloud: dedicated servers behind a company's own firewall used exclusively by one organisation.",
            keywords: ["dedicated", "exclusively", "firewall", "one organisation", "single organisation"],
          },
          {
            point: "Hybrid cloud keeps sensitive/confidential data on private cloud while scaling less-sensitive workloads onto public cloud.",
            keywords: ["confidential", "sensitive", "less-sensitive", "non-sensitive", "combines"],
          },
        ],
        hints: [
          "Focus on **who shares the servers**: many customers (`Public`) vs one organisation behind its own firewall (`Private`).",
          "For `Hybrid`, explain how splitting **sensitive** vs **non-sensitive** data gives the best of both worlds.",
        ],
        commonError:
          "Claiming a public cloud means anyone on the Internet can freely open your private files — 'public' refers to shared multi-tenant server infrastructure, not public file permissions!",
      },
      {
        id: "hardware-architecture-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        marks: 4,
        question:
          "**Compare** **`IPv4`** and **`IPv6`** addresses in terms of bit length, notation format and number base, and address capacity, and **explain** the global problem IPv6 solves.",
        modelAnswer:
          "IPv4 uses 32-bit addresses whereas IPv6 uses 128-bit addresses. IPv4 is written as 4 denary octets (0–255) separated by dots (e.g. 192.168.1.254), while IPv6 is written as 8 groups of 4 hexadecimal digits (0000–FFFF) separated by colons. IPv4 provides only 2^32 (roughly 4.3 billion) addresses, causing global IPv4 address exhaustion as connected devices grew; IPv6 solves this with 2^128 (about 3.4 × 10^38) unique addresses.",
        markScheme: [
          {
            point: "States exact bit lengths: IPv4 is 32-bit and IPv6 is 128-bit.",
            keywords: ["32-bit", "32 bit", "128-bit", "128 bit"],
          },
          {
            point: "IPv4 format: 4 denary numbers (0–255) separated by dots.",
            keywords: ["denary", "0-255", "dots"],
          },
          {
            point: "IPv6 format: 8 groups of 4 hexadecimal digits separated by colons.",
            keywords: ["hexadecimal", "8 groups", "colons"],
          },
          {
            point: "Explains IPv4 address exhaustion (~4.3 billion running out) solved by IPv6's vastly larger ~3.4 × 10^38 address space.",
            keywords: ["exhaustion", "4.3 billion", "running out", "ran out", "3.4"],
          },
        ],
        hints: [
          "State exact numbers for **both** standards: `32` vs `128` bits, `4` denary octets (`0–255`) with dots vs `8` groups of `4` hex digits with colons.",
          "Finish by explaining **IPv4 address exhaustion** (`~4.3 billion` vs `~3.4 × 10³⁸`).",
        ],
        commonError:
          "Confusing IPv6's `8` groups of `4` hex digits with a `48`-bit MAC address's `6` hex pairs, or claiming IPv4 uses hexadecimal digits.",
      },
      {
        id: "hardware-architecture-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        marks: 4,
        question:
          "**Compare** **static IP** and **dynamic IP** addresses by explaining how each is assigned, naming **one** device or service that requires a static IP, and giving **one** advantage and **one** disadvantage of dynamic IPs.",
        modelAnswer:
          "A static IP is permanently assigned and never changes, whereas a dynamic IP is temporarily leased automatically by a DHCP server whenever a device joins a network or ISP. Public web servers (or DNS/FTP servers and remote-access CCTV cameras) require static IPs so clients can always reach them at a fixed location. Dynamic IPs improve user privacy and efficiently reuse limited IPv4 pools, but lease renewals can cause reconnection hiccups that disrupt live VoIP calls or online gaming.",
        markScheme: [
          {
            point: "Static IP is permanent/unchanging whereas dynamic IP is temporarily leased by a DHCP server.",
            keywords: ["permanent", "permanently", "dhcp", "temporarily"],
          },
          {
            point: "Valid static IP use case: web server, DNS server, FTP server, remote-access CCTV, or networked printer.",
            keywords: ["web server", "dns", "ftp", "cctv", "printer"],
          },
          {
            point: "Valid dynamic IP advantage: greater privacy OR efficient reuse of limited IPv4 address pools.",
            keywords: ["privacy", "reuse", "pools"],
          },
          {
            point: "Valid dynamic IP disadvantage: lease changes can disrupt live VoIP/gaming (reconnection hiccups) OR unsuitable for hosting servers.",
            keywords: ["voip", "gaming", "reconnection", "disrupt", "hiccups"],
          },
        ],
        hints: [
          "Be sure to name the protocol (**`DHCP`**) that leases dynamic IP addresses automatically.",
          "Give a concrete server/CCTV use case for static IP, then balance **privacy / IPv4 reuse** against **VoIP/gaming reconnection hiccups** for dynamic IP.",
        ],
        commonError:
          "Writing that static IP addresses are burned permanently into the NIC hardware at the factory — that is a **MAC address**, not a static IP!",
      },
      {
        id: "hardware-architecture-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "virtual-cloud-networking",
        marks: 4,
        question:
          "**Describe** the internal structure of a **48-bit MAC address** (such as `00:1C:B3:4F:2A:09`), **state** which hardware component holds it, and **distinguish** between a **`UAA`** and an **`LAA`**.",
        modelAnswer:
          "A MAC address is written as 6 pairs of hexadecimal digits (12 hex digits = 6 bytes) hardcoded inside the device's Network Interface Card (NIC). The first 24 bits (first 3 hex pairs) identify the Manufacturer ID (OUI), and the second 24 bits (last 3 hex pairs) represent the unique serial number of that specific NIC. A UAA (Universally Administered Address) is the permanent factory-assigned MAC address, whereas an LAA (Locally Administered Address) is a MAC address temporarily overridden in software.",
        markScheme: [
          {
            point: "6 pairs of hexadecimal digits (12 hex digits / 6 bytes) stored/hardcoded inside the NIC.",
            keywords: ["6 pairs", "hexadecimal", "nic"],
          },
          {
            point: "First 24 bits (first 3 hex pairs) = Manufacturer ID (OUI).",
            keywords: ["manufacturer", "oui"],
          },
          {
            point: "Second 24 bits (last 3 hex pairs) = unique device serial number.",
            keywords: ["serial number", "serial"],
          },
          {
            point: "UAA is the permanent factory-assigned address whereas LAA is temporarily overridden in software.",
            keywords: ["universally administered", "locally administered", "factory", "software"],
          },
        ],
        hints: [
          "Break `48` bits into **hex pairs**, name the **NIC**, and state the exact `24`-bit + `24`-bit split.",
          "Expand **`UAA`** (`Universally Administered Address`) vs **`LAA`** (`Locally Administered Address`) clearly.",
        ],
        commonError:
          "Reversing the two 24-bit halves (putting serial number first) or claiming `UAA` and `LAA` are types of IPv4/IPv6 addresses.",
      },
      {
        id: "hardware-architecture-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "virtual-cloud-networking",
        marks: 4,
        question:
          "A workstation with `4 GiB` of RAM suffers severe **disk thrashing** whenever analysts open large datasets. **Explain** what causes disk thrashing, **describe** its physical wear impact on an HDD and an SSD, and **explain** why installing more physical RAM is a better fix than simply shrinking the swap file.",
        modelAnswer:
          "Disk thrashing happens when physical RAM is so heavily overcommitted that the operating system swaps pages almost continuously between RAM and secondary storage, starving CPU execution. Physically, this frantic swapping causes rapid wear on an HDD's mechanical read/write heads and accelerates degradation of an SSD's limited flash write endurance. Adding more physical RAM keeps active working pages inside fast DRAM, eliminating excessive swapping; merely shrinking the swap file adds zero primary memory and instead triggers 'Out of Memory' application crashes.",
        markScheme: [
          {
            point: "Cause: physical RAM is overcommitted so pages swap almost continuously between RAM and secondary storage.",
            keywords: ["overcommitted", "continuously", "swapping", "swaps"],
          },
          {
            point: "Physical wear: rapid mechanical read/write head wear on HDDs AND faster degradation of limited write endurance on SSDs.",
            keywords: ["head", "heads", "wear", "endurance"],
          },
          {
            point: "Installing more physical RAM keeps working pages in fast DRAM, reducing or eliminating page swapping.",
            keywords: ["dram", "working pages", "eliminating", "reducing"],
          },
          {
            point: "Shrinking the swap file adds no physical RAM and risks 'Out of Memory' crashes when apps exceed 4 GiB.",
            keywords: ["out of memory", "crash", "crashes"],
          },
        ],
        hints: [
          "Explain the continuous swapping bottleneck first, then trace its **mechanical** wear on an HDD vs **write-endurance** wear on an SSD.",
          "Compare what happens when you **add physical RAM** vs merely **shrinking virtual-memory swap space** (`Out of Memory` crashes!).",
        ],
        commonError:
          "Claiming shrinking or disabling virtual memory speeds up a `4 GiB` PC safely — without enough physical RAM, shrinking swap space causes immediate 'Out of Memory' crashes!",
      },
    ],
  },
];

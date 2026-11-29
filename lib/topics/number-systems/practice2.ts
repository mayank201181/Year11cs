import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "number-systems-p3",
    title: "Written Paper 3",
    questions: [
      {
        id: "number-systems-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "denary-binary-hex",
        marks: 3,
        question:
          "Convert the denary integer `182` into **(a)** an 8-bit unsigned binary string and **(b)** 2-digit hexadecimal, showing all working steps.",
        hints: [
          "Subtract greedy powers of two from `182` using `128, 64, 32, 16, 8, 4, 2, 1` (`182 − 128 = 54`), then split your byte into two 4-bit nibbles.",
        ],
        modelAnswer:
          "(a) Using greedy subtraction: 182 = 128 + 32 + 16 + 4 + 2, which sets bits at those five weights to produce 10110110 in binary. (b) Splitting into two 4-bit nibbles gives 1011 (11 = B) and 0110 (6), giving B6 in hexadecimal.",
        markScheme: [
          {
            point: "Shows valid place-value breakdown `128 + 32 + 16 + 4 + 2` (or repeated division by `2` / `16`).",
            keywords: ["128", "32", "16", "54", "remainder"],
          },
          {
            point: "Correct 8-bit unsigned binary string `10110110`.",
            keywords: ["10110110", "1011 0110"],
          },
          {
            point: "Splits into nibbles `1011` (`B`) and `0110` (`6`) to obtain `B6`.",
            keywords: ["b6"],
          },
        ],
        commonError:
          "Writing `1011` (`11`) as `A` or `C` instead of `B` (`A=10, B=11, C=12`), or dropping a bit when subtracting `182 − 128 = 54`.",
      },
      {
        id: "number-systems-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "denary-binary-hex",
        marks: 3,
        question:
          "A web designer selects the 24-bit HTML colour code `#C45A0F` (`#RRGGBB`) for a page banner. Show all working to calculate the **denary** intensity of the red, green, and blue channels.",
        hints: [
          "Split `#C45A0F` into three 2-digit pairs: Red = `C4`, Green = `5A`, Blue = `0F`.",
          "Evaluate each pair using `16 × X + Y` with `A=10, C=12, F=15`.",
        ],
        modelAnswer:
          "Red (C4): 12 × 16 + 4 = 192 + 4 = 196 (red), Green (5A): 5 × 16 + 10 = 80 + 10 = 90 (green), and Blue (0F): 0 × 16 + 15 = 15 (blue).",
        markScheme: [
          {
            point: "Red channel `C4` = `12 × 16 + 4 = 196`.",
            keywords: ["196"],
          },
          {
            point: "Green channel `5A` = `5 × 16 + 10 = 90`.",
            keywords: ["90"],
          },
          {
            point: "Blue channel `0F` = `0 × 16 + 15 = 15`.",
            keywords: ["15"],
          },
        ],
        commonError:
          "Multiplying the left hex digit by `10` instead of `16` (for example turning `5A` into `60` instead of `90`), or misreading `C` as `13`.",
      },
      {
        id: "number-systems-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "denary-binary-hex",
        marks: 3,
        question:
          "A 16-bit CPU register holds `0011100111100101`. Show how to convert this register directly into **4-digit hexadecimal** using nibbles, and explain why leading zeros inside any 4-bit nibble must never be omitted during Binary ↔ Hex conversion.",
        hints: [
          "Group the 16 bits from right to left into four blocks of 4 bits (`0011`, `1001`, `1110`, `0101`).",
          "Think about what happens to bit positions when `5` is expanded as `101` instead of `0101` inside a byte.",
        ],
        modelAnswer:
          "Group the 16 bits into four 4-bit nibbles: 0011 (3), 1001 (9), 1110 (14 = E), and 0101 (5), giving 39E5. Every hexadecimal digit represents exactly 4 bits, so omitting leading zeros inside a nibble shifts adjacent bits into the wrong place-value columns and produces a completely incorrect binary value.",
        markScheme: [
          {
            point: "Slices the 16-bit string into four 4-bit nibbles `0011`, `1001`, `1110`, `0101`.",
            keywords: ["0011", "1001", "1110", "0101"],
          },
          {
            point: "Correct 4-digit hexadecimal result `39E5`.",
            keywords: ["39e5"],
          },
          {
            point: "Explains each hex digit maps to exactly 4 bits, so dropping leading zeros shifts bit positions / corrupts place values.",
            keywords: ["place-value", "place value", "4 bits", "four bits", "shifts", "wrong"],
          },
        ],
        commonError:
          "Converting `1110` (`14`) into `D` or `F` instead of `E`, or giving a vague reason like 'it looks neater' instead of mentioning place values / 4 bits per hex digit.",
      },
      {
        id: "number-systems-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "binary-addition-overflow",
        marks: 3,
        question:
          "Add the two unsigned 8-bit binary numbers `01011101` (`93`) and `00111011` (`59`). Show your carry bits clearly, give the final 8-bit binary sum, and confirm the answer with a denary check.",
        hints: [
          "Work strictly right-to-left: `1+1 = 0` carry `1`, and note `1+1+1 = 1` carry `1` in BOTH bit 3 and bit 4.",
          "Verify your binary answer by summing `93 + 59` in denary.",
        ],
        modelAnswer:
          "Working right-to-left, carries of 1 propagate out of columns 0 through 6 (carry row 11111110): bit 0 is 1+1=0 c1; bit 1 is 0+1+1=0 c1; bit 2 is 1+0+1=0 c1; bit 3 is 1+1+1=1 c1; bit 4 is 1+1+1=1 c1; bit 5 is 0+1+1=0 c1; bit 6 is 1+0+1=0 c1; bit 7 is 0+0+1=1. The 8-bit binary sum is 10011000. Denary check: 93 + 59 = 152, and 128 + 16 + 8 = 152.",
        markScheme: [
          {
            point: "Shows carry propagation across columns (including `1 + 1 + 1 = 1` carry `1` in bits 3 and 4).",
            keywords: ["carry", "carries", "11111110"],
          },
          {
            point: "Correct 8-bit binary sum `10011000`.",
            keywords: ["10011000", "1001 1000"],
          },
          {
            point: "Denary verification confirms `93 + 59 = 152` (`128 + 16 + 8`).",
            keywords: ["152"],
          },
        ],
        commonError:
          "Writing `0` carry `1` instead of `1` carry `1` when encountering `1 + 1 + 1` in bits 3 and 4, or omitting the carry row (which forfeits CIE method marks).",
      },
      {
        id: "number-systems-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "binary-addition-overflow",
        marks: 3,
        question:
          "An embedded controller sums two unsigned 8-bit sensor readings: `10111001` (`185`) and `01100100` (`100`). State the 8-bit binary pattern stored inside the register, state the overflow carry-out bit, and explain why an overflow error occurred.",
        hints: [
          "Add `10111001 + 01100100` column-by-column and notice the carry out of bit 7 (`185 + 100 = 285`).",
          "To earn full explanation marks on CIE 0478, cite BOTH the `9th bit` and the `255` maximum of an 8-bit register.",
        ],
        modelAnswer:
          "Adding 10111001 and 01100100 produces 1 00011101, so the 8-bit register retains 00011101 (29) with a carry-out of 1 past the MSB. Overflow occurs because the true sum of 285 exceeds the maximum unsigned value of 255 for 8 bits, requiring a 9th bit that cannot fit in an 8-bit register.",
        markScheme: [
          {
            point: "Correct 8-bit pattern left in the register: `00011101` (`29`).",
            keywords: ["00011101", "0001 1101"],
          },
          {
            point: "States a 9th bit / carry-out of `1` is generated past the MSB.",
            keywords: ["9th bit", "ninth bit", "carry-out", "carry out", "9 bits"],
          },
          {
            point: "Explains the true sum (`285`) exceeds the maximum capacity (`255`) of an 8-bit register.",
            keywords: ["285", "255", "exceeds", "maximum", "cannot fit"],
          },
        ],
        commonError:
          "Writing a 9-bit number `100011101` inside the 8-bit register box instead of separating the 8-bit remainder (`00011101`) from the carry-out bit, or writing only 'the answer is too big'.",
      },
      {
        id: "number-systems-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "logical-shifts",
        marks: 3,
        question:
          "An unsigned 8-bit register stores `00011011` (`27`). Give the new 8-bit binary value after a **logical left shift of 3 places**, state the mathematical effect on its denary value, and explain why no overflow occurs.",
        hints: [
          "Discard the three leftmost bits (`000`) and pad `000` on the right.",
          "Remember shifting left by `3` places multiplies by {{2^3 = 8}} (NOT `6`!). Check whether any `1`-bit fell off the MSB.",
        ],
        modelAnswer:
          "Dropping the three leading zeros and padding 000 on the right yields 11011000. Mathematically this multiplies 27 by 8 (2^3) to give 216. No overflow occurs because only 0-bits were shifted out of the left MSB end (no 1-bit was lost, and 216 stays within 255).",
        markScheme: [
          {
            point: "Correct 8-bit binary result `11011000`.",
            keywords: ["11011000", "1101 1000"],
          },
          {
            point: "States the operation multiplies the value by `8` ({{2^3}}), producing `216`.",
            keywords: ["multiplies", "multiply", "216", "by 8"],
          },
          {
            point: "Explains no `1`-bit was shifted off the MSB (only leading `0`-bits were discarded and `216 ≤ 255`).",
            keywords: ["no 1-bit", "only 0", "leading zero", "255", "no 1"],
          },
        ],
        commonError:
          "Saying a 3-place left shift multiplies by `6` (`2 × 3`) instead of `8` ({{2^3}}), or forgetting to pad three trailing `0`s so the answer is not 8 bits long.",
      },
      {
        id: "number-systems-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "logical-shifts",
        marks: 3,
        question:
          "An unsigned 8-bit register holds `01101101` (`109`). It undergoes a **logical right shift of 2 places**. Give the new 8-bit binary string and its denary value, and explain why this result differs from the exact quotient `109 ÷ 4`.",
        hints: [
          "Drop the rightmost two bits (`01`) and pad `00` on the left.",
          "Compare the integer stored in the register against `109 ÷ 4 = 27.25` and identify which bit was lost.",
        ],
        modelAnswer:
          "Dropping the rightmost 01 and padding 00 on the left produces 00011011, which equals 27 in denary (16 + 8 + 2 + 1). Because a 1-bit was shifted out of the rightmost LSB end, the fractional remainder 0.25 was truncated (loss of precision) instead of storing 27.25.",
        markScheme: [
          {
            point: "Correct shifted 8-bit binary string `00011011`.",
            keywords: ["00011011", "0001 1011"],
          },
          {
            point: "Correct denary value `27`.",
            keywords: ["27"],
          },
          {
            point: "Explains a `1`-bit fell off the rightmost / LSB end, truncating the `.25` fractional part (loss of precision).",
            keywords: ["lsb", "least significant", "truncat", "0.25", "precision", "fraction"],
          },
        ],
        commonError:
          "Claiming binary shifts 'round' the answer or blaming the MSB instead of identifying that a `1`-bit was lost off the rightmost LSB end.",
      },
      {
        id: "number-systems-p3-q08",
        kind: "written",
        difficulty: "warmup",
        guideRef: "twos-complement",
        marks: 3,
        question:
          "Show clear step-by-step working to express the signed integer `−78` in **8-bit Two's Complement**, and verify your result using the Two's Complement column weights.",
        hints: [
          "Write `+78` (`64 + 8 + 4 + 2`) in 8-bit binary, invert every bit, add `1`, then check `−128 + active positive weights`.",
        ],
        modelAnswer:
          "First write +78 in 8-bit binary: 64 + 8 + 4 + 2 = 01001110. Next invert every bit (One's Complement) to obtain 10110001, and add 1 to get 10110010. Place-value verification: -128 + 32 + 16 + 2 = -128 + 50 = -78.",
        markScheme: [
          {
            point: "Writes `+78` in 8-bit binary as `01001110`.",
            keywords: ["01001110", "0100 1110"],
          },
          {
            point: "Inverts bits (`10110001`) and adds `1` to obtain final Two's Complement byte `10110010`.",
            keywords: ["10110010", "1011 0010"],
          },
          {
            point: "Verifies using place values `−128 + 32 + 16 + 2 = −78` (`−128 + 50`).",
            keywords: ["-128", "50"],
          },
        ],
        commonError:
          "Stopping at `10110001` (`−79`) by forgetting to add `1` after inverting the bits, or placing a `1` in front of `78` (`11001110 = −50`).",
      },
      {
        id: "number-systems-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "twos-complement",
        marks: 3,
        question:
          "Explain why the exact same 8-bit byte `10010110` evaluates to **two different denary integers** depending on whether it is interpreted as unsigned binary or as 8-bit Two's Complement, and calculate both values.",
        hints: [
          "Which single column weight changes between unsigned binary and 8-bit Two's Complement?",
          "Sum `128 + 16 + 4 + 2` for unsigned and `−128 + 16 + 4 + 2` for Two's Complement.",
        ],
        modelAnswer:
          "The most significant bit (MSB) changes weight from +128 in unsigned binary to -128 in 8-bit Two's Complement, while all other seven columns keep their positive weights. As unsigned binary, 10010110 equals 128 + 16 + 4 + 2 = 150 (unsigned), whereas as Two's Complement it equals -128 + 16 + 4 + 2 = -106 (signed).",
        markScheme: [
          {
            point: "Explains the MSB weight is `+128` in unsigned binary versus `−128` in Two's Complement.",
            keywords: ["msb", "most significant", "-128", "+128"],
          },
          {
            point: "Correct unsigned denary value `150`.",
            keywords: ["150"],
          },
          {
            point: "Correct Two's Complement signed denary value `−106`.",
            keywords: ["-106"],
          },
        ],
        commonError:
          "Evaluating `10010110` in Two's Complement as `−22` (reading the MSB as a simple minus sign in front of `16 + 4 + 2 = 22`) instead of `−128 + 22 = −106`.",
      },
      {
        id: "number-systems-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "twos-complement",
        marks: 4,
        question:
          "An 8-bit processor computes `18 − 47` by adding `+18` and `−47` in Two's Complement. Encode both operands in 8-bit Two's Complement, show the 8-bit binary addition, and confirm the final signed denary result.",
        hints: [
          "Write `+18` directly with MSB `0` (`00010010`), and convert `−47` by flipping `+47` (`00101111`) and adding `1`.",
          "Add the two 8-bit patterns column-by-column (`00010010 + 11010001`) and check `−128 + active positive bits = −29`.",
        ],
        modelAnswer:
          "First, +18 = 16 + 2 = 00010010. Second, +47 = 00101111, which inverts to 11010000 and adds 1 to give -47 = 11010001. Adding 00010010 + 11010001 column-by-column (with a carry from bit 4 into bit 5) produces 11100011. Checking place values gives -128 + 64 + 32 + 2 + 1 = -128 + 99 = -29, matching 18 - 47.",
        markScheme: [
          {
            point: "Encodes `+18` accurately as `00010010`.",
            keywords: ["00010010", "0001 0010"],
          },
          {
            point: "Encodes `−47` accurately as `11010001`.",
            keywords: ["11010001", "1101 0001"],
          },
          {
            point: "Performs binary addition to obtain `11100011`.",
            keywords: ["11100011", "1110 0011"],
          },
          {
            point: "Confirms the signed denary result `−29` (`−128 + 99`).",
            keywords: ["-29"],
          },
        ],
        commonError:
          "Flipping `+18` by mistake (positive Two's Complement numbers must NOT be flipped!) or forgetting `+1` when forming `−47` (`11010000 = −48`).",
      },
    ],
  },
  {
    id: "number-systems-p4",
    title: "Written Paper 4",
    questions: [
      {
        id: "number-systems-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "denary-binary-hex",
        marks: 3,
        question:
          "Explain why computer processors use base-2 internally, and identify **two** common exam misconceptions about hexadecimal notation together with the correct fact for each.",
        hints: [
          "Link base-2 to physical transistor switches (`ON`/`OFF`), then refute the 'hex saves RAM' myth plus a conversion trap (such as nibble leading zeros or `A = 10`).",
        ],
        modelAnswer:
          "Processors contain billions of transistor switches that operate reliably in two electrical voltage states: ON (1) and OFF (0). One common misconception is claiming hexadecimal saves RAM or storage space inside the computer; in reality hardware stores only binary, and hex is purely a compact shorthand for humans. A second misconception is dropping leading zeros inside a 4-bit nibble (for example expanding 3 as 11 instead of 0011), which corrupts bit positions.",
        markScheme: [
          {
            point: "Explains processors use transistor switches with two physical voltage states (`1` = ON, `0` = OFF).",
            keywords: ["transistor", "switch", "two", "voltage"],
          },
          {
            point: "Corrects the memory myth: hexadecimal does NOT save RAM/storage; hardware stores only binary while hex aids humans.",
            keywords: ["ram", "storage", "memory", "human", "shorthand"],
          },
          {
            point: "Corrects a second valid misconception (dropping leading zeros inside 4-bit nibbles, shifting `A=10..F=15` off by one, or writing `0x`/`#` prefixes when not requested).",
            keywords: ["leading zero", "nibble", "4-bit", "a=10", "a = 10", "prefix"],
          },
        ],
        commonError:
          "Falling for the very myth being questioned by writing that hexadecimal 'takes up less memory' instead of stating it only makes long binary strings easier for humans to read.",
      },
      {
        id: "number-systems-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "denary-binary-hex",
        marks: 3,
        question:
          "A systems engineer inspects a 16-bit memory pointer written in hexadecimal as `1B4C`. Show all working to convert `1B4C` into **(a)** a 16-bit binary string and **(b)** denary.",
        hints: [
          "Expand each hex digit (`1`, `B=11`, `4`, `C=12`) into a full 4-bit nibble keeping leading zeros.",
          "For denary, compute `1 × 4096 + 11 × 256 + 4 × 16 + 12` (or sum the active binary column weights).",
        ],
        modelAnswer:
          "(a) Expanding each hex digit to a 4-bit nibble: 1 = 0001, B (11) = 1011, 4 = 0100, C (12) = 1100, giving 0001101101001100. (b) Applying base-16 weights: 1 × 4096 + 11 × 256 + 4 × 16 + 12 = 4096 + 2816 + 64 + 12 = 6988.",
        markScheme: [
          {
            point: "Correct 16-bit binary expansion `0001101101001100`.",
            keywords: ["0001101101001100", "0001 1011 0100 1100"],
          },
          {
            point: "Shows valid place-value calculation (`4096 + 2816 + 64 + 12` or summing binary powers `4096 + 2048 + 512 + 256 + 64 + 8 + 4`).",
            keywords: ["4096", "2816", "2048", "256"],
          },
          {
            point: "Correct final denary value `6988`.",
            keywords: ["6988"],
          },
        ],
        commonError:
          "Dropping the three leading zeros of `1` (`0001`) so the binary answer is only 13 bits instead of 16 bits, or miscalculating `11 × 256 = 2816`.",
      },
      {
        id: "number-systems-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "denary-binary-hex",
        marks: 3,
        question:
          "Compare a **MAC address** and an **IPv6 address** by stating for each: its total length in binary bits, its total number of hexadecimal digits, and how those digits are visually grouped.",
        hints: [
          "Recall that `1` hex digit = `4` bits, and picture examples like `00:1A:2B:3C:4D:5E` versus `2001:0db8:85a3:0000:0000:8a2e:0370:7334`.",
          "Include exact counts of bits, hex characters, and colon-separated groups for BOTH address types.",
        ],
        modelAnswer:
          "A MAC address is 48 bits long whereas an IPv6 address is 128 bits long. Dividing by 4 bits per hex character, a MAC address uses 12 hex digits while an IPv6 address uses 32 hex digits. Visually, a MAC address is written as 6 pairs of 2 hex digits separated by colons, whereas an IPv6 address is written as 8 groups of 4 hex digits separated by colons.",
        markScheme: [
          {
            point: "Correct bit lengths: MAC = `48` bits and IPv6 = `128` bits.",
            keywords: ["48", "128"],
          },
          {
            point: "Correct hexadecimal digit counts: MAC = `12` hex digits and IPv6 = `32` hex digits.",
            keywords: ["12", "32"],
          },
          {
            point: "Contrasts grouping: `6` pairs of `2` hex digits (MAC) versus `8` groups of `4` hex digits (IPv6), separated by colons.",
            keywords: ["6 pairs", "six pairs", "8 groups", "eight groups", "colon"],
          },
        ],
        commonError:
          "Confusing a 48-bit MAC address with a 32-bit IPv4 address, or dividing bit length by `8` (bytes) instead of `4` (nibbles) when counting hexadecimal digits.",
      },
      {
        id: "number-systems-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "binary-addition-overflow",
        marks: 4,
        question:
          "Sum the three unsigned 8-bit binary values `00110101` (`53`), `01001010` (`74`), and `01101110` (`110`) step by step. Show an intermediate sum and carries, state the final 8-bit binary total, and justify whether overflow occurs.",
        hints: [
          "Add `00110101 + 01001010` first — notice every column from bit 6 down to bit 0 adds `1 + 0` with zero carries (`01111111 = 127`)!",
          "Next add `01111111 + 01101110` carefully tracking `1 + 1 + 1 = 1` carry `1`, and compare the total with `255`.",
        ],
        modelAnswer:
          "Step 1: 00110101 (53) + 01001010 (74) = 01111111 (127), with zero carries. Step 2: Adding 01111111 + 01101110 with carries rippling from bit 1 through bit 6 (including 1+1+1=1 carry 1 in bits 2, 3, 5, and 6) yields 11101101 (237). No overflow occurs because 237 is within the 8-bit unsigned limit of 255 and produces no 9th carry-out bit.",
        markScheme: [
          {
            point: "Correct intermediate 8-bit sum (`01111111` = `127`, or valid alternative pairing `10100011` = `163` / `10111000` = `184`).",
            keywords: ["01111111", "10100011", "10111000", "127", "163", "184"],
          },
          {
            point: "Shows carry working during the second binary addition.",
            keywords: ["carry", "carries"],
          },
          {
            point: "Correct final 8-bit binary total `11101101` (`237`).",
            keywords: ["11101101", "1110 1101", "237"],
          },
          {
            point: "States NO overflow occurs because `237 ≤ 255` (fits in 8 bits with no 9th bit).",
            keywords: ["no overflow", "does not overflow", "255"],
          },
        ],
        commonError:
          "Assuming adding three 8-bit numbers automatically causes overflow, or dropping a carry during the consecutive `1 + 1 + 1` columns in step 2.",
      },
      {
        id: "number-systems-p4-q05",
        kind: "written",
        difficulty: "challenge",
        guideRef: "binary-addition-overflow",
        marks: 3,
        question:
          "Two unsigned 8-bit hexadecimal bytes `C9` and `6B` are added inside an 8-bit accumulator. Convert both bytes into 8-bit binary, perform the addition, and state BOTH the final 2-digit hexadecimal value remaining in the accumulator and whether the overflow flag is set.",
        hints: [
          "Expand `C9` (`11001001 = 201`) and `6B` (`01101011 = 107`) into binary nibbles.",
          "Sum `201 + 107 = 308`: subtract `256` for the lower 8 bits left in the accumulator and convert that byte back to hex.",
        ],
        modelAnswer:
          "Converting to binary gives C9 = 11001001 (201) and 6B = 01101011 (107). Adding them produces 1 00110100 (308): the lower 8 bits left inside the accumulator are 00110100, which equals hexadecimal 34 (52). The overflow flag is set (1) because 308 exceeds 255 and generated a 9th carry-out bit.",
        markScheme: [
          {
            point: "Converts both hex inputs into 8-bit binary: `11001001` (`201`) and `01101011` (`107`).",
            keywords: ["11001001", "01101011"],
          },
          {
            point: "Computes 8-bit remainder `00110100` (`52`) and converts to hexadecimal `34`.",
            keywords: ["00110100", "34"],
          },
          {
            point: "States the overflow flag is set because a 9th bit was generated (`308 > 255`).",
            keywords: ["308", "255", "9th", "flag is set", "is set"],
          },
        ],
        commonError:
          "Leaving the final answer in binary (`00110100`) or denary (`52`) instead of converting back to hexadecimal `34`, or writing `FF` by assuming saturation.",
      },
      {
        id: "number-systems-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "logical-shifts",
        marks: 3,
        question:
          "Contrast what goes wrong during a **logical left shift** versus a **logical right shift** on an unsigned 8-bit register when a `1`-bit falls off the edge, and state how vacated bit positions are filled in both directions.",
        hints: [
          "Identify which specific bit end (MSB vs LSB) loses the `1`-bit in each direction and name each resulting error.",
          "State what bit value ALWAYS fills the newly emptied end during a CIE logical shift.",
        ],
        modelAnswer:
          "In a logical left shift, shifting a 1-bit past the leftmost MSB causes an overflow error because the multiplied result exceeds 255. In a logical right shift, shifting a 1-bit past the rightmost LSB causes truncation and loss of precision because fractional parts (such as 0.5 or 0.25) are discarded. In both logical shift directions, vacated bit slots at the opposite end are always padded with 0s.",
        markScheme: [
          {
            point: "Left shift: pushing a `1`-bit out of the leftmost / MSB end causes **overflow** (exceeds `255`).",
            keywords: ["msb", "most significant", "overflow", "255"],
          },
          {
            point: "Right shift: pushing a `1`-bit out of the rightmost / LSB end causes **truncation / loss of precision** (fractional remainder lost).",
            keywords: ["lsb", "least significant", "truncat", "precision", "fraction"],
          },
          {
            point: "Both logical shift directions pad vacated slots at the opposite end with `0`s (zeros).",
            keywords: ["padded", "pad", "0s", "zeros", "zero"],
          },
        ],
        commonError:
          "Swapping MSB overflow and LSB truncation, or saying logical right shifts pad with `1`s when the original MSB was `1` (that is an arithmetic shift, not a logical shift!).",
      },
      {
        id: "number-systems-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "logical-shifts",
        marks: 3,
        question:
          "An unsigned 8-bit register contains `00101011` (`43`). Determine the **maximum** number of places it can be logically shifted **left** without overflow, state the resulting 8-bit binary and denary values, and explain what happens if shifted one place further.",
        hints: [
          "Count how many leading `0`s sit to the left of the highest `1`-bit in `00101011`.",
          "Check `43 × 4 = 172 ≤ 255` versus `43 × 8 = 344 > 255`.",
        ],
        modelAnswer:
          "Because 00101011 has exactly 2 leading zeros before its highest 1-bit, the maximum safe shift is 2 places. Shifting left by 2 places yields 10101100, which equals 172 in denary (43 × 4). Shifting 3 places pushes that 1-bit out of the MSB end because 43 × 8 = 344 exceeds 255, triggering overflow (leaving 01011000 = 88).",
        markScheme: [
          {
            point: "Identifies maximum safe left shift as `2` places (matching the `2` leading zeros).",
            keywords: ["2 places", "two places", "2 leading", "two leading"],
          },
          {
            point: "Gives shifted 8-bit binary `10101100` and denary `172`.",
            keywords: ["10101100", "172"],
          },
          {
            point: "Explains shifting `3` places pushes a `1`-bit off the MSB (`344 > 255`), causing overflow.",
            keywords: ["344", "msb", "255", "overflow"],
          },
        ],
        commonError:
          "Answering `3` places by miscounting leading zeros, or forgetting to state BOTH the new 8-bit binary string (`10101100`) and denary value (`172`).",
      },
      {
        id: "number-systems-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "logical-shifts",
        marks: 4,
        question:
          "An unsigned 8-bit register starts with `11001010` (`202`). First it undergoes a **logical left shift of 1 place** inside the 8-bit register, and next it undergoes a **logical right shift of 2 places**. Trace the 8-bit contents after each shift, give the final denary value, and explain why it does NOT equal `202 ÷ 2 = 101`.",
        hints: [
          "Do NOT combine `× 2 ÷ 4` algebraically — trace the actual 8 bits after step 1 (`<< 1`) first!",
          "Notice bit 7 (`128`s column) of `11001010` is `1`: what happens to it during step 1?",
        ],
        modelAnswer:
          "Step 1 (<< 1): dropping the leftmost 1-bit and padding 0 on the right leaves 10010100 (148). Step 2 (>> 2): dropping the rightmost 00 and padding 00 on the left leaves 00100101, which converts to 32 + 4 + 1 = 37 in denary. The answer is not 101 because step 1 caused overflow by permanently discarding the original MSB 1-bit (weight 128), so step 2 shifted 148 rather than 404.",
        markScheme: [
          {
            point: "Correct intermediate byte after `<< 1`: `10010100` (`148`).",
            keywords: ["10010100", "148"],
          },
          {
            point: "Correct final byte after `>> 2`: `00100101`.",
            keywords: ["00100101", "0010 0101"],
          },
          {
            point: "Correct final denary value `37`.",
            keywords: ["37"],
          },
          {
            point: "Explains step 1 permanently discarded the MSB `1`-bit (overflow), so the shifts cannot cancel to `÷ 2`.",
            keywords: ["msb", "overflow", "discard", "lost", "permanently"],
          },
        ],
        commonError:
          "Assuming `(x << 1) >> 2` is mathematically identical to `x >> 1` (`101`), forgetting that an 8-bit register permanently destroys any `1`-bit shifted past bit 7!",
      },
      {
        id: "number-systems-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "twos-complement",
        marks: 3,
        question:
          "A debugger displays an 8-bit **Two's Complement** register in hexadecimal as `C3`. Show all working to find its **signed denary** value, and explain why a student who answers `−67` made a conceptual error.",
        hints: [
          "Expand `C` (`12`) and `3` into two 4-bit nibbles (`11000011`), then apply Two's Complement weights (`−128, 64, …, 1`).",
          "Look closely at `64 + 2 + 1 = 67` — how did the student misuse the MSB `1`?",
        ],
        modelAnswer:
          "Expanding C3 into 4-bit nibbles gives C = 1100 and 3 = 0011, forming 11000011. Using Two's Complement place values: -128 + 64 + 2 + 1 = -128 + 67 = -61 (check: flip to 00111100 and add 1 = 00111101 = 61, so -61). Answering -67 falls for the sign-and-magnitude trap, treating the MSB merely as a minus sign instead of weight -128.",
        markScheme: [
          {
            point: "Expands hexadecimal `C3` into 8-bit binary `11000011`.",
            keywords: ["11000011", "1100 0011"],
          },
          {
            point: "Correct signed denary value `−61` (`−128 + 64 + 2 + 1`).",
            keywords: ["-61"],
          },
          {
            point: "Explains `−67` wrongly applies sign-and-magnitude (treating the MSB as a minus sign instead of weight `−128`).",
            keywords: ["sign-and-magnitude", "sign and magnitude", "minus sign", "-128", "weight"],
          },
        ],
        commonError:
          "Converting `C3` as unsigned `195` (`12 × 16 + 3`), or forgetting `+1` after inverting `11000011` to `00111100` (`−60`).",
      },
      {
        id: "number-systems-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "twos-complement",
        marks: 4,
        question:
          "An 8-bit drone controller stores signed altitudes in Two's Complement. Starting at `01100100` (`+100` m), the drone rises by `45` m (`00101101` is added). Show the 8-bit binary addition, convert the resulting byte into its apparent signed denary altitude, and explain why **signed overflow** occurs despite NO 9th carry-out bit being generated.",
        hints: [
          "Add `01100100 + 00101101` carefully from bit 0 to bit 7 — notice a carry enters bit 7!",
          "Decode `10010001` as a Two's Complement byte (`MSB = 1`) and compare `+145` against the Two's Complement ceiling (`+127`).",
        ],
        modelAnswer:
          "Adding 01100100 + 00101101 (with carries from bits 2, 3, 5, and 6) produces 10010001 with zero carry-out past bit 7. Evaluated in 8-bit Two's Complement, 10010001 equals -128 + 16 + 1 = -111 m. The true total of +145 m exceeds the 8-bit Two's Complement maximum of +127, so a carry entered bit 7 (the -128 sign bit) and flipped the sign of two positive operands to negative.",
        markScheme: [
          {
            point: "Correct 8-bit binary addition result `10010001`.",
            keywords: ["10010001", "1001 0001"],
          },
          {
            point: "Apparent signed denary altitude `−111` (`−128 + 16 + 1`).",
            keywords: ["-111"],
          },
          {
            point: "States true sum `+145` exceeds the 8-bit Two's Complement positive ceiling of `+127`.",
            keywords: ["145", "127", "exceeds", "maximum"],
          },
          {
            point: "Explains a carry spilled into bit 7 (the `−128` sign bit), corrupting a positive sum into a negative value.",
            keywords: ["sign bit", "bit 7", "-128", "negative", "flipped"],
          },
        ],
        commonError:
          "Claiming no overflow occurred simply because there was no 9th carry-out bit — signed Two's Complement overflow occurs whenever adding two same-sign numbers flips the MSB sign bit (exceeding `+127` or falling below `−128`)!",
      },
    ],
  },
];

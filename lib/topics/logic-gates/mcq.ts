import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "logic-gates-m1",
    title: "Logic Gates & Truth Tables — MCQ Paper 1",
    questions: [
      {
        id: "logic-gates-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "basic-gates",
        question:
          "Which CIE 0478 logic gate accepts **only one binary input** and is drawn as a right-pointing triangle with a small circle at its output tip?",
        options: ["NOT gate", "OR gate", "XOR gate", "AND gate"],
        answerIndex: 0,
        hints: [
          "Only one gate on the CIE 0478 syllabus is a single-input inverter.",
          "The small circle (bubble) at the tip of the triangle indicates inversion (`0 → 1` and `1 → 0`).",
        ],
        explanation:
          "The `NOT` gate (inverter) is the only 1-input gate on CIE 0478 and is drawn as a triangle with an output bubble. `AND`, `OR`, and `XOR` are 2-input gates.",
      },
      {
        id: "logic-gates-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "basic-gates",
        question:
          "A 2-input `AND` gate receives `A = 1` and `B = 0`. What is its output `X`, and under what rule does an `AND` gate output `1`?",
        options: [
          "X = 1; it outputs 1 whenever the two inputs are different",
          "X = 1; it outputs 1 whenever at least one input is 1",
          "X = 0; it outputs 1 only when both A = 1 and B = 1",
          "X = 0; it outputs 1 only when both A = 0 and B = 0",
        ],
        answerIndex: 2,
        hints: [
          "Think of two switches wired in series: current flows only if **both** switches are closed.",
          "Check `1 AND 0`: since `B` is `0`, both inputs are not `1`.",
        ],
        explanation:
          "An `AND` gate outputs `1` **only** when both `A = 1` and `B = 1`, so `1 AND 0 = 0`. Outputting `1` when at least one input is `1` describes an `OR` gate.",
      },
      {
        id: "logic-gates-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "basic-gates",
        question:
          "Reading vertically down a standard 4-row truth table ordered `(0, 0)`, `(0, 1)`, `(1, 0)`, `(1, 1)`, what is the output column for `X = A OR B`?",
        options: ["0, 0, 0, 1", "0, 1, 1, 1", "0, 1, 1, 0", "1, 0, 0, 0"],
        answerIndex: 1,
        hints: [
          "Standard Boolean `OR` is **inclusive**: it outputs `1` if `A = 1`, `B = 1`, **or both** are `1`.",
          "Check `(0, 0)` vs `(1, 1)`: `0 OR 0 = 0`, whereas `1 OR 1 = 1`.",
        ],
        explanation:
          "Inclusive `OR` outputs `0` only on `(0, 0)` and outputs `1` on `(0, 1)`, `(1, 0)`, and `(1, 1)`, giving `0, 1, 1, 1`. The pattern `0, 1, 1, 0` is the classic `XOR` trap!",
      },
      {
        id: "logic-gates-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "universal-xor-gates",
        question:
          "Which CIE 0478 logic gate is drawn as a curved `OR`-style shield with an **extra curved line** parallel to its input side and **no** circle at the output?",
        options: ["XOR gate", "NAND gate", "NOR gate", "OR gate"],
        answerIndex: 0,
        hints: [
          "A small circle at the output means `NOT` (`NAND` or `NOR`), whereas a double curved back means **exclusive**.",
          "Which gate outputs `1` exclusively when its two inputs differ?",
        ],
        explanation:
          "The `XOR` (Exclusive-OR) gate has the distinctive double curved line at the input and no output bubble. Adding an output bubble to an `OR` body without the extra input curve gives a `NOR` gate.",
      },
      {
        id: "logic-gates-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "A single 2-input CIE logic gate produces the following truth table:\n\n| A | B | X |\n|---|---|---|\n| 0 | 0 | 1 |\n| 0 | 1 | 0 |\n| 1 | 0 | 0 |\n| 1 | 1 | 0 |\n\nWhich gate is it?",
        options: ["AND gate", "NAND gate", "NOR gate", "XOR gate"],
        answerIndex: 2,
        hints: [
          "Compare the column `1, 0, 0, 0` with `A OR B` (`0, 1, 1, 1`).",
          "Every bit of `A OR B` has been inverted (`NOT (A OR B)`).",
        ],
        explanation:
          "`A NOR B = NOT (A OR B)` flips `0, 1, 1, 1` into `1, 0, 0, 0` — outputting `1` **only** when neither `A` nor `B` is `1`. By contrast, `A NAND B` has column `1, 1, 1, 0`.",
      },
      {
        id: "logic-gates-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "For `X = A NAND B`, what are the outputs when `(A, B) = (1, 1)` and when `(A, B) = (0, 0)`?",
        options: [
          "X = 0 for (1, 1) and X = 1 for (0, 0)",
          "X = 1 for (1, 1) and X = 1 for (0, 0)",
          "X = 1 for (1, 1) and X = 0 for (0, 0)",
          "X = 0 for (1, 1) and X = 0 for (0, 0)",
        ],
        answerIndex: 0,
        hints: [
          "Compute `A AND B` first, then invert the bit (`NOT (A AND B)`).",
          "For `(1, 1)`, `1 AND 1 = 1` → invert to `0`. For `(0, 0)`, `0 AND 0 = 0` → invert to `1`.",
        ],
        explanation:
          "`NAND` is `NOT (A AND B)`: for `(1, 1)`, `NOT (1) = 0`; for `(0, 0)`, `NOT (0) = 1`. In fact, `(1, 1)` is the **only** input pair where a `NAND` gate outputs `0`.",
      },
      {
        id: "logic-gates-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "basic-gates",
        question:
          "What is the 4-row output column from `(A, B) = (0, 0)` down to `(1, 1)` for the expression `X = (NOT A) OR B`?",
        options: ["1, 0, 1, 1", "1, 1, 0, 1", "0, 1, 0, 0", "1, 1, 1, 0"],
        answerIndex: 1,
        hints: [
          "First write down `NOT A` for `00, 01, 10, 11`: since `A = 0, 0, 1, 1`, `NOT A = 1, 1, 0, 0`.",
          "Now `OR` that column (`1, 1, 0, 0`) with `B = 0, 1, 0, 1`.",
        ],
        explanation:
          "For `(0,0)`: `1 OR 0 = 1`; `(0,1)`: `1 OR 1 = 1`; `(1,0)`: `0 OR 0 = 0`; `(1,1)`: `0 OR 1 = 1`, giving `1, 1, 0, 1`. Confusing `NOT A` with `NOT B` produces the distractor `1, 0, 1, 1`.",
      },
      {
        id: "logic-gates-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "Inputs `A = 1` and `B = 1` are connected in parallel to an `OR` gate, an `XOR` gate, and a `NAND` gate. What are their outputs `(OR, XOR, NAND)` in that exact order?",
        options: ["0, 1, 1", "1, 0, 1", "1, 1, 0", "1, 0, 0"],
        answerIndex: 3,
        hints: [
          "`OR` is inclusive (`1 OR 1 = 1`), whereas `XOR` requires the two inputs to **differ**.",
          "For `NAND`, invert `1 AND 1 = 1` to get `0`.",
        ],
        explanation:
          "On `(1, 1)`: `1 OR 1 = 1`, `1 XOR 1 = 0` (inputs are equal, not different), and `1 NAND 1 = NOT(1) = 0`, giving `1, 0, 0`. Thinking `1 XOR 1 = 1` is the most common mistake.",
      },
      {
        id: "logic-gates-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "How many binary input rows are required in a complete truth table for a 3-input CIE 0478 logic circuit `(A, B, C)`?",
        options: [
          "9 rows (because 3² = 9)",
          "4 rows (000, 001, 010, 111)",
          "6 rows (because 3 × 2 = 6)",
          "8 rows (from 000 to 111, since 2³ = 8)",
        ],
        answerIndex: 3,
        hints: [
          "Each of the 3 binary inputs independently takes `2` possible values (`0` or `1`).",
          "Multiply `2 × 2 × 2 = 2³`.",
        ],
        explanation:
          "With `n` binary inputs there are `2ⁿ` combinations, so `n = 3` gives `2³ = 8` rows (`000` through `111`). Multiplying `3 × 2 = 6` instead of taking a power of 2 misses two input states.",
      },
      {
        id: "logic-gates-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "Evaluate the logic expression `X = (A AND B) OR (NOT C)` when `A = 1`, `B = 0`, and `C = 0`.",
        options: [
          "X = 1, because NOT C equals 1 and 0 OR 1 = 1",
          "X = 0, because A AND B equals 0",
          "X = 1, because A AND B equals 1",
          "X = 0, because inputs B = 0 and C = 0",
        ],
        answerIndex: 0,
        hints: [
          "Evaluate the two bracketed parts separately: `P = A AND B` and `Q = NOT C`.",
          "With `A = 1, B = 0`, `P = 0`. With `C = 0`, `Q = NOT 0 = 1`. Now compute `P OR Q`.",
        ],
        explanation:
          "`1 AND 0 = 0` and `NOT 0 = 1`, so `X = 0 OR 1 = 1`. Stopping as soon as `A AND B = 0` forgets that the final gate is `OR`, not `AND`!",
      },
      {
        id: "logic-gates-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "When brackets are omitted from a Boolean expression containing `OR`, `NOT`, and `AND`, in what standard order of precedence are the operators evaluated?",
        options: [
          "OR first, then AND, then NOT",
          "AND first, then OR, then NOT",
          "NOT first, then AND, then OR",
          "Strictly left to right in the order written",
        ],
        answerIndex: 2,
        hints: [
          "Think of Boolean precedence as mirroring arithmetic: unary negation (`−`) before multiplication (`×`) before addition (`+`).",
          "Remember the mnemonic **N**aughty **A**nts **O**rder.",
        ],
        explanation:
          "Boolean precedence evaluates `NOT` (highest) → `AND` → `OR` (lowest), so `A OR B AND NOT C` means `A OR (B AND (NOT C))` rather than evaluating strictly left-to-right.",
      },
      {
        id: "logic-gates-m1-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "universal-xor-gates",
        question:
          "Both inputs of a single 2-input `NAND` gate are tied together to the same signal wire `A`, computing `X = A NAND A`. How does this circuit behave?",
        options: [
          "Output X is always 1 regardless of A",
          "Output X is always 0 regardless of A",
          "Output X equals NOT A (it acts as a NOT gate)",
          "Output X equals input A unchanged (a buffer)",
        ],
        answerIndex: 2,
        hints: [
          "Test `A = 0` in `A NAND A`: what is `0 NAND 0`?",
          "Now test `A = 1` in `A NAND A`: what is `1 NAND 1`? Compare `(0 → ?, 1 → ?)` with a 1-input gate.",
        ],
        explanation:
          "When `A = 0`, `0 NAND 0 = NOT (0 AND 0) = 1`; when `A = 1`, `1 NAND 1 = NOT (1 AND 1) = 0`. Thus `A NAND A = NOT A` — showing how a universal `NAND` gate forms an inverter!",
      },
      {
        id: "logic-gates-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "Across all 8 rows (`000` to `111`) of the 3-input expression `X = (A XOR B) AND (NOT C)`, which exact input rows `(A, B, C)` produce `X = 1`?",
        options: [
          "010, 100, and 110",
          "Only 011 and 101",
          "000, 010, 100, and 110",
          "Only 010 and 100",
        ],
        answerIndex: 3,
        hints: [
          "For an `AND` gate to output `1`, **both** `A XOR B = 1` **and** `NOT C = 1` must hold simultaneously.",
          "`NOT C = 1` forces `C = 0`; `A XOR B = 1` forces `A ≠ B` (`01` or `10`).",
          "Combine `{01, 10}` for the first two inputs with `C = 0`.",
        ],
        explanation:
          "`NOT C = 1` requires `C = 0`, and `A XOR B = 1` requires `A` and `B` to differ (`01` or `10`), giving **only** `010` and `100`. Including `110` confuses `XOR` with inclusive `OR`; picking `011` and `101` forgets to invert `C`.",
      },
      {
        id: "logic-gates-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        question:
          "A cooling fan `X` switches ON (`X = 1`) if:\n- temperature is high (`T = 1`, where `T = 0` = normal) **AND** the safety door is **closed** (`D = 0`, where `D = 1` = door open), **OR**\n- manual test mode is ON (`M = 1`, where `M = 0` = OFF).\n\nWhich CIE 0478 logic expression correctly represents `X`?",
        options: [
          "X = (T AND D) OR M",
          "X = (T AND NOT D) OR M",
          "X = T AND ((NOT D) OR M)",
          "X = (NOT T AND D) XOR M",
        ],
        answerIndex: 1,
        hints: [
          "Check the sensor table carefully for `D`: \"door closed\" is **`D = 0`**, NOT `D = 1`!",
          "Because `D = 0` must evaluate to `1` (`TRUE`) when the door is closed, write `NOT D`.",
          "Group `(T AND NOT D)` in brackets so `M = 1` alone can also turn the fan ON via `OR`.",
        ],
        explanation:
          "High temperature is `T`, closed door (`D = 0`) is `NOT D`, and manual override (`M = 1`) is `M`, giving `[T AND NOT D]` ORed with `M`. Using `[T AND D]` instead falls for the `0/1` sensor-meaning trap and runs the fan only when the safety door is open!",
      },
      {
        id: "logic-gates-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "universal-xor-gates",
        question:
          "Which Boolean expression built **solely** from `AND`, `OR`, and `NOT` has the exact same 4-row truth table (`0, 1, 1, 0`) as `X = A XOR B`?",
        options: [
          "X = NOT (A AND B) OR (A OR B)",
          "X = (A AND NOT B) OR (NOT A AND B)",
          "X = (A OR B) AND (NOT A OR B)",
          "X = (NOT A AND NOT B) OR (A AND B)",
        ],
        answerIndex: 1,
        hints: [
          "`A XOR B = 1` in exactly two cases: (`A = 1` and `B = 0`) **or** (`A = 0` and `B = 1`).",
          "Write a mini `AND` clause for each of those two rows and join them with `OR`.",
          "Test `(1, 1)` and `(0, 0)` to confirm both give `0`.",
        ],
        explanation:
          "`(A AND NOT B)` is `1` only on `(1, 0)`, and `(NOT A AND B)` is `1` only on `(0, 1)`, so their `OR` gives `0, 1, 1, 0` — identical to `A XOR B`! By contrast, combining `(NOT A AND NOT B)` with `(A AND B)` via `OR` gives `1, 0, 0, 1` (`NOT [A XOR B]`).",
      },
      {
        id: "logic-gates-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "basic-gates",
        question:
          "Two physical switches `A` and `B` (`0` = open, `1` = closed) control a ceiling lamp `X` powered by a battery. Arrangement 1 wires the switches end-to-end in **series**, while Arrangement 2 wires them side-by-side in **parallel**. Which pairing correctly maps these circuits to basic logic gates?",
        options: [
          "Series models an OR gate; parallel models an AND gate",
          "Series models a NAND gate; parallel models an XOR gate",
          "Series models an XOR gate; parallel models a NOR gate",
          "Series models an AND gate; parallel models an OR gate",
        ],
        answerIndex: 3,
        hints: [
          "In a series circuit, current must pass through switch `A` and then switch `B` along one unbroken path.",
          "In a parallel circuit, closing either switch — or both switches together — provides a complete path to the lamp.",
        ],
        explanation:
          "In series, current flows only when switch `A = 1` AND switch `B = 1` (`AND` gate); in parallel, current flows whenever `A = 1`, `B = 1`, or both are `1` (`OR` gate). Swapping them confuses series breaks with parallel branches.",
      },
      {
        id: "logic-gates-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "basic-gates",
        question:
          "Which candidate logic statement strictly follows **CIE 0478 Paper 2** notation rules for expressing an output `X`?",
        options: [
          "X = (A AND B) OR (NOT C)",
          "X = A.B + C'",
          "x = a and b or not c",
          "(A AND B) OR (NOT C)",
        ],
        answerIndex: 0,
        hints: [
          "CIE 0478 uses uppercase English logic keywords (`NOT`, `AND`, `OR`) rather than algebraic dot/plus notation or lowercase programming syntax.",
          "Check whether the complete logic statement includes the output assignment `X =` at the front.",
        ],
        explanation:
          "CIE 0478 expects `X =` at the front, uppercase English keywords (`AND`, `OR`, `NOT`), and clear brackets (`X = [A AND B] OR [NOT C]`). Algebraic `A.B + C'` and lowercase unbracketed Python keywords (`and`, `not`) are non-standard on CIE 0478, and omitting `X =` leaves the statement incomplete.",
      },
      {
        id: "logic-gates-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "Across the four binary input pairs `(0, 0)`, `(0, 1)`, `(1, 0)`, and `(1, 1)`, on which exact input pair(s) do `X = A OR B` and `Y = A XOR B` produce **different** outputs?",
        options: [
          "On (0, 0) and (1, 1) only",
          "On (0, 1) and (1, 0) only",
          "On (1, 1) only",
          "On (0, 0) only",
        ],
        answerIndex: 2,
        hints: [
          "Write down both 4-bit columns side by side: `OR` is `0, 1, 1, 1` and `XOR` is `0, 1, 1, 0`.",
          "Compare each row from `00` down to `11` to spot where the bits disagree.",
        ],
        explanation:
          "Inclusive `OR` (`0, 1, 1, 1`) and Exclusive-OR `XOR` (`0, 1, 1, 0`) agree on `(0, 0)`, `(0, 1)`, and `(1, 0)`, differing **only** on `(1, 1)` where `1 OR 1 = 1` whereas `1 XOR 1 = 0`. Picking `(0, 0)` and `(1, 1)` confuses `XOR` with `NOT [A XOR B]`.",
      },
      {
        id: "logic-gates-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "basic-gates",
        question:
          "What is the complete 4-row truth-table output column from `(A, B) = (0, 0)` down to `(1, 1)` for the logic expression `X = A AND (NOT B)`?",
        options: ["0, 1, 0, 0", "0, 0, 1, 0", "1, 0, 1, 1", "0, 0, 0, 1"],
        answerIndex: 1,
        hints: [
          "First write the helper column `NOT B` for `B = 0, 1, 0, 1` → `1, 0, 1, 0`.",
          "Now compute `A AND [NOT B]`: `X = 1` requires `A = 1` AND `NOT B = 1` (`B = 0`), which is which row?",
        ],
        explanation:
          "`X = A AND [NOT B]` equals `1` only when `A = 1` and `B = 0` (the third row `10`), giving `0, 0, 1, 0`. Selecting `0, 1, 0, 0` is the classic inversion-swap mistake of evaluating `[NOT A] AND B` instead of `A AND [NOT B]`.",
      },
      {
        id: "logic-gates-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "universal-xor-gates",
        question:
          "In a hand-drawn CIE 0478 circuit diagram, a student accidentally **omits** the output circle (bubble) from a `NAND` gate and accidentally **adds** an output circle (bubble) to an `XOR` gate. What two gates has the student actually drawn?",
        options: [
          "An OR gate (0111) and a NOR gate (1000)",
          "A NAND gate (1110) and a NOR gate (1000)",
          "An AND gate (0001) and an OR gate (0111)",
          "An AND gate (0001) and an XNOR gate (1001)",
        ],
        answerIndex: 3,
        hints: [
          "A `NAND` symbol is an `AND` D-shape plus an output bubble — what remains when the bubble is erased?",
          "An `XOR` symbol has a double curved input line and **no** output bubble — adding a bubble inverts `XOR`!",
        ],
        explanation:
          "Removing the output bubble from `NAND` leaves a plain `AND` D-shape (`0001`), while adding an output bubble onto `XOR` inverts its output into `XNOR` (`NOT [A XOR B]`, column `1001`, which is not `XOR`!). Thinking the bubble turns `XOR` into `NOR` forgets that `XOR` still has the extra curved input line.",
      },
    ],
  },
  {
    id: "logic-gates-m2",
    title: "Multi-Gate Circuits & 3-Input Tables — MCQ Paper 2",
    questions: [
      {
        id: "logic-gates-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "basic-gates",
        question:
          "Which CIE 0478 logic gate symbol has a **flat vertical left back** curving into a smooth semicircular front (shaped like a capital **D**) with **no** output circle?",
        options: ["NOR gate", "NAND gate", "AND gate", "OR gate"],
        answerIndex: 2,
        hints: [
          "Remember the mnemonic: **anD** ends in a flat-backed **D**.",
          "Check whether there is a small inversion circle at the output: here there is **no** circle.",
        ],
        explanation:
          "The flat-backed D-shape without an output bubble is the `AND` gate. Adding an output bubble turns it into `NAND`, while `OR` and `NOR` have curved concave backs.",
      },
      {
        id: "logic-gates-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "universal-xor-gates",
        question:
          "For `X = A XOR B`, what is the output `X` on `(0, 0)` and on `(0, 1)`?",
        options: [
          "1 for (0, 0), and 0 for (0, 1)",
          "0 for (0, 0), and 1 for (0, 1)",
          "1 for (0, 0), and 1 for (0, 1)",
          "0 for (0, 0), and 0 for (0, 1)",
        ],
        answerIndex: 1,
        hints: [
          "`XOR` is a **difference detector**: `1` when inputs differ, `0` when inputs match.",
          "Compare `0` with `0` (equal) and `0` with `1` (different).",
        ],
        explanation:
          "On `(0, 0)` the inputs match so `0 XOR 0 = 0`; on `(0, 1)` the inputs differ so `0 XOR 1 = 1`. Reversing them (`1` then `0`) describes a `NOR` gate on those two rows.",
      },
      {
        id: "logic-gates-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "logic-circuits-tables",
        question:
          "In a standard 8-row CIE 0478 truth table ordered in ascending binary from `000` (Row 1) to `111` (Row 8), what are `(A, B, C)` on **Row 5**?",
        options: [
          "A = 1, B = 0, C = 0 (100)",
          "A = 1, B = 0, C = 1 (101)",
          "A = 0, B = 1, C = 0 (010)",
          "A = 0, B = 1, C = 1 (011)",
        ],
        answerIndex: 0,
        hints: [
          "Row 1 represents binary `0` (`000`), Row 2 represents binary `1` (`001`), and so on.",
          "Row 5 therefore represents denary `5 − 1 = 4` in 3-bit binary (`4 = 100₂`).",
        ],
        explanation:
          "Counting `000` (Row 1), `001` (Row 2), `010` (Row 3), `011` (Row 4), **Row 5 is `100`** (`A = 1, B = 0, C = 0`). Converting `5` directly to `101` forgets that Row 1 starts at `000`!",
      },
      {
        id: "logic-gates-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "logic-expressions-problems",
        question:
          "Using standard Boolean operator precedence (`NOT` → `AND` → `OR`), what is the value of `X = 1 OR 0 AND 0`?",
        options: [
          "1, because 0 AND 0 = 0 is evaluated first, leaving 1 OR 0 = 1",
          "1, because AND is evaluated after OR",
          "0, because 1 OR 0 = 1 is evaluated first, leaving 1 AND 0 = 0",
          "0, because two of the three inputs are 0",
        ],
        answerIndex: 0,
        hints: [
          "Which binds tighter: `AND` or `OR`?",
          "Put invisible brackets around `0 AND 0` first: `1 OR (0 AND 0)`.",
        ],
        explanation:
          "`AND` has higher precedence than `OR`, so `1 OR (0 AND 0) = 1 OR 0 = 1`. Evaluating left-to-right as `(1 OR 0) AND 0 = 0` violates Boolean precedence (which is why CIE expects explicit brackets!).",
      },
      {
        id: "logic-gates-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "In a 3-input logic circuit, internal wire `P = A NAND B`, internal wire `Q = B OR C`, and final output `X = P AND Q`. What are `(P, Q, X)` when `A = 1, B = 1, C = 0`?",
        options: [
          "P = 1, Q = 0, X = 0",
          "P = 0, Q = 0, X = 0",
          "P = 0, Q = 1, X = 0",
          "P = 1, Q = 1, X = 1",
        ],
        answerIndex: 2,
        hints: [
          "Evaluate `P = 1 NAND 1` first: remember `1 AND 1 = 1`, then invert!",
          "Next evaluate `Q = 1 OR 0`, and finally `X = P AND Q`.",
        ],
        explanation:
          "`P = 1 NAND 1 = 0`, `Q = 1 OR 0 = 1`, and `X = 0 AND 1 = 0`. Forgetting the inversion bubble on `NAND` gives the distractor `P = 1, Q = 1, X = 1`.",
      },
      {
        id: "logic-gates-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "For the circuit `X = (A NOR B) OR (B AND C)`, what is the output `X` when `(A, B, C) = (0, 0, 1)`?",
        options: [
          "X = 0, because inputs A = 0 and B = 0",
          "X = 1, because B AND C evaluates to 1 when C = 1",
          "X = 0, because B AND C equals 0",
          "X = 1, because A NOR B evaluates to 1 when A = 0 and B = 0",
        ],
        answerIndex: 3,
        hints: [
          "Check `0 NOR 0`: what is `NOT (0 OR 0)`?",
          "Once one input to the final `OR` gate is `1`, what must `X` be?",
        ],
        explanation:
          "When `A = 0, B = 0`, `0 NOR 0 = NOT(0) = 1`, while `0 AND 1 = 0`. Feeding `1` and `0` into the final `OR` gate yields `1 OR 0 = 1`. Confusing `0 NOR 0` with `0 OR 0` wrongly gives `X = 0`.",
      },
      {
        id: "logic-gates-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "Across all 4 rows `(00, 01, 10, 11)`, the expression `X = (NOT A) AND (NOT B)` gives the output column `1, 0, 0, 0`. Which **single** 2-input CIE logic gate is completely equivalent to `(NOT A) AND (NOT B)`?",
        options: [
          "XOR gate (A XOR B)",
          "NOR gate (A NOR B)",
          "NAND gate (A NAND B)",
          "OR gate (A OR B)",
        ],
        answerIndex: 1,
        hints: [
          "Combining `NOT A` with `NOT B` via `AND` means \"**neither** `A` **nor** `B` is `1`\".",
          "Which single gate has the 4-row signature `1, 0, 0, 0`?",
        ],
        explanation:
          "By De Morgan's Law, `(NOT A)` ANDed with `(NOT B)` equals `NOT [A OR B]`, which is `A NOR B` (column `1, 0, 0, 0`). Many students guess `NAND` because they see the word `AND`, but `A NAND B` has column `1, 1, 1, 0`!",
      },
      {
        id: "logic-gates-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "Which **single** 2-input CIE logic gate is completely equivalent to `X = (NOT A) OR (NOT B)` across all 4 input pairs `(00, 01, 10, 11)`?",
        options: [
          "XOR gate (A XOR B)",
          "NOR gate (A NOR B)",
          "NAND gate (A NAND B)",
          "AND gate (A AND B)",
        ],
        answerIndex: 2,
        hints: [
          "Check when `NOT A` ORed with `NOT B` equals `0`: both `NOT A` and `NOT B` must be `0`, meaning `A = 1` and `B = 1`!",
          "Which gate outputs `0` **only** on `(1, 1)` (`1, 1, 1, 0`)?",
        ],
        explanation:
          "`(NOT A)` ORed with `(NOT B)` equals `0` only when `A = 1` and `B = 1`, giving `1, 1, 1, 0` — which is `A NAND B`. Guessing `NOR` because of the word `OR` is the classic De Morgan trap!",
      },
      {
        id: "logic-gates-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "In the 3-input circuit `X = (A AND B) NOR C`, you are told that the final output is **`X = 1`**. What can you deduce with certainty about input `C`?",
        options: [
          "Input C can be either 0 or 1 depending on whether A and B both equal 1",
          "Input C must be 1, because a NOR gate outputs 1 whenever an input is 1",
          "Inputs A, B, and C must all equal 1 simultaneously to drive the output high",
          "Input C must be 0, because a NOR gate outputs 1 only when both of its inputs are 0",
        ],
        answerIndex: 3,
        hints: [
          "Work backwards from the final `NOR` gate: which input pair makes `P NOR C = 1`?",
          "A `NOR` gate outputs `1` **only** on `(0, 0)`!",
        ],
        explanation:
          "Because `P NOR C = 1` requires **both** `P = 0` and `C = 0`, input `C` must definitely be `0` (and `A AND B` must also be `0`, so `A` and `B` cannot both be `1`).",
      },
      {
        id: "logic-gates-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "For how many of the 8 rows (`000` to `111`) in the truth table of `X = (A OR B) NAND C` does the output equal **`X = 1`**?",
        options: ["3 rows", "4 rows", "5 rows", "6 rows"],
        answerIndex: 2,
        hints: [
          "Shortcut: count how many rows make `X = 0` first! A `NAND` gate outputs `0` **only** when `(A OR B)` equals `1` **AND** `C = 1`.",
          "List the 4 rows with `C = 1` (`001, 011, 101, 111`) and check on how many of them `A OR B = 1`.",
        ],
        explanation:
          "`X = 0` requires `C = 1` and `(A OR B)` equal to `1`, which holds on `011`, `101`, and `111` (`3` rows; on `001`, `A OR B = 0` so `0 NAND 1 = 1`). Subtracting from `8` total rows leaves **`8 − 3 = 5` rows** where `X = 1` (`000, 001, 010, 100, 110`).",
      },
      {
        id: "logic-gates-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "In a circuit diagram:\n1. Input `A` feeds a `NOT` gate producing wire `P`.\n2. Wire `P` and input `B` feed an `XOR` gate producing wire `Q`.\n3. Wire `Q` and input `C` feed a `NOR` gate producing output `X`.\n\nWhich CIE logic expression describes this circuit?",
        options: [
          "X = ((NOT A) XOR B) NOR C",
          "X = (NOT A) XOR (B NOR C)",
          "X = ((NOT A) OR B) NAND C",
          "X = NOT (A XOR B) NOR C",
        ],
        answerIndex: 0,
        hints: [
          "Substitute one wire at a time: `P = NOT A`, then `Q = P XOR B`, then `X = Q NOR C`.",
          "Keep brackets around `(NOT A)` and around the `XOR` stage so the gate order cannot shift.",
        ],
        explanation:
          "Only `A` passes through the `NOT` gate (`P = NOT A`), then `Q` is `P XOR B`, and finally `X` is `Q NOR C` — written `X = ((NOT A)` XORed with `B)` NOR `C`. Placing `NOT` outside `(A XOR B)` wrongly moves the `NOT` gate *after* the `XOR` gate.",
      },
      {
        id: "logic-gates-m2-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "What is the complete 8-bit output column from `000` (first bit) to `111` (eighth bit) for `X = (A NAND B) AND (B OR C)`?",
        options: ["01100100", "01110100", "01110111", "11101100"],
        answerIndex: 1,
        hints: [
          "Let `P = A NAND B`: `P = 0` **only** when `A = 1` and `B = 1` (rows `110` and `111`), so `P = 11111100`.",
          "Let `Q = B OR C`: `Q = 0` **only** when `B = 0` and `C = 0` (rows `000` and `100`), so `Q = 01110111`.",
          "Bitwise `AND` `11111100` with `01110111`.",
        ],
        explanation:
          "`P = A NAND B` is `1,1,1,1,1,1,0,0` and `Q = B OR C` is `0,1,1,1,0,1,1,1`. Taking `P AND Q` row-by-row gives `0,1,1,1,0,1,0,0` (`01110100`). Picking `01110111` forgets that `A NAND B = 0` zeroes out rows `110` and `111`.",
      },
      {
        id: "logic-gates-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "Inside a CPU's Arithmetic Logic Unit (ALU), the Sum bit of a 3-input Full Adder is computed by `X = (A XOR B) XOR C`. Which rule accurately describes when `X = 1` across `(A, B, C)`?",
        options: [
          "Whenever at least one of A, B, C equals 1",
          "Whenever exactly one of A, B, C equals 1 (so 111 gives 0)",
          "Whenever an even number of the inputs A, B, C equal 1",
          "Whenever an odd number (either one or all three) of the inputs A, B, C equal 1",
        ],
        answerIndex: 3,
        hints: [
          "Check row `(0, 0, 1)`: `(0 XOR 0) XOR 1 = 0 XOR 1 = 1`.",
          "Check row `(0, 1, 1)`: `(0 XOR 1) XOR 1 = 1 XOR 1 = 0`.",
          "Crucially, check row `(1, 1, 1)`: `(1 XOR 1) XOR 1 = 0 XOR 1 = ?`",
        ],
        explanation:
          "On `(1, 1, 1)`, `1 XOR 1 = 0` and then `0 XOR 1 = 1`! Thus `(A XOR B)` XORed with `C` equals `1` on `001, 010, 100, 111` — whenever an **odd** number (`1` or `3`) of inputs are `1`. Thinking `(1, 1, 1)` gives `0` is a classic 3-input `XOR` trap!",
      },
      {
        id: "logic-gates-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        question:
          "When asked on CIE 0478 Paper 2 to draw a logic circuit for `X = A OR B OR C`, why should you draw **two 2-input `OR` gates** (`(A OR B)` feeding a second `OR` gate with `C`) rather than one `OR` gate with three input wires?",
        options: [
          "Cascading two OR gates inverts the output on row 111",
          "CIE 0478 logic-circuit mark schemes restrict circuits to standard 1-input NOT and 2-input gates",
          "A 3-input OR gate has a different truth table from (A OR B) OR C",
          "Three-input OR gates are mathematically impossible to construct in silicon",
        ],
        answerIndex: 1,
        hints: [
          "Compare `(A OR B)` ORed with `C` mathematically: `OR` is associative, so the truth table is identical.",
          "Why then does Cambridge specify standard gate symbols with 1 (`NOT`) or 2 inputs in Syllabus Section 10?",
        ],
        explanation:
          "Although `(A OR B)` ORed with `C` has the same truth table, **CIE 0478 Syllabus 10** explicitly defines all non-`NOT` gates as **2-input** gates and marks each 2-input gate stage separately on circuit diagrams.",
      },
      {
        id: "logic-gates-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "universal-xor-gates",
        question:
          "A universal-gate circuit computes `X = (A NOR B) NOR (A NOR B)`. Which single standard 2-input gate has the exact same 4-row truth table as `X`?",
        options: [
          "OR gate (A OR B)",
          "NAND gate (A NAND B)",
          "XOR gate (A XOR B)",
          "AND gate (A AND B)",
        ],
        answerIndex: 0,
        hints: [
          "Let `P = A NOR B = NOT (A OR B)`.",
          "Notice the second `NOR` gate has both inputs tied to `P`: what is `P NOR P`?",
          "`P NOR P = NOT (P OR P) = NOT P` — substitute `P = NOT (A OR B)`!",
        ],
        explanation:
          "Letting `P = A NOR B = NOT (A OR B)`, the second gate computes `P NOR P = NOT P = NOT (NOT (A OR B)) = A OR B`! Tying a `NOR` gate's inputs together creates an inverter that cancels the first `NOR` bubble.",
      },
      {
        id: "logic-gates-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "In a standard 8-row CIE 0478 truth table for inputs `(A, B, C)` ordered in ascending binary from `000` down to `111`, how often do the bits alternate between `0` and `1` in columns `A`, `B`, and `C` respectively?",
        options: [
          "A every 1 row, B every 2 rows, C every 4 rows",
          "A every 4 rows, B every 2 rows, C every 1 row",
          "A every 2 rows, B every 4 rows, C every 1 row",
          "A every 4 rows, B every 1 row, C every 2 rows",
        ],
        answerIndex: 1,
        hints: [
          "Write down the first four 3-bit binary numbers (`000, 001, 010, 011`) and watch which column flips every single row.",
          "The leftmost column `A` carries the place value `4` (`2²`), so it stays `0` for the first 4 rows and `1` for the last 4 rows.",
        ],
        explanation:
          "Counting from `000` to `111`, column `A` alternates every **4** rows (`00001111`), column `B` every **2** rows (`00110011`), and rightmost column `C` every **1** row (`01010101`). Reversing the order (`1, 2, 4`) treats `A` as the least significant bit instead of `C`.",
      },
      {
        id: "logic-gates-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "In a 3-input CIE logic circuit, input wire `B` splits at a junction dot (solder dot) so one branch feeds an `XOR` gate (`P = A XOR B`) and the other branch feeds a `NAND` gate (`Q = B NAND C`). What is guaranteed about those two branches on any single truth-table row?",
        options: [
          "One branch carries B while the other automatically carries NOT B",
          "The two branches alternate between 0 and 1 independently",
          "Only the upper branch receives a signal unless B equals 1",
          "Both branches carry the exact same binary value of B simultaneously",
        ],
        answerIndex: 3,
        hints: [
          "A solder junction dot is simply an electrical wire split — not a logic gate.",
          "Does splitting a copper wire invert a bit, or does it deliver the same voltage to both destinations?",
        ],
        explanation:
          "A junction dot splits a single signal wire electrically, so every branch connected to `B` carries the **exact same bit** on any given row. Assuming one branch is automatically inverted confuses a wire junction with an inline `NOT` gate.",
      },
      {
        id: "logic-gates-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "In the 3-input logic circuit `X = (A OR B) NAND C`, suppose you are given that `A = 0` and the final output is **`X = 0`**. Which exact values of `B` and `C` must be present?",
        options: [
          "B = 1 and C = 1",
          "B = 0 and C = 0",
          "B = 1 and C = 0",
          "B = 0 and C = 1",
        ],
        answerIndex: 0,
        hints: [
          "Work backwards from the final `NAND` gate: a `NAND` gate outputs `0` **only** when **both** of its inputs equal `1`!",
          "That forces `[A OR B] = 1` and `C = 1`. Now substitute `A = 0` into `0 OR B = 1`.",
        ],
        explanation:
          "Because `P NAND C = 0` requires both `P = 1` and `C = 1`, we immediately know `C = 1` and `A OR B = 1`. Since `A = 0`, `0 OR B = 1` forces `B = 1`, giving `B = 1, C = 1`. Guessing `B = 0, C = 0` confuses `NAND = 0` with `NOR = 1`.",
      },
      {
        id: "logic-gates-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "What is the complete 8-bit output column from `000` (first bit) to `111` (eighth bit) for the logic circuit `X = (A NOR B) XOR C`?",
        options: ["10000101", "01010101", "11000011", "10010101"],
        answerIndex: 3,
        hints: [
          "Let `P = A NOR B`: `P = 1` **only** when `A = 0` and `B = 0` (rows `000` and `001`), giving `P = 1, 1, 0, 0, 0, 0, 0, 0`.",
          "Column `C` is `0, 1, 0, 1, 0, 1, 0, 1`.",
          "Compute `P XOR C` row by row: remember `1 XOR 0 = 1` and `1 XOR 1 = 0` on the top two rows, while `0 XOR C = C` on the remaining six rows!",
        ],
        explanation:
          "`P = A NOR B` equals `1, 1, 0, 0, 0, 0, 0, 0`, and `C` equals `0, 1, 0, 1, 0, 1, 0, 1`. Combining with `XOR` gives `1⊕0=1`, `1⊕1=0`, `0⊕0=0`, `0⊕1=1`, `0⊕0=0`, `0⊕1=1`, `0⊕0=0`, `0⊕1=1` → **`10010101`**. Choosing `01010101` forgets that `0 NOR 0 = 1` flips the top two rows of `C`.",
      },
      {
        id: "logic-gates-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "Under standard CIE 0478 Paper 2 truth-table marking (4 marks for 8/8, 3 marks for 6–7/8, 2 marks for 4–5/8, 1 mark for 2–3/8), how many marks does a candidate earn if 6 out of 8 rows of `X` are right, and why does labelling intermediate columns `P, Q` protect full marks?",
        options: [
          "2 marks; intermediate columns replace the need to write the final X column",
          "4 marks; CIE ignores up to two arithmetic slips on 8-row truth tables",
          "3 marks; filling one simple gate column vertically avoids mental slips that drop 4/4 to 3/4",
          "1 mark; any error anywhere in an 8-row truth table caps the question at 1 mark",
        ],
        answerIndex: 2,
        hints: [
          "Check the CIE 0478 banded mark table for 6–7 correct rows out of 8.",
          "Think about why evaluating one gate vertically down `P` and `Q` in the Working Space is safer than holding four gates in memory per row.",
        ],
        explanation:
          "Getting 6–7 out of 8 rows right scores **3 marks** out of 4 (even a single slip drops 4/4 to 3/4). Writing intermediate columns `P, Q` in the Working Space and sweeping one simple gate vertically prevents avoidable mental errors. CIE does not ignore errors to give 4/4, nor does one error cap the score at 1 mark.",
      },
    ],
  },
  {
    id: "logic-gates-m3",
    title: "Control Systems, Equivalence & Debugging — MCQ Paper 3",
    questions: [
      {
        id: "logic-gates-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "basic-gates",
        question:
          "Signal `A = 0` passes through one `NOT` gate and immediately through a second `NOT` gate in series (`X = NOT (NOT A)`). What is `X`?",
        options: [
          "1, because two NOT gates act like an OR gate",
          "0, because inverting 0 gives 1 and inverting 1 restores 0",
          "Undefined, because two NOT gates cannot be connected in series",
          "1, because any circuit with NOT gates outputs 1 for input 0",
        ],
        answerIndex: 1,
        hints: [
          "Trace one gate at a time: after the first `NOT` gate, `0` becomes `1`.",
          "What does the second `NOT` gate do to `1`?",
        ],
        explanation:
          "Double negation cancels out (`NOT [NOT A] = A`): `0 → 1 → 0`, restoring the original `0`.",
      },
      {
        id: "logic-gates-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "universal-xor-gates",
        question:
          "Which 2-input logic gate outputs `1` for `(0, 0)`, `(0, 1)`, and `(1, 0)`, and outputs `0` **only** for `(1, 1)`?",
        options: ["NAND gate", "XOR gate", "NOR gate", "OR gate"],
        answerIndex: 0,
        hints: [
          "Write the 4-bit output column: `1, 1, 1, 0`.",
          "Notice this is the exact bit-flip of `0, 0, 0, 1` (`AND`).",
        ],
        explanation:
          "`NAND` (`NOT (A AND B)`) outputs `1, 1, 1, 0`. `OR` outputs `0, 1, 1, 1`, `NOR` outputs `1, 0, 0, 0`, and `XOR` outputs `0, 1, 1, 0`.",
      },
      {
        id: "logic-gates-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "logic-expressions-problems",
        question:
          "In a reservoir control system, water-level sensor `L` outputs `L = 1` when water depth is `≥ 2 m` and `L = 0` when water depth is `< 2 m`. How must the condition **\"water depth is below 2 m\"** be written inside a CIE logic expression?",
        options: ["NOT L", "L AND 0", "L OR 1", "L"],
        answerIndex: 0,
        hints: [
          "When water depth is below `2 m`, the sensor produces `L = 0`.",
          "What operator turns `0` into `1` (`TRUE`) when that condition holds?",
        ],
        explanation:
          "Because `< 2 m` corresponds to `L = 0`, we must write `NOT L` so the sub-expression evaluates to `1` (`TRUE`) whenever `L = 0`. Writing bare `L` triggers when water is `≥ 2 m` instead!",
      },
      {
        id: "logic-gates-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "A neonatal incubator warning buzzer `X` sounds (`X = 1`) if:\n- temperature is **out of range** (`T = 0`, where `T = 1` means within range), **OR**\n- humidity is **too low** (`H = 0`, where `H = 1` means normal) **AND** the unit is running on **battery backup** (`B = 1`, where `B = 0` means mains power).\n\nWhich CIE logic expression represents `X`?",
        options: [
          "X = (NOT T) AND ((NOT H) OR B)",
          "X = T OR (H AND B)",
          "X = (NOT T) OR ((NOT H) AND B)",
          "X = ((NOT T) OR (NOT H)) AND B",
        ],
        answerIndex: 2,
        hints: [
          "Check each sensor's `0/1` polarity: out-of-range temperature is `T = 0` (`NOT T`), low humidity is `H = 0` (`NOT H`), battery backup is `B = 1` (`B`).",
          "Notice that out-of-range temperature **alone** must trigger `X = 1` even on mains power (`B = 0`), so `(NOT T)` sits outside the `AND B` bracket!",
        ],
        explanation:
          "`T = 0` gives `NOT T`, while `H = 0` with `B = 1` gives `((NOT H) AND B)`, joined by `OR`: `X = (NOT T) OR ((NOT H) AND B)`. Grouping `((NOT T) OR (NOT H)) AND B` would silence temperature alarms whenever `B = 0`!",
      },
      {
        id: "logic-gates-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "A lift motor `X` is controlled by `X = D AND ((NOT W) OR S)`, where `D` = doors closed, `W` = overweight sensor, and `S` = service key. What is `X` when `D = 1`, `W = 1`, and `S = 0`?",
        options: [
          "X = 1, because D = 1 and W = 1",
          "X = 1, because D AND NOT W evaluates to 1",
          "X = 0, because D = 1 is inverted before the AND gate",
          "X = 0, because NOT W = 0 and S = 0, making ((NOT W) OR S) = 0",
        ],
        answerIndex: 3,
        hints: [
          "Substitute `W = 1` into `NOT W` to get `0`.",
          "Now compute `(0 OR 0)` inside the bracket, and `AND` the result with `D = 1`.",
        ],
        explanation:
          "With `W = 1` and `S = 0`, `(NOT W) OR S = 0 OR 0 = 0`, and `1 AND 0 = 0` (the overweight lift safely refuses to move!).",
      },
      {
        id: "logic-gates-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "What is the 4-row truth-table output column (ordered `00, 01, 10, 11`) for `X = NOT (A XOR B)`?",
        options: ["1, 1, 1, 0", "1, 0, 0, 0", "1, 0, 0, 1", "0, 1, 1, 0"],
        answerIndex: 2,
        hints: [
          "First write down `A XOR B` for `00, 01, 10, 11`: `0, 1, 1, 0`.",
          "Now apply `NOT` to invert all four bits.",
        ],
        explanation:
          "Inverting `A XOR B` (`0, 1, 1, 0`) produces `1, 0, 0, 1` — an **equality detector** (`X = 1` whenever `A = B`)! Leaving `0, 1, 1, 0` uninverted forgets the outer `NOT`.",
      },
      {
        id: "logic-gates-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "In a circuit diagram, inputs `A` and `B` feed an `AND` gate; inputs `B` and `C` (via a shared branch from `B`) feed a `NOR` gate; and the outputs of those two gates feed an `XOR` gate to produce `X`. Which CIE logic expression matches this circuit?",
        options: [
          "X = (A NAND B) XOR (B OR C)",
          "X = A AND (B XOR (B NOR C))",
          "X = (A AND B) XOR (B NOR C)",
          "X = (A AND B) OR (B NOR C)",
        ],
        answerIndex: 2,
        hints: [
          "Top gate output: `P = (A AND B)`. Bottom gate output: `Q = (B NOR C)`.",
          "Join `P` and `Q` with the final gate (`XOR`).",
        ],
        explanation:
          "The two first-stage gates produce `(A AND B)` and `(B NOR C)`, which enter the final `XOR` gate to give `X = P XOR Q` where `P = (A AND B)` and `Q = (B NOR C)`.",
      },
      {
        id: "logic-gates-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "Evaluate `X = (A AND B) XOR (B NOR C)` for the input combination `A = 1`, `B = 0`, `C = 0`.",
        options: [
          "X = 1, because A AND B = 0 and B NOR C = 1, so 0 XOR 1 = 1",
          "X = 0, because both gates output 1, so 1 XOR 1 = 0",
          "X = 1, because A AND B = 1 and B NOR C = 0, so 1 XOR 0 = 1",
          "X = 0, because both gates output 0",
        ],
        answerIndex: 0,
        hints: [
          "Compute `P = 1 AND 0`.",
          "Compute `Q = 0 NOR 0 = NOT (0 OR 0)`, then evaluate `P XOR Q`.",
        ],
        explanation:
          "For `(1, 0, 0)`, `A AND B = 1 AND 0 = 0`, while `B NOR C = 0 NOR 0 = 1`. Since `0` and `1` differ, `0 XOR 1 = 1`.",
      },
      {
        id: "logic-gates-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "A data bit `D` and a constant `1` are fed into an `XOR` gate (`X = D XOR 1`). How is output `X` related to `D`?",
        options: [
          "X equals D unchanged",
          "X equals NOT D (0 becomes 1, and 1 becomes 0)",
          "X is always 1 regardless of D",
          "X is always 0 regardless of D",
        ],
        answerIndex: 1,
        hints: [
          "Test both values of `D`: when `D = 0`, what is `0 XOR 1`?",
          "When `D = 1`, what is `1 XOR 1`?",
        ],
        explanation:
          "When `D = 0`, `0 XOR 1 = 1`; when `D = 1`, `1 XOR 1 = 0`. Hence `D XOR 1 = NOT D`! (Conversely, `D XOR 0 = D`, making `XOR` a controllable inverter in hardware and cryptography.)",
      },
      {
        id: "logic-gates-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "basic-gates",
        question:
          "A data wire `D` and a constant `0` wire are fed into an `AND` gate (`P = D AND 0`) and an `OR` gate (`Q = D OR 0`). What are `P` and `Q` for any binary value of `D`?",
        options: [
          "P = 0 always, and Q = D",
          "P = NOT D, and Q = D",
          "P = 0 always, and Q = 1 always",
          "P = D, and Q = 0 always",
        ],
        answerIndex: 0,
        hints: [
          "Test `D = 0` and `D = 1` in `D AND 0`: can an `AND` gate ever output `1` if one input is `0`?",
          "Now test `D = 0` (`0 OR 0 = 0`) and `D = 1` (`1 OR 0 = 1`) in `D OR 0`.",
        ],
        explanation:
          "`D AND 0` masks/clears the bit to `0` regardless of `D`, whereas `D OR 0` passes `D` through unchanged (`0 OR 0 = 0`, `1 OR 0 = 1`).",
      },
      {
        id: "logic-gates-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        question:
          "A bank vault lock `X` opens (`X = 1`) **if and only if**:\n- manager keycard `A` is valid (`A = 1`) **AND** biometric scan `B` is valid (`B = 1`), **AND**\n- the silent panic button `P` is **not** pressed (`P = 0`, where `P = 1` means pressed).\n\nIn the 8-row truth table for `(A, B, P)`, how many rows have `X = 1`?",
        options: [
          "2 rows",
          "4 rows",
          "3 rows",
          "1 row",
        ],
        answerIndex: 3,
        hints: [
          "Write the expression: combine `(A AND B)` with `(NOT P)` using `AND`.",
          "For chained `AND` gates to output `1`, **every single term** must equal `1` at the same time!",
          "Which values of `A`, `B`, and `P` make `A = 1`, `B = 1`, and `NOT P = 1`?",
        ],
        explanation:
          "Combining `(A AND B)` with `(NOT P)` via `AND` equals `1` only when `A = 1`, `B = 1`, and `NOT P = 1` (`P = 0`) simultaneously — which uniquely specifies the single row `(1, 1, 0)` (`1` row out of `8`).",
      },
      {
        id: "logic-gates-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "What is the 8-bit output column from `000` (first bit) to `111` (eighth bit) for `X = (A OR (NOT B)) NAND C`?",
        options: ["11101010", "10101010", "10111010", "01000101"],
        answerIndex: 2,
        hints: [
          "First find `P = A OR (NOT B)`: `P = 0` **only** when `A = 0` and `B = 1` (rows `010` and `011`), so `P = 1, 1, 0, 0, 1, 1, 1, 1`.",
          "Next apply `X = P NAND C`: `X = 0` **only** where `P = 1` **AND** `C = 1`!",
          "Check the four odd rows (`001, 011, 101, 111`): `P = 1` on `001, 101, 111`, while `P = 0` on `011`.",
        ],
        explanation:
          "Every even row (`C = 0`) gives `P NAND 0 = 1`. Among the odd rows (`C = 1`), `011` has `P = 0` so `0 NAND 1 = 1`, while `001, 101, 111` have `P = 1` so `1 NAND 1 = 0`. Combining rows `000..111` gives `10111010`!",
      },
      {
        id: "logic-gates-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "A 3-input truth table for `(A, B, C)` has output `X = 1` on **only two** rows: `(0, 0, 1)` and `(1, 1, 1)`, and `X = 0` on all other 6 rows. Which compact CIE logic expression matches this truth table?",
        options: [
          "X = (A NOR B) AND C",
          "X = (NOT (A XOR B)) AND C",
          "X = (A XOR B) AND C",
          "X = (A AND B) OR C",
        ],
        answerIndex: 1,
        hints: [
          "Compare `(0, 0, 1)` and `(1, 1, 1)`: in both rows `C = 1`, and what do `A` and `B` have in common?",
          "`A` and `B` are **equal** (`0 = 0` or `1 = 1`), which is `NOT [A XOR B]`!",
          "Check `C = 0` rows (`X = 0`) and `(0, 1, 1)` / `(1, 0, 1)` (`X = 0`) to confirm.",
        ],
        explanation:
          "`NOT [A XOR B]` equals `1` precisely when `A = B` (`00` or `11`), and `AND C` restricts `X = 1` to `C = 1`, leaving **only** `001` and `111`. Using `(A NOR B)` with `AND C` would miss `111`, while `(A XOR B)` with `AND C` would select `011` and `101`.",
      },
      {
        id: "logic-gates-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        question:
          "An engineer reviews the circuit `X = (A AND B) OR (A AND (NOT B))` across all 4 input pairs `(00, 01, 10, 11)`. What is `X` equivalent to?",
        options: [
          "X = B alone",
          "X = A alone",
          "Output X is always 1",
          "X = A XOR B",
        ],
        answerIndex: 1,
        hints: [
          "Test `A = 0` (rows `00` and `01`): `[0 AND B] OR [0 AND NOT B] = 0 OR 0 = 0`.",
          "Test `A = 1` (rows `10` and `11`): `[1 AND B] OR [1 AND NOT B]` reduces to `B` ORed with `NOT B`.",
          "Since one of `B` and `NOT B` is always `1`, `B` ORed with `NOT B` equals `1`!",
        ],
        explanation:
          "Factoring out `A` gives `A AND [B OR NOT B] = A AND 1 = A` (`0, 0, 1, 1`). Regardless of `B`, output `X` always equals input `A`, eliminating three gates!",
      },
      {
        id: "logic-gates-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "universal-xor-gates",
        question:
          "Using **only** 2-input `NAND` gates, which expression correctly builds an inclusive **`OR` gate** (`X = A OR B`, column `0, 1, 1, 1`)?",
        options: [
          "X = (A NAND B) NAND A",
          "X = A NAND (B NAND B)",
          "X = (A NAND B) NAND (A NAND B)",
          "X = (A NAND A) NAND (B NAND B)",
        ],
        answerIndex: 3,
        hints: [
          "Recall `A NAND A = NOT A` and `B NAND B = NOT B`.",
          "Recall from De Morgan's Law that `[NOT A] NAND [NOT B] = NOT ([NOT A] AND [NOT B]) = A OR B`!",
          "Test `(0, 0)` → `1 NAND 1 = 0`, and `(0, 1)` → `1 NAND 0 = 1`.",
        ],
        explanation:
          "Letting `P = A NAND A = NOT A` and `Q = B NAND B = NOT B`, `P NAND Q` computes `NOT ([NOT A] AND [NOT B]) = A OR B` (`0, 1, 1, 1`). By contrast, `(A NAND B)` NANDed with `(A NAND B)` builds `A AND B` (`0, 0, 0, 1`).",
      },
      {
        id: "logic-gates-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "basic-gates",
        question:
          "A binary signal `A` and its inverted copy `NOT A` are fed together into an `AND` gate (`P = A AND (NOT A)`) and into an `OR` gate (`Q = A OR (NOT A)`). What are `P` and `Q` for both `A = 0` and `A = 1`?",
        options: [
          "P = A, and Q = 1 always",
          "P = 1 always, and Q = 0 always",
          "P = 0 always, and Q = 1 always",
          "P = 0 always, and Q = A",
        ],
        answerIndex: 2,
        hints: [
          "Whatever value `A` has (`0` or `1`), `A` and `NOT A` are always **opposite** bits (one is `0` and the other is `1`).",
          "What does an `AND` gate output when one input is `0` and the other is `1`? What does an `OR` gate output?",
        ],
        explanation:
          "Because one of `A` and `NOT A` is always `0` and the other is always `1`, `A AND [NOT A]` is **always `0`** (`0 AND 1 = 0`, `1 AND 0 = 0`), while `A OR [NOT A]` is **always `1`** (`0 OR 1 = 1`, `1 OR 0 = 1`). Claiming `P = A` or `Q = A` confuses `A` combined with `NOT A` with `A` combined with itself (`A AND A = A`, `A OR A = A`).",
      },
      {
        id: "logic-gates-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "In a symmetric stream cipher, a plaintext bit `A` is encrypted with a key bit `K` to produce ciphertext `C = A XOR K`, and then decrypted using `X = C XOR K = (A XOR K) XOR K`. Across all four combinations of `(A, K)`, what does `X` always equal?",
        options: [
          "X = NOT A (the inverted plaintext bit)",
          "X = K (the key bit)",
          "X = 0 always",
          "X = A (the original plaintext bit restored losslessly)",
        ],
        answerIndex: 3,
        hints: [
          "Test `K = 0`: `A XOR 0 = A`, then `A XOR 0 = A`.",
          "Test `K = 1`: `A XOR 1 = NOT A`, then `[NOT A] XOR 1 = NOT [NOT A]`!",
        ],
        explanation:
          "When `K = 0`, `A` passes unchanged twice; when `K = 1`, `A` is inverted twice (`NOT [NOT A] = A`). Thus `[A XOR K] XOR K = A` for all `(A, K)`, allowing lossless decryption! Assuming `X = 0 always` wrongly computes `K XOR K = 0` while dropping `A`.",
      },
      {
        id: "logic-gates-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "A railway level-crossing warning bell `X` must sound (`X = 1`) whenever a train approaches from the north (`N = 1`, `0` = clear) **or** from the south (`S = 1`, `0` = clear). Why would wiring `X = N XOR S` instead of `X = N OR S` create a catastrophic safety failure?",
        options: [
          "When neither track has a train (0, 0), XOR would ring the bell continuously",
          "When two trains approach simultaneously (1, 1), 1 XOR 1 = 0 silences the bell",
          "When only one train approaches (0, 1), XOR outputs 0 instead of 1",
          "XOR cannot accept two binary inputs on a CIE 0478 control circuit",
        ],
        answerIndex: 1,
        hints: [
          "Compare `N OR S` and `N XOR S` on the critical scenario where trains approach from **both** directions simultaneously (`N = 1, S = 1`).",
          "What does `1 XOR 1` evaluate to?",
        ],
        explanation:
          "On `(1, 1)` — the most dangerous moment, when two trains approach at once — `1 XOR 1 = 0` turns the warning bell **OFF**, whereas inclusive `1 OR 1 = 1` keeps it ringing! Thinking `(0, 0)` rings the bell confuses `XOR` (`0110`) with `NOR` (`1000`).",
      },
      {
        id: "logic-gates-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "universal-xor-gates",
        question:
          "Using **only** 2-input `NOR` gates, which Boolean expression correctly constructs an **`AND` gate** (`X = A AND B`, 4-row column `0, 0, 0, 1`)?",
        options: [
          "X = (A NOR A) NOR (B NOR B)",
          "X = (A NOR B) NOR (A NOR B)",
          "X = (A NOR B) NOR A",
          "X = A NOR (B NOR B)",
        ],
        answerIndex: 0,
        hints: [
          "Remember `A NOR A = NOT A` and `B NOR B = NOT B`.",
          "By De Morgan's Law, `[NOT A] NOR [NOT B] = NOT ([NOT A] OR [NOT B]) = A AND B`!",
          "Verify row `(1, 1)`: `1 NOR 1 = 0` for both inverters, and `0 NOR 0 = 1`; test `(0, 1)` → `1 NOR 0 = 0`.",
        ],
        explanation:
          "Setting `P = A NOR A = NOT A` and `Q = B NOR B = NOT B`, feeding them into a third `NOR` gate gives `P NOR Q = NOT ([NOT A] OR [NOT B]) = A AND B` (`0, 0, 0, 1`). By contrast, `(A NOR B)` NORed with `(A NOR B)` constructs an `OR` gate (`0, 1, 1, 1`), not an `AND` gate!",
      },
      {
        id: "logic-gates-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        question:
          "A candidate intends to write `X = NOT (A AND B)` (`NAND`), but accidentally drops the brackets and writes `X = NOT A AND B`. Under standard Boolean precedence (`NOT` → `AND` → `OR`), on which input pair(s) `(A, B)` do the two expressions **disagree**?",
        options: [
          "On (0, 1) and (1, 1) only",
          "On (0, 0) and (1, 1) only",
          "On all four input pairs (0, 0), (0, 1), (1, 0), and (1, 1)",
          "On (0, 0) and (1, 0) only",
        ],
        answerIndex: 3,
        hints: [
          "First write the 4-bit column for `NOT [A AND B]` (`NAND`): `1, 1, 1, 0`.",
          "Because `NOT` binds tighter than `AND`, `NOT A AND B` means `[NOT A] AND B` — write its 4-bit column (`0, 1, 0, 0`).",
          "Compare `1, 1, 1, 0` with `0, 1, 0, 0` row by row across `00, 01, 10, 11`.",
        ],
        explanation:
          "`NOT [A AND B]` produces `1, 1, 1, 0`, whereas unbracketed `NOT A AND B` evaluates as `[NOT A] AND B`, producing `0, 1, 0, 0`. Comparing row by row shows they agree on `(0, 1)` (`1`) and `(1, 1)` (`0`), and **disagree on `(0, 0)` and `(1, 0)`**. Picking `(0, 1)` and `(1, 1)` selects the rows where they actually match!",
      },
    ],
  },
  {
    id: "logic-gates-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        id: "logic-gates-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "basic-gates",
        question:
          "When drawing CIE 0478 logic circuits by hand, which visual features cleanly separate a standard `OR` gate from a standard `AND` gate?",
        options: [
          "OR has a flat vertical back and an output bubble; AND has a curved back with no bubble",
          "OR has a concave curved back tapering to a pointed tip; AND has a flat vertical back and a semicircular front",
          "OR has a double curved input line; AND has a triangular body with an output bubble",
          "OR is drawn as a square box labelled >=1; AND is drawn as a square box labelled &",
        ],
        answerIndex: 1,
        hints: [
          "Recall the mnemonic: an**D** ends with a flat-backed capital **D**, whereas **O**R curves inward like a crescent.",
          "Neither `AND` nor `OR` has an output bubble or a double curved input line.",
        ],
        explanation:
          "On CIE 0478, `AND` has a flat vertical left back curving into a semicircular front, while `OR` has a concave curved input back meeting at a pointed shield tip (both with no bubble). A double curved input line belongs to `XOR`, and rectangular boxes (`[&]`/`[>=1]`) are not the distinctive CIE symbols.",
      },
      {
        id: "logic-gates-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "basic-gates",
        question:
          "A student draws a right-pointing triangle with one input `A` and one output `X` to represent a `NOT` gate, but forgets the small circle at the triangle's output tip. Why does this lose the mark on CIE 0478?",
        options: [
          "Without the circle, the triangle represents a 1-input AND gate",
          "Without the circle, the triangle represents an XOR gate",
          "Without the circle, the triangle represents a NAND gate",
          "Without the inversion bubble, a plain triangle is only a buffer rather than a NOT gate",
        ],
        answerIndex: 3,
        hints: [
          "What specific graphical feature on `NOT`, `NAND`, and `NOR` signals bit inversion (`0 ↔ 1`)?",
          "A plain triangle without a bubble passes a signal through without inverting it.",
        ],
        explanation:
          "The small circle (inversion bubble) at the tip of the triangle is essential because it signifies negation (`0 → 1`, `1 → 0`); without it, a plain triangle is merely a **buffer** that does not invert `A`. Calling it an `AND`, `NAND`, or `XOR` gate ignores that those are 2-input gates with different bodies.",
      },
      {
        id: "logic-gates-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "universal-xor-gates",
        question:
          "A 2-input CIE 0478 gate symbol consists of a **flat vertical left back**, a smooth semicircular front, and a **small circle (bubble)** touching the output tip. Which gate is it, and what is its 4-row output column (`00` to `11`)?",
        options: [
          "NAND gate; 1, 1, 1, 0",
          "NOR gate; 1, 0, 0, 0",
          "AND gate; 0, 0, 0, 1",
          "XOR gate; 0, 1, 1, 0",
        ],
        answerIndex: 0,
        hints: [
          "Identify the base body first: flat vertical back + semicircular front is a D-shaped `AND` body.",
          "Adding an output bubble turns `AND` (`0, 0, 0, 1`) into its inverse (`1, 1, 1, 0`).",
        ],
        explanation:
          "A flat-backed D-shape plus an output inversion bubble is a **`NAND`** gate (`NOT [A AND B]`), whose 4-row truth-table column is `1, 1, 1, 0`. A `NOR` gate (`1, 0, 0, 0`) has a curved shield back rather than a flat back.",
      },
      {
        id: "logic-gates-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "logic-circuits-tables",
        question:
          "Three separate CIE 0478 logic circuits have `1` input, `2` inputs, and `3` inputs respectively. How many rows are required in each complete truth table, in that exact order?",
        options: [
          "1, 2, and 3 rows",
          "2, 4, and 6 rows",
          "2, 4, and 8 rows",
          "2, 6, and 9 rows",
        ],
        answerIndex: 2,
        hints: [
          "Use the truth-table row formula `2ⁿ` where `n` is the number of binary inputs.",
          "Compute `2¹`, `2²`, and `2³`.",
        ],
        explanation:
          "Every binary input doubles the number of combinations (`2ⁿ`), giving `2¹ = 2`, `2² = 4`, and `2³ = 8` rows. Writing `2, 4, and 6 rows` is the classic mistake of multiplying `2 × n` instead of raising `2` to the power `n`!",
      },
      {
        id: "logic-gates-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "A mystery single 2-input CIE 0478 logic gate is tested twice: it outputs `X = 1` when `(A, B) = (0, 0)` and also outputs `X = 1` when `(A, B) = (1, 0)`. Which standard 2-input gate **must** it be?",
        options: ["NAND gate", "NOR gate", "OR gate", "XOR gate"],
        answerIndex: 0,
        hints: [
          "First check which of the five 2-input CIE gates output `1` on `(0, 0)`: only `NAND` (`1110`) and `NOR` (`1000`) do!",
          "Now test `(1, 0)` on those two remaining candidates.",
        ],
        explanation:
          "Outputting `1` on `(0, 0)` eliminates `AND`, `OR`, and `XOR` immediately, leaving only `NAND` (`1, 1, 1, 0`) and `NOR` (`1, 0, 0, 0`). Since `(1, 0)` also gives `1`, the gate must be **`NAND`** (`1 NOR 0 = 0`, eliminating `NOR`).",
      },
      {
        id: "logic-gates-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "Among the five standard 2-input CIE 0478 logic gates (`AND`, `OR`, `NAND`, `NOR`, `XOR`), which **single** gate outputs `0` on **both** `(0, 0)` and `(1, 1)`?",
        options: ["AND gate", "NOR gate", "NAND gate", "XOR gate"],
        answerIndex: 3,
        hints: [
          "Check row `(0, 0)` and row `(1, 1)` for each standard gate (`AND = 0001`, `OR = 0111`, `NAND = 1110`, `NOR = 1000`, `XOR = 0110`).",
          "Which gate outputs `0` whenever its two inputs are equal?",
        ],
        explanation:
          "An **`XOR`** gate (`0, 1, 1, 0`) is a difference detector, so it is the **only** standard 2-input CIE gate that outputs `0` when both inputs are `0` AND when both inputs are `1`. `AND` and `OR` output `1` on `(1, 1)`, whereas `NAND` and `NOR` output `1` on `(0, 0)`.",
      },
      {
        id: "logic-gates-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "basic-gates",
        question:
          "In Boolean algebra, why is `AND` compared to binary multiplication while inclusive `OR` is compared to saturating addition capped at `1`?",
        options: [
          "Because AND adds the two bits up to 2 while OR multiplies them by 0",
          "Because any 0 forces a product to 0 (matching AND), while 0 + 0 = 0 and any sum of 1 or more clamps to 1 (matching OR)",
          "Because AND outputs 1 whenever the inputs are equal while OR subtracts B from A",
          "Because both AND and OR produce identical outputs to standard arithmetic on (1, 1)",
        ],
        answerIndex: 1,
        hints: [
          "Compute `0 × 0`, `0 × 1`, `1 × 0`, and `1 × 1` and compare with `A AND B` (`0, 0, 0, 1`).",
          "Now compute `0 + 0`, `0 + 1`, `1 + 0`, and `1 + 1` capped at `1` and compare with `A OR B` (`0, 1, 1, 1`).",
        ],
        explanation:
          "Multiplication gives `0, 0, 0, 1` (any `0` forces the output to `0`, matching `AND`), while saturating addition capped at `1` gives `0, 1, 1, 1` (`1 + 1` clamps to `1`, matching inclusive `OR`). Standard uncapped addition would give `1 + 1 = 2`, which is not a single binary output bit.",
      },
      {
        id: "logic-gates-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "What is the complete 4-row truth-table output column from `(A, B) = (0, 0)` down to `(1, 1)` for the logic expression `X = (NOT A) NAND B`?",
        options: ["0, 1, 0, 0", "1, 1, 0, 1", "1, 0, 1, 1", "0, 0, 1, 0"],
        answerIndex: 2,
        hints: [
          "First write `NOT A` across `00, 01, 10, 11`: `1, 1, 0, 0`.",
          "Compute `[NOT A] AND B` (`0, 1, 0, 0`), then invert every bit for the `NAND` gate!",
        ],
        explanation:
          "`[NOT A] AND B` equals `1` only on row `(0, 1)` (`0, 1, 0, 0`). Applying the `NAND` inversion bubble flips every bit to give **`1, 0, 1, 1`**. Choosing `0, 1, 0, 0` forgets to invert the `AND` output, while `1, 1, 0, 1` accidentally computes `A NAND [NOT B]`.",
      },
      {
        id: "logic-gates-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "Both inputs of a single 2-input `NOR` gate are wired together to the same binary input `A`, computing `X = A NOR A`. What standard 1-input function does this produce?",
        options: [
          "X = A unchanged (a buffer)",
          "X = 0 always regardless of A",
          "X = 1 always regardless of A",
          "X = NOT A (it behaves as a NOT gate)",
        ],
        answerIndex: 3,
        hints: [
          "Substitute `A = 0`: compute `0 NOR 0 = NOT [0 OR 0]`.",
          "Substitute `A = 1`: compute `1 NOR 1 = NOT [1 OR 1]`, and compare `(0 → ?, 1 → ?)`.",
        ],
        explanation:
          "`0 NOR 0 = NOT [0 OR 0] = 1` and `1 NOR 1 = NOT [1 OR 1] = 0`, so `A NOR A = NOT A`. Just like `NAND`, tying a `NOR` gate's inputs together builds an inverter — demonstrating why `NOR` is also a universal gate! Assuming `X = 0 always` forgets that `0 NOR 0` outputs `1`.",
      },
      {
        id: "logic-gates-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "In a standard 8-row CIE 0478 truth table ordered in ascending binary from `000` (Row 1) to `111` (Row 8), what are the input values `(A, B, C)` on **Row 7**?",
        options: [
          "A = 1, B = 1, C = 0 (110)",
          "A = 1, B = 1, C = 1 (111)",
          "A = 1, B = 0, C = 1 (101)",
          "A = 0, B = 1, C = 1 (011)",
        ],
        answerIndex: 0,
        hints: [
          "Remember Row 1 starts at denary `0` (`000`), so Row `k` represents denary `k − 1` in 3-bit binary.",
          "Convert `7 − 1 = 6` into 3-bit binary (`4 + 2 + 0`).",
        ],
        explanation:
          "Because Row 1 is `000` (`0`), Row 7 corresponds to denary `6 = 4 + 2 = 110₂` (`A = 1, B = 1, C = 0`), just above Row 8 (`111`). Picking `111` is the classic off-by-one trap of converting `7` directly without counting `000` as Row 1.",
      },
      {
        id: "logic-gates-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "In a 3-input circuit, wire `P = A XOR B`, wire `Q = B OR C`, and output `X = P NAND Q`. What are the values of `(P, Q, X)` when `A = 0`, `B = 1`, and `C = 0`?",
        options: [
          "P = 1, Q = 1, X = 1",
          "P = 0, Q = 1, X = 1",
          "P = 1, Q = 1, X = 0",
          "P = 1, Q = 0, X = 1",
        ],
        answerIndex: 2,
        hints: [
          "Evaluate each intermediate wire cleanly: `P = 0 XOR 1` and `Q = 1 OR 0`.",
          "Now pass `P` and `Q` into the final `NAND` gate (`NOT [P AND Q]`).",
        ],
        explanation:
          "`P = 0 XOR 1 = 1`, `Q = 1 OR 0 = 1`, and `X = 1 NAND 1 = NOT [1 AND 1] = 0`, giving `(1, 1, 0)`. Choosing `(1, 1, 1)` forgets the inversion bubble on the final `NAND` gate!",
      },
      {
        id: "logic-gates-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "Evaluate the 3-input logic circuit `X = (NOT A) XOR (B NAND C)` when `A = 0`, `B = 1`, and `C = 1`.",
        options: [
          "X = 0, because NOT A = 1 and B NAND C = 1, giving 1 XOR 1 = 0",
          "X = 1, because NOT A = 1 and B NAND C = 0, giving 1 XOR 0 = 1",
          "X = 0, because NOT A = 0 and B NAND C = 0, giving 0 XOR 0 = 0",
          "X = 1, because NOT A = 0 and B NAND C = 1, giving 0 XOR 1 = 1",
        ],
        answerIndex: 1,
        hints: [
          "Evaluate the left side: `NOT 0 = 1`.",
          "Evaluate the right side: `1 NAND 1 = NOT [1 AND 1] = 0`, then apply `XOR`.",
        ],
        explanation:
          "`NOT 0 = 1` and `1 NAND 1 = 0`. Since `1` and `0` differ, `1 XOR 0 = 1`. Treating `1 NAND 1` as `1` instead of `0` leads to the common distractor `1 XOR 1 = 0`.",
      },
      {
        id: "logic-gates-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "Evaluate the unbracketed Boolean expression `X = 1 OR 1 AND NOT 1` using standard operator precedence (`NOT` → `AND` → `OR`).",
        options: [
          "X = 1, because NOT 1 = 0, then 1 AND 0 = 0, then 1 OR 0 = 1",
          "X = 0, because 1 OR 1 = 1 is evaluated first, leaving 1 AND 0 = 0",
          "X = 0, because NOT applies to the entire expression 1 OR 1 AND 1",
          "X = 1, because NOT 1 evaluates to 1 before AND and OR",
        ],
        answerIndex: 0,
        hints: [
          "Insert brackets following `NOT` → `AND` → `OR`: `1 OR (1 AND [NOT 1])`.",
          "Work from the innermost step outward: `NOT 1` first, then `1 AND 0`, then `1 OR 0`.",
        ],
        explanation:
          "By precedence (`NOT` → `AND` → `OR`), `NOT 1 = 0`, next `1 AND 0 = 0`, and finally `1 OR 0 = 1`. Evaluating strictly left-to-right as `[1 OR 1] AND [NOT 1]` breaks Boolean precedence and wrongly produces `0`.",
      },
      {
        id: "logic-gates-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "In a 3-input CIE logic diagram:\n1. Input `B` enters a `NOT` gate producing wire `P`.\n2. Input `A` and wire `P` enter a `NAND` gate producing wire `Q`.\n3. Wire `Q` and input `C` enter an `OR` gate producing output `X`.\n\nWhich CIE 0478 logic expression matches this circuit?",
        options: [
          "X = A NAND ((NOT B) OR C)",
          "X = (NOT (A NAND B)) OR C",
          "X = ((NOT A) NAND B) OR C",
          "X = (A NAND (NOT B)) OR C",
        ],
        answerIndex: 3,
        hints: [
          "Substitute wire by wire from inputs to output: `P = NOT B`, then `Q = A NAND P`, then `X = Q OR C`.",
          "Check which single input is inverted (`B`, not `A` and not the output of `NAND`) and which gate sits last before `X` (`OR`).",
        ],
        explanation:
          "Only `B` enters the `NOT` gate (`P = NOT B`), then `A` and `P` enter `NAND` (`Q = A NAND [NOT B]`), and finally `Q` and `C` enter `OR` to produce `X = [A NAND [NOT B]] OR C`. Grouping `A NAND [[NOT B] OR C]` wrongly places `NAND` as the final gate instead of `OR`.",
      },
      {
        id: "logic-gates-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "universal-xor-gates",
        question:
          "Inside a CPU's Arithmetic Logic Unit (ALU), a 1-bit **Half Adder** adds two binary bits `A` and `B` to produce a **Sum** bit and a **Carry** bit. Which gate pair builds a Half Adder, and what is `(Sum, Carry)` when `A = 1` and `B = 1`?",
        options: [
          "Sum = A OR B and Carry = A AND B; giving (Sum = 1, Carry = 1)",
          "Sum = A XOR B and Carry = A AND B; giving (Sum = 0, Carry = 1)",
          "Sum = A AND B and Carry = A XOR B; giving (Sum = 1, Carry = 0)",
          "Sum = A XOR B and Carry = A OR B; giving (Sum = 0, Carry = 1)",
        ],
        answerIndex: 1,
        hints: [
          "In binary addition, `1 + 1 = 10₂` — the units (Sum) bit is `0` and the Carry bit is `1`!",
          "Which gate outputs `0, 1, 1, 0` (matching Sum) and which gate outputs `0, 0, 0, 1` (matching Carry)?",
        ],
        explanation:
          "A Half Adder computes `Sum = A XOR B` (`0+0=0, 0+1=1, 1+0=1, 1+1=0`) and `Carry = A AND B` (`1` only on `1+1`), so `(1, 1)` produces `Sum = 0, Carry = 1` (`10₂ = 2₁₀`). Using `A OR B` for Sum wrongly yields `11₂ = 3₁₀`, while using `A OR B` for Carry wrongly triggers a carry on `0 + 1`!",
      },
      {
        id: "logic-gates-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "Across all 8 rows (`000` to `111`) of the 3-input logic expression `X = (A AND (NOT B)) OR C`, for how many rows does output `X` equal **`1`**?",
        options: ["3 rows", "4 rows", "5 rows", "6 rows"],
        answerIndex: 2,
        hints: [
          "Whenever `C = 1` (the four odd rows `001, 011, 101, 111`), the final `OR C` immediately forces `X = 1`!",
          "Now check only the four even rows (`000, 010, 100, 110`) where `C = 0`: on how many of them is `A = 1` and `B = 0`?",
        ],
        explanation:
          "All 4 odd rows (`C = 1`) yield `X = 1`. Among the 4 even rows (`C = 0`), `A AND [NOT B] = 1` holds only when `A = 1` and `B = 0` (row `100`, `1` extra row). Adding them gives **`4 + 1 = 5` rows** (`001, 011, 100, 101, 111`). Answering `4 rows` forgets row `100`, while `6 rows` double-counts row `101`!",
      },
      {
        id: "logic-gates-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "What is the complete 8-bit output column from `000` (first bit) to `111` (eighth bit) for the circuit `X = (A AND B) XOR (NOT C)`?",
        options: ["10101010", "01010110", "10101011", "10101001"],
        answerIndex: 3,
        hints: [
          "Write `P = A AND B` (`0, 0, 0, 0, 0, 0, 1, 1`) and `Q = NOT C` (`1, 0, 1, 0, 1, 0, 1, 0`).",
          "On rows `000..101`, `P = 0`, so `0 XOR Q = Q` (`1, 0, 1, 0, 1, 0`).",
          "On the bottom two rows (`110` and `111`), `P = 1`, which **flips** `Q`: `1 XOR 1 = 0` and `1 XOR 0 = 1`!",
        ],
        explanation:
          "`P = A AND B` is `00000011` and `Q = NOT C` is `10101010`. Taking `P XOR Q` keeps `Q` on the top six rows (`101010`) and inverts `Q` on the bottom two rows (`1⊕1=0`, `1⊕0=1`), giving **`10101001`**. Choosing `10101011` treats the final gate as `OR` instead of `XOR` on row `110`!",
      },
      {
        id: "logic-gates-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "In the 3-input circuit `X = (A NOR B) AND (B XOR C)`, you are told that the final output is **`X = 1`**. Which **single** 3-bit input row `(A, B, C)` must be entering the circuit?",
        options: [
          "(0, 0, 1)",
          "(0, 0, 0)",
          "(1, 0, 1)",
          "(0, 1, 0)",
        ],
        answerIndex: 0,
        hints: [
          "Work backwards from the final `AND` gate: `X = 1` forces **both** `A NOR B = 1` **and** `B XOR C = 1`.",
          "`A NOR B = 1` uniquely pins down `A = 0` and `B = 0`!",
          "Now substitute `B = 0` into `0 XOR C = 1` to find `C`.",
        ],
        explanation:
          "For the final `AND` gate to output `1`, both `A NOR B = 1` (forcing `A = 0` and `B = 0`) and `B XOR C = 1` must hold. With `B = 0`, `0 XOR C = 1` forces `C = 1`, uniquely identifying **`(0, 0, 1)`**. Picking `(0, 0, 0)` forgets that `0 XOR 0 = 0`!",
      },
      {
        id: "logic-gates-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "universal-xor-gates",
        question:
          "Which **single** standard 2-input CIE 0478 logic gate has the exact same 4-row truth table (`00` to `11`) as `X = NOT ((NOT A) AND (NOT B))`?",
        options: [
          "AND gate (A AND B)",
          "OR gate (A OR B)",
          "NAND gate (A NAND B)",
          "NOR gate (A NOR B)",
        ],
        answerIndex: 1,
        hints: [
          "Recall from De Morgan's Law what `[NOT A] AND [NOT B]` equals (`1, 0, 0, 0`, i.e. `A NOR B`).",
          "Now apply the outer `NOT` to flip every bit of `1, 0, 0, 0`!",
        ],
        explanation:
          "`[NOT A] AND [NOT B]` has column `1, 0, 0, 0` (`A NOR B`), so applying the outer `NOT` flips every bit into `0, 1, 1, 1` — which is an inclusive **`OR` gate** (`A OR B`)! Guessing `AND` assumes the three `NOT` gates simply cancel straight out without changing `AND` to `OR`.",
      },
      {
        id: "logic-gates-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "A complete 3-input truth table has `8` rows (`000` to `111`), and each row's output `X` can independently be set to `0` or `1`. How many **distinct** 3-input Boolean truth tables exist in total?",
        options: [
          "8 distinct truth tables",
          "16 distinct truth tables",
          "256 distinct truth tables",
          "64 distinct truth tables",
        ],
        answerIndex: 2,
        hints: [
          "An output column for 3 inputs is an 8-bit binary string (from `00000000` to `11111111`).",
          "Count how many distinct 8-bit binary patterns exist: `2⁸`!",
        ],
        explanation:
          "Each of the `8` rows has `2` possible outputs (`0` or `1`), yielding `2⁸ = 256` distinct 3-input truth tables (`00000000` through `11111111`). Answering `8` gives the number of rows (`2³`), while `16` (`2⁴`) is the total number of distinct **2-input** truth tables.",
      },
    ],
  },
  {
    id: "logic-gates-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "logic-gates-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "logic-expressions-problems",
        question:
          "A smart oven uses a door sensor `S` where `S = 1` means the door is **open** and `S = 0` means the door is **closed**. How must the safety condition **\"the oven door is closed\"** be written inside a CIE 0478 logic expression?",
        options: ["S", "S XOR 0", "NOT S", "S AND 0"],
        answerIndex: 2,
        hints: [
          "Check the sensor table: \"door closed\" outputs `S = 0` rather than `S = 1`.",
          "A satisfied condition must evaluate to `1` (`TRUE`), so invert `S`.",
        ],
        explanation:
          "Because the closed door outputs `S = 0`, writing **`NOT S`** turns `0` into `1` (`TRUE`) when the door is safely shut. Writing bare `S` (or `S XOR 0`, which equals `S`) triggers only when the oven door is open!",
      },
      {
        id: "logic-gates-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "logic-expressions-problems",
        question:
          "What are the standard **CIE 0478 Section 10** limits on the number of inputs, number of outputs, and gate input widths for logic-circuit diagrams?",
        options: [
          "At most 3 inputs, 1 final output, using only 1-input NOT and 2-input gates",
          "At most 4 inputs, 2 final outputs, using 2-input and 3-input gates",
          "At most 2 inputs, 1 final output, using only NOT, AND, and OR gates",
          "Unlimited inputs, 1 final output, using any multi-input gate symbol",
        ],
        answerIndex: 0,
        hints: [
          "Think of the largest truth table tested on CIE 0478 (`8` rows for `A, B, C`) and how `(A AND B AND C)` must be drawn.",
          "CIE 0478 specifies a single final output `X` and standard 1-input (`NOT`) or 2-input gates.",
        ],
        explanation:
          "CIE 0478 restricts logic circuits to **at most 3 inputs (`A, B, C`)**, **1 output (`X`)**, and only **1-input (`NOT`) or 2-input** gate symbols (requiring two 2-input gates cascaded in series to combine 3 signals). Drawing 3-input gates or 4-input tables goes outside the CIE specification.",
      },
      {
        id: "logic-gates-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "basic-gates",
        question:
          "Using the **short-circuit scan** shortcut, suppose one input wire of an `OR` gate is already known to be `1`, and one input wire of an `AND` gate is already known to be `0`. What are their outputs `(OR, AND)` regardless of the unknown second wire?",
        options: [
          "OR = 0 and AND = 1",
          "OR = 1 and AND = 1",
          "Neither output can be determined without knowing the second wire",
          "OR = 1 and AND = 0",
        ],
        answerIndex: 3,
        hints: [
          "Test both possibilities (`0` and `1`) for the unknown wire in `1 OR ?` and `0 AND ?`.",
          "Any `1` forces an `OR` gate to `1`; any `0` forces an `AND` gate to `0`.",
        ],
        explanation:
          "`1 OR 0 = 1` and `1 OR 1 = 1` (so `OR = 1`), while `0 AND 0 = 0` and `0 AND 1 = 0` (so `AND = 0`) regardless of the other input! Claiming neither can be determined misses this powerful truth-table speed shortcut (which does not apply to `XOR`, where both bits always matter).",
      },
      {
        id: "logic-gates-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "universal-xor-gates",
        question:
          "A hallway ceiling lamp `X` is controlled by wall switch `A` at one end and wall switch `B` at the other end (`00 → 0`, `01 → 1`, `10 → 1`, `11 → 0`), so flipping *either* switch always toggles the lamp between ON and OFF. Which single gate models this lighting system?",
        options: ["OR gate", "XOR gate", "NAND gate", "NOR gate"],
        answerIndex: 1,
        hints: [
          "Check what happens when switch `A = 1` (lamp ON) and someone flips switch `B` to `1`: the lamp must switch OFF (`11 → 0`)!",
          "Match the 4-row column `0, 1, 1, 0` to a standard gate.",
        ],
        explanation:
          "The column `0, 1, 1, 0` is an **`XOR` gate**: the light is ON whenever the two switches differ (`01` or `10`) and OFF whenever they match (`00` or `11`). An ordinary `OR` gate (`0, 1, 1, 1`) would trap the light ON once both switches are flipped up!",
      },
      {
        id: "logic-gates-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "An automated aquarium heater `X` turns ON (`X = 1`) if:\n- water temperature is too low (`T = 0`, where `T = 1` = warm enough) **AND** water level is safe (`L = 1`, where `L = 0` = too low), **OR**\n- technician boost switch `B` is ON (`B = 1`, where `B = 0` = OFF) **AND** water level is safe (`L = 1`).\n\nWhich CIE 0478 logic expression represents `X`?",
        options: [
          "X = (T AND L) OR (B AND L)",
          "X = ((NOT T) AND L) OR B",
          "X = ((NOT T) OR L) AND (B OR L)",
          "X = ((NOT T) AND L) OR (B AND L)",
        ],
        answerIndex: 3,
        hints: [
          "Check the polarity of `T`: \"too low\" is **`T = 0`**, which must be written as `NOT T`!",
          "Notice water level safe (`L = 1`) is required in **both** the normal heating clause and the technician boost clause.",
        ],
        explanation:
          "Low temperature is `NOT T` and safe water level is `L`, giving `((NOT T) AND L)` ORed with `(B AND L)`. Dropping `NOT` on `T` turns the heater ON when the water is already warm, while dropping `AND L` from the boost clause risks firing the heater in a dry tank!",
      },
      {
        id: "logic-gates-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "Using the aquarium heater expression `X = ((NOT T) AND L) OR (B AND L)`, what is output `X` when `T = 0` (cold), `L = 0` (water level too low), and `B = 1` (boost switch ON)?",
        options: [
          "X = 1, because NOT T evaluates to 1",
          "X = 0, because L = 0 makes both AND clauses evaluate to 0",
          "X = 1, because boost switch B = 1 overrides water level L",
          "X = 0, because NOT T evaluates to 0 when T = 0",
        ],
        answerIndex: 1,
        hints: [
          "Evaluate the left bracket: `[NOT 0] AND 0 = 1 AND 0`.",
          "Evaluate the right bracket: `1 AND 0`, then combine the two results with `OR`.",
        ],
        explanation:
          "With `L = 0`, `[NOT 0] AND 0 = 1 AND 0 = 0` and `1 AND 0 = 0`, so `X = 0 OR 0 = 0` — safely preventing the heater from running dry! Thinking `B = 1` forces `X = 1` ignores that `B` is ANDed with `L`.",
      },
      {
        id: "logic-gates-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "An automated car-park exit barrier `X` raises (`X = 1`) if a paid ticket is validated (`V = 1`, `0` = not validated) **AND** either a car is detected on the road loop (`C = 1`, `0` = no car) **OR** the attendant release button is pressed (`A = 1`, `0` = not pressed). Which CIE logic expression represents `X`?",
        options: [
          "X = V AND (C OR A)",
          "X = (V AND C) OR A",
          "X = V OR (C AND A)",
          "X = V AND (C XOR A)",
        ],
        answerIndex: 0,
        hints: [
          "Ticket validation (`V = 1`) is required in every case, so `V AND (...)` must wrap the entire `OR` pair.",
          "If a car is on the loop **and** the attendant also presses release (`C = 1, A = 1`), should the barrier still raise (`OR`) or lock shut (`XOR`)?",
        ],
        explanation:
          "Requiring `V = 1` alongside at least one of `C` or `A` gives `X = V AND [C OR A]`. Writing `[V AND C] OR A` lets `A = 1` open the barrier without ticket validation, whereas `XOR` would wrongly fail to raise the barrier when both `C = 1` and `A = 1`.",
      },
      {
        id: "logic-gates-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "A paint-booth safety indicator `X` switches ON (`X = 1`) **only when neither** door `A` (`1` = open, `0` = closed) **nor** roof hatch `B` (`1` = open, `0` = closed) is open. Which **single-gate** CIE 0478 expression implements `X`?",
        options: [
          "X = A NAND B",
          "X = A XOR B",
          "X = A NOR B",
          "X = A AND B",
        ],
        answerIndex: 2,
        hints: [
          "\"Neither `A` nor `B` is open\" requires `A = 0` **and** `B = 0`, i.e., `[NOT A] AND [NOT B]`.",
          "Recall De Morgan's Law: which single 2-input gate outputs `1` **only** on `(0, 0)` (`1, 0, 0, 0`)?",
        ],
        explanation:
          "Requiring both `A = 0` and `B = 0` gives `[NOT A] AND [NOT B] = NOT [A OR B] =` **`A NOR B`** (column `1, 0, 0, 0`). Choosing `A NAND B` (`1, 1, 1, 0`) is a classic exam trap — `NAND` would keep the safe indicator lit even when one door is wide open!",
      },
      {
        id: "logic-gates-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "In a 3-input circuit diagram, inputs `A` and `B` feed an `OR` gate producing wire `P`; input `C` feeds a `NOT` gate producing wire `Q`; and wires `P` and `Q` feed a `NAND` gate producing `X`. Which CIE logic expression represents `X`?",
        options: [
          "X = (A OR B) NAND (NOT C)",
          "X = (A NOR B) AND (NOT C)",
          "X = A OR (B NAND (NOT C))",
          "X = NOT ((A OR B) OR C)",
        ],
        answerIndex: 0,
        hints: [
          "Write each stage separately: `P = (A OR B)` and `Q = (NOT C)`.",
          "Combine `P` and `Q` with the final gate (`NAND`), keeping brackets around both stages.",
        ],
        explanation:
          "Substituting `P = A OR B` and `Q = NOT C` into `X = P NAND Q` yields `X = [A OR B] NAND [NOT C]`. Grouping `A OR [B NAND [NOT C]]` wrongly makes `OR` the final gate instead of `NAND`.",
      },
      {
        id: "logic-gates-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "Why are the logic circuits studied on CIE 0478 Section 10 classified as **combinational** logic circuits?",
        options: [
          "Because every circuit must combine at least three different gate types",
          "Because they store previous output bits in internal feedback loops",
          "Because they can only combine inputs using AND and OR gates",
          "Because they have no memory or feedback loops, so output X depends purely on the current inputs",
        ],
        answerIndex: 3,
        hints: [
          "Does a row in a CIE 0478 truth table ever depend on what the previous row's output `X` was?",
          "Think about the absence of memory or wires looping backwards from output to input.",
        ],
        explanation:
          "A **combinational** logic circuit has no memory and no feedback loops: output `X` is determined solely by the current combination of inputs `(A, B, C)`, which is why a static truth table describes it completely. Circuits that store prior state via feedback are *sequential*, not combinational.",
      },
      {
        id: "logic-gates-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "When drawing a CIE 0478 logic circuit left-to-right from `X = (A XOR (NOT B)) AND C`, which gate connects directly to input **`B`**, and which gate connects directly to final output **`X`**?",
        options: [
          "XOR connects directly to B; NOT connects directly to X",
          "NOT connects directly to B; AND connects directly to X",
          "AND connects directly to B; XOR connects directly to X",
          "NOT connects directly to B; XOR connects directly to X",
        ],
        answerIndex: 1,
        hints: [
          "Work from the **innermost brackets outward**: `(NOT B)` is innermost, then `XOR`, then `AND` is outermost.",
          "The outermost operator always sits furthest to the right, feeding output `X`.",
        ],
        explanation:
          "Working from innermost brackets outward, input `B` first passes through the **`NOT`** gate, its output joins `A` in the `XOR` gate, and finally the outermost **`AND`** gate combines that wire with `C` to drive `X`. Putting `XOR` closest to `X` reverses the bracket nesting.",
      },
      {
        id: "logic-gates-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "A delivery drone launch relay `X` activates (`X = 1`) only when GPS lock `G = 1`, battery healthy `B = 1`, **and** geofence clear `F = 1` (`X = G AND B AND F`). How must this circuit be drawn to earn full marks on CIE 0478?",
        options: [
          "One 3-input AND gate taking G, B, and F directly",
          "Three 2-input AND gates wired in parallel",
          "Two 2-input AND gates cascaded in series: (G AND B) feeding a second AND gate with F",
          "One 2-input AND gate taking G and B, with F connected directly to output X",
        ],
        answerIndex: 2,
        hints: [
          "Recall the CIE 0478 rule on gate input counts: only 1-input (`NOT`) and 2-input gates are permitted.",
          "How many 2-input `AND` gates are needed to merge 3 signals down to 1 output?",
        ],
        explanation:
          "CIE 0478 forbids 3-input gate symbols, so you must cascade **two 2-input `AND` gates**: first compute `P = G AND B`, then feed `P` and `F` into a second 2-input `AND` gate to produce `X`. Wiring `F` straight to `X` creates an illegal output short circuit.",
      },
      {
        id: "logic-gates-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        question:
          "A student evaluates the unbracketed expression `X = NOT A OR B AND C` for `A = 0`, `B = 0`, and `C = 0`. Using standard Boolean precedence (`NOT` → `AND` → `OR`), what is `X`?",
        options: [
          "X = 0, because all three inputs A, B, and C equal 0",
          "X = 0, because (NOT A OR B) = 1 is evaluated first, then 1 AND 0 = 0",
          "X = 1, because NOT applies after (A OR B AND C) evaluates to 0",
          "X = 1, because NOT 0 = 1 and 0 AND 0 = 0, leaving 1 OR 0 = 1",
        ],
        answerIndex: 3,
        hints: [
          "Insert brackets strictly by precedence (`NOT` first, `AND` second, `OR` last): `[NOT A] OR [B AND C]`.",
          "Substitute `A = 0, B = 0, C = 0`: compute `NOT 0` and `0 AND 0`, then apply `OR`.",
        ],
        explanation:
          "Following `NOT` → `AND` → `OR` gives `[NOT 0] OR [0 AND 0] = 1 OR 0 = 1`. Evaluating strictly left-to-right as `[[NOT 0] OR 0] AND 0 = 0` violates precedence, while wrapping `NOT` around the entire expression misreads `NOT`'s tight binding.",
      },
      {
        id: "logic-gates-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "basic-gates",
        question:
          "On a CIE 0478 Paper 2 logic-circuit question, why should candidates avoid drawing rectangular boxes labelled `[&]` or `[>=1]` instead of curved/D-shaped symbols?",
        options: [
          "CIE 0478 specifically tests the distinctive D-shaped and curved gate symbols rather than ANSI/IEC rectangular boxes",
          "Rectangular gate boxes represent sequential memory registers rather than logic gates",
          "Rectangular gate boxes are only allowed for circuits with more than 3 inputs",
          "ANSI/IEC rectangular boxes have different truth tables from standard CIE gates",
        ],
        answerIndex: 0,
        hints: [
          "Check which symbol style appears in the CIE 0478 syllabus specification and mark schemes.",
          "Both symbol families share identical truth tables, so the reason is about CIE's required symbol standard.",
        ],
        explanation:
          "Although rectangular `[&]`/`[>=1]` symbols represent the same truth tables in ANSI/IEC standards, **CIE 0478** explicitly examines the distinctive curved, D-shaped, and triangular gate symbols; drawing generic boxes risks losing shape-recognition marks.",
      },
      {
        id: "logic-gates-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        question:
          "A hospital oxygen-tank alarm `X` sounds (`X = 1`) if pressure is low (`P = 1`, `0` = normal) **or** flow is blocked (`F = 1`, `0` = clear) — including when both faults happen together — **provided** the mute key is **not** active (`M = 0`, where `M = 1` = muted). Which CIE expression and output on `(P, F, M) = (1, 1, 0)` are correct?",
        options: [
          "X = (P XOR F) AND (NOT M); outputs X = 0 on (1, 1, 0)",
          "X = (P OR F) AND M; outputs X = 0 on (1, 1, 0)",
          "X = (P OR F) AND (NOT M); outputs X = 1 on (1, 1, 0)",
          "X = (P OR F) OR (NOT M); outputs X = 1 on (1, 1, 0)",
        ],
        answerIndex: 2,
        hints: [
          "\"Including when both faults happen together\" requires inclusive **`OR`**, never `XOR`!",
          "\"Mute key is not active\" corresponds to `M = 0`, which becomes `NOT M`, ANDed with the fault bracket.",
        ],
        explanation:
          "Combining `(P OR F)` with `(NOT M)` via `AND` gives `X = (P OR F) AND (NOT M)`. On `(1, 1, 0)`, `(1 OR 1) AND [NOT 0] = 1 AND 1 = 1`. Using `XOR` dangerously silences the alarm during a double fault (`1 XOR 1 = 0`), while `OR (NOT M)` would sound the alarm continuously even with no faults!",
      },
      {
        id: "logic-gates-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "For the hospital oxygen-tank alarm `X = (P OR F) AND (NOT M)`, across all 8 input rows `(P, F, M)` from `000` to `111`, how many rows trigger the alarm (`X = 1`)?",
        options: ["2 rows", "3 rows", "4 rows", "5 rows"],
        answerIndex: 1,
        hints: [
          "Because the final gate is `AND [NOT M]`, any row with `M = 1` immediately gives `X = 0`.",
          "Inspect only the 4 even rows (`000, 010, 100, 110`) where `M = 0`, and check which ones have `P OR F = 1`.",
        ],
        explanation:
          "`NOT M = 1` restricts us to `M = 0` (`000, 010, 100, 110`). On `000`, `0 OR 0 = 0`, while on `010`, `100`, and `110`, `P OR F = 1`, giving exactly **`3` rows** where `X = 1`. Answering `2 rows` mistakenly excludes `110` as if the gate were `XOR`!",
      },
      {
        id: "logic-gates-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        question:
          "A 3-input truth table for `(A, B, C)` has output `X = 1` on **only two** rows — `(1, 0, 1)` and `(1, 1, 0)` — and `X = 0` on the other 6 rows. Which compact CIE logic expression matches this truth table?",
        options: [
          "X = A AND (B XOR C)",
          "X = A AND (B OR C)",
          "X = A OR (B XOR C)",
          "X = (NOT A) AND (B XOR C)",
        ],
        answerIndex: 0,
        hints: [
          "Look at what `(1, 0, 1)` and `(1, 1, 0)` share: in both rows, `A = 1`.",
          "Now compare `B` and `C` in both rows (`01` and `10`): they are **different** (`B XOR C = 1`)!",
        ],
        explanation:
          "`A = 1` restricts `X = 1` to rows `100..111`, and `B XOR C = 1` selects only the pairs where `B ≠ C` (`01` and `10`), producing `X = 1` strictly on `(1, 0, 1)` and `(1, 1, 0)`. Using `B OR C` would wrongly include `(1, 1, 1)` as a third row!",
      },
      {
        id: "logic-gates-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        question:
          "A wind-turbine emergency brake `X` engages (`X = 1`) if wind speed is excessive (`W = 1`, `0` = safe) **OR** (rotor vibration is high `V = 1`, `0` = normal **AND** grid connection is lost `G = 0`, where `G = 1` = connected). What is the complete 8-bit output column across `(W, V, G)` from `000` to `111`?",
        options: ["00011111", "00111111", "00101111", "01001111"],
        answerIndex: 2,
        hints: [
          "Write the expression first: `X = W OR (V AND [NOT G])`.",
          "Whenever `W = 1` (the bottom four rows `100, 101, 110, 111`), `X = 1` immediately (`????1111`).",
          "Now test the top four rows (`000, 001, 010, 011`) where `W = 0`: we need `V = 1` AND `G = 0`!",
        ],
        explanation:
          "With `X = W OR (V AND [NOT G])`, the bottom four rows (`W = 1`) are all `1`. Among the top four rows (`W = 0`), only row `010` (`V = 1, G = 0`) satisfies `V AND [NOT G] = 1`, giving `0, 0, 1, 0, 1, 1, 1, 1` (**`00101111`**). Choosing `00011111` forgets to invert `G` (`G = 0` means disconnected)!",
      },
      {
        id: "logic-gates-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        question:
          "A laser-cutter interlock should allow firing (`X = 1`) **only** when the lid is closed (`L = 1`), exhaust fan is ON (`E = 1`), and emergency stop is **not** pressed (`S = 0`, where `S = 1` = pressed). A trainee mistakenly wires `X = (L AND E) OR (NOT S)`. What hazardous fault does this faulty circuit create?",
        options: [
          "Pressing the emergency stop (S = 1) forces the laser to fire continuously",
          "The laser can never fire even when L = 1, E = 1, and S = 0",
          "Closing the lid (L = 1) automatically disables the exhaust fan",
          "Even with the lid open (L = 0) and fan OFF (E = 0), unpressed S = 0 makes NOT S = 1 and fires the laser",
        ],
        answerIndex: 3,
        hints: [
          "Test the dangerous open-lid state `(L, E, S) = (0, 0, 0)` in the trainee's expression `(L AND E) OR [NOT S]`.",
          "Notice the final gate is `OR` instead of `AND`!",
        ],
        explanation:
          "When `L = 0, E = 0, S = 0`, `[0 AND 0] OR [NOT 0] = 0 OR 1 = 1` — the `OR` gate allows `NOT S = 1` alone to fire the laser with the safety lid wide open! The correct interlock requires `AND`: `X = (L AND E) AND (NOT S)`. On `S = 1` with `L = 0`, `NOT S = 0` so `X = 0` (not continuous firing).",
      },
      {
        id: "logic-gates-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        question:
          "A bakery dough-mixer safety controller is specified as `X = (G AND (NOT T)) OR (G AND M)`, which requires `4` gates (`NOT`, two `AND`s, and one `OR`). Which equivalent CIE expression uses **only `3` gates** while keeping the identical 8-row truth table?",
        options: [
          "X = (G OR (NOT T)) AND M",
          "X = G AND ((NOT T) OR M)",
          "X = G OR ((NOT T) AND M)",
          "X = G AND ((NOT T) XOR M)",
        ],
        answerIndex: 1,
        hints: [
          "Notice that input `G` is ANDed inside **both** brackets of `(G AND [NOT T]) OR (G AND M)`.",
          "Factor `G` out just like factoring `gx + gm = g(x + m)` in algebra, and verify row `(1, 0, 1)`!",
        ],
        explanation:
          "Factoring out the common `G AND` term yields **`X = G AND ((NOT T) OR M)`**, which uses only `3` gates (`NOT`, `OR`, `AND`) and matches every row of the original truth table. Replacing `OR` with `XOR` fails on `(G, T, M) = (1, 0, 1)` where `NOT T = 1` and `M = 1` should still output `1`!",
      },
    ],
  },
  {
    id: "logic-gates-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "logic-gates-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "universal-xor-gates",
        question:
          "Which CIE 0478 logic gate is drawn as a **single concave curved input back** tapering to a pointed shield tip with a **small circle (bubble)** touching the output?",
        options: ["NOR gate", "XOR gate", "NAND gate", "OR gate"],
        answerIndex: 0,
        hints: [
          "The curved shield body belongs to the `OR` family (`OR`, `NOR`, `XOR`).",
          "Notice there is **only one** curved input line plus an inversion bubble at the output tip.",
        ],
        explanation:
          "A curved `OR` shield plus an output inversion bubble is a **`NOR`** gate (`NOT [A OR B]`, column `1, 0, 0, 0`). An `XOR` gate has an extra curved input line and no bubble, while `NAND` has a flat vertical back.",
      },
      {
        id: "logic-gates-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "universal-xor-gates",
        question:
          "Why are modern solid-state drives (SSDs) built from **NAND Flash** technology, and why do chip designers prize `NAND` logic gates in silicon fabrication?",
        options: [
          "Because NAND is the only 1-input logic gate that can invert binary voltages",
          "Because NAND gates output 1 only when both inputs are 1, saving battery power",
          "Because every other logic gate can be built solely from NAND gates, simplifying chip fabrication with one cell type",
          "Because NAND gates can accept unlimited input wires on a single CIE 0478 symbol",
        ],
        answerIndex: 2,
        hints: [
          "Think about what **universal gate** means for constructing `NOT`, `AND`, `OR`, and `XOR` in silicon.",
          "Repeating one identical transistor cell across a wafer simplifies manufacturing and powers dense NAND Flash SSD arrays.",
        ],
        explanation:
          "`NAND` is a **universal gate**: every other Boolean gate can be constructed from `NAND` gates alone, allowing manufacturers to fabricate dense, cost-effective chips (including NAND Flash SSDs) from one repeated structure. `NOT` (not `NAND`) is the 1-input gate, and `AND` (not `NAND`) outputs `1` only on `(1, 1)`.",
      },
      {
        id: "logic-gates-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "basic-gates",
        question:
          "Binary input `A = 1` passes through **three** `NOT` gates connected one after another in series (`X = NOT (NOT (NOT A))`). What is the final output `X`?",
        options: [
          "1, because any series chain of NOT gates restores the original input",
          "0, because inverting three times follows 1 → 0 → 1 → 0",
          "1, because two of the NOT gates cancel and the third acts as a buffer",
          "0, because three NOT gates always output 0 regardless of A",
        ],
        answerIndex: 1,
        hints: [
          "Trace the bit through each `NOT` gate one step at a time starting from `1`.",
          "First gate: `1 → 0`; second gate: `0 → 1`; third gate: `1 → ?`",
        ],
        explanation:
          "Tracing step by step gives `1 → 0 → 1 → 0`, so `X = 0`! An even number of `NOT` gates restores the original signal, whereas an odd number (like `3`) inverts it (`NOT A`). Saying three `NOT` gates always output `0` fails when `A = 0` (`0 → 1 → 0 → 1`).",
      },
      {
        id: "logic-gates-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "Inputs `A = 0` and `B = 0` are connected in parallel into a `NAND` gate, a `NOR` gate, and an `XOR` gate. What are their outputs `(NAND, NOR, XOR)` in that exact order?",
        options: ["0, 1, 0", "1, 0, 0", "1, 1, 1", "1, 1, 0"],
        answerIndex: 3,
        hints: [
          "Compute `0 AND 0 = 0` then invert for `NAND`; compute `0 OR 0 = 0` then invert for `NOR`.",
          "For `0 XOR 0`, check whether `0` and `0` are equal or different.",
        ],
        explanation:
          "On `(0, 0)`: `0 NAND 0 = NOT [0] = 1`, `0 NOR 0 = NOT [0] = 1`, and `0 XOR 0 = 0` (inputs are equal), giving **`1, 1, 0`**. Choosing `1, 0, 0` confuses `NOR` (`1000`) with `OR` (`0111`) on row `(0, 0)`!",
      },
      {
        id: "logic-gates-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "A binary signal `A` is fed into an `XOR` gate with constant `0` (`P = A XOR 0`) and into a `NAND` gate with constant `1` (`Q = A NAND 1`). How are `P` and `Q` related to `A` for both `A = 0` and `A = 1`?",
        options: [
          "P = 0 always, and Q = NOT A",
          "P = NOT A, and Q = A",
          "P = A, and Q = NOT A",
          "P = A, and Q = 1 always",
        ],
        answerIndex: 2,
        hints: [
          "Test `A = 0` and `A = 1` in `P = A XOR 0`: `0 XOR 0 = 0`, `1 XOR 0 = 1`.",
          "Test `A = 0` and `A = 1` in `Q = A NAND 1`: `0 NAND 1 = NOT [0] = 1`, `1 NAND 1 = NOT [1] = 0`.",
        ],
        explanation:
          "`A XOR 0` passes `A` through unchanged (`0 → 0, 1 → 1`), while `A NAND 1 = NOT [A AND 1] = NOT A` (`0 → 1, 1 → 0`), giving **`P = A, Q = NOT A`**. Assuming `Q = 1 always` confuses `A NAND 1` with `A NAND 0` (which really is always `1`)!",
      },
      {
        id: "logic-gates-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "A binary signal `A` is connected to a `NOR` gate with constant `0` (`P = A NOR 0`) and to a second `NOR` gate with constant `1` (`Q = A NOR 1`). What are `P` and `Q` for any binary value of `A`?",
        options: [
          "P = NOT A, and Q = 0 always",
          "P = A, and Q = 0 always",
          "P = NOT A, and Q = 1 always",
          "P = 1 always, and Q = NOT A",
        ],
        answerIndex: 0,
        hints: [
          "Evaluate `P = A NOR 0 = NOT [A OR 0]` for `A = 0` (`1`) and `A = 1` (`0`).",
          "Evaluate `Q = A NOR 1 = NOT [A OR 1]`: since `A OR 1` is always `1`, what is `NOT 1`?",
        ],
        explanation:
          "`A NOR 0 = NOT [A OR 0] = NOT A`, while `A NOR 1 = NOT [A OR 1] = NOT [1] = 0` regardless of `A`, giving **`P = NOT A, Q = 0 always`**. Choosing `Q = 1 always` forgets the inversion bubble on the `NOR` gate!",
      },
      {
        id: "logic-gates-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "Evaluate the 4-gate logic circuit `X = (A NAND (NOT B)) XOR (B NOR C)` for the inputs `A = 1`, `B = 0`, and `C = 1`.",
        options: [
          "X = 1, because A NAND (NOT B) = 1 and B NOR C = 0",
          "X = 1, because A NAND (NOT B) = 0 and B NOR C = 1",
          "X = 0, because A NAND (NOT B) = 1 and B NOR C = 1",
          "X = 0, because A NAND (NOT B) = 0 and B NOR C = 0",
        ],
        answerIndex: 3,
        hints: [
          "Left branch: `NOT B = NOT 0 = 1`, then compute `1 NAND 1`.",
          "Right branch: compute `0 NOR 1 = NOT [0 OR 1]`, then apply `XOR` to both branch values.",
        ],
        explanation:
          "`NOT B = NOT 0 = 1`, so `A NAND [NOT B] = 1 NAND 1 = 0`. Meanwhile `B NOR C = 0 NOR 1 = NOT [1] = 0`. Feeding `0` and `0` into `XOR` yields `0 XOR 0 = 0`. Forgetting to invert `B = 0` first gives `1 NAND 0 = 1`, leading to the wrong answer `1`.",
      },
      {
        id: "logic-gates-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "Evaluate the 4-gate logic circuit `X = ((NOT A) OR B) NAND (B XOR C)` when `A = 1`, `B = 1`, and `C = 0`.",
        options: [
          "X = 1, because both branches output 1 and 1 NAND 1 = 1",
          "X = 0, because ((NOT A) OR B) = 1 and (B XOR C) = 1, giving 1 NAND 1 = 0",
          "X = 1, because ((NOT A) OR B) = 0 and (B XOR C) = 1, giving 0 NAND 1 = 1",
          "X = 0, because ((NOT A) OR B) = 0 and (B XOR C) = 0, giving 0 NAND 0 = 0",
        ],
        answerIndex: 1,
        hints: [
          "Left branch: `NOT 1 = 0`, then `0 OR 1 = 1`.",
          "Right branch: `1 XOR 0 = 1`. Finally apply `NAND` to `1` and `1`.",
        ],
        explanation:
          "`[NOT 1] OR 1 = 0 OR 1 = 1` and `1 XOR 0 = 1`, so the final gate computes `1 NAND 1 = NOT [1 AND 1] = 0`. Forgetting the `NAND` inversion bubble wrongly outputs `1`, while forgetting `B = 1` makes the left branch look like `0`.",
      },
      {
        id: "logic-gates-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "In the 3-input circuit `X = (A XOR B) NOR C`, you are told that `A = 1` and the final output is **`X = 1`**. Deduce the exact binary values of `B` and `C`.",
        options: [
          "B = 0 and C = 0",
          "B = 1 and C = 0",
          "B = 1 and C = 1",
          "B = 0 and C = 1",
        ],
        answerIndex: 1,
        hints: [
          "Work backwards from the final `NOR` gate: `P NOR C = 1` requires **both** `P = 0` **and** `C = 0`!",
          "Now solve `1 XOR B = 0`: what value of `B` matches `A = 1` so that `XOR` outputs `0`?",
        ],
        explanation:
          "For `NOR` to output `1`, both inputs must be `0`, so `C = 0` and `A XOR B = 0`. With `A = 1`, `1 XOR B = 0` forces `B = 1` (equal inputs make `XOR` output `0`), giving **`B = 1, C = 0`**. Choosing `B = 0, C = 0` wrongly makes `1 XOR 0 = 1`, causing `1 NOR 0 = 0`!",
      },
      {
        id: "logic-gates-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "In the 3-input circuit `X = (A NAND B) OR (NOT C)`, you observe that the final output is **`X = 0`**. Which **single** input combination `(A, B, C)` must be present?",
        options: [
          "(1, 1, 1)",
          "(1, 1, 0)",
          "(0, 0, 1)",
          "(0, 0, 0)",
        ],
        answerIndex: 0,
        hints: [
          "An `OR` gate outputs `0` **only** when **both** of its inputs equal `0`!",
          "Solve `A NAND B = 0` (which pair `(A, B)`?) and `NOT C = 0` (which value of `C`?).",
        ],
        explanation:
          "Because the final gate is `OR`, `X = 0` forces both `A NAND B = 0` (uniquely `A = 1, B = 1`) and `NOT C = 0` (uniquely `C = 1`), leaving only **`(1, 1, 1)`**. Picking `(1, 1, 0)` forgets to invert `C`, while `(0, 0, 0)` assumes all-zero inputs produce `0` even with `NAND` and `NOT` gates!",
      },
      {
        id: "logic-gates-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "Across all 8 rows (`000` to `111`) of the 3-input circuit `X = (A NOR B) NAND C`, for how many rows does output `X` equal **`1`**?",
        options: ["1 row", "4 rows", "6 rows", "7 rows"],
        answerIndex: 3,
        hints: [
          "Count how many rows make `X = 0` first! A `NAND` gate outputs `0` **only** when `A NOR B = 1` **AND** `C = 1`.",
          "`A NOR B = 1` holds only when `A = 0` and `B = 0` (`000` and `001`) — how many of those also have `C = 1`?",
        ],
        explanation:
          "`X = 0` requires both `A NOR B = 1` (`A = 0, B = 0`) and `C = 1`, which occurs on **only `1` row** (`001`). Subtracting from `8` total rows gives **`8 − 1 = 7` rows** where `X = 1` (`10111111`). Answering `1 row` counts where `X = 0` instead of where `X = 1`!",
      },
      {
        id: "logic-gates-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        question:
          "Which of the following four 2-input Boolean expressions is **NOT** equivalent to `X = A NOR B` (4-row output column `1, 0, 0, 0`)?",
        options: [
          "X = NOT (A OR B)",
          "X = (NOT A) AND (NOT B)",
          "X = (NOT A) OR (NOT B)",
          "X = NOT (B OR A)",
        ],
        answerIndex: 2,
        hints: [
          "Test row `(0, 1)` on every expression: `0 NOR 1` equals `0`.",
          "Which expression outputs `1` on `(0, 1)` (having column `1, 1, 1, 0` instead of `1, 0, 0, 0`)?",
        ],
        explanation:
          "`[NOT A] OR [NOT B]` has column `1, 1, 1, 0`, which equals **`A NAND B`**, NOT `A NOR B` (`1, 0, 0, 0`)! By contrast, `NOT [A OR B]`, `NOT [B OR A]`, and `[NOT A] AND [NOT B]` (De Morgan's Law) all share column `1, 0, 0, 0`.",
      },
      {
        id: "logic-gates-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        question:
          "While filling an 8-row truth table for `X = P AND Q` where `P = A AND B`, you notice that `P = 0` on the first `6` rows (`000` through `101`). What **block-elimination** shortcut does this safely allow?",
        options: [
          "Write X = 0 immediately for all 6 rows where P = 0, and only check Q on rows 110 and 111",
          "Write X = 1 immediately for all 6 rows where P = 0, because 0 AND Q = 1",
          "Copy column Q directly into X for all 6 rows where P = 0",
          "Skip column P altogether and copy A into X for the first 6 rows",
        ],
        answerIndex: 0,
        hints: [
          "What is `0 AND Q` regardless of whether `Q` is `0` or `1`?",
          "Only when `P = 1` (rows `110` and `111`) does `Q` decide whether `X` is `0` or `1`!",
        ],
        explanation:
          "Because `0 AND Q = 0` for any `Q`, every row where `P = 0` immediately forces `X = 0` — letting you fill `6` rows instantly and focus solely on rows `110` and `111` where `P = 1`. Copying `Q` when `P = 0` confuses `AND` with `OR` (`0 OR Q = Q`)!",
      },
      {
        id: "logic-gates-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "What is the complete 8-bit output column from `000` (first bit) to `111` (eighth bit) for the circuit `X = (A XOR B) OR (B AND C)`?",
        options: ["00111100", "00111101", "00101101", "01111101"],
        answerIndex: 1,
        hints: [
          "Write `P = A XOR B`: `0, 0, 1, 1, 1, 1, 0, 0` (`1` whenever `A ≠ B`, rows `010..101`).",
          "Write `Q = B AND C`: `0, 0, 0, 1, 0, 0, 0, 1` (`1` only on rows `011` and `111`).",
          "Take `P OR Q` bit by bit across all 8 rows!",
        ],
        explanation:
          "`P = A XOR B` gives `00111100`, and `Q = B AND C` gives `00010001`. Combining with `OR` turns the final bit (`111`) from `0` to `1`, producing **`00111101`**. Picking `00111100` forgets that `B AND C = 1` on row `111`, while `00101101` wrongly computes `XOR` instead of `OR` on row `011`!",
      },
      {
        id: "logic-gates-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "In a 3-gate logic circuit, intermediate wire `P = A NAND B` and intermediate wire `Q = NOT C` feed a final `NOR` gate (`X = P NOR Q`). Reading from row `000` down to row `111`, which 8-bit binary string is column `X`?",
        options: ["10000000", "00000010", "01010101", "00000001"],
        answerIndex: 3,
        hints: [
          "Work backwards from the final `NOR` gate: `P NOR Q = 1` **only** when `P = 0` **AND** `Q = 0`!",
          "`P = A NAND B = 0` holds only on rows `110` and `111`; `Q = NOT C = 0` holds only when `C = 1`.",
          "Which single row satisfies both conditions at once?",
        ],
        explanation:
          "`A NAND B = 0` requires `A = 1` and `B = 1`, while `NOT C = 0` requires `C = 1`. Both inputs to `NOR` equal `0` **only on row `111`** (the eighth row), giving **`00000001`** — equivalent by De Morgan's Law to `A AND B AND C`! Choosing `00000010` forgets to invert `C`.",
      },
      {
        id: "logic-gates-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "universal-xor-gates",
        question:
          "What is the **minimum number** of 2-input `NOR` gates required to construct a logic circuit equivalent to a single 2-input **`AND` gate** (`X = A AND B`)?",
        options: [
          "1 NOR gate",
          "2 NOR gates",
          "3 NOR gates",
          "4 NOR gates",
        ],
        answerIndex: 2,
        hints: [
          "Remember the universal `NOR` expression for `A AND B`: `[A NOR A] NOR [B NOR B]`.",
          "Count how many distinct `NOR` gates are needed: one to invert `A`, one to invert `B`, and one final `NOR` gate!",
        ],
        explanation:
          "Building `A AND B` from `NOR` gates requires **`3` `NOR` gates**: Gate 1 computes `P = A NOR A = NOT A`, Gate 2 computes `Q = B NOR B = NOT B`, and Gate 3 computes `P NOR Q = A AND B`. Using `2` `NOR` gates (`(A NOR B)` NORed with `(A NOR B)`) builds an `OR` gate, not an `AND` gate!",
      },
      {
        id: "logic-gates-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "Which 2-gate CIE 0478 expression has the exact same 8-row truth table (`000` to `111`) as the 3-gate expression `X = NOT ((A OR B) AND C)`?",
        options: [
          "X = (A OR B) NOR C",
          "X = (A OR B) NAND C",
          "X = (A NOR B) AND (NOT C)",
          "X = (A NAND B) OR (NOT C)",
        ],
        answerIndex: 1,
        hints: [
          "Let `P = A OR B` so the original expression becomes `X = NOT [P AND C]`.",
          "What single 2-input gate computes `NOT [P AND C]` directly?",
        ],
        explanation:
          "Replacing the `AND` gate followed by a `NOT` gate with a single `NAND` gate immediately turns `NOT [[A OR B] AND C]` into **`X = [A OR B] NAND C`** (reducing 3 gates to 2!). Choosing `[A NOR B] AND [NOT C]` wrongly pushes `NOT` inside while keeping `AND` instead of flipping it to `OR`.",
      },
      {
        id: "logic-gates-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        question:
          "A technician inspects the 2-input circuit `X = (A OR B) AND (A OR (NOT B))` across all four input rows `(00, 01, 10, 11)`. What simpler output is `X` completely equivalent to?",
        options: [
          "X = B alone",
          "X = A XOR B",
          "Output X is always 1",
          "X = A alone",
        ],
        answerIndex: 3,
        hints: [
          "Test `A = 1` (rows `10` and `11`): both `1 OR B` and `1 OR [NOT B]` equal `1`, so `1 AND 1 = 1`.",
          "Now test `A = 0` (rows `00` and `01`): `[0 OR B] AND [0 OR NOT B]` simplifies to `B AND [NOT B]` — which is always `0`!",
        ],
        explanation:
          "Evaluating across `00, 01, 10, 11` gives `0 AND 1 = 0`, `1 AND 0 = 0`, `1 AND 1 = 1`, `1 AND 1 = 1` (`0, 0, 1, 1`), which matches **`X = A` alone** (`B` has no effect at all!). Assuming `X` is always `1` confuses `B AND [NOT B] = 0` with `B OR [NOT B] = 1`.",
      },
      {
        id: "logic-gates-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        question:
          "Inside a CPU's ALU, a 3-input **Full Adder** computes `Sum = (A XOR B) XOR Cin` and `Cout = (A AND B) OR ((A XOR B) AND Cin)`. If `A = 1`, `B = 0`, and `Cin = 1`, what are `(Sum, Cout)` and why?",
        options: [
          "Sum = 0 and Cout = 1, because 1 + 0 + 1 = 2₁₀ = 10₂",
          "Sum = 1 and Cout = 0, because only two inputs are 1",
          "Sum = 1 and Cout = 1, because A XOR B = 1 and Cin = 1",
          "Sum = 0 and Cout = 0, because A AND B = 0",
        ],
        answerIndex: 0,
        hints: [
          "First find `A XOR B = 1 XOR 0 = 1`, then evaluate `Sum = 1 XOR 1`.",
          "Next find `Cout = [1 AND 0] OR [1 AND 1]` and check binary arithmetic `1 + 0 + 1 = 10₂`!",
        ],
        explanation:
          "`A XOR B = 1`, so `Sum = 1 XOR 1 = 0`, while `Cout = [1 AND 0] OR [1 AND 1] = 0 OR 1 = 1` — matching `1 + 0 + 1 = 10₂` (units bit `0`, carry bit `1`)! Answering `Cout = 0` stops after computing `A AND B = 0` and ignores the carry generated via `[A XOR B] AND Cin`.",
      },
      {
        id: "logic-gates-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        question:
          "A submarine hatch unlock signal `X` (`1` = unlock permitted) uses depth sensor `D` (`1` = surfaced, `0` = submerged), pressure equaliser `E` (`1` = equalised, `0` = unequal), and captain override `C` (`1` = ON, `0` = OFF). Unlocking is permitted if **(surfaced AND equalised) OR (surfaced AND override ON)**. Which factored expression and count of `X = 1` rows out of `8` are correct?",
        options: [
          "X = (D AND E) OR C; 5 rows have X = 1",
          "X = D AND (E XOR C); 2 rows have X = 1",
          "X = D AND (E OR C); 3 rows have X = 1",
          "X = D OR (E AND C); 5 rows have X = 1",
        ],
        answerIndex: 2,
        hints: [
          "Factor `D` out of `(D AND E) OR (D AND C)`: being surfaced (`D = 1`) is required in **both** cases!",
          "With `D = 1` (`100, 101, 110, 111`), count how many of those 4 rows satisfy `E OR C = 1`.",
        ],
        explanation:
          "Factoring `(D AND E) OR (D AND C)` produces **`X = D AND (E OR C)`**. `X = 1` requires `D = 1` and at least one of `E` or `C` equal to `1` — rows `101`, `110`, and `111` (**`3` rows**). Writing `(D AND E) OR C` would catastrophically allow unlocking underwater (`D = 0`) whenever `C = 1`, while `XOR` would wrongly lock the hatch on `111`!",
      },
    ],
  },
];

import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "logic-gates-p3",
    title: "Written Paper 3",
    questions: [
      {
        id: "logic-gates-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "basic-gates",
        marks: 3,
        question:
          "Explain how wiring two physical switches `A` and `B` (`0` = open, `1` = closed) end-to-end in **series** versus side-by-side in **parallel** models two basic CIE 0478 logic gates, stating the gate name and the exact condition for lamp output `X = 1` in each case.",
        hints: [
          "Think about whether current reaches the lamp in a series loop if only one switch is closed, versus a parallel loop where there are two separate branches.",
        ],
        modelAnswer:
          "1. Wiring switches in series models an AND gate: electric current reaches the lamp (X = 1) if and only if both switch A = 1 and switch B = 1 are closed simultaneously (row 11).\n2. Wiring switches in parallel models an OR gate: current flows whenever at least one switch is closed (rows 01, 10, or 11).\n3. Because standard Boolean OR is inclusive, closing both switches together (1, 1) still lights the lamp (X = 1).",
        markScheme: [
          {
            point: "Series models an AND gate: outputs 1 only when both A = 1 and B = 1 (row 11).",
            keywords: ["and gate", "both switch", "only if both", "row 11"],
          },
          {
            point: "Parallel models an OR gate: outputs 1 when at least one switch is closed (01, 10, 11).",
            keywords: ["or gate", "at least one"],
          },
          {
            point: "Explicitly notes inclusive behaviour: closing both switches together still gives X = 1.",
            keywords: ["inclusive", "still lights", "both switches together"],
          },
        ],
        commonError:
          "Swapping series with OR and parallel with AND, or forgetting to state that parallel OR remains ON when both switches are closed.",
      },
      {
        id: "logic-gates-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "universal-xor-gates",
        marks: 3,
        question:
          "State **one** visual difference between the CIE 0478 circuit symbols for an `AND` gate and a `NAND` gate, and write the complete 4-row truth-table output column (`00` to `11`) for each gate to show how their outputs relate.",
        hints: [
          "Both gates share the same flat-backed D-shaped body — what small shape is added at the output tip of `NAND`?",
        ],
        modelAnswer:
          "1. Symbol difference: a NAND gate draws a small inversion circle (bubble) touching the output tip of the flat-backed D-shaped body, whereas an AND gate has no bubble.\n2. Across (00, 01, 10, 11), A AND B has output column 0001.\n3. Across (00, 01, 10, 11), A NAND B flips every bit to give 1110 (outputting 0 only on row 11).",
        markScheme: [
          {
            point: "NAND adds a small inversion circle / bubble at the output tip of the D-shape (AND has no bubble).",
            keywords: ["bubble", "circle"],
          },
          {
            point: "Correct 4-row output column for AND: 0001 (0, 0, 0, 1).",
            keywords: ["0001", "0, 0, 0, 1"],
          },
          {
            point: "Correct 4-row output column for NAND: 1110 (1, 1, 1, 0), noting every bit is inverted.",
            keywords: ["1110", "1, 1, 1, 0"],
          },
        ],
        commonError:
          "Giving 1000 (NOR) instead of 1110 for NAND, or claiming NAND has a curved back instead of a flat D-shape.",
      },
      {
        id: "logic-gates-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        marks: 3,
        question:
          "Compare an inclusive `OR` gate and an `XOR` gate across all four 2-input pairs `(00, 01, 10, 11)`, and explain why a two-way staircase light controlled by a bottom switch `A` and a top switch `B` requires `XOR` logic rather than `OR` logic.",
        hints: [
          "Write down `0111` (`OR`) alongside `0110` (`XOR`) and pinpoint the single row where they diverge.",
          "Imagine turning the staircase light ON at the bottom (`A = 1`) and then reaching the top and flipping switch `B` to `1`.",
        ],
        modelAnswer:
          "1. On rows 00, 01, and 10 both gates produce identical outputs (0, 1, 1 respectively).\n2. They differ solely on row 11: inclusive OR outputs 1 (column 0111), whereas Exclusive-OR (XOR) outputs 0 when both inputs match (column 0110).\n3. On a staircase, if the bottom switch turns the light ON (A = 1), flipping the top switch (B = 1) must toggle the light back OFF; an OR gate would trap the lamp stuck ON instead of switching it off.",
        markScheme: [
          {
            point: "Identical outputs on 00, 01, and 10 (0, 1, 1).",
            keywords: ["0111", "identical", "0, 1, 1"],
          },
          {
            point: "Differ only on row 11: OR outputs 1 whereas XOR outputs 0 (column 0110).",
            keywords: ["0110", "row 11", "outputs 0"],
          },
          {
            point: "Staircase justification: flipping the second switch when the light is ON must toggle it OFF (OR would leave it stuck ON).",
            keywords: ["toggle", "stuck on", "back off", "switching it off"],
          },
        ],
        commonError:
          "Stating that OR and XOR also differ on (0, 0), or failing to explain what actually goes wrong with the staircase lamp when both switches are UP.",
      },
      {
        id: "logic-gates-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        marks: 4,
        question:
          "Trace the 3-input logic circuit `X = (A NAND B) OR (NOT C)` across all eight binary rows from `000` to `111`. Give the complete 8-bit columns for intermediate wire `P = A NAND B`, intermediate wire `Q = NOT C`, and final output `X`, and identify the single input row `(A, B, C)` where `X = 0`.",
        hints: [
          "Fill `P = A NAND B` vertically first (`0` only when `A = 1` and `B = 1`, i.e. rows `110` and `111`).",
          "Fill `Q = NOT C` by inverting `C = 01010101`, then combine `P OR Q` row by row.",
        ],
        modelAnswer:
          "1. Intermediate column P = A NAND B across 000 to 111 is 11111100 (0 only on 110 and 111).\n2. Intermediate column Q = NOT C across 000 to 111 is 10101010 (inverts C on every row).\n3. Final column X = P OR Q across 000 to 111 is 11111110.\n4. Only input row (1, 1, 1) makes both P = 0 and Q = 0 simultaneously, so row 111 is the sole row yielding X = 0.",
        markScheme: [
          {
            point: "Correct 8-bit column for P = A NAND B: 11111100.",
            keywords: ["11111100", "1, 1, 1, 1, 1, 1, 0, 0"],
          },
          {
            point: "Correct 8-bit column for Q = NOT C: 10101010.",
            keywords: ["10101010", "1, 0, 1, 0, 1, 0, 1, 0"],
          },
          {
            point: "Correct 8-bit final column for X = P OR Q: 11111110.",
            keywords: ["11111110", "1, 1, 1, 1, 1, 1, 1, 0"],
          },
          {
            point: "Identifies row (1, 1, 1) / 111 as the unique row where both P = 0 and Q = 0 give X = 0.",
            keywords: ["(1, 1, 1)", "row 111", "sole row"],
          },
        ],
        commonError:
          "Writing 0 for row 110 because A NAND B = 0, forgetting that C = 0 makes NOT C = 1 and 0 OR 1 = 1.",
      },
      {
        id: "logic-gates-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        marks: 4,
        question:
          "In a 3-input CIE circuit, wire `B` splits at a solder junction dot to feed two gates: `P = A AND B`, `Q = B OR C`, and final output `X = P XOR Q`. Explain what the junction dot on wire `B` guarantees, and give the complete 8-bit columns (`000` to `111`) for `P`, `Q`, and `X`.",
        hints: [
          "Does splitting an electrical wire at a junction dot change the bit value on either branch?",
          "Compute `P = A AND B` (`1` only on `110, 111`) and `Q = B OR C` (`0` only on `000, 100`), then take `P XOR Q`.",
        ],
        modelAnswer:
          "1. The solder junction dot electrically connects both branches directly to input B, guaranteeing that every branch carries the identical bit value on any given row.\n2. Column P = A AND B from 000 to 111 is 00000011.\n3. Column Q = B OR C from 000 to 111 is 01110111.\n4. Combining P XOR Q bit by bit (1 where P and Q differ, 0 where they match) gives X = 01110100.",
        markScheme: [
          {
            point: "Explains the junction dot splits wire B electrically so every branch carries the exact same bit simultaneously.",
            keywords: ["identical bit", "exact same bit", "same bit", "same value"],
          },
          {
            point: "Correct 8-bit column for P = A AND B: 00000011.",
            keywords: ["00000011", "0, 0, 0, 0, 0, 0, 1, 1"],
          },
          {
            point: "Correct 8-bit column for Q = B OR C: 01110111.",
            keywords: ["01110111", "0, 1, 1, 1, 0, 1, 1, 1"],
          },
          {
            point: "Correct 8-bit column for X = P XOR Q: 01110100.",
            keywords: ["01110100", "0, 1, 1, 1, 0, 1, 0, 0"],
          },
        ],
        commonError:
          "Writing 1 on rows 110 and 111 for X because both P and Q equal 1, forgetting that 1 XOR 1 = 0!",
      },
      {
        id: "logic-gates-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        marks: 3,
        question:
          "On a CIE 0478 Paper 2 exam, a candidate writes the logic statement `x = a.b + not c`. Identify **three** distinct notation weaknesses in this answer and rewrite it in compliant CIE 0478 form.",
        hints: [
          "Check the operator symbols (`.` and `+`), the letter casing (`x, a, b, c, not`), and whether brackets make gate grouping explicit.",
          "Recall how Cambridge 0478 mark schemes format logic statements for output `X`.",
        ],
        modelAnswer:
          "1. Algebraic symbols (. and +) are used instead of the CIE English logic keywords AND and OR.\n2. Input/output names and operator keywords are written in lowercase instead of uppercase capital letters (X, A, B, C, NOT).\n3. Explicit brackets are missing around each gate stage; the compliant CIE 0478 statement is X = (A AND B) OR (NOT C).",
        markScheme: [
          {
            point: "Flags algebraic dot/plus symbols (. and +) instead of English keywords AND / OR.",
            keywords: ["algebraic", "keywords and", "english"],
          },
          {
            point: "Flags lowercase variables/operators instead of uppercase / capital letters.",
            keywords: ["uppercase", "capital", "lowercase"],
          },
          {
            point: "Adds explicit brackets to give compliant CIE statement X = (A AND B) OR (NOT C).",
            keywords: ["(a and b) or (not c)", "x = (a and b) or not c"],
          },
        ],
        commonError:
          "Fixing the keywords to AND/OR but forgetting X = at the front or omitting brackets around (A AND B).",
      },
      {
        id: "logic-gates-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "logic-circuits-tables",
        marks: 3,
        question:
          "In the 3-input logic circuit `X = (A OR B) NAND (B XOR C)`, you are told that `A = 0` and the final output is **`X = 0`**. Show step by step how to work backwards to deduce the exact binary values of `B` and `C`.",
        hints: [
          "Start at the final `NAND` gate: what is the **only** input pair `(P, Q)` that makes `P NAND Q = 0`?",
          "Substitute `A = 0` into `A OR B = 1` to pin down `B`, then substitute that `B` into `B XOR C = 1`.",
        ],
        modelAnswer:
          "1. A NAND gate outputs 0 if and only if both of its inputs equal 1, so we must have (A OR B) = 1 and (B XOR C) = 1.\n2. Substituting A = 0 into (0 OR B) = 1 forces B = 1.\n3. Substituting B = 1 into (1 XOR C) = 1 requires inputs that differ, forcing C = 0 (final answer: B = 1, C = 0).",
        markScheme: [
          {
            point: "States NAND = 0 forces both inputs to 1: (A OR B) = 1 and (B XOR C) = 1.",
            keywords: ["both of its inputs equal 1", "both inputs equal 1", "both inputs are 1", "(a or b) = 1"],
          },
          {
            point: "Deduces B = 1 from (0 OR B) = 1.",
            keywords: ["b = 1"],
          },
          {
            point: "Deduces C = 0 from (1 XOR C) = 1 because XOR requires differing inputs.",
            keywords: ["c = 0"],
          },
        ],
        commonError:
          "Deducing C = 1 because 1 and 1 looks like 'both high', forgetting that 1 XOR 1 = 0 rather than 1!",
      },
      {
        id: "logic-gates-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "universal-xor-gates",
        marks: 4,
        question:
          "By comparing 4-row truth-table output columns (`00` to `11`), prove **De Morgan's Second Law** that `NOT (A OR B)` equals `(NOT A) AND (NOT B)`, name the single standard gate they represent, and explain why `(NOT A) AND (NOT B)` is **not** equivalent to `A NAND B`.",
        hints: [
          "Compute `A OR B` (`0111`) then invert it for `NOT (A OR B)`.",
          "Compute `NOT A` (`1100`) AND `NOT B` (`1010`), then contrast the resulting column (`1000`) with `A NAND B` (`1110`).",
        ],
        modelAnswer:
          "1. Across (00, 01, 10, 11), A OR B gives 0111; inverting every bit produces NOT (A OR B) = 1000.\n2. Computing helper columns NOT A = 1100 and NOT B = 1010 and taking their bitwise AND produces 1000 (1 only on row 00).\n3. Because both columns match identically as 1000 across all four rows, they are equivalent to a single NOR gate.\n4. By contrast, A NAND B has output column 1110 (inverting AFTER the AND rather than inverting each input BEFORE the AND), so they differ on rows 01 and 10.",
        markScheme: [
          {
            point: "Derives NOT (A OR B) = 1000 by inverting A OR B (0111).",
            keywords: ["0111", "1000"],
          },
          {
            point: "Derives (NOT A) AND (NOT B) = 1000 from NOT A (1100) and NOT B (1010).",
            keywords: ["1100", "1010"],
          },
          {
            point: "Concludes identical 1000 columns prove equivalence to a single NOR gate.",
            keywords: ["nor gate", "single nor"],
          },
          {
            point: "Contrasts with A NAND B (1110), noting inverting inputs before AND differs from inverting the AND output on 01 and 10.",
            keywords: ["1110", "before the and", "after the and"],
          },
        ],
        commonError:
          "Seeing the word AND inside (NOT A) AND (NOT B) and claiming it equals NAND (1110) without checking rows 01 and 10.",
      },
      {
        id: "logic-gates-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "universal-xor-gates",
        marks: 4,
        question:
          "Explain why `NOR` gates are classified as **universal gates**, and write Boolean expressions constructed **solely** from 2-input `NOR` gates to build **(a)** `NOT A`, **(b)** `A OR B`, and **(c)** `A AND B`.",
        hints: [
          "Recall how tying both inputs of a single `NOR` gate together creates an inverter (`A NOR A`).",
          "To build `OR`, cancel the bubble on `A NOR B` with a second `NOR` inverter; to build `AND`, invert both inputs first and apply De Morgan's Law!",
        ],
        modelAnswer:
          "1. NOR is a universal gate because every other Boolean gate (NOT, AND, OR, XOR) and any combinational logic circuit can be constructed using NOR gates alone.\n2. (a) NOT A: tie both inputs of one NOR gate to wire A, giving A NOR A.\n3. (b) A OR B: invert the output of A NOR B with a second NOR inverter, giving (A NOR B) NOR (A NOR B).\n4. (c) A AND B: invert A and B individually first and feed both into a third NOR gate, giving (A NOR A) NOR (B NOR B).",
        markScheme: [
          {
            point: "Defines universal gate: every other logic gate / any combinational circuit can be built from NOR gates alone.",
            keywords: ["every other", "nor gates alone", "any combinational"],
          },
          {
            point: "(a) NOT A written as A NOR A (tying both inputs to A).",
            keywords: ["a nor a"],
          },
          {
            point: "(b) A OR B written as (A NOR B) NOR (A NOR B).",
            keywords: ["(a nor b) nor (a nor b)"],
          },
          {
            point: "(c) A AND B written as (A NOR A) NOR (B NOR B).",
            keywords: ["(a nor a) nor (b nor b)"],
          },
        ],
        commonError:
          "Swapping the constructions for OR and AND, or leaving one input of a 2-input NOR gate floating instead of tying both inputs together.",
      },
      {
        id: "logic-gates-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        marks: 4,
        question:
          "Explain how logic gates inside a CPU's Arithmetic Logic Unit (ALU) add two 1-bit inputs `A` and `B` inside a **Half Adder**, verify the outputs for `A = 1, B = 1`, and explain why extending addition to three bits `(A, B, Cin)` in a **Full Adder** computes the sum with `Sum = (A XOR B) XOR Cin`.",
        hints: [
          "Check binary addition `0+0=00₂`, `0+1=01₂`, `1+0=01₂`, `1+1=10₂`: which gate produces the units column and which produces the carry column?",
          "In a Full Adder, check `(1, 1, 1)` where `1 + 1 + 1 = 11₂` (Sum = 1, Carry = 1): `(1 XOR 1) XOR 1 = 0 XOR 1 = 1`!",
        ],
        modelAnswer:
          "1. A Half Adder computes Sum = A XOR B (0110) and Carry = A AND B (0001).\n2. When A = 1 and B = 1, 1 XOR 1 = 0 (Sum) and 1 AND 1 = 1 (Carry), producing 10 in binary (denary 2).\n3. To add a third incoming carry bit Cin, a Full Adder cascades a second XOR gate onto the Half Adder sum: (A XOR B) XOR Cin.\n4. This chained XOR outputs 1 whenever an odd number (1 or 3) of the inputs equal 1, correctly yielding Sum = 1 on 1 + 1 + 1 = 11 in binary.",
        markScheme: [
          {
            point: "Half Adder expressions: Sum = A XOR B and Carry = A AND B.",
            keywords: ["a xor b", "a and b"],
          },
          {
            point: "Verifies (1, 1): Sum = 0, Carry = 1, representing binary 10 (denary 2).",
            keywords: ["sum = 0", "carry = 1", "denary 2", "10 in binary"],
          },
          {
            point: "Full Adder cascades a second XOR gate to include incoming carry bit Cin.",
            keywords: ["second xor", "cascades", "incoming carry"],
          },
          {
            point: "Outputs 1 whenever an odd number (1 or 3) of inputs are 1 (correctly handling 1 + 1 + 1 = 11₂).",
            keywords: ["odd number", "1 or 3", "1 + 1 + 1"],
          },
        ],
        commonError:
          "Claiming Sum = A OR B (which makes 1 + 1 = 11₂ = 3 instead of 10₂ = 2), or assuming (1 XOR 1) XOR 1 outputs 0.",
      },
    ],
  },
  {
    id: "logic-gates-p4",
    title: "Written Paper 4",
    questions: [
      {
        id: "logic-gates-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "logic-expressions-problems",
        marks: 3,
        question:
          "A hospital autoclave steriliser controls steam valve `X` (`1` = OPEN, `0` = CLOSED) using three binary sensors:\n- Door sensor `D`: `1` = door open, **`0` = door locked**\n- Water sensor `W`: `1` = tank full, `0` = empty\n- Start switch `S`: `1` = pressed, `0` = released\n\nThe steam valve opens **only** when the door is locked, the tank is full, **and** the start switch is pressed. Write a CIE 0478 logic expression for `X` and explain why a `NOT` gate is required on `D`.",
        hints: [
          "Check each required condition against `1` vs `0` in the sensor table — which single condition outputs `0` when satisfied?",
        ],
        modelAnswer:
          "1. The door-locked condition corresponds to D = 0, so it must be inverted as NOT D.\n2. Combining all three conditions with AND produces X = ((NOT D) AND W) AND S (or X = (NOT D) AND (W AND S)).\n3. Because a locked door sends 0 from sensor D, the NOT gate flips 0 into 1 (TRUE) so the AND gates can output 1 when W = 1 and S = 1.",
        markScheme: [
          {
            point: "Inverts door sensor as NOT D.",
            keywords: ["not d"],
          },
          {
            point: "Combines NOT D, W, and S with AND (e.g. X = ((NOT D) AND W) AND S or (NOT D) AND W AND S).",
            keywords: ["and w) and s", "and (w and s)", "not d) and w and s"],
          },
          {
            point: "Explains locked sends 0, so NOT flips 0 into 1 (TRUE) enabling the AND gates to output 1.",
            keywords: ["flips 0", "0 into 1", "inverts 0", "0 becomes 1"],
          },
        ],
        commonError:
          "Writing X = (D AND W) AND S without checking the table, which dangerously blasts steam only when the autoclave door is open!",
      },
      {
        id: "logic-gates-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "logic-expressions-problems",
        marks: 3,
        question:
          "In a 3-input CIE logic circuit, inputs `A` and `B` enter a `NAND` gate producing wire `P`, input `C` enters a `NOT` gate producing wire `Q`, and wires `P` and `Q` enter an `AND` gate producing final output `X`. Write the CIE 0478 logic expression for `X`, and evaluate `P`, `Q`, and `X` when `A = 1`, `B = 0`, and `C = 1`.",
        hints: [
          "Substitute `P = (A NAND B)` and `Q = (NOT C)` into `X = P AND Q`, then plug in `(1, 0, 1)` one gate at a time.",
        ],
        modelAnswer:
          "1. Logic expression: X = (A NAND B) AND (NOT C).\n2. For (1, 0, 1): P = 1 NAND 0 = NOT (1 AND 0) = 1, and Q = NOT 1 = 0.\n3. Final gate: X = P AND Q = 1 AND 0 = 0.",
        markScheme: [
          {
            point: "Correct bracketed CIE logic expression X = (A NAND B) AND (NOT C).",
            keywords: ["(a nand b) and (not c)", "(a nand b) and not c"],
          },
          {
            point: "Evaluates intermediate wires correctly: P = 1 and Q = 0.",
            keywords: ["p = 1", "q = 0"],
          },
          {
            point: "Correct final output X = 0 (from 1 AND 0).",
            keywords: ["x = 0", "1 and 0 = 0"],
          },
        ],
        commonError:
          "Evaluating 1 NAND 0 as 0 (forgetting to invert 1 AND 0 = 0), or writing X = 1 by forgetting to invert C = 1.",
      },
      {
        id: "logic-gates-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        marks: 4,
        question:
          "Describe step by step how to draw an accurate CIE 0478 logic circuit diagram for `X = (A NOR B) XOR (B AND (NOT C))`, explicitly naming every gate symbol's distinctive shape features, how input `B` feeds two gates, and which gate connects to output `X`.",
        hints: [
          "Work from left (inputs `A, B, C`) to right (final output `X`), matching each bracket pair to one standard 1- or 2-input CIE symbol.",
          "Describe how wire `B` branches at a junction dot so it feeds both the `NOR` gate and the `AND` gate.",
        ],
        modelAnswer:
          "1. Upper branch: draw a NOR gate (concave curved shield with a small output bubble) receiving inputs A and B.\n2. Lower branch: pass input C into a NOT gate (right-pointing triangle with an output bubble), then feed its output and a branched wire split from input B (marked with a solder junction dot) into an AND gate (flat vertical back D-shape, no bubble).\n3. Final stage: draw an XOR gate (curved shield with an extra parallel curved input line and no output bubble).\n4. Connect the outputs of the NOR gate and the AND gate into the two inputs of the final XOR gate, and label its output wire X.",
        markScheme: [
          {
            point: "NOR gate (curved shield + output bubble) taking A and B.",
            keywords: ["curved shield", "output bubble", "nor gate"],
          },
          {
            point: "NOT gate (triangle + bubble) on C feeding an AND gate (flat D-shape) along with a branched wire / junction dot from B.",
            keywords: ["triangle", "junction dot", "branched", "d-shape"],
          },
          {
            point: "Final gate is an XOR gate drawn with an extra curved input line and no output bubble.",
            keywords: ["extra parallel curved", "extra curved", "double curved", "no output bubble"],
          },
          {
            point: "Outputs of NOR and AND connect into the final XOR gate, whose single output drives X.",
            keywords: ["final xor", "output wire x", "drives x"],
          },
        ],
        commonError:
          "Putting an output bubble on the XOR gate (turning it into XNOR) or omitting the bubble on NOT / NOR.",
      },
      {
        id: "logic-gates-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        marks: 4,
        question:
          "A server-room fire damper `X` closes (`X = 1`) using smoke sensor `S` (`1` = smoke, `0` = clear), temperature sensor `T` (`1` = safe `≤ 45 °C`, **`0` = overheated `> 45 °C`**), and maintenance test switch `M` (`1` = test ON, **`0` = test OFF**). The damper closes if **(smoke is detected OR temperature is overheated)** **AND** **maintenance test mode is OFF**. Write the CIE 0478 logic expression for `X`, explain the effect of `M = 1`, and give the complete 8-bit output column across `(S, T, M)` from `000` to `111`.",
        hints: [
          "Two required conditions map to `0` (`T = 0` for overheated and `M = 0` for test OFF), so both need `NOT`!",
          "Because of `AND (NOT M)`, every odd row (`M = 1`) immediately outputs `0` — evaluate `S OR (NOT T)` on the four even rows (`000, 010, 100, 110`).",
        ],
        modelAnswer:
          "1. Overheated temperature is NOT T (since T = 0 means > 45 °C) and test OFF is NOT M (since M = 0 means OFF).\n2. CIE logic expression: X = (S OR (NOT T)) AND (NOT M).\n3. Whenever M = 1 (all four odd rows 001, 011, 101, 111), NOT M = 0 forces the final AND gate to output 0.\n4. Evaluating the four even rows (000 → 1, 010 → 0, 100 → 1, 110 → 1) yields the full 8-bit column 10001010.",
        markScheme: [
          {
            point: "Correctly identifies both inverted conditions: NOT T and NOT M.",
            keywords: ["not t", "not m"],
          },
          {
            point: "Correct CIE logic expression X = (S OR (NOT T)) AND (NOT M).",
            keywords: ["(s or (not t)) and (not m)", "(s or not t) and (not m)", "(s or not t) and not m"],
          },
          {
            point: "Explains M = 1 makes NOT M = 0 so all four odd rows (001, 011, 101, 111) output 0.",
            keywords: ["odd rows", "forces the final and", "001, 011"],
          },
          {
            point: "Exact 8-bit output column from 000 to 111: 10001010.",
            keywords: ["10001010", "1, 0, 0, 0, 1, 0, 1, 0"],
          },
        ],
        commonError:
          "Forgetting to invert T (giving 00101010) or writing OR (NOT M) instead of AND (NOT M).",
      },
      {
        id: "logic-gates-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        marks: 3,
        question:
          "A hospital ward nurse-call beacon `X` illuminates (`X = 1`) whenever bed button `A = 1`, bathroom cord `B = 1`, **or** heart-monitor alarm `C = 1` (`X = A OR B OR C`). Explain why drawing a single 3-input `OR` gate loses marks on CIE 0478 Paper 2, and specify the compliant gate arrangement.",
        hints: [
          "Recall the maximum input width permitted for non-`NOT` gate symbols on CIE 0478 Section 10.",
          "How can two standard 2-input `OR` gates combine three separate input wires `A, B, C` into one output `X`?",
        ],
        modelAnswer:
          "1. CIE 0478 Section 10 restricts circuit diagrams strictly to standard 1-input NOT gates and 2-input gates, so a 3-input OR symbol violates the syllabus specification and loses marks.\n2. To draw it legally, connect inputs A and B into a first 2-input OR gate producing an intermediate wire (A OR B).\n3. Cascade that intermediate wire together with input C into a second 2-input OR gate whose output drives X, forming ((A OR B) OR C).",
        markScheme: [
          {
            point: "Explains CIE 0478 restricts non-NOT gates to 2-input symbols (forbids 3-input gates).",
            keywords: ["2-input", "two-input", "restricts"],
          },
          {
            point: "Connects A and B into a first 2-input OR gate to form (A OR B).",
            keywords: ["first 2-input or", "first or", "(a or b)"],
          },
          {
            point: "Cascades that output with C into a second 2-input OR gate producing X.",
            keywords: ["second 2-input or", "second or", "cascade"],
          },
        ],
        commonError:
          "Claiming a 3-input OR gate produces a different truth table — mathematically it has the same truth table, but it breaks CIE 0478's 2-input symbol rule.",
      },
      {
        id: "logic-gates-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "logic-expressions-problems",
        marks: 3,
        question:
          "Insert explicit brackets into the unbracketed Boolean expression `X = NOT A AND B OR C` using standard operator precedence, then evaluate `X` for `(A, B, C) = (1, 0, 1)` and `(1, 0, 0)` while naming a wrong bracketing that flips each result.",
        hints: [
          "Apply `NOT` first, then `AND`, then `OR` (`Naughty Ants Order`).",
          "Compare your result on `(1, 0, 1)` against `(NOT A) AND (B OR C)`, and compare `(1, 0, 0)` against `NOT (A AND B) OR C`.",
        ],
        modelAnswer:
          "1. Standard precedence evaluates NOT first, then AND, then OR last (wrapping NOT A inside the AND stage before OR C), giving X = ((NOT A) AND B) OR C.\n2. On (1, 0, 1): NOT 1 = 0, then 0 AND 0 = 0, then 0 OR 1 = 1 (correct output 1) — whereas grouping B OR C first yields 0 AND 1 = 0.\n3. On (1, 0, 0): NOT 1 = 0, then 0 AND 0 = 0, then 0 OR 0 = 0 (correct output 0) — whereas applying NOT across A AND B gives NOT 0 = 1 (wrong output 1).",
        markScheme: [
          {
            point: "Applies NOT first, then AND, then OR last to produce X = ((NOT A) AND B) OR C.",
            keywords: ["not first", "then and", "then or", "before or"],
          },
          {
            point: "Evaluates (1, 0, 1) as 1 and shows wrong grouping (NOT A) AND (B OR C) yields 0.",
            keywords: ["0 or 1 = 1", "correct output 1", "0 and 1 = 0"],
          },
          {
            point: "Evaluates (1, 0, 0) as 0 and shows wrong grouping NOT (A AND B) OR C yields 1.",
            keywords: ["0 or 0 = 0", "correct output 0", "not 0 = 1", "wrong output 1"],
          },
        ],
        commonError:
          "Treating NOT A AND B as NOT (A AND B), which mistakenly turns the NOT + AND stage into a NAND gate!",
      },
      {
        id: "logic-gates-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "universal-xor-gates",
        marks: 4,
        question:
          "Test both binary values (`0` and `1`) of a data bit `D` in `X = D XOR K` to demonstrate how the circuit behaves when key bit `K = 0` versus when `K = 1`, and explain why applying `XOR` a second time with the same key bit `K` (`(D XOR K) XOR K`) enables lossless decryption in stream ciphers.",
        hints: [
          "Evaluate `0 XOR 0`, `1 XOR 0` (when `K = 0`) and `0 XOR 1`, `1 XOR 1` (when `K = 1`).",
          "What happens to `D` if it is left unchanged twice (`K = 0`), or inverted twice (`K = 1`)?",
        ],
        modelAnswer:
          "1. When K = 0: 0 XOR 0 = 0 and 1 XOR 0 = 1, so output X passes data bit D through unchanged.\n2. When K = 1: 0 XOR 1 = 1 and 1 XOR 1 = 0, so output X inverts D to produce NOT D.\n3. Thus XOR acts as a controllable (programmable) inverter selected by K.\n4. Applying XOR K a second time either leaves D unchanged twice (when K = 0) or flips D twice via double negation (when K = 1), always restoring the original plaintext bit D losslessly.",
        markScheme: [
          {
            point: "When K = 0: 0 XOR 0 = 0 and 1 XOR 0 = 1 (passes D unchanged).",
            keywords: ["unchanged", "0 xor 0 = 0", "1 xor 0 = 1"],
          },
          {
            point: "When K = 1: 0 XOR 1 = 1 and 1 XOR 1 = 0 (inverts D to NOT D).",
            keywords: ["not d", "inverts d", "0 xor 1 = 1", "1 xor 1 = 0"],
          },
          {
            point: "Identifies XOR as a controllable / programmable inverter.",
            keywords: ["controllable", "programmable", "inverter"],
          },
          {
            point: "Explains double XOR either leaves D untouched twice or flips twice (double negation), restoring original D.",
            keywords: ["double negation", "flips d twice", "restoring", "original plaintext"],
          },
        ],
        commonError:
          "Saying D XOR 1 always outputs 1 (confusing XOR with OR), which would destroy the original bit and make decryption impossible!",
      },
      {
        id: "logic-gates-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        marks: 4,
        question:
          "A 3-input truth table for `(A, B, C)` has output `X = 1` on **only two** rows — `(0, 1, 1)` and `(1, 1, 0)` — and `X = 0` on all other six rows.\n**(a)** Write a sum-of-products CIE logic expression directly from those two rows.\n**(b)** Factor and simplify it into a compact **2-gate** CIE expression using `XOR`.\n**(c)** Verify your simplified expression on row `(1, 1, 1)`.",
        hints: [
          "For `(a)`, write a 3-literal `AND` clause for `(0, 1, 1)` (inverting `A`) and another for `(1, 1, 0)` (inverting `C`), joined by `OR`.",
          "For `(b)`, notice `B = 1` in both rows while `A` and `C` take opposite values (`0, 1` and `1, 0`)!",
        ],
        modelAnswer:
          "(a) Row (0, 1, 1) corresponds to ((NOT A) AND B AND C), and row (1, 1, 0) corresponds to (A AND B AND (NOT C)); joining with OR gives X = ((NOT A) AND B AND C) OR (A AND B AND (NOT C)).\n(b) Factoring out the common term B leaves B AND (((NOT A) AND C) OR (A AND (NOT C))); recognising the bracket as A XOR C simplifies this to the 2-gate expression X = B AND (A XOR C).\n(c) Testing (1, 1, 1): 1 AND (1 XOR 1) = 1 AND 0 = 0, matching the truth table.",
        markScheme: [
          {
            point: "Correct clause for row (0, 1, 1): (NOT A) AND B AND C.",
            keywords: ["(not a) and b and c", "not a and b and c"],
          },
          {
            point: "Correct clause for row (1, 1, 0): A AND B AND (NOT C) joined with OR.",
            keywords: ["a and b and (not c)", "a and b and not c"],
          },
          {
            point: "Simplifies to the compact 2-gate expression X = B AND (A XOR C).",
            keywords: ["b and (a xor c)", "(a xor c) and b"],
          },
          {
            point: "Verifies row (1, 1, 1) gives 1 AND (1 XOR 1) = 1 AND 0 = 0.",
            keywords: ["1 xor 1", "1 and 0 = 0"],
          },
        ],
        commonError:
          "Replacing XOR with OR to write B AND (A OR C), which wrongly produces X = 1 on row (1, 1, 1) as a third active row!",
      },
      {
        id: "logic-gates-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "logic-expressions-problems",
        marks: 4,
        question:
          "An automated farm irrigation valve `X` (`1` = OPEN) uses soil moisture sensor `M` (`1` = soil wet, **`0` = soil dry**), rain sensor `R` (`1` = raining, **`0` = dry weather**), and timer `T` (`1` = watering window ON, `0` = OFF). The specification states: *\"Open the valve ONLY when the soil is dry, it is NOT raining, and the watering window is ON.\"* A technician mistakenly writes `X = (M AND (NOT R)) OR T`. Identify **two** distinct errors (giving a failing input row `(M, R, T)` for each), write the corrected CIE expression, and state the single row where the corrected circuit outputs `1`.",
        hints: [
          "Check `M`'s polarity: dry soil is `M = 0` (`NOT M`), NOT `M = 1`! Test `(1, 0, 0)` on the buggy circuit.",
          "Check the final operator `OR T`: what happens on `(1, 1, 1)` when the soil is wet and it is pouring rain during the timer window?",
        ],
        modelAnswer:
          "1. Error 1 (polarity): M is not inverted even though dry soil is M = 0; on row (1, 0, 0) (wet soil, dry weather, timer OFF), (1 AND 1) OR 0 = 1 wrongly waters wet soil outside the timer window.\n2. Error 2 (wrong final operator): OR T is used instead of AND T; on row (1, 1, 1) (wet soil, raining, timer ON), (1 AND 0) OR 1 = 1 wrongly opens the valve during heavy rain on wet soil.\n3. Corrected expression: X = ((NOT M) AND (NOT R)) AND T (equivalently X = (M NOR R) AND T).\n4. Only row (0, 0, 1) (dry soil, no rain, timer ON) satisfies all three conditions to give X = 1.",
        markScheme: [
          {
            point: "Error 1: missing NOT on M (soil dry is M = 0), illustrated with a concrete failing row such as (1, 0, 0) or (0, 0, 1).",
            keywords: ["not inverted", "missing not", "(1, 0, 0)", "wet soil"],
          },
          {
            point: "Error 2: uses OR T instead of AND T, illustrated with a concrete failing row such as (1, 1, 1) or (0, 1, 1).",
            keywords: ["instead of and t", "(1, 1, 1)", "heavy rain", "during rain"],
          },
          {
            point: "Correct CIE logic expression X = ((NOT M) AND (NOT R)) AND T or (M NOR R) AND T.",
            keywords: ["(not m) and (not r)) and t", "(m nor r) and t", "not m and not r and t"],
          },
          {
            point: "Identifies (0, 0, 1) as the sole row producing X = 1.",
            keywords: ["(0, 0, 1)", "001"],
          },
        ],
        commonError:
          "Spotting only the missing NOT on M while leaving OR T untouched, which still floods the field whenever the timer switches ON.",
      },
      {
        id: "logic-gates-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "logic-circuits-tables",
        marks: 5,
        question:
          "An engineer compares two 3-input safety circuits:\n- **Circuit 1 (3 gates):** `X = (A NOR B) AND (NOT C)`\n- **Circuit 2 (2 gates):** `Y = (A OR B) NOR C`\n\nProve across all eight rows (`000` to `111`) that both circuits produce the identical truth table, identify the sole input row where both output `1`, explain algebraically using **De Morgan's Law** why they are equivalent, and state **one** practical manufacturing advantage of selecting Circuit 2.",
        hints: [
          "Compute intermediate columns for Circuit 1 (`A NOR B = 11000000`, `NOT C = 10101010`) and for Circuit 2 (`A OR B = 00111111`, then `NOR C`).",
          "Let `P = A OR B` so Circuit 1 becomes `(NOT P) AND (NOT C)` — which De Morgan identity turns that into `P NOR C`?",
          "Why does a chip manufacturer prefer building a circuit with 2 gates instead of 3 gates?",
        ],
        modelAnswer:
          "1. Circuit 1 working (000 to 111): A NOR B = 11000000 and NOT C = 10101010; taking their bitwise AND produces X = 10000000.\n2. Circuit 2 working (000 to 111): A OR B = 00111111; taking (A OR B) NOR C produces 1 only when both inputs are 0, giving Y = 10000000.\n3. Both columns match identically as 10000000, with (0, 0, 0) as the sole input row producing output 1.\n4. Algebraic proof: letting P = A OR B, Circuit 1 is (NOT P) AND (NOT C), which by De Morgan's Law equals NOT (P OR C) = P NOR C = (A OR B) NOR C (Circuit 2).\n5. Manufacturing advantage: Circuit 2 uses one fewer logic gate (2 instead of 3), reducing silicon area, fabrication cost, and power consumption.",
        markScheme: [
          {
            point: "Circuit 1 working: A NOR B = 11000000 and NOT C = 10101010, giving X = 10000000.",
            keywords: ["11000000", "10101010", "x = 10000000"],
          },
          {
            point: "Circuit 2 working: A OR B = 00111111 combined with C via NOR gives identical Y = 10000000.",
            keywords: ["00111111", "y = 10000000"],
          },
          {
            point: "Identifies (0, 0, 0) as the unique input row where both circuits output 1.",
            keywords: ["(0, 0, 0)", "row 000"],
          },
          {
            point: "Applies De Morgan's Law: (NOT P) AND (NOT C) = NOT (P OR C) = P NOR C (with P = A OR B).",
            keywords: ["(not p) and (not c)", "not (p or c)", "p nor c"],
          },
          {
            point: "States one practical advantage of using one fewer gate (lower cost, smaller silicon area, lower power consumption, or faster propagation).",
            keywords: ["fewer", "cost", "power", "silicon", "delay"],
          },
        ],
        commonError:
          "Writing A NOR B as 10000000 instead of 11000000 (forgetting that A = 0 and B = 0 occurs on both 000 and 001), or applying De Morgan's Law without flipping AND to OR.",
      },
    ],
  },
];

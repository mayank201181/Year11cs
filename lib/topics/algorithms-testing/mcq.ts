import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "algorithms-testing-m1",
    title: "MCQ Paper 1 — Computational Thinking, Flowcharts & Core Validation",
    questions: [
      {
        id: "algorithms-testing-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "computational-pdls",
        question:
          "A transit engineer designs a city metro map that keeps station names and line interchanges while omitting street names, river curves, and exact geographical distances. Which computational thinking technique is being applied?",
        options: ["Decomposition", "Iteration", "Verification", "Abstraction"],
        answerIndex: 3,
        hints: ["Which skill filters out unnecessary detail to focus only on what matters?"],
        explanation:
          "**Abstraction** keeps essential characteristics (stations and connections) while removing unnecessary detail (exact street geography). Decomposition splits a system into smaller sub-systems, whereas verification checks accurate copying.",
      },
      {
        id: "algorithms-testing-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "computational-pdls",
        question:
          "Breaking a large hotel booking system down into separate sub-systems for Room Search, Guest Check-In, Billing, and Housekeeping is an example of:",
        options: ["Linear searching", "Validation", "Decomposition", "Abstraction"],
        answerIndex: 2,
        hints: ["Think about splitting one complex problem into smaller, manageable modules."],
        explanation:
          "**Decomposition** breaks a complex system into smaller, manageable sub-systems that can be designed, coded, and tested independently. Abstraction hides irrelevant details rather than splitting into modules.",
      },
      {
        id: "algorithms-testing-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "computational-pdls",
        question:
          "During which stage of the Program Development Life Cycle (PDLC) are structure diagrams, flowcharts, and pseudocode produced before the program is written?",
        options: ["Coding", "Design", "Analysis", "Testing"],
        answerIndex: 1,
        hints: ["Analysis defines *what* the problem is; which stage plans *how* the solution is structured?"],
        explanation:
          "Structure diagrams, flowcharts, and pseudocode are blueprints produced in the **Design** stage. Analysis produces the requirements specification, Coding writes the source code, and Testing checks the program with test data.",
      },
      {
        id: "algorithms-testing-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "flowcharts-pseudocode",
        question:
          "In a standard CIE 0478 program flowchart, which geometric symbol represents `INPUT Quantity` or `OUTPUT Total`?",
        options: [
          "Parallelogram",
          "Rounded rectangle (oval)",
          "Rectangle",
          "Diamond",
        ],
        answerIndex: 0,
        hints: ["Rectangles are for internal processes; diamonds are for decisions."],
        explanation:
          "A slanted **Parallelogram** represents all `INPUT` and `OUTPUT` operations. A rectangle is for processes/assignments, a diamond is for decisions, and a rounded terminator marks Start/Stop.",
      },
      {
        id: "algorithms-testing-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "flowcharts-pseudocode",
        question:
          "In a standard CIE 0478 flowchart, what does a rectangle with **two vertical lines inside its left and right edges** represent?",
        options: [
          "Simultaneous input and output",
          "A pre-defined subroutine (procedure or function) call",
          "A `REPEAT ... UNTIL` loop terminator",
          "An array declaration",
        ],
        answerIndex: 1,
        hints: ["Think of calling a module whose detailed steps are drawn elsewhere."],
        explanation:
          "A **double-barred rectangle** represents a **subroutine** (pre-defined process) call, invoking a procedure or function defined separately.",
      },
      {
        id: "algorithms-testing-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "flowcharts-pseudocode",
        question:
          "Which CIE 0478 pseudocode statement correctly checks whether the variable `Code` is **not equal to** `999`?",
        options: [
          "`IF Code =! 999 THEN`",
          "`IF NOT Code ← 999 THEN`",
          "`IF Code <> 999 THEN`",
          "`IF Code != 999 THEN`",
        ],
        answerIndex: 2,
        hints: [
          "Python uses `!=`, but CIE 0478 pseudocode uses two angle brackets.",
          "Remember `←` is strictly for assignment, never comparison.",
        ],
        explanation:
          "In CIE 0478 pseudocode, the relational operator for **not equal to** is **`<>`** (`IF Code <> 999 THEN`). `!=` is Python/C syntax rather than official CIE pseudocode, and `←` is assignment.",
      },
      {
        id: "algorithms-testing-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "An algorithm inputs 30 positive race finish times (in seconds, all between `11.0` and `25.0`) to find the fastest (minimum) time `Fastest`. Which initialisation of `Fastest` before the loop works reliably?",
        options: [
          "`Fastest ← 0`",
          "`Fastest ← -1`",
          "`Fastest ← 9999`",
          "`Fastest ← 10`",
        ],
        answerIndex: 2,
        hints: [
          "Inside the loop, the check is `IF Time < Fastest THEN Fastest ← Time`.",
          "If `Fastest` starts smaller than `11.0`, will `Time < Fastest` ever be `TRUE`?",
        ],
        explanation:
          "Initialising **`Fastest ← 9999`** (a value larger than any valid finish time) guarantees the very first valid race time replaces `Fastest`. Initialising to `0`, `10`, or `-1` fails because every real time (`11.0..25.0`) is greater than the starting value, so `Time < Fastest` would never trigger!",
      },
      {
        id: "algorithms-testing-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "Which statement about the **Linear Search** algorithm on a 1D array is TRUE?",
        options: [
          "It checks elements sequentially from the start and works on unsorted arrays.",
          "It swaps adjacent elements whenever they are out of order.",
          "It repeatedly halves the search interval by checking the middle element.",
          "The array MUST be sorted into ascending order before searching begins.",
        ],
        answerIndex: 0,
        hints: [
          "Contrast Linear Search with Binary Search and Bubble Sort.",
          "Does Linear Search care what order the items are stored in?",
        ],
        explanation:
          "**Linear Search** inspects each element sequentially from the first index until a match is found or the array ends, so it works on **both sorted and unsorted** arrays. Halving the interval describes Binary Search, and swapping adjacent elements describes Bubble Sort.",
      },
      {
        id: "algorithms-testing-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "Which statement accurately states the difference between **validation** and **verification** on CIE 0478?",
        options: [
          "Validation checks data is accurate and truthful; verification checks data is within range.",
          "Validation checks data is reasonable/sensible; verification checks data was copied accurately.",
          "Validation prevents cyber attacks; verification encrypts data before transmission.",
          "Validation is performed manually by a human; verification is always a range or length check.",
        ],
        answerIndex: 1,
        hints: [
          "Can a computer know your real age, or only whether the number typed looks sensible?",
          "Double entry and visual checks verify transcription accuracy.",
        ],
        explanation:
          "**Validation** is an automated software check that entered data is **reasonable/sensible** and obeys rules (it can never confirm accuracy!). **Verification** checks that data has been **accurately copied** from one source to another without transcription error.",
      },
      {
        id: "algorithms-testing-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "validation-verification-testing",
        question:
          "A school registration form requires every student code to start with two uppercase letters followed by four digits, such as `SG2048`. Which validation check is most suitable for enforcing this exact pattern?",
        options: ["Format check", "Range check", "Type check", "Presence check"],
        answerIndex: 0,
        hints: ["It doesn't just count 6 characters — it enforces a specific template of letters then digits!"],
        explanation:
          "A **Format check** (picture check) ensures characters match a defined pattern/template (`LL9999`). A length check would accept `123456` or `ABCDEF`, which violate the two-letters-four-digits rule.",
      },
      {
        id: "algorithms-testing-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "validation-verification-testing",
        question:
          "When setting up an account, a user must type their new email address twice into two boxes, and the system rejects the form if the two entries differ. What type of check is this?",
        options: [
          "Visual check validation",
          "Length validation",
          "Format validation",
          "Double entry verification",
        ],
        answerIndex: 3,
        hints: [
          "Is typing something twice checking reasonableness, or checking you didn't make a typing slip?",
        ],
        explanation:
          "Typing data twice so the computer can compare both copies is **Double entry verification** — it checks that the user did not make a transcription/typing mistake.",
      },
      {
        id: "algorithms-testing-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A program accepts whole-number exam marks from `1` to `100` inclusive. Which pair of values represents **extreme** test data for this rule?",
        options: [
          "`0` and `101`",
          "`0` and `1`",
          "`45` and `55`",
          "`1` and `100`",
        ],
        answerIndex: 3,
        hints: [
          "Is extreme test data accepted or rejected by the validation rule?",
          "Extreme values sit right ON the valid limits and MUST be accepted!",
        ],
        explanation:
          "**Extreme** test data consists of the smallest and largest **accepted** values at the ends of the valid range: **`1` and `100`**. (`0` and `101` are rejected values just outside the range; `0, 1` and `100, 101` are **boundary** pairs!)",
      },
      {
        id: "algorithms-testing-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A delivery app accepts parcel weights (in whole kg) from `1` to `25` inclusive. Which pair of values is valid **boundary** test data for the **upper** boundary?",
        options: [
          "`1` and `25`",
          "`25` and `26`",
          "`24` and `25`",
          "`26` and `27`",
        ],
        answerIndex: 1,
        hints: [
          "Boundary test data tests both sides of a single boundary limit.",
          "One value must be the largest accepted extreme (`25`) and the other the adjacent rejected value (`26`).",
        ],
        explanation:
          "**Boundary** test data uses a pair right across a limit: the largest accepted value (**`25`**, accepted) and the immediately adjacent value outside the limit (**`26`**, rejected). `1` and `25` are extreme values, not an upper-boundary pair.",
      },
      {
        id: "algorithms-testing-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trace-tables-errors",
        question:
          "What is printed by the following CIE pseudocode?\n`Total ← 0`\n`FOR K ← 1 TO 4`\n`  Total ← Total + K * 2`\n`NEXT K`\n`OUTPUT Total`",
        options: ["`8`", "`10`", "`20`", "`16`"],
        answerIndex: 2,
        hints: [
          "Trace `K = 1, 2, 3, 4` step by step.",
          "Add `2 + 4 + 6 + 8` to `Total`.",
        ],
        explanation:
          "Dry-running `K = 1..4`: `Total` becomes `0 + 2 = 2`, `2 + 4 = 6`, `6 + 6 = 12`, and `12 + 8 = 20`. (`8` is the Distractor if `Total` was overwritten rather than accumulated; `10` is `1 + 2 + 3 + 4` without `* 2`.)",
      },
      {
        id: "algorithms-testing-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "A programmer wants to output `\"Invalid\"` whenever an integer `Age` is outside the valid range `12` to `18` inclusive. Which condition is logically correct?",
        options: [
          "`IF Age < 12 OR Age > 18 THEN OUTPUT \"Invalid\"`",
          "`IF Age < 12 AND Age > 18 THEN OUTPUT \"Invalid\"`",
          "`IF Age > 12 AND Age < 18 THEN OUTPUT \"Invalid\"`",
          "`IF Age <= 12 OR Age >= 18 THEN OUTPUT \"Invalid\"`",
        ],
        answerIndex: 0,
        hints: [
          "Can a single number ever be `< 12` AND `> 18` at the same time?",
          "Check the extreme values `12` and `18`: they are VALID, so they must NOT trigger `\"Invalid\"`!",
        ],
        explanation:
          "An out-of-range value is either strictly below `12` **OR** strictly above `18`: **`IF Age < 12 OR Age > 18 THEN`**. Using `AND` creates an impossible condition (always `FALSE`), while `<= 12 OR >= 18` wrongly rejects the valid extreme ages `12` and `18`.",
      },
      {
        id: "algorithms-testing-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "computational-pdls",
        question:
          "Which computational thinking skill involves defining a clear, ordered, finite sequence of step-by-step instructions to solve a specific problem?",
        options: [
          "Data verification",
          "Visual checking",
          "Top-down abstraction",
          "Algorithmic thinking",
        ],
        answerIndex: 3,
        hints: [
          "Think of the skill named directly after the word *algorithm*.",
        ],
        explanation:
          "**Algorithmic thinking** defines an ordered, finite sequence of step-by-step instructions to solve a problem. A common trap is picking abstraction, which filters out unnecessary detail rather than writing ordered solution steps.",
      },
      {
        id: "algorithms-testing-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "flowcharts-pseudocode",
        question:
          "Why must flowlines connecting symbols in a CIE 0478 program flowchart always include arrowheads?",
        options: [
          "To distinguish integer variables from string variables inside process boxes",
          "To show the exact direction and order in which the algorithm steps execute",
          "To indicate that every connected box represents an external subroutine call",
          "To replace `Yes` and `No` labels on the exit branches of decision diamonds",
        ],
        answerIndex: 1,
        hints: [
          "Without arrows on lines, how do you know whether a path flows downwards or loops back upwards?",
        ],
        explanation:
          "Arrowheads on **flowlines** unambiguously show the **direction and execution order** of every step, especially where loops branch back upwards. A common mistake is thinking arrowheads replace `Yes`/`No` labels on diamonds — both arrowheads and branch labels are mandatory.",
      },
      {
        id: "algorithms-testing-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "A freezer logs five sub-zero temperatures: `-18, -7, -24, -12, -9`. A programmer initialises `MaxTemp ← 0` before looping with `IF Temp > MaxTemp THEN MaxTemp ← Temp ENDIF`. What value is output after the loop?",
        options: [
          "`0`, because every logged temperature is negative and less than `0`",
          "`-7`, because `-7` is the warmest temperature in the five readings",
          "`-24`, because `-24` has the largest numerical magnitude without its sign",
          "`-9`, because the loop keeps only the final reading stored in `Temp`",
        ],
        answerIndex: 0,
        hints: [
          "Compare each reading (`-18`, `-7`, `-24`, `-12`, `-9`) against `MaxTemp = 0`.",
          "Is any negative number strictly greater than `0`?",
        ],
        explanation:
          "Every reading is negative, so `Temp > 0` is **never `TRUE`** and `MaxTemp` remains at **`0`** — a value not even in the dataset! Many students assume `-7` will be output because it is the true maximum, overlooking the broken `MaxTemp ← 0` initialisation.",
      },
      {
        id: "algorithms-testing-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A school requires student IDs to match the template `AB1234` (two uppercase letters followed by four digits). Why is a **Length check** of `6` characters insufficient on its own?",
        options: [
          "A length check can only validate numeric integers and cannot be run on strings",
          "A length check is a manual verification method rather than an automated rule",
          "A length check rejects every code that starts with an uppercase letter",
          "A length check accepts invalid 6-character strings like `123456` or `ABCDEF`",
        ],
        answerIndex: 3,
        hints: [
          "What does a length check inspect — character positions/patterns, or only the total character count?",
          "Test `123456` against `LENGTH(ID) = 6`.",
        ],
        explanation:
          "A **Length check** only counts characters, so it would wrongly accept `123456` or `ABCDEF` because both have length `6`; enforcing two letters then four digits requires a **Format check**. Students often confuse Length check (count) with Format check (character pattern).",
      },
      {
        id: "algorithms-testing-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trace-tables-errors",
        question:
          "An algorithm inputs 5 item prices (`12, 8, 15, 6, 10`) inside a `FOR` loop, but the programmer mistakenly writes `Total ← Price` instead of `Total ← Total + Price`. What is output after the loop?",
        options: [
          "`51`, because `Total` still sums all five item prices automatically",
          "`12`, because the first price locks `Total` against later assignments",
          "`10`, because each assignment overwrites `Total` leaving only the final price",
          "`0`, because `Total` resets to zero whenever `NEXT` runs at loop end",
        ],
        answerIndex: 2,
        hints: [
          "Trace `Total` on each iteration: `12`, then `8`, then `15`, then `6`, then `10`.",
          "Does `Total ← Price` add to the previous value, or replace it completely?",
        ],
        explanation:
          "`Total ← Price` **overwrites** `Total` on every iteration rather than accumulating a running sum, so `Total` finishes holding only the last input (**`10`**). A common misconception is assuming `Total` accumulates automatically without writing `Total + Price`.",
      },
    ],
  },
  {
    id: "algorithms-testing-m2",
    title: "MCQ Paper 2 — Bubble Sort, Linear Search & Trace Table Dry-Runs",
    questions: [
      {
        id: "algorithms-testing-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "Which three pseudocode lines correctly swap the contents of `Arr[i]` and `Arr[i + 1]` during a Bubble Sort?",
        options: [
          "`Arr[i] ← Arr[i + 1]` ; `Arr[i + 1] ← Arr[i]` ; `Temp ← 0`",
          "`Arr[i] ← Arr[i + 1]` ; `Arr[i + 1] ← Temp` ; `Temp ← Arr[i]`",
          "`Temp ← Arr[i]` ; `Arr[i + 1] ← Arr[i]` ; `Arr[i] ← Temp`",
          "`Temp ← Arr[i]` ; `Arr[i] ← Arr[i + 1]` ; `Arr[i + 1] ← Temp`",
        ],
        answerIndex: 3,
        hints: [
          "Save `Arr[i]` into `Temp` BEFORE overwriting `Arr[i]`!",
          "Test with `Arr[i] = 9` and `Arr[i + 1] = 4`.",
        ],
        explanation:
          "First save `Temp ← Arr[i]` (`9`), then copy `Arr[i] ← Arr[i + 1]` (`4`), then place `Arr[i + 1] ← Temp` (`9`). Writing `Arr[i] ← Arr[i + 1]` before saving `Temp` destroys the original value of `Arr[i]`.",
      },
      {
        id: "algorithms-testing-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "An ascending Bubble Sort runs **Pass 1** on the 5-element array `[28, 14, 35, 19, 10]`. What is the state of the array immediately after **Pass 1** finishes?",
        options: [
          "`[14, 28, 35, 10, 19]`",
          "`[14, 28, 19, 10, 35]`",
          "`[10, 14, 19, 28, 35]`",
          "`[14, 19, 10, 28, 35]`",
        ],
        answerIndex: 1,
        hints: [
          "Step through adjacent pairs `(1,2)`, `(2,3)`, `(3,4)`, `(4,5)` one by one.",
          "`(28, 14)` swaps → `(28, 35)` stays → `(35, 19)` swaps → `(35, 10)` swaps.",
        ],
        explanation:
          "Tracing Pass 1: `(28,14)` swaps → `[14, 28, 35, 19, 10]`; `(28,35)` no swap; `(35,19)` swaps → `[14, 28, 19, 35, 10]`; `(35,10)` swaps → **`[14, 28, 19, 10, 35]`**. Only Pass 1 has completed, locking the largest item `35` at the end.",
      },
      {
        id: "algorithms-testing-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "How many **swaps** occur in total when sorting `[12, 5, 20, 30]` into ascending order using Bubble Sort?",
        options: ["`2`", "`3`", "`1`", "`0`"],
        answerIndex: 2,
        hints: [
          "Run Pass 1: compare `(12, 5)`, `(12, 20)`, `(20, 30)`.",
          "After `(12, 5)` swaps to `[5, 12, 20, 30]`, are any other pairs out of order?",
        ],
        explanation:
          "In Pass 1, `(12, 5)` swaps to give `[5, 12, 20, 30]`; `(12, 20)` and `(20, 30)` need no swap. Pass 2 checks `(5, 12)` and `(12, 20)` with **0 swaps**, terminating the sort. Total swaps = **`1`**.",
      },
      {
        id: "algorithms-testing-m2-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-algorithms",
        question:
          "An ascending Bubble Sort uses a Boolean `Swap` flag (`REPEAT ... UNTIL Swap = FALSE`) and shrinks `Last` by `1` each pass. If the input array of 6 elements `[4, 9, 15, 21, 33, 40]` is **already sorted**, how many passes and comparisons are executed?",
        options: [
          "`1` pass and `6` comparisons",
          "`1` pass and `5` comparisons",
          "`5` passes and `15` comparisons",
          "`0` passes and `0` comparisons",
        ],
        answerIndex: 1,
        hints: [
          "Can the algorithm know the array is sorted without checking adjacent pairs once?",
          "With 6 elements, how many adjacent pairs `(Arr[i], Arr[i+1])` exist in Pass 1?",
        ],
        explanation:
          "Pass 1 sets `Swap ← FALSE` and compares the **`5` adjacent pairs** (`i = 1` to `5`). None swap, so `Swap` remains `FALSE` and `UNTIL Swap = FALSE` stops immediately after **`1` pass and `5` comparisons**.",
      },
      {
        id: "algorithms-testing-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "A 1D array `Items[1:6]` holds `[\"Pen\", \"Book\", \"Ruler\", \"Glue\", \"Tape\", \"Clip\"]`. A Linear Search looks for `\"Glue\"`, comparing `Items[Index] = \"Glue\"` starting at `Index ← 1` and stopping immediately when found. How many comparisons are made?",
        options: ["`6`", "`5`", "`4`", "`3`"],
        answerIndex: 2,
        hints: [
          "Check `Index = 1` (`\"Pen\"`), `2` (`\"Book\"`), `3` (`\"Ruler\"`), `4` (`\"Glue\"`).",
          "Because Linear Search uses a `Found` flag, it stops as soon as `Items[4] = \"Glue\"` is `TRUE`!",
        ],
        explanation:
          "The algorithm tests `Items[1]`, `Items[2]`, `Items[3]`, and `Items[4]`. On the **4th comparison**, `Items[4] = \"Glue\"` is `TRUE`, setting `Found ← TRUE` and exiting the loop immediately without testing indices 5 or 6.",
      },
      {
        id: "algorithms-testing-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trace-tables-errors",
        question:
          "Trace this CIE pseudocode:\n`X ← 25`\n`Step ← 0`\n`REPEAT`\n`  X ← X - 7`\n`  Step ← Step + 1`\n`UNTIL X < 5`\n`OUTPUT X, \", \", Step`\nWhat is the exact output?",
        options: [
          "`11, 2`",
          "`-3, 4`",
          "`4, 3`",
          "`4, 4`",
        ],
        answerIndex: 2,
        hints: [
          "Subtract `7` on each iteration and test `X < 5` at `UNTIL`.",
          "Iter 1: `X = 18, Step = 1`; Iter 2: `X = 11, Step = 2`; Iter 3: `X = 4, Step = 3`.",
        ],
        explanation:
          "Start `X = 25, Step = 0`. Iter 1: `X = 18, Step = 1` (`18 < 5` FALSE). Iter 2: `X = 11, Step = 2` (`11 < 5` FALSE). Iter 3: `X = 4, Step = 3` (`4 < 5` TRUE → loop stops!). Output is **`4, 3`**.",
      },
      {
        id: "algorithms-testing-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trace-tables-errors",
        question:
          "Trace this algorithm with the input sequence `6, -2, 9, 0, 4`:\n`Sum ← 0`\n`INPUT N`\n`WHILE N <> 0 DO`\n`  IF N > 0 THEN`\n`    Sum ← Sum + N`\n`  ENDIF`\n`  INPUT N`\n`ENDWHILE`\n`OUTPUT Sum`",
        options: ["`15`", "`19`", "`13`", "`17`"],
        answerIndex: 0,
        hints: [
          "`0` is a rogue/sentinel value that terminates `WHILE N <> 0 DO`!",
          "Is `4` (after `0`) ever read, and is `-2` added to `Sum`?",
        ],
        explanation:
          "First `N = 6` (`> 0` → `Sum = 6`). Next `N = -2` (`> 0` FALSE → `Sum` stays `6`). Next `N = 9` (`> 0` → `Sum = 15`). Next `N = 0` → `WHILE N <> 0` becomes `FALSE`, terminating the loop immediately before `4` is ever read! Output is **`15`**.",
      },
      {
        id: "algorithms-testing-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A library checkout system calculates the 13th digit of an ISBN book code from the first 12 digits to detect if two adjacent digits were accidentally swapped when typed. Which validation check is this?",
        options: ["Check digit", "Length check", "Range check", "Format check"],
        answerIndex: 0,
        hints: [
          "Which check appends a mathematically calculated extra digit to a numeric code?",
          "ISBN-13 and Modulo-11 barcodes use this check to catch mistyped or transposed digits.",
        ],
        explanation:
          "A **Check digit** is calculated from the preceding digits using a modulo weighting algorithm (such as ISBN-13 or Modulo-11) and detects mistyped digits and transposition errors.",
      },
      {
        id: "algorithms-testing-m2-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "validation-verification-testing",
        question:
          "An online checkout refuses to proceed because the 'Delivery Postcode' box has been left completely empty. Which validation check triggered this error?",
        options: ["Length check", "Presence check", "Type check", "Range check"],
        answerIndex: 1,
        hints: ["Which check simply verifies that a required field is not blank?"],
        explanation:
          "A **Presence check** ensures that a mandatory field has not been left blank/empty (`Postcode <> \"\"`).",
      },
      {
        id: "algorithms-testing-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A clerk types an invoice total from a paper receipt onto a computer screen, then carefully reads the screen side-by-side against the paper receipt before clicking 'Save'. What check is the clerk performing?",
        options: [
          "Range check (validation)",
          "Double entry (verification)",
          "Type check (validation)",
          "Visual check (verification)",
        ],
        answerIndex: 3,
        hints: [
          "The human is comparing the displayed data against the original source document.",
          "Is that validation or verification?",
        ],
        explanation:
          "Manually comparing on-screen data against the original paper source document is a **Visual check** (also called a screen check), which is a method of **verification**.",
      },
      {
        id: "algorithms-testing-m2-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "Examine this buggy pseudocode intended to count how many of 10 input temperatures exceed `30`:\n`1  FOR i ← 1 TO 10`\n`2    Hot ← 0`\n`3    INPUT Temp`\n`4    IF Temp > 30 THEN Hot ← Hot + 1 ENDIF`\n`5  NEXT i`\n`6  OUTPUT Hot`\nIf the last two inputs (9th and 10th) are `35` and `22`, what does Line 6 actually output?",
        options: [
          "`1`",
          "`10`",
          "The total count of inputs above `30`",
          "`0`",
        ],
        answerIndex: 3,
        hints: [
          "Look closely at Line 2 (`Hot ← 0`) — it is INSIDE the `FOR` loop!",
          "On iteration `i = 10`, `Hot` is reset to `0` and `Temp = 22` is tested.",
        ],
        explanation:
          "Because `Hot ← 0` is mistakenly placed **inside** the loop on Line 2, `Hot` is wiped back to `0` at the start of every single iteration! On the 10th (final) iteration, `Hot` becomes `0`, `Temp = 22` is not `> 30`, so `Hot` finishes at **`0`**.",
      },
      {
        id: "algorithms-testing-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "computational-pdls",
        question:
          "What does a **structure diagram** show during the Design stage of the PDLC?",
        options: [
          "The physical wiring between the CPU registers and RAM.",
          "A dry-run table of variable values for each test input.",
          "The top-down hierarchical breakdown of a system into sub-systems and modules.",
          "The step-by-step sequence of loops and `Yes`/`No` decision diamonds.",
        ],
        answerIndex: 2,
        hints: [
          "Think of a tree chart with the main system at the top and smaller modules branching underneath.",
          "It visualises decomposition rather than step-by-step loop arrows.",
        ],
        explanation:
          "A **structure diagram** shows the **top-down hierarchical decomposition** of a system into sub-systems and sub-sub-systems. Loops and decision diamonds belong to flowcharts, while variable dry-runs belong to trace tables.",
      },
      {
        id: "algorithms-testing-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "flowcharts-pseudocode",
        question:
          "Why will a candidate lose marks on a CIE 0478 flowchart if they draw a Decision diamond `Count = 20?` with two exit arrows but no text next to the arrows?",
        options: [
          "Without `Yes`/`No` (or `True`/`False`) labels, it is impossible to tell which branch executes when the condition holds.",
          "Decision diamonds in CIE 0478 flowcharts are only permitted to have a single exit arrow leaving the bottom corner.",
          "Flowchart decision diamonds cannot contain numeric constants like `20` and must compare text strings instead.",
          "Counter variables such as `Count` must only be tested inside rounded terminator ovals rather than diamonds.",
        ],
        answerIndex: 0,
        hints: [
          "How does someone dry-running your flowchart know which path corresponds to `Count = 20` being true?",
          "Every Decision diamond requires two clearly labelled exit branches (`Yes`/`No` or `True`/`False`).",
        ],
        explanation:
          "Every Decision diamond has two exit paths — one for true and one for false — so **both exit arrows must be clearly labelled** (`Yes`/`No` or `True`/`False`) to make control flow unambiguous.",
      },
      {
        id: "algorithms-testing-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "Trace this algorithm carefully:\n`A ← 3`\n`B ← 1`\n`WHILE A <= 9 DO`\n`  B ← B * 2`\n`  A ← A + 3`\n`ENDWHILE`\n`OUTPUT A, \"-\", B`\nWhat is output?",
        options: [
          "`9-8`",
          "`12-8`",
          "`9-4`",
          "`12-16`",
        ],
        answerIndex: 1,
        hints: [
          "Track `(A, B)` before each `WHILE A <= 9` check.",
          "Start `(3, 1)` → `(6, 2)` → `(9, 4)` → `9 <= 9` is STILL TRUE! Run one more iteration.",
        ],
        explanation:
          "Start `A = 3, B = 1`. Iter 1 (`3 <= 9`): `B = 2, A = 6`. Iter 2 (`6 <= 9`): `B = 4, A = 9`. Iter 3 (`9 <= 9` is TRUE!): `B = 8, A = 12`. Now `12 <= 9` is FALSE, so the loop exits and outputs **`12-8`**.",
      },
      {
        id: "algorithms-testing-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A password field requires between `8` and `16` characters inclusive. A tester enters a 7-character password `\"sun2026\"` and an 8-character password `\"moon2026\"`. What category of test data is this pair?",
        options: [
          "Boundary test data",
          "Extreme test data",
          "Normal test data",
          "Verification test data",
        ],
        answerIndex: 0,
        hints: [
          "Count the lengths: `7` characters (just rejected) and `8` characters (smallest accepted).",
          "One rejected adjacent value + one accepted extreme value = ?",
        ],
        explanation:
          "Lengths `7` (rejected, 1 below minimum) and `8` (accepted, minimum extreme) form the **lower boundary test data pair** for the `8..16` length check. Extreme data alone would be lengths `8` and `16` (both accepted).",
      },
      {
        id: "algorithms-testing-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "computational-pdls",
        question:
          "Both **structure diagrams** and **flowcharts** are produced during the Design stage of the PDLC. Which feature is shown explicitly by a **flowchart** but NOT by a **structure diagram**?",
        options: [
          "The top-down hierarchy showing parent systems split into child modules",
          "The names of the major sub-systems that make up the overall application",
          "The exact step-by-step execution sequence, loops, and `Yes`/`No` branches",
          "The division of a large project into independent teams during planning",
        ],
        answerIndex: 2,
        hints: [
          "Think about what a tree of boxes shows versus what diamonds and arrows show.",
          "Does a structure diagram display decision diamonds or loop-back arrows?",
        ],
        explanation:
          "A **flowchart** models exact **step-by-step control flow** including loops and `Yes`/`No` decision branches, whereas a **structure diagram** only displays the top-down hierarchical decomposition of modules. A frequent trap is confusing the hierarchical parent-child tree of a structure diagram with sequential execution arrows.",
      },
      {
        id: "algorithms-testing-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "flowcharts-pseudocode",
        question:
          "Which statement uses **strictly valid CIE 0478 pseudocode syntax** to apply a 10% discount whenever `Qty` is at least `10` AND `Member` equals `TRUE`?",
        options: [
          "`if Qty >= 10 and Member == TRUE then Price = Cost * 0.9 endif`",
          "`IF Qty >= 10 AND Member ← TRUE THEN Price = Cost * 0.9 ENDIF`",
          "`IF Qty => 10 AND Member = TRUE THEN Price ← Cost * 0.9 END`",
          "`IF Qty >= 10 AND Member = TRUE THEN Price ← Cost * 0.9 ENDIF`",
        ],
        answerIndex: 3,
        hints: [
          "In CIE 0478 pseudocode, keywords and Boolean operators are UPPERCASE, `=` tests equality, and `←` assigns values.",
          "Check every operator (`>=`, `=`, `←`) and closing keyword (`ENDIF`) carefully.",
        ],
        explanation:
          "Official CIE 0478 pseudocode uses **UPPERCASE keywords** (`IF`, `AND`, `THEN`, `ENDIF`), **`=`** for equality comparison (`Member = TRUE`), and **`←`** for assignment (`Price ← Cost * 0.9`). Common traps include using Python's `==` for equality, writing `←` inside a condition, or writing `=>` instead of `>=`.",
      },
      {
        id: "algorithms-testing-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "An array holds `Arr[1] = 24` and `Arr[2] = 11`. A student tries to swap them WITHOUT a `Temp` variable by writing `Arr[1] ← Arr[2]` followed by `Arr[2] ← Arr[1]`. What do `Arr[1]` and `Arr[2]` hold afterwards?",
        options: [
          "`Arr[1] = 11` and `Arr[2] = 24`",
          "`Arr[1] = 11` and `Arr[2] = 11`",
          "`Arr[1] = 24` and `Arr[2] = 24`",
          "`Arr[1] = 0` and `Arr[2] = 11`",
        ],
        answerIndex: 1,
        hints: [
          "Execute line 1 first: `Arr[1] ← Arr[2]` copies `11` into `Arr[1]`.",
          "Now when line 2 runs (`Arr[2] ← Arr[1]`), what value is currently inside `Arr[1]`?",
        ],
        explanation:
          "Line 1 overwrites `Arr[1]` with `11`, destroying the original `24`. Line 2 then copies `Arr[1]` (`11`) back into `Arr[2]`, leaving **`Arr[1] = 11` and `Arr[2] = 11`**. Students often assume both lines happen simultaneously rather than sequentially, forgetting why `Temp ← Arr[1]` is essential.",
      },
      {
        id: "algorithms-testing-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A customer accidentally writes the wrong phone number on a paper booking form. A clerk copies it into the computer using **double entry** and a **visual check**. Why is the wrong number still stored?",
        options: [
          "Verification only checks accurate copying from the source, not whether the source document itself was correct",
          "Double entry and visual checks are automated validation checks that ignore telephone numbers completely",
          "Verification only inspects alphabetic text fields and skips numeric strings such as phone numbers",
          "Using double entry and a visual check together cancels out both checks and disables error alerts",
        ],
        answerIndex: 0,
        hints: [
          "Did the clerk make a transcription error when copying from the paper form?",
          "Can verification tell if the original paper form had a mistake on it?",
        ],
        explanation:
          "**Verification** only confirms that data was **copied accurately** from the source document without transcription error — if the paper source itself contains a wrong phone number, copying it faithfully passes both double entry and visual check! A common misconception is believing verification guarantees factual truth of source data.",
      },
      {
        id: "algorithms-testing-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "Dry-run this validation routine with input sequence `-4, 120, 101, 85`:\n`ErrCount ← 0`\n`REPEAT`\n`  INPUT Mark`\n`  IF Mark < 0 OR Mark > 100 THEN`\n`    OUTPUT \"Error\"`\n`    ErrCount ← ErrCount + 1`\n`  ENDIF`\n`UNTIL Mark >= 0 AND Mark <= 100`\n`OUTPUT ErrCount, \":\", Mark`\nWhat is the final line output?",
        options: [
          "`2:85`",
          "`3:101`",
          "`4:85`",
          "`3:85`",
        ],
        answerIndex: 3,
        hints: [
          "Test each input against `Mark < 0 OR Mark > 100`: `-4`, `120`, `101`, `85`.",
          "Notice `101 > 100` is `TRUE` (invalid!), whereas `85` satisfies `>= 0 AND <= 100` (valid, ends loop).",
        ],
        explanation:
          "`-4` (< 0) increments `ErrCount` to `1`; `120` (> 100) increments `ErrCount` to `2`; `101` (> 100) increments `ErrCount` to `3`; finally `85` is valid (`>= 0 AND <= 100`), exiting the loop and outputting **`3:85`**. A frequent error is treating `101` as accepted or incrementing `ErrCount` on the valid input `85` to get `4:85`.",
      },
    ],
  },
  {
    id: "algorithms-testing-m3",
    title: "MCQ Paper 3 — Exam Traps, Bug Hunting & Multi-Step Algorithms",
    questions: [
      {
        id: "algorithms-testing-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A customer orders `3` laptops online, accidentally types `33` into the quantity box (where the shop's range check allows `1` to `50`), and skips reading the order summary screen. Why is `33` accepted?",
        options: [
          "Because `33` is reasonable within `1..50`, and validation cannot detect whether valid-looking data is accurate.",
          "Because verification was used instead of validation, and verification accepts any integer typed by a user.",
          "Because a presence check always overrides a range check whenever a non-blank value is entered into a form.",
          "Because range checks in CIE algorithms only validate text string lengths rather than numeric integer values.",
        ],
        answerIndex: 0,
        hints: [
          "Does `33` satisfy `1 <= Qty AND Qty <= 50`?",
          "Remember the golden CIE rule: validation checks reasonableness, NOT accuracy!",
        ],
        explanation:
          "`33` lies inside `1..50` and is an integer, so it is **reasonable** and passes validation! Validation **cannot** know the customer meant `3` — catching that transcription slip required a **visual check (verification)** on the order summary.",
      },
      {
        id: "algorithms-testing-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-algorithms",
        question:
          "An array of `4` numbers `[40, 30, 20, 10]` (reverse order) is sorted into ascending order using Bubble Sort with shrinking `Last` (`3`, then `2`, then `1`). How many **total swaps** take place across the entire sort?",
        options: ["`3`", "`4`", "`12`", "`6`"],
        answerIndex: 3,
        hints: [
          "Pass 1 bubbles `40` to index 4 (`3` swaps → `[30, 20, 10, 40]`).",
          "Pass 2 bubbles `30` to index 3 (`2` swaps → `[20, 10, 30, 40]`), and Pass 3 swaps `(20, 10)` (`1` swap).",
        ],
        explanation:
          "Pass 1 makes `3` swaps (`[30, 20, 10, 40]`), Pass 2 makes `2` swaps (`[20, 10, 30, 40]`), and Pass 3 makes `1` swap (`[10, 20, 30, 40]`). Total swaps = `3 + 2 + 1 =` **`6`** (which matches `n(n − 1)/2 = 4 × 3 / 2 = 6`).",
      },
      {
        id: "algorithms-testing-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "computational-pdls",
        question:
          "During testing, a programmer discovers that users need to enter half-day bookings (`0.5`), which the original integer design rejected. The programmer returns to update the requirements and pseudocode before modifying the code. What property of the PDLC does this illustrate?",
        options: [
          "Abstraction removes the need for the Coding stage by generating executable programs directly from test data.",
          "Testing always happens before Analysis in the PDLC so user requirements are decided after finding bugs.",
          "The PDLC is iterative, cycling back to earlier stages when testing reveals issues or new requirements.",
          "Decomposition locks all sub-systems permanently so requirements cannot be changed once Design finishes.",
        ],
        answerIndex: 2,
        hints: [
          "Think of the feedback loop arrow from Testing back to Analysis/Design.",
          "Repeating cycles to refine earlier stages is called *iterative* development.",
        ],
        explanation:
          "The Program Development Life Cycle is **iterative**: findings during Coding or Testing routinely feed back into Analysis and Design to refine specifications and algorithms.",
      },
      {
        id: "algorithms-testing-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A validation rule accepts integer ages from `18` to `65` inclusive. A student tests the program with `\"twenty\"`. Which category of test data is `\"twenty\"`?",
        options: [
          "Boundary test data",
          "Extreme test data",
          "Normal test data",
          "Abnormal (erroneous) data",
        ],
        answerIndex: 3,
        hints: [
          "The program expects an integer (`18..65`), not alphabetic text.",
          "Should `\"twenty\"` be accepted or rejected?",
        ],
        explanation:
          "`\"twenty\"` is of the wrong data type (string instead of integer) and must be **rejected**, making it **Abnormal (erroneous) test data**.",
      },
      {
        id: "algorithms-testing-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "How many numbers are input by the user when this pseudocode runs?\n`Count ← 0`\n`REPEAT`\n`  INPUT Value`\n`  Count ← Count + 1`\n`UNTIL Count > 5`",
        options: ["`4`", "`6`", "`5`", "`7`"],
        answerIndex: 1,
        hints: [
          "Trace `Count` after each `INPUT`: after 1st input `Count = 1`; after 5th input `Count = 5`.",
          "Is `5 > 5` `TRUE` or `FALSE`?",
        ],
        explanation:
          "After the 5th input, `Count` becomes `5`. The check `Count > 5` (`5 > 5`) is still **`FALSE`**, so the `REPEAT..UNTIL` loop runs a **6th time**! After the 6th input, `Count = 6`, making `6 > 5` `TRUE`. Thus **`6`** values are input (classic off-by-one bug when `UNTIL Count = 5` was intended!).",
      },
      {
        id: "algorithms-testing-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "To modify an ascending Bubble Sort so that it sorts an array into **descending** order (largest to smallest), which single change is needed?",
        options: [
          "Change the comparison `IF Arr[Index] > Arr[Index + 1]` to `IF Arr[Index] < Arr[Index + 1]`.",
          "Start `Index` at `0` instead of `1`.",
          "Change `Swap ← FALSE` to `Swap ← TRUE` at the start of each pass.",
          "Remove the `Temp` variable from the swap routine.",
        ],
        answerIndex: 0,
        hints: [
          "In descending order, when are two neighbours `Arr[Index]` and `Arr[Index + 1]` in the WRONG order?",
          "When the left item is smaller than the right item!",
        ],
        explanation:
          "Swapping whenever **`Arr[Index] < Arr[Index + 1]`** moves larger values left and bubbles smaller values toward the end of the array, sorting in **descending** order.",
      },
      {
        id: "algorithms-testing-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "flowcharts-pseudocode",
        question:
          "A flowchart starts with `N ← 1`, enters an output box `OUTPUT N`, then `N ← N + 2`, and hits a diamond `N > 7?` whose `No` arrow loops back to `OUTPUT N` and `Yes` arrow goes to `STOP`. What sequence of numbers is output?",
        options: [
          "`3, 5, 7, 9`",
          "`1, 3, 5, 7, 9`",
          "`1, 3, 5`",
          "`1, 3, 5, 7`",
        ],
        answerIndex: 3,
        hints: [
          "Notice `OUTPUT N` happens BEFORE `N ← N + 2`!",
          "After printing `7`, `N` becomes `9`, and `9 > 7` is `Yes` → `STOP`.",
        ],
        explanation:
          "1st pass: outputs `1`, `N` becomes `3` (`3 > 7` No). 2nd pass: outputs `3`, `N` becomes `5` (`5 > 7` No). 3rd pass: outputs `5`, `N` becomes `7` (`7 > 7` is FALSE/No!). 4th pass: outputs `7`, `N` becomes `9` (`9 > 7` Yes → STOP). Exact output: **`1, 3, 5, 7`**.",
      },
      {
        id: "algorithms-testing-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "Which pair of validation checks would BOTH be needed to ensure a student's 'Year Group' input is not left blank AND is an integer between `7` and `13`?",
        options: [
          "Format check and Double entry",
          "Length check and Check digit",
          "Presence check and Range check",
          "Visual check and Range check",
        ],
        answerIndex: 2,
        hints: [
          "'Not left blank' maps to one specific check; 'between 7 and 13' maps to another.",
          "Eliminate any choice containing verification methods (Double entry, Visual check)!",
        ],
        explanation:
          "Ensuring the field is not blank requires a **Presence check**, and ensuring the integer lies between `7` and `13` requires a **Range check** (alongside a **Type check** for integer). Double entry and Visual check are verification, not validation.",
      },
      {
        id: "algorithms-testing-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "Dry-run this pseudocode on the 1D array `Scores = [12, 19, 8, 25, 19]` (1-indexed, indices 1 to 5):\n`M ← Scores[1]`\n`C ← 0`\n`FOR i ← 1 TO 5`\n`  IF Scores[i] >= M THEN`\n`    M ← Scores[i]`\n`    C ← C + 1`\n`  ENDIF`\n`NEXT i`\n`OUTPUT M, \":\", C`\nWhat is output?",
        options: [
          "`25:2`",
          "`19:3`",
          "`25:3`",
          "`25:4`",
        ],
        answerIndex: 2,
        hints: [
          "Start at `i = 1`! Since `M` starts as `Scores[1]` (`12`), what does `Scores[1] >= M` (`12 >= 12`) do on `i = 1`?",
          "Trace `i = 1..5`: `12 >= 12` (T), `19 >= 12` (T), `8 >= 19` (F), `25 >= 19` (T), `19 >= 25` (F).",
        ],
        explanation:
          "Initial `M = 12, C = 0`. `i=1`: `12 >= 12` TRUE → `M = 12, C = 1`. `i=2`: `19 >= 12` TRUE → `M = 19, C = 2`. `i=3`: `8 >= 19` FALSE. `i=4`: `25 >= 19` TRUE → `M = 25, C = 3`. `i=5`: `19 >= 25` FALSE. Output is **`25:3`**.",
      },
      {
        id: "algorithms-testing-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "Why do we include `Last ← Last - 1` at the end of each outer pass in an optimised ascending Bubble Sort?",
        options: [
          "Because `FOR` loops in CIE pseudocode cannot iterate with a fixed constant upper bound once an array exceeds ten items.",
          "Because each pass places the next largest unsorted element into its final position at the end of the array, avoiding redundant comparisons.",
          "Because the first element at index 1 is always guaranteed to reach its final sorted position after Pass 1 finishes.",
          "Because Linear Search automatically takes over sorting the remaining elements once half of the array has been swapped.",
        ],
        answerIndex: 1,
        hints: [
          "Where does the largest value in the array end up after Pass 1?",
          "At the final index! And after Pass 2, the second-largest sits right before it.",
        ],
        explanation:
          "Each complete pass bubbles the largest remaining unsorted item to the rightmost unsorted slot. Decrementing `Last` skips re-comparing elements at the tail that are already locked in their final sorted positions.",
      },
      {
        id: "algorithms-testing-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "computational-pdls",
        question:
          "Which statement best explains an advantage of **decomposition** when developing a large software project?",
        options: [
          "Different programmers can develop and test separate sub-systems concurrently, reducing development time and isolating bugs.",
          "Breaking a system into sub-systems completely eliminates the need for any testing or maintenance stage in the PDLC.",
          "Modularising code automatically encrypts stored user passwords and sensitive records inside the application database.",
          "Dividing tasks into separate subroutines converts high-level source code directly into binary machine code without translation.",
        ],
        answerIndex: 0,
        hints: [
          "Think about teamwork, modular subroutines, and easier debugging.",
          "Splitting one big program into sub-systems lets multiple developers work in parallel.",
        ],
        explanation:
          "**Decomposition** splits the system into independent modules so teams can code and module-test sub-systems in parallel, reuse subroutines, and locate errors much faster.",
      },
      {
        id: "algorithms-testing-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "validation-verification-testing",
        question:
          "A programmer writes `IF Score > 0 AND Score < 50 THEN OUTPUT \"Accepted\"` when the specification actually required integers from **`0` to `50` inclusive**. Which test data category is specifically designed to expose this `<` vs `<=` bug?",
        options: [
          "Normal test data lying safely inside the range (such as `25`)",
          "Large abnormal numbers far outside the range (such as `999`)",
          "Extreme / Boundary test data at the limits (such as `0` and `50`)",
          "Abnormal string test data of the wrong type (such as `\"fifty\"`)",
        ],
        answerIndex: 2,
        hints: [
          "Does `25` pass `Score > 0 AND Score < 50`? Yes! Does `999` get rejected? Yes!",
          "Which exact numbers fail `Score > 0 AND Score < 50` even though the specification says they MUST be accepted?",
        ],
        explanation:
          "Normal data (`25`) is accepted and obvious abnormal data (`999`, `\"fifty\"`) is rejected, hiding the bug! Testing **extreme / boundary values** (`0` and `50`) immediately catches the defect because `0 > 0` and `50 < 50` evaluate to `FALSE`, wrongly rejecting both valid edge values.",
      },
      {
        id: "algorithms-testing-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trace-tables-errors",
        question:
          "In a CIE 0478 trace table, an algorithm executes `Total ← Total + Price` inside a loop, and only executes `OUTPUT Total` **after** `NEXT Count`. When completing the `OUTPUT` column of the trace table, what should you write?",
        options: [
          "Write `TRUE` on every row where `Total` increases.",
          "Leave `OUTPUT` blank during the loop rows and write only the final value of `Total` on the step where `OUTPUT Total` executes.",
          "Write the running value of `Total` in the `OUTPUT` column on every row of the loop.",
          "Write `\"Total = \"` followed by every intermediate sum.",
        ],
        answerIndex: 1,
        hints: [
          "Does `Total ← Total + Price` print anything to the screen, or only update RAM?",
          "Only write in the `OUTPUT` column when an actual `OUTPUT` instruction runs!",
        ],
        explanation:
          "The `OUTPUT` column records **only** values actually displayed by `OUTPUT` (or `PRINT`) instructions. Since `OUTPUT Total` sits after `NEXT Count`, `OUTPUT` stays blank during the loop and displays the single final total at the end.",
      },
      {
        id: "algorithms-testing-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-algorithms",
        question:
          "Examine this Linear Search snippet on `Names[1:100]`:\n`Found ← FALSE`\n`FOR i ← 1 TO 100`\n`  IF Names[i] = Target THEN`\n`    Found ← TRUE`\n`  ELSE`\n`    Found ← FALSE`\n`  ENDIF`\n`NEXT i`\nWhy is the `ELSE Found ← FALSE` branch a serious logic error?",
        options: [
          "Resetting `Found` inside the `ELSE` branch causes an infinite loop that prevents `i` from ever reaching `100`.",
          "If `Target` is found at e.g. `Names[12]` and `Names[100]` does not match `Target`, later iterations overwrite `Found` back to `FALSE`!",
          "`FOR` loops in CIE pseudocode cannot legally contain nested `IF..THEN..ELSE` selection blocks inside the loop body.",
          "A search flag such as `Found` must always be declared as an `INTEGER` counter rather than a `BOOLEAN` variable.",
        ],
        answerIndex: 1,
        hints: [
          "Suppose `Names[1] = Target`, so `Found` becomes `TRUE` on `i = 1`.",
          "What happens on `i = 2` when `Names[2] <> Target`?",
        ],
        explanation:
          "Because the `FOR` loop continues all the way to `100` and resets `Found ← FALSE` whenever `Names[i] <> Target`, `Found` ends up `TRUE` **only** if `Names[100] = Target`! Removing `ELSE Found ← FALSE` (or using a `REPEAT..UNTIL Found = TRUE OR i > 100` loop) fixes the bug.",
      },
      {
        id: "algorithms-testing-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "Trace this CIE pseudocode with input `N = 47`:\n`Q ← 0`\n`WHILE N >= 10 DO`\n`  N ← N - 10`\n`  Q ← Q + 1`\n`ENDWHILE`\n`OUTPUT Q, \":\", N`\nWhat is output?",
        options: [
          "`4:7`",
          "`5:-3`",
          "`4:17`",
          "`7:4`",
        ],
        answerIndex: 0,
        hints: [
          "Each iteration subtracts `10` from `N` and adds `1` to `Q` while `N >= 10`.",
          "`(47, 0)` → `(37, 1)` → `(27, 2)` → `(17, 3)` → `(7, 4)`. Is `7 >= 10`?",
        ],
        explanation:
          "Subtracting `10` four times reduces `N` from `47` → `37` → `27` → `17` → `7` while incrementing `Q` to `4`. Now `7 >= 10` is `FALSE`, so the loop stops and outputs **`4:7`** (computing quotient `47 DIV 10 = 4` and remainder `47 MOD 10 = 7`!).",
      },
      {
        id: "algorithms-testing-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "computational-pdls",
        question:
          "During the **Coding** stage of the CIE Program Development Life Cycle, which testing activity is carried out as each individual routine is written?",
        options: [
          "Creating the initial requirements specification through client interviews",
          "Drawing top-down structure diagrams before choosing a programming language",
          "Final acceptance signing of the completed software without running code",
          "Iterative module testing of each subroutine to confirm it works cleanly",
        ],
        answerIndex: 3,
        hints: [
          "Programmers do not wait until the entire system is finished to test a single subroutine.",
          "Look at the CIE Coding stage tasks: writing source code and testing each routine repeatedly.",
        ],
        explanation:
          "During **Coding**, programmers write source code and perform **iterative module testing** as each subroutine is developed. Students often think zero testing occurs until the final Testing stage, forgetting that individual modules are iteratively tested during Coding.",
      },
      {
        id: "algorithms-testing-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "flowcharts-pseudocode",
        question:
          "When reading an unfamiliar CIE 0478 flowchart, how can you tell visually whether a **Decision diamond** creates an **iteration (loop)** rather than a **selection (`IF..ELSE`)**?",
        options: [
          "An iteration diamond uses a double-barred rectangle instead of a rhombus",
          "An iteration diamond leaves both outgoing flowlines completely unlabelled",
          "An iteration diamond has an exit arrow looping back upwards to an earlier step",
          "An iteration diamond always connects directly to a rounded `STOP` terminator",
        ],
        answerIndex: 2,
        hints: [
          "Trace the direction of the arrows leaving the diamond in a loop vs an `IF..ELSE` branch.",
          "In selection, both branches flow downward and rejoin; what does a loop arrow do?",
        ],
        explanation:
          "In a flowchart, **iteration** is recognisable because one exit arrow from a Decision diamond loops **back upwards** to repeat earlier steps, whereas in **selection** both branches progress downward without looping back. A common trap is assuming loops use a different shape rather than a Decision diamond.",
      },
      {
        id: "algorithms-testing-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-algorithms",
        question:
          "In an optimised ascending Bubble Sort (`REPEAT ... UNTIL Swap = FALSE OR Last = 0`), what happens if the line `Swap ← FALSE` is placed **before** `REPEAT` instead of **inside** `REPEAT`?",
        options: [
          "Once any swap sets `Swap ← TRUE`, early exit stops working and passes continue until `Last = 0`",
          "The inner `FOR` loop executes zero times because `Swap` starts out equal to `FALSE`",
          "Every element in the array becomes overwritten with the value stored in `Temp`",
          "The algorithm sorts the array into descending order instead of ascending order",
        ],
        answerIndex: 0,
        hints: [
          "Suppose Pass 1 performs a swap, setting `Swap ← TRUE`.",
          "If `Swap ← FALSE` is never executed again inside `REPEAT`, can `Swap = FALSE` ever become `TRUE`?",
        ],
        explanation:
          "If `Swap ← FALSE` is placed outside `REPEAT`, the very first swap sets `Swap ← TRUE` permanently, so `Swap = FALSE` never triggers and early exit is disabled (running all passes until `Last = 0`). A common misconception is thinking `Swap` automatically resets at the end of each `FOR` loop.",
      },
      {
        id: "algorithms-testing-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "validation-verification-testing",
        question:
          "A laboratory freezer controller accepts whole-degree temperatures from `-25` to `-10` inclusive. Which pair is the **lower boundary** test data pair for this range?",
        options: [
          "`-25` (accepted) and `-24` (rejected)",
          "`-25` (accepted) and `-10` (accepted)",
          "`-10` (accepted) and `-9` (rejected)",
          "`-26` (rejected) and `-25` (accepted)",
        ],
        answerIndex: 3,
        hints: [
          "On a number line, which integer is `1` degree colder (smaller) than `-25`?",
          "Watch negative signs: `-24` is INSIDE `-25..-10`, while `-26` is strictly BELOW `-25`!",
        ],
        explanation:
          "The smallest accepted extreme value is **`-25`** and the adjacent rejected integer strictly below it is **`-26`**, making **`-26` (rejected) and `-25` (accepted)** the lower boundary pair. A classic exam trap with negative ranges is picking `-24` (which is actually inside the valid range!) or confusing `-25, -10` (extreme data) with boundary data.",
      },
      {
        id: "algorithms-testing-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "Dry-run this algorithm when the **very first** user input is `-999`:\n`Count ← 0`\n`INPUT Val`\n`WHILE Val <> -999 DO`\n`  Count ← Count + 1`\n`  INPUT Val`\n`ENDWHILE`\n`OUTPUT Count`\nWhat is output?",
        options: [
          "`1`, because every CIE loop must execute its body at least once",
          "`0`, because `WHILE` tests `Val <> -999` before entering the loop body",
          "`-999`, because `Val` is automatically printed when the sentinel matches",
          "No output, because the loop enters an infinite wait for another input",
        ],
        answerIndex: 1,
        hints: [
          "Check `WHILE Val <> -999 DO` when `Val = -999`.",
          "Does a `WHILE` loop test its condition BEFORE or AFTER running the body?",
        ],
        explanation:
          "Because `WHILE` is a **pre-condition** loop, `-999 <> -999` evaluates to `FALSE` immediately, skipping the loop body completely and outputting **`0`**. Students often confuse `WHILE` with `REPEAT..UNTIL` (a post-condition loop that always executes at least once) and wrongly choose `1`.",
      },
    ],
  },
  {
    id: "algorithms-testing-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        id: "algorithms-testing-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "computational-pdls",
        question:
          "A software engineer uses **abstraction** when building a flight simulator to train pilots on take-off and landing. Which detail would be **filtered out** as unnecessary?",
        options: [
          "Crosswind speed and direction across the airport runway",
          "Exact runway coordinates and elevation above sea level",
          "Passenger meal choices and cabin carpet colours",
          "Cockpit instrument readings and throttle control inputs",
        ],
        answerIndex: 2,
        hints: [
          "Abstraction removes details that have no effect on solving the core problem (flying the plane).",
        ],
        explanation:
          "**Abstraction** keeps essential flight factors (wind speed, runway coordinates, cockpit controls) while removing irrelevant clutter such as **passenger meal choices and cabin carpet colours**. A common error is filtering out critical simulation inputs like wind speed or coordinates.",
      },
      {
        id: "algorithms-testing-m4-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "computational-pdls",
        question:
          "When programmers move from a top-down **structure diagram** into the **Coding** stage, what do the individual module boxes map to most directly in a high-level programming language?",
        options: [
          "Subroutines such as procedures and functions",
          "Single-character string constants and literals",
          "Boundary and abnormal test data values",
          "Flowchart decision diamonds and arrowheads",
        ],
        answerIndex: 0,
        hints: [
          "Each box represents a self-contained sub-task that can be coded, tested, and reused separately.",
          "What named reusable code blocks perform individual tasks in a program?",
        ],
        explanation:
          "Each decomposed box in a **structure diagram** maps directly to a reusable **subroutine (procedure or function)** during Coding, allowing modules to be written and tested independently. A frequent misconception is confusing structure-diagram boxes with flowchart decision diamonds.",
      },
      {
        id: "algorithms-testing-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "flowcharts-pseudocode",
        question:
          "An algorithm executes three steps in order: `INPUT Hours`, then `Pay ← Hours * 12`, then `OUTPUT Pay`. Which sequence of CIE 0478 flowchart shapes represents these three steps (excluding `START`/`STOP`)?",
        options: [
          "Rectangle → Parallelogram → Rectangle",
          "Parallelogram → Diamond → Parallelogram",
          "Rectangle → Rectangle → Parallelogram",
          "Parallelogram → Rectangle → Parallelogram",
        ],
        answerIndex: 3,
        hints: [
          "Check each step individually: `INPUT` (I/O), `Pay ← Hours * 12` (calculation/process), `OUTPUT` (I/O).",
        ],
        explanation:
          "`INPUT Hours` is a **Parallelogram**, `Pay ← Hours * 12` is an internal process (**Rectangle**), and `OUTPUT Pay` is a **Parallelogram**. A common mistake is drawing `INPUT` or `OUTPUT` inside a rectangle instead of a slanted parallelogram.",
      },
      {
        id: "algorithms-testing-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "flowcharts-pseudocode",
        question:
          "Which CIE 0478 pseudocode statement correctly assigns the sum of `Price` and `Tax` into the variable `TotalCost`?",
        options: [
          "`TotalCost = Price + Tax`",
          "`TotalCost ← Price + Tax`",
          "`TotalCost == Price + Tax`",
          "`Price + Tax ← TotalCost`",
        ],
        answerIndex: 1,
        hints: [
          "In CIE 0478 pseudocode, `=` is reserved for equality comparisons — which symbol performs assignment?",
          "The assignment arrow `←` always points into the variable being updated on the left.",
        ],
        explanation:
          "**`TotalCost ← Price + Tax`** uses CIE's left-pointing assignment arrow `←` pointing into the target variable `TotalCost`. Common traps include using Python's `=` (which tests equality in CIE pseudocode), writing `==`, or placing the target variable on the right of `←`.",
      },
      {
        id: "algorithms-testing-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "standard-algorithms",
        question:
          "An algorithm uses a `FOR` loop to input 25 student marks and compute the class average. Where must `Total ← 0` and `Average ← Total / 25` be placed?",
        options: [
          "Both `Total ← 0` and `Average ← Total / 25` placed inside the `FOR` loop",
          "`Total ← 0` placed after `NEXT` and `Average ← Total / 25` placed before `FOR`",
          "`Total ← 0` placed inside the `FOR` loop and `Average ← Total / 25` after `NEXT`",
          "`Total ← 0` placed before `FOR` and `Average ← Total / 25` placed after `NEXT`",
        ],
        answerIndex: 3,
        hints: [
          "Initialising `Total` inside the loop would wipe the running sum on every iteration!",
        ],
        explanation:
          "**`Total ← 0`** must come **before** the loop so it accumulates cleanly, and **`Average ← Total / 25`** must come **after `NEXT`** so it divides the final sum once. Placing `Total ← 0` inside the loop wipes out earlier marks, and computing `Average` inside the loop wastes 24 unnecessary divisions.",
      },
      {
        id: "algorithms-testing-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "Why is initialising both `Max ← Data[1]` and `Min ← Data[1]` (then looping from index `2` to `N`) safer than hard-coding `Max ← 0` and `Min ← 999`?",
        options: [
          "It removes the need for any `IF` comparison statements inside the loop body",
          "It automatically sorts `Data[1:N]` into ascending order during a single pass",
          "It works reliably for any values in the array, including all-negative or very large numbers",
          "It allows a `FOR` loop to access index `0` without triggering an out-of-bounds error",
        ],
        answerIndex: 2,
        hints: [
          "Think about what happens to `Max ← 0` if every number is negative, or to `Min ← 999` if every number exceeds `1000`.",
          "Using the first real array item guarantees `Max` and `Min` always hold actual values from the dataset.",
        ],
        explanation:
          "Initialising `Max` and `Min` to **`Data[1]`** guarantees they start with a real value from the dataset, so the algorithm works even if all numbers are negative (where `Max ← 0` fails) or exceed `999` (where `Min ← 999` fails). Many students wrongly assume `0` and `999` work for every possible dataset.",
      },
      {
        id: "algorithms-testing-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "A 1D array `Codes[1:500]` stores 500 unique product codes. A standard Linear Search (`REPEAT ... IF Codes[Index] = Target THEN Found ← TRUE ELSE Index ← Index + 1 ENDIF UNTIL Found = TRUE OR Index > 500`) searches for a code that is **NOT** in the array. How many elements are compared, and what is the final value of `Index`?",
        options: [
          "`500` comparisons, and `Index` finishes at `501`",
          "`500` comparisons, and `Index` finishes at `500`",
          "`499` comparisons, and `Index` finishes at `500`",
          "`501` comparisons, and `Index` finishes at `501`",
        ],
        answerIndex: 0,
        hints: [
          "When `Index = 500`, `Codes[500]` is compared and does not match, so the `ELSE` branch runs!",
          "What does `Index ← Index + 1` change `500` into so `Index > 500` becomes `TRUE`?",
        ],
        explanation:
          "All **`500`** elements (`Index = 1..500`) are compared without a match. On `Index = 500`, the `ELSE` branch increments `Index` to **`501`**, making `Index > 500` `TRUE` and ending the loop! A common trace-table mistake is forgetting that final increment to `501`.",
      },
      {
        id: "algorithms-testing-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "A shop stores five daily sales totals in `Sales = [19, 6, 27, 11, 4]` and sorts them from smallest to largest using Bubble Sort. What do the contents of `Sales` look like after **two complete passes** (`Pass 1` and `Pass 2`)?",
        options: [
          "`[6, 19, 11, 4, 27]`",
          "`[6, 11, 4, 19, 27]`",
          "`[4, 6, 11, 19, 27]`",
          "`[6, 4, 11, 19, 27]`",
        ],
        answerIndex: 1,
        hints: [
          "First complete Pass 1 (`Last = 4`): `19 > 6` swaps, `19 < 27` stays, `27 > 11` swaps, `27 > 4` swaps → `[6, 19, 11, 4, 27]`.",
          "Now run Pass 2 (`Last = 3`) on `[6, 19, 11, 4, 27]`: compare `(6, 19)`, `(19, 11)`, `(19, 4)`.",
        ],
        explanation:
          "Pass 1 bubbles `27` to the end, giving `[6, 19, 11, 4, 27]`. Pass 2 compares `(6, 19)` (no swap), swaps `(19, 11)` → `[6, 11, 19, 4, 27]`, and swaps `(19, 4)` → **`[6, 11, 4, 19, 27]`**. A common error is stopping after Pass 1 (`[6, 19, 11, 4, 27]`) or jumping straight to the fully sorted array (`[4, 6, 11, 19, 27]`).",
      },
      {
        id: "algorithms-testing-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "validation-verification-testing",
        question:
          "Why will a CIE 0478 examiner award **zero marks** if a student defines validation as *\"checking that entered data is valid\"*?",
        options: [
          "Because validation is performed only on binary images rather than user text inputs",
          "Because validation is a manual paper check rather than an automated computer process",
          "Because it is a circular definition instead of stating that data is reasonable and sensible",
          "Because validation checks that copied data matches the original source document accurately",
        ],
        answerIndex: 2,
        hints: [
          "Repeating the root word 'valid' inside the definition of 'validation' does not explain what it means!",
        ],
        explanation:
          "CIE 0478 mark schemes reject circular definitions using the word *valid* (and also reject *correct* or *accurate*). You must state that validation is an automated check that data is **reasonable / sensible** and follows set rules.",
      },
      {
        id: "algorithms-testing-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A ferry booking website accepts whole-number passenger counts from `1` to `10` inclusive. A user accidentally enters `3.5`. Which validation check specifically rejects `3.5`?",
        options: [
          "Range check, because `3.5` lies outside the interval `1` to `10`",
          "Presence check, because `3.5` leaves the passenger box empty",
          "Check digit, because `3.5` fails the Modulo-11 barcode rule",
          "Type check, because `3.5` is a real number rather than an `INTEGER`",
        ],
        answerIndex: 3,
        hints: [
          "Does `3.5` satisfy `1 <= 3.5 AND 3.5 <= 10` numerically? Yes!",
          "So what property of `3.5` breaks the 'whole-number' requirement?",
        ],
        explanation:
          "`3.5` lies numerically between `1` and `10`, so a range check alone would not catch the decimal point; a **Type check** rejects `3.5` because it is a `REAL` rather than the required `INTEGER` data type. Students frequently pick Range check without noticing `3.5` sits inside `1..10`.",
      },
      {
        id: "algorithms-testing-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A website requires every username to contain between `5` and `12` characters inclusive. Which pair represents **upper boundary** test data for this length check?",
        options: [
          "A `12`-character username (accepted) and a `13`-character username (rejected)",
          "A `5`-character username (accepted) and a `12`-character username (accepted)",
          "A `4`-character username (rejected) and a `5`-character username (accepted)",
          "An `11`-character username (accepted) and a `12`-character username (accepted)",
        ],
        answerIndex: 0,
        hints: [
          "Locate the **upper** limit (`12` characters).",
          "Boundary test data requires a pair straddling the edge: the largest accepted value (`12`) AND the adjacent rejected value (`13`).",
        ],
        explanation:
          "The upper boundary pair straddles the maximum length `12`: **`12` characters (accepted)** and **`13` characters (rejected)**. Common traps include giving `5` and `12` (which are both extreme values), or `4` and `5` (the lower boundary pair).",
      },
      {
        id: "algorithms-testing-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "Why is an ISBN-13 **check digit** classified as **validation** rather than **verification** on CIE 0478?",
        options: [
          "Because a human must visually inspect the barcode against a paper catalogue before scanning",
          "Because the computer automatically applies a mathematical rule to test whether the code is reasonable",
          "Because the barcode must always be typed twice independently by two separate shop assistants",
          "Because a check digit guarantees the price printed on the book cover matches the shop database",
        ],
        answerIndex: 1,
        hints: [
          "Does checking a barcode check digit require a second human copy or an automated calculation?",
          "Recall: automated rule checks by software = validation; human/dual-copy checks = verification.",
        ],
        explanation:
          "A **check digit** is calculated automatically by the computer using a mathematical weighting rule (like ISBN-13 or Modulo-11) to test if the digits obey the rule — making it **validation**. A frequent trap is calling it verification because it catches mistyped digits.",
      },
      {
        id: "algorithms-testing-m4-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trace-tables-errors",
        question:
          "When completing a CIE 0478 **trace table**, an `IF` condition evaluates to `FALSE` on a loop row so the variable `Best` is NOT reassigned. What should you do in the `Best` column on that row?",
        options: [
          "Write `FALSE` inside the `Best` column to record the failed `IF` test",
          "Write `0` inside the `Best` column to show no assignment occurred",
          "Cross out the previous value of `Best` from the row directly above",
          "Leave the `Best` cell blank because only updated values are recorded",
        ],
        answerIndex: 3,
        hints: [
          "Remember CIE's golden trace-table rule: only write into a variable's column when an assignment or `INPUT` changes it.",
        ],
        explanation:
          "In a CIE trace table, you **only write a value when a variable changes** (via `←` or `INPUT`) and **leave unchanged cells blank** so the exact sequence of updates stays unambiguous. Writing `0` or `FALSE` inside `Best` falsely suggests the variable's stored value changed!",
      },
      {
        id: "algorithms-testing-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trace-tables-errors",
        question:
          "Dry-run this pseudocode with input sequence `5, 8, 3, 12, 7, 4`:\n`EvenSum ← 0`\n`FOR k ← 1 TO 6`\n`  INPUT Num`\n`  IF Num MOD 2 = 0 THEN`\n`    EvenSum ← EvenSum + Num`\n`  ENDIF`\n`NEXT k`\n`OUTPUT EvenSum`\nWhat integer is output?",
        options: ["`24`", "`15`", "`39`", "`3`"],
        answerIndex: 0,
        hints: [
          "`Num MOD 2 = 0` is `TRUE` only for **even** integers.",
          "Pick out the even numbers from `5, 8, 3, 12, 7, 4` and add them together.",
        ],
        explanation:
          "Only even numbers satisfy `Num MOD 2 = 0`: `8`, `12`, and `4`, giving `EvenSum = 8 + 12 + 4 =` **`24`**. Common traps are summing the odd numbers (`5 + 3 + 7 = 15`), summing all six numbers (`39`), or counting how many even numbers appeared (`3`) instead of summing their values.",
      },
      {
        id: "algorithms-testing-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "computational-pdls",
        question:
          "What is the primary deliverable produced at the end of the **Analysis** stage of the CIE Program Development Life Cycle?",
        options: [
          "A completed set of program flowcharts and CIE pseudocode routines",
          "A compiled high-level language program ready for end-user release",
          "A requirements specification defining exact inputs, processes, and outputs",
          "A finished trace table recording normal, extreme, and boundary test results",
        ],
        answerIndex: 2,
        hints: [
          "Analysis establishes *what* the problem needs before Design plans *how* to build it.",
          "Flowcharts belong to Design, source code to Coding, and test tables to Testing.",
        ],
        explanation:
          "The **Analysis** stage uses abstraction and decomposition to produce a **requirements specification** agreeing exact inputs, processes, outputs, and user requirements. Students commonly confuse Analysis deliverables with Design deliverables (structure diagrams, flowcharts, pseudocode).",
      },
      {
        id: "algorithms-testing-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "flowcharts-pseudocode",
        question:
          "A flowchart starts with `Val ← 40` and `Steps ← 0`, then enters a Decision diamond `Val > 5?`. Its `Yes` arrow runs `Val ← Val DIV 2`, then `Steps ← Steps + 1`, and loops back to the diamond. Its `No` arrow runs `OUTPUT Val, \"/\", Steps` and goes to `STOP`. What is output?",
        options: [
          "`2/4`",
          "`5/3`",
          "`10/2`",
          "`5/2`",
        ],
        answerIndex: 1,
        hints: [
          "Trace each pass through `Val > 5?`: `40` → `20` (`Steps = 1`) → `10` (`Steps = 2`) → `5` (`Steps = 3`).",
          "Now test `Val > 5?` when `Val = 5`: is `5 > 5` `Yes` or `No`?",
        ],
        explanation:
          "Iter 1 (`40 > 5` Yes): `Val = 20, Steps = 1`. Iter 2 (`20 > 5` Yes): `Val = 10, Steps = 2`. Iter 3 (`10 > 5` Yes): `Val = 5, Steps = 3`. Now `5 > 5` is **`No`** (strictly greater than!), so the loop exits and outputs **`5/3`**. A frequent trap is misreading `>` as `>=` and halving one extra time to get `2/4`.",
      },
      {
        id: "algorithms-testing-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "computational-pdls",
        question:
          "In a structure diagram for a smart greenhouse, the parent box `Control Environment` has two child boxes underneath it: `Adjust Heating` and `Open Vents`. What does this parent-child link represent?",
        options: [
          "`Control Environment` is decomposed into two smaller sub-sub-systems that can be built separately",
          "`Adjust Heating` must execute strictly inside an infinite loop before `Open Vents` can ever run",
          "`Control Environment` uses abstraction to delete both `Adjust Heating` and `Open Vents` from the code",
          "`Adjust Heating` and `Open Vents` are the two labelled exit branches of a decision diamond",
        ],
        answerIndex: 0,
        hints: [
          "Remember what every downward connecting line in a structure diagram signifies.",
          "Does a structure diagram show hierarchy (sub-systems splitting into sub-sub-systems) or loop execution order?",
        ],
        explanation:
          "Lines in a **structure diagram** show **top-down hierarchical decomposition**: the parent sub-system `Control Environment` splits into smaller child sub-sub-systems (`Adjust Heating` and `Open Vents`), each implementable as its own subroutine. A common misconception is reading structure-diagram branches as flowchart `Yes`/`No` decisions.",
      },
      {
        id: "algorithms-testing-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "flowcharts-pseudocode",
        question:
          "Given `X ← 6` and `Y ← 10` in CIE 0478 pseudocode, which Boolean condition evaluates to **`TRUE`**?",
        options: [
          "`X = 6 AND Y < 10`",
          "`NOT (X <= 6) OR Y = 12`",
          "`X <> 6 OR Y > 15`",
          "`NOT (X > Y) AND Y <> 12`",
        ],
        answerIndex: 3,
        hints: [
          "Substitute `X = 6` and `Y = 10` into each side of `AND` / `OR`, remembering `<>` means *not equal to*.",
          "Check `X > Y` (`6 > 10` is `FALSE`), so what is `NOT (X > Y)`?",
        ],
        explanation:
          "With `X = 6` and `Y = 10`: `X > Y` is `FALSE`, so `NOT (X > Y)` is `TRUE`, and `Y <> 12` (`10 <> 12`) is `TRUE`; `TRUE AND TRUE` gives **`TRUE`**. A frequent trap is evaluating `Y < 10` as `TRUE` when `Y = 10` (confusing `<` with `<=`) or misreading `<>` as equality.",
      },
      {
        id: "algorithms-testing-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "A programmer tries to accept marks from `1` to `100` inclusive by writing `IF Score >= 1 OR Score <= 100 THEN OUTPUT \"Valid\"`. What happens when tested with abnormal values `-50` and `250`?",
        options: [
          "Both `-50` and `250` are rejected because neither lies between `1` and `100`",
          "Only `-50` is accepted, while `250` is rejected because it exceeds `100`",
          "Both `-50` and `250` are wrongly accepted because `OR` makes the condition always `TRUE`",
          "Only `250` is accepted, while `-50` is rejected because it is below `1`",
        ],
        answerIndex: 2,
        hints: [
          "Evaluate `-50 >= 1 OR -50 <= 100`: `FALSE OR TRUE` = ?",
          "Now evaluate `250 >= 1 OR 250 <= 100`: `TRUE OR FALSE` = ?",
        ],
        explanation:
          "Every real number is either `>= 1` OR `<= 100`, so **`Score >= 1 OR Score <= 100` is ALWAYS `TRUE`** — wrongly accepting both `-50` and `250`! Accepting values *inside* a range requires **`AND`** (`Score >= 1 AND Score <= 100`). Students often mix up `AND` (in-range) with `OR` (out-of-range).",
      },
      {
        id: "algorithms-testing-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "A student tests the following loop with a 3-digit access code `Code ← 347`:\n`Out ← 0`\n`WHILE Code > 0 DO`\n`  LastDigit ← Code MOD 10`\n`  Out ← Out * 10 + LastDigit`\n`  Code ← Code DIV 10`\n`ENDWHILE`\n`OUTPUT Out`\nWhat single integer is displayed?",
        options: ["`14`", "`743`", "`734`", "`347`"],
        answerIndex: 1,
        hints: [
          "Iter 1 (`Code = 347`): `LastDigit = 7`, `Out = 0 * 10 + 7 = 7`, `Code = 34`.",
          "Iter 2 (`Code = 34`): `LastDigit = 4`, `Out = 7 * 10 + 4 = 74`, `Code = 3`. Complete Iter 3!",
        ],
        explanation:
          "Iter 1: `LastDigit = 7, Out = 7, Code = 34`. Iter 2: `LastDigit = 4, Out = 74, Code = 3`. Iter 3: `LastDigit = 3, Out = 74 * 10 + 3 = 743, Code = 0`. Loop exits and outputs **`743`** (the digits reversed). A common trap is adding the digits without `* 10` (`7 + 4 + 3 = 14`).",
      },
    ],
  },
  {
    id: "algorithms-testing-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "algorithms-testing-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "computational-pdls",
        question:
          "A team building a satellite-navigation app keeps road junctions, speed limits, and one-way restrictions while ignoring brick colours and roadside trees. What is the main benefit of applying **abstraction** here?",
        options: [
          "It splits the app source code into separate files for different programmers",
          "It removes irrelevant detail so the model focuses only on essential route-finding data",
          "It verifies that road speed limits were typed accurately from paper maps",
          "It replaces flowcharts and pseudocode so testing is no longer required",
        ],
        answerIndex: 1,
        hints: [
          "Think about why hiding irrelevant real-world clutter makes an algorithm simpler to design.",
        ],
        explanation:
          "**Abstraction** simplifies the problem by stripping out irrelevant real-world details (bricks, trees) and keeping only essential characteristics needed to compute routes. A common trap is picking splitting code across programmers — that is an advantage of **decomposition**, not abstraction.",
      },
      {
        id: "algorithms-testing-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "computational-pdls",
        question:
          "Which row correctly matches the CIE PDLC stages **Analysis**, **Design**, and **Testing** with their key deliverables?",
        options: [
          "Analysis: flowcharts; Design: requirements specification; Testing: source code",
          "Analysis: source code; Design: test plan; Testing: structure diagrams",
          "Analysis: trace tables; Design: working subroutines; Testing: requirements specification",
          "Analysis: requirements specification; Design: structure diagrams and pseudocode; Testing: completed test plan",
        ],
        answerIndex: 3,
        hints: [
          "Order the PDLC deliverables from first stage (`Analysis`) through `Design` to final stage (`Testing`).",
          "Structure diagrams, flowcharts, and pseudocode all belong to `Design`.",
        ],
        explanation:
          "**Analysis** produces the requirements specification; **Design** produces structure diagrams, flowcharts, and pseudocode; **Coding** produces source code/subroutines; and **Testing** produces the completed test plan and debugged program. Candidates often swap Analysis and Design deliverables.",
      },
      {
        id: "algorithms-testing-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "flowcharts-pseudocode",
        question:
          "In a standard CIE 0478 flowchart, how many incoming and outgoing flowlines should a valid **Decision diamond** have?",
        options: [
          "One entry arrow and two labelled exit arrows (`Yes`/`No` or `True`/`False`)",
          "Two entry arrows and one unlabelled exit arrow pointing downwards",
          "One entry arrow and three exit arrows for positive, negative, and zero",
          "Two entry arrows and two unlabelled exit arrows pointing left and right",
        ],
        answerIndex: 0,
        hints: [
          "A Decision diamond evaluates a single Boolean condition that is either true or false.",
        ],
        explanation:
          "A standard CIE **Decision diamond** has **one entry arrow** and **two labelled exit arrows** (`Yes`/`No` or `True`/`False`) corresponding to the two outcomes of a Boolean test. A common exam error is drawing three exits from a single diamond instead of chaining two binary decisions.",
      },
      {
        id: "algorithms-testing-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "flowcharts-pseudocode",
        question:
          "A main payroll flowchart invokes a separately defined routine `CalculateTax(Salary)` whose internal steps are drawn on another page. Which CIE flowchart symbol should enclose `CalculateTax(Salary)`?",
        options: [
          "A slanted parallelogram because the routine calculates a salary output",
          "A rounded terminator oval because control temporarily leaves the main chart",
          "A rectangle with double vertical side bars representing a pre-defined subroutine",
          "A diamond with `Yes` and `No` exits checking whether tax is payable",
        ],
        answerIndex: 2,
        hints: [
          "The routine `CalculateTax(Salary)` is a pre-defined procedure/function defined elsewhere.",
          "Which rectangle variation marks a subroutine call in CIE 0478 flowcharts?",
        ],
        explanation:
          "Calling a pre-defined procedure or function (`CalculateTax(Salary)`) uses the **Subroutine symbol** — a **rectangle with double vertical side bars**. A common trap is using a plain Process rectangle or a Terminator oval instead.",
      },
      {
        id: "algorithms-testing-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "In an ascending Bubble Sort on a 1-indexed array `Arr[1:N]`, why must the inner loop upper limit `Last` start at `N - 1` rather than `N`?",
        options: [
          "Because the loop compares `Arr[Index]` with `Arr[Index + 1]`, so `Index = N` would access out-of-bounds `Arr[N + 1]`",
          "Because the final array element `Arr[N]` is always already sorted before Pass 1 begins",
          "Because `FOR` loops in CIE pseudocode automatically add `1` to the upper bound during execution",
          "Because a Bubble Sort swaps `Arr[Index]` with `Arr[Index - 1]`, leaving `Arr[1]` untouched",
        ],
        answerIndex: 0,
        hints: [
          "Substitute `Index = N` into `Arr[Index + 1]`!",
          "Does `Arr[N + 1]` exist in an array declared `Arr[1:N]`?",
        ],
        explanation:
          "The comparison tests `Arr[Index] > Arr[Index + 1]`, so if `Index` reached `N`, `Arr[N + 1]` would trigger an **array index out-of-bounds error**! Starting `Last ← N - 1` makes the final pair `(Arr[N - 1], Arr[N])`. Students often write `FOR Index ← 1 TO N` by habit and go out of bounds.",
      },
      {
        id: "algorithms-testing-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "An ascending Bubble Sort with shrinking `Last` (`Last` starting at `N - 1` and decreasing by `1` each pass) sorts a **reverse-ordered** array of `8` distinct integers. How many adjacent-pair **comparisons** occur in total?",
        options: ["`64`", "`49`", "`56`", "`28`"],
        answerIndex: 3,
        hints: [
          "Sum the comparisons per pass: `7 + 6 + 5 + 4 + 3 + 2 + 1`.",
          "You can also check the shrinking-bound formula `{{n(n - 1)/2}}` with `n = 8`.",
        ],
        explanation:
          "With shrinking `Last`, the `7` passes perform `7 + 6 + 5 + 4 + 3 + 2 + 1 =` **`28`** comparisons (`{{8 * 7 / 2 = 28}}`). Common traps include calculating `n(n - 1) = 56` (forgetting to divide by `2`), `(n - 1)^2 = 49` (unoptimised fixed bound), or `n^2 = 64`.",
      },
      {
        id: "algorithms-testing-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "A 1D array `Tags[1:6]` holds `[14, 27, 14, 52, 14, 9]`. A programmer wants to **count ALL occurrences** of `14` in `Tags` rather than stopping at the first match. Which modification to Linear Search is required?",
        options: [
          "Sort `Tags` with Bubble Sort first and then check only `Tags[1]` and `Tags[6]`",
          "Use a `FOR` loop from `1` to `6` incrementing `MatchCount` on every match without early exit",
          "Use `REPEAT ... UNTIL Found = TRUE OR Index > 6` so the loop exits on the first `14`",
          "Initialise `MatchCount ← 0` inside the loop so each index is checked independently",
        ],
        answerIndex: 1,
        hints: [
          "If the loop stops as soon as `Found = TRUE` at `Tags[1]`, will it ever see `Tags[3]` and `Tags[5]`?",
          "To count every duplicate, the search must inspect all `6` elements.",
        ],
        explanation:
          "Counting **all** matches requires visiting every slot (`FOR i ← 1 TO 6`) and executing `IF Tags[i] = 14 THEN MatchCount ← MatchCount + 1 ENDIF` without stopping early. Using a `Found = TRUE` early-exit loop is a common trap because it stops at `Tags[1]` and reports only `1` instead of `3`.",
      },
      {
        id: "algorithms-testing-m5-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-algorithms",
        question:
          "A **descending** Bubble Sort (largest to smallest, swapping whenever `Arr[i] < Arr[i + 1]`) executes **Pass 1** on `[14, 29, 7, 33, 21]`. What is the array immediately after **Pass 1** finishes?",
        options: [
          "`[33, 29, 21, 14, 7]`",
          "`[29, 14, 33, 7, 21]`",
          "`[29, 14, 33, 21, 7]`",
          "`[14, 7, 29, 21, 33]`",
        ],
        answerIndex: 2,
        hints: [
          "In descending order, swap when the LEFT element is SMALLER than the RIGHT element.",
          "Trace adjacent pairs: `(14, 29)` swaps → `(14, 7)` stays → `(7, 33)` swaps → `(7, 21)` swaps!",
        ],
        explanation:
          "Pass 1 (descending): `(14, 29)` swaps → `[29, 14, 7, 33, 21]`; `(14, 7)` stays; `(7, 33)` swaps → `[29, 14, 33, 7, 21]`; `(7, 21)` swaps → **`[29, 14, 33, 21, 7]`** (locking the smallest item `7` at the end). A common error is running an ascending sort (`[14, 7, 29, 21, 33]`) or forgetting the final swap `(7, 21)`.",
      },
      {
        id: "algorithms-testing-m5-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "validation-verification-testing",
        question:
          "A banking sign-up form checks that a new password is not blank, has at least `12` characters, contains both letters and digits, AND asks the user to type the password a second time in a 'Confirm password' box. How are these checks classified?",
        options: [
          "All four checks are automated validation checks performed by the bank server",
          "All four checks are manual verification checks performed by the user",
          "Length and Format are verification; Presence and 'Confirm password' are validation",
          "Presence, Length, and Format are validation; 'Confirm password' is Double entry verification",
        ],
        answerIndex: 3,
        hints: [
          "Separate the automated reasonableness rules from the 'type it twice so both copies match' check.",
        ],
        explanation:
          "Non-blank (**Presence**), `>= 12` chars (**Length**), and letter/digit pattern (**Format**) are **validation** checks, while typing the password twice for comparison is **Double entry verification**. A very common CIE misconception is calling 'Confirm password' a validation check!",
      },
      {
        id: "algorithms-testing-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A calendar program validates `Month` as a whole number from `1` to `12` inclusive. Which selection gives **one normal value**, **one abnormal value**, and **both extreme values** in that exact order?",
        options: [
          "Normal: `7`; Abnormal: `15`; Extreme: `1` and `12`",
          "Normal: `7`; Abnormal: `15`; Extreme: `0` and `13`",
          "Normal: `1`; Abnormal: `12`; Extreme: `0` and `13`",
          "Normal: `6`; Abnormal: `12`; Extreme: `1` and `13`",
        ],
        answerIndex: 0,
        hints: [
          "Extreme values MUST be accepted — what are the smallest and largest valid month numbers?",
          "Eliminate any choice listing `0` or `13` as extreme data!",
        ],
        explanation:
          "For `1..12` inclusive: **`7`** is normal (typical accepted), **`15`** is abnormal (out-of-range rejected), and **`1` and `12`** are the two extreme values (smallest and largest accepted). The classic trap is listing `0` and `13` (rejected outside values) as extreme data.",
      },
      {
        id: "algorithms-testing-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A test plan for valid integers `1` to `50` inclusive lists only the single value `50` as **upper boundary test data**. Why does this lose marks on CIE 0478?",
        options: [
          "Because `50` is abnormal data and should be rejected by the upper range rule",
          "Because upper boundary test data must always include `1` and `50` together",
          "Because boundary test data requires a pair straddling the limit: `50` (accepted) and `51` (rejected)",
          "Because boundary test data only uses rejected values such as `51` and `52`",
        ],
        answerIndex: 2,
        hints: [
          "Recall how CIE distinguishes Extreme data from Boundary data.",
          "Does testing only `50` prove that `51` is rejected?",
        ],
        explanation:
          "CIE **boundary test data** MUST be a **pair across the limit** — the largest accepted value (**`50`**, accepted) AND the immediately adjacent rejected value (**`51`**, rejected). Listing `50` alone only tests the extreme edge without verifying that values just outside are rejected.",
      },
      {
        id: "algorithms-testing-m5-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "validation-verification-testing",
        question:
          "A barcode uses a Modulo-11 check digit with distinct positional weights `5, 4, 3, 2` from left to right. A clerk accidentally transposes the middle digits of `2 4 1 5`, typing `2 1 4 5` instead. Why does assigning **different weights** to each column allow the check digit to catch this error?",
        options: [
          "Because positional weights convert every digit into ASCII binary before checking length",
          "Because swapping two digits changes their weighted sum (`39` vs `36`), producing a mismatched check digit",
          "Because Modulo-11 rejects any 4-digit code whose middle two digits appear in ascending order",
          "Because positional weights force the user to type the entire barcode twice for comparison",
        ],
        answerIndex: 1,
        hints: [
          "Compare `(4 × 4) + (1 × 3) = 19` against `(1 × 4) + (4 × 3) = 16`!",
          "If all four weights were `1`, would `2 + 4 + 1 + 5` differ from `2 + 1 + 4 + 5`?",
        ],
        explanation:
          "With weights `5, 4, 3, 2`, `2 4 1 5` gives weighted sum `10 + 16 + 3 + 10 = 39` (`CheckDigit = 5`), whereas transposed `2 1 4 5` gives `10 + 4 + 12 + 10 = 36` (`CheckDigit = 8`) — catching the mismatch! Without distinct positional weights, both sums equal `12` and the transposition would pass undetected. Students often confuse check digits with double entry.",
      },
      {
        id: "algorithms-testing-m5-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trace-tables-errors",
        question:
          "Examine this buggy algorithm meant to find the **highest** of 15 positive exam scores:\n`1  Max ← 0`\n`2  FOR i ← 1 TO 15`\n`3    INPUT Score`\n`4    IF Score < Max THEN Max ← Score ENDIF`\n`5  NEXT i`\n`6  OUTPUT Max`\nIf all 15 inputs are positive (e.g. `55, 72, 61, ...`), what does Line 6 output?",
        options: [
          "`0`, because `<` is reversed and no positive score is less than `0`",
          "The smallest positive score entered across all 15 inputs",
          "The highest positive score entered across all 15 inputs",
          "The 15th score entered because `Max` overwrites on every iteration",
        ],
        answerIndex: 0,
        hints: [
          "Check Line 4 carefully: `IF Score < Max` when `Max` starts at `0`!",
        ],
        explanation:
          "Line 4 wrongly uses **`<`** instead of **`>`**. Because `Max` starts at `0` and every input score is positive, `Score < 0` is **never `TRUE`**, so `Max` stays at **`0`**. A tempting distractor is thinking `<` finds the smallest positive score — it would only do that if `Max` started above the inputs, not at `0`!",
      },
      {
        id: "algorithms-testing-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trace-tables-errors",
        question:
          "Trace this CIE pseudocode with `Base ← 3` and `Exp ← 4`:\n`Pow ← 1`\n`FOR k ← 1 TO Exp`\n`  Pow ← Pow * Base`\n`NEXT k`\n`OUTPUT Pow`\nWhat single integer is output?",
        options: ["`12`", "`27`", "`64`", "`81`"],
        answerIndex: 3,
        hints: [
          "Remember CIE `FOR k ← 1 TO 4` runs **4** times (`k = 1, 2, 3, 4`).",
          "Multiply `Pow` by `3` four times: `1 → 3 → 9 → 27 → ?`.",
        ],
        explanation:
          "`k = 1`: `Pow = 3`; `k = 2`: `Pow = 9`; `k = 3`: `Pow = 27`; `k = 4`: `Pow = 81` (`3^4`). Common traps include stopping at `k = 3` like Python `range(1, 4)` (`27`), swapping base and exponent (`4^3 = 64`), or multiplying `3 × 4 = 12`.",
      },
      {
        id: "algorithms-testing-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "computational-pdls",
        question:
          "A shop's accounting program was decomposed into separate modules (`ScanItems`, `CalcTax`, `PrintReceipt`). When the government updates the sales tax rate, why is updating this program safer and faster than editing one monolithic program?",
        options: [
          "Decomposition automatically downloads new government tax rates without programmer edits",
          "The change is isolated inside the small `CalcTax` module without risking unrelated modules",
          "Separate modules run without needing any syntax or logic testing after edits",
          "Decomposed subroutines are stored in ROM so they never require recompilation",
        ],
        answerIndex: 1,
        hints: [
          "Which single module needs to be opened, updated, and re-tested?",
          "Think about isolating changes and bugs inside small, self-contained sub-systems.",
        ],
        explanation:
          "Because the system is decomposed, the update is **isolated inside `CalcTax`**, making it easy to locate, edit, and test without accidentally breaking `ScanItems` or `PrintReceipt`. A common misconception is thinking modular code skips testing after modifications.",
      },
      {
        id: "algorithms-testing-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "flowcharts-pseudocode",
        question:
          "In CIE 0478 pseudocode, what is the key behavioural difference between `WHILE X > 0 DO ... ENDWHILE` and `REPEAT ... UNTIL X <= 0`?",
        options: [
          "`WHILE` loops can only compare integers, whereas `REPEAT..UNTIL` loops only compare strings",
          "`WHILE` always executes at least once, whereas `REPEAT..UNTIL` may execute zero times",
          "`WHILE` tests its condition before the body (0+ runs), whereas `REPEAT..UNTIL` tests after (1+ runs)",
          "`WHILE` loops terminate when the condition is `TRUE`, whereas `REPEAT..UNTIL` stops when `FALSE`",
        ],
        answerIndex: 2,
        hints: [
          "Which loop is **pre-condition** (checks at the top) and which is **post-condition** (checks at the bottom)?",
          "What happens in both loops if `X` is already `0` before the loop starts?",
        ],
        explanation:
          "`WHILE` is a **pre-condition** loop (tests at the start, so the body executes **0 or more** times and continues while `TRUE`), whereas `REPEAT..UNTIL` is a **post-condition** loop (tests at the end, so the body always executes **at least once** and stops when `TRUE`). Students often invert which loop guarantees one execution.",
      },
      {
        id: "algorithms-testing-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-algorithms",
        question:
          "Examine this buggy Linear Search on 1-indexed `List[1:10]`:\n`Found ← FALSE`\n`Index ← 1`\n`REPEAT`\n`  IF List[Index] = Target THEN`\n`    Found ← TRUE`\n`  ENDIF`\n`  Index ← Index + 1`\n`UNTIL Found = TRUE OR Index > 10`\n`IF Found = TRUE THEN OUTPUT Index ENDIF`\nIf `Target` is located at `List[4]`, what value is actually output?",
        options: ["`3`", "`4`", "`11`", "`5`"],
        answerIndex: 3,
        hints: [
          "Look at where `Index ← Index + 1` sits — it is OUTSIDE the `IF`, NOT inside an `ELSE` branch!",
          "Trace `Index = 4`: `List[4] = Target` sets `Found ← TRUE`, and THEN what line runs before `UNTIL`?",
        ],
        explanation:
          "At `Index = 4`, `Found` becomes `TRUE`, but because `Index ← Index + 1` is **unconditional** (not inside `ELSE`), `Index` still increments from `4` to **`5`** before `UNTIL Found = TRUE` terminates the loop! Output is **`5`** (off by +1). Placing `Index ← Index + 1` inside `ELSE` prevents this bug.",
      },
      {
        id: "algorithms-testing-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A school requires every staff ID to follow the exact pattern `ST04912` (two letters followed by five digits, total 7 characters). A clerk types `\"ST0491\"` (only 6 characters). Which **pair** of validation checks would BOTH reject `\"ST0491\"`?",
        options: [
          "Length check and Format check",
          "Presence check and Range check",
          "Type check and Double entry",
          "Presence check and Visual check",
        ],
        answerIndex: 0,
        hints: [
          "Is `\"ST0491\"` empty? No, so a Presence check passes!",
          "Compare its character count (`6` vs `7`) and its pattern (`LL9999` vs `LL99999`).",
        ],
        explanation:
          "`\"ST0491\"` fails a **Length check** (only `6` characters instead of `7`) AND fails a **Format check** (only four digits instead of five). A common error is picking Presence check (the string is non-empty, so Presence passes!) or verification methods (Double entry / Visual check).",
      },
      {
        id: "algorithms-testing-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "Examine this nested selection block:\n`IF Score >= 40 THEN`\n`  Grade ← \"Pass\"`\n`ELSE`\n`  IF Score >= 75 THEN`\n`    Grade ← \"Distinction\"`\n`  ELSE`\n`    Grade ← \"Fail\"`\n`  ENDIF`\n`ENDIF`\nWhen `Score = 88`, what is assigned to `Grade` and why?",
        options: [
          "`\"Distinction\"`, because `88` is higher than `75` so the highest matching threshold wins",
          "`\"Pass\"`, because `88 >= 40` is `TRUE` first, so the `ELSE` branch checking `>= 75` is skipped",
          "`\"Fail\"`, because `Score = 88` triggers both `IF` checks and falls through to `ELSE`",
          "Both `\"Pass\"` and `\"Distinction\"`, because CIE pseudocode tests every nested `IF`",
        ],
        answerIndex: 1,
        hints: [
          "Dry-run strictly from the top line: is `88 >= 40` `TRUE` or `FALSE`?",
          "When an `IF` condition is `TRUE`, does the `ELSE` branch execute?",
        ],
        explanation:
          "Because `88 >= 40` is tested **first** and evaluates to `TRUE`, `Grade ← \"Pass\"` runs and the entire `ELSE` block (containing `Score >= 75`) is skipped! In fact, `\"Distinction\"` is unreachable dead code; fixing this requires checking `Score >= 75` **before** `Score >= 40`.",
      },
      {
        id: "algorithms-testing-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "Dry-run this CIE pseudocode:\n`A ← 1`\n`B ← 2`\n`FOR i ← 1 TO 4`\n`  C ← A + B`\n`  A ← B`\n`  B ← C`\n`NEXT i`\n`OUTPUT A, \":\", B`\nWhat is output?",
        options: [
          "`5:8`",
          "`13:21`",
          "`8:13`",
          "`13:8`",
        ],
        answerIndex: 2,
        hints: [
          "Track `(A, B, C)` on each iteration `i = 1, 2, 3, 4` starting from `A = 1, B = 2`.",
          "`i=1`: `C=3, A=2, B=3`; `i=2`: `C=5, A=3, B=5`; `i=3`: `C=8, A=5, B=8`. Complete `i=4`!",
        ],
        explanation:
          "Start `(A=1, B=2)`. `i=1`: `C=3, A=2, B=3`. `i=2`: `C=5, A=3, B=5`. `i=3`: `C=8, A=5, B=8`. `i=4`: `C=13, A=8, B=13`. Output is **`8:13`**. Common trace-table traps are stopping after 3 iterations (`5:8`), doing an extra 5th iteration (`13:21`), or reversing `A` and `B` (`13:8`).",
      },
    ],
  },
  {
    id: "algorithms-testing-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "algorithms-testing-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "computational-pdls",
        question:
          "Before designing algorithms for a school attendance system, the analyst meets teachers during the **Analysis** stage. Which set of items must be clearly agreed during Analysis?",
        options: [
          "Exact inputs, processes, outputs, and user requirements",
          "Exact variable memory addresses, CPU clock speed, and cache size",
          "Completed high-level source code, compilers, and executable binaries",
          "Finished trace tables, boundary test results, and bug-fix patches",
        ],
        answerIndex: 0,
        hints: [
          "Analysis defines *what* the system must accept, calculate, and produce for its users.",
        ],
        explanation:
          "The **Analysis** stage uses abstraction and decomposition to agree exact **inputs, processes, outputs, and user requirements** in a requirements specification. A common mistake is thinking hardware clock speed or finished trace tables are determined during Analysis.",
      },
      {
        id: "algorithms-testing-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "computational-pdls",
        question:
          "A developer skips the Design stage and writes a large payroll system as one single 2,000-line block of code without decomposing it into modules. What is the most likely consequence?",
        options: [
          "The high-level language compiler refuses to translate any file without a structure diagram",
          "The program runs faster because avoiding subroutines removes all variable storage in RAM",
          "Bugs are harder to isolate, routines cannot be tested independently, and edits risk breaking other parts",
          "Every validation check automatically turns into a manual visual verification check at runtime",
        ],
        answerIndex: 2,
        hints: [
          "Recall why decomposition helps human working memory and debugging.",
          "Without modular subroutines, how hard is it to test one calculation or fix a bug safely?",
        ],
        explanation:
          "Without **decomposition** and structured design, bugs cannot be isolated inside small testable subroutines, making debugging slow and increasing the risk that editing one calculation breaks unrelated parts of the program. Students sometimes wrongly think skipping subroutines makes code uncompilable.",
      },
      {
        id: "algorithms-testing-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "flowcharts-pseudocode",
        question:
          "Which CIE 0478 pseudocode statement correctly displays the text `\"Average: \"` followed by the value stored in the numeric variable `Avg`?",
        options: [
          "`INPUT \"Average: \", Avg`",
          "`OUTPUT \"Average: \", Avg`",
          "`OUTPUT ← \"Average: \", Avg`",
          "`DISPLAY(\"Average: \" = Avg)`",
        ],
        answerIndex: 1,
        hints: [
          "Check the official CIE keyword for displaying values and how literals and variables are separated.",
        ],
        explanation:
          "CIE 0478 pseudocode uses **`OUTPUT \"Average: \", Avg`** with a comma separating the string literal and the variable (no assignment arrow `←`). Common errors are writing `OUTPUT ← ...` or mixing up `INPUT` and `OUTPUT`.",
      },
      {
        id: "algorithms-testing-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "flowcharts-pseudocode",
        question:
          "A flowchart reads `INPUT N`, enters a diamond `N MOD 2 = 0?` whose `Yes` branch prints `\"Even\"` and whose `No` branch prints `\"Odd\"`, and then both branches merge straight into `STOP`. Which programming construct does this represent?",
        options: [
          "A count-controlled `FOR ... NEXT` iteration",
          "A post-condition `REPEAT ... UNTIL` loop",
          "A pre-condition `WHILE ... DO` loop",
          "A two-way `IF ... THEN ... ELSE ... ENDIF` selection",
        ],
        answerIndex: 3,
        hints: [
          "Does either branch leaving the Decision diamond loop back upwards to an earlier box?",
          "Two mutually exclusive downward paths that rejoin before `STOP` represent selection.",
        ],
        explanation:
          "Because neither exit arrow loops back upwards and both branches execute once before merging into `STOP`, the flowchart models a two-way **`IF ... THEN ... ELSE ... ENDIF` selection**. A frequent misconception is assuming every diamond automatically represents a loop.",
      },
      {
        id: "algorithms-testing-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "An algorithm inputs `40` exam marks, accumulating `PassTotal` and `PassCount` only for passing marks (`Mark >= 50`). After the loop, why should the average of passing marks be computed as `PassTotal / PassCount` (when `PassCount > 0`) rather than `PassTotal / 40`?",
        options: [
          "Because `40` cannot be used as a divisor inside CIE 0478 arithmetic expressions",
          "Because `PassCount` always equals `40` regardless of how many students failed the test",
          "Because dividing by `40` includes failing students in the denominator, and checking `PassCount > 0` avoids division by zero",
          "Because `PassTotal` stores the maximum passing mark rather than the sum of passing marks",
        ],
        answerIndex: 2,
        hints: [
          "Suppose 10 students passed with `60` each (`PassTotal = 600`) and 30 failed: what is `600 / 10` vs `600 / 40`?",
          "And what happens if `PassCount = 0` (nobody passed)?",
        ],
        explanation:
          "To average **only** passing marks, you must divide `PassTotal` by **`PassCount`** (the actual number of passes) — dividing by `40` drags down the average whenever anyone fails! Guarding with `IF PassCount > 0` also prevents a **division-by-zero** runtime error if zero students pass.",
      },
      {
        id: "algorithms-testing-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-algorithms",
        question:
          "An ascending Bubble Sort with BOTH a `Swap` flag and shrinking `Last` (`Last ← 3` initially; `UNTIL Swap = FALSE OR Last = 0`) sorts the 4-element array `[10, 20, 30, 5]`. How many **passes** and **total swaps** execute before termination?",
        options: [
          "`3` passes and `3` swaps",
          "`2` passes and `3` swaps",
          "`4` passes and `3` swaps",
          "`3` passes and `6` swaps",
        ],
        answerIndex: 0,
        hints: [
          "Watch `5` move left by ONLY ONE slot per pass: Pass 1 → `[10, 20, 5, 30]` (`Last = 2`); Pass 2 → `[10, 5, 20, 30]` (`Last = 1`); Pass 3 → `[5, 10, 20, 30]` (`Last = 0`).",
          "At the end of Pass 3, `Swap` is `TRUE` AND `Last` becomes `0` — check `UNTIL Swap = FALSE OR Last = 0`!",
        ],
        explanation:
          "Pass 1 (`Last=3`): swaps `(30, 5)` → `[10, 20, 5, 30]` (`Last=2`). Pass 2 (`Last=2`): swaps `(20, 5)` → `[10, 5, 20, 30]` (`Last=1`). Pass 3 (`Last=1`): swaps `(10, 5)` → `[5, 10, 20, 30]` (`Last=0`). Now `Last = 0` is `TRUE`, ending the loop after **`3` passes and `3` swaps**! Students often think `5` jumps straight to index 1 in Pass 1 or add an unnecessary 4th pass.",
      },
      {
        id: "algorithms-testing-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "standard-algorithms",
        question:
          "Why does the optimised CIE Bubble Sort outer loop terminate on `UNTIL Swap = FALSE OR Last = 0` rather than `UNTIL Swap = FALSE` alone?",
        options: [
          "Because `Swap` is never updated to `TRUE` during the first pass of a reverse-ordered array",
          "Because `Last = 0` immediately exits the loop after Pass 1 even if swaps took place",
          "Because `FOR Index ← 1 TO Last` crashes when `Last = 1` on a 2-element comparison",
          "Because if a swap occurs on the final pass when `Last = 1`, `Last = 0` stops the loop without an extra empty pass",
        ],
        answerIndex: 3,
        hints: [
          "Trace `[20, 10]` (`N = 2`, `Last = 1`): Pass 1 swaps `(20, 10)` so `Swap = TRUE` and `Last` becomes `0`!",
          "Without `OR Last = 0`, would the `REPEAT` loop run one extra pointless pass with `Last = 0`?",
        ],
        explanation:
          "When the very last pass (`Last = 1`) still performs a swap (e.g. a reverse-ordered array), `Swap` finishes `TRUE` while `Last` decrements to `0`. Including **`OR Last = 0`** stops immediately instead of running an extra zero-comparison pass! A common misconception is thinking `Last = 0` exits after Pass 1.",
      },
      {
        id: "algorithms-testing-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "standard-algorithms",
        question:
          "Compare an **unoptimised** Bubble Sort (fixed `N - 1` passes each making `N - 1` comparisons) against a **shrinking-bound** Bubble Sort (no `Swap` early exit) on an array of `5` elements. How many comparisons does each perform in total?",
        options: [
          "Unoptimised: `25` comparisons; Shrinking-bound: `15` comparisons",
          "Unoptimised: `16` comparisons; Shrinking-bound: `10` comparisons",
          "Unoptimised: `20` comparisons; Shrinking-bound: `10` comparisons",
          "Unoptimised: `16` comparisons; Shrinking-bound: `12` comparisons",
        ],
        answerIndex: 1,
        hints: [
          "For `N = 5`, Pass 1 makes `N - 1 = 4` comparisons.",
          "Unoptimised does `4 × 4`; shrinking-bound does `4 + 3 + 2 + 1` (`{{n(n - 1)/2}}`).",
        ],
        explanation:
          "For `N = 5`: an unoptimised Bubble Sort runs `4` passes of `4` comparisons (`4 × 4 =` **`16`**), whereas shrinking `Last` runs `4 + 3 + 2 + 1 =` **`10`** comparisons (`{{5 * 4 / 2 = 10}}`). A common mistake is computing `5 × 5 = 25` or `5 × 4 = 20` instead of using `N - 1 = 4`.",
      },
      {
        id: "algorithms-testing-m6-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "validation-verification-testing",
        question:
          "A parcel tracking code must contain **exact length `6` characters**. Which test data pairs test the **lower and upper boundaries** of this exact-length rule?",
        options: [
          "`5` characters (rejected) & `6` characters (accepted), and `6` characters (accepted) & `7` characters (rejected)",
          "`4` characters (rejected) & `5` characters (rejected), and `7` characters (rejected) & `8` characters (rejected)",
          "`1` character (accepted) & `6` characters (accepted), and `6` characters (accepted) & `12` characters (rejected)",
          "`6` characters (accepted) alone, because exact-length rules cannot have boundary pairs",
        ],
        answerIndex: 0,
        hints: [
          "For an exact length of `6`, `6` is accepted while both `5` (one too short) and `7` (one too long) are rejected!",
        ],
        explanation:
          "With an exact length of `6`, the lower boundary pair is **`5` (rejected) & `6` (accepted)** and the upper boundary pair is **`6` (accepted) & `7` (rejected)**. A common error is testing only `6` (missing the adjacent rejected lengths `5` and `7`) or picking two rejected values with no accepted edge.",
      },
      {
        id: "algorithms-testing-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "Two data-entry clerks independently type 500 handwritten exam marks into a computer using **double entry** verification. Under which scenario could a human reading error STILL pass double entry undetected?",
        options: [
          "When the first clerk types `78` and the second clerk types `87` on the same record",
          "When one clerk accidentally leaves the mark field blank while the other types `64`",
          "When both clerks misread an unclear handwritten digit identically and enter the same wrong number",
          "When the computer forgets to run a range check before comparing the two entries",
        ],
        answerIndex: 2,
        hints: [
          "What does double entry compare — the two typed inputs against each other, or against the student's actual script?",
          "If Entry 1 = `49` and Entry 2 = `49`, does the computer flag a mismatch?",
        ],
        explanation:
          "Double entry only flags a discrepancy when the two entries **differ**. If both clerks misread a smudged handwritten `79` as `19` and both type `19`, the two copies match identically and double entry accepts the mistake! Typing `78` vs `87` or blank vs `64` would immediately be caught as a mismatch.",
      },
      {
        id: "algorithms-testing-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "validation-verification-testing",
        question:
          "An **ISBN-13** barcode starts with the 12 digits `9 7 8 0 1 3 1 1 0 3 6 2`. Using alternating weights `1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3` from left to right, compute the weighted sum `S`, find `Rem ← S MOD 10`, and calculate `CheckDigit ← (10 - Rem) MOD 10`. What is the 13th check digit?",
        options: ["`3`", "`8`", "`5`", "`7`"],
        answerIndex: 3,
        hints: [
          "Multiply odd-positioned digits by `1` (`9+8+1+1+0+6 = 25`) and even-positioned digits by `3` (`3 × (7+0+3+1+3+2) = 3 × 16 = 48`).",
          "Add `25 + 48 = 73`, compute `Rem = 73 MOD 10 = 3`, then `(10 - 3) MOD 10`!",
        ],
        explanation:
          "Odd-position sum = `9 + 8 + 1 + 1 + 0 + 6 = 25`. Even-position sum × 3 = `(7 + 0 + 3 + 1 + 3 + 2) × 3 = 16 × 3 = 48`. Total `S = 25 + 48 = 73`, so `Rem = 73 MOD 10 = 3`, and `CheckDigit = (10 - 3) MOD 10 =` **`7`**. The top exam trap is reporting `Rem = 3` before subtracting from `10`.",
      },
      {
        id: "algorithms-testing-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        question:
          "A hotel app must accept stays of `1` to `14` nights inclusive, but a programmer writes `IF Nights >= 1 AND Nights < 14 THEN OUTPUT \"OK\"`. Which single test value from the upper boundary pair exposes this logic error?",
        options: [
          "`14`, because `14 < 14` is `FALSE`, wrongly rejecting the valid upper extreme",
          "`15`, because `15 < 14` is `TRUE`, wrongly accepting an out-of-range value",
          "`13`, because `13 < 14` is `FALSE`, wrongly rejecting a valid normal stay",
          "`1`, because `1 >= 1` is `FALSE`, wrongly rejecting the valid lower extreme",
        ],
        answerIndex: 0,
        hints: [
          "Test the upper boundary pair `(14, 15)` on `Nights >= 1 AND Nights < 14`!",
          "Should `14` be accepted or rejected according to the specification `1` to `14` inclusive?",
        ],
        explanation:
          "The specification says `1` to `14` **inclusive**, so `14` MUST be accepted. Because `< 14` was written instead of `<= 14`, testing **`14`** evaluates `14 < 14` (`FALSE`) and wrongly rejects it! Note `15` is still rejected as expected, so only `14` catches this specific off-by-one bug.",
      },
      {
        id: "algorithms-testing-m6-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "trace-tables-errors",
        question:
          "Look at this buggy pseudocode intended to double numbers until `0` is entered:\n`INPUT Num`\n`WHILE Num <> 0 DO`\n`  OUTPUT Num * 2`\n`ENDWHILE`\nWhat happens when the user enters `5`?",
        options: [
          "It outputs `10` once and then terminates cleanly because `Num` resets to `0`",
          "It enters an infinite loop printing `10` repeatedly because `INPUT Num` is missing inside the loop",
          "It outputs `5` and asks the user for a second number automatically at `ENDWHILE`",
          "It outputs nothing because `WHILE Num <> 0` evaluates to `FALSE` for `5`",
        ],
        answerIndex: 1,
        hints: [
          "Look inside `WHILE ... ENDWHILE` — does any line ever change the value of `Num`?",
        ],
        explanation:
          "Because there is no **`INPUT Num`** inside the `WHILE` loop, `Num` stays `5` forever (`5 <> 0` remains `TRUE`), causing an **infinite loop** that prints `10` endlessly! A frequent error is assuming `ENDWHILE` automatically reads the next input.",
      },
      {
        id: "algorithms-testing-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "trace-tables-errors",
        question:
          "Trace this algorithm on the 1-indexed array `A[1:5] = [10, 20, 30, 40, 50]`:\n`FOR i ← 1 TO 2`\n`  T ← A[i]`\n`  A[i] ← A[6 - i]`\n`  A[6 - i] ← T`\n`NEXT i`\nWhat are the contents of `A` after the loop ends?",
        options: [
          "`[10, 20, 30, 40, 50]`",
          "`[50, 40, 30, 40, 50]`",
          "`[50, 40, 30, 20, 10]`",
          "`[40, 50, 30, 10, 20]`",
        ],
        answerIndex: 2,
        hints: [
          "When `i = 1`, `6 - i = 5`, so `A[1]` (`10`) swaps with `A[5]` (`50`) via `T`.",
          "When `i = 2`, `6 - i = 4`, so `A[2]` (`20`) swaps with `A[4]` (`40`); `A[3]` (`30`) stays in the middle.",
        ],
        explanation:
          "`i = 1` swaps `A[1]` and `A[5]` → `[50, 20, 30, 40, 10]`. `i = 2` swaps `A[2]` and `A[4]` → **`[50, 40, 30, 20, 10]`**, cleanly reversing the array in place! A common trap is looping `1 TO 5` (which swaps every pair twice and restores `[10, 20, 30, 40, 50]`) or forgetting `T` (`[50, 40, 30, 40, 50]`).",
      },
      {
        id: "algorithms-testing-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "computational-pdls",
        question:
          "A student is developing a revision flashcard app following the CIE PDLC. Which activity belongs specifically to the **Testing** stage?",
        options: [
          "Interviewing classmates to filter out irrelevant features and define user requirements",
          "Drawing a top-down structure diagram splitting the app into Deck, Quiz, and Stats",
          "Writing the Python subroutines for shuffling cards and checking user scores",
          "Dry-running logic with trace tables and running normal, abnormal, extreme, and boundary test data",
        ],
        answerIndex: 3,
        hints: [
          "Match each choice to its PDLC stage: Analysis, Design, Coding, or Testing.",
          "Trace tables and systematic test plans belong to the final stage.",
        ],
        explanation:
          "Dry-running algorithms with **trace tables** and systematically testing the finished program with **normal, abnormal, extreme, and boundary** test data belong to the **Testing** stage. Interviewing users is Analysis, drawing structure diagrams is Design, and writing subroutines is Coding.",
      },
      {
        id: "algorithms-testing-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "flowcharts-pseudocode",
        question:
          "A flowchart initialises `Total ← 0` and `N ← 2`, then reaches a Decision diamond `N <= 8?`. Its `Yes` branch executes `Total ← Total + N`, then `N ← N + 3`, and loops back to the diamond. Its `No` branch executes `OUTPUT Total, \",\", N` and goes to `STOP`. What is output?",
        options: [
          "`15,11`",
          "`7,8`",
          "`15,8`",
          "`26,11`",
        ],
        answerIndex: 0,
        hints: [
          "Trace `(Total, N)` at the diamond `N <= 8?`: start `(0, 2)` → `2 <= 8` Yes → `(2, 5)` → `5 <= 8` Yes → `(7, 8)`.",
          "Is `8 <= 8` `Yes` or `No`? Execute that final iteration carefully!",
        ],
        explanation:
          "Iter 1 (`2 <= 8` Yes): `Total = 2, N = 5`. Iter 2 (`5 <= 8` Yes): `Total = 7, N = 8`. Iter 3 (`8 <= 8` is **Yes**!): `Total = 15, N = 11`. Now `11 <= 8` is `No`, so the flowchart outputs **`15,11`**. Common errors are exiting early at `N = 8` (`7,8`) or forgetting that `N` increments to `11` before exiting (`15,8`).",
      },
      {
        id: "algorithms-testing-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "Dry-run this algorithm with input sequence `14, 9, 22, 6, 17`:\n`High ← 0`\n`Low ← 999`\n`FOR i ← 1 TO 5`\n`  INPUT X`\n`  IF X > High THEN High ← X ENDIF`\n`  IF X < Low THEN Low ← X ENDIF`\n`NEXT i`\n`OUTPUT High - Low`\nWhat single integer is output?",
        options: ["`22`", "`16`", "`13`", "`6`"],
        answerIndex: 1,
        hints: [
          "Track both `High` and `Low` across all five inputs `14, 9, 22, 6, 17`.",
          "Notice the final line outputs **`High - Low`** (the range), not `High` or `Low` alone!",
        ],
        explanation:
          "Trace: `14` → `High=14, Low=14`; `9` → `Low=9`; `22` → `High=22`; `6` → `Low=6`; `17` → unchanged. At the end `High = 22` and `Low = 6`, so `OUTPUT High - Low` prints `22 - 6 =` **`16`**. Students often misread the last line and output `High` (`22`), or miss `6` and compute `22 - 9 = 13`.",
      },
      {
        id: "algorithms-testing-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        question:
          "Examine this `REPEAT..UNTIL` loop intended to read exactly `10` exam scores:\n`Count ← 1`\n`REPEAT`\n`  INPUT Score`\n`  Count ← Count + 1`\n`UNTIL Count = 10`\nHow many scores are actually read, and what value of `Count` appears on the final row of its trace table?",
        options: [
          "`10` scores are read, and `Count` finishes at `10`",
          "`10` scores are read, and `Count` finishes at `11`",
          "`9` scores are read, and `Count` finishes at `9`",
          "`9` scores are read, and `Count` finishes at `10`",
        ],
        answerIndex: 3,
        hints: [
          "Test with a mini trace: after 1st score `Count` goes `1 → 2`; after 2nd score `Count` goes `2 → 3`.",
          "Following that pattern, after the **9th** score what does `Count` become?",
        ],
        explanation:
          "Because `Count` starts at `1` and increments after each input, the 1st input raises `Count` to `2`, ..., and the **9th** input raises `Count` to **`10`**, immediately satisfying `UNTIL Count = 10`! Thus only **`9` scores** are read (classic off-by-one bug) and `Count` finishes at **`10`** in the trace table.",
      },
      {
        id: "algorithms-testing-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "computational-pdls",
        question:
          "Why does computational thinking encourage applying **abstraction** before designing individual subroutines in a complex system?",
        options: [
          "Because abstraction automatically translates flowcharts into executable machine code",
          "Because abstraction increases the number of stored attributes so every real-world detail is kept",
          "Because abstraction shrinks the state space by removing irrelevant details before coding modules",
          "Because abstraction replaces the Testing stage by proving that no syntax errors exist",
        ],
        answerIndex: 2,
        hints: [
          "Think about how human working memory copes when unnecessary variables and clutter are removed.",
          "Fewer irrelevant details means smaller, cleaner interfaces for every subroutine.",
        ],
        explanation:
          "**Abstraction** removes unnecessary details to shrink the state space and variables each module must handle, making subroutines cleaner to design, code, and debug. A common misconception is thinking abstraction adds extra real-world attributes or eliminates the Testing stage.",
      },
      {
        id: "algorithms-testing-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "flowcharts-pseudocode",
        question:
          "Consider this CIE pseudocode:\n`Neg ← 0`\n`INPUT T`\n`WHILE T <> 999 DO`\n`  IF T < 0 THEN Neg ← Neg + 1 ENDIF`\n`  INPUT T`\n`ENDWHILE`\n`OUTPUT Neg`\nIf drawn as a standard CIE 0478 flowchart, how many **Decision diamonds** and how many **Parallelograms** are needed?",
        options: [
          "`1` Decision diamond and `2` Parallelograms",
          "`2` Decision diamonds and `3` Parallelograms",
          "`2` Decision diamonds and `2` Parallelograms",
          "`3` Decision diamonds and `1` Parallelogram",
        ],
        answerIndex: 1,
        hints: [
          "Count every conditional test (`WHILE` condition AND `IF` condition) for Decision diamonds.",
          "Count every `INPUT` and `OUTPUT` statement (before the loop, inside the loop, and after the loop) for Parallelograms!",
        ],
        explanation:
          "There are **`2` Decision diamonds** (`T <> 999?` for the `WHILE` loop and `T < 0?` for the `IF` test) and **`3` Parallelograms** (initial `INPUT T`, in-loop `INPUT T`, and final `OUTPUT Neg`). A common mistake is forgetting either the `WHILE` diamond or the priming `INPUT T` parallelogram.",
      },
    ],
  },
];

import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "algorithms-testing-p3",
    title: "Written Paper 3",
    questions: [
      {
        id: "algorithms-testing-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "computational-pdls",
        marks: 3,
        question:
          "A city bike-hire company is building a mobile app with modules for bike unlocking, journey pricing, and fault reporting. Explain what a **structure diagram** shows, state which PDLC stage produces it, and describe one benefit of splitting the app into smaller sub-systems. [3]",
        hints: [
          "Think of how a structure diagram visually arranges parent systems and child modules during planning before coding begins.",
        ],
        modelAnswer:
          "A structure diagram is a top-down hierarchical tree showing how a computer system is broken down into smaller modules and sub-sub-systems. It is produced during the Design stage of the PDLC. Breaking the bike-hire app into separate modules allows different programmers to code and test unlocking, pricing, and fault reporting independently and isolates bugs so edits to one routine do not break others.",
        markScheme: [
          {
            point: "Defines a structure diagram as a top-down / hierarchical tree showing breakdown into modules / sub-systems.",
            keywords: ["hierarchical", "top-down", "tree", "broken down"],
          },
          {
            point: "Identifies the Design stage of the PDLC.",
            keywords: ["design"],
          },
          {
            point: "Gives one valid benefit of decomposition (e.g. parallel team work, independent testing, easier debugging, reusable subroutines).",
            keywords: ["independently", "different programmers", "isolates", "reusable", "parallel", "easier to debug"],
          },
        ],
        commonError:
          "Confusing a structure diagram with a flowchart (mentioning loops or `Yes`/`No` branches) or placing it in the Analysis stage instead of Design.",
      },
      {
        id: "algorithms-testing-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "flowcharts-pseudocode",
        marks: 3,
        question:
          "Describe the exact purpose of **(a)** a Parallelogram, **(b)** a Decision diamond (including its mandatory arrow-labelling rule), and **(c)** a Rectangle with double vertical side bars in a CIE 0478 flowchart. [3]",
        hints: [
          "Match each geometric shape to its exact CIE role: user I/O, Boolean branching with two labelled exits, and calling external procedures/functions.",
        ],
        modelAnswer:
          "(a) A Parallelogram represents Input and Output operations such as reading user data or displaying results. (b) A Decision diamond evaluates a Boolean condition and has one entry arrow plus two exit arrows that must be labelled Yes/No or True/False. (c) A Rectangle with double vertical side bars represents a Subroutine call invoking a pre-defined procedure or function written elsewhere.",
        markScheme: [
          {
            point: "Parallelogram is used for Input and Output (`INPUT`/`OUTPUT`).",
            keywords: ["input", "output"],
          },
          {
            point: "Decision diamond tests a Boolean condition with two exit arrows labelled `Yes`/`No` (or `True`/`False`).",
            keywords: ["yes/no", "true/false", "boolean", "labelled"],
          },
          {
            point: "Double-barred rectangle calls a pre-defined subroutine (procedure or function).",
            keywords: ["subroutine", "procedure", "function", "pre-defined"],
          },
        ],
        commonError:
          "Forgetting to state that BOTH exit arrows from a Decision diamond must be labelled `Yes`/`No` (or `True`/`False`), or confusing a parallelogram with a process rectangle.",
      },
      {
        id: "algorithms-testing-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "standard-algorithms",
        marks: 4,
        question:
          "An Arctic weather station stores 10 daily Celsius readings, all strictly between `-45` and `-2`, inside a 1D array `ArcticTemp[1:10]`. Explain why setting `Highest ← 0` fails to find the warmest reading, then write CIE 0478 pseudocode to find and output both the warmest and coldest readings reliably. [4]",
        hints: [
          "Compare any sub-zero temperature like `-5` against `Highest = 0` — is `-5 > 0` ever `TRUE`?",
          "Initialise BOTH `Highest` and `Lowest` to `ArcticTemp[1]`, then loop `FOR i ← 2 TO 10` comparing with `>` and `<`.",
        ],
        modelAnswer:
          "Setting Highest ← 0 fails because every recorded reading is negative (less than 0), so ArcticTemp[i] > Highest is never true and the algorithm wrongly outputs 0 even though 0 is not in the dataset.\n\nHighest ← ArcticTemp[1]\nLowest ← ArcticTemp[1]\nFOR i ← 2 TO 10\n  IF ArcticTemp[i] > Highest THEN\n    Highest ← ArcticTemp[i]\n  ENDIF\n  IF ArcticTemp[i] < Lowest THEN\n    Lowest ← ArcticTemp[i]\n  ENDIF\nNEXT i\nOUTPUT Highest, Lowest",
        markScheme: [
          {
            point: "Explains every temperature is negative / below `0`, so `> 0` is never true and `0` is wrongly output.",
            keywords: ["negative", "never true", "less than 0", "below 0"],
          },
          {
            point: "Safely initialises both `Highest` and `Lowest` to `ArcticTemp[1]` (or extreme values like `-9999` and `9999`).",
            keywords: ["arctictemp[1]", "-9999", "-999", "9999"],
          },
          {
            point: "Loops through remaining elements (`FOR i ← 2 TO 10` or `1 TO 10`) updating `Highest` when `>` and `Lowest` when `<`.",
            keywords: ["> highest", "< lowest"],
          },
          {
            point: "Outputs both `Highest` and `Lowest` after the loop ends.",
            keywords: ["output highest", "lowest"],
          },
        ],
        commonError:
          "Initialising `Lowest ← 0` or `Highest ← 0` with negative data, or putting `OUTPUT` inside the `FOR` loop instead of after `NEXT i`.",
      },
      {
        id: "algorithms-testing-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        marks: 4,
        question:
          "A courier system requires every parcel code to follow the template `PK9042` (two uppercase letters then four digits) and every parcel weight to be a whole number from `1` to `30` kg inclusive. Explain why a **Length check** alone is insufficient for the parcel code, name the stronger validation check needed, and explain why a **Type check** is still needed alongside a **Range check** for parcel weight. [4]",
        hints: [
          "Give a concrete 6-character example that passes a length check of `6` yet breaks the `LL9999` pattern.",
          "Think of a decimal weight such as `4.5` — would a range check (`1..30`) reject `4.5`?",
        ],
        modelAnswer:
          "A Length check only counts total characters, so it would wrongly accept invalid 6-character codes such as 123456 or ABCDEF. A Format check is needed instead to verify the exact pattern of two letters followed by four digits. For parcel weight, a Range check only confirms a number lies between 1 and 30, so decimal values like 4.5 (or wrong-type data) must be caught by a Type check confirming the input is strictly an integer.",
        markScheme: [
          {
            point: "Explains Length check only counts characters and would accept invalid 6-character strings like `123456` or `ABCDEF`.",
            keywords: ["counts", "only counts", "123456", "abcdef", "character count"],
          },
          {
            point: "Names Format check (or Picture check) to enforce the pattern of letters and digits.",
            keywords: ["format check", "picture check"],
          },
          {
            point: "Explains Range check only tests minimum/maximum numeric bounds (`1..30`) and does not guarantee integer type.",
            keywords: ["between 1 and 30", "bounds", "decimal", "4.5"],
          },
          {
            point: "States Type check ensures the entered weight is specifically an `INTEGER` (rejecting decimals or text strings).",
            keywords: ["integer", "real", "string", "whole-number type"],
          },
        ],
        commonError:
          "Assuming a Range check `1..30` automatically rejects decimals like `4.5` or text strings without a separate Type check.",
      },
      {
        id: "algorithms-testing-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "trace-tables-errors",
        marks: 4,
        question:
          "Dry-run this CIE pseudocode with input sequence `8, 15, 4, 21, 0, 12`, showing the initial values, how `Num`, `Total`, and `Count` update at each step, and the exact final output:\n`Total ← 0`\n`Count ← 0`\n`INPUT Num`\n`WHILE Num <> 0 DO`\n`  IF Num > 10 THEN`\n`    Total ← Total + Num`\n`    Count ← Count + 1`\n`  ENDIF`\n`  INPUT Num`\n`ENDWHILE`\n`OUTPUT Total, Count` [4]",
        hints: [
          "Check each input before `0` against `Num > 10`: only `15` and `21` satisfy `Num > 10`!",
          "Watch what happens when `Num = 0` arrives: does the loop stop BEFORE `12` is ever read?",
        ],
        modelAnswer:
          "Initialisation: Total = 0, Count = 0.\nStep 1: Num = 8 (8 <> 0 true, 8 > 10 false — Total and Count unchanged).\nStep 2: Num = 15 (15 > 10 true — Total becomes 15, Count becomes 1).\nStep 3: Num = 4 (4 > 10 false — unchanged).\nStep 4: Num = 21 (21 > 10 true — Total becomes 36, Count becomes 2).\nStep 5: Num = 0 (0 <> 0 false — loop exits immediately before 12 is ever read).\nFinal OUTPUT: 36, 2.",
        markScheme: [
          {
            point: "Records initial `Total = 0`, `Count = 0`, and skips updating on `Num = 8` and `Num = 4`.",
            keywords: ["unchanged", "total = 0", "false"],
          },
          {
            point: "Updates `Total = 15, Count = 1` for `Num = 15` and `Total = 36, Count = 2` for `Num = 21`.",
            keywords: ["total becomes 15", "total = 15", "total becomes 36", "total = 36"],
          },
          {
            point: "Shows `Num = 0` terminates the `WHILE` loop immediately so `12` is never processed.",
            keywords: ["before 12", "never read", "exits", "terminates"],
          },
          {
            point: "States exact final output `36, 2` (or `36` and `2`).",
            keywords: ["36, 2", "36 and 2"],
          },
        ],
        commonError:
          "Continuing past the sentinel `0` to include `12` (giving `48, 3`), or incrementing `Count` for inputs `<= 10` (`8` and `4`).",
      },
      {
        id: "algorithms-testing-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "standard-algorithms",
        marks: 4,
        question:
          "Trace an **optimised ascending Bubble Sort** (using BOTH a `Swap` flag and shrinking `Last` starting at `3`) on the 4-element array `[24, 11, 18, 30]`. Show the array state after each pass and state the final total number of passes, comparisons, and swaps before termination. [4]",
        hints: [
          "Pass 1 (`Last = 3`): compare `(24,11)` swap, `(24,18)` swap, `(24,30)` no swap → `[11, 18, 24, 30]`. Because swaps occurred, `Swap = TRUE`!",
          "Don't forget Pass 2 (`Last = 2`): it compares `(11,18)` and `(18,24)` with `0` swaps (`Swap = FALSE`), ending the sort!",
        ],
        modelAnswer:
          "Pass 1 (Last = 3): (24, 11) swaps to [11, 24, 18, 30]; (24, 18) swaps to [11, 18, 24, 30]; (24, 30) no swap. End of Pass 1: [11, 18, 24, 30] with 3 comparisons, 2 swaps, Swap = TRUE, Last = 2.\nPass 2 (Last = 2): compares (11, 18) and (18, 24) with 0 swaps, so Swap remains FALSE and UNTIL Swap = FALSE terminates the sort. End of Pass 2: [11, 18, 24, 30] with 2 comparisons and 0 swaps.\nTotals: 2 passes, 5 comparisons, and 2 swaps.",
        markScheme: [
          {
            point: "Correct Pass 1 state `[11, 18, 24, 30]` with `3` comparisons and `2` swaps (`Swap = TRUE`).",
            keywords: ["[11, 18, 24, 30]", "3 comparisons"],
          },
          {
            point: "Shows Pass 2 verification pass (`Last = 2`) makes `2` comparisons and `0` swaps so `Swap = FALSE` exits.",
            keywords: ["pass 2", "0 swaps", "swap remains false", "swap = false"],
          },
          {
            point: "Correct total passes (`2 passes`) and total swaps (`2 swaps`).",
            keywords: ["2 passes", "2 swaps"],
          },
          {
            point: "Correct total comparisons (`5 comparisons`, from `3 + 2`).",
            keywords: ["5 comparisons"],
          },
        ],
        commonError:
          "Answering `1 pass` and `3 comparisons` because the array is already sorted after Pass 1, forgetting that the algorithm needs the zero-swap Pass 2 to discover `Swap = FALSE`!",
      },
      {
        id: "algorithms-testing-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        marks: 4,
        question:
          "A medical freezer controller accepts whole-degree temperatures from `-30` to `-5` inclusive. State **(a)** both extreme test values, **(b)** the lower boundary test pair, **(c)** the upper boundary test pair (stating accepted or rejected for each value), and **(d)** why normal and abnormal data alone cannot expose a `<` vs `<=` off-by-one bug. [4]",
        hints: [
          "Check negative numbers carefully on a number line: `-31 < -30` (below lower limit) and `-4 > -5` (above upper limit)!",
          "For part (d), test `-18` (normal) and `20` (abnormal) on `T > -30 AND T < -5` vs `T >= -30 AND T <= -5`.",
        ],
        modelAnswer:
          "(a) Extreme test data: -30 (accepted) and -5 (accepted), the smallest and largest valid values on the limits. (b) Lower boundary pair: -31 (rejected) and -30 (accepted). (c) Upper boundary pair: -5 (accepted) and -4 (rejected). (d) Normal values inside the range (such as -18) pass both strict and inclusive inequalities, while abnormal values far outside (such as 20) fail both, so only edge/boundary values expose whether <= or < was coded.",
        markScheme: [
          {
            point: "Extreme data: `-30` and `-5`, both explicitly stated as accepted.",
            keywords: ["-30 (accepted)", "-5 (accepted)"],
          },
          {
            point: "Lower boundary pair: `-31` (rejected) and `-30` (accepted).",
            keywords: ["-31 (rejected)", "-31 and -30"],
          },
          {
            point: "Upper boundary pair: `-5` (accepted) and `-4` (rejected).",
            keywords: ["-4 (rejected)", "-5 and -4"],
          },
          {
            point: "Explains normal data passes both `<` and `<=` while abnormal data fails both, so only boundary/edge data catches `<` vs `<=` defects.",
            keywords: ["pass both", "fail both", "inclusive", "strict"],
          },
        ],
        commonError:
          "Misordering negative integers by giving `-29` instead of `-31` as the rejected lower neighbour, or giving `-6` instead of `-4` as the rejected upper neighbour!",
      },
      {
        id: "algorithms-testing-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "computational-pdls",
        marks: 3,
        question:
          "Explain what it means to describe the CIE Program Development Life Cycle (PDLC) as **iterative**, and illustrate your answer with a concrete scenario where a finding during **Testing** sends developers back to earlier stages. [3]",
        hints: [
          "Think of feedback loops: stages do not run strictly once in a one-way line.",
          "Give a clear example (such as boundary testing exposing a missing decimal input or logic flaw) and trace which earlier stages must be updated.",
        ],
        modelAnswer:
          "Iterative means the four PDLC stages repeat in feedback cycles rather than running strictly once from start to finish, allowing earlier stages to be refined whenever issues emerge. For example, during Testing of a booking app, boundary tests might reveal that users need to enter half-hour slots like 1.5 hours, which the integer-only design rejects. Developers must loop back to Analysis to update the requirements specification and to Design to revise flowcharts and pseudocode before re-coding and re-testing.",
        markScheme: [
          {
            point: "Defines iterative as repeating stages in cycles / looping back to refine earlier work rather than a one-way sequence.",
            keywords: ["cycles", "loop", "repeat", "feedback", "refine"],
          },
          {
            point: "Provides a concrete Testing discovery (e.g. a logic error, boundary failure, or missing requirement such as decimal inputs).",
            keywords: ["reveal", "logic error", "half-hour", "decimal", "missing requirement", "flaw"],
          },
          {
            point: "Shows returning to Analysis and/or Design (updating requirements, flowcharts, or pseudocode) before re-coding and re-testing.",
            keywords: ["analysis", "design", "pseudocode", "re-coding", "re-testing"],
          },
        ],
        commonError:
          "Writing only that 'iterative means using a `FOR` or `WHILE` loop inside the code' instead of explaining feedback cycles across PDLC stages.",
      },
      {
        id: "algorithms-testing-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "flowcharts-pseudocode",
        marks: 4,
        question:
          "Write CIE 0478 pseudocode using a **`WHILE`** loop that repeatedly inputs item prices until the rogue value `0` is entered. Any negative price must be rejected with `\"Invalid price\"` and ignored; valid positive prices are added to a running total and counted. After the loop terminates, output the total cost and valid item count. [4]",
        hints: [
          "Initialise `TotalCost ← 0` and `ItemCount ← 0`, then perform a priming `INPUT Price` BEFORE `WHILE Price <> 0 DO`.",
          "Remember to place a second `INPUT Price` at the bottom of the `WHILE` loop (outside the `IF..ELSE`) so the loop never runs forever!",
        ],
        modelAnswer:
          "TotalCost ← 0\nItemCount ← 0\nINPUT Price\nWHILE Price <> 0 DO\n  IF Price < 0 THEN\n    OUTPUT \"Invalid price\"\n  ELSE\n    TotalCost ← TotalCost + Price\n    ItemCount ← ItemCount + 1\n  ENDIF\n  INPUT Price\nENDWHILE\nOUTPUT TotalCost, ItemCount",
        markScheme: [
          {
            point: "Initialises `TotalCost ← 0`, `ItemCount ← 0` before the loop and performs priming `INPUT Price`.",
            keywords: ["totalcost", "itemcount", "input price"],
          },
          {
            point: "Uses CIE `WHILE Price <> 0 DO ... ENDWHILE` loop structure (using `<>`, not `!=`).",
            keywords: ["<> 0", "endwhile"],
          },
          {
            point: "Rejects negative prices (`IF Price < 0`) outputting `\"Invalid price\"` and accumulates valid positive prices and count in `ELSE`.",
            keywords: ["< 0", "else", "+ price", "+ 1"],
          },
          {
            point: "Reads next `INPUT Price` inside the loop before `ENDWHILE` and outputs final total and count after `ENDWHILE`.",
            keywords: ["output totalcost", "endwhile\noutput"],
          },
        ],
        commonError:
          "Forgetting the second `INPUT Price` inside the `WHILE` loop (causing an infinite loop) or writing Python's `!=` instead of CIE's `<>`.",
      },
      {
        id: "algorithms-testing-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        marks: 4,
        question:
          "The algorithm below is meant to input 15 valid exam percentages (`0` to `100` inclusive), printing `\"Error\"` for invalid inputs, and output the total and average of the 15 valid percentages, but it has **four logic errors**:\n`1  Count ← 1`\n`2  REPEAT`\n`3    Total ← 0`\n`4    INPUT Mark`\n`5    IF Mark < 0 AND Mark > 100 THEN`\n`6      OUTPUT \"Error\"`\n`7    ELSE`\n`8      Total ← Mark`\n`9      Count ← Count + 1`\n`10   ENDIF`\n`11 UNTIL Count = 15`\n`12 OUTPUT Total, Total / 15`\nIdentify all four errors by line number and write the corrected pseudocode for each. [4]",
        hints: [
          "Use the CIE 4-suspect bug checklist: 1) initialisations inside/outside loops, 2) `AND` vs `OR`, 3) overwriting vs accumulating, 4) off-by-one loop count.",
          "Test `Count` starting at `1` up to `UNTIL Count = 15` — how many valid marks actually get counted (`1→2, ..., 14→15`)?",
        ],
        modelAnswer:
          "1) Line 3 resets Total to 0 on every iteration; move Total ← 0 above Line 2 before REPEAT. 2) Line 5 uses an impossible AND condition; change it to IF Mark < 0 OR Mark > 100 THEN. 3) Line 8 overwrites Total instead of summing; change it to Total ← Total + Mark. 4) Line 1 starts Count at 1 while Line 11 stops at 15, accepting only 14 marks; change Line 1 to Count ← 0 (or change Line 11 to UNTIL Count > 15).",
        markScheme: [
          {
            point: "Line 3 fix: move `Total ← 0` before / above Line 2 (`REPEAT`) so it does not reset each iteration.",
            keywords: ["line 3", "above line 2", "before repeat", "outside"],
          },
          {
            point: "Line 5 fix: change `AND` to `OR` (`IF Mark < 0 OR Mark > 100 THEN`).",
            keywords: ["line 5", "< 0 or", "or mark > 100"],
          },
          {
            point: "Line 8 fix: accumulate sum with `Total ← Total + Mark` instead of overwriting.",
            keywords: ["line 8", "total + mark"],
          },
          {
            point: "Line 1 / Line 11 off-by-one fix: change Line 1 to `Count ← 0` (or Line 11 to `UNTIL Count > 15` / `= 16`) so 15 marks are processed.",
            keywords: ["count ← 0", "count = 0", "count > 15", "count = 16", "14 marks"],
          },
        ],
        commonError:
          "Missing the off-by-one bug on Line 1 / Line 11 because `Count ← 1` with `UNTIL Count = 15` looks right at first glance until dry-run!",
      },
    ],
  },
  {
    id: "algorithms-testing-p4",
    title: "Written Paper 4",
    questions: [
      {
        id: "algorithms-testing-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "computational-pdls",
        marks: 3,
        question:
          "A software team is designing a flight-booking platform. Distinguish between **abstraction**, **decomposition**, and **algorithmic thinking**, giving one concrete example of each for this platform. [3]",
        hints: [
          "Cover all three computational thinking pillars: filtering out irrelevant clutter, splitting into sub-systems, and defining ordered step-by-step instructions.",
        ],
        modelAnswer:
          "Abstraction keeps only essential flight data such as flight number, departure time, and seat availability while filtering out irrelevant details like aircraft paint livery. Decomposition splits the platform into smaller modules such as Flight Search, Seat Selection, Payment Processing, and Ticket Issue. Algorithmic thinking defines a clear, ordered, finite sequence of steps to solve a task, such as checking seat availability, reserving the seat, and calculating the fare with taxes.",
        markScheme: [
          {
            point: "Defines abstraction (keeping essential details, removing unnecessary detail) with a concrete flight-booking example.",
            keywords: ["essential", "irrelevant", "filtering", "livery", "unnecessary"],
          },
          {
            point: "Defines decomposition (splitting complex system into smaller sub-systems/modules) with named flight-booking modules.",
            keywords: ["smaller", "modules", "sub-systems", "seat selection", "payment"],
          },
          {
            point: "Defines algorithmic thinking (ordered, finite step-by-step instructions) with a concrete flight-booking procedure.",
            keywords: ["ordered", "finite", "step-by-step", "sequence of steps", "reserving"],
          },
        ],
        commonError:
          "Giving textbook definitions without providing a concrete flight-booking example for each of the three concepts.",
      },
      {
        id: "algorithms-testing-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "validation-verification-testing",
        marks: 3,
        question:
          "A clinic receptionist types patient weights from printed referral forms into a computer database. Describe **two verification methods** that detect copying slips during data entry, and explain one limitation that verification alone cannot prevent. [3]",
        hints: [
          "Name and explain the two CIE verification methods (Double entry and Visual/Screen check), then think about mistakes already present on the paper referral form.",
        ],
        modelAnswer:
          "1) Double entry: two clerks (or the receptionist twice) enter each weight independently and the software compares both entries, flagging any mismatch. 2) Visual check (screen check): the receptionist reads the displayed on-screen weight side-by-side against the printed referral sheet before saving. Limitation: verification only checks accurate copying from the paper source, so if the original printed referral form itself contains a wrong weight (or both double-entry typists misread the same unclear digit identically), verification will not catch the error.",
        markScheme: [
          {
            point: "Describes Double entry (entered twice and compared by computer for mismatch).",
            keywords: ["double entry", "twice", "compares", "mismatch"],
          },
          {
            point: "Describes Visual / Screen check (human compares screen display against original printed source document).",
            keywords: ["visual check", "screen check", "side-by-side", "printed"],
          },
          {
            point: "Explains a valid limitation: cannot detect an error already on the original source document (or identical misreading by both typists).",
            keywords: ["original", "source", "identically", "misread"],
          },
        ],
        commonError:
          "Listing Range check or Type check (which are validation checks, not verification methods) when asked for verification.",
      },
      {
        id: "algorithms-testing-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "flowcharts-pseudocode",
        marks: 3,
        question:
          "Explain three syntax rules specific to **CIE 0478 pseudocode** (covering assignment, relational equality/inequality operators, and keyword/Boolean capitalisation), providing a brief CIE pseudocode example for each rule. [3]",
        hints: [
          "Contrast CIE pseudocode symbols (`←`, `=`, `<>`) against Python (`=`, `==`, `!=`).",
          "Also recall how keywords (`IF`, `THEN`, `ENDIF`) and Boolean operators (`AND`, `OR`, `NOT`) are capitalised.",
        ],
        modelAnswer:
          "1) Assignment uses the left-pointing arrow ← rather than =, for example Total ← Total + 5. 2) Relational comparisons use single = for equality and <> for not equal to (rather than == and !=), for example IF Code <> 0 AND Flag = TRUE THEN. 3) Reserved keywords and Boolean operators (AND, OR, NOT) are written in UPPERCASE while identifiers use meaningful names without spaces, for example WHILE NOT Found DO.",
        markScheme: [
          {
            point: "Assignment uses left-pointing arrow `←` with a valid example (e.g. `Total ← 0`).",
            keywords: ["←", "arrow", "left-pointing"],
          },
          {
            point: "Equality uses `=` (not `==`) and not-equal uses `<>` (not `!=`) with an example.",
            keywords: ["<>", "single =", "not equal"],
          },
          {
            point: "Keywords and Boolean operators (`AND`, `OR`, `NOT`) are written in UPPERCASE (and identifiers have no spaces) with an example.",
            keywords: ["uppercase", "no spaces", "without spaces", "while not"],
          },
        ],
        commonError:
          "Writing Python's `==` or `!=` inside CIE pseudocode examples, or using `=` for assignment instead of `←`.",
      },
      {
        id: "algorithms-testing-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "standard-algorithms",
        marks: 4,
        question:
          "Explain the purpose of **both** standard optimisations in a CIE 0478 ascending Bubble Sort (`Swap` flag and `Last ← Last - 1`), and explain why a `Temp` variable is essential when swapping `Arr[i]` and `Arr[i + 1]`, giving the three swap lines. [4]",
        hints: [
          "What does `Swap = FALSE` at the end of a pass tell us, and where is the largest remaining item locked after each pass?",
          "Trace what gets lost if you try `Arr[i] ← Arr[i + 1]` directly before saving `Arr[i]` into `Temp`.",
        ],
        modelAnswer:
          "1) The Swap Boolean flag detects when a full pass completes with zero swaps (Swap stays FALSE), proving the array is already sorted so the outer loop exits early instead of doing wasted passes. 2) Decrementing Last ← Last - 1 works because each pass locks the next largest element into its final position at the tail of the array, avoiding redundant comparisons against already-sorted tail elements. 3) Without Temp, writing Arr[i] ← Arr[i + 1] immediately overwrites and destroys Arr[i]'s original value so both slots end up identical. 4) The three swap lines are: Temp ← Arr[i], Arr[i] ← Arr[i + 1], and Arr[i + 1] ← Temp.",
        markScheme: [
          {
            point: "`Swap` flag stops early when a full pass makes zero swaps (`Swap = FALSE`), proving the array is sorted.",
            keywords: ["zero swaps", "early", "already sorted", "stays false"],
          },
          {
            point: "`Last ← Last - 1` skips already-sorted tail elements because each pass places the next largest value at the end.",
            keywords: ["largest", "tail", "final position", "redundant"],
          },
          {
            point: "Explains omitting `Temp` overwrites / loses `Arr[i]`'s original value leaving both slots identical.",
            keywords: ["overwrites", "destroys", "loses", "identical"],
          },
          {
            point: "Gives the exact 3-line swap pattern (`Temp ← Arr[i]`, `Arr[i] ← Arr[i + 1]`, `Arr[i + 1] ← Temp`).",
            keywords: ["temp ← arr[i]", "arr[i + 1] ← temp"],
          },
        ],
        commonError:
          "Reversing the order of the three swap lines (e.g. writing `Arr[i] ← Arr[i + 1]` before `Temp ← Arr[i]`) or claiming `Last ← Last - 1` locks the *smallest* value at the start.",
      },
      {
        id: "algorithms-testing-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "standard-algorithms",
        marks: 5,
        question:
          "Write CIE 0478 pseudocode to search a 1D string array `ItemName[1:120]` for a user-entered `SearchItem` and **count how many times** `SearchItem` occurs (duplicates are possible). Output the total occurrences if at least one match exists, or `\"Item absent\"` otherwise. Then explain why a `REPEAT ... UNTIL Found = TRUE OR Index > 120` loop is unsuitable here. [5]",
        hints: [
          "Initialise `Matches ← 0` before a `FOR Index ← 1 TO 120` loop so every slot is inspected.",
          "Think about what `UNTIL Found = TRUE` does as soon as the *first* matching copy is found!",
        ],
        modelAnswer:
          "INPUT SearchItem\nMatches ← 0\nFOR Index ← 1 TO 120\n  IF ItemName[Index] = SearchItem THEN\n    Matches ← Matches + 1\n  ENDIF\nNEXT Index\nIF Matches > 0 THEN\n  OUTPUT Matches\nELSE\n  OUTPUT \"Item absent\"\nENDIF\n\nA REPEAT ... UNTIL Found = TRUE loop is unsuitable because it terminates immediately upon finding the first match and would never inspect the remaining array slots to count later duplicate occurrences.",
        markScheme: [
          {
            point: "Inputs `SearchItem` and initialises counter (`Matches ← 0`) before the loop.",
            keywords: ["input searchitem", "matches ← 0", "count ← 0"],
          },
          {
            point: "Loops through all `120` elements (`FOR Index ← 1 TO 120`).",
            keywords: ["for index", "to 120"],
          },
          {
            point: "Tests `ItemName[Index] = SearchItem` and increments counter (`Matches ← Matches + 1`).",
            keywords: ["itemname[index] =", "+ 1"],
          },
          {
            point: "After the loop, outputs count when `Matches > 0` or `\"Item absent\"` once in `ELSE`.",
            keywords: ["matches > 0", "else", "output matches"],
          },
          {
            point: "Explains `UNTIL Found = TRUE` stops at the first match and misses subsequent duplicates.",
            keywords: ["first match", "remaining", "terminates immediately", "misses"],
          },
        ],
        commonError:
          "Printing `\"Item absent\"` inside an `ELSE` branch inside the `FOR` loop (printing it up to 120 times!) or resetting the counter inside the loop.",
      },
      {
        id: "algorithms-testing-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "validation-verification-testing",
        marks: 4,
        question:
          "A book wholesaler uses a Modulo-11 check digit on 4-digit supplier codes with weights `5, 4, 3, 2` from left to right (`Remainder ← Sum MOD 11`, `CheckDigit ← 11 - Remainder`). Show all steps to calculate `CheckDigit` for the supplier code `4 3 2 1`, name two human data-entry errors a check digit catches, and explain why it is classified as validation. [4]",
        hints: [
          "Multiply each digit of `4, 3, 2, 1` by weights `5, 4, 3, 2` and sum all four products (`20 + 12 + 6 + 2 = 40`).",
          "Find `40 MOD 11`, then subtract from `11`; recall check digits catch single mistyped digits and adjacent transposed digits.",
        ],
        modelAnswer:
          "Weighted sum = (4 × 5) + (3 × 4) + (2 × 3) + (1 × 2) = 20 + 12 + 6 + 2 = 40. Remainder = 40 MOD 11 = 7 (since 3 × 11 = 33). CheckDigit = 11 - 7 = 4. A check digit detects mistyped single digits and adjacent transposition errors (two neighbouring digits accidentally swapped). It is classified as validation because the computer automatically checks that the entered digits satisfy a mathematical rule without comparing against a second typed copy or paper source.",
        markScheme: [
          {
            point: "Shows weighted products `20 + 12 + 6 + 2 = 40`.",
            keywords: ["40", "20", "12"],
          },
          {
            point: "Computes `40 MOD 11 = 7` and final `CheckDigit = 11 - 7 = 4`.",
            keywords: ["= 7", "11 - 7 = 4", "checkdigit = 4"],
          },
          {
            point: "Names two human errors caught: mistyped / incorrect single digits and transposed (swapped adjacent) digits.",
            keywords: ["mistyped", "transposition", "transposed", "swapped"],
          },
          {
            point: "Explains it is validation because it is an automated computer mathematical rule check (not a human/dual-copy check).",
            keywords: ["automatically", "automated", "mathematical rule"],
          },
        ],
        commonError:
          "Stopping at `Remainder = 7` and forgetting the final subtraction `11 - 7 = 4`, or calling a check digit verification.",
      },
      {
        id: "algorithms-testing-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "trace-tables-errors",
        marks: 4,
        question:
          "Dry-run the pseudocode below for input `StartVal = 53`, listing the values of `StartVal`, `Boxes`, and `OUTPUT` at each iteration, and name the two standard arithmetic operators that this loop computes:\n`Boxes ← 0`\n`WHILE StartVal >= 12 DO`\n`  StartVal ← StartVal - 12`\n`  Boxes ← Boxes + 1`\n`ENDWHILE`\n`OUTPUT Boxes, StartVal` [4]",
        hints: [
          "Subtract `12` repeatedly from `53` (`53 → 41 → 29 → 17 → 5`) while incrementing `Boxes`.",
          "Think about `53` split into groups of `12`: `Boxes = 4` (quotient) and `StartVal = 5` (remainder) — which two operators give quotient and remainder?",
        ],
        modelAnswer:
          "Initial: StartVal = 53, Boxes = 0.\nIter 1 (53 >= 12 true): StartVal = 41, Boxes = 1.\nIter 2 (41 >= 12 true): StartVal = 29, Boxes = 2.\nIter 3 (29 >= 12 true): StartVal = 17, Boxes = 3.\nIter 4 (17 >= 12 true): StartVal = 5, Boxes = 4.\nCheck 5 >= 12 false — loop exits.\nOUTPUT: 4, 5.\nThis loop computes integer division (DIV, giving quotient 4) and modulus (MOD, giving remainder 5).",
        markScheme: [
          {
            point: "Shows initial state (`53`, `0`) and intermediate subtractions `41` (`Boxes = 1`), `29` (`Boxes = 2`), `17` (`Boxes = 3`).",
            keywords: ["41", "29", "17"],
          },
          {
            point: "Shows final iteration reaching `StartVal = 5`, `Boxes = 4` and loop terminating because `5 >= 12` is false.",
            keywords: ["startval = 5", "boxes = 4", "false"],
          },
          {
            point: "States exact output `4, 5` (in the order `Boxes` then `StartVal`).",
            keywords: ["4, 5"],
          },
          {
            point: "Identifies both integer division (`DIV`) and modulus / remainder (`MOD`).",
            keywords: ["div", "mod", "quotient", "remainder"],
          },
        ],
        commonError:
          "Stopping at `17` (`3, 17`), subtracting one extra time into negative numbers (`5, -7`), or printing `5, 4` in reversed order.",
      },
      {
        id: "algorithms-testing-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "computational-pdls",
        marks: 4,
        question:
          "An automated car-park system reads entry ticket barcodes, calculates fees from duration, takes contactless payment, lifts the exit barrier, and logs daily takings. Outline a top-down **structure diagram** hierarchy (root system → 3–4 top-level sub-systems → at least 2 child sub-sub-systems under processing) and explain how this structure helps a software team during **Coding** and **Testing**. [4]",
        hints: [
          "Organise Level 1 around Input–Process–Output–Storage (e.g. Read Ticket, Process Payment/Fee, Control Exit Barrier, Log Daily Revenue).",
          "Split the Processing branch into at least two child tasks (e.g. Calculate Duration/Fee and Take Contactless Payment), then link to parallel coding and iterative module testing.",
        ],
        modelAnswer:
          "Root: Automated Car-Park System.\nLevel 1 sub-systems: (1) Scan Ticket Barcode (Input), (2) Process Fee & Payment (Process), (3) Operate Exit Barrier (Output), and (4) Store Daily Takings (Storage).\nLevel 2 sub-sub-systems under Process Fee & Payment: Calculate Parking Fee and Handle Contactless Payment.\nDuring Coding, different programmers can implement each leaf box concurrently as separate subroutines (procedures/functions). During Testing, each module can be iteratively unit-tested independently before integration so defects are quickly isolated.",
        markScheme: [
          {
            point: "Names root system and 3–4 logical Level 1 sub-systems covering inputs, processes, outputs, and storage.",
            keywords: ["level 1", "scan", "barrier", "storage", "takings"],
          },
          {
            point: "Further decomposes a processing sub-system into at least two distinct child sub-sub-systems (e.g. Calculate Fee, Handle Payment).",
            keywords: ["level 2", "calculate", "payment", "sub-sub-systems"],
          },
          {
            point: "Explains Coding benefit: parallel teamwork across developers / each box maps directly to a subroutine (procedure or function).",
            keywords: ["concurrently", "parallel", "subroutines", "procedures"],
          },
          {
            point: "Explains Testing benefit: independent / iterative module testing isolates bugs before full integration.",
            keywords: ["independently", "isolated", "unit-tested", "module"],
          },
        ],
        commonError:
          "Listing steps chronologically like a flowchart (`START → scan → IF paid...`) instead of showing a top-down hierarchical tree of sub-systems.",
      },
      {
        id: "algorithms-testing-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "flowcharts-pseudocode",
        marks: 4,
        question:
          "Describe step-by-step — explicitly naming the exact CIE 0478 flowchart shapes and exit arrow labels — how to construct a flowchart that reads a `PIN` inside a post-condition loop, prints `\"Incorrect PIN\"` whenever `PIN` is not `4821` before looping back to re-input, and prints `\"Unlocked\"` before ending once `4821` is entered. [4]",
        hints: [
          "Start with a Terminator (`START`), then a Parallelogram (`INPUT PIN`), then a Decision diamond (`PIN = 4821?` or `PIN <> 4821?`).",
          "Specify BOTH labelled exits (`Yes` and `No`), which exit loops upwards back above `INPUT PIN`, and the final Parallelogram + Terminator (`STOP`).",
        ],
        modelAnswer:
          "1) Begin with a rounded Terminator oval labelled START flowing down to a slanted Parallelogram containing INPUT PIN. 2) Connect an arrow down to a Decision diamond testing PIN = 4821? with two labelled exits (Yes and No). 3) From the No exit, draw an arrow to a Parallelogram containing OUTPUT \"Incorrect PIN\", then route a directed flowline looping back upwards into the flowline just above INPUT PIN. 4) From the Yes exit, draw an arrow to a Parallelogram containing OUTPUT \"Unlocked\", followed by a rounded Terminator oval labelled STOP.",
        markScheme: [
          {
            point: "Uses Terminator (`START`) connected to Parallelogram (`INPUT PIN`) at the entry of the post-condition loop.",
            keywords: ["terminator", "parallelogram", "input pin"],
          },
          {
            point: "Uses a Decision diamond testing `PIN = 4821?` (or `PIN <> 4821?`) with both `Yes` and `No` (or `True`/`False`) exits explicitly labelled.",
            keywords: ["diamond", "yes", "no", "labelled"],
          },
          {
            point: "Incorrect branch outputs `\"Incorrect PIN\"` in a Parallelogram and loops an arrow upwards back to `INPUT PIN`.",
            keywords: ["upwards", "looping back", "incorrect pin"],
          },
          {
            point: "Correct branch outputs `\"Unlocked\"` in a Parallelogram and terminates at a Terminator (`STOP`/`END`).",
            keywords: ["unlocked", "stop", "end"],
          },
        ],
        commonError:
          "Putting `INPUT PIN` or `OUTPUT` inside a Process rectangle, omitting `Yes`/`No` labels on the Decision diamond, or looping back to `START` instead of `INPUT PIN`.",
      },
      {
        id: "algorithms-testing-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "trace-tables-errors",
        marks: 5,
        question:
          "Dry-run this algorithm on the 1-indexed array `Readings = [16, 11, 19, 14, 23]` showing every update to `i`, `Peak`, `DropCount`, and `OUTPUT`:\n`Peak ← Readings[1]`\n`DropCount ← 0`\n`FOR i ← 2 TO 5`\n`  IF Readings[i] < Peak THEN`\n`    DropCount ← DropCount + 1`\n`  ELSE`\n`    Peak ← Readings[i]`\n`  ENDIF`\n`NEXT i`\n`OUTPUT Peak, DropCount`\nThen explain the **logic error** if `DropCount` was actually meant to count how many readings were strictly smaller than the **immediately preceding** reading, and give the corrected loop body. [5]",
        hints: [
          "Trace `i = 2..5` starting from `Peak = 16, DropCount = 0`: `11 < 16` (T), `19 < 16` (F → `Peak = 19`), `14 < 19` (T), `23 < 19` (F → `Peak = 23`).",
          "Consider `[16, 11, 14, ...]`: `14` rises from `11`, yet `14 < Peak` (`16`) would wrongly treat it as a drop! Compare against `Readings[i - 1]` separately from updating `Peak`.",
        ],
        modelAnswer:
          "Initial: Peak = 16, DropCount = 0.\ni = 2 (Readings[2] = 11): 11 < 16 true → DropCount = 1 (Peak stays 16).\ni = 3 (Readings[3] = 19): 19 < 16 false → Peak = 19.\ni = 4 (Readings[4] = 14): 14 < 19 true → DropCount = 2 (Peak stays 19).\ni = 5 (Readings[5] = 23): 23 < 19 false → Peak = 23.\nOUTPUT: 23, 2.\n\nLogic error: the IF compares Readings[i] against Peak (the highest value seen so far) instead of the previous element Readings[i - 1]. For example, in [16, 11, 14], 14 rose above 11 yet is still less than Peak (16), so it would wrongly be counted as a drop.\nFix inside the FOR loop: use two separate IF checks — IF Readings[i] < Readings[i - 1] THEN DropCount ← DropCount + 1 ENDIF and IF Readings[i] > Peak THEN Peak ← Readings[i] ENDIF.",
        markScheme: [
          {
            point: "Correct trace for `i = 2` (`DropCount = 1`, `Peak = 16`) and `i = 3` (`Peak = 19`).",
            keywords: ["dropcount = 1", "peak = 19"],
          },
          {
            point: "Correct trace for `i = 4` (`DropCount = 2`) and `i = 5` (`Peak = 23`).",
            keywords: ["dropcount = 2", "peak = 23"],
          },
          {
            point: "States exact output `23, 2`.",
            keywords: ["23, 2"],
          },
          {
            point: "Identifies the logic error: comparing against `Peak` (highest so far) rather than `Readings[i - 1]` (previous element).",
            keywords: ["highest value", "so far", "readings[i - 1]", "previous element"],
          },
          {
            point: "Gives corrected loop body using `IF Readings[i] < Readings[i - 1]` separately from `IF Readings[i] > Peak`.",
            keywords: ["< readings[i - 1]", "> peak"],
          },
        ],
        commonError:
          "Assuming the code works because `23, 2` happens to give the right count on `[16, 11, 19, 14, 23]`, missing that `[16, 11, 14]` exposes comparing against `Peak` instead of `Readings[i - 1]`!",
      },
    ],
  },
];

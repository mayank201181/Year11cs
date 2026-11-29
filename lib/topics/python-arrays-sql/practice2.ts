import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "python-arrays-sql-p3",
    title: "Written Paper 3",
    questions: [
      {
        id: "python-arrays-sql-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "variables-types-operators",
        marks: 3,
        question:
          "Explain why a school attendance system should store a parent telephone number such as `\"07845 312090\"` as a `STRING` rather than an `INTEGER`, and state the exact CIE 0478 data type for **(a)** a student's single-letter house code (`'R'`) and **(b)** a student's attendance percentage (`96.5`).",
        hints: [
          "Think about what happens to leading zeros and spaces in an `INTEGER`, and check the exact CIE keywords for single characters and decimals.",
        ],
        modelAnswer:
          "A telephone number must be stored as a STRING because an INTEGER strips the leading zero (turning 07845 into 7845), cannot contain embedded spaces, and telephone numbers are never used in arithmetic calculations. (a) A single-letter house code uses CHAR. (b) An attendance percentage with a decimal part uses REAL.",
        markScheme: [
          {
            point: "Storing a phone number as `INTEGER` strips leading zeros / rejects spaces (and no arithmetic is performed on phone numbers).",
            keywords: ["leading zero", "strip", "space", "arithmetic"],
          },
          {
            point: "Part (a): exact CIE data type `CHAR` for a single character.",
            keywords: ["char"],
          },
          {
            point: "Part (b): exact CIE data type `REAL` for a decimal number.",
            keywords: ["real"],
          },
        ],
        commonError:
          "Writing Python's `float` instead of CIE's `REAL`, or choosing `STRING` instead of `CHAR` for a single character.",
      },
      {
        id: "python-arrays-sql-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "variables-types-operators",
        marks: 4,
        question:
          "A factory packs chocolate bars into cartons of `24`. Given an `INTEGER` variable `TotalBars`, write CIE 0478 pseudocode that declares a constant `CartonSize` equal to `24`, declares `FullCartons` and `Leftover` as integers, calculates both using `DIV` and `MOD`, and outputs them. Also state the exact two outputs when `TotalBars ← 130`.",
        hints: [
          "Remember CIE constant syntax has NO `DECLARE` or `: TYPE`: `CONSTANT CartonSize ← 24`.",
          "Use `TotalBars DIV CartonSize` for full cartons and `TotalBars MOD CartonSize` for leftover bars; check `24 × 5 = 120`.",
        ],
        modelAnswer:
          "CONSTANT CartonSize ← 24\nDECLARE FullCartons, Leftover : INTEGER\nFullCartons ← TotalBars DIV CartonSize\nLeftover ← TotalBars MOD CartonSize\nOUTPUT FullCartons\nOUTPUT Leftover\nWhen TotalBars = 130: 24 × 5 = 120 with remainder 10, so FullCartons = 5 and Leftover = 10.",
        markScheme: [
          {
            point: "Declares `CONSTANT CartonSize ← 24` and `DECLARE FullCartons, Leftover : INTEGER`.",
            keywords: ["constant cartonsize", "declare fullcartons"],
          },
          {
            point: "Calculates whole cartons with `DIV` (`TotalBars DIV CartonSize` or `DIV(TotalBars, CartonSize)`).",
            keywords: ["div cartonsize", "div(totalbars", "div 24"],
          },
          {
            point: "Calculates remaining bars with `MOD` (`TotalBars MOD CartonSize` or `MOD(TotalBars, CartonSize)`).",
            keywords: ["mod cartonsize", "mod(totalbars", "mod 24"],
          },
          {
            point: "Outputs both values and correctly traces `FullCartons = 5` and `Leftover = 10` for `TotalBars = 130`.",
            keywords: ["5", "10"],
          },
        ],
        commonError:
          "Writing `DECLARE CONSTANT CartonSize : INTEGER ← 24` instead of `CONSTANT CartonSize ← 24`, or using `/` instead of `DIV`.",
      },
      {
        id: "python-arrays-sql-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "selection-iteration",
        marks: 4,
        question:
          "Rewrite this nested `IF` statement as a clean CIE 0478 `CASE OF ... OTHERWISE ... ENDCASE` statement, and explain one reason why `CASE OF` is preferred here:\n`IF Choice = 'N' THEN`\n`  OUTPUT \"New Game\"`\n`ELSE`\n`  IF Choice = 'L' THEN`\n`    OUTPUT \"Load Game\"`\n`  ELSE`\n`    IF Choice = 'Q' THEN`\n`      OUTPUT \"Quit\"`\n`    ELSE`\n`      OUTPUT \"Invalid option\"`\n`    ENDIF`\n`  ENDIF`\n`ENDIF`",
        hints: [
          "Start with `CASE OF Choice`, place a colon `:` after each discrete character (`'N' :`, `'L' :`, `'Q' :`), add `OTHERWISE`, and close with `ENDCASE`.",
          "Think about readability and branching on discrete values of one single identifier.",
        ],
        modelAnswer:
          "CASE OF Choice\n  'N' : OUTPUT \"New Game\"\n  'L' : OUTPUT \"Load Game\"\n  'Q' : OUTPUT \"Quit\"\n  OTHERWISE OUTPUT \"Invalid option\"\nENDCASE\nReason: CASE OF is clearer and easier to read/maintain than deeply nested IF..ELSE blocks when branching on multiple discrete values of a single variable.",
        markScheme: [
          {
            point: "Uses `CASE OF Choice` and closes cleanly with `ENDCASE`.",
            keywords: ["case of choice", "endcase"],
          },
          {
            point: "Maps `'N' :`, `'L' :`, and `'Q' :` with colons to the three exact `OUTPUT` messages.",
            keywords: ["'n' :", "'l' :", "'q' :"],
          },
          {
            point: "Includes `OTHERWISE OUTPUT \"Invalid option\"` as the catch-all branch.",
            keywords: ["otherwise"],
          },
          {
            point: "Explains that `CASE OF` avoids deeply nested `IF`s / improves readability when testing discrete values of one single variable.",
            keywords: ["discrete", "single variable", "easier to read", "readable", "nested"],
          },
        ],
        commonError:
          "Forgetting the colon `:` after each case literal, writing `ELSE` instead of `OTHERWISE`, or omitting `ENDCASE`.",
      },
      {
        id: "python-arrays-sql-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "selection-iteration",
        marks: 3,
        question:
          "Convert the CIE pseudocode validation loop below into an equivalent **Python 3** script that validates an integer `pin` between `1000` and `9999` inclusive (printing `\"Invalid PIN\"` before re-prompting when out of range), and explain why a standard Python `while` loop flips the condition polarity compared with `REPEAT ... UNTIL`:\n`REPEAT`\n`  INPUT Pin`\n`UNTIL Pin >= 1000 AND Pin <= 9999`",
        hints: [
          "In Python, cast user input with `int(input(...))` and either use a priming input with `while pin < 1000 or pin > 9999:` or `while True:` with `if 1000 <= pin <= 9999: break`.",
          "Explain De Morgan's flip: `REPEAT ... UNTIL` stops when the condition is `TRUE` (valid), whereas `while` keeps repeating while its condition is `True` (invalid)!",
        ],
        modelAnswer:
          "pin = int(input(\"Enter PIN: \"))\nwhile pin < 1000 or pin > 9999:\n    print(\"Invalid PIN\")\n    pin = int(input(\"Enter PIN: \"))\nExplanation: CIE REPEAT..UNTIL terminates as soon as its condition becomes TRUE (when the input is valid), whereas Python's pre-condition while loop keeps repeating while its condition is True (invalid), so AND flips to OR and >= / <= flip to < / > via De Morgan's Law.",
        markScheme: [
          {
            point: "Reads and converts user input to an integer using `int(input(...))`.",
            keywords: ["int(input"],
          },
          {
            point: "Correct Python loop rejecting out-of-range inputs (`while pin < 1000 or pin > 9999:` printing `\"Invalid PIN\"`, or `while True:` breaking on `>= 1000 and <= 9999`).",
            keywords: ["pin < 1000 or pin > 9999", "break"],
          },
          {
            point: "Explains polarity flip: `REPEAT..UNTIL` stops when valid (`TRUE`), whereas `while` loops while invalid (`True`), flipping `AND` to `OR` and `>=`/`<=` to `<`/`>`.",
            keywords: ["de morgan", "while invalid", "becomes true", "repeats while", "polarity", "flips"],
          },
        ],
        commonError:
          "Writing `while pin < 1000 and pin > 9999:` (impossible condition — a number cannot be both under 1000 and over 9999) or forgetting `int(...)` around `input()`.",
      },
      {
        id: "python-arrays-sql-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        marks: 4,
        question:
          "Distinguish clearly between **parameters** and **arguments** when working with subroutines, and explain **two** advantages of declaring **local variables** inside subroutines instead of relying on **global variables**.",
        hints: [
          "Compare where parameters appear (subroutine header) versus where arguments appear (subroutine call).",
          "For local variables, think about accidental overwriting across modules/reusability AND memory management when the subroutine finishes.",
        ],
        modelAnswer:
          "Parameters are the named placeholder variables declared in a subroutine's header to receive data, whereas arguments are the actual values or expressions passed into the subroutine when it is called. Two advantages of local variables: (1) They exist only within their own subroutine, so other subroutines cannot accidentally overwrite them, preventing side effects and making modules self-contained and reusable. (2) Their RAM memory is automatically released once the subroutine finishes executing.",
        markScheme: [
          {
            point: "Parameters are placeholder variables listed in the subroutine header/definition.",
            keywords: ["placeholder", "header", "definition"],
          },
          {
            point: "Arguments are the actual values passed in when calling/invoking the subroutine.",
            keywords: ["actual value", "passed", "when called", "when it is called", "calling"],
          },
          {
            point: "Local variables prevent accidental overwriting/side effects across other subroutines and make modules self-contained/reusable.",
            keywords: ["accidentally", "overwrite", "side effect", "self-contained", "reusable"],
          },
          {
            point: "Local variables free/release memory (RAM) as soon as the subroutine ends.",
            keywords: ["memory", "ram", "freed", "released", "free"],
          },
        ],
        commonError:
          "Swapping the definitions of parameters and arguments, or writing 'local variables run faster' instead of citing accidental modification and RAM release.",
      },
      {
        id: "python-arrays-sql-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        marks: 4,
        question:
          "Given `Word ← \"NETWORKING\"` in CIE 0478 pseudocode:\n`Part1 ← UCASE(SUBSTRING(Word, 4, 4))`\n`Part2 ← LCASE(SUBSTRING(Word, 8, 3))`\n**(a)** State the exact strings stored in `Part1` and `Part2`.\n**(b)** Write the exact **Python 3** slice expressions equivalent to `SUBSTRING(Word, 4, 4)` and `SUBSTRING(Word, 8, 3)` on `word = \"NETWORKING\"`, and explain the indexing difference between CIE `SUBSTRING` and Python slicing.",
        hints: [
          "Number `\"NETWORKING\"` from `1` for CIE (`1:N, 2:E, 3:T, 4:W, 5:O, 6:R, 7:K, 8:I, 9:N, 10:G`) and from `0` for Python (`0..9`).",
          "Apply the golden formula: CIE `SUBSTRING(S, p, k)` maps to Python `s[p - 1 : p - 1 + k]`!",
        ],
        modelAnswer:
          "(a) Part1 = \"WORK\" and Part2 = \"ing\".\n(b) The equivalent Python 3 slices are word[3:7] (matching SUBSTRING(Word, 4, 4)) and word[7:10] (matching SUBSTRING(Word, 8, 3)). CIE SUBSTRING(S, start, length) is 1-indexed and takes a character count as its third argument, whereas Python slicing s[start:stop] is 0-indexed and uses an exclusive stop index.",
        markScheme: [
          {
            point: "`Part1` evaluates to `\"WORK\"`.",
            keywords: ["\"work\"", "part1 = work", "work"],
          },
          {
            point: "`Part2` evaluates to `\"ing\"` (lowercase).",
            keywords: ["\"ing\"", "part2 = ing"],
          },
          {
            point: "Exact Python 3 slices `word[3:7]` and `word[7:10]` (or `word[7:]`).",
            keywords: ["word[3:7]", "word[7:10]"],
          },
          {
            point: "Explains that CIE `SUBSTRING` is 1-indexed with character length/count, whereas Python slicing is 0-indexed with an exclusive stop index.",
            keywords: ["1-indexed", "0-indexed", "exclusive"],
          },
        ],
        commonError:
          "Writing `word[4:4]` or `word[3:6]` in Python by forgetting that Python slicing is 0-indexed with an exclusive stop index.",
      },
      {
        id: "python-arrays-sql-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "arrays-files",
        marks: 4,
        question:
          "A 1D array `DECLARE Steps : ARRAY[1:7] OF INTEGER` stores a runner's daily step count for 7 days. Write CIE 0478 pseudocode to calculate and output **(a)** the weekly total steps and **(b)** the daily average rounded to `1` decimal place using the CIE `ROUND` library routine.",
        hints: [
          "Initialise `Total ← 0` before `FOR Day ← 1 TO 7`, add `Steps[Day]` inside the loop, and divide by `7` AFTER `NEXT Day`.",
          "Remember `ROUND(Average, 1)` takes the value first and the number of decimal places (`1`) second.",
        ],
        modelAnswer:
          "DECLARE Day, Total : INTEGER\nDECLARE Average : REAL\nTotal ← 0\nFOR Day ← 1 TO 7\n  Total ← Total + Steps[Day]\nNEXT Day\nAverage ← ROUND(Total / 7, 1)\nOUTPUT Total\nOUTPUT Average",
        markScheme: [
          {
            point: "Declares and initialises `Total ← 0` before the loop.",
            keywords: ["total ← 0", "total = 0"],
          },
          {
            point: "Iterates `FOR Day ← 1 TO 7` adding `Steps[Day]` to `Total` and closes with `NEXT Day`.",
            keywords: ["1 to 7", "steps["],
          },
          {
            point: "Computes average using `/` and rounds to `1` decimal place with `ROUND(..., 1)`.",
            keywords: ["round(", "/ 7"],
          },
          {
            point: "Outputs both `Total` and `Average` after the loop ends.",
            keywords: ["output total", "output average"],
          },
        ],
        commonError:
          "Using `Total DIV 7` (integer division drops the fractional decimal needed before `ROUND(..., 1)`) or placing `OUTPUT` inside the `FOR` loop.",
      },
      {
        id: "python-arrays-sql-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "arrays-files",
        marks: 4,
        question:
          "Explain why a game saves leaderboard scores to an external text file instead of keeping them only in a 1D array, and write a **Python 3** script using `with open(...)` to write the two lines `\"Player: Maya\"` and `\"Score: 950\"` into `\"highscore.txt\"` (overwriting any previous contents).",
        hints: [
          "Contrast volatile RAM (arrays) against non-volatile secondary storage (files).",
          "Use `with open(\"highscore.txt\", \"w\") as f:` and include `\"\\n\"` at the end of each line written with `f.write(...)`.",
        ],
        modelAnswer:
          "Arrays reside in volatile RAM, so their data is lost as soon as the program ends or power is switched off. Saving to a text file writes the scores permanently onto non-volatile secondary storage so they persist for future runs.\nPython code:\nwith open(\"highscore.txt\", \"w\") as f:\n    f.write(\"Player: Maya\\n\")\n    f.write(\"Score: 950\\n\")\nUsing with open automatically closes the file and flushes buffered writes when leaving the block.",
        markScheme: [
          {
            point: "Explains arrays are stored in volatile RAM (lost when program ends) while files persist on non-volatile secondary storage.",
            keywords: ["volatile", "ram", "secondary storage", "non-volatile", "persist"],
          },
          {
            point: "Opens `\"highscore.txt\"` in write mode `\"w\"` using `with open(\"highscore.txt\", \"w\") as ...:`.",
            keywords: ["with open", "\"w\"", "'w'"],
          },
          {
            point: "Writes both `\"Player: Maya\"` and `\"Score: 950\"` using `.write(...)` with newline `\\n` separating lines.",
            keywords: [".write(", "\\n"],
          },
          {
            point: "Notes or ensures safe closing (`with` automatically closes the file / flushes writes).",
            keywords: ["automatically closes", "closes the file", "flush", ".close()"],
          },
        ],
        commonError:
          "Forgetting `\"\\n\"` inside `f.write(...)` (which merges both lines into `\"Player: MayaScore: 950\"`) or opening in `\"r\"` mode instead of `\"w\"`.",
      },
      {
        id: "python-arrays-sql-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "databases-sql",
        marks: 3,
        question:
          "A school music department designs a single-table database `Instruments` with fields `SerialNo` (e.g. `'INS-042'`), `InstrumentType` (e.g. `'Violin'`), `DailyHireFee` (e.g. `4.50`), `NeedsRepair` (e.g. `FALSE`), and `PurchaseDate` (e.g. `'2025-09-12'`).\nState the exact CIE database data type for `SerialNo`, `DailyHireFee`, `NeedsRepair`, and `PurchaseDate`, and identify which field is the best **Primary Key** with a reason.",
        hints: [
          "Match each example value against the 6 CIE database types: `TEXT`/`ALPHANUMERIC`, `CHAR`, `BOOLEAN`, `INTEGER`, `REAL`, `DATE/TIME`.",
          "Check which field uniquely identifies one physical instrument (two violins can share `InstrumentType`, `DailyHireFee`, and `PurchaseDate`!).",
        ],
        modelAnswer:
          "Data types: SerialNo = TEXT (or ALPHANUMERIC), DailyHireFee = REAL, NeedsRepair = BOOLEAN, and PurchaseDate = DATE/TIME. Best Primary Key: SerialNo, because every individual physical instrument has a unique, non-blank serial number (whereas multiple instruments can share the same type, hire fee, repair flag, or purchase date).",
        markScheme: [
          {
            point: "`SerialNo` = `TEXT` / `ALPHANUMERIC` and `DailyHireFee` = `REAL`.",
            keywords: ["text", "alphanumeric", "real"],
          },
          {
            point: "`NeedsRepair` = `BOOLEAN` and `PurchaseDate` = `DATE/TIME`.",
            keywords: ["boolean", "date/time", "date"],
          },
          {
            point: "Selects `SerialNo` as Primary Key because it uniquely identifies every record (no duplicates).",
            keywords: ["serialno", "unique"],
          },
        ],
        commonError:
          "Writing `STRING` or `CURRENCY` instead of CIE database types `TEXT` and `REAL`, or picking `InstrumentType` as Primary Key when the school owns multiple violins.",
      },
      {
        id: "python-arrays-sql-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "databases-sql",
        marks: 4,
        question:
          "Examine the `Exhibits` table:\n| ExhibitID | Title | Gallery | Visitors | Interactive |\n|---|---|---|---|---|\n| X1 | Mars Rover | Space | 420 | TRUE |\n| X2 | Fossil Hall | Earth | 310 | FALSE |\n| X3 | Lunar Suit | Space | 280 | FALSE |\n| X4 | Star Dome | Space | 510 | TRUE |\n\n**(a)** Write a single SQL query to find the **total number of visitors** across all `'Space'` exhibits that are interactive (`Interactive = TRUE`).\n**(b)** State the exact integer returned on the table above, and explain why `SUM` must be used instead of `COUNT`.",
        hints: [
          "Use `SELECT SUM(Visitors) FROM Exhibits` and filter both `'Space'` (single quotes!) and `Interactive = TRUE` (unquoted boolean!).",
          "Evaluate which rows match (`X1` and `X4`), sum their `Visitors`, and contrast what `COUNT` would have returned (`2`).",
        ],
        modelAnswer:
          "(a) SELECT SUM(Visitors) FROM Exhibits WHERE Gallery = 'Space' AND Interactive = TRUE;\n(b) Only X1 (420) and X4 (510) match both conditions, so the query returns 930 visitors in total. SUM is required because it adds the numeric values inside the Visitors column, whereas COUNT would only count how many matching records exist (returning 2).",
        markScheme: [
          {
            point: "`SELECT SUM(Visitors) FROM Exhibits`.",
            keywords: ["select sum(visitors)", "from exhibits"],
          },
          {
            point: "`WHERE Gallery = 'Space' AND Interactive = TRUE` (single quotes on `'Space'`, unquoted `TRUE`).",
            keywords: ["gallery = 'space'", "interactive = true"],
          },
          {
            point: "Correctly evaluates the query output as `930` (`420 + 510`).",
            keywords: ["930"],
          },
          {
            point: "Explains `SUM` adds the numeric visitor quantities, whereas `COUNT` only counts the number of matching rows/records (`2`).",
            keywords: ["adds", "matching records", "matching rows", "number of rows", "returning 2"],
          },
        ],
        commonError:
          "Using `COUNT(Visitors)` (returning `2`), quoting `'TRUE'`, or accidentally including `X3` (`280`, where `Interactive = FALSE`) to get `1210`.",
      },
    ],
  },
  {
    id: "python-arrays-sql-p4",
    title: "Written Paper 4",
    questions: [
      {
        id: "python-arrays-sql-p4-q01",
        kind: "written",
        difficulty: "core",
        guideRef: "variables-types-operators",
        marks: 3,
        question:
          "Explain the difference between normal division `/`, integer division `DIV` (`//`), and modulo `MOD` (`%`), illustrating all three operators using the integers `29` and `4`.",
        hints: [
          "State both the meaning AND the exact data type/result for `29 / 4`, `29 DIV 4`, and `29 MOD 4`.",
          "Check `4 × 7 = 28` and `29 − 28 = 1`.",
        ],
        modelAnswer:
          "1) Normal division `/` calculates the exact decimal quotient as a REAL/float: 29 / 4 = 7.25.\n2) Integer division DIV (Python //) returns only the whole integer quotient and discards the remainder: 29 DIV 4 = 7.\n3) Modulo MOD (Python %) returns the integer remainder left after whole-number division: 29 MOD 4 = 1 (since 7 × 4 + 1 = 29).",
        markScheme: [
          {
            point: "`/` performs decimal division returning a `REAL`/`float`: `29 / 4 = 7.25`.",
            keywords: ["7.25"],
          },
          {
            point: "`DIV` (`//`) returns the whole integer quotient discarding the remainder: `29 DIV 4 = 7`.",
            keywords: ["quotient", "29 div 4 = 7", "29 // 4 = 7", "whole"],
          },
          {
            point: "`MOD` (`%`) returns the integer remainder after division: `29 MOD 4 = 1`.",
            keywords: ["remainder", "29 mod 4 = 1", "29 % 4 = 1"],
          },
        ],
        commonError:
          "Saying `29 MOD 4 = 0.25` (the fractional part) instead of the integer remainder `1`, or rounding `29 DIV 4` instead of truncating.",
      },
      {
        id: "python-arrays-sql-p4-q02",
        kind: "written",
        difficulty: "challenge",
        guideRef: "variables-types-operators",
        marks: 4,
        question:
          "A three-digit positive integer `Code` is stored in an `INTEGER` variable. Write CIE 0478 pseudocode statements using `DIV` and `MOD` to isolate its `Hundreds`, `Tens`, and `Units` digits into separate variables, then calculate `CheckDigit ← (Hundreds + Tens + Units) MOD 10`. Trace your expressions for `Code ← 647` to show the final value of `CheckDigit`.",
        hints: [
          "`Hundreds ← Code DIV 100` strips the last two digits, and `Units ← Code MOD 10` isolates the last digit.",
          "To isolate `Tens`, combine both operators: `(Code DIV 10) MOD 10` (or `(Code MOD 100) DIV 10`).",
        ],
        modelAnswer:
          "Hundreds ← Code DIV 100\nTens ← (Code DIV 10) MOD 10\nUnits ← Code MOD 10\nCheckDigit ← (Hundreds + Tens + Units) MOD 10\nTrace for Code = 647: Hundreds = 647 DIV 100 = 6; Tens = (647 DIV 10) MOD 10 = 64 MOD 10 = 4; Units = 647 MOD 10 = 7; CheckDigit = (6 + 4 + 7) MOD 10 = 17 MOD 10 = 7.",
        markScheme: [
          {
            point: "Isolates `Hundreds` using `Code DIV 100`.",
            keywords: ["div 100"],
          },
          {
            point: "Isolates `Tens` using `(Code DIV 10) MOD 10` or `(Code MOD 100) DIV 10`.",
            keywords: ["div 10) mod 10", "mod 100) div 10", "64 mod 10"],
          },
          {
            point: "Isolates `Units` using `Code MOD 10`.",
            keywords: ["code mod 10"],
          },
          {
            point: "Traces `Code = 647` accurately (`Hundreds = 6, Tens = 4, Units = 7`, sum `17`, `CheckDigit = 7`).",
            keywords: ["17", "checkdigit = 7", "17 mod 10 = 7"],
          },
        ],
        commonError:
          "Writing `Tens ← Code DIV 10` without `MOD 10` (which gives `64` instead of `4`), or forgetting the final `MOD 10` and leaving `CheckDigit = 17`.",
      },
      {
        id: "python-arrays-sql-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "selection-iteration",
        marks: 4,
        question:
          "Trace the following CIE pseudocode completely by stating the values of `Total`, `A`, and `B` at the end of **every** loop iteration, and give the final integer output:\n`A ← 3`\n`B ← 15`\n`Total ← 0`\n`WHILE A < B DO`\n`  Total ← Total + A`\n`  A ← A + 4`\n`  B ← B - 1`\n`ENDWHILE`\n`OUTPUT Total`",
        hints: [
          "Test `A < B` at the top of each pass before updating `Total`, `A`, and `B`.",
          "Make a 3-column table `(Total, A, B)` starting from `(0, 3, 15)` and stop as soon as `A < B` becomes `FALSE`.",
        ],
        modelAnswer:
          "Initial: A = 3, B = 15, Total = 0 (3 < 15 is TRUE).\nIteration 1: Total = 0 + 3 = 3, A = 7, B = 14 (7 < 14 is TRUE).\nIteration 2: Total = 3 + 7 = 10, A = 11, B = 13 (11 < 13 is TRUE).\nIteration 3: Total = 10 + 11 = 21, A = 15, B = 12 (15 < 12 is FALSE, so the loop terminates).\nFinal OUTPUT is 21.",
        markScheme: [
          {
            point: "Iteration 1 trace: `Total = 3`, `A = 7`, `B = 14`.",
            keywords: ["a = 7", "b = 14"],
          },
          {
            point: "Iteration 2 trace: `Total = 10`, `A = 11`, `B = 13`.",
            keywords: ["total = 10", "a = 11", "b = 13"],
          },
          {
            point: "Iteration 3 trace: `Total = 21`, `A = 15`, `B = 12`.",
            keywords: ["a = 15", "b = 12"],
          },
          {
            point: "Terminates because `15 < 12` is `FALSE` and outputs `21`.",
            keywords: ["21"],
          },
        ],
        commonError:
          "Adding the *updated* `A` (`7 + 11 + 15 = 33`) instead of the current `A` (`3 + 7 + 11 = 21`) because `Total ← Total + A` executes BEFORE `A ← A + 4`.",
      },
      {
        id: "python-arrays-sql-p4-q04",
        kind: "written",
        difficulty: "challenge",
        guideRef: "selection-iteration",
        marks: 4,
        question:
          "A cinema booking terminal accepts a whole number `Tickets` that must be either between `1` and `6` inclusive, **or** the cancel code `99`. Write a CIE 0478 `REPEAT ... UNTIL` validation loop that inputs `Tickets`, outputs `\"Invalid\"` whenever an unaccepted value is typed (without outputting `\"Invalid\"` for `99` or `1..6`), and terminates once an accepted value is entered.",
        hints: [
          "Write the `UNTIL` stopping condition for **valid** entries: `(Tickets >= 1 AND Tickets <= 6) OR Tickets = 99`.",
          "Inside the loop, output `\"Invalid\"` ONLY when `(Tickets < 1 OR Tickets > 6) AND Tickets <> 99`!",
        ],
        modelAnswer:
          "DECLARE Tickets : INTEGER\nREPEAT\n  INPUT Tickets\n  IF (Tickets < 1 OR Tickets > 6) AND Tickets <> 99 THEN\n    OUTPUT \"Invalid\"\n  ENDIF\nUNTIL (Tickets >= 1 AND Tickets <= 6) OR Tickets = 99",
        markScheme: [
          {
            point: "Uses a `REPEAT ... UNTIL` post-condition loop containing `INPUT Tickets`.",
            keywords: ["repeat", "input tickets", "until"],
          },
          {
            point: "Includes an `IF ... THEN OUTPUT \"Invalid\" ENDIF` error message check inside the loop.",
            keywords: ["output \"invalid\"", "invalid"],
          },
          {
            point: "Error condition accurately excludes `99` as well as `1..6`: `(Tickets < 1 OR Tickets > 6) AND Tickets <> 99`.",
            keywords: ["tickets <> 99", "tickets != 99"],
          },
          {
            point: "Stopping condition accepts `1..6` inclusive or `99`: `(Tickets >= 1 AND Tickets <= 6) OR Tickets = 99`.",
            keywords: ["tickets >= 1 and tickets <= 6", "tickets = 99"],
          },
        ],
        commonError:
          "Writing `IF Tickets < 1 OR Tickets > 6 THEN OUTPUT \"Invalid\"` without `AND Tickets <> 99`, which falsely prints `\"Invalid\"` when the user cancels with `99`!",
      },
      {
        id: "python-arrays-sql-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        marks: 4,
        question:
          "Write a CIE 0478 `PROCEDURE` named `PrintReceipt` that takes two parameters: `Item` (`STRING`) and `Cost` (`REAL`). Inside the procedure, declare a local `REAL` variable `TotalWithTax`, set it to `Cost * 1.10` rounded to `2` decimal places using `ROUND`, output `Item` in uppercase followed by `TotalWithTax`, and write one line of main-program pseudocode invoking `PrintReceipt` for `\"Headset\"` costing `45.50`.",
        hints: [
          "Use `PROCEDURE PrintReceipt(Item : STRING, Cost : REAL)` and close with `ENDPROCEDURE` (no `RETURNS` or `RETURN`!).",
          "Apply `UCASE(Item)` and `ROUND(Cost * 1.10, 2)`, and remember to invoke a `PROCEDURE` with the `CALL` keyword!",
        ],
        modelAnswer:
          "PROCEDURE PrintReceipt(Item : STRING, Cost : REAL)\n  DECLARE TotalWithTax : REAL\n  TotalWithTax ← ROUND(Cost * 1.10, 2)\n  OUTPUT UCASE(Item)\n  OUTPUT TotalWithTax\nENDPROCEDURE\n\nCALL PrintReceipt(\"Headset\", 45.50)",
        markScheme: [
          {
            point: "Correct `PROCEDURE PrintReceipt(Item : STRING, Cost : REAL)` header and `ENDPROCEDURE` footer.",
            keywords: ["procedure printreceipt", "endprocedure"],
          },
          {
            point: "Declares local `REAL` variable and computes `ROUND(Cost * 1.10, 2)`.",
            keywords: ["declare totalwithtax : real", "round(cost * 1.1"],
          },
          {
            point: "Outputs `UCASE(Item)` and `TotalWithTax`.",
            keywords: ["ucase(item)", "output totalwithtax"],
          },
          {
            point: "Invokes the procedure from the main program using `CALL PrintReceipt(\"Headset\", 45.50)`.",
            keywords: ["call printreceipt"],
          },
        ],
        commonError:
          "Writing `RETURN TotalWithTax` inside a `PROCEDURE` or forgetting the `CALL` keyword when invoking `PrintReceipt`.",
      },
      {
        id: "python-arrays-sql-p4-q06",
        kind: "written",
        difficulty: "challenge",
        guideRef: "strings-subroutines-scope",
        marks: 4,
        question:
          "Write a CIE 0478 `FUNCTION` named `CountVowels` that accepts one parameter `Text` (`STRING`) and returns an `INTEGER` equal to how many characters in `Text` are vowels (`A, E, I, O, U`, in either uppercase or lowercase).",
        hints: [
          "Begin with `FUNCTION CountVowels(Text : STRING) RETURNS INTEGER` and declare local variables `Total`, `Pos`, and `Ch`.",
          "Convert `Text` to uppercase (`UCASE(Text)`), loop `FOR Pos ← 1 TO LENGTH(Text)`, inspect `SUBSTRING(..., Pos, 1)`, and finish with `RETURN Total`.",
        ],
        modelAnswer:
          "FUNCTION CountVowels(Text : STRING) RETURNS INTEGER\n  DECLARE Total, Pos : INTEGER\n  DECLARE UpperText, Ch : STRING\n  Total ← 0\n  UpperText ← UCASE(Text)\n  FOR Pos ← 1 TO LENGTH(UpperText)\n    Ch ← SUBSTRING(UpperText, Pos, 1)\n    IF Ch = \"A\" OR Ch = \"E\" OR Ch = \"I\" OR Ch = \"O\" OR Ch = \"U\" THEN\n      Total ← Total + 1\n    ENDIF\n  NEXT Pos\n  RETURN Total\nENDFUNCTION",
        markScheme: [
          {
            point: "Valid header `FUNCTION CountVowels(Text : STRING) RETURNS INTEGER` and `ENDFUNCTION`.",
            keywords: ["function countvowels", "returns integer", "endfunction"],
          },
          {
            point: "Initialises counter to `0` and loops from `1` to `LENGTH(...)`.",
            keywords: ["← 0", "1 to length("],
          },
          {
            point: "Normalises case (`UCASE`/`LCASE`), extracts 1 character via `SUBSTRING(..., Pos, 1)`, and checks all 5 vowels.",
            keywords: ["ucase(", "substring(", "1)"],
          },
          {
            point: "Increments counter when matched and uses `RETURN` after the loop ends.",
            keywords: ["+ 1", "return "],
          },
        ],
        commonError:
          "Writing `IF Ch = \"A\" OR \"E\" OR \"I\"` without repeating `Ch =`, or looping from `0` to `LENGTH(Text) - 1` when CIE `SUBSTRING` is 1-indexed!",
      },
      {
        id: "python-arrays-sql-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "arrays-files",
        marks: 5,
        question:
          "A cinema tracks seat bookings in `DECLARE Cinema : ARRAY[1:6, 1:8] OF BOOLEAN` (`TRUE` = booked, `FALSE` = free).\n**(a)** State the total number of seats stored in `Cinema`.\n**(b)** Write CIE 0478 pseudocode using nested `FOR` loops to count and output the number of **free** seats in **each individual row**, and then output the **overall total** of free seats across the whole cinema.",
        hints: [
          "Initialise `TotalFree ← 0` **outside** both loops, and reset `RowFree ← 0` **inside** `FOR Row ← 1 TO 6` right before `FOR Col ← 1 TO 8`!",
          "Check `IF Cinema[Row, Col] = FALSE THEN`, output `RowFree` after `NEXT Col`, and output `TotalFree` after `NEXT Row`.",
        ],
        modelAnswer:
          "(a) Total seats = 6 × 8 = 48 seats.\n(b)\nDECLARE Row, Col, RowFree, TotalFree : INTEGER\nTotalFree ← 0\nFOR Row ← 1 TO 6\n  RowFree ← 0\n  FOR Col ← 1 TO 8\n    IF Cinema[Row, Col] = FALSE THEN\n      RowFree ← RowFree + 1\n      TotalFree ← TotalFree + 1\n    ENDIF\n  NEXT Col\n  OUTPUT RowFree\nNEXT Row\nOUTPUT TotalFree",
        markScheme: [
          {
            point: "Part (a): correctly calculates `6 × 8 = 48` total seats.",
            keywords: ["48"],
          },
          {
            point: "Initialises `TotalFree ← 0` outside both loops and resets `RowFree ← 0` inside the outer `FOR Row ← 1 TO 6` loop.",
            keywords: ["totalfree ← 0", "rowfree ← 0"],
          },
          {
            point: "Correct nested `FOR` loops (`1 TO 6` outer, `1 TO 8` inner) indexing `Cinema[Row, Col]`.",
            keywords: ["1 to 6", "1 to 8", "cinema[row, col]"],
          },
          {
            point: "Tests `Cinema[Row, Col] = FALSE` and increments both row and overall counters (or adds `RowFree` to `TotalFree`).",
            keywords: ["= false", "+ 1"],
          },
          {
            point: "Outputs `RowFree` after the inner loop and outputs `TotalFree` after the outer loop.",
            keywords: ["output rowfree", "output totalfree"],
          },
        ],
        commonError:
          "Resetting `RowFree ← 0` outside the outer loop (giving cumulative row counts) or swapping indices to `Cinema[Col, Row]`.",
      },
      {
        id: "python-arrays-sql-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "arrays-files",
        marks: 5,
        question:
          "An existing text file `\"logs.txt\"` contains exactly `10` event messages (one per line). Write CIE 0478 pseudocode to read all `10` lines from `\"logs.txt\"` into a 1D array `Events[1:10]` of `STRING`, close `\"logs.txt\"`, and then write ONLY the messages strictly longer than `15` characters into a new file `\"long_logs.txt\"`, closing it safely afterwards.",
        hints: [
          "Phase 1: `DECLARE Events : ARRAY[1:10] OF STRING`, `OPENFILE \"logs.txt\" FOR READ`, loop `1 TO 10` with `READFILE \"logs.txt\", Events[i]`, then `CLOSEFILE \"logs.txt\"`.",
          "Phase 2: `OPENFILE \"long_logs.txt\" FOR WRITE` BEFORE the second `FOR` loop, test `IF LENGTH(Events[i]) > 15 THEN WRITEFILE ...`, and `CLOSEFILE \"long_logs.txt\"` AFTER `NEXT i`!",
        ],
        modelAnswer:
          "DECLARE Events : ARRAY[1:10] OF STRING\nDECLARE i : INTEGER\nOPENFILE \"logs.txt\" FOR READ\nFOR i ← 1 TO 10\n  READFILE \"logs.txt\", Events[i]\nNEXT i\nCLOSEFILE \"logs.txt\"\nOPENFILE \"long_logs.txt\" FOR WRITE\nFOR i ← 1 TO 10\n  IF LENGTH(Events[i]) > 15 THEN\n    WRITEFILE \"long_logs.txt\", Events[i]\n  ENDIF\nNEXT i\nCLOSEFILE \"long_logs.txt\"",
        markScheme: [
          {
            point: "Declares `ARRAY[1:10] OF STRING` and opens `\"logs.txt\"` `FOR READ` before the read loop.",
            keywords: ["array[1:10] of string", "for read"],
          },
          {
            point: "Loops `1 TO 10` calling `READFILE \"logs.txt\", Events[i]` and calls `CLOSEFILE \"logs.txt\"` after the loop.",
            keywords: ["readfile", "closefile \"logs.txt\""],
          },
          {
            point: "Opens `\"long_logs.txt\"` `FOR WRITE` outside/before the second loop.",
            keywords: ["openfile \"long_logs.txt\" for write", "for write"],
          },
          {
            point: "Checks `LENGTH(Events[i]) > 15` (strictly greater) and writes matching items via `WRITEFILE \"long_logs.txt\", Events[i]`.",
            keywords: ["length(events[", "> 15", "writefile"],
          },
          {
            point: "Closes `\"long_logs.txt\"` after the write loop with `CLOSEFILE \"long_logs.txt\"`.",
            keywords: ["closefile \"long_logs.txt\""],
          },
        ],
        commonError:
          "Putting `OPENFILE \"long_logs.txt\" FOR WRITE` inside the second loop (overwriting earlier matches) or using `>= 15` instead of strictly longer (`> 15`).",
      },
      {
        id: "python-arrays-sql-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "databases-sql",
        marks: 4,
        question:
          "A medical clinic stores appointments in a single-table database `Bookings` with fields `BookingID` (`TEXT`), `PatientName` (`TEXT`), `Doctor` (`TEXT`), `Fee` (`REAL`), and `Confirmed` (`BOOLEAN`).\nWrite a single SQL query to display only `BookingID`, `PatientName`, and `Fee` for all confirmed appointments with `'Dr Lin'` or `'Dr Patel'` costing at least `40`, sorted alphabetically (`A` to `Z`) by `PatientName`.",
        hints: [
          "List only the three requested fields in exact order (`SELECT BookingID, PatientName, Fee FROM Bookings`).",
          "Repeat `Doctor =` inside brackets `(Doctor = 'Dr Lin' OR Doctor = 'Dr Patel')`, keep `Confirmed = TRUE` and `Fee >= 40` unquoted, and place `ORDER BY PatientName ASC` last!",
        ],
        modelAnswer:
          "SELECT BookingID, PatientName, Fee\nFROM Bookings\nWHERE Confirmed = TRUE AND (Doctor = 'Dr Lin' OR Doctor = 'Dr Patel') AND Fee >= 40\nORDER BY PatientName ASC;",
        markScheme: [
          {
            point: "`SELECT BookingID, PatientName, Fee` in exact requested column order.",
            keywords: ["select bookingid, patientname, fee"],
          },
          {
            point: "`FROM Bookings`.",
            keywords: ["from bookings"],
          },
          {
            point: "`WHERE` combines unquoted `Confirmed = TRUE`, bracketed `(Doctor = 'Dr Lin' OR Doctor = 'Dr Patel')`, and `Fee >= 40`.",
            keywords: ["confirmed = true", "doctor = 'dr lin' or doctor = 'dr patel'", "fee >= 40"],
          },
          {
            point: "`ORDER BY PatientName ASC` (or `ORDER BY PatientName`) at the end of the query.",
            keywords: ["order by patientname"],
          },
        ],
        commonError:
          "Writing `WHERE Doctor = 'Dr Lin' OR 'Dr Patel'` without repeating `Doctor =`, omitting brackets around the `OR` clause, or writing `Fee > 40` instead of `Fee >= 40`.",
      },
      {
        id: "python-arrays-sql-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "databases-sql",
        marks: 5,
        question:
          "Examine the `GymClasses` table:\n| ClassID | Name | Studio | Capacity | Active |\n|---|---|---|---|---|\n| G1 | Spin | A | 20 | TRUE |\n| G2 | Yoga | B | 15 | TRUE |\n| G3 | BoxFit | A | 18 | FALSE |\n| G4 | Pilates | B | 12 | TRUE |\n| G5 | Rowing | A | 16 | TRUE |\n\n**(a)** State the exact integer returned by `SELECT COUNT(ClassID) FROM GymClasses WHERE Studio = 'A' AND Active = TRUE;`.\n**(b)** State the exact integer returned by `SELECT SUM(Capacity) FROM GymClasses WHERE Studio = 'B' OR Active = FALSE;`.\n**(c)** Identify **two** distinct errors in the broken query below intended to list only `Name` and `Capacity` of active Studio B classes sorted largest capacity first, and write the fully corrected SQL query:\n`SELECT * FROM GymClasses ORDER BY Capacity ASC WHERE Studio = B AND Active = 'TRUE';`",
        hints: [
          "For (a), check which rows have BOTH `Studio = 'A'` AND `Active = TRUE` (`G1`, `G5`); for (b), sum `Capacity` across rows where EITHER `Studio = 'B'` OR `Active = FALSE` (`G2`, `G3`, `G4`).",
          "For (c), inspect EVERY clause: `SELECT *`, `ORDER BY` before `WHERE`, `ASC` vs `DESC`, missing single quotes on `'B'`, and extra quotes on `'TRUE'`!",
        ],
        modelAnswer:
          "(a) 2 (rows G1 and G5).\n(b) 45 (G2 = 15, G3 = 18, G4 = 12 → 15 + 18 + 12 = 45).\n(c) Errors include: (1) SELECT * retrieves every column instead of only Name and Capacity; (2) ORDER BY is placed before WHERE (and sorts ASC instead of DESC); also Studio = B omits single quotes around 'B' while Active = 'TRUE' wrongly quotes the boolean TRUE.\nCorrected SQL:\nSELECT Name, Capacity FROM GymClasses WHERE Studio = 'B' AND Active = TRUE ORDER BY Capacity DESC;",
        markScheme: [
          {
            point: "Part (a): `COUNT(ClassID)` returns `2`.",
            keywords: ["(a) 2", "returns 2", "2 (rows"],
          },
          {
            point: "Part (b): `SUM(Capacity)` returns `45` (`15 + 18 + 12`).",
            keywords: ["45"],
          },
          {
            point: "Part (c) Error 1: identifies `SELECT *` should be `SELECT Name, Capacity` (or `ORDER BY` placed before `WHERE`).",
            keywords: ["select *", "before where", "clause order"],
          },
          {
            point: "Part (c) Error 2: identifies wrong sort direction (`ASC` instead of `DESC`), missing single quotes on `'B'`, or wrongly quoting boolean `'TRUE'`.",
            keywords: ["desc", "single quotes", "wrongly quotes", "unquoted"],
          },
          {
            point: "Writes the fully corrected query: `SELECT Name, Capacity FROM GymClasses WHERE Studio = 'B' AND Active = TRUE ORDER BY Capacity DESC;`.",
            keywords: ["select name, capacity", "studio = 'b' and active = true", "order by capacity desc"],
          },
        ],
        commonError:
          "Fixing `ORDER BY` position without switching `ASC` to `DESC`, or forgetting to remove the quotes from `'TRUE'` while adding quotes to `'B'`.",
      },
    ],
  },
];

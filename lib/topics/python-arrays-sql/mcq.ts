import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "python-arrays-sql-m1",
    title: "Paper 1: Core Concepts — Types, Loops, Strings, Arrays & SQL",
    questions: [
      {
        id: "python-arrays-sql-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "variables-types-operators",
        question:
          "Which CIE 0478 data type is most appropriate for storing a customer's mobile telephone number such as `\"07700 900451\"`?",
        options: ["REAL", "INTEGER", "CHAR", "STRING"],
        answerIndex: 3,
        hints: ["Consider what happens to the leading `0` and the space if stored as a number."],
        explanation:
          "`STRING` preserves the leading zero and embedded space, and phone numbers are never used in arithmetic. `INTEGER` would strip the leading `0` and reject the space, while `CHAR` holds only a single character.",
      },
      {
        id: "python-arrays-sql-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "variables-types-operators",
        question: "What are the values of `A` and `B` after executing `A ← 29 DIV 6` and `B ← 29 MOD 6`?",
        options: [
          "A = 4 and B = 1",
          "A = 4.83 and B = 5",
          "A = 4 and B = 5",
          "A = 5 and B = 4",
        ],
        answerIndex: 2,
        hints: ["`6 × 4 = 24`. How many whole 6s fit into 29, and what is left over?"],
        explanation:
          "`29 DIV 6` gives the whole integer quotient `4` (`6 × 4 = 24`), and `29 MOD 6` gives the remainder `29 − 24 = 5`. Swapping `DIV` and `MOD` produces the common distractor `A = 5, B = 4`.",
      },
      {
        id: "python-arrays-sql-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "variables-types-operators",
        question:
          "Which CIE 0478 pseudocode statement correctly declares a **constant** named `MaxPlayers` with value `8`?",
        options: [
          "CONSTANT MaxPlayers ← 8",
          "DECLARE MaxPlayers : CONSTANT ← 8",
          "CONSTANT MaxPlayers : INTEGER = 8",
          "DECLARE CONSTANT MaxPlayers ← 8",
        ],
        answerIndex: 0,
        hints: [
          "In CIE pseudocode, `DECLARE` is used for variables, whereas constants use a different keyword.",
          "Constant declarations assign a literal value directly with `←` and do not include `: TYPE`.",
        ],
        explanation:
          "CIE 0478 pseudocode syntax for constants is `CONSTANT <Identifier> ← <Value>`, so `CONSTANT MaxPlayers ← 8` is exact. `DECLARE` is reserved for variables (`DECLARE MaxPlayers : INTEGER`).",
      },
      {
        id: "python-arrays-sql-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "selection-iteration",
        question:
          "How many times does the loop body execute in the Python snippet `for k in range(2, 7): print(k)`?",
        options: ["6 times", "7 times", "4 times", "5 times"],
        answerIndex: 3,
        hints: ["In Python `range(start, stop)`, `start` is included and `stop` is excluded."],
        explanation:
          "`range(2, 7)` generates `2, 3, 4, 5, 6` — which is `7 − 2 = 5` values. Treating `7` as inclusive (like CIE `FOR k ← 2 TO 7`) gives the distractor `6 times`.",
      },
      {
        id: "python-arrays-sql-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "What is output by the following CIE pseudocode?\n`N ← 12`\n`REPEAT`\n`  N ← N - 5`\n`UNTIL N < 10`\n`OUTPUT N`",
        options: ["2", "7", "-3", "12"],
        answerIndex: 1,
        hints: [
          "`REPEAT ... UNTIL` checks its condition at the **end** of each iteration.",
          "Does `REPEAT ... UNTIL` stop when the condition is `TRUE` or `FALSE`?",
        ],
        explanation:
          "On the first pass, `N` becomes `12 − 5 = 7`. Then `UNTIL N < 10` tests `7 < 10`, which is `TRUE`, so the loop stops immediately and outputs `7`. Thinking `12` never enters the loop confuses `REPEAT..UNTIL` with `WHILE`, and getting `2` runs one extra pass after `UNTIL N < 10` is already `TRUE`.",
      },
      {
        id: "python-arrays-sql-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "Which selection construct is specifically designed to branch cleanly on several discrete values of a **single** variable (such as `Choice` being `'1'`, `'2'`, `'3'`, or anything else)?",
        options: [
          "CASE OF ... OTHERWISE ... ENDCASE",
          "FOR ... TO ... NEXT",
          "WHILE ... DO ... ENDWHILE",
          "REPEAT ... UNTIL",
        ],
        answerIndex: 0,
        hints: [
          "Eliminate the three loop constructs first.",
          "Look for the multi-way selection keyword in CIE pseudocode.",
        ],
        explanation:
          "`CASE OF Choice ... OTHERWISE ... ENDCASE` is CIE's multi-way selection structure for testing discrete values of one expression. The other three choices are iteration (loop) structures.",
      },
      {
        id: "python-arrays-sql-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "strings-subroutines-scope",
        question:
          "Given `Title ← \"CYBERSECURITY\"`, what string is returned by the CIE pseudocode call `SUBSTRING(Title, 6, 4)`?",
        options: ["\"CURI\"", "\"RSEC\"", "\"ECUR\"", "\"SECU\""],
        answerIndex: 3,
        hints: ["Remember CIE `SUBSTRING(S, start, length)` starts counting at `1` (`1=C, 2=Y, 3=B, 4=E, 5=R, 6=S`)."],
        explanation:
          "Counting from position 1: `1:C, 2:Y, 3:B, 4:E, 5:R, 6:S, 7:E, 8:C, 9:U`. Starting at position `6` (`'S'`) and taking `4` characters gives `\"SECU\"`. Starting from index `0` gives the distractor `\"ECUR\"`.",
      },
      {
        id: "python-arrays-sql-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "In Python, `word = \"DATABASE\"`. Which slice expression evaluates to `\"TABA\"`?",
        options: ["word[3:4]", "word[2:5]", "word[2:6]", "word[3:7]"],
        answerIndex: 2,
        hints: [
          "Python strings are 0-indexed: `0:D, 1:A, 2:T, 3:A, 4:B, 5:A, 6:S, 7:E`.",
          "In `word[start:stop]`, `stop` is the first index **excluded**.",
        ],
        explanation:
          "`'T'` is at index `2` and `'TABA'` spans indices `2, 3, 4, 5`, so the exclusive stop index must be `6` → `word[2:6]`. Writing `word[3:4]` applies CIE's 1-based `(start, length)` rules to Python.",
      },
      {
        id: "python-arrays-sql-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "What is the defining difference between a `PROCEDURE` and a `FUNCTION` in CIE 0478 pseudocode?",
        options: [
          "A PROCEDURE runs faster than a FUNCTION because it is compiled separately.",
          "A FUNCTION returns a value into an expression, whereas a PROCEDURE does not return a value and is invoked with CALL.",
          "A PROCEDURE can accept parameters, whereas a FUNCTION cannot accept any parameters.",
          "A FUNCTION can only use global variables, whereas a PROCEDURE uses local variables.",
        ],
        answerIndex: 1,
        hints: [
          "Both procedures and functions can take parameters and declare local variables.",
          "Focus on `RETURN` / `RETURNS` versus `CALL`.",
        ],
        explanation:
          "A `FUNCTION` always returns a single result (`RETURNS <TYPE>`) used inside an expression (`X ← Double(5)`), while a `PROCEDURE` performs actions without returning a value (`CALL PrintMenu()`). Both can use parameters and local variables.",
      },
      {
        id: "python-arrays-sql-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "arrays-files",
        question:
          "How many elements can be stored in the 1D array declared as `DECLARE Readings : ARRAY[0:11] OF REAL`?",
        options: ["10", "11", "12", "22"],
        answerIndex: 2,
        hints: ["Count carefully from index `0` up to index `11` inclusive (`Upper − Lower + 1`)."],
        explanation:
          "Indices `0` through `11` inclusive contain `11 − 0 + 1 = 12` elements. Answering `11` forgets index `0`.",
      },
      {
        id: "python-arrays-sql-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "Which sequence of CIE pseudocode statements correctly reads a single line from `\"notes.txt\"` into `TextLine` and closes the file?",
        options: [
          "OPENFILE notes.txt FOR READ → WRITEFILE notes.txt, TextLine → CLOSEFILE notes.txt",
          "READFILE \"notes.txt\" → TextLine ← \"notes.txt\" → CLOSEFILE \"notes.txt\"",
          "OPENFILE \"notes.txt\" FOR READ → READFILE \"notes.txt\", TextLine → CLOSEFILE \"notes.txt\"",
          "OPEN \"notes.txt\" READ → INPUT \"notes.txt\", TextLine → CLOSE \"notes.txt\"",
        ],
        answerIndex: 2,
        hints: [
          "Check the exact CIE keywords: `OPENFILE ... FOR READ`, `READFILE`, and `CLOSEFILE`.",
          "Filenames must be enclosed in double quotation marks.",
        ],
        explanation:
          "CIE 0478 requires `OPENFILE \"notes.txt\" FOR READ`, followed by `READFILE \"notes.txt\", TextLine`, and `CLOSEFILE \"notes.txt\"`. Using `OPEN`/`CLOSE` or omitting quotes around the filename loses syntax marks.",
      },
      {
        id: "python-arrays-sql-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "Why does a program write high scores to an external text file rather than storing them only in a 1D array?",
        options: [
          "Text files automatically sort scores into descending order without needing Bubble Sort.",
          "Arrays are stored in volatile RAM and lost when the program ends, whereas files persist on non-volatile secondary storage.",
          "Arrays can only store `STRING` values whereas text files only store `INTEGER` values.",
          "Text files live in CPU registers so they can be accessed faster than arrays in RAM.",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens to RAM when a program closes or power is turned off.",
          "Where are files stored?",
        ],
        explanation:
          "Variables and arrays exist in volatile RAM, so their data disappears when execution ends. Writing to a file stores the data permanently on secondary storage (SSD/HDD) so it can be reloaded next time.",
      },
      {
        id: "python-arrays-sql-m1-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "databases-sql",
        question:
          "In a single-table database storing hospital patients, each horizontal row of related data about one patient is called a:",
        options: ["Record", "Field", "Query", "Primary key"],
        answerIndex: 0,
        hints: ["Columns are fields (attributes); what are complete rows called?"],
        explanation:
          "A **record** is a complete horizontal row representing one entity (one patient). A **field** is a vertical column storing a single attribute (such as `DateOfBirth`).",
      },
      {
        id: "python-arrays-sql-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "Which SQL query correctly displays only `ItemName` and `Price` from the `Products` table for items in the `'Audio'` category costing less than `50`, sorted most expensive first?",
        options: [
          "SELECT ItemName, Price FROM Products WHERE Category = 'Audio' AND Price < 50 ORDER BY Price DESC;",
          "SELECT * FROM Products WHERE Category = Audio AND Price < 50 ORDER BY Price DESC;",
          "SELECT ItemName, Price FROM Products WHERE Category = 'Audio' AND Price < '50' ORDER BY Price ASC;",
          "SELECT ItemName, Price FROM Products ORDER BY Price DESC WHERE Category = 'Audio' AND Price < 50;",
        ],
        answerIndex: 0,
        hints: [
          "Check three things: exact columns in `SELECT`, single quotes on `'Audio'` (not `50`), and `WHERE` before `ORDER BY`.",
          "'Most expensive first' means largest to smallest (`DESC`).",
        ],
        explanation:
          "`SELECT ItemName, Price FROM Products WHERE Category = 'Audio' AND Price < 50 ORDER BY Price DESC;` lists only the two requested fields, quotes `'Audio'`, leaves numeric `50` unquoted, puts `WHERE` before `ORDER BY`, and sorts descending (`DESC`).",
      },
      {
        id: "python-arrays-sql-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "databases-sql",
        question:
          "Consider the `Orders` table below:\n| OrderID | Customer | Club | Qty |\n|---|---|---|---|\n| K1 | Ava | Chess | 3 |\n| K2 | Ben | Drama | 5 |\n| K3 | Ava | Chess | 4 |\n| K4 | Dan | Chess | 2 |\n\nWhat pair of numbers is returned by `SELECT COUNT(OrderID) FROM Orders WHERE Club = 'Chess';` and `SELECT SUM(Qty) FROM Orders WHERE Club = 'Chess';` respectively?",
        options: [
          "COUNT = 4 and SUM = 14",
          "COUNT = 3 and SUM = 9",
          "COUNT = 9 and SUM = 3",
          "COUNT = 2 and SUM = 9",
        ],
        answerIndex: 1,
        hints: [
          "Filter to rows with `Club = 'Chess'` first: `K1` (`Qty=3`), `K3` (`Qty=4`), and `K4` (`Qty=2`).",
          "`COUNT` counts matching rows; `SUM(Qty)` adds their `Qty` values.",
        ],
        explanation:
          "Three records (`K1`, `K3`, `K4`) have `Club = 'Chess'`, so `COUNT(OrderID) = 3`. Adding their `Qty` values gives `3 + 4 + 2 = 9`. Reversing the two functions gives `COUNT = 9, SUM = 3`, and counting distinct customers instead of rows gives `2`.",
      },
      {
        id: "python-arrays-sql-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "variables-types-operators",
        question:
          "Which CIE 0478 pseudocode statement correctly declares a variable named `Initial` to store a **single** character such as `'K'`?",
        options: [
          "DECLARE Initial : STRING[1]",
          "CONSTANT Initial : CHAR",
          "DECLARE Initial ← 'K'",
          "DECLARE Initial : CHAR",
        ],
        answerIndex: 3,
        hints: ["Use `DECLARE Name : TYPE` with the CIE data type reserved for exactly one character."],
        explanation:
          "`DECLARE Initial : CHAR` follows exact CIE variable declaration syntax (`DECLARE <Name> : <Type>`) using `CHAR` for a single character. `CONSTANT` is for fixed unchangeable literals and does not take `: TYPE`, while `STRING[1]` is not valid CIE 0478 declaration syntax.",
      },
      {
        id: "python-arrays-sql-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "A program reads a stream of temperature readings ending with the sentinel value `-999`, which may appear immediately as the very first input. Which CIE 0478 construct is best suited because its body can execute **zero** times?",
        options: [
          "WHILE Temp <> -999 DO ... ENDWHILE",
          "REPEAT ... UNTIL Temp = -999",
          "FOR Temp ← 1 TO 999 ... NEXT Temp",
          "CASE OF Temp ... OTHERWISE ... ENDCASE",
        ],
        answerIndex: 0,
        hints: [
          "Think about which loop tests its condition **before** executing the loop body.",
          "`REPEAT ... UNTIL` always runs at least once, which would mistakenly process `-999` as a valid temperature!",
        ],
        explanation:
          "`WHILE Temp <> -999 DO ... ENDWHILE` is a pre-condition loop: if the very first reading is `-999`, the condition is immediately `FALSE` and the body runs `0` times. Using `REPEAT ... UNTIL` is a classic trap because post-condition loops always run at least once before checking.",
      },
      {
        id: "python-arrays-sql-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "Look at the CIE pseudocode subroutine header and call below:\n`PROCEDURE ShowAlert(Code : INTEGER, Label : STRING)`\n`  OUTPUT Label`\n`ENDPROCEDURE`\n`CALL ShowAlert(404, \"Missing\")`\nWhich statement correctly identifies the **parameters** and the **arguments**?",
        options: [
          "Parameters: `404` and `\"Missing\"`; Arguments: `Code` and `Label`",
          "Parameters: `ShowAlert` and `CALL`; Arguments: `INTEGER` and `STRING`",
          "Parameters: `Code` and `Label`; Arguments: `404` and `\"Missing\"`",
          "Parameters: `INTEGER` and `STRING`; Arguments: `404` and `\"Missing\"`",
        ],
        answerIndex: 2,
        hints: [
          "Parameters are the placeholder variable names written in the subroutine header.",
          "Arguments are the concrete values supplied when the subroutine is actually called.",
        ],
        explanation:
          "`Code` and `Label` are the **parameters** (placeholders defined in the `PROCEDURE` header), while `404` and `\"Missing\"` are the **arguments** (actual values passed during `CALL`). Swapping parameters and arguments is one of the most common terminology traps on Paper 2.",
      },
      {
        id: "python-arrays-sql-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "Which CIE 0478 declaration creates a 1D array named `Prices` capable of storing exactly `15` decimal values indexed from `1` to `15`?",
        options: [
          "DECLARE Prices : ARRAY[0:15] OF REAL",
          "DECLARE Prices : ARRAY[1:15] OF INTEGER",
          "ARRAY Prices[1:15] OF REAL",
          "DECLARE Prices : ARRAY[1:15] OF REAL",
        ],
        answerIndex: 3,
        hints: [
          "Check three details: the `DECLARE` keyword, the exact index bounds `1:15` (not `0:15`), and the decimal data type.",
          "In CIE pseudocode, decimal values use `REAL`, whereas `ARRAY[0:15]` holds `16` elements!",
        ],
        explanation:
          "`DECLARE Prices : ARRAY[1:15] OF REAL` uses valid CIE syntax, holds `15 − 1 + 1 = 15` items, and stores decimal values using `REAL`. Choosing `ARRAY[0:15]` creates `16` slots (fencepost error), and `INTEGER` rejects decimal prices.",
      },
      {
        id: "python-arrays-sql-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "In a CIE 0478 single-table database for a courier company, which database data type is most suitable for a `ParcelCode` field storing values such as `'UK0094B'` and `'SG0120A'`?",
        options: [
          "CHAR, because every parcel code consists exclusively of single characters",
          "TEXT (alphanumeric), because the codes combine letters and leading-zero digits",
          "INTEGER, because numeric digits inside the codes are sorted numerically",
          "BOOLEAN, because each parcel code identifies a true or false delivery state",
        ],
        answerIndex: 1,
        hints: [
          "Look at the characters inside `'UK0094B'`: there are multiple letters AND digits.",
          "Which CIE database data type stores mixed strings of letters, digits, and symbols?",
        ],
        explanation:
          "`TEXT` (alphanumeric) stores sequences mixing letters and digits while preserving exact characters like leading zeros. `CHAR` stores only a single character, and `INTEGER` cannot contain letters such as `'UK'` or `'B'`.",
      },
    ],
  },
  {
    id: "python-arrays-sql-m2",
    title: "Paper 2: Code Tracing, Translation Traps & Database Design",
    questions: [
      {
        id: "python-arrays-sql-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "variables-types-operators",
        question:
          "A three-digit integer `Num ← 749` is processed by:\n`Hundreds ← Num DIV 100`\n`Units ← Num MOD 10`\n`Result ← Hundreds + Units`\nWhat is the value of `Result`?",
        options: ["83.9", "16", "11", "13"],
        answerIndex: 1,
        hints: [
          "What is `749 DIV 100` (whole hundreds)?",
          "What is `749 MOD 10` (remainder after dividing by 10)?",
        ],
        explanation:
          "`749 DIV 100 = 7` and `749 MOD 10 = 9`, so `Result = 7 + 9 = 16`. Adding `7 + 4 = 11` or `4 + 9 = 13` extracts the tens digit instead.",
      },
      {
        id: "python-arrays-sql-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "variables-types-operators",
        question:
          "Which Python `if` statement is the exact translation of the CIE pseudocode line `IF Score <> 100 AND Passed = TRUE THEN`?",
        options: [
          "if score != 100 and passed == True:",
          "if score != 100 or passed == True:",
          "if score <> 100 and passed = True:",
          "if not score == 100 and passed = True:",
        ],
        answerIndex: 0,
        hints: [
          "CIE `<>` translates to `!=` in Python.",
          "CIE equality `=` translates to `==` in Python (`=` in Python is assignment and causes a `SyntaxError` inside `if`!).",
        ],
        explanation:
          "In Python, not-equal is `!=`, equality comparison is `==`, and logical `AND` is lowercase `and` (`if score != 100 and passed == True:`). Writing `=` inside `if` or `<>` raises a `SyntaxError` in Python 3.",
      },
      {
        id: "python-arrays-sql-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "variables-types-operators",
        question: "What is the data type of the result of `15 / 3` in Python 3?",
        options: ["float", "int", "str", "bool"],
        answerIndex: 0,
        hints: ["Remember `/` vs `//` in Python 3, even when division has zero remainder!"],
        explanation:
          "In Python 3, single-slash `/` **always** performs floating-point division, returning `5.0` (`float`). Integer floor division `15 // 3` returns `5` (`int`).",
      },
      {
        id: "python-arrays-sql-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "A validation loop currently uses `WHILE`:\n`INPUT Age`\n`WHILE Age < 11 OR Age > 18 DO`\n`  INPUT Age`\n`ENDWHILE`\nWhich `REPEAT ... UNTIL` loop accepts the **exact same** valid ages (`11` to `18` inclusive)?",
        options: [
          "REPEAT INPUT Age UNTIL Age > 11 AND Age < 18",
          "REPEAT INPUT Age UNTIL Age < 11 OR Age > 18",
          "REPEAT INPUT Age UNTIL Age >= 11 AND Age <= 18",
          "REPEAT INPUT Age UNTIL Age >= 11 OR Age <= 18",
        ],
        answerIndex: 2,
        hints: [
          "`REPEAT ... UNTIL` stops when the condition becomes `TRUE` (i.e. when `Age` IS valid).",
          "Check both `AND` vs `OR` and whether `11` and `18` themselves are included!",
        ],
        explanation:
          "Valid ages satisfy **both** `Age >= 11` **and** `Age <= 18`, so `UNTIL Age >= 11 AND Age <= 18` terminates as soon as a valid age in `11..18` is entered. `UNTIL Age >= 11 OR Age <= 18` is `TRUE` for every number, `UNTIL Age < 11 OR Age > 18` stops on an invalid age, and using `>` / `<` rejects the extreme valid values `11` and `18`.",
      },
      {
        id: "python-arrays-sql-m2-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "selection-iteration",
        question:
          "Trace this CIE pseudocode:\n`Sum ← 0`\n`FOR K ← 1 TO 6`\n`  IF K MOD 2 = 1 THEN`\n`    Sum ← Sum + K`\n`  ELSE`\n`    Sum ← Sum - 1`\n`  ENDIF`\n`NEXT K`\n`OUTPUT Sum`\nWhat value is output?",
        options: ["9", "7", "12", "6"],
        answerIndex: 3,
        hints: [
          "`K` runs through `1, 2, 3, 4, 5, 6` inclusive.",
          "Odd `K` (`1, 3, 5`) adds `K` to `Sum`; even `K` (`2, 4, 6`) subtracts `1` from `Sum`.",
        ],
        explanation:
          "Odd values `K = 1, 3, 5` add `1 + 3 + 5 = 9`. Even values `K = 2, 4, 6` each subtract `1` (`−3` total). Therefore `Sum = 9 − 3 = 6`. Ignoring the `ELSE` branch gives the distractor `9`.",
      },
      {
        id: "python-arrays-sql-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "What happens when the following loop runs?\n`Val ← 20`\n`WHILE Val < 10 DO`\n`  Val ← Val - 5`\n`ENDWHILE`\n`OUTPUT Val`",
        options: [
          "The loop body executes once and `15` is output.",
          "An infinite loop occurs because `Val` starts above `10`.",
          "The loop body executes 3 times and `5` is output.",
          "The loop body executes 0 times and `20` is output.",
        ],
        answerIndex: 3,
        hints: [
          "`WHILE` is a pre-condition loop: test `20 < 10` before entering the body.",
          "If `Val < 10` is `FALSE` immediately, where does execution jump?",
        ],
        explanation:
          "Because `WHILE` tests `Val < 10` at the top, `20 < 10` is `FALSE` right away. The loop body executes `0` times and `OUTPUT Val` prints `20`.",
      },
      {
        id: "python-arrays-sql-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "What string is output by this CIE pseudocode?\n`Msg ← \"igcse_cs\"`\n`Part ← UCASE(SUBSTRING(Msg, 1, 5))`\n`OUTPUT Part + \"_\" + STRING(LENGTH(Msg))`\n*(Note: `LENGTH(Msg)` is `8`.)*",
        options: [
          "\"IGCSE_8\"",
          "\"IGCS_8\"",
          "\"IGCSE_5\"",
          "\"IGCSE_3\"",
        ],
        answerIndex: 0,
        hints: [
          "`SUBSTRING(\"igcse_cs\", 1, 5)` takes `5` characters starting at position `1`, then `UCASE` capitalises them.",
          "`LENGTH(Msg)` counts all characters in `\"igcse_cs\"`, including the underscore!",
        ],
        explanation:
          "`SUBSTRING(Msg, 1, 5)` is `\"igcse\"`, `UCASE` makes it `\"IGCSE\"`, and `LENGTH(\"igcse_cs\")` is `8` (`5 + 1 + 2`), giving `\"IGCSE_8\"`. Taking `LENGTH(Part)` instead of `LENGTH(Msg)` produces `\"IGCSE_5\"`.",
      },
      {
        id: "python-arrays-sql-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "Consider the subroutine below:\n`FUNCTION Cube(N : INTEGER) RETURNS INTEGER`\n`  DECLARE Ans : INTEGER`\n`  Ans ← N * N * N`\n`  RETURN Ans`\n`ENDFUNCTION`\nWhich line in the main program calls `Cube` **validly** in CIE pseudocode?",
        options: [
          "RETURN Cube(4) TO Volume",
          "Cube(4) ← Volume",
          "Volume ← Cube(4)",
          "CALL Cube(4)",
        ],
        answerIndex: 2,
        hints: [
          "`Cube` is a `FUNCTION`, not a `PROCEDURE` — so `CALL` must NOT be used.",
          "In an assignment `Target ← Expression`, the variable receiving the value goes on the left of `←`.",
        ],
        explanation:
          "Because `Cube` is a `FUNCTION`, its returned value must be used in an expression such as `Volume ← Cube(4)` or `OUTPUT Cube(4)`. `CALL` is only valid for a `PROCEDURE`.",
      },
      {
        id: "python-arrays-sql-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "In the `Cube` function (`DECLARE Ans : INTEGER` inside `FUNCTION Cube`), why is declaring `Ans` as a **local** variable good practice?",
        options: [
          "It removes the need to pass the parameter `N` into `Cube`.",
          "It allows every other procedure in the program to read `Ans` directly after `Cube` finishes.",
          "It keeps `Ans` permanently in secondary storage between runs of the program.",
          "It prevents `Cube` from accidentally overwriting any variable also named `Ans` elsewhere in the program.",
        ],
        answerIndex: 3,
        hints: [
          "Where is a local variable visible, and what happens when the function ends?",
          "Think about name collisions in large multi-person programs.",
        ],
        explanation:
          "A local variable's scope is restricted to `Cube` alone, so changing `Ans` inside `Cube` cannot corrupt another variable named `Ans` in the main program or other subroutines, making `Cube` self-contained and reusable.",
      },
      {
        id: "python-arrays-sql-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "A 2D Python list is defined as:\n`grid = [[10, 20, 30], [40, 50, 60], [70, 80, 90]]`\nWhat value does `grid[2][0] - grid[0][2]` evaluate to?",
        options: ["20", "40", "50", "-40"],
        answerIndex: 1,
        hints: [
          "Python lists are 0-indexed: row `0` is `[10, 20, 30]`, row `1` is `[40, 50, 60]`, row `2` is `[70, 80, 90]`.",
          "`grid[row][col]` indexes row first, column second.",
        ],
        explanation:
          "`grid[2][0]` is row index `2`, column index `0` → `70`. `grid[0][2]` is row index `0`, column index `2` → `30`. Subtracting gives `70 − 30 = 40`. Swapping row and column gives `30 − 70 = -40`.",
      },
      {
        id: "python-arrays-sql-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "A programmer opens an existing file `\"report.txt\"` containing 50 lines using `OPENFILE \"report.txt\" FOR WRITE`, writes one line `\"Done\"`, and closes it. What does `\"report.txt\"` now contain?",
        options: [
          "The original 50 lines followed by `\"Done\"` on line 51.",
          "Nothing, because `WRITE` mode cannot modify an existing file.",
          "Only the single line `\"Done\"` (the previous 50 lines were overwritten).",
          "\"Done\" on line 1 followed by the original 50 lines.",
        ],
        answerIndex: 2,
        hints: [
          "In both CIE pseudocode (`FOR WRITE`) and Python (`\"w\"`), what happens to existing file contents when opened for writing?",
          "Contrast `WRITE` mode with `APPEND` mode.",
        ],
        explanation:
          "Opening an existing file `FOR WRITE` (Python `'w'`) creates a fresh empty file and **overwrites** all previous contents, leaving only `\"Done\"`.",
      },
      {
        id: "python-arrays-sql-m2-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "arrays-files",
        question:
          "Which of the following does **NOT** help make source code easier for another programmer to understand and maintain?",
        options: [
          "Using consistent indentation inside selection and loop blocks",
          "Replacing all local variables and constants with single-letter global variables",
          "Adding concise comments explaining complex logic",
          "Using meaningful variable and subroutine identifiers",
        ],
        answerIndex: 1,
        hints: ["Look for the practice that actively harms readability and modularity."],
        explanation:
          "Single-letter global variables (`a`, `b`, `x`) obscure meaning and allow any part of the program to mutate shared state unpredictably. Meaningful identifiers, comments, and indentation are core maintainability techniques.",
      },
      {
        id: "python-arrays-sql-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "A veterinary clinic creates a single-table database `Pets` with fields `PetName`, `Species`, `OwnerPhone`, `DateOfBirth`, and `MicrochipCode`. Which field is the best choice for the **Primary Key**?",
        options: ["PetName", "DateOfBirth", "MicrochipCode", "OwnerPhone"],
        answerIndex: 2,
        hints: [
          "Can one owner have two pets (sharing `OwnerPhone`), or two dogs both be named `'Bella'`?",
          "Which attribute is guaranteed unique to every single animal?",
        ],
        explanation:
          "Every microchipped animal has a globally unique `MicrochipCode`. By contrast, two pets can share a `PetName` (`'Max'`) or `DateOfBirth`, and one owner with multiple pets will repeat `OwnerPhone`.",
      },
      {
        id: "python-arrays-sql-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "A student writes: `SELECT Name FROM Pupils WHERE House = 'Oak' OR 'Elm';` Why will CIE mark the `WHERE` clause wrong?",
        options: [
          "Text literals in SQL must use double quotes instead of single quotes.",
          "The field name `House =` must be repeated after `OR`: `WHERE House = 'Oak' OR House = 'Elm'`.",
          "`OR` is not a valid SQL keyword; `||` must be used instead.",
          "`SELECT Name` must come after `FROM Pupils`.",
        ],
        answerIndex: 1,
        hints: [
          "Look closely at what sits to the right of `OR`.",
          "Each side of `OR` / `AND` must be a complete Boolean comparison.",
        ],
        explanation:
          "In SQL, each condition joined by `OR` or `AND` must be a complete comparison (`WHERE House = 'Oak' OR House = 'Elm'`). Writing `OR 'Elm'` omits the field and operator, which is a classic CIE mark-scheme trap.",
      },
      {
        id: "python-arrays-sql-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "databases-sql",
        question:
          "Given the `Flights` table:\n| FlightNo | Dest |SeatsLeft | OnTime |\n|---|---|---|---|\n| SQ12 | Tokyo | 0 | TRUE |\n| BA09 | London | 14 | FALSE |\n| QF02 | Sydney | 8 | TRUE |\n| JL44 | Tokyo | 22 | TRUE |\n\nWhat is the exact output order of `FlightNo` for:\n`SELECT FlightNo FROM Flights WHERE SeatsLeft > 0 AND OnTime = TRUE ORDER BY SeatsLeft;`",
        options: [
          "QF02 then JL44",
          "JL44 then QF02",
          "SQ12, QF02, JL44",
          "QF02, BA09, JL44",
        ],
        answerIndex: 0,
        hints: [
          "Check `SeatsLeft > 0` (`SQ12` has `0`, so is `0 > 0` true?) and `OnTime = TRUE` (`BA09` is `FALSE`).",
          "When `ORDER BY SeatsLeft` omits `ASC`/`DESC`, what is SQL's default sort order?",
        ],
        explanation:
          "`SQ12` fails `SeatsLeft > 0` (`0` is not `> 0`) and `BA09` fails `OnTime = TRUE`, leaving `QF02` (`8`) and `JL44` (`22`). Because `ORDER BY` defaults to ascending (`ASC`), `8` comes before `22` → `QF02` then `JL44`.",
      },
      {
        id: "python-arrays-sql-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "variables-types-operators",
        question:
          "A retail billing program uses a sales tax multiplier of `0.15` in twelve different calculations. Why is declaring `CONSTANT TaxRate ← 0.15` at the top of the program better than typing `0.15` each time?",
        options: [
          "A constant automatically recalculates the rate whenever the user types a new price.",
          "A constant allows the program to change `TaxRate` during execution without reassignment.",
          "A constant uses fewer bits in RAM than an identical `REAL` literal written inline.",
          "The value cannot be accidentally altered at runtime and can be updated in one single place.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happens if the tax rate later changes from `0.15` to `0.18`.",
          "Can a `CONSTANT` be modified by buggy code while the program is running?",
        ],
        explanation:
          "A named `CONSTANT` improves readability, prevents accidental modification during execution, and lets a developer update the value in one single declaration rather than hunting through twelve lines. Claiming a constant changes during execution confuses constants with variables.",
      },
      {
        id: "python-arrays-sql-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "Which Python `for` loop executes its body for the **exact same** sequence of integer values as the CIE pseudocode header `FOR Day ← 1 TO 7`?",
        options: [
          "for day in range(1, 7):",
          "for day in range(1, 8):",
          "for day in range(0, 7):",
          "for day in range(0, 8):",
        ],
        answerIndex: 1,
        hints: [
          "CIE `FOR Day ← 1 TO 7` includes both `1` and `7` (`1, 2, 3, 4, 5, 6, 7`).",
          "Python `range(start, stop)` excludes `stop`, so what must `stop` be to include `7`?",
        ],
        explanation:
          "CIE `FOR Day ← 1 TO 7` generates `1, 2, 3, 4, 5, 6, 7`. Because Python's `range(start, stop)` stops at `stop − 1`, `range(1, 8)` produces the exact same sequence `1..7`. Writing `range(1, 7)` drops `7` (classic off-by-one trap), while `range(0, 7)` starts at `0` instead of `1`.",
      },
      {
        id: "python-arrays-sql-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "In CIE 0478 pseudocode, `Average ← 6.4783`. What value is returned by the library routine `ROUND(Average, 2)`?",
        options: ["6.47", "6.5", "6.478", "6.48"],
        answerIndex: 3,
        hints: [
          "In `ROUND(x, places)`, the second argument `2` means round to `2` decimal places.",
          "Look at the third decimal digit (`8`): does it round the second decimal digit (`7`) up or leave it unchanged?",
        ],
        explanation:
          "`ROUND(6.4783, 2)` rounds `6.4783` to `2` decimal places. Since the third decimal digit is `8` (`≥ 5`), `7` rounds up to `8`, yielding `6.48`. Answering `6.47` truncates without rounding, while `6.5` rounds to `1` decimal place instead of `2`.",
      },
      {
        id: "python-arrays-sql-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "arrays-files",
        question:
          "A 2D CIE array `Scores[1:3, 1:2]` stores Row 1: `[4, 6]`, Row 2: `[5, 5]`, Row 3: `[2, 8]`. A student mistakenly places `RowSum ← 0` **outside** both loops:\n`RowSum ← 0`\n`FOR R ← 1 TO 3`\n`  FOR C ← 1 TO 2`\n`    RowSum ← RowSum + Scores[R, C]`\n`  NEXT C`\n`  OUTPUT RowSum`\n`NEXT R`\nWhat three numbers are output?",
        options: ["10, 20, 30", "10, 10, 10", "6, 5, 8", "11, 19, 30"],
        answerIndex: 0,
        hints: [
          "Because `RowSum ← 0` is never executed again after `R = 1`, each row adds on top of the previous row's total!",
          "Calculate Row 1 (`4 + 6 = 10`), then add Row 2 (`5 + 5`), then add Row 3 (`2 + 8`).",
        ],
        explanation:
          "Row 1 sums to `10` (`OUTPUT 10`). Because `RowSum` is never reset to `0` inside the outer loop, Row 2 adds `5 + 5` onto `10` (`OUTPUT 20`), and Row 3 adds `2 + 8` onto `20` (`OUTPUT 30`). Answering `10, 10, 10` assumes the bug wasn't present and that `RowSum` was reset per row.",
      },
      {
        id: "python-arrays-sql-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "Look at the `Parcels` table:\n| ParcelID | City | WeightKg |\n|---|---|---|\n| P1 | Leeds | 4 |\n| P2 | York | 6 |\n| P3 | Bath | 5 |\n| P4 | York | 2 |\n\nWhat `ParcelID` values are returned, in exact order, by:\n`SELECT ParcelID FROM Parcels WHERE City <> 'York' ORDER BY City ASC;`",
        options: [
          "P1 then P3",
          "P2 then P4",
          "P3 then P1",
          "P3, P1, P2, P4",
        ],
        answerIndex: 2,
        hints: [
          "`<>` means 'not equal to', so eliminate every row where `City` is `'York'`.",
          "Sort the remaining rows alphabetically (`A → Z`) by `City` — NOT by `ParcelID` or `WeightKg`!",
        ],
        explanation:
          "`City <> 'York'` removes `P2` and `P4`, leaving `P1` (`Leeds`) and `P3` (`Bath`). Sorting `ORDER BY City ASC` places `'Bath'` before `'Leeds'`, returning `P3` then `P1`. Answering `P1 then P3` falls into the trap of sorting by `ParcelID` or `WeightKg` instead of `City`.",
      },
    ],
  },
  {
    id: "python-arrays-sql-m3",
    title: "Paper 3: Exam-Level Synthesis & Adversarial Traps",
    questions: [
      {
        id: "python-arrays-sql-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "variables-types-operators",
        question:
          "A warehouse sensor counts `TotalItems ← 5`. What are the values of `Boxes ← TotalItems DIV 12` and `Loose ← TotalItems MOD 12`?",
        options: [
          "Boxes = 0 and Loose = 5",
          "Boxes = 0 and Loose = 0",
          "Boxes = 12 and Loose = 5",
          "Boxes = 2 and Loose = 4",
        ],
        answerIndex: 0,
        hints: [
          "Here the dividend `5` is **smaller** than the divisor `12`!",
          "Check `5 = (Boxes × 12) + Loose`: how many full dozens fit into 5?",
        ],
        explanation:
          "Zero full boxes of `12` can be made from `5` items (`5 DIV 12 = 0`), leaving all `5` items as the remainder (`5 MOD 12 = 5`, since `5 = 0 × 12 + 5`). Dividing backwards (`12 DIV 5 = 2`) is a frequent non-calculator slip.",
      },
      {
        id: "python-arrays-sql-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "variables-types-operators",
        question:
          "Which expression evaluates to `TRUE` **if and only if** positive integer `Year` is divisible by `4` AND NOT divisible by `100`?",
        options: [
          "Year MOD 4 = 1 AND Year MOD 100 = 0",
          "Year DIV 4 = 0 AND Year DIV 100 <> 0",
          "Year MOD 4 = 0 AND Year MOD 100 <> 0",
          "Year MOD 4 = 0 OR Year MOD 100 <> 0",
        ],
        answerIndex: 2,
        hints: [
          "Exact divisibility means the **remainder** (`MOD`) is `0`, not the quotient (`DIV`).",
          "'Not divisible by 100' means remainder `<> 0`.",
        ],
        explanation:
          "A number is divisible by `k` precisely when `Year MOD k = 0`. Thus divisible by `4` and not by `100` is `Year MOD 4 = 0 AND Year MOD 100 <> 0`. Using `DIV` tests whether `Year < 4` instead!",
      },
      {
        id: "python-arrays-sql-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "selection-iteration",
        question:
          "How many asterisks (`*`) are printed in total by these nested CIE loops?\n`FOR Row ← 1 TO 4`\n`  FOR Col ← Row TO 4`\n`    OUTPUT \"*\"`\n`  NEXT Col`\n`NEXT Row`",
        options: ["10", "12", "16", "6"],
        answerIndex: 0,
        hints: [
          "Notice the inner loop starts at `Col ← Row`, NOT `Col ← 1`!",
          "Count asterisks per row for `Row = 1`, `Row = 2`, `Row = 3`, and `Row = 4`.",
        ],
        explanation:
          "When `Row = 1`, `Col` runs `1..4` (`4` stars); `Row = 2` → `2..4` (`3` stars); `Row = 3` → `3..4` (`2` stars); `Row = 4` → `4..4` (`1` star). Total = `4 + 3 + 2 + 1 = 10` stars. Answering `16` (`4 × 4`) misses that `Col` starts at `Row`.",
      },
      {
        id: "python-arrays-sql-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "Trace this Python code:\n`x = 1`\n`while x < 20:`\n`    x = x * 3`\n`print(x)`\nWhat integer is printed?",
        options: ["18", "9", "27", "81"],
        answerIndex: 2,
        hints: [
          "Multiply `x` by `3` step-by-step: `1 → 3 → 9 → ...`",
          "Does the loop stop *at* `9`, or does `9 < 20` trigger one more multiplication?",
        ],
        explanation:
          "`x` takes values `1`, then `3` (`3 < 20`), then `9` (`9 < 20`), then `27`. Now `27 < 20` is `False`, so the loop exits and prints `27`. Stopping at `9` forgets that `9 < 20` is still `True`.",
      },
      {
        id: "python-arrays-sql-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "Look at this `CASE OF` block:\n`Grade ← 'D'`\n`CASE OF Grade`\n`  'A' : Points ← 10`\n`  'B' : Points ← 8`\n`  'C' : Points ← 6`\n`  OTHERWISE Points ← 2`\n`ENDCASE`\nWhat is the value of `Points` after `ENDCASE`?",
        options: ["0", "6", "An error occurs because 'D' is not listed", "2"],
        answerIndex: 3,
        hints: [
          "Check whether `'D'` matches `'A'`, `'B'`, or `'C'`.",
          "What is the role of the `OTHERWISE` clause in `CASE OF` when none of the listed values match?",
        ],
        explanation:
          "Because `'D'` does not match `'A'`, `'B'`, or `'C'`, execution falls into the `OTHERWISE` catch-all branch, setting `Points ← 2`.",
      },
      {
        id: "python-arrays-sql-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "strings-subroutines-scope",
        question:
          "In CIE pseudocode, `S` is a non-empty `STRING`. Which expression **always** extracts the **last two characters** of `S` (assuming `LENGTH(S) >= 2`)?",
        options: [
          "SUBSTRING(S, LENGTH(S) - 1, 2)",
          "SUBSTRING(S, LENGTH(S) - 2, 2)",
          "SUBSTRING(S, LENGTH(S), 2)",
          "SUBSTRING(S, -2, 2)",
        ],
        answerIndex: 0,
        hints: [
          "Test with a concrete 5-letter word like `S = \"APPLE\"` (`LENGTH(S) = 5`), where the last two letters `'LE'` start at position `4`!",
          "Which formula gives `4` when `LENGTH(S) = 5`?",
        ],
        explanation:
          "For `S = \"APPLE\"` (`LENGTH = 5`), positions `4` and `5` are the last two characters, so start must be `5 − 1 = 4` (`LENGTH(S) - 1`) with length `2`. `LENGTH(S) - 2` starts at position `3` (`\"PLE\"` / `\"PL\"`), a classic fencepost slip!",
      },
      {
        id: "python-arrays-sql-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "strings-subroutines-scope",
        question:
          "What is output by this CIE pseudocode demonstrating variable scope?\n`DECLARE Score : INTEGER`\n`PROCEDURE Boost(Val : INTEGER)`\n`  DECLARE Score : INTEGER`\n`  Score ← Val + 50`\n`ENDPROCEDURE`\n`Score ← 10`\n`CALL Boost(10)`\n`OUTPUT Score`",
        options: ["60", "10", "70", "50"],
        answerIndex: 1,
        hints: [
          "Look inside `PROCEDURE Boost`: `DECLARE Score : INTEGER` creates a **local** variable named `Score`.",
          "Does modifying local `Score` inside `Boost` alter the global `Score` outside?",
        ],
        explanation:
          "Because `Boost` declares its own **local** `Score`, `Score ← Val + 50` only modifies the local variable (which disappears when `Boost` ends). Global `Score` remains `10`, so `10` is output.",
      },
      {
        id: "python-arrays-sql-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "Which CIE 0478 library routine expression always evaluates to a whole integer between `1` and `6` inclusive?",
        options: [
          "DIV(ROUND(RANDOM() * 1000, 0), 6) + 1",
          "ROUND(RANDOM() * 6, 0)",
          "ROUND(RANDOM() * 5, 0) + 1",
          "MOD(RANDOM(), 6) + 1",
        ],
        answerIndex: 2,
        hints: [
          "In CIE 0478, `RANDOM()` returns a real number between `0` and `1` inclusive.",
          "Check the minimum (`RANDOM() = 0`) and maximum (`RANDOM() = 1`) of each expression!",
        ],
        explanation:
          "`RANDOM() * 5` spans `0.0` to `5.0`; rounding to `0` decimal places gives a whole integer in `0..5`; adding `1` shifts the range to `1..6` inclusive. `ROUND(RANDOM() * 6, 0)` spans `0..6` (`7` possible integers including `0`).",
      },
      {
        id: "python-arrays-sql-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "How many total `STRING` elements are stored in `DECLARE Timetable : ARRAY[1:5, 0:7] OF STRING`?",
        options: ["48", "40", "13", "35"],
        answerIndex: 1,
        hints: [
          "First dimension `1:5` has `5 − 1 + 1 = 5` rows.",
          "Second dimension `0:7` starts at `0` — how many columns is `0` through `7` inclusive?",
        ],
        explanation:
          "Dimension 1 (`1:5`) has `5` rows, and dimension 2 (`0:7`) has `7 − 0 + 1 = 8` columns. Total capacity = `5 × 8 = 40` strings. Answering `35` (`5 × 7`) forgets column `0`.",
      },
      {
        id: "python-arrays-sql-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "arrays-files",
        question:
          "A 1D array `A[1:4]` initially holds `[4, 1, 3, 2]` (`A[1]=4, A[2]=1, A[3]=3, A[4]=2`). What is `A[A[3]] + A[A[1]]`?",
        options: ["5", "6", "4", "7"],
        answerIndex: 0,
        hints: [
          "Evaluate the inner array lookups first: what is `A[3]` and what is `A[1]`?",
          "Substitute those integers as the new indices!",
        ],
        explanation:
          "`A[3] = 3`, so `A[A[3]] = A[3] = 3`. `A[1] = 4`, so `A[A[1]] = A[4] = 2`. Adding them gives `3 + 2 = 5`.",
      },
      {
        id: "python-arrays-sql-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "In Python, why is `with open(\"scores.txt\", \"r\") as f:` preferred over manual `f = open(\"scores.txt\", \"r\")`?",
        options: [
          "It converts all lines in the text file into `int` automatically.",
          "It loads the file into ROM instead of RAM.",
          "It automatically encrypts the file contents using symmetric encryption.",
          "It guarantees the file is automatically closed when leaving the `with` block, even if an error occurs.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what CIE `CLOSEFILE` step programmers often forget after `open(...)`.",
          "What happens when execution exits a Python `with` block, even if a runtime exception occurs?",
        ],
        explanation:
          "Python's `with` context manager automatically closes `f` (`CLOSEFILE`) upon exiting the indented block, preventing unclosed file handles and lost buffered writes.",
      },
      {
        id: "python-arrays-sql-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "A database table `Cars` has fields `RegPlate` (`TEXT`), `Make` (`TEXT`), `Electric` (`BOOLEAN`), and `Mileage` (`INTEGER`). Which SQL query finds how many non-electric cars have mileage of **at most** `30000`?",
        options: [
          "SELECT SUM(Mileage) FROM Cars WHERE Electric = FALSE AND Mileage <= 30000;",
          "SELECT RegPlate FROM Cars WHERE NOT Electric = TRUE OR Mileage <= 30000;",
          "SELECT COUNT(RegPlate) FROM Cars WHERE Electric = 'FALSE' AND Mileage < 30000;",
          "SELECT COUNT(RegPlate) FROM Cars WHERE Electric = FALSE AND Mileage <= 30000;",
        ],
        answerIndex: 3,
        hints: [
          "'How many cars' asks for a row count (`COUNT`), not the sum of miles (`SUM`).",
          "'At most 30000' includes `30000` (`<=`), and `BOOLEAN` `FALSE` has no quotes!",
        ],
        explanation:
          "`SELECT COUNT(RegPlate) FROM Cars WHERE Electric = FALSE AND Mileage <= 30000;` counts matching records, uses unquoted `FALSE`, and includes `30000` via `<=`.",
      },
      {
        id: "python-arrays-sql-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "databases-sql",
        question:
          "Look at the `ClubEvents` table:\n| EventID | Title | Room | Cost | Approved |\n|---|---|---|---|---|\n| E1 | Chess Cup | R4 | 10 | TRUE |\n| E2 | Bot Jam | Lab1 | 25 | TRUE |\n| E3 | Film Night | Hall | 5 | FALSE |\n| E4 | Code Sprint | Lab1 | 15 | TRUE |\n\nWhat single integer does `SELECT SUM(Cost) FROM ClubEvents WHERE Room = 'Lab1' OR Approved = FALSE;` return?",
        options: ["55", "40", "45", "30"],
        answerIndex: 2,
        hints: [
          "Test **each** of the 4 rows against `Room = 'Lab1' OR Approved = FALSE` (remember `OR` is true if *either* side is true!).",
          "Sum the `Cost` of all matching rows.",
        ],
        explanation:
          "`E1` (`R4`, `TRUE`) is `FALSE OR FALSE = FALSE`. `E2` (`Lab1`, `25`) matches `Room = 'Lab1'`. `E3` (`Hall`, `FALSE`, `5`) matches `Approved = FALSE`. `E4` (`Lab1`, `15`) matches `Room = 'Lab1'`. Total `SUM(Cost) = 25 + 5 + 15 = 45`. Missing `E3` gives `40`.",
      },
      {
        id: "python-arrays-sql-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "Which SQL data type Pair is best for storing `ExpiryDate` (such as `2027-08-31`) and `UnitPrice` (such as `4.99`) in a supermarket table?",
        options: [
          "BOOLEAN and TEXT",
          "DATE/TIME and REAL",
          "CHAR and REAL",
          "INTEGER and INTEGER",
        ],
        answerIndex: 1,
        hints: [
          "`2027-08-31` is a calendar date, not an arithmetic integer.",
          "`4.99` is a decimal currency amount requiring fractional places (`REAL`).",
        ],
        explanation:
          "`DATE/TIME` validates and sorts calendar dates chronologically, while `REAL` stores numbers with fractional decimal parts like `4.99`.",
      },
      {
        id: "python-arrays-sql-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "strings-subroutines-scope",
        question:
          "Let `Word ← \"PROGRAM\"` (CIE pseudocode) and `word = \"PROGRAM\"` (Python). Which pair of expressions produces the **exact same** 4-character string `\"ROGR\"`?",
        options: [
          "SUBSTRING(Word, 2, 5) and word[2:5]",
          "SUBSTRING(Word, 2, 4) and word[1:5]",
          "SUBSTRING(Word, 1, 4) and word[1:4]",
          "SUBSTRING(Word, 2, 4) and word[1:4]",
        ],
        answerIndex: 1,
        hints: [
          "`'R'` is the 2nd letter (`pos = 2` in CIE, `idx = 1` in Python), and `\"ROGR\"` has length `4`.",
          "Apply the conversion formula `s[start - 1 : start - 1 + length]` → `word[1 : 1 + 4]`!",
        ],
        explanation:
          "In CIE pseudocode, `SUBSTRING(\"PROGRAM\", 2, 4)` starts at position `2` (`'R'`) and takes `4` characters (`\"ROGR\"`). In 0-indexed Python, index `1` is `'R'` and exclusive stop `1 + 4 = 5` takes indices `1, 2, 3, 4` → `word[1:5] == \"ROGR\"`.",
      },
      {
        id: "python-arrays-sql-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "variables-types-operators",
        question:
          "A positive integer `X` satisfies `X DIV 9 = 7` and `X MOD 9 = 4`. What is the exact value of `X`?",
        options: ["63", "43", "67", "71"],
        answerIndex: 2,
        hints: [
          "Recall the Euclidean division identity: `X = (X DIV Divisor) × Divisor + (X MOD Divisor)`.",
          "Substitute `quotient = 7`, `divisor = 9`, and `remainder = 4` carefully without swapping `7` and `4`!",
        ],
        explanation:
          "Using `X = (X DIV 9) × 9 + (X MOD 9)` gives `X = 7 × 9 + 4 = 63 + 4 = 67`. Getting `63` forgets to add the remainder `4`, and getting `43` (`4 × 9 + 7`) swaps the quotient and remainder.",
      },
      {
        id: "python-arrays-sql-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "variables-types-operators",
        question:
          "In Python 3, what exact values are stored in `a`, `b`, and `c` after executing:\n`a = 36 // 6`\n`b = 36 / 6`\n`c = 36 % 6`",
        options: [
          "a = 6, b = 6, c = 6",
          "a = 6.0, b = 6, c = 0",
          "a = 0, b = 6.0, c = 6",
          "a = 6, b = 6.0, c = 0",
        ],
        answerIndex: 3,
        hints: [
          "In Python 3, `/` always yields a `float` (even with no remainder), while `//` yields an `int`.",
          "What is the remainder (`%`) when `36` divides evenly by `6`?",
        ],
        explanation:
          "`36 // 6` performs integer division giving `6` (`int`), `36 / 6` performs true floating-point division giving `6.0` (`float`), and `36 % 6` gives remainder `0`. Assuming `36 / 6` returns integer `6` or swapping `//` with `/` are classic Python 3 traps.",
      },
      {
        id: "python-arrays-sql-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "selection-iteration",
        question:
          "A linear search loop stops when either `Found = TRUE` or `Index > 20`:\n`REPEAT`\n`  // check item and update Found, Index`\n`UNTIL Found = TRUE OR Index > 20`\nWhich `WHILE` header keeps looping under the **exact same** circumstances (negating the `UNTIL` condition via De Morgan's Law)?",
        options: [
          "WHILE Found = FALSE AND Index <= 20 DO",
          "WHILE Found = FALSE OR Index <= 20 DO",
          "WHILE Found = FALSE AND Index < 20 DO",
          "WHILE Found = TRUE AND Index <= 20 DO",
        ],
        answerIndex: 0,
        hints: [
          "Apply De Morgan's Law: `NOT (A OR B)` flips `OR` into `AND` and negates each individual comparison!",
          "What is the exact logical opposite of `Index > 20` (don't drop `Index = 20`!)?",
        ],
        explanation:
          "Negating `Found = TRUE OR Index > 20` changes `OR` to `AND`, `Found = TRUE` to `Found = FALSE`, and `Index > 20` to `Index <= 20`, giving `WHILE Found = FALSE AND Index <= 20 DO`. Keeping `OR` causes the loop to keep running past index `20`, and using `< 20` skips checking index `20`.",
      },
      {
        id: "python-arrays-sql-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "arrays-files",
        question:
          "A 1-indexed CIE 2D array `Seats[1:6, 1:4]` is converted directly into a 0-indexed Python list of lists `seats` (6 rows by 4 columns). Which Python expression accesses the **exact same** element as CIE `Seats[4, 2]`?",
        options: [
          "seats[4][2]",
          "seats[3][1]",
          "seats[1][3]",
          "seats[2][4]",
        ],
        answerIndex: 1,
        hints: [
          "CIE `Seats[Row, Col]` starts both rows and columns at `1`, while Python `seats[row][col]` starts both at `0`.",
          "Subtract `1` from the row index (`4 → 3`) and `1` from the column index (`2 → 1`), keeping row first!",
        ],
        explanation:
          "Row `4` in 1-indexed CIE pseudocode is index `3` in 0-indexed Python, and Column `2` is index `1`, giving `seats[3][1]`. Leaving indices unshifted (`seats[4][2]`) causes an off-by-one bug, and `seats[1][3]` swaps row and column order.",
      },
      {
        id: "python-arrays-sql-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "databases-sql",
        question:
          "Consider the `Sensors` table:\n| SensorID | Zone | BatteryPct | Active |\n|---|---|---|---|\n| S1 | North | 20 | TRUE |\n| S2 | South | 15 | FALSE |\n| S3 | North | 10 | TRUE |\n| S4 | East | 20 | FALSE |\n| S5 | North | 55 | TRUE |\n\nWhat single integer is returned by:\n`SELECT COUNT(SensorID) FROM Sensors WHERE Active = TRUE AND BatteryPct <= 20;`",
        options: ["30", "1", "3", "2"],
        answerIndex: 3,
        hints: [
          "Check BOTH conditions on every row: `Active` must be `TRUE`, AND `BatteryPct` must be `20` or less (`<=` includes `20`!).",
          "`COUNT(SensorID)` counts the number of matching records rather than summing `BatteryPct`.",
        ],
        explanation:
          "Only `S1` (`TRUE`, `20 <= 20`) and `S3` (`TRUE`, `10 <= 20`) satisfy both conditions, so `COUNT(SensorID) = 2`. Answering `1` wrongly excludes `20` by treating `<=` as `<`, `30` (`20 + 10`) confuses `SUM` with `COUNT`, and `3` counts all active rows while ignoring `BatteryPct`.",
      },
    ],
  },
  {
    id: "python-arrays-sql-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        id: "python-arrays-sql-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "variables-types-operators",
        question:
          "Which statement accurately compares a **variable** and a **constant** in CIE 0478 programming?",
        options: [
          "Both variables and constants can change their values at any point during program execution.",
          "A variable's stored value can change while the program runs, whereas a constant's value remains fixed once set.",
          "A constant can only store `INTEGER` values, whereas a variable can store all five data types.",
          "A variable is saved permanently on secondary storage, whereas a constant exists only in volatile RAM.",
        ],
        answerIndex: 1,
        hints: ["Focus on whether the value stored in each named memory location can change at runtime."],
        explanation:
          "Both variables and constants are named memory locations in RAM, but a variable's value can be reassigned during execution whereas a constant's value is fixed once defined. Constants can hold any data type (such as `REAL` `3.14159`), not just `INTEGER`.",
      },
      {
        id: "python-arrays-sql-m4-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "variables-types-operators",
        question:
          "A film festival schedule stores `TotalMins ← 185`. Which pair of CIE pseudocode assignments correctly calculates `Hours = 3` and `Mins = 5`?",
        options: [
          "Hours ← TotalMins MOD 60 and Mins ← TotalMins DIV 60",
          "Hours ← TotalMins / 60 and Mins ← TotalMins MOD 60",
          "Hours ← TotalMins DIV 100 and Mins ← TotalMins MOD 100",
          "Hours ← TotalMins DIV 60 and Mins ← TotalMins MOD 60",
        ],
        answerIndex: 3,
        hints: [
          "There are `60` minutes in an hour (`3 × 60 = 180`, leaving `5` leftover minutes).",
          "Use `DIV` for the whole quotient (`Hours`) and `MOD` for the remainder (`Mins`).",
        ],
        explanation:
          "`185 DIV 60 = 3` whole hours and `185 MOD 60 = 5` leftover minutes (`185 = 3 × 60 + 5`). Using normal division `/` produces a `REAL` decimal (`3.083...`) instead of integer `3`, and dividing by `100` mistakenly treats time as base 100.",
      },
      {
        id: "python-arrays-sql-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "variables-types-operators",
        question:
          "Which row correctly matches the CIE 0478 pseudocode operators for **assignment**, **equality comparison**, and **not equal to** with their Python 3 equivalents?",
        options: [
          "CIE `←`, `=`, `<>` match Python `=`, `==`, `!=`",
          "CIE `=`, `==`, `!=` match Python `←`, `=`, `<>`",
          "CIE `←`, `==`, `<>` match Python `=`, `=`, `!=`",
          "CIE `←`, `=`, `!=` match Python `==`, `=`, `<>`",
        ],
        answerIndex: 0,
        hints: [
          "In CIE pseudocode, `←` assigns a value and single `=` compares for equality.",
          "In Python 3, single `=` assigns, double `==` compares for equality, and `!=` tests not-equal.",
        ],
        explanation:
          "CIE pseudocode uses `←` (assign), `=` (equals), and `<>` (not equal), which translate directly to Python's `=`, `==`, and `!=`. Mixing single `=` and double `==` between pseudocode and Python is a frequent source of Paper 2 syntax errors.",
      },
      {
        id: "python-arrays-sql-m4-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "variables-types-operators",
        question:
          "Given `ID ← 4625`, what single integer does `(ID DIV 100) MOD 10` evaluate to?",
        options: ["4", "2", "6", "46"],
        answerIndex: 2,
        hints: [
          "Evaluate the inner expression `4625 DIV 100` first to strip off the last two digits.",
          "Then apply `MOD 10` to isolate the units digit of that quotient!",
        ],
        explanation:
          "`4625 DIV 100 = 46` (dropping `25`), and `46 MOD 10 = 6`, isolating the hundreds digit of `4625`. Stopping after `DIV 100` gives `46`, while extracting `(ID DIV 10) MOD 10` extracts the tens digit `2` instead.",
      },
      {
        id: "python-arrays-sql-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "selection-iteration",
        question:
          "A smart thermostat must turn on a heater whenever `RoomTemp < TargetTemp AND WindowClosed = TRUE`. Why is `IF ... THEN ... ENDIF` required here instead of `CASE OF`?",
        options: [
          "`CASE OF` branches on discrete values of one variable, not compound comparisons of two variables.",
          "`CASE OF` can only appear inside a `FUNCTION` and is disallowed in the main program body.",
          "`CASE OF` only accepts `CHAR` letters and cannot test `INTEGER`, `REAL`, or `BOOLEAN` values.",
          "`IF ... THEN` loops repeatedly until the room warms up, whereas `CASE OF` runs only once.",
        ],
        answerIndex: 0,
        hints: ["Recall what `CASE OF Variable` takes immediately after `OF` — one single identifier tested against discrete values."],
        explanation:
          "`CASE OF` only branches on discrete values of one single identifier, whereas comparing `RoomTemp < TargetTemp` combined with `AND WindowClosed = TRUE` requires `IF ... THEN ... ENDIF`. Note also that `IF ... THEN` is selection (runs once), not a loop.",
      },
      {
        id: "python-arrays-sql-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "What is printed by this Python code when `score = 85`?\n`if score >= 50:`\n`    grade = \"Pass\"`\n`elif score >= 80:`\n`    grade = \"Distinction\"`\n`else:`\n`    grade = \"Fail\"`\n`print(grade)`",
        options: [
          "\"Distinction\"",
          "\"Pass\" followed by \"Distinction\"",
          "\"Fail\"",
          "\"Pass\"",
        ],
        answerIndex: 3,
        hints: [
          "Python evaluates `if / elif / else` from top to bottom and runs **only** the first branch whose condition is `True`.",
          "Test the very first line `score >= 50` with `score = 85`!",
        ],
        explanation:
          "Because `85 >= 50` is `True` on the very first `if`, `grade` is set to `\"Pass\"` and the `elif score >= 80` branch is never checked! Checking thresholds in ascending order instead of highest-first (`>= 80` before `>= 50`) is a classic selection logic bug.",
      },
      {
        id: "python-arrays-sql-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "Trace this CIE pseudocode and find the single integer output:\n`Total ← 1`\n`K ← 2`\n`WHILE K <= 6 DO`\n`  Total ← Total * K`\n`  K ← K + 2`\n`ENDWHILE`\n`OUTPUT Total`",
        options: ["8", "48", "12", "384"],
        answerIndex: 1,
        hints: [
          "List the values of `K` that satisfy `K <= 6`: `2`, `4`, and `6` (remember `<=` includes `6`!).",
          "Multiply `Total` step-by-step: `1 × 2 → 2 × 4 → 8 × 6`.",
        ],
        explanation:
          "Pass 1 (`K = 2`): `Total = 2, K = 4`. Pass 2 (`K = 4`): `Total = 8, K = 6`. Pass 3 (`K = 6`, since `6 <= 6` is `TRUE`): `Total = 48, K = 8`. Now `8 <= 6` is `FALSE`, exiting and outputting `48`. Stopping before `K = 6` gives `8`, and adding instead of multiplying gives `12`.",
      },
      {
        id: "python-arrays-sql-m4-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "selection-iteration",
        question:
          "What single integer is output by this CIE pseudocode?\n`Num ← 50`\n`Count ← 0`\n`REPEAT`\n`  Num ← Num DIV 3`\n`  Count ← Count + 1`\n`UNTIL Num < 3`\n`OUTPUT Count`",
        options: ["1", "2", "3", "4"],
        answerIndex: 2,
        hints: [
          "Trace `Num ← Num DIV 3` pass by pass: `50 DIV 3 = 16`, then `16 DIV 3 = 5`, then `5 DIV 3 = 1`.",
          "Check `Num < 3` at the end of each pass — stop as soon as `Num < 3` is `TRUE`!",
        ],
        explanation:
          "Pass 1: `Num = 16, Count = 1` (`16 < 3` is `FALSE`). Pass 2: `Num = 5, Count = 2` (`5 < 3` is `FALSE`). Pass 3: `Num = 1, Count = 3` (`1 < 3` is `TRUE` → loop exits). Output is `3`. Confusing `OUTPUT Num` (`1`) with `OUTPUT Count` (`3`) is a common trace-table slip.",
      },
      {
        id: "python-arrays-sql-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "strings-subroutines-scope",
        question:
          "In CIE 0478 pseudocode, `Tag ← \"Byte\"`. Which row gives the exact Python 3 equivalents of `LENGTH(Tag)`, `UCASE(Tag)`, and `LCASE(Tag)`?",
        options: [
          "tag.length(), UCASE(tag), LCASE(tag)",
          "length(tag), upper(tag), lower(tag)",
          "len(tag), tag.ucase(), tag.lcase()",
          "len(tag), tag.upper(), tag.lower()",
        ],
        answerIndex: 3,
        hints: ["Python uses the built-in function `len(s)` alongside string methods `.upper()` and `.lower()`."],
        explanation:
          "In Python 3, string length is `len(tag)`, uppercase is `tag.upper()`, and lowercase is `tag.lower()`. Writing `tag.length()` or `upper(tag)` raises an `AttributeError` or `NameError` in Python.",
      },
      {
        id: "python-arrays-sql-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "Given `City ← \"MELBOURNE\"`, what string is returned by `LCASE(SUBSTRING(City, 4, 4))`?",
        options: ["\"bour\"", "\"ourn\"", "\"b\"", "\"lbou\""],
        answerIndex: 0,
        hints: [
          "Number `\"MELBOURNE\"` starting from position `1`: `1:M, 2:E, 3:L, 4:B, 5:O, 6:U, 7:R, 8:N, 9:E`.",
          "Start at position `4`, take `4` characters, then convert to lowercase with `LCASE`.",
        ],
        explanation:
          "Starting at 1-based position `4` (`'B'`) and taking `4` characters yields `\"BOUR\"`, and `LCASE(\"BOUR\")` produces `\"bour\"`. Starting from index `0` (`'O'`) gives the distractor `\"ourn\"`, and treating the third argument `4` as an end index gives `\"b\"`.",
      },
      {
        id: "python-arrays-sql-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "A student writes this CIE pseudocode subroutine to calculate a discounted price:\n`FUNCTION ApplyDiscount(Price : REAL) RETURNS REAL`\n`  DECLARE NewPrice : REAL`\n`  NewPrice ← Price * 0.9`\n`ENDFUNCTION`\nWhy will this function fail to work as intended?",
        options: [
          "A `FUNCTION` cannot declare a local `REAL` variable inside its body.",
          "It omits a `RETURN NewPrice` statement, so no value is sent back to the caller.",
          "The parameter `Price` must be declared with `CONSTANT` instead of `: REAL`.",
          "A `FUNCTION` must be invoked using `CALL ApplyDiscount(Price)` before returning.",
        ],
        answerIndex: 1,
        hints: [
          "Every `FUNCTION` promises `RETURNS <TYPE>` in its header.",
          "Check the lines inside the body: what sends `NewPrice` back to the calling expression?",
        ],
        explanation:
          "A `FUNCTION` must execute a `RETURN <expression>` statement (`RETURN NewPrice`) to pass its computed value back to the caller. Declaring local variables inside functions is completely valid, and `CALL` is used only for `PROCEDURE`s.",
      },
      {
        id: "python-arrays-sql-m4-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "strings-subroutines-scope",
        question:
          "Trace this CIE pseudocode where `Total` is a global variable:\n`DECLARE Total : INTEGER`\n`PROCEDURE AddBonus(Amount : INTEGER)`\n`  Total ← Total + Amount`\n`ENDPROCEDURE`\n`Total ← 25`\n`CALL AddBonus(15)`\n`CALL AddBonus(10)`\n`OUTPUT Total`\nWhat integer is output?",
        options: ["25", "40", "50", "10"],
        answerIndex: 2,
        hints: [
          "Notice that `AddBonus` does **NOT** declare a local `Total` variable inside its body!",
          "Therefore each `CALL AddBonus(...)` modifies the global `Total` directly.",
        ],
        explanation:
          "Because no local `Total` shadows the global variable, `Total` starts at `25`, becomes `25 + 15 = 40` after `CALL AddBonus(15)`, and becomes `40 + 10 = 50` after `CALL AddBonus(10)`. Answering `25` mistakenly assumes `Total` was declared locally inside `AddBonus`.",
      },
      {
        id: "python-arrays-sql-m4-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "arrays-files",
        question:
          "Why should a programmer store 200 daily rainfall measurements in a 1D array `Rain[1:200]` rather than in 200 separate variables `Rain1` to `Rain200`?",
        options: [
          "A single loop can process all 200 elements using an index variable `Rain[i]`, avoiding repetitive code.",
          "An array automatically saves every reading to secondary storage when the computer shuts down.",
          "An array allows each rainfall measurement to have a different data type in every slot.",
          "Separate variables cannot store `REAL` decimal numbers in CIE 0478 pseudocode.",
        ],
        answerIndex: 0,
        hints: ["Think about how many lines of code it takes to total 200 separate variables versus indexing `Rain[i]` in a `FOR` loop."],
        explanation:
          "Arrays group elements of the **same data type** under one identifier so loops can iterate through `Rain[i]` cleanly without writing 200 duplicated statements. Arrays still live in volatile RAM (not secondary storage) and require homogeneous data types.",
      },
      {
        id: "python-arrays-sql-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "A 1-indexed CIE array `Marks[1:5]` holds `[42, 78, 55, 91, 60]`. What integer is output by:\n`BestPos ← 1`\n`FOR i ← 2 TO 5`\n`  IF Marks[i] > Marks[BestPos] THEN`\n`    BestPos ← i`\n`  ENDIF`\n`NEXT i`\n`OUTPUT BestPos`",
        options: ["91", "3", "5", "4"],
        answerIndex: 3,
        hints: [
          "Notice that `BestPos` stores the **index** (`i`) of the largest element, NOT the mark value itself!",
          "Because `Marks` is 1-indexed, check which position `1..5` holds `91`.",
        ],
        explanation:
          "`BestPos` starts at `1` (`42`), updates to `2` (`78 > 42`), stays `2` at `i = 3` (`55`), updates to `4` (`91 > 78`), and stays `4` at `i = 5` (`60`). Thus `OUTPUT BestPos` prints `4`. Answering `91` outputs the value instead of the index, and `3` mistakenly applies 0-based indexing.",
      },
      {
        id: "python-arrays-sql-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "Which CIE 0478 pseudocode sequence correctly creates or overwrites `\"audit.txt\"`, writes the variable `Entry` to it, and closes the file?",
        options: [
          "OPENFILE audit.txt FOR WRITE → WRITEFILE audit.txt, Entry → CLOSEFILE audit.txt",
          "OPENFILE \"audit.txt\" FOR READ → WRITEFILE \"audit.txt\", Entry → CLOSEFILE \"audit.txt\"",
          "OPENFILE \"audit.txt\" FOR WRITE → WRITEFILE \"audit.txt\", Entry → CLOSEFILE \"audit.txt\"",
          "OPENFILE \"audit.txt\" FOR WRITE → OUTPUT \"audit.txt\", Entry → CLOSEFILE \"audit.txt\"",
        ],
        answerIndex: 2,
        hints: [
          "Verify three CIE rules: filenames must be in double quotes, mode must be `FOR WRITE`, and writing uses `WRITEFILE`.",
          "Eliminate any choice using `FOR READ`, unquoted filenames, or `OUTPUT`.",
        ],
        explanation:
          "CIE 0478 file writing requires `OPENFILE \"audit.txt\" FOR WRITE`, `WRITEFILE \"audit.txt\", Entry`, and `CLOSEFILE \"audit.txt\"`. Omitting quotation marks around the filename or using `OUTPUT` (which prints to the screen, not a file) loses syntax marks.",
      },
      {
        id: "python-arrays-sql-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "arrays-files",
        question:
          "A Python program writes three player names from `[\"Mia\", \"Leo\", \"Zara\"]` into `\"winners.txt\"` using `f.write(name)` inside a `for` loop without adding `\"\\n\"`. What will `\"winners.txt\"` contain?",
        options: [
          "Three separate lines because `f.write()` always adds a newline automatically.",
          "A single joined line `\"MiaLeoZara\"` because `f.write()` does not add a newline character.",
          "Only `\"Zara\"` because each `f.write()` call overwrites the previous line in the file.",
          "A `SyntaxError` because `f.write()` requires an explicit `\"\\n\"` on every call.",
        ],
        answerIndex: 1,
        hints: [
          "Unlike `print()`, Python's `f.write(text)` writes only the exact characters in `text`.",
          "Recall from the guide why Python file writes use `f.write(line_text + \"\\n\")`!",
        ],
        explanation:
          "Python's `f.write()` does not insert line breaks automatically, so writing `\"Mia\"`, `\"Leo\"`, and `\"Zara\"` without `\"\\n\"` concatenates them onto one line: `\"MiaLeoZara\"`. Assuming `f.write()` behaves like `print()` is a very common Python practical trap.",
      },
      {
        id: "python-arrays-sql-m4-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "databases-sql",
        question:
          "In a school library's `Books` table, the vertical column `Author` stores the writer's name for every book in the table. What is `Author` called?",
        options: ["A record", "A primary key", "A query", "A field"],
        answerIndex: 3,
        hints: ["Horizontal rows are records; what term describes a vertical column storing one attribute?"],
        explanation:
          "Each vertical column storing one specific attribute across all rows is a **field**. A **record** is a horizontal row representing one complete entity, and `Author` cannot be a primary key because one author can write multiple books.",
      },
      {
        id: "python-arrays-sql-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "Which SQL statement follows the exact mandatory clause order required by CIE 0478 SQL?",
        options: [
          "SELECT Title FROM Films WHERE Year >= 2020 ORDER BY Title ASC;",
          "SELECT Title WHERE Year >= 2020 FROM Films ORDER BY Title ASC;",
          "FROM Films SELECT Title WHERE Year >= 2020 ORDER BY Title ASC;",
          "SELECT Title FROM Films ORDER BY Title ASC WHERE Year >= 2020;",
        ],
        answerIndex: 0,
        hints: [
          "Remember the 4-step order: **S**ome **F**rogs **W**ear **O**vercoats.",
          "`SELECT` comes first, `FROM` second, `WHERE` third, and `ORDER BY` ALWAYS comes last!",
        ],
        explanation:
          "CIE 0478 SQL enforces strict clause order: `SELECT ... FROM ... WHERE ... ORDER BY ... ASC|DESC;`. Placing `ORDER BY` before `WHERE` or `WHERE` before `FROM` is a classic syntax error that invalidates the query.",
      },
      {
        id: "python-arrays-sql-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "In a `Tickets` table with `Zone` (`TEXT`), `Price` (`REAL`), and `Sold` (`BOOLEAN`), which `WHERE` clause follows CIE 0478 SQL quoting rules accurately?",
        options: [
          "WHERE Zone = VIP AND Price <= 40.0 AND Sold = FALSE",
          "WHERE Zone = 'VIP' AND Price <= 40.0 AND Sold = FALSE",
          "WHERE Zone = 'VIP' AND Price <= '40.0' AND Sold = 'FALSE'",
          "WHERE Zone = 'VIP' AND Price <= 40.0 AND Sold = 'FALSE'",
        ],
        answerIndex: 1,
        hints: [
          "Wrap `'Text'` literals in single quotes (`'VIP'`).",
          "Leave numeric values (`40.0`) and `BOOLEAN` literals (`FALSE`) completely unquoted!",
        ],
        explanation:
          "`WHERE Zone = 'VIP' AND Price <= 40.0 AND Sold = FALSE` puts single quotes around text `'VIP'` while keeping numeric `40.0` and boolean `FALSE` unquoted. Quoting `'FALSE'` or `'40.0'` turns them into text strings, while omitting quotes on `VIP` causes a syntax/column error.",
      },
      {
        id: "python-arrays-sql-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "databases-sql",
        question:
          "Look at the `Deliveries` table:\n| JobID | Region | Boxes | Express |\n|---|---|---|---|\n| D1 | West | 6 | TRUE |\n| D2 | East | 9 | TRUE |\n| D3 | West | 4 | FALSE |\n| D4 | West | 10 | TRUE |\n\nWhat integer is returned by `SELECT SUM(Boxes) FROM Deliveries WHERE Region = 'West' AND Express = TRUE;`?",
        options: ["2", "20", "16", "25"],
        answerIndex: 2,
        hints: [
          "Filter rows where BOTH `Region = 'West'` AND `Express = TRUE` hold (`D1` and `D4`).",
          "`SUM(Boxes)` adds their `Boxes` counts (`6 + 10`) rather than counting how many rows matched.",
        ],
        explanation:
          "Only `D1` (`West`, `TRUE`, `Boxes = 6`) and `D4` (`West`, `TRUE`, `Boxes = 10`) match both predicates, giving `SUM(Boxes) = 6 + 10 = 16`. Answering `2` computes `COUNT` instead of `SUM`, `20` ignores `Express = TRUE`, and `25` ignores `Region = 'West'`.",
      },
    ],
  },
  {
    id: "python-arrays-sql-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "python-arrays-sql-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "variables-types-operators",
        question:
          "A smart home system tracks whether the front door is currently locked (`TRUE`) or unlocked (`FALSE`). Which CIE 0478 variable declaration is most appropriate?",
        options: [
          "DECLARE DoorLocked : CHAR",
          "DECLARE DoorLocked : INTEGER",
          "DECLARE DoorLocked : BOOLEAN",
          "DECLARE DoorLocked : STRING",
        ],
        answerIndex: 2,
        hints: ["Which CIE data type stores only the two logical truth states `TRUE` and `FALSE`?"],
        explanation:
          "`DECLARE DoorLocked : BOOLEAN` is designed specifically for two-state truth values (`TRUE` or `FALSE`). Storing `'T'` as `CHAR` or `\"TRUE\"` as `STRING` wastes memory and prevents direct logical tests like `IF DoorLocked THEN`.",
      },
      {
        id: "python-arrays-sql-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "variables-types-operators",
        question:
          "A calendar numbers days of the week from `0` (Sunday) to `6` (Saturday). If today is `Day ← 4` (Thursday), what day number is produced by `(Day + 5) MOD 7`?",
        options: ["2", "1", "9", "3"],
        answerIndex: 0,
        hints: [
          "Compute `Day + 5` first: `4 + 5 = 9`.",
          "Now find the remainder when `9` is divided by `7` (`9 MOD 7`).",
        ],
        explanation:
          "`(4 + 5) MOD 7 = 9 MOD 7 = 2` (Tuesday), because `7 × 1 = 7` leaves remainder `9 − 7 = 2`. Answering `1` confuses `9 DIV 7` (quotient) with `9 MOD 7` (remainder), while `9` forgets to apply `MOD 7` to wrap around the week.",
      },
      {
        id: "python-arrays-sql-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "variables-types-operators",
        question:
          "A warehouse stores three attributes for an item: `ItemCode = \"0048\"`, `WeightKg = 2.75`, and `Quantity = 12`. Which ordered list gives their correct CIE 0478 data types?",
        options: [
          "INTEGER, REAL, INTEGER",
          "CHAR, REAL, INTEGER",
          "STRING, INTEGER, INTEGER",
          "STRING, REAL, INTEGER",
        ],
        answerIndex: 3,
        hints: [
          "Watch the leading zeros in `\"0048\"` — what happens if it is stored as an `INTEGER`?",
          "`2.75` has a decimal part (`REAL`), while `12` is a whole count (`INTEGER`).",
        ],
        explanation:
          "`\"0048\"` must be `STRING` to preserve leading zeros, `2.75` is a decimal `REAL`, and `12` is a whole `INTEGER`. Choosing `INTEGER` for `\"0048\"` strips the leading zeros (`48`), and `CHAR` can only hold one single character.",
      },
      {
        id: "python-arrays-sql-m5-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "variables-types-operators",
        question:
          "Evaluate the CIE pseudocode expression `(37 DIV 5) * 4 + (37 MOD 5)`.",
        options: ["15", "30", "37", "29"],
        answerIndex: 1,
        hints: [
          "Compute both bracketed sub-expressions separately: `37 DIV 5 = 7` and `37 MOD 5 = 2`.",
          "Substitute carefully: `7 × 4 + 2` (note the multiplier is `4`, NOT `5`!).",
        ],
        explanation:
          "`37 DIV 5 = 7` (`5 × 7 = 35`) and `37 MOD 5 = 2` (`37 − 35 = 2`). Evaluating `7 × 4 + 2 = 28 + 2 = 30`. Getting `37` mistakenly applies the identity `(a DIV 5) × 5 + (a MOD 5)` without noticing `* 4`, and getting `15` (`2 × 4 + 7`) swaps `DIV` and `MOD`.",
      },
      {
        id: "python-arrays-sql-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "selection-iteration",
        question:
          "How many times does the loop body execute in the CIE pseudocode loop `FOR i ← 0 TO 9 ... NEXT i`?",
        options: ["8 times", "9 times", "10 times", "11 times"],
        answerIndex: 2,
        hints: ["CIE `FOR ... TO` includes BOTH the lower bound `0` and the upper bound `9` (`9 − 0 + 1`)."],
        explanation:
          "The counter `i` takes every integer value `0, 1, 2, 3, 4, 5, 6, 7, 8, 9`, which is `9 − 0 + 1 = 10` executions. Answering `9 times` forgets the initial iteration when `i = 0`, a classic fencepost error.",
      },
      {
        id: "python-arrays-sql-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "Trace this CIE `CASE OF` statement when `Code ← 'B'`:\n`Fee ← 0`\n`CASE OF Code`\n`  'A' : Fee ← 12`\n`  'B' : Fee ← 18`\n`  'C' : Fee ← 25`\n`  OTHERWISE Fee ← 5`\n`ENDCASE`\n`OUTPUT Fee`\nWhat integer is output?",
        options: ["5", "18", "48", "43"],
        answerIndex: 1,
        hints: [
          "Find the case branch matching `'B'`.",
          "Does CIE `CASE OF` run ONLY the matching branch, or does it fall through into `'C'` and `OTHERWISE`?",
        ],
        explanation:
          "In CIE pseudocode, `CASE OF` executes only the single matching branch (`'B' : Fee ← 18`) and then jumps directly past `ENDCASE`, outputting `18`. Getting `43` (`18 + 25`) or `48` (`18 + 25 + 5`) wrongly assumes C-style fall-through, while `5` runs `OTHERWISE` even when a match occurred.",
      },
      {
        id: "python-arrays-sql-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "What single integer is printed by this Python code?\n`total = 0`\n`for n in range(1, 5):`\n`    total = total + n * n`\n`print(total)`",
        options: ["30", "55", "10", "14"],
        answerIndex: 0,
        hints: [
          "Remember Python's `range(1, 5)` generates `1, 2, 3, 4` (`5` is excluded!).",
          "Square each value and add them up: `1² + 2² + 3² + 4²`.",
        ],
        explanation:
          "`range(1, 5)` yields `n = 1, 2, 3, 4`. Summing `n * n` gives `1 + 4 + 9 + 16 = 30`. Answering `55` wrongly includes `5² = 25` by treating Python's `range(1, 5)` as inclusive like CIE `FOR 1 TO 5`, and `10` sums `n` instead of `n * n`.",
      },
      {
        id: "python-arrays-sql-m5-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "selection-iteration",
        question:
          "Why does the following CIE pseudocode cause an **infinite loop**?\n`X ← 1`\n`REPEAT`\n`  X ← X + 2`\n`UNTIL X = 10`",
        options: [
          "Because `REPEAT ... UNTIL` can only terminate when `X` decreases towards `0`.",
          "Because `X` starts at `1`, so the condition `X = 10` is `TRUE` before the first pass.",
          "Because `REPEAT ... UNTIL` requires `ENDREPEAT` to terminate its loop body.",
          "Because `X` only ever takes odd values (`3, 5, 7, 9, 11...`) and skips past `10`.",
        ],
        answerIndex: 3,
        hints: [
          "Trace the values of `X` after each pass: `1 → 3 → 5 → 7 → 9 → 11 ...`",
          "Does `X = 10` EVER become `TRUE`?",
        ],
        explanation:
          "Starting from odd `1` and adding `2` repeatedly produces only odd integers (`3, 5, 7, 9, 11, ...`), so the exact equality `X = 10` is always `FALSE` and the loop never stops (fixing it requires `UNTIL X >= 10`). Note that CIE `REPEAT ... UNTIL` does not use an `ENDREPEAT` keyword.",
      },
      {
        id: "python-arrays-sql-m5-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "strings-subroutines-scope",
        question:
          "Which statement identifies a genuine advantage of decomposing a large program into modular subroutines (`PROCEDURE`s and `FUNCTION`s)?",
        options: [
          "Subroutines eliminate the need to declare data types for any variables.",
          "Code can be reused without duplication and each module can be tested independently.",
          "Subroutines automatically convert volatile RAM variables into permanent text files.",
          "Subroutines force all variables to become global so every line can edit them directly.",
        ],
        answerIndex: 1,
        hints: ["Think about avoiding copy-pasted code and making testing/debugging easier in team projects."],
        explanation:
          "Modular subroutines avoid code duplication (write once, call many times), allow isolated testing and debugging of each module, and support teamwork. Subroutines still use typed declarations and encourage **local** rather than global variables.",
      },
      {
        id: "python-arrays-sql-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "In Python, `text = \"algorithm\"`. What exact string is printed by `print(text[0:4].upper() + str(len(text)))`?",
        options: ["\"ALGOR9\"", "\"LGO9\"", "\"ALGO9\"", "\"ALGO4\""],
        answerIndex: 2,
        hints: [
          "Python `text[0:4]` takes indices `0, 1, 2, 3` (`4` is excluded) → `\"algo\"`.",
          "Count all letters in `\"algorithm\"` for `len(text)` (NOT the length of the slice!).",
        ],
        explanation:
          "`text[0:4]` extracts indices `0, 1, 2, 3` (`\"algo\"`), `.upper()` makes it `\"ALGO\"`, and `len(\"algorithm\") = 9`, producing `\"ALGO9\"`. Including index `4` (`'r'`) gives the distractor `\"ALGOR9\"`, while using the slice length `4` instead of `len(text)` gives `\"ALGO4\"`.",
      },
      {
        id: "python-arrays-sql-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "In Python, a program extracts a slice using `code[4:9]`. Which CIE 0478 pseudocode call extracts the **exact same** characters from `Code`?",
        options: [
          "SUBSTRING(Code, 4, 9)",
          "SUBSTRING(Code, 4, 5)",
          "SUBSTRING(Code, 5, 9)",
          "SUBSTRING(Code, 5, 5)",
        ],
        answerIndex: 3,
        hints: [
          "Convert 0-based Python start index `4` to 1-based CIE position by adding `1` (`4 + 1 = 5`).",
          "How many characters are in `code[4:9]` (`9 − 4`)? Remember CIE's third argument is **length**, not stop index!",
        ],
        explanation:
          "Python `code[4:9]` extracts indices `4, 5, 6, 7, 8` — starting at the 5th character (CIE position `5`) with length `9 − 4 = 5`, which matches `SUBSTRING(Code, 5, 5)`. Writing `SUBSTRING(Code, 4, 9)` copies Python's 0-based start and exclusive stop directly, a classic translation trap.",
      },
      {
        id: "python-arrays-sql-m5-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "strings-subroutines-scope",
        question:
          "Trace this CIE pseudocode:\n`FUNCTION Mix(X : INTEGER, Y : INTEGER) RETURNS INTEGER`\n`  RETURN (X DIV Y) + (X MOD Y)`\n`ENDFUNCTION`\n`OUTPUT Mix(19, 4) + Mix(5, 8)`\nWhat single integer is output?",
        options: ["12", "11", "14", "7"],
        answerIndex: 0,
        hints: [
          "Evaluate `Mix(19, 4)` first: `19 DIV 4 = 4` and `19 MOD 4 = 3` → `7`.",
          "Now be careful with `Mix(5, 8)` where `5 < 8`: `5 DIV 8 = 0` and `5 MOD 8 = 5`!",
        ],
        explanation:
          "`Mix(19, 4) = 4 + 3 = 7`, and `Mix(5, 8) = (5 DIV 8) + (5 MOD 8) = 0 + 5 = 5`, so `7 + 5 = 12`. Answering `11` comes from reversing `Mix(5, 8)` into `8 DIV 5 + 8 MOD 5 = 1 + 3 = 4` (`7 + 4 = 11`).",
      },
      {
        id: "python-arrays-sql-m5-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "arrays-files",
        question:
          "Why must a CIE 0478 program always execute `CLOSEFILE \"results.txt\"` after writing data with `WRITEFILE`?",
        options: [
          "It encrypts the file contents so unauthorised users cannot read the text.",
          "It automatically backs up the file to a second external hard drive.",
          "It flushes buffered writes to secondary storage, prevents corruption, and unlocks the file.",
          "It deletes the temporary 1D array from RAM before the next line executes.",
        ],
        answerIndex: 2,
        hints: ["Think about unsaved data sitting in an output buffer and whether another program can open a locked file."],
        explanation:
          "`CLOSEFILE` flushes any buffered output to secondary storage, prevents file corruption, and releases the operating system's lock so other programs can access `\"results.txt\"`. Closing a file does not encrypt data or create external backups.",
      },
      {
        id: "python-arrays-sql-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "How many `BOOLEAN` elements can be stored in `DECLARE Flags : ARRAY[0:3, 0:5] OF BOOLEAN`?",
        options: ["24", "15", "18", "20"],
        answerIndex: 0,
        hints: [
          "Apply `Upper − Lower + 1` to **both** dimensions because both start at `0`!",
          "Rows `0..3` = `4` rows; columns `0..5` = `6` columns.",
        ],
        explanation:
          "Rows `0:3` contain `3 − 0 + 1 = 4` rows, and columns `0:5` contain `5 − 0 + 1 = 6` columns, giving `4 × 6 = 24` elements. Multiplying `3 × 5 = 15` ignores index `0` in both dimensions, while `18` or `20` ignores index `0` in one dimension.",
      },
      {
        id: "python-arrays-sql-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "Trace this Python snippet:\n`nums = [2, 5, 3, 4]`\n`for i in range(1, 4):`\n`    nums[i] = nums[i] + nums[i - 1]`\n`print(nums[3])`\nWhat integer is printed?",
        options: ["7", "14", "10", "9"],
        answerIndex: 1,
        hints: [
          "Notice that `nums` is updated **in place** on each pass (`i = 1, 2, 3`), so the next pass reads the newly updated `nums[i - 1]`!",
          "Trace each update: `nums[1] = 5 + 2 = 7`, then `nums[2] = 3 + 7 = 10`, then `nums[3] = 4 + 10`.",
        ],
        explanation:
          "At `i = 1`, `nums[1]` becomes `7`. At `i = 2`, `nums[2]` becomes `3 + 7 = 10`. At `i = 3`, `nums[3]` becomes `4 + 10 = 14`. Answering `7` (`4 + 3`) makes the classic tracing mistake of reading the original unmodified `nums[2] = 3` instead of the updated `10`.",
      },
      {
        id: "python-arrays-sql-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "arrays-files",
        question:
          "A 2D CIE array `Box[1:3, 1:3]` holds:\nRow 1: `[3, 1, 4]`\nRow 2: `[2, 5, 6]`\nRow 3: `[7, 8, 9]`\nWhat integer is output by:\n`Total ← 0`\n`FOR K ← 1 TO 3`\n`  Total ← Total + Box[K, 4 - K]`\n`NEXT K`\n`OUTPUT Total`",
        options: ["17", "14", "19", "16"],
        answerIndex: 3,
        hints: [
          "Evaluate the `[Row, Col]` pair `[K, 4 - K]` for each `K`: `K = 1 → [1, 3]`, `K = 2 → [2, 2]`, `K = 3 → [3, 1]`.",
          "Look up those three cells carefully (`Row` first, `Column` second) and sum them!",
        ],
        explanation:
          "`Box[1, 3] = 4`, `Box[2, 2] = 5`, and `Box[3, 1] = 7`, summing to `4 + 5 + 7 = 16` (the anti-diagonal). Answering `17` sums the main diagonal (`3 + 5 + 9`), and `19` sums column `3` (`4 + 6 + 9`).",
      },
      {
        id: "python-arrays-sql-m5-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "databases-sql",
        question:
          "A company table `Employees` has fields `FirstName`, `Department`, `StaffID`, `Salary`, and `StartDate`. Which field should be chosen as the **Primary Key**?",
        options: [
          "`StaffID`, because every employee is assigned a unique, non-blank identifier.",
          "`StartDate`, because employees rarely join the company on the exact same date.",
          "`Salary`, because numeric values are required for every SQL Primary Key.",
          "`Department`, because it groups related employee records together neatly.",
        ],
        answerIndex: 0,
        hints: ["A Primary Key must guarantee zero duplicates across every record, even as the company grows."],
        explanation:
          "`StaffID` is designed to be unique and never empty for every employee. Multiple employees can share a `FirstName`, `Department`, `Salary`, or `StartDate` (for instance, new graduates starting on the same intake day), disqualifying all other fields.",
      },
      {
        id: "python-arrays-sql-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "An exam question asks for all products in `StockItems` with **at least** `25` units in stock and a `UnitCost` of **less than** `10.00`. Which `WHERE` clause matches these exact boundary words?",
        options: [
          "WHERE Units > 25 AND UnitCost <= 10.00",
          "WHERE Units > 25 AND UnitCost < 10.00",
          "WHERE Units >= 25 AND UnitCost < 10.00",
          "WHERE Units >= 25 OR UnitCost < 10.00",
        ],
        answerIndex: 2,
        hints: [
          "'At least 25' includes `25` itself (`>= 25`), whereas 'less than 10.00' excludes `10.00` (`< 10.00`).",
          "Both conditions must hold together, so join them with `AND`.",
        ],
        explanation:
          "`WHERE Units >= 25 AND UnitCost < 10.00` translates 'at least 25' (`>= 25`), 'and' (`AND`), and 'less than 10.00' (`< 10.00`) exactly. Writing `Units > 25` wrongly excludes `25`, and writing `OR` matches items that fail one of the two requirements.",
      },
      {
        id: "python-arrays-sql-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "Examine the `Movies` table:\n| FilmID | Title | Genre | Mins |\n|---|---|---|---|\n| F1 | Orbit | SciFi | 115 |\n| F2 | Dusk | Drama | 98 |\n| F3 | Pulse | SciFi | 132 |\n| F4 | Echo | SciFi | 104 |\n\nWhat exact list of `Title` values is returned by:\n`SELECT Title FROM Movies WHERE Genre = 'SciFi' ORDER BY Mins DESC;`",
        options: [
          "Echo, Orbit, Pulse",
          "Pulse, Orbit, Echo, Dusk",
          "Orbit, Pulse, Echo",
          "Pulse, Orbit, Echo",
        ],
        answerIndex: 3,
        hints: [
          "First filter to `Genre = 'SciFi'`, which drops `Dusk` (`Drama`).",
          "`ORDER BY Mins DESC` sorts from **largest** `Mins` (`132`) down to **smallest** (`104`).",
        ],
        explanation:
          "The `'SciFi'` films are `Orbit` (`115`), `Pulse` (`132`), and `Echo` (`104`). Sorting descending (`DESC`) by `Mins` puts `132 → 115 → 104`, yielding `Pulse, Orbit, Echo`. Answering `Echo, Orbit, Pulse` sorts ascending (`ASC`), and `Orbit, Pulse, Echo` ignores `ORDER BY`.",
      },
      {
        id: "python-arrays-sql-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "databases-sql",
        question:
          "Look at the `Clubs` table:\n| ClubID | Dept | Budget | Active |\n|---|---|---|---|\n| C1 | Art | 150 | TRUE |\n| C2 | Music | 250 | TRUE |\n| C3 | Art | 300 | FALSE |\n| C4 | Music | 120 | TRUE |\n| C5 | Sport | 100 | TRUE |\n\nWhat integer does `SELECT SUM(Budget) FROM Clubs WHERE (Dept = 'Art' OR Dept = 'Music') AND Budget <= 200;` return?",
        options: ["570", "270", "370", "820"],
        answerIndex: 1,
        hints: [
          "Brackets force `(Dept = 'Art' OR Dept = 'Music')` to be checked first, and THEN `Budget <= 200` applies to **both** departments!",
          "Check each row: `C1` (`Art, 150`), `C2` (`Music, 250`), `C3` (`Art, 300`), `C4` (`Music, 120`), `C5` (`Sport, 100`).",
        ],
        explanation:
          "Only `C1` (`Art`, `150 <= 200`) and `C4` (`Music`, `120 <= 200`) satisfy both the bracketed `OR` and `Budget <= 200`, giving `SUM(Budget) = 150 + 120 = 270`. Getting `570` (`150 + 300 + 120`) ignores the brackets and lets `C3` (`Art`, `300`) slip through.",
      },
    ],
  },
  {
    id: "python-arrays-sql-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "python-arrays-sql-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "variables-types-operators",
        question:
          "According to CIE 0478 data type definitions, which statement about `CHAR` and `STRING` is **true**?",
        options: [
          "A `STRING` can store zero, one, or many characters (such as `\"\"`), whereas a `CHAR` stores exactly one single character.",
          "A `CHAR` stores whole numbers from `0` to `9`, whereas a `STRING` can only store alphabetical letters.",
          "A `STRING` can never store numeric digits like `\"0042\"`, whereas a `CHAR` can store up to four digits.",
          "In Python, `CHAR` is declared using a separate built-in `char` type rather than a length-1 `str`.",
        ],
        answerIndex: 0,
        hints: ["Check the table of CIE's five core data types: how many characters can `CHAR` hold compared with `STRING`?"],
        explanation:
          "In CIE 0478, `STRING` holds zero or more characters (including the empty string `\"\"` and digit codes like `\"0042\"`), while `CHAR` holds a single character such as `'A'` or `'#'`. Python has no separate `char` type — it represents single characters as length-1 `str` values.",
      },
      {
        id: "python-arrays-sql-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "variables-types-operators",
        question:
          "Which CIE 0478 Boolean expression evaluates to `TRUE` **if and only if** positive integer `N` is an **odd** multiple of `5` (such as `5`, `15`, or `25`)?",
        options: [
          "N MOD 5 = 0 AND N MOD 2 = 0",
          "N DIV 5 = 0 AND N MOD 2 = 1",
          "N MOD 5 = 0 AND N MOD 2 = 1",
          "N MOD 5 = 1 AND N MOD 2 = 0",
        ],
        answerIndex: 2,
        hints: [
          "A multiple of `5` leaves remainder `0` when divided by `5` (`N MOD 5 = 0`).",
          "An **odd** integer leaves remainder `1` when divided by `2` (`N MOD 2 = 1`).",
        ],
        explanation:
          "`N MOD 5 = 0` checks divisibility by `5` and `N MOD 2 = 1` checks oddness, so `N MOD 5 = 0 AND N MOD 2 = 1` matches `5, 15, 25, ...`. Using `N MOD 2 = 0` selects **even** multiples of `5` (`10, 20, ...`), while `N DIV 5 = 0` tests `N < 5` instead of multiples of `5`.",
      },
      {
        id: "python-arrays-sql-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "variables-types-operators",
        question:
          "A vending machine tracks `TotalCents ← 408`. What are the values of `Dollars ← TotalCents DIV 100` and `Cents ← TotalCents MOD 100`?",
        options: [
          "Dollars = 4 and Cents = 80",
          "Dollars = 4 and Cents = 8",
          "Dollars = 40 and Cents = 8",
          "Dollars = 8 and Cents = 4",
        ],
        answerIndex: 1,
        hints: [
          "How many whole hundreds fit into `408` (`408 DIV 100`)?",
          "Subtract `4 × 100 = 400` from `408` to find the remainder (`408 MOD 100`).",
        ],
        explanation:
          "`408 = (4 × 100) + 8`, so `Dollars = 408 DIV 100 = 4` and `Cents = 408 MOD 100 = 8`. Writing `Cents = 80` misreads `.08` as `.80`, and `Dollars = 40` mistakenly divides by `10` instead of `100`.",
      },
      {
        id: "python-arrays-sql-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "variables-types-operators",
        question:
          "What exact output is printed by this Python 3 snippet?\n`x = 53`\n`y = x // 10 + x % 10`\n`print(y / 2)`",
        options: ["4", "5.3", "4.5", "4.0"],
        answerIndex: 3,
        hints: [
          "Evaluate `53 // 10` (`5`) and `53 % 10` (`3`), then add them to get `y = 8`.",
          "Look closely at `y / 2` in Python 3: single slash `/` ALWAYS produces a `float`!",
        ],
        explanation:
          "`53 // 10 = 5` and `53 % 10 = 3`, so `y = 8`. Because single-slash `/` always performs floating-point division in Python 3, `8 / 2` prints `4.0` (a `float`), NOT integer `4` (which would require `y // 2`).",
      },
      {
        id: "python-arrays-sql-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "selection-iteration",
        question:
          "A teacher needs a program to input test marks for **exactly 28** students and calculate the class total. Which CIE 0478 construct is specifically designed for this fixed count?",
        options: [
          "WHILE Mark <= 28 DO ... ENDWHILE (pre-condition loop)",
          "FOR Student ← 1 TO 28 ... NEXT Student (count-controlled loop)",
          "REPEAT ... UNTIL Student = 28 (post-condition loop)",
          "CASE OF Student ... OTHERWISE ... ENDCASE (selection)",
        ],
        answerIndex: 1,
        hints: ["When the exact number of repetitions (`28`) is known before the loop starts, pick the count-controlled loop."],
        explanation:
          "`FOR Student ← 1 TO 28 ... NEXT Student` is count-controlled and automatically handles initialising, testing, and incrementing the counter for a known fixed count of `28` iterations. Using `WHILE Mark <= 28` tests the student's mark value rather than counting `28` students.",
      },
      {
        id: "python-arrays-sql-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "Trace this CIE pseudocode:\n`Hits ← 0`\n`FOR K ← 1 TO 12`\n`  IF K MOD 3 = 0 OR K MOD 4 = 0 THEN`\n`    Hits ← Hits + 1`\n`  ENDIF`\n`NEXT K`\n`OUTPUT Hits`\nWhat single integer is output?",
        options: ["6", "7", "1", "5"],
        answerIndex: 0,
        hints: [
          "List every integer `K` in `1..12` divisible by `3` (`3, 6, 9, 12`) or by `4` (`4, 8, 12`).",
          "Watch `K = 12`: even though both sides of `OR` are `TRUE`, `Hits ← Hits + 1` runs only **once** on `K = 12`!",
        ],
        explanation:
          "The distinct values of `K` in `1..12` satisfying `K MOD 3 = 0 OR K MOD 4 = 0` are `3, 4, 6, 8, 9, 12` — `6` values total, so `Hits = 6`. Answering `7` double-counts `12` (`4 + 3 = 7`), while `1` misreads `OR` as `AND` (only `12`).",
      },
      {
        id: "python-arrays-sql-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "selection-iteration",
        question:
          "Python has no built-in `REPEAT ... UNTIL` keyword. Which Python pattern accurately simulates `REPEAT INPUT x UNTIL x >= 1 AND x <= 10`?",
        options: [
          "while x >= 1 and x <= 10: x = int(input())",
          "for x in range(1, 10): x = int(input())",
          "while True: x = int(input()); if x < 1 or x > 10: break",
          "while True: x = int(input()); if x >= 1 and x <= 10: break",
        ],
        answerIndex: 3,
        hints: [
          "The loop must read `x` at least once, then exit (`break`) as soon as `x` is **valid** (`1` to `10` inclusive).",
          "Check the polarity of the `if ...: break` test: breaking on `x < 1 or x > 10` would exit on *invalid* input!",
        ],
        explanation:
          "`while True:` guarantees the input executes at least once, and `if x >= 1 and x <= 10: break` exits as soon as the `UNTIL` condition becomes `True`. Breaking on `x < 1 or x > 10` flips the stopping rule backwards, and `while x >= 1 and x <= 10:` loops while *valid* instead of *invalid*.",
      },
      {
        id: "python-arrays-sql-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "selection-iteration",
        question:
          "Trace this CIE pseudocode:\n`Low ← 2`\n`High ← 15`\n`Steps ← 0`\n`WHILE Low < High DO`\n`  Low ← Low + 3`\n`  High ← High - 2`\n`  Steps ← Steps + 1`\n`ENDWHILE`\n`OUTPUT Low + Steps`\nWhat integer is output?",
        options: ["10", "12", "14", "18"],
        answerIndex: 2,
        hints: [
          "Track `(Low, High, Steps)` after each pass: Pass 1 → `(5, 13, 1)`, Pass 2 → `(8, 11, 2)`.",
          "Since `8 < 11` is still `TRUE`, run Pass 3 → `(11, 9, 3)`, check `11 < 9`, then add `Low + Steps`!",
        ],
        explanation:
          "Pass 1: `Low = 5, High = 13, Steps = 1`. Pass 2: `Low = 8, High = 11, Steps = 2`. Pass 3: `Low = 11, High = 9, Steps = 3`. Now `11 < 9` is `FALSE`, exiting and outputting `Low + Steps = 11 + 3 = 14`. Answering `10` stops early after Pass 2 (`8 + 2`), and `12` outputs `High + Steps` (`9 + 3`).",
      },
      {
        id: "python-arrays-sql-m6-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "strings-subroutines-scope",
        question:
          "In CIE 0478 pseudocode, `Phrase ← \"Hi  CS\"` (with **two** spaces between `Hi` and `CS`). What integer is returned by `LENGTH(Phrase)`?",
        options: ["6", "4", "5", "7"],
        answerIndex: 0,
        hints: ["Every space character counts as `1` towards `LENGTH(Phrase)` — count every letter and every space!"],
        explanation:
          "`\"Hi  CS\"` contains `'H'`, `'i'`, space, space, `'C'`, `'S'` = `6` characters in total. Answering `4` ignores both spaces, and answering `5` counts the two spaces as only one space.",
      },
      {
        id: "python-arrays-sql-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "Trace this CIE pseudocode:\n`Word ← \"SERVER\"`\n`Matches ← 0`\n`FOR P ← 1 TO LENGTH(Word)`\n`  IF SUBSTRING(Word, P, 1) = \"R\" THEN`\n`    Matches ← Matches + 1`\n`  ENDIF`\n`NEXT P`\n`OUTPUT Matches`\nWhat integer is output?",
        options: ["0", "1", "6", "2"],
        answerIndex: 3,
        hints: [
          "`SUBSTRING(Word, P, 1)` inspects the single character at 1-based position `P` as `P` runs from `1` to `6`.",
          "Count how many times `'R'` appears in `\"SERVER\"`.",
        ],
        explanation:
          "Checking each 1-indexed position of `\"SERVER\"` (`1:S, 2:E, 3:R, 4:V, 5:E, 6:R`) finds `'R'` at positions `3` and `6`, incrementing `Matches` twice to output `2`. Answering `1` misses the final character at position `6` (as if `FOR` stopped before `LENGTH(Word)`).",
      },
      {
        id: "python-arrays-sql-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "strings-subroutines-scope",
        question:
          "In CIE 0478 pseudocode, `RANDOM()` returns a real value from `0` to `1` inclusive. What are the **smallest** and **largest** integers that `ROUND(RANDOM() * 9, 0) + 1` can produce?",
        options: ["0 and 9", "0 and 10", "1 and 10", "1 and 9"],
        answerIndex: 2,
        hints: [
          "Test the minimum extreme `RANDOM() = 0` → `ROUND(0 × 9, 0) + 1`.",
          "Test the maximum extreme `RANDOM() = 1` → `ROUND(1 × 9, 0) + 1`!",
        ],
        explanation:
          "When `RANDOM() = 0`, `ROUND(0, 0) + 1 = 1`. When `RANDOM() = 1`, `ROUND(9, 0) + 1 = 10`. Thus the expression yields whole integers from `1` to `10` inclusive. Answering `1 and 9` forgets that adding `+ 1` shifts the upper bound `9` up to `10`.",
      },
      {
        id: "python-arrays-sql-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "strings-subroutines-scope",
        question:
          "What exact string is printed by this Python code?\n`def make_tag(city, year):`\n`    return city[1:4].upper() + str(year % 100)`\n`print(make_tag(\"London\", 2026))`",
        options: ["\"LON26\"", "\"OND26\"", "\"ONDO26\"", "\"OND20\""],
        answerIndex: 1,
        hints: [
          "Python strings are 0-indexed (`0:L, 1:o, 2:n, 3:d, 4:o, 5:n`) and `city[1:4]` stops BEFORE index `4`!",
          "Evaluate `2026 % 100` (remainder, not quotient `//`).",
        ],
        explanation:
          "`\"London\"[1:4]` extracts indices `1, 2, 3` (`\"ond\"`), `.upper()` turns it into `\"OND\"`, and `2026 % 100 = 26`, giving `\"OND26\"`. Answering `\"LON26\"` applies 1-based CIE indexing to Python, `\"ONDO26\"` includes index `4`, and `\"OND20\"` uses `// 100` instead of `% 100`.",
      },
      {
        id: "python-arrays-sql-m6-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "arrays-files",
        question:
          "A developer wants to make a Python program easier for teammates to read, debug, and maintain. Which combination lists **four** recognised CIE maintainability practices?",
        options: [
          "Global variables, single-letter names, long monolithic scripts, and magic numbers",
          "Binary file storage, recursion, hardware interrupts, and nested CASE statements",
          "Removing blank lines, omitting comments, using SELECT *, and hard-coding array bounds",
          "Meaningful identifiers, explanatory comments, consistent indentation, and modular subroutines",
        ],
        answerIndex: 3,
        hints: ["Recall the four CIE maintainability pillars: naming, annotations, layout, and modular structure."],
        explanation:
          "Meaningful identifiers, explanatory comments (`#` / `//`), consistent indentation/whitespace, and modular subroutines (plus named `CONSTANT`s) are the four core CIE maintainability practices. Single-letter global variables and magic numbers actively hinder maintenance.",
      },
      {
        id: "python-arrays-sql-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "Two parallel 1-indexed CIE arrays store:\n`Names = [\"Ali\", \"Bea\", \"Cam\", \"Dee\"]`\n`Points = [14, 29, 18, 25]`\nWhat is output by:\n`FOR i ← 1 TO 4`\n`  IF Points[i] >= 20 THEN`\n`    OUTPUT Names[i]`\n`  ENDIF`\n`NEXT i`",
        options: [
          "\"Ali\" then \"Cam\"",
          "\"Bea\" then \"Dee\"",
          "\"29\" then \"25\"",
          "\"Cam\" then \"Dee\"",
        ],
        answerIndex: 1,
        hints: [
          "Check which indices `i` have `Points[i] >= 20`: `i = 2` (`29`) and `i = 4` (`25`).",
          "Notice the statement outputs `Names[i]`, NOT `Points[i]`!",
        ],
        explanation:
          "`Points[2] = 29 >= 20` outputs `Names[2]` (`\"Bea\"`) and `Points[4] = 25 >= 20` outputs `Names[4]` (`\"Dee\"`). Answering `\"29\" then \"25\"` confuses which parallel array is output, and `\"Ali\" then \"Cam\"` reverses the comparison to `< 20`.",
      },
      {
        id: "python-arrays-sql-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arrays-files",
        question:
          "In Python, why is `.strip()` commonly chained onto `line = f.readline().strip()` when reading lines from a text file?",
        options: [
          "To remove the trailing newline character (`\"\\n\"`) and surrounding whitespace from the line.",
          "To close the file automatically as soon as the single line has been read.",
          "To convert the text string into a list of individual `INTEGER` digits.",
          "To skip the first character of every line so Python becomes 1-indexed.",
        ],
        answerIndex: 0,
        hints: [
          "When `f.readline()` reads a line from a text file, what hidden character sits at the very end of the returned string?",
          "Think about why `\"Maya\\n\" == \"Maya\"` would evaluate to `False` without `.strip()`!",
        ],
        explanation:
          "`f.readline()` retains the trailing newline `\"\\n\"` at the end of each line; calling `.strip()` removes `\"\\n\"` and any leading/trailing whitespace so string comparisons and outputs behave cleanly. Closing the file requires `f.close()` or a `with` block, not `.strip()`.",
      },
      {
        id: "python-arrays-sql-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "arrays-files",
        question:
          "A student writes the CIE pseudocode below to save 5 names from `Names[1:5]` into `\"team.txt\"`:\n`FOR i ← 1 TO 5`\n`  OPENFILE \"team.txt\" FOR WRITE`\n`  WRITEFILE \"team.txt\", Names[i]`\n`  CLOSEFILE \"team.txt\"`\n`NEXT i`\nWhat is inside `\"team.txt\"` after the loop finishes?",
        options: [
          "All 5 names from `Names[1]` to `Names[5]`, stored on separate lines.",
          "Only `Names[1]`, because `FOR WRITE` blocks overwriting an existing file.",
          "Only `Names[5]`, because opening `FOR WRITE` inside the loop overwrites previous names each pass.",
          "An empty file, because `CLOSEFILE` wipes the file before the next iteration begins.",
        ],
        answerIndex: 2,
        hints: [
          "Remember what `OPENFILE ... FOR WRITE` does to an existing file every single time it runs!",
          "Because `OPENFILE` sits **inside** the `FOR` loop, each pass erases what the previous pass wrote.",
        ],
        explanation:
          "Placing `OPENFILE \"team.txt\" FOR WRITE` inside the loop overwrites the file on every iteration, erasing `Names[1..4]` so only the final element `Names[5]` survives! `OPENFILE` must appear **before** the loop and `CLOSEFILE` **after** `NEXT i`.",
      },
      {
        id: "python-arrays-sql-m6-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "databases-sql",
        question:
          "An exam question states: *'Write an SQL query to display only the `Model` and `BatteryHrs` of tablets costing under `300`.'* Why will `SELECT * FROM Tablets WHERE Price < 300;` lose a mark?",
        options: [
          "`SELECT *` is invalid syntax in CIE 0478 SQL and causes a runtime error.",
          "`SELECT *` returns every field in the table instead of only `Model` and `BatteryHrs`.",
          "`SELECT *` sorts records in descending order when ascending order was required.",
          "`SELECT *` returns only the count of rows instead of the matching records.",
        ],
        answerIndex: 1,
        hints: ["What does the wildcard `*` stand for in `SELECT *`?"],
        explanation:
          "`SELECT *` is valid SQL syntax, but it selects **all** columns in `Tablets`. When an exam question specifies exact columns ('only the `Model` and `BatteryHrs`'), you must write `SELECT Model, BatteryHrs` in that exact order.",
      },
      {
        id: "python-arrays-sql-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "A `LibraryBooks` table has fields `BookID` (`TEXT`), `Genre` (`TEXT`), and `Copies` (`INTEGER`). Which SQL query finds how many **book titles (records)** belong to either `'History'` or `'Biography'`?",
        options: [
          "SELECT SUM(Copies) FROM LibraryBooks WHERE Genre = 'History' OR Genre = 'Biography';",
          "SELECT COUNT(BookID) FROM LibraryBooks WHERE Genre = 'History' OR 'Biography';",
          "SELECT COUNT(BookID) FROM LibraryBooks WHERE Genre = 'History' AND Genre = 'Biography';",
          "SELECT COUNT(BookID) FROM LibraryBooks WHERE Genre = 'History' OR Genre = 'Biography';",
        ],
        answerIndex: 3,
        hints: [
          "'How many book titles (records)' requires `COUNT`, not `SUM(Copies)`.",
          "A single record cannot have both genres simultaneously (`OR`, not `AND`), and you MUST repeat `Genre =` after `OR`!",
        ],
        explanation:
          "`SELECT COUNT(BookID) FROM LibraryBooks WHERE Genre = 'History' OR Genre = 'Biography';` counts matching records and repeats `Genre =` on both sides of `OR`. Using `AND` always returns `0` because one `Genre` cell cannot hold two values at once, and `OR 'Biography'` omits the field name.",
      },
      {
        id: "python-arrays-sql-m6-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "databases-sql",
        question:
          "Which statement accurately describes a **Field** in a CIE 0478 single-table database?",
        options: [
          "A vertical column storing one specific attribute of the same data type across every record.",
          "A horizontal row storing all attributes belonging to one individual entity.",
          "An SQL aggregate command that totals numeric values matching a `WHERE` filter.",
          "A text file saved on secondary storage after closing a Python program.",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish vertical columns (single attribute, single data type) from horizontal rows (all details about one entity).",
          "Check whether every value inside one field shares the same data type.",
        ],
        explanation:
          "A **field** is a vertical column storing one specific attribute (such as `Price` or `Surname`) of identical data type in every record. A horizontal row containing all attributes of one entity is a **record**, not a field.",
      },
      {
        id: "python-arrays-sql-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "databases-sql",
        question:
          "Look at the `BusRoutes` table:\n| RouteNo | Depot | Buses | NightService |\n|---|---|---|---|\n| R1 | North | 6 | TRUE |\n| R2 | South | 8 | FALSE |\n| R3 | North | 5 | FALSE |\n| R4 | East | 4 | TRUE |\n| R5 | South | 7 | TRUE |\n\nWhat single integer is returned by:\n`SELECT SUM(Buses) FROM BusRoutes WHERE Depot <> 'North' AND NightService = TRUE;`",
        options: ["17", "2", "11", "19"],
        answerIndex: 2,
        hints: [
          "Exclude every row where `Depot = 'North'` (`R1`, `R3`) AND every row where `NightService = FALSE` (`R2`, `R3`).",
          "Sum the `Buses` column of the surviving rows (`R4` and `R5`).",
        ],
        explanation:
          "Only `R4` (`East <> 'North'`, `TRUE`, `Buses = 4`) and `R5` (`South <> 'North'`, `TRUE`, `Buses = 7`) satisfy both conditions, so `SUM(Buses) = 4 + 7 = 11`. Answering `17` ignores `Depot <> 'North'` (including `R1`), `19` ignores `NightService = TRUE` (including `R2`), and `2` computes `COUNT` instead of `SUM`.",
      },
    ],
  },
];

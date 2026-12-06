# Storyboard — Stack Overflowed, Episode 8: The Double-Equals Finale
**Topic:** `python-arrays-sql` — Python Programming, Arrays, Files & SQL (CIE IGCSE 0478 Paper 2, Chapters 8 & 9)
**Set & Cast:** Room C3 (Singapore, CIE 0478 CS Lab) · Priya (`priya`), Mr Teo (`mr_teo`), Bit (`bit`), Gate (`gate`), Trace (`trace`), Narrator (`narr`).
**Kit:** `["sitcom", "cs11"]` · 8 scenes (`00_cold` .. `07_quiz`) · Target runtime: ~11.5 min.

---

## 00 `cold`: The Double-Equals Finale (`card: False`)
Layout: Room C3 wide opening → Priya's crashing end-of-term Club App console (showing 3 Paper 2 bugs at once) → Mr Teo's deadpan diagnosis → confessionals for Priya, Bit, Gate, Trace → Season Finale `cs11Title` card with all 5 cast puppets.
- `open`: Room C3 wide push-in; location pill `Room C3 · Singapore · CIE 0478 Paper 2 Season Finale`.
- `priya1`: Priya in Room C3 beside an animated **Club App Crash Terminal** flashing three red bugs: `if paid = True:` (SyntaxError!), `open("scores.txt", "w")` (0 bytes wiped!), and `WHERE Club = 'Coding' OR 'Robotics'`!
- `teo1`: Mr Teo enters deadpan, stamps **PAPER 2 CRASH!**, then pops `cs11Card` dissecting all three bugs (single `=` vs `==`, `WRITE` overwrite wipe, unrepeated SQL field).
- `priya2`: Priya confessional (sweat drops): vows to break her single-equals curse in the finale; roadmap card lists Types/DIV/MOD, Loops, Strings/Scope, Arrays, Files, and SQL.
- `bit1`: Bit confessional: showcases 1D/2D array grid slots and `DIV`/`MOD` integer math.
- `gate1`: Gate confessional: guards `IF`/`CASE`, `WHILE`/`REPEAT..UNTIL` conditions, and SQL `WHERE` filters.
- `trace1`: Trace confessional: catches off-by-one `range()` and 1-indexed `SUBSTRING` bugs before Cambridge does.
- `title`: Full `cs11Title` Season Finale splash: **STACK OVERFLOWED — Episode 8: The Double-Equals Finale** with full cast lined up along the bottom.

## 01 `types`: Data types, DIV, MOD & loops
Layout: Room C3 + dark stage (`cs11StageBg`). **Showpiece 1:** Animated Data-Type & `DIV`/`MOD` Quotient-Remainder Splitter (`195 DIV 60 = 3`, `195 MOD 60 = 15`, `(389 DIV 10) MOD 10 = 8`). **Showpiece 2:** Animated `WHILE` vs `REPEAT..UNTIL` Dual Execution Flowcard (`Count = 10` → `10` vs `11`, plus live `X`/`Total` trace reaching `14`).
- `vars`: Mr Teo in Room C3 with `cs11Compare` contrasting **Variable** (`DECLARE Score : INTEGER`, changeable) vs **Constant** (`CONSTANT Pi ← 3.14159`, fixed once set).
- `dtypes`: Bit on stage with animated 5-row CIE Data-Type table (`INTEGER`, `REAL`, `CHAR`, `STRING`, `BOOLEAN`) + Python equivalents (`int`, `float`, `str`, `bool`), highlighting **casting** (`int("42")`) and a red callout keeping phone `"07700900123"` / `"0042"` as `STRING`!
- `ops`: Priya confessional conquering her operator translation card: CIE `←`, `=`, `<>` ↔ Python `=`, `==`, `!=`.
- `divmod`: Bit on stage driving the **DIV vs MOD Splitter**: `195 = (3 × 60) + 15` (`195 DIV 60 = 3` mins, `195 MOD 60 = 15` secs), plus `17 / 5 = 3.4` (`REAL`) vs `17 DIV 5 = 3` (`//`) and `17 MOD 5 = 2` (`%`).
- `digits`: Trace on stage stepping through `(389 DIV 10) MOD 10` (`389 DIV 10 = 38` → `38 MOD 10 = 8`, tens digit), even test `N MOD 2 = 0`, and `4 DIV 10 = 0`, `4 MOD 10 = 4`.
- `select`: Gate in Room C3 with `cs11Compare` (`IF..THEN..ELSE..ENDIF` for ranges/compound Booleans vs `CASE OF..OTHERWISE..ENDCASE` for discrete values of one variable).
- `forloop`: Trace on stage showing animated 5-slot inclusive bar (`FOR i ← 1 TO 5` → `1,2,3,4,5` = 5 runs) vs 4-slot exclusive Python bar (`range(1, 5)` → `1,2,3,4`, sum `10`; fix with `range(1, 6)`).
- `loops`: Gate & Mr Teo on stage with animated **WHILE vs REPEAT..UNTIL Flow Panel**: `Count = 10` skips `WHILE Count < 5` (0 runs, stays `10`) vs runs `REPEAT..UNTIL Count >= 5` once (`11`, exits on `TRUE`!), De Morgan's flip (`OR`↔`AND`), and live trace `X: 2→4→8→16`, `Total: 0→2→6→14`.

## 02 `strings`: Strings, subroutines & scope
Layout: Dark stage + confessionals. **Showpiece 1:** Dual-Ruler String Slicer on `"COMPUTER"` (CIE 1..8 top ruler vs Python 0..7 bottom ruler, glowing green highlight window on `"PUT"`, switching briefly to `"ALGORITHM"` `"GORI"` vs `"O"`). **Showpiece 2:** **Procedure-vs-Function Return-Value Pipeline & Local/Global Scope Bubble** (animated glowing `40` packet returning from `CalcArea(5, 8)` into `Area`, while `CALL PrintBanner("Welcome")` executes with no return pipe, and a glowing protective Local Scope Bubble shields local variables from outer Global Scope).
- `strfns`: Mr Teo on stage with compact CIE vs Python string table: `LENGTH(S)` / `len(s)`, `UCASE(S)` / `s.upper()`, `LCASE(S)` / `s.lower()`, and `"PYTHON"` length `6`.
- `slice`: Trace on stage animating the **Dual-Ruler String Slicer** on `"COMPUTER"`: CIE `SUBSTRING(Word, 4, 3)` (1-indexed, length 3 → `"PUT"`) vs Python `word[3:6]` (0-indexed, exclusive stop 6 → `"PUT"`), plus golden formula `s[p - 1 : p - 1 + k]` and **S-P-L** badge.
- `algo`: Priya on stage verifying the `"ALGORITHM"` trap (`SUBSTRING(Word, 3, 4)` = `"GORI"` vs Python `word[3:4]` = `"O"`) and username build `"amara"` + `"Patel"` → `"AM" + "ate"` = `"AMate"`.
- `procfunc`: Mr Teo on stage revealing the **Procedure-vs-Function Return-Value Pipeline**: left lane `PROCEDURE PrintBanner` invoked with `CALL` (no return value); right lane `FUNCTION CalcArea(5, 8) RETURNS INTEGER` firing glowing `RETURN 40` packet straight into `Area ← CalcArea(5, 8)` (red X over `CALL CalcArea`).
- `params`: Gate confessional with `cs11Compare`: **Parameters** (placeholders in header, `Name : STRING`) vs **Arguments** (actual values passed at call, `"Tara"`).
- `scope`: Bit on stage animating the **Local vs Global Scope Bubble**: local variables sealed inside the subroutine bubble (protected from accidental overwrite, modular reuse, memory freed on exit) vs global variables floating in outer main-program memory (risking side effects).
- `stdlib`: Trace in Room C3 with `cs11Card` summarising CIE standard library routines: `DIV`, `MOD`, `ROUND(3.146, 2) = 3.15`, and `RANDOM()` (`0` to `1` inclusive).

## 03 `arrays`: 1D & 2D arrays & nested loops
Layout: Dark stage + Room C3. **Showpiece:** **Animated 2D Array Grid `Marks[1:3, 1:4]`** (`72,65,91,80` / `59,74,88,77` / `84,90,68,95`) with a glowing **Nested-Loop Scanner Cursor** traversing rows and columns, live `RowTotal` counter, pulsing `RowTotal ← 0` reset indicator between outer/inner loops, and `[2, 3]` / `[1][2]` = `88` crosshair!
- `what1d`: Bit on stage showing 1D array strip `Scores[1:30]` (same data type, single identifier, integer index) vs chaotic `Temp1..Temp500`.
- `bounds`: Trace confessional with the **Bound-Count Formula** card: `Upper − Lower + 1` → `ARRAY[0:9]` holds `10` elements (not 9!), and `Board[0:4, 1:6]` holds `5 × 6 = 30` elements!
- `grid2d`: Mr Teo on stage revealing the **2D Array Grid `Marks[1:3, 1:4]`**: highlighting **Row first, Column second** (`Marks[2, 3] = 88` in 1-based CIE ↔ `marks[1][2] == 88` in 0-based Python) and citing `Temps[4, 2]` (Day 4, Reading 2 of 15 readings).
- `nested`: Bit & Trace animating the **Nested-Loop Scanner Cursor** stepping through Row 1 (`72+65+91+80 = 308`), Row 2 (`59+74+88+77 = 298`), Row 3 (`84+90+68+95 = 337`) alongside live pseudocode (`FOR Row ← 1 TO 3`, `RowTotal ← 0`, `FOR Col ← 1 TO 4`).
- `reset`: Priya on stage catching the classic accumulator trap: pulsing red arrow shows why placing `RowTotal ← 0` **outside** the outer loop wrongly totals Row 2 as `606` instead of `298`; moving it right before the inner loop turns every row green!
- `airline`: Gate confessional with real-world card: airline cabin booking grid `SeatTaken[Row, SeatCol]` of `BOOLEAN` flags.

## 04 `files`: File handling & maintainable code
Layout: Dark stage + Room C3. **Showpiece:** **File-Handling Open→Read/Write→Close Lifecycle Pipeline** showing volatile RAM clearing on power-off vs non-volatile secondary storage persisting `savegame.txt`, animated packet flow through `OPENFILE` → `READFILE`/`WRITEFILE` → `CLOSEFILE`, and a flashing red **WRITE OVERWRITES!** warning alarm!
- `whyfile`: Bit on stage splitting **Volatile RAM** (arrays fade to empty when power turns off) vs **Non-Volatile Secondary Storage** (text file `savegame.txt` stays glowing green across runs).
- `quartet`: Mr Teo on stage stepping through the **File Lifecycle Pipeline**: CIE `OPENFILE "scores.txt" FOR READ` / `READFILE "scores.txt", LineText` / `OPENFILE "out.txt" FOR WRITE` / `WRITEFILE "out.txt", LineText` / `CLOSEFILE "out.txt"` paired with Python `open(..., "r"/"w")`, `readline().strip()`, `write(... + "\n")`, and `with open(...) as f:`.
- `wipe`: Priya confessional + flashing **WRITE WIPE ALERT!** panel: explains why `FOR WRITE` (`"w"`) **overwrites** an entire file from scratch (wiping old scores!), unlike appending to the end (`"a"`), plus the CIE double-quotes rule (`"data.txt"`).
- `close`: Gate on stage highlighting `CLOSEFILE` glowing green lock: flushes buffered writes to disk, prevents data corruption, and unlocks the file for other programs.
- `maint1`: Mr Teo in Room C3 introducing the 4-mark Maintainable Code checklist (`cs11Steps` stepping 1..4): 1) Meaningful identifiers (`StudentAverage` vs `x`), 2) Comments (`//` and `#`).
- `maint2`: Priya in Room C3 completing steps 3 & 4: 3) Consistent indentation & whitespace, 4) Modular subroutines (`PROCEDURE`/`FUNCTION`) and named `CONSTANT`s.

## 05 `sql`: Single-table databases & SQL
Layout: Dark stage + Room C3. **Showpiece:** **Live SQL Query Filter Engine** displaying the `ClubMembers` table (`M01 Tara Coding 20 TRUE`, `M02 Zain Robotics 35 TRUE`, `M03 Chloe Coding 20 FALSE`) next to a live 4-clause SQL console (`SELECT` → `FROM` → `WHERE` → `ORDER BY`) that dynamically highlights/dims matching rows, reorders `Zain 35` above `Tara 20`, and switches to `COUNT = 2` vs `SUM = 40`!
- `anatomy`: Mr Teo on stage revealing the `ClubMembers` table with callout brackets: **Field = column** (one attribute, same type), **Record = row** (one complete entity), **Primary Key = `MemberID`** (unique, never null).
- `pkfail`: Priya confessional with `cs11Card`: why `StudentName` fails as Primary Key (two `'Liam Tan'`s!) and the 6 CIE database types (`TEXT/ALPHANUMERIC`, `CHAR`, `BOOLEAN`, `INTEGER`, `REAL`, `DATE/TIME`).
- `order`: Gate on stage lighting up the 4-clause SQL stack in strict order with the mnemonic **Some Frogs Wear Overcoats**: `SELECT` → `FROM` → `WHERE` → `ORDER BY` (`ASC` default, `DESC` reverse).
- `filter`: Trace & Mr Teo running Query 1 live on the **SQL Query Filter Engine**: `SELECT Name, Fee FROM ClubMembers WHERE Paid = TRUE AND Fee >= 20 ORDER BY Fee DESC;` — `M03 Chloe` fades out (`FALSE`), leaving `Zain 35` above `Tara 20`!
- `agg`: Bit running Query 2 live on the engine — defining **aggregate functions**: `SELECT COUNT(MemberID)` counts matching **rows** (`2`), while `SELECT SUM(Fee)` adds numeric **values** (`20 + 20 = 40`), plus `Books` example `SELECT SUM(Copies) FROM Books WHERE Genre = 'Science';`.
- `traps`: Gate confessional with the 3 Non-Negotiable SQL Rules card: `'Text'` in single quotes (no quotes on numbers/booleans), repeat field name (`WHERE YearGroup = 10 OR YearGroup = 11`), and list ONLY requested fields (no lazy `SELECT *`, plus `"at least 50"` = `>= 50` vs `"more than 50"` = `> 50`).
- `declar`: Priya in Room C3 wrapping up: SQL is declarative (say *what* you want, engine scans & sorts), powering e-commerce filters (`Price < 30 AND InStock = TRUE ORDER BY Price DESC`).

## 06 `recap`: Save yourself some marks (`short: "★"`)
Layout: Room C3 banner → 3 stacked memory hook cards (`DIV/MOD`, `S-P-L`, `Some Frogs Wear Overcoats`) → 6 rapid confessional CIE 0478 Paper 2 trap cards (`t1`..`t6`) cycling across all 5 characters.

## 07 `quiz`: Quick-fire quiz (`short: "?"`)
Layout: `cs11QuizScene` with 5 rapid Paper 2 questions (`pause: 4.0` each):
- `q1`/`a1`: `91 DIV 12 = 7` boxes, `91 MOD 12 = 7` leftover cupcakes.
- `q2`/`a2`: `SUBSTRING("SINGAPORE", 4, 3)` = `"GAP"` ↔ Python `code[3:6]`.
- `q3`/`a3`: `FUNCTION` returns a value (expression/assignment, never `CALL`); `PROCEDURE` returns nothing (`CALL`).
- `q4`/`a4`: `ARRAY[0:4, 1:6]` holds `30` elements (`5 × 6`); files persist on non-volatile storage & `CLOSEFILE` flushes/unlocks.
- `q5`/`a5`: On `ClubMembers` (`Club = 'Coding'`), `COUNT` = `2` rows, `SUM(Fee)` = `40`.
- `outro`: Practice tab call-to-action (hidden cleanly before stinger!).
- `sting1`/`sting2`: Season Finale callback prop — golden **DOUBLE-EQUALS BADGE (`cursed == False → TRUE`)** popping on screen as Priya breaks her Room C3 curse!

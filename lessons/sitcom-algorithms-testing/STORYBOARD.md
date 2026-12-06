# Storyboard — Episode 7: The Off-by-One Audit (`algorithms-testing`)

**Show:** *STACK OVERFLOWED* (Year 11 IGCSE Computer Science · CIE 0478 Paper 2, Section 7)
**Setting:** Room C3, Singapore · **Cast:** Priya (`priya`), Mr Teo (`mr_teo`), Bit (`bit`), Gate (`gate`), Trace (`trace` — starring hero!), Narrator (`narr`).
**Kit:** `["sitcom", "cs11"]` + episode helper `lessons/sitcom-algorithms-testing/lib.js` (`atFlowShape`, `atArrayBar`, `atCodePanel`, `atBadge`).

---

## 00 `cold`: The Off-by-One Audit *(no chapter card)*
- **Set & Layout:** `cs11Room` establishing zoom → mock board (`PRIYA'S PAPER 2 MOCK · 3 FAILURES`) → cast confessionals (`trace`, `gate`, `bit`, `priya`) → `cs11Title` card with all 5 cast puppets in footer line-up.
- **Beats:**
  - `open`: Room C3 establishing slow push-in; gold location pill (`Room C3 · Singapore · CIE 0478 Paper 2 · Section 7`).
  - `priya1`: Priya frustrated on left; 3-panel Disaster Board highlights each slip in sequence: (1) Arctic `MaxTemp ← 0` → `0 °C`, (2) `Mark < 0 AND Mark > 100` letting `-5` and `120` pass, (3) "Validation = correct?!" crossed out.
  - `teo1`: Mr Teo deadpan, Priya shocked; `OFF-BY-ONE AUDIT!` stamp slams with camera shake, then Mr Teo's 3-fix verdict card pops.
  - `trace1`: Trace confessional spotlight (star of Ep 7!) + animated mini trace-table emblem showing `Count`, `Num`, `Best`, `OUTPUT`.
  - `gate1`: Gate confessional + animated Decision Diamond + `AND` vs `OR` range shield.
  - `bit1`: Bit confessional + animated 1-based array slots `[1]..[4]` and `Temp` swap cup.
  - `priya2`: Priya confessional + Episode 7 Roadmap card (PDLC & Flowcharts · Search & Bubble Sort · Validation vs Verification · Test Data · Trace Tables).
  - `title`: Full `STACK OVERFLOWED` title card (`Episode 7: The Off-by-One Audit`) with all 5 cast lined up along the bottom.

## 01 `pdlc`: PDLC, flowcharts & loop gates
- **Set & Layout:** `cs11StageBg` & confessionals.
- **Showpiece:** (A) **CIE 0478 Flowchart Symbol Kit** (5 crisp animated geometric shapes with glowing flowlines and Yes/No diamond labels) AND (B) **`WHILE` vs `REPEAT…UNTIL` Loop Gate Comparison** showing a glowing execution pulse testing at the top (0+ runs) vs testing at the bottom (1+ runs!).
- **Beats:**
  - `ct`: Stylized schematic Singapore MRT abstraction card (curved messy real track morphing into crisp 45°/90° station lines).
  - `absdec`: Split Abstraction vs Decomposition visual with top-down Exam Grading System **Structure Diagram** (`Exam Grading System` → `Input Marks`, `Process Stats` [`Calc Average`, `Find Max/Min`], `Output Report`).
  - `pdlc4`: Iterative 4-stage PDLC vertical/ring pipeline (`1. Analysis → 2. Design → 3. Coding → 4. Testing` + dashed iterative feedback arc back to Analysis) + **A-D-C-T** mnemonic banner.
  - `stages`: Smart Canteen App worked mapping card (`Analysis + Abstraction` → `Design: Structure Diagram/Flowchart/Pseudocode` → `Coding + Testing loop`).
  - `shapes`: **SHOWPIECE A** — Interactive 5-symbol CIE Flowchart Kit illuminating each shape on cue: Terminator oval (`START / STOP`), Parallelogram (`INPUT / OUTPUT`), Rectangle (`Total ← Total + X`), Decision Diamond (`Mark >= 50?`), Double-barred Subroutine (`CheckValid(Mark)`).
  - `diamond`: Close-up on Decision Diamond warning: glowing `Yes` (green) and `No` (red) exit labels + upward loop arrow vs downward selection merge + red `✗` over `INPUT` in a rectangle.
  - `pseudo`: CIE Pseudocode Syntax Cheat Sheet comparing `←`, `=`, `<>` vs Python `!=`, uppercase `AND / OR / NOT`, and 1-based `Arr[1]`.
  - `loops`: Control-Construct Matrix: `CASE OF … OTHERWISE … ENDCASE` (multi-way selection) and `FOR … TO … NEXT` (count-controlled exact repeats).
  - `whilerep`: **SHOWPIECE B** — Side-by-side **`WHILE` (Pre-Condition: 0+ runs)** vs **`REPEAT…UNTIL` (Post-Condition: ≥ 1 run, stops when TRUE)** animated loop-gate diagram with moving token dot!

## 02 `algorithms`: Standard algorithms & Bubble Sort
- **Set & Layout:** `cs11StageBg` & confessionals.
- **Showpiece:** **Animated Bubble Sort Swap Bars** performing Pass 1 on `[42, 17, 35, 9]` with live height bars, floating `Temp` swap slot, comparison brackets, and locked green `42` tail bar — followed by the optimised 2-pass trace of `[15, 8, 22, 30]` showing `Swap` flag and shrinking `Last`!
- **Beats:**
  - `totcnt`: Totalling & Counting code blueprint highlighting `Total ← 0`, `PassCount ← 0` **BEFORE** loop, `Total ← Total + Value` inside, `Average ← Total / Count` **AFTER**.
  - `arctic`: Arctic weather disaster visual (`[−12, −5, −19, −8, −14]` all below `MaxTemp ← 0` dashed zero line → fake `0 °C` output!).
  - `minmax`: Safe Max/Min initialisation card (`Max ← Scores[1]`, `Min ← Scores[1]` loop from `2`, or `−9999` / `9999`).
  - `linear`: Animated 1-based Linear Search scanner stepping across a 5-slot unsorted 1D array (`Index ← 1..5`), stopping instantly as `Found ← TRUE` lights up!
  - `swap3`: **3-Cup `Temp` Swap Triangle** showing why `A ← B; B ← A` clobbers `A`, then animating `Temp ← A`, `A ← B`, `B ← Temp`.
  - `pass1`: **SHOWPIECE** — Live Animated Bubble Sort Bars on `[42, 17, 35, 9]`: Cmp 1 (`42 > 17` swap), Cmp 2 (`42 > 35` swap), Cmp 3 (`42 > 9` swap) → `[17, 35, 9, 42]` with `42` locking green + live `Comparisons: 3 | Swaps: 3` counter.
  - `opt2`: Two CIE Optimisations panel: shrinking bound bar (`Last ← Last − 1`) + Boolean `Swap` flag indicator (`UNTIL Swap = FALSE`).
  - `workedbs`: Live 2-pass bar trace on `[15, 8, 22, 30]`: Pass 1 (`Last = 3`: swap `15, 8` → `[8, 15, 22, 30]`, `Swap = TRUE`), Pass 2 (`Last = 2`: `(8, 15)` ok, `(15, 22)` ok → `Swap = FALSE` EARLY EXIT!).
  - `bstotal`: Summary scoreboard card: **2 passes** (incl. 0-swap verification pass), **5 comparisons** (`3 + 2`), **1 swap**, and worst-case `n(n − 1) / 2`.

## 03 `validation`: Validation vs verification
- **Set & Layout:** `cs11StageBg` & confessionals.
- **Showpiece:** **Validation 6-Check Funnel vs Verification Mirror** — automated software sieve on the left checking reasonableness (`R-L-T-P-F-C`), contrasted with the human/dual-entry accuracy mirror on the right catching `28` vs `82`!
- **Beats:**
  - `nurse`: Hospital Desk visual: Paper Chart `Age: 28` → Typed Input `Age: 82` → Range Check `0..120` flashes green `ACCEPTED?!` with red alert badge.
  - `valdef`: `cs11Compare` / definition card: Validation = **automated software check** that data is **reasonable / sensible**; red crosses over "correct", "accurate", and circular "valid".
  - `sixhook`: Glowing **R-L-T-P-F-C** mnemonic banner (*Real Lions Take Pride Finding Cheetahs*) feeding into the 6-Check Validation Funnel.
  - `val123`: **SHOWPIECE (Left Funnel Top 3)** — Animated checks lighting up sequentially: **Range** (`0..100`, `1..12`), **Length** (`≥ 8 chars`), **Type** (`INTEGER` rejects `2.5` / `"three"`).
  - `val456`: **SHOWPIECE (Left Funnel Bottom 3)** — **Presence** (`Input <> ""`), **Format** (`DD/MM/YYYY`, `AB1234`), **Check Digit** (`ISBN-13` / `Modulo-11` barcode check).
  - `verdef`: **SHOWPIECE (Right Verification Mirror)** — Paper source `28` mirrored against Screen `82` → `MISMATCH CAUGHT!` showing Verification checks **accurate copying**.
  - `ver2`: Two Verification Methods side-by-side (`Double Entry`: password typed twice → computer compares; `Visual / Screen Check`: human compares screen vs paper).
  - `combo`: Banking Password Sign-Up form combining **Presence + Length (12+) + Format** (Validation) + **Confirm Password** (Double Entry Verification).

## 04 `testing`: Normal, abnormal, extreme & boundary
- **Set & Layout:** `cs11StageBg` & confessionals.
- **Showpiece:** **Animated CIE Test-Data Number Line (`1 .. 100` inclusive)** with Red Rejected zones (`< 1`, `> 100`), Green Accepted zone (`1..100`), bouncing pins for Normal (`45, 73`), Abnormal (`−12, 250, "Pass"`), Extreme (`1, 100` ONLY — green accepted badges), and amber Boundary Pair brackets (`0 & 1`, `100 & 101`).
- **Beats:**
  - `setup`: Number line builds cleanly across the stage: `REJECTED (< 1)` | `ACCEPTED (1 .. 100)` | `REJECTED (> 100)`.
  - `normab`: Normal blue pins (`45`, `73` → Accepted) and Abnormal red pins (`−12`, `250`, `"Pass"` → Rejected) drop onto the line.
  - `extreme`: Extreme green pulsing rings lock strictly onto **`1`** and **`100`** with `BOTH ACCEPTED` badge; red `✗` over `0` and `101` being called extreme.
  - `boundary`: Glowing amber Boundary Pair brackets snap around **`(0, 1)`** (`0` reject + `1` accept) and **`(100, 101)`** (`100` accept + `101` reject).
  - `whyoff`: Off-by-one bug microscope (`Mark > 1 AND Mark < 100` vs `>= 1 AND <= 100`) + Avionics `9999 ft` vs `10000 ft` boundary badge.
  - `tickets`: Worked Example scorecard for Group Tickets `2..20` inclusive: Normal `10`, Abnormal `55` / `"ten"`, Extreme `2 & 20`, Upper Boundary `20 (accept) & 21 (reject)`.
  - `hookeb`: Gold takeaway banner: **Extreme = Edge ACCEPTED · Boundary = BOTH sides of the Border**.

## 05 `trace`: Trace tables & debugging logic
- **Set & Layout:** `cs11StageBg` & confessionals (Trace takes centre stage!).
- **Showpiece:** **Live Step-by-Step Highlighting Code + Trace Table** running two full CIE dry-runs (`Best` max-finder on `14, 29, 18` AND `WHILE X >= 4` on `X = 13`), with active pseudocode line highlight bar, crossed-off input chips, and live cell-by-cell fill!
- **Beats:**
  - `rules`: Trace's 5 Golden Rules checklist card (Init first · Record only changes · New row per loop · Exact OUTPUT · Watch final loop increment).
  - `dry1a`: **SHOWPIECE 1 (Part A)** — Side-by-side pseudocode + CIE Trace Table (`Count | Num | Best | OUTPUT`); init `Best = 0`, then `Count = 1, Num = 14 → Best = 14` with `14` crossed off input tray.
  - `dry1b`: **SHOWPIECE 1 (Part B)** — `Count = 2, Num = 29 → Best = 29`; `Count = 3, Num = 18` (`18 > 29` FALSE → `Best` cell stays cleanly blank!); loop ends → `OUTPUT = 29` lights up!
  - `dry2`: **SHOWPIECE 2** — `WHILE X >= 4` live dry-run on `X = 13, Count = 0` stepping `(9, 1) → (5, 2) → (1, 3) → 1 >= 4 FALSE → OUTPUT 3`!
  - `demorgan`: Gate's Range-Logic Repair (`✗ Mark < 0 AND Mark > 100` = impossible empty set; `✓ Inside: >= 0 AND <= 100`; `✓ Reject outside: < 0 OR > 100`).
  - `buggy`: Buggy 8-line Lightest-Weight algorithm displayed with red bug scanners pulsing on Lines 1, 2, 5, and 7.
  - `fix12`: Live inline red→green code patches for Bug 1 (`Min ← 0` → `Min ← 999999`) and Bug 2 (`Weight > Min` → `Weight < Min`).
  - `fix3`: Live patch for Bug 3 (`Count ← 1 … UNTIL Count = 50` = **49 runs!** → `Count ← 0` or `UNTIL Count > 50` = **50 runs!**).
  - `suspects`: Mr Teo's 4-Suspect CIE Debugging Checklist (`cs11Steps`).

## 06 `recap`: Save yourself some marks (`★`)
- **Set & Layout:** `cs11Room` (intro + 3 stacked memory-hook cards) → 6 rapid cast confessionals (`t1`–`t6`) with red-tabbed Trap cards (`✗` misconception / `✓` CIE fix).

## 07 `quiz`: Quick-fire quiz (`?`)
- **Set & Layout:** `cs11QuizScene` with 5 rapid-fire IGCSE questions (`pause: 4.0`, countdown ring), `outro` card hiding cleanly before `sting1`, and bespoke callback stinger panel: **`SCORE: 100` (ACCEPTED EXTREME)** vs **`SCORE: 101` (REJECTED UPPER BOUNDARY!)**.

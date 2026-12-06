# Storyboard — Stack Overflowed Ep 6: The Missing Bubble (`sitcom-logic-gates`)

**Topic:** Boolean Logic & Logic Circuits (CIE IGCSE Computer Science 0478, Paper 2 Section 10)
**Kit:** `["sitcom", "cs11"]` · **Cast:** Priya (`af_bella`), Mr Teo (`bm_george`), Bit (`am_puck`), Gate (`bf_emma`, starring lead), Trace (`af_sky`), Narrator (`af_heart`).
**Runtime target:** ~11.5–12.8 minutes (8 scenes, 65 lines).

---

## 00 `cold`: The Missing Bubble (`card: False`)
**Set & art:** `cs11Room` + animated Mock Paper Inspection Board (triangle missing its inversion bubble, canteen `tea OR coffee → 1 OR 1 = 0?`, illegal 3-input AND gate) + character confessionals + `cs11Title` card.
- `open`: Room C3 establishing zoom with location chip ("Room C3 · Singapore · CIE 0478 Paper 2 · Section 10").
- `priya1`: Priya holds up her 3-error mock sketch (missing bubble on NOT, `1 OR 1 = 0`, 3-wire AND gate); red highlights flash on each slip.
- `teo1`: Mr Teo slams `BUBBLE MISSING!` stamp + 3-point mock correction card.
- `gate1`: **Gate's starring entrance** confessional with glowing 6-gate badge ring (`NOT, AND, OR, NAND, NOR, XOR`).
- `bit1`: Bit confessional showing transistor voltage snap `OFF (0 / FALSE)` ↔ `ON (1 / TRUE)`.
- `trace1`: Trace confessional previewing an 8-row `P, Q → X` working table.
- `priya2`: Priya confessional roadmap card (6 gates, truth tables, precedence, real-world safety controllers).
- `title`: `cs11Title` card ("Episode 6: The Missing Bubble") with full 5-cast lineup along bottom stage.

## 01 `basic`: NOT, AND & OR gates
**Set & art:** `cs11Room` + `cs11StageBg` + **SHOWPIECE: Animated Core Gate Gallery (NOT, AND, OR)** with live switch/wire pulses, series vs parallel lamp diagram, and live 4-row `X = (NOT A) AND B` truth-table builder.
- `def`: Compare/definition card introducing Boolean value (`0`/`1`), logic gate, truth table, and `2ⁿ` row count (`2¹=2, 2²=4, 2³=8`).
- `switch`: Interactive-style **Series vs Parallel Switch Lab** showing switches `A` and `B` powering lamp `X` (series = `AND`, parallel = inclusive `OR`).
- `notg`: **SHOWPIECE** Core Gate Gallery spotlights **NOT** (1 input, triangle + glowing inversion bubble pulsing `0 → 1`, `1 → 0`, plus "No bubble = Buffer!" callout).
- `andg`: Core Gate Gallery spotlights **AND** (flat vertical back **D**-shape "anD", outputs `1` only on `1, 1`, column `0, 0, 0, 1`, multiplication analogy).
- `org`: Core Gate Gallery spotlights **OR** (concave curved back like crescent mOon + pointed tip, outputs `1` on `01, 10, 11`, column `0, 1, 1, 1`).
- `short`: Bit's **Short-Circuit Scan** & Mystery Gate card (`0` into `AND` → `0`; `1` into `OR` → `1`; `(0,1)→1` proves `OR` so `(1,1)→1`).
- `work`: Animated 4-row truth table for `X = (NOT A) AND B`: fills helper column `P = NOT A` (`1,1,0,0`), then `X = P AND B` (`0,1,0,0`).
- `syntax`: Mr Teo's CIE 0478 Notation compare card (`X = A AND B` uppercase keywords ✓ vs `A.B + C'` / `a and b` ✗).

## 02 `derived`: NAND, NOR & XOR gates
**Set & art:** `cs11StageBg` + Staircase Switch Diagram + **SHOWPIECE 1: Derived Gate Gallery (NAND, NOR, XOR)** with pulsing output bubbles & XOR double curved back + **SHOWPIECE 2: Animated 2-Input OR vs XOR Showdown on `(1, 1)`** + Universal NAND Gate Builder.
- `stair`: Two-way staircase light diagram (`A` bottom switch, `B` top switch) cycling `00→OFF`, `01→ON`, `10→ON`, `11→OFF!`.
- `xorg`: Derived Gate Gallery spotlights **XOR / EOR** (double curved input line, NO bubble, `A ≠ B → 1`, column `0, 1, 1, 0`).
- `showdown`: **SHOWPIECE** Side-by-side **OR vs XOR Showdown**: wires cycle `00, 01, 10` identically (`0, 1, 1`), then clash on **`(1, 1)`**: `1 OR 1 = 1` (green glow) vs `1 XOR 1 = 0` (rose flash), with ALU Sum/Carry & encryption note.
- `nandg`: Derived Gate Gallery spotlights **NAND** (`AND` D-shape + glowing output bubble, flip `0001` → `1, 1, 1, 0`, `0` only on `1, 1`).
- `norg`: Derived Gate Gallery spotlights **NOR** (`OR` curved shield + glowing output bubble, flip `0111` → `1, 0, 0, 0`, `1` only on `0, 0`) + `XOR = eXactly one / NOR = Neither one` strip.
- `demorgan`: Trace confessional De Morgan compare card: `NOT (A AND B)` (`1110` = `NAND`) vs `(NOT A) AND (NOT B)` (`1000` = `NOR`).
- `xorwork`: Animated 4-row table for `X = (A XOR B) AND A`: `P = 0,1,1,0` → `X = 0,0,1,0`.
- `univ`: Bit's **Universal NAND Inverter** circuit (`A` tied to both inputs → `A NAND A = NOT A`) + NAND Flash SSD badge.
- `univ2`: Two-stage NAND-to-AND cascade: `(A NAND B) NAND (A NAND B) = A AND B`.

## 03 `circuits`: 3-input circuits & truth tables
**Set & art:** `cs11StageBg` + **SHOWPIECE: Animated 3-Input Circuit Signal-Propagation Diagram** for `X = (A AND B) OR (NOT C)` synchronized with a live 8-row `A, B, C | P | Q | X` truth table + Solder-Dot Branching Panel + Backwards Deduction Card.
- `limit`: 8-row binary counter strip (`000` to `111`) highlighting `C` (every 1), `B` (every 2), `A` (every 4) and `2³ = 8`.
- `marks`: CIE 4-mark block grading card (`8/8 → 4`, `6–7 → 3`, `4–5 → 2`, `2–3 → 1`) + 4-Step Intermediate-Wire Method overview.
- `step1`: **SHOWPIECE** Full circuit `X = (A AND B) OR (NOT C)` appears with `AND` (`P`), `NOT` (`Q`), and `OR` (`X`) gates and labelled internal wire badges `Wire P` and `Wire Q`.
- `colp`: Live signal propagation fills column **`P = A AND B`** vertically (`0,0,0,0,0,0,1,1`), pulsing green on rows `110` and `111`.
- `colq`: Live signal propagation fills column **`Q = NOT C`** vertically (`1,0,1,0,1,0,1,0`), pulsing cyan through the NOT bubble.
- `colx`: Final `OR` gate propagates `P` and `Q` into **`X = P OR Q`** vertically (`1,0,1,0,1,0,1,1`), lighting up `8/8 = 4 MARKS!`.
- `solder`: Branching wire (solder dot) diagram for `P = A NAND B`, `Q = B NOR C`, `X = P XOR Q` showing `B` splitting at a glowing junction dot → `01110100`.
- `back`: Working backwards card for `X = (A AND B) NOR C = 1` with `A = 1`: `NOR = 1` forces both inputs `0` → `C = 0`, `B = 0`.

## 04 `precedence`: Expressions, brackets & drawing
**Set & art:** `cs11Room` + `cs11StageBg` + **Precedence Clash Visualizer** (`A OR B AND C` at `1,0,0`) + Backwards Circuit Reader + **Cascaded 2-Input Gate Diagram** (`A AND B AND C`).
- `clash`: Split-screen clash for `X = A OR B AND C` at `(1, 0, 0)`: Left `(1 OR 0) AND 0 = 0` vs Right `1 OR (0 AND 0) = 1`.
- `order`: **Naughty Ants Order** precedence ladder (`1st: NOT` → `2nd: AND` → `3rd: OR`), awarding green tick to `A OR (B AND C) = 1`.
- `brack`: Bracket trap compare: `NOT A AND B` (`(NOT A) AND B`) vs `NOT (A AND B)` (`NAND`), plus mandatory `X = ` prefix banner.
- `read`: Backwards circuit reader diagram (`(A NOR B)` + `(B XOR C)` → `NAND` → `X`) pulsing test values `(0, 0, 1)` → `1, 1` → `0`.
- `draw`: Innermost-brackets-outward drawing steps (`T → NOT` → `AND` → `OR` → `X`).
- `twoin`: **CIE 2-Input Gate Rule** visual: red X over illegal 3-wire `AND` gate vs green tick over two cascaded 2-input `AND` gates (`(A AND B)` then `AND C`).
- `neat`: Drawing craftsmanship checklist (flat `AND`/`NAND` spine vs curved `OR`/`NOR`/`XOR` back, no rectangular boxes, no floating wires).

## 05 `problems`: Real-world sensor controllers
**Set & art:** `cs11StageBg` + **SHOWPIECE: Animated Word-Problem-to-Circuit Translator** for the Hydraulic Safety Press (`G, T, M → X = (G AND NOT T) OR M`) + Chemical Reactor Alarm Tester.
- `four`: 4-Representation loop diagram (Problem Statement ↔ Logic Expression ↔ Circuit Diagram ↔ Truth Table).
- `press`: **SHOWPIECE** Hydraulic Safety Press sensor dashboard (`G = 1` Guard Closed, `T = 1` Temp > 80 °C / `T = 0` ≤ 80 °C, `M = 1` Override ON) alongside the English rule.
- `trap0`: Red spotlight zooms onto `T = 0` ("≤ 80 °C") flipping into glowing **`NOT T`** badge ("Sensor = 0 needs NOT!").
- `build`: Wires animate from sensor badges through `NOT` (`T`), `AND` (`G, NOT T`), and `OR` (`M`) to `X = 1: PRESS ON`, displaying `X = (G AND (NOT T)) OR M`.
- `reactor`: Chemical Reactor Alarm card mapping `P = 1`, `F = 0 → NOT F`, `L = 0 → NOT L` into `X = (P AND NOT F) OR (NOT F AND NOT L)`.
- `test`: Animated sanity-check pulse for `(P, F, L) = (0, 0, 0)`: `NOT F = 1`, `NOT L = 1` → `(0 AND 1) OR (1 AND 1) = 1` (ALARM ON!).
- `eng`: English `"either … or …"` trap compare: safety alarm stays ON when both faults trigger (`OR` ✓, NOT `XOR` ✗).

## 06 `recap`: Save yourself some marks (`short: "★"`)
**Set & art:** `cs11Room` + 3 stacked memory hook cards + 6 rapid confessional CIE 0478 trap cards (`t1..t6`).
- `intro`: Banner ("Save yourself some marks — 3 hooks + 6 CIE 0478 traps").
- `hooks`: Three staggered hook cards (anD / mOon shapes; Naughty Ants Order; XOR = eXactly one / NOR = Neither one).
- `t1`–`t6`: Six confessional examiner-trap cards (missing NOT bubble / XOR bubble; `1 OR 1 = 0`; `NAND` vs `NOR` De Morgan; mental tracing vs `P, Q` columns; missing brackets/`X =`/3-input gates; `= 0` sensor trap).

## 07 `quiz`: Quick-fire quiz (`short: "?"`)
**Set & art:** `cs11QuizScene` (5 Q/A pairs with 4.0s countdown ring, outro card hidden before stinger) + custom Stinger Panel ("CANTEEN ORDER: TEA OR COFFEE → 1 OR 1 = BOTH CUPS!").
- `intro`: Quiz intro with Gate on podium.
- `q1`/`a1` through `q5`/`a5`: 5 rapid CIE 0478 questions covering `(1,1)` OR/XOR/NOR, `2³ = 8` & `A NAND A = NOT A`, working backwards on `(A AND B) NOR C`, operator precedence on `A OR B AND C`, and `T = 0 → NOT T`.
- `outro`: Practise call-to-action card (hidden cleanly before `sting1`).
- `sting1`–`sting2`: Canteen callback panel flipping `TEA OR COFFEE` (`1 OR 1 = 1`) into two steaming cups, then flashing `USE TEA XOR COFFEE!`.

---

## Animator Split (Balanced)
- **Group A:** `00_cold`, `01_basic`, `02_derived` (Gate galleries + OR vs XOR showdown)
- **Group B:** `03_circuits`, `04_precedence` (3-input signal propagation + precedence/cascading)
- **Group C:** `05_problems`, `06_recap`, `07_quiz` (Safety press translator + recap + quiz/stinger)

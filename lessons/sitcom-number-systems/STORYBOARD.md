# Storyboard — Stack Overflowed · Ep 1: The Ninth Bit
**Topic:** Number Systems & Two's Complement (CIE IGCSE Computer Science 0478, Paper 1)
**Cast:** Priya (`priya`), Mr Teo (`mr_teo`), Bit (`bit` — episode star!), Gate (`gate`), Trace (`trace`), Narrator (`narr`).
**Kit:** `lib.js`, `kit.js`, `sitcom.js`, `cs11.js` (`cs11Director`, `cs11Room`, `cs11StageBg`, `cs11Title`, `cs11Cast`, `cs11Card`, `cs11Steps`, `cs11Compare`, `cs11Stamp`, `cs11QuizScene`), plus bespoke animated CS hardware SVG rigs built cleanly inside each scene file.

---

## 00 `cold`: The Ninth Bit (No chapter card)
**Layout & art:** `cs11Room` (Room C3, CIE 0478 CS) + animated Hawker Queue Counter LED prop (`200 + 60 → 004?!`) + confessional cuts (`d.shot({ conf: ... })`) + `cs11Title('Episode 1: The Ninth Bit')` with all five cast members along the bottom.
- `open`: Wide push-in on Room C3; location pill `Room C3 · Singapore · CIE 0478 Paper 1 (Non-Calculator)`.
- `priya1`: Priya (`annoyed`) beside an animated hawker LED display jumping from `200` + `60` straight to `004`!
- `teo1`: Mr Teo (`deadpan`) next to Priya (`shock`) + red `cs11Stamp('8-BIT OVERFLOW!')` with camera shake (`d.shake`) + her mock-paper red-pen marks (`Hex saves RAM?`, `10000101 = -5?`).
- `priya2`: Priya confessional (`shock`) holding up the `"No calculator allowed!"` CIE 0478 card.
- `bit1`: Bit confessional (`happy`, episode star!) with lower third + glowing `0101 · HEX` badge introducing binary, nibbles, shifts, and Two's Complement.
- `gate1`: Gate confessional (`smug`) with lower third + ON/OFF transistor switch card (`1 = ON / high voltage`, `0 = OFF / low voltage`).
- `trace1`: Trace confessional (`happy`) with lower third + carry-row & exam-trap checklist card.
- `title`: Full `cs11Title` **STACK OVERFLOWED — Episode 1: The Ninth Bit** with all 5 cast members lined up underneath.

---

## 01 `bases`: Binary, denary & place values
**Layout & art:** `cs11Room` + `cs11StageBg` dark spotlight for the **Showpiece: 8-Bit Place-Value LED Register** (`128, 64, 32, 16, 8, 4, 2, 1` glowing LED boxes with animated remaining-balance counter and live decimal sum).
- `trans`: Gate on `cs11Room` with animated ON (`1`, high voltage) / OFF (`0`, low voltage) transistor switch card defining denary (base-10) vs unsigned binary (base-2).
- `weights`: **SHOWPIECE** enters on `cs11StageBg` with Bit: 8-bit LED Register lighting up `128, 64, 32, 16, 8, 4, 2, 1`, tagging **MSB** (leftmost `128`) and **LSB** (rightmost `1`).
- `range`: Range comparison card (`8-bit: 0 to 255 = 256 values`, `16-bit: 0 to 65535 = 65536 values`) with Trace warning `256 values, max 255!`.
- `greedy1`: Bit & Priya run **Greedy Subtraction** on `173` inside the animated 8-Bit LED Register: `173 → 45 → 13` lights up bits `128` (`1`), `64` (`0`), `32` (`1`), `16` (`0`).
- `greedy2`: Register finishes lower half `13 → 5 → 1 → 0`, locking **`10101101`** with glowing check `128 + 32 + 8 + 4 + 1 = 173`!
- `b2d`: Reverse conversion on the LED Register: **`11010110`** lights `128, 64, 16, 4, 2` and sums live to **`214`**.
- `parity`: Trace confessional with **Parity Sanity Check** card: rightmost LSB `0 = EVEN`, LSB `1 = ODD`.

---

## 02 `hex`: Hexadecimal & the nibble bridge
**Layout & art:** `cs11Room` + `cs11StageBg` featuring the **Showpiece: 4-Bit Nibble-to-Hex Converter Bridge** (splitting binary cleanly into glowing `8, 4, 2, 1` nibble chambers) + real-world `#FF8800` colour swatch / MAC chip + red **RAM MYTH** stamp.
- `why`: Mr Teo introduces hexadecimal (base-16, `0–9` and `A–F`) and defines a **nibble** (4 bits = 1 hex digit; 1 byte = 2 hex digits).
- `letters`: Animated `A–F` lookup strip (`A=10`..`F=15`) + mnemonic banner **All Boys Can Do Exam Finals** + warning `Never A = 11!`.
- `crash`: **SHOWPIECE** on `cs11StageBg` with Bit: 16-bit crash dump `1011 0100 1110 0011` splits into four independent `8, 4, 2, 1` nibble chambers and snaps out **`B4E3`** in 5 seconds!
- `byte173`: Bridge zooms to 1 byte (`10101101`): upper nibble `1010 = 10 = A`, lower nibble `1101 = 13 = D` → **`AD`**, verified via `10 × 16 + 13 = 173`.
- `padzero`: Trace warns on leading-zero trap with `cs11Compare` (`✗ 3F → 111111` vs `✓ 3F → 00111111`, plus `52 → 01010010` and 16-bit `16AF = 5807`).
- `uses`: Real-world hex showcase card with `#FF8800` glowing orange swatch (`255 R, 136 G, 0 B`), MAC address (`00:1A:2B:3C:4D:5E`), IPv6, error codes (`0xC0000005`), and memory dumps.
- `myth`: Priya confessional busted by Gate + Mr Teo with animated `cs11Stamp('NOT LESS RAM!')` — computers ONLY store binary; hex is 4× shorter and less error-prone for **humans**!

---

## 03 `addition`: Binary addition & overflow errors
**Layout & art:** `cs11Room` + `cs11StageBg` featuring the **Showpiece: 8-Bit Binary Adder with Glowing Carry Row & 9th-Bit Overflow Siren**.
- `rules`: Gate & Mr Teo display `cs11Steps` with the four binary addition column rules (`0+0=0`, `1+0=1`, `1+1=0 carry 1`, `1+1+1=1 carry 1`) working right-to-left (LSB to MSB).
- `clean`: **SHOWPIECE (Mode A — Safe Sum)** on `cs11StageBg` with Trace: `01011011` (`91`) + `00110110` (`54`), glowing carry row ripples right-to-left to produce **`10010001`** (`145`), checked via Two-Way Denary Audit.
- `over1`: **SHOWPIECE (Mode B — Overflow!)** with Bit: `10110100` (`180`) + `01101100` (`108`) inside an 8-bit register box; carries ripple across columns 2..7!
- `over2`: Crimson **9TH BIT OVERFLOW SIREN** flashes! The 9th bit (`256`) spills out left of the 8-bit box, leaving only **`00100000` (`32`)** (`288 − 256 = 32`)! Camera shake on impact!
- `hawker`: Callback to Priya's hawker queue (`200 + 60 = 260` → 9-bit `1 00000100` → register shows `4`) + Pac-Man Level `256` kill screen & `1996` Ariane 5 rocket (`16-bit signed`, `max +32767`).
- `def2m`: Mr Teo's **CIE 2-Mark Overflow Blueprint** card (Point 1: result `> 255` generates a 9th carry-out bit; Point 2: exceeds the maximum storable in an 8-bit register — never just "too big"!).

---

## 04 `shifts`: Logical binary shifts
**Layout & art:** `cs11Room` + `cs11StageBg` featuring the **Showpiece: Logical Shift Conveyor Belt** (animated 8-bit register sliding along glowing rails, dropping bits over the edge and rolling in fresh `0` tiles).
- `intro`: Bit defines a **logical binary shift** and pops the mnemonic card: **Left = Larger (`× 2ⁿ`) · Right = Reduced (`÷ 2ⁿ`)** — always padding with `0`s!
- `trap2n`: Trace confessional with `cs11Compare`: `✗ Shift left 3 = × 6 (2 × 3)` vs `✓ Shift left 3 = × 8 (2³ = 2 × 2 × 2)`!
- `left2`: **SHOWPIECE (Left Shift Conveyor)** on `cs11StageBg`: `00011010` (`26`) slides 2 slots left, leftmost `00` drops off harmlessly, green `00` pads right → **`01101000` (`104 = 26 × 4`)**!
- `leftfail`: Left-shift overflow warning: `01010000` (`80`) shifted left by 2 drops a red **`1`-bit** off the MSB edge, corrupting `320` into `01000000` (`64`) → **OVERFLOW!**
- `right3`: **SHOWPIECE (Right Shift Conveyor)**: `01011100` (`92`) slides 3 slots right, `000` pads left, while dropped **`100`** tumbles off the right LSB cliff!
- `prec`: Flashing warning badge **`LOSS OF PRECISION: 92 ÷ 8 = 11.5 → 11`** — dropping a `1`-bit from the LSB truncates the `.5` fraction!
- `crosspad`: Mr Teo & Priya show the **Cross-and-Pad** exam tactic (always verify 8 bits remain) + game graphics `x << 3` single-clock speedup.

---

## 05 `twos`: 8-bit Two's Complement
**Layout & art:** `cs11Room` + `cs11StageBg` featuring the **Showpiece: Two's Complement `−128` Flip-and-Add-1 Machine** (crimson `−128` MSB tile + 7 emerald positive tiles, animated bit-flip and `+1` carry click).
- `signfail`: Gate demonstrates why naive sign-magnitude (`10000101` for `−5`) breaks: `00000101 + 10000101 = 10001010` (`−10`, not `0`!) plus two zeros (`+0` and `−0`).
- `msb128`: **SHOWPIECE** enters on `cs11StageBg` with Mr Teo & Bit: the 8-bit register swaps `+128` for crimson **`−128`**, keeping `+64, +32, +16, +8, +4, +2, +1`, defining range **`−128` to `+127`** (`+128` impossible!).
- `plusfive`: Proving `+5 + (−5) = 0`: `−5 = 11111011` (`−128 + 123`), add `+5` (`00000101`) → `(1)00000000` = exact `0` on the same adder circuit!
- `flip75`: **SHOWPIECE (Flip + Add 1)** on `−75`: `+75 = 01001011` → tiles flip vertically to `10110100` (One's Complement — don't stop!) → `+1` clicks in → **`10110101`**!
- `check75`: Place-value cross-check lights up on the machine: `−128 + 32 + 16 + 4 + 1 = −128 + 53 = −75`! Plus Rightmost-1 Shortcut (`[0100101]1 → [1011010]1`) and `−93 = 10100011`.
- `decode`: Decoding Two's Complement → Denary: `11100101` lights `−128` + `64 + 32 + 4 + 1` (`101`) = **`−27`** — and exposes Priya's cold-open byte `10000101 = −128 + 4 + 1 = −123`!
- `edges`: Landmark bar & positive trap card: `10000000 = −128`, `11111111 = −1`, `00000000 = 0`, `01111111 = +127` — and **NEVER flip a positive integer** (`+42 = 00101010`)!

---

## 06 `recap`: Save yourself some marks (`short: "★"`)
**Layout & art:** `cs11Room` for 3 stacked Memory Hook cards, then 6 rapid confessional shots (`mr_teo`, `bit`, `trace`, `gate`, `priya`, `mr_teo`) with red-tabbed Examiner Trap cards.
- `intro`: Mr Teo introduces 3 memory hooks and 6 CIE 0478 traps.
- `hooks`: Three ticked hook cards stack in (`All Boys Can Do Exam Finals`, `Left = Larger / Right = Reduced`, `P → F → +1 + −128 check`).
- `t1`..`t6`: Six rapid-fire examiner trap cards matching `guide.ts` misconceptions & exam mistakes.

---

## 07 `quiz`: Quick-fire quiz (`short: "?"`)
**Layout & art:** `cs11QuizScene(S, ...)` with 5 questions (`q1..q5`, each `pause: 4.0`) and answers (`a1..a5`), `outro` to **Practise**, plus custom stinger overlay (`sting1`, `sting2`) showing the glowing Canteen Queue Counter rolling from `255` to `004` (`UNSIGNED OVERFLOW EXPLOIT · CHICKEN RICE FIRST!`).

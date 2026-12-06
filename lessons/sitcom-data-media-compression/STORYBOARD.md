# Storyboard — Episode 2: The Missing 69 GiB (`data-media-compression`)

Show: **STACK OVERFLOWED** · Year 11 IGCSE Computer Science (CIE 0478, Sections 1.2 & 1.3)
Set: **Room C3** (IGCSE CS Lab, Singapore) + Mockumentary Confessionals + Dark Binary Stage (`cs11StageBg`)
Cast: **Priya**, **Mr Teo**, **Bit**, **Gate**, **Trace**, **Narrator**

---

## 00 `cold`: The Missing 69 GiB (No chapter card)
Layout: Opens in `cs11Room`, cuts to rapid mockumentary confessionals for `priya`, `bit`, `gate`, `trace`, ends on `cs11Title` with all 5 cast lined up along the bottom.
- `open`: Camera slowly pushes into Room C3; location chip (`Room C3 · Singapore · CIE 0478 Paper 1`) pops at bottom-centre.
- `priya1`: Priya enters panicked holding a **"1 TB → 931 GiB"** drive readout alert card; lower-third `PRIYA MENON, 15`.
- `priya2`: Red warning stamp **`DO NOT LOSSY-COMPRESS .PY`** + Priya's bad plan card (`JPEG on Python?! ÷ 1000 for KiB?!`).
- `teo1`: Mr Teo deadpan beside Priya (shocked); shake on cue; lower-third `MR TEO`; card explaining `1000 (SI)` vs `1024 (IEC)` and why lossy breaks code.
- `bit1`: Confessional (`bit`, lower-third `BIT`); glowing binary switches card (`0 / 1 → Text · Sound · Images`).
- `gate1`: Confessional (`gate`, lower-third `GATE`); 5-item Room C3 Binary Audit checklist (`cs11Steps`).
- `trace1`: Confessional (`trace`, lower-third `TRACE`); non-calculator audit badge (`÷ 8 → Bytes · ÷ 1024 → KiB`).
- `title`: Full `cs11Title('Episode 2: The Missing 69 GiB')` logo pops in with all 5 cast cheering/deadpan along the floor.

---

## 01 `text`: Text: ASCII & Unicode
Layout: Room C3 & Dark Stage (`cs11StageBg`). **Showpiece:** Bespoke animated **ASCII vs Unicode Character Table** with live bit-5 case-flip toggle (`'A'=65 01000001` ↔ `'a'=97 01100001`, `+32`) and consecutive step counter `'A' → 'E' = 69 (01000101 / 45₁₆)`.
- `cset`: Mr Teo introduces **Character Set** definition card (`Symbol → Unique Binary Code`, spaces & control codes included).
- `ascii`: Bespoke **ASCII vs Unicode Table** builds left column (7-bit Standard ASCII = `2⁷ = 128`, 8-bit Extended ASCII = `2⁸ = 256`).
- `consec`: Consecutive code strip animates (`'0'=48`, `'7'=55` vs Bell `7`, `'A'=65`, `'a'=97`).
- `exE`: Live bit-5 flip & consecutive deduction panel: `'A'=65 → +4 → 'E'=69 = 01000101₂ = 45₁₆`, bit 5 (`32`) lights up glowing gold.
- `uni`: Right column of bespoke **ASCII vs Unicode Table** illuminates (`16-bit = 65,536`, `32-bit ≈ 4.3B`, `U+0041='A'`, `中`, `ع`, `🚀`).
- `myth`: Priya confessional with red misconception badge (`Unicode = fewer bits?!`).
- `trade`: `cs11Compare` card contrasting ASCII (1 byte, English/Latin only) vs Unicode (2–4 bytes, all world languages & emojis, larger file size).
- `calcT`: Worked Example step card (`4096 chars`: 8-bit ASCII = `4 KiB` vs 16-bit Unicode = `8 KiB`, 2× larger).

---

## 02 `sound`: Sound sampling, rate & resolution
Layout: Dark Stage & Room C3. **Showpiece:** Bespoke animated **Analogue-to-Digital Sound Wave Quantisation Staircase** — smooth red analogue sine-composite wave, sweeping vertical sampling ticks (Sample Rate in Hz), horizontal amplitude quantisation levels (`001..111`, Sample Resolution in bits), and live blue digital staircase snapping to sample dots.
- `adc`: Smooth red analogue wave flows across the bespoke ADC oscilloscope; microphone → ADC chip badge lights up.
- `rate`: Vertical time-interval sample bars sweep across the wave, highlighting **Sample Rate (Hz)** and CD `44.1 kHz = 44,100 Hz`.
- `res`: Horizontal amplitude grid lines (`001` to `111`) and blue quantised staircase lock onto the wave, highlighting **Sample Resolution (bits/sample)** (`8-bit = 256`, `16-bit = 65,536`).
- `tradeS`: Quality vs file-size trade-off card (`↑ Rate / ↑ Resolution → ↑ Accuracy, ↓ Quantisation Error, ↑ File Size`).
- `wrongS`: Priya confessional with red `MYTH` card (`Sample rate = bits per second?!`).
- `fixS`: Trace confessional with `cs11Compare` (`Sample Rate = samples/sec (Hz)` vs `Bit Rate = bits/sec`, `Sample Resolution = bits/sample`).
- `formS`: Formula & mnemonic card (**Some Rabbits Run Swiftly, Champ!**: `Rate × Resolution × Seconds × Channels`).
- `calcS`: Non-calculator cancellation board showing `(16,000 × 16 × 32) ÷ (8 × 1024)` cancelling cleanly to **`1000 KiB`**.

---

## 03 `images`: Bitmap images & colour depth
Layout: Room C3 & Dark Stage. **Showpiece:** Bespoke animated **Pixel Grid & Colour Depth Bit-Box** — a 4×4 pixel-art sprite lighting up square by square beside an animated binary bit-box showing `1-bit (2)` → `4-bit (16)` → `8-bit (256)` → `16-bit (65,536)` → `24-bit True Colour (16,777,216)`.
- `bmp`: Bespoke 4×4 pixel grid builds on stage, zooming onto one highlighted pixel (`Picture Element → Binary Code`).
- `resI`: Image Resolution highlight (`Width × Height`) showing sharp high-res vs blocky low-res **pixelation**.
- `depth`: Bespoke Colour Depth Bit-Box animates up the `2ⁿ` power ladder (`1b→2`, `4b→16`, `8b→256`, `16b→65,536`, `24b→16.7M`).
- `sprite`: Priya's 14-colour sprite check: `2³ = 8` (red X, too few) vs `2⁴ = 16` (green tick, 4-bit minimum, 2 spare colours!).
- `meta`: Metadata header card attached above pixel bitstream (`Format · Width · Height · Depth · Date · Camera` — ignore unless stated).
- `trapI`: Priya tries `1024 × 512 × 256`; giant red stamp **`TRAP #1: USE BITS!`** slams down + camera shake.
- `fixI`: Gate's worked step card (`256 colours → 2⁸ → 8 bits = 1 B/px → (1024 × 512) ÷ 1024 = 512 KiB`).
- `photo`: Trace's Bytes-First Shortcut card (`2048 × 1536 × 24-bit`: `3 B/px → (2 × 1536 × 3) ÷ 1024 = 3 × 3 = 9 MiB`).

---

## 04 `units`: IEC storage units & 1024 maths
Layout: Dark Stage & Room C3. **Showpiece:** Bespoke animated **Binary Unit Ladder** (`bits → ÷8 → Bytes → ÷1024 → KiB → MiB → GiB → TiB → PiB → EiB`) with glowing climbing rung indicator, top `÷` arrows, bottom `×` arrows, and a live cancellation chalkboard.
- `heist`: Split comparison card: Drive Box **SI Decimal (`1000`)** vs Computer OS **IEC Binary (`1024 = 2¹⁰`)**.
- `solve`: Exact calculation card: `1,000,000,000,000 ÷ 1024³ = 931.3 GiB` — green stamp **`CASE CLOSED`**.
- `ladder`: Bespoke **Binary Unit Ladder** illuminates rung by rung from `bit` and `nibble (4)` to `Byte (8)` → `KiB → MiB → GiB → TiB → PiB → EiB`.
- `hookU`: Mnemonic banner (`King Milo Gave Tara Pure Energy`) lights above the ladder with `÷ 8` and `÷ 1024` arrows pulsing.
- `trapU`: Gate's red warning card: `NEVER ÷ 1000 for KiB/MiB/GiB` (`1000` only for SI `kB/MB` and `kHz → Hz`).
- `pairs`: Non-calculator factor-pair reference board (`1024 = 512×2 = 256×4 = 128×8 = 64×16 = 32×32`).
- `ex32`: Live step-by-step cancellation card: `(32 × 1024 × 512 × 16) ÷ (8 × 1024 × 1024)` striking out cancelled pairs to reveal **`32 MiB`**.
- `showW`: Method-marks card for 4-min mono `44,100 Hz`, `16-bit`: `4 × 60 = 240 s` → `(44,100 × 16 × 240) ÷ (8 × 1024 × 1024) MiB`.

---

## 05 `compress`: Lossless (RLE) vs lossy compression
Layout: Dark Stage & Room C3. **Showpiece:** Bespoke animated **Lossless RLE Compressor vs Lossy JPEG/MP3 Shredder** — left channel compresses and bit-for-bit restores pixel runs; right channel shreds imperceptible frequencies/shades irreversibly.
- `whyC`: Three CIE compression benefits step card (Less storage · Faster transmission · Less bandwidth / email limits).
- `lossless`: Left chamber of bespoke **Compressor vs Shredder** glows green (`RLE · Dictionary · PNG · ZIP · FLAC` → 100% exact restore; mandatory for `.py`, text, spreadsheets, DBs).
- `lossy`: Right chamber glows amber/red (`MP3 · AAC · JPEG · MP4` → permanently deletes redundant data, 70–95% smaller, irreversible).
- `mp3`: MP3 3-Mark Perceptual Music Shaping panel (Cuts `< 20 Hz` & `> 20 kHz` + Auditory Masking of quiet sounds under loud sounds).
- `jpeg`: Priya confessional (`JPEG trims subtle colour shades · ZIP preserves every Python semicolon`).
- `rleDef`: Bespoke RLE banner showing raw runs converting into `(count, value)` pairs.
- `rleEx`: Live **Run-Boundary Slash Test** on `G G G G G | W W W | G G` (`10 B` → `(5,G) (3,W) (2,G)` = `6 B`, **4 bytes saved**, zero loss!).
- `rleFail`: Red alert RLE expansion visual: `ABABABAB` (`8 B`) → `1A 1B 1A 1B 1A 1B 1A 1B` (**`16 bytes` — DOUBLED!**).

---

## 06 `recap`: Save yourself some marks (`★`)
Layout: Room C3 intro + 3 memory hooks stacking cleanly, then 6 rapid mockumentary confessionals (`trace`, `gate`, `mr_teo`, `priya`, `bit`, `mr_teo`) with red-tabbed `TRAP 1..6` cards.
- `intro`: Banner (`SAVE YOURSELF SOME MARKS · 3 Memory Hooks + 6 CIE 0478 Traps`).
- `hooks`: Three green-tick memory hook cards cascade down (`King Milo...`, `Some Rabbits...`, `2^Depth = Colours`).
- `t1`–`t6`: Six rapid confessional trap cards (`TRAP 1` to `TRAP 6`) pairing the exact wrong habit (`✗`) with the mark-scheme fix (`✓`).

---

## 07 `quiz`: Quick-fire quiz (`?`)
Layout: `cs11QuizScene` game-show stage with rotating gold rays, countdown ring (`pause: 4.0` on `q1..q5`), hiding `outro` automatically before `sting1`, followed by bespoke stinger card (`RLE HOMEWORK ALERT: ABABABAB → 8 B → 16 B (2×!)`).
- `intro`: Title drops into quiz header; Bit hosts.
- `q1`–`a5`: Five rapid-fire IGCSE questions (ASCII 128 + Unicode drawback; Stereo `8192 Hz × 16b × 10s × 2 = 320 KiB`; `128×64` 16-colour bitmap = `4-bit`, `4 KiB`; `1 TB → 931 GiB` SI 1000 vs IEC 1024; Python lossless vs MP3 perceptual music shaping).
- `outro`: Mr Teo directs students to **Practise** for Quick check, drills, and AI-marked CIE 0478 questions.
- `sting1`–`sting2`: Outro hides cleanly; custom stinger panel pops in (`69 GiB FOUND · .PY ZIPPED · RLE ALERT: ABABABAB DOUBLED!`) as Priya realizes RLE just doubled her revision notes!

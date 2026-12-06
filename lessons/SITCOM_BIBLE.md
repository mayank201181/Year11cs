# Stack Overflowed — Year 11 IGCSE Computer Science Sitcom Bible

## Show Premise
**Stack Overflowed** is a mockumentary comedy set in **Room C3** (IGCSE CS Lab (CIE 0478), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **Year 11 IGCSE Computer Science** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `priya` | PRIYA MENON, 15 | `af_bella` | Year 11 CS student · Writes = instead of == under pressure. |
| `mr_teo` | MR TEO | `bm_george` | Senior CS Teacher · Traces every algorithm & SQL query by hand. |
| `bit` | BIT | `am_puck` | Binary LED cube · Flips 0s and 1s, hex nibbles & shifts. |
| `gate` | GATE | `bf_emma` | Logic-circuit shield · Guards AND, OR, NOT, NAND, NOR, XOR. |
| `trace` | TRACE | `af_sky` | Trace-table orb · Catches off-by-one bugs before the examiner does. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "cs11"]`.

## Visual Kit (`lessons/engine/cs11.js`)
- `cs11Director(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `cs11Title(parent, epLine)` — Cold-open / title card for **STACK OVERFLOWED**.
- `cs11Room(parent)` & `cs11StageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `cs11Cast(parent, kind, o)` — Animated cast puppets (`priya, mr_teo, bit, gate, trace`).
- `cs11Card`, `cs11Steps`, `cs11Compare`, `cs11Stamp`, `cs11QuizScene(S, o)`.

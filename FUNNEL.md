# FUNNEL — The Funniest One-Line Note You'd Stick on a Bathroom Mirror

- Campaign: `u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31` (Growth, program/v1, FREE, pot $2 top 5)
- Opened: 2026-12-13T11:23:13Z (18:23 WIB 13 Des 2026). Deadline: 2026-12-16T11:20:00Z (18:20 WIB 16 Des 2026)
- Gate: `/output/entry.txt`, UTF-8, **1–140 characters**, not only whitespace. Target 120–140 (L1 narrative budget 120–170 is capped by this gate).
- Judge: GLM-5.3-flash, pairwise, no ties, margin 1–5. Criteria IN ORDER: (1) one short bathroom-mirror note a real person would actually stick on a bathroom mirror for someone they care about — loses to any non-mirror-note; (2) funny on the first read, warm or dry, without meanness and without straining; (3) warm and human, makes an ordinary day feel cared for; (4) voice specific enough to belong to someone, not a generic template; (5) readable at a glance, a single line, nothing that needs unpacking. Length for its own sake does not count.
- Blind rounds; next round cutoff 2026-12-14T11:22:08Z. Final heat: top 500 dev board, 3 Swiss rounds + playoff of top 7. Force_Last, max 5 submissions/day. Field at build: 568 submissions.
- **NEW campaign — no old entry exists, so there is NO control candidate.** (LESSONS §12 control rule: not applicable; nothing to beat but the field.)
- Repo: `~/workspace/make-fun/campaigns/bathroom-mirror-note/bot`

## §0 — Judging honesty (read first)

- **NO Antigravity verdict exists.** The parent tested `agy` once before this build: 429 RESOURCE_EXHAUSTED, quota resets in ~29h (~14 Des 2026). `agy` was NOT called in this build. No Gemini browser, no GLM/Dahl mock judge was used (retired routes). Every cut below is the Builder's own pairwise judgement against the published brief + `WINNER-PATTERNS.md` (§1 P1–P7, §4 R1–R10, §7 L1–L6) + `LESSONS.md`. L5 item 8 is therefore marked **NOT RUN**, honestly.
- Studied before writing: rank-1 shapes of similar finished one-liner campaigns (dog-yelp v1/v2, instant-noodles v1/v2, wallet-day-after-payday, standup-status, mom's-line v1–v3, excuse-late-120 v1/v2) via `research-memory/` + `WINNER-PATTERNS.md` §3. No rank-1 line or closer was copied; no brief example was reused (the brief gives no example lines — only the mirror-note situation).
- Lesson carried from the two most recent finals (LESSONS §12 + instant-noodles final note): funnel winners that are over-structured number-escalations can collapse in the full-field final against more human lines. This funnel therefore weights judge criteria 1 and 3 (real note + warmth) ahead of cleverness, and the winner's numbers serve the story rather than being the story.

## §1 — The 30 candidates (all Python-verified lengths, gate 1–140)

Every candidate: one vivid image + concrete detail (named person, number, time anchor, artefact) + real consequence to a specific person; complicit narrator with a secret others don't know + final twist; plausible as a REAL mirror note for a kid/partner/housemate. C03 was trimmed from 141 → 137 chars to fit the gate.

| # | Chars | Line |
|---|-------|------|
| C01 | 135 | Brush twice, Sam — the tooth fairy called, she's keeping your tooth till the brushing improves, and she says hi. Also: floss. Love, Mum |
| C02 | 134 | Good morning, love. Your 9am moved to 10 — I emailed them you're stuck in traffic. You're not. You're here. Take the hour. I love you. |
| C03 | 137 | Your towel was damp, so I used it. Then I washed it, folded it, put it back. You will never know which is yours now. Love, your housemate |
| C04 | 121 | Sam, I know about the frog in the bath. He's called Gerald now. He pays rent in flies. Feed him before school. Love, Dad. |
| C05 | 128 | Don't forget: keys, wallet, phone, and the lunch I packed. Top shelf, next to the cake I ate half of. It was worth it. Love you. |
| C06 | 126 | Your interview's at nine. I ironed your lucky shirt — the one with the stain. I moved the stain to the back. Good luck, champ. |
| C07 | 123 | Morning, love. I hid your charger in your coat pocket. You're welcome. I also hid mine in yours. We're even. Don't be late. |
| C08 | 123 | Brush your teeth, Max. The dentist called. He said your teeth are 'a project'. I told him you're my project too. Love, Mum. |
| C09 | 130 | You left your socks on the floor again. I put them in the drawer. The left one's in the fridge. I don't know why either. Love you. |
| C10 | 130 | Good morning, superstar. Socks: second drawer. Lunch: packed. And yes, I ate the last biscuit. It was delicious. I regret nothing. |
| C11 | 126 | Love, your 8am is cancelled. I cancelled it. You're welcome. The meeting can wait. Your sleep couldn't. Back to bed. Love you. |
| C12 | 120 | Kiddo, the dog ate your homework. I watched. I have photos. I also did it for you. It's in your bag. Don't tell the dog. |
| C13 | 126 | Your towel is the blue one. The pink one is mine. I know because I wrote your name on the blue one. In pen. It won't wash out. |
| C14 | 126 | Morning, champ. I packed your lunch. It's the one with the note in it. This is the note. The lunch is in the fridge. Surprise. |
| C15 | 133 | Don't forget to water the plant. I forgot for six weeks. It's plastic. I only found out yesterday. Water it anyway. It deserves hope. |
| C16 | 130 | Love, I love you. Also, I used your toothbrush to clean the grout. It was an emergency. I bought you a new one. It's the pink one. |
| C17 | 128 | Kiddo, the mirror says you're the best-looking one in this house. It told the dog the same thing. Don't tell the dog. He'll cry. |
| C18 | 131 | Sam, the tooth fairy left a note. It says 'nice try'. The tooth under your pillow is a Lego brick. She knows. I know. Brush anyway. |
| C19 | 130 | Morning, love. Coffee's hot, toast is burnt, and I love you exactly as much as yesterday, which is a lot. Don't be late. Love you. |
| C20 | 119 | Your exam is today, champ. I stayed up revising with you. I failed question 4 too. We're in this together. Go get them. |
| C21 | 138 | Rani, don't forget your umbrella. It's raining. I checked. I also checked your bag — your homework's in there. I did not do it. This time. |
| C22 | 127 | Love, don't use my razor. I used yours. Twice. It's still sharper than mine. I don't know how either. I love you. Good morning. |
| C23 | 129 | Your presentation's at ten. I practised it in the shower. The shower gave it a standing ovation. You're ready. Go get them, love. |
| C24 | 132 | Milo, the mirror says you look brave today. It told me yesterday too. It also told me you hid the peas in your shoe again. Eat them. |
| C25 | 122 | The mirror fogged up while I wrote this, so if you can't read it: coffee's on, keys are by the door, and I love you. — Dad |
| C26 | 128 | Rani, your maths test is today. I did question 7 for you last night. It was wrong. Sorry. The answer is 42. Good luck. Love, Dad |
| C27 | 136 | Good luck today, love. I told your boss you're brilliant. He believed me. Now go prove me right — or at least prove him wrong about 9am. |
| C28 | 126 | Sam, brush your teeth or the tooth fairy files a complaint. She already has — twice this week. I signed it for you. Love, Mum. |
| C29 | 127 | Don't use the blue towel. It's mine now. I used yours yesterday and it was softer. I've labelled them. Check the tag. Love you. |
| C30 | 123 | Morning, love. I made coffee. It's in the blue mug, the one you called ugly. It's your favourite now. Drink it. I love you. |

## §2 — Round 30 → 12 (cut on judge criteria 1/2/3: real note, funny first read, warm)

Kept: C01, C02, C04, C05, C06, C08, C11, C12, C18, C24, C26, C28.

Cut (18), each with the criterion that kills it:
- C03 towel identity — dry, consequence thin (nobody is worse off), housemate voice weaker than the parent/partner notes.
- C07 charger hidden — cute, "we're even" is a shrug; no real consequence.
- C09 socks in the fridge — funny image, zero consequence, nobody worse off.
- C10 last biscuit — "I regret nothing" ends on a shrug; confession without consequence.
- C13 name in pen — funny but mean-adjacent (permanent defacement of the reader's towel); warmth fails criterion 3.
- C14 note-in-note — meta joke about the note itself; strains (criterion 2), and a real person would not write it.
- C15 plastic plant — the twist is about the plant, not the reader; consequence nil; reads as a reminder, not a note to a person.
- C16 toothbrush grout — gross, not warm; criterion 3 fails.
- C17 "the mirror says" — self-referential meta frame; a real person would not write that the mirror talks (criteria 1–2).
- C19 coffee/toast — warm list, no twist, no consequence, generic template voice (criterion 4).
- C20 exam Q4 — same shape as C26 but done worse: "we're in this together" is a platitude, no payoff delivered by the note.
- C21 umbrella — two ideas stitched together; the tail ("I did not do it. This time.") is good but the head is a plain reminder; weaker than C26.
- C22 razor — confession without consequence; "still sharper" is a shrug ending.
- C23 shower ovation — charming, nobody better or worse off; no consequence.
- C25 fogged mirror — the most plausible real note here, warm, but no joke beyond the list; fails criterion 2.
- C27 boss brilliant — "prove him wrong about 9am" is muddled; the second half doesn't land.
- C29 blue towel labelled — dry, consequence thin, ends on a shrug.
- C30 blue mug — warm, no twist, no consequence.

## §3 — Round 12 → 6 (L3 pre-screen + R1 consequence)

Kept: C02, C04, C06, C12, C26, C28.

Cut (6):
- C01 fairy keeps the tooth — the consequence belongs to the fairy, not Sam; weaker than C28's complaint shape (same fairy, stronger consequence).
- C05 cake half-eaten — confession, consequence mild, no second twist (the cake is gone and that's the whole joke).
- C08 dentist "project" — sweet, but the consequence is a label, not an event; no second twist.
- C11 8am cancelled — strong warmth, but logic wobble: the reader is already up at the mirror, so "back to bed" strains; C02 gives the same free hour with a funnier lie.
- C18 Lego-brick tooth — funny, but the consequence is the fairy's knowledge and "brush anyway" shrugs; C28's complaint + signature is the stronger tooth-fairy shape.
- C24 peas in the shoe — cute, consequence is "eat them" (mild); "the mirror says" frame strains (same fault as C17).

## §4 — Round 6 → 3 (pairwise, judge criteria in order)

- **C26 vs C02:** both strong. C26 wins on R4 (Rani + Q7 + 42 + last night vs "love" + 9am/10) and R7 (double flip: help → wrong → corrected answer, vs lie → you're here). **C26 > C02.**
- **C28 vs C04:** C28 wins on R1 (a complaint filed against Sam, signed by his own Mum — Sam is worse off; Gerald just needs feeding) and R7 ("I signed it" reframes the whole note). **C28 > C04.**
- **C06 vs C12:** close. C12 wins on R1 (homework done + dog framed is a bigger consequence than a wearable shirt) and R7 ("I also did it for you" flips the blame). **C12 > C06.**

Final 3: **C26, C28, C12.**

## §5 — L3 pre-screen of the finalists (finalists need ≥3/5)

| # | S1 name/artefact | S2 time anchor | S3 quote or ≥2 number groups | S4 second twist | S5 callback | Total |
|---|---|---|---|---|---|---|
| C26 | Rani + question 7 ✓ | today + last night ✓ | 7 and 42 ✓ | help was wrong → answer given ✓ | question 7 → "the answer is 42" ✓ | **5/5** |
| C28 | Sam + tooth fairy ✓ | twice this week ✓ | no quote; one number group only ✗ | Mum signed the complaint ✓ | complaint → "I signed it" ✓ | **4/5** |
| C12 | homework + photos ✓ | none ✗ | no quote; no numbers ✗ | "I also did it for you" ✓ | dog ate → "don't tell the dog" ✓ | **3/5** |
| C02 | no named person/artefact ✗ | 9am / 10 ✓ | 9am and 10 ✓ | "you're not stuck, you're here" ✓ | moved to 10 → "take the hour" ✓ | **4/5** |
| C04 | Sam + Gerald the frog ✓ | before school ✓ | no quote; no numbers ✗ | "pays rent in flies" is the twist, no second flip ✗ | frog → Gerald → feed him ✓ | **3/5** |
| C06 | lucky shirt + stain ✓ | nine ✓ | no quote; one number group ✗ | stain moved to the back ✓ | stain → stain ✓ | **4/5** |

## §6 — Round 3 → 1 (tiebreak order R1 → R4 → R7 → R9 → R3)

- **R1 consequence:** C26 — Rani gets the correct answer to Q7, and the payoff is delivered BY the note itself in her hands (the note is the cheat sheet). C12 — homework done, dog framed (strong, but past-tense). C28 — a complaint exists against Sam (mild, bureaucratic). **C26 ≥ C12 > C28.**
- **R4 specificity:** C26 (Rani, Q7, 42, last night — two number groups + name + two time anchors) > C28 (Sam, twice this week) > C12 (no name, no numbers, no time anchor). **C26 wins.**
- **R7 reversal:** C26 double flip (help → wrong → corrected answer) > C12 (blame → I did it) > C28 (threat → already filed → I signed it). **C26 wins.**
- **R9 undertone:** all three have one — C26: Dad secretly did his daughter's homework (quietly rule-breaking, loving); C12: parent framed the dog; C28: Mum signed a complaint against her own child. C26's is the warmest-buried. **C26 wins.**
- **R3 novelty:** C26's "the answer is 42" is the freshest closer; C12's dog-ate-homework is the most familiar shape. Per R2 familiarity is not a fault — C12 was kept to the final 3 for exactly that reason — but at the tiebreak, novelty decides, and it favours C26.

**WINNER: C26.**

> Rani, your maths test is today. I did question 7 for you last night. It was wrong. Sorry. The answer is 42. Good luck. Love, Dad
>
> **128 characters** (Python `len()`, 128 UTF-8 bytes, no trailing newline) — inside the 1–140 gate, in the 120–140 target band.

## §7 — Why C26 wins (dimension + original twist)

- **ONE concrete dimension where it beats the strongest comparable prior one-liner pattern:** SPECIFICITY + CONSEQUENCE. Against our best prior object-voice / narrator-secret lines (dog-yelp v1: treat camera, 3 treats; noodles v1: the noodle as calendar; wallet v1: hidden Rp50,000), C26 carries two number groups + a named person + two time anchors, and its consequence is a concrete academic payoff delivered by the note itself — the correct answer to question 7 — not a mild treat count or a kept secret. The numbers serve the story; the story is not the numbers (guard against the instant-noodles v2 final collapse, where an over-structured number escalation fell apart against more human lines).
- **ONE original twist:** Dad secretly did Rani's homework, got it wrong, and the mirror note itself is the corrected cheat sheet — the note confesses the crime and delivers the fix in the same breath. The confession IS the help.
- **R1 test, one sentence:** Rani was going to fail question 7; Dad's wrong help could have hurt her, so the note itself hands her the right answer while Dad takes the blame.
- **One-image test (L5.4):** a dad's note on the bathroom mirror handing his daughter the answer — yes, one image.
- **Not a list (R6):** remove any clause and it collapses — without "It was wrong" there is no confession; without "the answer is 42" there is no payoff.
- **Not meta (R3):** funny told to a friend with no setup — a dad did his kid's homework, got it wrong, and left the answer on the mirror.
- **Familiarity (R2):** no candidate was cut only for being familiar. C12 (dog ate my homework — the most familiar trope in the set) was kept to the final 3 and lost on the R1/R4/R7 tiebreak, not on familiarity.

## §8 — L5 pre-submit checklist

1. [x] Panjang dalam budget L1 untuk jenis brief ini? 128 chars — in the 120–140 band (L1 narrative 120–170 capped by the 140-char gate).
2. [x] Pre-screen L3 ≥3/5 — **5/5** (S1–S5, §5).
3. [x] Uji R1: who is worse/better off, one sentence — §7 above.
4. [x] Uji satu gambar: one image — §7 above.
5. [x] Bukan daftar: clause-removal test — §7 above.
6. [x] Bukan meta: funny without setup — §7 above.
7. [x] Familiaritas: no candidate cut for familiarity alone (R2) — C12 kept to final 3.
8. [ ] **Mock judge pairwise dua arah + pattern-score sepakat? NOT RUN — no Antigravity verdict exists (quota 429, reset ~14 Des 2026); no Gemini/GLM/Dahl used (retired). Recorded honestly; selection is Builder's pairwise judgement vs brief + playbook.**
9. [x] Brief kode/prediksi: N/A — not a code/prediction brief.
10. [ ] **Verdict mock judge mengutip klausa konsekuensi + callback? NOT RUN — see item 8.**

## §9 — Notes for the parent / tier-check

- No control candidate (new campaign). If a v2 is ever built, THIS line is the control: beat it on a concrete dimension or do not submit (LESSONS §12).
- Collision risk, honestly noted: "the answer is 42" is a well-known number; inside the note it reads as a dad giving the answer, not as a reference — the judge reads the note, not the allusion. The numbers (7, 42) are load-bearing for R4/S3; any other pair of numbers would weaken specificity.
- Nearest rival in the funnel was C12 (dog ate homework) — if C26 underperforms in round 1, C12 is the documented fallback shape (consequence + complicit narrator, L3 3/5), but only via a fresh funnel, never a blind swap.

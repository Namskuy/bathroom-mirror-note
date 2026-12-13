// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
// Writes one 128-character mirror note to entry.txt.
// Funnel pick (see FUNNEL.md): C26 — Dad's note to Rani. He secretly did
// question 7 of her maths test last night, got it wrong, and the mirror note
// itself delivers the corrected answer: 42. Complicit narrator, named person,
// two time anchors, two number groups, second twist, callback (question 7 ->
// the answer is 42). L3 pre-screen 5/5. Deterministic: the same line on
// every run, no network, no input files.
// The gate allows 1-140 UTF-8 characters; the line is 128 characters
// (128 UTF-8 bytes) and is written with no trailing newline, so the file
// holds exactly the judged line and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Rani, your maths test is today. I did question 7 for you last night. It was wrong. Sorry. The answer is 42. Good luck. Love, Dad";

// Guard: never ship a line outside the gate. Count code points, not UTF-16
// units, so the check matches the gate's character count even for astral
// characters (this line is pure ASCII, so both counts agree at 128).
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate: ${chars} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

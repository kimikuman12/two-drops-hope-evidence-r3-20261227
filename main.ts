// HOPE & EVIDENCE — a passive-aggressive coffee machine note.
// The joke is an evidence report: two drops prove coffee existed,
// and prove nobody refilled it. Polite on the surface, a cold case
// underneath. The note must land inside the 180-character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The note, assembled from its two beats so the sting stays timed:
// beat one thanks the culprit, beat two files the case.
const thanks = "Per my last refill, thank you for leaving two drops:";
const verdict =
  "just enough evidence coffee existed, and just little enough to make it a cold case before 9 a.m.";

const note = `${thanks} ${verdict}`;

// Gate: UTF-8 text, 1-180 characters. Count code points, not bytes,
// so an em dash or curly quote could never sneak past the limit.
const chars = [...note].length;
if (chars < 1 || chars > 180) {
  throw new Error(`note is ${chars} characters, outside 1-180`);
}
if (!note.includes("two drops")) {
  throw new Error("note must name the two drops left in the pot");
}
// One taped note, one line: no line breaks inside the note itself,
// and the polite frame ("thank you") is what makes the sting land.
if (note.includes("\n") || !note.includes("thank you")) {
  throw new Error("note must be one polite line");
}

// The grader reads /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note + "\n", "utf8");

// Deterministic by construction: fixed strings, no clock, no random,
// no environment data in the file — two runs write identical bytes.
console.log(`wrote entry.txt: ${chars} characters, 2 drops, 1 note`);
console.log(note);

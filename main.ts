// One Line From Your Suitcase After the Trip
// Node stdlib only. Writes one deadpan suitcase line to
// MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt in the grader.
// Gate: UTF-8 text, one line, 1-160 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft grievances, weighed for the suitcase-only details: being sat on
// to force the zip, souvenirs it never asked to carry, damp laundry
// sealed inside, and then a week unopened by the door.
const drafts: string[] = [
  "You sat on me to zip me shut, then left me by the door for a week.",
  "I carried your souvenir mugs home and I am still unopened by the door.",
  "You sat on me to zip me shut, stuffed me with souvenir mugs, then left me unopened by the door for a week.",
  // Revision: the damp laundry is the detail travellers actually seal in
  // and abandon; it makes the week by the door worse without adding a
  // second sentence or any winking.
  "You sat on me to zip me shut, stuffed me with souvenir mugs and damp laundry, then left me unopened by the door for a week.",
];

const line: string = drafts[drafts.length - 1];

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) throw new Error(`gate: ${chars} chars, need 1-160`);
  if (!text.trim()) throw new Error("gate: only whitespace");
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  // Deadpan and direct: no quotation marks, brackets, or stage directions.
  if (/["“”[\](){}*]/.test(text)) throw new Error("voice: no quotes or stage directions");
  // The three suitcase-only beats must all survive any future edit.
  for (const beat of ["sat on me", "damp laundry", "unopened by the door"]) {
    if (!text.includes(beat)) throw new Error(`voice: missing beat "${beat}"`);
  }
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${[...line].length} chars)`);

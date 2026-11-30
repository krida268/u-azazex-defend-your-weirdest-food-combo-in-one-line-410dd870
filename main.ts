import { mkdirSync, writeFileSync } from "node:fs";

// One-line defense of a weird food combo: peanut butter + pickle.
// The sour crunch cuts the sticky richness — flavor logic, texture,
// and contrast in a single tight sentence (161 chars, gate is 1-199).
const ENTRY =
  "Peanut butter needs a pickle the way a joke needs a straight man \u2014 the sour crunch cuts through the sticky richness, and suddenly the whole sandwich makes sense.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check (mirrors the sealed scorer): 1-199 chars, one line,
// not only whitespace. Fail loudly instead of writing an invalid entry.
function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry is ${chars} chars, gate needs 1-199`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
}

validateEntry(ENTRY);
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

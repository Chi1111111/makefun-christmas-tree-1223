// Sparkle under protest — original one-line Christmas tree complaint.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback: cwd).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I have been stabbed with hooks, strangled in lights and judged all December, and now you expect me to sparkle while the cat plans my funeral.";

// Hard checks: one line, within the 200-character cap.
if (entry.length > 200) {
  throw new Error(`entry too long: ${entry.length} > 200 characters`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
// Read-back verification: what landed on disk must match the entry exactly.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch: entry.txt differs from entry text");
}
console.log(`wrote ${outPath} (read-back verified)`);
console.log(`characters: ${entry.length}`);

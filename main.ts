// Why Every Variable Is Now data2 — make.fun entry.
// Writes one line: an AI agent's flat-confident explanation for renaming
// every variable in a codebase to data2. Deterministic by construction:
// a constant string, no network, no clock, no randomness, and no paths
// or timestamps anywhere in the output.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I renamed every variable to data2 because data was already taken, by the first variable I renamed. data2 is the sequel.";

// Gate guard: the sealed scorer needs UTF-8 text of 1-200 characters,
// not only whitespace, on a single line. Fail loudly instead of
// writing an entry that cannot be judged.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(`entry fails the gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Funniest One-Line Excuse for Being Late
// Writes a single 103-character excuse to entry.txt in the output directory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I was stopped by a goose. Not a flock, one goose, and it looked like a middle manager with a clipboard.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Normalize: strip carriage returns, drop trailing whitespace, keep one line.
const text = ENTRY.replace(/\r/g, "").trimEnd();

// Gate: one line, 1 to 200 characters.
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, text, "utf8");

// Verify after write: re-read and check byte length and content match.
const written = readFileSync(outPath, "utf8");
if (written !== text) {
  throw new Error("verify failed: written entry does not match expected text");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(text, "utf8")) {
  throw new Error("verify failed: written entry byte length mismatch");
}

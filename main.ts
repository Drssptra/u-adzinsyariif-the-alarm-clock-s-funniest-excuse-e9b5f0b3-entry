// The Alarm Clock's Funniest Excuse — make.fun entry
// A tired, defensive alarm clock explains why it failed to wake its owner.
// The line is built from ordered clauses so the joke lands in one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Ordered clauses of the excuse, spoken in the clock's own voice.
const clauses = [
  "Sorry, I overslept too.",
  "Turns out even I need an alarm for my alarm.",
];

const line = clauses.join(" ");

// Gate: the entry must be a single line, 1-100 chars, no trailing newline.
// The 100-char cap is the competition's hard limit; the gate fails loudly
// instead of silently truncating, so a too-long joke never ships half-told.
if (line.length < 1 || line.length > 100) {
  throw new Error(`line must be 1-100 chars, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (line.trim() !== line || line.length === 0) {
  throw new Error("line must be non-blank with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8"); // byte-exact, no trailing newline
console.log(line);

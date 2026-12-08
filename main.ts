// One sentence that makes a stranger smile.
// Written for the make.fun bounty "One sentence that makes a stranger smile".
// The program writes a single warm, witty sentence to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "A stranger smiled at you this morning because somewhere, someone once smiled at them first — kindness is the only rumor that deserves to spread.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires UTF-8 text of 1–280 characters, not only whitespace,
  // a single sentence, no links, no wallet addresses.
  const trimmed = SENTENCE.trim();
  if (trimmed.length === 0 || trimmed.length > 280) {
    throw new Error(
      `Sentence must be 1-280 characters, got ${trimmed.length}.`,
    );
  }
  if (/\s{2,}/.test(trimmed) || /https?:\/\//.test(trimmed)) {
    throw new Error("Sentence must be a clean single sentence with no links.");
  }
  // Exactly one sentence: a single sentence-terminating mark, at the end.
  const terminators = (trimmed.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(trimmed)) {
    throw new Error(
      `Entry must be exactly one sentence, found ${terminators} terminators.`,
    );
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, trimmed + "\n", "utf8");
  console.log(`Wrote ${trimmed.length} characters to ${OUT_PATH}`);
}

main();

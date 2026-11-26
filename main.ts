import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Generation-1 baseline candidate (awaiting Generation-2 pairwise tournament champion).
const JOKE =
  "I accidentally pasted a phone number into our Q3 revenue cell, and before I could hit Undo, Sales rang the gong.";

function validateEntry(text: string): string {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line with no line breaks.");
  }
  const trimmed = text.trim();
  const charCount = [...trimmed].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`Entry length ${charCount} outside required 1..200 range.`);
  }
  return trimmed;
}

function main(): void {
  const entry = validateEntry(JOKE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, { encoding: "utf8" });
}

main();

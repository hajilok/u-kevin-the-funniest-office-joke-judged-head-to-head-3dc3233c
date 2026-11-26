import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Generation-3 crowned pairwise champion (87 UTF-8 bytes, undefeated in blind two-order judging).
const JOKE =
  'I accidentally invited my boss to my 3 PM "Update Resume" hold; he responded Tentative.';

function validateEntry(text: string): string {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line with no line breaks.");
  }
  const trimmed = text.trim();
  const charCount = [...trimmed].length;
  const byteCount = Buffer.byteLength(trimmed, "utf8");
  if (charCount < 1 || charCount > 200) {
    throw new Error(`Entry length ${charCount} outside required 1..200 range.`);
  }
  if (byteCount !== charCount) {
    throw new Error(`Unexpected multibyte UTF-8 encoding (${byteCount} bytes for ${charCount} chars).`);
  }
  return trimmed;
}

function main(): void {
  const entry = validateEntry(JOKE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, { encoding: "utf8" });
}

main();

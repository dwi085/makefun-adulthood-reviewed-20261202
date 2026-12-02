// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes a single-line product review of being an adult to /output/entry.txt.
// Gate (RULES.txt): UTF-8 text, 1-160 characters, one line, at most 25 words.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: bought adulthood for the freedom, stayed for the 9pm back pain and a calendar full of appointments I made myself.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Self-check against the sealed gate before writing anything.
const charCount = [...ENTRY].length;
const wordCount = ENTRY.trim().split(/\s+/).length;
if (charCount < 1 || charCount > 160) {
  throw new Error(`entry is ${charCount} characters, gate requires 1-160`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (wordCount > 25) {
  throw new Error(`entry is ${wordCount} words, gate allows at most 25`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");

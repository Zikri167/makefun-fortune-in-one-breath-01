// Fortune in One Breath — a program that writes one fortune-cookie line.
// The line is a single sentence of advice for a human living in 2026:
// it speaks to screens and speed, and to the moment in front of the reader.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORTUNE =
  "The screen will still be there tomorrow; the moment in front of you will not.";

function main() {
  const outPath = process.argv[2] ?? "/output/entry.txt";

  // Gate self-check: one line, 1-80 chars, not only whitespace, ends a sentence.
  if (FORTUNE.length < 1 || FORTUNE.length > 80) {
    throw new Error(`fortune must be 1-80 characters, got ${FORTUNE.length}`);
  }
  if (FORTUNE.trim().length === 0) {
    throw new Error("fortune must not be only whitespace");
  }
  if (FORTUNE !== FORTUNE.trim()) {
    throw new Error("fortune must not start or end with whitespace");
  }
  if (FORTUNE.includes("\n") || FORTUNE.includes("\r")) {
    throw new Error("fortune must be a single line");
  }
  if (!FORTUNE.endsWith(".")) {
    throw new Error("fortune must end with a period");
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, FORTUNE, "utf8");
}

main();

// Worst excuse for replying "k" to a three-paragraph message.
// Writes the one-line entry to /output/entry.txt (or argv[2] when given,
// which local self-tests use). Zero dependencies; deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "My therapist said respond, don't react, so at 1% battery with hot soup in both hands I sent 'k' — Morse code for 'I'm ugly-crying, keep going.'";

function main(): void {
  const charCount: number = [...ENTRY].length;
  if (charCount < 1 || charCount > 280) {
    throw new Error(`entry must be 1-280 characters, got ${charCount}`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir: string = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${charCount} characters)`);
}

main();

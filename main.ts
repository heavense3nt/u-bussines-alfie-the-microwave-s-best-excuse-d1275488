// The Microwave's Best Excuse — make.fun entry #383
// Writes a single one-line excuse (138 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Fully deterministic: no network,
// no randomness, no clock — every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "I gave your soup a two-minute tour of my interior and brought it back exactly as cold as it left";
const PUNCHLINE = "I'm a carousel with a plug, not a chef.";

// The excuse is assembled from its two halves so the setup and the
// punchline stay readable on their own: the tour of the microwave's
// interior, then the punchline that reframes it as a carousel.
// The em dash between them is part of the final text.
const EXCUSE = `${SETUP} — ${PUNCHLINE}`;

const MIN_CHARS = 1;
const MAX_CHARS = 280;

// The bounty gate: the entry must be a single line of 1–280
// characters and must not be only whitespace. Checking this inside
// the program — instead of only in tests — means a future edit that
// breaks the gate fails loudly at run time instead of silently
// submitting an invalid entry.
function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, outside the ${MIN_CHARS}–${MAX_CHARS} gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateEntry(EXCUSE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();

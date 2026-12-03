// The Microwave's Best Excuse — make.fun entry #383
// Writes a single one-line excuse (138 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Fully deterministic: no network,
// no randomness, no clock — every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I gave your soup a two-minute tour of my interior and brought it back exactly as cold as it left — I'm a carousel with a plug, not a chef.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function main(): void {
  const chars = [...EXCUSE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, outside the ${MIN_CHARS}–${MAX_CHARS} gate`,
    );
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();

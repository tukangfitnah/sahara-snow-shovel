// Sell a Comb to a Bald Man in One Line — make.fun entry
//
// One line, one pitch: a snow shovel sold dead straight to a man in the
// Sahara, where it has not snowed since forever — because when it finally
// does, he will be the only one on the block not digging with a soup spoon.
// This program's only job is to write that pitch to entry.txt exactly as
// written, with nothing added and nothing cut. Output is byte-identical on
// every run: the same constant, no clock, no random input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";

const PITCH =
  "This snow shovel is $15, and yes, it hasn't snowed here since forever — but when it does, you'll be the only one on the block who isn't digging with a soup spoon.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const payload = Buffer.from(PITCH, "utf8");
  writeFileSync(join(outDir, OUTPUT_FILE), payload);
}

main();

// Eight Arms, One Ramen Pot — make.fun entry
// Copies the committed illustration to the grader's output path.
// Pure Node.js standard library only: no rendering, no network,
// no child processes, no external dependencies.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const source = join(repoRoot, "entry.png");
const output = "/output/entry.png";

// The committed entry.png already satisfies the gate (1024x1024,
// at most 1 MiB), so the program only copies it out unchanged.
if (!existsSync(source)) {
  throw new Error(`Missing committed illustration: ${source}`);
}

mkdirSync(dirname(output), { recursive: true });
copyFileSync(source, output);
console.log(`Copied ${source} -> ${output}`);

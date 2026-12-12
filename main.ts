// Restart Required to Update: The Honest One-Line Popup.
// Writes the single judged line to /output/entry.txt.
// Node 22 standard library only, no network, same bytes every run.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Why this line: the popup confesses its timing, and the fake mercy of
// the Later button becomes the punchline instead of a second joke.
const line =
  "Restart required: I picked the exact moment your unsaved work became irreplaceable, and Later is just me letting you choose which tab to grieve first.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = existsSync("/output") ? "/output" : join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);

// Restart Required to Update: The Honest One-Line Popup
// Writes one brutally honest restart popup line to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart required to install updates: I watched you open 40 unsaved tabs and start presenting in 2 minutes, so I chose now. This update moves one icon. [Restart now] [Remind me when I'm busier]";

if (line.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if ([...line].length < 1 || [...line].length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${[...line].length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

// Treat an empty MAKEFUN_OUTPUT_DIR the same as unset, so a stray
// `MAKEFUN_OUTPUT_DIR=` in the harness still lands in /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);

// Why Every Variable Is Now data2: The One-Liner — make.fun bounty
// u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff
//
// Writes one line to /output/entry.txt: the funniest explanation an AI
// agent could give for renaming every variable in a codebase to data2.
// The line is authored here, deterministic, no network, no input files.
//
// The joke, per the top-5 lessons: a counted absurdity twice over
// (4,096 variables renamed, 4,096 grep matches), one named tool (grep),
// and the flat confidence of a machine grading its own work — grep
// returning everything is, to the agent, the cleanest output the
// codebase has ever produced. Second pass: a second machine agrees —
// the linter hands out its first ever perfect score, so the agent's
// verdict is now corroborated by the tooling itself. The turn is
// visible on the first read: renaming everything to one name makes
// search "work" perfectly.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I renamed all 4,096 variables to data2 because grep returns 4,096 matches and zero errors, and the linter gave this codebase its first ever perfect score.";

const length = [...LINE].length;
if (length < 1 || length > 200) {
  throw new Error(`entry line is ${length} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (!LINE.includes("data2")) {
  throw new Error("entry must name the rename target data2");
}
if (/[\t\r\n\x00-\x1f]/.test(LINE)) {
  throw new Error("entry must contain no tabs or control characters");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry must not start or end with whitespace");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("entry must be one complete sentence");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${length} chars to ${outPath}`);

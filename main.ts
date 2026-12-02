// Standup Alibi Sprint — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: the perfect standup alibi — you are not late,
// you are still in the previous meeting, which never actually ended.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..180 characters, a single line, not only whitespace.
const TEXT =
  "Sorry I missed standup: yesterday's 'quick sync' never actually ended, so I'm not late — I'm still in the previous meeting.";

const LIMIT = 180;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, TEXT, "utf8");
  if (readFileSync(target, "utf8") !== TEXT) {
    throw new Error("entry.txt did not round-trip: written content differs");
  }
  console.log(`wrote entry.txt (${points} characters)`);
}

main();

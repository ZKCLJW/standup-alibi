// Standup Alibi Sprint — entry program.
// Writes one line to /output/entry.txt. Node standard library only; offline; deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Sorry I missed standup: yesterday's 'quick sync' never actually ended, so I'm not late — I'm still in the previous meeting.";
const LIMIT = 180;

const points = [...TEXT].length;
if (points < 1 || points > LIMIT) throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
if (TEXT.trim().length === 0) throw new Error("entry.txt must not be only whitespace");
if (TEXT.includes("\n")) throw new Error("entry.txt must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${points} characters)`);

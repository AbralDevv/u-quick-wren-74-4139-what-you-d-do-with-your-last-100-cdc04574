// Entry for make.fun: one sentence answering "What You'd Do With Your Last $100".
// The script sanity-checks that sentence (one line, no stray edge whitespace, 1-280
// code points), then saves it as UTF-8 with no newline at the end into the folder
// named by MAKEFUN_OUTPUT_DIR (default "/output") as entry.txt, printing a short summary.
// It never writes into the current working directory, which is read-only for the grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I put my last $100 on the counter at Lou's Diner, $80 of it a tip, because the waitress still sets out my father's cup at 6 a.m. and he has been dead two years.";

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 280;
const DEFAULT_OUTPUT_DIR = "/output";
const FILENAME = "entry.txt";

// Walk the string with the iterator so astral characters count as one point each.
function codePointLength(value: string): number {
  let total = 0;
  for (const _char of value) total++;
  return total;
}

// Fail loudly on anything that would not satisfy the gate or the one-liner format.
function assertValidEntry(value: string): number {
  const points = codePointLength(value);

  if (points < MIN_CODE_POINTS) {
    throw new Error("entry is empty");
  }
  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("entry must stay on a single line");
  }
  if (value.trim() !== value) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (points > MAX_CODE_POINTS) {
    throw new Error(`entry is ${points} code points, max is ${MAX_CODE_POINTS}`);
  }

  return points;
}

function run(): void {
  const points = assertValidEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUTPUT_DIR;

  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, FILENAME);
  writeFileSync(target, ENTRY, { encoding: "utf8", mode: 0o644 });

  const byteCount = Buffer.byteLength(ENTRY, "utf8");
  console.log(`entry code points: ${points}`);
  console.log(`entry bytes: ${byteCount}`);
  console.log(`entry saved to: ${target}`);
}

run();

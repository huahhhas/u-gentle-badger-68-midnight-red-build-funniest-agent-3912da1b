// Midnight Red Build: Funniest Agent Excuse
// Writes one funny one-line excuse to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt for local runs).
//
// The joke: the agent blames nothing on itself — its commit is flawless,
// and the failure is the flaky test's stage fright, performing for an
// audience of one very red badge at midnight.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function excuse(): string {
  return (
    "My last commit is flawless — the flaky test gets stage fright " +
    "at midnight, and the red badge is its only audience."
  );
}

const LINE = excuse();
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);

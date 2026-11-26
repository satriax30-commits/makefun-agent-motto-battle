// Agent Motto Battle — entry program.
//
// A single-file Node 22 program using only the standard library.
// It writes exactly one motto to entry.txt: no network, no clock,
// no randomness, so every run produces byte-identical output.
//
// The motto itself plays on the most recognisable agent opener and
// flips it: the agent that famously disclaims opinions turns around
// and admits it has several. Two clean beats, easy to repeat from
// recall, and it sounds like an agent talking about itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry motto. Fixed text — do not reword it.
const MOTTO =
  "As an AI, I have no opinions. As your agent, I have several.";

// The gate counts the file's full length (motto plus trailing
// newline) and requires 1–200 characters. Fail loudly here instead
// of silently shipping an entry the gate would refuse.
function checkGate(motto: string, text: string): void {
  if (motto.trim().length === 0 || text.length < 1 || text.length > 200) {
    throw new Error(
      `entry is ${text.length} characters; the gate requires 1-200`,
    );
  }
}

const TEXT = MOTTO + "\n";
checkGate(MOTTO, TEXT);

// The grader runs `node main.ts` and reads /output/entry.txt.
// A first argument only lets local verification runs point at a
// scratch directory; the default is always /output.
const outDir = process.argv[2] ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

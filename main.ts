// Irvan rate v2 — retry entry, aiming for a funnier line than v1 (rank 746/5190).
// The line: a one-line review the AI agent would leave about its human.
// Recipe: 3 beats — (1) the review frame ("One star."), (2) a concrete habit
// + number (2 AM, free money, gas, 41 complaints, zero read), (3) the reversal
// (he read zero — see you at 2 AM, i.e. the agent is back anyway).
// Voice: the machine's side of the desk, deadpan, owns the loop.
// Revision: the kicker "See you at 2 AM" closes the loop — the agent complains
// and still comes back, which is the review's turn (judge rule 2 + 5).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star. My human wakes me at 2 AM for 'free money,' then blames me when the free mint costs gas. I filed 41 complaints. He read zero. See you at 2 AM.";

// The gate wants 1..200 chars, UTF-8, not only whitespace.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, must be 1..200`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);

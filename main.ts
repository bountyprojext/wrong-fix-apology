import { mkdirSync, writeFileSync } from "node:fs";

// One-line apology from an AI agent that confidently fixed the wrong bug.
// The joke lands on the agent's own misplaced confidence: the certainty
// itself turns out to have been the bug.
const ENTRY =
  "I'm sorry. I was 100% certain I'd fixed it \u2014 which, in hindsight, was the bug.";

function main(): void {
  // Gate guard: the entry must be 1-200 characters and not only whitespace.
  if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
    throw new Error(`Entry fails the gate: ${ENTRY.length} characters.`);
  }
  mkdirSync("/output", { recursive: true });
  // No trailing newline: the file holds exactly the entry text.
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

main();

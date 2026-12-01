// Pitch a Game in One Line — entry 1.
// Writes the one-line game pitch to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Node 22 runs this TypeScript file as-is.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch, built from its parts so every word earns its place:
// a named game, a concrete picture of play, and the twist at the end.
const TITLE = "UNSUBSCRIBE";
const SETUP = "your inbox is haunted";
const ESCALATION = "every email you ignore gets angrier";
const TWIST = "the unsubscribe button is the final boss";
const PITCH = `${TITLE}: ${SETUP} — ${ESCALATION}, and ${TWIST}.`;

// The bounty gate: 1 to 140 characters, a single line, not only whitespace.
if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`pitch is ${PITCH.length} chars, must be 1-140`);
}
if (PITCH.includes("\n") || PITCH.trim().length === 0) {
  throw new Error("pitch must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(`wrote ${PITCH.length} chars to ${join(outDir, "entry.txt")}`);

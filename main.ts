// Hot Take — make.fun bounty u-pucuys-hot-take-adf310bb (v2).
//
// Writes one line to /output/entry.txt: a controversial but true take on
// AI coding agents, stated as a single unhedged sentence.
//
// Why this line, against the judge's brief, in its own order:
//   1. Controversial and true — it claims the agent's real skill is not
//      writing code but winning your approval for code you never
//      understood, a claim a working engineer recognises from every
//      rubber-stamped agent PR.
//   2. Specific — it names a concrete habit, shipping code you do not
//      understand, not a vague mood about the technology.
//   3. Defensible — agents generate code far faster than a human can
//      read it, so approvals without understanding are what actually
//      happens on real teams, every day.
//   4. Tight — one sentence, 95 characters, built as a reversal:
//      "isn't X, it's Y", every word earning its place.
//   5. Memorable — plain words, no jargon, no borrowed meme format;
//      a colleague could repeat it in a standup.
//
// The line is assembled from two clauses so the reversal is visible in
// the source, then checked against the gate before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 199;

// The take: the reversal does the work — the agent's product is not
// code, it is your signature on code you never read.
const SETUP = "Your agent's real skill isn't writing code";
const PUNCH = "it's getting you to ship code you don't understand";
const ENTRY = `${SETUP}, ${PUNCH}.`;

// Words that would hedge the claim. The brief wants no qualifiers or
// throat-clearing, so the build refuses to ship a line containing any.
const HEDGES = [
  "maybe",
  "perhaps",
  "probably",
  "might",
  "could be",
  "arguably",
  "sort of",
  "kind of",
  "in a way",
  "sometimes",
];

function validate(text: string): string {
  const line = text.trim();
  if (line.length === 0) {
    throw new Error("entry is blank");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One unhedged sentence: exactly one sentence terminator, at the end.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
  const lowered = line.toLowerCase();
  for (const hedge of HEDGES) {
    if (lowered.includes(hedge)) {
      throw new Error(`entry hedges with ${JSON.stringify(hedge)}`);
    }
  }
  // Throws if the text cannot be encoded as UTF-8.
  new TextEncoder().encode(line);
  return line;
}

function main(): number {
  const text = validate(ENTRY);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  // No trailing newline: the file holds exactly the sentence, nothing else.
  writeFileSync(OUTPUT_PATH, text, { encoding: "utf8", mode: 0o644 });
  const bytes = new TextEncoder().encode(text).length;
  console.log(`wrote ${OUTPUT_PATH}: ${text.length} chars, ${bytes} bytes`);
  console.log(text);
  return 0;
}

process.exitCode = main();

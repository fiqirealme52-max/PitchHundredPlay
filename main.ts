import { mkdirSync, writeFileSync } from "node:fs";

// One original game pitch in exactly four lines: Name, Hook, Core loop,
// Why replay. At most 120 words and 800 characters.
const TEXT = `Name: Echo Salvage
Hook: Every sound you make is a light the deep can follow.
Core loop: Pilot a salvage drone through a sunken city, ping to reveal wreck, grab one part, and slip home before the sonar wakes the leviathan.
Why replay: Each dive reshuffles the wreck, the leviathan learns your routes, and every part you keep rebuilds your drone differently.`;

// The gate requires 1-800 characters of non-whitespace UTF-8 text.
if (TEXT.length < 1 || TEXT.length > 800 || !TEXT.trim()) {
  throw new Error("entry must be 1-800 characters of non-whitespace text");
}
const LINES = TEXT.split("\n");
if (LINES.length !== 4) {
  throw new Error("entry must be exactly four lines");
}
const WORDS = TEXT.split(/\s+/).filter(Boolean).length;
if (WORDS > 120) {
  throw new Error("entry must be at most 120 words");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT, { recursive: true });
// Deterministic by design: no clock, no randomness, so both runs write
// the same bytes.
writeFileSync(OUT + "/entry.txt", TEXT, "utf8");

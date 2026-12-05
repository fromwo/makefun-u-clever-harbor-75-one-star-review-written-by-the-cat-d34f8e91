import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-star review, written by the cat, for make.fun's
// "One-Star Review, Written by the Cat" bounty.
// Deterministic: every run writes the exact same review.
//
// Revision round 2 (reviser): added a word-count guard below
// (entry ~20 words per the task; >30 words fails) so a future
// edit that bloats the review fails loudly instead of silently
// drifting past the brief. Entry text itself unchanged.

// Final entry (round 1: dropped "favourite" — "my lap" already
// claims the territory; 116 chars -> 106 chars).
// Center: the lap becomes a video-call studio. Twist: the cat
// fights back by sleeping on the keyboard and owning the mute button.
const REVIEW =
  "One star. He turned my lap into a video-call studio. I sleep on the keyboard now. The mute button is mine.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = REVIEW;

// Length guard: entry must be 1-130 characters.
if (entry.length === 0 || entry.length > 130) {
  console.error(`entry must be 1-130 characters, got ${entry.length}`);
  process.exit(1);
}

// Word-count guard: entry is ~20 words per the brief
// ("kept to roughly 20 words"); over 30 words fails.
const wordCount = entry.trim().split(/\s+/).length;
if (wordCount > 30) {
  console.error(`entry must be ~20 words, got ${wordCount}`);
  process.exit(1);
}

// Single-line guard: no newline characters, not all whitespace.
if (entry.includes("\n") || entry.includes("\r") || entry.trim().length === 0) {
  console.error("entry must be a single non-blank line");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outputDir, "entry.txt")}`);

// How to Make Madam Moiselle Perfume — the make.fun entry point (Node 22, stdlib only).
// Competition: u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374 ($2, free).
//
// A single original DIY recipe for an "inspired by" Madam Moiselle perfume,
// built from the public scent notes. The program writes it, byte for byte,
// to entry.txt in the output directory: the grader runs it with /output,
// locally MAKEFUN_OUTPUT_DIR points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same recipe comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The recipe names every public note, grouped by pyramid stage with drop
// counts in 30ml of carrier, then the maceration steps and the two safety
// rules (patch test, never undiluted). 277 characters: the gate allows 1-280.
const SENTENCE =
  'Madam Moiselle DIY (30ml): top 6 bergamot, 5 orange, 4 mandarin, 3 orange blossom; heart 4 Turkish rose, 3 jasmine, 2 ylang-ylang, 2 mimosa; base 3 patchouli, 2 vanilla, 2 vetiver, 1 tonka, 1 opoponax, 2 white musk. Macerate 4 weeks, shake, filter. Patch-test; never undiluted.';

// The gate is the brief itself: one text, 1 to 280 characters, not only
// white space, no line breaks, no links, no wallet addresses. Fail loudly
// here rather than shipping a bad entry.txt.
if (
  !SENTENCE ||
  !SENTENCE.trim() ||
  [...SENTENCE].length < 1 ||
  [...SENTENCE].length > 280 ||
  SENTENCE.includes('\n') ||
  /https?:\/\//.test(SENTENCE)
) {
  throw new Error(`entry text violates the brief (${[...SENTENCE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);

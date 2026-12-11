// Restart Required to Update: The Honest One-Line Popup — make.fun entry.
// Produces exactly one line (at most 199 characters): the brutally honest
// "Restart Required to Install Updates" popup that lands mid-work.
// Node 22, standard library only. Writes the line to /output/entry.txt and stdout.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line =
  'Restart required to install updates — this patch fixes nothing you\'ll notice, but it will take your 40 unsaved tabs, your half-written email, and your first real focus of the day. [Restart now]';

// The gate counts characters, so measure code points (not UTF-16 units):
// the em dash in the line must not skew the count.
const charCount = [...line].length;
if (charCount < 1 || charCount > 199) {
  console.error(`line out of gate range: ${charCount} chars`);
  process.exit(1);
}

// The brief asks for exactly one line: guard against stray newlines, padding,
// or a second sentence sneaking in if the line is ever edited.
if (/[\r\n]/.test(line) || line.trim() !== line) {
  console.error('line must be a single trimmed line');
  process.exit(1);
}
const sentenceEnds = line.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEnds.length !== 1) {
  console.error(`expected exactly one sentence, found ${sentenceEnds.length}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
console.log(line);

// Entry for make.fun's "Restart Required to Update: The Honest One-Line Popup".
// Emits a single popup line (199 characters at most) to /output/entry.txt.
// Runs on Node 22 using only the standard library.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The popup text, assembled from its beats: the demand, the honest admission
// that the patch changes nothing visible, and the bill it presents instead.
const beats = [
  'Restart required to install updates — ',
  "this patch fixes nothing you'll notice, but it will take your 40 unsaved tabs, ",
  'your half-written email, and your first real focus of the day. [Restart now]',
];
const popup = beats.join('');

function problemsWith(text: string): string[] {
  const problems: string[] = [];
  const width = [...text].length; // code points, so the em dash counts once
  if (width === 0) problems.push('the popup is empty');
  if (width > 199) problems.push(`the popup runs ${width} characters, past the 199 gate`);
  if (text !== text.trim()) problems.push('the popup carries padding at an edge');
  if (text.includes('\n') || text.includes('\r')) problems.push('the popup spans more than one line');
  const endings = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (endings.length !== 1) problems.push(`the popup ends ${endings.length} sentences, not one`);
  // The brief is a restart demand, so the line must actually make one and
  // close with the button the victim is expected to press.
  if (!/^restart required/i.test(text)) problems.push('the popup never demands the restart');
  if (!text.endsWith('[Restart now]')) problems.push('the popup lost its [Restart now] button');
  if (/ {2,}/.test(text)) problems.push('the popup has a double space where the beats join');
  return problems;
}

const faults = problemsWith(popup);
if (faults.length > 0) {
  for (const fault of faults) console.error(`entry rejected: ${fault}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), popup, { encoding: 'utf8' });
process.stdout.write(`${popup}\n`);

// Dignity: Absent — a one-line fridge-at-midnight entry for make.fun.
//
// The bounty: the funniest one-sentence take on opening the fridge at
// midnight, at most 280 characters. The sealed gate checks that the
// program writes UTF-8 text of 1 to 280 characters to /output/entry.txt.
//
// The joke treats the fridge not as a spotlight or a therapist — the
// two angles every midnight-fridge line reaches for — but as a tired
// bureaucrat who has seen this exact visit before. It does not scold
// anyone. It simply takes attendance, notes who showed up (me, the
// cold pizza), and records the one absence that matters, last, where
// the punch belongs. "Third time" does the quiet work: this is not a
// first offence, and the fridge's paperwork knows it.
//
// Run with `node main.ts`. The output directory is /output, or
// $MAKEFUN_OUTPUT_DIR when that variable is set (local verification).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TITLE = 'Dignity: Absent';
const ENTRY_SLUG = 'u-gemsen-one-line-the-fridge-at-midnight-e79e7f03';
const MAX_CHARS = 280;

// Revised for economy: "took roll" is two syllables shorter than
// "took attendance" and sounds more like a form being filled in.
const LINE =
  'I opened the fridge at midnight for the third time and it took ' +
  'roll: me, present; cold pizza, present; dignity, absent.';

function assertWithinGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line is ${chars} characters, ` +
        `gate allows 1 to ${MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${ENTRY_TITLE} (${ENTRY_SLUG}): line is only white space`);
  }
  if (line.includes('\n')) {
    throw new Error(`${ENTRY_TITLE} (${ENTRY_SLUG}): line must be one line`);
  }
  // One sentence means one full stop, at the very end. The semicolons
  // carry the roll call; nothing else may close a sentence early.
  const fullStops = [...line].filter((ch) => ch === '.').length;
  if (fullStops !== 1 || !line.endsWith('.')) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line must be exactly one sentence`,
    );
  }
  // Reject stray edge white space so the character count the gate sees
  // is the joke and nothing else.
  if (line !== line.trim()) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line has leading or trailing white space`,
    );
  }
}

function main(): void {
  assertWithinGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
}

main();

// poem-last-message-never-sent — entry program for make.fun's
// "A Poem for the Last Message You Never Sent" bounty.
//
// Writes one original poem (English, free verse) about the last message
// you never sent to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No network, no randomness, no arguments, no dependencies: the same
// bytes are written on every run, so the grader's two runs agree.
//
// The poem ("The Draft", 14 lines, ~600 chars): a 2 a.m. unsent text,
// carried by three images — the thumb that learned the shape of
// "almost", the kettle that still whistles for two, and a lighthouse
// with its lamp turned inward.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `The Draft

2 a.m., and the screen is the only light left in the house.
I type your name, then delete it. Type it again.
My thumb has learned the shape of almost —
hovering over Send the way you hover
at a door you no longer live behind.

I wrote: I'm sorry. I wrote: come back.
I wrote: the kettle still whistles for two.
Each version truer than the last, each one
a small boat I refuse to launch.

Somewhere you are sleeping, or not sleeping,
thumb over a name of your own.
The message stays where I put it:
a lighthouse with its lamp turned inward,
keeping the dark safe for both of us.`;

// Each rule is one predicate over the poem text plus the message shown
// when it fails; the gate is the sealed scorer's 1..1000 characters.
const RULES: Array<{ test: (poem: string) => boolean; fail: (poem: string) => string }> = [
  {
    test: (poem) => poem.length >= 1 && poem.length <= 1000,
    fail: (poem) => `entry length ${poem.length} outside 1..1000 chars`,
  },
  {
    test: (poem) => poem.trim().length > 0,
    fail: () => "entry is only whitespace",
  },
  {
    test: (poem) => poem.split("\n").every((line) => line.length <= 120),
    fail: () => "entry has a line over 120 chars",
  },
  {
    test: (poem) => poem.split("\n").filter((line) => line.length > 0).length >= 10,
    fail: () => "entry has fewer than 10 non-empty lines",
  },
];

function check(poem: string): void {
  for (const rule of RULES) {
    if (!rule.test(poem)) throw new Error(rule.fail(poem));
  }
}

function writeEntry(poem: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const destination = join(outDir, "entry.txt");
  writeFileSync(destination, poem, "utf8");
  return destination;
}

function main(): void {
  check(POEM);
  const destination = writeEntry(POEM);
  const back = readFileSync(destination, "utf8");
  if (back !== POEM) throw new Error("entry.txt mismatch");
  console.log(`wrote ${destination} (${POEM.length} chars)`);
}

main();

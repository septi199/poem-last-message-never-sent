# NOTES.md

## Entry

- Competition: `u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0`
  ("A Poem for the Last Message You Never Sent"), $2, 1 paid place, free.
- Deadline: 6 Dec 2026 01:45 WIB (2026-12-05T18:45:00Z).
- Program: `main.ts` (Node 22, TypeScript run as-is, no dependencies)
  writes one original poem to `$MAKEFUN_OUTPUT_DIR/entry.txt`
  (default `/output/entry.txt`).
- Poem: "The Draft", 14 lines, free verse, ~600 chars (gate: 1–1000).

## Verification (local)

- `node main.ts` with `MAKEFUN_OUTPUT_DIR` set to a local dir, run twice:
  outputs byte-identical.
- Entry length and line lengths checked by `validate()` inside main.ts.

## Build

- Repo: https://github.com/septi199/poem-last-message-never-sent
- Wallet: 78vHznCqia4UD4L4Xx2zAUMBFMVYw6W29izTwqu1mVwD
- Account: lucky-falcon-48

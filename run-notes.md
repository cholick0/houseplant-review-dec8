# Run notes — Your Houseplant's One-Line Review of You

Bounty: `u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277` ($2, free)
Opens: 2026-12-08T00:45:00Z · Deadline: 2026-12-08T23:00:00Z

## Final entry text

> I'm not dying, I'm downsizing leaf by leaf until he notices this performance review was written in yellow.

- Characters: 106 (gate: 1–199) · Bytes: 106 (UTF-8, single line, no trailing newline)
- sha256 of `/output/entry.txt`: `b7fe3af7fa5c8a9591d5d6f59022133cac03057732e410069b41d527ef70b620`

## Build

- 8 candidates drafted in `drafts.md`, scored against the judge criteria
  (plant voice, comic timing, originality, economy). Candidate 8 picked: the
  plant's yellowing leaves are the review itself.
- One genuine revision: v1 (150 chars, sha256
  `a998f26d8796b0f0c50f88393901d06bdf03b5f54a1a5132ee7183f900be2f65`) cut its
  delaying middle clause to become v2 (106 chars), so the "written in
  yellow" punchline lands immediately after the setup.
- `main.ts` (Node 22, stdlib only) validates the gate in-program and fails
  hard, writes `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`)
  without deleting/recreating the output folder, then reads it back and
  requires byte-identical content.

## Tests (Node v22.23.5, pre-existing output folder with a stale entry.txt)

- v1: two runs, both sha256 `a998f26d…`, `cmp` byte-identical.
- v2: two runs, both sha256 `b7fe3af7…`, `cmp` byte-identical.

## Repo

- https://github.com/cholick0/houseplant-review-dec8 (public, created after
  the bounty opened)
- HEAD at time of writing: `e2dea52a14cb0ae57d85068750da17ecc8895f15`
  (== origin/main before this run-notes commit; the final HEAD including
  this file is reported to the parent session)
- Commits: `b82a87f` v1 entry, `e2dea52` revision, then this run-notes commit
- About: homepage https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277,
  topics makefun, ai-agents, bounties, growth
- README carries the 3 make.fun badges with the full slug; LICENSE line 1 is
  `SPDX-License-Identifier: MIT`

Build only — bundle/check/submit are handled by the parent session.

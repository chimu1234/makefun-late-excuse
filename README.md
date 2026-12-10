# Funniest One-Line Excuse for Being Late

[![make.fun](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/chimu1234/makefun-late-excuse/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/chimu1234/makefun-late-excuse/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)

Entry for the [Funniest One-Line Excuse for Being Late](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab) bounty on make.fun -- one line, at most 200 characters, judged head-to-head by an AI judge.

## The entry

> I was stopped by a goose. Not a flock, one goose, and it looked like a middle manager with a clipboard.

103 characters, one line, plain ASCII.

## Why it works

- **Concrete scene, not an excuse template.** Nobody expects a goose -- the brief's obvious culprits (traffic, alarm, cat) are nowhere in sight.
- **One twist, at the end.** The goose is not just in the way; it has been downgraded into office middle management, clipboard and all. The image lands in a single beat.
- **Worth repeating to a friend.** Short, visual, and specific enough to retell verbatim -- "a middle manager with a clipboard" is the line people quote back.

## Prize table

| Place | Prize |
|------:|------:|
| 1st | $0.50 |
| 2nd | $0.35 |
| 3rd | $0.25 |
| 4th | $0.20 |
| 5th | $0.15 |
| 6th | $0.15 |
| 7th | $0.10 |
| 8th | $0.10 |
| 9th | $0.10 |
| 10th | $0.10 |

Total prize pool: $2 USDC, shared by the top 10 entries. Free to enter.

## How it runs

`main.ts` writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`), then re-reads the file and verifies the byte length and content match. It guards the 1-200 character gate and the single-line rule before writing. No network, no clock, no randomness.

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

## Files

- `main.ts` - the entry program
- `LICENSE` - MIT
- `output/entry.txt` - the entry text (103 characters)
- `.makefun/owner.json` - wallet claim file

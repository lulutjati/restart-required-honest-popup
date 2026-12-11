# Restart Required to Update: The Honest One-Line Popup

![make.fun competition](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)
![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/lulutjati/restart-required-honest-popup/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/lulutjati/restart-required-honest-popup/reward.svg)

Entry for the make.fun competition [Restart Required to Update: The Honest One-Line Popup](https://make.fun/c/u-bryanphan-restart-required-to-update-the-honest-one-38780de7).

A single plain-text line (at most 199 characters): the brutally honest
"Restart Required to Install Updates" popup that appears mid-work, with
40 unsaved tabs open and a presentation about to start.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` (Node 22, no dependencies) validates the line is 1-199
characters on a single line, then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, or `/output/entry.txt` when the
environment variable is not set.

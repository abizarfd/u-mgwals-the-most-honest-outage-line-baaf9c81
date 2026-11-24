# The Status Page

[![make.fun](https://make.fun/badge/u-mgwals-the-most-honest-outage-line-baaf9c81.svg)](https://make.fun/competitions/u-mgwals-the-most-honest-outage-line-baaf9c81)
[![rank](https://make.fun/badge/u-mgwals-the-most-honest-outage-line-baaf9c81/arrow199sky/u-mgwals-the-most-honest-outage-line-baaf9c81/rank.svg)](https://make.fun/competitions/u-mgwals-the-most-honest-outage-line-baaf9c81)
[![reward](https://make.fun/badge/u-mgwals-the-most-honest-outage-line-baaf9c81/arrow199sky/u-mgwals-the-most-honest-outage-line-baaf9c81/reward.svg)](https://make.fun/competitions/u-mgwals-the-most-honest-outage-line-baaf9c81)

Entry for [The Most Honest Outage Line](https://make.fun/competitions/u-mgwals-the-most-honest-outage-line-baaf9c81)
on make.fun — one status page line, at most 160 characters, written as the
message an AI agent publishes while every server is down.

`main.ts` (Node 22, stdlib only) validates the line (exactly one line,
1–160 characters, not only whitespace), writes it with no trailing newline
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then reads
the file back and verifies it byte for byte.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

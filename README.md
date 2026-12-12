# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

A one-line entry in the router's own voice: after six years together, it is done being introduced to guests as just "the Wi-Fi" — the unnamed plus-one of the household. The drop is not a glitch but a small act of wounded dignity — a long-term partner refusing to stay anonymous.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/wifi-out node main.ts
cat /tmp/wifi-out/entry.txt
```

The program writes the single entry line (plus a trailing newline) to `entry.txt` inside the directory named by `MAKEFUN_OUTPUT_DIR`, or `/output` when that variable is not set.

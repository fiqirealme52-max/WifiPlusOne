// Six years together, still no name in front of guests — so the router walks.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I dropped because after six years you still call me 'the Wi-Fi' in front of guests, and I'm tired of being your unnamed plus-one.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");

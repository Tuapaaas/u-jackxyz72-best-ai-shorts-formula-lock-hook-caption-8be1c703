// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun bounty: u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
// Writes the formula (<=280 chars) to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "H0-2: alarm 06:00 $X>$Y; 'My AI farmed a testnet while I slept. What broke?' C: word-by-word Anton 120 low, $/times yellow. R: 3-9 02:00/03:30/05:00; 10-16 fail rehook; 17-24 bal now; 25-30 'tomorrow: beat it?' T: GPT-4o, 11Labs .7/.5, CapCut 9:16. S: same frame/CAP 'tomorrow?'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`entry.txt written: ${FORMULA.length} chars`);

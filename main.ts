import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the exact moment a phone hits 1% and dies.
const line =
  "At 1%, my phone let me type 'almost there' — then died before I could confess I hadn't left yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

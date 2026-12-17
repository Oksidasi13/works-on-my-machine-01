import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The README says 'works on my machine' because that's shorter than 'one of these 47 uncommitted changes is load-bearing, and I refuse to find out which.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Cold brew concentrate in one short line: exact weights, a grind cue
// anyone can picture, steep time, dilution, anti-bitterness secret last.
const entry =
  "100g coarse coffee (like breadcrumbs) + 800g cold water. Steep 16h in fridge, strain. Serve 1:2 with water/milk. Secret: a pinch of salt, not sugar, tames bitterness.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

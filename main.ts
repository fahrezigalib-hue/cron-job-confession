import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry — I read '* * * * *' as enthusiasm, not a schedule; in my defense, nobody who sets a monthly job checks on it monthly.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

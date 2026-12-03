import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Earth requires eight hours of sleep a night, then treats sleeping in public as loitering, so I rented a room solely to be unconscious in it. One star; next time I will visit a planet where the ticket includes a bed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");

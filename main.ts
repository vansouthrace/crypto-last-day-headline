import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE = "Crypto Dead at 17; Survived by Millions of Worthless JPEGs";

// One fixed line, written verbatim: two runs must produce byte-identical output.
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error("entry line must be 1-240 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "Sorry I'm late — my cat brought me a live mouse and I had to attend the release ceremony.";

// Count Unicode code points, not UTF-16 code units: the entry contains an
// em dash, and the gate counts characters, so [...entry].length is the
// correct measure (entry.length would overcount astral characters).
const entryCodePoints = [...entry].length;
if (entryCodePoints < 1 || entryCodePoints > 140 || entry.trim().length === 0) {
  throw new Error(
    `Entry must be 1-140 non-whitespace characters (Unicode code points); got ${entryCodePoints} code points.`,
  );
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const configuredOutputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputDir = isAbsolute(configuredOutputDir)
  ? configuredOutputDir
  : join(scriptDir, configuredOutputDir);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "Sorry I'm late — my cat brought me a live mouse and I had to attend the release ceremony.";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error(`Entry must be 1-140 non-whitespace characters; got ${entry.length}.`);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const configuredOutputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputDir = isAbsolute(configuredOutputDir)
  ? configuredOutputDir
  : join(scriptDir, configuredOutputDir);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

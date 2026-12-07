import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

// The printer turns career anxiety into a paper jam.
const joke =
  "The printer asked for a reason before jamming, so I typed 'career development' and it released my résumé one page at a time.";

if (
  [...joke].length < 1 ||
  [...joke].length >= 200 ||
  joke.trim().length === 0 ||
  /[\r\n]/.test(joke) ||
  !joke.endsWith(".") ||
  (joke.match(/\./g) ?? []).length !== 1
) {
  throw new Error("The joke must be one non-blank line under 200 characters, ending in exactly one full stop.");
}

const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
await mkdir(outputDir, { recursive: true });
await writeFile(resolve(outputDir, "entry.txt"), `${joke}\n`, "utf8");

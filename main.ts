import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// News Image entry (make.fun bounty "news-image-20261128"):
// Copies the pre-made 1024x1024 image (entry.png, held in this repo) to the
// grader output directory as /output/entry.png (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same entry.png bytes are copied on every run, so both
// runs write byte-identical output. No network, no randomness, no clock,
// no wall-clock reads — the output depends only on the bundled entry.png.
// If entry.png is missing the program fails loudly instead of writing a
// partial or empty output.

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const srcPath = join(repoRoot, "entry.png");
const destPath = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });

try {
  copyFileSync(srcPath, destPath);
} catch (err) {
  console.error(`news-image entry: cannot copy ${srcPath} -> ${destPath}: ${(err as Error).message}`);
  console.error("news-image entry: entry.png is missing from the repo — refusing to write output.");
  process.exit(1);
}

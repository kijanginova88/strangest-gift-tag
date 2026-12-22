// The Strangest Gift Tag Under the Christmas Tree
// Writes one fictional gift tag (<= 120 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the gift has been silently circulating for years, and this
// year's tag is the moment someone finally admits it in writing.
const tag =
  "To: Uncle Ray — the fruitcake you regifted us in 2019. It's yours again. The tag inside says so.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), tag + "\n", { mode: 0o644 });
console.log(`wrote entry.txt (${tag.length} characters)`);

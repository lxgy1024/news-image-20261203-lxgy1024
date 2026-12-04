// news-image-20261203: writes one image summing up the world news of
// Thursday 3 December 2026 to /output/entry.png.
//
// The program runs with no network, so the finished picture ships in the
// repository as entry.png and this program simply copies it to the output
// directory. Running it twice therefore writes exactly the same bytes.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.png");
copyFileSync(source, target);
const bytes = statSync(target).size;
console.log(`wrote ${target} (${bytes} bytes)`);

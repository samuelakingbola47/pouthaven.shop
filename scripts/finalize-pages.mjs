import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const preferred = [
  ".vercel/output/static/pouthaven.shop/index.html",
  "dist/client/index.html",
];

const index = preferred.find((path) => existsSync(path));
if (!index) {
  console.error("[pages] No index.html found after the GitHub Pages build.");
  process.exit(1);
}

const source = dirname(index);
const out = "pages-out";
cpSync(source, out, { recursive: true });
writeFileSync(join(out, ".nojekyll"), "");
if (!existsSync(join(out, "404.html"))) cpSync(index, join(out, "404.html"));
mkdirSync(out, { recursive: true });
console.log(`[pages] static site ready in ${out} (from ${source})`);

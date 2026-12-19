import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync, rmSync } from "node:fs";

const hold = ".pages-hold";
const parked = ["index.html", "404.html"];

mkdirSync(hold, { recursive: true });
for (const file of parked) {
  if (existsSync(file)) renameSync(file, `${hold}/${file}`);
}

const build = spawnSync("node", ["scripts/with-app-env.mjs", "vite", "build"], {
  env: { ...process.env, GITHUB_PAGES: "1" },
  stdio: "inherit",
});

if ((build.status ?? 1) !== 0) {
  for (const file of parked) {
    if (existsSync(`${hold}/${file}`) && !existsSync(file)) renameSync(`${hold}/${file}`, file);
  }
  process.exit(build.status ?? 1);
}

const finalized = spawnSync("node", ["scripts/finalize-pages.mjs"], { stdio: "inherit" });
rmSync(hold, { recursive: true, force: true });
process.exit(finalized.status ?? 1);

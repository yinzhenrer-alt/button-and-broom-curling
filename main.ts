// Button & Broom — Node 22 entry point for the make.fun curling bounty.
// Copies the static game and its screenshots into the output directory and
// writes dossier.json with the vendored make.fun library, exactly as the
// scorer will rebuild it. No network access and no dependencies.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader, MAKEFUN_OUTPUT_DIR is unset and output goes to /output.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(join(root, "game", "index.html"))) {
  throw new Error("game/index.html is missing");
}
mkdirSync(outDir, { recursive: true });
cpSync(join(root, "game"), join(outDir, "game"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// Caps from the bounty kit (kit.json dossier limits / scorer gate).
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(`Wrote ${join(outDir, "dossier.json")} (${dossier.length} chars).`);
console.log("Open game/index.html in a desktop browser to play offline.");

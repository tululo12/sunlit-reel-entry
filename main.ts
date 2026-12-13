// SUNLIT REEL — entry runner (Node standard library only).
// Copies the playable game and its screenshots into the output directory
// and writes a deterministic dossier describing the entry.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");

function listFiles(root: string): string[] {
  const found: string[] = [];
  const walk = (dir: string): void => {
    for (const name of readdirSync(dir).sort()) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else found.push(relative(root, full).split("\\").join("/"));
    }
  };
  walk(root);
  return found.sort();
}

function copyTree(from: string, to: string): void {
  if (!existsSync(from)) return;
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function main(): void {
  mkdirSync(outDir, { recursive: true });
  copyTree(join(here, "game"), join(outDir, "game"));
  copyTree(join(here, "screenshots"), join(outDir, "screenshots"));

  const gameFiles = listFiles(join(here, "game")).map((f) => "game/" + f);
  const shotFiles = existsSync(join(here, "screenshots"))
    ? listFiles(join(here, "screenshots")).map((f) => "screenshots/" + f)
    : [];

  const dossier = {
    title: "SUNLIT REEL",
    slug: "best-fishing-game-20261213-1200",
    genre: "fishing",
    summary:
      "Cast, hook on the bite and reel against a living tension meter " +
      "to complete a six-fish album across three sunny lagoon spots.",
    entry: "game/index.html",
    controls: [
      "Hold SPACE / press-and-hold: charge cast, release to throw",
      "SPACE on the !: hook the bite",
      "Hold to reel, release to cool the tension meter",
      "Arrow keys / A,D: move the boat",
      "ENTER: start or restart"
    ],
    screenshots: shotFiles,
    files: gameFiles.concat(shotFiles).sort()
  };
  writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
  console.log("SUNLIT REEL: wrote " + dossier.files.length + " files to " + outDir);
}

main();


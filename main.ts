// STARFALL HUNTER 星骸猎场 — make.fun best-open-world-game-20261224-0000 entry.
// Every purified starfall beast flips its ground from violet corruption to gold:
// terrain, weather and monsters change on the spot, and the map is won back one
// sword-stroke at a time. 12 beasts, 36 core upgrades, 5 biomes, 20 species,
// 60 landmarks, 48 quests, 32 achievements, endless mode.
// This program hands the game in: it copies game/ and screenshots/ beside this
// file to /output and writes /output/dossier.json with the vendored library.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryName = 'STARFALL HUNTER: purify a beast, flip its land gold';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(entryName + ' — dossier written');
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written: ' + err.message);
  process.exitCode = 1;
}

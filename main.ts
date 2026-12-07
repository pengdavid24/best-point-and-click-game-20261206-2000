// Emberwick Light entry (Node 22, standard library only): the game is this
// directory's game/ folder — plain static files a desktop browser loads
// offline, no library and no network request — and this program hands it in.
// It copies game/ and screenshots/ beside this file into the output directory
// and writes dossier.json, the summary the judge reads, with the vendored
// make.fun library.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(name: string): void {
  const from = join(repoRoot, name);
  const to = join(outDir, name);
  if (!existsSync(from)) return;
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree('game');
copyTree('screenshots');

// The scorer's own caps: only text_max_bytes shapes the bytes; the rest
// refuse an entry the scorer would refuse (more than 4 screenshots or one
// over 256 KiB; more than 993 files in game/ or 48 MiB of game files in all,
// or a path under game/ over 1000 bytes).
try {
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`dossier refused: ${err.message}`);
  console.error(refusalHints(outDir));
  process.exitCode = 1;
}

// When buildDossier refuses, name the likely culprits: the counts and sizes
// it caps, measured here so a local run says what to fix before submitting.
function refusalHints(dir: string): string {
  const lines: string[] = [];
  const shotsDir = join(dir, 'screenshots');
  if (existsSync(shotsDir)) {
    for (const name of readdirSync(shotsDir).sort()) {
      if (name.startsWith('.')) continue;
      const bytes = statSync(join(shotsDir, name)).size;
      if (bytes > 262144) lines.push(`  screenshots/${name} is ${bytes} bytes (max 262144)`);
    }
  }
  const gameDir = join(dir, 'game');
  if (existsSync(gameDir)) {
    let entries = 0;
    let total = 0;
    const walk = (rel: string): void => {
      for (const entry of readdirSync(join(gameDir, rel), { withFileTypes: true })) {
        entries += 1;
        const path = rel === '' ? entry.name : `${rel}/${entry.name}`;
        if (entry.isDirectory()) walk(path);
        else total += statSync(join(gameDir, path)).size;
      }
    };
    walk('');
    if (entries > 993) lines.push(`  game/ has ${entries} entries (max 993)`);
    if (total > 50331648) lines.push(`  game/ files come to ${total} bytes (max 50331648)`);
  }
  return lines.length > 0 ? lines.join('\n') : '  (no cap exceeded locally; check screenshot formats and names)';
}

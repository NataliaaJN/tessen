/** `pnpm build`: assembles dist/ (layers, tokens, reset, base, index, components) from src/. */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildStyles } from './lib/build.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const tokensPath = fileURLToPath(import.meta.resolve('@tessen-ui/tokens/tokens.css'));

const outputs = buildStyles({
  srcDir: `${root}src`,
  tokensCss: readFileSync(tokensPath, 'utf8'),
});

// Overwrite in place: deleting `dist/` makes a running dev server (Vite on Windows) stop
// watching it, so it would keep serving the old CSS until restarted.
for (const [file, content] of Object.entries(outputs)) {
  mkdirSync(dirname(`${root}dist/${file}`), { recursive: true });
  writeFileSync(`${root}dist/${file}`, content);
}
// Then drop what is no longer generated.
for (const entry of readdirSync(`${root}dist`, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  const file = relative(`${root}dist`, path).replaceAll('\\', '/');
  if (!(file in outputs)) rmSync(path);
}
console.log(`built ${Object.keys(outputs).join(', ')}`);

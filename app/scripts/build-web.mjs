import { cp, mkdir, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const appRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(appRoot, 'dist');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of ['index.html', 'manifest.webmanifest', 'sw.js']) {
  await cp(resolve(appRoot, file), resolve(output, file));
}
await cp(resolve(appRoot, 'icons'), resolve(output, 'icons'), { recursive: true });
console.log(`Built static beta in ${output}`);

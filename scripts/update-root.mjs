// Keep the repository-root GitHub Pages entry points in sync with the build.
import { copyFile, mkdir, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';

for (const folder of ['', 'journal']) {
  for (const name of await readdir(join('_site', folder))) {
    if (!name.endsWith('.html')) continue;
    const destination = join(folder, name);
    await mkdir(dirname(destination), { recursive: true });
    await copyFile(join('_site', destination), destination);
  }
}

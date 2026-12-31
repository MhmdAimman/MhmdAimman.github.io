import { cp, readdir, unlink } from 'node:fs/promises';

// GitHub Pages can publish main directly. Keep its files separate from the
// editable Vite entry points in src/ and static originals in public/.
const built = new Set(await readdir('dist/assets'));
await cp('dist', '.', { recursive: true });
for (const name of await readdir('assets')) {
  if (!built.has(name) && /-[\w-]{8}\.(js|css|woff2)$/.test(name)) {
    await unlink('assets/' + name);
  }
}

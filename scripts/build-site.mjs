// Copies the Tehillim website, without the recordings, into site/ (published to Firebase Hosting by .github/workflows/site.yml)
import { cp, rm, mkdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const out = new URL('../site/', import.meta.url);
await rm(out, { recursive: true, force: true });
await mkdir(out);
for (const f of ['index.html', 'style.css', 'app.js', 'updater.js', 'hebrew.js', 'app-config.js', 'sw.js', 'manifest.webmanifest', 'icon.svg',
  'apps/tehillim', 'data/tehillim.json']) await cp(new URL(f, root), new URL(f, out), { recursive: true });
console.log('site/ ready');

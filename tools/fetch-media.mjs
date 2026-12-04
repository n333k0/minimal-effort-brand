// Downloads the files that are too big for git from the GitHub release, into the places the site and the tools expect.
//   node tools/fetch-media.mjs                 everything (≈ 1 GB): template MP4s, background loops, the zips, the source files
//   node tools/fetch-media.mjs --only sources  only minimal-effort_sources.zip, unpacked into ref/ (logo masters, mockup photos)
//   node tools/fetch-media.mjs --only mp4      only the MP4s          --only zips   only the download zips
//   --tag v1.1                                 another release (default v1.1)
// A file already here with the same size is skipped, so it can be run again to fill gaps. Needs Node 20+ (and `unzip`).
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { Readable } from 'stream';
import { pipeline } from 'stream/promises';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const REPO = 'n333k0/minimal-effort-brand', TAG = opt('tag', 'v1.1'), ONLY = opt('only', '');
const where = n => n === 'minimal-effort_sources.zip' ? 'ref' : n.endsWith('.zip') ? 'downloads' : n.startsWith('minimal-effort_loop_') ? 'downloads/backgrounds' : n.endsWith('.mp4') ? 'downloads/templates' : null;
const kind = n => n === 'minimal-effort_sources.zip' ? 'sources' : n.endsWith('.zip') ? 'zips' : n.endsWith('.mp4') ? 'mp4' : '';

const r = await fetch(`https://api.github.com/repos/${REPO}/releases/tags/${TAG}`, { headers: { accept: 'application/vnd.github+json' } });
if (!r.ok) { console.error(`Could not read release ${TAG}: ${r.status}`); process.exit(1); }
const assets = (await r.json()).assets.filter(a => where(a.name) && (!ONLY || kind(a.name) === ONLY));
let got = 0, skipped = 0, bytes = 0;
for (const [i, a] of assets.entries()) {
  const dir = path.join(ROOT, where(a.name)), file = a.name === 'minimal-effort_sources.zip' ? path.join(ROOT, 'downloads', a.name) : path.join(dir, a.name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (fs.existsSync(file) && fs.statSync(file).size === a.size) { skipped++; } else {
    process.stdout.write(`${i + 1}/${assets.length} ${a.name} (${(a.size / 1e6).toFixed(1)} MB)\n`);
    const res = await fetch(a.browser_download_url); if (!res.ok) { console.error('  failed', res.status); continue; }
    await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(file + '.part')); fs.renameSync(file + '.part', file);
    got++; bytes += a.size;
  }
  if (a.name === 'minimal-effort_sources.zip') { execFileSync('unzip', ['-oq', file, '-d', ROOT]); console.log('  unpacked into ref/'); }
}
console.log(`done: ${got} downloaded (${(bytes / 1e6).toFixed(0)} MB), ${skipped} already here`);

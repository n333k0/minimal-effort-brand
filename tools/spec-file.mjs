// Reads what the renderers take: a spec .json (one object or an array), or a flyer copy from the builder
// ("My versions > Send a copy": a .zip with flyer.json, or that flyer.json on its own).
// Uploads inside a copy (a photo, a video background, an uploaded logo) live only in the builder: the CLI warns and
// renders the rest with the template's defaults. Put such files in the kit and give their path instead.
import fs from 'fs';
import path from 'path';
import { unzip } from '../assets/js/xport.js';
const slug = t => String(t || 'flyer').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'flyer';
export async function readSpecs(file) {
  let doc;
  if (/\.zip$/i.test(file)) { const z = await unzip(fs.readFileSync(path.resolve(file))); if (!z['flyer.json']) throw new Error(file + ': no flyer.json inside'); doc = JSON.parse(new TextDecoder().decode(z['flyer.json'])); }
  else doc = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8'));
  return [].concat(doc).map(d => {
    if (d?.format !== 'minimal-effort-flyer') return d;
    const s = { name: slug(d.name), ...d.spec };
    const up = [s.bg === 'custom' && 'background', s.fxSrc === 'upload' && 'effect source', String(s.photo || '').startsWith('upload:') && 'photo', ...(s.logos || []).filter(l => l.lib).map(() => 'logo')].filter(Boolean);
    if (up.length) console.warn(`${s.name}: uses builder uploads (${up.join(', ')}); the CLI renders without them`);
    if (s.bg === 'custom') delete s.bg; if (String(s.photo || '').startsWith('upload:')) delete s.photo; if (s.fxSrc === 'upload') delete s.fxSrc;
    s.logos = (s.logos || []).filter(l => !l.lib);
    return s;
  });
}

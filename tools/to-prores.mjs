// Turns the builder's transparent video (.mov, PNG codec) or PNG sequence (.zip / folder) into ProRes 4444 with alpha:
// the format Final Cut Pro, QuickTime Player and Apple's Motion need (Premiere and After Effects open the PNG .mov as is).
//   npm run prores -- ~/Downloads/minimal-effort_lineup_second-wind_feed_transparent.mov [more files…]
// Writes <name>_prores4444.mov next to each file. Needs ffmpeg (brew install ffmpeg).
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import { unzip } from '../assets/js/xport.js';
const files = process.argv.slice(2);
if (!files.length) { console.error('usage: npm run prores -- <transparent .mov | png-sequence .zip | folder of PNGs> …'); process.exit(1); }
const PRORES = ['-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le', '-alpha_bits', '16', '-vendor', 'apl0'];
for (const f of files) {
  const abs = path.resolve(f), out = abs.replace(/(\.mov|\.zip)?$/i, '').replace(/\/$/, '') + '_prores4444.mov';
  let input = ['-i', abs], tmp = null;
  if (/\.zip$/i.test(abs) || fs.statSync(abs).isDirectory()) {
    let dir = abs;
    if (/\.zip$/i.test(abs)) {
      tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'me-seq-')); dir = tmp;
      const z = await unzip(fs.readFileSync(abs)); let i = 0;
      for (const n of Object.keys(z).filter(n => /\.png$/i.test(n)).sort()) fs.writeFileSync(path.join(tmp, `f_${String(i++).padStart(5, '0')}.png`), z[n]);
    } else {
      const pngs = fs.readdirSync(abs).filter(n => /\.png$/i.test(n)).sort(); tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'me-seq-')); dir = tmp;
      pngs.forEach((n, i) => fs.copyFileSync(path.join(abs, n), path.join(tmp, `f_${String(i).padStart(5, '0')}.png`)));
    }
    input = ['-framerate', '24', '-i', path.join(dir, 'f_%05d.png')];
  }
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...input, ...PRORES, out], { stdio: 'inherit' });
  if (tmp) fs.rmSync(tmp, { recursive: true, force: true });
  console.log('wrote', out);
}

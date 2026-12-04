// File writers for the builder's exports, no dependencies (works in the browser and in Node for tests).
//   movPng(frames, w, h, fps)  a QuickTime .mov whose frames are PNGs: video WITH transparency (alpha). Premiere,
//                              After Effects, Final Cut and DaVinci read the "PNG" codec in a .mov.
//   zipStore(files)            a .zip of { 'path/name': Uint8Array | Blob } stored as is (no compression: PNG and MP4 are
//                              compressed already), built from parts so a big export is never copied twice in memory.
// Both return a Blob. unzip(buffer) reads a .zip back (stored or deflated) into { path: Uint8Array }.

const u32 = n => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
const u16 = n => [(n >>> 8) & 255, n & 255];
const str = s => [...s].map(c => c.charCodeAt(0));
const atom = (type, ...parts) => { const body = parts.flat(Infinity), size = 8 + body.length; return [...u32(size), ...str(type), ...body]; };
const MATRIX = [...u32(0x10000), ...u32(0), ...u32(0), ...u32(0), ...u32(0x10000), ...u32(0), ...u32(0), ...u32(0), ...u32(0x40000000)];

export function movPng(frames, w, h, fps = 24) {
  const TS = 600, D = Math.round(TS / fps), n = frames.length, dur = n * D;
  const sizes = frames.map(f => f.byteLength ?? f.size);
  const total = sizes.reduce((a, b) => a + b, 0);
  const ftyp = [...u32(20), ...str('ftyp'), ...str('qt  '), ...u32(0x200), ...str('qt  ')];
  const big = total + 8 > 0xFFFFFFFF;
  const mdatHead = big ? [...u32(1), ...str('mdat'), ...u32(Math.floor((total + 16) / 2 ** 32)), ...u32((total + 16) >>> 0)] : [...u32(total + 8), ...str('mdat')];
  let off = ftyp.length + mdatHead.length; const offs = sizes.map(s => { const o = off; off += s; return o; });
  if (off > 0xFFFFFFFF) throw new Error('mov too big');
  const pascal = (s, len) => { const b = [s.length, ...str(s)]; while (b.length < len) b.push(0); return b; };
  const stsdEntry = [...u32(86), ...str('png '), 0, 0, 0, 0, 0, 0, ...u16(1), ...u16(0), ...u16(0), ...str('appl'), ...u32(0), ...u32(0x400),
    ...u16(w), ...u16(h), ...u32(72 << 16), ...u32(72 << 16), ...u32(0), ...u16(1), ...pascal('PNG', 32), ...u16(32), ...u16(0xFFFF)];
  const moov = atom('moov',
    atom('mvhd', u32(0), u32(0), u32(0), u32(TS), u32(dur), u32(0x10000), u16(0x100), new Array(10).fill(0), MATRIX, u32(0), u32(0), u32(0), u32(0), u32(0), u32(0), u32(2)),
    atom('trak',
      atom('tkhd', u32(0xF), u32(0), u32(0), u32(1), u32(0), u32(dur), u32(0), u32(0), u16(0), u16(0), u16(0), u16(0), MATRIX, u32(w << 16), u32(h << 16)),
      atom('mdia',
        atom('mdhd', u32(0), u32(0), u32(0), u32(TS), u32(dur), u16(0), u16(0)),
        atom('hdlr', u32(0), str('mhlr'), str('vide'), u32(0), u32(0), u32(0), pascal('VideoHandler', 13)),
        atom('minf',
          atom('vmhd', u32(1), u16(0x40), u16(0x8000), u16(0x8000), u16(0x8000)),
          atom('hdlr', u32(0), str('dhlr'), str('alis'), u32(0), u32(0), u32(0), pascal('DataHandler', 12)),
          atom('dinf', atom('dref', u32(0), u32(1), atom('alis', u32(1)))),
          atom('stbl',
            atom('stsd', u32(0), u32(1), stsdEntry),
            atom('stts', u32(0), u32(1), u32(n), u32(D)),
            atom('stsc', u32(0), u32(1), u32(1), u32(1), u32(1)),
            atom('stsz', u32(0), u32(0), u32(n), sizes.map(u32)),
            atom('stco', u32(0), u32(n), offs.map(u32)))))));
  return new Blob([new Uint8Array(ftyp), new Uint8Array(mdatHead), ...frames, new Uint8Array(moov)], { type: 'video/quicktime' });
}

// ---- zip (stored)
const CRC = (() => { const t = new Uint32Array(256); for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[i] = c >>> 0; } return t; })();
export function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
const le32 = n => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255], le16 = n => [n & 255, (n >>> 8) & 255];
export async function zipStore(files) {
  const parts = [], central = []; let off = 0;
  const now = new Date(), dt = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)), dd = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate());
  for (const [name, data0] of Object.entries(files)) {
    const data = data0 instanceof Blob ? new Uint8Array(await data0.arrayBuffer()) : data0;
    const nm = new TextEncoder().encode(name), crc = crc32(data), n = data.length;
    const head = [...le32(0x04034b50), ...le16(20), ...le16(0x800), ...le16(0), ...le16(dt), ...le16(dd), ...le32(crc), ...le32(n), ...le32(n), ...le16(nm.length), ...le16(0)];
    parts.push(new Uint8Array(head), nm, data);
    central.push([...le32(0x02014b50), ...le16(20), ...le16(20), ...le16(0x800), ...le16(0), ...le16(dt), ...le16(dd), ...le32(crc), ...le32(n), ...le32(n), ...le16(nm.length), ...le16(0), ...le16(0), ...le16(0), ...le16(0), ...le32(0), ...le32(off), ...nm]);
    off += head.length + nm.length + n;
    if (off > 0xFFFFFFFF) throw new Error('zip too big (over 4 GB): export fewer files at once');
  }
  const cd = new Uint8Array(central.flat()), count = central.length;
  parts.push(cd, new Uint8Array([...le32(0x06054b50), ...le16(0), ...le16(0), ...le16(count), ...le16(count), ...le32(cd.length), ...le32(off), ...le16(0)]));
  return new Blob(parts, { type: 'application/zip' });
}

// ---- unzip: reads a .zip (our stored zips, or one re-zipped with normal compression) into { 'path': Uint8Array }
export async function unzip(buf) {
  const b = new Uint8Array(buf), dv = new DataView(b.buffer, b.byteOffset, b.byteLength), out = {};
  let e = b.length - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('not a zip');
  const count = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true);
  for (let i = 0; i < count; i++) {
    if (dv.getUint32(p, true) !== 0x02014b50) throw new Error('bad zip');
    const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nlen = dv.getUint16(p + 28, true), xlen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true), loc = dv.getUint32(p + 42, true);
    const name = new TextDecoder().decode(b.subarray(p + 46, p + 46 + nlen));
    const start = loc + 30 + dv.getUint16(loc + 26, true) + dv.getUint16(loc + 28, true), raw = b.subarray(start, start + csize);
    if (!name.endsWith('/')) out[name] = method === 0 ? raw : method === 8 ? new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()) : null;
    p += 46 + nlen + xlen + clen;
  }
  return out;
}

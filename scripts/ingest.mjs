// node ingest.mjs <album> [--offset "Camera model|serial=+3600,..."] : index photos, detect faces, group bursts, split the day by time gaps.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import sharp from 'sharp';
import exifr from 'exifr';
import { args, loadAlbum, readJSON, writeJSON, pool, CHILD_TYPES } from './lib.mjs';
import { findFaces } from './faces.mjs';

const a = args(), album = loadAlbum(a._[0] || '.');
const srcs = [].concat(album.photosDir || 'photos').map(d => path.resolve(album.dir, d));
const T = path.join(album.dir, 'work', 'thumbs'); fs.mkdirSync(T, { recursive: true });
const own = ['work', 'preview', 'print'].map(d => path.join(album.dir, d) + path.sep);
const files = [], skipped = {};
const walk = (d, root) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
  const f = path.join(d, e.name); if (own.some(o => (f + path.sep).startsWith(o))) continue;
  if (e.isDirectory()) walk(f, root); else if (/\.(jpe?g|png|tiff?|webp)$/i.test(e.name)) files.push({ f, folder: path.relative(root, d) || '.' });
  else { const x = path.extname(e.name).toLowerCase(); skipped[x] = (skipped[x] || 0) + 1; } } };
for (const s of srcs) { if (!fs.existsSync(s)) throw new Error('Photo folder not found: ' + s); walk(s, s); }
if (!files.length) throw new Error('No JPGs found in ' + srcs.join(', '));

const idxFile = path.join(album.dir, 'work', 'photos.json');
const prev = fs.existsSync(idxFile) ? readJSON(idxFile) : { photos: [] };
const old = new Map(prev.photos.map(p => [p.path, p]));
const offsets = { ...(prev.offsets || {}) };
if (typeof a.offset === 'string') for (const s of a.offset.split(',')) { const i = s.lastIndexOf('='); offsets[s.slice(0, i).trim()] = Number(s.slice(i + 1)); }

const lying = CHILD_TYPES.has(album.type); // babies lie sideways in laps and cradles
let done = 0; const failed = [];
const list = (await pool(files, Math.max(2, Math.min(6, os.cpus().length - 2)), async ({ f, folder }) => {
  try {
    const st = fs.statSync(f), o = old.get(f);
    if (o && o.mtime === st.mtimeMs && !!o.lying === lying && fs.existsSync(path.join(T, o.id + '.jpg'))) return { ...o, folder };
    const [m, e] = await Promise.all([sharp(f).metadata(), exifr.parse(f, { pick: ['DateTimeOriginal', 'CreateDate', 'SubSecTimeOriginal', 'Model', 'SerialNumber', 'BodySerialNumber'], reviveValues: false }).catch(() => null)]);
    const turn = m.orientation >= 5, th = await sharp(f, { autoOrient: true }).resize(1600, 1600, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 86 }).toBuffer({ resolveWithObject: true });
    const g = await sharp(th.data).resize(512, 512, { fit: 'inside' }).greyscale().raw().toBuffer({ resolveWithObject: true }), W = g.info.width, H = g.info.height, d = g.data;
    const fc = await findFaces(th.data, { lying });
    const lap = (x0, y0, x1, y1) => { let s = 0, q = 0, n = 0; for (let y = Math.max(1, y0); y < Math.min(H - 1, y1); y++) for (let x = Math.max(1, x0); x < Math.min(W - 1, x1); x++) { const i = y * W + x, v = 4 * d[i] - d[i - 1] - d[i + 1] - d[i - W] - d[i + W]; s += v; q += v * v; n++; } return n ? q / n - (s / n) ** 2 : 0; };
    const big = [...fc].sort((p, q) => q.w * q.h - p.w * p.h)[0];
    let sum = 0, lo = 0, hi = 0; for (const v of d) { sum += v; if (v < 6) lo++; if (v > 250) hi++; }
    const hb = await sharp(th.data).resize(9, 8, { fit: 'fill' }).greyscale().raw().toBuffer(); let hash = ''; for (let y = 0; y < 8; y++) { let b = 0; for (let x = 0; x < 8; x++) b = b * 2 + (hb[y * 9 + x] > hb[y * 9 + x + 1] ? 1 : 0); hash += b.toString(16).padStart(2, '0'); }
    const avg = (await sharp(th.data).stats()).dominant;
    const dt = /(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/.exec(e?.DateTimeOriginal || e?.CreateDate || '');
    return { path: f, folder, mtime: st.mtimeMs, w: turn ? m.height : m.width, h: turn ? m.width : m.height, thumbW: th.info.width, taken: dt ? Date.UTC(dt[1], dt[2] - 1, dt[3], dt[4], dt[5], dt[6]) + (Number(`0.${e.SubSecTimeOriginal || 0}`) * 1000 || 0) : null,
      camera: e?.Model ? String(e.Model).trim() + '|' + (e.SerialNumber || e.BodySerialNumber || '') : 'unknown', id: o?.id, faces: fc, lying, sharp: Math.round(lap(0, 0, W, H)), faceSharp: big ? Math.round(lap(big.x * W | 0, big.y * H | 0, (big.x + big.w) * W | 0, (big.y + big.h) * H | 0)) : null,
      bright: Math.round(sum / d.length), dark: +(lo / d.length).toFixed(3), blown: +(hi / d.length).toFixed(3), hash, colour: '#' + [avg.r, avg.g, avg.b].map(v => v.toString(16).padStart(2, '0')).join(''), _t: th.data };
  } catch (err) { failed.push(`${path.basename(f)}: ${err.message}`); return null; } finally { if (++done % 200 === 0) console.log(`${done}/${files.length}`); }
})).filter(Boolean);

for (const p of list) p.time = p.taken == null ? null : p.taken + 1000 * (offsets[p.camera] ?? offsets[p.camera.split('|')[0]] ?? 0);
const nat = new Intl.Collator('en', { numeric: true });
list.sort((p, q) => (p.time != null && q.time != null ? p.time - q.time : (p.time == null) - (q.time == null)) || nat.compare(p.path, q.path));
let next = Math.max(0, ...prev.photos.map(p => +p.id.slice(1))) + 1;
for (const p of list) { p.id ??= 'P' + String(next++).padStart(4, '0'); if (p._t) { fs.writeFileSync(path.join(T, p.id + '.jpg'), p._t); delete p._t; } }

const bits = [...Array(256)].map((_, i) => i.toString(2).replace(/0/g, '').length);
const dist = (x, y) => { let s = 0; for (let i = 0; i < 16; i += 2) s += bits[parseInt(x.slice(i, i + 2), 16) ^ parseInt(y.slice(i, i + 2), 16)]; return s; };
let grp = 0, seg = 0; list.forEach((p, i) => { const q = list[i - 1]; const gap = q && p.time != null && q.time != null ? (p.time - q.time) / 1000 : null;
  if (!q || !(q.folder === p.folder || gap != null) || dist(p.hash, q.hash) > (gap != null && gap <= 8 ? 14 : 7) || (gap != null && gap > 120)) grp++;
  if (!q || (gap != null ? gap > 2700 : p.folder !== q.folder)) seg++; p.burst = grp; p.segment = seg; });
const score = p => (p.faceSharp ?? p.sharp) * (1 - Math.min(0.8, p.blown * 2)) * (1 - Math.min(0.8, p.dark));
for (const g of Object.values(Object.groupBy(list, p => p.burst))) { const best = g.reduce((m, p) => (score(p) > score(m) ? p : m)); for (const p of g) { p.best = p === best; p.burstSize = g.length; } }
writeJSON(idxFile, { offsets, photos: list });

const fmt = t => (t == null ? 'no time' : new Date(t).toISOString().slice(0, 16).replace('T', ' '));
console.log(`${list.length} photos, ${grp} distinct shots, ${list.filter(p => !p.faces.length).length} without faces`);
if (Object.keys(skipped).length) console.log('Skipped other files:', JSON.stringify(skipped));
if (failed.length) console.log('FAILED to read:\n  ' + failed.join('\n  '));
console.log('Cameras (compare these ranges; if one clock is wrong, re-run with --offset "camera=seconds"):');
for (const [c, g] of Object.entries(Object.groupBy(list, p => p.camera))) console.log(`  ${c}  ${g.length}  ${fmt(g[0].time)} to ${fmt(g.at(-1).time)}`);
console.log('Time segments:'); for (const [s, g] of Object.entries(Object.groupBy(list, p => p.segment))) console.log(`  ${s}: first ${g[0].id}, last ${g.at(-1).id}  ${g.length} photos, ${g.filter(p => p.best).length} distinct  ${fmt(g[0].time)} to ${fmt(g.at(-1).time)}  [${[...new Set(g.map(p => p.folder))].slice(0, 4).join(', ')}]`);
const small = list.filter(p => Math.max(p.w, p.h) < 2400).length; if (small) console.log(`WARNING: ${small} photos are under 2400 px on the long side. They look like web copies; ask for full-size files.`);

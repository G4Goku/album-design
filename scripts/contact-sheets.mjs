// node contact-sheets.mjs <album> [--segment 2] [--ids P0001,P0002] [--all]   -> work/sheets/*.jpg for Claude to view
// node contact-sheets.mjs <album> --picks                                     -> preview/selection.pdf for checkpoint 1
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { PDFDocument } from 'pdf-lib';
import { args, loadAlbum, readJSON, pool } from './lib.mjs';
const a = args(), album = loadAlbum(a._[0] || '.'), all = Object.values(album.photos);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
async function sheet(list, title, cols, cell, label) {
  const lab = 24, head = title ? 56 : 0, ch = Math.round(cell * 0.78), rows = Math.ceil(list.length / cols), W = cols * cell, H = head + rows * (ch + lab);
  const comps = await pool(list, 6, async (p, i) => { const im = await sharp(path.join(album.dir, 'work', 'thumbs', p.id + '.jpg')).resize(cell - 8, ch - 4, { fit: 'inside' }).toBuffer({ resolveWithObject: true });
    return { input: im.data, left: (i % cols) * cell + Math.round((cell - im.info.width) / 2), top: head + Math.floor(i / cols) * (ch + lab) + Math.round((ch - im.info.height) / 2) }; });
  const text = list.map((p, i) => `<text x="${(i % cols) * cell + cell / 2}" y="${head + Math.floor(i / cols) * (ch + lab) + ch + 16}" text-anchor="middle" font-size="15" fill="${p.role === 'hero' ? '#a3122a' : '#222'}">${esc(label(p))}</text>`).join('');
  comps.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" font-family="Arial"><text x="14" y="38" font-size="28" fill="#222">${esc(title || '')}</text>${text}</svg>`), left: 0, top: 0 });
  return { jpg: await sharp({ create: { width: W, height: H, channels: 3, background: '#f4f2ee' } }).composite(comps).jpeg({ quality: 84 }).toBuffer(), W, H };
}
if (a.picks) {
  const picks = readJSON(path.join(album.dir, 'work', 'picks.json')), pdf = await PDFDocument.create(); let n = 0;
  for (const [ei, ev] of picks.events.entries()) for (let i = 0; i < ev.photos.length; i += 20) {
    const list = ev.photos.slice(i, i + 20).map(x => { const p = album.photos[x.id]; if (!p) throw new Error('Unknown photo ' + x.id); n++; return { ...p, role: x.role }; });
    const s = await sheet(list, `${ei + 1}. ${ev.name}${i ? ' (continued)' : ''}  -  ${ev.photos.length} photos`, 5, 320, p => `${p.id}  ${p.role}`);
    pdf.addPage([s.W, s.H]).drawImage(await pdf.embedJpg(s.jpg), { x: 0, y: 0, width: s.W, height: s.H });
  }
  const out = path.join(album.dir, 'preview', 'selection.pdf'); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, await pdf.save()); console.log(`${n} picks -> ${out}`);
} else {
  let list = a.ids ? String(a.ids).split(',').map(i => album.photos[i] || (() => { throw new Error('Unknown photo ' + i); })()) : all.filter(p => (a.all || p.best) && (!a.segment || p.segment === +a.segment));
  const big = a.ids && list.length <= 6, per = big ? 6 : 30, cols = big ? Math.min(3, list.length) : 6, d = path.join(album.dir, 'work', 'sheets'); fs.mkdirSync(d, { recursive: true });
  const tag = a.ids ? 'ids-' + list[0].id : a.segment ? 'seg' + a.segment : 'all', parts = []; for (let i = 0; i < list.length; i += per) parts.push(list.slice(i, i + per));
  await pool(parts, 3, async (part, i) => { const s = await sheet(part, '', cols, big ? 620 : 250, p => `${p.id} ${p.time ? new Date(p.time).toISOString().slice(11, 16) : ''} f${p.faces.length}${p.burstSize > 1 && !a.ids ? ' x' + p.burstSize : ''}`); fs.writeFileSync(path.join(d, `${tag}-${String(i + 1).padStart(2, '0')}.jpg`), s.jpg); });
  console.log(`${list.length} photos on ${parts.length} sheet(s): ${path.join(d, tag)}-01.jpg ...  (fN = faces, xN = similar shots; --ids shows them)`);
}

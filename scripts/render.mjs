// node render.mjs <album> [--only 03,04] [--guides] [--pdf]   -> preview/spreads/*.jpg, and the preview PDF
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { PDFDocument } from 'pdf-lib';
import { args, loadAlbum, loadSpreads, pool, isCover } from './lib.mjs';
import { renderLayers, flatten, close } from './engine.mjs';
const a = args(), album = loadAlbum(a._[0] || '.'), dpi = Number(a.dpi) || 100, d = path.join(album.dir, 'preview', 'spreads'); fs.mkdirSync(d, { recursive: true });
const spreads = loadSpreads(album, a.only); if (!spreads.length) throw new Error('No spreads in work/spreads');
try {
  const shots = await pool(spreads, 4, async s => {
    const r = await renderLayers(album, s, dpi), B = Math.round(album.bleed * dpi), w = Math.round(r.page.w * dpi), h = Math.round(r.page.h * dpi);
    let im = sharp(await flatten(r), { raw: { width: r.W, height: r.H, channels: 3 } }).extract({ left: B, top: B, width: Math.min(w, r.W - B), height: Math.min(h, r.H - B) });
    if (a.guides) { const S = album.safe * dpi, g = album.gutterSafe * dpi; im = sharp(await im.png().toBuffer()).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect x="${S}" y="${S}" width="${w - 2 * S}" height="${h - 2 * S}" fill="none" stroke="#0af" stroke-width="2"/>${isCover(s) ? '' : `<rect x="${w / 2 - g}" width="${2 * g}" height="${h}" fill="#f0f" fill-opacity=".18"/><path d="M${w / 2} 0V${h}" stroke="#f00" stroke-width="3"/>`}</svg>`) }]); }
    const jpg = await im.withIccProfile('srgb').jpeg({ quality: 86 }).toBuffer(); fs.writeFileSync(path.join(d, s.id + (a.guides ? '-guides' : '') + '.jpg'), jpg);
    return { s, jpg, w: r.page.w * 72, h: r.page.h * 72 };
  });
  console.log(`${shots.length} spread(s) -> ${d}`);
  if (a.pdf) {
    const pdf = await PDFDocument.create(); pdf.setTitle(`${album.names || 'Album'} preview`);
    for (const x of shots) pdf.addPage([x.w, x.h]).drawImage(await pdf.embedJpg(x.jpg), { x: 0, y: 0, width: x.w, height: x.h });
    const f = path.join(album.dir, 'preview', `${String(album.names || 'album').replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '')}-preview.pdf`); fs.writeFileSync(f, await pdf.save()); console.log(`${f}  ${(fs.statSync(f).size / 1e6).toFixed(1)} MB`);
  }
} finally { await close(); }

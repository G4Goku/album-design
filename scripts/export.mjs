// node export.mjs <album> [--only 03] [--jpg-only]   -> print/jpg, print/psd, print/print-report.md. Refuses to run while checks have errors.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import sharp from 'sharp';
import { writePsdBuffer } from 'ag-psd';
import { args, loadAlbum, loadSpreads, pool } from './lib.mjs';
import { checkAlbum } from './checks.mjs';
import { renderLayers, flatten, close } from './engine.mjs';
const a = args(), album = loadAlbum(a._[0] || '.'), dpi = album.dpi || 300, sp = loadSpreads(album, a.only); if (!sp.length) throw new Error('No spreads found');
const J = path.join(album.dir, 'print', 'jpg'), P = path.join(album.dir, 'print', 'psd'); fs.mkdirSync(J, { recursive: true }); if (!a['jpg-only']) fs.mkdirSync(P, { recursive: true });
try {
  const res = await checkAlbum(album, sp, { whole: !a.only }), errs = res.filter(x => x.level === 'error');
  if (errs.length) { for (const x of errs) console.log(`ERROR ${x.spread} ${x.rule} ${x.msg}`); console.log('Nothing exported. Fix these first.'); process.exitCode = 1; }
  else {
    const icc = (await sharp(await sharp({ create: { width: 8, height: 8, channels: 3, background: '#fff' } }).withIccProfile('srgb').jpeg().toBuffer()).metadata()).icc;
    const rows = await pool(sp, os.freemem() > 6e9 ? 2 : 1, async s => {
      const r = await renderLayers(album, s, dpi), flat = await flatten(r), jf = path.join(J, s.id + '.jpg');
      await sharp(flat, { raw: { width: r.W, height: r.H, channels: 3 } }).withIccProfile('srgb').withMetadata({ density: dpi }).jpeg({ quality: 98, chromaSubsampling: '4:4:4' }).toFile(jf);
      const m = await sharp(jf).metadata(), ok = m.width === r.W && m.height === r.H && m.density === dpi && !!m.icc; if (!ok) throw new Error(`${s.id}.jpg failed read-back (${m.width}x${m.height}, ${m.density} DPI, profile ${!!m.icc})`);
      let psd = '-';
      if (!a['jpg-only']) {
        const rgba = await sharp(flat, { raw: { width: r.W, height: r.H, channels: 3 } }).ensureAlpha().raw().toBuffer(), im = (d, w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(d.buffer, d.byteOffset, d.length) });
        const bg = await sharp({ create: { width: r.W, height: r.H, channels: 4, background: r.bg } }).raw().toBuffer();
        const buf = writePsdBuffer({ width: r.W, height: r.H, imageData: im(rgba, r.W, r.H), imageResources: { iccProfile: new Uint8Array(icc), resolutionInfo: { horizontalResolution: dpi, horizontalResolutionUnit: 'PPI', widthUnit: 'Inches', verticalResolution: dpi, verticalResolutionUnit: 'PPI', heightUnit: 'Inches' } },
          children: [{ name: 'background', left: 0, top: 0, imageData: im(bg, r.W, r.H) }, ...r.layers.map(l => ({ name: l.name, left: l.left, top: l.top, imageData: im(l.data, l.width, l.height) }))] }, { compress: false, noBackground: true });
        const pf = path.join(P, s.id + '.psd'); fs.writeFileSync(pf, buf); psd = `${(buf.length / 1e6).toFixed(0)} MB, ${r.layers.length + 1} layers`;
      }
      console.log(`${s.id}  ${r.W}x${r.H}  psd ${psd}`); return `| ${s.id} | ${r.W} x ${r.H} | ${r.page.w} x ${r.page.h} in | ${(fs.statSync(jf).size / 1e6).toFixed(1)} MB | ${psd} |`;
    });
    fs.writeFileSync(path.join(album.dir, 'print', 'print-report.md'), [`# Print report: ${album.names || 'Album'}`, '', `- ${dpi} DPI, sRGB profile embedded, JPG quality 98`, `- Bleed: ${album.bleed} in on every side${album.bleedConfirmed ? ' (confirmed with the lab)' : '. **NOT CONFIRMED: check with the lab before ordering**'}`, `- Every JPG was reopened and its size, DPI and profile verified`, '', '| Spread | Pixels with bleed | Trim size | JPG | PSD |', '|---|---|---|---|---|', ...rows, '', '## Warnings to look at', '', ...(res.length ? res.map(x => `- ${x.spread}: ${x.msg}`) : ['None'])].join('\n') + '\n');
    console.log('Done -> ' + path.join(album.dir, 'print'));
  }
} finally { await close(); }

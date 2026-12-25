// Turns a resolved spread into pixel layers at any DPI.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import sharp from 'sharp';
import puppeteer from 'puppeteer-core';
import { ROOT, FONTS, resolve, cropFor } from './lib.mjs';

sharp.cache({ memory: 256 });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function chromePath() {
  const c = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    path.join(os.homedir(), 'AppData/Local/Google/Chrome/Application/chrome.exe'), 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean);
  const f = c.find(x => fs.existsSync(x)); if (!f) throw new Error('Chrome or Edge not found. Set CHROME_PATH.'); return f;
}
let browser;
const getBrowser = () => (browser ??= puppeteer.launch({ executablePath: chromePath(), headless: true, protocolTimeout: 30000, args: ['--force-color-profile=srgb', '--font-render-hinting=none'] }));
async function kill() { const b = browser; browser = null; tab = null; if (b) { const x = await b.catch(() => null); if (x) await Promise.race([x.close().catch(() => {}), new Promise(r => setTimeout(r, 1200))]).then(() => x.process()?.kill()); } }
export const close = kill;
let tab, queue = Promise.resolve();
// One tab, one job at a time: parallel screenshots can hang headless Chrome.
function textLayers(texts, dpi) {
  if (!texts.length) return Promise.resolve();
  const job = queue.then(async () => { try { await drawText(texts, dpi); } catch (e) { if (!/time|Target|Protocol|Session/i.test(e.message)) throw e; await kill(); await drawText(texts, dpi); } });
  queue = job.catch(() => {}); return job;
}

const b64 = {};
function fontFace(key) {
  const f = FONTS[key]; if (!f) throw new Error(`Unknown font "${key}". Choose from: ${Object.keys(FONTS).join(', ')}`);
  const file = path.join(ROOT, 'assets', 'fonts', f[1]); if (!fs.existsSync(file)) throw new Error(`Font file missing: ${f[1]}. Run scripts/setup.mjs`);
  b64[key] ??= fs.readFileSync(file).toString('base64');
  return `@font-face{font-family:'${f[0]}';src:url(data:font/ttf;base64,${b64[key]});font-weight:100 900}`;
}

const PAD = 0.6; // script strokes may leave their box; capture that much around it (inches)
async function drawText(texts, dpi) {
  const page = (tab ??= await (await getBrowser()).newPage());
  {
    let top = 0; const items = texts.map(l => { const o = { l, top }; top += l.at.h + 2 * PAD; return o; });
    const W = Math.max(...texts.map(l => l.at.w)) + 2 * PAD;
    const html = items.map(({ l, top }, i) => {
      const v = { top: 'flex-start', middle: 'center', bottom: 'flex-end' }[l.valign || 'top'];
      const inner = `font-family:'${FONTS[l.font]?.[0]}';font-size:${l.size || 11}pt;line-height:${l.leading || 1.4};letter-spacing:${l.tracking || 0}em;color:${l.color || '#222'};text-align:${l.align || 'left'};font-weight:${l.weight || 400};${l.upper ? 'text-transform:uppercase;' : ''}white-space:pre-line;`;
      const vert = l.vertical ? `writing-mode:vertical-rl;transform:rotate(180deg);height:100%;` : 'width:100%;';
      return `<div style="position:absolute;left:${PAD}in;top:${top + PAD}in;width:${l.at.w}in;height:${l.at.h}in;display:flex;flex-direction:${l.vertical ? 'row' : 'column'};justify-content:${v}"><div id="t${i}" style="${inner}${vert}">${esc(l.text)}</div></div>`;
    }).join('');
    await page.setViewport({ width: Math.ceil(W * 96), height: Math.ceil(top * 96), deviceScaleFactor: dpi / 96 });
    await page.setContent(`<style>${[...new Set(texts.map(l => l.font))].map(fontFace).join('')}*{margin:0}body{background:transparent}</style>${html}`);
    await page.evaluate(() => document.fonts.ready.then(() => { const bad = [...document.fonts].filter(f => f.status === 'error'); if (bad.length) throw new Error('font failed: ' + bad[0].family); }));
    // One screenshot for all text on the spread. Very tall strips are shot one block at a time (Chrome's image limit).
    const one = top * dpi < 12000 ? await sharp(await page.screenshot({ omitBackground: true })).ensureAlpha().raw().toBuffer({ resolveWithObject: true }) : null;
    for (const [i, { l, top }] of items.entries()) {
      const over = await page.$eval('#t' + i, e => ({ w: e.scrollWidth / 96, h: e.scrollHeight / 96 }));
      l.overflow = over.w > l.at.w + 0.05 || over.h > l.at.h + 0.05 ? over : null;
      const bw = Math.round((l.at.w + 2 * PAD) * dpi), bh = Math.round((l.at.h + 2 * PAD) * dpi), by = Math.round(top * dpi);
      const src = one ? sharp(one.data, { raw: one.info }).extract({ left: 0, top: by, width: Math.min(bw, one.info.width), height: Math.min(bh, one.info.height - by) }) : sharp(await page.screenshot({ omitBackground: true, clip: { x: 0, y: top * 96, width: (l.at.w + 2 * PAD) * 96, height: (l.at.h + 2 * PAD) * 96 } }));
      const { data, info } = await src.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      let x0 = info.width, y0 = info.height, x1 = -1, y1 = -1;
      for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) if (data[(y * info.width + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 < 0) { l.px = null; continue; }
      const w = x1 - x0 + 1, h = y1 - y0 + 1;
      l.px = { data: await sharp(data, { raw: info }).extract({ left: x0, top: y0, width: w, height: h }).raw().toBuffer(), w, h };
      l.ink = { x: l.at.x - PAD + x0 / dpi, y: l.at.y - PAD + y0 / dpi, w: w / dpi, h: h / dpi };
    }
  }
}

function maskSVG(l, w, h, dpi) {
  const op = l.opacity ?? 1, r = (l.radius || 0) * dpi; let defs = '', fill = '#fff', shape;
  if (l.fade) {
    const fades = Array.isArray(l.fade) ? l.fade : [l.fade]; let body = `<rect width="${w}" height="${h}" fill="#fff"/>`;
    fades.forEach((f, i) => { // black over white luminance mask
      const s = (f.size ?? 35) / 100, v = { bottom: [0, 1 - s, 0, 1], top: [0, s, 0, 0], left: [s, 0, 0, 0], right: [1 - s, 0, 1, 0] }[f.side];
      defs += `<linearGradient id="g${i}" x1="${v[0]}" y1="${v[1]}" x2="${v[2]}" y2="${v[3]}">${[0, 0.03, 0.1, 0.22, 0.35, 0.5, 0.65, 0.78, 0.9, 0.97, 1].map((o, k) => `<stop offset="${k / 10}" stop-color="#000" stop-opacity="${o}"/>`).join('')}</linearGradient>`;
      body += `<rect width="${w}" height="${h}" fill="url(#g${i})"/>`;
    });
    defs += `<mask id="m">${body}</mask>`;
  }
  const m = l.fade ? ' mask="url(#m)"' : '', a = `fill="${fill}" fill-opacity="${op}"${m}`;
  if (l.mask === 'ellipse' || l.mask === 'circle') { const rr = Math.min(w, h) / 2; shape = `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${l.mask === 'circle' ? rr : w / 2}" ry="${l.mask === 'circle' ? rr : h / 2}" ${a}/>`; }
  else if (l.mask === 'arch') { const c = Math.min(w / 2, h); shape = `<path d="M0 ${h}V${c}A${w / 2} ${c} 0 0 1 ${w} ${c}V${h}Z" ${a}/>`; }
  else if (l.mask) shape = `<svg width="${w}" height="${h}" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${l.mask}" fill="#fff" fill-opacity="${op}"/></svg>`;
  else if (l.corners) { const [p, q, s, t] = l.corners.map(v => Math.min(v * dpi, w / 2, h / 2)); shape = `<path d="M${p} 0H${w - q}A${q} ${q} 0 0 1 ${w} ${q}V${h - s}A${s} ${s} 0 0 1 ${w - s} ${h}H${t}A${t} ${t} 0 0 1 0 ${h - t}V${p}A${p} ${p} 0 0 1 ${p} 0Z" ${a}/>`; }
  else shape = `<rect width="${w}" height="${h}" rx="${r}" ${a}/>`;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs>${defs}</defs>${shape}</svg>`);
}

async function photoLayer(album, l, w, h, dpi) {
  const p = album.photos[l.id];
  if (!p) { // empty slot: neutral placeholder so layouts can be previewed without photos
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#b9b4ac"/><path d="M0 0L${w} ${h}M${w} 0L0 ${h}" stroke="#a39d94" stroke-width="2"/><text x="50%" y="52%" text-anchor="middle" font-family="Arial" font-size="${Math.min(w, h) / 4}" fill="#fff">${l.slot ?? '?'}</text></svg>`;
    const img = await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer();
    return sharp(img, { raw: { width: w, height: h, channels: 4 } }).composite([{ input: maskSVG(l, w, h, dpi), blend: 'dest-in' }]).raw().toBuffer();
  }
  // Low-res output reads the cached thumbnail; print output always reads the original.
  const c = cropFor(p, l.at.w, l.at.h, l), th = path.join(album.dir, 'work', 'thumbs', p.id + '.jpg');
  let src = p.path, k = 1;
  if (dpi < 200 && p.thumbW && fs.existsSync(th) && w <= c.width * p.thumbW / p.w * 1.15) { src = th; k = p.thumbW / p.w; }
  const ex = { left: Math.floor(c.left * k), top: Math.floor(c.top * k), width: Math.max(1, Math.floor(c.width * k)), height: Math.max(1, Math.floor(c.height * k)) };
  let im = sharp(src, { autoOrient: src === p.path }).extract(ex).resize(w, h, { fit: 'fill', kernel: 'lanczos3' });
  if (l.tone) im = im.modulate({ brightness: Math.min(1.25, Math.max(0.8, l.tone.brightness ?? 1)), saturation: Math.min(1.3, Math.max(0, l.tone.saturation ?? 1)) });
  if (l.bw) im = im.modulate({ saturation: 0 });
  const rgb = await im.toColourspace('srgb').removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const plain = !l.radius && !l.corners && !l.mask && !l.fade && (l.opacity ?? 1) === 1;
  let s = sharp(rgb.data, { raw: { width: w, height: h, channels: rgb.info.channels } }).toColourspace('srgb').ensureAlpha();
  if (!plain) s = s.composite([{ input: maskSVG(l, w, h, dpi), blend: 'dest-in' }]);
  return s.raw().toBuffer();
}

function shapeSVG(l, w, h, dpi) {
  const op = l.opacity ?? 1, r = (l.radius || 0) * dpi;
  if (l.kind === 'rect') {
    const a = `fill="${l.color || '#ddd'}" fill-opacity="${op}"`;
    const s = l.mask === 'circle' || l.mask === 'ellipse' ? `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${l.mask === 'circle' ? Math.min(w, h) / 2 : w / 2}" ry="${l.mask === 'circle' ? Math.min(w, h) / 2 : h / 2}" ${a}/>` : `<rect width="${w}" height="${h}" rx="${r}" ${a}/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${s}</svg>`;
  }
  if (l.kind === 'frame') { const t = (l.weight || 0.75) / 72 * dpi; return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect x="${t / 2}" y="${t / 2}" width="${w - t}" height="${h - t}" rx="${r}" fill="none" stroke="${l.color || '#fff'}" stroke-opacity="${op}" stroke-width="${t}"/></svg>`; }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${l.viewBox || '0 0 100 100'}" preserveAspectRatio="${l.stretch ? 'none' : 'xMidYMid meet'}" color="${l.color || '#222'}" opacity="${op}">${l.svg}</svg>`;
}

export async function renderLayers(album, spread, dpi) {
  const r = resolve(album, spread), B = album.bleed, px = v => Math.round((v + B) * dpi);
  const W = Math.round((r.page.w + 2 * B) * dpi), H = Math.round((r.page.h + 2 * B) * dpi);
  await textLayers(r.layers.filter(l => l.kind === 'text'), dpi);
  const out = []; let n = 0;
  for (const l of r.layers) {
    let left, top, w, h, data;
    if (l.kind === 'text') { if (!l.px) continue; left = px(l.ink.x); top = px(l.ink.y); ({ w, h, data } = l.px); }
    else {
      left = px(l.at.x); top = px(l.at.y); w = px(l.at.x + l.at.w) - left; h = px(l.at.y + l.at.h) - top;
      if (w < 1 || h < 1) throw new Error(`Spread ${spread.id}: a ${l.kind} layer has no size. Check box and pad.`);
      data = l.kind === 'photo' ? await photoLayer(album, l, w, h, dpi) : await sharp(Buffer.from(shapeSVG(l, w, h, dpi))).resize(w, h, { fit: 'fill' }).toColourspace('srgb').ensureAlpha().raw().toBuffer();
      if (l.kind === 'rect' && (l.fade || l.corners)) data = await sharp(data, { raw: { width: w, height: h, channels: 4 } }).composite([{ input: maskSVG({ fade: l.fade, corners: l.corners }, w, h, dpi), blend: 'dest-in' }]).raw().toBuffer(); // a shade or cut corners
    }
    // clip to canvas
    const x0 = Math.max(0, left), y0 = Math.max(0, top), x1 = Math.min(W, left + w), y1 = Math.min(H, top + h);
    if (x1 <= x0 || y1 <= y0) continue;
    if (x0 !== left || y0 !== top || x1 !== left + w || y1 !== top + h) data = await sharp(data, { raw: { width: w, height: h, channels: 4 } }).extract({ left: x0 - left, top: y0 - top, width: x1 - x0, height: y1 - y0 }).raw().toBuffer();
    n++;
    out.push({ name: `${String(n).padStart(2, '0')} ${l.kind === 'text' ? 'text: ' + l.text.slice(0, 24).replace(/\s+/g, ' ') : l.kind === 'photo' ? 'photo ' + (l.id || 'slot ' + l.slot) : l.name || l.kind}`, left: x0, top: y0, width: x1 - x0, height: y1 - y0, data, src: l });
  }
  return { W, H, bg: r.bg, page: r.page, layers: out, resolved: r };
}

export const flatten = (r, layers = r.layers) => sharp({ create: { width: r.W, height: r.H, channels: 3, background: r.bg } })
  .composite(layers.map(l => ({ input: l.data, raw: { width: l.width, height: l.height, channels: 4 }, left: l.left, top: l.top })))
  .removeAlpha().raw().toBuffer();

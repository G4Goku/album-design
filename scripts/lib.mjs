// Shared layout model. Every output (preview, checks, JPG, PSD) goes through this file so they cannot disagree.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const readJSON = f => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, ''));
export const writeJSON = (f, o) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(o, null, 1)); };

export function args(argv = process.argv.slice(2)) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { o._.push(a); continue; }
    const k = a.slice(2);
    if (argv[i + 1] === undefined || argv[i + 1].startsWith('--')) o[k] = true; else o[k] = argv[++i];
  }
  return o;
}

export async function pool(items, n, fn) {
  const out = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } }));
  return out;
}

export const FONTS = {
  cormorant: ['Cormorant Garamond', 'CormorantGaramond.ttf'], 'cormorant-italic': ['Cormorant Garamond Italic', 'CormorantGaramond-Italic.ttf'],
  playfair: ['Playfair Display', 'PlayfairDisplay.ttf'], italiana: ['Italiana', 'Italiana-Regular.ttf'], cinzel: ['Cinzel', 'Cinzel.ttf'],
  bodoni: ['Bodoni Moda', 'BodoniModa.ttf'], forum: ['Forum', 'Forum-Regular.ttf'], tenor: ['Tenor Sans', 'TenorSans-Regular.ttf'],
  'poppins-light': ['Poppins Light', 'Poppins-Light.ttf'], poppins: ['Poppins', 'Poppins-Regular.ttf'], jost: ['Jost', 'Jost.ttf'],
  pinyon: ['Pinyon Script', 'PinyonScript-Regular.ttf'], allura: ['Allura', 'Allura-Regular.ttf'], parisienne: ['Parisienne', 'Parisienne-Regular.ttf'],
  monsieur: ['Monsieur La Doulaise', 'MonsieurLaDoulaise-Regular.ttf'], dehaviland: ['Mr De Haviland', 'MrDeHaviland-Regular.ttf'],
  malayalam: ['Manjari', 'Manjari-Regular.ttf'], 'malayalam-hand': ['Chilanka', 'Chilanka-Regular.ttf'], quicksand: ['Quicksand', 'Quicksand.ttf'],
};
export const SCRIPT_FONTS = new Set(['pinyon', 'allura', 'parisienne', 'monsieur', 'dehaviland']);

// Function types. avg and stacks are the album-level targets: small, quiet functions need less on a page than a wedding.
export const TYPES = {
  wedding: { avg: 4, stacks: 0.3 }, engagement: { avg: 4, stacks: 0.3 }, birthday: { avg: 4, stacks: 0.3 }, anniversary: { avg: 4, stacks: 0.25 }, housewarming: { avg: 4, stacks: 0.25 }, function: { avg: 4, stacks: 0.25 },
  baptism: { avg: 3, stacks: 0.2 }, naming: { avg: 3, stacks: 0.2 }, choroonu: { avg: 3, stacks: 0.2 }, baby: { avg: 3, stacks: 0.2 }, communion: { avg: 3, stacks: 0.2 }, vidyarambham: { avg: 3, stacks: 0.2 }, maternity: { avg: 2.5, stacks: 0.15 },
};
export const CHILD_TYPES = new Set(['baptism', 'naming', 'choroonu', 'baby', 'birthday']);

export function loadAlbum(dir) {
  dir = path.resolve(dir);
  const f = path.join(dir, 'album.json');
  if (!fs.existsSync(f)) throw new Error(`No album.json in ${dir}`);
  const album = { bleed: 0.125, safe: 0.5, gutterSafe: 0.5, ...readJSON(f), dir };
  album.type ??= 'wedding'; if (!TYPES[album.type]) throw new Error(`album.json type "${album.type}" is unknown. Use one of: ${Object.keys(TYPES).join(', ')}`);
  album.palette = { paper: '#ffffff', ink: '#2b2622', accent: '#8a6a3b', deep: '#4a0e0c', soft: '#ece5dc', ...album.palette };
  album.fonts = { title: 'italiana', script: 'pinyon', body: 'poppins-light', ...album.fonts };
  if (!(album.size?.w > 0 && album.size?.h > 0)) throw new Error('album.json needs size {"w":30,"h":12}: open spread, inches');
  const idx = path.join(dir, 'work', 'photos.json');
  album.photos = fs.existsSync(idx) ? Object.fromEntries(readJSON(idx).photos.map(p => [p.id, p])) : {};
  return album;
}

export function loadSpreads(album, only) {
  const d = path.join(album.dir, 'work', 'spreads');
  if (!fs.existsSync(d)) return [];
  const want = only && only !== true ? new Set(String(only).split(',')) : null;
  return fs.readdirSync(d).filter(f => f.endsWith('.json')).sort().map(f => {
    try { return { ...readJSON(path.join(d, f)), id: f.slice(0, -5) }; } catch (e) { throw new Error(`${f}: ${e.message}`); }
  }).filter(s => !want || want.has(s.id));
}

export const isCover = s => /^cover/.test(s.type || '');
export const pageSize = (album, s) => ({ w: isCover(s) ? (album.coverSize?.w ?? album.size.w / 2) : album.size.w, h: isCover(s) ? (album.coverSize?.h ?? album.size.h) : album.size.h });

function boxToInches(l, page) {
  const [x, y, w, h] = l.box || [0, 0, 100, 100];
  const p = l.pad == null ? [0, 0, 0, 0] : Array.isArray(l.pad) ? l.pad : [l.pad, l.pad, l.pad, l.pad];
  return { x: x / 100 * page.w + p[0], y: y / 100 * page.h + p[1], w: w / 100 * page.w - p[0] - p[2], h: h / 100 * page.h - p[1] - p[3] };
}
// Anything that reaches the trim edge must continue through the bleed.
function intoBleed(b, page, bleed) {
  let { x, y, w, h } = b; const e = 0.005;
  if (x <= e) { w += x + bleed; x = -bleed; }
  if (y <= e) { h += y + bleed; y = -bleed; }
  if (x + w >= page.w - e) w = page.w + bleed - x;
  if (y + h >= page.h - e) h = page.h + bleed - y;
  return { x, y, w, h };
}

const aspect = p => (p ? p.w / p.h : 1.5);

// grid: rows of photos. rows:[2,3] = counts per row. fit:"justified" sizes cells by photo shape so groups are not cropped.
function expandGrid(l, page, photos) {
  const b = boxToInches(l, page), gap = l.gap ?? 0.06, out = []; let k = 0;
  const rows = l.rows.map(r => (Array.isArray(r) ? r : Array(r).fill(1)));
  const ids = l.ids || []; let taken = 0; // cells overridden to another kind (a colour tile) take no photo
  const cells = rows.map(r => r.map(weight => { const i = k++, own = l.cells?.[i]?.kind && l.cells[i].kind !== 'photo'; return { weight, i, n: own ? null : taken, id: own ? undefined : ids[taken++] }; }));
  let hs;
  if (l.fit === 'justified') {
    for (const r of cells) for (const c of r) c.weight = aspect(photos[c.id]);
    hs = cells.map(r => (b.w - gap * (r.length - 1)) / r.reduce((s, c) => s + c.weight, 0));
  } else hs = l.rowHeights || cells.map(() => 1);
  const H = b.h - gap * (cells.length - 1), sum = hs.reduce((a, c) => a + c, 0); let y = b.y;
  cells.forEach((r, ri) => {
    const h = hs[ri] / sum * H, W = b.w - gap * (r.length - 1), ws = r.reduce((s, c) => s + c.weight, 0); let x = b.x;
    for (const c of r) {
      const w = c.weight / ws * W;
      const { kind, rows: _r, ids: _i, box, pad, gap: _g, fit, rowHeights, cells: over, ...rest } = l;
      out.push({ ...rest, kind: 'photo', id: c.id, slot: l.slot != null && c.n != null ? l.slot + c.n : undefined, abs: { x, y, w, h }, ...(over?.[c.i] || {}) });
      x += w + gap;
    }
    y += h + gap;
  });
  return out;
}

export function resolve(album, spread) {
  const page = pageSize(album, spread), pal = album.palette || {};
  const col = c => (c && pal[c]) || c;
  const layers = [];
  for (const raw of spread.layers || []) {
    const list = raw.kind === 'grid' ? expandGrid(raw, page, album.photos) : [raw];
    for (const l0 of list) {
      const l = { ...l0, color: col(l0.color) };
      let b = l.abs || boxToInches(l, page);
      if (l.kind === 'photo' || l.kind === 'rect') {
        if (l.mat) layers.push({ kind: 'rect', name: 'mat', color: col(l.matColor) || '#ffffff', at: { x: b.x - l.mat, y: b.y - l.mat, w: b.w + 2 * l.mat, h: b.h + 2 * l.mat }, radius: l.radius ? l.radius + l.mat : 0 });
        b = intoBleed(b, page, album.bleed);
      }
      if (l.kind === 'text') l.font = (album.fonts || {})[l.font] || l.font || 'poppins-light';
      l.at = b; layers.push(l);
    }
  }
  return { page, bg: col(spread.bg) || col('paper') || '#ffffff', layers };
}

export const mainFaces = p => { const f = p.faces || [], m = Math.max(0, ...f.map(a => a.w * a.h)); return f.filter(a => a.w * a.h >= 0.35 * m); };
export const isGhost = l => (l.opacity ?? 1) < 0.5;

// Cover-crop in source pixels. Uses focus if given, otherwise keeps the main faces, eyes in the upper part of the frame.
export function cropFor(p, w, h, l = {}) {
  const ar = w / h, z = Math.max(1, l.zoom || 1);
  let cw = p.w, ch = p.w / ar; if (ch > p.h) { ch = p.h; cw = p.h * ar; }
  cw /= z; ch /= z;
  let cx = p.w / 2, cy = p.h / 2; const f = mainFaces(p);
  if (l.focus) { cx = l.focus[0] * p.w; cy = l.focus[1] * p.h; }
  else if (f.length) {
    const x0 = Math.min(...f.map(a => a.x)), x1 = Math.max(...f.map(a => a.x + a.w)), y0 = Math.min(...f.map(a => a.y)), y1 = Math.max(...f.map(a => a.y + a.h));
    cx = (x0 + x1) / 2 * p.w; cy = (y0 + y1) / 2 * p.h + ch * 0.12;
    const top = (y0 - (y1 - y0) * 0.45) * p.h; if (cy - ch / 2 > top) cy = top + ch / 2; // keep hair
  }
  const left = Math.round(Math.min(Math.max(cx - cw / 2, 0), p.w - cw)), t = Math.round(Math.min(Math.max(cy - ch / 2, 0), p.h - ch));
  return { left, top: t, width: Math.max(1, Math.min(Math.round(cw), p.w - left)), height: Math.max(1, Math.min(Math.round(ch), p.h - t)) };
}

// Faces in page inches, with the fraction of each face lost to the crop.
export function facesOnPage(p, l) {
  const c = cropFor(p, l.at.w, l.at.h, l), s = l.at.w / c.width;
  return mainFaces(p).map(f => {
    const x = f.x * p.w, y = f.y * p.h, w = f.w * p.w, h = f.h * p.h;
    const ix = Math.max(0, Math.min(x + w, c.left + c.width) - Math.max(x, c.left)), iy = Math.max(0, Math.min(y + h, c.top + c.height) - Math.max(y, c.top));
    return { x: l.at.x + (x - c.left) * s, y: l.at.y + (y - c.top) * s, w: w * s, h: h * s, cut: 1 - ix * iy / (w * h) };
  });
}

// node layouts.mjs list [--photos 4 or 5-7] [--group family] [--pattern rise]
// node layouts.mjs patterns   -> design patterns of the studio albums and the layouts that show them
// node layouts.mjs use <layout> --album <dir> --spread 05 --ids P0001,P0002 [--text "Title|Body"]   -> writes work/spreads/05.json to edit further
// node layouts.mjs demo --album <dir>   -> one spread per layout with empty slots
import fs from 'node:fs';
import path from 'node:path';
import { args, ROOT, readJSON, writeJSON, loadAlbum, countTiles, cellOptions, overlaps, resolve } from './lib.mjs';
const a = args(), D = path.join(ROOT, 'layouts');
const all = fs.readdirSync(D).filter(f => f.endsWith('.json')).flatMap(f => readJSON(path.join(D, f)).map(l => ({ ...l, group: f.slice(0, -5) })));
const overridden = x => cellOptions(x).filter(c => c.kind && c.kind !== 'photo').length;
const slots = l => l.layers.reduce((n, x) => n + (x.kind === 'photo' ? (x.again ? 0 : 1) : x.kind === 'tiles' ? countTiles(x.split) - overridden(x) : x.kind === 'mosaic' ? x.cells.length - overridden(x) : x.kind === 'grid' ? x.rows.reduce((s, r) => s + (Array.isArray(r) ? r.length : r), 0) - overridden(x) : 0), 0);
const labels = x => cellOptions(x).map(c => c.label).filter(Boolean);
const texts = l => l.layers.reduce((n, x) => n + (x.kind === 'text' ? 1 : labels(x).length), 0);
const lies = l => overlaps(resolve({ size: { w: 30, h: 12 }, bleed: 0.125, photos: {} }, { ...l, type: l.type || 'spread' }).layers).length > 0;
// Sample words must never reach print: without text of its own, a text place is left out (keep = show them, for demos).
function build(l, ids = [], txt = [], keep = false) { let i = 0, t = 0; const has = s => keep || (s != null && s !== '');
  const layers = structuredClone(l.layers).map((x, k, L) => { if (x.forText) return has(txt[t]) && L.slice(k).some(y => y.kind === "text") ? x : null; if (x.kind === 'photo' && !x.again) { x.slot = i + 1; if (ids[i]) x.id = ids[i]; i++; } if (x.kind === 'grid' || x.kind === 'tiles' || x.kind === 'mosaic') { const n = slots({ layers: [x] }); x.slot = i + 1; x.ids = ids.slice(i, i + n); i += n; } if (x.kind === 'text') { const s = txt[t++]; if (!has(s)) return null; if (s) x.text = s; } for (const c of cellOptions(x)) if (c.label) { const s = txt[t++]; if (!has(s)) delete c.label; else if (s) c.label.text = s; } return x; }).filter(Boolean);
  return { type: l.type || 'spread', layout: l.name, group: l.group, ...(l.tags ? { tags: l.tags } : {}), ...(l.pattern ? { pattern: l.pattern } : {}), ...(l.bg ? { bg: l.bg } : {}), layers }; }
const cmd = a._[0];
const [lo, hi = lo] = String(a.photos || '').split('-').map(Number), tall = l => l.shape === 'tall' ? '[tall pages] ' : '';
if (cmd === 'list') { for (const l of all) if ((!a.photos || (slots(l) >= lo && slots(l) <= hi)) && (!a.group || l.group === a.group) && (!a.pattern || l.pattern?.includes(a.pattern))) console.log(`${l.group.padEnd(11)} ${l.name.padEnd(22)} ${String(slots(l)).padStart(2)} photos  ${texts(l)} text  ${lies(l) ? '[SHARP ON SHARP: 2 spreads per album at most] ' : ''}${l.pattern ? `{${l.pattern.join(' ')}} ` : ''}${tall(l)}${l.use}`); }
else if (cmd === 'use') { const l = all.find(x => x.name === a._[1]); if (!l) throw new Error('No layout named ' + a._[1]); const ids = a.ids ? String(a.ids).split(',') : [], album = loadAlbum(a.album || '.');
  if (ids.length !== slots(l)) console.log(`Note: ${l.name} has ${slots(l)} slots and ${ids.length} photo(s) were given.`);
  const f = path.join(album.dir, 'work', 'spreads', a.spread + '.json'); if (fs.existsSync(f) && !a.force) throw new Error(`${f} exists. Add --force to replace it.`); writeJSON(f, build(l, ids, a.text ? String(a.text).split('|') : [])); const nt = texts(l), gt = a.text ? String(a.text).split('|').filter(Boolean).length : 0; if (gt < nt) console.log(`Note: ${nt - gt} of ${nt} text place(s) left out; pass --text "A|B" to fill them.`); console.log(f); }
else if (cmd === 'demo') { const album = loadAlbum(a.album); all.forEach((l, i) => writeJSON(path.join(album.dir, 'work', 'spreads', `${String(i + 1).padStart(2, '0')}-${l.name}.json`), build(l, [], [], true))); console.log(all.length + ' layouts'); }
else if (cmd === 'patterns') { const m = {}; for (const l of all) for (const p of l.pattern || []) (m[p] ??= []).push(l.name); for (const [p, n] of Object.entries(m).sort((x, y) => y[1].length - x[1].length)) console.log(`${p.padEnd(16)} ${String(n.length).padStart(2)}  ${n.join(', ')}`); }
else console.log('Commands: list, patterns, use, demo');

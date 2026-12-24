// node layouts.mjs list [--photos 4] [--group family]
// node layouts.mjs use <layout> --album <dir> --spread 05 --ids P0001,P0002 [--text "Title|Body"]   -> writes work/spreads/05.json to edit further
// node layouts.mjs demo --album <dir>   -> one spread per layout with empty slots
import fs from 'node:fs';
import path from 'node:path';
import { args, ROOT, readJSON, writeJSON, loadAlbum, countTiles, overlaps, resolve } from './lib.mjs';
const a = args(), D = path.join(ROOT, 'layouts');
const all = fs.readdirSync(D).filter(f => f.endsWith('.json')).flatMap(f => readJSON(path.join(D, f)).map(l => ({ ...l, group: f.slice(0, -5) })));
const overridden = x => Object.values(x.cells || {}).filter(c => c.kind && c.kind !== 'photo').length;
const slots = l => l.layers.reduce((n, x) => n + (x.kind === 'photo' ? 1 : x.kind === 'tiles' ? countTiles(x.split) - overridden(x) : x.kind === 'grid' ? x.rows.reduce((s, r) => s + (Array.isArray(r) ? r.length : r), 0) - overridden(x) : 0), 0);
const labels = x => Object.keys(x.cells || {}).sort((p, q) => p - q).map(k => x.cells[k].label).filter(Boolean);
const texts = l => l.layers.reduce((n, x) => n + (x.kind === 'text' ? 1 : labels(x).length), 0);
const lies = l => overlaps(resolve({ size: { w: 30, h: 12 }, bleed: 0.125, photos: {} }, { ...l, type: l.type || 'spread' }).layers).length > 0;
function build(l, ids = [], txt = []) { let i = 0, t = 0;
  const layers = structuredClone(l.layers).map(x => { if (x.kind === 'photo') { x.slot = i + 1; if (ids[i]) x.id = ids[i]; i++; } if (x.kind === 'grid' || x.kind === 'tiles') { const n = slots({ layers: [x] }); x.slot = i + 1; x.ids = ids.slice(i, i + n); i += n; } if (x.kind === 'text' && txt[t++]) x.text = txt[t - 1]; for (const b of labels(x)) if (txt[t++]) b.text = txt[t - 1]; return x; });
  return { type: l.type || 'spread', layout: l.name, group: l.group, ...(l.tags ? { tags: l.tags } : {}), ...(l.bg ? { bg: l.bg } : {}), layers }; }
const cmd = a._[0];
if (cmd === 'list') { for (const l of all) if ((!a.photos || slots(l) === +a.photos) && (!a.group || l.group === a.group)) console.log(`${l.group.padEnd(11)} ${l.name.padEnd(22)} ${String(slots(l)).padStart(2)} photos  ${texts(l)} text  ${lies(l) ? '[OVERLAP: 2 spreads per album at most] ' : ''}${l.use}`); }
else if (cmd === 'use') { const l = all.find(x => x.name === a._[1]); if (!l) throw new Error('No layout named ' + a._[1]); const ids = a.ids ? String(a.ids).split(',') : [], album = loadAlbum(a.album || '.');
  if (ids.length !== slots(l)) console.log(`Note: ${l.name} has ${slots(l)} slots and ${ids.length} photo(s) were given.`);
  const f = path.join(album.dir, 'work', 'spreads', a.spread + '.json'); if (fs.existsSync(f) && !a.force) throw new Error(`${f} exists. Add --force to replace it.`); writeJSON(f, build(l, ids, a.text ? String(a.text).split('|') : [])); console.log(f); }
else if (cmd === 'demo') { const album = loadAlbum(a.album); all.forEach((l, i) => writeJSON(path.join(album.dir, 'work', 'spreads', `${String(i + 1).padStart(2, '0')}-${l.name}.json`), build(l))); console.log(all.length + ' layouts'); }
else console.log('Commands: list, use, demo');

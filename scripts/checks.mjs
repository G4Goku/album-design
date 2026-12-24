// Print and design rules. Errors block export; warnings need a look.
import sharp from 'sharp';
import { resolve, mainFaces, facesOnPage, cropFor, isGhost, isCover, SCRIPT_FONTS, TYPES, pool } from './lib.mjs';
import { renderLayers, flatten } from './engine.mjs';
const lum = (r, g, b) => { const f = v => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const over = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));

export async function checkAlbum(album, spreads, { whole = true } = {}) {
  const out = [], add = (s, level, rule, msg) => out.push({ spread: s, level, rule, msg }), used = new Map();
  await pool(spreads, 4, async s => {
    const e = (r, m) => add(s.id, 'error', r, m), w = (r, m) => add(s.id, 'warn', r, m), dpi = 72;
    let r; try { r = await renderLayers(album, s, dpi); } catch (err) { e(/font/i.test(err.message) ? 'font' : 'render', err.message); return; }
    const { page, layers: L } = r.resolved, mid = page.w / 2, areas = [];
    for (const [i, l] of L.entries()) {
      if (l.kind === 'photo') {
        // Centre rule: a photo belongs to one page. Only a designed, soft crossing may pass over the fold.
        const crosses = !isCover(s) && l.at.x < mid - 0.03 && l.at.x + l.at.w > mid + 0.03, name = l.id || 'slot ' + (l.slot ?? '?');
        if (crosses) {
          const bleeds = l.at.x <= 0 || l.at.y <= 0 || l.at.x + l.at.w >= page.w || l.at.y + l.at.h >= page.h;
          if (!l.backdrop) e('photo-fold', `${name} crosses the centre of the spread; keep it on one page`);
          else if (!(l.fade || (l.opacity ?? 1) <= 0.6 || (l.bw && (l.mask || bleeds)))) e('photo-fold', `${name} is a plain photo sitting on the centre; a crossing must fade, be faint, or be a black and white shape or band that runs off the page`);
        }
        const p = album.photos[l.id]; if (!p) { e('empty-slot', l.id ? `photo ${l.id} is not in the index` : `slot ${l.slot ?? '?'} has no photo`); continue; }
        used.set(l.id, [...(used.get(l.id) || []), { s: s.id, repeat: !!l.allowRepeat }]);
        const c = cropFor(p, l.at.w, l.at.h, l), res = Math.round(c.width / l.at.w);
        if (!isGhost(l)) { areas.push(l.at.w * l.at.h); if (res < 200) e('resolution', `${l.id} prints at ${res} DPI; make it smaller or crop less`); else if (res < 300) w('resolution', `${l.id} prints at ${res} DPI (300 is ideal)`); }
        else { if (res < 100) w('resolution', `ghost ${l.id} prints at ${res} DPI`); if (!crosses) continue; }
        if (l.backdrop && l.detail) { if (mainFaces(p).length) w('backdrop-detail', `${l.id} is marked as a detail but has faces in it; make sure they are only blurred bystanders`); continue; }
        for (const f of facesOnPage(p, l)) {
          if (f.h < 0.12) continue;
          if (crosses && f.cut < 0.98 && f.x < mid + album.gutterSafe && f.x + f.w > mid - album.gutterSafe) { e('face-gutter', `${l.id}: a face is on or close to the centre fold`); continue; }
          if (isGhost(l)) continue;
          if (f.cut > 0.1) (l.cropOK || f.cut >= 0.98 ? w : e)('face-cropped', `${l.id}: ${Math.round(f.cut * 100)}% of a face is cropped off; set focus or change the box`);
          if (f.cut >= 0.98) continue;
          if (!isCover(s) && f.x < mid + album.gutterSafe && f.x + f.w > mid - album.gutterSafe) (f.x < mid + 0.1 && f.x + f.w > mid - 0.1 ? e : w)('face-gutter', `${l.id}: a face ${f.x < mid + 0.1 && f.x + f.w > mid - 0.1 ? 'sits on' : 'is close to'} the centre fold`);
          if (f.cut <= 0.1 && (f.x < 0.15 || f.y < 0.15 || f.x + f.w > page.w - 0.15 || f.y + f.h > page.h - 0.15)) e('face-trim', `${l.id}: a face is in the trim zone`);
          for (const t of L.slice(i + 1)) {
            const b = t.kind === 'text' ? t.ink : t.kind === 'photo' || t.kind === 'rect' ? t.at : null; if (!b || (t.opacity ?? 1) < 0.15) continue;
            if (over(f, b) > 0.1 * f.w * f.h) e('face-covered', `${l.id}: a face is covered by ${t.kind === 'text' ? `text "${t.text.slice(0, 20)}"` : t.id || t.kind}`);
          }
        }
      }
      if (l.kind === 'text' && l.ink) {
        const b = l.ink, S = album.safe, n = `"${l.text.slice(0, 24).replace(/\s+/g, ' ')}"`, min = SCRIPT_FONTS.has(l.font) ? 18 : 9;
        if (b.x < S - 0.02 || b.y < S - 0.02 || b.x + b.w > page.w - S + 0.02 || b.y + b.h > page.h - S + 0.02) e('text-trim', `${n} is within ${S} in of the edge`);
        if (!isCover(s) && b.x < mid + 0.25 && b.x + b.w > mid - 0.25) e('text-gutter', `${n} runs into the centre fold`);
        if ((l.size || 11) < min) e('text-small', `${n} is ${l.size} pt; minimum is ${min} pt for this font`);
        for (const t of L.slice(i + 1)) if ((t.kind === 'photo' || t.kind === 'rect') && (t.opacity ?? 1) >= 0.15 && over(b, t.at) > 0.05 * b.w * b.h) e('text-covered', `${n} is hidden behind a ${t.kind}`);
        if (l.overflow) w('text-overflow', `${n} is larger than its box`);
        const below = r.layers.filter(x => L.indexOf(x.src) < i), base = await flatten(r, below), B = album.bleed;
        const x0 = Math.max(0, Math.round((b.x + B) * dpi)), y0 = Math.max(0, Math.round((b.y + B) * dpi)), bw = Math.min(r.W - x0, Math.max(1, Math.round(b.w * dpi))), bh = Math.min(r.H - y0, Math.max(1, Math.round(b.h * dpi)));
        const tc = await sharp({ create: { width: 1, height: 1, channels: 3, background: l.color || '#222' } }).raw().toBuffer(), tl = lum(tc[0], tc[1], tc[2]), cs = [];
        for (let y = y0; y < y0 + bh; y += 2) for (let x = x0; x < x0 + bw; x += 2) { const k = (y * r.W + x) * 3, v = lum(base[k], base[k + 1], base[k + 2]); cs.push((Math.max(v, tl) + 0.05) / (Math.min(v, tl) + 0.05)); }
        cs.sort((p, q) => p - q); const low = cs[Math.floor(cs.length * 0.1)], need = (l.size || 11) >= 18 ? 3 : 4.5;
        if (low < need * 0.6) e('text-contrast', `${n} is hard to read on what is behind it (contrast ${low.toFixed(1)}, needs ${need})`); else if (low < need) w('text-contrast', `${n} has weak contrast in places (${low.toFixed(1)}, aim for ${need})`);
      }
    }
    areas.sort((p, q) => q - p);
    if (areas.length > 1 && areas[0] < areas[1] * 1.4 && !/grid|family|sequence|seq|pair|stack/.test(`${s.layout} ${s.group || ''} ${s.tags || ''}`)) w('no-hero', `largest photo is only ${(areas[0] / areas[1]).toFixed(1)}x the next; no clear hero`);
  });
  for (const [id, u] of used) u.sort((p, q) => p.s.localeCompare(q.s)); for (const [id, u] of used) if (u.length > 1) add(u.at(-1).s, u.slice(1).every(x => x.repeat) || u.filter(x => !x.repeat).length <= 1 ? 'warn' : 'error', 'photo-repeated', `${id} is used ${u.length} times (spreads ${u.map(x => x.s).join(', ')})`);
  if (whole) {
    const inner = spreads.filter(s => !isCover(s));
    inner.forEach((s, i) => { const j = inner.slice(Math.max(0, i - 5), i).findLast(q => q.layout && q.layout === s.layout && s.layout !== 'custom'); if (j) add(s.id, 'warn', 'layout-repeated', `layout "${s.layout}" was used on spread ${j.id}; within five spreads`); });
    const goal = TYPES[album.type], real = s => (s.layers || []).reduce((n, l) => n + (l.kind === 'photo' ? 1 : l.kind === 'grid' ? (l.ids || []).length : 0), 0), avg = inner.reduce((n, s) => n + real(s), 0) / (inner.length || 1);
    if (inner.length >= 8 && avg < goal.avg) add('album', 'warn', 'few-photos', `average ${avg.toFixed(1)} photos per spread; aim for ${goal.avg} or more, using stacked layouts`);
    const stacked = s => { const p = resolve(album, s).layers.filter(l => l.kind === 'photo'); return p.some((a, i) => p.slice(i + 1).some(b => over(a.at, b.at) > 0.1 * b.at.w * b.at.h)); }, st = inner.filter(stacked).length;
    if (inner.length >= 8 && st / inner.length < goal.stacks) add('album', 'warn', 'few-stacks', `${st} of ${inner.length} spreads stack photos; aim for ${Math.round(goal.stacks * 100)}% or more`);
    const own = inner.filter(s => !s.layout || s.layout === 'custom').length; if (inner.length >= 8 && own / inner.length < 0.25) add('album', 'warn', 'originality', `${own} of ${inner.length} spreads are new compositions; aim for a quarter or more`);
  }
  const o = { error: 0, warn: 1 }; return out.sort((p, q) => o[p.level] - o[q.level] || p.spread.localeCompare(q.spread));
}

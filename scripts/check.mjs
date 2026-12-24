// node check.mjs <album> [--only 03]
import { args, loadAlbum, loadSpreads } from './lib.mjs';
import { checkAlbum } from './checks.mjs';
import { close } from './engine.mjs';
const a = args(), album = loadAlbum(a._[0] || '.'), sp = loadSpreads(album, a.only);
if (!sp.length) throw new Error('No spreads found');
try { const r = await checkAlbum(album, sp, { whole: !a.only }); for (const x of r) console.log(`${x.level.toUpperCase().padEnd(5)} ${x.spread.padEnd(10)} ${x.rule.padEnd(16)} ${x.msg}`);
  const n = r.filter(x => x.level === 'error').length; console.log(`${sp.length} spreads checked: ${n} error(s), ${r.length - n} warning(s)`); process.exitCode = n ? 1 : 0; } finally { await close(); }

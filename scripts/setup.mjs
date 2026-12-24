// Installs the face detector and fonts the skill needs. Safe to re-run: existing files are kept.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const G = 'https://raw.githubusercontent.com/google/fonts/main/ofl/';
const fonts = ['cormorantgaramond/CormorantGaramond[wght].ttf', 'cormorantgaramond/CormorantGaramond-Italic[wght].ttf',
  'playfairdisplay/PlayfairDisplay[wght].ttf', 'italiana/Italiana-Regular.ttf', 'cinzel/Cinzel[wght].ttf',
  'bodonimoda/BodoniModa[opsz,wght].ttf', 'poppins/Poppins-Light.ttf', 'poppins/Poppins-Regular.ttf', 'jost/Jost[wght].ttf',
  'pinyonscript/PinyonScript-Regular.ttf', 'allura/Allura-Regular.ttf', 'monsieurladoulaise/MonsieurLaDoulaise-Regular.ttf',
  'mrdehaviland/MrDeHaviland-Regular.ttf', 'parisienne/Parisienne-Regular.ttf', 'tenorsans/TenorSans-Regular.ttf',
  'manjari/Manjari-Regular.ttf', 'chilanka/Chilanka-Regular.ttf', 'quicksand/Quicksand[wght].ttf', 'forum/Forum-Regular.ttf'];
const jobs = fonts.map(f => [G + f.split('/').map(encodeURIComponent).join('/'), 'assets/fonts/' + path.basename(f).replace(/\[.*\]/, '')]);
jobs.push(['https://media.githubusercontent.com/media/opencv/opencv_zoo/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx', 'assets/models/yunet.onnx']);
let bad = 0;
await Promise.all(jobs.map(async ([url, rel]) => {
  const out = path.join(root, rel);
  if (fs.existsSync(out) && fs.statSync(out).size > 1000) return;
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(45000) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  } catch (e) { bad++; console.log('FAILED', rel, e.cause?.code || e.message); }
}));
console.log(bad ? `${bad} file(s) missing` : 'All fonts and the face model are in place.');
process.exitCode = bad ? 1 : 0;

// Face detection (YuNet). With lying:true the photo is also read turned a quarter to each side and upside down, because a baby in a lap or cradle is rarely upright.
import path from 'node:path';
import sharp from 'sharp';
import ort from 'onnxruntime-node';
import { ROOT } from './lib.mjs';
const S = 640; let session;
const iou = (b, k) => { const ix = Math.max(0, Math.min(b.x + b.w, k.x + k.w) - Math.max(b.x, k.x)), iy = Math.max(0, Math.min(b.y + b.h, k.y + k.h) - Math.max(b.y, k.y)), I = ix * iy; return I / (b.w * b.h + k.w * k.h - I); };
const back = { 0: b => b, 90: b => ({ ...b, x: b.y, y: 1 - b.x - b.w, w: b.h, h: b.w }), 180: b => ({ ...b, x: 1 - b.x - b.w, y: 1 - b.y - b.h }), 270: b => ({ ...b, x: 1 - b.y - b.h, y: b.x, w: b.h, h: b.w }) };
async function pass(buf, turn, min) {
  const { data, info } = await sharp(buf).resize(S, S, { fit: 'inside' }).rotate(turn).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const t = new Float32Array(3 * S * S);
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) { const i = (y * info.width + x) * 3, o = y * S + x; t[o] = data[i + 2]; t[S * S + o] = data[i + 1]; t[2 * S * S + o] = data[i]; }
  session ??= ort.InferenceSession.create(path.join(ROOT, 'assets', 'models', 'yunet.onnx'), { intraOpNumThreads: 1, interOpNumThreads: 1 });
  const r = await (await session).run({ input: new ort.Tensor('float32', t, [1, 3, S, S]) }), c = [];
  for (const s of [8, 16, 32]) { const n = S / s, cl = r['cls_' + s].data, ob = r['obj_' + s].data, bb = r['bbox_' + s].data;
    for (let i = 0; i < n * n; i++) { const q = Math.sqrt(Math.min(1, Math.max(0, cl[i])) * Math.min(1, Math.max(0, ob[i]))); if (q < min) continue;
      const w = Math.exp(bb[i * 4 + 2]) * s, h = Math.exp(bb[i * 4 + 3]) * s; c.push(back[turn]({ x: ((i % n + bb[i * 4]) * s - w / 2) / info.width, y: ((Math.floor(i / n) + bb[i * 4 + 1]) * s - h / 2) / info.height, w: w / info.width, h: h / info.height, q, turn })); } }
  return c;
}
export async function findFaces(buf, { lying = false } = {}) {
  const c = await pass(buf, 0, 0.65); if (lying) for (const t of [90, 270, 180]) c.push(...await pass(buf, t, 0.75));
  c.sort((p, q) => q.q - p.q); const keep = []; for (const b of c) if (!keep.some(k => iou(b, k) > 0.3)) keep.push(b);
  const z = v => Math.round(v * 1e4) / 1e4;
  return keep.map(b => ({ x: z(b.x), y: z(b.y), w: z(b.w), h: z(b.h), q: z(b.q), ...(b.turn ? { turn: b.turn } : {}) }));
}

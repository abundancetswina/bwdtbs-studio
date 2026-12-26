// node tools/check_paths.mjs <episode.ts> : walks every actor and camera through every frame and reports
// actors inside a prop (fire, lamp, table, column) or a wall, and cameras inside a wall. Exit 1 on any hit.
import {buildSync} from 'esbuild'; import {createRequire} from 'module'; import fs from 'fs'; import path from 'path';
const req = createRequire(import.meta.url);
const load = (f) => { const out = '/tmp/cp_' + path.basename(f) + '.cjs'; buildSync({entryPoints: [f], bundle: true, platform: 'node', format: 'cjs', outfile: out, logLevel: 'error', loader: {'.json': 'json'}}); return req(out); };
const {OBSTACLES} = load(path.resolve('src/rc/obstacles.ts'));
const mod = load(path.resolve(process.argv[2])); const ep = Object.values(mod).find((v) => v && v.shots);
const at = (k, f) => { if (!Array.isArray(k) || typeof k[0] === 'number') return k; // keyframes [[f, v], ...]
  if (f <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (f <= k[i][0]) { const [f0, a] = k[i - 1], [f1, b] = k[i], t = (f - f0) / (f1 - f0); return a.map((x, j) => x + (b[j] - x) * t); } return k[k.length - 1][1]; };
let hits = 0;
for (const s of ep.shots) { const W = OBSTACLES[s.set]; if (!W) continue;
  const inside = (x, z, pad) => { for (const o of W.obs) { if (o.c && Math.hypot(x - o.c[0], z - o.c[1]) < o.r + pad) return o.name;
      if (o.box && x > o.box[0] - pad && x < o.box[1] + pad && z > o.box[2] - pad && z < o.box[3] + pad) return o.name; } return null; };
  const wall = (x, z, pad) => { const w = W.walls ?? {}; return (w.xMin != null && x < w.xMin + pad) || (w.xMax != null && x > w.xMax - pad) || (w.zMin != null && z < w.zMin + pad) || (w.zMax != null && z > w.zMax - pad); };
  for (let f = 0; f < s.frames; f += 2) {
    for (const a of s.cast ?? []) { const moving = Array.isArray(a.p) && Array.isArray(a.p[0]); if (!moving && a.pose !== 'walk') continue;
      const [x, , z] = at(a.p, f); const n = inside(x, z, 0.22); if (n) { console.log(`${s.id} f${f}: ${a.who} walks through the ${n} at (${x.toFixed(2)}, ${z.toFixed(2)})`); hits++; f = s.frames; break; }
      if (wall(x, z, 0.25)) { console.log(`${s.id} f${f}: ${a.who} inside a wall at (${x.toFixed(2)}, ${z.toFixed(2)})`); hits++; f = s.frames; break; } }
    const c = at(s.cam.pos, f); if (c && wall(c[0], c[2], 0.15)) { console.log(`${s.id} f${f}: camera inside a wall at (${c[0].toFixed(2)}, ${c[2].toFixed(2)})`); hits++; break; }
    const pn = c && c[1] < 0.75 ? inside(c[0], c[2], 0.05) : null; if (pn) { console.log(`${s.id} f${f}: camera inside the ${pn}`); hits++; break; } } }
console.log(hits ? `${hits} path problem(s)` : 'paths OK'); process.exit(hits ? 1 : 0);

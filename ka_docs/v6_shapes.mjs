#!/usr/bin/env node
// V6 mouth shapes (17 Dec 2026): Rhubarb Lip Sync (MIT, Daniel S. Wolf; WebAssembly build, runs offline) listens to every line that is
// not the narrator's and says which mouth shape each sound needs. Output: one letter per frame (30 fps) for each speaking character.
// A closed lips (m b p) | B teeth together (ee, s) | C open (eh) | D wide open (ah) | E rounded (aw) | F puckered (oo, w) | G teeth on lip (f, v) | H tongue up (l) | X rest
// Usage (from remotion/): node ../ka_docs/v6_shapes.mjs <dir with voice.wav + segs.json> <out.json> <frames>      needs: ffmpeg, npm i rhubarb-lip-sync-wasm
import {createRequire} from 'module'; import {execFileSync} from 'child_process'; import fs from 'fs'; import path from 'path';
const {Rhubarb} = createRequire(path.join(process.cwd(), 'x.js'))('rhubarb-lip-sync-wasm');
const [dir, out, N] = [process.argv[2], process.argv[3], +process.argv[4]]; const segs = JSON.parse(fs.readFileSync(`${dir}/segs.json`, 'utf8')); const tr = {};
for (const s of segs) { if (s.who === 'narr' || s.who === 'narr_rc') continue;
  const pcm = execFileSync('ffmpeg', ['-v', 'error', '-ss', String(s.start), '-t', String(s.end - s.start), '-i', `${dir}/voice.wav`, '-ac', '1', '-ar', '16000', '-f', 's16le', '-']);
  const {mouthCues} = await Rhubarb.getLipSync(pcm, {dialogText: s.text.replace(/[“”‘…]/g, '').replace(/’/g, "'")});
  const t = (tr[s.who] ??= Array(N).fill('X')); for (const c of mouthCues) for (let f = Math.round((s.start + c.start) * 30); f < Math.round((s.start + c.end) * 30) && f < N; f++) t[f] = c.value; }
fs.writeFileSync(out, JSON.stringify(Object.fromEntries(Object.entries(tr).map(([k, v]) => [k, v.join('')]))));
for (const [k, v] of Object.entries(tr)) console.log(k, v.join('').replace(/X{6,}/g, ' … '));
process.exit(0);

// stills QA: one still per shot (60% in), one browser for all. node stills.mjs <bundle> <ep> <outdir> [composition] [ids,comma]
// 27 Dec 2026 (improver): other keys may sit between id and frames ({id: 's09', cut: true, frames: 47}); same pattern as ka_docs/v5_finish.py
import {openBrowser, selectComposition, renderStill} from '@remotion/renderer'; import fs from 'fs';
const [,, bundle, ep, out, comp = 'Episode', only = ''] = process.argv; const exe = fs.globSync('/opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell')[0];
fs.mkdirSync(out, {recursive: true}); const o = {browserExecutable: exe, chromiumOptions: {gl: 'angle'}}; const inputProps = {ep};
const b = await openBrowser('chrome', o); const c = await selectComposition({serveUrl: bundle, id: comp, inputProps, puppeteerInstance: b, ...o});
let t = 0; for (const m of fs.readFileSync(`src/ka5/episodes/${ep}.ts`, 'utf8').matchAll(/id: '(\w+)',[^\n{}]*?\bframes: (\d+)/g)) { const n = +m[2], frame = t + Math.floor(n * 0.6); t += n;
  if (only && !only.split(',').some((x) => m[1].startsWith(x))) continue;
  await renderStill({composition: c, serveUrl: bundle, output: `${out}/${m[1]}.png`, inputProps, frame, scale: 0.35, puppeteerInstance: b, ...o}); console.log(m[1], frame); }
await b.close({silent: true});

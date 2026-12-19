import {openBrowser, selectComposition, renderStill} from '@remotion/renderer'; import fs from 'fs';
// node .dbg_frames.mjs <bundle> <ep> <outdir> <frames,comma> [dbg json] [scale] [tag]
const [,, bundle, ep, out, frames, dbg = '{}', scale = '0.35', tag = ''] = process.argv; const exe = fs.globSync('/opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell')[0];
fs.mkdirSync(out, {recursive: true}); const o = {browserExecutable: exe, chromiumOptions: {gl: 'angle'}}; const inputProps = {ep, q: {dbg: JSON.parse(dbg)}};
const b = await openBrowser('chrome', o); const c = await selectComposition({serveUrl: bundle, id: 'Episode', inputProps, puppeteerInstance: b, ...o});
for (const fr of frames.split(',')) { await renderStill({composition: c, serveUrl: bundle, output: `${out}/${ep}${tag}_${String(fr).padStart(4, '0')}.png`, inputProps, frame: +fr, scale: +scale, puppeteerInstance: b, ...o}); }
await b.close({silent: true}); console.log('done', tag);

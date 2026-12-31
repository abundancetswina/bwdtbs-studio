// stills at chosen frames: node tools/q106_frames.mjs <bundle> <ep> <outdir> 0,30,75 [scale]
import {openBrowser, selectComposition, renderStill} from '@remotion/renderer'; import fs from 'fs';
const [,, bundle, ep, out, list, sc = '0.35'] = process.argv; const exe = fs.globSync('/opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell')[0];
fs.mkdirSync(out, {recursive: true}); const o = {browserExecutable: exe, chromiumOptions: {gl: 'angle'}}; const inputProps = {ep};
const b = await openBrowser('chrome', o); const c = await selectComposition({serveUrl: bundle, id: 'Episode', inputProps, puppeteerInstance: b, ...o});
for (const fr of list.split(',').map(Number)) { await renderStill({composition: c, serveUrl: bundle, output: `${out}/f${String(fr).padStart(4, '0')}.png`, inputProps, frame: fr, scale: +sc, puppeteerInstance: b, ...o}); console.log(fr); }
await b.close({silent: true});

// Lab stills: COMP=Lab CH=<chrome> node lab_stills.mjs test:frame,frame ...   (writes /tmp/claude-0/lab/<test>_<frame>.png)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public')});
for (const arg of process.argv.slice(2)) {
  const [test, fr] = arg.split(':');
  const comp = await selectComposition({serveUrl, id: process.env.COMP || 'Lab', inputProps: {test}, browserExecutable: process.env.CH});
  for (const f of fr.split(',').map(Number)) {
    const t = Date.now();
    await renderStill({composition: comp, serveUrl, output: `/tmp/claude-0/lab/${test}_${f}.png`, frame: f, inputProps: {test}, scale: 0.5, browserExecutable: process.env.CH, logLevel: 'error'});
    console.log('ok', test, f, Date.now() - t, 'ms');
  }
}

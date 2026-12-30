#!/usr/bin/env python3
"""KA v5 voices: one Kokoro take per line (cast voices), writes voice.wav + segs.json with exact line timings.
Usage: v5_voice.py <lines.json> <outdir>   lines = [{"who","text","gap"?}]"""
import os, sys, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
VOICE = {'narr': ('am_fenrir', 1.0), 'ruler': ('am_puck', 1.0), 'jesus': ('am_michael', 0.94), 'peter': ('am_echo', 1.02), 'andrew': ('am_liam', 1.0), 'philip': ('am_eric', 1.0),
         # long-form (12 Dec 2026): women and the angel
         'mara': ('af_heart', 0.96), 'ruth': ('af_bella', 0.97), 'angel': ('am_onyx', 0.9),
         # RC Shorts (26 Dec 2026): a bright storyteller and distinct character voices (free; for tests and characters)
         'narr_rc': ('am_puck', 1.06), 'judas': ('bm_lewis', 1.02), 'priest': ('bm_george', 0.95),
         # q99 (27 Dec 2026): Abram, an old man (Old Testament Shorts)
         'abram': ('bm_daniel', 0.92),
         # q101 (29 Dec 2026): Hagar (Genesis 16); the Angel of the LORD uses 'angel' (voice only, never a figure)
         'hagar': ('af_heart', 0.98),
         # q103 (30 Dec 2026): God's voice in Genesis 17 (voice and light only, never a figure): same voice as the Angel of the LORD
         'god': ('am_onyx', 0.88)}
D = os.path.expanduser('~/.cache/kokoro'); k = Kokoro(D + '/kokoro-v1.0.onnx', D + '/voices-v1.0.bin')
L = json.load(open(sys.argv[1])); out = sys.argv[2]; sr = 24000; t = 0.25; parts = [np.zeros(int(sr * 0.25))]; segs = []
for ln in L:
    v, sp = VOICE[ln['who']]; a, sr = k.create(ln['text'].replace('LORD', 'Lord'), voice=v, speed=sp, lang='en-us')
    nz = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, nz[0] - 200):nz[-1] + 600]
    segs.append({**ln, 'start': round(t, 3), 'end': round(t + len(a) / sr, 3)}); parts.append(a); t += len(a) / sr
    g = ln.get('gap', 0.32); parts.append(np.zeros(int(sr * g))); t += g
sf.write(out + '/voice.wav', np.concatenate(parts), sr); json.dump(segs, open(out + '/segs.json', 'w'), indent=1)
for s in segs: print(f"{s['start']:6.2f}-{s['end']:6.2f} {s['who']:6s} {s['text']}")
print('total', round(t, 2))

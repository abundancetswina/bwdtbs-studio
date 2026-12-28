#!/usr/bin/env python3
"""Audio-driven mouth tracks: per frame (30 fps) mouth-open 0..1 for each speaking character, from voice.wav + segs.json.
Usage: v5_mouth.py <dir with voice.wav, segs.json> <out.json> <frames>"""
import sys, json, numpy as np, soundfile as sf
d, out, N = sys.argv[1], sys.argv[2], int(sys.argv[3])
a, sr = sf.read(d + '/voice.wav'); segs = json.load(open(d + '/segs.json'))
hop = sr / 30; rms = np.array([np.sqrt(np.mean(a[int(i * hop):int((i + 1) * hop)] ** 2) + 1e-12) for i in range(N)])
tracks = {}
for s in segs:
    if s['who'] in ('narr', 'narr_rc'): continue
    t = tracks.setdefault(s['who'], np.zeros(N)); i0, i1 = int(s['start'] * 30), min(N, int(s['end'] * 30) + 1)
    seg = rms[i0:i1]; v = np.clip((seg / (np.percentile(seg, 90) + 1e-9)) ** 0.8, 0, 1); v[v < 0.12] = 0
    t[i0:i1] = np.maximum(t[i0:i1], v)
for k, t in tracks.items(): tracks[k] = [round(float(x), 3) for x in np.convolve(t, [0.25, 0.5, 0.25], 'same')]
json.dump(tracks, open(out, 'w')); print({k: sum(1 for x in v if x > 0) for k, v in tracks.items()})

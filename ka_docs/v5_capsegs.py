#!/usr/bin/env python3
"""Tighter captions (16 Dec 2026): splits each narrator line of segs.json at the real pauses in voice.wav, so the caption words
change with the voice instead of drifting across a pause. Run after the voices, before v5_finish.py; the shot list keeps using the
original line timings (episodes/<id>_segs.json). Usage: v5_capsegs.py <dir with voice.wav, segs.json>  (rewrites <dir>/segs.json, idempotent)"""
import sys, re, json, itertools, numpy as np, soundfile as sf
d = sys.argv[1]; a, sr = sf.read(d + '/voice.wav'); S = json.load(open(d + '/segs.json')); h = int(sr * 0.01)
rms = np.array([np.sqrt(np.mean(a[i:i + h] ** 2)) for i in range(0, len(a) - h, h)]); out = []
syl = lambda w: max(1, len(re.findall(r'[aeiouy]+', w.lower())))
for s in S:
    if s['who'] not in ('narr', 'narr_rc'): out.append(s); continue
    w = s['text'].split(); cut = [i + 1 for i, x in enumerate(w[:-1]) if re.search(r'[.,:;?!”]$', x)]
    i0, i1 = int(s['start'] * 100), int(s['end'] * 100); q = rms[i0:i1] < 0.006; sil = []; k = 0
    while k < len(q):
        if q[k]:
            j = k
            while j < len(q) and q[j]: j += 1
            if j - k >= 18 and k > 8 and j < len(q) - 8: sil.append((k / 100, j / 100))
            k = j
        else: k += 1
    if not cut or not sil: out.append(s); continue
    n = min(len(cut), len(sil)); sil = sorted(sorted(sil, key=lambda p: p[0] - p[1])[:n])
    tot = sum(map(syl, w)); speech = s['end'] - s['start'] - sum(b - x for x, b in sil)
    def cost(c):
        e = 0; off = 0
        for (x, b), i in zip(sil, c): e += abs(sum(map(syl, w[:i])) / tot * speech + off - x); off += b - x
        return e
    best = min(itertools.combinations(cut, n), key=cost); t = s['start']; p = 0
    for (x, b), i in zip(sil, best): out.append({**s, 'text': ' '.join(w[p:i]), 'start': round(t, 3), 'end': round(s['start'] + x, 3)}); t = s['start'] + b; p = i
    out.append({**s, 'text': ' '.join(w[p:]), 'start': round(t, 3), 'end': s['end']})
json.dump(out, open(d + '/segs.json', 'w'), indent=1, ensure_ascii=False)
for s in out: print(f"{s['start']:6.2f}-{s['end']:6.2f} {s['text']}")

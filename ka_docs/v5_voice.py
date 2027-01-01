#!/usr/bin/env python3
"""KA v5 voices: one Kokoro take per line (cast voices), writes voice.wav + segs.json with exact line timings.
Usage: v5_voice.py <lines.json> <outdir> [--no-level]   lines = [{"who","text","gap"?,"db"?}]
30 Dec 2026 (improver): every line is now brought to the same loudness before voice.wav is written (the executive measured God's voice
3.5 dB and Jesus' voice 5.5 dB under the narrator on q103 and q104; the producer fixed it by hand). Each line's RMS on its voiced
frames (see vrms) is moved to the narrator's own level (all narr* lines pooled; with no narrator, all lines pooled); if any peak
would pass 0.97 the WHOLE file is turned down by one common factor, so the lines stay level and nothing clips. Timings (segs.json) do
not change. "db": N on a line adds N dB to that line after levelling (a whisper: -3). --no-level writes the file exactly as before.
A voice.wav that already exists is never touched: only a new voicing is levelled."""
import os, sys, json, numpy as np, soundfile as sf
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
         'god': ('am_onyx', 0.88),
         # q105 (31 Dec 2026): Sarah, an old woman (Genesis 18)
         'sarah': ('bf_emma', 0.94),
         # lf11 (1 Jan 2027, first long video in the RC card look): Adam, Eve and the serpent (voice only) in Genesis 3
         'adam': ('am_adam', 0.96), 'eve': ('af_sarah', 0.96), 'serpent': ('bm_fable', 0.9)}
PEAK = 0.97
def vrms(x, h=480):
    """Loudness of the voiced part of a take: RMS over the 20 ms frames within 25 dB of its loud frames. The gate is relative, so the
    figure moves exactly with a gain (a fixed gate such as |x| > 0.02 counts more quiet samples after a boost and reads low)."""
    n = len(x) // h
    if n < 3: return 0.0
    p = np.mean(x[:n * h].reshape(n, h) ** 2, axis=1); top = np.percentile(p, 95)
    return float(np.sqrt(np.mean(p[p > top * 10 ** -2.5]))) if top > 0 else 0.0
def level(takes, whos, trims=None):
    """Gains (one per line) that bring every line to the narrator's pooled RMS; peak-safe by one common factor. Pure numpy."""
    trims = trims or [0] * len(takes); r = [vrms(a) for a in takes]
    ref = [a for a, w in zip(takes, whos) if w.startswith('narr')] or takes
    target = vrms(np.concatenate(ref)) or 0.15
    g = np.array([(target / x if x > 0 else 1.0) * 10 ** (d / 20) for x, d in zip(r, trims)])
    pk = max(float(np.abs(a).max()) * k for a, k in zip(takes, g))
    if pk > PEAK: g *= PEAK / pk
    return g
if __name__ == '__main__':
    from kokoro_onnx import Kokoro
    args = [x for x in sys.argv[1:] if not x.startswith('--')]; LEVEL = '--no-level' not in sys.argv
    D = os.path.expanduser('~/.cache/kokoro'); k = Kokoro(D + '/kokoro-v1.0.onnx', D + '/voices-v1.0.bin')
    L = json.load(open(args[0])); out = args[1]; sr = 24000; takes = []
    for ln in L:
        v, sp = VOICE[ln['who']]; a, sr = k.create(ln['text'].replace('LORD', 'Lord'), voice=v, speed=sp, lang='en-us')
        nz = np.where(np.abs(a) > 0.01)[0]; takes.append(a[max(0, nz[0] - 200):nz[-1] + 600])
    if LEVEL:
        g = level(takes, [ln['who'] for ln in L], [ln.get('db', 0) for ln in L])
        for ln, a, x in zip(L, takes, g): print(f"level {ln['who']:8s} {20 * np.log10(vrms(a) + 1e-9):6.1f} dB -> {20 * np.log10(vrms(a * x) + 1e-9):6.1f} dB  (gain {20 * np.log10(x):+.1f} dB, peak {np.abs(a * x).max():.2f})")
        takes = [a * x for a, x in zip(takes, g)]
    t = 0.25; parts = [np.zeros(int(sr * 0.25))]; segs = []
    for ln, a in zip(L, takes):
        segs.append({**ln, 'start': round(t, 3), 'end': round(t + len(a) / sr, 3)}); parts.append(a); t += len(a) / sr
        g = ln.get('gap', 0.32); parts.append(np.zeros(int(sr * g))); t += g
    sf.write(out + '/voice.wav', np.concatenate(parts), sr); json.dump(segs, open(out + '/segs.json', 'w'), indent=1)
    for s in segs: print(f"{s['start']:6.2f}-{s['end']:6.2f} {s['who']:6s} {s['text']}")
    print('total', round(t, 2))

#!/usr/bin/env python3
"""KA v5 voices with ElevenLabs takes (Abundance, 11 Dec 2026: "use ElevenLabs again, as much as we can stretch it").
Same output as v5_voice.py (voice.wav + segs.json with exact line timings), but the lines of every speaker listed in
el.json come from ONE ElevenLabs take per speaker (all of that speaker's lines, in order, separated by blank lines).
Speakers not in el.json fall back to the Kokoro cast voices.

Usage: v5_voice_el.py <lines.json> <outdir> <el.json> [chatterbox outdir]
With the 4th argument (17 Dec 2026), speakers not in el.json come from v6_voice_chatterbox.py --skip ... instead of Kokoro.
el.json = {"narr": {"file": "takes/narr.mp3", "lines": [[start, end], ...]}, "jesus": {...}}
  "lines" = one [start, end] per line of that speaker, in order, in seconds inside the take: the start of the line's first
  word and the end of its last word, copied from the "words" list that creative_get_flow_run_status returns.
  Each cut is snapped to the quiet point nearby so no word is clipped."""
import os, sys, json, subprocess, numpy as np, soundfile as sf

SR = 24000
KOK = {'narr': ('am_fenrir', 1.0), 'ruler': ('am_puck', 1.0), 'jesus': ('am_michael', 0.94), 'peter': ('am_echo', 1.02), 'andrew': ('am_liam', 1.0), 'philip': ('am_eric', 1.0)}
L = json.load(open(sys.argv[1])); out = sys.argv[2]; EL = json.load(open(sys.argv[3]))
base = os.path.dirname(os.path.abspath(sys.argv[3]))

def load(path):
    p = path if os.path.isabs(path) else os.path.join(base, path)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)

def quiet_near(a, t, lo, hi):
    """the quietest 10 ms point between t+lo and t+hi seconds"""
    h = int(SR * 0.01); i0 = max(0, int((t + lo) * SR)); i1 = min(len(a) - h, int((t + hi) * SR))
    if i1 <= i0: return t
    e = [np.sqrt(np.mean(a[i:i + h] ** 2)) for i in range(i0, i1, h)]
    return (i0 + int(np.argmin(e)) * h + h / 2) / SR

clips = {}
for who, spec in EL.items():
    a = load(spec['file']); n = len(spec['lines'])
    mine = [i for i, ln in enumerate(L) if ln['who'] == who]
    assert len(mine) == n, f'{who}: {n} cuts in el.json but {len(mine)} lines in lines.json'
    for k, (s, e) in enumerate(spec['lines']):
        prev_e = spec['lines'][k - 1][1] if k else 0
        next_s = spec['lines'][k + 1][0] if k + 1 < n else len(a) / SR
        s2 = quiet_near(a, s, -min(0.25, (s - prev_e) / 2), 0.0) if k else max(0, s - 0.05)
        e2 = quiet_near(a, e, 0.0, min(0.3, (next_s - e) / 2)) if k + 1 < n else min(len(a) / SR, e + 0.25)
        c = a[int(s2 * SR):int(e2 * SR)].copy()
        f = int(SR * 0.012); c[:f] *= np.linspace(0, 1, f); c[-f:] *= np.linspace(1, 0, f)
        clips[mine[k]] = c

if clips:  # one loudness for all ElevenLabs lines (RMS 0.08, the same as the Kokoro fallback lines)
    el_rms = np.sqrt(np.mean(np.concatenate(list(clips.values())) ** 2))
    clips = {i: c * (0.08 / (el_rms + 1e-9)) for i, c in clips.items()}
cb = {}
if len(sys.argv) > 4:
    ca, csr = sf.read(sys.argv[4] + '/voice.wav'); assert csr == SR
    for s in json.load(open(sys.argv[4] + '/segs.json')):
        assert L[s['i']]['text'] == s['text'], 'the Chatterbox voices belong to another script'
        cb[s['i']] = ca[int(s['start'] * SR):int(s['end'] * SR)]
kok = None
t = 0.25; parts = [np.zeros(int(SR * 0.25))]; segs = []
for i, ln in enumerate(L):
    if i in clips: a = clips[i]
    elif i in cb: a = cb[i]
    else:
        if kok is None:
            from kokoro_onnx import Kokoro
            D = os.path.expanduser('~/.cache/kokoro'); kok = Kokoro(D + '/kokoro-v1.0.onnx', D + '/voices-v1.0.bin')
        v, sp = KOK.get(ln['who'], ('am_adam', 1.0)); a, sr = kok.create(ln['text'], voice=v, speed=sp, lang='en-us')
        nz = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, nz[0] - 200):nz[-1] + 600]
        a = a / (np.sqrt(np.mean(a ** 2)) + 1e-9) * 0.08  # match ElevenLabs loudness roughly
    segs.append({**ln, 'start': round(t, 3), 'end': round(t + len(a) / SR, 3), 'voice': 'elevenlabs' if i in clips else 'chatterbox' if i in cb else 'kokoro'})
    parts.append(a); t += len(a) / SR
    g = ln.get('gap', 0.32); parts.append(np.zeros(int(SR * g))); t += g
v = np.concatenate(parts)
sf.write(out + '/voice.wav', np.clip(v, -1, 1), SR); json.dump(segs, open(out + '/segs.json', 'w'), indent=1, ensure_ascii=False)
for s in segs: print(f"{s['start']:6.2f}-{s['end']:6.2f} {s['who']:6s} {s['voice'][:3]} {s['text']}")
print('total', round(t, 2))

#!/usr/bin/env python3
"""RC sound design with REAL recorded sounds (Ricks Clips rule: never synthesized SFX), re-mixed onto a finished cut.
The picture is copied untouched; only the audio track is rebuilt (voice + Scott Buckley bed + SFX cue sheet).
usage: python3 ka_docs/rc/sfx_mix.py <finished.mp4> <voice dir: voice.wav> <cues.json> <out.mp4>
Library: remotion/public/sfx (see remotion/public/sfx/CREDITS.md). Levels are dB relative to the voice's speech RMS:
  hits / stings -8..-14, foley -14..-20, beds -24..-32. Music bed ~ -20 dB, ducked a further 5 dB under speech.
cues.json:
  {"music": ["file.mp3", offset_s, level_db]  (or several: [["file.mp3", offset_s, level_db, t0, t1], ...]), "dur": s,
   "beds":  [[file, t0, t1, db, fade_s], ...]                 # loops if the file is shorter than the span
   "steps": [[t0, t1, every_s, "glob", db, pan], ...]          # round-robin footsteps
   "hits":  [[t, "file or glob", db, pan, rate], ...]          # one-shots; rate < 1 lowers the pitch (slower)
   "fire":  [[t0, t1, db]]                                      # crackle bed (no CC fire recording yet: soft synthetic)
   "duck_out": [[t0, t1, db]]                                   # pull every bed and the music down (a dramatic silence)}
Master: -14 LUFS integrated, true peak -1.5 dBTP."""
import sys, os, json, glob, subprocess, numpy as np, soundfile as sf
from scipy.signal import resample_poly, lfilter
SR = 48000
VID, VD, CUES, OUT = sys.argv[1:5]
C = json.load(open(CUES)); ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'remotion', 'public')
LIB = os.path.join(ROOT, 'sfx'); rng = np.random.default_rng(7)
dur = C.get('dur') or float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', VID]))
N = int(dur * SR) + SR
db = lambda d: 10 ** (d / 20)
cache = {}
def load(name, rate=1.0):
    files = sorted(glob.glob(os.path.join(LIB, name))) or [os.path.join(LIB, name)]
    f = files[rng.integers(len(files))]
    key = (f, rate)
    if key not in cache:
        x, sr = sf.read(f, always_2d=True); x = x.T
        if x.shape[0] == 1: x = np.vstack([x, x])
        if sr != SR: x = resample_poly(x, SR, sr, axis=1)
        if rate != 1.0: x = resample_poly(x, int(1000 / rate), 1000, axis=1)  # slower = lower
        act = x[:, np.abs(x).max(0) > np.abs(x).max() * 0.05]
        cache[key] = x / (np.sqrt(np.mean(act ** 2)) + 1e-9)  # unit active RMS
    return cache[key]
def pan2(x, p):  # p -1..1, equal power
    a = (p + 1) * np.pi / 4; return np.vstack([x[0] * np.cos(a) * 1.41, x[1] * np.sin(a) * 1.41])
fx = np.zeros((2, N)); beds = np.zeros((2, N))
def put(buf, x, t, g):
    i = int(t * SR); n = min(x.shape[1], N - i)
    if n > 0 and i >= 0: buf[:, i:i + n] += x[:, :n] * g
# voice reference
voice, vsr = sf.read(f'{VD}/voice.wav')
if voice.ndim > 1: voice = voice.mean(1)
if vsr != SR: voice = resample_poly(voice, SR, vsr)
vv = np.zeros(N); vv[:min(N, len(voice))] = voice[:N]; VR = np.sqrt(np.mean(vv[np.abs(vv) > 0.02] ** 2))
for f, t0, t1, d, fd in C.get('beds', []):
    x = load(f); n = int((t1 - t0) * SR); reps = int(np.ceil(n / x.shape[1])) + 1; y = np.tile(x, reps)[:, :n]
    k = np.arange(n); y *= np.minimum(1, k / (fd * SR)) * np.minimum(1, (n - k) / (fd * SR)); put(beds, y, t0, VR * db(d))
for t0, t1, ev, g, d, p in C.get('steps', []):
    for t in np.arange(t0, t1, ev):
        put(fx, pan2(load(g, rate=rng.uniform(0.94, 1.06)), p), t + rng.uniform(-0.012, 0.012), VR * db(d + rng.uniform(-2, 1)))
for h in C.get('hits', []):
    t, f, d = h[:3]; p = h[3] if len(h) > 3 else 0; rate = h[4] if len(h) > 4 else 1.0
    put(fx, pan2(load(f, rate), p), t, VR * db(d))
for t0, t1, d in C.get('fire', []):
    n = int((t1 - t0) * SR); w = rng.standard_normal(n); roar = lfilter([0.04], [1, -0.97], w)
    cr = np.zeros(n); idx = rng.integers(0, n, int((t1 - t0) * 7)); cr[idx] = rng.uniform(0.2, 1, len(idx)); cr = lfilter([1], [1, -0.55], cr) * rng.standard_normal(n)
    y = roar / (np.abs(roar).max() + 1e-9) * 0.35 + cr / (np.abs(cr).max() + 1e-9) * 0.6; k = np.arange(n); y *= np.minimum(1, k / (0.6 * SR)) * np.minimum(1, (n - k) / (0.6 * SR))
    y = y / (np.sqrt(np.mean(y ** 2)) + 1e-9); put(beds, np.vstack([y, y]), t0, VR * db(d))
mus = np.zeros((2, N))
if C.get('music') and isinstance(C['music'][0], list):  # 2 Jan 2027 (lf11, long video): several pieces, [[file, offset_s, level_db, t0, t1], ...], 3 s crossfades
    for mf, off, md, a0, a1 in C['music']:
        a0 = max(0, a0 - 1.5) if a0 > 0 else 0; a1 = min(dur, a1 + 1.5); tw = OUT + '.m.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(off), '-stream_loop', '-1', '-i', os.path.join(ROOT, 'music', mf), '-t', str(a1 - a0), '-ac', '2', '-ar', str(SR), tw], check=True)
        m, _ = sf.read(tw); os.remove(tw); m = m.T; m = m / (np.sqrt(np.mean(m ** 2)) + 1e-9) * VR * db(md); tt = np.arange(m.shape[1]) / SR; L = m.shape[1] / SR
        m *= np.clip(tt / (3.0 if a0 > 0 else 0.3), 0, 1) * np.clip((L - tt) / 3.0, 0, 1); put(mus, m, a0, 1.0)
elif C.get('music'):
    mf, off, md = C['music']; tw = OUT + '.m.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(off), '-i', os.path.join(ROOT, 'music', mf), '-t', str(dur + 1), '-ac', '2', '-ar', str(SR), tw], check=True)
    m, _ = sf.read(tw); os.remove(tw); m = m.T[:, :N]; m = m / (np.sqrt(np.mean(m ** 2)) + 1e-9) * VR * db(md)
    tt = np.arange(m.shape[1]) / SR; m *= np.minimum(1, tt / 0.3) * np.clip((dur - tt) / 1.2, 0, 1); mus[:, :m.shape[1]] = m
# duck beds + music under speech (5 dB), fx a little (2 dB); dramatic silences from duck_out
sp = np.convolve((np.abs(vv) > 0.02).astype(float), np.ones(int(0.25 * SR)) / (0.25 * SR), 'same'); sp = np.clip(sp * 3, 0, 1)
g_bed = 1 - (1 - db(-5)) * sp; g_fx = 1 - (1 - db(-2)) * sp
dk = np.ones(N)
for t0, t1, d in C.get('duck_out', []):
    i0, i1 = int(t0 * SR), int(t1 * SR); ramp = int(0.08 * SR); dk[i0:i1] = np.minimum(dk[i0:i1], db(d))
dk = np.convolve(dk, np.ones(int(0.06 * SR)) / (0.06 * SR), 'same')
mix = (beds + mus) * g_bed * dk + fx * g_fx + np.vstack([vv, vv])
mix = mix[:, :int(dur * SR)]; mix /= np.abs(mix).max() * 1.05
tmp = OUT + '.mix.wav'; sf.write(tmp, mix.T, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9', '-ar', '48000', tmp + '.ln.wav'], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VID, '-i', tmp + '.ln.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', OUT], check=True)
os.remove(tmp); os.remove(tmp + '.ln.wav')
n_hits = len(C.get('hits', [])) + sum(len(np.arange(a, b, e)) for a, b, e, *_ in C.get('steps', []))
print(f'done {OUT}: {dur:.2f} s, {len(C.get("hits", []))} hits + steps = {n_hits} sound events ({n_hits / dur * 10:.1f} per 10 s)')

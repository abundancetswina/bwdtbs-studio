#!/usr/bin/env python3
"""KA v4 proof: join shots, mix sound (voice + synthesized music, ambience, footsteps, kneel thump, whooshes),
burn word captions + scripture badges with Pillow, encode. Usage: finish.py <shotdir> <out.mp4>"""
import sys, os, json, re, subprocess, numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, '/tmp/claude-0/rl/pipeline/vendor_audio')
import sfx_gen as S
from dsp import lp, hp

D, OUT = sys.argv[1], sys.argv[2]
A = '/tmp/claude-0/ka/audio'
FPS, W, H = 30, 1080, 1920
SHOTS = [('k4_open', 48), ('k4_run', 78), ('k4_ask', 102), ('k4_love', 75), ('k4_sad', 45), ('k4_away', 102)]
TOTAL = sum(n for _, n in SHOTS); DUR = TOTAL / FPS
cuts = np.cumsum([0] + [n for _, n in SHOTS]) / FPS

# ---------- audio ----------
SR = 48000
voice, vsr = sf.read(f'{A}/voice.wav')
voice = np.interp(np.arange(int(len(voice) * SR / vsr)) / SR, np.arange(len(voice)) / vsr, voice)
N = int(DUR * SR) + SR
mix = np.zeros((2, N))
def place(buf, x, t, g=1.0):
    i = int(t * SR); x = np.atleast_2d(x)
    if x.shape[0] == 1: x = np.vstack([x, x])
    n = min(x.shape[1], N - i)
    if n > 0: buf[:, i:i + n] += x[:, :n] * g
# music: own pad, D major -> B minor -> G -> A (sus) ; soft attack, swells into the love shot, minor at the walk-away
def pad(freqs, dur, bright=1400):
    t = np.arange(int(dur * SR)) / SR
    y = sum(np.sin(2 * np.pi * f * t * (1 + d)) for f in freqs for d in (-0.0025, 0, 0.0025)) / (3 * len(freqs))
    y = lp(y, bright, 2) if False else y
    env = np.minimum(1, t / 0.9) * np.minimum(1, (dur - t) / 1.2)
    return y * env
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
chords = [(0.0, 4.2, [50, 57, 62, 66]), (4.0, 3.8, [47, 54, 59, 62]), (7.6, 4.0, [43, 55, 59, 62, 66]), (11.4, 4.2, [47, 54, 57, 62])]
for t0, d, ns_ in chords: place(mix, pad([midi(m) for m in ns_], d + 0.8), t0, 0.22); place(mix, pad([midi(m + 12) for m in ns_[1:]], d + 0.8), t0, 0.07)
r = np.random.default_rng(7)
# ambience
S.SR = SR
place(mix, S.breeze(DUR, r, level=0.6), 0, 0.5)
place(mix, S.bird_chirps(cuts[4], r, density=0.6), 0, 0.35)
place(mix, S.babble(cuts[2], r, base=150, scale=1.0), 0, 0.05)
# footsteps: run from 1.05 s to the kneel (~3.6 s), faster cadence
for k, t in enumerate(np.arange(1.05, 3.45, 0.165)): place(mix, S.stroll_step(r, scuff=0.8), t, 0.55)
place(mix, S.push_thump(r), cuts[1] + 62 / FPS, 0.9)           # knees hit the road
for t in np.arange(cuts[5] + 0.3, DUR - 0.4, 0.52): place(mix, S.stroll_step(r, scuff=1.0), t, 0.22)  # slow steps away
for c in cuts[1:-1]: place(mix, S.whoosh(0.5, r, peak=0.25), c - 0.25, 0.25)
# voice + ducking
vv = np.zeros(N); vv[:len(voice)] = voice
env = np.convolve(np.abs(vv) > 0.02, np.ones(int(0.25 * SR)) / (0.25 * SR), 'same')
mix *= 1 - 0.35 * np.clip(env * 3, 0, 1)
mix += np.vstack([vv, vv]) * 1.0
mix = mix[:, :int(DUR * SR)]
mix /= np.abs(mix).max() * 1.05
sf.write('/tmp/claude-0/ka/mix.wav', mix.T, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/claude-0/ka/mix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9', '-ar', '48000', '/tmp/claude-0/ka/mix_ln.wav'], check=True)

# ---------- captions ----------
segs = json.load(open(f'{A}/segs.json'))
syl = lambda w: max(1, len(re.findall(r'[aeiouy]+', w.lower().strip('.,?!"'))))
cues = []  # (start, end, text, quote)
for s in segs:
    words = s['text'].split(); tot = sum(syl(w) for w in words); t = s['start']; span = s['end'] - s['start']
    chunks = []; cur = []
    for w in words:
        cur.append(w)
        if len(cur) == 3 or w[-1] in ',.?!': chunks.append(cur); cur = []
    if cur: chunks.append(cur)
    for ch in chunks:
        d = span * sum(syl(w) for w in ch) / tot
        cues.append((t, t + d, ' '.join(ch), s['who'] == 'ruler')); t += d
badges = [(4.2, 7.6, 'MARK 10:17'), (7.9, 10.1, 'MARK 10:21'), (10.25, DUR - 0.2, 'MARK 10:22')]
GOLDW = {'jesus', 'knelt', 'eternal', 'life?', 'loved', 'him.', 'sorrowful.', 'sad', 'teacher,', 'running'}
F = ImageFont.truetype('/tmp/claude-0/rl/remotion/public/Poppins-Bold.ttf', 88)
FB = ImageFont.truetype('/tmp/claude-0/rl/remotion/public/Poppins-Bold.ttf', 46)
def draw_frame(im, t):
    d = ImageDraw.Draw(im)
    for a, b, txt, q in cues:
        if a <= t < b:
            k = min(1, (t - a) / 0.12); sc = 0.82 + 0.18 * k if k < 1 else 1.0
            f = ImageFont.truetype('/tmp/claude-0/rl/remotion/public/Poppins-Bold.ttf', int(88 * sc))
            words = txt.upper().split(); txtw = [w for w in words]
            if q and cues[[c[2] for c in cues].index(txt) - 1][3] is False: txtw[0] = '“' + txtw[0]
            if q and txt.endswith('?'): txtw[-1] = txtw[-1] + '”'
            sp = d.textlength(' ', font=f); ws = [d.textlength(w, font=f) for w in txtw]; tw = sum(ws) + sp * (len(ws) - 1)
            x = (W - tw) / 2; y = 1360
            for w, wl in zip(txtw, ws):
                col = '#ffcf4a' if w.lower().strip('“”') in GOLDW else '#ffffff'
                d.text((x, y), w, font=f, fill=col, stroke_width=9, stroke_fill='#120c10'); x += wl + sp
    for a, b, txt in badges:
        if a <= t < b:
            al = min(1, (t - a) / 0.2, (b - t) / 0.2)
            tw = d.textlength(txt, font=FB); x0 = (W - tw) / 2 - 34; y0 = 1250
            ov = Image.new('RGBA', im.size, (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
            od.rounded_rectangle([x0, y0, x0 + tw + 68, y0 + 84], 42, fill=(250, 238, 210, int(235 * al)), outline=(120, 80, 30, int(255 * al)), width=5)
            od.text((x0 + 34, y0 + 12), txt, font=FB, fill=(90, 50, 20, int(255 * al)))
            im.alpha_composite(ov)
    return im

# ---------- video ----------
lst = '/tmp/claude-0/ka/concat.txt'
open(lst, 'w').write(''.join(f"file '{D}/{n}.mp4'\n" for n, _ in SHOTS))
dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', '/tmp/claude-0/ka/mix_ln.wav',
                        '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', OUT], stdin=subprocess.PIPE)
i = 0
while True:
    buf = dec.stdout.read(W * H * 3)
    if len(buf) < W * H * 3: break
    im = Image.frombuffer('RGB', (W, H), buf).convert('RGBA')
    enc.stdin.write(draw_frame(im, i / FPS).convert('RGB').tobytes()); i += 1
enc.stdin.close(); enc.wait(); print('frames', i, 'dur', DUR)

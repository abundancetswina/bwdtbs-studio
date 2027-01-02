#!/usr/bin/env python3
"""KA v5 finishing for LONG-FORM 16:9 episodes (12 Dec 2026, lf01). The Shorts finisher (v5_finish.py) is untouched.
Sound: voice + Scott Buckley music sections with crossfades (ducked under speech) + ambience per time range + footsteps,
-14 LUFS. Picture: title from frame 0, chapter cards, scripture badges, take-away cards, reflection question, Subscribe
card, lower-third captions timed from the real line timings.
Usage: v5_finish_wide.py <raw.mp4> <voice dir: voice.wav, segs.json> <episode.ts> <finish.json> <out.mp4>
finish.json keys:
  title: [line1, line2], title_until: s
  chapters: [[t, "CHAPTER 1", "The silence"], ...]            (card for 4 s)
  badges: [[t0, t1, "HEBREWS 13:5"], ...]
  cards: [[t0, t1, "1", "PRAY HONESTLY", "PSALM 34:18"], ...]   (take-aways)
  question: [t0, t1, "TEXT|TEXT"], subscribe: t
  music: [{"file": "x.mp3", "offset": s, "from": t0, "to": t1}, ...]   (3 s crossfades), music_level
  amb: [[t0, t1, "night"|"day"|"room"|"wind"|"market"], ...], walk: [[t0, t1, gain], ...]
  gold: [words]
  title_fs: [size1, size2], title_y2: y of the second line
  title_dy: px         moves the title (lf11: -50, clear of the heads)
  cap_off: [[t0, t1], ...]   no captions in these seconds (Scripture is written word by word inside the picture)"""
import sys, os, re, json, subprocess, numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pipeline', 'vendor_audio'))
import sfx_gen as S
from dsp import SR, lp

RAW, VD, EPTS, CFG, OUT = sys.argv[1:6]
C = json.load(open(CFG)); segs = json.load(open(f'{VD}/segs.json'))
FPS, W, H = 30, 1920, 1080
frames = [int(x) for x in re.findall(r"frames: (\d+)", open(EPTS).read())]
DUR = sum(frames) / FPS
PUB = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'remotion', 'public')
FONT, LORA = os.path.join(PUB, 'Poppins-Bold.ttf'), os.path.join(PUB, 'Lora-Variable.ttf')

# ---------------- sound ----------------
N = int(DUR * SR) + SR; bed = np.zeros((2, N)); r = np.random.default_rng(12)
def place(buf, x, t, g=1.0):
    i = int(t * SR); x = np.atleast_2d(x)
    if x.shape[0] == 1: x = np.vstack([x, x])
    n = min(x.shape[1], N - i)
    if n > 0 and i >= 0: buf[:, i:i + n] += x[:, :n] * g
def fade(n, a, b):  # fade-in a samples, fade-out b samples
    e = np.ones(n); a = min(a, n // 2); b = min(b, n // 2)
    if a: e[:a] = np.linspace(0, 1, a)
    if b: e[-b:] = np.linspace(1, 0, b)
    return e
voice, vsr = sf.read(f'{VD}/voice.wav')
if voice.ndim > 1: voice = voice.mean(1)
voice = np.interp(np.arange(int(len(voice) * SR / vsr)) / SR, np.arange(len(voice)) / vsr, voice)
vv = np.zeros(N); vv[:min(N, len(voice))] = voice[:N]
vr = np.sqrt(np.mean(vv[np.abs(vv) > 0.02] ** 2))
music = np.zeros((2, N)); XF = 3.0
for m in C.get('music', []):
    t0, t1 = m['from'], min(m['to'], DUR); tw = OUT + '.trk.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(m.get('offset', 0)), '-stream_loop', '-1', '-i', os.path.join(PUB, 'music', m['file']),
                    '-t', str(t1 - t0 + XF), '-ac', '2', '-ar', str(SR), tw], check=True)
    tr, _ = sf.read(tw); os.remove(tw); tr = tr.T
    tr = tr / (np.sqrt(np.mean(tr ** 2)) + 1e-9) * vr * C.get('music_level', 0.6)
    tr *= fade(tr.shape[1], int((XF if t0 > 0 else 0.6) * SR), int(XF * SR)); place(music, tr, t0 - (XF / 2 if t0 > 0 else 0))
amb = np.zeros((2, N))
for t0, t1, kind in C.get('amb', []):
    d = t1 - t0
    if d <= 0: continue
    e = fade(int(d * SR), int(1.2 * SR), int(1.2 * SR))
    def put(x, g): x = np.atleast_2d(x); n = min(x.shape[1], len(e)); place(amb, x[:, :n] * e[:n], t0, g)
    # 13 Dec 2026 (Abundance: "why is there always this wind sound"): no constant breeze any more. Wind only where the
    # story has it ('wind' = Horeb, 'wild' = light desert air); each place gets its own bed.
    if kind == 'night': put(S.crickets(d, r), 0.22)
    elif kind == 'room':  # quiet room tone + soft lamp crackle (+ faint crickets outside at night)
        n = int(d * SR); tone = lp(r.normal(0, 1, n), 260, 2); tone = tone / (np.abs(tone).max() + 1e-9) * 0.05
        cr = np.zeros(n)
        for t in r.uniform(0, d, int(d * 1.3)):
            i = int(t * SR); k = int(0.004 * SR); cr[i:i + k] += r.normal(0, 1, min(k, n - i)) * np.exp(-np.arange(min(k, n - i)) / (0.0012 * SR)) * r.uniform(0.02, 0.06)
        put(tone + cr, 1.0); put(S.crickets(d, r), 0.04)
    elif kind == 'wind': put(S.breeze(d, r, level=1.6), 0.9)
    elif kind == 'wild': put(S.breeze(d, r, level=0.35), 0.18); put(S.bird_chirps(d, r, density=0.15), 0.15)
    elif kind == 'market': put(S.bird_chirps(d, r, density=0.4), 0.2); put(S.babble(d, r, base=150, scale=1.0), 0.12)
    else: put(S.bird_chirps(d, r, density=0.5), 0.28); put(S.babble(d, r, base=150, scale=1.0), 0.03)
for t0, t1, g in C.get('walk', []):
    for t in np.arange(t0, t1, 0.52): place(amb, S.stroll_step(r, scuff=1.0), t, g)
for t in [c[0] for c in C.get('chapters', [])]: place(amb, S.whoosh(0.8, r, peak=0.25), max(0, t - 0.4), 0.18)
env = np.convolve((np.abs(vv) > 0.02).astype(float), np.ones(int(0.35 * SR)) / (0.35 * SR), 'same')
duck = 1 - C.get('duck', 0.62) * np.clip(env * 3, 0, 1)
mix = (music + amb) * duck + np.vstack([vv, vv])
mix = mix[:, :int(DUR * SR)]; mix /= np.abs(mix).max() * 1.05
tmp = OUT + '.mix.wav'; sf.write(tmp, mix.T, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', tmp + '.ln.wav'], check=True)

# ---------------- captions (lower third) ----------------
syl = lambda w: max(1, len(re.findall(r'[aeiouy]+', w.lower().strip('.,?!:;"“”'))))
cues = []
for s in segs:
    words = s['text'].split(); tot = sum(syl(w) for w in words); t = s['start']; span = s['end'] - s['start']
    ch, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) >= 7 or (w[-1] in '.?!:;' and len(cur) >= 2) or (w[-1] == ',' and len(cur) >= 4): ch.append(cur); cur = []
    if cur: ch.append(cur)
    for c in ch:
        d = span * sum(syl(w) for w in c) / tot; cues.append((t, t + d, c, s['who'])); t += d
GOLD = set(w.upper() for w in C.get('gold', []))
fc = {}
def font(n, f=FONT): return fc.setdefault((n, f), ImageFont.truetype(f, n))
def ctext(d, y, txt, f, fill, stroke=0, sf_=None):
    w = d.textlength(txt, font=f); d.text(((W - w) / 2, y), txt, font=f, fill=fill, stroke_width=stroke, stroke_fill=sf_)
SPK = {'narr': (255, 255, 255), 'mara': (214, 232, 255), 'ruth': (255, 226, 196), 'angel': (255, 240, 200)}
def alpha(t, a, b, k=0.35): return max(0, min(1, (t - a) / k, (b - t) / k))
def draw(im, t):
    ov = Image.new('RGBA', im.size); d = ImageDraw.Draw(ov)
    tu = C.get('title_until', 0)
    if t < tu:
        a = alpha(t, -1, tu, 0.6); l1, l2 = C['title']
        ctext(d, 70 + C.get('title_dy', 0), l1, font(C.get('title_fs', [78, 64])[0]), (255, 255, 255, int(255 * a)), 7, (18, 12, 16, int(255 * a)))
        if C.get('title_big2'): ctext(d, C.get('title_y2', 162 + C.get('title_dy', 0)), l2, font(C.get('title_fs', [78, 64])[1]), (255, 207, 74, int(255 * a)), 7, (18, 12, 16, int(255 * a)))  # 18 Dec 2026 (lf03 QA): a second title line that is part of the question, big and bright
        else: ctext(d, 160, l2, font(34, LORA), (255, 214, 120, int(255 * a)), 4, (18, 12, 16, int(220 * a)))
    for t0, k, name in C.get('chapters', []):
        if t0 <= t < t0 + 4.2:
            a = alpha(t, t0, t0 + 4.2, 0.5); x0 = 110
            pw = max(d.textlength(k, font=font(34)), d.textlength(name, font=font(68, LORA))) + 90
            d.rounded_rectangle([x0 - 30, 735, x0 + pw, 905], 26, fill=(14, 8, 14, int(190 * a)))
            d.rectangle([x0, 760, x0 + 6, 900], fill=(255, 201, 64, int(255 * a)))
            d.text((x0 + 30, 760), k, font=font(34), fill=(255, 214, 120, int(255 * a)), stroke_width=3, stroke_fill=(18, 12, 16, int(200 * a)))
            d.text((x0 + 30, 805), name, font=font(68, LORA), fill=(255, 255, 255, int(255 * a)), stroke_width=4, stroke_fill=(18, 12, 16, int(220 * a)))
    for t0, t1, ref in C.get('badges', []):
        if t0 <= t < t1:
            a = alpha(t, t0, t1, 0.25); f = font(40); tw = d.textlength(ref, font=f); x0, y0 = W - tw - 150, 60
            d.rounded_rectangle([x0, y0, x0 + tw + 64, y0 + 76], 38, fill=(250, 238, 210, int(240 * a)), outline=(120, 80, 30, int(255 * a)), width=4)
            d.text((x0 + 32, y0 + 12), ref, font=f, fill=(90, 50, 20, int(255 * a)))
    for t0, t1, num, head, ref in C.get('cards', []):
        if t0 <= t < t1:
            a = alpha(t, t0, t1, 0.4); w, h = 900, 230; x0, y0 = W - w - 80, 70
            hs = 50
            while d.textlength(head, font=font(hs)) > w - 220 and hs > 30: hs -= 2
            d.rounded_rectangle([x0, y0, x0 + w, y0 + h], 36, fill=(22, 14, 20, int(200 * a)))
            d.ellipse([x0 + 40, y0 + 45, x0 + 140, y0 + 145], fill=(255, 201, 64, int(255 * a)))
            nw = d.textlength(num, font=font(64)); d.text((x0 + 90 - nw / 2, y0 + 55), num, font=font(64), fill=(30, 18, 12, int(255 * a)))
            d.text((x0 + 175, y0 + 60), head, font=font(hs), fill=(255, 255, 255, int(255 * a)))
            d.text((x0 + 175, y0 + 140), ref, font=font(40, LORA), fill=(255, 214, 120, int(255 * a)))
    qs, qe, qt = C.get('question', [0, 0, ''])
    if qs <= t < qe:
        a = alpha(t, qs, qe, 0.4); lines = qt.split('|'); hh = 90 * len(lines) + 70
        qy = C.get('question_y', 200)  # 20 Dec 2026 (lf04 QA): finish.json can move the card off the face
        d.rounded_rectangle([260, qy, W - 260, qy + hh], 40, fill=(20, 12, 18, int(190 * a)))
        for i, ln in enumerate(lines): ctext(d, qy + 35 + i * 90, ln, font(64), (255, 207, 74, int(255 * a)) if i == 0 else (255, 255, 255, int(255 * a)))
    ss = C.get('subscribe', DUR)
    if t >= ss:
        sy = C.get('subscribe_y', 300)  # 20 Dec 2026 (lf04 QA): finish.json can move the card off the face
        a = min(1, (t - ss) / 0.5); d.rounded_rectangle([W / 2 - 330, sy, W / 2 + 330, sy + 170], 46, fill=(205, 32, 31, int(240 * a)))
        ctext(d, sy + 18, 'SUBSCRIBE', font(84), (255, 255, 255, int(255 * a))); ctext(d, sy + 118, 'for the next Bible story', font(34), (255, 236, 236, int(255 * a)))
    for t0, t1, ws, who in cues:
        if t0 <= t < t1 and not any(a <= t < b for a, b in C.get('cap_off', [])):  # cap_off (2 Jan 2027, lf11): the same words stand on a paper inside the picture
            f = font(50); sp = d.textlength(' ', font=f); wl = [d.textlength(w, font=f) for w in ws]; tw = sum(wl) + sp * (len(ws) - 1)
            x = (W - tw) / 2; y = 935; d.rounded_rectangle([x - 26, y - 12, x + tw + 26, y + 70], 20, fill=(10, 6, 10, 120))
            col = SPK.get(who, (255, 255, 255))
            for w, l in zip(ws, wl):
                g = w.strip('“”"‘’.,?!:;…').upper() in GOLD
                d.text((x, y), w, font=f, fill=(255, 207, 74, 255) if g else col + (255,), stroke_width=4, stroke_fill=(18, 12, 16, 255)); x += l + sp
    im.alpha_composite(ov); return im

dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', RAW, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', tmp + '.ln.wav',
                        '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
i = 0
while True:
    b = dec.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    enc.stdin.write(draw(Image.frombuffer('RGB', (W, H), b).convert('RGBA'), i / FPS).convert('RGB').tobytes()); i += 1
enc.stdin.close(); enc.wait(); os.remove(tmp); os.remove(tmp + '.ln.wav'); print('frames', i, 'dur', round(DUR, 2))

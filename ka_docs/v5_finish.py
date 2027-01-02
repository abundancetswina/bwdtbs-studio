#!/usr/bin/env python3
"""KA v5 finishing: sound design + music + voice mix (-14 LUFS), burned captions, scripture badges, hook title,
reflective-question card and Follow card on top of the rendered episode.
Usage: v5_finish.py <raw.mp4> <voice dir: voice.wav, segs.json> <episode.ts> <finish.json> <out.mp4>
finish.json: {"hook": [[line, color], ...], "hook_until": s, "badges": [[start, end, "MARK 10:17"], ...], "gold": [words],
              "question": [start, end, "TEXT"], "follow": start, "music": [[t, [midi notes]], ...], "night_from": s,
              "sfx": {"run": [t0, t1], "thump": t, "walk": [[t0, t1, gain]], "coins": [t, ...]}}"""
import sys, os, re, json, subprocess, numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pipeline', 'vendor_audio'))
import sfx_gen as S
from dsp import SR, lp

RAW, VD, EPTS, CFG, OUT = sys.argv[1:6]
C = json.load(open(CFG)); segs = json.load(open(f'{VD}/segs.json'))
FPS, W, H = 30, 1080, 1920
# 29 Dec 2026 (improver): two executive fixes that came back on three RC Shorts are now the default FOR THE RC LOOK ONLY (an episode is
# RC when its narrator voice is 'narr_rc'); every other episode renders exactly as before unless its finish.json sets the key.
#   "hook_pop": false  = hook lines that start at 0 s (or before) are full size from frame 0, no 0.15 s scale-in (RC default; old look: true)
#   "question_hold": true = a question card whose end is within 0.35 s of the video's end (or after it) stays at full opacity to the
#                          last frame instead of fading out (RC default; old look: false)
RC = any(s.get('who') == 'narr_rc' for s in segs)
HOOK_POP = C.get('hook_pop', not RC); Q_HOLD = C.get('question_hold', RC)
# 30 Dec 2026 (improver): the executives of q103 and q104 both asked for the burned caption to go while the question card carries the
# same words, so that is now the default FOR THE RC LOOK ONLY:
#   "question_cap": false = while the question card is up, a caption chunk whose words are ALL on the card is not drawn (RC default;
#                           old look: true). Words that are not on the card keep their caption, so no spoken word ever leaves the
#                           screen; "cap_hide" (q104) still hides everything in its spans whatever the words are.
Q_CAP = C.get('question_cap', not RC)
_nw = lambda w: re.sub(r'[^A-Z0-9’\']', '', w.upper().replace("'", '’'))
QWORDS = set(filter(None, (_nw(w) for w in re.split(r'[\s|]+', C.get('question', [0, 0, ''])[2]))))
# 27 Dec 2026 (improver): refuse a raw file that is not 1080x1920. A half-size preview used to be read as garbage frames and gave a
# silent 15 s file. Also: other keys may now sit between id and frames on a shot line ({id: 's09', cut: true, frames: 47, ...}).
_p = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', RAW], capture_output=True, text=True).stdout
_p = ','.join(re.findall(r'\d+', _p)[:2])  # ffprobe may add a trailing comma
if _p != f'{W},{H}':
    sys.exit(f"v5_finish: {RAW} is {_p.replace(',', 'x') or 'unreadable'}, but the finisher needs {W}x{H}. Render at full size, or for a preview only upscale first:\n"
             f"  ffmpeg -i {RAW} -vf scale={W}:{H}:flags=lanczos -c:v libx264 -crf 16 -an up.mp4")
frames = [int(x) for x in re.findall(r"id: '\w+',[^\n{}]*?\bframes: (\d+)", open(EPTS).read())]
cuts = np.cumsum([0] + frames) / FPS; DUR = cuts[-1]
FONT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'remotion', 'public', 'Poppins-Bold.ttf')
LORA = os.path.join(os.path.dirname(FONT), 'Lora-Variable.ttf')

# ---------------- sound ----------------
N = int(DUR * SR) + SR; mix = np.zeros((2, N)); r = np.random.default_rng(11)
def place(x, t, g=1.0):
    i = int(t * SR); x = np.atleast_2d(x)
    if x.shape[0] == 1: x = np.vstack([x, x])
    n = min(x.shape[1], N - i)
    if n > 0 and i >= 0: mix[:, i:i + n] += x[:, :n] * g
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
def pad(notes, dur):
    t = np.arange(int(dur * SR)) / SR
    y = sum(np.sin(2 * np.pi * midi(m) * t * (1 + d)) * (0.6 if m > 66 else 1) for m in notes for d in (-0.003, 0, 0.003)) / (3 * len(notes))
    y += 0.25 * sum(np.sin(4 * np.pi * midi(m) * t) for m in notes[:2]) / 2
    return lp(y, 2400, 2) * np.minimum(1, t / 1.0) * np.minimum(1, (dur - t) / 1.4)
mus = C.get('music', [])  # chord plan only needed when no track is used
# Music bed (Abundance, 11 Dec 2026): a CC BY track by Scott Buckley chosen to match the episode's mood, soft under the
# voice; it replaces the synth pad. finish.json "mood" picks it (or "music_track" names a file in remotion/public/music).
# Credit in every caption: Music: "<title>" by Scott Buckley (scottbuckley.com.au), CC BY 4.0.
MUSIC = {'hopeful': ('resolutions_scott_buckley.mp3', 70, 'Resolutions'), 'bittersweet': ('this_too_shall_pass_scott_buckley.mp3', 40, 'This Too Shall Pass')}
mfile, moff, mtitle = MUSIC.get(C.get('mood', 'hopeful'), MUSIC['hopeful'])
if isinstance(C.get('music_track'), str): mfile = C['music_track']
TRACK = os.path.join(os.path.dirname(FONT), 'music', mfile)
use_track = C.get('music_track', True) is not False and os.path.exists(TRACK)
if use_track:
    print('music:', mfile, 'from', C.get('music_offset', moff), 's')
    tw = OUT + '.track.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(C.get('music_offset', moff)), '-i', TRACK, '-t', str(DUR + 1), '-ac', '2', '-ar', str(SR), tw], check=True)
    tr, _ = sf.read(tw); os.remove(tw); tr = tr.T[:, :N]
    vtmp, vsr0 = sf.read(f'{VD}/voice.wav'); vr = np.sqrt(np.mean(vtmp[np.abs(vtmp) > 0.02] ** 2))
    tr = tr / (np.sqrt(np.mean(tr ** 2)) + 1e-9) * vr * C.get('music_level', 0.7)
    tt = np.arange(tr.shape[1]) / SR; tr *= np.minimum(1, tt / 0.4) * np.clip((DUR - tt) / 2.0, 0, 1)
    mix[:, :tr.shape[1]] += tr
for i, (t0, notes) in enumerate([] if use_track else mus):
    t1 = mus[i + 1][0] if i + 1 < len(mus) else DUR
    place(pad(notes, t1 - t0 + 1.2), t0, 0.2)
nf = C.get('night_from', DUR)
if C.get('breeze', 0) > 0: place(S.breeze(DUR, r, level=0.7), 0, C['breeze'])  # 13 Dec 2026: no constant wind bed by default (Abundance); set "breeze": gain in finish.json only for windy outdoor stories
place(S.bird_chirps(nf, r, density=0.55), 0, 0.3)
if nf < DUR and C.get('crickets', True): place(S.crickets(DUR - nf, r), nf, 0.22)  # 19 Dec 2026: "crickets": false for a storm at night
if C.get('babble', True): place(S.babble(min(14, DUR), r, base=150, scale=1.0), 0, 0.05)  # 13 Dec 2026: "babble": false for places with no crowd (Eden)
sx = C.get('sfx', {})
if 'run' in sx:
    for t in np.arange(sx['run'][0], sx['run'][1], 0.165): place(S.stroll_step(r, scuff=0.8), t, 0.5)
if 'thump' in sx: place(S.push_thump(r), sx['thump'], 0.9)
for t0, t1, g in sx.get('walk', []):
    for t in np.arange(t0, t1, 0.52): place(S.stroll_step(r, scuff=1.0), t, g)
# 19 Dec 2026 (Genesis 7): "rain": [[t0, t1, gain]] = heavy rain (dense patter + low wind), "water": [[t0, t1, gain]] = water lapping, "door": [t, ...] = a heavy wooden door swinging shut
for t0, t1, g in sx.get('rain', []):
    from scipy.signal import lfilter
    n = int((t1 - t0) * SR); w = r.standard_normal(n); hiss = lfilter([0.18], [1, -0.82], w) - lfilter([0.05], [1, -0.985], w)  # band-limited hiss
    drops = np.zeros(n); idx = r.integers(0, n, int((t1 - t0) * 260)); drops[idx] = r.uniform(0.3, 1.0, len(idx)); drops = lfilter([1], [1, -0.93], drops) * r.standard_normal(n) * 0.5
    rn = hiss + drops; fade = np.minimum(1, np.arange(n) / (1.2 * SR)) * np.minimum(1, (n - np.arange(n)) / (1.0 * SR)); rn = rn / (np.abs(rn).max() + 1e-9) * fade
    place(rn, t0, g); place(S.breeze(t1 - t0, r, level=0.8, gust=0.3, bright=500), t0, g * 0.6)
for t0, t1, g in sx.get('water', []): place(S.water_bed(t1 - t0, r, close=0.7), t0, g)
for t in sx.get('door', []): place(S.creak(1.1, r, rate0=70, rate1=120, scale=1.2), t, 0.35); place(S.push_thump(r), t + 1.1, 1.0)
# 21 Dec 2026 (Genesis 8:20): "fire": [[t0, t1, gain]] = an open fire (soft low roar + random crackles)
for t0, t1, g in sx.get('fire', []):
    from scipy.signal import lfilter
    n = int((t1 - t0) * SR); w = r.standard_normal(n); roar = lfilter([0.04], [1, -0.97], w)
    cr = np.zeros(n); idx = r.integers(0, n, int((t1 - t0) * 9)); cr[idx] = r.uniform(0.2, 1.0, len(idx)); cr = lfilter([1], [1, -0.6], cr) * r.standard_normal(n)
    fx = roar / (np.abs(roar).max() + 1e-9) * 0.5 + cr / (np.abs(cr).max() + 1e-9) * 0.7; fade = np.minimum(1, np.arange(n) / (0.6 * SR)) * np.minimum(1, (n - np.arange(n)) / (0.6 * SR))
    place(fx * fade, t0, g)
for t in sx.get('coins', []):
    for k in range(4): place(S.clink(r, dur=0.12, bright=1.2), t + k * 0.07 + r.uniform(0, 0.03), 0.18)
for c in cuts[1:-1]: place(S.whoosh(0.45, r, peak=0.22), c - 0.22, 0.14)
voice, vsr = sf.read(f'{VD}/voice.wav'); voice = np.interp(np.arange(int(len(voice) * SR / vsr)) / SR, np.arange(len(voice)) / vsr, voice)
vv = np.zeros(N); vv[:min(N, len(voice))] = voice[:N]
env = np.convolve((np.abs(vv) > 0.02).astype(float), np.ones(int(0.3 * SR)) / (0.3 * SR), 'same')
mix *= 1 - 0.4 * np.clip(env * 3, 0, 1); mix += np.vstack([vv, vv])
mix = mix[:, :int(DUR * SR)]; mix /= np.abs(mix).max() * 1.05
tmp = OUT + '.mix.wav'; sf.write(tmp, mix.T, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9', '-ar', '48000', tmp + '.ln.wav'], check=True)

# ---------------- captions ----------------
syl = lambda w: max(1, len(re.findall(r'[aeiouy]+', w.lower().strip('.,?!:;"'))))
cues = []
for s in segs:
    import re as _re; _tx = _re.sub(r'"([^"]*)"', r'“\1”', s['text']).replace("'s ", "’s ")  # 26 Dec 2026: straight quotes -> curly, one mark only
    words = _tx.split(); tot = sum(syl(w) for w in words); t = s['start']; span = s['end'] - s['start']; q = not s['who'].startswith('narr')  # 26 Dec 2026: narr_rc too (Bible check: narration must never look like a quote)
    ch, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) == 3 or w[-1] in ',.?!:;' or (C.get('cap_long') and len(cur) == 2 and max(len(x) for x in cur) >= C['cap_long']): ch.append(cur); cur = []  # 30 Dec 2026 (q104): "cap_long": N = a chunk closes at 2 words when one of them has N letters or more (long words stay full size); default off
    if cur: ch.append(cur)
    _m = []  # 1 Jan 2027 (q108): a chunk with no letter or digit in it (a lone …”) joins the chunk before it, so a quote's closing marks never stand alone
    for c in ch:
        if _m and not any(x.isalnum() for w in c for x in w): _m[-1] = _m[-1] + c
        else: _m.append(c)
    ch = _m
    for k, c in enumerate(ch):
        d = span * sum(syl(w) for w in c) / tot; ws = [w.upper() for w in c]
        if q and k == 0 and not ws[0].startswith('“'): ws[0] = '“' + ws[0]  # 24 Dec 2026: no double marks when lines.json already quotes Scripture
        if q and k == len(ch) - 1 and not ws[-1].endswith('”'): ws[-1] = ws[-1] + '”'
        cues.append((t, t + d, ws, s['who'])); t += d
GOLD = set(w.upper() for w in C.get('gold', []))
fc = {}
def font(n, f=FONT): return fc.setdefault((n, f), ImageFont.truetype(f, n))
def text_c(d, y, txt, size, fill, stroke=9, x=None):
    f = font(size); w = d.textlength(txt, font=f)
    while w > W - 110 and size > 40: size -= 4; f = font(size); w = d.textlength(txt, font=f)
    d.text(((W - w) / 2 if x is None else x, y), txt, font=f, fill=fill, stroke_width=stroke, stroke_fill='#120c10')
SPK = {'jesus': '#fff3d6', 'ruler': '#ffffff', 'peter': '#ffffff', 'andrew': '#ffffff', 'narr': '#ffffff', 'philip': '#ffffff'}
SPK = __import__('collections').defaultdict(lambda: '#ffffff', SPK)  # any other speaker (adam, eve, ...) gets white captions (14 Dec 2026)
def draw(im, t):
    d = ImageDraw.Draw(im)
    if t < C.get('hook_until', 0):  # hook title from frame 0
        for i, (line, col, at) in enumerate(C['hook']):
            if t >= at: k = 1 if (at <= 0 and not HOOK_POP) else min(1, (t - at) / 0.15); text_c(d, C.get('hook_y', 300) + i * int(130 * C.get('hook_scale', 1)), line, int(112 * C.get('hook_scale', 1) * (0.85 + 0.15 * k)), col, 11)
    qs, qe, qt = C.get('question', [0, 0, ''])
    if Q_HOLD and qe >= DUR - 0.35: qe = DUR + 9
    if qs <= t < qe:
        a = min(1, (t - qs) / 0.3, (qe - t) / 0.3); ov = Image.new('RGBA', im.size); od = ImageDraw.Draw(ov)
        lines = qt.split('|'); hh = 120 * len(lines) + 60
        qy = C.get('question_y', 230)  # 23 Dec 2026: move the card off a face (q92)
        od.rounded_rectangle([70, qy, W - 70, qy + hh], 46, fill=(20, 12, 18, int(170 * a)))
        for i, ln in enumerate(lines):
            sz = 92; f = font(sz); w = od.textlength(ln, font=f)
            while w > W - 200: sz -= 4; f = font(sz); w = od.textlength(ln, font=f)
            od.text(((W - w) / 2, qy + 25 + i * 120), ln, font=f, fill=(255, 207, 74, int(255 * a)) if i == 0 else (255, 255, 255, int(255 * a)))
        im.alpha_composite(ov); d = ImageDraw.Draw(im)
    fs = C.get('follow', DUR)
    if t >= fs:
        a = min(1, (t - fs) / 0.4); ov = Image.new('RGBA', im.size); od = ImageDraw.Draw(ov)
        od.rounded_rectangle([150, 260, W - 150, 470], 50, fill=(255, 201, 64, int(240 * a)))
        f = font(104); w = od.textlength('FOLLOW', font=f); od.text(((W - w) / 2, 268), 'FOLLOW', font=f, fill=(30, 18, 12, int(255 * a)))
        f = font(40); s2 = C.get('follow_sub', 'for the next Bible story'); w = od.textlength(s2, font=f); od.text(((W - w) / 2, 400), s2, font=f, fill=(30, 18, 12, int(255 * a)))
        im.alpha_composite(ov); d = ImageDraw.Draw(im)
    for a0, b0, ref, *by in C.get('badges', []):  # 28 Dec 2026: an optional 4th value moves this badge (y in px; default 1250)
        if a0 <= t < b0:
            nf = by[1] if len(by) > 1 else ''  # 2 Jan 2027 (q110): optional 5th value 'in' / 'out' / 'inout' = no fade there (a badge that continues across a cut)
            al = min(1, 1 if 'in' in nf else (t - a0) / 0.2, 1 if 'out' in nf else (b0 - t) / 0.2); ov = Image.new('RGBA', im.size); od = ImageDraw.Draw(ov); f = font(46)
            tw = od.textlength(ref, font=f); x0 = (W - tw) / 2 - 34; y0 = by[0] if by else 1250
            od.rounded_rectangle([x0, y0, x0 + tw + 68, y0 + 84], 42, fill=(250, 238, 210, int(235 * al)), outline=(120, 80, 30, int(255 * al)), width=5)
            od.text((x0 + 34, y0 + 12), ref, font=f, fill=(90, 50, 20, int(255 * al))); im.alpha_composite(ov); d = ImageDraw.Draw(im)
    for a0, b0, ws, who in cues:
        if any(h0 <= t < h1 for h0, h1 in C.get('cap_hide', [])): continue  # 30 Dec 2026 (q104): "cap_hide": [[t0, t1]] = no caption in these spans (the question card carries the words); default none
        if not Q_CAP and qs <= t < qe and all(_nw(w) in QWORDS for w in ws): continue  # RC default: the card already shows these words
        if a0 <= t < b0:
            k = min(1, (t - a0) / 0.12); f = font(int(86 * (0.84 + 0.16 * k)))
            sp = d.textlength(' ', font=f); wl = [d.textlength(w, font=f) for w in ws]
            if sum(wl) + sp * (len(ws) - 1) > W - 90:  # shrink a caption chunk that would run off the sides (14 Dec 2026)
                f = font(int(f.size * (W - 90) / (sum(wl) + sp * (len(ws) - 1)))); sp = d.textlength(' ', font=f); wl = [d.textlength(w, font=f) for w in ws]
            x = (W - sum(wl) - sp * (len(ws) - 1)) / 2  # 28 Dec 2026: "cap_y": [[t0, t1, y]] moves the caption for a while (on-screen text under it)
            for w, l in zip(ws, wl):
                d.text((x, next((y for c0, c1, y in C.get('cap_y', []) if c0 <= t < c1), 1360)), w, font=f, fill='#ffcf4a' if w.strip('“”.,?!:;') in GOLD else SPK[who], stroke_width=9, stroke_fill='#120c10'); x += l + sp
    return im

dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', RAW, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', tmp + '.ln.wav',
                        '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
i = 0
while True:
    b = dec.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    enc.stdin.write(draw(Image.frombuffer('RGB', (W, H), b).convert('RGBA'), i / FPS).convert('RGB').tobytes()); i += 1
enc.stdin.close(); enc.wait(); os.remove(tmp); os.remove(tmp + '.ln.wav'); print('frames', i, 'dur', round(DUR, 2))
if abs(i - sum(frames)) > 2: print(f'WARNING: the raw file has {i} frames but {os.path.basename(EPTS)} adds up to {sum(frames)}: a shot line was not read (keep id and frames on one line) or the raw render is not this cut')

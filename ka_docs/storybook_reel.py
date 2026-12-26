#!/usr/bin/env python3
"""Painted-storybook Short renderer (upgrade sprint, 26 Dec 2026).
Each scene = one painted 9:16 image; slow cinematic camera (push / drift / tilt), soft cross-dissolves, warm light bloom,
floating dust motes, word-timed captions (phrase of up to 4 words, current word gold), hook title, scripture badge.
Usage: storybook_reel.py <plan.json> <out.mp4>
plan.json: {"fps":30, "dur": s, "audio": "narr.mp3", "music": "<mp3>", "music_from": s,
            "words": [[text, start, end], ...], "gold": [WORDS], "hook": ["LINE", ...], "hook_until": s,
            "badges": [[start, end, "MATTHEW 5:1-2"]],
            "scenes": [{"img": "b1.png", "start": s, "end": s, "move": "push|pull|left|right|up|down", "focus": [fx, fy]}]}"""
import sys, json, os, math, subprocess, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
P = json.load(open(sys.argv[1])); OUT = sys.argv[2]; base = os.path.dirname(os.path.abspath(sys.argv[1]))
W, H, FPS = 1080, 1920, P.get('fps', 30); N = int(round(P['dur'] * FPS)); XF = 0.55  # cross-dissolve seconds
FB = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
fcap, fhook, fbadge = ImageFont.truetype(FB, 64), ImageFont.truetype(FB, 104), ImageFont.truetype(FB, 46)
SC = P['scenes']
for s in SC:  # upscale once with a little headroom for the camera move
    im = Image.open(os.path.join(base, s['img'])).convert('RGB'); k = 1.16 * W / im.width
    s['im'] = im.resize((int(im.width * k), int(im.height * k)), Image.LANCZOS)
ease = lambda t: t * t * (3 - 2 * t)
def cam(s, t):
    """crop box (cx, cy, scale) for scene s at local progress t 0..1"""
    m = s.get('move', 'push'); fx, fy = s.get('focus', [0.5, 0.5]); e = ease(min(1, max(0, t)))
    z0, z1 = {'push': (1.0, 1.13), 'pull': (1.13, 1.0)}.get(m, (1.06, 1.06))
    dx = {'left': (0.035, -0.035), 'right': (-0.035, 0.035)}.get(m, (0, 0)); dy = {'up': (0.03, -0.03), 'down': (-0.03, 0.03)}.get(m, (0, 0))
    z = z0 + (z1 - z0) * e
    return fx + dx[0] + (dx[1] - dx[0]) * e, fy + dy[0] + (dy[1] - dy[0]) * e, z
def frame_of(s, t_abs):
    t = (t_abs - s['start']) / max(0.01, s['end'] - s['start']); cx, cy, z = cam(s, t); im = s['im']
    w, h = W * (im.width / (1.16 * W)) / 1.16 / z * 1.16, 0  # visible width in image pixels
    vw = im.width / 1.16 / z; vh = vw * H / W
    x0 = min(max(0, cx * im.width - vw / 2), im.width - vw); y0 = min(max(0, cy * im.height - vh / 2), im.height - vh)
    return im.transform((W, H), Image.EXTENT, (x0, y0, x0 + vw, y0 + vh), Image.BICUBIC)
random.seed(3); motes = [(random.random(), random.random(), 2 + random.random() * 4, random.random() * 6.28, 0.3 + random.random() * 0.7) for _ in range(70)]
words = P['words']; gold = set(P.get('gold', []))
def phrase_at(t):
    """captions: group words into phrases of up to 4 (break at punctuation); return (list of words, index of current)"""
    groups, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) == 4 or w[0][-1] in '.,:;?!': groups.append(cur); cur = []
    if cur: groups.append(cur)
    for g in groups:
        if g[0][1] - 0.05 <= t <= g[-1][2] + 0.25:
            return g, max([i for i, w in enumerate(g) if w[1] - 0.05 <= t] or [0])
    return None, 0
def draw_text_outline(d, xy, txt, font, fill, ow=7, anchor='ms'):
    d.text(xy, txt, font=font, fill=fill, anchor=anchor, stroke_width=ow, stroke_fill=(20, 14, 10))
tmp = OUT + '.frames'; os.makedirs(tmp, exist_ok=True)
glow = Image.new('L', (W, H)); gd = ImageDraw.Draw(glow); gd.ellipse([W * 0.25, -H * 0.25, W * 1.15, H * 0.4], fill=110); glow = glow.filter(ImageFilter.GaussianBlur(220))
vig = Image.new('L', (W, H), 0); vd = ImageDraw.Draw(vig); vd.ellipse([-W * 0.35, -H * 0.2, W * 1.35, H * 1.2], fill=255); vig = vig.filter(ImageFilter.GaussianBlur(160))
warm = Image.new('RGB', (W, H), (255, 214, 150)); dark = Image.new('RGB', (W, H), (18, 10, 6))
for n in range(N):
    t = n / FPS
    act = [s for s in SC if s['start'] - XF / 2 <= t <= s['end'] + XF / 2] or [SC[-1]]
    fr = frame_of(act[0], t)
    if len(act) > 1:
        a = ease(min(1, max(0, (t - (act[1]['start'] - XF / 2)) / XF))); fr = Image.blend(fr, frame_of(act[1], t), a)
    fr = Image.composite(Image.blend(fr, warm, 0.18), fr, glow.point(lambda v: int(v * (0.85 + 0.15 * math.sin(t * 1.3)))))
    fr = Image.composite(fr, Image.blend(fr, dark, 0.55), vig)
    d = ImageDraw.Draw(fr, 'RGBA')
    for (mx, my, r, ph, sp) in motes:
        x = (mx * W + math.sin(t * 0.4 + ph) * 40) % W; y = (my * H - t * 22 * sp) % H; al = int(90 + 70 * math.sin(t * 2 + ph))
        d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 236, 190, max(0, al)))
    if t < P.get('hook_until', 0):  # hook title from frame 0
        a = 255 if t < P['hook_until'] - 0.4 else int(255 * (P['hook_until'] - t) / 0.4)
        for i, line in enumerate(P['hook']):
            col = (255, 207, 74, a) if line.startswith('*') else (255, 255, 255, a)
            draw_text_outline(d, (W / 2, 470 + i * 122), line.strip('*'), fhook, col, 9)
    for b0, b1, txt in P.get('badges', []):
        if b0 <= t <= b1:
            a = min(1, (t - b0) / 0.3, (b1 - t) / 0.3); tw = d.textlength(txt, font=fbadge)
            d.rounded_rectangle([W / 2 - tw / 2 - 34, 1180, W / 2 + tw / 2 + 34, 1260], 40, fill=(248, 236, 208, int(235 * a)), outline=(200, 150, 60, int(255 * a)), width=4)
            d.text((W / 2, 1222), txt, font=fbadge, fill=(70, 40, 16, int(255 * a)), anchor='mm')
    g, ci = phrase_at(t)
    if g and t >= P.get('hook_until', 0) - 0.2:
        txts = [w[0].upper() for w in g]; widths = [d.textlength(x + ' ', font=fcap) for x in txts]; x = W / 2 - sum(widths) / 2
        for i, (tx, wd) in enumerate(zip(txts, widths)):
            key = tx.strip('.,:;?!“”')
            col = (255, 207, 74) if (i == ci or key in gold) else (255, 255, 255)
            d.text((x, 1420), tx, font=fcap, fill=col, anchor='ls', stroke_width=7, stroke_fill=(20, 14, 10)); x += wd
    fr.save(f'{tmp}/f{n:05d}.jpg', quality=93)
    if n % 60 == 0: print('frame', n, '/', N, flush=True)
mus = os.path.join(base, P['music']) if not os.path.isabs(P['music']) else P['music']
cmd = ['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmp}/f%05d.jpg', '-i', os.path.join(base, P['audio']), '-ss', str(P.get('music_from', 70)), '-i', mus,
       '-filter_complex', f"[1:a]adelay={int(P.get('voice_at', 0.2) * 1000)}|{int(P.get('voice_at', 0.2) * 1000)},apad,asplit[v][vs];[2:a]volume=0.22,afade=t=in:d=1.2,afade=t=out:st={P['dur'] - 1.5}:d=1.5[m];[m][vs]sidechaincompress=threshold=0.05:ratio=4:attack=20:release=400[md];[md][v]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5[a]",
       '-map', '0:v', '-map', '[a]', '-t', str(P['dur']), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', OUT]
subprocess.run(cmd, check=True); print('done', OUT)

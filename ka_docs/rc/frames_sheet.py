#!/usr/bin/env python3
"""One labelled contact sheet of chosen moments of a video (30 Dec 2026, improver): every review agent built this by hand with ffmpeg.
Usage: python3 ka_docs/rc/frames_sheet.py <video> <out.jpg> t1 t2 ... [--w 360] [--cols N]
  a moment is  12.5       seconds
               f375       a frame number (the video's own frame rate)
               10:12:0.5  a range: from 10 s to 12 s in steps of 0.5 s (f300:f360:6 works too, in frames)
Each tile is 360 px wide (--w), with its time and frame number in a strip above it; a moment past the end is skipped with a warning.
Reads single frames only (no render, no re-encode), so it is safe to run while a render is going. Look at the sheet, not at loose files."""
import sys, io, os, math, subprocess
from PIL import Image, ImageDraw, ImageFont
a = sys.argv[1:]; opt = {'--w': 360, '--cols': 0}
for k in list(opt):
    if k in a: i = a.index(k); opt[k] = int(a[i + 1]); del a[i:i + 2]
if len(a) < 3: sys.exit(__doc__)
vid, out, moments = a[0], a[1], a[2:]
p = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate:format=duration', '-of', 'default=nw=1:nk=1', vid], capture_output=True, text=True).stdout.split()
if len(p) < 2: sys.exit(f'frames_sheet: cannot read {vid}')
n, d = (p[0].split('/') + ['1'])[:2]; fps = float(n) / float(d); dur = float(p[1])
def one(x): return (int(x[1:]) / fps, True) if x.lower().startswith('f') else (float(x), False)
T = []
for m in moments:
    if ':' in m:
        t0, t1, st = m.split(':'); (t0, fr), (t1, _) = one(t0), one(t1); st = float(st) / fps if fr else float(st)
        if st <= 0: sys.exit('frames_sheet: the step of a range must be above 0')
        k = 0
        while t0 + k * st <= t1 + 1e-6: T.append(t0 + k * st); k += 1
    else: T.append(one(m)[0])
W = opt['--w']; tiles = []
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'remotion', 'public', 'Poppins-Bold.ttf')
font = ImageFont.truetype(F, max(14, W // 16)) if os.path.exists(F) else ImageFont.load_default()
for t in T:
    if t < 0 or t >= dur: print(f'frames_sheet: {t:.2f} s is outside the video (0 to {dur:.2f} s), skipped'); continue
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.4f}', '-i', vid, '-frames:v', '1', '-vf', f'scale={W}:-2', '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True).stdout
    if not b: print(f'frames_sheet: no frame at {t:.2f} s, skipped'); continue
    fr = Image.open(io.BytesIO(b)).convert('RGB'); st = font.size + 12; im = Image.new('RGB', (W, fr.height + st), (0, 0, 0)); im.paste(fr, (0, st))  # label in a strip ABOVE the frame: nothing in the picture is covered
    ImageDraw.Draw(im).text((7, 4), f'{t:.2f} s  f{round(t * fps)}', font=font, fill=(255, 221, 90)); tiles.append(im)
if not tiles: sys.exit('frames_sheet: no frames to show')
h = tiles[0].height; cols = opt['--cols'] or min(len(tiles), 6 if h > W else 4); rows = math.ceil(len(tiles) / cols); g = 6
sheet = Image.new('RGB', (cols * W + (cols + 1) * g, rows * h + (rows + 1) * g), (24, 24, 28))
for i, im in enumerate(tiles): sheet.paste(im, (g + (i % cols) * (W + g), g + (i // cols) * (h + g)))
sheet.save(out, quality=88); print(f'{out}: {len(tiles)} frames, {cols} x {rows}, {sheet.width}x{sheet.height} px ({os.path.basename(vid)}, {fps:g} fps, {dur:.2f} s)')

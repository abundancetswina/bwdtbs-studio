#!/usr/bin/env python3
"""Measure a render the same way the reference was measured (KA_REFERENCE_ANALYSIS.md): 10 fps frames at 288x512,
luminance/contrast/black floor/saturation/edges, Farneback optical flow (camera vs local motion), cuts.
Usage: measure_video.py <video.mp4> [label]   -> prints a summary row and writes <video>.metrics.json"""
import sys, subprocess, json, numpy as np, cv2
v = sys.argv[1]; lab = sys.argv[2] if len(sys.argv) > 2 else v
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-vf', 'fps=10,scale=288:512', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, 512, 288, 3)
rows = []; pg = None; prev = None
for i, im in enumerate(fr):
    rgb = im[..., ::-1].astype(float) / 255; L = 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    r = dict(bright=L.mean(), contrast=L.std(), p5=np.percentile(L, 5), sat=hsv[..., 1].mean() / 255, black=(L < 0.08).mean(), shadow=(L < 0.3).mean(),
             warm=(rgb[..., 0] - rgb[..., 2]).mean(), edges=(cv2.Canny(g, 80, 160) > 0).mean())
    if pg is not None:
        fl = cv2.calcOpticalFlowFarneback(pg, g, None, 0.5, 3, 15, 3, 5, 1.2, 0); med = np.median(fl.reshape(-1, 2), axis=0)
        r.update(flow=np.linalg.norm(fl, axis=2).mean(), cam=abs(med[0]) + abs(med[1]), local=np.linalg.norm(fl - med, axis=2).mean())
        ha = cv2.calcHist([prev], [0, 1, 2], None, [8] * 3, [0, 256] * 3); hb = cv2.calcHist([im], [0, 1, 2], None, [8] * 3, [0, 256] * 3)
        r['hd'] = cv2.compareHist(cv2.normalize(ha, None).flatten(), cv2.normalize(hb, None).flatten(), cv2.HISTCMP_BHATTACHARYYA)
    pg, prev = g, im; rows.append({k: float(x) for k, x in r.items()})
json.dump(rows, open(v + '.metrics.json', 'w'))
m = lambda k: np.mean([r[k] for r in rows if k in r])
fl = [r for r in rows if 'flow' in r]
out = dict(label=lab, bright=m('bright'), contrast=m('contrast'), p5=m('p5'), sat=m('sat'), black=m('black'), shadow=m('shadow'), warm=m('warm'), edges=m('edges'),
           flow=m('flow'), local=m('local'), still=sum(r['flow'] < 0.15 for r in fl) / len(fl), cam=sum(r['cam'] > 0.3 for r in fl) / len(fl),
           cuts=sum(r['hd'] > 0.35 for r in fl), secs=len(rows) / 10)
print(json.dumps({k: (round(x, 3) if isinstance(x, float) else x) for k, x in out.items()}))

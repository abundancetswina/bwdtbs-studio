import cv2, numpy as np, glob, json
fs = sorted(glob.glob('f10/*.png')); T = len(fs)
rows = []; prev = None; prevg = None; prevcap = None
for i, p in enumerate(fs):
    im = cv2.imread(p); h, w = im.shape[:2]
    rgb = im[..., ::-1].astype(float) / 255
    L = 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    r = dict(t=i / 10, bright=L.mean(), contrast=L.std(), p5=np.percentile(L, 5), p95=np.percentile(L, 95),
             sat=hsv[..., 1].mean() / 255, black=(L < 0.08).mean(), shadow=(L < 0.3).mean(), hi=(L > 0.9).mean(),
             warm=(rgb[..., 0] - rgb[..., 2]).mean(), edges=(cv2.Canny(g, 80, 160) > 0).mean())
    if prevg is not None:
        flow = cv2.calcOpticalFlowFarneback(prevg, g, None, 0.5, 3, 15, 3, 5, 1.2, 0)
        mag = np.linalg.norm(flow, axis=2)
        med = np.median(flow.reshape(-1, 2), axis=0)  # global (camera-like) motion
        resid = np.linalg.norm(flow - med, axis=2)
        r.update(flow=mag.mean(), cam_dx=med[0], cam_dy=med[1], local=resid.mean())
        hist_a = cv2.calcHist([prev], [0, 1, 2], None, [8, 8, 8], [0, 256] * 3); hist_b = cv2.calcHist([im], [0, 1, 2], None, [8, 8, 8], [0, 256] * 3)
        r['histdiff'] = cv2.compareHist(cv2.normalize(hist_a, None).flatten(), cv2.normalize(hist_b, None).flatten(), cv2.HISTCMP_BHATTACHARYYA)
        cap = g[int(h * 0.66):int(h * 0.74), int(w * 0.15):int(w * 0.85)]
        r['capchange'] = float(np.abs(cap.astype(float) - prevcap.astype(float)).mean())
    prevcap = g[int(h * 0.66):int(h * 0.74), int(w * 0.15):int(w * 0.85)]
    prev, prevg = im, g; rows.append(r)
json.dump([{k: float(v) for k, v in r.items()} for r in rows], open('metrics.json', 'w'))
import statistics as st
body = [r for r in rows if r['t'] < 45]
def s(k): v = [r[k] for r in body if k in r]; return f"{np.mean(v):.3f} (p10 {np.percentile(v,10):.3f}, p90 {np.percentile(v,90):.3f})"
for k in ['bright', 'contrast', 'p5', 'p95', 'sat', 'black', 'shadow', 'hi', 'warm', 'edges', 'flow', 'local']: print(k.ljust(9), s(k))
cuts = [r['t'] for r in body if r.get('histdiff', 0) > 0.35]
print('cuts', len(cuts), cuts)
still = sum(1 for r in body if r.get('flow', 1) < 0.15) / len(body)
print('frames with almost no motion %.1f%%' % (still * 100))
camf = sum(1 for r in body if abs(r.get('cam_dx', 0)) + abs(r.get('cam_dy', 0)) > 0.3) / len(body)
print('frames with global (camera) motion %.1f%%' % (camf * 100))

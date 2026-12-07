import sys, numpy as np
from PIL import Image, ImageFilter
def m(p):
    im = Image.open(p).convert('RGB').resize((540, 960)); a = np.asarray(im).astype(float) / 255
    hsv = np.asarray(im.convert('HSV')).astype(float) / 255
    L = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
    e = np.asarray(im.convert('L').filter(ImageFilter.FIND_EDGES)).astype(float) / 255
    return dict(bright=L.mean(), contrast=L.std(), sat=hsv[..., 1].mean(), shadow=(L < 0.3).mean(), black=(L < 0.08).mean(), highlight=(L > 0.9).mean(), edges=(e > 0.25).mean())
rows = [(p.split('/')[-1], m(p)) for p in sys.argv[1:]]
keys = list(rows[0][1])
print('frame'.ljust(28) + ''.join(k.rjust(10) for k in keys))
for n, r in rows: print(n.ljust(28) + ''.join(f'{r[k]:10.3f}' for k in keys))

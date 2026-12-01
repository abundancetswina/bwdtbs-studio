#!/usr/bin/env python3
# Defect scan for rendered videos: flags garbled (tiled) frames. Usage: python3 pipeline/v2_scan.py video.mp4
import subprocess, sys, numpy as np, os
from PIL import Image
# defect scan: tiled/garbled frames repeat a block vertically; measure the best vertical self-similarity
vid=sys.argv[1]; d='/tmp/claude-0/scanf'; os.makedirs(d,exist_ok=True)
for fn in os.listdir(d): os.remove(f'{d}/{fn}')
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',vid,'-vf','scale=108:192',f'{d}/%04d.png'])
bad=[]; scores={}
for fn in sorted(os.listdir(d)):
    a=np.asarray(Image.open(f'{d}/{fn}').convert('L')).astype(float)
    best=min(np.mean(np.abs(a[p:]-a[:-p])) for p in range(30,46))
    i=int(fn[:4])-1; scores[i]=best
    if best<1.2: bad.append(i)
print(len(bad),'bad', bad[:80]); print('ref 30:',round(scores.get(30,0),2),' 520:',round(scores.get(520,0),2))

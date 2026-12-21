import json, glob, numpy as np, soundfile as sf
parts=[]; segs=[]; t=0.0; gi=0
for d in sorted(glob.glob('work/lf09/chunk[0-9][0-9]')):
    w, sr = sf.read(d+'/voice.wav'); S=json.load(open(d+'/segs.json'))
    for s in S: s=dict(s); s['start']=round(s['start']+t,3); s['end']=round(s['end']+t,3); s['i']=gi; gi+=1; segs.append(s)
    parts.append(w); t+=len(w)/sr
sf.write('work/lf09/voice.wav', np.concatenate(parts), sr); json.dump(segs, open('work/lf09/segs.json','w'), indent=1, ensure_ascii=False)
print(len(segs),'lines', round(t,1),'s')

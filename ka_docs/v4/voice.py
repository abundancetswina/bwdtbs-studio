import os, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
D=os.path.expanduser('~/.cache/kokoro'); k=Kokoro(D+'/kokoro-v1.0.onnx', D+'/voices-v1.0.bin')
P=[("narr","am_fenrir","A young ruler came running to Jesus, and knelt before Him."),
   ("ruler","am_puck","Good Teacher, what shall I do that I may inherit eternal life?"),
   ("narr","am_fenrir","Then Jesus, looking at him, loved him."),
   ("narr","am_fenrir","But he was sad at this word, and went away sorrowful.")]
out=[];sr=24000;t=0.35;segs=[]
out.append(np.zeros(int(sr*0.35)))
for i,(who,v,txt) in enumerate(P):
  a,sr=k.create(txt,voice=v,speed=1.0,lang='en-us')
  nz=np.where(np.abs(a)>0.01)[0]; a=a[max(0,nz[0]-200):nz[-1]+800]
  segs.append({"who":who,"text":txt,"start":round(t,3),"end":round(t+len(a)/sr,3)})
  out.append(a); t+=len(a)/sr
  gap=0.45 if i<3 else 0.6; out.append(np.zeros(int(sr*gap))); t+=gap
sf.write('voice.wav',np.concatenate(out),sr); json.dump(segs,open('segs.json','w'),indent=1); print(json.dumps(segs,indent=1), t)

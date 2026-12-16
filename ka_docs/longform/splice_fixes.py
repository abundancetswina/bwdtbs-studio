#!/usr/bin/env python3
# (made for lf02, 16 Dec 2026: change the episode id; /root/ids = the shot ids to re-render)
# render the shots listed in /root/ids, then splice them over raw.mp4 -> raw2.mp4
import re,subprocess,os
R='/home/claude/bwdtbs-studio/'; W=R+'work/lf02/fx/'; os.makedirs(W,exist_ok=True)
ids=open('/root/ids').read().split(); t=0; rng={}
for d,n in re.findall(r"id: '(\w+)', frames: (\d+)",open(R+'remotion/src/ka5/episodes/lf02.ts').read()): rng[d]=(t,t+int(n)); t+=int(n)
B='/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'
parts=[]; cur=0
def keep(a,b):
    if b<=a: return
    o=f'{W}k{a:05d}.mp4'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{a/30:.5f}','-i',R+'work/lf02/raw.mp4','-frames:v',str(b-a),'-an','-c:v','libx264','-crf','14','-preset','veryfast','-pix_fmt','yuv420p','-video_track_timescale','15360',o],check=True); parts.append(o)
for d in ids:
    a,b=rng[d]; o=f'{W}{d}.mp4'
    if not os.path.exists(o):
        subprocess.run(['npx','remotion','render','/root/bundle2','EpisodeWide',o+'.tmp.mp4','--props={"ep":"lf02"}',f'--frames={a}-{b-1}','--concurrency=1','--gl=angle','--crf=14','--x264-preset=veryfast','--muted','--browser-executable='+B,'--log=error'],cwd=R+'remotion',check=True)
        subprocess.run(['ffmpeg','-v','error','-y','-i',o+'.tmp.mp4','-an','-c:v','libx264','-crf','14','-preset','veryfast','-pix_fmt','yuv420p','-video_track_timescale','15360',o],check=True)
    print('done',d,b-a,flush=True)
for d in ids:
    a,b=rng[d]; keep(cur,a); parts.append(f'{W}{d}.mp4'); cur=b
keep(cur,t)
open(W+'l.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',W+'l.txt','-c','copy',R+'work/lf02/raw2.mp4'],check=True)
print('FIXDONE',t,flush=True)

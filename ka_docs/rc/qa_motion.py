#!/usr/bin/env python3
"""Motion QA gate (Ricks Clips thresholds, see ka_docs/rc/EXECUTIVE.md).
usage: python3 qa_motion.py video.mp4 [--sheet out.jpg] [--json out.json]
Measures on a 180x320 grey proxy at the video's frame rate:
  moving%      frames whose mean abs diff vs the previous frame > 0.6/255 (anything moving)
  local%       frames where >2% of pixels changed by > 6/255 (something local moves, not just grain)
  dead%        frames with neither (frozen frames)
  longest_dead seconds of the longest run of dead frames
  moving_area  mean share of pixels changed by > 6/255
  hard_cuts    frame diffs > 38/255 mean that are not part of a dissolve (single-frame spikes)
  comp_change  mean seconds between composition changes (frame vs the frame 0.5 s earlier differs by > 14/255)
It also writes a contact sheet (one frame every 0.75 s) for the executive review."""
import json, subprocess, sys, argparse
import numpy as np

ap = argparse.ArgumentParser(); ap.add_argument('video'); ap.add_argument('--sheet'); ap.add_argument('--json'); ap.add_argument('--every', type=float, default=0.75)
A = ap.parse_args()
probe = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate,width,height', '-of', 'json', A.video]))['streams'][0]
num, den = map(int, probe['r_frame_rate'].split('/')); fps = num / den
W, H = 180, 320
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', A.video, '-vf', f'scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'])
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
n = len(fr)
d = np.abs(np.diff(fr, axis=0))
mean = d.mean(axis=(1, 2)); area = (d > 6).mean(axis=(1, 2))
moving = mean > 0.6; local = area > 0.02; dead = ~(moving | local)
runs, cur = [], 0
for x in dead:
    cur = cur + 1 if x else 0; runs.append(cur)
spike = (mean > 38)
cuts = [i for i in range(len(mean)) if spike[i] and (i == 0 or mean[i - 1] < 12) and (i + 1 >= len(mean) or mean[i + 1] < 12)]
lag = max(1, int(round(fps * 0.5)))
comp = np.abs(fr[lag:] - fr[:-lag]).mean(axis=(1, 2)) > 14
changes, last = [], 0
for i, c in enumerate(comp):
    if c and i - last >= lag: changes.append(i); last = i
comp_s = (n / fps) / max(1, len(changes) + 1)
R = {'frames': int(n), 'fps': round(fps, 3), 'moving%': round(float(100 * moving.mean()), 1), 'local%': round(100 * local.mean(), 1), 'dead%': round(100 * dead.mean(), 1),
     'longest_dead_s': round(max(runs or [0]) / fps, 2), 'moving_area%': round(100 * area.mean(), 1), 'hard_cuts': len(cuts), 'cut_frames': cuts, 'comp_change_s': round(comp_s, 2)}
gate = {k: bool(v) for k, v in {'moving%': R['moving%'] >= 95, 'local%': R['local%'] >= 91, 'dead%': R['dead%'] <= 4.5, 'longest_dead_s': R['longest_dead_s'] <= 0.7,
        'moving_area%': R['moving_area%'] >= 30, 'comp_change_s': R['comp_change_s'] <= 2.2, 'hard_cuts': R['hard_cuts'] <= 2}.items()}
R['gate'] = gate; R['PASS'] = bool(all(gate.values()))
# 29 Dec 2026 (improver): PASS above is unchanged (it still counts moving_area and comp_change; whether moving_area is a real gate is
# PROPOSALS #8, Abundance's call). Added beside it, so nobody has to work it out by hand each day:
#   PASS_rubric = only the five measures written in EXECUTIVE.md (moving, local, dead, longest dead, hard cuts)
#   failed      = the names of the measures that are under their bar
#   advisory    = moving_area with its bar, marked as the measure the series log treats as advisory
RUBRIC = ['moving%', 'local%', 'dead%', 'longest_dead_s', 'hard_cuts']
R['PASS_rubric'] = bool(all(gate[k] for k in RUBRIC)); R['failed'] = [k for k, v in gate.items() if not v]
R['advisory'] = {'moving_area%': {'value': R['moving_area%'], 'bar': 30, 'ok': gate['moving_area%'], 'note': 'not in the EXECUTIVE.md rubric; PROPOSALS #8 open'}}
R = json.loads(json.dumps(R, default=lambda o: o.item() if hasattr(o, 'item') else str(o)))
# The JSON file and the sheet are written BEFORE anything is printed, and a closed pipe (`| head`) is not an error.
if A.json: json.dump(R, open(A.json, 'w'), indent=1)
if A.sheet:
    step = A.every
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', A.video, '-vf', f"fps=1/{step},scale=270:480,drawtext=text='%{{pts\\:hms}}':x=6:y=6:fontcolor=white:fontsize=18:box=1:boxcolor=black@0.6,tile=8x{int(np.ceil(n / fps / step / 8))}:padding=4", '-frames:v', '1', '-q:v', '3', A.sheet], check=True)
try:
    print(json.dumps(R, indent=1)); sys.stdout.flush()
except BrokenPipeError:
    import os; os.dup2(os.open(os.devnull, os.O_WRONLY), sys.stdout.fileno())

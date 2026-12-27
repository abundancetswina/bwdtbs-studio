#!/usr/bin/env python3
"""Splice re-rendered shots into a finished raw render, in ONE ffmpeg pass (improver, 27 Dec 2026).
Why: chaining ffmpeg overlay filters (one per patch) silently skipped every second patch on q99. This uses trim + concat,
then counts the frames of the result and fails loudly if the length changed. It never renders; it only joins files.

usage: python3 ka_docs/rc/splice.py <base.mp4> <episode.ts> <out.mp4> <shot_id>=<patch.mp4> [<shot_id>=<patch.mp4> ...]
       a frame range works in place of a shot id:  1200-1259=<patch.mp4>   (first-last, both included, like --frames)
  base.mp4    the full raw render (picture before the finisher)
  episode.ts  remotion/src/ka5/episodes/<ep>.ts, read for each shot's frame range
  patch.mp4   the re-render of exactly that shot: npx remotion render ... --frames=<first>-<last>
              (run with --dry to print each shot's --frames range and do nothing else)
Rules: every patch must be the base's size and at least as long as its shot (extra frames are dropped); patches must not
overlap. The base's audio, if any, is copied untouched. Output: libx264 crf 14. Then run the finisher on <out.mp4> as usual."""
import sys, re, subprocess

def probe(f):
    o = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-count_packets', '-show_entries', 'stream=width,height,nb_read_packets,r_frame_rate',
                        '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip().split(',')
    if len(o) < 4: sys.exit(f'splice: cannot read {f}')
    n, d = o[2].split('/'); return int(o[0]), int(o[1]), float(n) / float(d), int(o[3])

def main(argv):
    dry = '--dry' in argv; argv = [a for a in argv if a != '--dry']
    if len(argv) < 4: sys.exit(__doc__)
    base, epts, out, pairs = argv[0], argv[1], argv[2], argv[3:]
    rng, t = {}, 0
    for d, n in re.findall(r"id: '(\w+)',[^\n{}]*?\bframes: (\d+)", open(epts).read()): rng[d] = (t, t + int(n)); t += int(n)
    W, H, fps, NB = probe(base)
    if NB != t: print(f'splice: note: {base} has {NB} frames, {epts} adds up to {t}')
    jobs = []
    for p in pairs:
        if '=' not in p: sys.exit(f'splice: expected <shot_id>=<patch.mp4>, got {p}')
        k, f = p.split('=', 1); m = re.fullmatch(r'(\d+)-(\d+)', k)
        if m: a, b = int(m[1]), int(m[2]) + 1
        elif k in rng: a, b = rng[k]
        else: sys.exit(f'splice: no shot "{k}" in {epts}')
        if not 0 <= a < b <= NB: sys.exit(f'splice: {k} = frames {a}-{b - 1}, outside the base (0-{NB - 1})')
        jobs.append((a, b, k, f))
    jobs.sort()
    for (a, b, k, f), (a2, b2, k2, f2) in zip(jobs, jobs[1:]):
        if a2 < b: sys.exit(f'splice: {k} and {k2} overlap')
    if dry:
        for a, b, k, f in jobs: print(f'{k}: --frames={a}-{b - 1}  ({b - a} frames) <- {f}')
        return
    for a, b, k, f in jobs:
        w, h, _, n = probe(f)
        if (w, h) != (W, H): sys.exit(f'splice: {f} is {w}x{h}, the base is {W}x{H}')
        if n < b - a: sys.exit(f'splice: {f} has {n} frames, shot {k} needs {b - a}')
    cmd = ['ffmpeg', '-v', 'error', '-y', '-i', base]
    for a, b, k, f in jobs: cmd += ['-i', f]
    fc, lab, cur = [], [], 0
    def keep(a, b):
        if b > a: fc.append(f'[0:v]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS[k{a}]'); lab.append(f'[k{a}]')
    for i, (a, b, k, f) in enumerate(jobs):
        keep(cur, a); fc.append(f'[{i + 1}:v]trim=end_frame={b - a},setpts=PTS-STARTPTS,fps={fps},format=yuv420p[p{i}]'); lab.append(f'[p{i}]'); cur = b
    keep(cur, NB)
    fc.append(''.join(lab) + f'concat=n={len(lab)}:v=1:a=0[v]')
    cmd += ['-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '0:a?', '-c:a', 'copy', '-r', str(fps), '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast',
            '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]
    subprocess.run(cmd, check=True)
    got = probe(out)[3]
    if got != NB: sys.exit(f'splice: FAILED, {out} has {got} frames but the base has {NB}. Do not use it.')
    print(f'splice: ok, {len(jobs)} patch(es) in, {got} frames:', ', '.join(f'{k} {a}-{b - 1}' for a, b, k, f in jobs))

if __name__ == '__main__': main(sys.argv[1:])

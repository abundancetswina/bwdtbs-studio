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
overlap. The base's audio, if any, is copied untouched. Output: libx264 crf 14. Then run the finisher on <out.mp4> as usual.

SEAM CHECK (improver, 31 Dec 2026). Why: on q105 the fix round split one shot in two, so every later shot got a new number in the
engine (the arrival move swings in from the other side and the tilt changes), and each range that ended inside the NEXT shot's
dissolve left a one-frame jump where the new render met the old one (f519/520, f599/600, f831/832, f980/981). Before joining, this
now reads a few small single frames at each join and compares the step across the join with the steps just before and after it.
A join that jumps prints a WARNING with what to do; the splice is still written (look at the frames it names, then decide).
  --check     measure the joins and stop: nothing is encoded, <out.mp4> is not written (exit code 1 if any join jumps)
  --no-check  skip the measuring
  --dry       also says where each range ends inside the next shot (its dissolve and its arrival move)
Measured on 31 Dec: q106 (no shot added) = 9 joins, all clean, with every range ending on the last frame of the next shot's
dissolve. q105 (one shot split) = every such join after the split jumped, and ending on the changed shot's own last frame
jumped too wherever the shot's picture had changed (the base's dissolve still shows the old shot). So the rule is: a fix round
never adds, removes or reorders shots; if it must, re-render from the first changed shot to the end.
A patch may be longer than its range: to keep the base for the last frames, give a shorter range with the same file, for
example 780-825=p_780-831.mp4 (the range's FIRST frame must stay the patch's first frame)."""
import sys, re, subprocess

def probe(f):
    o = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-count_packets', '-show_entries', 'stream=width,height,nb_read_packets,r_frame_rate',
                        '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip().split(',')
    if len(o) < 4: sys.exit(f'splice: cannot read {f}')
    n, d = o[2].split('/'); return int(o[0]), int(o[1]), float(n) / float(d), int(o[3])

SW, SH = 90, 160
def small(f, n, fps, cache={}):
    """frame n of f as a small grey picture (one seek, one frame; light enough to run beside a render)"""
    if (f, n) not in cache:
        o = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{max(0, (n - 0.4) / fps):.4f}', '-i', f, '-frames:v', '1', '-vf', f'scale={SW}:{SH},format=gray',
                            '-f', 'rawvideo', '-'], capture_output=True).stdout
        cache[(f, n)] = o if len(o) == SW * SH else None
    return cache[(f, n)]

def step(x, y):
    return None if x is None or y is None else sum(abs(p - q) for p, q in zip(x, y)) / len(x)

def shots_of(src):
    """[(id, first, end, xin, arrive)] read from the episode file by pattern (dissolve default from the file's `{xin: N, ...s` map, else 8; arrival 14)"""
    ms = list(re.finditer(r"id: '(\w+)',[^\n{}]*?\bframes: (\d+)", src)); dx = re.search(r"\{xin: (\d+), \.\.\.s", src); dx = int(dx[1]) if dx else 8
    out, t = [], 0
    for i, m in enumerate(ms):
        blk = src[m.start(): ms[i + 1].start() if i + 1 < len(ms) else len(src)]
        x = re.search(r"\bxin: (\d+)", blk); ar = re.search(r"\barrive: (false|\d+)", blk)
        xin = 0 if re.search(r"\bcut: true", blk) or i == 0 else int(x[1]) if x else dx
        out.append((m[1], t, t + int(m[2]), xin, 0 if ar and ar[1] == 'false' else int(ar[1]) if ar else 14)); t += int(m[2])
    return out

def shot_at(shots, n):
    for s in shots:
        if s[1] <= n < s[2]: return s
    return None

def end_note(shots, b, NB):
    """where a range that ends at frame b - 1 stops, in words, and what that needs"""
    if b >= NB: return 'ends on the last frame of the video'
    s = shot_at(shots, b)
    if not s: return ''
    if s[1] == b:
        return (f'ends on the last frame of its shot, before a clean cut to {s[0]}' if not s[3] else f'ends on the last frame of its shot: the base keeps the {s[3]}-frame '
                f'dissolve into {s[0]} and shows the OLD version of the changed shot through it (clean only if the shot\'s last frames did not change); the usual end is {b + s[3] - 1}')
    k = b - s[1]
    if k > max(s[3], s[4]): return f'ends {k} frame(s) into {s[0]}, in the middle of the shot: clean only if the rest of {s[0]} renders exactly as in the base (end a range on the last frame of the next shot\'s dissolve)'
    return (f'ends {k} frame(s) into {s[0]} (dissolve {s[3]}, arrival move {s[4]} frames)' + (f'; the dissolve is NOT over: end at {s[1] + s[3] - 1} or later' if k < s[3] else '')
            + f'. This joins cleanly only if {s[0]} renders exactly as in the base: the fix must not add, remove or reorder a shot before it (that renumbers every later shot, '
            f'so its arrival move comes from the other side and its tilt changes). If it did, re-render from the first changed shot to the end of the video')

def seams(base, jobs, shots, fps, NB):
    """measure each join; returns the number of joins that jump"""
    bad = 0
    for a, b, k, f in jobs:
        n = b - a; B = lambda i: small(base, i, fps); P = lambda i: small(f, i, fps)
        tests = []
        sa = shot_at(shots, a)
        if a > 0 and n > 1 and not (sa and sa[1] == a):   # a range that starts inside a shot (a shot start is a change of picture anyway)
            tests.append(('start', a - 1, a, step(B(a - 1), P(0)), [step(B(a - 2), B(a - 1)) if a > 1 else None, step(P(0), P(1))], step(B(a), P(0))))
        sb = shot_at(shots, b) if b < NB else None
        if b < NB and n > 1 and not (sb and sb[1] == b and not sb[3]):   # not when the next frame is a clean cut
            tests.append(('end', b - 1, b, step(P(n - 1), B(b)), [step(P(n - 2), P(n - 1)), step(B(b), B(b + 1)) if b + 1 < NB else None], step(B(b - 1), P(n - 1))))
        for name, f0, f1, j, near, same in tests:
            near = [x for x in near if x is not None]
            if j is None or not near: print(f'splice: seam {k} {name} f{f0}/{f1}: could not read the frames, not checked'); continue
            exp = sum(near) / len(near); jump = j > 1.5 * exp + 2.5 and (same or 0) > 4
            print(f'splice: seam {k} {name} f{f0}/{f1}: step {j:.1f} (steps beside it {exp:.1f}; the two renders differ by {same:.1f} at the edge)' + ('  <-- JUMP' if jump else '  ok'))
            if jump:
                bad += 1
                print(f'splice: WARNING: a one-frame jump is likely at f{f0}/{f1}. ' + (f'The range {end_note(shots, b, NB)}.' if name == 'end'
                      else 'The range starts inside a shot: start it on the first frame of a shot.') + f' Look: python3 ka_docs/rc/frames_sheet.py <out.mp4> <sheet.jpg> f{f0 - 1} f{f0} f{f1} f{f1 + 1}')
    return bad

def main(argv):
    dry = '--dry' in argv; check = '--check' in argv; nocheck = '--no-check' in argv; argv = [a for a in argv if a not in ('--dry', '--check', '--no-check')]
    if len(argv) < 4: sys.exit(__doc__)
    base, epts, out, pairs = argv[0], argv[1], argv[2], argv[3:]
    rng, t = {}, 0
    src = open(epts).read(); shots = shots_of(src)
    for d, n in re.findall(r"id: '(\w+)',[^\n{}]*?\bframes: (\d+)", src): rng[d] = (t, t + int(n)); t += int(n)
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
        for a, b, k, f in jobs:
            print(f'{k}: --frames={a}-{b - 1}  ({b - a} frames) <- {f}')
            sa = shot_at(shots, a)
            if sa and sa[1] != a: print(f'   note: starts {a - sa[1]} frame(s) into {sa[0]}: start a range on the first frame of a shot ({sa[1]})')
            print('   ' + end_note(shots, b, NB))
        return
    for a, b, k, f in jobs:
        w, h, _, n = probe(f)
        if (w, h) != (W, H): sys.exit(f'splice: {f} is {w}x{h}, the base is {W}x{H}')
        if n < b - a: sys.exit(f'splice: {f} has {n} frames, shot {k} needs {b - a}')
    bad = 0 if nocheck else seams(base, jobs, shots, fps, NB)
    if check:
        print(f'splice: check only, nothing written: {len(jobs)} patch(es), {bad} join(s) that jump'); sys.exit(1 if bad else 0)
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
    if bad: print(f'splice: {bad} join(s) may show a one-frame jump: see the WARNING lines above before the finisher runs')

if __name__ == '__main__': main(sys.argv[1:])

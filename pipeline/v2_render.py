#!/usr/bin/env python3
"""Animation Engine 2.0 — safe renderer with automatic defect repair.

Usage: python3 pipeline/v2_render.py <CompositionId> <out.mp4> [--props '{"test":"kneel"}']

Chromium occasionally returns a corrupted frame for complex SVG scenes (a tiled/garbled image; measured 5–7 per
900 frames on 1 Dec 2026 even after fixes). This script:
  1. renders the composition as a JPEG image sequence,
  2. scans every frame for corruption (a garbled frame repeats one block down the image),
  3. re-renders only the bad frames as single stills (fresh page) and rescans, up to 3 passes,
  4. renders the audio track and encodes the final H.264 video.
It prints the frames it repaired so QA reports can include them.
"""
import glob, json, os, shutil, subprocess, sys, tempfile
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REM = os.path.join(ROOT, "remotion")
CHROME = (sorted(glob.glob("/opt/pw-browsers/chromium-*/chrome-linux64/chrome")) or [""])[-1]


def garbled(path):
    a = np.asarray(Image.open(path).convert("L").resize((108, 192))).astype(float)
    return min(np.mean(np.abs(a[p:] - a[:-p])) for p in range(30, 46)) < 1.2


def main():
    comp, out = sys.argv[1], os.path.abspath(sys.argv[2])
    props = sys.argv[sys.argv.index("--props") + 1] if "--props" in sys.argv else "{}"
    work = tempfile.mkdtemp(prefix="v2r_", dir="/tmp")
    common = ["--browser-executable=" + CHROME, f"--props={props}", "--log=error"]
    subprocess.run(["npx", "remotion", "render", "src/index.ts", comp, work, "--sequence", "--image-format=jpeg", "--jpeg-quality=94",
                    "--concurrency=2"] + common, cwd=REM, check=True)
    frames = sorted(glob.glob(os.path.join(work, "*.jpeg")))
    repaired = []
    for _ in range(3):
        bad = [f for f in frames if garbled(f)]
        if not bad:
            break
        for f in bad:
            n = int(os.path.basename(f).split(".")[0].split("-")[-1])
            subprocess.run(["npx", "remotion", "still", "src/index.ts", comp, f, f"--frame={n}", "--image-format=jpeg", "--jpeg-quality=94"] + common, cwd=REM, check=True)
            repaired.append(n)
    still_bad = [os.path.basename(f) for f in frames if garbled(f)]
    audio = os.path.join(work, "audio.mp3")
    subprocess.run(["npx", "remotion", "render", "src/index.ts", comp, audio, "--codec=mp3"] + common, cwd=REM, check=True)
    pattern = os.path.join(work, os.path.basename(frames[0]).rsplit("-", 1)[0] + "-%0" + str(len(os.path.basename(frames[0]).split("-")[-1].split(".")[0])) + "d.jpeg") \
        if "-" in os.path.basename(frames[0]) else os.path.join(work, "%0" + str(len(os.path.basename(frames[0]).split(".")[0])) + "d.jpeg")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", "30", "-i", pattern, "-i", audio, "-c:v", "libx264", "-preset", "veryfast",
                    "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-shortest", out], check=True)
    shutil.rmtree(work)
    print(json.dumps({"frames": len(frames), "repaired": sorted(set(repaired)), "still_bad": still_bad, "out": out}))


if __name__ == "__main__":
    main()

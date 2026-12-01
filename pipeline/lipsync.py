#!/usr/bin/env python3
"""Animation Engine 2.0 — phonetic lip sync with Rhubarb Lip Sync (MIT licence, offline, free).

Usage:  python3 pipeline/lipsync.py <audio.(mp3|wav)> [dialog text] [-o out.json]

Writes <audio>.lipsync.json next to the audio (or -o path): Rhubarb mouth cues
{"mouthCues": [{"start": s, "end": s, "value": "A".."H"|"X"}]} that the Remotion rig turns into
mouth shapes per frame (src/v2/Motion.ts mouthAt). Passing the exact dialog text improves accuracy.
Results are cached by a hash of audio + text, so unchanged lines are never re-analysed.
First run downloads Rhubarb 1.14.0 for Linux (~87 MB) from GitHub into ~/.cache/rhubarb.
"""
import hashlib, json, os, shutil, subprocess, sys, tempfile, zipfile

VER = "1.14.0"
URL = f"https://github.com/DanielSWolf/rhubarb-lip-sync/releases/download/v{VER}/Rhubarb-Lip-Sync-{VER}-Linux.zip"
HOME = os.path.expanduser("~/.cache/rhubarb")
BIN = os.path.join(HOME, f"Rhubarb-Lip-Sync-{VER}-Linux", "rhubarb")


def setup():
    if os.path.exists(BIN):
        return
    os.makedirs(HOME, exist_ok=True)
    z = os.path.join(HOME, "rhubarb.zip")
    subprocess.run(["curl", "-sSL", "--retry", "3", "-o", z, URL], check=True)
    zipfile.ZipFile(z).extractall(HOME)
    os.chmod(BIN, 0o755)
    os.remove(z)


def main(argv):
    audio = argv[0]
    text = argv[1] if len(argv) > 1 and not argv[1].startswith("-") else ""
    out = argv[argv.index("-o") + 1] if "-o" in argv else os.path.splitext(audio)[0] + ".lipsync.json"
    h = hashlib.sha1(open(audio, "rb").read() + text.encode()).hexdigest()[:16]
    if os.path.exists(out):
        try:
            if json.load(open(out)).get("hash") == h:
                print("cached", out); return
        except Exception:
            pass
    setup()
    with tempfile.TemporaryDirectory() as td:
        wav = os.path.join(td, "a.wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", audio, "-ac", "1", "-ar", "16000", wav], check=True)
        cmd = [BIN, "-q", "-f", "json", wav, "-o", os.path.join(td, "c.json")]
        if text:
            open(os.path.join(td, "d.txt"), "w").write(text)
            cmd[2:2] = ["-d", os.path.join(td, "d.txt")]
        subprocess.run(cmd, check=True)
        d = json.load(open(os.path.join(td, "c.json")))
    d["hash"] = h
    json.dump(d, open(out, "w"))
    print(len(d["mouthCues"]), "cues ->", out)


if __name__ == "__main__":
    main(sys.argv[1:])

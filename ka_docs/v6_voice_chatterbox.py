#!/usr/bin/env python3
"""V6 free voices with Chatterbox (Resemble AI, MIT; 17 Dec 2026). Same output as v5_voice.py: voice.wav + segs.json, so captions, lip sync
and finishing work unchanged. Runs on the CPU, about 8 s of work per second of speech on the 2-core machine.
Setup (once per run, ~3 GB; needs huggingface.co + *.hf.co allowed): uv venv --python 3.11 /tmp/cbx/v &&
  uv pip install --python /tmp/cbx/v/bin/python chatterbox-tts==0.1.7 'setuptools<80'
Usage: /tmp/cbx/v/bin/python ka_docs/v6_voice_chatterbox.py <lines.json> <outdir> [voices.json]      (default: pipeline/voices/voices.json)
voices.json: "types" (voice -> reference clip and settings) and "cast" (speaker -> type). One speaker keeps one voice in every video.
Add --skip narr when the narrator is ElevenLabs (Jerry): only the other speakers are made; then v5_voice_el.py <lines> <out> <el.json> <this outdir> joins them.
Say words the way they should be read: spell out odd names if a test sounds wrong. About 8 minutes for a 60-second Short.
Reference clips (about 10 s, clean): ONLY Abundance's own voice, someone who gave permission, or a free synthetic voice such as Kokoro.
Never ElevenLabs voices or real people without permission. Chatterbox adds an inaudible watermark that marks the audio as AI-made; leave it."""
import sys, os, json, re, time, numpy as np, soundfile as sf, torch
from chatterbox.tts import ChatterboxTTS
SKIP = sys.argv.pop(sys.argv.index('--skip') + 1).split(',') if '--skip' in sys.argv else []
if SKIP: sys.argv.remove('--skip')
L = json.load(open(sys.argv[1])); out = sys.argv[2]; VF = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pipeline', 'voices', 'voices.json')
V = json.load(open(VF)); base = os.path.dirname(os.path.abspath(VF)); who = lambda w: V['types'][V['cast'].get(w, 'man')]; os.makedirs(out, exist_ok=True)
torch.manual_seed(7); m = ChatterboxTTS.from_pretrained(device='cpu'); SR = 24000; t = 0.25; parts = [np.zeros(int(SR * 0.25))]; segs = []; t0 = time.time()
for i, ln in enumerate(L):
    if ln['who'] in SKIP: continue
    if ln['who'] not in V['cast']: print('NOTE:', ln['who'], 'is not in the cast list; using the voice "man"')
    v = who(ln['who']); ref = v.get('ref'); say = re.sub(r'[“”‘…]', '', ln['text']).replace('’', "'").replace('LORD', 'Lord').strip(); say = say[0].upper() + say[1:]
    w = m.generate(say, audio_prompt_path=os.path.join(base, ref) if ref else None, exaggeration=v.get('exaggeration', 0.5), cfg_weight=v.get('cfg', 0.4)).squeeze(0).numpy().astype(np.float64)
    if m.sr != SR: w = np.interp(np.arange(int(len(w) * SR / m.sr)) / SR, np.arange(len(w)) / m.sr, w)
    nz = np.where(np.abs(w) > 0.012)[0]; w = w[max(0, nz[0] - 400):nz[-1] + 1200]; w *= 0.08 / (np.sqrt(np.mean(w ** 2)) + 1e-9)
    segs.append({**ln, 'i': i, 'start': round(t, 3), 'end': round(t + len(w) / SR, 3), 'voice': 'chatterbox'}); parts.append(w); t += len(w) / SR; g = ln.get('gap', 0.32); parts.append(np.zeros(int(SR * g))); t += g
    print(f"{segs[-1]['start']:6.2f}-{segs[-1]['end']:6.2f} {ln['who']:6s} {ln['text']}", flush=True)
sf.write(out + '/voice.wav', np.clip(np.concatenate(parts), -1, 1), SR); json.dump(segs, open(out + '/segs.json', 'w'), indent=1, ensure_ascii=False); print('total', round(t, 2), 's of audio in', round(time.time() - t0), 's')

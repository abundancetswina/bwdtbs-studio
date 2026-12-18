#!/usr/bin/env python3
"""Resumable Chatterbox voices for LONG videos (18 Dec 2026: the one-pass v6_voice_chatterbox.py was killed for lack of memory twice
after about 20 lines of lf04 and lost everything). Same voices, settings and output (voice.wav + segs.json) as v6_voice_chatterbox.py,
but each line is saved to <outdir>/lines/NNN.npy as soon as it is made, and the process stops after --batch lines so memory is freed;
run it again (or in a loop) until it prints ALLDONE. Then it joins everything.
Usage: /tmp/cbx/v/bin/python ka_docs/v6_voice_chatterbox_resume.py <lines.json> <outdir> [--batch 8] [--skip narr]
Loop:  until /tmp/cbx/v/bin/python ka_docs/v6_voice_chatterbox_resume.py L.json out | grep -q ALLDONE; do :; done"""
import sys, os, json, re, numpy as np, soundfile as sf
args = sys.argv[1:]; BATCH = 8; SKIP = []
if '--batch' in args: i = args.index('--batch'); BATCH = int(args[i + 1]); del args[i:i + 2]
if '--skip' in args: i = args.index('--skip'); SKIP = args[i + 1].split(','); del args[i:i + 2]
L = json.load(open(args[0])); out = args[1]; os.makedirs(out + '/lines', exist_ok=True)
VF = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pipeline', 'voices', 'voices.json')
V = json.load(open(VF)); base = os.path.dirname(os.path.abspath(VF)); who = lambda w: V['types'][V['cast'].get(w, 'man')]
SR = 24000; todo = [i for i, ln in enumerate(L) if ln['who'] not in SKIP and not os.path.exists(f'{out}/lines/{i:03d}.npy')]
if todo:
    import torch
    from chatterbox.tts import ChatterboxTTS
    torch.manual_seed(int(os.environ.get('SEED', 7))); m = ChatterboxTTS.from_pretrained(device='cpu')
    for i in todo[:BATCH]:
        ln = L[i]; v = who(ln['who']); ref = v.get('ref')
        say = re.sub(r'[“”‘…]', '', ln['text']).replace('’', "'").replace('LORD', 'Lord').strip(); say = say[0].upper() + say[1:]
        with torch.inference_mode():
            w = m.generate(say, audio_prompt_path=os.path.join(base, ref) if ref else None, exaggeration=v.get('exaggeration', 0.5), cfg_weight=v.get('cfg', 0.4)).squeeze(0).numpy().astype(np.float64)
        if m.sr != SR: w = np.interp(np.arange(int(len(w) * SR / m.sr)) / SR, np.arange(len(w)) / m.sr, w)
        nz = np.where(np.abs(w) > 0.012)[0]; w = w[max(0, nz[0] - 400):nz[-1] + 1200]; w *= 0.08 / (np.sqrt(np.mean(w ** 2)) + 1e-9)
        np.save(f'{out}/lines/{i:03d}.npy', w.astype(np.float32)); print(f'line {i} {ln["who"]} {len(w) / SR:.2f}s {ln["text"][:60]}', flush=True)
    if len(todo) > BATCH: print('MORE', len(todo) - BATCH); sys.exit(0)
t = 0.25; parts = [np.zeros(int(SR * 0.25))]; segs = []
for i, ln in enumerate(L):
    if ln['who'] in SKIP: continue
    w = np.load(f'{out}/lines/{i:03d}.npy').astype(np.float64)
    segs.append({**ln, 'i': i, 'start': round(t, 3), 'end': round(t + len(w) / SR, 3), 'voice': 'chatterbox'}); parts.append(w); t += len(w) / SR
    g = ln.get('gap', 0.32); parts.append(np.zeros(int(SR * g))); t += g
sf.write(out + '/voice.wav', np.clip(np.concatenate(parts), -1, 1), SR); json.dump(segs, open(out + '/segs.json', 'w'), indent=1, ensure_ascii=False)
print('ALLDONE total', round(t, 2), 's')

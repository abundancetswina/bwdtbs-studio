#!/usr/bin/env python3
"""V6 word timing (17 Dec 2026): finds when each word is said in a voice file whose text we already know. Free and offline (PocketSphinx,
BSD licence, its English model ships inside the pip package). For voices that give no timings, such as Chatterbox.
Usage: v6_words.py <audio> <text file: one spoken line per line> <out.json>
out.json = {"words": [{"text", "start", "end"}], "lines": [[start, end], ...]}; "lines" goes straight into el.json for v5_voice_el.py."""
import sys, re, json, subprocess
from pocketsphinx import Decoder
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = '_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split()
def num(n):
    if n < 20: return [ONES[n]]
    if n < 100: return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
    return num(n // 100) + ['hundred'] + (num(n % 100) if n % 100 else [])
def spoken(w):
    w = re.sub(r"[^A-Za-z0-9']", '', w.replace('’', "'")).lower().strip("'")
    return num(int(w)) if w.isdigit() else [w] if w else []
def guess(w):  # rough sound-out for names the dictionary lacks, so the line can still be matched
    M = [('sh','SH'),('ch','CH'),('th','TH'),('ph','F'),('ee','IY'),('oo','UW'),('a','AE'),('b','B'),('c','K'),('d','D'),('e','EH'),('f','F'),('g','G'),('h','HH'),('i','IH'),('j','JH'),('k','K'),('l','L'),('m','M'),('n','N'),('o','OW'),('p','P'),('q','K'),('r','R'),('s','S'),('t','T'),('u','AH'),('v','V'),('w','W'),('x','K S'),('y','IY'),('z','Z')]
    o = []
    while w:
        for a, p in M:
            if w.startswith(a): o.append(p); w = w[len(a):]; break
        else: w = w[1:]
    return ' '.join(o)
def align(audio, lines):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', audio, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    d = Decoder(lm=None, samprate=16000, loglevel='FATAL'); toks = []; own = []
    flat = [(li, w) for li, l in enumerate(lines) for w in l.split() if spoken(w)]
    for k, (_, w) in enumerate(flat):
        for t in spoken(w):
            if not d.lookup_word(t): d.add_word(t, guess(t), True); print('sounded out:', t, file=sys.stderr)
            toks.append(t); own.append(k)
    d.set_align_text(' '.join(toks)); d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
    got = [s for s in d.seg() if not re.match(r'[<\[+(]', s.word)]
    if len(got) != len(toks): raise SystemExit(f'could not match the text to the audio ({len(got)} of {len(toks)} words)')
    W = [{'text': w, 'start': None, 'end': None} for _, w in flat]
    for s, k in zip(got, own):
        if W[k]['start'] is None: W[k]['start'] = s.start_frame / 100
        W[k]['end'] = (s.end_frame + 1) / 100
    L = [[min(x['start'] for (li, _), x in zip(flat, W) if li == i), max(x['end'] for (li, _), x in zip(flat, W) if li == i)] for i in range(len(lines))]
    return {'words': W, 'lines': L}
if __name__ == '__main__':
    r = align(sys.argv[1], [l.strip() for l in open(sys.argv[2], encoding='utf8') if l.strip()]); json.dump(r, open(sys.argv[3], 'w'), indent=1, ensure_ascii=False)
    print(len(r['words']), 'words,', len(r['lines']), 'lines')

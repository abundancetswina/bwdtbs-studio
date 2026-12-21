#!/usr/bin/env python3
"""Generates remotion/src/ka5/episodes/lf09.ts ("How God Created the World", The Bible Explained, Genesis 1:1-2:3; EpisodeWide 1920x1080, rig 'v7')
from work/lf09/segs.json. Each spoken line gets one or more shot templates; the line's time is split evenly between them.
Places: 'wild' + the 'flood' water at z 130 (the deep, the waters, the sky), 'eden' (land, plants, birds, animals, Adam and Eve, the seventh day),
'village' (Jesus, people made in God's image). God the Father is never shown: He speaks; His presence is light only (beam / eden glow / wind).
Usage: python3 ka_docs/longform/lf09_shots.py work/lf09/segs.json remotion/src/ka5/episodes/lf09.ts"""
import json, sys, math
segs = json.load(open(sys.argv[1])); OUT = sys.argv[2]; FPS = 30

def A(who, p, rot=0, **k):
    a = {'who': who, 'p': p, 'rot': rot}; a.update(k); return a
def S(desc, light, cam0, cam1, look0, look1, fov, cast, set=None, **k):
    d = {'desc': desc, 'light': light, 'cam': (cam0, cam1, look0, look1, fov), 'cast': cast}
    if set: d['set'] = set
    d.update(k); return d

# ---------- the deep, the waters and the sky (wild set; flood plane at z 130, nothing on it) ----------
SEA = {'k': 'flood', 'p': [0, 0.6, 130]}
def deep(desc, v=0, wind=False):
    cams = [([-24, 1.4, 152], [-21, 1.5, 151], [0, 0.9, 118], [0, 1.0, 118]),
            ([20, 1.0, 148], [17, 1.1, 147], [-4, 1.2, 116], [-4, 1.4, 116])]
    c0, c1, l0, l1 = cams[v % 2]
    return S(desc, 'NIGHT', c0, c1, l0, l1, 34, [], set='wild', props=[SEA], **({'fx': 'wind'} if wind else {}))
def dawn(desc, v=0):
    cams = [([-22, 2.0, 150], [-20, 2.4, 149], [0, 4.5, 120], [0, 6.0, 120]), ([18, 1.4, 150], [16, 1.6, 150], [0, 3.5, 122], [0, 5.0, 122])]
    c0, c1, l0, l1 = cams[v % 2]
    return S(desc, 'GOLD', c0, c1, l0, l1, 36, [], set='wild', props=[SEA, {'k': 'beam', 'p': [0, 0, 122]}], bloom=0.3)
def sky(desc):
    return S(desc, 'DAY', [-20, 1.2, 150], [-19, 1.4, 150], [0, 6, 110], [0, 9, 110], 40, [], set='wild', props=[SEA])
def sunset(desc):
    return S(desc, 'SUNSET', [52, 1.6, 20], [50, 1.9, 20], [30, 3.0, -6], [30, 3.4, -6], 34, [], set='wild', bloom=0.26)
STARS = [{'k': 'star', 'p': [2, 15, -34], 's': 3}, {'k': 'star', 'p': [-14, 11, -40], 's': 1.6}, {'k': 'star', 'p': [16, 13, -38], 's': 1.3}]
def night(desc):
    return S(desc, 'NIGHT', [0, 1.2, 8], [0, 1.5, 7], [1.5, 6.0, -20], [1.5, 8.0, -20], 36, [], set='wild', props=STARS, bloom=0.24)

# ---------- Eden (fruit trees at z -7..-9.5, river at z -3.4, ox at (-4.2, -5.6), donkey at (7.2, -5.2)) ----------
def eden(desc, kind='glide', light='GOLD', cast=None, glow=None, props=None):
    cams = {'glide': ([0.4, 1.3, 4.3], [0.9, 1.45, 3.3], [1.5, 1.5, 0.9], [1.8, 1.6, 1.0], 32),
            'wide': ([2.95, 1.5, 4.0], [2.7, 1.58, 2.75], [1.75, 1.8, 0.8], [1.88, 1.75, 0.95], 34),
            'crane': ([0, 2.0, 9], [0, 5.5, 10], [0, 2.0, -6], [0, 3.0, -8], 36),
            'tree': ([2.6, 1.7, -3.3], [2.9, 1.8, -3.6], [3.5, 2.0, -7], [3.5, 2.2, -7], 34),
            'animals': ([-2.4, 1.3, -0.9], [-2.7, 1.35, -1.3], [-4.2, 0.9, -5.6], [-4.2, 0.9, -5.6], 32),
            'people': ([1.7, 1.6, 5.4], [1.7, 1.6, 4.7], [1.7, 1.3, 1.0], [1.7, 1.35, 1.0], 28),
            'adam': ([0.7, 1.62, 2.9], [0.8, 1.62, 2.6], [1.2, 1.6, 1.0], [1.2, 1.6, 1.0], 24),
            'tend': ([5.2, 1.5, -3.0], [5.0, 1.5, -3.3], [3.6, 1.3, -5.6], [3.6, 1.4, -5.6], 30),
            'birds': ([0, 1.4, 6], [0, 1.6, 5.5], [0, 4.5, -4], [0, 5.5, -4], 38)}
    c0, c1, l0, l1, fov = cams[kind]
    k = {}
    if glow is not None: k['glow'] = glow
    if props: k['props'] = props
    foc = {'adam': [1.2, 1.6, 1.0]}.get(kind)
    if foc: k.update(focus=foc, ap=0.006)
    return S(desc, light, c0, c1, l0, l1, fov, cast or [], set='eden', **k)
ADAM = lambda **k: A('adam', [1.2, 0, 1.0], 0.3, **{'emo': 'joy', **k})
EVE = lambda **k: A('eve', [2.2, 0, 1.2], -0.3, **{'emo': 'joy', **k})
TEND = [A('adam', [3.6, 0, -5.6], 2.6, emo='compassion', arms='down', armTo='reach', armT=[[10, 0], [50, 1]], headPitch=-0.2)]
DOVES = [{'k': 'dove', 'p': [-6, 4.0, -2], 's': 3, 'r': 0.3, 'o': [[0, 0], [240, 0.9]]}, {'k': 'dove', 'p': [5, 5.0, -4], 's': 2.6, 'r': 2.8, 'o': [[0, 0.2], [240, 1.0]]}]

# ---------- village: Jesus and people ----------
def jesus_walk(desc):
    return S(desc, 'GOLD', [1.2, 1.5, 4.4], [1.2, 1.55, 3.5], [1.2, 1.35, -0.6], [1.2, 1.45, 0.4], 32,
             [A('jesus', [[0, [1.2, 0, -1.6]], [150, [1.2, 0, 0.7]]], 0, pose='walk', emo='love', lin=True), A('peter', [[0, [0.3, 0, -2.3]], [150, [0.3, 0, 0.0]]], 0, pose='walk', emo='neutral', lin=True), A('john', [[0, [2.1, 0, -2.2]], [150, [2.1, 0, 0.1]]], 0, pose='walk', emo='joy', lin=True)], set='village')
def jesus_close(desc, arms='open'):
    return S(desc, 'GOLD', [-0.2, 1.62, 1.25], [-0.05, 1.62, 1.1], [1.3, 1.58, 0.1], [1.3, 1.58, 0.1], 30,
             [A('jesus', [1.3, 0, 0.1], -0.64, emo='compassion', emo2='love', mix=[[10, 0], [70, 0.6]], arms='down', armTo=arms, armT=[[10, 0], [45, 1]]),
              A('peter', [-0.2, 0, 1.5], 2.32, emo='neutral'), A('john', [0.5, 0, 2.0], 2.74, emo='compassion')], set='village', focus=[1.3, 1.6, 0.1], ap=0.006, bloom=0.12)
def jesus_child(desc):
    return S(desc, 'GOLD', [-1.2, 1.5, 3.6], [-1.0, 1.5, 3.2], [1.0, 1.2, 0.2], [1.0, 1.2, 0.2], 30,
             [A('jesus', [1.3, 0, 0.1], -0.9, emo='joy', arms='down', armTo='offer', armT=[[10, 0], [50, 1]]), A('child', [0.4, 0, 0.6], 2.1, emo='joy'), A('villwoman', [0.0, 0, -0.4], 1.6, emo='joy')], set='village')
def jesus_sunset(desc):
    return S(desc, 'SUNSET', [-0.4, 1.55, 2.2], [0.0, 1.61, 1.7], [1.3, 1.5, 0.1], [1.3, 1.62, 0.1], 30,
             [A('jesus', [1.3, 0, 0.1], -0.74, emo='love', arms=[[0, 'open'], [90, 'offer']])], set='village', dusk=True, life=False, focus=[1.3, 1.62, 0.1], ap=0.008, bloom=0.32)
def cross(desc):
    return S(desc, 'SUNSET', [3.5, 1.2, 4], [3.0, 1.3, 2.5], [0, 2.0, -14], [0, 2.2, -14], 30, [], set='wild', props=[{'k': 'cross', 'p': [0, 0, -14]}], bloom=0.3)
def people(desc):
    return S(desc, 'GOLD', [-1.4, 1.65, 4.6], [-1.1, 1.62, 4.0], [1.0, 1.3, 0.0], [1.0, 1.3, 0.0], 32,
             [A('ruler', [1.9, 0, -0.4], -0.5, emo='neutral'), A('beggar', [0.2, 0, -0.1], 0.4, emo='compassion'), A('child', [1.0, 0, 0.6], 0.1, emo='joy'),
              A('elder', [-0.6, 0, 0.6], 0.6, emo='joy'), A('villwoman', [2.6, 0, 0.7], -0.8, emo='joy')], set='village')

P = {}
P[0] = [deep('Hook: darkness over deep water, no light anywhere', 0, wind=True)]
P[1] = [deep('Welcome to The Bible Explained (title card in finishing): the dark waters', 1)]
P[2] = [eden('Genesis, the book of beginnings: crane up over a garden of trees and river', 'crane')]
P[3] = [sky('Not a science textbook: an open sky over the waters'), eden('God\'s own account of who made the world: the garden in morning light', 'wide')]
P[4] = [deep('Here is the very first sentence', 0)]
P[5] = [dawn('Genesis 1:1 "In the beginning God created the heavens and the earth": soft light from above (God shown only as light)', 0)]
P[6] = [deep('Who is there before anything else? Not a sun, not a planet. God.', 1)]
P[7] = [deep('Verse 2: what the earth was like at first', 0)]
P[8] = [deep('Genesis 1:2: darkness on the face of the deep, the Spirit hovering: wind moves over the dark water (no figure)', 1, wind=True)]
P[9] = [deep('Without form, and void: unshaped and empty', 0), sky('Keep those two words in mind')]
P[10] = [deep('Day one. Verse 3', 1)]
P[11] = [dawn('Genesis 1:3 "Let there be light": light breaks over the water', 0)]
P[12] = [dawn('He speaks, and it is', 1), sunset('Light and darkness: Day'), night('and Night')]
P[13] = [sunset('A rhythm we hear again and again: evening')]
P[14] = [dawn('Genesis 1:5 "So the evening and the morning were the first day"', 1)]
P[15] = [sky('Day two: the firmament, the expanse of the sky over the waters')]
P[16] = [eden('Day three: dry land and a river', 'glide'), eden('grass, plants with seed and trees bearing fruit', 'tree')]
P[17] = [eden('Days one to three give the world its shape', 'crane')]
P[18] = [sunset('Day four: God fills the sky')]
P[19] = [night('Genesis 1:14 "Let there be lights in the firmament of the heavens"'), sunset('for signs and seasons, and for days and years')]
P[20] = [sunset('The greater light to rule the day'), night('the lesser light to rule the night, and the stars')]
P[21] = [eden('Day five: birds fly across the sky over the river', 'birds', props=DOVES), eden('the waters swarm; God blesses them', 'glide', props=DOVES)]
P[22] = [eden('Day six: the land animals, an ox and a donkey graze', 'animals'), eden('And then something new happens', 'crane', glow=0.4)]
P[23] = [eden('Listen to the same idea. Genesis 1:27', 'wide', glow=0.5)]
P[24] = [eden('Genesis 1:27 "So God created man in His own image": Adam and Eve in the garden', 'people', cast=[ADAM(), EVE()], glow=0.35), eden('male and female He created them', 'adam', cast=[ADAM(emo='love'), EVE()])]
P[25] = [dawn('Days one to three make spaces: light', 0), night('Day four: lights in the sky'), sky('Day two: sky and the waters below it'), eden('Day five: birds', 'birds', props=DOVES), eden('Day three: land; day six: animals and people', 'people', cast=[ADAM(), EVE()])]
P[26] = [eden('The world without form is given form, the empty world is filled', 'crane')]
P[27] = [eden('What does it mean to be made in God\'s image?', 'adam', cast=[ADAM(emo='neutral', emo2='joy', mix=0.4), EVE()])]
P[28] = [people('Every person carries a dignity they did not earn and cannot lose: rich or poor, young or old')]
P[29] = [eden('A calling: fill the earth and subdue it, have dominion', 'people', cast=[ADAM(), EVE()]), eden('A job: look after it the way its Maker would', 'tend', cast=TEND)]
P[30] = [eden('The verdict on everything. Verse 31', 'crane', light='SUNSET', glow=0.4)]
P[31] = [eden('Genesis 1:31 "indeed it was very good": the garden at sunset', 'wide', light='SUNSET', glow=0.6), eden('So the evening and the morning were the sixth day', 'glide', light='SUNSET', glow=0.4)]
P[32] = [eden('Not just good. Very good.', 'crane', light='SUNSET', glow=0.6)]
P[33] = [eden('Day seven. Genesis 2:2', 'glide', light='SUNSET')]
P[34] = [eden('Genesis 2:2: the work is finished; Adam and Eve sit quietly by the river', 'people', light='SUNSET', cast=[ADAM(pose='sit', emo='love'), EVE(pose='sit', emo='love')])]
P[35] = [night('Was God tired? No: Isaiah 40, the Creator of the ends of the earth neither faints nor is weary'), sunset('He rests because the work is complete')]
P[36] = [eden('He blessed the seventh day and made it holy: morning light over the garden', 'wide', glow=0.5)]
P[37] = [jesus_walk('What Genesis hints at, the New Testament makes plain')]
P[38] = [jesus_close('John, one of Jesus\' closest friends, begins with the same opening words', arms='gesture')]
P[39] = [dawn('John 1:1-3 "In the beginning was the Word"', 0), jesus_close('and the Word was God', arms='open'), dawn('All things were made through Him', 1)]
P[40] = [jesus_child('The Word became flesh: that is Jesus')]
P[41] = [jesus_close('Jesus is not a created being: He is God the Son', arms='heart'), people('Paul, an apostle, says the same: Colossians 1:16')]
P[42] = [night('Colossians 1:16 "For by Him all things were created... visible and invisible"'), eden('things on earth', 'crane')]
P[43] = [jesus_walk('The One who said "Let there be light" walked the roads of Galilee'), cross('and gave His life for us: an empty cross at sunset')]
P[44] = [dawn('Recap: day one, light', 0), sky('day two, the sky'), eden('day three, land and plants', 'tree'), night('day four, sun, moon and stars'),
         eden('day five, fish and birds', 'birds', props=DOVES), eden('day six, animals and people', 'people', cast=[ADAM(), EVE()]), eden('day seven, God rests', 'crane', light='SUNSET', glow=0.5)]
P[45] = [eden('Quiz: what was made on day three? and on day six? (pause)', 'wide'), eden('the garden waits', 'glide')]
P[46] = [eden('Day three: dry land, seas and plants', 'tree'), eden('Day six: animals, and man and woman', 'people', cast=[ADAM(), EVE()])]
P[47] = [eden('This week: look after one part of God\'s world', 'tend', cast=TEND), people('or treat one person with dignity')]
P[48] = [eden('A prayer', 'wide', light='SUNSET', glow=0.4)]
P[49] = [eden('Prayer: the garden at sunset in soft light', 'crane', light='SUNSET', glow=0.5), jesus_sunset('in Jesus\' name, amen')]
P[50] = [eden('Next Sunday: Genesis 2, the Garden of Eden explained', 'glide')]
P[51] = [jesus_sunset('Which day amazes you most? Subscribe (Subscribe card in finishing)')]

# ---------------- emit (rig 'v7' on every shot with people) ----------------
N = len(segs); assert N == len(P), (N, len(P))
bounds = [0.0] + [segs[i + 1]['start'] - 0.12 for i in range(N - 1)] + [segs[-1]['end'] + 2.0]
fr_b = [round(b * FPS) for b in bounds]; fr_b[0] = 0
def ts(v): return json.dumps(v)
def kfv(a, b, n): return ts([[0, a], [n, b]]) if a != b else ts(a)
out = []; k = 0
for i in range(N):
    tpl = P[i]; f0, f1 = fr_b[i], fr_b[i + 1]; n = len(tpl)
    edges = [f0 + round((f1 - f0) * j / n) for j in range(n + 1)]
    for j, sh in enumerate(tpl):
        fr = edges[j + 1] - edges[j]; k += 1
        c0, c1, l0, l1, fov = sh['cam']
        fields = [f"id: 's{k:03d}'", f"frames: {fr}"] + (["rig: 'v7'"] if sh['cast'] else []) + [f"light: '{sh['light']}'"]
        if sh.get('set'): fields.append(f"set: '{sh['set']}'")
        for key in ('dusk', 'life', 'fx', 'glow', 'props', 'lamp', 'bloom', 'ap', 'blur'):
            if sh.get(key) is not None:
                v = sh[key]
                if key == 'props':  # dove flight keyframes are written for 240 frames: scale them to this shot
                    v = [dict(p, o=[[min(fr, t), o] for t, o in p['o']]) if isinstance(p.get('o'), list) else p for p in v]
                fields.append(f"{key}: {ts(v)}")
        fields.append(f"desc: {ts(sh['desc'])}")
        fields.append(f"cam: {{pos: {kfv(c0, c1, fr)}, look: {kfv(l0, l1, fr)}, fov: {fov}}}")
        cast = []
        for a in sh['cast']:
            a = dict(a)
            if isinstance(a['p'], list) and isinstance(a['p'][0], list) and len(a['p']) == 2 and isinstance(a['p'][0][1], list):
                a['p'] = [[0, a['p'][0][1]], [min(fr, a['p'][1][0]), a['p'][1][1]]]
            cast.append(a)
        fields.append(f"cast: {ts(cast)}")
        fields.append(f"focus: {ts(sh.get('focus'))}")
        out.append('  {' + ', '.join(fields) + '},')
total = sum(int(l.split('frames: ')[1].split(',')[0]) for l in out)
src = f"""import {{Episode, Shot}} from '../Engine';
import mouth from './lf09_mouth.json';

// lf09 "How God Created the World" (The Bible Explained, Genesis 1:1-2:3; 16:9 EpisodeWide, rig v7), {total / FPS:.1f} s, {len(out)} shots.
// GENERATED by ka_docs/longform/lf09_shots.py from work/lf09/segs.json: edit the generator, not this file.
// Narrator only. God the Father is never shown: He speaks; His presence is light (beam, eden glow) and wind over the waters.
const shots: Shot[] = [
{chr(10).join(out)}
];

export const LF09: Episode = {{id: 'lf09', shots, mouth: mouth as any}};
"""
open(OUT, 'w').write(src); print('shots', len(out), 'frames', total, 'sec', round(total / FPS, 1))

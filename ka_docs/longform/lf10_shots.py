#!/usr/bin/env python3
"""Generates remotion/src/ka5/episodes/lf10.ts ("The Garden of Eden Explained", The Bible Explained lesson 2, Genesis 2:4-25; EpisodeWide 1920x1080, rig 'v7')
from work/lf10/segs.json (templates shared with lf09_shots.py). Each spoken line gets one or more shot templates; the line's time is split evenly between them.
Places: 'wild' + the 'flood' water at z 130 (the deep, the waters, the sky), 'eden' (land, plants, birds, animals, Adam and Eve, the seventh day),
'village' (Jesus, people made in God's image). God the Father is never shown: He speaks; His presence is light only (beam / eden glow / wind).
Staging rules (scripts/lf10/script.json notes): God the Father is light, wind and dust only (no hands, no figure, no throne figure in Revelation 22);
Adam and Eve are always robed; no surgery, wound or blood for Genesis 2:21; no serpent in this lesson.
Usage: python3 ka_docs/longform/lf10_shots.py work/lf10/segs.json remotion/src/ka5/episodes/lf10.ts"""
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

# ---------- lf10 extras ----------
def dust(desc, v=0):
    cams = [([3.0, 1.0, 4.0], [2.6, 1.1, 3.2], [0, 0.8, 0], [0, 1.3, 0]), ([-2.8, 0.8, 3.6], [-2.4, 1.0, 3.0], [0, 0.6, 0], [0, 1.6, 0])]
    c0, c1, l0, l1 = cams[v % 2]
    return S(desc, 'GOLD', c0, c1, l0, l1, 34, [], set='wild', props=[{'k': 'beam', 'p': [0, 0, 0]}], fx='wind', bloom=0.3)
BOTH = lambda e1='joy', e2='joy', **k: [ADAM(emo=e1, **k), EVE(emo=e2)]
LAMB = [{'k': 'lamb', 'p': [2.5, 0, 1.5]}]

P = {}
P[0] = [eden('Hook: a garden at first light, rivers running, fruit on every branch', 'crane', glow=0.3), eden('One man opens his eyes for the very first time', 'adam', cast=[ADAM(emo='surprised', emo2='joy', mix=[[20, 0], [70, 1]])])]
P[1] = [eden('Welcome to The Bible Explained (title card in finishing): the Garden of Eden', 'wide')]
P[2] = [night('Last Sunday: the whole of creation in six days'), eden('and God\'s rest on the seventh', 'crane', light='SUNSET', glow=0.4)]
P[3] = [eden('Now the camera moves in close', 'glide'), eden('Many readers understand chapter 2 as zooming in on day six, the day God made people', 'people', cast=[ADAM()])]
P[4] = [sunset('Bare ground: no rain yet, no one to work the soil, a mist rising from the earth')]
P[5] = [eden('Then this. Genesis 2:7', 'crane', glow=0.5)]
P[6] = [dust('Genesis 2:7: light and dust lifting from the ground (God shown only as light and wind: no hands, no figure)', 0), eden('and man became a living being: Adam breathes and looks up', 'adam', cast=[ADAM(emo='surprised', emo2='love', mix=[[10, 0], [80, 1]], headPitch=-0.1)])]
P[7] = [dust('Dust and breath: adam and adamah', 1), eden('Our life is a gift breathed into us by God', 'adam', cast=[ADAM(emo='love', arms='down', armTo='heart', armT=[[10, 0], [60, 1]])])]
P[8] = [eden('The LORD God plants a garden eastward in Eden', 'crane'), eden('and puts the man there, among trees pleasant to look at and good for food', 'wide', cast=[ADAM()])]
P[9] = [eden('Two trees are named: the tree of life', 'tree', glow=0.4), eden('and the tree of the knowledge of good and evil. Remember them both', 'birds')]
P[10] = [eden('A river flows out of Eden to water the garden', 'glide'), eden('and divides into four: Pishon, Gihon, Hiddekel and Euphrates (name cards in finishing)', 'crane')]
P[11] = [eden('Hiddekel is the Tigris; the Euphrates still carries its name', 'birds', props=DOVES), sunset('The other two are uncertain; nobody knows exactly where the garden was')]
P[12] = [eden('So what is the man doing in this garden? Genesis 2:15', 'people', cast=[ADAM(emo='neutral')])]
P[13] = [eden('Genesis 2:15: put in the garden to tend and keep it: Adam reaches up to a fruit tree', 'tend', cast=TEND)]
P[14] = [eden('To work it and to watch over it', 'tend', cast=TEND), eden('Before anything has gone wrong: work is part of the good world', 'wide', cast=[ADAM()])]
P[15] = [eden('Then God gives the man a command. Verses 16 and 17', 'crane', glow=0.4)]
P[16] = [eden('Genesis 2:16: of every tree of the garden you may freely eat', 'tree', glow=0.4), eden('Adam listens, face lifted to the light', 'adam', cast=[ADAM(emo='neutral', headPitch=-0.12)], glow=0.4),
         eden('Genesis 2:17: but of the tree of the knowledge of good and evil you shall not eat', 'birds', light='SUNSET')]
P[17] = [eden('Every tree, freely: a generous yes', 'wide', cast=[ADAM(emo='joy', arms='down', armTo='open', armT=[[10, 0], [50, 1]])]), eden('Then one boundary, and an honest warning', 'tree')]
P[18] = [eden('Why one tree? Genesis does not spell out the reason', 'adam', cast=[ADAM(emo='neutral')]), eden('Many Christians understand: trust is only real where there is a real choice', 'glide')]
P[19] = [eden('In chapter 1 God called His creation good again and again', 'crane'), eden('Now, for the first time, something is not good. Verse 18: Adam alone', 'people', cast=[ADAM(emo='sad')])]
P[20] = [eden('Genesis 2:18: It is not good that man should be alone', 'adam', cast=[ADAM(emo='sad', emo2='neutral', mix=[[30, 0], [120, 1]])], glow=0.4)]
P[21] = [eden('Helper: the Hebrew word ezer is used of God Himself when He helps Israel (Psalm 33:20)', 'glide', glow=0.3), eden('Comparable to him: a true match', 'wide', cast=[ADAM(emo='neutral')])]
P[22] = [eden('God brings the animals to the man: an ox and a donkey', 'animals'), eden('and the birds', 'birds', props=DOVES), eden('Whatever he calls each one, that is its name: Adam and a lamb', 'people', cast=[ADAM(arms='down', armTo='point', armT=[[10, 0], [40, 1]])], props=LAMB),
         eden('But among them all, no helper comparable to him', 'adam', cast=[ADAM(emo='sad')])]
P[23] = [eden('A deep sleep falls on Adam (he rests by the river; nothing else is shown)', 'people', light='NIGHT', cast=[ADAM(pose='sit', emo='reverent', headPitch=0.3)], glow=0.2), eden('A soft light over the sleeping garden (God shown only as light)', 'crane', light='NIGHT', glow=0.7),
         eden('He makes a woman and brings her to the man', 'people', cast=BOTH('surprised', 'joy'))]
P[24] = [eden('A language note: rib, or side. She is made of the very same stuff as he is', 'adam', cast=BOTH('joy', 'joy'))]
P[25] = [eden('Adam speaks the first human words quoted in the Bible. Verse 23', 'people', cast=BOTH('surprised', 'joy'))]
P[26] = [eden('Genesis 2:23: This is now bone of my bones and flesh of my flesh', 'adam', cast=BOTH('joy', 'love', arms='down', armTo='open', armT=[[10, 0], [50, 1]])), eden('She shall be called Woman', 'people', cast=BOTH('love', 'joy'))]
P[27] = [eden('A cry of joy and recognition', 'wide', cast=BOTH('joy', 'joy')), eden('Then Genesis steps back and speaks to every generation. Verse 24', 'crane')]
P[28] = [eden('Genesis 2:24: a man shall leave his father and mother and be joined to his wife', 'people', cast=BOTH('love', 'love')), people('and they shall become one flesh: families of every generation')]
P[29] = [people('Leave, be joined, become one'), eden('A new family, a faithful bond, a shared life', 'glide', cast=BOTH('love', 'love'))]
P[30] = [eden('The chapter closes with verse 25', 'crane', light='SUNSET')]
P[31] = [eden('Genesis 2:25: the two of them at a distance among the trees at sunset (robed; never shown unclothed)', 'wide', light='SUNSET', cast=BOTH('love', 'love'))]
P[32] = [eden('Nothing to hide: no shame, no fear, no blame', 'adam', light='SUNSET', cast=BOTH('love', 'joy'))]
P[33] = [people('If you are single, divorced or widowed, this chapter is not here to shame you'), jesus_close('God cares about aloneness; Jesus never married, yet no life was more complete', arms='heart')]
P[34] = [jesus_walk('So where is Jesus in the Garden of Eden? Look in three places')]
P[35] = [people('First, marriage: in Matthew 19 some Pharisees test Jesus with a question'), jesus_close('He takes them back to the beginning: Genesis 1, then Genesis 2:24', arms='gesture')]
P[36] = [jesus_close('Matthew 19:6: what God has joined together, let not man separate', arms='open')]
P[37] = [jesus_sunset('Jesus, God the Son, treats Genesis 2 as God\'s own word about marriage')]
P[38] = [people('Second, Adam: Paul, an apostle, looks back to Genesis 2:7'), dust('and writes in 1 Corinthians 15:45', 0)]
P[39] = [eden('1 Corinthians 15:45: The first man Adam became a living being', 'adam', cast=[ADAM(emo='joy')]), cross('The last Adam became a life-giving spirit: an empty cross at sunset')]
P[40] = [jesus_close('The last Adam is Jesus Christ', arms='open'), jesus_sunset('Risen from the dead, He gives life to all who belong to Him')]
P[41] = [night('Third, the tree of life: Revelation 22, the last chapter of the Bible'), eden('John sees a river of water of life, and beside it the tree of life (light only; no figure on the throne)', 'glide', glow=0.7)]
P[42] = [eden('Revelation 22:2: The leaves of the tree were for the healing of the nations', 'tree', glow=0.7)]
P[43] = [eden('The Bible opens with a river and the tree of life, and closes with them too', 'crane', glow=0.5), jesus_walk('Through Jesus, the way to life is open again')]
P[44] = [dust('Recap one: formed from dust, given breath, placed in a garden', 1), eden('Two: good work, a generous yes, one clear boundary', 'tend', cast=TEND), eden('Three: not good to be alone: the woman, and marriage', 'people', cast=BOTH('love', 'love'))]
P[45] = [eden('A quick quiz, three questions (quiz card in finishing)', 'wide')]
P[46] = [eden('Question one: what did the LORD God form the man from?', 'glide')]
P[47] = [dust('The dust of the ground', 0)]
P[48] = [eden('Question two: what two things was the man put in the garden to do?', 'crane')]
P[49] = [eden('To tend it and to keep it', 'tend', cast=TEND)]
P[50] = [jesus_close('Question three: which verse of Genesis 2 does Jesus quote about marriage?', arms='gesture')]
P[51] = [eden('Genesis 2:24', 'people', cast=BOTH('love', 'love'))]
P[52] = [eden('This week: do one ordinary task as someone tending God\'s garden', 'tend', cast=TEND), people('or reach out to one person who may feel alone')]
P[53] = [eden('If you would like to pray', 'wide', light='SUNSET', glow=0.4)]
P[54] = [eden('Prayer: the garden at sunset in soft light', 'crane', light='SUNSET', glow=0.5), jesus_sunset('in Jesus\' name, amen')]
P[55] = [eden('Next Sunday: Genesis 3, the fall', 'tree', light='SUNSET')]
P[56] = [jesus_sunset('What stands out to you most? Subscribe (Subscribe card in finishing)')]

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
import mouth from './lf10_mouth.json';

// lf10 "The Garden of Eden Explained" (The Bible Explained lesson 2, Genesis 2:4-25; 16:9 EpisodeWide, rig v7), {total / FPS:.1f} s, {len(out)} shots.
// GENERATED by ka_docs/longform/lf10_shots.py from work/lf10/segs.json: edit the generator, not this file.
// Narrator only. God the Father is never shown: His presence is light (beam, eden glow) and wind. Adam and Eve are always robed.
const shots: Shot[] = [
{chr(10).join(out)}
];

export const LF10: Episode = {{id: 'lf10', shots, mouth: mouth as any}};
"""
open(OUT, 'w').write(src); print('shots', len(out), 'frames', total, 'sec', round(total / FPS, 1))

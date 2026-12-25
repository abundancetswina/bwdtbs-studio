#!/usr/bin/env python3
"""Generates remotion/src/ka5/episodes/lf05.ts ("God, Are You Angry With Me?", EpisodeWide 1920x1080, modern long video, rig 'v7')
from work/lf05/segs.json. Each spoken line gets one or more shot templates; the line's time is split evenly between them.
Sets: street (night break outside her work; dusk walk to work), lounge (Ayesha's flat), village/room/wild (Bible-time inserts).
Usage: python3 ka_docs/longform/lf05_shots.py work/lf05/segs.json remotion/src/ka5/episodes/lf05.ts"""
import json, sys, math
PI = math.pi
segs = json.load(open(sys.argv[1])); OUT = sys.argv[2]; FPS = 30

def A(who, p, rot=0, **k):
    a = {'who': who, 'p': p, 'rot': rot}; a.update(k); return a
def S(desc, light, cam0, cam1, look0, look1, fov, cast, set=None, **k):
    d = {'desc': desc, 'light': light, 'cam': (cam0, cam1, look0, look1, fov), 'cast': cast}
    if set: d['set'] = set
    d.update(k); return d

# ---------------- street: night break outside her work (bench x -2.5, z -1.4) ----------------
AP = [-1.3, 0, -0.7]
def ay(p=AP, rot=0.35, **k): return A('ayesha', p, rot, **{'emo': 'neutral', **k})
PH = dict(holds='phone', arms='clutch')
def st(desc, kind, cast, light='NIGHT', **k):
    cams = {'wide': ([-0.6, 1.7, 6.2], [-0.9, 1.65, 5.5], [-1.6, 1.2, -1.2], [-1.6, 1.2, -1.2], 34),
            'close': ([-0.75, 1.55, 1.15], [-0.8, 1.55, 0.95], [-1.3, 1.5, -0.7], [-1.3, 1.5, -0.7], 26),
            'bench': ([-1.3, 1.3, 1.6], [-1.45, 1.28, 1.3], [-2.5, 1.0, -1.25], [-2.5, 1.0, -1.25], 28),
            'empty': ([0.4, 2.0, 7.0], [0.2, 1.8, 6.0], [0, 2.0, -6], [0, 2.2, -8], 36),
            'walk': ([3.0, 1.5, 4.2], [0.0, 1.5, 4.2], [3.0, 1.2, -0.8], [-0.5, 1.2, -0.8], 32)}
    c0, c1, l0, l1, fov = cams[kind]
    foc = {'close': [-1.3, 1.55, -0.7], 'bench': [-2.5, 1.05, -1.25]}.get(kind)
    return S(desc, light, c0, c1, l0, l1, fov, cast, set='street', **({'focus': foc, 'ap': 0.005} if foc else {}), **k)
SITB = lambda **k: A('ayesha', [-2.5, 0, -1.25], 0.35, **{'pose': 'sit', 'emo': 'sad', 'headPitch': 0.2, **k})

# ---------------- lounge: couch at x 0.1, z -1.65 ----------------
AS = [-0.35, 0, -1.3]; NS = [0.55, 0, -1.3]
def ays(**k): return A('ayesha', AS, 0.25, **{'pose': 'sit', 'emo': 'sad', **k})
def noms(**k): return A('nomsa', NS, -0.35, **{'pose': 'sit', 'emo': 'compassion', **k})
def lo(desc, kind, cast, light='GOLD', **k):
    cams = {'wide': ([0.1, 1.55, 5.4], [0.1, 1.5, 4.8], [0.1, 1.0, -1.0], [0.1, 1.0, -1.0], 34),
            'ay': ([0.35, 1.2, 1.2], [0.3, 1.2, 1.0], [-0.35, 1.12, -1.3], [-0.35, 1.12, -1.3], 26),
            'no': ([-0.6, 1.2, 1.2], [-0.55, 1.2, 1.0], [0.55, 1.12, -1.3], [0.55, 1.12, -1.3], 26),
            'two': ([0.1, 1.3, 2.9], [0.1, 1.28, 2.5], [0.1, 1.0, -1.3], [0.1, 1.0, -1.3], 30),
            'door': ([-1.6, 1.5, 3.4], [-1.4, 1.5, 3.0], [1.4, 1.2, -0.4], [1.2, 1.2, -0.6], 34)}
    c0, c1, l0, l1, fov = cams[kind]
    foc = {'ay': [-0.35, 1.15, -1.3], 'no': [0.55, 1.15, -1.3]}.get(kind)
    return S(desc, light, c0, c1, l0, l1, fov, cast, set='lounge', **({'focus': foc, 'ap': 0.005} if foc else {}), **k)

# ---------------- Bible-time inserts ----------------
def father(desc, child_arms='down', emo='compassion', kind='two'):
    cams = {'two': ([1.2, 1.35, 3.6], [1.3, 1.35, 3.2], [1.2, 1.05, 0.0], [1.2, 1.1, 0.0], 30),
            'wide': ([1.0, 1.55, 6.2], [1.4, 1.6, 5.6], [1.2, 1.1, -0.4], [1.2, 1.1, -0.4], 36)}
    c0, c1, l0, l1, fov = cams[kind]
    return S(desc, 'GOLD', c0, c1, l0, l1, fov, [A('elder', [0.7, 0, 0.0], 0.9, emo=emo, arms='down', armTo='gesture', armT=[[10, 0], [50, 0.7]]), A('child', [1.6, 0, 0.1], -1.4, emo='neutral', arms=child_arms)], set='village')
JN = dict(set='village')
def john9(desc, kind='wide', **k):
    jes = A('jesus', [1.0, 0, 0.2], 0.6, emo='compassion'); pet = A('peter', [0.2, 0, -0.4], 0.9, emo='neutral'); joh = A('john', [1.6, 0, -0.6], 0.2, emo='neutral')
    beg = A('beggar', [2.4, 0, 0.6], -1.9, pose='sit', emo='sad', headPitch=0.2)
    cams = {'wide': ([1.2, 1.6, 6.2], [1.5, 1.6, 5.6], [1.3, 1.1, 0.0], [1.4, 1.1, 0.0], 34),
            'peter': ([1.4, 1.55, 2.6], [1.35, 1.55, 2.4], [0.2, 1.5, -0.4], [0.2, 1.5, -0.4], 28),
            'jesus': ([1.75, 1.6, 2.4], [1.7, 1.6, 2.2], [1.0, 1.6, 0.2], [1.0, 1.6, 0.2], 26),
            'man': ([0.2, 1.35, 2.9], [0.3, 1.35, 2.6], [2.0, 1.0, 0.3], [2.0, 1.0, 0.3], 32)}
    c0, c1, l0, l1, fov = cams[kind]
    cast = [jes, pet, joh, beg]
    if k.get('cast'): cast = k.pop('cast')
    foc = {'jesus': [1.0, 1.6, 0.2], 'peter': [0.2, 1.5, -0.4], 'man': [2.4, 0.95, 0.6]}.get(kind)
    return S(desc, 'GOLD', c0, c1, l0, l1, fov, cast, set='village', **({'focus': foc, 'ap': 0.006} if foc else {}), **k)
NOTE = [{'k': 'note', 'p': [1.36, 0.37, -1.55], 's': 1.7, 'r': 0.1}]
def writer(desc, light='NIGHT', emo='compassion'):
    return S(desc, light, [2.0, 1.4, 3.2], [1.75, 1.3, 2.4], [0.9, 0.95, -1.4], [0.86, 0.95, -1.4], 32, [A('elder', [0.5, 0, -1.3], 0.9, pose='kneel', emo=emo, headPitch=0.25, arms='gesture')], set='room', lamp=1.6, props=NOTE)
CROSS = [{'k': 'cross', 'p': [20, 0, -8], 's': 1.15, 'r': 0.15}]
def cross(desc): return S(desc, 'SUNSET', [20.7, 0.8, 4.4], [20.55, 0.85, 3.4], [20, 2.5, -8], [20, 2.5, -8], 30, [], set='wild', props=CROSS, bloom=0.24)
def jesus_close(desc, arms='heart'):
    return S(desc, 'GOLD', [19.55, 1.6, 2.6], [19.6, 1.6, 2.1], [20, 1.56, 0.4], [20, 1.56, 0.4], 26, [A('jesus', [20, 0, 0.4], -0.15, emo='love', arms='down', armTo=arms, armT=[[6, 0], [45, 1]])], set='wild', focus=[20, 1.6, 0.4], ap=0.006, bloom=0.2)
def jesus_walk(desc):
    return S(desc, 'GOLD', [20.5, 1.5, 5.2], [20.4, 1.55, 4.0], [20.0, 1.35, -0.6], [20.0, 1.5, 0.5], 30, [A('jesus', [[0, [19.8, 0, -1.3]], [120, [20.0, 0, 0.5]]], 0.15, pose='walk', emo='compassion')], set='wild', bloom=0.22)
def tomb_dawn(desc):
    return S(desc, 'GOLD', [20.8, 1.4, 4.4], [20.6, 1.6, 3.8], [20.1, 1.2, -1.0], [20.1, 1.4, -1.0], 32, [A('jesus', [20.1, 0, -0.6], 0.1, emo='joy', arms=[[0, 'down'], [50, 'open']])], set='wild', bloom=0.3)

P = {}
P[0] = [st('Hook: 4 a.m., Ayesha on her break on the street outside her work, phone light on her face', 'wide', [ay(**PH, emo='neutral', headPitch=0.25)]),
        st('The email begins "Unfortunately"', 'close', [ay(**PH, emo='sad', headPitch=0.3)])]
P[1] = [st('"Unfortunately. Of course."', 'close', [ay(**PH, emo='sad', talk=True, headPitch=0.2)])]
P[2] = [st('She sits down on the bench', 'wide', [SITB(**PH)]), st('Two months of praying for daylight hours', 'bench', [SITB(**PH, headPitch=0.35)])]
P[3] = [st('"So that\'s my answer, then. You\'re angry with me."', 'bench', [SITB(talk=True, emo='sad', headPitch=-0.25)])]
P[4] = [st('The empty street at night', 'empty', []),
        st('Ayesha walks home', 'walk', [A('ayesha', [[0, [4.5, 0, -0.8]], [240, [-0.8, 0, -0.8]]], -PI / 2, pose='walk', emo='sad')]),
        st('Is every closed door a sign that God is angry?', 'empty', [], light='GOLD'),
        lo('Stay with Ayesha: her lounge at sunrise', 'wide', [ays(emo='sad', headPitch=0.3)])]
P[5] = [lo('Chapter 1: The list', 'wide', [ays(emo='sad', headPitch=0.3)])]
P[6] = [lo('On the couch, not sleeping', 'ay', [ays(emo='sad', headPitch=0.35)]), lo('Making a list in her head', 'wide', [ays(emo='anxious', headPitch=0.2)])]
P[7] = [lo('"I missed church in November..."', 'ay', [ays(emo='anxious', talk=True, headPitch=0.1)])]
P[8] = [lo('It feels honest. It even feels humble.', 'ay', [ays(emo='sad', headPitch=0.3)]), lo('One rejection turned into a verdict on her life', 'wide', [ays(emo='sad', headPitch=0.45)])]
P[9] = [lo('At ten, Nomsa comes in', 'door', [ays(emo='sad', headPitch=-0.1), A('nomsa', [[0, [-2.6, 0, 1.4]], [80, [1.0, 0, 0.2]]], 1.0, pose='walk', emo='compassion')])]
P[10] = [lo('"You didn\'t answer my messages."', 'two', [ays(emo='sad'), A('nomsa', [1.0, 0, 0.2], -2.4, emo='compassion', talk=True)])]
P[11] = [lo('"I didn\'t get it. I think He\'s done with me."', 'ay', [ays(emo='sad', talk=True)])]
P[12] = [lo('"Done with you? Over a job?"', 'two', [ays(emo='sad'), A('nomsa', [1.0, 0, 0.2], -2.4, emo='surprised', talk=True, arms='down', armTo='open', armT=[[5, 0], [30, 0.6]])])]
P[13] = [lo('"Over everything."', 'ay', [ays(emo='sad', talk=True, headPitch=0.3)])]
P[14] = [lo('Chapter 2: Three different things', 'wide', [ays(emo='sad'), noms()])]
P[15] = [lo('Nomsa sits beside her', 'two', [ays(emo='sad'), noms()])]
P[16] = [lo('"Can I show you something?"', 'no', [noms(talk=True, arms='down', armTo='gesture', armT=[[10, 0], [40, 0.6]])])]
P[17] = [father('Hebrews compares God to a good father (illustration: a father teaching his son)', kind='wide'), father('A father and his son', child_arms='down')]
P[18] = [father('Hebrews 12:6 "For whom the LORD loves He chastens"', emo='love')]
P[19] = [father('Loves: a father trains a child he has already received', emo='love'), father('It is training, not rejection', kind='wide')]
P[20] = [father('Hebrews 12:11 "Now no chastening seems to be joyful for the present, but painful"', emo='compassion'),
         father('"...afterward it yields the peaceable fruit of righteousness"', emo='joy', kind='wide')]
P[21] = [lo('"So even if this is God training you, it\'s because you\'re His."', 'no', [noms(talk=True)])]
P[22] = [john9('John 9: Jesus and His disciples pass a man born blind, sitting by the road'), john9('The disciples look at him', 'peter')]
P[23] = [john9('John 9:2 "Rabbi, who sinned...?"', 'peter', cast=[A('jesus', [1.0, 0, 0.2], 0.6, emo='compassion'), A('peter', [0.2, 0, -0.4], 1.2, emo='neutral', arms='down', armTo='point', armT=[[5, 0], [30, 0.8]]), A('john', [1.6, 0, -0.6], 0.2), A('beggar', [2.4, 0, 0.6], -1.9, pose='sit', emo='sad', headPitch=0.2)])]
P[24] = [john9('Jesus answers', 'jesus')]
P[25] = [john9('Jesus (John 9:3) "Neither this man nor his parents sinned..."', 'jesus', cast=[A('jesus', [1.0, 0, 0.2], 0.9, emo='compassion', talk=True, arms='down', armTo='open', armT=[[10, 0], [45, 0.6]]), A('beggar', [2.4, 0, 0.6], -1.9, pose='sit', emo='sad', headPitch=0.2)])]
P[26] = [john9('The disciples were sure someone was to blame', 'wide'),
         john9('Then He healed the man: the man looks up, seeing', 'man', cast=[A('jesus', [1.7, 0, -0.1], 0.8, emo='love', arms='down', armTo='reach', armT=[[5, 0], [40, 0.8]]), A('beggar', [2.4, 0, 0.6], -1.9, pose='sit', emo='surprised', emo2='joy', mix=[[30, 0], [90, 1]], headPitch=-0.2)]),
         lo('For us: a closed door in a broken world', 'ay', [ays(emo='neutral', headPitch=0.2)])]
P[27] = [lo('"So I\'m not being punished?"', 'ay', [ays(emo='surprised', talk=True)])]
P[28] = [lo('"There\'s a third thing."', 'no', [noms(talk=True, emo='neutral')])]
P[29] = [lo('The third thing: condemnation, a final verdict', 'two', [ays(emo='anxious'), noms()]), writer('Paul writes to the church in Rome')]
P[30] = [writer('Romans 8:1 "There is therefore now no condemnation..."', light='GOLD', emo='joy')]
P[31] = [lo('No condemnation. None.', 'ay', [ays(emo='neutral', emo2='joy', mix=0.3, headPitch=0.1)]), jesus_close('For the one who trusts in Jesus', arms='offer')]
P[32] = [lo('"Then why does it feel like He\'s angry?"', 'ay', [ays(emo='sad', talk=True)])]
P[33] = [lo('"Because you\'re tired."', 'no', [noms(talk=True)]), lo('"Feelings just don\'t get the last word. God does."', 'two', [ays(emo='sad', headPitch=0.2), noms(talk=True, arms='down', armTo='heart', armT=[[5, 0], [30, 0.7]])])]
P[34] = [cross('Chapter 3: The cross is the evidence (the empty cross against the evening sky)')]
P[35] = [writer('Is God against me? Paul does not point to your week', light='GOLD'), cross('He points to the cross')]
P[36] = [writer('Romans 8:31 "If God is for us, who can be against us?"', light='GOLD', emo='joy')]
P[37] = [jesus_close('And verse 32', arms='heart')]
P[38] = [cross('Romans 8:32 "He who did not spare His own Son..."'), jesus_walk('"...how shall He not with Him also freely give us all things?"')]
P[39] = [jesus_close('Jesus, the eternal Son of God, God Himself made man', arms='heart'), cross('He took the judgment our sin deserved'), tomb_dawn('He rose again: Jesus in the morning light')]
P[40] = [writer('Paul finishes the chapter', light='GOLD', emo='joy')]
P[41] = [jesus_walk('Romans 8:38-39 "For I am persuaded that neither death nor life..."'), jesus_close('"...nor height nor depth, nor any other created thing..."', arms='offer'),
         lo('"...shall be able to separate us from the love of God which is in Christ Jesus our Lord."', 'ay', [ays(emo='neutral', emo2='joy', mix=0.4, headPitch=0.1)])]
P[42] = [lo('Nomsa doesn\'t promise her a better job', 'two', [ays(emo='neutral'), noms()])]
P[43] = [lo('"I know what the cross says about you."', 'no', [noms(talk=True, emo='love')])]
P[44] = [lo('A long silence', 'wide', [ays(emo='neutral', headPitch=0.3), noms()]), lo('She reads the email to the end', 'ay', [ays(**PH, emo='neutral', headPitch=0.3)]),
         lo('They want to keep her CV on file', 'ay', [ays(**PH, emo='surprised', emo2='joy', mix=[[20, 0], [80, 0.4]], headPitch=0.25)])]
P[45] = [lo('"Okay. It\'s a no. It\'s not a verdict."', 'ay', [ays(talk=True, emo='neutral', emo2='joy', mix=0.3)])]
P[46] = [st('For this week: the street at first light', 'empty', [], light='GOLD')]
P[47] = [lo('1. Name what actually happened', 'ay', [ays(**PH, emo='neutral', headPitch=0.3)])]
P[48] = [lo('2. Ask the three questions', 'ay', [ays(emo='neutral', headPitch=0.1)]), writer('Romans 8:1, out loud', light='GOLD', emo='joy')]
P[49] = [lo('3. Tell one person', 'two', [ays(emo='neutral', emo2='joy', mix=0.3), noms(emo='joy')])]
P[50] = [lo('A model prayer', 'wide', [ays(emo='reverent', arms='pray', headPitch=0.3), noms(emo='reverent', arms='pray', headPitch=0.3)])]
P[51] = [lo('Prayer: Ayesha, eyes closed', 'ay', [ays(emo='reverent', arms='pray', headPitch=0.35)]), lo('Nomsa praying beside her', 'two', [ays(emo='reverent', arms='pray', headPitch=0.35), noms(emo='reverent', arms='pray', headPitch=0.3)]),
         jesus_close('Amen: Jesus, hand on His heart', arms='heart')]
P[52] = [st('The next evening, Ayesha walks to her night shift as the street lights come on', 'walk', [A('ayesha', [[0, [4.5, 0, -0.8]], [240, [-0.8, 0, -0.8]]], -PI / 2, pose='walk', emo='neutral')], light='SUNSET'),
         st('Nothing has changed, except the voice in her head', 'close', [ay(emo='neutral', emo2='joy', mix=0.4, headPitch=0.05)], light='SUNSET')]
P[53] = [st('What closed door have you been reading as God\'s anger?', 'wide', [ay(emo='neutral', emo2='joy', mix=0.3)], light='SUNSET')]
P[54] = [S('Subscribe: Jesus at sunset, open arms', 'SUNSET', [-0.4, 1.55, 2.2], [0.0, 1.61, 1.7], [1.3, 1.5, 0.1], [1.3, 1.62, 0.1], 30, [A('jesus', [1.3, 0, 0.1], -0.74, emo='love', arms=[[0, 'open'], [90, 'offer']])], dusk=True, life=False, focus=[1.3, 1.62, 0.1], ap=0.008, bloom=0.32)]

# ---------------- emit (rig 'v6' on every shot with people) ----------------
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
            if sh.get(key) is not None: fields.append(f"{key}: {ts(sh[key])}")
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
import mouth from './lf05_mouth.json';
import shapes from './lf05_shapes.json';

// lf05 "God, Are You Angry With Me?" (16:9 EpisodeWide, modern long video, V7 rig), {total / FPS:.1f} s, {len(out)} shots.
// GENERATED by ka_docs/longform/lf05_shots.py from work/lf05/segs.json: edit the generator, not this file.
// Ayesha and Nomsa (CAST5 ayesha, nomsa) are fictional (near Mitchells Plain today). Bible-time inserts: a father and son (Hebrews 12 illustration), John 9 (Jesus, disciples, the man born blind), Paul writing (the elder rig), the empty cross. The devil and God the Father are never shown.
const shots: Shot[] = [
{chr(10).join(out)}
];

export const LF05: Episode = {{id: 'lf05', shots, mouth: mouth as any, shapes: shapes as any}};
"""
open(OUT, 'w').write(src); print('shots', len(out), 'frames', total, 'sec', round(total / FPS, 1))

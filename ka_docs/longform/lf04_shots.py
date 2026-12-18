#!/usr/bin/env python3
"""Generates remotion/src/ka5/episodes/lf04.ts ("I Keep Falling Into the Same Sin", EpisodeWide 1920x1080, first MODERN long video, rig 'v6')
from work/lf04/segs.json. Each spoken line gets one or more shot templates; the line's time is split evenly between them.
Sets: shop (Lutho's phone repair shop in Paarl), street (night walk, the bench outside his mother's flat), room/wild (Bible-time inserts).
Usage: python3 ka_docs/longform/lf04_shots.py work/lf04/segs.json remotion/src/ka5/episodes/lf04.ts"""
import json, sys, math
PI = math.pi
segs = json.load(open(sys.argv[1])); OUT = sys.argv[2]; FPS = 30

def A(who, p, rot=0, **k):
    a = {'who': who, 'p': p, 'rot': rot}; a.update(k); return a
def S(desc, light, cam0, cam1, look0, look1, fov, cast, set=None, **k):
    d = {'desc': desc, 'light': light, 'cam': (cam0, cam1, look0, look1, fov), 'cast': cast}
    if set: d['set'] = set
    d.update(k); return d

# ---------------- the shop (counter front edge z = -0.45, counter x -1.3..1.9, shelves of phones on the back wall) ----------------
LP = [0.3, 0, -1.35]                     # Lutho behind the counter, facing the shop (+z)
SP = [1.9, 0, 0.5]                       # Siya at the right end of the counter
CU = [-0.85, 0, 0.95]                    # the customer who reads the receipt
def lutho(p=LP, rot=0, **k): return A('lutho', p, rot, **{'emo': 'neutral', **k})
def siya(p=SP, rot=-1.15, **k): return A('brother', p, rot, **{'emo': 'joy', **k})
def cust(p=CU, rot=2.7, **k): return A('customer', p, rot, **{'emo': 'neutral', **k})
QUEUE = [A('customer2', [-2.3, 0, 1.4], 2.5, emo='neutral', holds='phone', arms='clutch'), A('learnergirl', [-1.7, 0, 2.2], 2.9, emo='neutral')]
def shop(desc, cast, kind='wide', light='DAY', **k):
    cams = {'wide': ([0.3, 1.65, 5.6], [0.3, 1.6, 4.9], [0.3, 1.15, -0.8], [0.3, 1.15, -0.8], 34),
            'lutho': ([0.05, 1.58, 1.55], [0.1, 1.58, 1.25], [0.3, 1.52, -1.35], [0.3, 1.52, -1.35], 26),
            'bench': ([1.7, 1.65, 1.9], [1.55, 1.6, 1.6], [0.3, 1.3, -1.25], [0.3, 1.3, -1.25], 30),
            'chair': ([1.0, 1.35, 2.7], [1.2, 1.3, 2.3], [2.75, 0.6, 0.0], [2.75, 0.6, 0.0], 32),
            'siya': ([0.75, 1.42, 1.9], [0.85, 1.42, 1.65], [1.9, 1.38, 0.5], [1.9, 1.38, 0.5], 26),
            'cust': ([-0.55, 1.6, -0.3], [-0.57, 1.6, -0.2], [-0.85, 1.5, 0.95], [-0.85, 1.5, 0.95], 42),
            'room': ([-1.4, 1.5, 3.6], [-1.1, 1.5, 3.2], [0.6, 1.25, -0.6], [0.7, 1.25, -0.6], 32),
            'door': ([2.6, 1.5, 3.4], [2.4, 1.5, 3.0], [1.4, 1.2, 0.2], [1.4, 1.2, 0.2], 30)}
    c0, c1, l0, l1, fov = cams[kind]
    foc = {'lutho': [0.3, 1.52, -1.35], 'siya': [1.9, 1.38, 0.5], 'cust': [-0.85, 1.5, 0.95]}.get(kind)
    return S(desc, light, c0, c1, l0, l1, fov, cast, set='shop', **({'focus': foc, 'ap': 0.005} if foc else {}), **k)
def night_shop(desc, cast, kind='lutho', **k): return shop(desc, cast, kind, light='NIGHT', lamp=1.4, **k)

# ---------------- the street (bench at x -2.5, z -1.4; pavement z -2..0) ----------------
BENCH = [-2.5, 0, -1.25]
def street(desc, c0, c1, l0, l1, fov, cast, light='NIGHT', **k): return S(desc, light, c0, c1, l0, l1, fov, cast, set='street', **k)
def step_two(desc, cast, light='NIGHT', **k): return street(desc, [-1.1, 1.45, 3.6], [-1.25, 1.42, 3.1], [-2.1, 1.05, -1.0], [-2.1, 1.05, -1.0], 30, cast, light, **k)
def step_siya(desc, cast, light='NIGHT', **k): return street(desc, [-1.3, 1.25, 0.9], [-1.4, 1.22, 0.65], [-2.5, 1.0, -1.25], [-2.5, 1.0, -1.25], 26, cast, light, **k)
def step_lutho(desc, cast, light='NIGHT', **k): return street(desc, [-2.95, 1.5, -0.55], [-2.9, 1.5, -0.65], [-1.4, 1.5, -0.55], [-1.4, 1.5, -0.55], 36, cast, light, **k)
SIT = lambda **k: A('brother', BENCH, 0.35, **{'pose': 'sit', 'emo': 'sad', 'headPitch': 0.2, **k})
STAND = lambda **k: A('lutho', [-1.4, 0, -0.55], -2.3, **{'emo': 'sad', **k})

# ---------------- Bible-time inserts ----------------
NOTE = [{'k': 'note', 'p': [1.36, 0.37, -1.55], 's': 1.7, 'r': 0.1}]
def writer(desc, light='NIGHT', emo='compassion'):
    return S(desc, light, [2.0, 1.4, 3.2], [1.75, 1.3, 2.4], [0.9, 0.95, -1.4], [0.86, 0.95, -1.4], 32, [A('elder', [0.5, 0, -1.3], 0.9, pose='kneel', emo=emo, headPitch=0.25, arms='gesture')], set='room', lamp=1.6, props=NOTE)
CROSS = [{'k': 'cross', 'p': [20, 0, -8], 's': 1.15, 'r': 0.15}]
def cross(desc): return S(desc, 'SUNSET', [20.7, 0.8, 4.4], [20.55, 0.85, 3.4], [20, 2.5, -8], [20, 2.5, -8], 30, [], set='wild', bloom=0.24)
def jesus_close(desc, arms='heart'):
    return S(desc, 'GOLD', [19.55, 1.6, 2.6], [19.6, 1.6, 2.1], [20, 1.56, 0.4], [20, 1.56, 0.4], 26, [A('jesus', [20, 0, 0.4], -0.15, emo='love', arms='down', armTo=arms, armT=[[6, 0], [45, 1]])], set='wild', focus=[20, 1.6, 0.4], ap=0.006, bloom=0.2)
def jesus_walk(desc):
    return S(desc, 'GOLD', [20.5, 1.5, 5.2], [20.4, 1.55, 4.0], [20.0, 1.35, -0.6], [20.0, 1.5, 0.5], 30, [A('jesus', [[0, [19.8, 0, -1.3]], [120, [20.0, 0, 0.5]]], 0.15, pose='walk', emo='compassion')], set='wild', bloom=0.22)
def tomb_dawn(desc):
    return S(desc, 'GOLD', [20.8, 1.4, 4.4], [20.6, 1.6, 3.8], [20.1, 1.2, -1.0], [20.1, 1.4, -1.0], 32, [A('jesus', [20.1, 0, -0.6], 0.1, emo='joy', arms=[[0, 'down'], [50, 'open']])], set='wild', bloom=0.3)

P = {}
# ---- cold open + promise (night, after closing) ----
P[0] = [night_shop('Hook: Lutho alone behind the counter at night, phone to his mouth, recording', [lutho(emo='sad', holds='phone', arms='clutch', headPitch=0.2)], 'lutho'),
        night_shop('Four voice notes, none sent', [lutho(emo='sad', holds='phone', arms='clutch', headPitch=0.35)], 'bench')]
P[1] = [night_shop('The voice note: "I was tired, okay?"', [lutho(emo='anxious', holds='phone', arms='clutch', talk=True)], 'lutho')]
P[2] = [night_shop('He stops; he has heard himself', [lutho(emo='anxious', emo2='sad', mix=[[0, 0], [40, 1]], holds='phone', arms='clutch', headPitch=[[0, 0], [40, 0.3]])], 'bench')]
P[3] = [night_shop('"Delete."', [lutho(emo='sad', holds='phone', arms='clutch', talk=True, headPitch=0.3)], 'lutho')]
P[4] = [night_shop('A cracked phone on his bench; he can fix that, not this', [lutho(emo='sad', headPitch=0.45, arms='down')], 'bench')]
P[5] = [night_shop('You say sorry. You mean it.', [lutho(emo='sad', headPitch=0.3)], 'room'),
        night_shop('And then you do the same thing again', [lutho(p=[[0, [0.3, 0, -1.35]], [90, [-0.6, 0, -1.35]]], rot=-1.5, pose='walk', emo='sad')], 'wide'),
        street('Does God get tired of forgiving you? The night street outside the shop', [0.4, 2.0, 7.0], [0.2, 1.8, 6.0], [0, 2.0, -6], [0, 2.2, -8], 36, []),
        night_shop('Stay with Lutho', [lutho(emo='neutral', emo2='sad', mix=0.5, headPitch=0.1)], 'lutho')]
# ---- chapter 1: the joke (earlier that day) ----
P[6] = [shop('Chapter 1: earlier that day, the shop is full', [lutho(emo='confident', arms='gesture'), cust(), *QUEUE]),
        shop('Siya walks in with lunch and a folding chair', [lutho(emo='joy'), siya(p=[[0, [3.2, 0, 1.4]], [70, [1.9, 0, 0.5]]], pose='walk', emo='joy', holds='pouch'), cust(), *QUEUE], 'door')]
P[7] = [shop('"Ma sent pap and chicken."', [siya(talk=True, arms='offer')], 'siya')]
P[8] = [shop('"Thanks, boet. Put it there."', [lutho(emo='joy', arms='point', talk=True)], 'lutho')]
P[9] = [shop('The note on the back of a receipt', [lutho(), siya(emo='neutral'), cust(rot=2.4, arms='reach'), *QUEUE]),
        shop('The customer squints at it', [cust(emo='surprised', holds='phone', arms='clutch', headPitch=0.2)], 'cust')]
P[10] = [shop('"Who wrote this? I can\'t read a thing."', [cust(emo='joy', talk=True, arms='clutch', holds='phone')], 'cust')]
P[11] = [shop('Lutho makes the joke', [lutho(emo='joy', arms='gesture', talk=True)], 'lutho')]
P[12] = [shop('The room laughs, just enough', [lutho(emo='joy'), cust(emo='joy'), siya(emo='sad', headPitch=0.3), *[{**q, 'emo': 'joy'} for q in QUEUE]])]
P[13] = [shop('Siya says nothing', [siya(emo='sad', headPitch=0.35)], 'siya'),
         shop('He leans the chair against the wall and walks out; the lunch stays on the counter', [siya(p=[[0, [1.9, 0, 0.5]], [90, [3.4, 0, 1.8]]], rot=0.9, pose='walk', emo='sad', headPitch=0.3), lutho(emo='surprised')], 'door')]
P[14] = [shop('Lutho knows: this was not the first time', [lutho(emo='sad', headPitch=0.25)], 'lutho'),
         street('At a braai, in the taxi: the same joke before (a street at noon)', [0.0, 1.7, 6.5], [-0.6, 1.7, 6.0], [0, 1.4, -4], [-0.6, 1.4, -4], 34, [A('lutho', [-0.4, 0, -0.6], 0.5, emo='joy', arms='gesture'), A('brother', [0.5, 0, -0.7], -0.5, emo='sad', headPitch=0.3)], light='DAY'),
         night_shop('Each time he said sorry. Each time he meant it.', [lutho(emo='sad', headPitch=0.3)], 'bench')]
# ---- chapter 2: the same sin ----
P[15] = [night_shop('Chapter 2: after closing, alone at the bench', [lutho(emo='sad', headPitch=0.4, arms='down')], 'room'),
         street('The shutter is down; the street is quiet', [2.0, 1.6, 6.0], [1.4, 1.6, 5.4], [0, 1.5, -4], [0, 1.5, -4], 34, [])]
P[16] = [night_shop('"God, I keep doing this."', [lutho(emo='sad', arms='pray', headPitch=0.2, talk=True)], 'lutho'),
         night_shop('"At some point You must be done with me."', [lutho(emo='anxious', arms='pray', headPitch=0.35, talk=True)], 'bench')]
P[17] = [night_shop('Maybe you have prayed something like that', [lutho(emo='sad', arms='pray', headPitch=0.4)], 'room'),
         writer('First John: John writes to the churches by lamplight')]
P[18] = [writer('1 John 1:8 "If we say that we have no sin..."', emo='sad')]
P[19] = [night_shop('John does not pretend we never fail', [lutho(emo='sad', headPitch=0.3)], 'lutho')]
P[20] = [jesus_walk('1 John 1:9 "If we confess our sins, He is faithful and just to forgive": Jesus walks toward us in warm light'),
         jesus_close('"...and to cleanse us from all unrighteousness"', arms='offer')]
P[21] = [writer('Faithful. Just. Not God bending His rules', light='GOLD', emo='joy')]
P[22] = [jesus_close('1 John 2:1 "we have an Advocate with the Father, Jesus Christ the righteous"'),
         jesus_walk('"...Jesus Christ the righteous"')]
P[23] = [jesus_close('An advocate stands up for you: Jesus, God the Son', arms='heart'),
         cross('Propitiation: the cross against the evening sky, far off (empty)'),
         tomb_dawn('Then He rose again: Jesus in the morning light, arms open')]
P[24] = [night_shop('God is not done with Lutho', [lutho(emo='neutral', emo2='joy', mix=[[20, 0], [80, 0.4]], headPitch=-0.1)], 'lutho'),
         shop('But forgiveness does not erase what Siya heard (the empty spot by the counter, in memory)', [lutho(emo='joy'), cust(emo='joy'), siya(emo='sad', headPitch=0.3)], 'wide')]
P[25] = [night_shop('"Then why do I still feel sick?"', [lutho(emo='anxious', talk=True, arms='clutch')], 'lutho')]
P[26] = [writer('James, a letter by Jesus\' brother: about the tongue', light='GOLD', emo='neutral')]
P[27] = [writer('James 3:9-10 "With it we bless our God and Father..."', emo='sad'),
         shop('"...and with it we curse men": the laugh at the counter again', [lutho(emo='joy', arms='gesture'), cust(emo='joy'), siya(emo='sad', headPitch=0.35)], 'wide'),
         night_shop('"These things ought not to be so."', [lutho(emo='sad', headPitch=0.4)], 'lutho')]
P[28] = [shop('Made in God\'s likeness: Siya at the counter with the plastic bag', [siya(emo='joy', holds='pouch')], 'siya'),
         night_shop('Lutho had turned him into a punchline', [lutho(emo='sad', headPitch=0.45)], 'bench')]
P[29] = [night_shop('"It was just a joke."', [lutho(emo='anxious', talk=True, arms='open')], 'lutho')]
P[30] = [night_shop('But he knows', [lutho(emo='sad', headPitch=0.35, arms='down')], 'room')]
# ---- chapter 3: repair ----
P[31] = [night_shop('Chapter 3: one more voice note, then the phone goes face down', [lutho(emo='sad', holds='phone', arms='clutch', headPitch=0.3)], 'lutho'),
         street('He walks home through the night', [3.0, 1.5, 4.2], [0.0, 1.5, 4.2], [3.0, 1.2, -0.8], [-0.5, 1.2, -0.8], 32, [A('lutho', [[0, [4.5, 0, -0.8]], [240, [-0.8, 0, -0.8]]], -PI / 2, pose='walk', emo='sad')])]
P[32] = [step_two('Siya on the bench outside their mother\'s flat', [SIT(), A('lutho', [[0, [0.6, 0, -0.6]], [80, [-1.4, 0, -0.55]]], -1.9, pose='walk', pose2='stand', poseT=[[70, 0], [86, 1]], emo='sad')])]
P[33] = [step_lutho('"I\'m not here to explain."', [STAND(talk=True)]),
         step_two('"What I said about your reading was wrong."', [SIT(), STAND(talk=True, arms='open')]),
         step_lutho('"I\'m sorry."', [STAND(talk=True, emo='sad', headPitch=0.15)])]
P[34] = [step_two('No excuse. No word about the customer.', [SIT(headPitch=0.35), STAND()])]
P[35] = [step_siya('"You always say sorry."', [SIT(talk=True, headPitch=0.05)])]
P[36] = [step_lutho('"I know."', [STAND(talk=True, headPitch=0.2)])]
P[37] = [step_siya('"I don\'t want to come to the shop tomorrow."', [SIT(talk=True, headPitch=0.1, gaze=[0.4, 0])])]
P[38] = [step_two('That hurt. Lutho doesn\'t argue.', [SIT(headPitch=0.25), STAND(headPitch=0.3)]),
         step_lutho('A brother\'s trust has to be rebuilt', [STAND(headPitch=0.25)])]
P[39] = [step_lutho('"That\'s fair. On Saturday..."', [STAND(talk=True, emo='neutral', arms='gesture')]),
         step_two('"You don\'t have to be there."', [SIT(headPitch=0.15), STAND(talk=True, emo='neutral')])]
P[40] = [step_siya('Siya nods once', [SIT(headPitch=[[0, 0], [30, 0.3], [50, 0]], emo='neutral')]),
         step_two('He goes inside; Lutho stays on the pavement', [A('brother', [[0, [-2.5, 0, -1.25]], [90, [-3.4, 0, -2.6]]], 3.6, pose='walk', emo='neutral'), STAND(headPitch=0.2)])]
# ---- three things for today ----
P[41] = [street('For today: the street at first light', [0.4, 2.0, 7.0], [0.2, 1.8, 6.0], [0, 2.0, -6], [0, 2.2, -8], 36, [], light='GOLD')]
P[42] = [night_shop('1. Name it to God', [lutho(emo='sad', arms='pray', headPitch=0.3)], 'lutho'), jesus_close('He is faithful and just to forgive', arms='offer')]
P[43] = [jesus_walk('2. Remember who stands for you: Jesus, your Advocate'), jesus_close('Run to Him, not away from Him', arms='heart')]
P[44] = [step_lutho('3. Repair what you can, without excuses', [STAND(talk=False, emo='neutral')]),
         shop('Put it right in front of the same people', [lutho(emo='neutral', arms='open', talk=False), cust(emo='surprised'), *QUEUE], 'wide')]
# ---- ending ----
P[45] = [shop('The next morning, Lutho opens early', [lutho(p=[[0, [-1.6, 0, 1.6]], [90, [1.2, 0, 0.6]]], rot=1.0, pose='walk', emo='neutral')], 'room', light='GOLD'),
         shop('He unfolds the spare chair and sets it by the counter', [lutho(p=[1.8, 0, 0.35], rot=1.55, emo='neutral', arms='reach', lean=0.1, headPitch=0.3)], 'wide', light='GOLD')]
P[46] = [shop('The chair by the counter. Siya has not come yet.', [], 'chair', light='GOLD'),
         shop('Lutho waits behind the counter, looking at the door', [lutho(emo='neutral', emo2='compassion', mix=0.5, gaze=[0.4, 0])], 'lutho', light='GOLD')]
P[47] = [shop('A prayer', [lutho(emo='compassion', arms='pray', headPitch=0.3)], 'wide', light='GOLD')]
P[48] = [shop('Prayer: Lutho, eyes closed, behind the counter', [lutho(emo='compassion', arms='pray', headPitch=0.35)], 'lutho', light='GOLD'),
         shop('The chair waiting by the counter in the morning light', [], 'chair', light='GOLD'),
         jesus_close('Amen: Jesus, hand on His heart', arms='heart')]
P[49] = [shop('Who do you need to make something right with this week?', [lutho(emo='compassion', gaze=[0.4, 0])], 'wide', light='GOLD'),
         S('Subscribe: Jesus at sunset, open arms', 'SUNSET', [-0.4, 1.55, 2.2], [0.0, 1.61, 1.7], [1.3, 1.5, 0.1], [1.3, 1.62, 0.1], 30, [A('jesus', [1.3, 0, 0.1], -0.74, emo='love', arms=[[0, 'open'], [90, 'offer']])], dusk=True, life=False, focus=[1.3, 1.62, 0.1], ap=0.008, bloom=0.32)]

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
        fields = [f"id: 's{k:03d}'", f"frames: {fr}"] + (["rig: 'v6'"] if sh['cast'] else []) + [f"light: '{sh['light']}'"]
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
import mouth from './lf04_mouth.json';
import shapes from './lf04_shapes.json';

// lf04 "I Keep Falling Into the Same Sin" (16:9 EpisodeWide, first modern long video, V6 rig), {total / FPS:.1f} s, {len(out)} shots.
// GENERATED by ka_docs/longform/lf04_shots.py from work/lf04/segs.json: edit the generator, not this file.
// Lutho, Siya and the customers are fictional (Paarl today). Bible-time inserts: John and James writing (the elder rig), Jesus, the empty cross.
const shots: Shot[] = [
{chr(10).join(out)}
];

export const LF04: Episode = {{id: 'lf04', shots, mouth: mouth as any, shapes: shapes as any}};
"""
open(OUT, 'w').write(src); print('shots', len(out), 'frames', total, 'sec', round(total / FPS, 1))

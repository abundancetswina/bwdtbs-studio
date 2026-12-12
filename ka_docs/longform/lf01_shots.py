#!/usr/bin/env python3
"""Generates remotion/src/ka5/episodes/lf01.ts (EpisodeWide, 1920x1080) from work/lf01/segs.json.
Each spoken line gets one or more shot templates; the line's time (start -> next line start) is split evenly between them.
Usage: python3 ka_docs/longform/lf01_shots.py work/lf01/segs.json remotion/src/ka5/episodes/lf01.ts"""
import json, sys, math
PI = math.pi
segs = json.load(open(sys.argv[1])); OUT = sys.argv[2]; FPS = 30

def A(who, p, rot=0, **k):
    a = {'who': who, 'p': p, 'rot': rot}; a.update(k)
    if who in ('mara', 'ruth', 'elijah'): a['talk'] = True
    return a
def S(desc, light, cam0, cam1, look0, look1, fov, cast, set=None, **k):
    d = {'desc': desc, 'light': light, 'cam': (cam0, cam1, look0, look1, fov), 'cast': cast}
    if set: d['set'] = set
    d.update(k); return d

# ---------------- places ----------------
MK = [-0.4, 0, -0.9]                      # Mara kneeling in her room (facing the mat, -x)
def mara_kneel(**k): return A('mara', MK, -PI / 2, pose='kneel', **{'arms': 'pray', 'emo': 'sad', **k})
def room_wide(light='NIGHT', cast=None, push=True, desc='', **k):
    return S(desc, light, [0, 1.7, 4.8], [0, 1.55, 3.9] if push else [0.6, 1.7, 4.6], [0, 0.9, -1.2], [-0.2, 0.9, -1.2], 36, cast or [mara_kneel()], set='room', **k)
def room_close(light='NIGHT', cast=None, desc='', **k):
    return S(desc, light, [-1.95, 1.05, 1.05], [-1.75, 1.0, 0.75], [-0.4, 0.95, -0.9], [-0.4, 0.95, -0.9], 30, cast or [mara_kneel()], set='room', focus=[-0.4, 0.95, -0.9], ap=0.006, **k)
def room_lamp(light='NIGHT', cast=None, desc='', props=None, **k):
    return S(desc, light, [0.75, 0.8, -0.3], [0.95, 0.72, -0.6], [1.4, 0.42, -1.72], [1.4, 0.42, -1.72], 30, cast or [mara_kneel()], set='room', props=props, **k)
def room_window(light='NIGHT', cast=None, desc='', **k):
    return S(desc, light, [-0.2, 1.1, 1.8], [0.2, 1.3, 1.4], [1.7, 1.75, -2.4], [1.7, 1.8, -2.4], 34, cast or [mara_kneel()], set='room', **k)
def room_high(light='NIGHT', cast=None, desc='', sit=False, **k):
    if sit: return S(desc, light, [-0.9, 3.3, 1.9], [-0.9, 2.9, 1.5], [-1.5, 0.6, -1.4], [-1.5, 0.65, -1.4], 42, cast, set='room', **k)  # QA 12 Dec: seated Mara was cut off
    return S(desc, light, [-0.4, 3.4, 1.6], [-0.4, 2.8, 1.2], [-0.6, 0.3, -1.0], [-0.6, 0.4, -1.0], 40, cast or [mara_kneel()], set='room', **k)

# village pair sitting (chapter 1 sunset, chapter 2 night, chapter 3 gold)
MS, RS = [-0.6, 0, -1.6], [0.3, 0, -1.6]
def pair(memo='sad', remo='compassion', marms='down', rarms='down', book=False, **k):
    c = [A('mara', MS, 0.35, pose='sit', emo=memo, arms=marms, **k), A('ruth', RS, -0.35, pose='sit', emo=remo, arms=rarms)]
    return c
def V(desc, light, cast, kind, book=False, dusk=True, **k):
    cams = {'two': ([-0.15, 1.2, 3.0], [-0.15, 1.15, 2.4], [-0.15, 0.95, -1.6], [-0.15, 0.95, -1.6], 30),
            'otsR': ([-1.35, 1.25, 0.5], [-1.25, 1.22, 0.3], [0.3, 1.0, -1.6], [0.3, 1.0, -1.6], 30),
            'otsM': ([1.05, 1.25, 0.5], [0.95, 1.22, 0.3], [-0.6, 1.0, -1.6], [-0.6, 1.0, -1.6], 30),
            'cM': ([-1.0, 1.08, 0.4], [-0.95, 1.06, 0.15], [-0.6, 1.02, -1.6], [-0.6, 1.02, -1.6], 26),
            'cR': ([0.7, 1.08, 0.4], [0.65, 1.06, 0.15], [0.3, 1.02, -1.6], [0.3, 1.02, -1.6], 26),
            'wide': ([-0.2, 2.6, 4.6], [-0.2, 2.1, 4.0], [-0.2, 1.0, -2.0], [-0.2, 1.0, -2.0], 40),
            'book': ([-0.15, 2.5, 1.5], [-0.15, 2.2, 1.1], [-0.15, 0.75, -1.4], [-0.15, 0.75, -1.4], 38)}
    c0, c1, l0, l1, fov = cams[kind]
    props = [{'k': 'book', 'p': [-0.15, 0, -1.2], 'r': 0.3}] if book else None
    foc = {'cM': [-0.6, 1.05, -1.6], 'cR': [0.3, 1.05, -1.6], 'otsR': [0.3, 1.05, -1.6], 'otsM': [-0.6, 1.05, -1.6]}.get(kind)
    ex = {'focus': foc, 'ap': 0.006} if foc else {}
    return S(desc, light, c0, c1, l0, l1, fov, cast, dusk=dusk, life=False, props=props, **ex, **k)

E_ = [0.4, 0, -0.5]
def elijah_k(**k): return A('elijah', E_, 0.3, pose='kneel', **{'emo': 'sad', 'headPitch': 0.4, 'arms': 'down', **k})
def W(desc, light, kind, cast=None, **k):
    cams = {'wide': ([1.8, 1.3, 4.6], [1.4, 1.15, 3.8], [0.3, 0.9, -0.8], [0.3, 0.9, -0.8], 34),
            'close': ([1.7, 1.2, 2.1], [1.55, 1.15, 1.8], [0.4, 1.0, -0.5], [0.4, 1.0, -0.5], 30),
            'high': ([0.4, 5.0, 7.0], [0.4, 3.2, 5.0], [0.3, 0.6, -0.8], [0.3, 0.8, -0.8], 34),
            'H': ([60, 1.8, 7.5], [60, 1.7, 6.0], [60, 2.2, -4], [60, 2.0, -4], 40),
            'Hc': ([61.2, 1.5, 0.2], [61.0, 1.45, -0.2], [60, 1.5, -3.3], [60, 1.5, -3.3], 30),
            'Hout': ([60.6, 1.5, -2.2], [60.5, 1.5, -2.4], [59.5, 1.6, 12], [59.5, 1.8, 12], 38),
            'Hfar': ([60, 6, 22], [60, 4, 16], [60, 3, -4], [60, 2.5, -4], 38)}
    c0, c1, l0, l1, fov = cams[kind]
    return S(desc, light, c0, c1, l0, l1, fov, cast if cast is not None else [elijah_k()], set='wild', **k)

def VW(desc, light, c0, c1, l0, l1, fov, cast, **k): return S(desc, light, c0, c1, l0, l1, fov, cast, **{'life': False, **k})
JS = A('jesus', [1.3, 0, 0.1], -0.74, emo='love', arms=[[0, 'open'], [70, 'offer']])

P = {}
# ---- cold open (night room) ----
P[0] = [room_wide(desc='Hook: night, Mara kneels beside her mat; lamp flickers', cast=[mara_kneel(arms='pray')])]
P[1] = [room_high(desc='She knelt beside the mat; high angle, alone'), room_window(desc='Wind rattles the shutter'), room_lamp(desc='The lamp and her closed Bible on the table')]
P[2] = [room_close(desc='"God, I\'m still here. Are You?"', cast=[mara_kneel(emo='anxious', headPitch=-0.15)])]
P[3] = [room_close(desc='She waits', cast=[mara_kneel(emo='sad', emo2='anxious', mix=[[20, 0], [90, 1]])]),
        room_wide(desc='She reaches toward the Bible, then stops', cast=[A('mara', MK, [[0, -PI / 2], [60, 0.9]], pose='kneel', arms=[[0, 'pray'], [50, 'reach'], [110, 'down']], emo='anxious')], push=False)]
# ---- promise ----
P[4] = [room_lamp(desc='Slow push on the lamp light', light='NIGHT'), room_high(desc='Mara alone in the quiet room')]
P[5] = [W('Promise: Elijah under the broom tree (a worn-out prophet)', 'GOLD', 'high'),
        VW('Promise: Jesus at sunset, open arms', 'SUNSET', [-0.4, 1.55, 2.6], [0.05, 1.62, 1.8], [1.3, 1.5, 0.1], [1.3, 1.64, 0.1], 30, [JS], dusk=True, focus=[1.3, 1.62, 0.1], ap=0.008, bloom=0.3)]
P[6] = [room_window(desc='Steadier than a feeling: dawn light in the window', light='GOLD', cast=[A('mara', [-1.7, 0, -1.5], 0.2, pose='sit', emo='neutral')]),]
# ---- chapter 1 (morning market, sunset steps) ----
WALK = A('mara', [[0, [-4.0, 0, 0.4]], [150, [0.5, 0, 0.4]]], PI / 2, pose='walk', emo='neutral', holds='bowl')
P[7] = [VW('Chapter 1: morning, Mara walks to the market', 'GOLD', [-2.2, 1.5, 4.2], [-0.4, 1.5, 4.0], [-2.4, 1.3, 0.4], [0.2, 1.3, 0.4], 32, [WALK]),
        VW('At her stall she smiles at a customer', 'DAY', [3.0, 1.5, 3.4], [3.3, 1.5, 3.0], [3.8, 1.3, -1.3], [3.8, 1.35, -1.3], 30,
           [A('mara', [3.6, 0, -1.3], 0.0, emo='joy', arms='offer'), A('villwoman', [4.5, 0, -0.5], -2.4, emo='neutral', holds='bowl')]),
        VW('Close: the smile fades when the customer leaves', 'DAY', [3.4, 1.55, 0.6], [3.45, 1.55, 0.4], [3.6, 1.5, -1.3], [3.6, 1.5, -1.3], 26,
           [A('mara', [3.6, 0, -1.3], 0.0, emo='joy', emo2='sad', mix=[[10, 0], [70, 1]])], focus=[3.6, 1.5, -1.3], ap=0.006)]
RW = A('ruth', [[0, [4.2, 0, 0.4]], [140, [1.1, 0, 0.4]]], -PI / 2, pose='walk', pose2='stand', poseT=[[120, 0], [140, 1]], emo='joy', holds='pouch')
P[8] = [VW('Evening: Ruth comes down the road', 'SUNSET', [0.4, 1.5, 4.4], [0.6, 1.5, 4.0], [1.8, 1.3, 0.4], [0.7, 1.3, 0.4], 32, [A('mara', [0, 0, 0.4], PI / 2, emo='sad'), RW], dusk=True)]
STAND = lambda memo='sad', remo='compassion', **k: [A('mara', [0, 0, 0.4], 1.2, emo=memo, **k), A('ruth', [1.1, 0, 0.4], -1.2, emo=remo)]
P[9] = [VW('"Walk with me?"', 'SUNSET', [-1.0, 1.55, 2.0], [-0.9, 1.55, 1.8], [1.1, 1.5, 0.4], [1.1, 1.5, 0.4], 28, STAND(remo='joy'), dusk=True, focus=[1.1, 1.5, 0.4], ap=0.006)]
P[10] = [VW('"I\'m fine. Just busy."', 'SUNSET', [2.1, 1.55, 2.0], [2.0, 1.55, 1.8], [0, 1.5, 0.4], [0, 1.5, 0.4], 28, STAND(memo='neutral'), dusk=True, focus=[0, 1.5, 0.4], ap=0.006)]
P[11] = [VW('Ruth holds up the bread: "Let\'s just sit."', 'SUNSET', [0.55, 1.5, 3.4], [0.55, 1.5, 3.0], [0.55, 1.35, 0.4], [0.55, 1.35, 0.4], 30,
            [A('mara', [0, 0, 0.4], 1.2, emo='sad', emo2='neutral', mix=[[40, 0], [100, 1]]), A('ruth', [1.1, 0, 0.4], -1.2, emo='compassion', arms=[[0, 'down'], [30, 'offer']], holds='pouch')], dusk=True)]
P[12] = [V('They sit on the steps as the sky changes colour', 'SUNSET', pair(), 'wide'), V('Silence between them', 'SUNSET', pair(memo='sad', remo='neutral'), 'two')]
P[13] = [V('"Do you ever pray and feel..."', 'SUNSET', pair(memo='sad'), 'otsM')]
P[14] = [V('"Yes. I\'ve had seasons like that."', 'SUNSET', pair(remo='compassion'), 'otsR')]
P[15] = [V('"But you always seem so sure..."', 'SUNSET', pair(memo='anxious', marms='gesture'), 'cM'), V('"Maybe He got tired of me."', 'SUNSET', pair(memo='sad', remo='compassion'), 'otsM')]
P[16] = [V('Ruth: "If there\'s something you need to confess..."', 'SUNSET', pair(remo='compassion', rarms='offer'), 'cR'), V('Two-shot, Mara listens', 'SUNSET', pair(memo='neutral', remo='compassion'), 'two')]
P[17] = [V('Ruth opens her Bible to Hebrews', 'SUNSET', pair(memo='neutral', remo='neutral'), 'book', book=True), V('They read together', 'SUNSET', pair(memo='neutral', remo='love'), 'two', book=True)]
P[18] = [V('Hebrews 13:5 "I will never leave you nor forsake you."', 'SUNSET', pair(remo='love', rarms='heart'), 'cR', book=True, bloom=0.25)]
P[19] = [V('"Then why doesn\'t it feel true?"', 'SUNSET', pair(memo='anxious'), 'cM', book=True)]
P[20] = [V('Ruth: "A promise can be true before you feel its comfort."', 'SUNSET', pair(remo='compassion', rarms='gesture'), 'otsR', book=True), V('Mara takes it in', 'SUNSET', pair(memo='sad', remo='compassion'), 'cM', book=True)]
P[21] = [V('The words on the page', 'SUNSET', pair(memo='neutral'), 'book', book=True), V('Mara looks up: an assurance, not a feeling', 'SUNSET', pair(memo='neutral', remo='love'), 'cM', book=True, bloom=0.2)]
P[22] = [V('"So I don\'t have to pretend...?"', 'SUNSET', pair(memo='surprised'), 'otsM', book=True)]
P[23] = [V('"You can be honest about your pain..."', 'SUNSET', pair(memo='neutral', remo='love', rarms='heart'), 'cR', book=True)]
P[24] = [room_lamp('NIGHT', desc='That night: the note set beside the lamp', props=[{'k': 'note', 'p': [1.1, 0.365, -1.55]}], cast=[A('mara', [-1.7, 0, -1.5], 0.6, pose='sit', emo='neutral')]),
         room_wide('NIGHT', desc='Mara sits on her mat, calmer', cast=[A('mara', [-1.7, 0, -1.5], 0.6, pose='sit', emo='neutral', arms='heart')], push=True),
         room_high('NIGHT', desc='A small beginning', sit=True, cast=[A('mara', [-1.7, 0, -1.5], 0.6, pose='sit', emo='neutral')])]
# ---- chapter 2 ----
P[25] = [VW('Chapter 2: the jar cracks on the way to market', 'DAY', [-1.0, 1.4, 3.6], [-0.6, 1.4, 3.2], [0.3, 1.0, 0.4], [0.3, 1.0, 0.4], 30,
            [A('mara', [0, 0, 0.4], 1.4, emo='surprised', emo2='sad', mix=[[30, 0], [80, 1]], arms=[[0, 'down'], [20, 'clutch']])], props=[{'k': 'jar', 'p': [0.6, 0, 0.6]}]),
         room_wide('SUNSET', desc='Evening: the note beside her mat', cast=[A('mara', [-1.7, 0, -1.5], 0.6, pose='sit', emo='sad')], props=[{'k': 'note', 'p': [-0.9, 0.0, -1.2]}])]
P[26] = [room_close('SUNSET', desc='"Why am I back here?"', cast=[A('mara', [-1.7, 0, -1.5], 0.6, pose='sit', emo='anxious', arms='clutch')])]
P[26][0]['cam'] = ([-0.3, 1.25, 0.9], [-0.45, 1.22, 0.7], [-1.7, 1.1, -1.5], [-1.7, 1.1, -1.5], 30)
P[26][0]['focus'] = [-1.7, 1.0, -1.5]
P[27] = [VW('Dusk: Mara at Ruth\'s door (lit doorway)', 'SUNSET', [-2.0, 1.5, 0.9], [-2.1, 1.5, 0.6], [-2.25, 1.3, -3.0], [-2.25, 1.32, -3.0], 30,
            [A('ruth', [-2.71, 0, -3.1], 0.5, emo='compassion', arms='open'), A('mara', [-1.75, 0, -2.85], -1.75, emo='sad')], dusk=True)]
P[28] = [V('Ruth tells of Elijah, the prophet', 'NIGHT', pair(memo='neutral', remo='neutral', rarms='gesture'), 'cR'), V('Mara listens', 'NIGHT', pair(memo='neutral'), 'otsR')]
ELW = A('elijah', [[0, [-6.5, 0, 1.2]], [200, [-1.6, 0, 1.0]]], PI / 2, pose='walk', emo='anxious')
P[29] = [W('Elijah flees across the wilderness beyond Beersheba', 'GOLD', 'wide', cast=[ELW]),
         W('He sinks down under a broom tree', 'SUNSET', 'wide', cast=[A('elijah', E_, 0.3, pose='stand', pose2='kneel', poseT=[[0, 0], [40, 1]], emo='sad', headPitch=[[0, 0], [60, 0.45]])])]
P[29][0]['cam'] = ([-5.0, 1.5, 6.5], [-1.5, 1.5, 6.0], [-5.5, 1.1, 1.2], [-2.0, 1.1, 1.0], 32)
P[30] = [W('Asleep under the broom tree', 'SUNSET', 'close', cast=[elijah_k(headPitch=0.5)]),
         W('Soft light comes down: an angel touched him (light only)', 'SUNSET', 'wide', glow=[[0, 0], [60, 0.9]], cast=[elijah_k(headPitch=0.5)])]
P[31] = [W('"Arise and eat."', 'GOLD', 'close', glow=0.9, cast=[elijah_k(headPitch=[[0, 0.5], [40, 0]], emo='surprised')], bloom=0.3)]
BJ = [{'k': 'bread', 'p': [1.0, 0, -0.1]}, {'k': 'jar', 'p': [1.25, 0, -0.3]}]
P[32] = [W('Bread and a jar of water by his head', 'GOLD', 'close', glow=0.5, props=BJ, cast=[elijah_k(headPitch=0.2, emo='surprised', emo2='neutral', mix=[[0, 0], [60, 1]], arms='reach')]),
         W('He eats and sleeps again', 'SUNSET', 'wide', props=BJ, cast=[elijah_k(headPitch=0.45, emo='neutral')]),
         W('The long journey: Elijah walks toward Horeb', 'GOLD', 'Hfar', cast=[A('elijah', [[0, [57, 0, 9]], [180, [59.6, 0, 1]]], -0.3, pose='walk', emo='neutral')])]
P[33] = [W('A great wind at Horeb', 'GOLD', 'H', fx='wind', cast=[A('elijah', [60, 0, -3.3], 0, emo='anxious', arms='clutch')]),
         W('An earthquake shakes the mountain', 'GOLD', 'H', fx='quake', cast=[A('elijah', [60, 0, -3.3], 0, emo='surprised', arms='clutch')]),
         W('Then fire, seen from the cave mouth', 'SUNSET', 'Hout', fx='fire', cast=[A('elijah', [60.1, 0, -2.9], PI, emo='anxious')]),
         W('A still small voice: Elijah wraps his face in his mantle (God only as light)', 'GOLD', 'Hc', fx='voice', glow=[[0, 0], [60, 0.6]], cast=[A('elijah', [60, 0, -3.3], 0, emo='neutral', arms='clutch', headPitch=0.35)], bloom=0.25)]
P[34] = [VW('Seven thousand who had not bowed: villagers praying together at dawn', 'GOLD', [0.4, 1.9, 4.7], [0.4, 1.6, 4.0], [0.4, 0.9, 0], [0.4, 0.9, 0], 36,
            [A('villager', [-1.2, 0, 0], 0.2, pose='kneel', arms='pray', emo='love'), A('villwoman', [-0.3, 0, -0.3], 0, pose='kneel', arms='pray', emo='love'),
             A('elder', [0.7, 0, 0], -0.1, pose='kneel', arms='pray', emo='love'), A('child', [1.5, 0, 0.3], -0.3, pose='kneel', arms='pray', emo='joy'), A('servant', [2.3, 0, -0.2], -0.3, pose='kneel', arms='pray', emo='love')])]
P[35] = [V('"Elijah thought he was alone, and he wasn\'t?"', 'NIGHT', pair(memo='surprised', marms='open'), 'cM')]
P[36] = [V('Ruth: "God knew what Elijah didn\'t."', 'NIGHT', pair(memo='neutral', remo='love', rarms='gesture'), 'otsR'), V('Two-shot under the stars', 'NIGHT', pair(memo='neutral', remo='love'), 'two')]
P[37] = [W('A particular moment in Israel\'s history: wide over the wilderness', 'SUNSET', 'high', props=BJ, cast=[elijah_k(headPitch=0.3, emo='neutral')]),
         W('Food and rest before the journey', 'GOLD', 'close', props=BJ, cast=[elijah_k(headPitch=0.1, emo='neutral', emo2='love', mix=[[20, 0], [120, 1]])]),
         W('His exhaustion was not beneath God\'s attention', 'GOLD', 'wide', props=BJ, glow=0.4, cast=[elijah_k(headPitch=0.0, emo='love')])]
P[38] = [V('"Have you eaten today, Mara?"', 'NIGHT', pair(remo='compassion'), 'cR')]
P[39] = [V('"Not well..."', 'NIGHT', pair(memo='sad', marms='clutch'), 'cM')]
P[40] = [V('"You don\'t have to carry this alone."', 'NIGHT', pair(memo='sad', remo='love', rarms='offer'), 'otsR'), V('Mara nods', 'NIGHT', pair(memo='neutral', remo='love'), 'cM')]
P[41] = [V('Gentle wide: two friends under the stars (care line)', 'NIGHT', pair(memo='neutral', remo='love', rarms='offer'), 'two'),
         V('Pull back over the sleeping village', 'NIGHT', pair(memo='neutral', remo='love'), 'wide')]
SUP = [A('mara', [0.6, 0, -0.85], 0.9, pose='sit', emo='neutral'), A('ruth', [2.0, 0, -0.75], -1.0, pose='sit', emo='joy')]
SP = [{'k': 'bread', 'p': [1.0, 0.36, -1.62]}, {'k': 'cup', 'p': [1.25, 0.36, -1.55]}, {'k': 'cup', 'p': [1.45, 0.36, -1.85]}]
P[42] = [room_wide('NIGHT', desc='Supper together by lamplight', cast=SUP, props=SP),
         S('Mara smiles a little', 'NIGHT', [1.6, 1.15, 1.0], [1.5, 1.12, 0.8], [0.6, 1.0, -0.85], [0.6, 1.0, -0.85], 28, [A('mara', [0.6, 0, -0.85], 0.9, pose='sit', emo='neutral', emo2='joy', mix=[[30, 0], [120, 1]]), SUP[1]], set='room', props=SP, focus=[0.6, 1.0, -0.85], ap=0.006),
         room_high('NIGHT', desc='Sleep, without performing', sit=True, cast=[A('mara', [-1.7, 0, -1.5], 0.6, pose='sit', emo='neutral', headPitch=0.3)])]
P[42][0]['cam'] = ([1.2, 1.4, 3.6], [1.2, 1.3, 3.0], [1.2, 0.9, -1.0], [1.2, 0.9, -1.0], 32)
# ---- chapter 3 (gold day) ----
P[43] = [VW('Chapter 3: morning, Mara walks to meet Ruth, rested', 'GOLD', [-2.2, 1.5, 4.2], [-0.4, 1.5, 4.0], [-2.4, 1.3, 0.4], [0.2, 1.3, 0.4], 32, [A('mara', [[0, [-4.0, 0, 0.4]], [150, [0.5, 0, 0.4]]], PI / 2, pose='walk', emo='neutral')], dusk=False),
         V('One question still', 'GOLD', pair(memo='anxious', remo='neutral'), 'two', dusk=False)]
P[44] = [V('"What if I never get back...?"', 'GOLD', pair(memo='sad', marms='clutch'), 'cM', dusk=False)]
P[45] = [V('"Yesterday\'s feelings can\'t be the condition..."', 'GOLD', pair(remo='compassion', rarms='gesture'), 'otsR', dusk=False)]
P[46] = [V('Ruth turns to Psalm 34', 'GOLD', pair(memo='neutral', remo='neutral'), 'book', book=True, dusk=False)]
P[47] = [V('Psalm 34:18', 'GOLD', pair(remo='love', rarms='heart'), 'cR', book=True, dusk=False, bloom=0.25)]
P[48] = [V('"Fix myself first."', 'GOLD', pair(memo='sad'), 'otsM', book=True, dusk=False)]
P[49] = [V('"You can come to God honestly."', 'GOLD', pair(memo='neutral', remo='compassion', rarms='open'), 'cR', book=True, dusk=False), V('Two-shot in morning light', 'GOLD', pair(memo='neutral', remo='love'), 'two', book=True, dusk=False)]
P[50] = [V('Second Corinthians on the page', 'GOLD', pair(memo='neutral'), 'book', book=True, dusk=False), V('Wide: two friends reading', 'GOLD', pair(memo='neutral', remo='neutral'), 'wide', book=True, dusk=False)]
P[51] = [V('2 Corinthians 5:7', 'GOLD', pair(remo='love'), 'cR', book=True, dusk=False)]
P[52] = [V('Ruth explains', 'GOLD', pair(memo='neutral', remo='neutral', rarms='gesture'), 'otsR', book=True, dusk=False), V('Mara thinks', 'GOLD', pair(memo='neutral'), 'cM', book=True, dusk=False)]
P[53] = [V('"But what am I actually trusting in?"', 'GOLD', pair(memo='anxious', marms='open'), 'cM', book=True, dusk=False)]
P[54] = [V('Re-hook: the question Ruth hoped for', 'GOLD', pair(memo='anxious', remo='love'), 'two', book=True, dusk=False)]
P[55] = [V('"Jesus."', 'GOLD', pair(remo='love', rarms='heart'), 'cR', book=True, dusk=False, bloom=0.2),
         VW('Jesus died and rose: He is alive (Jesus at sunrise, open arms)', 'GOLD', [-0.4, 1.55, 2.6], [0.05, 1.62, 1.8], [1.3, 1.5, 0.1], [1.3, 1.64, 0.1], 30, [JS], focus=[1.3, 1.62, 0.1], ap=0.008, bloom=0.32)]
P[56] = [VW('Romans 8: nothing can separate: Jesus walks the road', 'GOLD', [-0.4, 1.45, 3.4], [-0.8, 1.5, 2.8], [2.8, 1.35, 0.4], [1.1, 1.45, 0.4], 30,
            [A('jesus', [[0, [3.6, 0, 0.4]], [200, [1.2, 0, 0.4]]], -PI / 2, pose='walk', emo='compassion')]),
         VW('Close on Jesus: love', 'GOLD', [1.55, 1.55, 2.7], [1.35, 1.62, 2.0], [1.05, 1.62, 0.4], [1.05, 1.62, 0.4], 26, [A('jesus', [1.05, 0, 0.4], 0.25, emo='love', arms=[[0, 'down'], [60, 'heart']])], focus=[1.05, 1.62, 0.4], ap=0.008, bloom=0.2),
         V('Back to Mara: it doesn\'t change with her feelings', 'GOLD', pair(memo='neutral', remo='love'), 'two', book=True, dusk=False)]
P[57] = [V('"Your feelings matter..."', 'GOLD', pair(remo='compassion', rarms='gesture'), 'otsR', book=True, dusk=False), V('Ruth: "come to Him as you are"', 'GOLD', pair(remo='love', rarms='open'), 'cR', book=True, dusk=False)]
P[58] = [V('Mara takes a long breath', 'GOLD', pair(memo='neutral', emo2='joy', mix=[[40, 0], [200, 1]], headPitch=-0.1), 'cM', book=True, dusk=False),
         V('What would it look like to trust Jesus today?', 'GOLD', pair(memo='joy', remo='love'), 'wide', book=True, dusk=False)]
NB = A('elder', [1.3, 0, 0.3], -0.4, emo='sad', arms='down', lean=0.15)
WOOD = [{'k': 'wood', 'p': [1.7, 0, 0.5], 'r': 0.3}]
P[59] = [VW('Next morning: an old neighbour struggles with firewood', 'DAY', [-0.6, 1.4, 4.0], [-0.2, 1.4, 3.6], [0.6, 1.0, 0.4], [0.8, 1.0, 0.4], 30,
            [A('mara', [[0, [-3.5, 0, 0.6]], [180, [0.3, 0, 0.6]]], PI / 2, pose='walk', pose2='stand', poseT=[[160, 0], [180, 1]], emo='neutral', holds='bowl'), NB], props=WOOD)]
P[60] = [VW('"Can I help you carry that?"', 'DAY', [0.8, 1.5, 3.2], [0.8, 1.5, 2.9], [0.8, 1.4, 0.45], [0.8, 1.4, 0.45], 30,
            [A('mara', [0.3, 0, 0.6], 1.3, emo='joy', arms='offer'), A('elder', [1.3, 0, 0.3], -1.6, emo='surprised', emo2='joy', mix=[[10, 0], [50, 1]])], props=WOOD, focus=[0.3, 1.5, 0.6], ap=0.006)]
P[61] = [VW('They carry the wood together', 'DAY', [0.6, 1.5, 4.4], [1.2, 1.5, 4.0], [0.8, 1.2, 0.5], [1.6, 1.2, 0.5], 32,
            [A('mara', [[0, [0.3, 0, 0.6]], [160, [2.6, 0, 0.6]]], PI / 2, pose='walk', emo='joy', arms='offer'), A('elder', [[0, [1.0, 0, 0.3]], [160, [3.3, 0, 0.3]]], PI / 2, pose='walk', emo='joy', holds='staff')]),
         room_lamp('SUNSET', desc='Evening: Mara opens Lamentations', cast=[A('mara', [0.15, 0, -1.45], 1.35, pose='sit', emo='neutral')]),
         room_wide('SUNSET', desc='Reading by the window light', cast=[A('mara', [0.7, 0, -1.0], 1.4, pose='sit', emo='neutral', arms='heart')], push=True)]
P[62] = [room_window('GOLD', desc='Lamentations 3:22-23: morning light floods the window', cast=[A('mara', [0.7, 0, -1.0], 1.4, pose='sit', emo='love')], bloom=0.3)]
P[63] = [room_close('GOLD', desc='Hope remembers who God is', cast=[A('mara', MK, -PI / 2, pose='kneel', emo='neutral', emo2='joy', mix=[[30, 0], [150, 1]], arms='heart')]),
         VW('Mara steps out into the morning: beginning again', 'GOLD', [-1.0, 1.5, 4.0], [0.0, 1.6, 3.4], [0.0, 1.3, 0.4], [0.6, 1.4, 0.4], 30, [A('mara', [[0, [-1.5, 0, 0.4]], [200, [1.5, 0, 0.4]]], PI / 2, pose='walk', emo='joy')])]
# ---- take-aways (cards added in finishing) ----
P[64] = [VW('Take-aways: wide over the village in morning light', 'GOLD', [0, 4.8, 5.6], [0, 3.6, 4.6], [0, 1.0, -3], [0, 1.0, -3], 38, [], dusk=False, life=True)]
P[65] = [room_wide('GOLD', desc='1 Pray honestly: Mara kneels to pray', cast=[mara_kneel(emo='neutral')]), room_close('GOLD', desc='Her honest prayer', cast=[mara_kneel(emo='neutral', emo2='love', mix=[[40, 0], [150, 1]])])]
P[66] = [room_lamp('GOLD', desc='2 One promise: the note beside the lamp', props=[{'k': 'note', 'p': [1.1, 0.365, -1.55]}], cast=[A('mara', [-1.7, 0, -1.5], 0.6, pose='sit', emo='neutral')]),
         room_high('GOLD', desc='She reads the verses around it', sit=True, cast=[A('mara', [-1.7, 0, -1.5], 0.6, pose='sit', emo='neutral', arms='heart')])]
P[67] = [VW('3 One faithful step: Mara and Ruth walk and talk', 'GOLD', [-0.4, 1.5, 4.0], [0.8, 1.5, 3.6], [-0.4, 1.3, 0.4], [1.0, 1.3, 0.4], 32,
            [A('mara', [[0, [-1.6, 0, 0.3]], [220, [1.4, 0, 0.3]]], PI / 2, pose='walk', emo='joy'), A('ruth', [[0, [-1.0, 0, 0.8]], [220, [2.0, 0, 0.8]]], PI / 2, pose='walk', emo='joy')]),
         room_wide('GOLD', desc='Eating something good', cast=SUP, props=SP)]
P[67][1]['cam'] = ([1.2, 1.4, 3.6], [1.2, 1.3, 3.0], [1.2, 0.9, -1.0], [1.2, 0.9, -1.0], 32)
P[68] = [VW('Respond to Him in trust: Mara smiles in the street', 'GOLD', [-0.7, 1.55, 2.6], [-0.6, 1.55, 2.2], [0, 1.5, 0.4], [0, 1.52, 0.4], 28, [A('mara', [0, 0, 0.4], 0.5, emo='joy', arms='heart')], focus=[0, 1.5, 0.4], ap=0.006, bloom=0.2)]
# ---- prayer + close ----
P[69] = [room_wide('NIGHT', desc='A week later: the same room, the same shutter', cast=[mara_kneel(emo='neutral')]), room_window('NIGHT', desc='The wind still rattles the shutter'),
         room_lamp('NIGHT', desc='This time she opens her Bible', cast=[A('mara', [0.15, 0, -1.45], 1.35, pose='kneel', emo='neutral', arms='reach')])]
P[70] = [room_close('NIGHT', desc='"Jesus, I don\'t understand everything. But I want to trust You."', cast=[mara_kneel(emo='love', arms='pray')], bloom=0.25)]
P[71] = [room_high('NIGHT', desc='Pray along (model prayer, not Scripture)', cast=[mara_kneel(emo='love', arms='pray')])]
P[72] = [room_close('NIGHT', desc='Prayer: close, slow', cast=[mara_kneel(emo='love', arms='pray', headPitch=0.15)], bloom=0.2),
         room_lamp('NIGHT', desc='Lamp light steady', cast=[mara_kneel(emo='love', arms='pray')]),
         room_wide('NIGHT', desc='Amen: slow pull back', cast=[mara_kneel(emo='love', arms='heart')], push=False)]
P[73] = [VW('Reflection question: sunset, Mara and Ruth walk away down the road', 'SUNSET', [0.0, 1.6, 4.0], [0.0, 3.6, 7.5], [0.5, 1.2, 0.4], [1.5, 1.0, 0.4], 34,
            [A('mara', [[0, [-0.5, 0, 0.3]], [300, [3.0, 0, 0.3]]], PI / 2, pose='walk', emo='joy'), A('ruth', [[0, [0.1, 0, 0.8]], [300, [3.6, 0, 0.8]]], PI / 2, pose='walk', emo='joy')], dusk=True),
         VW('Subscribe: crane up over the village at sunset', 'SUNSET', [0, 3.6, 7.5], [0, 7.5, 12], [1.5, 1.0, 0.4], [0, 2.5, -20], 36, [], dusk=True, life=True)]

# ---------------- emit ----------------
N = len(segs); bounds = [0.0] + [segs[i + 1]['start'] - 0.12 for i in range(N - 1)] + [segs[-1]['end'] + 2.0]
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
        fields = [f"id: 's{k:03d}'", f"frames: {fr}", f"light: '{sh['light']}'"]
        if sh.get('set'): fields.append(f"set: '{sh['set']}'")
        for key in ('dusk', 'life', 'fx', 'glow', 'props', 'bloom', 'ap', 'blur'):
            if sh.get(key) is not None: fields.append(f"{key}: {ts(sh[key])}")
        fields.append(f"desc: {ts(sh['desc'])}")
        fields.append(f"cam: {{pos: {kfv(c0, c1, fr)}, look: {kfv(l0, l1, fr)}, fov: {fov}}}")
        cast = []
        for a in sh['cast']:
            a = dict(a)
            for key in ('p',):  # scale walk keyframes to the shot length
                if isinstance(a[key], list) and isinstance(a[key][0], list) and len(a[key]) == 2 and isinstance(a[key][0][1], list):
                    a[key] = [[0, a[key][0][1]], [min(fr, a[key][1][0]) if a[key][1][0] < fr else fr, a[key][1][1]]]
            cast.append(a)
        fields.append(f"cast: {ts(cast)}")
        fields.append(f"focus: {ts(sh.get('focus'))}")
        out.append('  {' + ', '.join(fields) + '},')
total = sum(int(l.split('frames: ')[1].split(',')[0]) for l in out)
src = f"""import {{Episode, Shot}} from '../Engine';
import mouth from './lf01_mouth.json';

// lf01 "Why Don't I Feel God?" (long-form pilot, 16:9 EpisodeWide), {total / FPS:.1f} s, {len(out)} shots.
// GENERATED by ka_docs/longform/lf01_shots.py from work/lf01/segs.json: edit the generator, not this file.
// Mara and Ruth are fictional (timeless village setting); Elijah from 1 Kings 19. God is never shown as a figure (light only).
const shots: Shot[] = [
{chr(10).join(out)}
];

export const LF01: Episode = {{id: 'lf01', shots, mouth: mouth as any}};
"""
open(OUT, 'w').write(src); print('shots', len(out), 'frames', total, 'sec', round(total / FPS, 1))

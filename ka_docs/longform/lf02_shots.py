#!/usr/bin/env python3
"""Generates remotion/src/ka5/episodes/lf02.ts ("Why Was I Born?", EpisodeWide 1920x1080) from work/lf02/segs.json.
Reuses the shot helpers (A, S, V, VW, W, room_*, pair) and the emitter of lf01_shots.py; only the shot plan P is new.
Usage: python3 ka_docs/longform/lf02_shots.py work/lf02/segs.json remotion/src/ka5/episodes/lf02.ts"""
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lf01_shots.py')).read()
head, rest = src.split('\nP = {}\n'); emit = rest[rest.index('# ---------------- emit'):]
exec(head)
_V = V
def V(desc, light, cast, kind, *a, **k):   # QA 16 Dec 2026: the close shot of Mara cropped the top of her head
    sh = _V(desc, light, cast, kind, *a, **k)
    if kind == 'cM': c0, c1, l0, l1, fov = sh['cam']; sh['cam'] = (c0, c1, [-0.6, 1.07, -1.6], [-0.6, 1.07, -1.6], 31)
    return sh

RR, RM = [-1.6, 0, -1.35], [-0.55, 0, -1.25]     # Ruth on her mat, Mara beside her (Ruth's lamp-lit room)
def duo(re='sad', me='compassion', ra='down', ma='down', **k): return [A('ruth', RR, 0.45, pose='sit', emo=re, arms=ra, **k), A('mara', RM, -0.45, pose='sit', emo=me, arms=ma)]
def R(desc, cast, kind, light='NIGHT', **k):
    cams = {'two': ([-1.05, 1.35, 2.7], [-1.05, 1.28, 2.2], [-1.08, 0.95, -1.3], [-1.08, 0.95, -1.3], 30),
            'ruth': ([-0.95, 1.15, 0.8], [-1.0, 1.12, 0.55], [-1.6, 1.0, -1.35], [-1.6, 1.0, -1.35], 28),
            'mara': ([-1.25, 1.15, 0.9], [-1.2, 1.12, 0.65], [-0.55, 1.0, -1.25], [-0.55, 1.0, -1.25], 28),
            'wide': ([0.5, 1.8, 4.6], [0.3, 1.6, 3.9], [-0.5, 0.9, -1.2], [-0.6, 0.9, -1.2], 36)}
    c0, c1, l0, l1, fov = cams[kind]
    foc = {'ruth': [-1.6, 1.0, -1.35], 'mara': [-0.55, 1.0, -1.25]}.get(kind)
    return S(desc, light, c0, c1, l0, l1, fov, cast, set='room', **({'focus': foc, 'ap': 0.005} if foc else {}), **k)
JAR = [{'k': 'pot', 'p': [-0.1, 0, -0.75]}]
BREAD = [{'k': 'pot', 'p': [0.15, 0, -0.75]}, {'k': 'bread', 'p': [-0.2, 0, -0.6]}]
alone = lambda **k: [A('ruth', RR, 0.45, pose='sit', **{'emo': 'sad', **k})]
BUNDLE = [{'k': 'bundle', 'p': [-2.35, 0, -2.45]}]
DOOR = ([-1.65, 0.95, -0.92], [-1.7, 0.85, -0.95], [-2.3, 0.5, -2.6], [-2.32, 0.4, -2.5], 36)   # close enough to keep the hens out of frame
# two friends walking / standing in the village street
def street(desc, light='GOLD', re='sad', me='compassion', x0=-1.8, x1=1.2, **k):
    return VW(desc, light, [x0 + 2.9, 1.5, 3.7], [x1 + 2.2, 1.5, 3.4], [x0 + 0.5, 1.25, 0.5], [x1 + 0.35, 1.25, 0.5], 32,
              [A('ruth', [[0, [x0, 0, 0.8]], [200, [x1, 0, 0.8]]], PI / 2, pose='walk', emo=re), A('mara', [[0, [x0 + 0.75, 0, 0.1]], [200, [x1 + 0.75, 0, 0.1]]], PI / 2, pose='walk', emo=me)], **k)
def standp(desc, kind, light='GOLD', re='sad', me='compassion', ra='down', ma='down', **k):
    cams = {'two': ([0.55, 1.5, 3.9], [0.55, 1.45, 3.4], [0.55, 1.3, 0.4], [0.55, 1.3, 0.4], 30), 'ruth': ([1.5, 1.55, 2.3], [1.42, 1.55, 2.0], [0, 1.48, 0.4], [0, 1.48, 0.4], 27), 'mara': ([-0.4, 1.55, 2.3], [-0.32, 1.55, 2.0], [1.1, 1.48, 0.4], [1.1, 1.48, 0.4], 27)}
    c0, c1, l0, l1, fov = cams[kind]
    foc = {'ruth': [0, 1.5, 0.4], 'mara': [1.1, 1.5, 0.4]}.get(kind)
    return VW(desc, light, c0, c1, l0, l1, fov, [A('ruth', [0, 0, 0.4], 1.1, emo=re, arms=ra), A('mara', [1.1, 0, 0.4], -1.1, emo=me, arms=ma)], **({'focus': foc, 'ap': 0.005} if foc else {}), **k)
POTS = [{'k': 'pot', 'p': [2.75, 0, -0.7], 's': 1.5}, {'k': 'pot', 'p': [3.15, 0, -0.35], 's': 1.0}, {'k': 'cup', 'p': [2.5, 0, -0.2], 's': 1.8}, {'k': 'pot', 'p': [4.6, 0, -0.5], 's': 1.8}, {'k': 'pot', 'p': [4.2, 0, -0.1], 's': 0.8}]
POTTER = lambda **k: A('andrew', [3.7, 0, -0.9], 0.1, pose='sit', **{'emo': 'neutral', 'arms': 'reach', **k})
CLAY = [*POTS, {'k': 'pot', 'p': [3.72, 0.47, -0.42], 's': 0.62}, {'k': 'wheel', 'p': [3.72, 0, -0.42]}]
JCL = lambda **k: A('jesus', [1.05, 0, 0.4], 0.25, **{'emo': 'love', 'arms': [[0, 'down'], [60, 'open']], **k})

P = {}
def lampup(desc, emo, **k): return S(desc, 'NIGHT', [0.1, 1.25, 1.5], [0.25, 1.2, 1.1], [0.75, 0.75, -1.5], [0.75, 0.75, -1.5], 34, [A('ruth', [0.35, 0, -1.45], 1.2, pose='kneel', emo=emo, arms='offer')], set='room', **k)
# ---- cold open ----
P[0] = [VW('Hook: a lit doorway at night, a small wrapped bundle on the step', 'SUNSET', *DOOR, [], dusk=True, props=BUNDLE)]
P[1] = [VW('Just a blanket, and a baby: closer on the bundle', 'SUNSET', [-1.75, 0.75, -0.95], [-1.95, 0.6, -1.25], [-2.3, 0.25, -2.45], [-2.3, 0.2, -2.45], 34, [], dusk=True, props=BUNDLE),
        VW('She grew up: Ruth in the market, the friend everyone leans on', 'DAY', [0.9, 1.5, 4.2], [0.9, 1.5, 3.7], [0.7, 1.25, 0.2], [0.7, 1.25, 0.2], 32, [A('ruth', [0.7, 0, 0.4], 0.1, emo='joy', arms='offer'), A('villwoman', [-0.4, 0, 0.2], 1.0, emo='joy'), A('child', [1.7, 0, 0.5], -0.9, emo='joy')]),
        R('The night they guessed was her birthday: Ruth alone by the lamp', alone(), 'wide')]
P[2] = [R('"Why was I born, if nobody wanted me?"', alone(emo2='anxious', mix=[[10, 0], [60, 1]]), 'ruth')]
# ---- promise ----
P[3] = [room_lamp(desc='Slow push on the lamp light', cast=alone()), room_high(desc='Ruth alone in the quiet room', sit=True, cast=[A('ruth', [-1.5, 0, -1.4], 0.4, pose='sit', emo='sad')])]
P[4] = [R('Stay with Ruth', alone(emo='neutral'), 'two'), VW('One short line about Jesus: Jesus at sunset, open arms', 'SUNSET', [-0.4, 1.55, 2.6], [0.05, 1.62, 1.8], [1.3, 1.5, 0.1], [1.3, 1.64, 0.1], 30, [JS], dusk=True, focus=[1.3, 1.62, 0.1], ap=0.008, bloom=0.3)]
# ---- chapter 1 (Ruth's room, night) ----
P[5] = [VW('Chapter 1: at dusk Mara walks to Ruth\'s house', 'SUNSET', [-2.2, 1.5, 4.2], [-1.0, 1.5, 4.0], [-2.6, 1.3, 0.4], [-0.6, 1.3, 0.4], 32, [A('mara', [[0, [-4.0, 0, 0.4]], [150, [-0.4, 0, 0.4]]], PI / 2, pose='walk', emo='joy', holds='bowl')], dusk=True),
        R('Warm bread and a small clay jar', duo(re='neutral', me='joy', ma='offer'), 'two', props=BREAD)]
P[6] = [R('"Happy birthday. Or close to it."', duo(me='joy', ma='offer'), 'mara', props=BREAD)]
P[7] = [R('"Close to it. That\'s all I\'ll ever have."', duo(), 'ruth', props=BREAD)]
P[8] = [room_wide(desc='Mara sets the jar down and looks at her friend', cast=duo(me='surprised'), props=BREAD)]
P[9] = [R('"What happened?"', duo(), 'mara', props=BREAD)]
P[10] = [R('Ruth tells her', duo(ra='gesture'), 'ruth', props=BREAD), VW('At the well: a mother proud of her son', 'DAY', [0.6, 1.5, 4.2], [0.6, 1.5, 3.8], [0.5, 1.2, 0.3], [0.5, 1.2, 0.3], 32, [A('villwoman', [0.1, 0, 0.3], 0.6, emo='joy', arms='open'), A('child', [0.8, 0, 0.6], -0.4, emo='joy'), A('ruth', [1.8, 0, -0.5], -0.9, emo='sad', holds='bowl')]), R('"Somebody put me down and walked away."', duo(ra='clutch'), 'ruth', props=BREAD)]
P[11] = [R('Mara sits beside her', duo(), 'two', props=BREAD)]
P[12] = [R('"You should have been held."', duo(ma='heart'), 'mara', props=BREAD)]
P[13] = [room_lamp(desc='They listen to the lamp', cast=duo()), R('Mara opens the Psalms', duo(re='neutral', me='neutral', ma='gesture'), 'two', props=[{'k': 'book', 'p': [-1.0, 0, -0.75], 'r': 0.2}])]
BK = [{'k': 'book', 'p': [-1.0, 0, -0.75], 'r': 0.2}]
P[14] = [R('Psalm 139:13', duo(re='neutral', me='love'), 'mara', props=BK, bloom=0.22)]
P[15] = [R('"David was a king."', duo(re='neutral'), 'ruth', props=BK)]
P[16] = [R('"He\'s amazed at how God made him."', duo(re='neutral', me='joy', ma='gesture'), 'mara', props=BK), R('Psalm 139:14', duo(re='neutral', me='love', ma='heart'), 'two', props=BK, bloom=0.22)]
P[17] = [VW('Awe: the night sky over the village', 'NIGHT', [0, 2.3, 4.2], [0, 2.7, 3.4], [0, 4.0, -8], [0, 7.0, -12], 40, [], dusk=True)]
P[18] = [R('"So when nobody else was looking..."', duo(re='surprised'), 'ruth', props=BK)]
P[19] = [R('Psalm 139:16', duo(re='neutral', me='love'), 'mara', props=BK, bloom=0.22), VW('He saw you: soft light rests on the bundle by the door', 'GOLD', [-1.9, 0.72, -1.15], [-2.0, 0.62, -1.4], [-2.3, 0.25, -2.45], [-2.3, 0.2, -2.45], 36, [], props=BUNDLE, bloom=0.3)]
P[20] = [lampup('Ruth turns the lamp up a little', 'neutral', lamp=[[0, 0.7], [70, 1.3]])]
# ---- chapter 2 (the potter) ----
P[21] = [street('Chapter 2: morning, Mara takes Ruth to the market', 'DAY'), VW('The potter among his jars, no two the same', 'DAY', [3.0, 1.5, 3.4], [3.4, 1.35, 2.8], [3.6, 0.8, -0.8], [3.6, 0.8, -0.8], 34, [POTTER()], props=CLAY)]
P[22] = [VW('"How do you decide what to make?"', 'DAY', [3.9, 1.55, 2.9], [3.8, 1.5, 2.6], [2.5, 1.4, 0.3], [2.5, 1.4, 0.3], 30, [A('ruth', [2.4, 0, 0.3], 0.8, emo='neutral'), A('mara', [1.6, 0, 0.0], 0.8, emo='neutral')], focus=[2.4, 1.4, 0.3], ap=0.004)]
P[23] = [VW('The potter smiles and lifts the clay', 'DAY', [3.3, 1.2, 1.7], [3.35, 1.18, 1.4], [3.7, 0.92, -0.9], [3.7, 0.92, -0.9], 32, [POTTER(emo='joy')], props=CLAY, focus=[3.7, 1.0, -0.9], ap=0.004)]
P[24] = [street('On the way home Mara tells her about Ephesians', re='neutral', me='joy'), room_lamp('GOLD', desc='The letter to Ephesus on the table', props=[{'k': 'note', 'p': [1.32, 0.365, -1.55], 's': 1.5}], cast=[]), standp('A gift from God: Mara explains', 'two', re='neutral', me='love', ma='open')]
P[25] = [standp('Ephesians 2:10', 'mara', re='neutral', me='love', ma='gesture', bloom=0.2), VW('His workmanship: the finished jars in the light', 'GOLD', [2.6, 1.0, 1.6], [3.6, 0.9, 1.4], [3.0, 0.4, -0.6], [3.9, 0.4, -0.6], 36, [], props=POTS)]
P[26] = [VW('Something made: the potter\'s hands at work', 'DAY', [4.5, 1.35, 1.9], [4.4, 1.3, 1.6], [3.7, 0.85, -0.7], [3.7, 0.85, -0.7], 34, [POTTER(headPitch=0.25)], props=CLAY)]
P[27] = [standp('"So I was born to be useful?"', 'ruth', re='anxious', ra='open')]
P[28] = [standp('"First, you\'re His."', 'mara', me='love', ma='heart'), standp('Ruth listens', 'ruth', re='neutral')]
P[29] = [VW('People made new in Jesus: Jesus among villagers', 'GOLD', [0.2, 1.6, 4.5], [0.3, 1.5, 4.0], [0.4, 1.2, 0.2], [0.4, 1.2, 0.2], 34, [A('jesus', [0.4, 0, 0.0], 0.1, emo='love', arms='open'), A('beggar', [-0.8, 0, 0.4], 0.9, emo='joy'), A('villwoman', [1.6, 0, 0.4], -0.9, emo='joy'), A('child', [1.0, 0, 0.9], -0.7, emo='joy')]), VW('The gift is held out to anyone: Jesus, hand held out', 'GOLD', [1.7, 1.55, 3.0], [1.5, 1.6, 2.3], [1.1, 1.5, 0.4], [1.1, 1.5, 0.4], 30, [JCL(arms='offer')], focus=[1.05, 1.6, 0.4], ap=0.006, bloom=0.22)]
P[30] = [standp('"...so helpful that nobody would leave."', 'ruth', re='sad', ra='clutch')]
P[31] = [standp('She stopped when she heard herself say it', 'two', re='surprised', me='compassion')]
# ---- chapter 3 ----
P[32] = [R('Chapter 3: Ruth awake in the night', alone(emo='anxious'), 'wide'), VW('Jeremiah, a young man, stops under soft light (God only as light)', 'GOLD', [1.8, 1.4, 4.8], [1.5, 1.3, 4.0], [0.6, 1.2, 0.6], [0.6, 1.3, 0.6], 32, [A('john', [0.6, 0, 0.8], 0.4, emo='surprised', headPitch=-0.2)], set='wild', glow=[[0, 0], [90, 0.8]])]
P[33] = [VW('Jeremiah 1:5: close on young Jeremiah looking up into the light', 'GOLD', [1.3, 1.5, 3.0], [1.15, 1.45, 2.5], [0.6, 1.45, 0.8], [0.6, 1.5, 0.8], 30, [A('john', [0.6, 0, 0.8], 0.4, emo='surprised', emo2='neutral', mix=[[30, 0], [150, 1]], headPitch=-0.25, arms=[[0, 'down'], [90, 'heart']])], set='wild', glow=0.8, focus=[0.6, 1.5, 0.8], ap=0.005, bloom=0.28)]
P[34] = [VW('His own calling: Jeremiah sets out to speak God\'s message', 'GOLD', [-1.4, 1.5, 5.4], [0.6, 1.5, 5.0], [-1.6, 1.2, 1.0], [0.8, 1.2, 1.0], 32, [A('john', [[0, [-2.4, 0, 1.0]], [200, [1.2, 0, 1.0]]], PI / 2, pose='walk', emo='confident')], set='wild'), room_window(desc='Ruth looks toward the window, thinking', cast=alone(emo='neutral')), R('He isn\'t surprised by a birth', alone(emo='neutral'), 'ruth')]
DR = [A('mara', [-2.71, 0, -3.1], 0.5, emo='surprised', emo2='compassion', mix=[[20, 0], [70, 1]]), A('ruth', [-1.7, 0, -2.8], -0.75, emo='anxious', headYaw=-0.35)]
P[35] = [VW('Before sunrise: Ruth at Mara\'s door', 'SUNSET', [-2.0, 1.5, 0.9], [-2.1, 1.5, 0.6], [-2.25, 1.3, -3.0], [-2.25, 1.32, -3.0], 30, DR, dusk=True)]
P[36] = [V('"You still haven\'t told me what for."', 'GOLD', pair(remo='anxious', rarms='open', memo='neutral'), 'cR', dusk=False)]
P[37] = [V('Mara opens Colossians', 'GOLD', pair(memo='neutral', remo='neutral'), 'book', book=True, dusk=False), VW('God the Son: Jesus walks toward us in morning light', 'GOLD', [-0.4, 1.45, 3.4], [-0.8, 1.5, 2.8], [2.8, 1.35, 0.4], [1.1, 1.45, 0.4], 30, [A('jesus', [[0, [3.6, 0, 0.4]], [200, [1.2, 0, 0.4]]], -PI / 2, pose='walk', emo='compassion')])]
P[38] = [V('Colossians 1:16', 'GOLD', pair(memo='love', marms='heart', remo='neutral'), 'cM', book=True, dusk=False, bloom=0.25)]
P[39] = [V('"For Him."', 'GOLD', pair(memo='love', remo='surprised'), 'cR', book=True, dusk=False)]
P[40] = [V('"All things. That means you."', 'GOLD', pair(memo='love', marms='gesture', remo='surprised'), 'otsM', book=True, dusk=False), V('Ruth takes it in', 'GOLD', pair(memo='love', remo='sad', rarms='heart'), 'cR', book=True, dusk=False)]
P[41] = [VW('Became a baby Himself: laid in a manger, the donkey standing by', 'SUNSET', [4.5, 1.3, 2.5], [4.7, 1.2, 2.0], [4.95, 0.82, -0.6], [4.95, 0.82, -0.6], 34, [A('villwoman', [4.25, 0, -0.75], 0.95, pose='kneel', emo='love', headPitch=0.2)], dusk=True, props=[{'k': 'manger', 'p': [5.15, 0, -0.55]}, {'k': 'bundle', 'p': [5.12, 0.42, -0.5]}], bloom=0.22),
         VW('His own people turned Him away: Jesus stands alone as people leave', 'SUNSET', [0.2, 1.6, 4.5], [0.3, 1.5, 4.0], [0.4, 1.3, 0.2], [0.4, 1.3, 0.2], 34, [A('jesus', [0.4, 0, 0.4], 0.0, emo='sad'), A('villager', [[0, [-0.6, 0, -0.2]], [200, [-3.0, 0, -0.6]]], -PI / 2, pose='walk', emo='stern'), A('elder', [[0, [1.5, 0, -0.2]], [200, [3.8, 0, -0.6]]], PI / 2, pose='walk', emo='stern')], dusk=True)]
P[42] = [VW('He went to the cross for us (no cross shown): Jesus against the sunset, arms opening', 'SUNSET', [1.7, 1.2, 5.4], [1.6, 1.0, 4.2], [1.5, 1.5, 1.2], [1.5, 1.6, 1.2], 32, [A('jesus', [1.5, 0, 1.2], 0.05, emo='love', arms=[[0, 'down'], [90, 'open']])], set='wild', focus=[1.5, 1.6, 1.2], ap=0.004, bloom=0.3),
         VW('On the third day: the empty tomb in the morning, the stone rolled away', 'GOLD', [59.4, 1.7, 8.0], [59.6, 1.65, 6.4], [60.9, 1.7, -3.6], [60.9, 1.7, -3.6], 34, [], set='wild', props=[{'k': 'stone', 'p': [62.8, 0, -3.1], 'r': -0.15}], bloom=0.22),
         VW('Someone Jesus gave His life for: close on Jesus, risen, love', 'GOLD', [1.55, 1.55, 2.7], [1.35, 1.62, 2.0], [1.05, 1.62, 0.4], [1.05, 1.62, 0.4], 28, [JCL(arms='heart')], focus=[1.05, 1.62, 0.4], ap=0.008, bloom=0.22)]
P[43] = [V('"Nobody danced the day I was born."', 'GOLD', pair(memo='compassion', remo='sad'), 'cR', book=True, dusk=False)]
P[44] = [V('"I can tell you about another one."', 'GOLD', pair(memo='love', remo='neutral', marms='gesture'), 'cM', book=True, dusk=False), V('Joy over one person turning back to God', 'GOLD', pair(memo='joy', remo='surprised'), 'two', book=True, dusk=False, bloom=0.22)]
P[45] = [V('Ruth laughs, and cries', 'GOLD', [A('mara', MS, 0.35, pose='sit', emo='joy'), A('ruth', RS, -0.35, pose='sit', emo='joy', tears=0.8)], 'cR', book=True, dusk=False), V('Two friends on the steps', 'GOLD', pair(memo='joy', remo='joy'), 'wide', book=True, dusk=False)]
# ---- three things ----
P[46] = [VW('Take-aways: wide over the village in morning light', 'GOLD', [0, 4.8, 5.6], [0, 3.6, 4.6], [0, 1.0, -3], [0, 1.0, -3], 38, [], dusk=False, life=True), street('Tell someone you trust: two friends walk together', re='joy', me='joy')]
P[47] = [R('1 Read Psalm 139 out loud', alone(emo='love', arms='gesture'), 'two', 'GOLD', props=BK)]
P[48] = [room_lamp('GOLD', desc='2 One sentence, where you will see it: the note beside the lamp', props=[{'k': 'note', 'p': [1.32, 0.365, -1.55], 's': 1.5}], cast=alone(emo='neutral'))]
P[49] = [VW('3 Be Mara for somebody: Ruth brings bread to a lonely woman', 'DAY', [0.6, 1.4, 4.2], [0.6, 1.35, 3.7], [0.6, 1.0, 0.3], [0.6, 1.0, 0.3], 32, [A('ruth', [0.1, 0, 0.4], 1.1, pose='kneel', emo='love', arms='offer'), A('villwoman', [1.2, 0, 0.3], -1.0, pose='sit', emo='sad', emo2='joy', mix=[[50, 0], [140, 1]])], props=[{'k': 'bread', 'p': [0.65, 0, 0.6]}])]
# ---- prayer + close ----
P[50] = [lampup('A year later: Ruth lights the lamp herself, the little jar beside it', 'joy', lamp=[[0, 0.3], [60, 1.1]], props=[{'k': 'pot', 'p': [1.4, 0.36, -1.95], 's': 0.6}, {'k': 'flowers', 'p': [1.4, 0.36, -1.95], 's': 0.6}]), R('The question doesn\'t hurt the way it used to', alone(emo='joy'), 'two')]
PR = lambda **k: [A('ruth', MK, -PI / 2, pose='kneel', **{'emo': 'love', 'arms': 'pray', **k})]
P[51] = [room_close(desc='"Jesus, thank You that You saw me first."', cast=PR(), bloom=0.25)]
P[52] = [room_high(desc='Pray this with us', cast=PR())]
P[53] = [room_close(desc='Prayer: close, slow', cast=PR(headPitch=0.15), bloom=0.2), room_lamp(desc='Lamp light steady', cast=PR()), room_wide(desc='Amen: slow pull back', cast=PR(arms='heart'), push=False)]
P[54] = [VW('Question: sunset, two friends walk down the road', 'SUNSET', [2.0, 1.6, 4.4], [2.5, 3.4, 7.2], [1.0, 1.2, 0.4], [2.2, 1.0, 0.4], 34, [A('mara', [[0, [-0.5, 0, 0.3]], [300, [3.0, 0, 0.3]]], PI / 2, pose='walk', emo='joy'), A('ruth', [[0, [0.1, 0, 0.8]], [300, [3.6, 0, 0.8]]], PI / 2, pose='walk', emo='joy')], dusk=True),
         VW('Subscribe: crane up over the village at sunset', 'SUNSET', [2.5, 3.4, 7.2], [2.5, 7.5, 12], [2.2, 1.0, 0.4], [0.5, 2.5, -20], 36, [], dusk=True, life=True)]

emit = (emit.replace('lf01_mouth', 'lf02_mouth').replace('LF01', 'LF02').replace("id: 'lf01'", "id: 'lf02'").replace('lf01 "Why Don\'t I Feel God?" (long-form pilot', 'lf02 "Why Was I Born?" (long-form')
        .replace('lf01_shots', 'lf02_shots').replace('work/lf01', 'work/lf02').replace('Elijah from 1 Kings 19.', 'Jeremiah from Jeremiah 1.').replace("'bloom', 'ap'", "'lamp', 'bloom', 'ap'"))
exec(emit)

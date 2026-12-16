#!/usr/bin/env python3
"""Generates remotion/src/ka5/episodes/lf03.ts ("When You Pray, What Does God See?", EpisodeWide 1920x1080) from work/lf03/segs.json.
Reuses the helpers and the emitter of lf01_shots.py; only the shot plan P is new.
Usage: python3 ka_docs/longform/lf03_shots.py work/lf03/segs.json remotion/src/ka5/episodes/lf03.ts"""
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lf01_shots.py')).read()
head, rest = src.split('\nP = {}\n'); emit = rest[rest.index('# ---------------- emit'):]
exec(head)
def C(p, rot=0, **k): return {**A('mara_cloak', p, rot, **k), 'talk': True}   # Mara wearing Ruth's cloak (from the end of line 27)
RR, RM = [-1.6, 0, -1.35], [-0.55, 0, -1.25]
CL = [{'k': 'cloth', 'p': [-0.62, 0, -0.62], 'r': 0.2}, {'k': 'jar', 'p': [0.1, 0, -0.9]}]
def duo(re='compassion', me='sad', ra='down', ma='down', cloak=False, mk={}, rk={}):
    m = dict(pose='sit', emo=me, arms=ma, **mk)
    return [A('ruth', RR, 0.45, pose='sit', emo=re, arms=ra, **rk), C(RM, -0.45, **m) if cloak else A('mara', RM, -0.45, **m)]
def R(desc, cast, kind, light='GOLD', **k):
    cams = {'two': ([-1.05, 1.35, 2.7], [-1.05, 1.28, 2.2], [-1.08, 0.95, -1.3], [-1.08, 0.95, -1.3], 30),
            'ruth': ([-0.95, 1.15, 0.8], [-1.0, 1.12, 0.55], [-1.6, 1.0, -1.35], [-1.6, 1.0, -1.35], 28),
            'mara': ([-1.25, 1.15, 0.9], [-1.2, 1.12, 0.65], [-0.55, 1.0, -1.25], [-0.55, 1.0, -1.25], 28),
            'wide': ([0.5, 1.8, 4.6], [0.3, 1.6, 3.9], [-0.5, 0.9, -1.2], [-0.6, 0.9, -1.2], 36)}
    c0, c1, l0, l1, fov = cams[kind]; foc = {'ruth': [-1.6, 1.0, -1.35], 'mara': [-0.55, 1.0, -1.25]}.get(kind)
    return S(desc, light, c0, c1, l0, l1, fov, cast, set='room', **({'focus': foc, 'ap': 0.005} if foc else {}), **k)
def standp(desc, kind, light='SUNSET', re='compassion', me='sad', ra='down', ma='down', cloak=True, **k):
    cams = {'two': ([0.55, 1.5, 3.9], [0.55, 1.45, 3.4], [0.55, 1.3, 0.4], [0.55, 1.3, 0.4], 30), 'ruth': ([1.5, 1.55, 2.3], [1.42, 1.55, 2.0], [0, 1.48, 0.4], [0, 1.48, 0.4], 27), 'mara': ([-0.4, 1.55, 2.3], [-0.32, 1.55, 2.0], [1.1, 1.48, 0.4], [1.1, 1.48, 0.4], 27)}
    c0, c1, l0, l1, fov = cams[kind]; foc = {'ruth': [0, 1.5, 0.4], 'mara': [1.1, 1.5, 0.4]}.get(kind)
    m = C([1.1, 0, 0.4], -1.1, emo=me, arms=ma) if cloak else A('mara', [1.1, 0, 0.4], -1.1, emo=me, arms=ma)
    return VW(desc, light, c0, c1, l0, l1, fov, [A('ruth', [0, 0, 0.4], 1.1, emo=re, arms=ra), m], **{'dusk': True, **({'focus': foc, 'ap': 0.005} if foc else {}), **k})
# market: the stall of the village set is at x = 3.6, z = -2.2
ST = [3.0, 0, -0.6]; WD = [4.5, 0, -0.5]
def market(desc, cast, c0=(3.7, 1.55, 4.6), c1=(3.7, 1.5, 4.0), l=(3.75, 1.2, -0.6), fov=32, light='DAY', **k): return VW(desc, light, list(c0), list(c1), list(l), list(l), fov, cast, **k)
# temple court (the columns of the `villa` set around x = -20). Pharisee = the elder rig, tax collector = the philip rig: figures in Jesus' story
PH = lambda p=[-20.4, 0, -0.1], rot=0.15, **k: A('elder', p, rot, **{'emo': 'confident', 'arms': 'open', 'headPitch': -0.2, **k})
TX = lambda p=[-16.6, 0, 1.2], rot=-0.5, **k: A('philip', p, rot, **{'emo': 'sad', 'headPitch': 0.4, 'arms': 'heart', **k})
def T(desc, light, c0, c1, l0, l1, fov, cast, **k): return S(desc, light, c0, c1, l0, l1, fov, cast, set='villa', life=False, **k)
JCL = lambda **k: A('jesus', [1.05, 0, 0.4], 0.25, **{'emo': 'love', 'arms': [[0, 'down'], [60, 'open']], **k})
CROSS = [{'k': 'cross', 'p': [20, 0, -8], 's': 1.15, 'r': 0.2}]
COINS = [{'k': 'coins', 'p': [-0.75, 0, -0.55]}]
NOTE = [{'k': 'note', 'p': [1.32, 0.365, -1.55], 's': 1.5}]

P = {}
# ---- cold open + promise ----
P[0] = [room_close(desc='Hook: Mara kneels by the lamp, lips closed, unable to pray', cast=[mara_kneel(emo='anxious', headPitch=0.15)])]
P[1] = [room_wide(desc='Every night she used to kneel here', cast=[mara_kneel(emo='neutral')]), room_lamp(desc='Eleven days: the lamp burns low', cast=[mara_kneel(emo='sad')], lamp=[[0, 1], [140, 0.6]])]
P[2] = [S('"What does He see?"', 'NIGHT', [-2.0, 1.1, 0.5], [-1.8, 1.05, 0.2], [-0.4, 0.98, -0.9], [-0.4, 0.98, -0.9], 28, [mara_kneel(emo='anxious', arms='clutch')], set='room', focus=[-0.4, 0.98, -0.9], ap=0.006)]
P[3] = [room_window(desc='You want to pray, and then you remember', cast=[mara_kneel()]), VW('Mara stands outside her own door at dusk', 'SUNSET', [-0.9, 1.5, 1.2], [-1.2, 1.5, 0.7], [-2.2, 1.3, -2.8], [-2.2, 1.3, -2.8], 34, [A('mara', [-2.0, 0, -2.3], 0.6, emo='sad', headPitch=0.2, arms='clutch')], dusk=True), room_high(desc='Alone in the quiet room', cast=[mara_kneel()])]
P[4] = [T('Two men came to pray: the temple court', 'GOLD', [-18.2, 1.9, 8.2], [-18.4, 1.7, 7.0], [-18.6, 1.3, 0], [-18.6, 1.3, 0], 36, [PH(), TX()]), T('Only one went home right with God', 'GOLD', [-17.6, 1.4, 4.4], [-17.4, 1.4, 3.8], [-16.6, 1.25, 1.2], [-16.6, 1.25, 1.2], 30, [TX()]), VW('What God sees: Jesus at sunset, open arms', 'SUNSET', [-0.4, 1.55, 2.6], [0.05, 1.62, 1.8], [1.3, 1.5, 0.1], [1.3, 1.64, 0.1], 30, [JS], dusk=True, focus=[1.3, 1.62, 0.1], ap=0.008, bloom=0.3)]
# ---- chapter 1 ----
P[5] = [market('Chapter 1: Mara at her stall, the widow who sells figs beside her', [A('mara', ST, 0.2, emo='neutral'), {**A('villwoman', WD, -0.2, emo='joy', holds='bowl')}]), market('Coins are missing: Mara looks down, then at the widow', [A('mara', ST, [[0, 0.2], [50, 1.1]], emo='surprised', emo2='stern', mix=[[20, 0], [60, 1]]), A('villwoman', WD, -0.2, emo='neutral')], (2.6, 1.55, 2.6), (2.7, 1.55, 2.2), (3.1, 1.45, -0.6), 30)]
P[6] = [market('She accuses her in front of everyone', [A('mara', ST, 1.1, emo='stern', arms='point'), A('villwoman', WD, -1.1, emo='surprised', arms='clutch'), A('villager', [5.6, 0, -0.9], -0.9, emo='surprised'), A('james', [2.0, 0, -1.0], 0.9, emo='surprised')], (3.8, 1.6, 5.6), (3.8, 1.55, 5.0), (3.8, 1.25, -0.6), 34),
        VW('The widow walks home alone', 'SUNSET', [0.6, 1.5, 4.8], [-0.8, 1.5, 4.6], [0.6, 1.2, 0.5], [-1.0, 1.2, 0.5], 32, [A('villwoman', [[0, [1.2, 0, 0.5]], [200, [-1.6, 0, 0.5]]], -PI / 2, pose='walk', emo='sad', headPitch=0.3, holds='bowl')], dusk=True)]
P[7] = [S('The coins fall out of her own bag', 'NIGHT', [0.1, 1.35, 1.1], [-0.2, 1.1, 0.6], [-0.7, 0.35, -0.7], [-0.75, 0.2, -0.65], 34, [A('mara', [-0.95, 0, -1.3], 0.2, pose='kneel', emo='surprised', headPitch=0.45, arms='open')], set='room', props=COINS), R('They had been there all along: her face', [A('mara', RM, -0.1, pose='sit', emo='surprised', emo2='sad', mix=[[20, 0], [70, 1]], headPitch=0.15)], 'mara', 'NIGHT')]
P[8] = [room_wide(desc='She stopped praying', cast=[A('mara', [-1.3, 0, -1.3], 0.5, pose='sit', emo='sad', headPitch=0.3)]), R('Scrubbing her best robe over and over', [A('mara', RM, -0.1, pose='kneel', emo='anxious', headPitch=0.4, arms=[[0, 'reach'], [30, 'clutch'], [60, 'reach'], [90, 'clutch']])], 'wide', props=CL)]
P[9] = [R('"It was clean an hour ago."', duo(ra='gesture'), 'ruth', props=CL)]
P[10] = [R('"There\'s a stain."', duo(me='anxious', mk={'headPitch': 0.15}), 'mara', props=CL)]
P[11] = [R('There was no stain. Ruth sits and waits', duo(), 'two', props=CL)]
P[12] = [R('"I called her a thief. And she wasn\'t."', duo(ma='clutch'), 'mara', props=CL)]
P[13] = [R('"Have you told God?"', duo(), 'ruth', props=CL)]
P[14] = [R('"He already knows. That\'s the problem."', duo(me='anxious', ma='open'), 'mara', props=CL)]
P[15] = [R('Mara was right about one thing', duo(re='neutral'), 'wide', props=CL), room_lamp('GOLD', desc='The letter to the Hebrews on the table', props=NOTE, cast=[A('ruth', RR, 0.45, pose='sit')])]
P[16] = [VW('Hebrews 4:13: high over the village at night, every roof in view under the stars', 'NIGHT', [0, 2.6, 4.6], [0, 6.2, 8.5], [0, 2.2, -8], [0, 2.4, -10], 42, [], dusk=True)]
P[17] = [S('He sees it all: the coins on the floor', 'NIGHT', [0.0, 1.0, 0.6], [-0.3, 0.8, 0.3], [-0.75, 0.05, -0.55], [-0.75, 0.05, -0.55], 32, [], set='room', props=COINS), room_close(desc='How does anyone dare to pray?', cast=[mara_kneel(arms='clutch', emo='anxious')])]
# ---- chapter 2 (Luke 18) ----
P[18] = [R('Ruth tells her a story that Jesus told', duo(re='neutral', me='neutral', ra='gesture'), 'ruth', props=CL), VW('One that Jesus told: Jesus teaching', 'GOLD', [0.4, 1.55, 4.0], [0.4, 1.5, 3.5], [0.5, 1.3, 0.3], [0.5, 1.3, 0.3], 32, [JCL(arms='gesture', emo='compassion'), A('child', [-0.2, 0, 0.8], 0.9, emo='joy'), A('villager', [-0.8, 0, 0.1], 0.9, emo='neutral')])]
P[19] = [T('Two men went up to the temple', 'GOLD', [-18.0, 1.7, 7.4], [-18.3, 1.6, 6.6], [-19.0, 1.2, 1.0], [-19.4, 1.2, 0.2], 34, [PH([[0, [-18.6, 0, 1.6]], [160, [-20.2, 0, 0.1]]], -2.4, pose='walk', arms='down', headPitch=0), TX([[0, [-16.8, 0, 2.4]], [160, [-17.6, 0, 1.5]]], -2.2, pose='walk', arms='down', emo='anxious', headPitch=0.2)]),
         T('The Pharisee stands and lifts his hands', 'GOLD', [-19.6, 1.5, 3.4], [-19.8, 1.5, 2.9], [-20.4, 1.4, -0.1], [-20.4, 1.45, -0.1], 30, [PH()]),
         T('He lists the good things he did', 'GOLD', [-21.2, 1.55, 2.8], [-21.1, 1.55, 2.4], [-20.4, 1.45, -0.1], [-20.4, 1.45, -0.1], 28, [PH(arms='heart', emo='confident')]),
         VW('Jesus told this to people who looked down on others', 'GOLD', [0.9, 1.55, 3.2], [0.95, 1.55, 2.7], [1.05, 1.5, 0.4], [1.05, 1.5, 0.4], 30, [JCL(arms='gesture', emo='compassion')], focus=[1.05, 1.55, 0.4], ap=0.005)]
P[20] = [market('The tax collector takes money from his own people', [A('philip', [3.4, 0, -0.6], 0.5, emo='neutral', holds='pouch', arms='clutch'), A('james', [4.5, 0, -0.3], -1.0, emo='stern', arms='offer'), A('beggar', [5.3, 0, -0.8], -0.9, emo='sad')], (4.2, 1.6, 4.8), (4.2, 1.55, 4.3), (4.2, 1.25, -0.5), 32),
         T('He stood far away', 'SUNSET', [-15.4, 1.6, 4.8], [-15.6, 1.5, 4.2], [-17.6, 1.2, 0.6], [-17.4, 1.2, 0.6], 34, [TX(rot=-1.0), PH()]),
         T('He would not lift his eyes', 'SUNSET', [-16.1, 1.3, 3.2], [-16.2, 1.28, 2.8], [-16.6, 1.35, 1.2], [-16.6, 1.35, 1.2], 28, [TX(rot=0.0)], focus=[-16.6, 1.4, 1.2], ap=0.005)]
P[21] = [T('Luke 18:13: his whole prayer', 'SUNSET', [-16.4, 1.4, 2.9], [-16.45, 1.4, 2.6], [-16.6, 1.42, 1.2], [-16.6, 1.42, 1.2], 26, [TX(rot=0.05, headPitch=0.3, tears=0.8)], focus=[-16.6, 1.45, 1.2], ap=0.006, bloom=0.2)]
P[22] = [R('"That\'s all he said?"', duo(re='neutral', me='surprised'), 'mara', props=CL)]
P[23] = [R('"He didn\'t clean himself up first."', duo(re='compassion', me='neutral', ra='gesture'), 'ruth', props=CL), VW('Luke 18:14: the tax collector walks home', 'GOLD', [-1.2, 1.5, 4.2], [0.6, 1.5, 4.0], [-1.6, 1.3, 0.5], [0.8, 1.3, 0.5], 30, [A('philip', [[0, [-2.4, 0, 0.5]], [200, [1.2, 0, 0.5]]], PI / 2, pose='walk', emo='neutral', emo2='joy', mix=[[30, 0], [110, 1]])])]
P[24] = [VW('Justified: declared right with God. His face lifts', 'GOLD', [0.7, 1.55, 2.7], [0.6, 1.55, 2.3], [0.4, 1.5, 0.4], [0.4, 1.52, 0.4], 28, [A('philip', [0.4, 0, 0.4], 0.15, emo='compassion', emo2='joy', mix=[[30, 0], [110, 1]], headPitch=[[0, 0.3], [80, -0.1]], arms='heart')], focus=[0.4, 1.5, 0.4], ap=0.005, bloom=0.2),
         T('The careful man went home the way he came', 'SUNSET', [-18.6, 1.6, 6.2], [-18.4, 1.6, 6.0], [-19.6, 1.3, 0.8], [-18.6, 1.3, 1.2], 32, [PH([[0, [-20.2, 0, 0.4]], [160, [-17.8, 0, 1.6]]], 1.1, pose='walk', arms='down', headPitch=-0.1, emo='stern')])]
P[25] = [R('"God can\'t just pretend."', duo(me='anxious', ma='open'), 'mara', props=CL)]
P[26] = [R('The best question she had asked all week', duo(re='surprised', me='anxious'), 'two', props=CL)]
# ---- chapter 3 ----
LINE = [{'k': 'washline', 'p': [2.6, 0, -0.9], 'r': 0.1}]
P[27] = [VW('Chapter 3: the robe drips on the line at sunset', 'SUNSET', [1.6, 1.5, 3.4], [1.9, 1.45, 2.8], [2.5, 1.3, -0.9], [2.5, 1.3, -0.9], 34, [], dusk=True, props=LINE), standp('Mara shivers; Ruth reaches out', 'two', re='compassion', me='sad', ma='clutch', ra='reach', cloak=False), standp('Ruth\'s warm cloak around her shoulders', 'two', re='love', me='surprised', ma='heart', ra='offer')]
P[28] = [standp('"Now you\'re wearing mine."', 'ruth', re='joy')]
P[29] = [standp('Ruth goes quiet: she has remembered something', 'ruth', re='surprised'), S('Believers at the water, baptized', 'GOLD', [20.6, 1.6, 6.6], [20.4, 1.55, 5.8], [20.1, 1.2, 0], [20.1, 1.2, 0], 34, [A('peter', [19.5, 0, 0.3], 0.9, emo='joy', arms='bless'), A('villwoman', [20.7, 0, 0.3], -0.8, emo='joy', arms='pray'), A('villager', [21.7, 0, -0.1], -0.9, emo='joy')], set='wild', props=[{'k': 'river', 'p': [20, 0, -3.2]}])]
P[30] = [standp('Galatians 3:27', 'ruth', re='love', ra='heart', bloom=0.2)]
P[31] = [standp('"Like a robe?"', 'mara', me='surprised', ma='heart')]
P[32] = [standp('"One you didn\'t make, and didn\'t wash. His."', 'two', re='love', me='neutral', ma='heart', ra='gesture')]
P[33] = [VW('God the Son, who became a man: Jesus walks toward us', 'GOLD', [-0.4, 1.45, 3.4], [-0.8, 1.5, 2.8], [2.8, 1.35, 0.4], [1.1, 1.45, 0.4], 30, [A('jesus', [[0, [3.6, 0, 0.4]], [200, [1.2, 0, 0.4]]], -PI / 2, pose='walk', emo='compassion')]), VW('And He took ours: close on Jesus', 'GOLD', [1.55, 1.55, 2.7], [1.35, 1.62, 2.0], [1.05, 1.62, 0.4], [1.05, 1.62, 0.4], 28, [JCL(arms='heart', emo='compassion')], focus=[1.05, 1.62, 0.4], ap=0.008, bloom=0.22), room_lamp('NIGHT', desc='Paul\'s letter by the lamp', props=NOTE, cast=[A('mara', [-3.2, 0, 2.0])])]
P[34] = [S('2 Corinthians 5:21: an empty cross far off against the evening sky', 'SUNSET', [21.0, 0.9, 5.4], [20.8, 0.95, 4.0], [20, 2.2, -8], [20, 2.2, -8], 30, [], set='wild', props=CROSS, bloom=0.24)]
P[35] = [S('He died, and on the third day He rose: Jesus outside the open tomb', 'GOLD', [59.0, 1.5, 4.6], [59.3, 1.5, 3.6], [60.1, 1.4, -1.2], [60.1, 1.45, -1.2], 32, [A('jesus', [60.1, 0, -1.2], -0.15, emo='love', arms=[[0, 'down'], [60, 'open']])], set='wild', props=[{'k': 'stone', 'p': [62.8, 0, -3.1], 'r': -0.15}], bloom=0.26), VW('His right standing with God, as a gift: Jesus gives His hand to a kneeling woman', 'GOLD', [0.6, 1.4, 4.2], [0.6, 1.35, 3.6], [0.6, 1.05, 0.4], [0.6, 1.05, 0.4], 32, [A('jesus', [1.1, 0, 0.3], -0.8, emo='love', arms='offer'), A('villwoman', [0.1, 0, 0.5], 0.8, pose='kneel', emo='surprised', emo2='joy', mix=[[30, 0], [100, 1]], arms='reach')], bloom=0.22)]
P[36] = [R('"So God doesn\'t see what I did?"', duo(re='neutral', me='anxious', cloak=True), 'mara', 'NIGHT')]
P[37] = [R('"He sees it. He sees all of you."', duo(re='compassion', me='neutral', ra='gesture', cloak=True), 'ruth', 'NIGHT'), R('Colossians 3:3', duo(re='love', me='surprised', ra='heart', ma='heart', cloak=True), 'two', 'NIGHT', bloom=0.2)]
P[38] = [VW('He isn\'t disgusted: Jesus, close, full of love', 'SUNSET', [0.0, 1.6, 2.5], [0.2, 1.62, 1.9], [1.3, 1.6, 0.1], [1.3, 1.62, 0.1], 28, [JS], dusk=True, focus=[1.3, 1.62, 0.1], ap=0.008, bloom=0.3), room_lamp(desc='Romans 8: the letter in the lamp light', props=NOTE, cast=[C(MK, -PI / 2, pose='kneel')])]
P[39] = [R('Romans 8:1: Mara hears it', duo(re='love', me='surprised', ma='heart', cloak=True, mk={'tears': 0.6}), 'mara', 'NIGHT', bloom=0.22)]
P[40] = [R('She pulls the cloak tighter', duo(re='love', me='sad', ma='clutch', cloak=True), 'two', 'NIGHT')]
KN = lambda **k: [C(MK, -PI / 2, pose='kneel', **{'arms': 'pray', 'emo': 'sad', **k})]
P[41] = [room_close(desc='"Please forgive me."', cast=KN(tears=0.8), bloom=0.2)]
P[42] = [room_wide(desc='The room didn\'t feel like a courtroom anymore', cast=KN(emo='love')), VW('In the morning Mara walks to the widow\'s door', 'GOLD', [-2.6, 1.5, 4.0], [-1.6, 1.5, 3.6], [-3.4, 1.3, 0.2], [-1.6, 1.3, 0.2], 32, [C([[0, [-4.6, 0, 0.2]], [160, [-1.4, 0, 0.2]]], PI / 2, pose='walk', emo='anxious', holds='pouch')])]
P[43] = [VW('She tells the widow the truth', 'GOLD', [0.55, 1.5, 3.9], [0.55, 1.45, 3.4], [0.55, 1.3, 0.4], [0.55, 1.3, 0.4], 30, [C([0, 0, 0.4], 1.1, emo='sad', arms='heart'), A('villwoman', [1.1, 0, 0.4], -1.1, emo='surprised', emo2='compassion', mix=[[40, 0], [120, 1]])]),
         market('She tells everyone else in the middle of the market', [C([3.8, 0, 0.6], 0.1, emo='confident', arms='open'), A('villwoman', [4.8, 0, 0.1], -0.5, emo='joy'), A('james', [2.7, 0, -0.1], 0.7, emo='surprised'), A('villager', [5.7, 0, -0.5], -0.8, emo='neutral')], (4.0, 1.65, 6.0), (4.0, 1.6, 5.3), (4.1, 1.25, 0.2), 34)]
# ---- three things ----
P[44] = [VW('Wide over the village in morning light', 'GOLD', [0, 4.8, 5.6], [0, 3.6, 4.6], [0, 1.0, -3], [0, 1.0, -3], 38, [], dusk=False, life=True)]
P[45] = [VW('1 Come as you are: Mara walks toward Jesus', 'GOLD', [0.4, 1.6, 5.0], [0.5, 1.5, 4.2], [0.4, 1.25, 0.4], [0.5, 1.25, 0.4], 32, [A('jesus', [1.3, 0, 0.3], -1.1, emo='love', arms='open'), A('beggar', [[0, [-1.6, 0, 0.5]], [150, [0.2, 0, 0.5]]], 1.4, pose='walk', emo='anxious', emo2='joy', mix=[[60, 0], [140, 1]])]), VW('Hebrews 4:16: Jesus holds out His hand', 'GOLD', [1.7, 1.55, 3.0], [1.5, 1.6, 2.3], [1.1, 1.5, 0.4], [1.1, 1.5, 0.4], 30, [JCL(arms='offer')], focus=[1.05, 1.6, 0.4], ap=0.006, bloom=0.22), room_window('GOLD', desc='You come, and find mercy: morning light in the window', cast=KN(emo='love'))]
P[46] = [T('2 Say it plainly: the tax collector\'s short prayer', 'SUNSET', [-16.1, 1.3, 3.4], [-16.2, 1.3, 2.9], [-16.6, 1.35, 1.2], [-16.6, 1.35, 1.2], 28, [TX(rot=0.0)], focus=[-16.6, 1.4, 1.2], ap=0.005)]
P[47] = [market('3 Make something right: Mara and the widow share one stall', [A('mara', [3.2, 0, -0.6], 0.6, emo='joy', arms='offer'), A('villwoman', [4.3, 0, -0.5], -0.6, emo='joy', holds='bowl', arms='offer')], (3.75, 1.5, 3.6), (3.75, 1.5, 3.0), (3.75, 1.25, -0.6), 30)]
# ---- prayer + close ----
CF = [{'k': 'cloth', 'p': [0.35, 0, -0.75], 'r': -0.3}]
MKN = lambda **k: [A('mara', MK, -PI / 2, pose='kneel', **{'arms': 'pray', 'emo': 'love', **k})]
P[48] = [room_wide(desc='That night Mara kneels by the lamp again, the robe folded and forgotten', cast=MKN(), props=CF)]
P[49] = [room_close(desc='"You still want me here."', cast=MKN(emo='joy'), bloom=0.25)]
P[50] = [room_high(desc='Pray this with us', cast=MKN(), props=CF)]
P[51] = [room_close(desc='Prayer: close, slow', cast=MKN(headPitch=0.15), bloom=0.2), room_lamp(desc='Lamp light steady', cast=MKN()), room_wide(desc='Amen: slow pull back', cast=MKN(arms='heart'), push=False, props=CF)]
P[52] = [VW('Question: sunset, Mara and Ruth walk down the road', 'SUNSET', [2.0, 1.6, 4.4], [2.5, 3.4, 7.2], [1.0, 1.2, 0.4], [2.2, 1.0, 0.4], 34, [A('mara', [[0, [-0.5, 0, 0.3]], [300, [3.0, 0, 0.3]]], PI / 2, pose='walk', emo='joy'), A('ruth', [[0, [0.1, 0, 0.8]], [300, [3.6, 0, 0.8]]], PI / 2, pose='walk', emo='joy')], dusk=True),
         VW('Subscribe: crane up over the village at sunset', 'SUNSET', [2.5, 3.4, 7.2], [2.5, 7.5, 12], [2.2, 1.0, 0.4], [0.5, 2.5, -20], 36, [], dusk=True, life=True)]

emit = (emit.replace('lf01_mouth', 'lf03_mouth').replace('LF01', 'LF03').replace("id: 'lf01'", "id: 'lf03'").replace('lf01 "Why Don\'t I Feel God?" (long-form pilot', 'lf03 "When You Pray, What Does God See?" (long-form')
        .replace('lf01_shots', 'lf03_shots').replace('work/lf01', 'work/lf03').replace('Elijah from 1 Kings 19.', 'the two men from Luke 18.').replace("'bloom', 'ap'", "'lamp', 'bloom', 'ap'"))
exec(emit)

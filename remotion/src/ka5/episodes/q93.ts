import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q93_mouth.json';
import shapes from './q93_shapes.json';

// Why does John hesitate? (Matthew 3:13-17). Timings fit q93_segs.json (30 fps). Rig v7 on every shot with people.
// Opening and closing are modern (bedroom at night), introduced by the narrator ("Today, in her bedroom" / "Back in her bedroom").
// Thandi (learnergirl) is fictional; Jesus has no modern lines (He speaks only Matthew 3:15). John the Baptist (CAST5 baptist) at the Jordan
// (`river` prop in the `wild` set, as in q92). God the Father never shown: the voice from heaven is light only (`glow`, `beam`), read by the
// narrator. The Spirit "like a dove" = the existing white dove prop hovering in the light above Jesus.
const RV = {k: 'river' as const, p: [24, 0, 4] as V3, r: Math.PI};
const JN: V3 = [22, 0, 0.3];
const JS: V3 = [23.2, 0, 0.5];
const face = (from: V3, to: V3) => Math.atan2(to[0] - from[0], to[2] - from[2]);
const P = (who: string, x: number, z: number, o: Partial<Act> = {}): Act => { const p: V3 = [x, 0, z]; return {who, p, rot: face(p, JN), emo: 'neutral', ...o}; };
const john = (o: Partial<Act> = {}): Act => ({who: 'baptist', p: JN, rot: face(JN, JS), emo: 'neutral', ...o});
const jesus = (o: Partial<Act> = {}): Act => ({who: 'jesus', p: JS, rot: face(JS, JN), emo: 'compassion', ...o});
const crowd = (o: Partial<Act> = {}): Act[] => [P('villager', 19.6, -2.6, o), P('villwoman', 20.8, -3.4, o), P('servant', 23.6, -3.0, o), P('beggar', 24.8, -2.2, o), P('peter', 18.6, -1.2, o)];
const DOVE = {k: 'dove' as const, p: [23.2, 2.45, 0.5] as V3, s: 1.3, r: -Math.PI / 2, o: 0};
const LIGHT = {k: 'beam' as const, p: JS};
const thandi = (o: Partial<Act> = {}): Act => ({who: 'learnergirl', p: [0.1, 0, 0.1], rot: 0.2, emo: 'neutral', holds: 'phone', arms: 'clutch', headPitch: 0.25, ...o} as any);

const raw: Shot[] = [
  {id: 's01_refresh', frames: 100, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: 'Hook "Today, in her bedroom, Thandi refreshes her post again.": a modern bedroom at night; Thandi in her school jersey stares at her phone',
    cam: {pos: [[0, [0.3, 1.5, 4.6]], [100, [0.25, 1.45, 3.9]]], look: [[0, [0, 1.0, -0.4]], [100, [0.05, 1.05, -0.2]]], fov: 40},
    cast: [thandi({emo: 'anxious'})], focus: null},
  {id: 's02_likes', frames: 90, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: '"Still three likes.": close, her face in the phone light; she thumbs the screen again and sighs',
    cam: {pos: [[0, [0.9, 1.45, 3.0]], [90, [0.85, 1.45, 2.75]]], look: [0.1, 1.32, 0.1], fov: 34},
    cast: [thandi({rot: 0.35, emo: 'anxious', emo2: 'sad', mix: [[20, 0], [70, 0.6]], headPitch: [[0, 0.3], [60, 0.2]]} as any)], focus: [0.1, 1.35, 0.1], ap: 0.006, blur: 0.012},
  {id: 's03_jordan', frames: 130, light: 'GOLD', set: 'wild', props: [RV], cine: {fg: 'grass'}, desc: '"Matthew 3. At the Jordan River,": wide, people gather on the bank of the Jordan in the wilderness; John the Baptist among them',
    cam: {pos: [[0, [16.5, 1.7, -9.5]], [130, [17.5, 1.75, -9.0]]], look: [[0, [22, 1.1, -0.5]], [130, [22, 1.15, -0.5]]], fov: 46},
    cast: [john({rot: Math.PI, emo: 'confident', arms: 'down', armTo: 'open', armT: [[30, 0], [70, 0.6]]} as any), ...crowd()], focus: null},
  {id: 's04_comes', frames: 130, light: 'GOLD', set: 'wild', props: [RV], desc: '"Jesus comes to John the Baptist to be baptized. John tries to stop Him.": Jesus walks up along the bank to John; John sees Him and stops, startled',
    cam: {pos: [[0, [20.0, 1.6, -2.6]], [130, [20.2, 1.6, -2.3]]], look: [[0, [24.5, 1.4, 0.4]], [130, [22.8, 1.5, 0.4]]], fov: 42},
    cast: [{who: 'jesus', p: [[0, [27.2, 0, 0.5]], [100, [23.2, 0, 0.5]]], rot: -Math.PI / 2, pose: 'walk', emo: 'compassion', lin: true} as any, john({emo: 'surprised', emo2: 'reverent' as any, mix: [[80, 0], [125, 0.6]], arms: 'down', armTo: 'open', armT: [[90, 0], [125, 0.4]]} as any)], focus: null},
  {id: 's05_john', frames: 105, light: 'GOLD', set: 'wild', props: [RV], desc: 'John (Matthew 3:14): "I need to be baptized by You, and are You coming to me?": close on John, hand on his heart, humbled; Jesus\' shoulder in the foreground',
    cam: {pos: [[0, [22.4, 1.6, -2.1]], [105, [22.35, 1.6, -1.9]]], look: [22, 1.6, 0.3], fov: 34},
    cast: [john({rot: 2.0, talk: true, emo: 'reverent' as any, emo2: 'surprised', mix: [[0, 0.3], [60, 0.1]], arms: 'down', armTo: 'heart', armT: [[0, 0.2], [30, 0.9]]} as any), jesus()], focus: [22, 1.65, 0.3], ap: 0.006, blur: 0.012},
  {id: 's06_answers', frames: 80, light: 'GOLD', set: 'wild', props: [RV], desc: '"Jesus answers, verse 15:": over John\'s shoulder, Jesus looks at him kindly',
    cam: {pos: [[0, [20.9, 1.65, -1.3]], [80, [21.0, 1.65, -1.15]]], look: [23.0, 1.55, 0.5], fov: 38},
    cast: [john({emo: 'reverent' as any} as any), jesus({emo: 'compassion', emo2: 'love', mix: [[20, 0], [75, 0.4]]} as any)], focus: [23.2, 1.65, 0.5], ap: 0.006, blur: 0.012},
  {id: 's07_permit', frames: 160, light: 'GOLD', set: 'wild', props: [RV], desc: 'Jesus (Matthew 3:15): "Permit it to be so now, for thus it is fitting for us to fulfill all righteousness.": close on Jesus, one gentle open hand toward John',
    cam: {pos: [[0, [22.75, 1.62, -1.75]], [160, [22.8, 1.62, -1.5]]], look: [23.2, 1.62, 0.5], fov: 32},
    cast: [jesus({rot: -2.3, talk: true, emo: 'compassion', arms: 'down', armTo: 'open', armT: [[25, 0], [60, 0.6], [140, 0.6], [158, 0.2]]} as any)], focus: [23.2, 1.68, 0.5], ap: 0.006, blur: 0.012, bloom: 0.12},
  {id: 's08_baptizes', frames: 135, light: 'GOLD', set: 'wild', props: [RV], desc: '"John baptizes Him. As Jesus comes up from the water,": at the river\'s edge, John\'s hand blessing over Jesus; Jesus lifts His head',
    cam: {pos: [[0, [22.5, 1.45, -2.5]], [135, [22.55, 1.45, -2.25]]], look: [22.55, 1.35, 0.65], fov: 40},
    cast: [john({p: [22.1, 0, 0.6], rot: 1.6, emo: 'reverent' as any, arms: 'down', armTo: 'bless', armT: [[0, 0.4], [30, 0.9]]} as any), {who: 'jesus', p: [23.0, 0, 0.7], rot: -1.6, emo: 'reverent' as any, headPitch: [[0, 0.45], [90, 0.45], [130, -0.1]]} as any], focus: [22.6, 1.4, 0.6], ap: 0.006, blur: 0.012},
  {id: 's09_dove', frames: 165, light: 'GOLD', set: 'wild', props: [RV, DOVE], glow: [[0, 0], [60, 0.8], [165, 0.9]], desc: '"He sees the Spirit of God descending like a dove. Then a voice from heaven, verse 17:": light opens above Jesus; a white dove hovers over Him; He looks up',
    cam: {pos: [[0, [23.4, 1.35, -2.8]], [165, [23.4, 1.4, -2.5]]], look: [[0, [23.2, 1.7, 0.5]], [165, [23.2, 1.95, 0.5]]], fov: 40},
    cast: [jesus({rot: Math.PI - 0.1, emo: 'reverent' as any, emo2: 'joy', mix: [[60, 0], [150, 0.4]], headPitch: [[0, 0], [70, -0.35]]} as any)], focus: [23.2, 1.9, 0.5], ap: 0.006, blur: 0.012, bloom: 0.12},
  {id: 's10_beloved', frames: 130, light: 'GOLD', set: 'wild', props: [RV, LIGHT, DOVE], glow: 0.9, desc: 'Matthew 3:17 "This is My beloved Son, in whom I am well pleased.": wide, light pours down over Jesus at the river; John and the people look up (the Father as light only)',
    cam: {pos: [[0, [18.0, 1.6, -7.0]], [130, [18.6, 1.7, -6.4]]], look: [[0, [23.0, 1.6, 0.2]], [130, [23.0, 1.9, 0.2]]], fov: 44},
    cast: [jesus({rot: -0.4, emo: 'joy', headPitch: -0.2} as any), john({rot: 1.4, emo: 'surprised', emo2: 'reverent' as any, mix: [[20, 0], [90, 0.7]], headPitch: -0.3} as any), ...crowd({emo: 'surprised', headPitch: -0.3} as any)], focus: null},
  {id: 's11_notice', frames: 120, light: 'GOLD', set: 'wild', props: [RV], desc: '"Notice when it comes: before one sermon, before one miracle.": Jesus walks along the riverbank, no crowd yet, quiet and ready',
    cam: {pos: [[0, [26.0, 1.55, -3.2]], [120, [25.6, 1.55, -3.0]]], look: [[0, [30.5, 1.5, -0.8]], [120, [28.4, 1.55, -0.8]]], fov: 36},
    cast: [{who: 'jesus', p: [[0, [31.2, 0, -0.8]], [120, [28.8, 0, -0.8]]], rot: -Math.PI / 2 + 0.25, pose: 'walk', emo: 'compassion', lin: true} as any], focus: [29.5, 1.6, -0.8], ap: 0.006, blur: 0.012, bloom: 0.14},
  {id: 's12_earn', frames: 130, light: 'SUNSET', set: 'wild', props: [RV], desc: '"Jesus, God the Son, never had to earn that love.": close on Jesus at sunset, peaceful, a small smile',
    cam: {pos: [[0, [23.35, 1.62, -2.0]], [130, [23.35, 1.62, -1.75]]], look: [23.2, 1.62, 0.5], fov: 34},
    cast: [jesus({rot: Math.PI - 0.3, emo: 'love', emo2: 'joy', mix: [[30, 0], [110, 0.4]]} as any)], focus: [23.2, 1.7, 0.5], ap: 0.006, blur: 0.012, bloom: 0.18},
  {id: 's13_facedown', frames: 105, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: '"Back in her bedroom, Thandi turns the phone face down.": Thandi looks at the screen once more, then lowers the phone',
    cam: {pos: [[0, [1.0, 1.5, 3.1]], [105, [0.95, 1.5, 2.85]]], look: [0.1, 1.3, 0.1], fov: 34},
    cast: [thandi({rot: 0.35, emo: 'sad', emo2: 'neutral', mix: [[40, 0], [100, 0.7]], arms: 'clutch', armTo: 'down', armT: [[55, 0], [100, 0.8]], headPitch: [[0, 0.3], [60, 0.35], [100, 0.05]]} as any)], focus: [0.1, 1.35, 0.1], ap: 0.006, blur: 0.012},
  {id: 's14_okay', frames: 85, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: 'Thandi: "Okay. That\'s enough checking for today." She breathes out, a small relieved smile',
    cam: {pos: [[0, [-0.6, 1.45, 3.0]], [85, [-0.55, 1.45, 2.8]]], look: [0.1, 1.35, 0.1], fov: 34},
    cast: [{who: 'learnergirl', p: [0.1, 0, 0.1], rot: -0.25, talk: true, emo: 'neutral', emo2: 'joy', mix: [[30, 0], [80, 0.5]], headPitch: 0.05} as any], focus: [0.1, 1.4, 0.1], ap: 0.006, blur: 0.012},
  {id: 's15_question', frames: 90, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: '"Whose approval are you refreshing for?": medium, Thandi alone in the lamplight, phone gone from her hands, thinking',
    cam: {pos: [[0, [0.9, 1.45, 3.2]], [90, [0.8, 1.45, 2.9]]], look: [0.1, 1.2, 0.1], fov: 38},
    cast: [{who: 'learnergirl', p: [0.1, 0, 0.1], rot: 0.3, emo: 'neutral', emo2: 'joy', mix: [[20, 0], [80, 0.3]], headPitch: 0.1} as any], focus: [0.1, 1.35, 0.1], ap: 0.006, blur: 0.012},
  {id: 's16_end', frames: 115, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: 'Closing: wide bedroom, Thandi at peace (Follow card added in finishing)',
    cam: {pos: [[0, [0.3, 1.55, 5.2]], [115, [0.3, 1.6, 5.6]]], look: [0, 1.0, -0.5], fov: 42},
    cast: [{who: 'learnergirl', p: [0.1, 0, 0.1], rot: 0.15, emo: 'joy', headPitch: 0.05} as any], focus: null},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q93: Episode = {id: 'q93', shots, mouth: mouth as any, shapes: shapes as any};

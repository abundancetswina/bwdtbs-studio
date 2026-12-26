import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './judas_mouth.json';
import shapes from './judas_shapes.json';

// Upgrade sprint demo (26 Dec 2026, never post as is): Matthew 26:14-16, 21, 25 in the new RC look: 2D card actors with real lip
// sync in inked 3D sets of first-century Jerusalem (jstreet, court, upper). Voices: Jerry (narrator), Callum (Judas), Ted (Jesus).
// Timings fit work/judas/segs.json (30 fps, 1110 frames). God the Father never shown; no violence.
const face = (from: V3, to: V3) => Math.atan2(to[0] - from[0], to[2] - from[2]);
const A = (who: string, p: V3, o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
// upper room seating (behind the low table at z = -1.2, facing the camera side +z)
const J: V3 = [0, 0, -2.05], JU: V3 = [1.55, 0, -2.0];
const TABLE = (o: Partial<Act> = {}) => [A('jesus', J, {pose: 'sit', emo: 'compassion', ...o}), A('john', [-0.8, 0, -2.05], {pose: 'sit', rot: 0.3}), A('peter', [-1.65, 0, -2.0], {pose: 'sit', rot: 0.4}),
  A('james', [0.8, 0, -2.05], {pose: 'sit', rot: -0.3}), A('judas', JU, {pose: 'sit', rot: -0.5, emo: 'anxious', holds: 'pouch'}), A('thomas', [-2.15, 0, -0.2], {pose: 'sit', rot: Math.PI / 2}), A('matthew', [2.15, 0, -0.2], {pose: 'sit', rot: -Math.PI / 2}), A('andrew', [-2.15, 0, 0.7], {pose: 'sit', rot: Math.PI / 2}),
  A('philip', [2.15, 0, 0.7], {pose: 'sit', rot: -Math.PI / 2}), A('bartholomew', [-2.5, 0, -2.0], {pose: 'sit', rot: 0.5}), A('simon', [2.35, 0, -2.0], {pose: 'sit', rot: -0.5}), A('thaddaeus', [2.15, 0, 1.5], {pose: 'sit', rot: -Math.PI / 2})];
const PRIESTS = (o: Partial<Act> = {}) => [A('caiaphas', [0, 0, -1.95], {emo: 'stern', ...o}), A('priest2', [-1.15, 0, -1.85], {emo: 'stern', rot: 0.3}), A('priest3', [1.15, 0, -1.85], {emo: 'neutral', rot: -0.3})];

const raw: Shot[] = [
  {id: 's01_city', frames: 92, light: 'RCNIGHT', set: 'jstreet', tint: '#c8d2ff', desc: 'Hook: Judas already hurrying down a narrow lamp-lit street at night, the camera swooping down and in to him',
    cam: {pos: [[0, [1.25, 3.2, 8.6]], [22, [0.8, 1.75, 6.3]], [92, [0.7, 1.55, 5.7]]], look: [[0, [0, 1.6, -1.0]], [22, [0, 1.3, 0.6]], [92, [0, 1.25, 3.0]]], fov: 44},
    cast: [A('judas', [[0, [0.1, 0, -0.8]], [92, [0.1, 0, 3.0]]] as any, {pose: 'walk', lin: true, rot: 0, emo: 'anxious', holds: 'pouch'} as any)], focus: null, bloom: 0.25},
  {id: 's02_friend', frames: 84, light: 'RCNIGHT', set: 'jstreet', tint: '#c8d2ff', desc: '"One of Jesus\' closest friends is about to sell Him.": tracking alongside Judas as he glances back over his shoulder',
    cam: {pos: [[0, [0.7, 1.55, 6.2]], [84, [0.6, 1.5, 9.6]]], look: [[0, [0, 1.25, 3.0]], [84, [0, 1.25, 7.0]]], fov: 40},
    cast: [A('judas', [[0, [0.1, 0, 3.0]], [84, [0, 0, 7.0]]] as any, {pose: 'walk', lin: true, rot: 0, emo: 'anxious', emo2: 'stern', mix: [[30, 0], [60, 1]], headYaw: [[10, 0], [30, 0.8], [55, 0]], holds: 'pouch'} as any)], focus: null, bloom: 0.25},
  {id: 's03_matthew', frames: 104, light: 'RCNIGHT', set: 'jstreet', tint: '#c8d2ff', cine: {hand: 0.02}, desc: '"Matthew 26, verse 14: Then one of the twelve,": low behind Judas as he climbs the stepped street toward the gate of the Upper City',
    cam: {pos: [[0, [0.9, 0.8, -25.5]], [104, [0.6, 1.1, -24.6]]], look: [[0, [0, 1.6, -14]], [104, [0, 1.35, -19.5]]], fov: 42},
    cast: [A('judas', [[0, [0, 0, -12]], [104, [0, 0, -21.5]]] as any, {pose: 'walk', lin: true, rot: Math.PI, emo: 'stern', holds: 'pouch'} as any)], focus: null, bloom: 0.25},
  {id: 's04_court', frames: 104, light: 'RCIN', set: 'court', tint: '#ffd8b4', desc: '"called Judas Iscariot, went to the chief priests…": wide in the high priest\'s courtyard, braziers burning, Judas walks in toward the priests by the table',
    cam: {pos: [[0, [4.3, 2.3, 3.6]], [104, [3.3, 1.75, -0.6]]], follow: {i: 3, h: 1.05, lead: 6}, fov: 46} as any,
    cast: [...PRIESTS(), A('judas', [[0, [1.45, 0, 6.5]], [52, [1.35, 0, 3.3]], [90, [0.25, 0, 0.5]]] as any, {pose: 'walk', lin: true, rot: Math.PI, emo: 'stern', holds: 'pouch'} as any)], focus: null, bloom: 0.28},
  {id: 's05_verse15', frames: 46, light: 'RCIN', set: 'court', tint: '#ffd8b4', desc: '"Verse 15:": close on Caiaphas the high priest, one brow up, firelight on his face',
    cam: {pos: [[0, [0.35, 1.45, 0.45]], [46, [0.3, 1.45, 0.15]]], look: [0, 1.2, -1.95], fov: 37},
    cast: [A('caiaphas', [0, 0, -1.95], {emo: 'stern', emo2: 'surprised', mix: [[10, 0], [30, 1]]} as any)], focus: [0, 1.4, -1.95], ap: 0.008, blur: 0.016, bloom: 0.3},
  {id: 's06_willing', frames: 100, light: 'RCIN', set: 'court', tint: '#ffd0a8', desc: 'Judas (Matthew 26:15) "What are you willing to give me if I deliver Him to you?": close on Judas talking, a brazier burning beside him',
    cam: {pos: [[0, [-0.9, 1.5, -2.2]], [50, [-0.6, 1.45, -1.8]], [62, [-0.2, 1.42, -1.5]], [100, [-0.1, 1.42, -1.35]]], look: [[0, [0.1, 1.25, 0.4]], [62, [0.1, 1.2, 0.4]], [100, [0.1, 1.22, 0.4]]], fov: 37},
    cast: [A('judas', [0.1, 0, 0.4], {rot: Math.PI, talk: true, emo: 'anxious', emo2: 'stern', mix: [[40, 0], [70, 1]], arms: 'down', armTo: 'open', armT: [[20, 0], [45, 0.6]], holds: 'pouch'} as any)], focus: [0.1, 1.4, 0.4], ap: 0.008, blur: 0.016, bloom: 0.3},
  {id: 's07_silver', frames: 98, light: 'RCIN', set: 'court', tint: '#ffd8b4', coins: {p: [0, 0.53, -1.2], t0: 6, dt: 2.6}, desc: '"And they counted out to him thirty pieces of silver.": macro, silver coins drop one by one onto the wooden table, glinting in the firelight',
    cam: {pos: [[0, [0.24, 0.86, -0.56]], [40, [0.16, 0.8, -0.6]], [98, [0.06, 0.74, -0.66]]], look: [[0, [0.12, 0.76, -1.2]], [40, [0.08, 0.66, -1.2]], [98, [0.04, 0.6, -1.2]]], fov: 42},
    cast: [A('caiaphas', [0.35, 0, -2.0], {emo: 'stern', emo2: 'smile' as any, mix: [[40, 0], [70, 1]], arms: 'reach'} as any)], focus: [0.05, 0.56, -1.2], ap: 0.01, blur: 0.02, bloom: 0.1},
  {id: 's08_upper', frames: 76, light: 'RCIN', set: 'upper', tint: '#ffe0bc', desc: '"Days later, at the Passover meal,": the large upper room, lamps glowing; Jesus and the twelve recline at the low table with flat bread and cups',
    cam: {pos: [[0, [-0.9, 2.2, 4.4]], [76, [0.25, 1.6, 3.4]]], look: [[0, [0, 1.0, -1.6]], [76, [0.1, 1.0, -1.8]]], fov: 46},
    cast: TABLE(), focus: null, bloom: 0.14},
  {id: 's09_says', frames: 80, light: 'RCIN', set: 'upper', tint: '#ffe0bc', desc: '"Jesus says, verse 21:": medium on Jesus at the centre of the table, the disciples on either side',
    cam: {pos: [[0, [0.3, 1.15, 1.2]], [80, [0.2, 1.1, 0.8]]], look: [0, 0.82, -2.05], fov: 38},
    cast: TABLE({emo: 'sad'}), focus: [0, 1.0, -2.05], ap: 0.006, blur: 0.012, bloom: 0.14},
  {id: 's10_betray', frames: 134, light: 'RCIN', set: 'upper', tint: '#ffe0bc', desc: 'Jesus (Matthew 26:21) "Assuredly, I say to you, one of you will betray Me.": close on Jesus, sorrowful and calm',
    cam: {pos: [[0, [0.6, 1.1, 0.5]], [60, [0.4, 1.08, 0.2]], [72, [0.0, 1.06, -0.15]], [134, [-0.05, 1.05, -0.35]]], look: [[0, [0, 0.85, -2.05]], [72, [0, 0.82, -2.05]], [134, [0, 0.8, -2.05]]], fov: 37},
    cast: [A('jesus', J, {pose: 'sit', talk: true, emo: 'compassion', emo2: 'sad', mix: [[60, 0], [100, 1]], arms: 'down', armTo: 'heart', armT: [[50, 0], [72, 0.9]]} as any)], focus: [0, 1.0, -2.05], ap: 0.008, blur: 0.016, bloom: 0.14},
  {id: 's11_who', frames: 48, light: 'RCIN', set: 'upper', tint: '#ffe0bc', desc: '"Verse 25:": Peter and John turn to each other, shocked',
    cam: {pos: [[0, [-1.2, 1.12, 0.95]], [48, [-1.18, 1.1, 0.7]]], look: [-1.22, 0.82, -2.05], fov: 46},
    cast: [A('john', [-0.8, 0, -2.05], {pose: 'sit', rot: -0.8, emo: 'surprised'}), A('peter', [-1.65, 0, -2.0], {pose: 'sit', rot: 0.8, emo: 'surprised'})], focus: null, bloom: 0.14},
  {id: 's12_isit', frames: 74, light: 'RCIN', set: 'upper', tint: '#ffd8b0', desc: 'Judas (Matthew 26:25) "Rabbi, is it I?": close on Judas, eyes darting, one hand on the money pouch',
    cam: {pos: [[0, [1.75, 1.08, 0.25]], [74, [1.7, 1.06, -0.1]]], look: [1.55, 0.8, -2.0], fov: 37},
    cast: [A('judas', JU, {pose: 'sit', rot: -0.4, talk: true, emo: 'anxious', gaze: [[0, [0.3, 0]], [30, [-0.4, 0.1]], [60, [0.2, 0]]], holds: 'pouch', arms: 'clutch'} as any)], focus: [1.55, 1.0, -2.0], ap: 0.008, blur: 0.016, bloom: 0.14},
  {id: 's13_said', frames: 74, light: 'RCIN', set: 'upper', tint: '#ffe0bc', desc: 'Jesus (Matthew 26:25) "You have said it.": two-shot, Jesus turned to Judas with sorrow; then push in to the hands of Judas clutching the money pouch',
    cam: {pos: [[0, [2.55, 1.15, -0.75]], [50, [2.45, 1.1, -0.95]], [74, [1.95, 0.85, -1.55]]], look: [[0, [0.55, 0.88, -2.05]], [50, [0.6, 0.86, -2.05]], [74, [1.5, 0.62, -2.0]]], fov: 44},
    cast: [A('jesus', J, {pose: 'sit', talk: true, rot: 1.25, emo: 'sad', gaze: [0.8, 0]} as any), A('judas', JU, {pose: 'sit', rot: -1.25, emo: 'anxious', gaze: [-0.6, 0.1], holds: 'pouch', arms: 'clutch'} as any)], focus: [0.05, 1.0, -2.05], ap: 0.008, blur: 0.016, bloom: 0.14},
];
const shots: Shot[] = raw.map((s) => ({...s, rig: 'card' as const}));

export const JUDAS: Episode = {id: 'judas', shots, mouth: mouth as any, shapes: shapes as any};

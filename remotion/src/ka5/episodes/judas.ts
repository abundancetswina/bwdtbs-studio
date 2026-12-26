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
  A('james', [0.8, 0, -2.05], {pose: 'sit', rot: -0.3}), A('judas', JU, {pose: 'sit', rot: -0.5, emo: 'anxious', holds: 'pouch'}), A('thomas', [-2.15, 0, 0.5], {pose: 'sit', rot: Math.PI / 2}), A('matthew', [2.15, 0, 0.5], {pose: 'sit', rot: -Math.PI / 2}), A('andrew', [-2.15, 0, 1.4], {pose: 'sit', rot: Math.PI / 2})];
const PRIESTS = (o: Partial<Act> = {}) => [A('caiaphas', [0, 0, -1.95], {emo: 'stern', ...o}), A('priest2', [-1.15, 0, -1.85], {emo: 'stern', rot: 0.3}), A('priest3', [1.15, 0, -1.85], {emo: 'neutral', rot: -0.3})];

const raw: Shot[] = [
  {id: 's01_city', frames: 92, light: 'NIGHTCITY', set: 'jstreet', tint: '#c8d2ff', desc: 'Hook: crane down from above the moonlit rooftops of Jerusalem (the Temple glowing far off) into a narrow lamp-lit street where Judas hurries',
    cam: {pos: [[0, [0.6, 13, 16]], [70, [0.9, 1.9, 6.8]], [92, [0.8, 1.6, 6.0]]], look: [[0, [6, 8, -78]], [70, [0, 1.0, 1.5]], [92, [0, 1.0, 2.4]]], fov: 44},
    cast: [A('judas', [[0, [0.2, 0, -2.0]], [92, [0.1, 0, 3.0]]] as any, {pose: 'walk', lin: true, rot: 0, emo: 'anxious', holds: 'pouch'} as any)], focus: null, bloom: 0.25},
  {id: 's02_friend', frames: 84, light: 'NIGHTCITY', set: 'jstreet', tint: '#c8d2ff', desc: '"One of Jesus\' closest friends is about to sell Him.": tracking alongside Judas as he glances back over his shoulder',
    cam: {pos: [[0, [1.45, 1.15, 5.4]], [84, [1.4, 1.15, 9.2]]], look: [[0, [0, 0.95, 3.2]], [84, [0, 0.95, 7.0]]], fov: 36},
    cast: [A('judas', [[0, [0.1, 0, 3.0]], [84, [0, 0, 7.0]]] as any, {pose: 'walk', lin: true, rot: 0, emo: 'anxious', emo2: 'stern', mix: [[30, 0], [60, 1]], headYaw: [[10, 0], [30, 0.8], [55, 0]], holds: 'pouch'} as any)], focus: null, bloom: 0.25},
  {id: 's03_matthew', frames: 104, light: 'NIGHTCITY', set: 'jstreet', tint: '#c8d2ff', cine: {hand: 0.02}, desc: '"Matthew 26, verse 14: Then one of the twelve,": low behind Judas as he climbs the stepped street toward the gate of the Upper City',
    cam: {pos: [[0, [0.9, 0.7, -25.5]], [104, [0.6, 0.9, -24.8]]], look: [[0, [0, 1.4, -14]], [104, [0, 1.1, -19]]], fov: 40},
    cast: [A('judas', [[0, [0, 0, -12]], [104, [0, 0, -21.5]]] as any, {pose: 'walk', lin: true, rot: Math.PI, emo: 'stern', holds: 'pouch'} as any)], focus: null, bloom: 0.25},
  {id: 's04_court', frames: 104, light: 'NIGHT', set: 'court', tint: '#ffd8b4', desc: '"called Judas Iscariot, went to the chief priests…": wide in the high priest\'s courtyard, braziers burning, Judas walks in toward the priests by the table',
    cam: {pos: [[0, [3.4, 3.4, -6.4]], [104, [2.0, 1.9, -4.6]]], look: [[0, [0, 0.8, 2.0]], [104, [0, 1.0, 0.6]]], fov: 42},
    cast: [...PRIESTS(), A('judas', [[0, [0.3, 0, 6.5]], [90, [0.1, 0, 0.4]]] as any, {pose: 'walk', lin: true, rot: Math.PI, emo: 'stern', holds: 'pouch'} as any)], focus: null, bloom: 0.28},
  {id: 's05_verse15', frames: 46, light: 'NIGHT', set: 'court', tint: '#ffd8b4', desc: '"Verse 15:": close on Caiaphas the high priest, one brow up, firelight on his face',
    cam: {pos: [[0, [0.35, 1.15, 0.7]], [46, [0.3, 1.15, 0.45]]], look: [0, 0.81, -1.95], fov: 30},
    cast: [A('caiaphas', [0, 0, -1.95], {emo: 'stern', emo2: 'surprised', mix: [[10, 0], [30, 1]]} as any)], focus: [0, 1.1, -1.95], ap: 0.008, blur: 0.016, bloom: 0.3},
  {id: 's06_willing', frames: 100, light: 'NIGHT', set: 'court', tint: '#ffd0a8', desc: 'Judas (Matthew 26:15) "What are you willing to give me if I deliver Him to you?": close on Judas talking, a brazier burning beside him',
    cam: {pos: [[0, [-0.5, 1.15, -2.1]], [100, [-0.4, 1.15, -1.8]]], look: [0.1, 0.81, 0.4], fov: 30},
    cast: [A('judas', [0.1, 0, 0.4], {rot: Math.PI, talk: true, emo: 'anxious', emo2: 'stern', mix: [[40, 0], [70, 1]], arms: 'down', armTo: 'open', armT: [[20, 0], [45, 0.6]], holds: 'pouch'} as any)], focus: [0.1, 1.1, 0.4], ap: 0.008, blur: 0.016, bloom: 0.3},
  {id: 's07_silver', frames: 98, light: 'NIGHT', set: 'court', tint: '#ffd8b4', coins: {p: [0, 0.53, -1.2], n: [[0, 0], [86, 30]]}, desc: '"And they counted out to him thirty pieces of silver.": macro, silver coins drop one by one onto the wooden table, glinting in the firelight',
    cam: {pos: [[0, [0.05, 1.05, -0.15]], [98, [0.03, 0.9, -0.45]]], look: [0, 0.54, -1.2], fov: 34},
    cast: [], focus: [0, 0.55, -1.2], ap: 0.01, blur: 0.02, bloom: 0.35},
  {id: 's08_upper', frames: 76, light: 'NIGHT', set: 'upper', tint: '#ffe0bc', desc: '"Days later, at the Passover meal,": the large upper room, lamps glowing; Jesus and the twelve recline at the low table with flat bread and cups',
    cam: {pos: [[0, [-3.4, 2.1, 4.4]], [76, [-1.4, 1.8, 4.0]]], look: [[0, [0, 0.7, -1.4]], [76, [0.2, 0.75, -1.6]]], fov: 44},
    cast: TABLE(), focus: null, bloom: 0.3},
  {id: 's09_says', frames: 80, light: 'NIGHT', set: 'upper', tint: '#ffe0bc', desc: '"Jesus says, verse 21:": medium on Jesus at the centre of the table, the disciples on either side',
    cam: {pos: [[0, [0.3, 1.05, 1.4]], [80, [0.2, 1.0, 1.0]]], look: [0, 0.56, -2.05], fov: 36},
    cast: TABLE(), focus: [0, 0.85, -2.05], ap: 0.006, blur: 0.012, bloom: 0.3},
  {id: 's10_betray', frames: 134, light: 'NIGHT', set: 'upper', tint: '#ffe0bc', desc: 'Jesus (Matthew 26:21) "Assuredly, I say to you, one of you will betray Me.": close on Jesus, sorrowful and calm',
    cam: {pos: [[0, [0.15, 0.98, 0.5]], [134, [0.1, 0.96, 0.05]]], look: [0, 0.64, -2.05], fov: 30},
    cast: [A('jesus', J, {pose: 'sit', talk: true, emo: 'compassion', emo2: 'sad', mix: [[60, 0], [100, 1]], arms: 'down', armTo: 'open', armT: [[30, 0], [60, 0.5]]} as any)], focus: [0, 0.9, -2.05], ap: 0.008, blur: 0.016, bloom: 0.3},
  {id: 's11_who', frames: 48, light: 'NIGHT', set: 'upper', tint: '#ffe0bc', desc: '"Verse 25:": Peter and John turn to each other, shocked',
    cam: {pos: [[0, [-1.2, 0.98, 0.6]], [48, [-1.15, 0.98, 0.35]]], look: [-1.2, 0.62, -2.05], fov: 34},
    cast: [A('john', [-0.8, 0, -2.05], {pose: 'sit', rot: -0.8, emo: 'surprised'}), A('peter', [-1.65, 0, -2.0], {pose: 'sit', rot: 0.8, emo: 'surprised'})], focus: null, bloom: 0.3},
  {id: 's12_isit', frames: 74, light: 'NIGHT', set: 'upper', tint: '#ffd8b0', desc: 'Judas (Matthew 26:25) "Rabbi, is it I?": close on Judas, eyes darting, one hand on the money pouch',
    cam: {pos: [[0, [1.75, 0.98, 0.45]], [74, [1.7, 0.96, 0.15]]], look: [1.55, 0.64, -2.0], fov: 30},
    cast: [A('judas', JU, {pose: 'sit', rot: -0.4, talk: true, emo: 'anxious', gaze: [[0, [0.3, 0]], [30, [-0.4, 0.1]], [60, [0.2, 0]]], holds: 'pouch', arms: 'clutch'} as any)], focus: [1.55, 0.9, -2.0], ap: 0.008, blur: 0.016, bloom: 0.3},
  {id: 's13_said', frames: 74, light: 'NIGHT', set: 'upper', tint: '#ffe0bc', desc: 'Jesus (Matthew 26:25) "You have said it.": Jesus looks at Judas with sorrow; slow push in',
    cam: {pos: [[0, [0.3, 0.98, 0.6]], [74, [0.2, 0.96, 0.2]]], look: [0.05, 0.64, -2.05], fov: 30},
    cast: [A('jesus', J, {pose: 'sit', talk: true, rot: -0.6, emo: 'sad', gaze: [0.5, 0]} as any), A('judas', JU, {pose: 'sit', rot: -0.4, emo: 'anxious', holds: 'pouch'})], focus: [0.05, 0.9, -2.05], ap: 0.008, blur: 0.016, bloom: 0.3},
];
const shots: Shot[] = raw.map((s) => ({...s, rig: 'card' as const}));

export const JUDAS: Episode = {id: 'judas', shots, mouth: mouth as any, shapes: shapes as any};

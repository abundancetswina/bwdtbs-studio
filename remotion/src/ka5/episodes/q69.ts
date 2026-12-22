import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q69_mouth.json';
import shapes from './q69_shapes.json';

// Genesis: The Rainbow Promise (Genesis 9:8-17; 2 Corinthians 1:20). Timings fit q69_segs.json (30 fps). Rig v7 on every shot with people.
// God the Father only as soft light from above (`beam`) and the rainbow (the sign), never a figure. The opening grey sky is a staging choice
// ("Picture dark clouds..."), not a recorded event. Same dry-ground ark (x 30) and altar (AL) as q87.
const ARK = {k: 'ark' as const, p: [30, 0, -6] as V3, o: 0};
const AL: V3 = [37, 0, 4.5];
const ALTAR = {k: 'altar' as const, p: AL};
// the rainbow stands over the open plain to the south (+z), opposite the ark; shots that show it look +z from behind the family
const BOW = (o: number | [number, number][] = 1, x = 37, z = 62, s = 1.0) => ({k: 'rainbow' as const, p: [x, 0, z] as V3, s, o, r: Math.PI});
const beam = (x: number, y: number, z: number) => ({k: 'beam' as const, p: [x, y, z] as V3});
const at = (dx: number, dz: number): V3 => [AL[0] + dx, 0, AL[2] + dz];
const face = (from: V3, to: V3 = AL) => Math.atan2(to[0] - from[0], to[2] - from[2]);
const P = (who: string, dx: number, dz: number, o: Partial<Act> = {}): Act => { const p = at(dx, dz); return {who, p, rot: face(p), emo: 'neutral', ...o}; };
// the family stands in a loose group in front of the altar, facing the open plain and the sky to the south (+z), the ark behind them
const UP = 0; // facing +z
const fam = (o: Partial<Act> = {}): Act[] => [
  P('noah', 0.0, 1.4, {rot: UP + 0.1, ...o}), P('noahwife', -1.0, 1.9, {rot: UP + 0.2, ...o}), P('shem', 1.1, 2.0, {rot: UP - 0.1, ...o}),
  P('ham', 2.0, 2.6, {rot: UP - 0.2, ...o}), P('japheth', -1.9, 2.6, {rot: UP + 0.3, ...o}), P('wifea', 0.5, 2.9, {rot: UP, ...o}),
];
const jesus = (o: Partial<Act> = {}): Act => ({who: 'jesus', p: [1.3, 0, 0.1], rot: -0.64, emo: 'compassion', ...o});
const disciples = (): Act[] => [
  {who: 'peter', p: [-0.2, 0, 1.5], rot: 2.32, emo: 'neutral'},
  {who: 'john', p: [0.5, 0, 2.0], rot: 2.74, emo: 'compassion'},
  {who: 'andrew', p: [-0.6, 0, 0.7], rot: 2.0, emo: 'neutral'},
];

const raw: Shot[] = [
  {id: 's01_clouds', frames: 110, light: 'STORM', set: 'wild', props: [ARK, ALTAR], desc: 'Hook "Picture dark clouds rolling in over Noah\'s family.": close on Noah under a grey sky, he looks up, worried',
    cam: {pos: [[0, [37.5, 1.35, 8.9]], [110, [37.45, 1.35, 8.4]]], look: [[0, [37.0, 1.6, 5.9]], [110, [37.0, 1.62, 5.9]]], fov: 38},
    cast: [P('noah', 0.0, 1.4, {rot: UP + 0.1, emo: 'neutral', emo2: 'anxious', mix: [[10, 0], [70, 0.8]], headPitch: [[0, 0.1], [60, -0.35]]})], focus: [37.0, 1.6, 5.9], ap: 0.006, blur: 0.012},
  {id: 's02_rain', frames: 89, light: 'STORM', set: 'wild', props: [ARK, ALTAR], cine: {fg: 'grass'}, desc: '"Last time, it rained for forty days.": wide, the family stands small before the ark under the heavy grey sky',
    cam: {pos: [[0, [43.5, 1.2, 17]], [89, [42.8, 1.3, 16.4]]], look: [[0, [34, 3.4, -2]], [89, [34, 3.8, -2]]], fov: 46},
    cast: fam({emo: 'anxious', headPitch: -0.25}), focus: null},
  {id: 's03_genesis', frames: 131, light: 'STORM', set: 'wild', props: [ARK, ALTAR], desc: '"Genesis 9, in the Bible\'s first book. After the flood,": the family stands still, faces lifted to the sky',
    cam: {pos: [[0, [37.8, 1.4, 11.2]], [131, [37.6, 1.45, 10.4]]], look: [[0, [37.0, 1.4, 6.6]], [131, [37.0, 1.5, 6.6]]], fov: 42},
    cast: fam({emo: 'neutral', headPitch: -0.3}), focus: null},
  {id: 's04_covenant', frames: 165, light: 'GOLD', set: 'wild', props: [ARK, ALTAR, beam(37, 0, 5.4), {k: 'pairs', p: [44, 0, 1.0], r: Math.PI}], desc: '"God makes a covenant, a binding promise, with Noah and every living creature. Verse 13:": soft light falls from above on Noah; animals pass behind',
    cam: {pos: [[0, [38.6, 1.15, 10.6]], [165, [38.4, 1.2, 9.8]]], look: [[0, [37.0, 1.75, 5.8]], [165, [37.0, 1.95, 5.8]]], fov: 44},
    cast: [P('noah', 0.0, 1.4, {rot: UP + 0.25, emo: 'reverent' as any, emo2: 'compassion', mix: [[40, 0], [140, 0.5]], headPitch: -0.3, arms: 'down', armTo: 'open', armT: [[60, 0], [100, 0.7]]}), P('noahwife', -1.0, 1.9, {rot: UP + 0.35, emo: 'reverent' as any, headPitch: -0.25})], focus: null, bloom: 0.18},
  {id: 's05_bow', frames: 95, light: 'GOLD', set: 'wild', props: [ARK, ALTAR, BOW([[0, 0], [70, 1]])], desc: 'Genesis 9:13 "I set My rainbow in the cloud,": wide, a rainbow appears in the sky over the ark',
    cam: {pos: [[0, [36.4, 1.3, 1.6]], [95, [36.4, 1.5, 1.0]]], look: [[0, [37, 7, 40]], [95, [37, 9, 40]]], fov: 54},
    cast: fam({emo: 'surprised', headPitch: -0.35}), focus: null, bloom: 0.2},
  {id: 's06_sign', frames: 81, light: 'GOLD', set: 'wild', props: [ARK, ALTAR, BOW()], desc: '"and it shall be for the sign of the covenant between Me and the earth.": close on Noah looking up, wonder turning to joy',
    cam: {pos: [[0, [37.25, 1.3, 7.8]], [81, [37.22, 1.32, 7.5]]], look: [37.0, 1.68, 5.9], fov: 36},
    cast: [P('noah', 0.0, 1.4, {rot: UP + 0.1, emo: 'surprised', emo2: 'joy', mix: [[10, 0], [60, 0.8]], headPitch: -0.3})], focus: [37.0, 1.7, 5.9], ap: 0.006, blur: 0.012, bloom: 0.16},
  {id: 's07_creatures', frames: 126, light: 'GOLD', set: 'wild', props: [ARK, {k: 'pairs', p: [27, 0, 4.2], r: Math.PI}], cine: {fg: 'grass'}, desc: '"Not only for people. For birds, cattle, every living thing.": animals walk two by two across the grass in front of the ark',
    cam: {pos: [[0, [47, 1.3, 15]], [126, [45.5, 1.7, 15]]], look: [[0, [30, 2.4, -2]], [126, [30, 2.6, -2]]], fov: 44}, cast: [], focus: [30, 2.6, -2], ap: 0.003, blur: 0.012},
  {id: 's08_return', frames: 131, light: 'STORM', set: 'wild', props: [ARK, ALTAR, BOW(0.7)], desc: '"When the clouds return, God says He will remember. Verse 15:": grey clouds again, but the rainbow stands in them; the family looks up calmly',
    cam: {pos: [[0, [38.6, 1.4, 2.2]], [131, [38.4, 1.5, 1.6]]], look: [[0, [36, 5.5, 40]], [131, [36, 6.5, 40]]], fov: 54},
    cast: fam({emo: 'compassion', headPitch: -0.3}), focus: null, bloom: 0.14},
  {id: 's09_never', frames: 132, light: 'GOLD', set: 'wild', props: [{k: 'rainbow' as const, p: [12, 0, -34] as V3, s: 0.8, o: 1}, {k: 'grain', p: [10, 0, 12]}, {k: 'tent', p: [14, 0, 6], r: 0.4, s: 1.2}], cine: {fg: 'grass'}, desc: '"...the waters shall never again become a flood to destroy all flesh.": dry, green land and ripe grain under the rainbow, the family tent',
    cam: {pos: [[0, [9.5, 1.25, 7.2]], [132, [11.0, 1.35, 7.0]]], look: [[0, [11, 3.0, -4]], [132, [12.5, 3.4, -4]]], fov: 48}, cast: [], focus: null, bloom: 0.16},
  {id: 's10_remembers', frames: 90, light: 'GOLD', set: 'wild', props: [ARK, ALTAR, BOW(), beam(37, 0, 4.5)], desc: '"Notice who remembers. God does.": low angle, soft light from above falls through the sky beside the rainbow (light only, no figure)',
    cam: {pos: [[0, [40.5, 0.9, 12.5]], [90, [40.2, 1.0, 12.0]]], look: [[0, [36, 3.0, 2]], [90, [36, 4.0, 2]]], fov: 50},
    cast: [], focus: null, bloom: 0.22},
  {id: 's11_paul', frames: 162, light: 'GOLD', set: 'village', desc: '"Paul, an apostle, writes about God\'s promises. Second Corinthians 1, verse 20:": Jesus walks among His disciples in the village street',
    cam: {pos: [[0, [1.2, 1.5, 4.4]], [162, [1.2, 1.55, 3.5]]], look: [[0, [1.2, 1.35, -0.6]], [162, [1.2, 1.45, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [1.2, 0, -1.6]], [162, [1.2, 0, 0.8]]], rot: 0, pose: 'walk', emo: 'love', lin: true} as any, {who: 'peter', p: [[0, [0.3, 0, -2.3]], [162, [0.3, 0, 0.1]]], rot: 0, pose: 'walk', emo: 'neutral', lin: true} as any, {who: 'john', p: [[0, [2.1, 0, -2.2]], [162, [2.1, 0, 0.2]]], rot: 0, pose: 'walk', emo: 'joy', lin: true} as any], focus: null},
  {id: 's12_yes', frames: 110, light: 'GOLD', set: 'village', desc: '2 Corinthians 1:20 "For all the promises of God in Him are Yes,": close on Jesus, one open-hand gesture to the disciples',
    cam: {pos: [[0, [-0.2, 1.62, 1.25]], [110, [-0.05, 1.62, 1.1]]], look: [1.3, 1.58, 0.1], fov: 36},
    cast: [jesus({emo: 'compassion', emo2: 'love', mix: [[10, 0], [70, 0.6]], arms: 'down', armTo: 'open', armT: [[10, 0], [45, 1]]}), ...disciples()], focus: [1.3, 1.6, 0.1], ap: 0.007, blur: 0.014, bloom: 0.12},
  {id: 's13_amen', frames: 100, light: 'GOLD', set: 'village', desc: '"and in Him Amen, to the glory of God through us.": the disciples listen and smile, Jesus in the foreground',
    cam: {pos: [[0, [2.6, 1.55, 1.4]], [100, [2.45, 1.55, 1.25]]], look: [-0.2, 1.45, 1.2], fov: 40},
    cast: [jesus({emo: 'love'}), {who: 'peter', p: [-0.2, 0, 1.5], rot: 2.32, emo: 'joy'}, {who: 'john', p: [0.5, 0, 2.0], rot: 2.74, emo: 'joy'}, {who: 'andrew', p: [-0.6, 0, 0.7], rot: 2.0, emo: 'compassion'}], focus: [-0.1, 1.5, 1.4], ap: 0.005, blur: 0.012},
  {id: 's14_son', frames: 137, light: 'SUNSET', set: 'village', dusk: true, life: false, desc: '"In Jesus, God the Son, every promise of God is Yes.": Jesus at sunset, open arms, slow push in',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [137, [0.0, 1.61, 1.7]]], look: [[0, [1.3, 1.5, 0.1]], [137, [1.3, 1.62, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [80, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
  {id: 's15_end', frames: 104, light: 'GOLD', set: 'wild', props: [ARK, ALTAR, BOW()], desc: 'Closing image (back to the opening sky): the altar in the foreground, the rainbow over the plain (Follow card added in finishing)',
    cam: {pos: [[0, [36.2, 1.0, 1.0]], [104, [36.2, 1.4, 0.4]]], look: [[0, [37, 6, 40]], [104, [37, 8, 40]]], fov: 54}, cast: [], focus: null, bloom: 0.24},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q69: Episode = {id: 'q69', shots, mouth: mouth as any, shapes: shapes as any};

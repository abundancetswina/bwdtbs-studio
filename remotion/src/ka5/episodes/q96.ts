import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q96_mouth.json';
import shapes from './q96_shapes.json';

// Genesis: Abram Lets Lot Choose (Genesis 13:1-18; Philippians 2:6-8). Timings fit q96_segs.json (30 fps). Rig v7 on every shot with people.
// Abram's camp in the hill country (the `wild` set near the origin, tents + flocks); the well-watered Jordan plain = `pasture` + `river`
// far to the east (x = 20-24) seen from the ridge. God the Father only as soft light (`glow`, `beam`), never a figure.
// Abram speaks Genesis 13:9 (Chatterbox oldman). Sodom is never shown. The Jesus shot is an illustration of Philippians 2, not Genesis 13.
const face = (from: V3, to: V3) => Math.atan2(to[0] - from[0], to[2] - from[2]);
const lamb = (x: number, z: number, r: number, s = 1.35) => ({k: 'lamb' as const, p: [x, 0, z] as V3, r, s});
const AB: V3 = [-4.8, 0, 0.4];
const LT: V3 = [-3.4, 0, 0.9];
const CAMP = [{k: 'tent' as const, p: [-7.6, 0, -3.8] as V3, r: 0.3, s: 1.2}, {k: 'tent' as const, p: [-1.4, 0, -4.2] as V3, r: -0.4, s: 1.1}, {k: 'donkey' as const, p: [-9.4, 0, -1.6] as V3}];
const HERD = [lamb(-7.4, -1.2, 0.6), lamb(-6.6, -2.0, 2.2), lamb(-8.2, -0.2, -0.4), lamb(-2.0, -1.0, -2.6), lamb(-1.2, -1.8, 0.9), lamb(-0.6, -0.6, 2.8), lamb(-2.6, -2.4, -0.8)];
const PLAIN = [{k: 'pasture' as const, p: [20, 0, 0] as V3}, {k: 'river' as const, p: [27, 0, 0] as V3, r: Math.PI / 2}, lamb(18.4, -0.6, -0.4), lamb(19.9, 1.1, 2.7)];
const abram = (o: Partial<Act> = {}): Act => ({who: 'abram', p: AB, rot: face(AB, LT), emo: 'neutral', holds: 'staff', ...o} as any);
const lot = (o: Partial<Act> = {}): Act => ({who: 'lot', p: LT, rot: face(LT, AB), emo: 'neutral', ...o} as any);

const raw: Shot[] = [
  {id: 's01_hook', frames: 70, light: 'GOLD', set: 'wild', props: [...CAMP, ...HERD], desc: 'Hook "Abram is about to give away the best land.": close on Abram, grey beard and staff, on the ridge by his camp, looking out over the land',
    cam: {pos: [[0, [-4.05, 1.6, 3.2]], [70, [-4.1, 1.6, 2.95]]], look: [-4.8, 1.6, 0.4], fov: 34},
    cast: [abram({rot: 1.1, emo: 'neutral', emo2: 'confident', mix: [[10, 0], [65, 0.5]]} as any)], focus: [-4.8, 1.7, 0.4], ap: 0.006, blur: 0.012},
  {id: 's02_herds', frames: 70, light: 'GOLD', set: 'wild', props: [...CAMP, ...HERD], cine: {fg: 'grass'}, desc: '"On purpose.": wide, Abram\'s and Lot\'s tents and flocks crowd the hilltop; Abram and his nephew Lot stand among them',
    cam: {pos: [[0, [-4.6, 1.75, 9.6]], [70, [-4.2, 1.8, 9.0]]], look: [-4.4, 1.0, -0.8], fov: 44},
    cast: [abram({rot: 0.3}), lot({rot: -0.3})], focus: null},
  {id: 's03_genesis', frames: 120, light: 'GOLD', set: 'wild', props: [...CAMP, ...HERD], desc: '"Genesis, the Bible\'s first book, chapter 13. Abram and his nephew Lot": Abram and Lot walk side by side between their flocks',
    cam: {pos: [[0, [-4.1, 1.5, 6.2]], [120, [-4.1, 1.55, 5.2]]], look: [[0, [-4.1, 1.3, -0.6]], [120, [-4.1, 1.35, 0.6]]], fov: 40},
    cast: [{who: 'abram', p: [[0, [-4.7, 0, -1.4]], [120, [-4.7, 0, 0.6]]], rot: 0, pose: 'walk', emo: 'neutral', holds: 'staff', lin: true} as any, {who: 'lot', p: [[0, [-3.5, 0, -1.6]], [120, [-3.5, 0, 0.4]]], rot: 0, pose: 'walk', emo: 'neutral', lin: true} as any], focus: null},
  {id: 's04_quarrel', frames: 85, light: 'GOLD', set: 'wild', props: [...CAMP, ...HERD], desc: '"have outgrown the land.": two herdsmen face each other over the crowded grazing, one points, the other throws up his hands',
    cam: {pos: [[0, [-4.6, 1.5, 5.6]], [85, [-4.6, 1.5, 5.1]]], look: [-4.6, 1.3, -1.2], fov: 40},
    cast: [{who: 'villager', p: [-5.3, 0, -1.2], rot: 1.4, emo: 'stern', arms: 'down', armTo: 'point', armT: [[10, 0], [30, 0.9]]} as any, {who: 'servant', p: [-3.9, 0, -1.2], rot: -1.4, emo: 'anxious', arms: 'down', armTo: 'open', armT: [[30, 0], [55, 0.8]]} as any], focus: null},
  {id: 's05_could', frames: 85, light: 'GOLD', set: 'wild', props: [...CAMP], desc: '"Abram could choose first. Verse 9:": over Lot\'s shoulder, Abram, the elder, looks at his nephew and decides',
    cam: {pos: [[0, [-2.6, 1.62, 2.4]], [85, [-2.7, 1.62, 2.2]]], look: [-4.8, 1.6, 0.4], fov: 36},
    cast: [abram({emo: 'neutral', emo2: 'compassion', mix: [[20, 0], [80, 0.6]]} as any), lot()], focus: [-4.8, 1.7, 0.4], ap: 0.006, blur: 0.012},
  {id: 's06_whole', frames: 110, light: 'GOLD', set: 'wild', props: [...CAMP], desc: 'Abram (Genesis 13:9) "Is not the whole land before you? Please separate from me.": close on Abram, one open hand toward the land',
    cam: {pos: [[0, [-4.25, 1.6, 2.4]], [110, [-4.3, 1.6, 2.2]]], look: [-4.8, 1.62, 0.4], fov: 32},
    cast: [abram({rot: face(AB, LT) - 0.35, talk: true, emo: 'compassion', arms: 'down', armTo: 'open', armT: [[15, 0], [45, 0.8], [100, 0.7]]} as any)], focus: [-4.8, 1.7, 0.4], ap: 0.006, blur: 0.012},
  {id: 's07_left', frames: 100, light: 'GOLD', set: 'wild', props: [...CAMP], desc: '"If you take the left, then I will go to the right…": two-shot, Abram points out over the hills; Lot follows his hand',
    cam: {pos: [[0, [-4.1, 1.55, 5.4]], [100, [-4.1, 1.55, 5.0]]], look: [-4.1, 1.45, 0.6], fov: 40},
    cast: [abram({talk: true, emo: 'compassion', arms: 'down', armTo: 'point', armT: [[5, 0], [30, 0.9], [95, 0.9]]} as any), lot({emo: 'surprised', emo2: 'neutral', mix: [[20, 0], [90, 0.5]], headYaw: [[0, 0], [40, 0.4]]} as any)], focus: null},
  {id: 's08_east', frames: 80, light: 'GOLD', set: 'wild', props: [...CAMP], desc: '"Lot looks east. Verse 10:": close on Lot as he turns his head toward the east',
    cam: {pos: [[0, [-2.9, 1.6, 3.0]], [80, [-2.95, 1.6, 2.8]]], look: [-3.4, 1.6, 0.9], fov: 34},
    cast: [lot({rot: [[0, face(LT, AB)], [45, 1.2]], emo: 'neutral', emo2: 'joy', mix: [[30, 0], [75, 0.4]]} as any)], focus: [-3.4, 1.7, 0.9], ap: 0.006, blur: 0.012},
  {id: 's09_plain', frames: 180, light: 'GOLD', set: 'wild', props: PLAIN, cine: {fg: 'rocks'}, desc: 'Genesis 13:10 "And Lot lifted his eyes and saw all the plain of Jordan, that it was well watered everywhere…": from behind Lot on the ridge, the green river plain far below',
    cam: {pos: [[0, [6.8, 2.0, 6.0]], [180, [7.1, 2.0, 5.8]]], look: [[0, [20, 0.9, 0.8]], [180, [21, 0.9, 0.8]]], fov: 46},
    cast: [{who: 'lot', p: [9.9, 0, 5.2], rot: Math.PI / 2 - 0.15, emo: 'joy'} as any], focus: null},
  {id: 's10_goes', frames: 170, light: 'GOLD', set: 'wild', props: [...CAMP, lamb(-1.6, 0.2, Math.PI / 2), lamb(-0.8, 1.1, Math.PI / 2)], desc: '"He pitches his tent as far as Sodom, a wicked city. Abram stays in Canaan.": Lot walks away east with his flock; Abram stays by his tent and watches him go',
    cam: {pos: [[0, [-3.6, 1.7, 10.5]], [170, [-3.4, 1.7, 10.0]]], look: [[0, [-3.9, 1.1, 0.6]], [170, [-3.6, 1.1, 0.6]]], fov: 44},
    cast: [{who: 'lot', p: [[0, [-3.8, 0, 0.6]], [170, [-1.0, 0, 0.6]]], rot: Math.PI / 2, pose: 'walk', emo: 'joy', lin: true} as any, abram({p: [-5.4, 0, 0.8], rot: 1.4, emo: 'neutral', emo2: 'sad', mix: [[60, 0], [160, 0.3]]} as any)], focus: null},
  {id: 's11_look', frames: 145, light: 'SUNSET', set: 'wild', props: [CAMP[0]], glow: [[0, 0.1], [60, 0.4]], desc: '"Then the LORD tells Abram to look in every direction. Verse 15:": evening, Abram alone; soft light from above; he lifts his eyes and turns his head across the land (God only as light)',
    cam: {pos: [[0, [-4.15, 1.58, 2.9]], [145, [-4.2, 1.58, 2.65]]], look: [-4.8, 1.62, 0.4], fov: 34},
    cast: [abram({rot: 0.2, emo: 'reverent' as any, emo2: 'surprised', mix: [[0, 0.3], [60, 0]], headPitch: [[0, 0.1], [40, -0.2]], headYaw: [[50, 0], [85, 0.5], [120, -0.5], [145, 0]]} as any)], focus: [-4.8, 1.7, 0.4], ap: 0.006, blur: 0.012, bloom: 0.15},
  {id: 's12_land', frames: 150, light: 'SUNSET', set: 'wild', props: [CAMP[0]], glow: 0.4, cine: {fg: 'grass'}, desc: 'Genesis 13:15 "…for all the land which you see I give to you and your descendants forever.": wide, Abram small on the ridge in a beam of soft light, the hills stretching away',
    cam: {pos: [[0, [-4.6, 1.3, 7.0]], [150, [-4.4, 1.4, 6.6]]], look: [[0, [-4.8, 1.5, 0.0]], [150, [-4.8, 1.7, 0.0]]], fov: 44},
    cast: [abram({rot: Math.PI - 0.4, emo: 'joy', headPitch: -0.1} as any)], focus: null},
  {id: 's13_jesus', frames: 175, light: 'GOLD', set: 'village', desc: '"Paul\'s letter to the Philippians, chapter 2, says Jesus, who is God, humbled Himself.": illustration, Jesus bends to offer bread to a beggar in a village street',
    cam: {pos: [[0, [2.0, 1.45, 3.3]], [175, [1.9, 1.45, 2.95]]], look: [1.5, 1.3, 0.2], fov: 38},
    cast: [{who: 'jesus', p: [1.1, 0, 0.2], rot: 1.2, emo: 'compassion', emo2: 'love', mix: [[40, 0], [160, 0.5]], lean: 0.2, arms: 'down', armTo: 'offer', armT: [[25, 0], [70, 0.85]]} as any, {who: 'beggar', p: [2.1, 0, 0.5], rot: -1.6, emo: 'sad', emo2: 'joy', mix: [[70, 0], [160, 0.7]]} as any], focus: [1.5, 1.4, 0.3], ap: 0.006, blur: 0.012, bloom: 0.12},
  {id: 's14_trusted', frames: 150, light: 'SUNSET', set: 'wild', props: [CAMP[0]], desc: '"Lot chose what looked best. Abram trusted the One who gives.": close on Abram at sunset, staff in hand, at peace, a small smile',
    cam: {pos: [[0, [-4.1, 1.6, 3.0]], [150, [-4.15, 1.6, 2.75]]], look: [-4.8, 1.62, 0.4], fov: 34},
    cast: [abram({rot: 0.55, emo: 'confident', emo2: 'joy', mix: [[30, 0], [130, 0.5]]} as any)], focus: [-4.8, 1.7, 0.4], ap: 0.006, blur: 0.012, bloom: 0.15},
  {id: 's15_end', frames: 104, light: 'SUNSET', set: 'wild', props: [...CAMP, ...HERD], desc: 'Closing: wide, Abram\'s camp at sunset, Abram among his flock (Follow card added in finishing)',
    cam: {pos: [[0, [-5.0, 1.7, 10.0]], [104, [-5.0, 1.75, 10.6]]], look: [-4.8, 1.1, -0.6], fov: 44},
    cast: [abram({rot: 0.2, emo: 'joy'} as any)], focus: null},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q96: Episode = {id: 'q96', shots, mouth: mouth as any, shapes: shapes as any};

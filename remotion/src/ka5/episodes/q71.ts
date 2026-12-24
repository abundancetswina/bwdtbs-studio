import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q71_mouth.json';
import shapes from './q71_shapes.json';

// Genesis: Abram, Leave Everything (Genesis 12:1-9; Galatians 3:8, 14, 16). Timings fit q71_segs.json (30 fps). Rig v7 on every shot with people.
// Haran = the `village` set; the journey to Canaan and the altar = the `wild` set. God the Father only as soft light from above (`beam`, `glow`),
// never a figure. New cast (24 Dec 2026): abram, sarai, lot (Genesis 12:4-5; no earlier episode had them). Abram has no spoken lines.
// "families of the earth" over village families and the Jesus shots are illustrations of the narration, not scenes from Genesis 12.
const beam = (x: number, z: number) => ({k: 'beam' as const, p: [x, 0, z] as V3});
const walkX = (who: string, x0: number, x1: number, z: number, n: number, o: Partial<Act> = {}): Act => ({who, p: [[0, [x0, 0, z]], [n, [x1, 0, z]]], rot: x1 > x0 ? Math.PI / 2 : -Math.PI / 2, pose: 'walk', emo: 'neutral', lin: true, ...o} as any);
const walkZ = (who: string, x: number, z0: number, z1: number, n: number, o: Partial<Act> = {}): Act => ({who, p: [[0, [x, 0, z0]], [n, [x, 0, z1]]], rot: z1 > z0 ? 0 : Math.PI, pose: 'walk', emo: 'neutral', lin: true, ...o} as any);
const abram = (o: Partial<Act> = {}): Act => ({who: 'abram', p: [1.2, 0, 0.2], rot: 0, emo: 'neutral', holds: 'staff', ...o} as any);
const AL: V3 = [3.0, 0, -1.6];
const CAMP = [{k: 'tent' as const, p: [-0.8, 0, -3.6] as V3, r: 0.3, s: 1.2}, {k: 'donkey' as const, p: [5.6, 0, -3.2] as V3}];

const raw: Shot[] = [
  {id: 's01_abram', frames: 75, light: 'GOLD', set: 'village', desc: 'Hook "Abram is seventy-five.": close on Abram, an old man with a grey beard and staff, standing in his town street, looking down the road',
    cam: {pos: [[0, [1.75, 1.6, 3.1]], [75, [1.7, 1.6, 2.85]]], look: [1.2, 1.55, 0.2], fov: 34},
    cast: [abram({rot: 0.25, emo: 'neutral', emo2: 'anxious', mix: [[20, 0], [70, 0.5]], headYaw: [[0, 0], [50, 0.25]]} as any)], focus: [1.2, 1.65, 0.2], ap: 0.006, blur: 0.012},
  {id: 's02_home', frames: 65, light: 'GOLD', set: 'village', desc: '"He\'s about to leave everything he knows.": wider, Abram in his street; Sarai at his side, neighbours passing by',
    cam: {pos: [[0, [1.0, 1.55, 4.6]], [65, [1.1, 1.58, 4.2]]], look: [1.0, 1.25, -0.4], fov: 42},
    cast: [abram({rot: -0.3, emo: 'sad', headPitch: 0.1}), {who: 'sarai', p: [0.2, 0, -0.2], rot: 0.6, emo: 'neutral'}, walkX('villager', -2.5, 0.0, -2.2, 65), walkX('villwoman', 4.2, 2.6, -2.6, 65)], focus: null},
  {id: 's03_haran', frames: 140, light: 'GOLD', set: 'village', desc: '"Genesis, the Bible\'s first book, chapter 12. Abram lives in Haran, in Mesopotamia.": Abram walks through the town of Haran with Sarai and his nephew Lot',
    cam: {pos: [[0, [1.2, 1.5, 4.6]], [140, [1.2, 1.55, 3.8]]], look: [[0, [1.2, 1.25, -0.6]], [140, [1.2, 1.3, 0.3]]], fov: 40},
    cast: [walkZ('abram', 1.2, -2.2, 0.0, 140, {emo: 'neutral', holds: 'staff'} as any), walkZ('sarai', 0.3, -2.5, -0.3, 140, {emo: 'joy'}), walkZ('lot', 2.1, -2.6, -0.4, 140, {emo: 'neutral'}), {who: 'elder', p: [-1.0, 0, 0.6], rot: 1.4, emo: 'joy'}], focus: null},
  {id: 's04_speaks', frames: 125, light: 'SUNSET', set: 'village', dusk: true, life: false, desc: '"Then the LORD speaks. Verse 1:": evening, the street empty; Abram alone, soft light falls from above and he looks up (God only as light)',
    cam: {pos: [[0, [2.6, 1.35, 3.6]], [125, [2.45, 1.4, 3.2]]], look: [1.2, 1.5, -0.4], fov: 40},
    cast: [abram({p: [1.2, 0, -0.4], rot: 0.4, emo: 'surprised', emo2: 'reverent' as any, mix: [[40, 0], [110, 0.7]], headPitch: [[0, 0.1], [60, -0.35]]} as any)], focus: [1.2, 1.6, -0.4], ap: 0.006, blur: 0.012, bloom: 0.08},
  {id: 's05_getout', frames: 95, light: 'SUNSET', set: 'village', dusk: true, life: false, desc: 'Genesis 12:1 "Get out of your country, from your family and from your father\'s house,": close on Abram in the light, listening, still',
    cam: {pos: [[0, [1.6, 1.58, 2.4]], [95, [1.58, 1.58, 2.2]]], look: [1.2, 1.58, -0.4], fov: 32},
    cast: [abram({p: [1.2, 0, -0.4], rot: 0.2, emo: 'reverent' as any, headPitch: -0.2} as any)], focus: [1.2, 1.68, -0.4], ap: 0.006, blur: 0.012, bloom: 0.08},
  {id: 's06_house', frames: 90, light: 'SUNSET', set: 'village', dusk: true, life: false, desc: '"...to a land that I will show you.": Abram turns and looks back at his house, where Sarai and Lot stand at the door',
    cam: {pos: [[0, [2.7, 1.55, 1.7]], [90, [2.6, 1.55, 1.5]]], look: [[0, [1.5, 1.45, -1.0]], [90, [0.9, 1.4, -2.2]]], fov: 44},
    cast: [abram({p: [1.9, 0, -0.3], rot: [[0, 0.2], [45, 2.9]], emo: 'compassion'} as any), {who: 'sarai', p: [0.2, 0, -2.4], rot: 0.9, emo: 'neutral'}, {who: 'lot', p: [1.0, 0, -2.8], rot: 0.6, emo: 'neutral'}], focus: null},
  {id: 's07_where', frames: 90, light: 'GOLD', set: 'wild', cine: {fg: 'rocks'}, desc: '"Notice what\'s missing. God doesn\'t say where.": wide empty plain to the horizon; Abram, small, stands at its edge with his staff',
    cam: {pos: [[0, [0.8, 1.2, 8.5]], [90, [0.6, 1.3, 9.2]]], look: [[0, [2.0, 1.4, -6]], [90, [2.0, 1.6, -6]]], fov: 46},
    cast: [abram({p: [1.6, 0, 0.6], rot: Math.PI, emo: 'neutral'})], focus: null},
  {id: 's08_promise', frames: 80, light: 'GOLD', set: 'wild', glow: 0.5, desc: '"But He does make a promise. Verse 3:": close, Abram turns his face up into the soft light, listening',
    cam: {pos: [[0, [2.2, 1.58, 3.3]], [80, [2.15, 1.58, 3.05]]], look: [1.6, 1.6, 0.6], fov: 34},
    cast: [abram({p: [1.6, 0, 0.6], rot: 0.3, emo: 'reverent' as any, emo2: 'joy', mix: [[30, 0], [75, 0.3]], headPitch: -0.25} as any)], focus: [1.6, 1.7, 0.6], ap: 0.006, blur: 0.012, bloom: 0.2},
  {id: 's09_families', frames: 115, light: 'GOLD', set: 'village', desc: 'Genesis 12:3 "...And in you all the families of the earth shall be blessed.": illustration, families together in a town street, a child runs to a grandfather',
    cam: {pos: [[0, [0.4, 1.45, 4.5]], [115, [1.8, 1.5, 4.3]]], look: [[0, [0.4, 1.2, -0.6]], [115, [1.8, 1.25, -0.6]]], fov: 44},
    cast: [{who: 'elder', p: [-0.4, 0, -0.6], rot: 0.5, emo: 'joy'}, {who: 'child', p: [[0, [1.0, 0, -1.6]], [60, [0.1, 0, -0.8]]], rot: -0.9, pose: 'walk', emo: 'joy', lin: true} as any, {who: 'villwoman', p: [1.6, 0, -1.2], rot: -0.3, emo: 'joy'}, {who: 'villager', p: [2.5, 0, -0.9], rot: -0.6, emo: 'joy'}, {who: 'servant', p: [3.3, 0, -1.6], rot: -0.4, emo: 'neutral', emo2: 'joy', mix: [[30, 0], [90, 0.6]]} as any], focus: null},
  {id: 's10_decide', frames: 55, light: 'GOLD', set: 'village', desc: '"And Abram? Verse 4:": morning; Abram at his door grips his staff and sets his face to the road',
    cam: {pos: [[0, [2.1, 1.5, 2.8]], [55, [2.0, 1.52, 2.6]]], look: [1.2, 1.45, 0.0], fov: 36},
    cast: [abram({p: [1.2, 0, 0.0], rot: 0.5, emo: 'neutral', emo2: 'confident', mix: [[10, 0], [45, 0.8]], headPitch: [[0, 0.2], [35, 0]]} as any)], focus: [1.2, 1.6, 0.0], ap: 0.006, blur: 0.012},
  {id: 's11_departed', frames: 100, light: 'GOLD', set: 'village', desc: 'Genesis 12:4 "So Abram departed as the LORD had spoken to him...": Abram walks down the street toward camera with his staff, Sarai and Lot behind him',
    cam: {pos: [[0, [1.2, 1.55, 4.6]], [100, [1.2, 1.55, 4.2]]], look: [[0, [1.2, 1.4, -1.4]], [100, [1.2, 1.45, 0.2]]], fov: 38},
    cast: [walkZ('abram', 1.2, -1.8, 0.6, 100, {emo: 'confident', holds: 'staff'} as any), walkZ('sarai', 0.4, -2.8, -0.4, 100, {emo: 'neutral'}), walkZ('lot', 2.0, -3.0, -0.6, 100, {emo: 'neutral'})], focus: null},
  {id: 's12_caravan', frames: 150, light: 'GOLD', set: 'wild', props: [{k: 'donkey', p: [6.6, 0, 1.0], o: 1}], desc: '"He takes his wife Sarai, his nephew Lot and all they own, and heads for Canaan.": wide, the family walks across the open land with their donkey',
    cam: {pos: [[0, [4.4, 1.5, 11.5]], [150, [8.6, 1.55, 11.5]]], look: [[0, [4.4, 1.2, 1.6]], [150, [8.6, 1.2, 1.6]]], fov: 46},
    cast: [walkX('abram', 5.4, 9.6, 1.6, 150, {emo: 'confident', holds: 'staff'} as any), walkX('sarai', 3.6, 7.8, 2.2, 150, {emo: 'neutral'}), walkX('lot', 2.4, 6.6, 1.3, 150, {emo: 'neutral'})], focus: null},
  {id: 's13_land', frames: 70, light: 'GOLD', set: 'wild', props: [...CAMP], glow: 0.4, desc: '"There the LORD promises the land to his descendants.": in Canaan, Abram stands by his tent and looks out over the land in soft light',
    cam: {pos: [[0, [3.4, 1.55, 3.6]], [70, [3.2, 1.6, 3.3]]], look: [1.6, 1.55, 0.6], fov: 40},
    cast: [abram({p: [1.6, 0, 0.6], rot: 0.9, emo: 'joy', emo2: 'reverent' as any, mix: [[20, 0], [65, 0.5]]} as any)], focus: [1.6, 1.6, 0.6], ap: 0.006, blur: 0.012, bloom: 0.16},
  {id: 's14_altar', frames: 75, light: 'GOLD', set: 'wild', props: [{k: 'altar', p: AL}, ...CAMP], glow: 0.4, desc: '"Abram builds an altar.": Abram kneels at a low stone altar he has built, hands together in prayer',
    cam: {pos: [[0, [2.2, 1.2, -3.9]], [75, [2.3, 1.2, -3.6]]], look: [3.3, 0.9, -1.0], fov: 40},
    cast: [{who: 'abram', p: [3.5, 0, -0.75], rot: Math.PI + 0.5, pose: 'kneel', emo: 'reverent' as any, arms: 'pray', headPitch: 0.15} as any], focus: [3.3, 1.0, -1.1], ap: 0.006, blur: 0.012, bloom: 0.18},
  {id: 's15_paul', frames: 140, light: 'GOLD', set: 'village', desc: '"In Galatians 3, Paul says this promise points to Jesus Christ.": illustration, Jesus walks among His disciples in a village street',
    cam: {pos: [[0, [1.2, 1.5, 4.4]], [140, [1.2, 1.55, 3.6]]], look: [[0, [1.2, 1.35, -0.6]], [140, [1.2, 1.45, 0.4]]], fov: 40},
    cast: [walkZ('jesus', 1.2, -1.6, 0.6, 140, {emo: 'love'}), walkZ('peter', 0.3, -2.3, -0.1, 140), walkZ('john', 2.1, -2.2, 0.0, 140, {emo: 'joy'})], focus: null},
  {id: 's16_nations', frames: 138, light: 'GOLD', set: 'village', desc: '"Jesus is God the Son, and through Him, the blessing reaches every nation.": Jesus welcomes people of every age around Him, one open-hand gesture',
    cam: {pos: [[0, [1.5, 1.6, 3.6]], [138, [1.45, 1.6, 3.2]]], look: [1.2, 1.45, 0.2], fov: 40},
    cast: [{who: 'jesus', p: [1.2, 0, 0.2], rot: 0.15, emo: 'love', arms: 'down', armTo: 'open', armT: [[20, 0], [60, 0.8]]} as any, {who: 'child', p: [0.3, 0, 0.7], rot: 2.4, emo: 'joy'}, {who: 'villwoman', p: [2.2, 0, 0.6], rot: -2.2, emo: 'joy'}, {who: 'elder', p: [2.5, 0, -0.4], rot: -1.8, emo: 'compassion'}], focus: [1.2, 1.6, 0.2], ap: 0.006, blur: 0.012, bloom: 0.14},
  {id: 's17_who', frames: 97, light: 'SUNSET', set: 'wild', desc: '"Abram didn\'t know where. He knew who.": close, Abram on the road at sunset, staff in hand, calm, looking ahead',
    cam: {pos: [[0, [2.5, 1.6, 3.3]], [97, [2.4, 1.6, 3.05]]], look: [1.6, 1.58, 0.6], fov: 34},
    cast: [abram({p: [1.6, 0, 0.6], rot: 0.55, emo: 'confident', emo2: 'joy', mix: [[30, 0], [90, 0.5]]} as any)], focus: [1.6, 1.68, 0.6], ap: 0.006, blur: 0.012, bloom: 0.15},
  {id: 's18_end', frames: 130, light: 'SUNSET', set: 'wild', props: [{k: 'donkey', p: [6.6, 0, 1.0], o: 1}], desc: 'Closing: wide, the family walks on toward the sunset (Follow card added in finishing)',
    cam: {pos: [[0, [6.0, 1.6, 12.5]], [130, [8.4, 1.65, 12.5]]], look: [[0, [6.0, 1.3, 1.6]], [130, [8.4, 1.3, 1.6]]], fov: 46},
    cast: [walkX('abram', 5.4, 8.8, 1.6, 130, {emo: 'confident', holds: 'staff'} as any), walkX('sarai', 3.6, 7.0, 2.2, 130), walkX('lot', 2.4, 5.8, 1.3, 130)], focus: null},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q71: Episode = {id: 'q71', shots, mouth: mouth as any, shapes: shapes as any};

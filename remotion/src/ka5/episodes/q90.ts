import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q90_mouth.json';
import shapes from './q90_shapes.json';

// Two responses to one King (Matthew 2:1-12). Timings fit q90_segs.json (30 fps). Rig v7 on every shot with people.
// Three wise men appear on screen but the narration never gives a number (Matthew gives none). They find the young Child in a house (2:11), not a manger.
// Herod's intent (2:13, 2:16) is only shown as a hard face, never violence. Opening and present-day part (classroom) are modern; the narrator
// introduces the modern part ("Now, today"). Sipho (learner) and Thandi (learnergirl) are fictional; Jesus has no modern lines.
const STAR = (x: number, y: number, z: number, s = 2.4) => ({k: 'star' as const, p: [x, y, z] as V3, s});
const sipho = (o: Partial<Act> = {}): Act => ({who: 'learner', p: [2.1, 0, -1.3], rot: 0, pose: 'sit', emo: 'neutral', headPitch: 0.3, ...o});
const thandi = (o: Partial<Act> = {}): Act => ({who: 'learnergirl', p: [0, 0, -1.3], rot: 0, pose: 'sit', emo: 'joy', headPitch: 0.1, ...o});
const walkX = (who: string, x0: number, x1: number, z: number, n: number, o: Partial<Act> = {}): Act => ({who, p: [[0, [x0, 0, z]], [n, [x1, 0, z]]], rot: x1 > x0 ? Math.PI / 2 : -Math.PI / 2, pose: 'walk', emo: 'neutral', lin: true, ...o} as any);
const magiAt = (z: number, o: Partial<Act> = {}): Act[] => [
  {who: 'magi1', p: [-18.0, 0, z], rot: Math.PI, emo: 'confident', ...o}, {who: 'magi2', p: [-19.1, 0, z + 0.4], rot: Math.PI + 0.2, emo: 'neutral', ...o}, {who: 'magi3', p: [-16.9, 0, z + 0.3], rot: Math.PI - 0.2, emo: 'neutral', ...o},
];
const herod = (o: Partial<Act> = {}): Act => ({who: 'herod', p: [-18.4, 0, -0.6], rot: 0.05, emo: 'neutral', ...o});
// the house in Bethlehem (room set): Mary seated by the lamp, the young Child standing at her knee; the wise men kneel before Him
const mary = (o: Partial<Act> = {}): Act => ({who: 'mary', p: [0.3, 0, -1.4], rot: 0.15, pose: 'sit', emo: 'love', headPitch: 0.15, ...o});
const child = (o: Partial<Act> = {}): Act => ({who: 'childjesus', p: [0.9, 0, -1.0], rot: 0.05, emo: 'joy', headPitch: -0.15, ...o});
const kneel = (o: Partial<Act> = {}): Act[] => [
  {who: 'magi1', p: [1.6, 0, 0.5], rot: Math.PI + 0.35, pose: 'kneel', emo: 'reverent' as any, arms: 'pray', headPitch: 0.25, ...o},
  {who: 'magi2', p: [0.0, 0, 0.7], rot: Math.PI - 0.35, pose: 'kneel', emo: 'reverent' as any, arms: 'pray', headPitch: 0.25, ...o},
  {who: 'magi3', p: [2.5, 0, 0.9], rot: Math.PI + 0.55, pose: 'kneel', emo: 'reverent' as any, arms: 'pray', headPitch: 0.25, ...o},
];
const GIFTS = [{k: 'jar' as const, p: [0.4, 0, -0.3] as V3}, {k: 'pot' as const, p: [1.0, 0, -0.35] as V3, s: 0.8}, {k: 'coins' as const, p: [0.7, 0, -0.05] as V3}];

const raw: Shot[] = [
  {id: 's01_captain', frames: 147, light: 'DAY', set: 'classroom', desc: 'Hook "The class captain is announced. It isn\'t Sipho. Hold that thought.": the classroom; Thandi beams at her desk while Sipho, a desk away, looks down',
    cam: {pos: [[0, [3.7, 1.35, -0.5]], [147, [3.5, 1.33, -0.6]]], look: [[0, [0.6, 1.0, -1.4]], [147, [0.6, 1.0, -1.4]]], fov: 44},
    cast: [sipho({emo: 'neutral', emo2: 'sad', mix: [[40, 0], [120, 0.7]], headPitch: [[0, 0.1], [70, 0.45]]}), thandi({rot: 0.3})], focus: null},
  {id: 's02_east', frames: 93, light: 'NIGHT', set: 'wild', props: [STAR(-10, 14, -32, 2.4)], desc: '"Matthew 2. Wise men, star-watchers from the East,": three travellers walk across the desert at night, one bright star in the sky',
    cam: {pos: [[0, [-1.5, 1.3, 7.5]], [93, [-1.2, 1.35, 7.1]]], look: [[0, [-6.5, 2.4, -2]], [93, [-5.5, 2.6, -2]]], fov: 50},
    cast: [walkX('magi1', -6.5, -4.0, -1.0, 93), walkX('magi2', -7.6, -5.1, -1.6, 93), walkX('magi3', -8.5, -6.0, -0.6, 93)], focus: null},
  {id: 's03_jerusalem', frames: 93, light: 'GOLD', set: 'village', desc: '"come to Jerusalem. Verse 2:": the three arrive in a busy street of the city, looking around',
    cam: {pos: [[0, [1.0, 1.55, 4.6]], [93, [1.0, 1.5, 3.9]]], look: [[0, [1.0, 1.35, -0.4]], [93, [1.0, 1.35, 0.4]]], fov: 40},
    cast: [{who: 'magi1', p: [[0, [1.0, 0, -1.8]], [93, [1.0, 0, 0.3]]], rot: 0, pose: 'walk', emo: 'confident', lin: true} as any, {who: 'magi2', p: [[0, [0.1, 0, -2.4]], [93, [0.1, 0, -0.3]]], rot: 0, pose: 'walk', emo: 'neutral', lin: true} as any, {who: 'magi3', p: [[0, [1.9, 0, -2.3]], [93, [1.9, 0, -0.2]]], rot: 0, pose: 'walk', emo: 'joy', lin: true} as any, {who: 'villwoman', p: [-0.9, 0, 1.0], rot: 1.2, emo: 'surprised'}], focus: null},
  {id: 's04_where', frames: 97, light: 'GOLD', set: 'village', desc: 'Matthew 2:2 "...Where is He who has been born King of the Jews?": the first wise man asks a villager, one open-hand gesture',
    cam: {pos: [[0, [-0.7, 1.6, 2.9]], [97, [-0.6, 1.6, 2.6]]], look: [0.6, 1.45, 0.2], fov: 40},
    cast: [{who: 'magi1', p: [1.0, 0, 0.3], rot: -1.2, emo: 'confident', emo2: 'joy', mix: [[20, 0], [80, 0.5]], arms: 'down', armTo: 'open', armT: [[10, 0], [40, 1]]}, {who: 'villager', p: [-0.2, 0, 0.7], rot: 1.9, emo: 'surprised'}, {who: 'magi2', p: [0.9, 0, -0.6], rot: -1.0, emo: 'neutral'}], focus: [1.0, 1.55, 0.3], ap: 0.005, blur: 0.012},
  {id: 's05_star', frames: 97, light: 'GOLD', set: 'village', desc: '"For we have seen His star in the East and have come to worship Him.": close on the old wise man, eyes lifted, joyful',
    cam: {pos: [[0, [1.95, 1.6, 1.15]], [97, [1.85, 1.6, 0.95]]], look: [0.9, 1.58, -0.6], fov: 36},
    cast: [{who: 'magi2', p: [0.9, 0, -0.6], rot: 0.55, emo: 'joy', emo2: 'reverent' as any, mix: [[30, 0], [90, 0.5]], headPitch: [[0, 0], [60, -0.3]]}], focus: [0.9, 1.6, -0.6], ap: 0.007, blur: 0.014},
  {id: 's06_herod', frames: 135, light: 'GOLD', set: 'villa', life: false, desc: '"King Herod, ruler of Judea under Rome, hears it. Verse 3:": Herod\'s court; the king stands before the wise men',
    cam: {pos: [[0, [-15.4, 1.8, 6.4]], [135, [-15.9, 1.7, 5.4]]], look: [[0, [-18.3, 1.3, 0.4]], [135, [-18.4, 1.35, 0.0]]], fov: 38},
    cast: [herod({emo: 'confident', emo2: 'stern', mix: [[60, 0], [120, 0.6]]}), ...magiAt(1.8)], focus: null},
  {id: 's07_troubled', frames: 138, light: 'GOLD', set: 'villa', life: false, desc: 'Matthew 2:3 "When Herod the king heard this, he was troubled, and all Jerusalem with him.": close on Herod, his face tightens',
    cam: {pos: [[0, [-18.0, 1.62, 1.4]], [138, [-18.05, 1.62, 1.15]]], look: [-18.4, 1.62, -0.6], fov: 32},
    cast: [herod({emo: 'surprised', emo2: 'anxious', mix: [[10, 0], [80, 0.8]], gaze: [0.25, 0]})], focus: [-18.4, 1.6, -0.6], ap: 0.006, blur: 0.012},
  {id: 's08_pretend', frames: 98, light: 'GOLD', set: 'villa', life: false, desc: '"He says he wants to worship too. He doesn\'t.": Herod smiles and sends them on with an open hand; as they turn, the smile drops',
    cam: {pos: [[0, [-16.2, 1.7, 3.6]], [98, [-16.4, 1.68, 3.2]]], look: [-18.4, 1.45, -0.3], fov: 36},
    cast: [herod({emo: 'joy', emo2: 'stern', mix: [[50, 0], [75, 1]], arms: 'down', armTo: 'offer', armT: [[5, 0], [30, 1], [55, 1], [75, 0]]}), {who: 'magi1', p: [-17.6, 0, 1.6], rot: [[0, Math.PI], [70, 0.5]], emo: 'neutral'} as any], focus: [-18.4, 1.55, -0.6], ap: 0.005, blur: 0.012},
  {id: 's09_follow', frames: 157, light: 'NIGHT', set: 'wild', props: [STAR(18, 12, -26, 2.4)], desc: '"Herod sends them to Bethlehem, and the star goes before them to the Child. Verse 11:": at night the three walk on, the star ahead of them',
    cam: {pos: [[0, [4.5, 1.35, 9.5]], [157, [7.2, 1.4, 9.3]]], look: [[0, [8.5, 2.4, 0]], [157, [11.5, 2.8, 0]]], fov: 46},
    cast: [walkX('magi1', 7.5, 11.0, 2.2, 157, {emo: 'joy'}), walkX('magi2', 6.4, 9.9, 1.6, 157, {emo: 'joy'}), walkX('magi3', 5.6, 9.1, 2.6, 157, {emo: 'joy'})], focus: null},
  {id: 's10_house', frames: 70, light: 'NIGHT', set: 'room', lamp: 1.6, desc: 'Matthew 2:11 "...they saw the young Child with Mary His mother,": inside a house by lamplight, Mary sits with the young Child at her knee',
    cam: {pos: [[0, [1.6, 1.3, 2.6]], [70, [1.5, 1.25, 2.2]]], look: [[0, [0.6, 0.85, -1.2]], [70, [0.6, 0.85, -1.2]]], fov: 38},
    cast: [mary(), child()], focus: null},
  {id: 's11_worship', frames: 70, light: 'NIGHT', set: 'room', lamp: 1.6, desc: '"and fell down and worshiped Him.": the three wise men kneel before the Child',
    cam: {pos: [[0, [0.9, 2.3, 3.3]], [70, [0.9, 2.2, 3.0]]], look: [[0, [0.9, 0.6, -0.8]], [70, [0.9, 0.6, -0.8]]], fov: 46},
    cast: [mary(), child({emo: 'joy'}), ...kneel()], focus: null, bloom: 0.15},
  {id: 's12_rival', frames: 70, light: 'SUNSET', set: 'villa', life: false, desc: '"Herod saw a rival.": Herod alone in his court at dusk, cold and hard-faced',
    cam: {pos: [[0, [-16.6, 1.5, 3.2]], [70, [-16.9, 1.5, 2.8]]], look: [-18.4, 1.5, -0.6], fov: 36},
    cast: [herod({emo: 'stern', rot: 0.4, gaze: [0.3, 0]})], focus: [-18.4, 1.55, -0.6], ap: 0.005, blur: 0.012},
  {id: 's13_king', frames: 101, light: 'NIGHT', set: 'room', lamp: 1.7, props: GIFTS, desc: '"They saw a King to worship: Jesus, God the Son.": the gifts lie before the young Child; the wise men kneel, warm light on His face',
    cam: {pos: [[0, [1.0, 1.0, 0.35]], [101, [0.98, 0.98, 0.15]]], look: [[0, [0.8, 0.7, -1.0]], [101, [0.85, 0.72, -1.0]]], fov: 42},
    cast: [mary({emo: 'love'}), child({emo: 'joy', emo2: 'love', mix: [[20, 0], [80, 0.6]]}), ...kneel()], focus: [0.9, 0.7, -1.0], ap: 0.006, blur: 0.012, bloom: 0.22},
  {id: 's14_today', frames: 112, light: 'DAY', set: 'classroom', desc: '"Now, today. Thandi got the badge Sipho wanted.": back in the classroom; Thandi smiles at her desk; Sipho watches her',
    cam: {pos: [[0, [-1.6, 1.35, -0.5]], [112, [-1.45, 1.33, -0.6]]], look: [[0, [1.5, 1.0, -1.4]], [112, [1.5, 1.0, -1.4]]], fov: 44},
    cast: [thandi({emo: 'joy', rot: 0.2}), sipho({rot: -0.4, emo: 'sad', headPitch: 0.1, gaze: [-0.3, 0]})], focus: null},
  {id: 's15_congrats', frames: 52, light: 'DAY', set: 'classroom', desc: 'Sipho: "Congratulations, Captain."',
    cam: {pos: [[0, [1.55, 1.22, 0.4]], [52, [1.58, 1.22, 0.3]]], look: [2.1, 1.12, -1.3], fov: 34},
    cast: [sipho({talk: true, emo: 'compassion', headPitch: 0.05, rot: -0.35, gaze: [-0.3, 0]}), thandi()], focus: [2.1, 1.15, -1.3], ap: 0.006, blur: 0.012},
  {id: 's16_honour', frames: 96, light: 'DAY', set: 'classroom', desc: '"When someone else gets the honour you wanted, what do you do?": wide, the two learners a desk apart; Sipho turns toward Thandi',
    cam: {pos: [[0, [1.05, 1.6, 4.3]], [96, [1.05, 1.55, 3.8]]], look: [[0, [1.05, 0.95, -1.2]], [96, [1.05, 0.95, -1.2]]], fov: 52},
    cast: [sipho({rot: [[0, 0], [40, -0.7]], emo: 'neutral', emo2: 'compassion', mix: [[20, 0], [80, 0.6]], headPitch: 0.1} as any), thandi({rot: [[0, 0], [50, 0.4]]} as any)], focus: null},
  {id: 's17_end', frames: 110, light: 'NIGHT', set: 'wild', props: [STAR(2, 15, -34, 3)], desc: 'Closing image: the one bright star over the quiet desert at night (Follow card added in finishing)',
    cam: {pos: [[0, [0, 1.2, 8]], [110, [0, 1.4, 7]]], look: [[0, [1.5, 6.0, -20]], [110, [1.8, 8.0, -20]]], fov: 46}, cast: [], focus: null, bloom: 0.28},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q90: Episode = {id: 'q90', shots, mouth: mouth as any, shapes: shapes as any};

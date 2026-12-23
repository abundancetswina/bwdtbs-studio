import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q92_mouth.json';
import shapes from './q92_shapes.json';

// What would change look like? (Matthew 3:1-12). Timings fit q92_segs.json (30 fps). Rig v7 on every shot with people.
// Opening and closing are modern (classroom), introduced by the narrator ("Today, in a classroom" / "Back in the classroom").
// Sipho (learner) and Thandi (learnergirl) are fictional; Jesus has no modern lines. John the Baptist (CAST5 baptist) preaches by the
// Jordan (`river` prop in the `wild` set, x 2..46, z 0.8..7.2). New props (23 Dec 2026): 'bag' (school backpack, zip opens with `o`),
// 'charger' (on a desk) and holds: 'charger'. The bread shared in s10 is an illustration of "what you do", not a scene from Matthew.
const RV = {k: 'river' as const, p: [24, 0, 4] as V3, r: Math.PI}; // turned so its trees and reeds stand on the far bank
const JN: V3 = [22, 0, 0.3];
const face = (from: V3, to: V3) => Math.atan2(to[0] - from[0], to[2] - from[2]);
const P = (who: string, x: number, z: number, o: Partial<Act> = {}): Act => { const p: V3 = [x, 0, z]; return {who, p, rot: face(p, JN), emo: 'neutral', ...o}; };
const john = (o: Partial<Act> = {}): Act => ({who: 'baptist', p: JN, rot: Math.PI, emo: 'confident', ...o});
const crowd = (o: Partial<Act> = {}): Act[] => [P('villager', 19.6, -2.6, o), P('villwoman', 20.8, -3.4, o), P('servant', 23.6, -3.0, o), P('beggar', 24.8, -2.2, o), P('peter', 18.6, -1.2, o)];
const leaders = (o: Partial<Act> = {}): Act[] => [P('ruler', 24.8, -3.6, o), P('elder', 26.0, -2.6, o), P('james', 23.8, -4.6, o)];
const BOOK = (x: number, z = -0.72) => ({k: 'book' as const, p: [x, 0.665, z] as V3, s: 0.7});
const BAG = (o: number | [number, number][] = 0) => ({k: 'bag' as const, p: [0.32, 0.665, -0.95] as V3, s: 0.62, o});
const sipho = (o: Partial<Act> = {}): Act => ({who: 'learner', p: [0, 0, -1.3], rot: 0, pose: 'sit', emo: 'neutral', headPitch: 0.2, ...o});
const thandi = (o: Partial<Act> = {}): Act => ({who: 'learnergirl', p: [-2.1, 0, -1.3], rot: 0.2, pose: 'sit', emo: 'neutral', headPitch: 0.15, ...o});
const ROOM = (bag: number | [number, number][] = 0, extra: any[] = []) => [BOOK(-2.1), BOOK(-0.25), BAG(bag), ...extra];

const raw: Shot[] = [
  {id: 's01_sorry', frames: 105, light: 'DAY', set: 'classroom', props: ROOM(), desc: 'Hook "Today, in a classroom, Sipho says sorry for taking Thandi\'s charger.": Sipho turns to Thandi with an awkward apology; she looks at him, unsure',
    cam: {pos: [[0, [3.2, 1.4, 1.6]], [105, [3.0, 1.4, 1.4]]], look: [-1.05, 0.95, -1.3], fov: 46},
    cast: [sipho({rot: [[0, 0], [25, -0.9]], emo: 'anxious', headPitch: 0.15} as any), thandi({rot: [[0, 0.2], [45, 0.9]], emo: 'neutral', emo2: 'stern', mix: [[40, 0], [90, 0.4]]} as any)], focus: null},
  {id: 's02_bag', frames: 100, light: 'DAY', set: 'classroom', props: ROOM(), desc: '"It\'s still in his bag.": close on the closed school bag on Sipho\'s desk; Sipho glances at it',
    cam: {pos: [[0, [1.35, 1.3, 1.0]], [100, [1.3, 1.3, 0.8]]], look: [0.15, 0.95, -1.15], fov: 40},
    cast: [sipho({rot: -0.6, emo: 'anxious', headPitch: [[0, 0.1], [40, 0.45]], gaze: [0.2, -0.2]} as any)], focus: [0.32, 0.85, -0.95], ap: 0.006, blur: 0.012},
  {id: 's03_jordan', frames: 115, light: 'GOLD', set: 'wild', props: [RV], cine: {fg: 'grass'}, desc: '"Matthew 3. In the wilderness of Judea, near the Jordan River,": wide, a crowd gathers on the dry bank of the river in the wilderness',
    cam: {pos: [[0, [16.5, 1.7, -9.5]], [115, [17.5, 1.75, -9.0]]], look: [[0, [22, 1.1, -0.5]], [115, [22, 1.15, -0.5]]], fov: 46},
    cast: [john({arms: 'down', armTo: 'open', armT: [[30, 0], [70, 0.7]]} as any), ...crowd()], focus: null},
  {id: 's04_john', frames: 119, light: 'GOLD', set: 'wild', props: [RV], desc: '"a man named John the Baptist is preaching. Verse 2:": John in camel\'s-hair clothing with a leather belt, speaking to the people',
    cam: {pos: [[0, [21.3, 1.62, -2.6]], [119, [21.4, 1.62, -2.3]]], look: [22, 1.62, 0.3], fov: 38},
    cast: [john({emo: 'confident', talk: false, arms: 'down', armTo: 'gesture', armT: [[30, 0], [60, 0.8], [100, 0.8]]} as any), P('villager', 19.6, -2.6)], focus: [22, 1.65, 0.3], ap: 0.006, blur: 0.012},
  {id: 's05_repent', frames: 100, light: 'GOLD', set: 'wild', props: [RV], desc: 'Matthew 3:2 "Repent, for the kingdom of heaven is at hand!": close on John, arms open, urgent and earnest',
    cam: {pos: [[0, [22.4, 1.55, -1.5]], [100, [22.35, 1.55, -1.25]]], look: [22, 1.7, 0.3], fov: 34},
    cast: [john({emo: 'stern', emo2: 'compassion', mix: [[40, 0], [90, 0.5]], arms: 'down', armTo: 'open', armT: [[0, 0.2], [30, 1]]} as any)], focus: [22, 1.72, 0.3], ap: 0.006, blur: 0.012},
  {id: 's06_turn', frames: 81, light: 'GOLD', set: 'wild', props: [RV], desc: '"Repent means to turn around.": a man who was walking away stops and turns back toward John',
    cam: {pos: [[0, [16.0, 1.5, -6.5]], [81, [16.2, 1.5, -6.2]]], look: [18.6, 1.3, -3.6], fov: 40},
    cast: [{who: 'villager', p: [[0, [17.6, 0, -3.2]], [30, [17.2, 0, -3.9]]], rot: [[0, -2.6], [30, -2.6], [60, 0.7]], pose: 'walk', emo: 'neutral', emo2: 'sad', mix: [[30, 0], [70, 0.4]], lin: true} as any, john()], focus: null},
  {id: 's07_baptized', frames: 85, light: 'GOLD', set: 'wild', props: [RV], desc: '"Crowds confess their sins and are baptized.": at the river\'s edge a man kneels, head bowed; John\'s hand on his shoulder',
    cam: {pos: [[0, [24.6, 1.45, -2.0]], [85, [24.4, 1.45, -1.8]]], look: [22.4, 1.15, 0.5], fov: 42},
    cast: [john({p: [22.0, 0, 0.6], rot: 2.0, emo: 'compassion', arms: 'down', armTo: 'bless', armT: [[0, 0.5], [30, 0.9]]} as any), {who: 'servant', p: [22.9, 0, 0.4], rot: -1.6, pose: 'kneel', emo: 'reverent' as any, headPitch: 0.5}], focus: [22.5, 1.1, 0.5], ap: 0.006, blur: 0.012},
  {id: 's08_leaders', frames: 142, light: 'GOLD', set: 'wild', props: [RV], desc: '"But to many religious leaders coming to his baptism, John says, verse 8:": three richly dressed leaders walk up to the bank; the crowd parts',
    cam: {pos: [[0, [23.4, 1.6, -0.6]], [142, [23.6, 1.6, -0.9]]], look: [[0, [26.2, 1.3, -6.0]], [142, [24.8, 1.35, -3.6]]], fov: 44},
    cast: [{who: 'ruler', p: [[0, [26.6, 0, -7.0]], [142, [24.4, 0, -3.4]]], rot: -0.55, pose: 'walk', emo: 'confident', lin: true} as any, {who: 'elder', p: [[0, [27.8, 0, -6.2]], [142, [25.6, 0, -2.6]]], rot: -0.55, pose: 'walk', emo: 'neutral', lin: true} as any, {who: 'james', p: [[0, [25.6, 0, -7.8]], [142, [23.4, 0, -4.4]]], rot: -0.55, pose: 'walk', emo: 'neutral', lin: true} as any, john({rot: 2.6}), P('villwoman', 20.8, -3.4)], focus: null},
  {id: 's09_fruit', frames: 86, light: 'GOLD', set: 'wild', props: [RV], desc: 'Matthew 3:8 "Therefore bear fruits worthy of repentance...": over the leaders\' shoulders, John faces them, one hand raised',
    cam: {pos: [[0, [24.4, 1.7, -2.4]], [86, [24.3, 1.7, -2.2]]], look: [22.4, 1.6, 0.0], fov: 40},
    cast: [john({rot: 2.6, emo: 'stern', arms: 'down', armTo: 'gesture', armT: [[0, 0.3], [25, 1]]} as any), ...leaders({emo: 'stern'})], focus: [22.2, 1.65, 0.3], ap: 0.006, blur: 0.012},
  {id: 's10_do', frames: 96, light: 'GOLD', set: 'wild', props: [RV, {k: 'bread', p: [19.0, 0.95, -2.1]}], desc: '"Real turning shows up in what you do.": illustration: a man from the crowd holds out bread to a poor man',
    cam: {pos: [[0, [19.1, 1.45, -5.8]], [96, [19.1, 1.45, -5.4]]], look: [19.1, 1.2, -2.1], fov: 42},
    cast: [{who: 'villager', p: [18.4, 0, -2.2], rot: 1.4, emo: 'compassion', arms: 'down', armTo: 'offer', armT: [[0, 0.2], [30, 1]]} as any, {who: 'beggar', p: [19.8, 0, -2.0], rot: -1.6, emo: 'surprised', emo2: 'joy', mix: [[30, 0], [80, 0.7]]} as any], focus: [19.1, 1.2, -2.1], ap: 0.006, blur: 0.012},
  {id: 's11_points', frames: 132, light: 'GOLD', set: 'wild', props: [RV], desc: '"And John points past himself, to Jesus. Verse 11:": John points along the bank; far off, Jesus walks toward the river',
    cam: {pos: [[0, [19.2, 1.6, -1.8]], [132, [19.0, 1.62, -1.6]]], look: [[0, [22, 1.6, 0.3]], [132, [27, 1.3, -0.6]]], fov: 42},
    cast: [john({rot: 1.4, emo: 'joy', arms: 'down', armTo: 'point', armT: [[10, 0], [40, 1]]} as any), {who: 'jesus', p: [[0, [34, 0, -0.8]], [132, [31.5, 0, -0.8]]], rot: -Math.PI / 2, pose: 'walk', emo: 'compassion', lin: true} as any], focus: null},
  {id: 's12_sandals', frames: 157, light: 'GOLD', set: 'wild', props: [RV], desc: 'Matthew 3:11 "...He who is coming after me is mightier than I, whose sandals I am not worthy to carry.": close on John, humble, eyes lowered',
    cam: {pos: [[0, [22.3, 1.5, -1.4]], [157, [22.25, 1.52, -1.1]]], look: [22, 1.62, 0.3], fov: 34},
    cast: [john({emo: 'reverent' as any, headPitch: [[0, 0.0], [70, 0.35]], arms: 'down', armTo: 'heart', armT: [[40, 0], [90, 0.9]]} as any)], focus: [22, 1.65, 0.3], ap: 0.006, blur: 0.012, bloom: 0.1},
  {id: 's13_coming', frames: 133, light: 'GOLD', set: 'wild', props: [RV], desc: '"Jesus, God the Son, is the One who is coming.": Jesus walks along the riverbank toward camera in warm light',
    cam: {pos: [[0, [26.0, 1.55, -3.2]], [133, [25.6, 1.55, -3.0]]], look: [[0, [30.5, 1.5, -0.8]], [133, [28.4, 1.55, -0.8]]], fov: 36},
    cast: [{who: 'jesus', p: [[0, [31.2, 0, -0.8]], [133, [28.6, 0, -0.8]]], rot: -Math.PI / 2 + 0.25, pose: 'walk', emo: 'compassion', emo2: 'love', mix: [[30, 0], [100, 0.5]], lin: true} as any], focus: [29.5, 1.6, -0.8], ap: 0.006, blur: 0.012, bloom: 0.16},
  {id: 's14_unzip', frames: 99, light: 'DAY', set: 'classroom', props: ROOM([[20, 0], [75, 1]]), desc: '"Back in the classroom, Sipho unzips his bag.": close on the bag on Sipho\'s desk as the zip opens; Sipho reaches in',
    cam: {pos: [[0, [1.35, 1.3, 0.9]], [99, [1.3, 1.28, 0.7]]], look: [0.15, 0.92, -1.15], fov: 40},
    cast: [sipho({rot: 0.3, emo: 'neutral', headPitch: 0.45, arms: 'down', armTo: 'reach', armT: [[10, 0], [60, 0.8]]} as any)], focus: [0.32, 0.88, -0.95], ap: 0.006, blur: 0.012},
  {id: 's15_here', frames: 129, light: 'DAY', set: 'classroom', props: ROOM(1), desc: 'Sipho: "Here. I\'m sorry. It was in here the whole time." He turns and holds the charger out to Thandi',
    cam: {pos: [[0, [-0.45, 1.25, 0.55]], [129, [-0.5, 1.25, 0.4]]], look: [-0.3, 1.12, -1.3], fov: 38},
    cast: [sipho({talk: true, rot: -0.9, emo: 'anxious', emo2: 'compassion', mix: [[20, 0], [80, 0.6]], headPitch: 0.05, holds: 'charger', arms: 'down', armTo: 'offer', armT: [[0, 0.2], [25, 0.9]]} as any), thandi({rot: 0.9, emo: 'surprised', emo2: 'joy', mix: [[60, 0], [120, 0.6]]} as any)], focus: [-0.3, 1.12, -1.3], ap: 0.006, blur: 0.012},
  {id: 's16_question', frames: 59, light: 'DAY', set: 'classroom', props: ROOM(1, [{k: 'charger', p: [-2.0, 0.665, -0.85]}]), desc: '"What is still in your bag?": close on Thandi, the charger back on her desk; she gives a small smile',
    cam: {pos: [[0, [-1.75, 1.2, 0.3]], [59, [-1.78, 1.2, 0.15]]], look: [-2.1, 1.08, -1.3], fov: 36},
    cast: [thandi({rot: 0.6, emo: 'joy', headPitch: 0.1})], focus: [-2.1, 1.1, -1.3], ap: 0.006, blur: 0.012},
  {id: 's17_end', frames: 96, light: 'DAY', set: 'classroom', props: ROOM(1, [{k: 'charger', p: [-2.0, 0.665, -0.85]}]), desc: 'Closing (back to the opening): wide, Sipho and Thandi at their desks, the bag open (Follow card added in finishing)',
    cam: {pos: [[0, [3.7, 1.55, 2.3]], [96, [3.5, 1.55, 2.0]]], look: [[0, [-1.05, 0.95, -1.3]], [96, [-1.05, 0.95, -1.3]]], fov: 46},
    cast: [sipho({rot: -0.5, emo: 'joy', headPitch: 0.1}), thandi({rot: 0.6, emo: 'joy'})], focus: null},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q92: Episode = {id: 'q92', shots, mouth: mouth as any, shapes: shapes as any};

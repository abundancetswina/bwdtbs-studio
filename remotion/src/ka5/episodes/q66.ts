import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q66_mouth.json';

// Genesis: The First Promise (Genesis 3:15; Galatians 4:4). Timings fit q66_segs.json (30 fps).
// God the Father is only ever soft light (Eden `glow`); the serpent is only an animal; the cross is empty and far away.
const PI = Math.PI;
const T: V3 = [1.2, 0, 0.6];
const TREE = [{k: 'tree' as const, p: T}, {k: 'serpent' as const, p: T, s: 1.15}];
const H: V3 = [1.94, 1.63, 1.03];            // serpent head
const E: V3 = [2.9, 0, 2.1];
const A: V3 = [3.75, 0, 1.7];
const eve = (o: Partial<Act> = {}): Act => ({who: 'eve', p: E, rot: -2.4, emo: 'neutral', ...o});
const adam = (o: Partial<Act> = {}): Act => ({who: 'adam', p: A, rot: -1.7, emo: 'neutral', ...o});
const OPEN = [{k: 'stone' as const, p: [62.8, 0, -3.1] as V3, r: -0.15}];
const CRIB = [{k: 'manger' as const, p: [5.15, 0, -0.55] as V3}, {k: 'bundle' as const, p: [5.12, 0.42, -0.5] as V3}];

const shots: Shot[] = [
  {id: 's01_snake', frames: 106, light: 'GOLD', set: 'eden', props: TREE, glow: [[0, 0.5], [106, 1]], desc: 'Hook "The Bible\'s first good news was spoken to a snake": the serpent on the tree, light falling into the garden behind it',
    cam: {pos: [[0, [2.95, 1.5, 4.0]], [106, [2.7, 1.58, 2.75]]], look: [[0, [1.75, 1.8, 0.8]], [106, [1.88, 1.75, 0.95]]], fov: 38}, cast: [], focus: null},
  {id: 's02_lied', frames: 74, light: 'DAY', set: 'eden', props: TREE, desc: '"In the garden of Eden, a serpent lied": Eve listens to the serpent on the tree',
    cam: {pos: [[0, [1.1, 1.6, 8.0]], [74, [1.2, 1.6, 7.4]]], look: [[0, [2.45, 1.45, 1.6]], [74, [2.45, 1.45, 1.6]]], fov: 40},
    cast: [eve({emo: 'surprised'})], focus: null},
  {id: 's03_ate', frames: 90, light: 'SUNSET', set: 'eden', props: TREE, desc: '"Adam and Eve ate the fruit God had forbidden": the two beside the tree, heads low',
    cam: {pos: [[0, [4.7, 1.6, 6.2]], [90, [4.5, 1.6, 5.6]]], look: [[0, [3.3, 1.3, 1.9]], [90, [3.3, 1.3, 1.9]]], fov: 38},
    cast: [eve({rot: 0.7, emo: 'neutral', emo2: 'sad', mix: [[5, 0], [45, 1]], headPitch: [[5, 0], [60, 0.25]]}), adam({rot: 0.1, emo: 'neutral', emo2: 'sad', mix: [[15, 0], [55, 1]], headPitch: [[15, 0], [70, 0.25]]})], focus: null},
  {id: 's04_before', frames: 78, light: 'GOLD', set: 'eden', props: TREE, glow: [[0, 0.2], [78, 1]], desc: '"Before God sends them out": Adam and Eve on their knees as light fills the garden (no figure)',
    cam: {pos: [[0, [3.0, 2.6, 9.8]], [78, [3.0, 2.1, 8.8]]], look: [[0, [3.05, 1.3, 1]], [78, [3.05, 1.2, 1]]], fov: 42},
    cast: [eve({pose: 'kneel', rot: 0.3, emo: 'sad', arms: 'clutch', headPitch: 0.2}), adam({p: [4.0, 0, 1.9], pose: 'kneel', rot: -0.2, emo: 'sad', arms: 'clutch', headPitch: 0.2})], focus: null},
  {id: 's05_turns', frames: 74, light: 'GOLD', set: 'eden', props: TREE, glow: 1, desc: '"He turns to the serpent. Genesis 3, verse 15": the serpent lifts its head in the light',
    cam: {pos: [[0, [0.4, 1.3, 4.3]], [74, [0.9, 1.45, 3.3]]], look: [[0, [1.5, 1.5, 0.9]], [74, [1.8, 1.6, 1.0]]], fov: 36}, cast: [], focus: null},
  {id: 's06_enmity', frames: 88, light: 'SUNSET', set: 'eden', props: TREE, glow: 0.6, desc: 'Genesis 3:15 "I will put enmity Between you and the woman": Eve steps back from the serpent',
    cam: {pos: [[0, [3.9, 1.65, 4.7]], [88, [4.1, 1.65, 4.9]]], look: [[0, [2.3, 1.5, 1.5]], [88, [2.5, 1.5, 1.6]]], fov: 38},
    cast: [eve({p: [[0, [2.75, 0, 2.0]], [60, [3.15, 0, 2.3]]], emo: 'anxious', arms: [[0, 'down'], [20, 'clutch']]})], focus: null},
  {id: 's07_seed', frames: 69, light: 'GOLD', set: 'village', life: false, desc: '"And between your seed and her Seed": a mother and her child, generations later',
    cam: {pos: [[0, [0.4, 1.3, 4.7]], [69, [0.3, 1.2, 4.2]]], look: [[0, [0.2, 1.0, 0.4]], [69, [0.2, 0.98, 0.4]]], fov: 38},
    cast: [{who: 'villwoman', p: [-0.15, 0, 0.3], rot: 0.5, emo: 'love', headPitch: 0.2, arms: 'offer'}, {who: 'child', p: [0.6, 0, 0.6], rot: -0.4, emo: 'joy'}], focus: null},
  {id: 's08_heel', frames: 117, light: 'SUNSET', set: 'wild', desc: '"He shall bruise your head, And you shall bruise His heel": low to the ground, Jesus\' sandalled feet walking toward us',
    cam: {pos: [[0, [21.0, 0.3, 4.6]], [117, [20.9, 0.4, 4.2]]], look: [[0, [20.1, 0.62, -1.0]], [117, [20.1, 0.95, 0.6]]], fov: 36},
    cast: [{who: 'jesus', p: [[0, [19.7, 0, -2.6]], [117, [20.2, 0, 0.9]]], rot: 0.15, pose: 'walk', emo: 'confident'}], focus: null},
  {id: 's09_hostility', frames: 60, light: 'SUNSET', set: 'eden', props: TREE, desc: '"Enmity means hostility": close on the serpent, tongue flicking',
    cam: {pos: [[0, [2.75, 1.72, 2.6]], [60, [2.5, 1.69, 2.05]]], look: H, fov: 34}, cast: [], focus: H, ap: 0.008, blur: 0.016},
  {id: 's10_coming', frames: 63, light: 'GOLD', set: 'wild', desc: '"And someone is coming to win": far off, one figure walks toward us out of the wilderness',
    cam: {pos: [[0, [20.6, 1.0, 5.4]], [63, [20.5, 1.1, 4.8]]], look: [[0, [20.1, 1.5, -4]], [63, [20.1, 1.5, -4]]], fov: 34},
    cast: [{who: 'jesus', p: [[0, [19.8, 0, -5.0]], [63, [20.0, 0, -3.2]]], rot: 0.1, pose: 'walk', emo: 'confident'}], focus: null, bloom: 0.2},
  {id: 's11_read', frames: 126, light: 'NIGHT', set: 'room', lamp: 1.5, desc: '"Christians have long read this as the first promise of Jesus": believers kneel around the book by lamplight',
    cam: {pos: [[0, [1.3, 1.6, 5.6]], [126, [1.32, 1.45, 4.8]]], look: [[0, [1.32, 0.9, -1.6]], [126, [1.32, 0.85, -1.6]]], fov: 40},
    cast: [{who: 'elder', p: [0.45, 0, -1.35], rot: 1.0, pose: 'kneel', emo: 'compassion', headPitch: 0.25, arms: [[0, 'down'], [40, 'gesture']]}, {who: 'ruth', p: [2.2, 0, -1.2], rot: -1.0, pose: 'kneel', emo: 'surprised', emo2: 'joy', mix: [[40, 0], [90, 1]], headPitch: 0.2}], focus: null},
  {id: 's12_paul', frames: 125, light: 'NIGHT', set: 'room', lamp: 1.2, props: [{k: 'note', p: [1.34, 0.37, -1.6], s: 1.7, r: 0.15}], desc: '"Centuries later, the apostle Paul writes in Galatians 4": the letter on the table by the lamp',
    cam: {pos: [[0, [2.3, 1.3, 0.9]], [125, [1.9, 1.15, 0.2]]], look: [[0, [1.3, 0.5, -1.7]], [125, [1.35, 0.42, -1.65]]], fov: 36}, cast: [], focus: null},
  {id: 's13_born', frames: 94, light: 'SUNSET', dusk: true, life: false, props: CRIB, desc: 'Galatians 4:4 "God sent forth His Son, born of a woman": Mary kneels by the manger at nightfall, the donkey beside her',
    cam: {pos: [[0, [4.6, 1.4, 3.9]], [94, [4.65, 1.3, 3.2]]], look: [[0, [4.66, 0.95, -0.6]], [94, [4.66, 0.85, -0.6]]], fov: 36},
    cast: [{who: 'villwoman', p: [4.25, 0, -0.75], rot: 0.95, pose: 'kneel', emo: 'love', headPitch: 0.2, arms: 'pray'}], focus: null, bloom: 0.2},
  {id: 's14_baby', frames: 58, light: 'SUNSET', dusk: true, life: false, props: CRIB, desc: '"God the Son became a baby": close on the sleeping child in the straw',
    cam: {pos: [[0, [5.15, 1.3, 1.35]], [58, [5.25, 1.15, 1.05]]], look: [5.28, 0.58, -0.5], fov: 34}, cast: [], focus: null, bloom: 0.2},
  {id: 's15_cross', frames: 58, light: 'SUNSET', set: 'wild', props: [{k: 'cross', p: [20, 0, -8], s: 1.15, r: 0.2}], desc: '"At the cross, He was wounded": an empty cross against the evening sky, far off',
    cam: {pos: [[0, [20.8, 0.8, 4.2]], [58, [20.7, 0.85, 3.4]]], look: [20, 2.5, -8], fov: 34}, cast: [], focus: null, bloom: 0.24},
  {id: 's16_rose', frames: 60, light: 'GOLD', set: 'wild', props: OPEN, desc: '"Then He rose": Jesus alive in the morning light outside the open tomb',
    cam: {pos: [[0, [59.3, 1.45, 4.0]], [60, [59.5, 1.5, 3.3]]], look: [[0, [60.1, 1.5, -1.2]], [60, [60.1, 1.5, -1.2]]], fov: 38},
    cast: [{who: 'jesus', p: [[0, [60.1, 0, -2.0]], [50, [60.1, 0, -1.2]]], rot: -0.15, pose: 'walk', pose2: 'stand', poseT: [[35, 0], [52, 1]], emo: 'love', arms: 'down', armTo: 'open', armT: [[20, 0], [52, 1]]}], focus: null, bloom: 0.28},
  {id: 's17_worst', frames: 114, light: 'SUNSET', set: 'eden', props: [TREE[0]], glow: [[0, 0.4], [114, 1]], desc: '"On our worst day, God was already promising a rescue": Adam and Eve walk out together, the light still with them',
    cam: {pos: [[0, [-0.6, 1.5, 11.6]], [114, [-0.4, 2.2, 12.4]]], look: [[0, [0.6, 1.5, 3]], [114, [0.9, 1.7, 2]]], fov: 40},
    cast: [adam({p: [[0, [1.0, 0, 4.2]], [114, [-0.1, 0, 6.6]]], rot: -0.43, pose: 'walk', emo: 'sad', headPitch: 0.2}), eve({p: [[0, [1.8, 0, 4.0]], [114, [0.7, 0, 6.4]]], rot: -0.43, pose: 'walk', emo: 'sad', emo2: 'neutral', mix: [[40, 0], [100, 1]], headPitch: 0.1, fo: 8})], focus: null},
  {id: 's18_which', frames: 68, light: 'GOLD', set: 'village', life: false, desc: '"Which promise of God do you need today?": Jesus holds out His hand to the viewer',
    cam: {pos: [[0, [0.8, 1.2, 3.6]], [68, [0.65, 1.25, 3.1]]], look: [[0, [0.18, 1.42, 0.4]], [68, [0.18, 1.45, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [0, 0, 0.4], rot: 0.25, emo: 'love', arms: 'offer'}], focus: [0, 1.6, 0.4], ap: 0.004, bloom: 0.22},
  {id: 's19_end', frames: 128, light: 'SUNSET', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [128, [0.05, 1.62, 1.55]]], look: [[0, [1.3, 1.5, 0.1]], [128, [1.3, 1.64, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [70, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];

export const Q66: Episode = {id: 'q66', shots, mouth: mouth as any};

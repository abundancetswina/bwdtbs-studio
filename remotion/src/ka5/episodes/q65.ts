import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q65_mouth.json';

// How we all fall short (Genesis 2:16-17; 3:6; Romans 3:23; 6:23). Timings fit q65_segs.json (30 fps).
// Framed imagination ("Picture this"): the viewer's point of view in Eden. No cross shown (no graphic violence); "rose again" = the empty tomb at sunrise.
const PI = Math.PI;
const T: V3 = [1.2, 0, 0.6];
const TREE = [{k: 'tree' as const, p: T}];
const E: V3 = [2.5, 0, 2.3];
const A: V3 = [3.6, 0, 2.0];
const LETTER = [{k: 'note' as const, p: [1.32, 0.365, -1.55] as V3, s: 1.5}];
const JV: V3 = [0, 0, 0.4];
const JW: V3 = [1.5, 0, 1.2];
const crowd: Act[] = [
  {who: 'villager', p: [-1.5, 0, 0.5], rot: 0.2, emo: 'neutral'}, {who: 'villwoman', p: [-0.6, 0, 0.9], rot: 0.1, emo: 'neutral'}, {who: 'elder', p: [0.35, 0, 0.6], rot: -0.1, emo: 'neutral'},
  {who: 'james', p: [1.3, 0, 0.9], rot: -0.2, emo: 'neutral'}, {who: 'child', p: [0.9, 0, 1.6], rot: -0.1, emo: 'neutral'}, {who: 'ruler', p: [-1.0, 0, -0.5], rot: 0.1, emo: 'neutral'},
  {who: 'servant', p: [0.8, 0, -0.5], rot: 0, emo: 'neutral'}, {who: 'beggar', p: [-0.1, 0, 1.7], rot: 0.05, emo: 'neutral'},
];

const shots: Shot[] = [
  {id: 's01_rule', frames: 130, light: 'GOLD', set: 'eden', props: TREE, desc: 'Hook "One rule. In paradise. How long would you last?": push in on the one tree with golden fruit in the middle of the garden',
    cam: {pos: [[0, [1.4, 1.4, 11.5]], [130, [1.3, 1.6, 7.4]]], look: [[0, [1.2, 2.0, 0.6]], [130, [1.2, 2.1, 0.6]]], fov: 42}, cast: [], focus: null},
  {id: 's02_wake', frames: 125, light: 'DAY', set: 'eden', desc: '"Picture this: you wake up in Eden": point of view, rising from the flowers to see the river and the garden',
    cam: {pos: [[0, [-1.0, 0.4, 6.4]], [125, [-1.2, 1.6, 5.2]]], look: [[0, [-1.4, 2.6, -6]], [125, [-2.0, 1.3, -6]]], fov: 46}, cast: [], focus: null},
  {id: 's03_except', frames: 81, light: 'DAY', set: 'eden', props: TREE, desc: '"Every tree is yours, except one.": pan from the red fruit trees across to the one golden tree',
    cam: {pos: [[0, [-0.6, 1.7, 8.4]], [81, [0.3, 1.7, 8.0]]], look: [[0, [-3.2, 2.0, -6]], [58, [1.2, 2.0, 0.6]], [81, [1.2, 2.0, 0.6]]], fov: 42}, cast: [], focus: null},
  {id: 's04_stood', frames: 140, light: 'GOLD', set: 'eden', props: TREE, desc: '"Adam and Eve, the first people, stood there": the two stand before the tree, looking at it',
    cam: {pos: [[0, [5.9, 1.5, 7.6]], [140, [5.4, 1.55, 6.8]]], look: [[0, [2.7, 1.6, 1.6]], [140, [2.65, 1.6, 1.6]]], fov: 42},
    cast: [{who: 'eve', p: E, rot: -2.4, emo: 'neutral', emo2: 'surprised', mix: [[60, 0], [130, 1]]}, {who: 'adam', p: A, rot: -1.5, emo: 'neutral'}], focus: null},
  {id: 's05_took', frames: 67, light: 'SUNSET', set: 'eden', props: TREE, desc: 'Genesis 3:6 "she took of its fruit and ate": Eve reaches out to the tree',
    cam: {pos: [[0, [0.2, 1.5, 5.9]], [67, [0.35, 1.5, 5.4]]], look: [[0, [2.2, 1.6, 2.0]], [67, [2.2, 1.6, 2.0]]], fov: 40},
    cast: [{who: 'eve', p: E, rot: -2.4, emo: 'neutral', headPitch: -0.2, arms: 'down', armTo: 'reach', armT: [[0, 0], [30, 1]]}], focus: [2.4, 1.5, 2.2], ap: 0.003},
  {id: 's06_adam', frames: 78, light: 'SUNSET', set: 'eden', props: TREE, desc: '"Adam ate too. And we\'ve all done it": close on Adam, his face falling',
    cam: {pos: [[0, [3.5, 1.6, 4.1]], [78, [3.5, 1.6, 3.7]]], look: [3.6, 1.55, 2.0], fov: 36},
    cast: [{who: 'adam', p: A, rot: -0.05, emo: 'neutral', emo2: 'sad', mix: [[10, 0], [60, 1]], headPitch: [[10, 0], [70, 0.18]]}], focus: [3.6, 1.6, 2.0], ap: 0.006},
  {id: 's07_wrong', frames: 81, light: 'GOLD', set: 'village', life: false, desc: '"known what\'s right, and chosen wrong": a rich man clutches his coins and turns away from a beggar',
    cam: {pos: [[0, [0.5, 1.35, 4.6]], [81, [0.5, 1.35, 4.2]]], look: [0.45, 1.05, 0.4], fov: 40},
    cast: [{who: 'ruler', p: [0.0, 0, 0.4], rot: [[0, 0.9], [40, -0.6]], holds: 'pouch', emo: 'neutral', emo2: 'stern', mix: [[10, 0], [50, 1]], arms: [[0, 'down'], [25, 'clutch']]},
      {who: 'beggar', p: [1.0, 0, 0.5], rot: -1.1, pose: 'sit', emo: 'sad', holds: 'bowl', arms: 'offer'}], focus: [0.4, 1.2, 0.4], ap: 0.003},
  {id: 's08_paul', frames: 96, light: 'NIGHT', set: 'room', lamp: 0.75, props: LETTER, desc: '"The apostle Paul writes in Romans 3": a letter and book on the table by lamplight',
    cam: {pos: [[0, [-0.1, 1.4, 1.4]], [96, [0.3, 1.25, 0.8]]], look: [[0, [1.3, 0.6, -1.8]], [96, [1.3, 0.5, -1.8]]], fov: 38}, cast: [], focus: null},
  {id: 's09_all', frames: 108, light: 'GOLD', set: 'village', life: false, desc: 'Romans 3:23 "for all have sinned": rising over a crowd of every kind of person',
    cam: {pos: [[0, [2.1, 1.6, 6.2]], [108, [2.1, 2.8, 6.8]]], look: [[0, [0, 1.1, 0.6]], [108, [0, 0.9, 0.6]]], fov: 40}, cast: crowd, focus: null},
  {id: 's10_everyone', frames: 111, light: 'GOLD', set: 'village', life: false, desc: '"The kind neighbor. The preacher. Everyone.": the camera passes face by face along the crowd',
    cam: {pos: [[0, [-1.5, 1.5, 3.5]], [111, [1.2, 1.5, 3.5]]], look: [[0, [-1.2, 1.4, 0.6]], [111, [1.0, 1.4, 0.8]]], fov: 36},
    cast: crowd.filter((c) => c.who !== 'beggar' && c.who !== 'child').map((c) => ({...c, emo: 'sad' as const})), focus: null},
  {id: 's11_hope', frames: 120, light: 'GOLD', set: 'village', life: false, desc: '"But the story doesn\'t end there": Jesus comes walking down the village road toward us',
    cam: {pos: [[0, [0.5, 1.45, 5.0]], [120, [0.4, 1.5, 3.9]]], look: [[0, [-1.5, 1.3, -1.4]], [120, [0, 1.5, 0.2]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [-1.8, 0, -1.6]], [120, [0, 0, 0.3]]], rot: 0.75, pose: 'walk', emo: 'compassion'}], focus: [[0, [-1.8, 1.5, -1.6]], [120, [0, 1.5, 0.3]]], ap: 0.003},
  {id: 's12_wages', frames: 81, light: 'SUNSET', set: 'eden', props: TREE, desc: 'Romans 6:23 "the wages of sin is death": Adam and Eve walk away from the garden, seen from behind',
    cam: {pos: [[0, [3.6, 1.5, 4.6]], [81, [3.8, 1.9, 5.2]]], look: [[0, [-0.2, 1.1, 5.4]], [81, [-1.6, 1.1, 5.7]]], fov: 42},
    cast: [{who: 'adam', p: [[0, [0.4, 0, 5.0]], [81, [-0.8, 0, 5.2]]], rot: -PI / 2, pose: 'walk', emo: 'sad', headPitch: 0.3}, {who: 'eve', p: [[0, [0.6, 0, 5.8]], [81, [-0.6, 0, 6.0]]], rot: -PI / 2, pose: 'walk', emo: 'sad', headPitch: 0.3, fo: 8}], focus: null},
  {id: 's13_gift', frames: 105, light: 'GOLD', set: 'village', life: false, desc: '"but the gift of God is eternal life in Christ Jesus our Lord": close on Jesus, hand held out',
    cam: {pos: [[0, [0.6, 1.6, 3.5]], [105, [0.5, 1.6, 2.9]]], look: [[0, [0.17, 1.45, 0.4]], [105, [0.17, 1.48, 0.4]]], fov: 38},
    cast: [{who: 'jesus', p: JV, rot: 0.2, emo: 'compassion', emo2: 'love', mix: [[0, 0], [70, 1]], arms: 'down', armTo: 'offer', armT: [[5, 0], [45, 1]]}], focus: [0, 1.6, 0.4], ap: 0.006, bloom: 0.2},
  {id: 's14_received', frames: 99, light: 'GOLD', set: 'village', life: false, props: [], desc: '"Wages are earned. A gift is received.": Jesus kneels to the beggar and reaches out; the beggar receives with joy',
    cam: {pos: [[0, [0.6, 1.3, 5.0]], [99, [0.6, 1.25, 4.5]]], look: [[0, [0.52, 0.98, 0.4]], [99, [0.52, 0.95, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [0.0, 0, 0.4], rot: 1.1, pose: 'kneel', emo: 'love', arms: 'offer'}, {who: 'beggar', p: [1.15, 0, 0.5], rot: -1.1, pose: 'sit', emo: 'surprised', emo2: 'joy', mix: [[15, 0], [50, 1]], arms: 'reach'}], focus: [0.5, 1.0, 0.4], ap: 0.003},
  {id: 's15_never', frames: 114, light: 'SUNSET', set: 'wild', desc: '"Jesus, God the Son, never fell short. He died for us": low angle on Jesus at sunset, arms opening (no cross shown)',
    cam: {pos: [[0, [2.4, 0.8, 4.8]], [114, [2.0, 0.95, 3.8]]], look: [[0, [1.5, 1.5, 1.2]], [114, [1.5, 1.6, 1.2]]], fov: 38},
    cast: [{who: 'jesus', p: JW, rot: 0.25, emo: 'love', arms: 'down', armTo: 'open', armT: [[50, 0], [100, 1]]}], focus: [1.5, 1.6, 1.2], ap: 0.004, bloom: 0.28},
  {id: 's16_rose', frames: 50, light: 'GOLD', set: 'wild', props: [{k: 'stone', p: [62.8, 0, -3.1], r: -0.15}], desc: '"and rose again": the empty tomb in the morning, the stone rolled away',
    cam: {pos: [[0, [59.4, 1.7, 8.0]], [50, [59.6, 1.65, 6.8]]], look: [[0, [60.9, 1.7, -3.6]], [50, [60.9, 1.7, -3.6]]], fov: 40}, cast: [], focus: null, bloom: 0.2},
  {id: 's17_reach', frames: 95, light: 'GOLD', set: 'village', life: false, desc: '"the fruit, or His hand?": Jesus holds out His hand toward the viewer',
    cam: {pos: [[0, [0.8, 1.1, 3.5]], [95, [0.65, 1.2, 2.95]]], look: [[0, [0.18, 1.4, 0.4]], [95, [0.18, 1.42, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: JV, rot: 0.25, emo: 'love', arms: 'offer'}], focus: [0, 1.6, 0.4], ap: 0.004, bloom: 0.22},
  {id: 's18_end', frames: 110, light: 'SUNSET', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [110, [0.05, 1.62, 1.55]]], look: [[0, [1.3, 1.5, 0.1]], [110, [1.3, 1.64, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [70, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];

export const Q65: Episode = {id: 'q65', shots, mouth: mouth as any};

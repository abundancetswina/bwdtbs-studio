import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q84_mouth.json';

// Is God real? (Psalm 19:1; Romans 1:20; John 14:8-9), 61.1 s. Timings fit q84_segs.json (30 fps).
// Creation shots use the Eden set (no people; God never shown). John 14 is Jesus' last night: evening in the village with Philip (new CAST5 rig).
const PI = Math.PI;
const J: V3 = [1.3, 0, 0.1];
const PH: V3 = [0.2, 0, 0.6];
const jesus = (o: Partial<Act> = {}): Act => ({who: 'jesus', p: J, rot: -0.74, emo: 'compassion', gaze: [0, 0], headPitch: 0, ...o});
const supper = (o: Partial<Record<'jesus' | 'philip' | 'peter' | 'john', Partial<Act>>> = {}): Act[] => [
  {who: 'jesus', p: J, rot: -1.14, pose: 'sit', emo: 'compassion', ...o.jesus},
  {who: 'philip', p: PH, rot: 2.0, pose: 'sit', emo: 'neutral', ...o.philip},
  {who: 'peter', p: [0.6, 0, -0.6], rot: 0.79, pose: 'sit', emo: 'neutral', ...o.peter},
  {who: 'john', p: [2.2, 0, -0.5], rot: -0.98, pose: 'sit', emo: 'neutral', ...o.john},
];

const shots: Shot[] = [
  {id: 's01_sky', frames: 185, light: 'SUNSET', dusk: true, life: false, desc: 'Hook "our universe had a beginning": crane up from the village roofs into the evening sky',
    cam: {pos: [[0, [-0.5, 1.5, 3.6]], [185, [-0.5, 6.5, 6.5]]], look: [[0, [-0.5, 1.6, -3]], [185, [-0.5, 9, -40]]], fov: 44}, cast: [], focus: null},
  {id: 's02_wonder', frames: 110, light: 'SUNSET', dusk: true, life: false, desc: '"So is God real?": an old man looks up at the sky, wondering',
    cam: {pos: [[0, [0.35, 1.1, 2.5]], [110, [0.35, 1.15, 2.0]]], look: [0.35, 1.5, -0.6], fov: 40},
    cast: [{who: 'elder', p: [0.35, 0, -0.6], rot: 0, holds: 'staff', emo: 'anxious', emo2: 'neutral', mix: [[30, 0], [90, 1]], headPitch: -0.3, gaze: [0, 0.4]}],
    focus: [0.35, 1.5, -0.6], ap: 0.005, bloom: 0.2},
  {id: 's03_heavens', frames: 211, light: 'SUNSET', set: 'eden', desc: 'Psalm 19:1 "The heavens declare the glory of God": crane high over the garden into the sunset sky',
    cam: {pos: [[0, [0, 1.3, 8.5]], [211, [0, 6.5, 13]]], look: [[0, [0, 1.6, -5]], [211, [0, 3.5, -30]]], fov: 44}, cast: [], focus: null, bloom: 0.3},
  {id: 's04_made', frames: 128, light: 'DAY', set: 'eden', desc: 'Romans 1:20 "the things that are made": the river with the ox and donkey',
    cam: {pos: [[0, [0.6, 1.6, 1.6]], [128, [-0.3, 1.5, 0.8]]], look: [[0, [-3.4, 0.7, -5.4]], [128, [-4.0, 0.7, -5.6]]], fov: 44}, cast: [], focus: [-4.2, 0.7, -5.6], ap: 0.003},
  {id: 's05_flowers', frames: 110, light: 'GOLD', set: 'eden', desc: '"His invisible attributes are clearly seen": flowers and butterflies, slow track',
    cam: {pos: [[0, [-1.2, 0.7, 3.6]], [110, [0.4, 0.8, 3.0]]], look: [[0, [-0.4, 0.6, 0.8]], [110, [0.6, 0.7, 0.6]]], fov: 42}, cast: [], focus: null},
  {id: 's06_tree', frames: 114, light: 'GOLD', set: 'eden', desc: '"understood by the things that are made": rise up a fruit tree',
    cam: {pos: [[0, [1.8, 1.2, -2.4]], [114, [2.3, 2.3, -3.2]]], look: [[0, [3.5, 1.6, -7]], [114, [3.5, 2.7, -7]]], fov: 40}, cast: [], focus: [3.5, 2.4, -7], ap: 0.003},
  {id: 's07_evening', frames: 100, light: 'SUNSET', dusk: true, life: false, desc: '"The sky only shows so much. On Jesus\' last night": crane down from the sky to Jesus and His disciples gathered in the evening',
    cam: {pos: [[0, [0.9, 6, 8]], [100, [0.9, 1.7, 4.6]]], look: [[0, [0.9, 6, -30]], [100, [1.1, 0.8, -0.1]]], fov: 44}, cast: supper(), focus: null},
  {id: 's08_gathered', frames: 138, light: 'SUNSET', dusk: true, life: false, desc: '"His disciple Philip asked for more": the group sits with Jesus; Philip leans in',
    cam: {pos: [[0, [0.9, 1.6, 4.4]], [138, [0.8, 1.5, 3.6]]], look: [1.1, 0.85, -0.1], fov: 44},
    cast: supper({philip: {emo: 'anxious', arms: [[0, 'down'], [80, 'reach']]}, john: {emo: 'love'}}), focus: null},
  {id: 's09_philip', frames: 136, light: 'SUNSET', dusk: true, life: false, desc: 'John 14:8 Philip: "Lord, show us the Father": side two-shot, push in on Philip',
    cam: {pos: [[0, [2.1, 1.35, 1.9]], [136, [1.9, 1.3, 1.65]]], look: [0.25, 1.2, 0.6], fov: 40},
    cast: supper({philip: {rot: 1.35, talk: true, emo: 'anxious', arms: 'reach', gaze: [0.3, 0]}}), focus: [0.2, 1.25, 0.6], ap: 0.006},
  {id: 's10_listens', frames: 63, light: 'SUNSET', dusk: true, life: false, desc: '"Verse 9. Jesus answered:": Jesus looks at Philip with love',
    cam: {pos: [[0, [0.5, 1.35, 2.8]], [63, [0.55, 1.35, 2.65]]], look: [1.25, 1.25, 0.1], fov: 38},
    cast: supper({jesus: {emo: 'love'}}), focus: [1.3, 1.25, 0.1], ap: 0.006},
  {id: 's11_seenme', frames: 215, light: 'SUNSET', dusk: true, life: false, desc: '"He who has seen Me has seen the Father": close on Jesus speaking, hand to heart, slow push in',
    cam: {pos: [[0, [0.55, 1.35, 2.65]], [215, [0.75, 1.3, 2.0]]], look: [1.25, 1.25, 0.1], fov: 36},
    cast: supper({jesus: {talk: true, emo: 'compassion', emo2: 'love', mix: [[20, 0], [120, 1]], arms: [[0, 'gesture'], [130, 'heart']]}}), focus: [1.3, 1.25, 0.1], ap: 0.008, bloom: 0.2},
  {id: 's12_touch', frames: 126, light: 'GOLD', life: false, desc: '"He came close enough to touch": people walk past a beggar; Jesus stops and kneels to him',
    cam: {pos: [[0, [0.6, 1.35, 3.8]], [126, [0.2, 1.25, 3.2]]], look: [[0, [-0.2, 0.9, -0.6]], [126, [-0.9, 0.8, -0.8]]], fov: 42},
    cast: [{who: 'beggar', p: [-1.4, 0, -1.2], rot: [[0, 0.3], [70, 0.85]], pose: 'sit', holds: 'bowl', arms: 'reach', emo: 'sad', emo2: 'surprised', mix: [[55, 0], [85, 1]], gaze: [0.4, -0.3]},
      {who: 'villwoman', p: [[0, [0.8, 0, 1.2]], [126, [-3.0, 0, 1.2]]], rot: -PI / 2, pose: 'walk', emo: 'neutral'},
      {who: 'servant', p: [[0, [-3.4, 0, 0.6]], [126, [0.0, 0, 0.6]]], rot: PI / 2, pose: 'walk', emo: 'neutral', fo: 5},
      {who: 'jesus', p: [[0, [2.0, 0, -0.1]], [52, [-0.45, 0, -0.5]]], rot: [[0, -PI / 2], [48, -PI / 2], [68, -2.29]], pose: 'walk', pose2: 'kneel', poseT: [[48, 0], [56, 0.5], [88, 1]],
        arms: [[0, 'down'], [86, 'offer']], emo: 'compassion', headPitch: [[60, 0], [90, 0.15]]}],
    focus: null},
  {id: 's13_look', frames: 90, light: 'GOLD', life: false, desc: '"Look at Jesus.": close on Jesus, slow push in',
    cam: {pos: [[0, [1.55, 1.55, 2.7]], [90, [1.38, 1.6, 2.05]]], look: [1.05, 1.62, 0.4], fov: 34},
    cast: [{who: 'jesus', p: [1.05, 0, 0.4], rot: 0.25, emo: 'love', gaze: [0, 0], arms: [[0, 'down'], [45, 'heart']]}],
    focus: [1.05, 1.62, 0.4], ap: 0.008, blur: 0.016, bloom: 0.16},
  {id: 's14_end', frames: 107, light: 'SUNSET', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [107, [0.05, 1.62, 1.55]]], look: [[0, [1.3, 1.5, 0.1]], [107, [1.3, 1.64, 0.1]]], fov: 36},
    cast: [jesus({arms: [[0, 'open'], [70, 'offer']], emo: 'love'})],
    focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];

export const Q84: Episode = {id: 'q84', shots, mouth: mouth as any};

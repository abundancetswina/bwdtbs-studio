import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q54_mouth.json';

// What is grace, really? Told through Zacchaeus (Luke 19:1-10; Ephesians 2:8-9; Romans 5:8), 58.2 s. Timings fit q54_segs.json (30 fps).
// Village set (Jericho). The sycamore is a 'tree' prop beside the road; Zacchaeus (new CAST5 character, short, rich robe) sits in it.
const PI = Math.PI;
const TZ: V3 = [-2.0, 0, -1.6];
const TREE = [{k: 'tree' as const, p: TZ, s: 1.6}];
const BRANCH = [...TREE, {k: 'branch' as const, p: [-1.45, 2.05, -1.15] as V3}];
const ZT: V3 = [-1.65, 1.75, -1.15];          // Zacchaeus sitting in the tree
const JU: V3 = [-0.9, 0, 0.8];               // Jesus under the tree
const zac = (o: Partial<Act> = {}): Act => ({who: 'zacchaeus', p: [0.4, 0, 0.4], rot: 0.2, emo: 'neutral', ...o});

const shots: Shot[] = [
  {id: 's01_road', frames: 154, light: 'GOLD', props: TREE, desc: 'Hook "Jesus picked the most hated man in town": Jesus walks the Jericho road with Peter, John and the crowd, then slows and looks up',
    cam: {pos: [[0, [-1.6, 1.5, 4.4]], [154, [-0.4, 1.55, 3.9]]], look: [[0, [2.6, 1.45, 0.8]], [120, [-0.9, 1.5, 0.8]], [154, [-1.1, 1.9, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [2.6, 0, 0.8]], [120, [-0.9, 0, 0.8]]], rot: -PI / 2, pose: 'walk', pose2: 'stand', poseT: [[105, 0], [125, 1]], emo: 'compassion', headPitch: [[110, 0], [150, -0.25]]},
      {who: 'peter', p: [[0, [4.0, 0, 0.2]], [130, [0.6, 0, 0.2]]], rot: -PI / 2, pose: 'walk', emo: 'neutral', fo: 9},
      {who: 'john', p: [[0, [4.1, 0, 1.4]], [130, [0.7, 0, 1.4]]], rot: -PI / 2, pose: 'walk', emo: 'joy', fo: 4},
      {who: 'villager', p: [[0, [5.2, 0, 0.9]], [154, [1.9, 0, 0.9]]], rot: -PI / 2, pose: 'walk', emo: 'neutral', fo: 13}],
    focus: [[0, [2.6, 1.5, 0.8]], [154, [-0.9, 1.6, 0.8]]], ap: 0.003},
  {id: 's02_zac', frames: 144, light: 'DAY', props: TREE, desc: '"Zacchaeus, a rich chief tax collector": Zacchaeus in his rich robe with his money pouch; villagers behind glare at him',
    cam: {pos: [[0, [0.9, 1.25, 2.6]], [144, [0.75, 1.3, 2.1]]], look: [0.4, 1.2, 0.4], fov: 36},
    cast: [zac({holds: 'pouch', emo: 'confident', arms: [[0, 'down'], [50, 'clutch']]}),
      {who: 'villwoman', p: [-0.8, 0, -1.0], rot: 0.6, emo: 'stern'}, {who: 'elder', p: [1.7, 0, -1.2], rot: -0.5, emo: 'stern'}],
    focus: [0.4, 1.2, 0.4], ap: 0.006},
  {id: 's03_short', frames: 87, light: 'GOLD', props: TREE, desc: '"Too short to see past the crowd": behind a row of taller villagers, Zacchaeus cannot see',
    cam: {pos: [[0, [0.2, 1.3, 3.8]], [87, [0.0, 1.35, 3.3]]], look: [0.2, 1.3, 0.2], fov: 38},
    cast: [{who: 'villager', p: [-0.6, 0, 0.2], rot: PI, emo: 'neutral'}, {who: 'peter', p: [0.5, 0, 0.1], rot: PI, emo: 'neutral'}, {who: 'andrew', p: [1.5, 0, 0.3], rot: PI, emo: 'neutral'},
      zac({p: [0.1, 0, 1.3], rot: [[0, PI], [60, PI - 0.6]], emo: 'anxious'})],
    focus: [0.1, 1.1, 1.3], ap: 0.005},
  {id: 's04_tree', frames: 83, light: 'GOLD', props: BRANCH, desc: '"he climbed a sycamore tree. Luke 19:5": Zacchaeus sits up in the leaves, peering down at the road',
    cam: {pos: [[0, [-0.6, 1.3, 2.6]], [83, [-0.8, 1.45, 2.2]]], look: [ZT[0], ZT[1] + 0.75, ZT[2]], fov: 38},
    cast: [zac({p: ZT, rot: 0.3, pose: 'sit', emo: 'surprised', headPitch: 0.2})], focus: [ZT[0], ZT[1] + 0.75, ZT[2]], ap: 0.005},
  {id: 's05_comedown', frames: 152, light: 'GOLD', props: TREE, desc: 'Jesus looks up into the tree and calls "Zacchaeus, make haste and come down": from up in the tree, looking down at Jesus',
    cam: {pos: [[0, [-1.4, 2.6, -0.4]], [152, [-1.35, 2.5, -0.1]]], look: [-0.9, 1.5, 0.8], fov: 38},
    cast: [{who: 'jesus', p: JU, rot: PI - 0.3, talk: true, emo: 'compassion', emo2: 'joy', mix: [[30, 0], [120, 1]], headPitch: -0.3, arms: [[0, 'down'], [60, 'open']]}],
    focus: [-0.9, 1.6, 0.8], ap: 0.006},
  {id: 's06_complain', frames: 170, light: 'DAY', props: TREE, desc: '"The crowd complained": villagers shake their heads as Jesus and Zacchaeus walk off together',
    cam: {pos: [[0, [1.6, 1.5, 4.4]], [170, [1.2, 1.55, 3.9]]], look: [[0, [0.8, 1.3, -0.2]], [170, [0.2, 1.3, -0.3]]], fov: 42},
    cast: [{who: 'villwoman', p: [0.9, 0, -1.4], rot: 0.3, emo: 'stern'}, {who: 'elder', p: [1.9, 0, -1.2], rot: -0.2, emo: 'stern'}, {who: 'villager', p: [-0.2, 0, -1.5], rot: 0.4, emo: 'stern'},
      {who: 'jesus', p: [[0, [0.2, 0, -0.1]], [170, [-1.8, 0, -0.1]]], rot: -PI / 2, pose: 'walk', emo: 'joy'},
      zac({p: [[0, [0.9, 0, -0.1]], [170, [-1.1, 0, -0.1]]], rot: -PI / 2, pose: 'walk', emo: 'joy', fo: 6})],
    focus: [[0, [0.6, 1.4, 0]], [170, [0.0, 1.4, -0.4]]], ap: 0.002},
  {id: 's07_together', frames: 130, light: 'GOLD', life: false, desc: 'Ephesians 2:8 "For by grace you have been saved": Jesus and Zacchaeus walk side by side, Zacchaeus looking up at Him',
    cam: {pos: [[0, [-0.4, 1.4, 2.9]], [130, [-0.8, 1.45, 2.4]]], look: [[0, [2.6, 1.3, 0.4]], [130, [1.0, 1.35, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [3.2, 0, 0.2]], [130, [1.1, 0, 0.2]]], rot: -PI / 2, pose: 'walk', emo: 'compassion'},
      zac({p: [[0, [3.4, 0, 0.9]], [130, [1.3, 0, 0.9]]], rot: -PI / 2 + 0.3, pose: 'walk', emo: 'joy', fo: 5})],
    focus: [[0, [3.2, 1.4, 0.5]], [130, [1.1, 1.4, 0.5]]], ap: 0.003},
  {id: 's08_gift', frames: 130, light: 'GOLD', life: false, desc: 'Verses 8-9 "it is the gift of God, not of works": close on Jesus, warm and kind, slow push in',
    cam: {pos: [[0, [1.55, 1.55, 2.7]], [130, [1.4, 1.62, 2.0]]], look: [1.05, 1.62, 0.4], fov: 34},
    cast: [{who: 'jesus', p: [1.05, 0, 0.4], rot: 0.25, emo: 'compassion', emo2: 'love', mix: [[10, 0], [100, 1]], arms: [[0, 'down'], [60, 'heart']]}],
    focus: [1.05, 1.62, 0.4], ap: 0.008, blur: 0.016, bloom: 0.16},
  {id: 's09_changed', frames: 116, light: 'GOLD', life: false, desc: '"A gift, not a wage. Zacchaeus didn\'t earn it.": Zacchaeus, hand on his heart, overjoyed',
    cam: {pos: [[0, [0.75, 1.15, 2.3]], [116, [0.65, 1.2, 1.8]]], look: [0.4, 1.15, 0.4], fov: 34},
    cast: [zac({emo: 'surprised', emo2: 'joy', mix: [[0, 0], [60, 1]], arms: [[0, 'down'], [40, 'heart']], headPitch: -0.1})], focus: [0.4, 1.15, 0.4], ap: 0.008},
  {id: 's10_poor', frames: 120, light: 'GOLD', life: false, desc: '"then he promised half his goods to the poor": Zacchaeus holds out his money pouch to the beggar, who looks up amazed',
    cam: {pos: [[0, [0.65, 1.3, 4.4]], [120, [0.6, 1.32, 4.0]]], look: [0.6, 1.0, 0.4], fov: 40},
    cast: [zac({p: [0.2, 0, 0.4], rot: PI / 2 - 0.3, holds: 'pouch', arms: [[0, 'down'], [30, 'offer']], emo: 'joy'}),
      {who: 'beggar', p: [1.0, 0, 0.4], rot: -PI / 2 + 0.3, pose: 'sit', emo: 'surprised', emo2: 'joy', mix: [[40, 0], [100, 1]]}],
    focus: [0.6, 1.1, 0.4], ap: 0.004},
  {id: 's11_sunset', frames: 114, light: 'SUNSET', dusk: true, life: false, desc: 'Romans 5:8 "But God demonstrates His own love toward us": Jesus walks the road at sunset',
    cam: {pos: [[0, [-0.4, 1.45, 2.7]], [114, [-0.8, 1.5, 2.3]]], look: [[0, [2.8, 1.35, 0.4]], [114, [1.1, 1.45, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [3.4, 0, 0.4]], [114, [1.2, 0, 0.4]]], rot: -PI / 2, pose: 'walk', emo: 'compassion'}],
    focus: [[0, [3.4, 1.5, 0.4]], [114, [1.2, 1.5, 0.4]]], ap: 0.003},
  {id: 's12_love', frames: 135, light: 'SUNSET', dusk: true, life: false, desc: '"while we were still sinners, Christ died for us": close on Jesus at sunset, love, slow push in',
    cam: {pos: [[0, [1.6, 1.55, 2.6]], [135, [1.45, 1.62, 1.9]]], look: [1.1, 1.62, 0.4], fov: 34},
    cast: [{who: 'jesus', p: [1.1, 0, 0.4], rot: 0.25, emo: 'compassion', emo2: 'love', mix: [[0, 0], [90, 1]], gaze: [0, 0], arms: [[0, 'down'], [70, 'open']]}],
    focus: [1.1, 1.62, 0.4], ap: 0.008, blur: 0.016, bloom: 0.26},
  {id: 's13_while', frames: 113, light: 'SUNSET', dusk: true, life: false, desc: '"Not after you clean up. While. That\'s grace.": Jesus blesses a smiling Zacchaeus at dusk',
    cam: {pos: [[0, [0.75, 1.45, 4.3]], [113, [0.7, 1.5, 3.9]]], look: [0.68, 1.35, 0.4], fov: 40},
    cast: [{who: 'jesus', p: [1.0, 0, 0.3], rot: -PI / 2 + 0.4, emo: 'love', arms: [[0, 'down'], [40, 'bless']]}, zac({p: [0.35, 0, 0.5], rot: PI / 2 - 0.4, emo: 'joy', headPitch: -0.2})],
    focus: [0.7, 1.4, 0.4], ap: 0.004, bloom: 0.24},
  {id: 's14_end', frames: 99, light: 'SUNSET', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [99, [0.05, 1.62, 1.55]]], look: [[0, [1.3, 1.5, 0.1]], [99, [1.3, 1.64, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [70, 'offer']]}],
    focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];

export const Q54: Episode = {id: 'q54', shots, mouth: mouth as any};

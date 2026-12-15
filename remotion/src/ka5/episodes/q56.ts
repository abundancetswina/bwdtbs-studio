import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q56_mouth.json';

// Why did Jesus weep at Lazarus' tomb? (John 11:17-44). Timings fit q56_segs.json (30 fps).
// Jesus weeps on the road before He reaches the tomb (11:34-38). The tomb is the rock cave of the `wild` set (x = 60) with a round stone.
// Martha = the `ruth` rig, Mary = the `mara` rig (existing cast); Lazarus is a new CAST5 line.
const PI = Math.PI;
const SHUT = [{k: 'stone' as const, p: [60, 0, -3.5] as V3}];
const OPEN = [{k: 'stone' as const, p: [62.8, 0, -3.1] as V3, r: -0.15}];
const JR: V3 = [0.7, 0, 0.4];               // Jesus on the road
const MA: V3 = [-0.35, 0, 0.5];             // Martha / Mary facing Him
const JT: V3 = [60, 0, 1.4];                // Jesus before the tomb
const mourners: Act[] = [{who: 'villager', p: [-1.5, 0, -0.7], rot: 0.5, emo: 'sad'}, {who: 'villwoman', p: [-0.7, 0, -1.0], rot: 0.35, emo: 'sad'}];

const shots: Shot[] = [
  {id: 's01_crying', frames: 142, light: 'GOLD', set: 'village', life: false, desc: 'Hook "Jesus is about to raise a dead man. So why is He crying?": close on Jesus, tears on His face',
    cam: {pos: [[0, [0.95, 1.6, 3.2]], [142, [0.85, 1.62, 2.3]]], look: [0.7, 1.58, 0.4], fov: 34},
    cast: [{who: 'jesus', p: JR, rot: 0.1, emo: 'sad', tears: [[0, 0.5], [90, 1]], headPitch: 0.06}], focus: [0.7, 1.6, 0.4], ap: 0.007, blur: 0.014},
  {id: 's02_tomb', frames: 84, light: 'DAY', set: 'wild', props: SHUT, desc: '"His friend Lazarus, from a village near Jerusalem": the rock tomb closed with a round stone, two mourners before it',
    cam: {pos: [[0, [58.2, 1.7, 7.6]], [84, [58.8, 1.65, 6.8]]], look: [[0, [60, 1.5, -3]], [84, [60, 1.5, -3]]], fov: 42},
    cast: [{who: 'villager', p: [59.0, 0, -0.6], rot: 2.8, emo: 'sad', headPitch: 0.3}, {who: 'villwoman', p: [60.9, 0, -0.8], rot: -2.9, emo: 'sad', headPitch: 0.3}], focus: null},
  {id: 's03_fourdays', frames: 69, light: 'SUNSET', set: 'wild', props: SHUT, desc: '"in the tomb four days": slow push in on the sealed stone as the light fades',
    cam: {pos: [[0, [61.6, 1.5, 3.8]], [69, [61.2, 1.5, 2.7]]], look: [[0, [60, 1.5, -3.5]], [69, [60, 1.5, -3.5]]], fov: 42}, cast: [], focus: null},
  {id: 's04_martha', frames: 96, light: 'GOLD', set: 'village', life: false, desc: '"Martha meets Him on the road": Martha hurries along the road to Jesus',
    cam: {pos: [[0, [0.8, 1.55, 5.6]], [96, [0.6, 1.5, 4.9]]], look: [[0, [-0.2, 1.25, 0.4]], [96, [0.2, 1.3, 0.4]]], fov: 42},
    cast: [{who: 'ruth', p: [[0, [-2.6, 0, 0.5]], [80, MA]], rot: PI / 2, pose: 'walk', pose2: 'stand', poseT: [[72, 0], [92, 1]], emo: 'anxious'}, {who: 'jesus', p: JR, rot: -1.3, emo: 'compassion'}], focus: null},
  {id: 's05_tells', frames: 81, light: 'GOLD', set: 'village', life: false, desc: '"Jesus tells her": over Jesus\' shoulder, Martha looks up at Him, hands clasped',
    cam: {pos: [[0, [1.35, 1.65, 1.7]], [81, [1.25, 1.62, 1.6]]], look: [-0.35, 1.4, 0.5], fov: 38},
    cast: [{who: 'ruth', p: MA, rot: 1.35, emo: 'sad', arms: 'pray', tears: 0.7}, {who: 'jesus', p: [0.75, 0, 0.1], rot: -1.2, emo: 'compassion'}], focus: [-0.35, 1.45, 0.5], ap: 0.005},
  {id: 's06_life', frames: 81, light: 'GOLD', set: 'village', life: false, desc: 'John 11:25 "I am the resurrection and the life.": close on Jesus speaking, sure and warm',
    cam: {pos: [[0, [-0.35, 1.6, 2.5]], [81, [-0.2, 1.6, 2.1]]], look: [0.7, 1.58, 0.4], fov: 34},
    cast: [{who: 'jesus', p: JR, rot: -0.5, talk: true, emo: 'confident', emo2: 'compassion', mix: [[30, 0], [70, 1]], arms: 'down', armTo: 'heart', armT: [[10, 0], [40, 1]]}], focus: [0.7, 1.6, 0.4], ap: 0.007, blur: 0.014, bloom: 0.2},
  {id: 's07_knows', frames: 75, light: 'GOLD', set: 'village', life: false, desc: '"He knows what He\'s about to do": Jesus walks on with Martha beside Him',
    cam: {pos: [[0, [-1.9, 1.5, 4.9]], [75, [-2.5, 1.5, 4.6]]], look: [[0, [0.9, 1.35, 0.4]], [75, [-0.3, 1.35, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [0.9, 0, 0.6]], [75, [-0.5, 0, 0.6]]], rot: -PI / 2 + 0.3, pose: 'walk', emo: 'confident'}, {who: 'ruth', p: [[0, [2.0, 0, 0.1]], [75, [0.65, 0, 0.1]]], rot: -PI / 2 + 0.2, pose: 'walk', emo: 'sad', fo: 7}], focus: null},
  {id: 's08_mary', frames: 116, light: 'GOLD', set: 'village', life: false, desc: '"Then He sees her sister Mary weeping": Mary falls to her knees in tears before Jesus, mourners behind her',
    cam: {pos: [[0, [0.7, 1.6, 5.8]], [116, [0.6, 1.4, 5.0]]], look: [[0, [0.18, 1.15, 0.3]], [116, [0.18, 1.1, 0.3]]], fov: 40},
    cast: [{who: 'mara', p: MA, rot: 1.0, pose: 'stand', pose2: 'kneel', poseT: [[10, 0], [45, 1]], emo: 'sad', tears: 1, arms: 'pray', headPitch: 0.1}, {who: 'jesus', p: JR, rot: -1.1, emo: 'compassion', emo2: 'sad', mix: [[40, 0], [100, 1]], headPitch: 0.15}, ...mourners], focus: null},
  {id: 's09_wept', frames: 45, light: 'GOLD', set: 'village', life: false, desc: 'John 11:35 "Jesus wept.": very close on Jesus\' face, tears falling',
    cam: {pos: [[0, [0.55, 1.6, 1.8]], [45, [0.58, 1.6, 1.55]]], look: [0.7, 1.6, 0.4], fov: 34},
    cast: [{who: 'jesus', p: JR, rot: -0.1, emo: 'sad', tears: 1, headPitch: 0.08}], focus: [0.7, 1.62, 0.55], ap: 0.006, blur: 0.014},
  {id: 's10_watching', frames: 127, light: 'GOLD', set: 'village', life: false, desc: '"Why? The people watching had an answer.": a group of mourners watch Him, moved, and turn to each other',
    cam: {pos: [[0, [0.6, 1.55, 5.6]], [127, [0.5, 1.5, 5.0]]], look: [[0, [-0.35, 1.35, -0.4]], [127, [-0.35, 1.35, -0.4]]], fov: 40},
    cast: [{who: 'villager', p: [-1.2, 0, -0.4], rot: [[0, 0.3], [60, 0.9]], emo: 'sad', emo2: 'compassion', mix: [[30, 0], [90, 1]]}, {who: 'villwoman', p: [-0.35, 0, -0.7], rot: 0.1, emo: 'sad', arms: 'heart'}, {who: 'elder', p: [0.5, 0, -0.3], rot: [[0, 0], [60, -0.6]], emo: 'neutral', emo2: 'compassion', mix: [[30, 0], [90, 1]]}], focus: null},
  {id: 's11_loved', frames: 54, light: 'GOLD', set: 'village', life: false, desc: 'John 11:36 "See how He loved him!": the elder, close, gestures toward Jesus',
    cam: {pos: [[0, [0.8, 1.5, 2.4]], [54, [0.75, 1.5, 2.1]]], look: [0.4, 1.4, -0.3], fov: 38},
    cast: [{who: 'elder', p: [0.4, 0, -0.3], rot: 0.35, emo: 'compassion', arms: 'down', armTo: 'gesture', armT: [[0, 0], [20, 1]]}, {who: 'villwoman', p: [-0.5, 0, -0.8], rot: 0.4, emo: 'sad'}], focus: [0.4, 1.45, -0.3], ap: 0.005},
  {id: 's12_troubled', frames: 117, light: 'GOLD', set: 'village', life: false, desc: '"John says He saw them weeping, and was troubled": Jesus goes down on His knees beside Mary',
    cam: {pos: [[0, [0.5, 1.4, 5.2]], [117, [0.4, 1.15, 4.4]]], look: [[0, [0.18, 1.1, 0.4]], [117, [0.18, 0.98, 0.4]]], fov: 40},
    cast: [{who: 'mara', p: MA, rot: 0.8, pose: 'kneel', emo: 'sad', tears: 1, arms: 'pray', headPitch: 0.15}, {who: 'jesus', p: JR, rot: -0.9, pose: 'stand', pose2: 'kneel', poseT: [[10, 0], [55, 1]], emo: 'sad', tears: 0.8, headPitch: 0.1}, ...mourners], focus: null},
  {id: 's13_grief', frames: 93, light: 'GOLD', set: 'village', life: false, desc: '"God the Son stepped into our grief, and cried.": closer, Jesus kneeling with Mary, His hand held out to her, both in tears',
    cam: {pos: [[0, [0.25, 1.2, 4.1]], [93, [0.22, 1.15, 3.6]]], look: [[0, [0.18, 1.0, 0.4]], [93, [0.18, 1.0, 0.4]]], fov: 40},
    cast: [{who: 'mara', p: MA, rot: 0.75, pose: 'kneel', emo: 'sad', tears: 1, arms: 'clutch'}, {who: 'jesus', p: JR, rot: -0.75, pose: 'kneel', emo: 'sad', tears: 1, arms: 'offer'}], focus: [0.2, 1.05, 0.5], ap: 0.003, bloom: 0.2},
  {id: 's14_stands', frames: 120, light: 'GOLD', set: 'wild', props: OPEN, desc: '"Then He stands at the tomb and calls": from behind Jesus, the dark open tomb, the stone rolled aside, the sisters watching',
    cam: {pos: [[0, [58.6, 1.7, 6.2]], [120, [59.0, 1.6, 5.0]]], look: [60.2, 1.4, -3.0], fov: 44},
    cast: [{who: 'jesus', p: JT, rot: PI, emo: 'confident'}, {who: 'ruth', p: [61.6, 0, 0.6], rot: -2.4, emo: 'anxious'}, {who: 'mara', p: [62.3, 0, 1.1], rot: -2.4, emo: 'anxious'}], focus: null},
  {id: 's15_come', frames: 66, light: 'GOLD', set: 'wild', props: OPEN, desc: 'John 11:43 "Lazarus, come forth!": seen from the tomb, Jesus calls out with His hand stretched toward us',
    cam: {pos: [[0, [60.3, 1.35, -2.0]], [66, [60.25, 1.4, -1.6]]], look: [59.88, 1.5, 1.4], fov: 38},
    cast: [{who: 'jesus', p: JT, rot: PI - 0.1, talk: true, emo: 'confident', arms: 'down', armTo: 'offer', armT: [[0, 0], [18, 1]]}], focus: [60, 1.6, 1.4], ap: 0.005, bloom: 0.2},
  {id: 's16_out', frames: 95, light: 'GOLD', set: 'wild', props: OPEN, glow: 0, desc: '"And the man who had died comes out, alive.": Lazarus in linen burial clothes steps out of the dark tomb into the light',
    cam: {pos: [[0, [59.3, 1.6, 3.4]], [95, [59.5, 1.55, 2.4]]], look: [[0, [60.1, 1.45, -3.6]], [95, [60.05, 1.45, -2.0]]], fov: 40},
    cast: [{who: 'lazarus', p: [[0, [60, 0, -3.7]], [80, [60, 0, -1.9]]], rot: -0.1, pose: 'walk', pose2: 'stand', poseT: [[70, 0], [90, 1]], emo: 'surprised', emo2: 'joy', mix: [[45, 0], [85, 1]]}], focus: null, bloom: 0.2},
  {id: 's17_tears', frames: 100, light: 'SUNSET', dusk: true, life: false, desc: '"If you\'re grieving, Jesus understands your tears.": at dusk Jesus kneels and blesses a grieving woman',
    cam: {pos: [[0, [0.6, 1.3, 4.9]], [100, [0.55, 1.2, 4.3]]], look: [[0, [0.55, 1.0, 0.4]], [100, [0.55, 1.0, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [1.05, 0, 0.4], rot: -0.8, pose: 'kneel', emo: 'compassion', arms: 'offer'}, {who: 'villwoman', p: [0.05, 0, 0.5], rot: 0.8, pose: 'kneel', emo: 'sad', emo2: 'neutral', mix: [[30, 0], [90, 1]], tears: [[0, 1], [90, 0.6]], arms: 'clutch'}], focus: [0.6, 1.0, 0.4], ap: 0.003, bloom: 0.24},
  {id: 's18_lastword', frames: 102, light: 'GOLD', set: 'wild', props: OPEN, desc: '"death doesn\'t get the last word.": Lazarus alive between his two sisters, all overjoyed, the empty tomb behind them',
    cam: {pos: [[0, [60, 1.6, 6.6]], [102, [60, 1.5, 5.7]]], look: [[0, [60, 1.35, 0]], [102, [60, 1.35, 0]]], fov: 40},
    cast: [{who: 'lazarus', p: [60, 0, 0.2], rot: 0, emo: 'joy', arms: 'open'}, {who: 'ruth', p: [59.15, 0, 0.6], rot: 0.6, emo: 'joy', arms: 'pray'}, {who: 'mara', p: [60.85, 0, 0.6], rot: -0.6, emo: 'joy', arms: 'heart'}], focus: null, bloom: 0.24},
  {id: 's19_end', frames: 100, light: 'SUNSET', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [100, [0.05, 1.62, 1.55]]], look: [[0, [1.3, 1.5, 0.1]], [100, [1.3, 1.64, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [70, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];

export const Q56: Episode = {id: 'q56', shots, mouth: mouth as any};

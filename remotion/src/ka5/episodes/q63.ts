import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q63_mouth.json';

// Genesis: The First Lie (Genesis 3:1, 4, 6; Revelation 12:9; Matthew 4:4), 58.1 s. Timings fit q63_segs.json (30 fps).
// The serpent is only ever an animal (a snake coiled on the tree, prop 'serpent'); Satan never in human form. The fruit is not named.
// God the Father is not shown. Jesus in the wilderness (set 'wild') for Matthew 4; closing image in the village.
const PI = Math.PI;
const T: V3 = [1.2, 0, 0.6];                 // the tree in the midst of the garden
const TREE = [{k: 'tree' as const, p: T}, {k: 'serpent' as const, p: T, s: 1.15}];
const H: V3 = [1.94, 1.63, 1.03];            // serpent head
const E: V3 = [2.5, 0, 2.3];                 // Eve, facing the serpent
const A: V3 = [3.6, 0, 2.0];                 // Adam, beside her
const eve = (o: Partial<Act> = {}): Act => ({who: 'eve', p: E, rot: -2.73, emo: 'neutral', ...o});
const adam = (o: Partial<Act> = {}): Act => ({who: 'adam', p: A, rot: -1.3, emo: 'neutral', ...o});
const JW: V3 = [1.5, 0, 1.2];

const shots: Shot[] = [
  {id: 's01_tree', frames: 110, light: 'GOLD', set: 'eden', props: TREE, desc: 'Hook "The first lie in the Bible started with a simple question": slow push toward the tree; the serpent coiled on its trunk',
    cam: {pos: [[0, [2.1, 1.25, 4.8]], [110, [1.95, 1.45, 3.2]]], look: [[0, [1.5, 1.3, 0.8]], [110, H]], fov: 40}, cast: [], focus: null},
  {id: 's02_adameve', frames: 127, light: 'DAY', set: 'eden', props: TREE, desc: '"In Eden, Adam and Eve could eat from every tree but one": Adam and Eve walk among the fruit trees by the river',
    cam: {pos: [[0, [-3.9, 1.6, 7.5]], [127, [-2.4, 1.65, 7.0]]], look: [[0, [-4.2, 1.3, 2.0]], [127, [-2.4, 1.3, 2.0]]], fov: 40},
    cast: [{who: 'adam', p: [[0, [-4.6, 0, 1.6]], [127, [-2.8, 0, 1.6]]], rot: PI / 2 + 0.3, pose: 'walk', emo: 'joy'},
      {who: 'eve', p: [[0, [-4.0, 0, 2.3]], [127, [-2.2, 0, 2.3]]], rot: PI / 2 + 0.3, pose: 'walk', emo: 'joy', fo: 7}],
    focus: [[0, [-4.2, 1.5, 2]], [127, [-2.5, 1.5, 2]]], ap: 0.003},
  {id: 's03_speaks', frames: 181, light: 'GOLD', set: 'eden', props: TREE, desc: '"Then a serpent speaks": Eve walks up to the tree; the serpent lifts its head toward her',
    cam: {pos: [[0, [0.0, 1.6, 4.6]], [181, [0.3, 1.65, 4.0]]], look: [[0, [2.6, 1.4, 2.2]], [181, [2.2, 1.5, 1.7]]], fov: 40},
    cast: [eve({p: [[0, [3.8, 0, 3.4]], [110, E]], rot: -2.5, pose: 'walk', pose2: 'stand', poseT: [[95, 0], [115, 1]], emo: 'joy', emo2: 'surprised', mix: [[100, 0], [150, 1]]})],
    focus: [[0, [3.6, 1.5, 3.2]], [181, [2.2, 1.6, 1.7]]], ap: 0.004},
  {id: 's04_hasgod', frames: 132, light: 'GOLD', set: 'eden', props: TREE, desc: 'Genesis 3:1 "Has God indeed said...": over Eve\'s shoulder to the serpent on the tree',
    cam: {pos: [[0, [3.65, 1.8, 3.9]], [132, [3.5, 1.78, 3.55]]], look: [[0, [2.0, 1.6, 1.2]], [132, H]], fov: 36},
    cast: [eve()], focus: H, ap: 0.006, blur: 0.014},
  {id: 's05_alltrees', frames: 140, light: 'DAY', set: 'eden', props: TREE, desc: '"God gave every tree but one": crane up over the whole garden full of fruit trees, Adam and Eve small by the one tree',
    cam: {pos: [[0, [1.5, 1.8, 9]], [140, [1.5, 6.0, 12]]], look: [[0, [1.8, 1.6, 1]], [140, [1.5, 0.8, -1]]], fov: 46},
    cast: [eve(), adam()], focus: null},
  {id: 's06_lie', frames: 74, light: 'SUNSET', set: 'eden', props: TREE, desc: '"Then the lie": slow push in on the serpent\'s head',
    cam: {pos: [[0, [2.7, 1.75, 2.7]], [74, [2.45, 1.7, 2.05]]], look: H, fov: 34}, cast: [], focus: H, ap: 0.008, blur: 0.016},
  {id: 's07_notdie', frames: 61, light: 'SUNSET', set: 'eden', props: TREE, desc: '"You will not surely die": reverse angle from beside the tree, close on Eve listening, unsure',
    cam: {pos: [[0, [2.45, 1.7, 0.2]], [61, [2.45, 1.68, 0.5]]], look: [2.5, 1.5, 2.3], fov: 34},
    cast: [eve({emo: 'surprised', emo2: 'anxious', mix: [[0, 0], [50, 1]]})], focus: [2.5, 1.5, 2.3], ap: 0.008},
  {id: 's08_doubt', frames: 78, light: 'SUNSET', set: 'eden', props: TREE, desc: '"Doubt His word, then His heart": Eve turns away from the tree, troubled',
    cam: {pos: [[0, [2.8, 1.55, 4.9]], [78, [2.7, 1.58, 4.4]]], look: [2.5, 1.45, 2.3], fov: 36},
    cast: [eve({rot: [[0, -2.73], [50, 0.2]], emo: 'anxious', emo2: 'sad', mix: [[0, 0], [60, 1]]})], focus: [2.5, 1.5, 2.3], ap: 0.006},
  {id: 's09_took', frames: 138, light: 'SUNSET', set: 'eden', props: TREE, desc: 'Genesis 3:6 "she took of its fruit and ate," and gave some to Adam: Eve reaches up to the tree, then turns and offers to Adam',
    cam: {pos: [[0, [4.9, 1.5, 4.4]], [138, [4.6, 1.55, 4.0]]], look: [[0, [2.4, 1.5, 1.8]], [138, [3.2, 1.4, 2.1]]], fov: 38},
    cast: [eve({rot: [[0, -2.73], [70, -2.73], [95, 1.84]], arms: [[0, 'down'], [20, 'reach'], [70, 'reach'], [90, 'offer']]}),
      adam({p: [[0, [4.4, 0, 1.0]], [90, A]], pose: 'walk', pose2: 'stand', poseT: [[75, 0], [95, 1]]})],
    focus: [[0, [2.5, 1.5, 2.3]], [138, [3.0, 1.5, 2.1]]], ap: 0.004},
  {id: 's10_devil', frames: 109, light: 'SUNSET', set: 'eden', props: TREE, desc: '"Revelation 12 calls that serpent the devil": pull far back from the serpent and the tree as the sun goes down (snake only)',
    cam: {pos: [[0, [2.4, 1.7, 2.4]], [109, [2.4, 4.5, 10.5]]], look: [[0, H], [109, [1.3, 1.3, 0.6]]], fov: 40}, cast: [], focus: null},
  {id: 's11_wild', frames: 108, light: 'GOLD', set: 'wild', desc: '"Later he tempted Jesus too. Matthew 4": Jesus walks alone through the wilderness',
    cam: {pos: [[0, [-1.2, 1.4, 5.6]], [108, [-0.4, 1.5, 4.8]]], look: [[0, [-0.2, 1.4, 1.2]], [108, [1.2, 1.5, 1.2]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [-0.8, 0, 1.2]], [108, [1.5, 0, 1.2]]], rot: PI / 2, pose: 'walk', emo: 'confident'}],
    focus: [[0, [-0.8, 1.5, 1.2]], [108, [1.5, 1.5, 1.2]]], ap: 0.003},
  {id: 's12_written', frames: 213, light: 'GOLD', set: 'wild', desc: 'Matthew 4:4 "It is written...": close on Jesus speaking, calm and firm, slow push in',
    cam: {pos: [[0, [1.8, 1.6, 3.7]], [213, [1.65, 1.6, 3.0]]], look: [1.5, 1.55, 1.2], fov: 34},
    cast: [{who: 'jesus', p: JW, rot: 0.15, talk: true, emo: 'confident', emo2: 'compassion', mix: [[20, 0], [180, 1]], arms: [[0, 'down'], [90, 'gesture']]}],
    focus: [1.5, 1.6, 1.2], ap: 0.008, blur: 0.016, bloom: 0.16},
  {id: 's13_stood', frames: 113, light: 'SUNSET', set: 'wild', desc: '"Where Adam fell, Jesus stood. For us.": low angle, Jesus standing firm against the sunset sky',
    cam: {pos: [[0, [2.6, 0.7, 4.4]], [113, [2.2, 0.9, 3.6]]], look: [[0, [1.5, 1.5, 1.2]], [113, [1.5, 1.7, 1.2]]], fov: 38},
    cast: [{who: 'jesus', p: JW, rot: 0.4, emo: 'confident', emo2: 'love', mix: [[30, 0], [100, 1]]}], focus: [1.5, 1.6, 1.2], ap: 0.004, bloom: 0.28},
  {id: 's14_question', frames: 61, light: 'SUNSET', set: 'eden', props: TREE, desc: '"Which lie do you hear most?": low glide over the flowers toward the tree at sunset',
    cam: {pos: [[0, [0.5, 0.7, 7]], [61, [0.6, 0.8, 6.2]]], look: [1.0, 1.4, 0.6], fov: 42}, cast: [], focus: null},
  {id: 's15_end', frames: 98, light: 'SUNSET', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [98, [0.05, 1.62, 1.55]]], look: [[0, [1.3, 1.5, 0.1]], [98, [1.3, 1.64, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [70, 'offer']]}],
    focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];

export const Q63: Episode = {id: 'q63', shots, mouth: mouth as any};

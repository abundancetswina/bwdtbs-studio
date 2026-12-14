import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q64_mouth.json';

// Genesis: Where Are You? (Genesis 3:8-10; Luke 19:10), 58.65 s. Timings fit q64_segs.json (30 fps).
// God the Father is never shown: His presence in the garden is only soft beams of light (Eden `glow`); the narrator speaks His words.
// Jesus (God the Son) in the village for Luke 19:10; closing image in the village at dusk.
const PI = Math.PI;
const T: V3 = [1.2, 0, 0.6];                 // the fruit tree
const TREE = [{k: 'tree' as const, p: T}];
const EH: V3 = [0.3, 0, -0.3];               // Eve hiding (left of the trunk)
const AH: V3 = [2.1, 0, -0.4];               // Adam hiding (right of the trunk)
const E: V3 = [2.5, 0, 2.3];
const A: V3 = [3.6, 0, 2.0];
const eve = (o: Partial<Act> = {}): Act => ({who: 'eve', p: EH, rot: 0.3, pose: 'kneel', emo: 'anxious', ...o});
const adam = (o: Partial<Act> = {}): Act => ({who: 'adam', p: AH, rot: -0.3, pose: 'kneel', emo: 'anxious', ...o});
const JV: V3 = [0, 0, 0.4];

const shots: Shot[] = [
  {id: 's01_hid', frames: 127, light: 'GOLD', set: 'eden', props: TREE, glow: [[0, 0], [127, 0.5]], desc: 'Hook "They hid from God behind the trees. And He came looking.": slow push toward Adam and Eve crouched among the trees; soft light begins to fall',
    cam: {pos: [[0, [1.3, 1.5, 6.6]], [127, [1.25, 1.35, 5.4]]], look: [[0, [1.2, 1.2, 0.0]], [127, [1.2, 0.95, -0.3]]], fov: 44},
    cast: [eve(), adam()], focus: null},
  {id: 's02_ate', frames: 150, light: 'SUNSET', set: 'eden', props: TREE, desc: '"Adam and Eve had just eaten the fruit God told them not to eat": the two stand by the tree, heads low',
    cam: {pos: [[0, [5.6, 1.6, 6.2]], [150, [5.3, 1.6, 5.7]]], look: [[0, [3.0, 1.4, 2.1]], [150, [3.0, 1.35, 2.1]]], fov: 40},
    cast: [{who: 'eve', p: E, rot: 1.1, emo: 'sad', headPitch: 0.2}, {who: 'adam', p: A, rot: -0.5, emo: 'sad', headPitch: 0.2}],
    focus: [3.0, 1.5, 2.1], ap: 0.004},
  {id: 's03_sound', frames: 108, light: 'GOLD', set: 'eden', props: TREE, glow: [[0, 0.2], [108, 0.5]], desc: '"Genesis 3, verse 8": they hear the sound of God in the garden and turn, startled (light only)',
    cam: {pos: [[0, [3.0, 1.7, 8.5]], [108, [3.0, 1.65, 7.6]]], look: [3.0, 1.3, 2.0], fov: 40},
    cast: [{who: 'eve', p: E, rot: [[0, 1.84], [40, 0.4]], emo: 'sad', emo2: 'surprised', mix: [[30, 0], [55, 1]]},
      {who: 'adam', p: A, rot: [[0, -1.3], [45, 0.2]], emo: 'sad', emo2: 'surprised', mix: [[30, 0], [60, 1]]}], focus: null},
  {id: 's04_hide', frames: 169, light: 'GOLD', set: 'eden', props: TREE, glow: 0.5, desc: 'Genesis 3:8 "hid themselves ... among the trees of the garden": they hurry to the trees and crouch down',
    cam: {pos: [[0, [3.8, 1.6, 7.0]], [169, [2.8, 1.5, 5.8]]], look: [[0, [2.6, 1.1, 1.2]], [169, [1.2, 0.9, -0.2]]], fov: 40},
    cast: [eve({p: [[0, E], [90, EH]], rot: [[0, -2.4], [90, -2.4], [110, 0.3]], pose: 'walk', pose2: 'kneel', poseT: [[85, 0], [115, 1]], emo: 'surprised', emo2: 'anxious', mix: [[40, 0], [110, 1]]}),
      adam({p: [[0, A], [95, AH]], rot: [[0, -2.9], [95, -2.9], [115, -0.3]], pose: 'walk', pose2: 'kneel', poseT: [[90, 0], [120, 1]], emo: 'surprised', emo2: 'anxious', mix: [[40, 0], [115, 1]]})],
    focus: null},
  {id: 's05_light', frames: 103, light: 'GOLD', set: 'eden', props: TREE, glow: [[0, 0.5], [103, 1]], desc: '"Then God asks a strange question. Verse 9": crane down through the garden as beams of light fill it (no figure)',
    cam: {pos: [[0, [1.5, 5.0, 11]], [103, [1.4, 2.4, 8.0]]], look: [[0, [1.2, 1.0, 0]], [103, [1.2, 1.1, 0]]], fov: 44},
    cast: [eve(), adam()], focus: null},
  {id: 's06_where', frames: 45, light: 'GOLD', set: 'eden', props: TREE, glow: 1, desc: '"Where are you?": close on Eve and Adam crouching, looking up into the light',
    cam: {pos: [[0, [-0.3, 1.05, 1.6]], [45, [-0.25, 1.0, 1.35]]], look: [0.3, 0.85, -0.3], fov: 38},
    cast: [eve({headPitch: -0.25}), adam({headPitch: -0.25})], focus: [0.3, 0.9, -0.3], ap: 0.006},
  {id: 's07_invite', frames: 109, light: 'GOLD', set: 'eden', props: TREE, glow: 1, desc: '"God knew where they were. So the question reads like an invitation.": soft light pours over them, slow push in',
    cam: {pos: [[0, [1.2, 1.4, 5.4]], [109, [1.2, 1.25, 4.3]]], look: [1.2, 0.95, -0.3], fov: 40},
    cast: [eve({emo: 'anxious', emo2: 'neutral', mix: [[20, 0], [100, 1]]}), adam({emo: 'anxious', emo2: 'neutral', mix: [[20, 0], [100, 1]]})], focus: null, bloom: 0.2},
  {id: 's08_rises', frames: 67, light: 'GOLD', set: 'eden', props: TREE, glow: 0.9, desc: '"Adam answers. Verse 10": Adam slowly stands up from behind the tree',
    cam: {pos: [[0, [3.1, 1.2, 2.6]], [67, [2.9, 1.35, 2.3]]], look: [[0, [2.1, 1.0, -0.4]], [67, [2.1, 1.4, -0.4]]], fov: 38},
    cast: [eve(), adam({pose: 'kneel', pose2: 'stand', poseT: [[5, 0], [45, 1]], emo: 'sad'})], focus: [2.1, 1.3, -0.4], ap: 0.004},
  {id: 's09_afraid', frames: 180, light: 'GOLD', set: 'eden', props: TREE, glow: 0.9, desc: 'Genesis 3:10 "I heard Your voice... I was afraid... I hid myself": close on Adam speaking, ashamed',
    cam: {pos: [[0, [2.5, 1.6, 1.5]], [180, [2.4, 1.6, 1.15]]], look: [2.1, 1.55, -0.4], fov: 34},
    cast: [eve(), adam({pose: 'stand', rot: 0.1, talk: true, emo: 'sad', emo2: 'anxious', mix: [[40, 0], [140, 1]], arms: [[0, 'down'], [60, 'clutch']]})],
    focus: [2.1, 1.6, -0.4], ap: 0.008, blur: 0.014},
  {id: 's10_looking', frames: 101, light: 'SUNSET', set: 'eden', props: TREE, glow: 0.8, desc: '"Sin makes us hide. God comes looking.": pull back high over the garden at sunset, light still resting on them',
    cam: {pos: [[0, [1.2, 1.6, 4.4]], [101, [1.2, 5.0, 12]]], look: [[0, [1.2, 1.1, -0.3]], [101, [1.2, 0.6, -0.5]]], fov: 42},
    cast: [eve(), adam({pose: 'stand', rot: 0.1, emo: 'sad'})], focus: null},
  {id: 's11_person', frames: 195, light: 'GOLD', set: 'village', desc: '"Later, God came looking in person. Jesus, God the Son, said in Luke 19, verse 10": Jesus walks through the village',
    cam: {pos: [[0, [-0.6, 1.55, 5.0]], [195, [0.0, 1.55, 4.0]]], look: [[0, [-1.5, 1.4, -1.5]], [195, [0.0, 1.5, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [-1.5, 0, -1.5]], [170, JV]], rot: [[0, 0.67], [170, 0.67], [195, 0.2]], pose: 'walk', pose2: 'stand', poseT: [[165, 0], [190, 1]], emo: 'compassion'}],
    focus: [[0, [-1.5, 1.5, -1.5]], [195, [0, 1.5, 0.4]]], ap: 0.003},
  {id: 's12_seek', frames: 134, light: 'GOLD', set: 'village', desc: 'Luke 19:10 "the Son of Man has come to seek and to save that which was lost": close on Jesus speaking, warm',
    cam: {pos: [[0, [0.45, 1.6, 2.7]], [134, [0.35, 1.6, 2.2]]], look: [0, 1.55, 0.4], fov: 34},
    cast: [{who: 'jesus', p: JV, rot: 0.2, talk: true, emo: 'compassion', emo2: 'love', mix: [[20, 0], [110, 1]], arms: [[0, 'down'], [60, 'open']]}],
    focus: [0, 1.6, 0.4], ap: 0.008, blur: 0.016, bloom: 0.16},
  {id: 's13_nohide', frames: 60, light: 'GOLD', set: 'village', desc: '"You don\'t have to hide.": low angle, Jesus holds out His hand toward the viewer',
    cam: {pos: [[0, [0.9, 0.8, 2.5]], [60, [0.7, 0.9, 2.2]]], look: [0, 1.5, 0.4], fov: 38},
    cast: [{who: 'jesus', p: JV, rot: 0.3, emo: 'love', arms: 'offer'}], focus: [0, 1.6, 0.4], ap: 0.004, bloom: 0.24},
  {id: 's14_question', frames: 108, light: 'SUNSET', set: 'eden', props: TREE, glow: 0.6, desc: '"If God asked you, Where are you?, what would you say?": low glide over the flowers toward the tree and the soft light',
    cam: {pos: [[0, [0.5, 0.7, 7]], [108, [0.7, 0.85, 5.8]]], look: [1.1, 1.3, 0.4], fov: 42}, cast: [], focus: null},
  {id: 's15_end', frames: 104, light: 'SUNSET', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [104, [0.05, 1.62, 1.55]]], look: [[0, [1.3, 1.5, 0.1]], [104, [1.3, 1.64, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [70, 'offer']]}],
    focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];

export const Q64: Episode = {id: 'q64', shots, mouth: mouth as any};

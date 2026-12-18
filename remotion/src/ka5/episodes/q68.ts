import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q68_mouth.json';
import shapes from './q68_shapes.json';

// Genesis: Noah Found Grace (Genesis 6:5-22; Ephesians 2:8). Timings fit q68_segs.json (30 fps). Rig v6 on every shot with people.
// No drowning, no violence shown (only a tense argument). God the Father only as soft light (`beam`), never a figure.
// The measuring of the first plank is a staging choice (the narration says "So Noah gets to work").
const PLANK = {k: 'plank' as const, p: [20.2, 0, 0.6] as V3, r: 0.2};
const RIBS = {k: 'ribs' as const, p: [19.4, 0, -4.2] as V3, r: 0.12};
const WOOD = {k: 'wood' as const, p: [21.6, 0, -0.3] as V3, r: 1.2, s: 1.4};
const beam = (x: number, z: number) => ({k: 'beam' as const, p: [x, 0, z] as V3});
const noah = (o: Partial<Act> = {}): Act => ({who: 'noah', p: [20, 0, 0], rot: 0, emo: 'neutral', ...o});

const raw: Shot[] = [
  {id: 's01_plank', frames: 70, light: 'GOLD', set: 'wild', props: [PLANK, WOOD, RIBS], desc: 'Hook "Before Noah cuts one plank": low over an uncut board to Noah standing with his measuring rod',
    cam: {pos: [[0, [20.9, 0.7, 3.6]], [70, [20.7, 0.95, 3.0]]], look: [[0, [20.2, 0.6, 0.4]], [70, [20.0, 1.2, 0]]], fov: 38},
    cast: [noah({p: [19.75, 0, -0.2], rot: 0.35, holds: 'staff', emo: 'neutral', headPitch: 0.25})], focus: null},
  {id: 's02_first', frames: 61, light: 'GOLD', set: 'wild', props: [PLANK, WOOD], desc: '"something has to happen first": Noah lifts his eyes from the board to the sky',
    cam: {pos: [[0, [20.55, 1.75, 3.3]], [61, [20.45, 1.7, 2.9]]], look: [[0, [19.8, 1.95, -0.2]], [61, [19.8, 2.0, -0.2]]], fov: 36},
    cast: [noah({p: [19.75, 0, -0.2], rot: 0.4, holds: 'staff', headPitch: [[0, 0.25], [40, -0.25]], emo: 'neutral', emo2: 'anxious', mix: [[10, 0], [45, 0.6]]})], focus: null},
  {id: 's03_violence', frames: 84, light: 'SUNSET', set: 'wild', props: [], desc: '"the earth is full of violence": two men face off in the evening, fists clenched (no blow shown)',
    cam: {pos: [[0, [20.05, 1.55, 3.9]], [84, [20.05, 1.5, 3.3]]], look: [[0, [20.05, 1.35, 0]], [84, [20.05, 1.4, 0]]], fov: 38},
    cast: [{who: 'villager', p: [19.5, 0, 0], rot: 1.2, emo: 'stern', arms: 'point', lean: 0.08}, {who: 'servant', p: [20.6, 0, 0.05], rot: -1.2, emo: 'stern', arms: 'clutch'}], focus: null},
  {id: 's04_grieved', frames: 88, light: 'SUNSET', set: 'wild', props: [RIBS], desc: '"and God is grieved": the wide land under a darkening sky, the camera slowly rising (no figure for God)',
    cam: {pos: [[0, [20.0, 2.2, 9.0]], [88, [20.2, 4.2, 10.0]]], look: [[0, [20, 1.4, -3]], [88, [20, 1.2, -4]]], fov: 42},
    cast: [noah({p: [20.3, 0, -1.2], rot: 0.1, emo: 'sad', headPitch: 0.2, s: 1})], focus: null},
  {id: 's05_oneline', frames: 144, light: 'GOLD', set: 'wild', props: [beam(20.0, -0.1), WOOD], desc: '"Then one line changes everything. Genesis 6, verse 8": soft light falls on Noah; he turns into it',
    cam: {pos: [[0, [20.2, 1.4, 6.2]], [144, [20.15, 1.5, 4.6]]], look: [[0, [20, 1.25, 0]], [144, [20, 1.45, 0]]], fov: 38},
    cast: [noah({p: [20, 0, 0], rot: [[0, -0.6], [60, 0.05]], emo: 'surprised', emo2: 'joy', mix: [[50, 0], [110, 0.7]], headPitch: [[40, 0], [100, -0.2]]})], focus: null, bloom: 0.25},
  {id: 's06_grace', frames: 91, light: 'GOLD', set: 'wild', props: [{k: 'warm', p: [20.4, 2.4, 1.4]}], desc: 'Genesis 6:8 "But Noah found grace in the eyes of the LORD": close on Noah in the light, hand to heart',
    cam: {pos: [[0, [19.55, 1.62, 2.7]], [91, [19.6, 1.62, 2.2]]], look: [20, 1.6, 0], fov: 34},
    cast: [noah({p: [20, 0, 0], rot: -0.2, emo: 'joy', emo2: 'love', mix: [[5, 0], [50, 1]], headPitch: -0.12, arms: 'down', armTo: 'heart', armT: [[6, 0], [40, 1]]})], focus: [20, 1.65, 0], ap: 0.007, blur: 0.014, bloom: 0.1},
  {id: 's07_unearned', frames: 108, light: 'GOLD', set: 'wild', props: [beam(20.0, -0.1)], desc: '"Grace is kindness you don\'t earn. And it comes first.": Noah kneels in the light, hands open; the camera rises',
    cam: {pos: [[0, [20.8, 1.3, 4.4]], [108, [20.6, 2.6, 5.0]]], look: [[0, [20, 0.95, 0]], [108, [20, 0.85, 0]]], fov: 38},
    cast: [noah({p: [20, 0, 0], rot: 0.15, pose: 'kneel', emo: 'love', headPitch: -0.1, arms: 'pray'})], focus: null, bloom: 0.22},
  {id: 's08_plan', frames: 124, light: 'DAY', set: 'wild', props: [RIBS, WOOD, PLANK], desc: '"how to build the ark, right down to the door": Noah walks the long keel of the ark, pointing out its length',
    cam: {pos: [[0, [16.8, 1.8, 3.4]], [124, [17.6, 1.9, 3.1]]], look: [[0, [18.6, 1.0, -3.6]], [124, [20.6, 1.0, -3.8]]], fov: 40},
    cast: [noah({p: [[0, [17.4, 0, -2.6]], [124, [19.3, 0, -2.6]]], rot: 1.55, pose: 'walk', emo: 'confident', arms: 'point'})], focus: null},
  {id: 's09_work', frames: 90, light: 'DAY', set: 'wild', props: [PLANK, WOOD, RIBS], desc: '"So Noah gets to work. Verse 22": Noah, rod in hand, comes to the board',
    cam: {pos: [[0, [21.3, 1.5, 4.0]], [90, [21.1, 1.45, 3.4]]], look: [[0, [20.2, 1.0, 0.3]], [90, [20.2, 0.9, 0.4]]], fov: 38},
    cast: [noah({p: [[0, [19.0, 0, -0.9]], [50, [19.7, 0, 0.0]]], rot: 0.8, pose: 'walk', pose2: 'stand', poseT: [[42, 0], [56, 1]], holds: 'staff', emo: 'confident', headPitch: [[50, 0], [80, 0.3]]})], focus: null},
  {id: 's10_measure', frames: 72, light: 'DAY', set: 'wild', props: [PLANK, WOOD], desc: 'Genesis 6:22 "Thus Noah did": Noah kneels at the board and lays his rod along it (staging)',
    cam: {pos: [[0, [21.4, 1.35, 3.5]], [72, [21.25, 1.3, 3.1]]], look: [[0, [19.95, 0.75, 0.2]], [72, [19.95, 0.75, 0.2]]], fov: 38},
    cast: [noah({p: [19.75, 0, 0.0], rot: 0.55, pose: 'kneel', holds: 'staff', emo: 'confident', headPitch: 0.35})], focus: null},
  {id: 's11_built', frames: 73, light: 'GOLD', set: 'wild', props: [RIBS, WOOD, PLANK], desc: '"according to all that God commanded him, so he did": wide, the ark\'s first frame rises with Noah beside it',
    cam: {pos: [[0, [22.6, 2.0, 5.4]], [73, [22.2, 2.3, 5.6]]], look: [[0, [19.6, 1.2, -3.0]], [73, [19.6, 1.3, -3.2]]], fov: 40},
    cast: [noah({p: [20.4, 0, -1.6], rot: -0.9, holds: 'staff', emo: 'joy', headPitch: -0.1})], focus: null},
  {id: 's12_reader', frames: 128, light: 'NIGHT', set: 'room', lamp: 1.6, props: [{k: 'note', p: [1.36, 0.37, -1.55], s: 1.7, r: 0.1}], desc: '"Grace first, then obedience. Ephesians 2, verse 8": a believer reads Paul\'s letter by lamplight',
    cam: {pos: [[0, [2.0, 1.4, 3.2]], [128, [1.75, 1.3, 2.4]]], look: [[0, [0.9, 0.95, -1.4]], [128, [0.86, 0.95, -1.4]]], fov: 38},
    cast: [{who: 'elder', p: [0.5, 0, -1.3], rot: 0.9, pose: 'kneel', emo: 'compassion', headPitch: 0.25, arms: 'gesture'}], focus: null},
  {id: 's13_gift', frames: 85, light: 'GOLD', set: 'wild', props: [beam(20.0, 0.1)], desc: 'Ephesians 2:8 "by grace you have been saved through faith": a man on his knees lifts empty hands into the light',
    cam: {pos: [[0, [20.9, 1.4, 4.4]], [85, [20.7, 1.35, 3.8]]], look: [[0, [20, 1.0, 0.1]], [85, [20, 1.05, 0.1]]], fov: 38},
    cast: [{who: 'villager', p: [20, 0, 0.1], rot: 0.3, pose: 'kneel', emo: 'sad', emo2: 'joy', mix: [[20, 0], [70, 0.8]], headPitch: [[0, 0.2], [60, -0.2]], arms: 'pray', armTo: 'open', armT: [[20, 0], [60, 0.8]]}], focus: null, bloom: 0.24},
  {id: 's14_giftclose', frames: 92, light: 'GOLD', set: 'wild', props: [beam(20.0, 0.1)], desc: '"it is the gift of God": close on his face, lit and grateful',
    cam: {pos: [[0, [19.5, 1.2, 2.3]], [92, [19.55, 1.2, 1.95]]], look: [20, 1.12, 0.1], fov: 34},
    cast: [{who: 'villager', p: [20, 0, 0.1], rot: -0.25, pose: 'kneel', emo: 'joy', emo2: 'love', mix: [[10, 0], [60, 1]], headPitch: -0.2, arms: 'open'}], focus: [20, 1.12, 0.1], ap: 0.007, blur: 0.014, bloom: 0.22},
  {id: 's15_jesus', frames: 80, light: 'GOLD', set: 'wild', props: [WOOD], desc: '"That grace has a name: Jesus, God the Son": Jesus walks toward us in warm light',
    cam: {pos: [[0, [20.5, 1.5, 4.9]], [80, [20.4, 1.55, 3.7]]], look: [[0, [20.0, 1.35, -0.6]], [80, [20.0, 1.5, 0.5]]], fov: 38},
    cast: [{who: 'jesus', p: [[0, [19.8, 0, -1.3]], [80, [20.0, 0, 0.5]]], rot: 0.15, pose: 'walk', emo: 'compassion'}], focus: null, bloom: 0.22},
  {id: 's16_rescue', frames: 77, light: 'GOLD', set: 'wild', props: [], desc: '"who came to rescue us": Jesus reaches down to the kneeling man and lifts him',
    cam: {pos: [[0, [20.1, 1.5, 5.4]], [77, [20.1, 1.35, 4.7]]], look: [20.1, 1.05, 0.2], fov: 38},
    cast: [{who: 'jesus', p: [19.6, 0, 0.1], rot: 0.85, emo: 'love', lean: 0.12, headPitch: 0.2, arms: 'down', armTo: 'offer', armT: [[5, 0], [35, 1]]}, {who: 'villager', p: [20.75, 0, 0.35], rot: -0.95, pose: 'kneel', emo: 'sad', emo2: 'joy', mix: [[30, 0], [60, 1]], headPitch: [[20, 0.2], [55, -0.2]], arms: 'pray'}], focus: null, bloom: 0.22},
  {id: 's17_yours', frames: 88, light: 'GOLD', set: 'wild', props: [PLANK, WOOD, {k: 'crook', p: [20.0, 0.02, 0.95], r: 0.25}, beam(20.2, 0.6)], desc: '"What would your first step of obedience look like today?": back to the first board, the rod beside it, in soft light',
    cam: {pos: [[0, [21.8, 2.4, 4.2]], [88, [21.5, 2.1, 3.6]]], look: [[0, [20.3, 0.2, 0.3]], [88, [20.3, 0.25, 0.3]]], fov: 40}, cast: [], focus: null, bloom: 0.22},
  {id: 's18_end', frames: 105, light: 'SUNSET', set: 'village', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [105, [0.0, 1.61, 1.7]]], look: [[0, [1.3, 1.5, 0.1]], [105, [1.3, 1.62, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [70, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v6' as const} : s));

export const Q68: Episode = {id: 'q68', shots, mouth: mouth as any, shapes: shapes as any};

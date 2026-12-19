import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q85_mouth.json';
import shapes from './q85_shapes.json';

// Genesis: The Door Closes (Genesis 7:1-24; John 10:9). Timings fit q85_segs.json (30 fps). Rig v6 on every shot with people.
// God the Father only as soft light (`beam`) while the door shuts, never a figure. No drowning or loss is shown: the flood is only water around the ark.
// The ark (x 15..45, door at x 32 on the +z side, ramp down to z 2) stands in the wild set; its hold ('arkin') is a closed box at x -40; the floating ark is far off at z 130.
const ARK = (o: [number, number][] | number = 0, y = 0, z = -6, x = 30) => ({k: 'ark' as const, p: [x, y, z] as V3, o});
const RAIN = (x: number, z: number) => ({k: 'rain' as const, p: [x, 0, z] as V3});
const IN = {k: 'arkin' as const, p: [-40, 0, 0] as V3};
const beam = (x: number, z: number) => ({k: 'beam' as const, p: [x, 0, z] as V3});
const noah = (o: Partial<Act> = {}): Act => ({who: 'noah', p: [32.3, 0, 2.6], rot: 3.0, emo: 'neutral', ...o});
// walking up the ramp: ground until z 1.95, then the ramp rises to about 0.7 m at the door (z -2.35)
const rampY = (z: number) => (z >= 1.95 ? 0 : Math.min(0.62, ((1.95 - z) / 4.3) * 0.72));
const climb = (who: string, i: number, x: number): Act => {
  const z0 = 8.2 + i * 1.15, v = 0.062, keys = [0, 32, 64, 96, 129].map((t) => { const z = z0 - v * t; return [t, [x, rampY(z), z] as V3] as [number, V3]; });
  return {who, p: keys, rot: Math.PI, pose: 'walk', emo: 'neutral'};
};

const raw: Shot[] = [
  {id: 's01_door', frames: 112, light: 'GOLD', set: 'wild', props: [ARK()], desc: 'Hook "Noah didn\'t close the door of the ark. Someone else did.": Noah at the foot of the ramp looks up at the open door of the finished ark',
    cam: {pos: [[0, [33.9, 1.1, 6.6]], [112, [33.7, 1.4, 5.8]]], look: [[0, [32.3, 1.5, 2.2]], [112, [32.2, 1.8, 0.6]]], fov: 40},
    cast: [noah({rot: 2.75, headPitch: -0.3, emo: 'neutral', emo2: 'surprised', mix: [[30, 0], [90, 0.5]]})], focus: null},
  {id: 's02_built', frames: 118, light: 'GOLD', set: 'wild', props: [ARK()], desc: '"In Genesis, the Bible\'s first book, the ark is finally built.": wide, the long ark stands finished on the plain, Noah small beside the ramp',
    cam: {pos: [[0, [50, 2.4, 7.0]], [118, [52, 5.0, 10]]], look: [[0, [29, 3.0, -6]], [118, [28, 3.4, -6]]], fov: 42},
    cast: [noah({p: [32.6, 0, 2.9], rot: 0.6})], focus: null},
  {id: 's03_speaks', frames: 115, light: 'GOLD', set: 'wild', props: [ARK(), beam(32.3, 2.6)], desc: '"Then God speaks. Genesis 7, verse 1": soft light falls on Noah; he turns into it and looks up',
    cam: {pos: [[0, [33.3, 1.45, 6.6]], [115, [33.1, 1.5, 5.4]]], look: [[0, [32.3, 1.3, 2.6]], [115, [32.3, 1.5, 2.6]]], fov: 38},
    cast: [noah({rot: [[0, 2.6], [50, 0.3]], emo: 'surprised', emo2: 'joy', mix: [[50, 0], [105, 0.5]], headPitch: [[40, 0], [95, -0.2]]})], focus: null, bloom: 0.24},
  {id: 's04_come', frames: 99, light: 'GOLD', set: 'wild', props: [ARK(), {k: 'warm', p: [32.6, 2.4, 4.0]}], desc: 'Genesis 7:1 "Come into the ark, you and all your household": close on Noah listening, hand to his heart',
    cam: {pos: [[0, [32.0, 1.62, 5.3]], [99, [32.05, 1.62, 4.8]]], look: [32.3, 1.6, 2.6], fov: 34},
    cast: [noah({rot: 0.15, emo: 'joy', emo2: 'love', mix: [[5, 0], [50, 1]], headPitch: -0.1, arms: 'down', armTo: 'heart', armT: [[6, 0], [40, 1]]})], focus: [32.3, 1.65, 2.6], ap: 0.007, blur: 0.014, bloom: 0.1},
  {id: 's05_family', frames: 129, light: 'GOLD', set: 'wild', props: [ARK()], desc: '"So Noah goes in, with his wife, his three sons and their wives": the eight walk up the ramp to the door',
    cam: {pos: [[0, [35.2, 2.0, 10.5]], [129, [34.8, 2.2, 9.0]]], look: [[0, [32.2, 1.0, 4.0]], [129, [32.1, 1.2, 1.0]]], fov: 42},
    cast: [climb('noah', 0, 32.2), climb('noahwife', 1, 32.5), climb('shem', 2, 31.9), climb('wifea', 3, 32.4), climb('ham', 4, 32.0), climb('wifeb', 5, 32.5), climb('japheth', 6, 31.9), climb('wifec', 7, 32.3)], focus: null},
  {id: 's06_pairs', frames: 122, light: 'GOLD', set: 'wild', props: [ARK(), {k: 'pairs', p: [25.5, 0, 3.2]}], desc: '"The animals come too, two by two, just as God commanded": pairs of oxen, donkeys and sheep walk along the ark toward the ramp',
    cam: {pos: [[0, [31.5, 1.3, 6.8]], [122, [31.0, 1.4, 6.4]]], look: [[0, [23.5, 0.7, 3.2]], [122, [25.0, 0.7, 3.2]]], fov: 40}, cast: [], focus: null},
  {id: 's07_flood', frames: 82, light: 'NIGHT', set: 'wild', fx: 'wind', props: [ARK(), RAIN(32, 2), RAIN(22, -2), {k: 'warm', p: [32.0, 1.6, -1.6]}], desc: '"Seven days later, the flood begins": dark storm sky, heavy rain on the ark, the door still open',
    cam: {pos: [[0, [41, 2.4, 12.5]], [82, [40, 2.9, 11.2]]], look: [[0, [31, 2.8, -5]], [82, [31, 3.0, -5]]], fov: 42}, cast: [], focus: null, bloom: 0.2},
  {id: 's08_watch', frames: 102, light: 'NIGHT', set: 'wild', props: [ARK(), RAIN(32, 2), {k: 'warm', p: [32.6, 2.2, 0.2]}], desc: '"Now watch the door. Genesis 7, verse 16": rain at the open door; Noah stands in the doorway at the top of the ramp, looking out',
    cam: {pos: [[0, [33.4, 1.75, 3.4]], [102, [33.1, 1.8, 2.5]]], look: [[0, [32.0, 1.6, -1.95]], [102, [32.0, 1.7, -1.95]]], fov: 38},
    cast: [noah({p: [32.0, 0.62, -1.95], rot: 0.1, emo: 'neutral', emo2: 'anxious', mix: [[20, 0], [80, 0.6]], headPitch: -0.05})], focus: null},
  {id: 's09_shut', frames: 68, light: 'NIGHT', set: 'wild', props: [ARK([[6, 0], [52, 1]]), RAIN(32, 2), beam(32.0, -1.2), {k: 'warm', p: [32.0, 2.0, -3.6]}], desc: 'Genesis 7:16 "and the LORD shut him in": soft light falls on the door as it swings shut (no figure)',
    cam: {pos: [[0, [35.0, 1.6, 4.8]], [68, [34.8, 1.65, 4.3]]], look: [32.0, 1.6, -2.3], fov: 38},
    cast: [], focus: null, bloom: 0.26},
  {id: 's10_inside', frames: 92, light: 'NIGHT', set: 'wild', props: [IN], desc: '"Noah didn\'t shut himself in. God did.": inside the ark by lamplight, Noah and his wife look at the shut door',
    cam: {pos: [[0, [-39.75, 1.55, 3.8]], [92, [-39.85, 1.5, 3.2]]], look: [[0, [-39.95, 1.35, 0.3]], [92, [-39.95, 1.4, 0.3]]], fov: 40},
    cast: [{who: 'noah', p: [-40.35, 0.05, 0.4], rot: 0.25, emo: 'surprised', emo2: 'compassion', mix: [[20, 0], [80, 0.7]], headPitch: -0.05}, {who: 'noahwife', p: [-39.45, 0.05, 0.1], rot: -0.2, emo: 'anxious', emo2: 'compassion', mix: [[30, 0], [85, 0.8]], arms: 'pray'}], focus: null},
  {id: 's11_waters', frames: 81, light: 'SUNSET', set: 'wild', props: [ARK(1, 0.9, 130, 0), {k: 'flood', p: [0, 1.3, 130]}], desc: '"For a hundred and fifty days, the waters covered the earth": the shut ark floats alone on wide water (no people in the water)',
    cam: {pos: [[0, [-34, 4.2, 137]], [81, [-31, 4.6, 136]]], look: [[0, [-2, 2.6, 130]], [81, [-1, 2.8, 130]]], fov: 40}, cast: [], focus: null, bloom: 0.2},
  {id: 's12_lived', frames: 82, light: 'NIGHT', set: 'wild', props: [IN], desc: '"Everyone inside the ark lived.": the family together by the lamp, calm, the animals in their stalls behind',
    cam: {pos: [[0, [-40.0, 1.5, 4.0]], [82, [-40.0, 1.45, 3.5]]], look: [[0, [-39.9, 1.2, 0]], [82, [-39.9, 1.25, 0]]], fov: 42},
    cast: [{who: 'noah', p: [-40.9, 0.05, 0.2], rot: 0.45, emo: 'love', headPitch: 0}, {who: 'noahwife', p: [-40.2, 0.05, -0.15], rot: 0.15, emo: 'joy'}, {who: 'shem', p: [-39.3, 0.05, -0.4], rot: -0.3, emo: 'compassion'}, {who: 'wifea', p: [-38.7, 0.05, 0.2], rot: -0.5, emo: 'joy'}], focus: null},
  {id: 's13_jesus', frames: 73, light: 'GOLD', set: 'wild', props: [{k: 'pasture', p: [-20, 0, -2]}], desc: '"Long after, Jesus called Himself the door": Jesus walks toward us across a green pasture in warm light',
    cam: {pos: [[0, [-19.5, 1.5, 5.2]], [73, [-19.6, 1.55, 4.0]]], look: [[0, [-20, 1.35, -0.8]], [73, [-20, 1.5, 0.3]]], fov: 38},
    cast: [{who: 'jesus', p: [[0, [-20.2, 0, -1.6]], [73, [-20, 0, 0.3]]], rot: 0.15, pose: 'walk', emo: 'compassion'}], focus: null, bloom: 0.22},
  {id: 's14_close', frames: 73, light: 'GOLD', set: 'wild', props: [{k: 'pasture', p: [-20, 0, -2]}], desc: '"John 10, verse 9": close on Jesus, hand to His heart',
    cam: {pos: [[0, [-20.4, 1.6, 2.7]], [73, [-20.35, 1.6, 2.25]]], look: [-20, 1.57, 0.3], fov: 34},
    cast: [{who: 'jesus', p: [-20, 0, 0.3], rot: -0.15, emo: 'compassion', emo2: 'love', mix: [[5, 0], [50, 1]], arms: 'down', armTo: 'heart', armT: [[6, 0], [40, 1]]}], focus: [-20, 1.6, 0.3], ap: 0.007, blur: 0.014, bloom: 0.2},
  {id: 's15_iam', frames: 127, light: 'GOLD', set: 'wild', props: [{k: 'pasture', p: [-20, 0, -2]}, {k: 'lamb', p: [-19.3, 0, 0.6], r: 2.6}, {k: 'lamb', p: [-20.8, 0, 0.9], r: 0.4}], desc: 'John 10:9 "I am the door. If anyone enters by Me, he will be saved": Jesus with open arms, lambs at His feet',
    cam: {pos: [[0, [-21.3, 1.4, 4.6]], [127, [-21.0, 1.45, 3.7]]], look: [[0, [-20, 1.15, 0]], [127, [-20, 1.25, 0]]], fov: 38},
    cast: [{who: 'jesus', p: [-20, 0, 0], rot: 0.25, emo: 'love', arms: [[0, 'down'], [30, 'open']], headPitch: 0.05}], focus: null, bloom: 0.22},
  {id: 's16_anyone', frames: 136, light: 'GOLD', set: 'wild', props: [{k: 'pasture', p: [-20, 0, -2]}], desc: '"Jesus is God the Son. And He says anyone may come in through Him.": Jesus welcomes a man and a woman walking up to Him',
    cam: {pos: [[0, [-19.4, 1.5, 5.8]], [136, [-19.6, 1.45, 4.7]]], look: [[0, [-19.7, 1.3, 0]], [136, [-19.8, 1.3, 0]]], fov: 40},
    cast: [{who: 'jesus', p: [-20.5, 0, 0], rot: 0.75, emo: 'love', arms: [[0, 'open'], [80, 'offer']]},
      {who: 'villager', p: [[0, [-17.6, 0, 0.9]], [70, [-19.2, 0, 0.35]]], rot: -1.25, pose: 'walk', pose2: 'stand', poseT: [[60, 0], [76, 1]], emo: 'neutral', emo2: 'joy', mix: [[70, 0], [120, 1]]},
      {who: 'villwoman', p: [[0, [-17.9, 0, -0.3]], [80, [-19.4, 0, -0.45]]], rot: -1.1, pose: 'walk', pose2: 'stand', poseT: [[70, 0], [86, 1]], emo: 'neutral', emo2: 'joy', mix: [[80, 0], [130, 1]]}], focus: null, bloom: 0.2},
  {id: 's17_end', frames: 112, light: 'SUNSET', set: 'village', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [112, [0.0, 1.61, 1.7]]], look: [[0, [1.3, 1.5, 0.1]], [112, [1.3, 1.62, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [70, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v6' as const} : s));

export const Q85: Episode = {id: 'q85', shots, mouth: mouth as any, shapes: shapes as any};

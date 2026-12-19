import {Episode, Shot, Act, V3} from '../Engine';

// STYLE TEST (19 Dec 2026, never post): the first 31.6 s of q85 (Genesis 7, hook to "the LORD shut him in") re-staged on rig v7
// with cinematic camera and light: low angles, push-ins, a crane reveal, a ground-level animal pass, foreground layers with depth of field,
// rim light, handheld drift. Same voice, same lines, same timing as the posted q85, so the two can be compared side by side.
const ARK = (o: [number, number][] | number = 0) => ({k: 'ark' as const, p: [30, 0, -6] as V3, o});
const RAIN = (x: number, z: number) => ({k: 'rain' as const, p: [x, 0, z] as V3});
const beam = (x: number, z: number) => ({k: 'beam' as const, p: [x, 0, z] as V3});
const noah = (o: Partial<Act> = {}): Act => ({who: 'noah', p: [32.3, 0, 2.6], rot: 3.0, emo: 'neutral', ...o});
const rampY = (z: number) => (z >= 1.95 ? 0 : Math.min(0.62, ((1.95 - z) / 4.3) * 0.72));
const climb = (who: string, i: number, x: number): Act => {
  const z0 = 8.2 + i * 1.15, v = 0.062, keys = [0, 32, 64, 96, 129].map((t) => { const z = z0 - v * t; return [t, [x, rampY(z), z] as V3] as [number, V3]; });
  return {who, p: keys, rot: Math.PI, pose: 'walk', emo: 'neutral'};
};

const shots: Shot[] = [
  {id: 'c01_door', frames: 112, light: 'GOLD', set: 'wild', props: [ARK()], cine: {fg: 'grass'}, desc: 'Hook: low push from behind Noah toward the dark open door, grass blurred in the foreground',
    cam: {pos: [[0, [33.6, 0.62, 7.6]], [112, [33.0, 0.85, 5.4]]], look: [[0, [32.3, 1.35, 2.6]], [112, [32.1, 2.0, -1.2]]], fov: 38},
    cast: [noah({rot: 2.85, headPitch: [[0, 0], [70, -0.32]], emo: 'neutral', emo2: 'surprised', mix: [[30, 0], [90, 0.5]]})], focus: [[0, [32.3, 1.5, 2.6]], [112, [32.3, 1.6, 2.6]]], ap: 0.006, blur: 0.016, bloom: 0.16},
  {id: 'c02_reveal', frames: 118, light: 'GOLD', set: 'wild', props: [ARK()], cine: {fg: 'rocks'}, desc: '"the ark is finally built": crane up from behind rocks to reveal the whole ark',
    cam: {pos: [[0, [47, 0.7, 9.5]], [118, [51, 6.2, 12.5]]], look: [[0, [36, 1.6, -3]], [118, [28, 3.2, -6]]], fov: 42},
    cast: [noah({p: [32.6, 0, 2.9], rot: 0.6})], focus: [[0, [36, 1.6, -3]], [118, [30, 3, -5]]], ap: 0.003, blur: 0.012, bloom: 0.2},
  {id: 'c03_speaks', frames: 115, light: 'GOLD', set: 'wild', props: [ARK(), beam(32.0, -0.6), {k: 'warm', p: [32.3, 2.6, 1.2]}], desc: '"Then God speaks": the camera circles low as Noah turns into the light',
    cam: {pos: [[0, [34.4, 0.95, 4.6]], [115, [32.0, 1.05, 5.6]]], look: [[0, [32.3, 1.45, 2.6]], [115, [32.3, 1.6, 2.6]]], fov: 36},
    cast: [noah({rot: [[0, 2.6], [50, 0.3]], emo: 'surprised', emo2: 'joy', mix: [[50, 0], [105, 0.5]], headPitch: [[40, 0], [95, -0.22]]})], focus: [32.3, 1.6, 2.6], ap: 0.005, blur: 0.012, bloom: 0.18},
  {id: 'c04_come', frames: 99, light: 'GOLD', set: 'wild', props: [ARK(), {k: 'warm', p: [32.6, 2.4, 4.0]}], desc: 'Genesis 7:1: slow push into a close-up of Noah, hand to his heart',
    cam: {pos: [[0, [32.15, 1.58, 4.9]], [99, [32.2, 1.62, 3.85]]], look: [[0, [32.3, 1.55, 2.6]], [99, [32.3, 1.66, 2.6]]], fov: 32},
    cast: [noah({rot: 0.12, emo: 'joy', emo2: 'love', mix: [[5, 0], [50, 1]], headPitch: -0.12, arms: 'down', armTo: 'heart', armT: [[6, 0], [40, 1]]})], focus: [32.3, 1.66, 2.6], ap: 0.008, blur: 0.016, bloom: 0.14},
  {id: 'c05_family', frames: 129, light: 'GOLD', set: 'wild', props: [ARK()], cine: {fg: 'wood'}, desc: 'the family walks up the ramp: the camera waits by the ramp and pans with them as they come up to the door, timber in the foreground',
    cam: {pos: [[0, [34.9, 1.2, 1.6]], [129, [34.5, 1.55, 0.9]]], look: [[0, [32.2, 1.25, 7.0]], [70, [32.2, 1.3, 4.2]], [129, [32.1, 1.45, 0.2]]], fov: 40},
    cast: [climb('noah', 0, 32.2), climb('noahwife', 1, 32.5), climb('shem', 2, 31.9), climb('wifea', 3, 32.4), climb('ham', 4, 32.0), climb('wifeb', 5, 32.5), climb('japheth', 6, 31.9), climb('wifec', 7, 32.3)],
    focus: [[0, [32.2, 1.3, 7.0]], [129, [32.2, 1.4, 1.0]]], ap: 0.004, blur: 0.012},
  {id: 'c06_pairs', frames: 122, light: 'GOLD', set: 'wild', props: [ARK(), {k: 'pairs', p: [25.5, 0, 3.2]}], cine: {fg: 'grass'}, desc: 'the animals: ground-level camera as the pairs walk toward and past it',
    cam: {pos: [[0, [30.6, 0.45, 4.9]], [122, [30.9, 0.5, 4.6]]], look: [[0, [24.5, 0.75, 3.0]], [122, [27.5, 0.8, 3.2]]], fov: 40},
    cast: [], focus: [[0, [25.8, 0.8, 3.2]], [122, [28.0, 0.8, 3.2]]], ap: 0.004, blur: 0.012, bloom: 0.18},
  {id: 'c07_flood', frames: 82, light: 'NIGHT', set: 'wild', fx: 'wind', props: [ARK(), RAIN(32, 2), RAIN(22, -2), {k: 'warm', p: [32.0, 1.6, -1.6]}], cine: {hand: 0.025, rimK: 0.6}, desc: '"the flood begins": storm, handheld push toward the lit doorway',
    cam: {pos: [[0, [40, 1.6, 13]], [82, [37.5, 2.0, 9.5]]], look: [[0, [32, 2.2, -2.5]], [82, [32, 2.0, -2.5]]], fov: 40}, cast: [], focus: null, bloom: 0.24},
  {id: 'c08_watch', frames: 102, light: 'NIGHT', set: 'wild', props: [ARK(), RAIN(32, 2), {k: 'warm', p: [32.0, 1.7, -2.8]}], cine: {hand: 0.018, rim: '#8eb0ff'}, desc: '"Now watch the door": low push toward Noah in the doorway, lamp-lit from inside, moonlit rim',
    cam: {pos: [[0, [32.9, 1.05, 4.2]], [102, [32.6, 1.25, 2.3]]], look: [[0, [32.0, 1.65, -1.95]], [102, [32.0, 1.75, -1.95]]], fov: 36},
    cast: [noah({p: [32.0, 0.62, -1.95], rot: 0.1, emo: 'neutral', emo2: 'anxious', mix: [[20, 0], [80, 0.6]], headPitch: -0.08, gaze: [[0, [0.2, -0.1]], [60, [-0.15, -0.15]]]})], focus: [32.0, 1.7, -1.95], ap: 0.005, blur: 0.012, bloom: 0.22},
  {id: 'c09_shut', frames: 68, light: 'NIGHT', set: 'wild', props: [ARK([[6, 0], [46, 1]]), RAIN(32, 2), beam(32.0, -1.2), {k: 'warm', p: [32.0, 2.0, -3.6]}], cine: {hand: 0.03}, desc: 'Genesis 7:16 "and the LORD shut him in": tight on the door as it swings shut in soft light; the camera jolts as it closes',
    cam: {pos: [[0, [34.2, 1.35, 3.6]], [44, [33.6, 1.45, 2.4]], [50, [33.62, 1.42, 2.38]], [68, [33.55, 1.45, 2.3]]], look: [[0, [32.0, 1.55, -2.3]], [46, [32.0, 1.6, -2.3]], [49, [32.0, 1.52, -2.3]], [68, [32.0, 1.6, -2.3]]], fov: 36},
    cast: [], focus: null, bloom: 0.32},
];
export const Q85C: Episode = {id: 'q85c', shots: shots.map((s) => ({...s, rig: 'v7' as const}))};

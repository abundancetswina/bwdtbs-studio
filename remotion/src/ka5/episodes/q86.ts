import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q86_mouth.json';
import shapes from './q86_shapes.json';

// Genesis: The Olive Leaf (Genesis 8:1-19; Matthew 24:35). Timings fit q86_segs.json (30 fps). Rig v7 on every shot with people.
// God the Father only as soft light (`beam`) and the wind of Genesis 8:1, never a figure. No bodies, no loss shown: only water, mountain tops and the ark.
// The floating ark sits at z 130 on the flood (as in q85 s11); its hold ('arkin') is the closed box at x -40; the dry-ground ark (door + ramp) is q85's at x 30.
const FLOAT = (y = 0.9) => ({k: 'ark' as const, p: [0, y, 130] as V3, o: 1});
const SEA = (y = 1.3) => ({k: 'flood' as const, p: [0, y, 130] as V3});
const ARK = (o: [number, number][] | number = 1) => ({k: 'ark' as const, p: [30, 0, -6] as V3, o});
const IN = {k: 'arkin' as const, p: [-40, 0, 0] as V3};
const beam = (x: number, y: number, z: number) => ({k: 'beam' as const, p: [x, y, z] as V3});
const RAIL = (leaf: boolean) => ({k: leaf ? 'doveleaf' as const : 'dove' as const, p: [-39.4, 0.69, -2.9] as V3, s: 1.2, r: -1.0});
const noahIn = (o: Partial<Act> = {}): Act => ({who: 'noah', p: [-39.95, 0.05, -1.6], rot: 0.6, emo: 'neutral', ...o});
const out = (who: string, i: number, x: number, n: number): Act => {
  // walking out of the door and down the ramp (door at z -2.3, ramp foot at z 1.95); people still behind the door are hidden inside the hull
  const rampY = (z: number) => (z >= 1.95 ? 0 : Math.min(0.62, ((1.95 - z) / 4.3) * 0.72));
  const z0 = -1.6 - i * 1.0, v = 0.06, keys = [0, Math.round(n / 2), n].map((t) => { const z = z0 + v * t; return [t, [x, rampY(z), z] as V3] as [number, V3]; });
  return {who, p: keys, rot: 0, pose: 'walk', emo: 'joy', lin: true} as Act;
};
const jesus = (o: Partial<Act> = {}): Act => ({who: 'jesus', p: [1.3, 0, 0.1], rot: -0.64, emo: 'compassion', ...o});
const disciples = (): Act[] => [
  {who: 'peter', p: [-0.2, 0, 1.5], rot: 2.32, emo: 'neutral', emo2: 'joy', mix: [[20, 0], [90, 0.4]]},
  {who: 'john', p: [0.5, 0, 2.0], rot: 2.74, emo: 'compassion'},
  {who: 'andrew', p: [-0.6, 0, 0.7], rot: 2.0, emo: 'neutral'},
];

const raw: Shot[] = [
  {id: 's01_leaf', frames: 132, light: 'NIGHT', set: 'wild', props: [IN, RAIL(true), {k: 'warm', p: [-39.3, 1.8, -1.0]}], cine: {hand: 0.01}, desc: 'Hook "The dove came back with a leaf. Noah still didn\'t leave.": inside the ark by lamplight, the dove sits on the rail with a fresh olive leaf; Noah looks at it, then toward the shut door',
    cam: {pos: [[0, [-38.85, 1.7, 1.6]], [132, [-38.95, 1.68, 1.25]]], look: [[0, [-39.65, 1.45, -2.1]], [132, [-39.7, 1.5, -2.0]]], fov: 42},
    cast: [noahIn({headPitch: [[0, 0.3], [80, 0.05]], rot: [[0, 1.2], [90, 0.5]], emo: 'surprised', emo2: 'neutral', mix: [[60, 0], [120, 0.7]]})], focus: [[0, [-39.4, 0.75, -2.9]], [132, [-39.95, 1.5, -1.6]]], ap: 0.005, blur: 0.012},
  {id: 's02_flood', frames: 88, light: 'DAY', set: 'wild', props: [FLOAT(), SEA()], desc: '"In Genesis, the Bible\'s first book, the flood covers the earth": the shut ark alone on endless water',
    cam: {pos: [[0, [-64, 6.5, 141]], [88, [-60, 6.8, 140]]], look: [[0, [0, 3.4, 130]], [88, [0, 3.6, 130]]], fov: 40}, cast: [], focus: null},
  {id: 's03_drift', frames: 94, light: 'DAY', set: 'wild', props: [FLOAT(), SEA()], desc: '"Genesis 8, verse 1": closer, low over the water, the ark drifts past',
    cam: {pos: [[0, [-42, 2.0, 150]], [94, [-40, 2.2, 151]]], look: [[0, [-4, 3.6, 130]], [94, [-1, 3.8, 130]]], fov: 40}, cast: [], focus: null},
  {id: 's04_remembered', frames: 68, light: 'GOLD', set: 'wild', fx: 'wind', props: [FLOAT(), SEA(), beam(0, 0, 130)], desc: 'Genesis 8:1 "Then God remembered Noah": soft light falls on the ark and a wind passes over the water (no figure)',
    cam: {pos: [[0, [-62, 7.5, 146]], [68, [-58, 8.5, 145]]], look: [[0, [0, 7.0, 130]], [68, [0, 8.0, 130]]], fov: 42}, cast: [], focus: null, bloom: 0.26},
  {id: 's05_ararat', frames: 125, light: 'GOLD', set: 'wild', props: [FLOAT(0.4), SEA(0.6), {k: 'peaks', p: [-12, 0, 118]}], desc: '"The waters go down. The ark rests on the mountains of Ararat": lower water, rocky mountain tops around the resting ark',
    cam: {pos: [[0, [-78, 6.5, 142]], [125, [-72, 9.0, 141]]], look: [[0, [-10, 2.2, 122]], [125, [-10, 2.6, 122]]], fov: 42}, cast: [], focus: null},
  {id: 's06_out', frames: 63, light: 'DAY', set: 'wild', props: [FLOAT(0.4), SEA(0.6), {k: 'peaks', p: [-12, 0, 118]}, {k: 'dove', p: [-14.5, 6.5, 130], s: 3, r: Math.PI, o: [[0, 0], [63, 0.75]]}], desc: '"Noah sends out a dove": a white dove leaves the ark\'s window band and flies out over the water',
    cam: {pos: [[0, [-42, 7.5, 137]], [63, [-42, 8.0, 137]]], look: [[0, [-15, 6.8, 130]], [63, [-30, 10.5, 131]]], fov: 42}, cast: [], focus: null},
  {id: 's07_nowhere', frames: 71, light: 'DAY', set: 'wild', props: [SEA(0.6), {k: 'dove', p: [26, 3.2, 150], s: 3, r: 0, o: [[0, 0], [71, 0.75]]}], desc: '"She finds nowhere to land, and comes back": the dove flies low over water with no land anywhere',
    cam: {pos: [[0, [34, 2.6, 160]], [71, [36, 3.0, 160]]], look: [[0, [30, 3.6, 150]], [71, [42, 5.0, 150]]], fov: 40}, cast: [], focus: null},
  {id: 's08_again', frames: 123, light: 'NIGHT', set: 'wild', desc: '"A week later, he sends her again. Genesis 8, verse 11": inside, Noah reaches gently toward the dove on the rail',
    props: [IN, RAIL(false), {k: 'warm', p: [-39.3, 1.8, -1.0]}], cam: {pos: [[0, [-41.3, 1.55, 0.7]], [123, [-41.1, 1.5, 0.3]]], look: [[0, [-39.7, 1.1, -2.2]], [123, [-39.7, 1.1, -2.2]]], fov: 40},
    cast: [noahIn({rot: 0.2, emo: 'compassion', headPitch: 0.25, arms: 'down', armTo: 'reach', armT: [[20, 0], [70, 1]]})], focus: null},
  {id: 's09_olive', frames: 116, light: 'SUNSET', set: 'wild', props: [FLOAT(0.4), SEA(0.6), {k: 'peaks', p: [-12, 0, 118]}, {k: 'doveleaf', p: [-42, 4.6, 131.5], s: 3, r: 0, o: [[0, 0], [116, 0.85]]}], desc: 'Genesis 8:11 "and behold, a freshly plucked olive leaf was in her mouth": in the evening light the dove flies back to the ark with the leaf',
    cam: {pos: [[0, [-50, 6.0, 140]], [116, [-49, 6.8, 140]]], look: [[0, [-41, 5.2, 131.5]], [60, [-31, 8.0, 131.5]], [116, [-22, 10.5, 131]]], fov: 40}, cast: [], focus: null, bloom: 0.2},
  {id: 's10_dry', frames: 110, light: 'GOLD', set: 'wild', props: [ARK(1)], cine: {fg: 'grass'}, desc: '"Later, Noah sees dry ground": the ark stands on dry land, grass blurred in the foreground, door still shut',
    cam: {pos: [[0, [48, 1.0, 12]], [110, [46, 2.2, 13]]], look: [[0, [30, 2.6, -5]], [110, [30, 3.0, -5]]], fov: 42}, cast: [], focus: [30, 2.8, -4], ap: 0.003, blur: 0.012},
  {id: 's11_waits', frames: 116, light: 'NIGHT', set: 'wild', props: [IN, {k: 'warm', p: [-40.2, 1.9, 1.4]}], desc: '"Still, he goes out only when God speaks. Genesis 8, verse 16": inside by the lamp, Noah waits quietly, hands folded',
    cam: {pos: [[0, [-40.0, 1.55, 2.4]], [116, [-40.0, 1.6, 1.7]]], look: [-40.1, 1.45, -0.6], fov: 36},
    cast: [{who: 'noah', p: [-40.1, 0.05, -0.6], rot: 0.05, emo: 'reverent' as any, emo2: 'compassion', mix: [[40, 0], [110, 0.5]], arms: 'pray', headPitch: 0.05}], focus: [-40.1, 1.55, -0.6], ap: 0.006, blur: 0.012},
  {id: 's12_go', frames: 152, light: 'GOLD', set: 'wild', props: [ARK([[12, 1], [80, 0]]), beam(32.0, 0, -1.2), {k: 'warm', p: [32.0, 2.0, -3.6]}], desc: 'Genesis 8:16 "Go out of the ark...": soft light falls on the door as it swings open onto dry land (no figure)',
    cam: {pos: [[0, [38.5, 2.2, 9.0]], [152, [37.6, 2.1, 7.6]]], look: [[0, [32.5, 1.9, -2.0]], [152, [32.5, 1.8, -2.0]]], fov: 40}, cast: [], focus: null, bloom: 0.26},
  {id: 's13_goes', frames: 51, light: 'GOLD', set: 'wild', props: [ARK(0)], desc: '"So Noah goes out.": Noah and his wife step out of the door and down the ramp into the light',
    cam: {pos: [[0, [33.6, 1.5, 6.4]], [51, [33.5, 1.5, 6.0]]], look: [[0, [32.1, 1.4, -0.8]], [51, [32.1, 1.4, 0.4]]], fov: 40},
    cast: [out('noah', 0, 32.2, 51), out('noahwife', 1, 32.5, 51), out('shem', 2, 31.9, 51)], focus: null},
  {id: 's14_jesus', frames: 95, light: 'GOLD', set: 'village', desc: '"Jesus said, in Matthew 24, verse 35": Jesus teaches three disciples in the warm village light',
    cam: {pos: [[0, [-1.2, 1.7, 3.7]], [95, [-1.05, 1.68, 3.4]]], look: [[0, [1.1, 1.4, 0.3]], [95, [1.15, 1.45, 0.3]]], fov: 44},
    cast: [jesus({arms: 'gesture'}), ...disciples()], focus: null},
  {id: 's15_words', frames: 76, light: 'GOLD', set: 'village', desc: 'Matthew 24:35 "Heaven and earth will pass away...": close on Jesus, one open-hand gesture',
    cam: {pos: [[0, [0.15, 1.62, 0.95]], [76, [0.25, 1.62, 0.85]]], look: [1.3, 1.6, 0.1], fov: 36},
    cast: [jesus({emo: 'compassion', emo2: 'love', mix: [[10, 0], [60, 0.6]], arms: 'down', armTo: 'open', armT: [[8, 0], [40, 1]]}), ...disciples()], focus: [1.3, 1.6, 0.1], ap: 0.007, blur: 0.014, bloom: 0.12},
  {id: 's16_listen', frames: 79, light: 'GOLD', set: 'village', desc: '"...but My words will by no means pass away": over Jesus\' shoulder onto the listening disciples',
    cam: {pos: [[0, [2.3, 1.72, 0.7]], [79, [2.15, 1.7, 0.75]]], look: [-0.1, 1.45, 1.35], fov: 40},
    cast: [jesus({arms: 'open'}), ...disciples()], focus: [0.0, 1.5, 1.6], ap: 0.005, blur: 0.012},
  {id: 's17_god', frames: 130, light: 'SUNSET', set: 'village', dusk: true, life: false, desc: '"Jesus is God the Son. His word is worth waiting for.": Jesus at sunset, open arms, slow push in',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [130, [0.0, 1.61, 1.7]]], look: [[0, [1.3, 1.5, 0.1]], [130, [1.3, 1.62, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [80, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
  {id: 's18_end', frames: 101, light: 'SUNSET', set: 'wild', props: [ARK(0), {k: 'doveleaf', p: [33.6, 0.37, 3.4], s: 1.2, r: -1.03}, {k: 'wood', p: [33.6, 0, 3.4]}], desc: 'Closing image (back to the opening object): the dove with the olive leaf rests outside the open ark at sunset (Follow card added in finishing)',
    cam: {pos: [[0, [35.6, 1.15, 6.6]], [101, [35.3, 1.05, 6.0]]], look: [[0, [33.2, 0.8, 2.0]], [101, [33.2, 0.75, 2.2]]], fov: 38}, cast: [], focus: [33.6, 0.4, 3.4], ap: 0.008, blur: 0.016, bloom: 0.28},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q86: Episode = {id: 'q86', shots, mouth: mouth as any, shapes: shapes as any};

import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q87_mouth.json';
import shapes from './q87_shapes.json';

// Genesis: The First Altar After the Flood (Genesis 8:18-22; Ephesians 5:2). Timings fit q87_segs.json (30 fps). Rig v7 on every shot with people.
// God the Father only as soft light from above (`beam`), never a figure. The burnt offering is shown only as fire and smoke on the stone altar (no animal on it).
// The dry-ground ark (door open, ramp) is q85/q86's at x 30; the family's altar stands in front of it at AL.
const ARK = {k: 'ark' as const, p: [30, 0, -6] as V3, o: 0};
const AL: V3 = [37, 0, 4.5];
const ALTAR = {k: 'altar' as const, p: AL};
const FIRE = {k: 'altarfire' as const, p: AL};
const beam = (x: number, y: number, z: number) => ({k: 'beam' as const, p: [x, y, z] as V3});
const at = (dx: number, dz: number): V3 => [AL[0] + dx, 0, AL[2] + dz];
const face = (from: V3, to: V3 = AL) => Math.atan2(to[0] - from[0], to[2] - from[2]);
const P = (who: string, dx: number, dz: number, o: Partial<Act> = {}): Act => { const p = at(dx, dz); return {who, p, rot: face(p), emo: 'neutral', ...o}; };
const family = (o: Partial<Act> = {}): Act[] => [
  P('noahwife', -1.2, -1.6, o), P('shem', -0.3, -2.2, o), P('wifea', 0.7, -2.3, o), P('ham', 1.6, -1.8, o), P('wifeb', 2.3, -1.0, o), P('japheth', -2.1, -0.9, o), P('wifec', -2.6, -0.1, o),
];
const out = (who: string, i: number, x: number, n: number): Act => {
  // walking out of the door and down the ramp (door at z -2.3, ramp foot at z 1.95)
  const rampY = (z: number) => (z >= 1.95 ? 0 : Math.min(0.62, ((1.95 - z) / 4.3) * 0.72));
  const z0 = -1.6 - i * 1.0, v = 0.05, keys = [0, Math.round(n / 2), n].map((t) => { const z = z0 + v * t; return [t, [x, rampY(z), z] as V3] as [number, V3]; });
  return {who, p: keys, rot: 0, pose: 'walk', emo: 'joy', lin: true} as Act;
};
const jesus = (o: Partial<Act> = {}): Act => ({who: 'jesus', p: [1.3, 0, 0.1], rot: -0.64, emo: 'compassion', ...o});
const disciples = (): Act[] => [
  {who: 'peter', p: [-0.2, 0, 1.5], rot: 2.32, emo: 'neutral'},
  {who: 'john', p: [0.5, 0, 2.0], rot: 2.74, emo: 'compassion'},
  {who: 'andrew', p: [-0.6, 0, 0.7], rot: 2.0, emo: 'neutral'},
];

const raw: Shot[] = [
  {id: 's01_step', frames: 145, light: 'GOLD', set: 'wild', props: [ARK], desc: 'Hook "Noah steps off the ark. The first thing he builds is not a house.": Noah walks down the ramp from the open ark onto dry ground, the family behind him',
    cam: {pos: [[0, [34.4, 1.55, 6.8]], [145, [34.0, 1.5, 6.1]]], look: [[0, [32.3, 1.35, -0.6]], [145, [32.3, 1.35, 1.6]]], fov: 42},
    cast: [out('noah', 0, 32.2, 145), out('noahwife', 1, 32.6, 145), out('shem', 2, 31.8, 145)], focus: null},
  {id: 's02_over', frames: 95, light: 'GOLD', set: 'wild', props: [ARK, {k: 'pairs', p: [27, 0, 4.2], r: Math.PI}], cine: {fg: 'grass'}, desc: '"The flood is over.": wide, the ark on dry land; pairs of animals walk out across the grass',
    cam: {pos: [[0, [47, 1.3, 15]], [95, [45.5, 1.9, 15]]], look: [[0, [30, 2.4, -2]], [95, [30, 2.6, -2]]], fov: 44}, cast: [], focus: [30, 2.6, -2], ap: 0.003, blur: 0.012},
  {id: 's03_genesis', frames: 75, light: 'GOLD', set: 'wild', props: [ARK], desc: '"Genesis, the Bible\'s first book, chapter 8, verse 20": Noah stops on open ground in front of the ark and looks down at the ground, thinking',
    cam: {pos: [[0, [40.2, 1.6, 8.8]], [75, [39.8, 1.6, 8.3]]], look: [[0, [37.0, 1.2, 4.6]], [75, [37.0, 1.1, 4.6]]], fov: 40},
    cast: [{who: 'noah', p: at(0.1, 1.2), rot: 0.75, emo: 'neutral', emo2: 'compassion', mix: [[20, 0], [70, 0.5]], headPitch: [[0, 0.05], [50, 0.4]]}], focus: null},
  {id: 's04_build', frames: 120, light: 'GOLD', set: 'wild', props: [ARK, ALTAR], desc: 'Genesis 8:20 "Then Noah built an altar to the LORD,": Noah kneels at the low stone altar he has built, his hand on the top stone; his sons stand near',
    cam: {pos: [[0, [38.9, 1.5, 8.6]], [120, [38.6, 1.45, 8.0]]], look: [[0, [37.0, 0.95, 3.6]], [120, [37.0, 0.95, 3.6]]], fov: 40},
    cast: [P('noah', 0.2, -1.05, {pose: 'kneel', emo: 'reverent' as any, arms: 'down', armTo: 'reach', armT: [[15, 0], [55, 1]], headPitch: 0.25}), P('shem', -1.2, -1.9), P('ham', 1.5, -1.9), P('japheth', -2.1, -0.9)], focus: null},
  {id: 's05_fire', frames: 110, light: 'GOLD', set: 'wild', props: [ARK, ALTAR, FIRE], desc: '"...and offered burnt offerings on the altar.": close on the altar, the fire burns and smoke rises; Noah kneels beside it (no animal shown)',
    cam: {pos: [[0, [37.9, 1.05, 7.3]], [110, [37.7, 1.1, 6.8]]], look: [[0, [37.0, 1.0, 4.0]], [110, [37.0, 1.2, 4.0]]], fov: 40},
    cast: [P('noah', 0.2, -1.05, {pose: 'kneel', emo: 'reverent' as any, arms: 'pray', headPitch: 0.15})], focus: [37.0, 1.0, 4.5], ap: 0.006, blur: 0.012, bloom: 0.2},
  {id: 's06_worship', frames: 75, light: 'GOLD', set: 'wild', props: [ARK, ALTAR, FIRE], desc: '"The first thing he builds is for worship.": the whole family kneels around the burning altar, the ark behind them',
    cam: {pos: [[0, [38.2, 2.0, 11.2]], [75, [38.0, 1.9, 10.4]]], look: [[0, [37.0, 1.0, 3.0]], [75, [37.0, 1.0, 3.0]]], fov: 44},
    cast: [P('noah', 0.2, -1.05, {pose: 'kneel', emo: 'reverent' as any, arms: 'pray', headPitch: 0.15}), ...family({pose: 'kneel', emo: 'reverent' as any, arms: 'pray', headPitch: 0.2})], focus: null},
  {id: 's07_promise', frames: 92, light: 'GOLD', set: 'wild', props: [ARK, ALTAR, FIRE, beam(37, 0, 4.5)], desc: '"God answers with a promise. Verse 22:": low angle, the smoke rises into soft light falling from above (light only, no figure)',
    cam: {pos: [[0, [39.8, 1.0, 10.5]], [92, [39.5, 1.1, 10.0]]], look: [[0, [37.0, 1.8, 4.0]], [92, [37.0, 2.8, 4.0]]], fov: 46},
    cast: [P('noah', 0.2, -1.05, {pose: 'kneel', emo: 'reverent' as any, arms: 'pray', headPitch: -0.25})], focus: null, bloom: 0.16},
  {id: 's08_harvest', frames: 80, light: 'GOLD', set: 'wild', props: [{k: 'grain', p: [10, 0, 12]}, {k: 'sheaf', p: [11.2, 0, 9.4], s: 1.1}], cine: {fg: 'grass'}, desc: 'Genesis 8:22 "While the earth remains, seedtime and harvest,": ripe grain moving in the wind, a sheaf at the field edge',
    cam: {pos: [[0, [9.5, 1.25, 7.2]], [80, [10.8, 1.3, 7.0]]], look: [[0, [11, 1.0, 13.5]], [80, [12.3, 1.0, 13.5]]], fov: 40}, cast: [], focus: [11.2, 0.6, 9.4], ap: 0.004, blur: 0.012},
  {id: 's09_seasons', frames: 70, light: 'SUNSET', set: 'wild', props: [ARK], desc: '"cold and heat, winter and summer,": the sun goes down behind the ark on the plain',
    cam: {pos: [[0, [52, 1.6, 20]], [70, [51, 1.8, 20]]], look: [[0, [30, 3.0, -6]], [70, [30, 3.2, -6]]], fov: 38}, cast: [], focus: null, bloom: 0.24},
  {id: 's10_night', frames: 79, light: 'NIGHT', set: 'wild', props: [ARK, ALTAR, {k: 'tent', p: [41.5, 0, 1.8], r: 0.4, s: 1.2}], desc: '"and day and night shall not cease.": night, stars over the resting ark; the family\'s tent below',
    cam: {pos: [[0, [49, 1.3, 14]], [79, [48.5, 1.6, 14]]], look: [[0, [34, 4.0, -2]], [79, [34, 5.0, -2]]], fov: 46}, cast: [], focus: null},
  {id: 's11_hearts', frames: 130, light: 'GOLD', set: 'wild', props: [ARK, ALTAR, FIRE], desc: '"Not because people had become good. Verse 21 says the imagination of man\'s heart is still evil from his youth.": close on Noah by the fire, quiet and serious, looking at his sons',
    cam: {pos: [[0, [39.5, 1.15, 5.6]], [130, [39.3, 1.12, 5.2]]], look: [[0, [37.2, 0.95, 3.45]], [130, [37.2, 0.95, 3.45]]], fov: 38},
    cast: [P('noah', 0.2, -1.05, {pose: 'kneel', emo: 'sad', emo2: 'neutral', mix: [[30, 0], [110, 0.5]], arms: 'down', headPitch: 0.15, rot: [[0, face(at(0.2, -1.05))], [70, face(at(0.2, -1.05)) + 0.5]]}), P('shem', -0.6, -2.2)], focus: [37.2, 1.0, 3.45], ap: 0.006, blur: 0.012},
  {id: 's12_anyway', frames: 135, light: 'SUNSET', set: 'wild', props: [ARK, ALTAR, FIRE, beam(37, 0, 4.5)], desc: '"God promises anyway.": wide at sunset, the family stands up around the altar in the soft light from above',
    cam: {pos: [[0, [38.4, 1.7, 11.6]], [135, [38.1, 1.75, 10.4]]], look: [[0, [37.0, 1.3, 3.0]], [135, [37.0, 1.45, 3.0]]], fov: 44},
    cast: [P('noah', 0.2, -1.05, {emo: 'compassion', emo2: 'joy', mix: [[30, 0], [120, 0.5]], headPitch: -0.1}), ...family({emo: 'compassion'})], focus: null, bloom: 0.22},
  {id: 's13_paul', frames: 150, light: 'GOLD', set: 'village', desc: '"Paul, an apostle, uses this picture for Jesus. Ephesians 5, verse 2:": Jesus walks among His disciples in the village street',
    cam: {pos: [[0, [1.2, 1.5, 4.4]], [150, [1.2, 1.55, 3.5]]], look: [[0, [1.2, 1.35, -0.6]], [150, [1.2, 1.45, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [1.2, 0, -1.6]], [150, [1.2, 0, 0.7]]], rot: 0, pose: 'walk', emo: 'love', lin: true} as any, {who: 'peter', p: [[0, [0.3, 0, -2.3]], [150, [0.3, 0, 0.0]]], rot: 0, pose: 'walk', emo: 'neutral', lin: true} as any, {who: 'john', p: [[0, [2.1, 0, -2.2]], [150, [2.1, 0, 0.1]]], rot: 0, pose: 'walk', emo: 'joy', lin: true} as any], focus: null},
  {id: 's14_loved', frames: 110, light: 'GOLD', set: 'village', desc: 'Ephesians 5:2 "...Christ also has loved us and given Himself for us,": close on Jesus, one open-hand gesture to the disciples',
    cam: {pos: [[0, [-0.2, 1.62, 1.25]], [110, [-0.05, 1.62, 1.1]]], look: [1.3, 1.58, 0.1], fov: 36},
    cast: [jesus({emo: 'compassion', emo2: 'love', mix: [[10, 0], [70, 0.6]], arms: 'down', armTo: 'open', armT: [[10, 0], [45, 1]]}), ...disciples()], focus: [1.3, 1.6, 0.1], ap: 0.007, blur: 0.014, bloom: 0.12},
  {id: 's15_cross', frames: 116, light: 'SUNSET', set: 'wild', props: [{k: 'cross', p: [0, 0, -14]}], desc: '"...an offering and a sacrifice to God for a sweet-smelling aroma.": far away on a hill at sunset, an empty wooden cross (nobody on it)',
    cam: {pos: [[0, [3.5, 1.2, 4]], [116, [3.0, 1.3, 2.5]]], look: [[0, [0, 2.0, -14]], [116, [0, 2.2, -14]]], fov: 34}, cast: [], focus: null, bloom: 0.3},
  {id: 's16_god', frames: 102, light: 'SUNSET', set: 'village', dusk: true, life: false, desc: '"Jesus, God the Son, gave Himself for us.": Jesus at sunset, open arms, slow push in',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [102, [0.0, 1.61, 1.7]]], look: [[0, [1.3, 1.5, 0.1]], [102, [1.3, 1.62, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [70, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
  {id: 's17_end', frames: 111, light: 'SUNSET', set: 'wild', props: [ARK, ALTAR, FIRE], desc: 'Closing image (back to the opening): smoke rises from the altar beside the open ark at sunset (Follow card added in finishing)',
    cam: {pos: [[0, [41.8, 1.25, 9.2]], [111, [41.3, 1.2, 8.6]]], look: [[0, [36.0, 1.6, 3.5]], [111, [36.0, 1.9, 3.5]]], fov: 42}, cast: [], focus: null, bloom: 0.24},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q87: Episode = {id: 'q87', shots, mouth: mouth as any, shapes: shapes as any};

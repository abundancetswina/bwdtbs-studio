import {Episode, Shot} from '../Engine';
import qm from './q95_mouth.json';
import qs from './q95_shapes.json';

// STYLE TEST (never post). The movement test on the current rig (v6) and the upgraded rig (v7), at the original timings:
// walk 0-150, run 150-260, kneel 260-380, turn 380-480, speech 480-750 (v7.1: the speech shot now runs to the end of Balaam's complete line,
// so the test is 25 s instead of 21 s; frames 0-629 are the same as the original 21-second test).
// walk (Jesus), run (John), kneel from standing (Noah), turn (Ruth), speech (Balaam, his complete Numbers 24:17 line from q95).
const S5 = 480, B0 = 487; // shot m5 starts at frame 480; Balaam's line starts at frame 487 of q95
const mouth = {balaam: [...new Array(S5).fill(0), ...(qm as any).balaam.slice(B0)]};
const shapes = {balaam: 'X'.repeat(S5) + (qs as any).balaam.slice(B0)};

const shots = (rig: 'v6' | 'v7'): Shot[] => [
  {id: 'm1_walk', frames: 150, light: 'GOLD', set: 'village', life: false, desc: 'walk: Jesus walks along the village street at a steady pace, in a quieter stretch of the street, low camera so his head reads against plain walls and sky',
    cam: {pos: [[0, [-9.7, 0.42, 4.75]], [150, [-5.7, 0.45, 4.6]]], look: [0, 1.25, 0.4], fov: 42, follow: {i: 0, lead: 6, h: 1.28}},
    cast: [{who: 'jesus', p: [[0, [-11.6, 0, 0.4]], [150, [-7.1, 0, 0.4]]], lin: true, rot: 1.57, pose: 'walk', emo: 'compassion'}], focus: null},
  {id: 'm2_run', frames: 110, light: 'GOLD', set: 'village', life: false, desc: 'run: John runs toward us down the street; the camera follows his chest with space ahead of him',
    cam: {pos: [[0, [1.6, 1.25, 6.6]], [110, [1.9, 1.2, 6.0]]], look: [0, 1, 0], fov: 42, follow: {i: 0, lead: 12, h: 1.0}},
    cast: [{who: 'john', p: [[0, [-4.0, 0, -0.6]], [110, [0.8, 0, 1.9]]], lin: true, rot: 1.09, pose: 'run', emo: 'joy', headPitch: 0.08}], focus: null},
  {id: 'm3_kneel', frames: 120, light: 'GOLD', set: 'wild', desc: 'kneel: Noah goes down on one knee, settles, then raises his hands to pray; camera 25 degrees off his front',
    cam: {pos: [[0, [21.35, 1.45, 2.95]], [120, [21.2, 1.2, 2.65]]], look: [[0, [20.0, 1.15, 0]], [120, [20.0, 0.9, 0]]], fov: 38},
    cast: [{who: 'noah', p: [20, 0, 0], rot: 0, pose: 'stand', pose2: 'kneel', poseT: [[22, 0], [70, 1]], lean: [[62, 0], [74, 0.06], [90, 0]], arms: 'down', armTo: 'pray', armT: [[84, 0], [110, 1]],
      emo: 'neutral', emo2: 'reverent' as any, mix: [[40, 0], [100, 1]], headPitch: [[60, 0], [104, 0.2]]}], focus: null},
  {id: 'm4_turn', frames: 100, light: 'GOLD', set: 'wild', props: [{k: 'grain', p: [-30, 0, -2.6]}], cine: {fg: 'grass'}, desc: 'turn: Ruth turns from the field (eyes, head, shoulders, hips, feet), finds us, then smiles',
    cam: {pos: [[0, [-29.4, 1.45, 3.2]], [100, [-29.5, 1.45, 2.8]]], look: [-30, 1.32, 0.2], fov: 36},
    cast: [{who: 'ruth', p: [-30, 0, 0.2], rot: [[0, 3.1], [24, 3.1], [58, 0.2]], emo: 'neutral', emo2: 'joy', mix: [[70, 0], [92, 1]], gaze: [[0, [0, 0]], [58, [0.1, 0]], [66, [0, 0]]]}], focus: null},
  {id: 'm5_speak', frames: 270, light: 'SUNSET', set: 'wild', desc: 'speech: Balaam says Numbers 24:17; still for the first two phrases, one gesture up toward the star on "A Star shall come out of Jacob", held, then still',
    cam: {pos: [[0, [20.7, 1.6, 2.9]], [270, [20.55, 1.62, 2.3]]], look: [19.95, 1.55, 0], fov: 36},
    cast: [{who: 'balaam', p: [19.9, 0, 0], rot: 0.3, talk: true, emo: 'surprised', emo2: 'compassion', mix: [[30, 0], [200, 0.5]],
      arms: 'down', armTo: 'reach', armT: [[110, 0], [132, 1], [236, 1], [262, 0]], gaze: [[0, [0.15, 0.1]], [118, [0.12, 0.05]], [134, [0.25, -0.35]], [236, [0.2, -0.3]], [256, [0.15, 0.05]]],
      headPitch: [[0, 0], [118, 0], [136, -0.14], [236, -0.12], [258, 0]]}], focus: null},
].map((s) => ({...s, rig} as Shot));

export const MOVE6: Episode = {id: 'style_move6', shots: shots('v6'), mouth, shapes};
export const MOVE7: Episode = {id: 'style_move7', shots: shots('v7'), mouth, shapes};

// foot-lock check (never post): the same walk and run with a fixed side camera on open ground; render with KAQ.dbg.noRobe to see the planted sandal
const all7 = shots('v7');
export const MOVECHK: Episode = {id: 'style_movechk', shots: [
  {...all7[0], set: 'wild', cam: {pos: [-9.35, 0.6, 7.2], look: [-9.35, 0.6, 0.4], fov: 40}, cine: {hand: 0}},
  {...all7[1], set: 'wild', cam: {pos: [-1.6, 0.6, 7.5], look: [-1.6, 0.6, 0.6], fov: 44}, cine: {hand: 0}},
]};

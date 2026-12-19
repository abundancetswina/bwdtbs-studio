import {Episode, Shot} from '../Engine';
import qm from './q95_mouth.json';
import qs from './q95_shapes.json';

// STYLE TEST (19 Dec 2026, never post): the same movement test on the current rig (v6) and the upgraded rig (v7).
// walk (Jesus), run (John), kneel from standing (Noah: the v6 robe breaks here), turn (Ruth), gesture while speaking (Balaam, his real Numbers 24:17 line from q95).
const S5 = 480, B0 = 487; // shot m5 starts at frame 480; Balaam's line starts at frame 487 of q95
const mouth = {balaam: [...new Array(S5).fill(0), ...(qm as any).balaam.slice(B0)]};
const shapes = {balaam: 'X'.repeat(S5) + (qs as any).balaam.slice(B0)};

const shots = (rig: 'v6' | 'v7'): Shot[] => [
  {id: 'm1_walk', frames: 150, light: 'GOLD', set: 'village', life: false, desc: 'walk: Jesus walks along the village street, the camera tracks with Him',
    cam: {pos: [[0, [-3.5, 1.35, 3.9]], [150, [0.95, 1.4, 3.9]]], look: [[0, [-3.55, 1.05, 0.4]], [150, [0.9, 1.05, 0.4]]], fov: 38},
    cast: [{who: 'jesus', p: [[0, [-3.6, 0, 0.4]], [150, [0.9, 0, 0.4]]], rot: 1.57, pose: 'walk', emo: 'compassion'}], focus: null},
  {id: 'm2_run', frames: 110, light: 'GOLD', set: 'village', life: false, desc: 'run: John runs toward us down the street',
    cam: {pos: [[0, [1.4, 1.25, 6.2]], [110, [1.3, 1.25, 5.6]]], look: [[0, [-4.0, 1.0, -0.6]], [55, [-1.6, 1.0, 0.65]], [110, [0.8, 1.0, 1.9]]], fov: 40},
    cast: [{who: 'john', p: [[0, [-4.0, 0, -0.6]], [110, [0.8, 0, 1.9]]], rot: 1.08, pose: 'run', emo: 'joy'}], focus: null},
  {id: 'm3_kneel', frames: 120, light: 'GOLD', set: 'wild', desc: 'kneel: Noah goes down on one knee and prays',
    cam: {pos: [[0, [21.2, 1.5, 3.4]], [120, [21.0, 1.3, 3.0]]], look: [[0, [20.0, 1.2, 0]], [120, [20.0, 0.9, 0]]], fov: 38},
    cast: [{who: 'noah', p: [20, 0, 0], rot: 0.35, pose: 'stand', pose2: 'kneel', poseT: [[22, 0], [70, 1]], arms: 'down', armTo: 'pray', armT: [[50, 0], [85, 1]], emo: 'neutral', emo2: 'love', mix: [[40, 0], [100, 1]], headPitch: [[60, 0], [100, 0.2]]}], focus: null},
  {id: 'm4_turn', frames: 100, light: 'GOLD', set: 'wild', props: [{k: 'grain', p: [-30, 0, -1.2]}], desc: 'turn: Ruth turns from the field toward us and smiles',
    cam: {pos: [[0, [-29.4, 1.5, 3.2]], [100, [-29.5, 1.5, 2.8]]], look: [-30, 1.35, 0.2], fov: 36},
    cast: [{who: 'ruth', p: [-30, 0, 0.2], rot: [[0, 3.1], [24, 3.1], [58, 0.2]], emo: 'neutral', emo2: 'joy', mix: [[50, 0], [85, 1]]}], focus: null},
  {id: 'm5_speak', frames: 160, light: 'SUNSET', set: 'wild', desc: 'gesture while speaking: Balaam says Numbers 24:17 (his real line from q95)',
    cam: {pos: [[0, [20.7, 1.6, 2.9]], [160, [20.6, 1.62, 2.4]]], look: [19.95, 1.55, 0], fov: 36},
    cast: [{who: 'balaam', p: [19.9, 0, 0], rot: 0.3, talk: true, emo: 'surprised', emo2: 'joy', mix: [[30, 0], [140, 0.5]], gaze: [0.15, 0.2]}], focus: null},
].map((s) => ({...s, rig} as Shot));

export const MOVE6: Episode = {id: 'style_move6', shots: shots('v6'), mouth, shapes};
export const MOVE7: Episode = {id: 'style_move7', shots: shots('v7'), mouth, shapes};

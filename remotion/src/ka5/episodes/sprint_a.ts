import {Episode, Shot, Act, V3} from '../Engine';
import {mountY} from '../Sets';

// Upgrade sprint reel A (26 Dec 2026, never post): Matthew 5:1-2 on the new `mount` set (Galilean hillside, lake below on the +z side).
// 19.5 s = 585 frames. Narration only (Jerry), so no mouth data. Rig v7 on every shot.
const face = (from: V3, to: V3) => Math.atan2(to[0] - from[0], to[2] - from[2]);
const on = (x: number, z: number): V3 => [x, mountY(x, z), z];
const J: V3 = on(0, -4.2);
const TYPES = ['villager', 'villwoman', 'servant', 'elder', 'child', 'mary', 'joseph', 'wifea', 'beggar', 'shem', 'wifeb', 'japheth', 'noahwife', 'ham', 'wifec', 'lot', 'sarai', 'philip'];
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
// a seated crowd on the slope below Jesus (toward +z), rows getting wider down the hill
const CROWD: Act[] = Array.from({length: 46}).map((_, i) => {
  const row = Math.floor(i / 8), k = i % 8, z = -0.6 + row * 1.35 + rnd(i) * 0.4, x = (k - 3.5) * (1.15 + row * 0.12) + (rnd(i + 9) - 0.5) * 0.5, p = on(x, z);
  return {who: TYPES[(i * 7) % TYPES.length], p, rot: face(p, J) + (rnd(i + 3) - 0.5) * 0.3, pose: 'sit', emo: i % 5 === 0 ? 'joy' : 'neutral', headPitch: -0.12} as any;
});
const DISC = ['peter', 'andrew', 'james', 'john'];
const DPOS: [number, number][] = [[-1.3, -3.2], [1.3, -3.1], [-2.2, -2.4], [2.1, -2.3]];
const disciples = (sit: boolean): Act[] => DISC.map((w, i) => { const p = on(DPOS[i][0], DPOS[i][1]); return {who: w, p, rot: face(p, J), pose: sit ? 'sit' : 'stand', emo: 'joy', headPitch: -0.05} as any; });
const jesus = (o: Partial<Act> = {}): Act => ({who: 'jesus', p: J, rot: Math.PI * 0 + 0.0, emo: 'compassion', ...o} as any);
// walkers coming up from the shore (z 16 -> 9)
const WALK: Act[] = Array.from({length: 14}).map((_, i) => {
  const x = (i % 5 - 2) * 1.3 + (rnd(i + 40) - 0.5) * 0.8, z0 = 17 + Math.floor(i / 5) * 1.6 + rnd(i) * 0.8, d = 6.5;
  return {who: TYPES[(i * 5 + 2) % TYPES.length], p: [[0, [x, 0, z0]], [160, [x * 0.9, 0, z0 - d]]], rot: Math.PI + (rnd(i + 2) - 0.5) * 0.2, pose: 'walk', lin: true, emo: 'joy'} as any;
});

const raw: Shot[] = [
  {id: 's01_crowds', frames: 160, light: 'GOLD', set: 'mount', cine: {fg: 'grass', hand: 0.02}, desc: '"Crowds pour out of every town in Galilee. Everyone wants to see one man.": low tracking shot, families walk up from the lake shore toward the hill',
    cam: {pos: [[0, [3.2, 0.9, 21.5]], [160, [2.4, 1.0, 15.0]]], look: [[0, [0, 1.2, 15.5]], [160, [0, 1.6, 8.0]]], fov: 44},
    cast: WALK, focus: null},
  {id: 's02_reveal', frames: 90, light: 'GOLD', set: 'mount', desc: '"Matthew 5, verses 1 and 2:": crane up over the walkers to reveal the hillside and Jesus standing on the top',
    cam: {pos: [[0, [1.5, 1.4, 14.5]], [90, [0.8, 5.2, 12.5]]], look: [[0, [0, 1.8, 6.0]], [90, [0, 4.4, -3.6]]], fov: 40},
    cast: [...WALK.map((a) => ({...a, p: (a.p as any)[1][1]} as any)), jesus({rot: 0.0, emo: 'neutral'} as any), ...CROWD.slice(0, 20)], focus: null},
  {id: 's03_seeing', frames: 51, light: 'GOLD', set: 'mount', desc: '"And seeing the multitudes,": close on Jesus at the top of the hill, looking down at the crowd with compassion, the sky glowing behind',
    cam: {pos: [[0, [0.55, J[1] + 1.35, J[2] + 2.3]], [51, [0.5, J[1] + 1.4, J[2] + 2.05]]], look: [0, J[1] + 1.62, J[2]], fov: 30},
    cast: [jesus({emo: 'neutral', emo2: 'compassion', mix: [[0, 0], [35, 0.7]], headPitch: [[0, 0], [30, 0.12]]} as any)], focus: [0, J[1] + 1.7, J[2]], ap: 0.006, blur: 0.012, bloom: 0.12},
  {id: 's04_seated', frames: 66, light: 'GOLD', set: 'mount', cine: {fg: 'grass'}, desc: '"He went up on a mountain, and when He was seated": low angle from the slope, Jesus sits down on the hilltop against the sky',
    cam: {pos: [[0, [1.4, J[1] - 0.2, J[2] + 4.2]], [66, [1.1, J[1] - 0.1, J[2] + 3.7]]], look: [0, J[1] + 1.0, J[2]], fov: 38},
    cast: [jesus({pose: 'sit', emo: 'compassion'} as any)], focus: null, bloom: 0.1},
  {id: 's05_disciples', frames: 70, light: 'GOLD', set: 'mount', desc: '"His disciples came to Him.": the four fishermen sit down in a half circle close around Jesus',
    cam: {pos: [[0, [3.6, J[1] + 1.1, J[2] + 4.6]], [70, [3.0, J[1] + 1.2, J[2] + 4.1]]], look: [0, J[1] + 0.7, J[2] + 1.2], fov: 40},
    cast: [jesus({pose: 'sit', emo: 'joy'} as any), ...disciples(true)], focus: null},
  {id: 's06_taught', frames: 148, light: 'GOLD', set: 'mount', desc: '"Then He opened His mouth and taught them, saying:": over Jesus\' shoulder, the whole seated crowd on the slope looks up, the Sea of Galilee shining below',
    cam: {pos: [[0, [-1.6, J[1] + 1.9, J[2] - 1.6]], [148, [-1.2, J[1] + 1.7, J[2] - 0.7]]], look: [[0, [0.6, 1.0, 8.0]], [148, [0.4, 1.2, 7.0]]], fov: 42},
    cast: [jesus({pose: 'sit', rot: 0.1, emo: 'love', arms: 'down', armTo: 'open', armT: [[10, 0], [50, 0.7]]} as any), ...disciples(true), ...CROWD], focus: null, bloom: 0.1},
];
const shots: Shot[] = raw.map((s) => ({...s, rig: 'v7' as const}));

export const SPRINT_A: Episode = {id: 'sprint_a', shots, mouth: {} as any, shapes: {} as any};

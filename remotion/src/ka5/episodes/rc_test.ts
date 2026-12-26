import {Episode, Shot, Act} from '../Engine';
// RC look test (never post): cast lineup, a side walk, a talking close-up
const A = (who: string, p: [number, number, number], o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
const shots: Shot[] = [
  {id: 'lineup', frames: 30, light: 'NIGHT', set: 'court', rig: 'card', tint: '#ffe8d0', cam: {pos: [0, 1.2, 0.4], look: [0, 1.0, -4], fov: 40},
    cast: [A('jesus', [-1.6, 0, -4], {emo: 'compassion'}), A('judas', [-0.8, 0, -3.9], {emo: 'anxious', holds: 'pouch'}), A('peter', [0, 0, -4], {emo: 'joy', arms: 'open'}), A('john', [0.8, 0, -3.9], {emo: 'surprised'}), A('caiaphas', [1.6, 0, -4], {emo: 'stern', rot: -0.6})], focus: null},
  {id: 'lineup2', frames: 30, light: 'NIGHT', set: 'court', rig: 'card', tint: '#ffe8d0', cam: {pos: [0, 1.2, 0.4], look: [0, 1.0, -4], fov: 40},
    cast: [A('james', [-1.6, 0, -4], {emo: 'neutral', rot: 0.6}), A('andrew', [-0.8, 0, -3.9], {emo: 'smile' as any}), A('thomas', [0, 0, -4], {emo: 'sad'}), A('priest2', [0.8, 0, -3.9], {emo: 'stern', arms: 'point'}), A('priest3', [1.6, 0, -4], {emo: 'neutral', rot: -0.6})], focus: null},
  {id: 'walk', frames: 60, light: 'NIGHTCITY', set: 'jstreet', rig: 'card', tint: '#d8deff', cam: {pos: [1.4, 1.15, 4.0], look: [0, 0.95, 4.0], fov: 44},
    cast: [A('judas', [[0, [0, 0, 2.6]], [60, [0, 0, 5.4]]] as any, {pose: 'walk', lin: true, rot: 0, emo: 'anxious', holds: 'pouch'} as any)], focus: null},
  {id: 'talk', frames: 60, desc: 'x', light: 'NIGHT', set: 'upper', rig: 'card', tint: '#ffe6c8', cam: {pos: [0.1, 1.15, 1.6], look: [0, 0.95, -0.6], fov: 32},
    cast: [A('jesus', [0, 0, -0.6], {talk: true, emo: 'compassion', arms: 'down', armTo: 'open', armT: [[0, 0], [40, 0.7]]} as any)], focus: null},
];
export const RC_TEST: Episode = {id: 'rc_test', shots, mouth: {} as any, shapes: {jesus: 'XXBBCCDDDCCBBAAXXFFEEDDCCBBGGHHCCDDBBAAXXBBCCDDEEFFGGHHAAXXBBCCDDCCBB'} as any};

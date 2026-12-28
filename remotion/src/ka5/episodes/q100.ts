import {Episode, Shot, Act, V3} from '../Engine';
import {hillY, onHill} from '../../rc/hill';
import mouth from './q100_mouth.json';
import shapes from './q100_shapes.json';

// q100 The Hill With No Winners (Matthew 4:23-25, 5:1-5), 28 Dec 2026. RC card look, life-of-Jesus lane, biblical world only.
// Script scripts/q100 (story writer agent) with the Bible checker's 6 fixes applied; free Kokoro voices (narr_rc, jesus).
// Timings fit episodes/q100_segs.json (30 fps, 1575 frames). Jesus speaks only Matthew 5:3, 5:4 and 5:5, word for word.
// Staging, never badged as Scripture: who is in the crowd, the walking stick, the rich / strong / winner aside (old-picture brown,
// labelled), the key (badged "A PICTURE, NOT IN THE TEXT"), the rock. The sick are healed before He goes up (Matthew 4:24):
// nobody is on a stick or a stretcher once He is seated. The disciples shown are the four Matthew has named so far (4:18-22).
const A = (who: string, p: any, o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
const H = onHill;
const JP: V3 = [0, hillY(0, -13.2) + 0.14, -13.2];   // Jesus seated on the rock
const JH = JP[1] + 1.08;                             // His head height when seated
const JS = (o: Partial<Act> = {}) => A('jesus', JP, {pose: 'sit', emo: 'compassion', ...o});
// where everybody sits once He is seated: an aisle up the middle, the four disciples nearest Him
const SEATS: [string, number, number][] = [
  ['peter', -0.95, -12.1], ['john', 0.95, -12.1], ['andrew', -1.7, -11.2], ['james', 1.7, -11.2],
  ['crowd1', -1.2, -9.4], ['crowd2', 1.2, -9.4], ['crowd5', 2.9, -9.2], ['crowd8', -2.6, -9.3],
  ['crowd3', -2.2, -8.0], ['crowd4', -0.75, -8.0], ['crowd9', 0.8, -8.0], ['crowd7', 2.2, -7.9], ['crowd10', -3.3, -7.7], ['crowd13', 3.3, -7.8],
  ['crowd6', -1.3, -6.6], ['crowd11', 1.4, -6.6], ['crowd14', -2.9, -6.4], ['man2', 3.0, -6.5],
  ['man1', -2.0, -5.2], ['woman', -0.7, -5.2], ['crowd12', 0.8, -5.2], ['crowd3b', 2.2, -5.1],
];
const EMO = ['neutral', 'reverent', 'neutral', 'compassion', 'neutral', 'sad'] as const;
const seatP = (w: string): V3 => { const s = SEATS.find((q) => q[0] === w)!; return H(s[1], s[2]); };
// the seated crowd; `ov` overrides per person, `only` / `skip` choose who is drawn, base applies to all
const CROWD = (ov: Record<string, Partial<Act>> = {}, o: {only?: string[]; skip?: string[]; base?: Partial<Act>; stand?: boolean} = {}): Act[] =>
  SEATS.filter(([w]) => w !== 'crowd3b' && (!o.only || o.only.includes(w)) && !(o.skip ?? []).includes(w)).map(([w, x, z], i) =>
    A(w, H(x, z, o.stand ? 0 : -0.34), {pose: o.stand ? undefined : 'sit', emo: EMO[i % EMO.length] as any, gaze: [(-x) * 0.12, -0.35], headPitch: -0.06, fo: i * 7, ...(o.base ?? {}), ...(ov[w] ?? {})}));
const NOD = ['peter', 'john', 'andrew', 'james'];
// line 1: the line of people climbing from the road (global frame g); z = z0 - 0.04 g, walking toward -z
const LINE: [string, number, number, Partial<Act>][] = [['crowd5', 0.35, 2.6, {holds: 'staff', emo: 'sad', headPitch: 0.12, lean: 2}], ['crowd8', -0.35, 4.3, {emo: 'sad', headPitch: 0.2}], ['crowd3', 0.4, 6.0, {emo: 'neutral'}],
  ['crowd1', -0.3, 7.7, {emo: 'sad', headPitch: 0.22}], ['crowd10', 0.35, 9.4, {emo: 'anxious'}], ['man1', -0.4, 11.0, {emo: 'neutral'}], ['crowd7', 0.3, 12.7, {emo: 'sad'}], ['crowd2', -0.35, 14.3, {emo: 'neutral'}], ['crowd13', 0.4, 15.9, {emo: 'anxious'}]];
const wk = (x: number, z0: number, z1: number, n: number): [number, V3][] => { const k: [number, V3][] = [[0, H(x, z0)]]; if ((z0 - 6) * (z1 - 6) < 0) k.push([Math.round(n * (z0 - 6) / (z0 - z1)), H(x, 6)]); k.push([n, H(x, z1)]); return k; };
const WALKERS = (g0: number, n: number, only?: number[]) => LINE.filter((_, i) => !only || only.includes(i)).map(([w, x, z0, o]) => A(w, wk(x, z0 - 0.04 * g0, z0 - 0.04 * (g0 + n), n), {pose: 'walk', lin: true, rot: Math.PI, ...o}));
const TRIO: V3[] = [[11.3, 0, 16.6], [12.0, 0, 16.1], [12.7, 0, 16.6]];
const TAG = (i: number, t: any, dy = 2.1) => ({p: [TRIO[i][0], dy, TRIO[i][2]] as V3, w: 0.8, h: 0.28, text: t, kind: 'paper' as const});
const V3T = 'Blessed are the\npoor in spirit,\nFor theirs is the\nkingdom of heaven.', V4T = 'Blessed are\nthose who mourn,\nFor they shall\nbe comforted.', V5T = 'Blessed are\nthe meek,\nFor they shall\ninherit the earth.';
const VS = (extra: any[] = []) => [{p: [0, 7.0, -6] as V3, w: 1.9, h: 0.9, text: V3T, kind: 'paper' as const}, {p: [0, 6.0, -6] as V3, w: 1.9, h: 0.9, text: V4T, kind: 'paper' as const}, {p: [0, 5.0, -6] as V3, w: 1.9, h: 0.9, text: V5T, kind: 'paper' as const}, ...extra];

const raw: Shot[] = [
  // 1 "A crowd climbs a hill in Galilee, and nobody looks like a winner." HOOK: frame 0 = the line already climbing, the lake behind
  {id: 's01a_climb', frames: 50, light: 'RCDAY', set: 'hill', desc: 'Hook: from up the slope, a line of tired people already climbing toward us, the lake, boats and a fishing village behind them',
    cam: {pos: [[0, [1.9, 2.1, -2.3]], [50, [1.3, 1.85, -2.0]]], look: [[0, [0, 1.6, 2.6]], [50, [0, 1.75, 1.0]]], fov: 44},
    cast: WALKERS(0, 50), focus: null},
  {id: 's01b_line', frames: 58, light: 'RCDAY', set: 'hill', desc: 'Low beside the path: the line walks past, heads down, a walking stick, a dark veil; a wooden sign: GALILEE',
    cam: {pos: [[0, [4.7, 1.6, 3.2]], [58, [4.2, 1.8, 0.6]]], look: [[0, [0, 1.7, 1.6]], [58, [0, 2.15, -0.9]]], fov: 46},
    signs: [{p: H(-2.3, -0.6, 1.7), w: 1.3, h: 0.42, text: 'GALILEE', kind: 'wood'}],
    cast: WALKERS(50, 58, [0, 1, 2, 3, 4]), focus: null},
  // 2 "You see, this is Jesus, who's been teaching and healing across Galilee." (Matthew 4:23-24)
  {id: 's02a_jesus', frames: 60, light: 'RCDAY', set: 'hill', desc: 'At the foot of the hill: Jesus among the people, a wooden name board JESUS; a man lets go of his walking stick, face lifting',
    cam: {pos: [[0, [2.3, 1.5, 12.4]], [60, [1.0, 1.45, 12.6]]], look: [-0.1, 1.32, 8.5], fov: 40},
    signs: [{p: [-0.98, 2.55, 7.6], w: 0.8, h: 0.3, text: 'JESUS', kind: 'wood'}],
    cast: [A('jesus', [-0.35, 0, 8.5], {emo: 'compassion', arms: 'down', armTo: 'reach', armT: [[6, 0], [24, 1]], gaze: [0.5, 0.1]}),
      A('crowd9', [0.75, 0, 8.7], {emo: 'sad', emo2: 'joy', mix: [[20, 0], [36, 1]], lean: [[0, 3], [34, 0]], arms: 'down', armTo: 'open', armT: [[26, 0], [42, 1]], gaze: [-0.5, 0]}),
      A('crowd4', H(-2.7, 5.2), {emo: 'neutral'}), A('crowd11', H(1.9, 4.8), {emo: 'surprised'}), A('crowd6', H(1.6, 3.6), {emo: 'joy'})], focus: null},
  {id: 's02b_heals', frames: 59, light: 'RCDAY', set: 'hill', desc: 'Closer from the other side: His hand out to a bent old man, who straightens up; people watching behind',
    cam: {pos: [[0, [-2.7, 1.45, 11.9]], [59, [-2.0, 1.42, 11.5]]], look: [-0.75, 1.3, 8.7], fov: 34},
    cast: [A('jesus', [-0.3, 0, 8.6], {emo: 'compassion', arms: 'reach', gaze: [-0.5, 0.1]}),
      A('crowd5', [-1.35, 0, 8.9], {emo: 'sad', emo2: 'joy', mix: [[14, 0], [32, 1]], lean: [[0, 4], [30, 0]], headPitch: [[0, 0.25], [30, -0.05]], gaze: [0.5, -0.1]}),
      A('crowd2', H(-2.3, 5.4), {emo: 'surprised'}), A('crowd12', H(-0.6, 4.6), {emo: 'joy'})], focus: null},
  // 3 "So they come from everywhere, carrying their sick." (Matthew 4:24-25)
  {id: 's03a_roads', frames: 35, light: 'RCDAY', set: 'hill', desc: 'The road by the lake: a signpost with four boards, DECAPOLIS, JERUSALEM, JUDEA, BEYOND THE JORDAN; people stream past it',
    cam: {pos: [[0, [1.3, 1.9, 7.4]], [35, [0.7, 2.0, 8.2]]], look: [0, 2.2, 14.4], fov: 46},
    signs: ['BEYOND\nTHE JORDAN', 'JUDEA', 'JERUSALEM', 'DECAPOLIS'].map((t, i) => ({p: [0, (i ? 1.82 : 1.7) + i * 0.44, 14.6] as V3, w: 1.9, h: i ? 0.36 : 0.52, text: t, kind: 'wood' as const, r: Math.PI})),
    cast: [A('crowd7', [[0, [-2.6, 0, 13.3]], [35, [-0.9, 0, 13.3]]], {pose: 'walk', lin: true, rot: Math.PI / 2, emo: 'neutral'}), A('crowd14', [[0, [-1.3, 0, 12.6]], [35, [0.3, 0, 12.6]]], {pose: 'walk', lin: true, rot: Math.PI / 2, emo: 'anxious'}),
      A('man2', [[0, [2.6, 0, 13.1]], [35, [1.0, 0, 13.1]]], {pose: 'walk', lin: true, rot: -Math.PI / 2, emo: 'sad'}), A('crowd12', [[0, [1.6, 0, 12.3]], [35, [0.2, 0, 12.3]]], {pose: 'walk', lin: true, rot: -Math.PI / 2, emo: 'neutral'})], focus: null},
  {id: 's03b_carry', frames: 33, light: 'RCDAY', set: 'hill', hill: {stretcher: [[0, [0, 0, 11.4]], [33, [0, 0, 10.0]]]}, desc: 'Low angle: four friends carry a covered sick man on a stretcher up from the road',
    cam: {pos: [[0, [2.3, 1.3, 6.4]], [33, [1.9, 1.4, 5.9]]], look: [[0, [0, 0.9, 10.9]], [33, [0, 0.9, 9.7]]], fov: 46},
    cast: [[-0.62, 0.95], [0.62, 0.95], [-0.62, -0.95], [0.62, -0.95]].map(([x, dz], i) => A(['crowd1', 'crowd11', 'crowd3', 'man1'][i], [[0, [x, 0, 11.4 + dz]], [33, [x, 0, 10.0 + dz]]], {pose: 'walk', lin: true, rot: Math.PI, emo: 'anxious', arms: 'hold', fo: i * 5})), focus: null},
  // 4 "The sick, the suffering, the paralysed." three quick cuts (Matthew 4:24)
  {id: 's04a_sick', frames: 19, xin: 3, light: 'RCDAY', set: 'hill', arrive: false, desc: 'Snap: an old man bent over his walking stick',
    cam: {pos: [[0, [1.9, 1.55, 5.6]], [5, [1.45, 1.5, 4.5]], [19, [1.4, 1.5, 4.4]]], look: H(0.2, 2, 1.2), fov: 34},
    cast: [A('crowd5', H(0.2, 2), {holds: 'staff', lean: 3, emo: 'sad', headPitch: 0.2})], focus: null},
  {id: 's04b_suffer', frames: 19, xin: 3, light: 'RCDAY', set: 'hill', arrive: false, desc: 'Snap: a hurting man helped along between two friends',
    cam: {pos: [[0, [0.9, 1.45, 5.0]], [5, [0.5, 1.4, 6.1]], [19, [0.45, 1.4, 6.2]]], look: [0, 1.2, 9.4], fov: 40},
    cast: [A('crowd13', [[0, [0, 0, 9.6]], [19, [0, 0, 9.2]]], {pose: 'walk', lin: true, rot: Math.PI, emo: 'sad', headPitch: 0.25, lean: 3}),
      A('crowd7', [[0, [-0.6, 0, 9.5]], [19, [-0.6, 0, 9.1]]], {pose: 'walk', lin: true, rot: Math.PI, emo: 'anxious', arms: 'reach'}), A('crowd10', [[0, [0.6, 0, 9.5]], [19, [0.6, 0, 9.1]]], {pose: 'walk', lin: true, rot: Math.PI, emo: 'anxious', arms: 'reach'})], focus: null},
  {id: 's04c_paral', frames: 19, xin: 3, light: 'RCDAY', set: 'hill', arrive: false, hill: {stretcher: [[0, [0.7, -0.72, 8.7]]]}, desc: 'Snap: the stretcher set down in front of Jesus, His hand already reaching',
    cam: {pos: [[0, [1.5, 1.95, 13.5]], [5, [1.2, 1.75, 12.7]], [19, [1.05, 1.72, 12.4]]], look: [0.1, 0.95, 8.6], fov: 40},
    cast: [A('jesus', [-0.5, 0, 8.4], {emo: 'compassion', arms: 'reach', gaze: [0.5, 0.5], headPitch: 0.12}), A('crowd1', [1.75, 0, 8.2], {emo: 'anxious', arms: 'pray'}), A('crowd11', [1.5, 0, 9.9], {emo: 'anxious'})], focus: null},
  // 5 "Everybody knows who gets called blessed: the rich, the strong, the winners." a labelled aside in old-picture brown
  {id: 's05a_knows', frames: 63, light: 'RCSEPIA', set: 'hill', desc: 'An aside drawn like an old picture: three proud figures under a paper banner, WHO GETS CALLED BLESSED?',
    cam: {pos: [[0, [12.5, 1.6, 10.2]], [63, [12.2, 1.55, 11.0]]], look: [12, 1.42, 16.3], fov: 40},
    signs: [{p: [12, 2.62, 16.4], w: 1.9, h: 0.5, text: 'WHO GETS CALLED\nBLESSED?', kind: 'paper'}],
    cast: [A('richman', TRIO[0], {holds: 'pouch', emo: 'confident'}), A('strongman', TRIO[1], {emo: 'stern', arms: 'fist'}), A('winner', TRIO[2], {emo: 'joy', arms: 'down'})], focus: null},
  {id: 's05b_rich', frames: 16, cut: true, light: 'RCSEPIA', set: 'hill', arrive: false, desc: 'Snap: the rich man pats his coin pouch; tag RICH',
    cam: {pos: [[0, [11.6, 1.5, 13.0]], [4, [11.45, 1.5, 13.7]], [16, [11.43, 1.5, 13.8]]], look: [11.3, 1.5, 16.6], fov: 34}, signs: [TAG(0, 'RICH')],
    cast: [A('richman', TRIO[0], {holds: 'pouch', emo: 'joy', arms: 'gesture'})], focus: null},
  {id: 's05c_strong', frames: 15, xin: 3, light: 'RCSEPIA', set: 'hill', arrive: false, desc: 'Snap: the strong man, fist up; tag STRONG',
    cam: {pos: [[0, [12.2, 1.55, 12.5]], [4, [12.08, 1.55, 13.2]], [15, [12.06, 1.55, 13.3]]], look: [12.0, 1.55, 16.1], fov: 34}, signs: [TAG(1, 'STRONG', 2.2)],
    cast: [A('strongman', TRIO[1], {emo: 'confident', arms: 'fist'})], focus: null},
  {id: 's05d_winner', frames: 24, xin: 3, light: 'RCSEPIA', set: 'hill', arrive: false, desc: 'Snap: the winner of the race, arm in the air; tag WINNER',
    cam: {pos: [[0, [12.9, 1.5, 13.0]], [4, [12.78, 1.5, 13.7]], [24, [12.74, 1.5, 13.9]]], look: [12.7, 1.5, 16.6], fov: 34}, signs: [TAG(2, 'WINNER')],
    cast: [A('winner', TRIO[2], {emo: 'joy', arms: 'bless'})], focus: null},
  // 6 "Then He goes up the mountain and sits down." (Matthew 5:1)
  {id: 's06a_up', frames: 35, light: 'RCDAY', set: 'hill', desc: 'From higher up: Jesus walks up the aisle between the people toward us, the lake behind Him',
    cam: {pos: [[0, [1.3, 5.2, -12.6]], [35, [1.0, 5.1, -12.9]]], follow: {i: 0, h: 1.2, lead: 4}, fov: 46} as any,
    cast: [A('jesus', [[0, H(0, -6.9)], [35, H(0, -8.8)]], {pose: 'walk', lin: true, rot: Math.PI, emo: 'compassion'}), ...CROWD({}, {stand: true, skip: NOD, base: {gaze: [0, 0]}})], focus: null},
  {id: 's06b_sits', frames: 30, light: 'RCDAY', set: 'hill', desc: 'He is seated on a pale rock near the top, olive trees and sky behind; crane up',
    cam: {pos: [[0, [1.5, JH - 1.2, -8.6]], [30, [1.1, JH - 0.75, -9.0]]], look: [0, JH - 0.3, -13.2], fov: 38},
    cast: [JS({gaze: [0, 0.2]})], focus: null},
  // 7 "His disciples come close." (Matthew 5:1)
  {id: 's07_disciples', frames: 47, light: 'RCDAY', set: 'hill', desc: 'The four fishermen He called (Peter, Andrew, James, John) step in from both sides and gather near the rock',
    cam: {pos: [[0, [0.4, JH - 0.7, -6.9]], [47, [0.2, JH - 0.5, -7.5]]], look: [0, JH - 0.45, -12.6], fov: 58},
    cast: [JS({gaze: [0, 0.2]}), A('peter', [[0, H(-3.0, -12.1)], [26, H(-0.95, -12.1)]], {pose: 'walk', lin: true, rot: Math.PI / 2}), A('andrew', [[3, H(-3.6, -11.2)], [30, H(-1.7, -11.2)]], {pose: 'walk', lin: true, rot: Math.PI / 2}),
      A('john', [[2, H(3.0, -12.1)], [27, H(0.95, -12.1)]], {pose: 'walk', lin: true, rot: -Math.PI / 2, emo: 'joy'}), A('james', [[5, H(3.6, -11.2)], [32, H(1.7, -11.2)]], {pose: 'walk', lin: true, rot: -Math.PI / 2})], focus: null},
  // 8 "He opens His mouth." (Matthew 5:2) the hill goes still
  {id: 's08_opens', frames: 45, light: 'RCDAY', set: 'hill', desc: 'Close on His face, calm, eyes moving over the whole hillside',
    cam: {pos: [[0, [0.55, JH - 0.3, -11.0]], [45, [0.38, JH - 0.28, -11.4]]], look: [0, JH - 0.03, -13.2], fov: 30},
    cast: [JS({gaze: [[0, [-0.5, 0.15]], [30, [0.4, 0.15]], [45, [0, 0.1]]]})], focus: null},
  // 9 Jesus (Matthew 5:3) "Blessed are the poor in spirit, For theirs is the kingdom of heaven."
  {id: 's09a_poor', frames: 63, light: 'RCDAY', set: 'hill', desc: 'Jesus speaks, seated; slow push in',
    cam: {pos: [[0, [-1.0, JH - 0.45, -9.9]], [63, [-0.55, JH - 0.4, -10.7]]], look: [0, JH - 0.14, -13.2], fov: 36},
    cast: [JS({talk: true, arms: 'down', gaze: [[0, [0.3, 0.2]], [63, [-0.2, 0.2]]]})], focus: null},
  {id: 's09b_all', frames: 70, light: 'RCDAY', set: 'hill', desc: 'What He sees: the whole listening crowd on the grass, nobody singled out, the lake behind them',
    cam: {pos: [[0, [0.6, 5.5, -12.5]], [70, [0.2, 6.0, -12.75]]], look: [[0, [0, 2.6, -6]], [70, [0, 2.3, -5]]], fov: 54},
    cast: CROWD(), focus: null},
  // 10 "Wait, the poor in spirit get the kingdom?" the viewer's question; a labelled reading on a paper tag
  {id: 's10_wait', frames: 64, light: 'RCDAY', set: 'hill', desc: 'People in the crowd look at each other, a question mark pops up; a paper tag gives a common reading, labelled as one',
    cam: {pos: [[0, [0.1, 5.0, -11.7]], [64, [0.05, 4.85, -11.3]]], look: [0, 3.5, -8.2], fov: 50},
    signs: [{p: [[0, [0, 3.3, -8.0]], [8, [0, 3.75, -8.0]], [64, [0, 3.8, -8.0]]], w: 0.36, h: 0.36, text: '?', kind: 'gold'},
      {p: [0, 4.35, -8.0], w: 1.6, h: 0.5, text: 'MANY READ IT AS:\nKNOWING YOU NEED GOD\n(INTERPRETATION)', kind: 'paper'}],
    cast: CROWD({crowd4: {emo: 'surprised', gaze: [[0, [0, -0.3]], [20, [0.7, 0]]]}, crowd9: {emo: 'anxious', gaze: [[0, [0, -0.3]], [24, [-0.7, 0]]]}, crowd1: {emo: 'neutral', gaze: [[0, [0, -0.3]], [28, [0.6, 0]]]}, crowd2: {emo: 'anxious', gaze: [[0, [0, -0.3]], [30, [-0.6, 0.2]]]}, crowd6: {emo: 'neutral', gaze: [[0, [0, -0.3]], [20, [0.6, 0]]]}, crowd11: {emo: 'anxious'}},
      {skip: NOD}), focus: null},
  // 11 Jesus (Matthew 5:4) "Blessed are those who mourn, For they shall be comforted."
  {id: 's11a_mourn', frames: 54, light: 'RCDAY', set: 'hill', desc: 'Jesus speaks, His eyes moving across the people',
    cam: {pos: [[0, [1.0, JH - 0.4, -10.6]], [54, [0.55, JH - 0.38, -11.0]]], look: [0, JH - 0.08, -13.2], fov: 33},
    cast: [JS({talk: true, arms: 'down', gaze: [[0, [-0.5, 0.2]], [54, [0.5, 0.25]]]})], focus: null},
  {id: 's11b_veil', frames: 55, light: 'RCDAY', set: 'hill', desc: 'A woman in dark clothes lifts her head as the words reach her; her neighbours listen',
    cam: {pos: [[0, [-2.2, 4.25, -11.9]], [55, [-2.4, 4.1, -11.5]]], look: [-2.6, hillY(0, -9.3) + 0.9, -9.3], fov: 36},
    cast: CROWD({crowd8: {emo: 'sad', emo2: 'compassion', mix: [[14, 0], [44, 1]], headPitch: [[0, 0.3], [40, -0.08]], gaze: [[0, [0, 0.6]], [36, [0.2, -0.4]]]}}, {only: ['crowd8', 'crowd3', 'crowd10', 'crowd14', 'crowd1', 'crowd4', 'crowd6', 'man1']}), focus: null},
  // 12 Jesus (Matthew 5:5) "Blessed are the meek, For they shall inherit the earth."
  {id: 's12a_meek', frames: 57, light: 'RCDAY', set: 'hill', desc: 'Jesus speaks, His hand opening toward the people on the grass',
    cam: {pos: [[0, [2.2, JH - 0.5, -10.3]], [57, [1.7, JH - 0.45, -10.6]]], look: [0, JH - 0.22, -13.2], fov: 38},
    cast: [JS({talk: true, arms: 'down', armTo: 'open', armT: [[10, 0], [34, 1]], gaze: [-0.4, 0.2]})], focus: null},
  {id: 's12b_earth', frames: 57, light: 'RCDAY', set: 'hill', desc: 'Rising over the crowd: the green land, the road, the shore, the lake and its boats spread out beyond them',
    cam: {pos: [[0, [0.4, 5.6, -12.5]], [57, [0.2, 7.6, -12.9]]], look: [[0, [0, 2.4, -5]], [57, [0, 0.6, 14]]], fov: 54},
    cast: CROWD(), focus: null},
  // 13 "Mourners. The meek. Not the list anybody was expecting."
  {id: 's13a_mourners', frames: 30, xin: 3, light: 'RCDAY', set: 'hill', arrive: false, desc: 'Quick pan across ordinary faces in the crowd',
    cam: {pos: [[0, [-3.4, 4.3, -11.6]], [30, [-1.6, 4.3, -11.7]]], look: [[0, [-3.0, 3.45, -8.4]], [30, [-1.2, 3.5, -8.6]]], fov: 40},
    cast: CROWD({}, {only: ['crowd8', 'crowd3', 'crowd10', 'crowd14', 'crowd1', 'crowd4', 'crowd6', 'man1', 'woman']}), focus: null},
  {id: 's13b_meek', frames: 23, xin: 3, light: 'RCDAY', set: 'hill', arrive: false, desc: 'Quick pan the other way: more quiet faces',
    cam: {pos: [[0, [3.2, 4.3, -11.5]], [23, [1.6, 4.3, -11.6]]], look: [[0, [2.9, 3.4, -8.2]], [23, [1.3, 3.45, -8.4]]], fov: 40},
    cast: CROWD({}, {only: ['crowd2', 'crowd5', 'crowd9', 'crowd7', 'crowd13', 'crowd11', 'man2', 'crowd12']}), focus: null},
  {id: 's13c_list', frames: 37, cut: true, light: 'RCSEPIA', set: 'hill', arrive: false, desc: 'Back to the old picture: the RICH, STRONG and WINNER tags blink out one by one; the three look at each other',
    cam: {pos: [[0, [12.4, 1.6, 10.4]], [37, [12.2, 1.58, 10.9]]], look: [12, 1.42, 16.3], fov: 40},
    signs: [TAG(0, [[0, 'RICH'], [14, '']]), TAG(1, [[0, 'STRONG'], [22, '']], 2.25), TAG(2, [[0, 'WINNER'], [30, '']])],
    cast: [A('richman', TRIO[0], {holds: 'pouch', emo: 'confident', emo2: 'surprised', mix: [[12, 0], [18, 1]], gaze: [[14, [0, 0]], [26, [0.7, 0]]]}), A('strongman', TRIO[1], {emo: 'stern', emo2: 'surprised', mix: [[20, 0], [26, 1]], arms: 'fist', armTo: 'down', armT: [[21, 0], [30, 1]]}),
      A('winner', TRIO[2], {emo: 'joy', emo2: 'anxious', mix: [[28, 0], [34, 1]], arms: 'bless', armTo: 'down', armT: [[29, 0], [36, 1]], gaze: [[26, [0, 0]], [34, [-0.7, 0]]]})], focus: null},
  // 14 "You see, the first promise is present tense: theirs is." the three verses as a graphic over the hillside (not an object in the story)
  {id: 's14a_verses', frames: 43, light: 'RCDAY', set: 'hill', desc: 'The three verses, word for word, on three sheets hanging over the hillside and the lake',
    cam: {pos: [[0, [0.35, 5.6, -13.2]], [43, [0.15, 5.6, -12.9]]], look: [0, 5.6, -6], fov: 40},
    signs: VS(), cast: CROWD({}, {skip: NOD}), focus: null},
  {id: 's14b_is', frames: 47, light: 'RCDAY', set: 'hill', arrive: false, desc: 'The push goes on: a gold tag THEIRS IS lands on the first verse, pale tags SHALL BE and SHALL on the next two',
    cam: {pos: [[0, [0.15, 5.6, -12.9]], [47, [-0.15, 5.6, -12.6]]], look: [0, 5.6, -6], fov: 40},
    signs: VS([{p: [[0, [-0.62, 7.0, -6.3]], [8, [-0.62, 6.52, -6.3]]], w: 0.95, h: 0.27, text: [[0, ''], [2, 'THEIRS IS']] as any, kind: 'gold'},
      {p: [-0.66, 5.52, -6.3], w: 0.85, h: 0.25, text: [[0, ''], [22, 'SHALL BE']] as any, kind: 'stone'}, {p: [-0.7, 4.52, -6.3], w: 0.65, h: 0.25, text: [[0, ''], [30, 'SHALL']] as any, kind: 'stone'}]),
    cast: CROWD({}, {skip: NOD}), focus: null},
  // 15 "Like a key already in their hand." a picture, badged as one
  {id: 's15_key', frames: 45, light: 'RCGOLD', set: 'hill', hill: {key: [1.36, hillY(0, -6.6) + 0.3, -7.0], keyS: 0.6}, desc: 'A listener opens both hands; a plain key drawn in light rests there (a picture, not in the text)',
    cam: {pos: [[0, [1.7, 3.3, -9.3]], [45, [1.55, 3.15, -8.9]]], look: [1.4, hillY(0, -6.6) + 0.7, -6.6], fov: 36},
    cast: CROWD({crowd11: {emo: 'surprised', emo2: 'joy', mix: [[12, 0], [30, 1]], arms: 'offer', gaze: [0.5, 0.7], headPitch: 0.14}}, {only: ['crowd11', 'crowd12', 'man2', 'crowd3b']}), focus: null},
  // 16 "Many read it this way: the King of that kingdom is sitting right there." interpretation, badged
  {id: 's16a_there', frames: 53, light: 'RCGOLD', set: 'hill', desc: 'Pull back and swing up the slope from the listeners to the One seated on the rock',
    cam: {pos: [[0, [4.2, 3.7, -7.0]], [53, [6.4, 5.0, -9.6]]], look: [[0, [1.4, 2.9, -6.8]], [53, [0, JH - 0.5, -12.7]]], fov: 46},
    cast: [JS({gaze: [0.3, 0.2]}), ...CROWD()], focus: null},
  {id: 's16b_king', frames: 57, light: 'RCGOLD', set: 'hill', desc: 'Jesus seated on the rock in warm light: no crown, no throne, just the rock',
    cam: {pos: [[0, [-0.7, JH - 0.75, -9.2]], [57, [-0.45, JH - 0.6, -10.1]]], look: [0, JH - 0.22, -13.2], fov: 36},
    cast: [JS({gaze: [[0, [0.2, 0.2]], [57, [-0.2, 0.25]]], arms: 'down'})], focus: null},
  // 17 "And the hill with no winners has a King seated on it." callback to the hook: the same hill, now everyone sits facing one seated figure
  {id: 's17a_seated', frames: 58, light: 'RCGOLD', set: 'hill', desc: 'The whole crowd seated on the grass in warm light, the lake glowing behind them',
    cam: {pos: [[0, [-0.6, 5.5, -12.5]], [58, [-0.3, 5.9, -12.8]]], look: [0, 2.5, -5.5], fov: 54},
    cast: CROWD({}, {base: {emo: 'compassion'}}), focus: null},
  {id: 's17b_hill', frames: 135, light: 'RCGOLD', set: 'hill', arrive: false, hill: {crutch: [0.9, 0.02, 6.9]}, desc: 'Last image: a walking stick left behind by the road; fast pull back and up to the whole hillside, everyone seated around one figure on the rock',
    cam: {pos: [[0, [1.5, 0.85, 9.4]], [14, [1.4, 1.0, 8.8]], [50, [0.6, 3.6, 1.0]], [135, [0.15, 4.7, -4.4]]], look: [[0, [0.85, 0.25, 5.8]], [16, [0.45, 1.7, -3]], [50, [0, 3.3, -10]], [135, [0, 4.25, -11.2]]], fov: [[0, 50], [50, 48], [135, 42]]},
    cast: [JS({gaze: [0, 0.3]}), ...CROWD()], focus: null},
];
const shots: Shot[] = raw.map((s) => ({xin: 6, ...s, rig: 'card' as const}));

export const Q100: Episode = {id: 'q100', shots, mouth: mouth as any, shapes: shapes as any};

import {Episode, Shot, Act, V3} from '../Engine';
import {PIL} from '../../rc/Sodom';
import mouth from './q109_mouth.json';
import shapes from './q109_shapes.json';

// q109 Angels Grabbed His Hand. He Was Still Stalling. (Genesis 19:1-29), 2 Jan 2027. RC card look, series lane, biblical world only.
// Voiced lines: work/q109/lines.json (17 lines; narr_rc, angel, jesus). Timings: episodes/q109_segs.json (30 fps). The voice ends at 54.24 s;
// the cut is 1662 frames = 55.4 s (the question card holds over the tail).
// Only two cards ever speak: visitor1 (voice `angel`, line 8 = Genesis 19:17) in s08a and s08b, and Jesus (line 15 = Luke 17:32) in s15.
// Everyone else has `shut` in every shot. The narrator quotes 19:16 and 19:26: nobody's mouth moves.
// Picture rules: nothing of the sin of Sodom, no crowd at the door, no violence, no bodies, nobody in the fire (far off only). The men take HANDS,
// never wrists. Her turning to salt is calm: white climbs from the hem, then she is still. God is never a figure.
const A = (who: string, p: any, o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', shut: true, ...o} as any);
const T = (who: string, p: any, o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', talk: true, ...o} as any); // the speaker of the line
const ATT = 'attentive' as any, WIDE = 'wide' as any, CAUGHT = 'caught' as any, PI = Math.PI, W = 'walk' as any, ST = 'stand' as any;
type KV = [number, V3][];
const add = (k: KV, d: V3): KV => k.map(([f, v]) => [f, [v[0] + d[0], v[1] + d[1], v[2] + d[2]]]);
// two angels, four people: cast order 0 Lot, 1 visitor1, 2 wife, 3 daughter, 4 visitor2, 5 daughter
const SIX = (a: KV, b: KV, o: {lot?: Partial<Act>; wife?: Partial<Act>} = {}): Act[] => { const w = (who: string, k: KV, d: V3, fo: number, q: Partial<Act> = {}) => A(who, add(k, d), {pose: W, lin: true, emo: ATT, fo, ...q});
  return [w('lot', a, [-0.84, 0, -0.22], 0, {emo: 'anxious', lean: -0.9, ...(o.lot ?? {})}), w('visitor1', a, [0, 0, 0], 5, {lean: 0.3}), w('lotwife', a, [0.82, 0, -0.1], 11, {emo: 'sad', ...(o.wife ?? {})}), w('lotgirl1', b, [-0.74, 0, 0.05], 3, {s: 0.93, emo: WIDE}), w('visitor2', b, [0.03, 0, 0], 8), w('lotgirl2', b, [0.8, 0, -0.1], 14, {s: 0.9, emo: 'anxious'})]; };
const CHAIN = [{a: 0, b: 1, y: 0.82}, {a: 1, b: 2, y: 0.8}, {a: 3, b: 4, y: 0.78}, {a: 4, b: 5, y: 0.77}];
const tag = (t: string, v = 0.8, w = 0.62, h = 0.15, u = 0) => ({tags: [{t, u, v, w, h}]});

// a leaning card's shoulder (the arm a big sleeve starts from): p = feet, l = lean value, sd = +1 the screen's right arm (camera looking toward -z)
const SH = (p: V3, l: number, sd = 1): V3 => { const t = l * 0.08, x = 0.16 * sd; return [p[0] + x * Math.cos(t) + 1.08 * Math.sin(t), p[1] + 1.08 * Math.cos(t) - x * Math.sin(t), p[2] + 0.03]; };
// ---------- the hook: where the two hands meet ----------
const H0: KV = [[0, [0.35, 0.99, 0.9]], [5, [0.27, 0.98, 0.92]], [12, [0.3, 1.01, 0.92]], [20, [0.23, 1.0, 0.9]], [30, [0.315, 1.03, 0.92]], [40, [0.285, 1.03, 0.92]]];
const L0: KV = [[0, [0.0, 0, 0]], [6, [0.03, 0, 0]], [12, [0.07, 0, 0]], [20, [0.06, 0, 0]], [30, [0.08, 0, 0]], [40, [0.1, 0, 0]]], N0: [number, number][] = [[0, -1.5], [6, -2.8], [12, -1.8], [20, -3.0], [30, -2.0], [40, -2.6]];

// s01a: where Lot's wrist is, frame by frame (on the line from his shoulder to the grip as the camera sees it): the card's own sleeve ends there
const ez = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const at = <X extends number | number[]>(k: [number, X][], f: number): X => { if (f <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (f <= k[i][0]) { const [a, A0] = k[i - 1], [b, B0] = k[i], t = ez((f - a) / (b - a)); return (typeof A0 === 'number' ? A0 + ((B0 as number) - A0) * t : (A0 as number[]).map((v, j) => v + ((B0 as number[])[j] - v) * t)) as X; } return k[k.length - 1][1]; };
const C0: KV = [[0, [0.1, 1.2, 2.75]], [8, [0.12, 1.18, 2.5]], [40, [0.2, 1.16, 2.3]]];
const W0: KV = Array.from({length: 45}).map((_, f) => { const c = at(C0, f), h = at(H0, f), sh = SH(at(L0, f), at(N0, f)), t = (c[2] - h[2]) / (c[2] - sh[2]), d = [0, 1].map((j) => c[j] + (sh[j] - c[j]) * t - h[j]), n = Math.hypot(d[0], d[1]), L = 0.101; return [f, [h[0] + d[0] / n * L, h[1] + d[1] / n * L, h[2]]]; });
// the offered hand (s16c, s16d): keys [frame, palm, size, roll]; OH = the drawn hand, OW = its wrist, where the card's own sleeve ends
type OK = [number, V3, number, number];
const OH = (k: OK[]) => ({p: k.map(([f, p]) => [f, p]) as KV, s: k.map(([f, , s]) => [f, s]) as [number, number][], roll: k.map(([f, , , r]) => [f, r]) as [number, number][]});
const OW = (k: OK[]): KV => k.map(([f, p, s, r]) => { const L = 175 * s * 0.00125 - 30 * s * 0.00125; return [f, [p[0] + Math.sin(r) * L, p[1] - Math.cos(r) * L, p[2]]]; });

const raw: Shot[] = [
  // 1 "Two angels have to take this man by the hand. He's still stalling." HOOK
  {id: 's01a_grab', frames: 40, light: 'RCDAWN', set: 'sodom', arrive: 4,
    sod: {door: 0.5, dawn: 0.5, clasp: [{p: H0, s: 0.58, cuff: true, a: L0.map(([f, v], i) => [f, SH(v, N0[i][1])] as [number, V3]), b: [[0, [1.0, 1.32, 0.55]], [12, [1.3, 1.3, 0.55]], [20, [1.0, 1.3, 0.55]], [30, [1.3, 1.3, 0.55]]], k: [[0, 0.62], [4, 1]], held: 'lot', hold: 'visitor1', wa: 104, wb: 96, back: 0}]},
    desc: 'HOOK, frame 0: first light in a narrow lane. A big hand comes in from the right and closes round Lot\'s hand, right in front of the lens, and pulls; Lot (peacock-blue robe) leans back the other way, eyes wide, mouth shut. Two tugs; each time he leans back again',
    cam: {pos: C0, look: [[0, [0.02, 1.13, 0]], [40, [0.06, 1.15, 0]]], fov: 46},
    cast: [A('lot', L0, {rot: 0.5, emo: WIDE, emo2: 'anxious', mix: [[14, 0], [16, 1]], lean: N0, handR: W0, armW: [0.05, 0.0383], armBack: true, noblink: true, arms: 'down', gaze: [[0, [0.7, 0.7]], [18, [0.7, 0.7]], [24, [-0.3, 0]]], headPitch: [[0, 0.08], [20, 0]]})], focus: null},
  {id: 's01b_drag', frames: 37, xin: 4, light: 'RCDAWN', set: 'sodom',
    sod: {door: 0.5, dawn: 0.55, skid: {x: -0.55, z: 0.6, len: [[4, 0], [12, 0.34], [18, 0.36], [30, 0.85]], dir: 1}, puff: [[4, [-0.45, 0, 0.7]], [9, [-0.2, 0, 0.7]], [18, [-0.15, 0, 0.7]], [25, [0.1, 0, 0.7], 1.2]]}, links: [{a: 0, b: 1, y: [[0, 0.98], [12, 1.0], [37, 0.96]]}],
    desc: 'Second beat: the whole picture. The man leans into it and pulls with both feet; Lot is dragged along on his heels, two furrows in the dust, puffs flying; the second man waves them on from behind',
    cam: {pos: [[0, [0.25, 1.15, 6.5]], [37, [0.8, 1.05, 6.4]]], look: [[0, [0.02, 0.62, 0.6]], [8, [0.14, 0.62, 0.6]], [22, [0.38, 0.63, 0.6]], [33, [0.72, 0.64, 0.6]], [37, [0.74, 0.64, 0.6]]], fov: 40}, arrive: 8,
    cast: [A('lot', [[0, [-0.55, 0, 0.6]], [4, [-0.55, 0, 0.6]], [12, [-0.22, 0, 0.6]], [18, [-0.2, 0, 0.6]], [30, [0.3, 0, 0.6]], [37, [0.34, 0, 0.6]]], {rot: 0.6, emo: 'anxious', noblink: true, lean: [[0, -2.2], [6, -3.1], [14, -2.3], [20, -3.2], [32, -2.5]], arms: 'down', gaze: [0.6, 0.2]}),
      A('visitor1', [[0, [0.5, 0, 0.75]], [12, [0.78, 0, 0.75]], [18, [0.82, 0, 0.75]], [30, [1.26, 0, 0.75]], [37, [1.3, 0, 0.75]]], {rot: 0.7, pose: W, lin: true, emo: 'stern', noblink: true, lean: [[0, 0.8], [8, 1.7], [16, 0.9], [26, 1.8]]}),
      A('visitor2', [0.15, 0, -3.4], {rot: -0.5, emo: ATT, arms: 'down', armTo: 'host' as any, armT: [[4, 0], [14, 1], [22, 0.5], [30, 1]], fo: 20})], focus: null},
  {id: 's01c_stall', frames: 36, xin: 4, light: 'RCDAWN', set: 'sodom', links: [{a: 0, b: 1, y: 1.0}], sod: {door: 0.5, dawn: 0.6},
    desc: '"He\'s still stalling": closer. Lot digs in, holds up his free hand (one moment!) and turns his head back toward his lit doorway; the man has not let go',
    cam: {pos: [[0, [0.35, 1.35, 5.2]], [36, [0.25, 1.32, 4.75]]], look: [[0, [0.33, 0.9, 0.6]], [36, [0.25, 0.92, 0.6]]], fov: 40}, arrive: 8,
    cast: [A('lot', [0.08, 0, 0.6], {rot: [[0, 0.5], [5, 0.5], [9, -0.7]], emo: 'anxious', emo2: 'confident', mix: [[9, 0], [11, 1]], noblink: true, smirk: [[0, -0.3], [12, 0.7]], lean: [[0, -2.4], [10, -1.4], [20, -2.5], [36, -1.8]], arms: 'down', armTo: 'five' as any, armT: [[8, 0], [17, 1], [23, 0.85], [28, 1]], headYaw: [[5, 0], [14, 0.8]], gaze: [[0, [0.5, 0]], [10, [-0.9, -0.1]], [24, [-0.9, 0]], [30, [0.4, 0]]]}),
      A('visitor1', [0.72, 0, 0.5], {rot: -0.5, emo: 'stern', lean: [[0, 1.2], [18, 0.4], [28, 1.1]], headPitch: [[16, 0], [22, 0.08]], gaze: [-0.6, 0]})], focus: null},
  // 2 "You see, this is Genesis. He's Lot, Abraham's nephew. The city is Sodom."
  {id: 's02a_gate', frames: 46, light: 'RCGOLD', set: 'sodom', sod: {lamps: 0.5}, tpl: tag('GENESIS 19 · THE EVENING BEFORE', 0.83, 0.82, 0.1),
    desc: 'The evening before: a city gate between two towers, seen from the road outside, the stone SODOM over the arch; Lot sits on the bench by the gate (Genesis 19:1). Label: GENESIS 19, THE EVENING BEFORE',
    cam: {pos: [[0, [-1.6, 1.0, 29]], [46, [0.2, 1.5, 24.2]]], look: [[0, [0.6, 2.7, 13]], [46, [1.05, 1.75, 13]]], fov: 44},
    cast: [A('lot', [2.3, 0, 15.35], {pose: 'sit', rot: -0.3, arms: 'down', headYaw: [[10, 0], [26, -0.6]]})], focus: null},
  {id: 's02b_lot', frames: 47, light: 'RCGOLD', set: 'sodom', sod: {lamps: 0.6},
    signs: [{p: [[0, [2.3, 2.6, 15.3]], [6, [2.3, 1.66, 15.3]], [47, [2.3, 1.68, 15.3]]], w: 0.56, h: 0.24, text: 'LOT', kind: 'gold', tilt: [[6, 0.3], [12, 0]]}, {p: [[14, [2.3, 1.1, 15.25]], [20, [2.3, 1.42, 15.25]]], w: 0.86, h: 0.15, text: [[0, ''], [15, "ABRAHAM'S NEPHEW"]], kind: 'paper'}],
    desc: 'Lot on the bench in the gate: a gold name tag LOT drops in over his head, then a paper tag ABRAHAM\'S NEPHEW; he sees two travellers coming up the road, leans forward and lifts a hand in greeting',
    cam: {pos: [[0, [1.5, 1.35, 19.3]], [47, [1.85, 1.25, 18.7]]], look: [[0, [2.25, 0.98, 15.3]], [47, [2.28, 1.0, 15.3]]], fov: 36},
    cast: [A('lot', [2.3, 0, 15.35], {pose: 'sit', rot: -0.35, emo: 'neutral', emo2: ATT, mix: [[22, 0], [24, 1]], smirk: [[20, 0], [30, 0.7]], arms: 'down', armTo: 'five' as any, armT: [[26, 0], [36, 1]], lean: [[20, 0], [32, -0.9]], headYaw: [[0, 0.2], [18, 0.2], [26, -0.5]], gaze: [[18, [0, 0]], [26, [-0.7, 0]]]})], focus: null},
  {id: 's02c_sodom', frames: 39, xin: 3, light: 'RCGOLD', set: 'sodom', sod: {lamps: [[0, 0.2], [20, 1]]},
    desc: '"The city is Sodom": the camera climbs the gate to the carved stone SODOM; window lamps come on in the towers and the roofs behind',
    cam: {pos: [[0, [-1.5, 1.3, 20.4]], [39, [-0.5, 3.3, 20.0]]], look: [[0, [0, 3.0, 14]], [39, [0, 4.55, 14]]], fov: 44}, cast: [], focus: null},
  // 3 "They've warned him: this place will be destroyed. Get your family out."
  {id: 's03a_warn', frames: 39, xin: 3, light: 'RCNIGHT', set: 'sodom', sod: {lamps: 0.5, door: 1},
    desc: 'Night, Lot\'s lamp-lit doorway, the lane quiet and empty. The two men with Lot: one sweeps his hand over the sleeping city; Lot looks where he points (all mouths shut: the narrator tells it)',
    cam: {pos: [[0, [-0.65, 1.35, -0.2]], [39, [-0.3, 1.3, -0.5]]], look: [[0, [0.12, 0.86, -5.1]], [39, [0.12, 0.88, -5.1]]], fov: 38},
    cast: [A('lot', [-0.45, 0, -5.0], {rot: 0.7, emo: ATT, arms: 'down', headYaw: [[0, 0.3], [18, 0.3], [26, -0.6]], gaze: [[0, [0.6, 0]], [20, [0.6, 0]], [28, [-0.6, -0.2]]]}),
      A('visitor1', [0.55, 0, -4.7], {rot: -0.6, emo: 'stern', arms: 'down', armTo: 'point', armT: [[4, 0], [16, 1]], headPitch: [[18, 0], [24, 0.07], [30, 0]], gaze: [-0.6, 0]}), A('visitor2', [0.12, 0.1, -6.5], {rot: -0.2, emo: 'stern', fo: 30, headPitch: [[22, 0], [28, 0.08], [34, 0]]})], focus: null},
  {id: 's03b_hears', frames: 30, xin: 3, light: 'RCNIGHT', set: 'sodom', sod: {lamps: 0.5, door: 1},
    desc: '"Will be destroyed": on Lot, off to the left, his back to the lamplight: it lands. His brows go up, he sways back and his hand comes to his chest',
    cam: {pos: [[0, [0.3, 1.45, -2.5]], [30, [0.18, 1.42, -2.75]]], look: [[0, [-0.26, 1.1, -5.0]], [30, [-0.28, 1.1, -5.0]]], fov: 39},
    cast: [A('lot', [-0.38, 0, -5.0], {rot: 0.6, emo: ATT, emo2: CAUGHT, mix: [[7, 0], [9, 1]], arms: 'down', armTo: 'heart', armT: [[8, 0], [18, 1]], lean: [[6, 0], [12, -0.9], [24, -0.5]], gaze: [[0, [0.7, 0]], [14, [0.5, 0.3]]], headPitch: [[8, 0], [16, 0.08]]})], focus: null},
  {id: 's03c_family', frames: 35, xin: 3, light: 'RCNIGHT', set: 'sodom', sod: {lamps: 0.5, door: 1},
    desc: '"Get your family out": his wife and two daughters stand in the lit doorway; the man points out to the road; Lot turns to look at them',
    cam: {pos: [[0, [0.35, 1.8, 0.9]], [35, [0.2, 1.65, 0.3]]], look: [[0, [0.0, 0.95, -5.6]], [35, [0.0, 0.98, -5.6]]], fov: 36},
    cast: [A('lotgirl1', [0.02, 0.36, -7.7], {s: 0.93, emo: 'anxious', rot: 0.3, fo: 8}), A('lotgirl2', [0.3, 0.1, -6.7], {s: 0.9, emo: WIDE, rot: -0.3, fo: 24}), A('lotwife', [-0.24, 0.1, -6.3], {emo: ATT, emo2: 'anxious', mix: [[16, 0], [18, 1]], rot: -0.2, arms: 'down', armTo: 'clutch', armT: [[12, 0], [24, 1]]}),
      A('lot', [-0.64, 0, -4.9], {rot: [[0, -0.4], [8, -0.4], [13, 0.7]], emo: CAUGHT, headYaw: [[6, 0], [16, 0.7]], gaze: [0.6, 0], arms: 'open', armTo: 'gesture', armT: [[10, 0], [22, 1]]}), A('visitor1', [0.64, 0, -4.9], {rot: 0.5, emo: 'stern', arms: 'down', armTo: 'point', armT: [[6, 0], [15, 1], [22, 0.8], [28, 1]], lean: [[6, 0], [16, 0.6]], gaze: [-0.5, 0]})], focus: null},
  // 4 "He tells his sons-in-law. They think he's joking."
  {id: 's04a_tells', frames: 34, xin: 3, light: 'RCNIGHT', set: 'sodom', sod: {lamps: 1, door: 0.8},
    desc: 'The lane at night, windows lit: Lot hurries in and tells his two sons-in-law, pointing back up the lane, hands flying (told by the narrator, mouths shut)',
    cam: {pos: [[0, [0.35, 1.4, 7.4]], [34, [0.25, 1.35, 6.9]]], look: [[0, [0.1, 0.84, 1.8]], [34, [0.17, 0.86, 1.8]]], fov: 38},
    cast: [A('soninlaw1', [0.86, 0, 1.2], {rot: -0.5, emo: ATT, gaze: [-0.6, 0], fo: 12}), A('soninlaw2', [0.38, 0, 1.75], {rot: -0.6, emo: ATT, gaze: [-0.6, 0], headYaw: [[14, 0], [22, -0.5]], lean: [[16, 0], [24, 0.6]]}),
      A('lot', [[0, [-1.15, 0, 1.0]], [13, [-0.5, 0, 2.1]], [34, [-0.48, 0, 2.15]]], {pose: W, pose2: ST, poseT: [[13, 0], [14, 1]], lin: true, rot: 0.6, emo: 'anxious', arms: 'open', armTo: 'flail' as any, armT: [[12, 0], [19, 0.8], [25, 0.15], [31, 0.8]], lean: [[13, 0], [20, 0.9]], gaze: [0.6, 0]})], focus: null},
  {id: 's04b_laugh', frames: 37, xin: 3, light: 'RCNIGHT', set: 'sodom', sod: {lamps: 1},
    desc: '"They think he\'s joking": the two of them shake with laughter, eyes squeezed shut, mouths closed in wide smiles, one holding his middle, one waving it off; Lot stands beside them, not laughing at all, his hands dropping',
    cam: {pos: [[0, [0.6, 1.3, 7.0]], [37, [0.4, 1.28, 6.5]]], look: [[0, [0.24, 0.88, 1.6]], [37, [0.2, 0.9, 1.6]]], fov: 37},
    cast: [A('soninlaw1', [0.84, 0, 1.2], {rot: -0.4, emo: 'joy', smirk: 1.5, shake: [[0, 0.6], [8, 1.6], [37, 1.4]], arms: 'heart', lean: [[0, 0], [10, 1.1], [18, 0.3], [26, 1.2]], headPitch: [[0, 0], [8, -0.14], [18, 0.06], [28, -0.14]]}), A('soninlaw2', [0.34, 0, 1.8], {rot: 0.5, emo: 'joy', smirk: 1.6, shake: [[0, 1], [10, 1.8]], arms: 'clutch', armTo: 'down', armT: [[10, 0], [14, 0.8], [18, 0.1], [22, 0.8], [27, 0.1], [32, 0.8]], lean: [[0, -0.3], [12, -1.1], [22, -0.2], [32, -1.0]], headPitch: [[4, 0], [12, -0.14], [22, 0.08], [32, -0.12]], fo: 9}),
      A('lot', [-0.48, 0, 1.7], {rot: 0.5, emo: 'anxious', emo2: 'sad', mix: [[14, 0], [16, 1]], arms: 'open', armTo: 'down', armT: [[10, 0], [24, 1]], headPitch: [[14, 0], [26, 0.12]], gaze: [[0, [0.7, 0]], [20, [0.3, 0.5]]]})], focus: null},
  // 5 "Dawn comes. And Lot lingers."
  {id: 's05a_dawn', frames: 22, light: 'RCDAWN', set: 'sodom', sod: {line: false, door: 0.3, dawn: [[0, 0.25], [22, 0.8]]},
    desc: '"Dawn comes": rose light slides down the front of Lot\'s house toward the open door; Lot stands on the step',
    cam: {pos: [[0, [0.9, 2.5, 1.9]], [22, [0.6, 2.0, 0.9]]], look: [[0, [0.0, 2.1, -6]], [22, [0.0, 1.65, -6]]], fov: 42}, arrive: 8,
    cast: [A('lot', [0.05, 0.02, -5.2], {rot: -0.3, emo: 'neutral', headPitch: [[0, 0.08], [18, -0.12]]})], focus: null},
  {id: 's05b_lingers', frames: 31, light: 'RCDAWN', set: 'sodom', sod: {line: false, door: 0.3, dawn: [[0, 0.8], [31, 0.95]]},
    desc: '"And Lot lingers": he stands at his own doorpost, his hand on the wood, slowly stroking it, looking up at the house; he does not go',
    cam: {pos: [[0, [0.75, 1.4, -1.9]], [31, [0.55, 1.36, -2.2]]], look: [[0, [-0.02, 1.0, -5.2]], [31, [-0.04, 1.02, -5.2]]], fov: 38},
    cast: [A('lot', [-0.08, 0.12, -5.62], {rot: -0.6, emo: 'sad', noblink: true, arms: 'down', handL: [[0, [-0.66, 1.42, -5.8]], [31, [-0.66, 0.98, -5.8]]], lean: [[0, -0.5], [31, -1.0]], headYaw: [[0, -0.3], [18, -0.9]], gaze: [[0, [-0.6, -0.5]], [24, [-0.8, 0.1]]], headPitch: [[0, -0.1], [26, 0.05]]})], focus: null},
  // 6 Genesis 19:16 (narrator) "...the men took hold of his hand, his wife's hand, and the hands of his two daughters, the LORD being merciful to him..."
  {id: 's06a_his', frames: 40, xin: 4, light: 'RCDAWN', set: 'sodom', cine: {hand: 0.012}, arrive: 6,
    sod: {line: false, door: 0.3, dawn: 0.95, clasp: [{p: [[0, [0.06, 0.93, -3.9]], [16, [0.06, 0.93, -3.9]], [24, [0.1, 0.96, -3.88]], [40, [0.11, 0.95, -3.88]]], s: 0.44, a: [-0.27, 1.14, -4.72], b: [[0, [0.72, 1.3, -4.3]], [16, [0.46, 1.22, -4.3]], [40, [0.5, 1.22, -4.3]]], k: [[4, 0], [15, 1]], held: 'lot', hold: 'visitor1', back: [[22, 0], [34, 0.5]]}]},
    desc: 'BIG HANDS 1: "took hold of his hand": Lot\'s loose hand hangs in front of his blue robe; the man\'s hand comes in, lies over it and closes, fingers wrapped round the hand',
    cam: {pos: [[0, [0.16, 1.36, -3.0]], [40, [0.1, 1.32, -3.08]]], look: [[0, [0.06, 0.9, -3.95]], [40, [0.08, 0.9, -3.95]]], fov: 40},
    cast: [A('lot', [-0.42, 0, -4.75], {rot: 0.5, handK: -1, handR: [0.06, 0.93, -3.9]}), A('visitor1', [0.62, 0, -4.5], {rot: -0.5, handK: -1, handL: [0.3, 1.05, -4.1]})], focus: null},
  {id: 's06b_hers', frames: 32, xin: 4, light: 'RCDAWN', set: 'sodom', cine: {hand: 0.012}, arrive: 6,
    sod: {line: false, door: 0.3, dawn: 0.95, clasp: [{p: [[0, [-0.03, 0.9, -3.9]], [12, [-0.03, 0.9, -3.9]], [20, [-0.07, 0.93, -3.88]]], s: 0.42, a: [0.27, 1.14, -4.72], b: [[0, [-0.72, 1.3, -4.3]], [12, [-0.46, 1.22, -4.3]], [32, [-0.5, 1.22, -4.3]]], k: [[1, 0], [10, 1]], held: 'lotwife', hold: 'visitor1', sh: 0.9, back: [[14, 0], [24, 0.8]]}]},
    desc: 'BIG HANDS 2: "his wife\'s hand": from the other side, a slimmer hand in a raspberry sleeve; the man\'s other hand takes it; her fingers close back round his',
    cam: {pos: [[0, [-0.14, 1.36, -3.0]], [32, [-0.08, 1.32, -3.08]]], look: [-0.04, 0.88, -3.95], fov: 40},
    cast: [A('lotwife', [0.42, 0, -4.75], {rot: -0.5, handK: -1, handL: [-0.03, 0.9, -3.9]}), A('visitor1', [-0.62, 0, -4.5], {rot: 0.5, handK: -1, handR: [-0.3, 1.05, -4.1]})], focus: null},
  {id: 's06c_girls', frames: 48, xin: 4, light: 'RCDAWN', set: 'sodom', cine: {hand: 0.012}, arrive: 6,
    sod: {line: false, door: 0.3, dawn: 0.95, clasp: [{p: [[0, [-0.16, 0.88, -3.95]], [12, [-0.13, 0.92, -3.93]], [48, [-0.14, 0.92, -3.93]]], s: 0.3, a: [-0.42, 1.06, -4.75], un: 3600, b: [-0.17, 1.5, -4.86], k: [[2, 0], [11, 1]], held: 'lotgirl1', hold: 'visitor2', sh: 0.84, back: [[14, 0], [22, 0.9]]},
      {p: [[0, [0.17, 0.8, -3.9]], [18, [0.17, 0.8, -3.9]], [30, [0.14, 0.85, -3.88]]], s: 0.3, a: [0.47, 1.02, -4.75], un: 3600, b: [0.21, 1.5, -4.86], k: [[17, 0], [28, 1]], held: 'lotgirl2', hold: 'visitor2', sh: 0.82, back: [[32, 0], [40, 0.9]]}]},
    desc: 'BIG HANDS 3 and 4: "the hands of his two daughters": the second man reaches down with both hands; he takes the orange-sleeved hand on his left, then the violet-sleeved hand on his right; both girls hold on',
    cam: {pos: [[0, [0.02, 1.42, -2.95]], [48, [0.0, 1.36, -3.02]]], look: [[0, [0.0, 0.84, -3.95]], [48, [0.0, 0.86, -3.95]]], fov: 42},
    cast: [A('lotgirl1', [-0.56, 0, -4.8], {s: 0.93, rot: 0.4, handK: -1, handR: [-0.14, 0.9, -3.93]}), A('visitor2', [0.02, 0, -4.9], {handK: -1, handL: [-0.14, 0.95, -3.95], handR: [0.15, 0.9, -3.9]}), A('lotgirl2', [0.6, 0, -4.8], {s: 0.9, rot: -0.4, handK: -1, handL: [0.15, 0.85, -3.9]})], focus: null},
  {id: 's06d_mercy', frames: 60, xin: 4, light: 'RCDAWN', set: 'sodom', cine: {hand: 0.02},
    sod: {line: false, door: 0.3, dawn: 1, clasp: [{p: [[0, [0.1, 0.95, -3.9]], [28, [0.14, 1.08, -3.84]], [60, [0.13, 1.07, -3.84]]], s: 0.42, a: [[0, SH([-0.3, 0, -4.7], -0.8)], [44, SH([-0.3, 0, -4.7], -0.2)], [60, SH([-0.3, 0, -4.7], 0.4)]], b: [[0, [0.55, 1.22, -4.3]], [60, [0.62, 1.3, -4.2]]], k: 1, held: 'lot', hold: 'visitor1', wa: 76, back: [[18, 0], [36, 0.9]]}]}, hrt: {glow: {p: [-3.0, 6.6, -12], s: 2.6, k: [[0, 0.1], [40, 0.6]]}},
    desc: '"The LORD being merciful to him": from the joined hands the camera lifts to Lot\'s face in the first light: he looks down at the hand that holds his, his own fingers close round it at last, then he looks up. Light only, no figure',
    cam: {pos: [[0, [0.12, 1.34, -2.95]], [30, [0.14, 1.34, -2.6]], [60, [0.2, 1.36, -2.3]]], look: [[0, [0.08, 0.9, -3.95]], [28, [0.0, 1.08, -4.6]], [60, [0.0, 1.08, -4.6]]], fov: [[0, 40], [30, 44]]}, arrive: false,
    cast: [A('lot', [-0.3, 0, -4.7], {rot: 0.5, emo: 'sad', emo2: ATT, mix: [[38, 0], [40, 1]], gaze: [[0, [0.6, 0.8]], [34, [0.6, 0.8]], [44, [0.3, -0.5]]], headPitch: [[0, 0.14], [34, 0.14], [46, -0.06]], headYaw: [[0, 0.3], [60, 0.1]], handK: -1, handR: [0.1, 0.95, -3.9], noblink: true, lean: [[0, -0.8], [44, -0.2], [60, 0.4]]})], focus: null},
  // 7 "Two angels. Four people. Not one left without a hand to hold."
  {id: 's07a_lane', frames: 46, xin: 3, light: 'RCDAWN', set: 'sodom', sod: {door: 0.3, dawn: 1}, links: CHAIN,
    desc: '"Two angels. Four people": all six hurry down the lane toward us, hand in hand in two chains: Lot, the first man, his wife; then the two daughters with the second man between them',
    cam: {pos: [[0, [0.5, 2.5, 7.2]], [46, [0.2, 2.3, 8.6]]], look: [[0, [0.0, 0.72, -1.8]], [46, [0.0, 0.72, 0.6]]], fov: 37},
    cast: SIX([[0, [0, 0, -2.0]], [46, [0, 0, 1.0]]], [[0, [0, 0, -4.1]], [46, [0, 0, -1.1]]], {lot: {headYaw: [[10, 0], [20, -0.8], [34, 0]]}}), focus: null},
  {id: 's07b_hands', frames: 31, light: 'RCDAWN', set: 'sodom', sod: {lamps: 0}, links: [{a: 0, b: 1, y: 0.8, s: 1.25}, {a: 1, b: 2, y: 0.78, s: 1.25}],
    desc: '"Not one left without": low, through the gate arch: the second man and the two daughters come out of the shadow of the gate, his hands round theirs, swinging with the steps',
    cam: {pos: [[0, [-0.5, 0.75, 17.6]], [31, [-0.2, 0.8, 18.4]]], look: [[0, [0.03, 0.55, 11]], [31, [0.03, 0.55, 13]]], fov: 37},
    cast: [['lotgirl1', -0.74, 0.93, 3], ['visitor2', 0.03, 1, 8], ['lotgirl2', 0.8, 0.9, 14]].map(([w, x, s, fo]) => A(w as string, [[0, [x as number, 0, 10.6]], [31, [x as number, 0, 12.9]]], {pose: W, lin: true, s: s as number, fo: fo as number, emo: w === 'lotgirl1' ? WIDE : w === 'visitor2' ? ATT : 'anxious', gaze: w === 'lotgirl2' ? [-0.6, -0.2] : [0.2, 0]})), focus: null},
  {id: 's07c_out', frames: 34, light: 'RCDAWN', set: 'sodom', links: CHAIN,
    desc: '"A hand to hold": high outside the city: all six are through the gate and out on the road, still hand in hand, SODOM over the arch behind them',
    cam: {pos: [[0, [2.6, 4.2, 25.4]], [34, [1.9, 3.6, 26.4]]], look: [[0, [0.1, 1.15, 15]], [34, [0.1, 1.0, 16.5]]], fov: 42},
    cast: SIX([[0, [0, 0, 16.6]], [34, [0, 0, 18.9]]], [[0, [0, 0, 14.6]], [34, [0, 0, 16.9]]]), focus: null},
  // 8 visitor1 (voice `angel`), Genesis 19:17 "Escape for your life! Do not look behind you..."
  {id: 's08a_escape', frames: 35, light: 'RCDAWN', set: 'sodom',
    desc: 'Outside the gate: one of the two men turns to them and speaks, urgent and kind, one hand thrown forward; the gate of Sodom stands behind him',
    cam: {pos: [[0, [-0.55, 1.45, 22.9]], [35, [-0.3, 1.4, 22.3]]], look: [[0, [0.12, 1.02, 19]], [35, [0.12, 1.06, 19]]], fov: 36},
    cast: [T('visitor1', [0.2, 0, 19], {shutT: [[0, 1], [3, 1], [4, 0]], rot: -0.4, emo: 'anxious', arms: 'down', armTo: 'open', armT: [[1, 0], [9, 1], [20, 0.7], [26, 1]], lean: [[0, 0], [8, -0.9], [22, -0.4]], gaze: [-0.35, 0], headPitch: [[4, 0], [10, 0.06], [18, -0.04]]})], focus: null},
  {id: 's08b_behind', frames: 53, light: 'RCFIRST', set: 'zoar',
    desc: '"Do not look behind you…": the open plain and the mountains ahead. He points the way; Lot\'s wife, at the left, listens, mouth shut; on "behind" her eyes slide back toward the city, and then she drops them',
    cam: {pos: [[0, [0.1, 1.55, 12.7]], [53, [-0.05, 1.5, 12.1]]], look: [[0, [0.05, 1.12, 8]], [53, [0.02, 1.14, 8]]], fov: 37},
    cast: [T('visitor1', [0.42, 0, 8], {shutT: [[33, 0], [34, 1]], rot: [[0, -0.5], [4, -0.5], [9, 0.5], [24, 0.5], [29, -0.5]], emo: 'stern', arms: 'down', armTo: 'point', armT: [[2, 0], [10, 1], [30, 1], [44, 0.5]], gaze: [[0, [-0.4, 0]], [10, [0.5, -0.2]], [28, [-0.6, 0]]], headPitch: [[24, 0], [30, 0.08], [38, 0]]}),
      A('lotwife', [-0.4, 0, 8.2], {rot: [[0, 0.5], [20, 0.5], [26, -0.7], [40, -0.7], [45, 0.5]], emo: ATT, emo2: 'sad', mix: [[18, 0], [20, 1]], noblink: true, arms: 'clutch', headYaw: [[0, 0.4], [18, 0.4], [26, 0.8], [40, 0.8]], gaze: [[0, [0.7, 0]], [18, [0.7, 0]], [24, [-0.9, 0]], [38, [-0.9, 0]], [46, [0.2, 0.7]]], headPitch: [[38, 0], [46, 0.1]]})], focus: null},
  // 9 "And Lot? He negotiates. Not the mountains. Could he have that little town instead?"
  {id: 's09a_deal', frames: 42, light: 'RCFIRST', set: 'zoar',
    desc: '"And Lot? He negotiates": Lot, a hopeful closed smile, hands weighing it up like a man at a market, one way and the other; the two men look at each other',
    cam: {pos: [[0, [-0.7, 1.5, 12.3]], [42, [-0.45, 1.45, 11.9]]], look: [[0, [0.05, 1.0, 8]], [42, [0.05, 1.02, 8]]], fov: 37},
    cast: [A('lot', [-0.4, 0, 8.2], {rot: 0.5, emo: 'anxious', emo2: 'confident', mix: [[12, 0], [14, 1]], smirk: [[0, -0.2], [16, 0.9]], arms: 'scaleA' as any, armTo: 'scaleB' as any, armT: [[6, 0], [14, 1], [22, 0], [30, 1], [38, 0]], lean: [[6, 0], [14, 0.7], [22, -0.6], [30, 0.7], [38, 0]], gaze: [[0, [0.6, 0]], [42, [0.5, -0.1]]], headYaw: [[6, 0], [14, 0.4], [22, -0.3], [30, 0.4]]}),
      A('visitor1', [0.66, 0, 6.9], {rot: -0.5, emo: 'neutral', headYaw: [[14, 0], [22, 0.7], [34, 0]], gaze: [[0, [-0.6, 0]], [16, [-0.6, 0]], [22, [0.7, 0]], [36, [-0.6, 0]]]}), A('visitor2', [0.1, 0, 5.2], {rot: -0.4, fo: 20, emo: 'neutral', gaze: [-0.6, 0], headPitch: [[20, 0], [28, 0.08]]})], focus: null},
  {id: 's09b_mountains', frames: 27, light: 'RCFIRST', set: 'zoar',
    desc: '"Not the mountains": low, the mountains stand over everything; small in front of them, Lot shakes his head and waves them off with both palms',
    cam: {pos: [[0, [-1.5, 0.5, 13.2]], [27, [-1.2, 0.55, 12.6]]], look: [[0, [-0.6, 3.0, 0]], [27, [-0.5, 2.7, 0]]], fov: 44}, arrive: 8,
    cast: [A('lot', [-0.75, 0, 7.6], {rot: 0.3, emo: 'anxious', arms: 'down', armTo: 'calm' as any, armT: [[1, 0], [7, 1], [12, 0.5], [17, 1], [22, 0.6]], headYaw: [[2, 0], [7, -0.9], [12, 0.9], [17, -0.9], [22, 0.5]], lean: [[2, 0], [10, -0.8]]})], focus: null},
  {id: 's09c_zoar', frames: 58, light: 'RCFIRST', set: 'zoar',
    signs: [{p: [[14, [5, 5.0, -60]], [22, [5, 7.0, -60]]], w: 6.2, h: 2.1, text: [[0, ''], [16, 'ZOAR']], kind: 'clay'}],
    desc: '"That little town instead?": Lot points across the plain; the camera zooms past him to a tiny walled town under the mountains, sign ZOAR; he bends down and looks back with a hopeful smile',
    cam: {pos: [[0, [0.6, 1.7, 13.2]], [58, [0.55, 1.8, 13.0]]], look: [[0, [1.9, 0.6, -61]], [26, [3.2, -0.8, -61]], [58, [3.4, -0.6, -61]]], fov: [[0, 34], [26, 23], [58, 21]]},
    cast: [A('lot', [0.36, 0, 5.4], {rot: 0.6, emo: ATT, emo2: 'confident', noblink: true, mix: [[28, 0], [30, 1]], smirk: [[0, 0], [30, 0.9]], arms: 'down', handR: [[0, [0.9, 1.3, 5.5]], [32, [0.95, 1.5, 5.5]], [38, [0.92, 1.44, 5.5]], [44, [0.96, 1.52, 5.5]]], handK: [[1, 0], [10, 1]], lean: [[2, 0], [12, 0.5]], headYaw: [[0, 0.5], [28, 0.7], [36, 0]], gaze: [[0, [0.8, -0.1]], [28, [0.8, 0]], [36, [0.2, 0.1]]], headPitch: [[38, 0], [44, 0.08], [50, 0]]})], focus: null},
  // 10 "Even that, he's given."
  {id: 's10_given', frames: 40, light: 'RCFIRST', set: 'zoar',
    desc: '"Even that, he\'s given": the man looks at Lot, breathes out, and nods twice; his open hand says: go. Lot (at the left edge of the picture) lets his shoulders drop',
    cam: {pos: [[0, [0.7, 1.5, 12.9]], [40, [0.45, 1.48, 12.4]]], look: [[0, [0.02, 1.0, 8]], [40, [0.02, 1.0, 8]]], fov: 36},
    cast: [A('visitor1', [0.42, 0, 8], {rot: -0.5, emo: 'neutral', emo2: 'compassion', mix: [[18, 0], [20, 1]], smirk: [[16, 0], [26, 0.6]], headPitch: [[3, 0], [8, 0.16], [13, 0], [18, 0.16], [24, 0]], arms: 'down', armTo: 'host' as any, armT: [[14, 0], [26, 1]], gaze: [-0.6, 0]}),
      A('lot', [-0.52, 0, 7.5], {rot: 0.5, emo: 'anxious', emo2: 'reverent', mix: [[16, 0], [18, 1]], smirk: [[14, -0.3], [24, 0.6]], arms: 'clutch', armTo: 'down', armT: [[16, 0], [28, 1]], headPitch: [[16, 0], [26, 0.1]], gaze: [0.6, 0]})], focus: null},
  // 11 "Sunrise. He's in. Behind them, fire falls from the sky."
  {id: 's11a_in', frames: 32, light: 'RCRISE', set: 'zoar', sod: {sun: [[0, 0.35], [32, 0.75]], sunP: [34, 170]},
    signs: [{p: [5, 2.78, -62.15], w: 1.5, h: 0.44, text: 'ZOAR', kind: 'clay'}],
    desc: '"Sunrise. He\'s in": from inside the little town, looking back out through its gate: the sun is up over the plain; Lot hurries in under the sign ZOAR, his two daughters right behind; far back on the road, one small figure: his wife',
    cam: {pos: [[0, [5.35, 1.5, -70.5]], [32, [5.2, 1.5, -71.3]]], look: [[0, [5.0, 1.35, -60]], [32, [5.0, 1.3, -60]]], fov: 38},
    cast: [A('lot', [[0, [4.5, 0, -60.0]], [32, [4.45, 0, -63.0]]], {pose: W, lin: true, rot: PI, emo: 'anxious'}), A('lotgirl1', [[0, [5.74, 0, -58.6]], [32, [5.76, 0, -61.6]]], {pose: W, lin: true, rot: PI, s: 0.93, emo: ATT, fo: 7}), A('lotgirl2', [[0, [5.38, 0, -57.0]], [32, [5.38, 0, -60.0]]], {pose: W, lin: true, rot: PI, s: 0.9, emo: 'anxious', fo: 15}),
      A('lotwife', [[0, [4.72, 0, -52.5]], [32, [4.7, 0, -54.6]]], {pose: W, lin: true, rot: PI, emo: 'sad'})], focus: null},
  {id: 's11b_fire', frames: 66, light: 'RCRISE', set: 'zoar', sod: {fields: false, fire: [[10, 0], [26, 0.8], [66, 1]]},
    desc: '"Fire falls from the sky": far across the plain the city is a small dark shape; streaks of fire come down on it out of the sky, a red glow and a pillar of smoke go up. Far off only: no people, no bodies',
    cam: {pos: [[0, [6, 9, -52]], [66, [2, 6.5, -34]]], look: [[0, [-3, 8, 125]], [66, [-4, 8.5, 125]]], fov: [[0, 36], [66, 31]]}, cast: [], focus: null},
  // 12 Genesis 19:26 (narrator) "But his wife looked back behind him, and she became a pillar of salt."
  {id: 's12a_looks', frames: 37, light: 'RCRISE', set: 'zoar', sod: {fire: 0.9},
    desc: '"But his wife looked back": his wife alone on the road, coming toward us, the far glow behind her; her steps slow, she stops, and she turns toward the city',
    cam: {pos: [[0, [1.25, 1.35, -7.9]], [37, [1.1, 1.35, -7.2]]], look: [[0, [0.52, 1.0, -2]], [37, [0.48, 1.0, -2]]], fov: 38},
    cast: [A('lotwife', [[0, [PIL[0], 0, -0.76]], [20, PIL], [37, PIL]], {pose: W, lin: true, rot: [[0, PI + 0.5], [20, PI + 0.5], [30, PI - 1.35]], emo: 'sad', emo2: 'longing' as any, mix: [[26, 0], [27, 1]], noblink: true, arms: 'down', headYaw: [[12, 0], [20, -0.9], [28, 0.5]], gaze: [[10, [0.3, 0]], [18, [-0.9, 0]], [37, [-0.6, -0.1]]]})], focus: null},
  {id: 's12b_face', frames: 27, xin: 3, light: 'RCRISE', set: 'zoar', sod: {fire: 0.95},
    desc: '"Behind him": close on her, off to the right, turned away from us toward the glow at the left; one hand lifts a little toward what she left',
    cam: {pos: [[0, [1.0, 1.5, -5.1]], [27, [0.92, 1.48, -4.8]]], look: [[0, [0.42, 1.14, -2]], [27, [0.4, 1.14, -2]]], fov: 38},
    cast: [A('lotwife', PIL, {pose: W, rot: PI - 1.35, emo: 'longing' as any, noblink: true, headYaw: 0.3, gaze: [-0.6, -0.1], arms: 'down', armTo: 'extend' as any, armT: [[3, 0], [20, 0.9]], lean: [[0, 0], [20, -0.5]], headPitch: [[0, 0], [22, -0.06]]})], focus: null},
  {id: 's12c_salt', frames: 56, xin: 4, light: 'RCRISE', set: 'zoar', sod: {fire: 0.9, grains: [0.2, 0, -2]},
    desc: '"She became a pillar of salt": quiet and still. White climbs from the hem of her robe, over her sash, her hand, her veil; then there is only a pillar of salt on the road, the glow far behind it',
    cam: {pos: [[0, [0.95, 1.3, -7.0]], [56, [0.8, 1.25, -6.3]]], look: [[0, [0.38, 0.92, -2]], [56, [0.32, 0.94, -2]]], fov: 38}, arrive: false,
    cast: [A('lotwife', PIL, {pose: W, rot: PI - 1.35, emo: 'longing' as any, emo2: 'reverent', mix: [[22, 0], [24, 1]], noblink: true, headYaw: 0.3, gaze: [-0.6, -0.1], arms: 'extend' as any, armTo: 'down', armT: [[0, 0.1], [18, 0.9]], lean: [[0, -0.5], [20, 0]], salt: [[-6, 0], [40, 1]], saltWarm: 0})], focus: null},
  // 13 "Wait. She was already out of the city."
  {id: 's13a_wait', frames: 24, light: 'RCRISE', set: 'zoar', sod: {fire: 0.5, grains: [0.2, 0, -2]},
    desc: '"Wait.": close on the pillar from low on the road, salt dust blowing off it, the far glow small behind',
    cam: {pos: [[0, [-0.5, 0.85, -6.3]], [24, [-0.3, 0.9, -5.6]]], look: [[0, [0.15, 0.98, -2]], [24, [0.18, 1.0, -2]]], fov: 36},
    cast: [A('lotwife', PIL, {rot: PI, salt: 1, saltWarm: 0})], focus: null},
  {id: 's13b_out', frames: 32, light: 'RCRISE', set: 'zoar', sod: {prints: true, grains: [0.2, 0, -2]},
    signs: [{p: [5, 7.4, -60], w: 6.4, h: 2.2, text: 'ZOAR', kind: 'clay'}],
    desc: '"She was already out of the city": the camera rises behind the pillar: her footprints end at it, the others go on; the road runs on ahead to ZOAR, small in the distance',
    cam: {pos: [[0, [0.3, 1.3, 3.4]], [32, [0.1, 2.9, 7.4]]], look: [[0, [1.0, 1.0, -12]], [32, [1.5, 0.9, -20]]], fov: [[0, 36], [32, 32]]},
    cast: [A('lotwife', PIL, {salt: 1})], focus: null},
  // 14 "Centuries later, Jesus, God the Son, says three words about her:"
  {id: 's14a_road', frames: 41, light: 'RCDAY', set: 'jroad', tpl: tag('CENTURIES LATER', 0.8, 0.56, 0.2),
    desc: 'A country road between stone walls and olive trees, bright day: Jesus walks toward us with His disciples round Him (all mouths shut). Label: CENTURIES LATER',
    cam: {pos: [[0, [1.0, 1.9, 5.6]], [41, [0.6, 1.6, 5.9]]], look: [[0, [0, 0.95, -2]], [41, [0, 0.95, -0.4]]], fov: 38},
    cast: [A('andrew', [[0, [-0.5, 0, -5.0]], [41, [-0.5, 0, -2.9]]], {pose: W, lin: true, emo: ATT, fo: 4}), A('james', [[0, [0.62, 0, -5.2]], [41, [0.62, 0, -3.1]]], {pose: W, lin: true, emo: ATT, fo: 16}), A('peter', [[0, [-0.86, 0, -3.4]], [41, [-0.86, 0, -1.3]]], {pose: W, lin: true, emo: ATT, gaze: [0.6, 0], fo: 9}), A('john', [[0, [0.88, 0, -3.5]], [41, [0.88, 0, -1.4]]], {pose: W, lin: true, emo: ATT, gaze: [-0.6, 0], fo: 13}),
      A('jesus', [[0, [0, 0, -2.6]], [41, [0, 0, -0.5]]], {pose: W, lin: true, emo: 'compassion', rot: 0.2, arms: 'swing', armTo: 'gesture', armT: [[10, 0], [24, 1], [38, 0.4]], headYaw: [[8, 0], [20, -0.6], [34, 0.3]]})], focus: null},
  {id: 's14b_son', frames: 37, light: 'RCDAY', set: 'jroad',
    desc: '"God the Son, says": Jesus stops, turns to the ones beside Him and opens His hand to speak; mouth still shut; an olive branch sways close to the lens',
    cam: {pos: [[0, [-1.3, 1.4, 3.6]], [37, [-1.0, 1.42, 3.1]]], look: [[0, [0.05, 1.12, -0.4]], [37, [0.05, 1.14, -0.4]]], fov: 36},
    cast: [A('james', [0.75, 0, -2.0], {rot: -0.5, emo: ATT, gaze: [-0.6, 0]}), A('jesus', [0, 0, -0.4], {emo: 'compassion', noblink: true, rot: [[0, 0.4], [6, 0.4], [12, -0.4]], arms: 'down', armTo: 'extend' as any, armT: [[10, 0], [24, 1]], headYaw: [[4, 0.3], [14, -0.4]], gaze: [[0, [0.4, 0]], [12, [-0.4, 0.1]]], headPitch: [[18, 0], [26, 0.07], [34, 0]]})], focus: null},
  {id: 's14c_lean', frames: 31, light: 'RCDAY', set: 'jroad',
    desc: '"Three words about her": Peter and John lean in to hear, eyes on Him (to the right, out of the picture), mouths shut',
    cam: {pos: [[0, [0.35, 1.45, 3.7]], [31, [0.15, 1.42, 3.2]]], look: [[0, [-0.35, 1.02, -0.8]], [31, [-0.35, 1.04, -0.8]]], fov: 37},
    cast: [A('andrew', [-0.25, 0, -2.3], {rot: 0.6, emo: ATT, gaze: [0.8, 0], fo: 22}), A('peter', [-0.78, 0, -0.9], {rot: 0.7, emo: ATT, gaze: [0.9, 0], noblink: true, lean: [[2, 0], [14, 1.0]], headYaw: [[4, 0], [14, 0.6]]}), A('john', [0.02, 0, -1.2], {rot: 0.7, emo: ATT, gaze: [0.9, 0], noblink: true, lean: [[8, 0], [20, 0.9]], arms: 'down', armTo: 'heart', armT: [[12, 0], [24, 1]], headYaw: [[8, 0], [20, 0.5]]})], focus: null},
  // 15 Jesus, Luke 17:32 "Remember Lot's wife."
  {id: 's15_remember', frames: 57, xin: 4, light: 'RCDAY', set: 'jroad',
    desc: 'Jesus speaks: "Remember Lot\'s wife." Close, grave and kind, His hand lifted a little; then He is quiet and lets it stand',
    cam: {pos: [[0, [0.75, 1.5, 2.7]], [57, [0.5, 1.48, 2.2]]], look: [[0, [0.02, 1.2, -0.4]], [57, [0.02, 1.22, -0.4]]], fov: 35},
    cast: [T('jesus', [0, 0, -0.4], {shutT: [[0, 1], [3, 1], [4, 0], [46, 0], [47, 1]], rot: -0.3, emo: ATT, noblink: true, arms: 'down', armTo: 'gesture', armT: [[4, 0], [16, 1], [36, 0.8], [52, 0.1]], gaze: [[0, [-0.3, 0]], [57, [-0.1, 0.05]]], headYaw: [[0, -0.3], [57, 0]], headPitch: [[14, 0], [24, 0.07], [34, 0], [46, 0.05]]})], focus: null},
  // 16 "Mercy had her by the hand. And Jesus came to save people like us."
  {id: 's16a_small', frames: 24, light: 'RCLATE', set: 'zoar', sod: {prints: true, shadow: [0.75, 5.5, 0.5]},
    desc: 'Wide and quiet: the pillar small and white on the empty road, mountains behind, late light',
    cam: {pos: [[0, [-4.2, 2.6, 8.2]], [24, [-3.6, 2.4, 7.2]]], look: [[0, [0.1, 1.3, -2]], [24, [0.1, 1.25, -2]]], fov: 34},
    cast: [A('lotwife', PIL, {salt: 1})], focus: null},
  {id: 's16b_by_hand', frames: 24, xin: 4, light: 'RCDAWN', set: 'sodom', tpl: {mem: true}, arrive: false,
    sod: {line: false, door: 0.3, dawn: 1, clasp: [{p: [[0, [0.0, 0.94, -3.9]], [24, [-0.05, 0.96, -3.88]]], s: 0.46, a: [0.42, 1.24, -4.6], b: [-0.5, 1.18, -4.3], k: 1, held: 'lotwife', hold: 'visitor1', sh: 0.9, back: [[0, 0.8], [24, 0.35]]}]},
    desc: '"By the hand": remembered, in a soft frame: the man\'s hand round hers that morning, the dawn on both',
    cam: {pos: [[0, [-0.1, 1.38, -2.95]], [24, [-0.02, 1.36, -3.12]]], look: [-0.02, 0.9, -3.95], fov: 40},
    cast: [A('lotwife', [0.42, 0, -4.75], {rot: -0.5, handK: -1, handL: [0.0, 0.94, -3.9]}), A('visitor1', [-0.62, 0, -4.5], {rot: 0.5, handK: -1, handR: [-0.3, 1.05, -4.1]})], focus: null},
  {id: 's16c_jesus', frames: 34, light: 'RCDAY', set: 'jroad',
    sod: {open: {who: 'jesus', cuff: true, squash: 1, ...OH([[0, [0.24, 0.66, -0.3], 0.2, 3.2], [6, [0.24, 0.66, -0.3], 0.2, 3.2], [34, [0.2, 0.98, 0.3], 0.34, 3.5]]), k: [[6, 0.35], [30, 0.8]]}},
    desc: '"And Jesus came": Jesus on the road looks straight at us, a warm closed smile; His hand lifts from His side and comes forward toward us, one unbroken blue sleeve from the shoulder',
    cam: {pos: [[0, [-0.4, 1.5, 3.9]], [34, [-0.15, 1.46, 3.3]]], look: [[0, [0.02, 1.05, -0.4]], [34, [0.05, 1.03, -0.4]]], fov: 38},
    cast: [A('jesus', [-0.08, 0, -0.4], {rot: -0.2, emo: 'compassion', noblink: true, smirk: [[0, 0.2], [20, 0.8]], arms: 'down', handR: OW([[0, [0.24, 0.66, -0.3], 0.2, 3.2], [6, [0.24, 0.66, -0.3], 0.2, 3.2], [34, [0.2, 0.98, 0.3], 0.34, 3.5]]), armW: [[6, [0.03, 0.0165]], [34, [0.036, 0.028]]], gaze: [[0, [-0.4, 0.2]], [12, [0, 0]]], headYaw: [[0, -0.4], [14, 0]]})], focus: null},
  {id: 's16d_hand', frames: 37, xin: 2, light: 'RCDAY', set: 'jroad', arrive: 6,
    sod: {open: {who: 'jesus', cuff: true, squash: 1, ...OH([[0, [0.2, 0.98, 0.3], 0.34, 3.5], [14, [0.18, 1.12, 0.85], 0.46, 3.68], [37, [0.165, 1.145, 0.92], 0.48, 3.72]]), k: [[0, 0.8], [14, 1]]}},
    desc: '"To save people like us": His open hand held out, big, right to us, on one unbroken arm from His shoulder; His face above it, smiling, mouth shut. An open hand, like the ones at the start',
    cam: {pos: [[0, [0, 1.42, 2.6]], [37, [0.02, 1.4, 2.25]]], look: [[0, [0.06, 1.0, -0.4]], [37, [0.06, 0.98, -0.4]]], fov: 43},
    cast: [A('jesus', [-0.08, 0, -0.4], {rot: -0.2, emo: 'compassion', smirk: 0.9, noblink: true, arms: 'down', handR: OW([[0, [0.2, 0.98, 0.3], 0.34, 3.5], [14, [0.18, 1.12, 0.85], 0.46, 3.68], [37, [0.165, 1.145, 0.92], 0.48, 3.72]]), armW: [[0, [0.036, 0.028]], [14, [0.04, 0.038]], [37, [0.04, 0.0396]]], lean: [[0, 0], [14, 0.4]], headPitch: [[10, 0], [20, 0.07], [30, 0]], gaze: [0, 0.05]})], focus: null},
  // 17 "So what do you keep looking back at?" the question card comes up over it (finish.json)
  {id: 's17_road', frames: 84, light: 'RCLATE', set: 'zoar', cine: {hand: 0.03}, arrive: false, sod: {prints: true, shadow: [[0, [0.42, 4.2, 0.55]], [84, [0.36, 9.5, 0.6]]], grains: [0.2, 0, -2]},
    desc: 'LAST IMAGE: the empty road in late light. One line of footprints stops at the pillar of salt; the others go on toward the little town. The pillar\'s shadow grows long toward us as the camera sinks back along the road. The question card comes up over the sky',
    cam: {pos: [[0, [0.6, 2.7, 5.0]], [122, [0.95, 1.5, 9.8]]], look: [[0, [0.45, 1.0, -4]], [122, [0.75, 1.55, -6]]], fov: [[0, 36], [84, 38]]},
    cast: [A('lotwife', PIL, {salt: 1})], focus: null},
];
const shots: Shot[] = raw.map((s) => ({xin: 6, ...s, rig: 'card' as const}));

export const Q109: Episode = {id: 'q109', shots, mouth: mouth as any, shapes: shapes as any};

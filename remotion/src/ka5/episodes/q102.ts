import {Episode, Shot, Act, V3} from '../Engine';
import {hillY, onHill} from '../../rc/hill';
import mouth from './q102_mouth.json';
import shapes from './q102_shapes.json';

// q102 He Called Fishermen the Light of the World (Matthew 5:13-16), 29 Dec 2026. RC card look, life-of-Jesus lane, biblical world only.
// Script work/q102 (15 lines, Bible-checked); free Kokoro voices (narr_rc, jesus). Timings fit episodes/q102_segs.json (30 fps, 1737 frames).
// Jesus speaks only lines 3, 6, 8, 9 and 12 (Matthew 5:13a, 5:14a, 5:14b, 5:15, 5:16), word for word; His mouth moves only in s03a, s06a, s12a.
// The Bible checker's picture fixes: the four fishermen carry no nets (Matthew 4:20), empty hands; the "?" of line 7 hangs in the sky, not
// over the disciples; line 11 (John 8:12 was said in the temple) is a portrait against plain warm light with the label JOHN'S GOSPEL, no
// hillside; the bread at the door (lines 12-13), the lamp picture (14) and the town of line 15 are staging / pictures and carry the sign
// A PICTURE; the Father is only light in the evening sky. Staging never badged as Scripture: the salting spot, the tasteless jar, the woman
// with the lamp and her family, the watcher in the boat.
const A = (who: string, p: any, o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
const H = onHill;
const SG = 'sitg' as any, ATT = 'attentive' as any; // rc/Card.tsx (q102): sitting on the ground, and the open-eyed listening face
const JP: V3 = [0, hillY(0, -13.2) + 0.14, -13.2];   // Jesus seated on the rock (same place as q100)
const JH = JP[1] + 1.08;                             // His head height when seated
const JS = (o: Partial<Act> = {}) => A('jesus', JP, {pose: 'sit', emo: 'compassion', ...o});
// the four fishermen nearest Him (Matthew 4:18-22), sitting on the grass: two in front, two behind and outside them
const F4: [string, number, number][] = [['peter', -0.72, -12.1], ['john', 0.72, -12.0], ['andrew', -0.36, -11.0], ['james', 0.36, -10.9]];
const FISH = (ov: Record<string, Partial<Act>> = {}, base: Partial<Act> = {}): Act[] => F4.map(([w, x, z], i) =>
  A(w, H(x, z), {pose: SG, emo: ATT, gaze: [(-x) * 0.25, -0.5], headPitch: -0.1, fo: i * 9, ...base, ...(ov[w] ?? {})}));
// the rest of yesterday's crowd, in yesterday's places, now really sitting
const SEATS: [string, number, number][] = [
  ['crowd1', -1.2, -9.4], ['crowd2', 1.2, -9.4], ['crowd5', 2.9, -9.2], ['crowd8', -2.6, -9.3],
  ['crowd3', -2.2, -8.0], ['crowd4', -0.75, -8.0], ['crowd9', 0.8, -8.0], ['crowd7', 2.2, -7.9], ['crowd10', -3.3, -7.7], ['crowd13', 3.3, -7.8],
  ['crowd6', -1.3, -6.6], ['crowd11', 1.4, -6.6], ['crowd14', -2.9, -6.4], ['man2', 3.0, -6.5],
  ['man1', -2.0, -5.2], ['woman', -0.7, -5.2], ['crowd12', 0.8, -5.2],
];
const EMO = [ATT, 'compassion', ATT, ATT, 'compassion', ATT] as const;
const CROWD = (ov: Record<string, Partial<Act>> = {}, only?: string[]): Act[] => SEATS.filter(([w]) => !only || only.includes(w)).map(([w, x, z], i) =>
  A(w, H(x, z), {pose: SG, emo: EMO[i % EMO.length] as any, gaze: [(-x) * 0.12, -0.4], headPitch: -0.08, fo: i * 7, ...(ov[w] ?? {})}));
const DRESS = {dress: true};
const JAR: V3 = [0.02, hillY(0, -10.0) + 0.0, -10.0]; // the clay salt jar lying in the grass in front of the fishermen
// the house: who stands where (room x -2.6..2.6, z -2.2..2.4; table (-0.35, -0.6), lampstand (0.85, -0.9), door x -1.75..-0.85)
const STAND: V3 = [0.85, 1.165, -0.9], TABLE: V3 = [-0.3, 0.6, -0.62], FLOORB: V3 = [-1.35, 0, -0.45];
const WOM: V3 = [0.2, 0, -0.95];

const raw: Shot[] = [
  // 1 "On a Galilee hillside, Jesus looks at fishermen and calls them salt." HOOK: frame 0 = His hand already out toward the four, salt pouring in the grass
  {id: 's01a_hook', frames: 40, light: 'RCDAY', set: 'hill', gal: {...DRESS, jar: {p: JAR, lie: Math.PI / 2, pour: true, drop: 0.17, s: 1.25}}, desc: 'Hook: from above and in front, Jesus on the rock with both hands held out and down toward four fishermen sitting close below Him, all four looking up at Him with open eyes; a clay jar tagged SALT lies in the grass, white salt pouring out; fast push in until He is large in frame',
    cam: {pos: [[0, [0.5, 5.5, -5.2]], [20, [0.05, 4.8, -7.5]], [40, [0, 4.7, -7.9]]], look: [[0, [0, 3.6, -11.6]], [20, [0, 3.55, -12.0]], [40, [0, 3.56, -12.1]]], fov: 44},
    cast: [JS({arms: 'toward' as any, rot: Math.PI / 2, gaze: [0.2, 0.7], headPitch: 0.1, fo: 97}), ...FISH({peter: {p: H(-0.6, -12.1), fo: 126}, john: {p: H(0.6, -12.0), fo: 44}, james: {fo: 184}, andrew: {fo: 0}}, {gaze: [0, -0.7], headPitch: -0.14})], focus: null},
  {id: 's01b_faces', frames: 40, xin: 4, light: 'RCDAY', set: 'hill', gal: {...DRESS, jar: {p: JAR, lie: Math.PI / 2, pour: true, drop: 0.17, s: 1.25}}, desc: 'Second beat, the reverse: from beside His shoulder looking down on them: the four fishermen looking straight up at Him, the crowd on the grass behind them, the lake and boats beyond; push in',
    cam: {pos: [[0, [1.0, 6.2, -15.6]], [40, [0.7, 5.75, -14.7]]], look: [[0, [0.05, 3.5, -11.4]], [40, [0.02, 3.55, -11.5]]], fov: 60},
    cast: [...FISH({peter: {p: H(-0.6, -12.1), fo: 126}, john: {p: H(0.6, -12.0), fo: 44}, james: {fo: 184}, andrew: {fo: 0}}, {gaze: [0, -0.5], headPitch: -0.12}), ...CROWD()], focus: null},
  {id: 's01c_salt', frames: 39, xin: 4, light: 'RCDAY', set: 'hill', gal: {...DRESS, jar: {p: JAR, lie: Math.PI / 2, pour: true, drop: 0.17, s: 1.25}}, desc: 'Whip down to the clay jar tagged SALT in the grass and flowers: white salt runs out onto a small heap',
    cam: {pos: [[0, [0.8, 5.5, -8.3]], [39, [0.42, 5.2, -8.6]]], look: [0.35, 2.9, -10.0], fov: 40},
    cast: [], focus: null},
  // 2 "You see, in Matthew's Gospel, He's just called the meek and the persecuted blessed." (Matthew 5:5, 10) cut-backs to yesterday's faces
  {id: 's02a_crowd', frames: 47, light: 'RCDAY', set: 'hill', gal: DRESS, desc: 'What He sees from the rock: the whole crowd sitting on the grass among cloaks, bundles and field walls, the lake and its boats behind',
    cam: {pos: [[0, [-1.5, 6.5, -14.2]], [47, [-0.6, 6.1, -13.6]]], look: [[0, [0, 2.7, -6.5]], [47, [0, 2.5, -5.5]]], fov: 54},
    cast: [...FISH(), ...CROWD()], focus: null},
  {id: 's02b_meek', frames: 38, light: 'RCDAY', set: 'hill', gal: DRESS, desc: 'Quiet faces from yesterday: an old man, a mother, a boy, listening with open eyes',
    cam: {pos: [[0, [2.0, 4.1, -11.6]], [38, [0.6, 4.05, -11.7]]], look: [[0, [1.7, 3.05, -8.0]], [38, [0.4, 3.05, -8.0]]], fov: 42},
    cast: CROWD({}, ['crowd9', 'crowd7', 'crowd11', 'crowd4', 'crowd12', 'man2', 'crowd13', 'woman', 'crowd6']), focus: null},
  {id: 's02c_veil', frames: 50, light: 'RCDAY', set: 'hill', gal: DRESS, desc: 'The woman in dark clothes from yesterday lifts her face; her neighbours listen beside her',
    cam: {pos: [[0, [-2.2, 4.3, -12.6]], [50, [-2.5, 4.15, -12.2]]], look: [-2.6, hillY(0, -9.3) + 0.6, -9.3], fov: 38},
    cast: CROWD({crowd8: {emo: 'sad', emo2: 'compassion', mix: [[12, 0], [34, 1]], headPitch: [[0, 0.22], [34, -0.1]], gaze: [[0, [0, 0.5]], [30, [0.15, -0.5]]]}}, ['crowd8', 'crowd3', 'crowd10', 'crowd14', 'crowd1', 'crowd4', 'crowd6', 'man1']), focus: null},
  // 3 Jesus (Matthew 5:13) "You are the salt of the earth; but if the salt loses its flavor, how shall it be seasoned?"
  {id: 's03a_salt', frames: 67, light: 'RCDAY', set: 'hill', gal: DRESS, desc: 'Jesus speaks from the rock, His hands opening toward the people; rocks and an olive tree behind Him',
    cam: {pos: [[0, [1.7, JH - 0.95, -10.3]], [67, [1.05, JH - 0.75, -10.9]]], look: [0, JH - 0.2, -13.2], fov: 35},
    cast: [JS({talk: true, arms: 'down', armTo: 'open', armT: [[6, 0], [30, 1]], gaze: [[0, [-0.3, 0.3]], [67, [0.3, 0.3]]]})], focus: null},
  {id: 's03b_shore', frames: 69, light: 'RCDAWN', set: 'shore', gal: {grains: [{p: [-1.5, 0.86, -2.38], drop: 0.5, n: 26, w: 0.06}]}, desc: 'The lakeshore where the catch is salted: a white mound of salt, the jar SALT, baskets of fish, drying racks, a boat pulled up; a man lets a pinch run from his fingers',
    cam: {pos: [[0, [1.5, 2.5, 6.2]], [69, [0.1, 1.55, 2.6]]], look: [[0, [-0.6, 0.9, -3]], [69, [-0.9, 0.8, -2.4]]], fov: 46},
    cast: [A('crowd9', [-1.95, 0, -2.45], {rot: Math.PI / 2, arms: 'gesture', emo: ATT, gaze: [0.4, 0.6], headPitch: 0.12}), A('crowd3', [0.5, 0, -3.9], {arms: 'gather', emo: 'compassion', gaze: [0, 0.5]}),
      A('crowd10', [-3.0, 0, -5.6], {rot: Math.PI / 2, arms: 'reach', emo: ATT})], focus: null},
  {id: 's03c_pinch', frames: 54, light: 'RCDAWN', set: 'shore', gal: {grains: [{p: [-1.5, 0.86, -2.38], drop: 0.5, n: 26, w: 0.06}]}, desc: 'Close: the pinch of salt falling on the white mound, the jar SALT beside it; he looks at his fingers',
    cam: {pos: [[0, [-1.0, 1.4, 2.3]], [54, [-1.25, 1.3, 1.9]]], look: [-1.15, 0.85, -2.2], fov: 42},
    cast: [A('crowd9', [-1.95, 0, -2.45], {rot: Math.PI / 2, arms: 'gesture', emo: ATT, emo2: 'anxious', mix: [[24, 0], [34, 1]], gaze: [0.4, 0.7], headPitch: 0.14})], focus: null},
  // 4 "Back then, salt kept food from rotting." historical colour
  {id: 's04a_fish', frames: 32, light: 'RCDAWN', set: 'shore', desc: 'Low along the baskets: fish packed in white salt, the board SALTED FISH, racks of drying fish behind',
    cam: {pos: [[0, [-2.9, 0.95, -1.4]], [32, [-0.7, 1.05, -1.0]]], look: [[0, [-2.3, 0.5, -4.2]], [32, [-0.9, 0.75, -4.4]]], fov: 46},
    cast: [], focus: null},
  {id: 's04b_pack', frames: 30, light: 'RCDAWN', set: 'shore', gal: {grains: [{p: [0.5, 0.78, -3.42], drop: 0.3, n: 22, w: 0.12}]}, desc: 'A man packs a basket, salt running through his hands; a woman hangs fish on the rack, a boy watches from the table',
    cam: {pos: [[0, [2.3, 1.75, 0.2]], [30, [1.7, 1.6, -0.4]]], look: [0.4, 0.95, -3.7], fov: 44},
    cast: [A('crowd3', [0.5, 0, -3.9], {arms: 'gather', emo: 'compassion', gaze: [0, 0.6], headPitch: 0.1}), A('crowd10', [-1.6, 0, -5.7], {rot: -Math.PI / 2, arms: 'reach', emo: ATT}),
      A('crowd12', [1.95, 0, -2.85], {emo: 'joy', gaze: [-0.5, 0.2]})], focus: null},
  // 5 "Salt with no taste, He says, gets thrown out and trampled." (paraphrase of Matthew 5:13b; the tasting is staging)
  {id: 's05a_taste', frames: 36, light: 'RCDAWN', set: 'shore', desc: 'A fisherman tastes a pinch from another jar and pulls a face',
    cam: {pos: [[0, [2.75, 1.5, 3.3]], [36, [2.4, 1.45, 2.7]]], look: [2.1, 1.2, -0.25], fov: 36},
    cast: [A('crowd1', [2.1, 0, -0.3], {arms: 'taste' as any, emo: ATT, emo2: 'anxious', mix: [[12, 0], [18, 1]], headYaw: [[12, 0], [20, 1], [28, -1], [36, 0]], gaze: [0, 0.3]})], focus: null},
  {id: 's05b_tip', frames: 32, light: 'RCDAWN', set: 'shore', gal: {tip: [[2, 0], [15, 1]], spill: [[11, 0], [30, 1]]}, desc: 'He tips the jar over: grey salt runs out onto the trodden path',
    cam: {pos: [[0, [3.5, 1.25, 4.9]], [32, [3.1, 1.1, 4.4]]], look: [2.1, 0.62, 0.5], fov: 46},
    cast: [A('crowd1', [2.1, 0, -0.3], {arms: 'down', armTo: 'gather', armT: [[0, 0], [10, 1]], emo: 'anxious', lean: [[0, 0], [12, 2]], gaze: [0, 0.8], headPitch: 0.2})], focus: null},
  {id: 's05c_trample', frames: 32, light: 'RCDAWN', set: 'shore', gal: {tip: 1, spill: 1}, desc: 'Down on the path: the grey salt lies scattered in the dirt and sandalled feet and robe hems walk straight across it, both ways (no heads in frame)',
    cam: {pos: [[0, [2.5, 0.3, 3.45]], [32, [2.12, 0.24, 2.95]]], look: [[0, [2.05, 0.3, 1.5]], [32, [2.1, 0.28, 1.5]]], fov: 50},
    cast: [A('crowd7', [[0, [1.3, 0, 1.52]], [32, [2.9, 0, 1.52]]], {pose: 'walk', lin: true, rot: Math.PI / 2, emo: 'neutral'}), A('crowd2', [[0, [0.3, 0, 1.75]], [32, [1.8, 0, 1.75]]], {pose: 'walk', lin: true, rot: Math.PI / 2, emo: 'neutral'}),
      A('man2', [[0, [3.3, 0, 1.3]], [32, [1.9, 0, 1.3]]], {pose: 'walk', lin: true, rot: -Math.PI / 2, emo: 'neutral'})], focus: null},
  // 6 Jesus (Matthew 5:14) "You are the light of the world."
  {id: 's06a_light', frames: 44, light: 'RCGOLD', set: 'hill', gal: DRESS, desc: 'Late light: Jesus on the rock, both hands open toward the people, speaking',
    cam: {pos: [[0, [-1.9, JH - 0.8, -9.9]], [44, [-1.25, JH - 0.6, -10.6]]], look: [0, JH - 0.22, -13.2], fov: 37},
    cast: [JS({talk: true, arms: 'open', gaze: [[0, [0.3, 0.3]], [44, [-0.2, 0.3]]]})], focus: null},
  {id: 's06b_them', frames: 18, xin: 3, light: 'RCGOLD', set: 'hill', gal: {...DRESS, jar: {p: JAR, lie: Math.PI / 2, pour: false, s: 1.25}}, desc: 'Snap: the four fishermen, eyes wide and mouths shut while He finishes the sentence; then their mouths drop open',
    cam: {pos: [[0, [0.3, 4.95, -6.9]], [18, [0.1, 4.85, -7.2]]], look: [0, 3.72, -12.1], fov: 48}, arrive: 8,
    cast: [JS({arms: 'open', gaze: [0, 0.5]}), ...FISH({peter: {fo: 0}, john: {fo: 44}, james: {fo: 9}, andrew: {fo: 0}}, {emo: 'wide' as any, emo2: 'surprised', mix: [[12, 0], [14, 1]]})], focus: null},
  // 7 "Wait, them?" the viewer's surprise; Peter looks at his own rough, empty hands (no net: Matthew 4:20). The "?" hangs in the sky
  {id: 's07_them', frames: 30, xin: 3, light: 'RCGOLD', set: 'hill', gal: DRESS, desc: 'Peter, mouth shut and puzzled, looks down at his own rough, empty, open hands; a question mark hangs in the sky beside him (not over anyone)',
    cam: {pos: [[0, [1.05, 3.7, -10.55]], [30, [0.9, 3.78, -10.75]]], look: [-0.72, 3.8, -12.1], fov: 44}, arrive: 8,
    signs: [{p: [[0, [-2.82, 4.8, -13.52]], [8, [-2.82, 5.14, -13.52]], [30, [-2.82, 5.2, -13.52]]], w: 0.46, h: 0.46, text: '?', kind: 'gold'}],
    cast: [A('peter', H(-0.72, -12.1), {pose: SG, arms: 'offer', emo: 'wide' as any, gaze: [[0, [0, 2.8]], [18, [-0.6, 2.8]], [30, [0.6, 2.8]]], headPitch: [[0, 0.25], [10, 0.6]], fo: 0})], focus: null},
  // 8 Jesus (Matthew 5:14) "A city that is set on a hill cannot be hidden." His own picture, drawn: a hill town at night
  {id: 's08a_city', frames: 54, light: 'RCSTAR', set: 'hilltown', gal: {town: [[0, 0.05], [54, 0.62]]}, desc: 'Night over the dark lake: a town of small houses climbs a hill, its windows lighting one by one; a man in a boat looks up at it, eyes wide, mouth shut; crane up',
    cam: {pos: [[0, [0.5, 2.2, 3.4]], [54, [0.3, 2.6, 4.2]]], look: [[0, [-0.3, 4.3, -26.6]], [54, [-0.3, 3.3, -26.6]]], fov: 50},
    cast: [A('crowd13', [-0.9, 0.24, -3.2], {emo: 'wide' as any, gaze: [0.3, -1.2], headPitch: -0.2, fo: 222})], focus: null},
  {id: 's08b_lit', frames: 39, light: 'RCSTAR', set: 'hilltown', gal: {town: [[0, 0.62], [28, 1]], boat: false}, desc: 'Closer and rising: every window lit, the town shining on the water',
    cam: {pos: [[0, [-1.6, 2.6, -5.5]], [39, [-0.7, 4.4, -8.6]]], look: [[0, [0, 7.4, -27]], [39, [0, 8.2, -28]]], fov: 46},
    cast: [], focus: null},
  // 9 Jesus (Matthew 5:15) "Nor do they light a lamp and put it under a basket, but on a lampstand, and it gives light to all who are in the house."
  {id: 's09a_lights', frames: 45, light: 'RCIN', set: 'house', gal: {lv: [[16, 0.26], [30, 0.5]], lit: [[16, 0], [22, 1]], lamp: TABLE, basket: FLOORB, loaves: false}, desc: 'A one-room house at dusk, dim: a village woman lights a small clay lamp on the low table; her face warms',
    cam: {pos: [[0, [-1.1, 1.35, 2.2]], [45, [-0.6, 1.2, 1.4]]], look: [-0.1, 0.92, -0.8], fov: 42},
    cast: [A('woman', WOM, {rot: -Math.PI / 2, arms: 'gather', emo: ATT, emo2: 'compassion', mix: [[20, 0], [28, 1]], gaze: [-0.4, 0.6], headPitch: 0.12, dim: [[16, 0.5], [30, 0.78]]} as any)], focus: null},
  {id: 's09b_basket', frames: 54, light: 'RCIN', set: 'house', gal: {lv: [[6, 0.5], [20, 0.34], [34, 0.34], [46, 0.5]], lit: 1, lamp: TABLE, basket: [[0, [-0.52, 1.04, -0.66]], [20, [-0.34, 0.8, -0.64]], [34, [-0.34, 0.8, -0.64]], [50, [-0.6, 1.02, -0.66]]], cover: [[6, 0], [20, 0.5], [34, 0.5], [46, 0]], loaves: false},
    desc: 'She lowers a basket toward the lamp, the room dims... and she stops, with a look: nobody does that',
    cam: {pos: [[0, [0.25, 1.4, 2.5]], [54, [0.0, 1.3, 2.0]]], look: [-0.1, 1.05, -0.8], fov: 38},
    cast: [A('woman', WOM, {rot: -Math.PI / 2, arms: 'reach', emo: ATT, emo2: 'surprised', mix: [[22, 0], [28, 1]], gaze: [[0, [-0.5, 0.5]], [22, [-0.5, 0.5]], [30, [0, 0]]], headPitch: [[0, 0.12], [22, 0.12], [30, 0]], dim: [[6, 0.78], [20, 0.6], [34, 0.6], [46, 0.78]]} as any)], focus: null},
  {id: 's09c_stand', frames: 46, light: 'RCIN', set: 'house', gal: {lv: [[16, 0.5], [32, 1]], lit: 1, lamp: [[0, [0.55, 0.84, -0.9]], [18, STAND]], basket: FLOORB}, desc: 'She sets the lamp on the lampstand by the window instead, and the room fills with light',
    cam: {pos: [[0, [0.9, 1.45, 1.6]], [46, [0.7, 1.55, 2.4]]], look: [0.5, 1.12, -0.9], fov: 42},
    cast: [A('woman', WOM, {rot: Math.PI / 2, arms: 'hold', armTo: 'reach', armT: [[0, 0], [16, 1]], emo: ATT, emo2: 'joy', mix: [[20, 0], [28, 1]], gaze: [0.5, 0.1], dim: [[16, 0.78], [32, 1]]} as any)], focus: null},
  {id: 's09d_room', frames: 44, light: 'RCIN', set: 'house', gal: {lv: 1, lit: 1, lamp: STAND, basket: FLOORB}, desc: 'Pull back: the whole room in warm light: plaster walls, the door, the window, the table with bread, the water jar; her husband and her boy look up',
    cam: {pos: [[0, [0.3, 1.5, 1.4]], [44, [0.0, 1.75, 3.25]]], look: [[0, [0.3, 1.15, -1.4]], [44, [0.05, 1.1, -1.4]]], fov: 60},
    cast: [A('woman', WOM, {emo: 'joy', gaze: [0.3, 0]}), A('crowd12', [1.5, 0, -0.45], {emo: 'joy', gaze: [-0.5, -0.4]}), A('crowd1', [-0.95, 0, -1.45], {emo: 'compassion', gaze: [0.6, -0.1]})], focus: null},
  {id: 's09e_all', frames: 44, light: 'RCIN', set: 'house', gal: {lv: 1, lit: 1, lamp: STAND, basket: FLOORB}, desc: 'All who are in the house: the boy, his mother, his father, faces lit by the one small lamp',
    cam: {pos: [[0, [0.9, 1.75, 2.6]], [44, [0.6, 1.65, 2.2]]], look: [0.25, 0.8, -0.8], fov: 40},
    cast: [A('crowd12', [0.55, 0, -0.45], {emo: 'joy', gaze: [0.5, -0.5]}), A('woman', [0.1, 0, -1.0], {emo: 'compassion', gaze: [0.5, 0]}), A('crowd1', [-0.5, 0, -1.35], {emo: 'compassion', gaze: [0.6, 0]})], focus: null},
  // 10 "Nobody lights a lamp to brighten a basket." the joke, drawn: the basket over the lamp, the family standing in the dark
  {id: 's10a_dark', frames: 36, light: 'RCIN', set: 'house', gal: {lv: 0.13, lit: 1, lamp: STAND, basket: [0.85, 1.15, -0.9], cover: 1}, desc: 'The joke: the basket sits over the lamp, light leaking through the weave; the family stand in a nearly dark room, deadpan',
    cam: {pos: [[0, [0.1, 1.6, 2.9]], [36, [0.3, 1.55, 2.5]]], look: [0.35, 0.85, -0.9], fov: 46}, arrive: 8,
    cast: [A('woman', [0.05, 0, -0.95], {emo: 'neutral', dim: 0.42} as any), A('crowd12', [0.5, 0, -0.3], {emo: 'neutral', gaze: [0.3, -0.3], dim: 0.42} as any), A('crowd1', [-0.6, 0, -1.35], {emo: 'neutral', gaze: [0.6, 0], dim: 0.4} as any)], focus: null},
  {id: 's10b_off', frames: 30, light: 'RCIN', set: 'house', gal: {lv: [[4, 0.13], [16, 1]], lit: 1, lamp: STAND, basket: [[3, [0.85, 1.15, -0.9]], [14, [0.5, 1.56, -0.88]], [30, [0.44, 1.6, -0.88]]], cover: [[3, 1], [10, 0]]}, desc: 'She lifts the basket off and the room is bright again; they grin',
    cam: {pos: [[0, [0.3, 1.55, 2.5]], [30, [0.45, 1.5, 2.15]]], look: [0.35, 0.88, -0.9], fov: 46}, arrive: false,
    cast: [A('woman', [0.05, 0, -0.95], {rot: Math.PI / 2, arms: 'reach', armTo: 'bless', armT: [[3, 0], [14, 1]], emo: 'neutral', emo2: 'joy', mix: [[10, 0], [16, 1]], dim: [[4, 0.42], [16, 1]]} as any),
      A('crowd12', [0.5, 0, -0.3], {emo: 'neutral', emo2: 'joy', mix: [[12, 0], [18, 1]], gaze: [0.3, -0.3], dim: [[4, 0.42], [16, 1]]} as any), A('crowd1', [-0.6, 0, -1.35], {emo: 'neutral', emo2: 'compassion', mix: [[14, 0], [20, 1]], gaze: [0.6, 0], dim: [[4, 0.4], [16, 1]]} as any)], focus: null},
  // 11 "Later, in John's Gospel, He says He is the light of the world." (John 8:12, said in the temple: no hillside, no crowd, no halo; a portrait in plain warm light)
  {id: 's11a_john', frames: 56, light: 'RCGOLD', set: 'warm', desc: 'A portrait of Jesus against plain warm light, calm, not speaking; a stone label: JOHN\'S GOSPEL',
    cam: {pos: [[0, [0.6, 1.5, 2.7]], [56, [0.35, 1.5, 2.25]]], look: [0, 1.31, 0], fov: 34},
    signs: [{p: [0, 1.9, -0.25], w: 0.66, h: 0.2, text: 'JOHN\'S GOSPEL', kind: 'stone'}],
    cast: [A('jesus', [0, 0, 0], {emo: 'compassion', arms: 'down', gaze: [[0, [0.2, 0]], [56, [0, 0]]]})], focus: null},
  {id: 's11b_john', frames: 54, light: 'RCGOLD', set: 'warm', desc: 'Closer from the other side: His face in the warm light; the label stays above',
    cam: {pos: [[0, [-0.5, 1.46, 2.3]], [54, [-0.28, 1.47, 2.05]]], look: [0, 1.29, 0], fov: 32},
    signs: [{p: [0, 1.83, -0.25], w: 0.6, h: 0.18, text: 'JOHN\'S GOSPEL', kind: 'stone'}],
    cast: [A('jesus', [0, 0, 0], {emo: 'compassion', arms: 'down', gaze: [[0, [-0.2, 0]], [54, [0, 0.05]]]})], focus: null},
  // 12 Jesus (Matthew 5:16) "Let your light so shine before men, that they may see your good works and glorify your Father in heaven."
  {id: 's12a_shine', frames: 72, light: 'RCGOLD', set: 'hill', gal: DRESS, desc: 'Evening light on the hillside: Jesus on the rock, speaking, His hand opening',
    cam: {pos: [[0, [-1.5, JH - 1.05, -10.2]], [72, [-0.85, JH - 0.8, -10.9]]], look: [0, JH - 0.22, -13.2], fov: 36},
    cast: [JS({talk: true, arms: 'down', armTo: 'open', armT: [[8, 0], [36, 1]], gaze: [[0, [0.3, 0.3]], [72, [-0.3, 0.3]]]})], focus: null},
  {id: 's12b_bread', frames: 66, light: 'RCDUSK', set: 'house', gal: {lv: 1, lit: 1, lamp: STAND, basket: FLOORB, bread: [[0, [-1.05, 0.86, -2.56]], [8, [-1.05, 0.86, -2.56]], [26, [-0.77, 1.08, -2.66]], [36, [-0.71, 1.08, -3.03]]]}, desc: 'A picture (labelled): at the door of the lamp-lit house the woman hands bread to an old neighbour',
    cam: {pos: [[0, [-0.6, 1.6, -8.4]], [66, [-0.85, 1.5, -7.3]]], look: [-0.75, 1.3, -2.7], fov: 46},
    signs: [{p: [-0.75, 2.33, -2.45], w: 0.84, h: 0.24, text: 'A PICTURE', kind: 'paper'}],
    cast: [A('woman', [-1.4, 0, -2.5], {rot: Math.PI / 2, arms: 'hold', armTo: 'reach', armT: [[8, 0], [26, 1]], emo: 'compassion', gaze: [0.5, 0]}),
      A('crowd5', [-0.08, 0, -2.98], {rot: -Math.PI / 2, arms: 'down', armTo: 'reach', armT: [[16, 0], [32, 1]], emo: 'sad', emo2: 'joy', mix: [[28, 0], [38, 1]], lean: 1.5, gaze: [-0.5, 0.1]})], focus: null},
  {id: 's12c_sky', frames: 68, light: 'RCDUSK', set: 'house', gal: {lv: 1, lit: 1, lamp: STAND, basket: FLOORB, bread: [-0.4, 0.86, -3.03], sky: [[8, 0], [50, 1]]}, desc: 'They both look up; the camera rises over the flat roof to the open evening sky: only light, no figure',
    cam: {pos: [[0, [-0.8, 1.6, -7.4]], [68, [-0.2, 3.3, -9.4]]], look: [[0, [-0.75, 1.4, -2.7]], [26, [-0.5, 2.4, -2.2]], [68, [0.2, 10.5, 8]]], fov: 44},
    signs: [{p: [-0.75, 2.33, -2.45], w: 0.84, h: 0.24, text: 'A PICTURE', kind: 'paper'}],
    cast: [A('woman', [-1.4, 0, -2.5], {rot: Math.PI / 2, emo: 'compassion', gaze: [[0, [0.5, 0]], [14, [0.1, -0.9]]], headPitch: [[0, 0], [14, -0.25]]}),
      A('crowd5', [-0.08, 0, -2.98], {rot: -Math.PI / 2, arms: 'hold', emo: 'joy', lean: 1, gaze: [[0, [-0.5, 0.1]], [18, [-0.1, -0.9]]], headPitch: [[0, 0], [18, -0.25]]})], focus: null},
  // 13 "The works get seen, but the Father gets the glory." (restates 5:16; the scene is staging, labelled)
  {id: 's13a_seen', frames: 38, light: 'RCDUSK', set: 'house', gal: {lv: 1, lit: 1, lamp: STAND, basket: FLOORB, bread: [-0.4, 0.86, -3.03], sky: 0.4}, desc: 'The old man holds the bread and looks past her, up; she steps back into her doorway',
    cam: {pos: [[0, [-1.0, 1.5, -7.4]], [38, [-0.7, 1.5, -6.9]]], look: [-0.7, 1.3, -2.9], fov: 42},
    signs: [{p: [-0.75, 2.33, -2.45], w: 0.84, h: 0.24, text: 'A PICTURE', kind: 'paper'}],
    cast: [A('woman', [[4, [-1.4, 0, -2.5]], [30, [-1.34, 0, -1.55]]], {pose: 'walk', lin: true, rot: Math.PI, emo: 'compassion', gaze: [0.3, 0]}),
      A('crowd5', [-0.08, 0, -2.98], {rot: -Math.PI / 2, arms: 'hold', emo: 'joy', lean: 1, gaze: [-0.1, -0.9], headPitch: -0.25})], focus: null},
  {id: 's13b_glory', frames: 42, light: 'RCDUSK', set: 'house', gal: {lv: 1, lit: 1, lamp: STAND, basket: FLOORB, bread: [-0.4, 0.86, -3.03], sky: [[0, 0.5], [30, 1]], skyP: [0.5, 41, 46]}, desc: 'From low down: he looks up over the roof, where the evening sky fills with light (light only)',
    cam: {pos: [[0, [-0.75, 0.9, -6.6]], [42, [-0.45, 0.8, -6.1]]], look: [[0, [-0.1, 1.38, -2.98]], [42, [-0.05, 1.5, -2.98]]], fov: 60},
    cast: [A('crowd5', [-0.08, 0, -2.98], {rot: -Math.PI / 2, arms: 'hold', emo: 'joy', lean: 1, gaze: [-0.1, -0.9], headPitch: -0.28})], focus: null},
  // 14 "You see, a good lamp shows the room, not itself." the one analogy, labelled as a picture
  {id: 's14a_lamp', frames: 36, light: 'RCIN', set: 'house', gal: {lv: 1, lit: 1, lamp: STAND, basket: FLOORB, lampB: true}, desc: 'Close on the small clay lamp on its stand by the window, flame steady',
    cam: {pos: [[0, [1.75, 1.5, 1.0]], [36, [1.45, 1.42, 0.6]]], look: [0.88, 1.3, -0.9], fov: 32},
    cast: [], focus: null},
  {id: 's14b_room', frames: 41, light: 'RCIN', set: 'house', gal: {lv: 1, lit: 1, lamp: STAND, basket: FLOORB}, desc: 'Swing past the lamp to what it shows: the bread on the table, the faces of the family; a paper label: A PICTURE',
    cam: {pos: [[0, [1.25, 1.45, 0.5]], [41, [1.2, 1.7, 2.6]]], look: [[0, [0.7, 1.2, -0.9]], [41, [-0.3, 0.95, -1.0]]], fov: 48},
    signs: [{p: [-0.5, 2.05, -1.78], w: 0.84, h: 0.24, text: 'A PICTURE', kind: 'paper'}],
    cast: [A('woman', [-0.8, 0, -1.25], {emo: 'compassion', gaze: [0.5, 0]}), A('crowd12', [-0.25, 0, -0.8], {emo: 'joy', gaze: [0.4, -0.3]}), A('crowd1', [-1.35, 0, -1.6], {emo: 'compassion', gaze: [0.6, 0]})], focus: null},
  // 15 "And the fishermen on that hill? A city nobody can hide." our application of 5:14, labelled A PICTURE; the faces dissolve to the lit town
  {id: 's15a_four', frames: 45, light: 'RCGOLD', set: 'hill', gal: {...DRESS, jar: {p: JAR, lie: Math.PI / 2, pour: false, s: 1.25}}, desc: 'Evening on the hill: the four fishermen below Him, faces warm in the last light, the salt jar beside them',
    cam: {pos: [[0, [-0.4, 4.95, -6.9]], [45, [0.1, 4.8, -7.3]]], look: [0, 3.66, -12.0], fov: 46},
    cast: [JS({arms: 'down', gaze: [0, 0.5]}), ...FISH({peter: {emo: 'confident', fo: 126}, john: {emo: 'compassion', fo: 44}, andrew: {emo: 'compassion', fo: 468}, james: {emo: 'compassion', fo: 684}})], focus: null},
  {id: 's15b_town', frames: 129, xin: 20, light: 'RCSTAR', set: 'hilltown', gal: {town: 1, nearLamp: true, boat: false}, desc: 'Their faces dissolve into the town on its hill at night, every window lit over the dark lake; pull back to a near window where a lamp burns on its stand; paper label: A PICTURE',
    cam: {pos: [[0, [-1.2, 3.0, 1.5]], [44, [0.3, 2.0, 14.6]], [129, [0.5, 1.85, 16.0]]], look: [[0, [0, 8, -27]], [44, [0.5, 5.7, -20]], [129, [0.6, 5.6, -20]]], fov: 48}, arrive: false,
    signs: [{p: [1.95, 2.97, 5.4], w: 0.84, h: 0.24, text: 'A PICTURE', kind: 'paper'}],
    cast: [], focus: null},
];
const shots: Shot[] = raw.map((s) => ({xin: 6, ...s, rig: 'card' as const}));

export const Q102: Episode = {id: 'q102', shots, mouth: mouth as any, shapes: shapes as any};

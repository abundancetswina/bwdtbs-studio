import {Episode, Shot, Act, V3} from '../Engine';
import {M_BASKET, M_POLE, M_STONE} from '../../rc/Mamre';
import mouth0 from './q105_mouth.json';
import shapes0 from './q105_shapes.json';

// q105 She Laughed Inside. Someone Heard. (Genesis 18:1-15), 31 Dec 2026. RC card look, Old Testament lane, biblical world only.
// Script work/q105/script.md (story writer agent) with the Bible checker's fixes: the 21 voiced lines of q105_lines.json. (Executive round 1 rework applied: see scripts/q105/DIRECTOR_NOTES.md.) Free Kokoro
// voices (narr_rc, abram, sarah, god). Timings fit episodes/q105_segs.json (30 fps, 1611 frames = 53.7 s; the voice ends at 52.59 s).
// Set `mamre` (rc/Mamre.tsx): the goat-hair tent by the terebinths of Mamre in the heat of the day, filmed from INSIDE its dark doorway
// looking out into the glare (Sarah's point of view) and from outside under the tree.
// PICTURE RULES FROM THE BIBLE CHECK: (1) Sarah stands IN the tent door (18:10), hiding behind nothing; the curtain is gathered to the
// door post. (2) The three visitors are three men drawn ALIKE (cards visitor1-3), none singled out, no theory. The LORD's lines
// (12, 13, 16) are VOICE + LIGHT ONLY: the light fills the doorway (`din`) or hangs in the air (`glow`), never on a visitor; the
// visitors are out of frame on those lines and no visitor ever has `talk`. Line 7 is read by the narrator over Abraham's face.
// (3) Badges live in q105_finish.json. The 99 tag carries GENESIS 17:1. (4) Luke 1:37 is on a scroll labelled LUKE · THE NEW
// TESTAMENT · LATER under a night sky; no figure of Jesus, Mary or the angel. (5) Last shots: Sarah caught, eyes lowered, sober; the
// empty cradle is a plain woven basket. Staging, never badged: the run, the kneading, the calf, the jar and basin, the stone
// MAMRE · CANAAN (Canaan from Genesis 13:12, 18), the name tags, the question mark.
const A = (who: string, p: any, o: any = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
const mouth = {...(mouth0 as any), sarai: (mouth0 as any).sarah}, shapes = {...(shapes0 as any), sarai: (shapes0 as any).sarah}; // the card `sarai` speaks with the voice key `sarah`
const OUT = 0, IN = Math.PI;                          // facing out of the door (+z) / into the tent
const SD: V3 = [-0.42, 0, -0.3];                      // Sarah's place in the tent door
const AS: V3 = [-0.45, 0, 1.0];                       // Abraham sitting in the tent door, in the awning's shade (18:1)
const AM: V3 = [1.25, 0, 6.3];                        // Abraham standing by them under the tree (18:8)
const VS: V3[] = [[-0.5, 0, 8.2], [0.2, 0, 8.2], [0.9, 0, 8.2]];      // the three men standing (18:2)
const VM: V3[] = [[-0.6, 0, 7.65], [0.2, 0, 7.8], [1.0, 0, 7.65]];   // the three seated behind the mat (18:8)
const tag = (p: any, text: any, kind: 'clay' | 'gold' | 'stone' | 'paper' = 'clay', w = 0.56, h = 0.22, o: any = {}) => ({p, w, h, text, kind, ...o});
// where a card's near hand is in the world (the card turns to the camera, so the hand's side depends on where the camera stands)
const side = (p: V3, rot: number, cam: V3): [number, number, number] => { const tx = cam[0] - p[0], tz = cam[2] - p[2], n = Math.hypot(tx, tz), rx = tz / n, rz = -tx / n; return [rx, rz, Math.sin(rot) * rx + Math.cos(rot) * rz >= 0 ? 1 : -1]; };
const MAM = (o: any = {}) => ({flap: 1, ...o});
// a camera INSIDE the tent: the look point is kept 2.2 m ahead of the lens along the same line of sight, so the engine's fast arrival
// (which backs the camera off in proportion to that distance) can never push the lens through the tent wall
const near = (p: V3, t: V3, d = 2.2): V3 => { const v = [t[0] - p[0], t[1] - p[1], t[2] - p[2]], n = Math.hypot(v[0], v[1], v[2]) || 1; return [p[0] + v[0] / n * d, p[1] + v[1] / n * d, p[2] + v[2] / n * d]; };
const inCam = (pos: [number, V3][], look: [number, V3][] | V3, fov: any) => ({pos, look: pos.map(([f, p], i) => [f, near(p, Array.isArray((look as any)[0]) ? ((look as any)[Math.min(i, (look as any).length - 1)][1]) : look as V3)] as [number, V3]), fov});
// the three at the meal: seated alike, still, mouths closed; `eat` lets them lift bread to the mouth in turn
const three = (eat = false, o: any = {}) => VM.map((p, i) => A('visitor' + (i + 1), p, {rot: IN, pose: 'sitg', emo: 'attentive', fo: i * 23, gaze: [0, 0.1], ...(eat ? {arms: 'down', armTo: 'taste', armT: [[0 + i * 9, 0], [7 + i * 9, 1], [13 + i * 9, 1], [20 + i * 9, 0]]} : {}), ...o}));
// Sarah in the tent door, laughing into her hand without a sound (lips hidden, eyes creased, shoulders going)
const LAUGH = {rot: IN, emo: 'love', arms: 'taste', holds: 'hush', shake: 1, headPitch: 0.04, gaze: [0, 0.2]};
const C8: V3 = [2.9, 1.5, 9.3], C5: V3 = [-0.9, 1.3, 6.2];
const s5 = side([M_POLE[0] + 0.56, 0, M_POLE[2] - 0.18], -Math.PI / 2, C5), P5: V3 = [-1.58, 0, 2.27]; void s5;

const raw: Shot[] = [
  // 1 "In a tent doorway, an old woman laughs to herself. Outside, a voice answers." HOOK: frame 0 = she is already laughing
  {id: 's01a_laugh', frames: 44, light: 'RCHEAT', set: 'mamre', desc: 'Hook, from INSIDE the dark goat-hair tent, the camera rushing toward the blazing doorway: an old woman stands in the tent door with her back to the glare, ALREADY laughing without a sound, one hand clapped over her mouth, eyes creased, shoulders shaking. Far outside in the white noon, small: an old man standing by three seated guests under a great tree',
    cam: inCam([[0, [0.6, 1.54, -4.3]], [44, [0.3, 1.4, -2.3]]], [[0, [-0.1, 1.3, 0]], [44, [-0.2, 1.22, 0]]], 46),
    mam: MAM({flap: 0.8, meal: true}),
    cast: [A('sarai', SD, {...LAUGH, shake: 1.7, lean: [[0, 0.4], [6, -0.3], [12, 0.45], [18, -0.25], [24, 0.4], [30, -0.3], [36, 0.4], [44, 0]]}), A('abram', AM, {rot: IN, emo: 'attentive', arms: 'hold'}), ...three(true)], focus: null},
  {id: 's01b_light', frames: 32, light: 'RCHEAT', set: 'mamre', desc: 'Second beat, low from beside an empty woven basket: a warm gold light swells through the whole doorway behind her, the door curtain billows in toward her, shafts fall across the floor. She FREEZES mid-laugh: eyes snap wide, shoulders stop',
    cam: inCam([[0, [1.05, 0.75, -2.35]], [32, [0.8, 0.85, -1.95]]], [[0, [-0.3, 1.25, -0.15]], [32, [-0.34, 1.3, -0.15]]], 52),
    mam: MAM({flap: 0.8, din: [[8, 0], [20, 1.3]], ripple: [[8, 0], [15, 1], [32, 0.55]], cradle: [[12, 0], [28, 0.5]]}),
    cast: [A('sarai', SD, {...LAUGH, emo2: 'wide', mix: [[21, 0], [23, 1]], shake: [[0, 1], [20, 1], [23, 0]], gaze: [[0, [0, 0.2]], [20, [0, 0.2]], [24, [-0.7, 0]]], headPitch: [[20, 0.04], [24, -0.03]]})], focus: null},
  {id: 's01c_eyes', frames: 34, light: 'RCHEAT', set: 'mamre', desc: 'Snap push-in on her frozen face: wide eyes sliding toward the light at her back, the hand still flat over her mouth; the doorway behind her glows and pulses',
    cam: {pos: [[0, [0.3, 1.45, -3.0]], [8, [-0.05, 1.42, -2.1]], [34, [-0.1, 1.42, -1.95]]], look: [-0.42, 1.3, -0.3], fov: 40}, arrive: false, xin: 3,
    mam: MAM({flap: 0.8, din: [[0, 1.3], [34, 1.45]], ripple: 0.5}),
    cast: [A('sarai', SD, {...LAUGH, emo: 'wide', shake: 0, gaze: [[0, [-0.7, 0]], [14, [-0.9, -0.1]], [26, [0.9, -0.1]]], headPitch: -0.03})], focus: null},
  {id: 's01d_voice', frames: 31, light: 'RCHEAT', set: 'mamre', desc: 'Wider, from the side of the tent: she stands stock-still against the glowing doorway, gold dust drifting in past her; her hand comes slowly down from her mouth',
    cam: inCam([[0, [2.2, 1.3, -3.7]], [31, [1.8, 1.35, -3.2]]], [[0, [-0.1, 1.2, -0.2]], [31, [-0.15, 1.22, -0.2]]], 46),
    mam: MAM({flap: 0.8, din: 1.4, ripple: [[0, 0.5], [31, 0.25]], cradle: 0.5}),
    cast: [A('sarai', SD, {...LAUGH, emo: 'wide', shake: 0, armTo: 'heart', armT: [[6, 0], [24, 1]], gaze: [0.9, -0.1], headPitch: -0.03})], focus: null},
  // 2 "This is Genesis, the Bible's first book."
  {id: 's02a_genesis', frames: 35, light: 'RCHEAT', set: 'mamre', desc: 'Whip-pull out through the tent door and up into the white heat: the low black tent and its awning, an old man sitting in the door\'s shade, the terebinths; a stone plaque in the air: GENESIS, THE BIBLE\'S FIRST BOOK',
    cam: {pos: [[0, [-0.7, 1.4, 3.2]], [35, [-5.6, 4.3, 6.6]]], look: [[0, [-0.2, 0.35, 0.6]], [35, [-0.3, 0.75, 0.6]]], fov: 50},
    mam: MAM({}), signs: [{p: [[0, [0.2, 2.5, 0.3]], [35, [0.5, 3.7, -0.6]]] as any, w: 3.0, h: 1.3, text: "GENESIS\nTHE BIBLE'S\nFIRST BOOK", kind: 'stone'}],
    cast: [A('abram', AS, {rot: OUT, pose: 'sitg', emo: 'reverent', shut: true})], focus: null},
  {id: 's02b_camp', frames: 35, light: 'RCHEAT', set: 'mamre', desc: 'From the other side, still rising: the camp under the great trees, short hard noon shadows, the air wavering over the dry grass, the herd far off',
    cam: {pos: [[0, [4.6, 1.8, 15.6]], [35, [5.4, 2.6, 17.2]]], look: [[0, [2.6, 2.5, 5]], [35, [2.6, 2.7, 5]]], fov: 50},
    mam: MAM({}), signs: [{p: [[0, [4.3, 2.9, 8]], [35, [4.5, 3.25, 8]]] as any, w: 2.8, h: 1.2, text: "GENESIS\nTHE BIBLE'S\nFIRST BOOK", kind: 'stone'}],
    cast: [A('abram', AS, {rot: OUT, pose: 'sitg', emo: 'reverent'})], focus: null},
  // 3 "She's Sarah, Abraham's wife, camped at Mamre in Canaan." (Genesis 18:1; Canaan from 13:12, 18)
  {id: 's03a_sarah', frames: 22, light: 'RCHEAT', set: 'mamre', desc: 'The old woman in the tent door, looking out; a clay name tag pops over her: SARAH',
    cam: {pos: [[0, [1.0, 1.5, 2.3]], [22, [0.9, 1.5, 2.0]]], look: [0.2, 1.46, -0.15], fov: 42},
    mam: MAM({}), signs: [tag([[2, [0.3, 1.76, 0.16]], [8, [0.3, 1.9, 0.16]]], [[0, ''], [2, 'SARAH']], 'clay', 0.66, 0.24)],
    cast: [A('sarai', [0.2, 0, -0.15], {rot: OUT, emo: 'attentive', fo: 9, gaze: [[0, [0.3, 0]], [22, [0, 0]]]})], focus: null},
  {id: 's03b_abraham', frames: 25, light: 'RCHEAT', set: 'mamre', desc: 'The white-bearded old man sitting cross-legged in the shade of the door; a clay tag over him: ABRAHAM',
    cam: {pos: [[0, [-1.75, 0.95, 3.5]], [25, [-1.5, 0.95, 3.1]]], look: [-0.45, 0.78, 1.0], fov: 40},
    mam: MAM({}), signs: [tag([[2, [-0.45, 1.22, 1.0]], [8, [-0.45, 1.36, 1.0]]], [[0, ''], [2, 'ABRAHAM']], 'clay', 0.9, 0.24)],
    cast: [A('abram', AS, {rot: OUT, pose: 'sitg', emo: 'reverent', emo2: 'attentive', mix: [[12, 0], [16, 1]]})], focus: null},
  {id: 's03c_mamre', frames: 42, light: 'RCHEAT', set: 'mamre', desc: 'A standing stone in the dry grass, painted MAMRE · CANAAN; beyond it the great terebinth and the black tent in the glare',
    cam: {pos: [[0, [-2.2, 0.8, 16.2]], [42, [-2.5, 0.9, 15.4]]], look: [[0, [-2.5, 1.25, 8]], [42, [-2.45, 1.27, 8]]], fov: 46},
    mam: MAM({stone: true}), cast: [A('abram', AS, {rot: OUT, pose: 'sitg', emo: 'reverent'})], focus: null},
  // 4 "Heat of the day. Three men stand there. Abraham runs and bows." (Genesis 18:1-2)
  {id: 's04a_heat', frames: 28, light: 'RCHEAT', set: 'mamre', desc: 'Low over the shimmering ground: hard white sun, short shadows; the old man in the tent door shades his eyes, then his eyes go wide',
    cam: {pos: [[0, [2.6, 0.7, 5.6]], [28, [2.2, 0.8, 4.8]]], look: [-0.2, 0.95, 1.0], fov: 46},
    mam: MAM({}), cast: [A('abram', AS, {rot: OUT, pose: 'sitg', emo: 'attentive', emo2: 'wide', mix: [[15, 0], [18, 1]], arms: 'shade', headPitch: [[10, 0.03], [18, -0.05]], gaze: [[0, [0.2, 0.2]], [16, [0, -0.3]]]})], focus: null},
  {id: 's04b_three', frames: 30, light: 'RCHEAT', set: 'mamre', desc: 'Three travellers in plain cloaks stand a few steps off at the edge of the tree\'s shade: the same size, the same dress, side by side, none marked out',
    cam: {pos: [[0, [-0.1, 1.3, 2.4]], [30, [0.1, 1.35, 3.0]]], look: [0.2, 1.3, 8.2], fov: 44},
    mam: MAM({}), cast: VS.map((p, i) => A('visitor' + (i + 1), p, {rot: IN, emo: 'attentive', fo: i * 23, gaze: [0, 0]})), focus: null},
  {id: 's04c_runs', frames: 24, light: 'RCHEAT', set: 'mamre', desc: 'Low to the ground by the guests\' feet, looking back at the tent: the old man sprints straight at the lens out of the door\'s shade, sandals kicking up dust, growing from small to half the frame',
    cam: {pos: [[0, [0.55, 0.62, 7.6]], [24, [0.5, 0.64, 7.4]]], look: [[0, [0.05, 1.0, 2.0]], [24, [0.1, 1.0, 2.0]]], fov: 58}, arrive: false,
    mam: MAM({}), dust: {who: 0, until: 24},
    cast: [A('abram', [[0, [-0.2, 0, 0.7]], [24, [0.15, 0, 5.0]]], {lin: true, rot: OUT, pose: 'run', emo: 'wide', arms: 'reach', shut: true, gaze: [0, -0.2]})], focus: null},
  {id: 's04c_bows', frames: 25, light: 'RCHEAT', set: 'mamre', desc: 'Low from the side: he skids in, drops to his knees over eleven frames and bows with his face to the ground; beyond him the three men stand one behind the other in depth, alike, looking down at him',
    cam: {pos: [[0, [4.3, 0.5, 3.3]], [25, [4.1, 0.55, 3.5]]], look: [[0, [0.3, 0.95, 6.55]], [25, [0.3, 0.85, 6.55]]], fov: 60},
    mam: MAM({}), dust: {who: 0, until: 5},
    cast: [A('abram', [[0, [0.1, 0, 4.75]], [4, [0.15, 0, 5.6]], [25, [0.15, 0, 5.6]]], {lin: true, rot: OUT, pose: 'run', pose2: 'prone', poseT: [[0, 0], [15, 0], [16, 1]], down: [[4, 0], [15, 1]], up: [[16, 0.75], [23, 0]], emo: 'wide', emo2: 'reverent', mix: [[10, 0], [12, 1]], arms: 'reach', armTo: 'heart', armT: [[4, 0], [12, 1]], shut: true}),
      ...VS.map((p, i) => A('visitor' + (i + 1), p, {rot: IN, emo: 'attentive', fo: i * 23, gaze: [[0, [0.3, 0]], [14, [0.5, 0.7]]]}))], focus: null},
  // 5 "He hurries for bread and runs for a calf. Not bad at ninety-nine." (Genesis 18:6-7; 99 from 17:1)
  {id: 's05a_bread', frames: 31, light: 'RCHEAT', set: 'mamre', arrive: false, desc: 'Inside the tent: he bursts in through the bright door flapping both hands up and down, quick, quick, quick; Sarah starts, then bends over the kneading trough and its three measures of meal and kneads hard',
    cam: inCam([[0, [1.5, 1.6, -4.1]], [31, [1.2, 1.55, -3.7]]], [-0.98, 0.6, -1.3], 60),
    mam: MAM({}),
    cast: [A('sarai', [-2.0, 0, -1.05], {rot: IN, emo: 'wide', emo2: 'attentive', mix: [[10, 0], [13, 1]], arms: 'gather', armTo: 'offer', armT: [[12, 0], [15, 1], [18, 0], [21, 1], [24, 0], [27, 1], [30, 0]], gaze: [[0, [-0.8, 0]], [12, [0, 0.9]]], headPitch: [[8, 0], [15, 0.14]], tip: [[8, 0], [15, 0.34], [18, 0.26], [21, 0.36], [24, 0.26], [27, 0.36], [30, 0.28]]}),
      A('abram', [[0, [0.1, 0, 0.2]], [8, [-0.45, 0, -0.95]], [31, [-0.45, 0, -0.95]]], {lin: true, rot: IN, pose: 'run', pose2: 'stand', poseT: [[0, 0], [8, 0], [9, 1]], emo: 'anxious', shut: true, arms: 'flail', armTo: 'toward', armT: [[6, 0], [9, 1], [12, 0], [15, 1], [18, 0], [21, 1], [24, 0], [27, 1], [30, 0]], lean: [[9, 0.5], [12, -0.2], [15, 0.5], [18, -0.2], [21, 0.5], [24, -0.2], [27, 0.5], [30, 0]], gaze: [0.8, 0.2]})], focus: null},
  {id: 's05b_calf', frames: 32, light: 'RCHEAT', set: 'mamre', desc: 'Out by the herd: he runs up puffing and jabs a finger; in the foreground a young servant is already leading one small cream calf across the frame at a trot',
    cam: {pos: [[0, [-10.2, 1.25, 7.0]], [32, [-10.6, 1.25, 7.2]]], look: [[0, [-11.9, 0.75, 12.2]], [32, [-11.7, 0.75, 12.2]]], fov: 50}, arrive: false,
    mam: MAM({calfLight: true, calf: [[0, [-13.6, 11.95, 0.336]], [32, [-10.85, 11.0, 0.336]]]}), dust: {who: 0, until: 12},
    cast: [A('abram', [[0, [-10.4, 0, 12.8]], [11, [-12.2, 0, 13.4]], [32, [-12.2, 0, 13.4]]], {lin: true, rot: -1.25, pose: 'run', pose2: 'stand', poseT: [[0, 0], [11, 0], [12, 1]], emo: 'anxious', shut: true, arms: 'down', armTo: 'point', armT: [[10, 0], [14, 1], [19, 0.7], [23, 1]], lean: [[11, 0.6], [16, 0]], gaze: [0.6, 0.5]}),
      A('crowd7', [[0, [-12.7, 0, 11.65]], [32, [-9.95, 0, 10.7]]], {lin: true, rot: 1.9, pose: 'walk', emo: 'attentive', arms: 'reach', s: 0.95})], focus: null},
  {id: 's05c_99', frames: 44, light: 'RCHEAT', set: 'mamre', desc: 'Back at the tent the old man leans on an awning pole, puffing, a hand at his chest; a gold tag pops over him: 99, with a small note beside it: GENESIS 17:1',
    cam: {pos: [[0, C5], [44, [-1.1, 1.35, 5.6]]], look: [[0, [P5[0] - 0.15, 1.3, P5[2]]], [44, [P5[0] - 0.15, 1.34, P5[2]]]], fov: 46},
    mam: MAM({}),
    signs: [tag([[5, [P5[0] + 0.1, 1.7, P5[2]]], [9, [P5[0] + 0.1, 2.24, P5[2]]], [12, [P5[0] + 0.1, 2.08, P5[2]]], [15, [P5[0] + 0.1, 2.13, P5[2]]]], [[0, ''], [5, '99']], 'gold', 0.52, 0.34, {spin: [[5, -1.3], [10, 0.25], [13, 0]], tilt: [[5, -0.3], [11, 0]]}), tag([[12, [P5[0] + 0.15, 1.7, P5[2] + 0.02]], [18, [P5[0] + 0.15, 1.84, P5[2] + 0.02]]], [[0, ''], [12, 'GENESIS 17:1']], 'paper', 0.74, 0.17)],
    cast: [A('abram', P5, {rot: -Math.PI / 2, emo: 'anxious', shut: true, arms: 'rest', holds: 'rest', down: [[0, 0.02], [5, 0.11], [10, 0.02], [15, 0.11], [20, 0.02], [25, 0.11], [30, 0.02], [35, 0.1], [40, 0.02], [44, 0.08]], lean: [[0, -1.3], [5, -1.0], [10, -1.3], [15, -1.0], [20, -1.3], [25, -1.0], [30, -1.25], [35, -1.0], [44, -1.1]], headPitch: [[0, 0.12], [5, 0.04], [10, 0.12], [15, 0.04], [20, 0.12], [25, 0.04], [30, 0.1], [44, 0.03]], gaze: [[0, [0, 0.6]], [26, [0, 0]]]})], focus: null},
  // 6 "They eat. Then they ask:" (Genesis 18:8)
  {id: 's06_eat', frames: 38, light: 'RCHEAT', set: 'mamre', desc: 'Under the tree: a mat with bread cakes, butter, milk and the dressed calf; the three sit behind it and eat, alike; Abraham stands by them; the water jar and basin in front',
    cam: {pos: [[0, [-3.4, 2.3, 3.0]], [38, [-3.1, 2.0, 3.5]]], look: [[0, [0.6, 0.75, 6.9]], [38, [0.6, 0.8, 6.9]]], fov: 56},
    mam: MAM({meal: true}), cast: [...three(true), A('abram', AM, {rot: IN, emo: 'attentive', arms: 'hold', gaze: [-0.5, 0.3]})], focus: null},
  // 7 "Where is Sarah your wife?" (Genesis 18:9, "they said": read by the narrator; no visitor is in frame)
  {id: 's07_where', frames: 42, xin: 2, light: 'RCHEAT', set: 'mamre', desc: 'Close on Abraham standing by them: his eyebrows go up and his eyes slide toward the tent behind him. No visitor is in frame',
    cam: {pos: [[0, [2.85, 1.45, 9.5]], [42, [2.65, 1.48, 9.1]]], look: [1.2, 1.02, 6.3], fov: 36},
    mam: MAM({meal: true}), cast: [A('abram', AM, {rot: 2.2, shut: true, emo: 'attentive', emo2: 'wide', mix: [[12, 0], [15, 1]], arms: 'hold', gaze: [0.95, 0], headYaw: 0.9, lean: 0.25, headPitch: [[12, 0.02], [16, -0.04]]})], focus: null},
  // 8 Abraham (Genesis 18:9) "Here, in the tent." lips move
  {id: 's08_here', frames: 54, light: 'RCHEAT', set: 'mamre', desc: 'Abraham answers, jerking a thumb over his shoulder at the tent door behind him, where Sarah stands listening, small in the dark doorway; the door curtain twitches',
    cam: {pos: [[0, C8], [54, [2.7, 1.5, 8.8]]], look: [[0, [1.15, 1.1, 5.5]], [54, [1.1, 1.12, 5.5]]], fov: 40},
    mam: MAM({meal: true, flap: 0.9, ripple: [[26, 0], [31, 0.9], [44, 0]]}),
    cast: [A('abram', AM, {rot: 2.2, talk: true, emo: 'attentive', arms: 'hold', armTo: 'thumb', armT: [[4, 0], [12, 1], [38, 1], [50, 0.2]], gaze: [0, 0]}),
      A('sarai', [-0.25, 0, -0.2], {rot: OUT, emo: 'attentive', lean: [[24, 0], [30, 0.6]], gaze: [0.5, 0]})], focus: null},
  // 9 "Then the LORD says He'll return, and Sarah will have a son." (Genesis 18:10, narrated) light only; no visitor is marked by it
  {id: 's09a_return', frames: 42, light: 'RCHEAT', set: 'mamre', desc: 'Wide, from beside the tent: a soft gold light gathers high in the air between the tree and the tent, over the whole scene and on no one; Abraham looks up at it, the three sit small and still',
    cam: {pos: [[0, [-4.8, 2.5, 2.0]], [42, [-4.3, 2.3, 2.6]]], look: [[0, [0.3, 1.25, 6.2]], [42, [0.3, 1.35, 6.2]]], fov: 56},
    mam: MAM({meal: true, glow: [[0, 0.25], [30, 1.1]], glowP: [0.2, 3.1, 5.0], wide: [[0, 2.4], [42, 3.6]]}),
    cast: [...three(false, {gaze: [0, 0]}), A('abram', AM, {rot: IN, emo: 'attentive', emo2: 'wide', mix: [[14, 0], [18, 1]], arms: 'hold', armTo: 'heart', armT: [[12, 0], [26, 1]], gaze: [[0, [0, 0]], [20, [-0.4, -0.8]]], headPitch: [[10, 0], [22, -0.08]]})], focus: null},
  {id: 's09b_son', frames: 45, light: 'RCHEAT', set: 'mamre', desc: 'The light reaches the tent door and comes to rest on a plain woven basket just inside it: empty, a folded cloth, nobody',
    cam: {pos: [[0, [0.1, 1.5, 3.6]], [45, [0.3, 1.05, 2.1]]], look: [[0, [0.5, 0.8, -0.5]], [45, [0.66, 0.42, -0.85]]], fov: 44},
    mam: MAM({glow: [[0, 0.9], [45, 0.7]], glowP: [[0, [0.3, 2.3, 2.6]], [30, [0.2, 1.5, 0.5]]], wide: [[0, 3.0], [30, 1.6]], cradle: [[10, 0], [36, 1]]}), cast: [], focus: null},
  // 10 "Sarah listens at the tent door, long past childbearing." (Genesis 18:10-11)
  {id: 's10a_listens', frames: 45, light: 'RCHEAT', set: 'mamre', desc: 'Inside again, the hook\'s angle: Sarah in the tent door with her back to the glare, head tilted, listening; outside the gold light hangs over the men under the tree',
    cam: inCam([[0, [0.7, 1.48, -4.2]], [45, [0.45, 1.42, -3.4]]], [-0.1, 1.28, 0], 46),
    mam: MAM({flap: 0.8, meal: true, glow: 0.9, glowP: [0.4, 2.6, 5.4], wide: 3.0, cradle: 0.6}),
    cast: [A('sarai', SD, {rot: IN, emo: 'attentive', lean: [[0, 0], [16, 0.7]], headYaw: [[0, 0], [16, 0.9]], gaze: [[0, [0.8, 0]], [30, [0.9, 0.1]]], arms: 'heart'}), A('abram', AM, {rot: IN, emo: 'wide', arms: 'heart', gaze: [-0.4, -0.8]}), ...three(false, {gaze: [0, 0]})], focus: null},
  {id: 's10b_basket', frames: 46, arrive: false, light: 'RCHEAT', set: 'mamre', desc: 'From across the tent floor: the empty basket in the patch of sun, and beyond it the old woman looking down at it, her face falling',
    cam: inCam([[0, [2.7, 1.2, -3.6]], [46, [2.5, 1.15, -3.2]]], [[0, [0.1, 0.85, -0.6]], [46, [0.1, 0.88, -0.6]]], 50),
    mam: MAM({flap: 0.8, cradle: 0.6}),
    cast: [A('sarai', SD, {rot: IN, emo: 'attentive', emo2: 'sad', mix: [[14, 0], [20, 1]], arms: 'heart', gaze: [[0, [0.9, 0.1]], [14, [0.7, 0.9]]], headPitch: [[8, 0], [20, 0.12]], lean: [[0, 0.7], [16, 0]]})], focus: null},
  // 11 "So she laughs within herself." (Genesis 18:12) the hook's frame returns
  {id: 's11_laughs', frames: 52, light: 'RCHEAT', set: 'mamre', desc: 'The hook\'s exact frame: her hand comes up flat over her mouth, her eyes crease, her shoulders start to shake. Outside, nobody turns round',
    cam: inCam([[0, [0.55, 1.52, -4.3]], [52, [0.38, 1.43, -3.4]]], [[0, [-0.1, 1.3, 0]], [52, [-0.16, 1.26, 0]]], 46),
    mam: MAM({flap: 0.8, meal: true}),
    cast: [A('sarai', SD, {...LAUGH, emo: 'sad', emo2: 'love', mix: [[8, 0], [12, 1]], arms: 'heart', armTo: 'taste', armT: [[4, 0], [13, 1]], shake: [[10, 0], [18, 1]], lean: [[14, 0], [24, 0.35], [34, -0.15], [44, 0.3], [52, 0]], headPitch: [[0, 0.12], [12, 0.04]]}), A('abram', AM, {rot: IN, emo: 'attentive', arms: 'hold'}), ...three(false, {gaze: [0, 0]})], focus: null},
  // 12 God's voice (Genesis 18:13) "Why did Sarah laugh, saying, 'Shall I surely bear a child, since I am old?'" VOICE + LIGHT ONLY; no visitor in frame
  {id: 's12a_why', frames: 50, light: 'RCHEAT', set: 'mamre', desc: 'OUTSIDE. The gold light hangs in the air before the tent door and pulses with the voice; Abraham, his back to the tent, looks round at the door, baffled. Sarah small in the doorway behind him, hand over her mouth. No visitor is in frame',
    cam: {pos: [[0, [3.15, 1.6, 9.7]], [50, [2.85, 1.55, 9.1]]], look: [[0, [1.05, 1.25, 5.2]], [50, [1.0, 1.25, 5.2]]], fov: 42},
    mam: MAM({meal: true, flap: 0.9, glow: [[0, 0.95], [12, 1.15]], glowP: [0.0, 2.0, 2.4], wide: 2.9}),
    cast: [A('abram', AM, {rot: [[0, -0.9], [14, -0.9], [15, 2.2]], shut: true, emo: 'attentive', emo2: 'wide', mix: [[12, 0], [15, 1]], arms: 'hold', gaze: [[0, [0, 0]], [12, [0, 0]], [20, [0.9, -0.1]]], headPitch: [[12, 0], [20, -0.04]]}),
      A('sarai', [-0.25, 0, -0.2], {rot: OUT, emo: 'love', emo2: 'wide', mix: [[16, 0], [18, 1]], arms: 'taste', holds: 'hush', shake: [[0, 1], [14, 1], [17, 0]]})], focus: null},
  {id: 's12b_baffled', frames: 47, light: 'RCHEAT', set: 'mamre', desc: 'Wide and low: the gold light, the biggest thing in frame, hangs in the air before the tent and pulses with the voice; Abraham small in the lower corner, turned toward it, one hand shading his eyes, mouth shut. He is listening, not speaking',
    cam: {pos: [[0, [4.5, 1.6, 12.4]], [47, [4.2, 1.6, 11.8]]], look: [[0, [0.2, 1.95, 2.4]], [47, [0.2, 2.0, 2.4]]], fov: 40},
    mam: MAM({meal: true, flap: 0.9, glow: 1.3, glowP: [0.0, 2.3, 2.6], wide: 3.5}),
    cast: [A('abram', AM, {rot: 2.2, shut: true, emo: 'wide', arms: 'shade', gaze: [0.95, -0.4], headYaw: 0.9, headPitch: -0.06, lean: 0.3})], focus: null},
  {id: 's12c_old', frames: 42, light: 'RCHEAT', set: 'mamre', desc: 'INSIDE, on "since I am old": her hand drops away from her mouth, eyes wide, lips shut; the whole doorway behind her burns gold',
    cam: inCam([[0, [0.4, 1.45, -3.0]], [42, [0.2, 1.45, -2.5]]], [-0.42, 1.3, -0.3], 40),
    mam: MAM({flap: 0.8, din: 1.3, ripple: 0.3, cradle: 0.7}),
    cast: [A('sarai', SD, {...LAUGH, emo: 'wide', shake: 0, armTo: 'down', armT: [[5, 0], [18, 1]], gaze: [[0, [0.9, -0.1]], [20, [0, 0]]], headPitch: -0.03})], focus: null},
  // 13 God's voice (Genesis 18:14) "Is anything too hard for the LORD? …" the empty basket; the light is in frame from the first word
  {id: 's13a_toohard', frames: 41, light: 'RCHEAT', set: 'mamre', desc: 'Slow push-in, low across the tent floor, on the empty woven basket: the gold light from the doorway fills it',
    cam: inCam([[0, [1.15, 0.95, -3.6]], [41, [1.0, 0.85, -3.0]]], [[0, [0.62, 0.5, -0.75]], [41, [0.64, 0.45, -0.8]]], 40),
    mam: MAM({flap: 0.8, din: 1.25, cradle: [[0, 0.4], [30, 0.85]]}), cast: [], focus: null},
  {id: 's13b_hold', frames: 38, light: 'RCHEAT', set: 'mamre', desc: 'From outside the door, the light in the air beside it: the basket glowing just inside, and behind it in the dimness Sarah staring down at it, a hand at her chest',
    cam: {pos: [[0, [0.35, 1.3, 3.0]], [38, [0.3, 1.2, 2.55]]], look: [[0, [0.45, 0.8, -0.6]], [38, [0.47, 0.76, -0.6]]], fov: 44},
    mam: MAM({glow: 0.85, glowP: [-0.15, 1.5, 0.3], wide: 1.5, cradle: 0.9}),
    cast: [A('sarai', [-0.1, 0, -1.5], {rot: OUT, emo: 'wide', arms: 'heart', gaze: [0.6, 0.9], headPitch: 0.1})], focus: null},
  // 14 "Afraid, Sarah denies it." (Genesis 18:15)
  {id: 's14_afraid', frames: 42, light: 'RCHEAT', set: 'mamre', desc: 'She comes forward into the tent door, one hand out to the gathered curtain, eyes down, a bead of sweat; the light waits in the air above',
    cam: {pos: [[0, [1.0, 1.42, 4.5]], [42, [0.8, 1.42, 3.7]]], look: [0.05, 1.22, 0], fov: 40},
    mam: MAM({flap: 0.9, glow: 0.6, glowP: [-0.6, 2.3, 1.4], wide: 2.0, cradle: 0.8}),
    cast: [A('sarai', [[0, [-0.1, 0, -1.5]], [20, [0.15, 0, -0.12]], [42, [0.15, 0, -0.12]]], {lin: true, rot: OUT, pose: 'walk', pose2: 'stand', poseT: [[0, 0], [20, 0], [21, 1]], emo: 'anxious', arms: 'heart', armTo: 'rest', armT: [[18, 0], [28, 1]], gaze: [0, 0.9], headPitch: 0.08})], focus: null},
  // 15 Sarah (Genesis 18:15) "I did not laugh," lips move
  {id: 's15_deny', frames: 48, light: 'RCHEAT', set: 'mamre', desc: 'Close on Sarah in the doorway: she says it with a small shake of the head, eyes anywhere but on the light',
    cam: {pos: [[0, [0.85, 1.45, 2.45]], [48, [0.7, 1.45, 2.05]]], look: [0.15, 1.3, -0.12], fov: 36},
    mam: MAM({flap: 0.9, glow: 0.6, glowP: [-0.6, 2.3, 1.4], wide: 2.0}),
    cast: [A('sarai', [0.15, 0, -0.12], {rot: OUT, talk: true, emo: 'anxious', arms: 'rest', armTo: 'heart', armT: [[0, 0], [10, 1]], gaze: [[0, [0.6, 0.6]], [20, [-0.7, 0.5]], [40, [0.5, 0.7]]], headYaw: [[4, 0], [10, 0.9], [18, -0.9], [26, 0.8], [34, -0.6], [42, 0]], lean: [[4, 0], [10, 0.12], [18, -0.12], [26, 0.1], [34, -0.08], [42, 0]], headPitch: 0.05})], focus: null},
  // 16 God's voice (Genesis 18:15) "No, but you did laugh!" VOICE + LIGHT ONLY, steady and warm
  {id: 's16_youdid', frames: 60, light: 'RCHEAT', set: 'mamre', desc: 'At the tent door, pushing in: the gold light hangs low in the air between and in front of the two of them, warm, not harsh. Her hand falls from the curtain and it swings wide, leaving her standing in full daylight, eyes wide; then her eyes drop, caught. Abraham, by the door post, looks from the light to his wife',
    cam: {pos: [[0, [-0.3, 1.45, 4.8]], [60, [-0.35, 1.45, 4.15]]], look: [-0.45, 1.12, 0], fov: 46},
    mam: MAM({flap: [[10, 0.9], [20, 1]], ripple: [[9, 0], [15, 1], [32, 0]], glow: 1.1, glowP: [-0.42, 1.25, 1.3], wide: 1.25, cradle: 0.8}),
    cast: [A('sarai', [0.15, 0, -0.12], {rot: OUT, emo: 'wide', emo2: 'caught', mix: [[36, 0], [40, 1]], arms: 'rest', armTo: 'down', armT: [[8, 0], [18, 1]], gaze: [[0, [-0.5, 0.2]], [34, [-0.5, 0.2]], [42, [0, 0.9]]], headPitch: [[0, -0.02], [34, -0.02], [44, 0.1]]}),
      A('abram', [-0.98, 0, 0.5], {rot: 0.9, shut: true, emo: 'wide', emo2: 'attentive', mix: [[30, 0], [34, 1]], arms: 'heart', gaze: [[0, [0.6, 0.3]], [28, [0.6, 0.3]], [38, [0.95, 0]]], headPitch: [[0, 0.03], [28, 0.03], [38, 0]]})], focus: null},
  // 17 "Wait. Who hears a laugh like that?"
  {id: 's17_wait', frames: 56, xin: 3, light: 'RCHEAT', set: 'mamre', arrive: false, desc: 'Snap in and hold: Sarah caught in the open doorway, a big gold question mark over the door curtain; the light has not moved',
    cam: {pos: [[0, [1.0, 1.5, 5.2]], [7, [0.45, 1.45, 3.2]], [56, [0.4, 1.45, 2.95]]], look: [-0.22, 1.38, 0], fov: 40},
    mam: MAM({glow: 1.0, glowP: [-0.5, 2.25, 1.5], wide: 2.0, cradle: 0.8}),
    signs: [tag([[2, [-0.42, 1.3, 0.2]], [9, [-0.42, 1.6, 0.2]]], [[0, ''], [3, '?']], 'gold', 0.38, 0.48)],
    cast: [A('sarai', [0.15, 0, -0.12], {rot: OUT, emo: 'wide', gaze: [[0, [0, 0.4]], [20, [-0.6, -0.5]]], headPitch: [[0, 0.06], [20, -0.02]], fo: 2})], focus: null},
  // 18 "Later, announcing Jesus' birth, the angel Gabriel tells Mary:" (Luke 1:26-37) a labelled scroll under the stars; no figure
  {id: 's18a_later', frames: 54, light: 'RCSTAR', set: 'mamre', desc: 'Night over Mamre, the tent and the terebinths dark under the stars, a small gold light still resting in the basket in the tent door; a lamp-lit scroll unrolls across the sky: LUKE · THE NEW TESTAMENT · LATER',
    cam: {pos: [[0, [-4.4, 1.5, 7.4]], [54, [-5.0, 1.7, 8.4]]], look: [[0, [-0.5, 3.0, -1]], [54, [-0.5, 3.5, -1]]], fov: 46},
    mam: MAM({cradle: 0.9, scrollK: [[4, 0], [30, 1]], scrollP: [-0.7, 5.2, -1], scrollS: 1.04, lamp: [[4, 0], [30, 0.8]], verse: 0}), cast: [], focus: null},
  {id: 's18b_gabriel', frames: 55, light: 'RCSTAR', set: 'mamre', desc: 'Rising toward the scroll: its heading in the lamp glow against the stars, the dark tent below with its one small light',
    cam: {pos: [[0, [-5.0, 1.7, 8.4]], [55, [-4.3, 2.2, 7.6]]], look: [[0, [-0.5, 3.5, -1]], [55, [-0.7, 4.3, -1]]], fov: [[0, 46], [55, 43]]}, arrive: false,
    mam: MAM({cradle: 0.9, scrollK: 1, scrollP: [-0.7, 5.2, -1], scrollS: 1.04, lamp: 0.8, verse: 0}), cast: [], focus: null},
  // 19 "For with God nothing will be impossible." (Luke 1:37) the words come whole, one at a time, and stay
  {id: 's19a_impossible', frames: 37, light: 'RCSTAR', set: 'mamre', desc: 'Close on the scroll: under its heading the verse writes itself, word by whole word',
    cam: {pos: [[0, [-3.0, 2.6, 8.0]], [37, [-2.8, 2.8, 7.5]]], look: [[0, [-0.7, 4.6, -1]], [37, [-0.7, 4.7, -1]]], fov: 42},
    mam: MAM({cradle: 0.9, scrollK: 1, scrollP: [-0.7, 5.2, -1], scrollS: 1.04, lamp: 0.9, verse: [[0, 0], [5, 1], [13, 2], [21, 3], [29, 4]]}), cast: [], focus: null},
  {id: 's19b_basket', frames: 34, cut: true, light: 'RCSTAR', set: 'mamre', desc: 'Clean cut, pulling back and down: the last words arrive on the scroll above, and below it the dark tent door where the gold light still rests in the empty basket',
    cam: {pos: [[0, [-2.6, 1.5, 4.4]], [34, [-3.0, 1.4, 5.2]]], look: [[0, [0.3, 1.95, -0.5]], [34, [0.3, 1.9, -0.5]]], fov: 48},
    mam: MAM({cradle: 1.1, scrollK: 1, scrollP: [-0.05, 3.25, 0.3], scrollS: 0.72, lamp: 0.8, verse: [[0, 4], [2, 5], [8, 6], [13, 7]]}), cast: [], focus: null},
  // 20 "That laugh in the tent door? Heard." LAST IMAGE: the hook's place, the curtain wide open, her hand at her side
  {id: 's20_heard', frames: 56, light: 'RCHEAT', set: 'mamre', desc: 'Day again, the hook\'s camera inside the tent: the door curtain hangs wide open and daylight pours in over Sarah\'s shoulder onto the empty basket; the hand that covered her mouth is at her side',
    cam: inCam([[0, [0.55, 1.52, -4.3]], [56, [0.95, 1.4, -3.5]]], [[0, [-0.1, 1.3, 0]], [56, [0.2, 1.05, -0.3]]], 48),
    mam: MAM({meal: true, cloth2: true, cradle: 0.7, glow: 0.5, glowP: [0.4, 2.6, 5.4], wide: 3.0}),
    cast: [A('sarai', SD, {rot: IN, emo: 'wide', emo2: 'caught', mix: [[18, 0], [24, 1]], arms: 'down', gaze: [[0, [0.9, -0.1]], [18, [0.9, -0.1]], [28, [0.6, 0.9]]], headPitch: [[16, 0], [28, 0.1]]}), A('abram', AM, {rot: IN, emo: 'attentive', arms: 'hold'}), ...three(false, {gaze: [0, 0]})], focus: null},
  // 21 "Would you have denied it?" hold on her, then pull back; the comment question holds to the last frame
  {id: 's21a_question', frames: 34, light: 'RCHEAT', set: 'mamre', desc: 'Sarah in the open doorway, caught: eyes lowered, mouth a sober line, no smile. The comment question sits on the dark tent roof above her',
    cam: inCam([[0, [0.45, 1.5, -3.0]], [34, [0.35, 1.5, -2.8]]], [-0.38, 1.5, -0.3], 40),
    mam: MAM({meal: true, cloth2: true, cradle: 0.7, glow: 0.5, glowP: [0.4, 2.6, 5.4], wide: 3.0}),
    cast: [A('sarai', SD, {rot: IN, emo: 'caught', arms: 'down', gaze: [[0, [0.3, 0.9]], [7, [0.3, 0.9]], [13, [0.9, -0.5]], [21, [0.9, -0.5]], [28, [0.3, 0.9]]], headPitch: [[0, 0.1], [7, 0.1], [13, -0.02], [21, -0.02], [28, 0.1]]})], focus: null},
  {id: 's21b_pullback', frames: 39, light: 'RCHEAT', set: 'mamre', arrive: false, desc: 'Slow pull back through the dark tent: the old woman small and still in the bright open door, eyes down; the empty basket in the sun at her feet; outside, the white noon',
    cam: {pos: [[0, [0.35, 1.5, -2.8]], [39, [0.75, 1.55, -4.7]]], look: [[0, [-0.38, 1.5, -0.3]], [39, [0.1, 1.5, -0.3]]], fov: [[0, 40], [39, 46]]},
    mam: MAM({meal: true, cloth2: true, cradle: 0.8, glow: 0.5, glowP: [0.4, 2.6, 5.4], wide: 3.0}),
    cast: [A('sarai', SD, {rot: IN, emo: 'caught', arms: 'down', gaze: [0.3, 0.9], headPitch: 0.1}), A('abram', AM, {rot: IN, shut: true, emo: 'attentive', arms: 'hold'}), ...three(false, {gaze: [0, 0]})], focus: null},
];
const shots: Shot[] = raw.map((s) => ({xin: 6, ...s, cine: {hand: 0.03, ...(s.cine ?? {})}, rig: 'card' as const}));
void M_BASKET; void M_STONE;

export const Q105: Episode = {id: 'q105', shots, mouth: mouth as any, shapes: shapes as any};

import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q99_mouth.json';
import shapes from './q99_shapes.json';

// q99 Genesis: He Couldn't Count the Stars (Genesis 15:5, 15:6, 15:8, 15:17; Romans 4:24), 27 Dec 2026. First daily Short in the approved
// RC card look. Script work/q99/script.md (story writer agent) with the Bible checker's 8 fixes applied; free Kokoro voices (narr_rc, abram).
// Timings fit episodes/q99_segs.json (30 fps, 1800 frames). God the Father is never shown: starlight, a glow, and in Genesis 15:17 only the
// smoking firepot and the burning torch. The covenant pieces stay covered. Abram counting, the cradle and the signs are staging, never badged.
const A = (who: string, p: any, o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
const SPOT: V3 = [0.6, 0, 1.6];            // where Abram stands under the sky, in front of the tent
const CRADLE: V3 = [-2.37, 0.4, -2.85];    // the empty cradle just inside the tent opening
const REST: V3 = [2.1, 0, 25.9];          // Abram asleep against the rock beside the two rows
const potZ = (g: number) => 20.4 + (g - 1158) / 184 * 7.4; // the firepot's walk down the path over lines 16-17 (global frames 1158-1342)
const POT = (g0: number, n: number) => [[0, [0, 0.12, potZ(g0)]], [n, [0, 0.12, potZ(g0 + n)]]] as [number, V3][];
const TALLY = (t: any, p: V3 = [1.08, 0.98, 1.72], w = 0.5, h = 0.34) => ({p, w, h, text: t, kind: 'paper' as const});
const SLEEP = (o: Partial<Act> = {}) => A('abram', [REST[0], -0.12, REST[2]], {pose: 'sit', emo: 'reverent', headPitch: 0.22, arms: 'down', lean: 3, ...o});
const ZZ = (t0 = 0) => ({p: [[t0, [2.42, 1.3, 25.95]], [t0 + 40, [2.48, 1.6, 25.95]]] as any, w: 0.3, h: 0.17, text: [[0, ''], [t0, 'z'], [t0 + 14, 'z Z'], [t0 + 28, 'z Z z']] as any, kind: 'paper' as const});

const raw: Shot[] = [
  // 1 "Picture an old man outside his tent, counting stars." HOOK: frame 0 = Abram already jabbing a finger at a sky packed with stars
  {id: 's01a_count', frames: 48, light: 'RCSTAR', set: 'camp', camp: {starK: 2.6}, desc: 'Hook: old Abram outside his goat-hair tent, finger jabbing at a sky packed with stars, a tally board in his other hand; the campfire flickers',
    cam: {pos: [[0, [2.0, 0.55, 4.6]], [48, [1.5, 0.6, 3.8]]], look: [[0, [0.5, 1.8, 1.3]], [48, [0.55, 1.75, 1.45]]], fov: 46},
    signs: [TALLY('IIII IIII II')],
    cast: [A('abram', SPOT, {emo: 'stern', arms: 'bless', armTo: 'point', armT: [[0, 0.3], [12, 0], [24, 0.35], [36, 0], [48, 0.3]], gaze: [0.2, -0.8], headPitch: -0.12})], focus: null, bloom: 0.2},
  {id: 's01b_face', frames: 43, light: 'RCSTAR', set: 'camp', camp: {starK: 2.6}, desc: 'Fast push-in, low angle: his upturned face and white beard, lips moving as he counts, stars behind',
    cam: {pos: [[0, [1.5, 0.75, 3.5]], [43, [1.15, 0.85, 2.9]]], look: [0.62, 1.5, 1.6], fov: 40},
    signs: [TALLY('IIII IIII III')],
    cast: [A('abram', SPOT, {emo: 'stern', arms: 'bless', armTo: 'point', armT: [[0, 0], [10, 0.35], [20, 0], [30, 0.35], [43, 0]], gaze: [[0, [0.3, -0.8]], [20, [-0.3, -0.8]], [43, [0.2, -0.7]]], headPitch: -0.12})], focus: null, bloom: 0.2},
  // 2 "He keeps losing count." the tally board: he scratches a mark, squints up, the marks turn into a question mark
  {id: 's02_lost', frames: 36, light: 'RCSTAR', set: 'camp', camp: {starK: 1.2}, desc: 'Close on the tally board: one more mark, a squint at the sky, then the marks give way to a question mark',
    cam: {pos: [[0, [1.2, 1.15, 3.7]], [36, [1.1, 1.15, 3.4]]], look: [1.0, 1.05, 1.72], fov: 31},
    signs: [TALLY([[0, 'IIII IIII III'], [9, 'IIII IIII IIII'], [21, '???']], [1.08, 0.98, 1.75])],
    cast: [A('abram', SPOT, {emo: 'stern', emo2: 'anxious', mix: [[14, 0], [22, 1]], arms: 'hold', gaze: [[0, [0.5, 0.6]], [12, [0.2, -0.8]], [22, [0.5, 0.6]]], headPitch: [[0, 0.1], [12, -0.1], [22, 0.12]]})], focus: null, bloom: 0.18},
  // 3 "You see, this is Abram, in Genesis, the Bible's first book."
  {id: 's03a_abram', frames: 48, light: 'RCSTAR', set: 'camp', desc: 'Orbit round Abram by the fire; a wooden name board: ABRAM',
    cam: {pos: [[0, [-1.3, 1.3, 4.4]], [48, [-0.2, 1.25, 4.6]]], look: [0.7, 1.25, 1.6], fov: 42},
    signs: [{p: [1.25, 2.0, 1.3], w: 0.8, h: 0.28, text: 'ABRAM', kind: 'wood'}],
    cast: [A('abram', SPOT, {emo: 'neutral', arms: 'hold', gaze: [[0, [0.5, 0]], [30, [-0.3, 0]]]})], focus: null, bloom: 0.18},
  {id: 's03b_genesis', frames: 46, light: 'RCSTAR', set: 'camp', desc: 'Wider from the fire side: the tent, the fire, Abram; a stone plaque: GENESIS, the Bible\'s first book',
    cam: {pos: [[0, [3.9, 1.5, 3.4]], [46, [3.3, 1.45, 3.9]]], look: [0.2, 1.3, 0.4], fov: 46},
    signs: [{p: [0.1, 2.5, 0.9], w: 1.5, h: 0.55, text: "GENESIS\nTHE BIBLE'S FIRST BOOK", kind: 'stone'}],
    cast: [A('abram', SPOT, {emo: 'neutral', arms: 'hold', gaze: [0.3, -0.2]})], focus: null, bloom: 0.18},
  // 4 "God promised him a family. He's old. The cradle's empty."
  {id: 's04a_family', frames: 41, light: 'RCSTAR', set: 'camp', desc: 'Abram and Sarai at the tent door, Eliezer the steward behind them under a tag: HEIR: ELIEZER (Genesis 15:2-3)',
    cam: {pos: [[0, [-0.6, 1.5, 4.8]], [41, [-0.8, 1.45, 4.3]]], look: [-0.9, 1.3, -0.7], fov: 52},
    signs: [{p: [-0.05, 2.08, -0.55], w: 0.8, h: 0.22, text: 'HEIR: ELIEZER', kind: 'paper'}],
    cast: [A('abram', [-0.95, 0, -0.6], {emo: 'sad', gaze: [-0.5, 0.3]}), A('sarai', [-1.7, 0, -0.8], {emo: 'sad', gaze: [0.5, 0.3]}), A('eliezer', [-0.05, 0, -0.5], {emo: 'joy', arms: 'open'})], focus: null, bloom: 0.18},
  {id: 's04b_old', frames: 24, light: 'RCSTAR', set: 'camp', arrive: false, desc: 'Snap close on Abram\'s long white beard and deadpan face',
    cam: {pos: [[0, [-0.4, 1.3, 1.9]], [6, [-0.7, 1.3, 0.95]], [24, [-0.72, 1.3, 0.85]]], look: [-0.95, 1.32, -0.6], fov: 36},
    cast: [A('abram', [-0.95, 0, -0.6], {emo: 'neutral', gaze: [[0, [0, 0]], [12, [0.6, 0]]]})], focus: null, bloom: 0.18},
  {id: 's04c_cradle', frames: 32, light: 'RCSTAR', set: 'camp', desc: 'Push in through the tent door onto the empty cradle, rocking a little in the lamp light',
    cam: {pos: [[0, [-0.75, 1.25, 0.2]], [32, [-1.35, 0.95, -0.95]]], look: CRADLE, fov: 42},
    cast: [], focus: null, bloom: 0.2},
  // 5 "One night, God brings him outside." (Genesis 15:5a) a glow grows in the sky; Abram walks out under it
  {id: 's05_outside', frames: 51, light: 'RCSTAR', set: 'camp', camp: {glow: [[0, 0], [30, 1]], starK: [[0, 1], [51, 1.4]]}, desc: 'A soft light grows in the sky; Abram walks out from the tent door into it, face lifted (God is never shown, only the glow)',
    cam: {pos: [[0, [1.9, 1.2, 4.6]], [51, [1.5, 1.0, 4.2]]], follow: {i: 0, h: 1.35, lead: 4}, fov: 44} as any,
    cast: [A('abram', [[0, [-1.6, 0, -0.9]], [46, [0.5, 0, 1.45]]], {pose: 'walk', lin: true, emo: 'surprised', emo2: 'neutral', mix: [[18, 0], [28, 1]], gaze: [0, -0.8], headPitch: -0.1})], focus: null, bloom: 0.22},
  // 6 (Genesis 15:5) "Look now toward heaven, and count the stars if you are able to number them."
  {id: 's06a_look', frames: 56, light: 'RCSTAR', set: 'camp', camp: {glow: 1, starK: [[0, 1.3], [56, 1.7]]}, desc: 'Low angle: Abram\'s face lifted; the camera tilts up off him into the sky as the words are read',
    cam: {pos: [[0, [1.25, 0.6, 3.1]], [56, [1.1, 0.5, 3.3]]], look: [[0, [0.6, 1.2, 1.6]], [24, [0.6, 1.5, 1.4]], [56, [0.4, 5.6, -1.6]]], fov: 44},
    cast: [A('abram', SPOT, {emo: 'neutral', arms: 'down', gaze: [0, -0.9], headPitch: -0.14})], focus: null, bloom: 0.24},
  {id: 's06b_sky', frames: 57, light: 'RCSTAR', set: 'camp', camp: {glow: 1, starK: [[0, 1.7], [57, 2.1]]}, desc: 'The whole sky: the Milky Way wheels overhead, the stars brighten; Abram is small at the bottom, one finger raised',
    cam: {pos: [[0, [-0.5, 0.45, 6.4]], [57, [0.9, 0.4, 6.8]]], look: [[0, [0.45, 3.5, -2]], [57, [0.7, 4.2, -3]]], fov: 56},
    cast: [A('abram', SPOT, {emo: 'neutral', arms: 'down', armTo: 'bless', armT: [[18, 0], [34, 1]], gaze: [0, -0.9], headPitch: -0.14})], focus: null, bloom: 0.26},
  // 7 "Abram looks up. Too many." (staging, no badge) the count runs away from him
  {id: 's07_toomany', frames: 43, light: 'RCSTAR', set: 'camp', camp: {glow: 0.8, starK: 1.9}, desc: 'Abram points, the tally races 1, 2, 3, then gives up; his arm drops',
    cam: {pos: [[0, [1.45, 1.0, 3.6]], [43, [1.3, 1.05, 3.25]]], look: [0.75, 1.5, 1.6], fov: 40},
    signs: [TALLY([[0, '1'], [5, '2'], [10, '3'], [14, '47'], [18, '9,999'], [22, '???']], [0.8, 2.1, 1.6], 0.42, 0.28)],
    cast: [A('abram', SPOT, {emo: 'stern', emo2: 'sad', mix: [[16, 0], [24, 1]], arms: 'bless', armTo: 'down', armT: [[22, 0], [34, 1]], gaze: [0.1, -0.9], headPitch: -0.12})], focus: null, bloom: 0.22},
  // 8 (Genesis 15:5) "So shall your descendants be." he is tiny under the sky; the stars pulse once
  {id: 's08_so', frames: 43, light: 'RCSTAR', set: 'camp', camp: {glow: [[0, 0.8], [14, 1.6], [43, 1.1]], starK: [[0, 1.9], [14, 2.6], [43, 2.2]]}, desc: 'Pull back and down: Abram tiny under the whole sky; the stars pulse once',
    cam: {pos: [[0, [0.9, 0.9, 5.0]], [43, [1.3, 0.3, 8.6]]], look: [[0, [0.6, 2.6, 1.0]], [43, [0.5, 4.4, -1]]], fov: 54},
    cast: [A('abram', SPOT, {emo: 'neutral', arms: 'down', gaze: [0, -0.9], headPitch: -0.14})], focus: null, bloom: 0.28},
  // 9 "Wait, he's got zero children." smash to the empty cradle and a tag
  {id: 's09_zero', frames: 47, cut: true, light: 'RCSTAR', set: 'camp', arrive: false, desc: 'Smash to the empty cradle; a tag pops up over it: CHILDREN: 0',
    cam: {pos: [[0, [-0.5, 1.5, 0.7]], [7, [-1.3, 1.05, -0.85]], [47, [-1.4, 1.0, -1.05]]], look: [CRADLE[0], 0.62, CRADLE[2]], fov: 42},
    signs: [{p: [[0, [-2.3, 0.7, -2.75]], [9, [-2.3, 1.12, -2.75]], [47, [-2.3, 1.1, -2.75]]], w: 0.62, h: 0.18, text: 'CHILDREN: 0', kind: 'paper'}],
    cast: [], focus: null, bloom: 0.2},
  // 10 (Genesis 15:6) "And he believed in the LORD, and He accounted it to him for righteousness."
  {id: 's10a_believed', frames: 57, light: 'RCSTAR', set: 'camp', camp: {glow: 1, starK: 1.9}, desc: 'Abram lowers his counting hand and lays it on his chest; his face settles, eyes on the sky',
    cam: {pos: [[0, [1.5, 1.2, 3.7]], [57, [1.2, 1.25, 3.1]]], look: [0.62, 1.33, 1.6], fov: 40},
    cast: [A('abram', SPOT, {emo: 'neutral', emo2: 'compassion', mix: [[6, 0], [30, 1]], arms: 'down', armTo: 'heart', armT: [[10, 0], [34, 1]], gaze: [0, -0.8], headPitch: -0.1})], focus: null, bloom: 0.24},
  {id: 's10b_peace', frames: 56, light: 'RCSTAR', set: 'camp', camp: {glow: 1.1, starK: [[0, 1.9], [56, 2.3]]}, desc: 'From beyond the fire: Abram, hand on his heart, eyes closed, the tent and the whole sky behind him; slow crane up',
    cam: {pos: [[0, [3.2, 0.95, -2.1]], [56, [3.5, 1.35, -2.5]]], look: [0.6, 1.45, 1.6], fov: 40},
    cast: [A('abram', SPOT, {emo: 'love', arms: 'heart', headPitch: -0.08})], focus: null, bloom: 0.26},
  // 11 "Then God promises him land." (Genesis 15:7) starlight sweeps the dark hills
  {id: 's11_land', frames: 45, light: 'RCSTAR', set: 'camp', camp: {glow: 1, starK: 1.6, sweep: [[0, 0.1], [45, 0.95]]}, desc: 'High and wide: a band of starlight sweeps across the dark hills beyond the camp; Abram turns to look',
    cam: {pos: [[0, [1.6, 3.0, 7.5]], [45, [0.6, 4.4, 9.5]]], look: [[0, [0, 1.0, -8]], [45, [0, 0.4, -20]]], fov: 50},
    cast: [A('abram', SPOT, {emo: 'surprised', arms: 'open', gaze: [[0, [-0.6, 0]], [30, [0.6, 0]]]})], focus: null, bloom: 0.24},
  // 12 Abram (Genesis 15:8) "Lord GOD, how shall I know that I will inherit it?"
  {id: 's12_how', frames: 92, light: 'RCSTAR', set: 'camp', camp: {glow: 1, starK: 1.7}, desc: 'Low angle close-up: Abram, hands open, asks up into the starlight',
    cam: {pos: [[0, [1.5, 0.95, 3.5]], [40, [1.15, 1.0, 3.05]], [92, [0.3, 1.05, 3.0]]], look: [0.62, 1.34, 1.6], fov: 40},
    cast: [A('abram', SPOT, {talk: true, emo: 'anxious', arms: 'down', armTo: 'open', armT: [[8, 0], [26, 1], [60, 0.6], [80, 1]], gaze: [0, -0.8], headPitch: -0.1})], focus: [0.6, 1.5, 1.6], ap: 0.006, blur: 0.012, bloom: 0.22},
  // 13 "At God's word, Abram lays out a covenant ceremony: two rows, one path." (Genesis 15:9-11) daylight; the pieces stay covered
  {id: 's13a_lays', frames: 50, light: 'RCDAY', set: 'camp', camp: {pieces: true, birds: true}, desc: 'Daylight on the hill top: Abram walks down the outside of the rows of covered bundles',
    cam: {pos: [[0, [-5.2, 1.5, 27.6]], [50, [-4.4, 1.4, 28.4]]], follow: {i: 0, h: 1.1, lead: 5}, fov: 46} as any,
    cast: [A('abram', [[0, [-2.2, 0, 21.2]], [50, [-2.1, 0, 24.6]]], {pose: 'walk', lin: true, emo: 'stern', arms: 'hold'})], focus: null, bloom: 0.1},
  {id: 's13b_birds', frames: 40, light: 'RCDAY', set: 'camp', camp: {pieces: true, birds: true}, desc: 'Birds of prey circle down; Abram waves them off (Genesis 15:11)',
    cam: {pos: [[0, [-4.3, 0.8, 26.6]], [40, [-3.9, 0.7, 26.9]]], look: [[0, [-1.9, 1.25, 24.5]], [40, [-1.8, 1.55, 24.4]]], fov: 48},
    cast: [A('abram', [-2.1, 0, 24.6], {emo: 'stern', arms: 'bless', armTo: 'open', armT: [[0, 0], [8, 1], [16, 0], [24, 1], [32, 0], [40, 1]], gaze: [0.3, -0.8], headPitch: -0.1})], focus: null, bloom: 0.1},
  {id: 's13c_rows', frames: 40, light: 'RCDAY', set: 'camp', camp: {pieces: true, birds: true}, desc: 'Crane up from the end of the path: two rows, one clear path, Abram at the far end',
    cam: {pos: [[0, [0, 1.6, 30.6]], [40, [0, 5.4, 32.6]]], look: [[0, [0, 0.6, 24.5]], [40, [0, 0.1, 24.0]]], fov: 46},
    cast: [A('abram', [0, 0, 19.7], {emo: 'neutral', arms: 'open'})], focus: null, bloom: 0.1},
  // 14 "In Abram's world, scholars say, walking that path swore an oath." an aside drawn like an old picture, clearly labelled
  {id: 's14a_custom', frames: 50, light: 'RCSEPIA', set: 'camp', camp: {pieces: true}, desc: 'An aside in old-picture brown: two plain men walk a path between two rows; a label: ANCIENT OATH CUSTOM',
    cam: {pos: [[0, [1.6, 1.7, 30.4]], [50, [0.9, 1.5, 29.6]]], look: [0, 1.0, 24.5], fov: 46},
    signs: [{p: [0, 2.75, 23.0], w: 2.3, h: 0.44, text: 'ANCIENT OATH CUSTOM', kind: 'paper'}],
    cast: [A('man1', [[0, [-0.32, 0, 21.0]], [50, [-0.32, 0, 23.6]]], {pose: 'walk', lin: true, emo: 'stern'}), A('man2', [[0, [0.34, 0, 20.6]], [50, [0.34, 0, 23.2]]], {pose: 'walk', lin: true, emo: 'stern'})], focus: null, bloom: 0.08},
  {id: 's14b_oath', frames: 48, cut: true, light: 'RCSEPIA', set: 'camp', camp: {pieces: true}, desc: 'Closer: the two men reach the end of the path and each lays a hand on his chest: an oath',
    cam: {pos: [[0, [-1.5, 1.2, 28.2]], [48, [-1.1, 1.25, 27.6]]], look: [0, 1.25, 25.3], fov: 42},
    signs: [{p: [0.32, 2.05, 24.6], w: 1.25, h: 0.26, text: 'ANCIENT OATH CUSTOM', kind: 'paper'}],
    cast: [A('man1', [[0, [-0.32, 0, 23.6]], [30, [-0.36, 0, 25.2]]], {pose: 'walk', lin: true, emo: 'stern', armTo: 'heart', armT: [[18, 0], [30, 1]]}), A('man2', [[0, [0.34, 0, 23.2]], [30, [0.4, 0, 25.0]]], {pose: 'walk', lin: true, emo: 'stern', armTo: 'heart', armT: [[20, 0], [32, 1]]})], focus: null, bloom: 0.08},
  // 15 "By sunset, a deep sleep falls on Abram." (Genesis 15:12)
  {id: 's15_sleep', frames: 65, light: 'RCDUSK', set: 'camp', camp: {pieces: true, starK: [[0, 0], [65, 0.5]]}, desc: 'The sun goes down behind the hills; Abram sinks against a rock beside the rows, eyes closing, a darkness settling',
    cam: {pos: [[0, [0.5, 1.5, 30.0]], [65, [1.8, 0.95, 28.0]]], look: [[0, [1.7, 0.9, 25.4]], [65, [2.2, 0.75, 25.85]]], fov: 44}, tint: undefined,
    signs: [ZZ(38)],
    cast: [A('abram', [REST[0], -0.12, REST[2]], {pose: 'sit', emo: 'neutral', emo2: 'reverent', mix: [[14, 0], [34, 1]], headPitch: [[10, 0], [44, 0.22]], arms: 'down', lean: [[8, 0], [40, 3]]})], focus: null, bloom: 0.16},
  // 16 (Genesis 15:17) In the dark comes "a smoking oven and a burning torch that passed between those pieces."
  {id: 's16a_dark', frames: 46, light: 'RCSTAR', set: 'camp', camp: {pieces: true, starK: 0.3, pot: POT(1158, 46)}, desc: 'Deep dark. At the far end of the path a clay firepot trailing smoke and a floating torch flame appear; no figure, no hands',
    cam: {pos: [[0, [0.5, 0.45, 30.2]], [46, [0.35, 0.42, 29.5]]], look: [0, 0.7, 23.5], fov: 44},
    cast: [SLEEP()], focus: null, bloom: 0.3},
  {id: 's16b_pass', frames: 46, light: 'RCSTAR', set: 'camp', camp: {pieces: true, starK: 0.3, pot: POT(1204, 46)}, desc: 'Ground level, tracking beside the fire as it passes between the covered rows, lighting them one by one',
    cam: {pos: [[0, [-2.7, 0.32, potZ(1204) + 1.2]], [46, [-2.5, 0.34, potZ(1250) + 1.1]]], look: [[0, [0.1, 0.6, potZ(1204)]], [46, [0.1, 0.6, potZ(1250)]]], fov: 46},
    cast: [SLEEP()], focus: null, bloom: 0.32},
  {id: 's16c_front', frames: 46, light: 'RCSTAR', set: 'camp', camp: {pieces: true, starK: 0.3, pot: POT(1250, 46)}, desc: 'Head on, low: the firepot and torch come down the path toward us, smoke rolling up between the rows',
    cam: {pos: [[0, [0.3, 0.3, 28.9]], [46, [0.22, 0.34, 29.3]]], look: [[0, [0.15, 0.6, potZ(1250)]], [46, [0.15, 0.62, potZ(1296)]]], fov: 42},
    cast: [], focus: null, bloom: 0.34},
  // 17 "Only the fire walks the path." (an inference from 15:17, read with line 18's "many read it as")
  {id: 's17_only', frames: 46, light: 'RCSTAR', set: 'camp', camp: {pieces: true, starK: 0.45, pot: POT(1296, 46)}, desc: 'High shot: the fire reaches the end of the path; Abram sleeps at the side, nowhere near it',
    cam: {pos: [[0, [4.6, 4.6, 30.2]], [46, [5.2, 6.0, 31.4]]], look: [[0, [0.9, 0.2, 26.0]], [46, [0.8, 0.2, 26.6]]], fov: 48},
    cast: [SLEEP()], focus: null, bloom: 0.3},
  // 18 "Many read it as a one-signature contract: God's." a cartoon tablet (interpretation, no badge)
  {id: 's18_contract', frames: 84, light: 'RCSTAR', set: 'camp', camp: {pieces: true, starK: 0.7, pot: [[0, [0, 0.12, 27.8]]]}, desc: 'Beside the resting fire a cartoon tablet: COVENANT, one line signed in flame, the line marked ABRAM blank',
    cam: {pos: [[0, [1.0, 1.2, 31.9]], [84, [0.55, 1.25, 31.2]]], look: [0.3, 1.0, 28.4], fov: 46},
    signs: [{p: [0.38, 1.32, 28.3], w: 1.0, h: 0.66, text: [[0, 'COVENANT\nGOD: ____\nABRAM: ____'], [26, 'COVENANT\nGOD: SIGNED\nABRAM: ____']] as any, kind: 'clay'}],
    cast: [], focus: null, bloom: 0.26},
  // 19 "Later, Paul says that line about Abram's faith was written 'also for us.'" (Romans 4:23-24)
  {id: 's19a_paul', frames: 64, light: 'RCIN', set: 'upper', desc: 'Centuries later, a lamp-lit room: Paul at a low table over a scroll that carries the line about Abram\'s faith',
    cam: {pos: [[0, [0.8, 1.4, 0.9]], [64, [0.45, 1.35, 0.4]]], look: [0.05, 1.36, -1.9], fov: 42},
    signs: [{p: [0.05, 1.78, -1.95], w: 0.8, h: 0.3, kind: 'paper', text: 'ACCOUNTED TO HIM\nFOR RIGHTEOUSNESS'}],
    cast: [A('paul', [0, 0, -2.05], {pose: 'sit', emo: 'compassion', arms: 'gesture', gaze: [0, 0.15]})], focus: null, bloom: 0.16},
  {id: 's19b_forus', frames: 64, light: 'RCIN', set: 'upper', desc: 'Over the scroll: the words ALSO FOR US in the lamp light',
    cam: {pos: [[0, [0.95, 1.32, 1.0]], [64, [0.78, 1.3, 0.5]]], look: [0.66, 1.28, -1.95], fov: 40},
    signs: [{p: [0.66, 1.3, -1.95], w: 0.95, h: 0.38, kind: 'paper', text: 'ALSO FOR US.'}],
    cast: [], focus: null, bloom: 0.16},
  // 20 Us "who believe in Him who raised up Jesus our Lord from the dead" (Romans 4:24) an empty tomb at dawn, light, no figure
  {id: 's20a_tomb', frames: 51, light: 'RCDAWN', set: 'camp', camp: {tomb: true}, desc: 'Dawn: a rock tomb, the stone rolled aside, light pouring from the empty doorway; no figure',
    cam: {pos: [[0, [33.4, 1.9, 60.5]], [51, [32.2, 1.7, 57.0]]], look: [30.3, 1.6, 46], fov: 46},
    cast: [], focus: null, bloom: 0.1},
  {id: 's20b_light', frames: 56, light: 'RCDAWN', set: 'camp', camp: {tomb: true}, desc: 'Low push toward the open doorway and the light',
    cam: {pos: [[0, [28.2, 0.7, 55.5]], [56, [29.0, 0.9, 53.0]]], look: [30.2, 1.2, 46], fov: 42},
    cast: [], focus: null, bloom: 0.1},
  // 21 "And the old man who couldn't count them sleeps under every star."
  {id: 's21a_sleeps', frames: 54, light: 'RCSTAR', set: 'camp', camp: {pieces: true, starK: 1.6, pot: [[0, [0, 0.12, 27.8]]]}, desc: 'Back on the hill: Abram asleep against the rock, the dropped tally board by his hand, the firepot\'s smoke rising',
    cam: {pos: [[0, [3.6, 0.7, 28.1]], [54, [3.2, 0.8, 28.6]]], look: [2.25, 0.85, 25.85], fov: 42},
    signs: [{p: [1.75, 0.14, 26.6], w: 0.36, h: 0.26, text: '???', kind: 'paper', r: 0.6, tilt: -1.2}, ZZ(0)],
    cast: [SLEEP()], focus: null, bloom: 0.24},
  {id: 's21b_everystar', frames: 85, light: 'RCSTAR', set: 'camp', camp: {pieces: true, starK: [[0, 1.6], [50, 2.6]], pot: [[0, [0, 0.12, 27.8]]]}, desc: 'Fast pull back and tilt up: the sleeping man small at the bottom of a sky packed with stars',
    cam: {pos: [[0, [3.2, 0.8, 28.7]], [34, [3.5, 0.5, 33.0]], [85, [3.7, 0.45, 34.5]]], look: [[0, [2.25, 0.85, 25.85]], [34, [1.9, 4.6, 22]], [85, [1.6, 5.4, 21]]], fov: 52},
    signs: [{p: [1.75, 0.14, 26.6], w: 0.36, h: 0.26, text: '???', kind: 'paper', r: 0.6, tilt: -1.2}],
    cast: [SLEEP()], focus: null, bloom: 0.28},
];
const shots: Shot[] = raw.map((s) => ({xin: 6, ...s, rig: 'card' as const}));

export const Q99: Episode = {id: 'q99', shots, mouth: mouth as any, shapes: shapes as any};

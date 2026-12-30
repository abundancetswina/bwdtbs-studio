import {Episode, Shot, Act, V3} from '../Engine';
import {P_BOARD, P_STAFF, P_CANAAN, campAt, CAMP_R} from '../../rc/Pasture';
import mouth from './q103_mouth.json';
import shapes from './q103_shapes.json';

// q103 He Fell on His Face Laughing (Genesis 17:1-27), 30 Dec 2026. RC card look, Old Testament lane, biblical world only.
// Script work/q103/script.md (story writer agent) with the Bible checker's fixes: the 18 lines of q103_lines.json. Free Kokoro voices
// (narr_rc, god, abram). Timings fit episodes/q103_segs.json (30 fps, 1710 frames = 57.0 s; the voice ends at 54.63 s).
// GOD THE FATHER IS NEVER A FIGURE: set `pasture`, options glow / glowY = a shaft of light and a voice only, and the light is in frame
// on both of His lines (Genesis 17:5 and 17:20). Abram speaks 17:17 IN HIS HEART (lips closed, a thought bubble: cradle + 100) and
// 17:18 aloud (lips move). Sarai and Ishmael never speak; nothing is addressed to Sarah (the light stays on Abraham and on an empty cradle).
// Staging, never badged as Scripture: the dust, the staff, the flock, the name board (ABRAM -> ABRAHAM, verse 5), the tags 99 /
// ISHMAEL · 13 / SARAI -> SARAH · 90 (verses 1, 25, 17, 15), ISAAC on the cradle (verse 19), the CANAAN stone (verse 8), the ridge
// lights (a picture of "many nations"), the men walking to the tent (verses 23-27: nothing inside is shown), his getting up
// (inferred). The Galatians 3:16 aside is labelled in the picture (PAUL, IN GALATIANS / SEE GALATIANS 3:16): one light apart from and
// above the line of nations; no figure of Jesus and no words given to Him. No sign says Mamre; no COVENANT stone (not on the checker's list).
const A = (who: string, p: any, o: any = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
const EAST = Math.PI / 2;                     // he falls toward +x, toward the light
const S0: V3 = [-0.8, 0, 0], A0: V3 = [0, 0, 0], KN: V3 = [-0.5, 0, 0]; // where he stands at frame 0, where he lies
const BP: V3 = [P_BOARD[0] - 1.14, 0, P_BOARD[2] + 0.2]; // standing by the name board, near hand on its top edge
const AB = (o: any = {}, p: any = A0) => A('abram', p, {rot: EAST, pose: 'prone', emo: 'wide', up: 0, ...o}); // fallen on his face
const AK = (o: any = {}, p: any = A0) => A('abram', p, {rot: EAST, down: 1, emo: 'attentive', ...o});   // up on his knees
const PAS = (o: any = {}) => ({canaan: true, name: 0, scat: 1, calm: true, glow: 1, glowY: 2.6, ...o});
const CAN = {p: [P_CANAAN[0] + 0.03, 0.8, P_CANAAN[2] + 0.17] as V3, w: 0.92, h: 0.36, text: 'CANAAN', kind: 'stone' as const, r: 0.18};
const tag = (p: any, text: any, kind: 'clay' | 'gold' | 'stone' | 'paper' = 'clay', w = 0.56, h = 0.22, o: any = {}) => ({p, w, h, text, kind, ...o});
// where a card's near hand is in the world (the card turns to the camera, so the hand's side depends on where the camera stands)
const hand = (p: V3, rot: number, cam: V3, lat: number, h: number): V3 => { const tx = cam[0] - p[0], tz = cam[2] - p[2], n = Math.hypot(tx, tz), rx = tz / n, rz = -tx / n, face = Math.sin(rot) * rx + Math.cos(rot) * rz >= 0 ? 1 : -1; return [p[0] + rx * face * lat, h, p[2] + rz * face * lat]; };
// the boy and the stubborn goat on a rope: he faces screen right, the goat digs in a little behind him
const boy = (p: V3, cam: V3, pull = 1, back = 1.0, lat = 1.25) => { const tx = cam[0] - p[0], tz = cam[2] - p[2], n = Math.hypot(tx, tz), rx = tz / n, rz = -tx / n, rot = Math.atan2(rx, rz);
  const gp: [number, number] = [p[0] + rx * lat - tx / n * back, p[2] + rz * lat - tz / n * back], h = hand(p, rot, cam, 0.76, 0.66), gr = Math.atan2(-(h[2] - gp[1]), h[0] - gp[0]);
  return {rot, pas: {goat: {p: gp, rot: gr, pull}, rope: h}}; };
const ISH: V3 = [18.6, 0, -13.2], ISH2: V3 = [9.5, 0, -5.5], SAR: V3 = campAt(0.5, 4.7);   // by the camp (line 5); out on the pasture, "before" Abraham (lines 11, 13)
const CRADLE = (y = 0, dx = 0, dz = 0): V3 => campAt(-0.95 + dx, 2.75 + dz, y);
const DOOR = Math.atan2(-Math.sin(CAMP_R), -Math.cos(CAMP_R)), OUT = DOOR + Math.PI; // heading into the tent door / out of it
const C5B: V3 = [15.4, 1.1, -8.2], C11: V3 = [13.9, 1.5, -8.6], C13: V3 = [13.7, 1.55, -8.75];
const b5 = boy(ISH, C5B), b11 = boy(ISH2, C11, 1, 0.9, 1.0), b13 = boy(ISH2, C13, 1, 0.9, 1.0);
// the household walks to the tent (Genesis 17:23, 27): a line toward the door, nothing inside is shown
const HOUSE = ['abram', 'ishmael', 'eliezer', 'man1', 'crowd12', 'man2', 'crowd3', 'crowd6', 'crowd9'];
const walkIn = (i: number): [number, V3][] => { const x = 0.2 + (i === 0 ? 0 : i % 2 ? 0.38 : -0.32), z = 4.9 + i * 1.12; return [[0, campAt(x, z)], [40, campAt(x * 0.8 + 0.04, z - 1.75)]]; };
const OUTP: [number, V3][] = [[0, campAt(0.2, 3.35)], [34, campAt(0.05, 4.95)]];

const raw: Shot[] = [
  // 1 "A ninety-nine-year-old man drops face-first into the dust." HOOK: frame 0 = he is already falling
  {id: 's01a_falls', frames: 30, light: 'RCNOON', set: 'pasture', desc: 'Hook, bright midday, low and wide, the camera rushing in: a white-bearded old man is ALREADY tipping over, arms thrown up, his staff spinning out of his hand; he hits the ground face-first at frame 13, a ring of dust bursts outward and the sheep and goats bolt in every direction',
    cam: {pos: [[0, [0.9, 0.9, 4.6]], [13, [0.7, 0.6, 3.6]], [30, [0.6, 0.62, 3.3]]], look: [[0, [-0.1, 1.05, 0]], [13, [0.2, 0.7, 0]], [30, [0.3, 0.55, 0]]], fov: 48},
    pas: PAS({glow: 0, scat: [[11, 0], [30, 0.5]], calm: false, ring: {at: 13, p: [0.25, 0.05]}, staff: {from: [-0.25, 1.55, 0.2], to: [1.9, 8.5, -1.8], t0: 0, t1: 24}}),
    cast: [A('abram', [[0, S0], [13, S0], [14, A0]], {lin: true, rot: EAST, pose2: 'prone', poseT: [[0, 0], [13, 0], [14, 1]], tip: [[0, 0.42], [5, 0.66], [9, 1.0], [13, 1.46], [14, 0]], arms: 'flail', emo: 'wide', gaze: [0.4, 0.5], up: [[14, 0.16], [19, 0], [30, 0]]})], focus: null},
  {id: 's01b_scatter', frames: 32, light: 'RCNOON', set: 'pasture', desc: 'From high in front of him, craning up: the dust ring still spreading over the grass, the flock scattering outward like spokes; he lies flat in the middle. The first gold of a light starts down out of the sky',
    cam: {pos: [[0, [2.0, 3.0, 4.4]], [32, [3.0, 5.2, 6.6]]], look: [[0, [0.2, 0.3, -1.4]], [32, [0.2, 0.6, -2.2]]], fov: 60},
    pas: PAS({glow: [[10, 0], [32, 0.55]], glowY: [[10, 16], [32, 6]], scat: [[0, 0.5], [32, 1]], calm: false, ring: {at: -17, p: [0.25, 0.05]}, staff: false, haze: [[8, 0], [32, 0.5]]}),
    cast: [AB({emo: 'reverent'})], focus: null},
  {id: 's01c_light', frames: 42, light: 'RCNOON', set: 'pasture', desc: 'Second beat, low angle: a shaft of light comes down through the hanging dust (light only); his staff drops out of the sky and sticks upright beside a painted wooden name board, ABRAM; a tag pops over the fallen man: 99',
    cam: {pos: [[0, [1.35, 0.62, 5.9]], [42, [1.05, 0.7, 5.1]]], look: [[0, [0.45, 1.15, -1.0]], [42, [0.45, 1.05, -1.0]]], fov: 54},
    pas: PAS({glow: [[0, 0.55], [14, 1.1]], glowY: [[0, 6], [16, 2.5]], haze: [[0, 0.5], [26, 1]], ring: {at: -49, p: [0.25, 0.05]}, staff: {from: [0.8, 6.5, -1.7], to: P_STAFF, t0: 0, t1: 8}}),
    signs: [tag([[10, [0.1, 0.95, 0.12]], [16, [0.1, 1.38, 0.12]]], [[0, ''], [10, '99']], 'gold', 0.56, 0.36)],
    cast: [AB({emo: 'reverent', up: [[20, 0], [38, 0.18]]})], focus: null},
  // 2 "You see, this is Genesis, the Bible's first book."
  {id: 's02a_genesis', frames: 40, light: 'RCNOON', set: 'pasture', desc: 'Fast crane up and back: the green hill pasture, the scattered flock, the big terebinth, the goat-hair tents far off; a stone plaque in the air: GENESIS, THE BIBLE\'S FIRST BOOK',
    cam: {pos: [[0, [-2.0, 1.5, 5.6]], [40, [-4.4, 6.2, 9.8]]], look: [[0, [1.0, 1.2, -1.6]], [40, [3.2, 1.2, -5]]], fov: 50},
    pas: PAS({haze: 0.8, canaan: false}), signs: [{p: [[0, [2.2, 3.6, -4]], [40, [2.6, 4.9, -5]]] as any, w: 3.4, h: 1.5, text: "GENESIS\nTHE BIBLE'S\nFIRST BOOK", kind: 'stone'}],
    cast: [AB({emo: 'reverent', up: 0.1})], focus: null},
  {id: 's02b_hill', frames: 39, light: 'RCNOON', set: 'pasture', desc: 'From the other side, still rising: the fallen man small before the shaft of light, his staff and the board ABRAM behind him, sheep staring from a safe distance',
    cam: {pos: [[0, [6.6, 2.6, 3.4]], [39, [8.8, 4.2, 4.8]]], look: [[0, [0.5, 1.5, -1.0]], [39, [0.5, 2.0, -1.2]]], fov: 46},
    pas: PAS({haze: 0.8}), signs: [{p: [0.6, 5.3, -1.6], w: 2.5, h: 1.1, text: "GENESIS\nTHE BIBLE'S\nFIRST BOOK", kind: 'stone'}],
    cast: [AB({emo: 'reverent', up: 0.1})], focus: null},
  // 3 "He's Abram, in Canaan, and the LORD has appeared." (Genesis 17:1; Canaan from verse 8)
  {id: 's03a_canaan', frames: 38, light: 'RCNOON', set: 'pasture', desc: 'A boundary stone in the foreground grass: CANAAN. Beyond it the prostrate man under a clay name tag, ABRAM, and the light',
    cam: {pos: [[0, [-0.9, 1.5, 8.9]], [38, [-0.6, 1.7, 8.3]]], look: [[0, [-1.35, 0.6, 1.6]], [38, [-1.25, 0.55, 1.2]]], fov: 54},
    pas: PAS({haze: 0.9}), signs: [CAN],
    cast: [AB({emo: 'reverent', up: 0.12})], focus: null},
  {id: 's03b_appeared', frames: 39, light: 'RCNOON', set: 'pasture', desc: 'Low, close to the grass: the light widens over him and the dust hangs gold in it; he dares to lift his head. Light and voice only',
    cam: {pos: [[0, [-1.0, 0.6, 4.4]], [39, [-0.7, 0.66, 3.9]]], look: [[0, [0.75, 0.5, -0.2]], [39, [0.75, 0.6, -0.2]]], fov: 52},
    pas: PAS({glow: [[0, 1], [39, 1.3]], wide: [[0, 2.3], [39, 3.8]], haze: 1}),
    cast: [AB({emo: 'reverent', emo2: 'wide', mix: [[14, 0], [20, 1]], up: [[10, 0.1], [30, 0.5]], gaze: [0.6, -0.3]})], focus: null},
  // 4 God's voice (Genesis 17:5) "No longer shall your name be called Abram, but your name shall be Abraham; for I have made you a father of many nations."
  {id: 's04a_nolonger', frames: 58, light: 'RCNOON', set: 'pasture', desc: 'The light pulses with the voice; he listens, pushed up on his hands, eyes wide, mouth closed, the board ABRAM behind him',
    cam: {pos: [[0, [2.3, 1.0, 4.6]], [58, [2.0, 1.05, 4.2]]], look: [0.65, 0.9, -0.2], fov: 50},
    pas: PAS({haze: 0.9, wide: 3.4, glow: 2.3}),
    cast: [AB({emo: 'wide', up: [[0, 0.5], [24, 0.72]], gaze: [[0, [0.6, -0.4]], [58, [0.7, -0.6]]]})], focus: null},
  {id: 's04b_abraham', frames: 72, light: 'RCNOON', set: 'pasture', desc: 'The name board, the shaft of light beside it: on "Abraham" two fresh gold letters drop into the painted name. ABRAM becomes ABRAHAM',
    cam: {pos: [[0, [0.5, 1.0, 3.7]], [44, [0.15, 1.0, 3.0]], [72, [0.1, 1.0, 2.85]]], look: [[0, [0.05, 1.15, -1.9]], [72, [-0.05, 1.1, -1.9]]], fov: 50},
    pas: PAS({name: [[44, 0], [66, 1]], haze: 0.6, glowP: [1.0, -2.5], glowY: 2.4, wide: 3.0}), cast: [], focus: null},
  {id: 's04c_father', frames: 44, light: 'RCNOON', set: 'pasture', desc: 'Back on him, low: he has risen to his knees before the light, one hand to his chest, stunned; the board behind him now reads ABRAHAM',
    cam: {pos: [[0, [-0.9, 0.9, 4.3]], [44, [-0.6, 0.95, 3.8]]], look: [[0, [0.35, 1.0, -0.2]], [44, [0.4, 1.02, -0.2]]], fov: 46},
    pas: PAS({name: 1, haze: 0.8, wide: 3.4}),
    cast: [A('abram', A0, {rot: EAST, down: [[0, 1], [44, 1]], emo: 'wide', gaze: [0.6, -0.5], headPitch: -0.05, arms: 'down', armTo: 'heart', armT: [[6, 0], [24, 1]]})], focus: null},
  {id: 's04d_nations', frames: 44, light: 'RCNOON', set: 'pasture', desc: 'On "many nations": past the shaft of light, small lights kindle one by one along the far ridge, running off both edges of the frame',
    cam: {pos: [[0, [0.2, 1.7, 6.4]], [44, [0.1, 2.3, 7.4]]], look: [[0, [0.0, 3.4, -10]], [44, [-0.1, 4.0, -10]]], fov: 40},
    pas: PAS({name: 1, lights: [[2, 0], [40, 1]], haze: 0.5, wide: 3.4, staff: {to: P_STAFF}}), cast: [], focus: null},
  // 5 "Many nations. His son Ishmael is thirteen. His wife, ninety." (Genesis 17:25, 17:17) comic hard cut to the real camp
  {id: 's05a_camp', cut: true, frames: 34, light: 'RCNOON', set: 'pasture', desc: 'Hard cut from the endless line of lights to the actual camp: three goat-hair tents, one boy hauling at a goat, one old woman at the tent door',
    cam: {pos: [[0, [12.4, 3.6, -5.2]], [34, [13.6, 3.0, -6.6]]], look: [[0, [20.6, 0.9, -16.4]], [34, [20.8, 1.0, -16.6]]], fov: 46},
    pas: PAS({glow: 0, name: 1, ...boy(ISH, [12.4, 3.6, -5.2]).pas}),
    cast: [A('ishmael', ISH, {rot: boy(ISH, [12.4, 3.6, -5.2]).rot, s: 1.25, emo: 'stern', arms: 'reach', lean: [[0, -0.5], [16, -1.0], [34, -0.5]], gaze: [0.6, 0.2]}), A('sarai', SAR, {rot: OUT, emo: 'attentive', arms: 'shade', gaze: [0.2, 0]})], focus: null},
  {id: 's05b_ishmael', frames: 40, light: 'RCNOON', set: 'pasture', desc: 'The boy, heels dug in, hauling a stubborn goat on a rope; a clay tag over him: ISHMAEL · 13',
    cam: {pos: [[0, C5B], [40, [15.7, 1.15, -8.7]]], look: [[0, [19.7, 1.0, -13.2]], [40, [19.7, 1.05, -13.2]]], fov: 50},
    pas: PAS({glow: 0, name: 1, goat: b5.pas.goat, goatPull: [[0, 1], [20, 1.5], [40, 0.8]], rope: b5.pas.rope}),
    signs: [tag([[2, [ISH[0], 1.62, ISH[2]]], [10, [ISH[0], 1.84, ISH[2]]]], [[0, ''], [3, 'ISHMAEL · 13']], 'clay', 1.0, 0.24)],
    cast: [A('ishmael', ISH, {rot: b5.rot, s: 1.25, emo: 'stern', emo2: 'anxious', mix: [[18, 0], [24, 1]], arms: 'reach', lean: [[0, -0.6], [20, -1.3], [40, -0.5]], gaze: [[0, [0.7, 0.2]], [26, [0.7, 0.2]], [34, [0, 0]]]})], focus: null},
  {id: 's05c_sarai', frames: 36, light: 'RCNOON', set: 'pasture', desc: 'The old woman at the tent door, shading her eyes toward the hill; a clay tag over her: SARAI · 90',
    cam: {pos: [[0, campAt(-0.4, 11.2, 1.45)], [36, campAt(-0.1, 10.2, 1.5)]], look: campAt(0.5, 4.7, 1.5), fov: 38},
    pas: PAS({glow: 0, name: 1, noFlock: true}),
    signs: [tag([[2, [SAR[0], 1.9, SAR[2]]], [10, [SAR[0], 2.12, SAR[2]]]], [[0, ''], [3, 'SARAI · 90']], 'clay', 0.95, 0.25)],
    cast: [A('sarai', SAR, {rot: OUT, emo: 'attentive', arms: 'shade', gaze: [[0, [0.3, -0.1]], [36, [0.1, -0.1]]]})], focus: null},
  // 6 "She's renamed Sarah; he's promised a son by her." (Genesis 17:15-16) nothing is said to her: no light on her
  {id: 's06a_sarah', frames: 42, light: 'RCNOON', set: 'pasture', desc: 'Closer: her tag turns over. SARAI becomes SARAH, in gold; she lowers her hand and looks up at it, puzzled',
    cam: {pos: [[0, campAt(1.6, 9.6, 1.5)], [42, campAt(1.3, 8.9, 1.55)]], look: campAt(0.5, 4.7, 1.62), fov: 36},
    pas: PAS({glow: 0, name: 1, noFlock: true}),
    signs: [tag([SAR[0], 2.12, SAR[2]], [[0, 'SARAI · 90'], [14, '']], 'clay', 0.95, 0.25, {spin: [[8, 0], [14, 1.57]]}), tag([SAR[0], 2.12, SAR[2]], [[0, ''], [14, 'SARAH · 90']], 'gold', 1.0, 0.27, {spin: [[14, -1.57], [20, 0]]})],
    cast: [A('sarai', SAR, {rot: OUT, emo: 'attentive', emo2: 'wide', mix: [[16, 0], [20, 1]], arms: 'shade', armTo: 'down', armT: [[10, 0], [24, 1]], gaze: [[0, [0.2, -0.1]], [18, [0, -0.8]]], headPitch: [[12, 0], [22, -0.07]]})], focus: null},
  {id: 's06b_cradle', frames: 40, light: 'RCNOON', set: 'pasture', desc: 'In the tent door: an empty cradle basket, a folded cloth in it, nobody. A soft light gathers on it',
    cam: {pos: [[0, CRADLE(1.2, 1.2, 3.3)], [40, CRADLE(1.0, 0.9, 2.7)]], look: [[0, CRADLE(0.3)], [40, CRADLE(0.32)]], fov: 40},
    pas: PAS({glow: 0, name: 1, noFlock: true, cradle: [[4, 0], [30, 0.9]]}), cast: [], focus: null},
  // 7 "Abraham falls on his face again, laughing, and says in his heart:" (Genesis 17:17)
  {id: 's07a_pushup', frames: 38, light: 'RCNOON', set: 'pasture', desc: 'Back on the hill: he is up on his knees before the light, eyes wide, a hand at his chest; then the corners of his eyes crease and his shoulders begin to go',
    cam: {pos: [[0, [-1.4, 0.95, 4.3]], [38, [-1.1, 1.0, 3.8]]], look: [[0, [0.15, 1.0, -0.2]], [38, [0.2, 1.0, -0.2]]], fov: 44},
    pas: PAS({name: 1, haze: 0.5, wide: 3.2}),
    cast: [A('abram', KN, {rot: EAST, down: 1, emo: 'wide', emo2: 'love', mix: [[18, 0], [23, 1]], arms: 'heart', armTo: 'down', armT: [[24, 0], [34, 1]], gaze: [0.6, -0.4], lean: [[26, 0], [38, 0.5]], headPitch: [[24, -0.03], [38, 0.05]]})], focus: null},
  {id: 's07b_again', frames: 40, light: 'RCNOON', set: 'pasture', desc: 'He pitches forward off his knees and lands flat on his face again (a real fall, frames 3-10), a burst of dust about half the first one, and his shoulders shake with laughing',
    cam: {pos: [[0, [0.1, 0.6, 5.0]], [40, [0.5, 0.62, 4.3]]], look: [[0, [0.1, 0.95, -0.2]], [12, [0.45, 0.45, -0.2]], [40, [0.5, 0.42, -0.2]]], fov: 46},
    pas: PAS({name: 1, haze: 0.5, wide: 3.2, ring: {at: 10, p: [0.3, 0.05], k: 0.55}}),
    cast: [A('abram', [[0, KN], [10, KN], [11, A0]], {lin: true, rot: EAST, down: 1, pose2: 'prone', poseT: [[0, 0], [10, 0], [11, 1]], tip: [[0, 0.12], [3, 0.22], [6, 0.62], [10, 1.45], [11, 0]], emo: 'love', arms: 'flail', gaze: [0.4, 0.4], up: [[11, 0.16], [15, 0]], shake: [[13, 0], [19, 1]]})], focus: null},
  {id: 's07c_sheep', frames: 37, light: 'RCNOON', set: 'pasture', desc: 'A sheep in the foreground stops chewing and turns its head to stare at the old man shaking with laughter on the ground',
    cam: {pos: [[0, [4.6, 1.7, 5.6]], [37, [4.3, 1.75, 5.2]]], look: [[0, [1.0, 0.35, 0.8]], [37, [0.9, 0.35, 0.7]]], fov: 40},
    pas: PAS({name: 1, haze: 0.4, wide: 3.2, stare: [2.5, 1.9, 3.4], stareYaw: [[0, 0.5], [8, 0.5], [20, -0.9]]}),
    cast: [AB({emo: 'love', shake: 1})], focus: null},
  // 8 Abraham IN HIS HEART (Genesis 17:17) "Shall a child be born to a man who is one hundred years old?" lips closed
  {id: 's08a_heart', frames: 52, light: 'RCNOON', set: 'pasture', desc: 'Close on his face against the ground, eyes creased with laughter, LIPS CLOSED (he says it in his heart); a thought bubble floats up: an empty cradle and the number 100',
    cam: {pos: [[0, [-0.9, 0.62, 3.3]], [52, [-0.65, 0.62, 2.9]]], look: [[0, [0.4, 0.12, 0]], [52, [0.4, 0.14, 0]]], fov: 36},
    pas: PAS({name: 1, haze: 0.4, wide: 3.2, thinkK: [[8, 0], [15, 1.12], [19, 1]], thinkP: [[8, [0.4, 0.55, 0.1]], [19, [0.4, 0.78, 0.1]]], thinkS: 0.5}),
    cast: [AB({emo: 'love', shake: [[0, 1], [30, 0.7], [52, 0.9]], up: 0.08})], focus: null},
  {id: 's08b_hundred', frames: 53, light: 'RCNOON', set: 'pasture', desc: 'Wider, from in front: the old man flat on the grass, shoulders shaking, the thought of the cradle and the 100 hanging over him, the light steady beside him',
    cam: {pos: [[0, [3.4, 1.3, 3.6]], [53, [3.0, 1.4, 3.2]]], look: [[0, [0.75, 0.3, -0.1]], [53, [0.75, 0.33, -0.1]]], fov: 46},
    pas: PAS({name: 1, haze: 0.4, wide: 3.2, thinkK: 1, thinkP: [[0, [0.7, 1.32, 0.3]], [53, [0.7, 1.4, 0.3]]], thinkS: 0.7}),
    cast: [AB({emo: 'love', shake: [[0, 0.9], [26, 0.6], [53, 1]], up: [[30, 0.08], [44, 0.2]]})], focus: null},
  // 9 "Wait, laughing? Before God?" the light has not moved or dimmed
  {id: 's09_wait', frames: 50, xin: 3, light: 'RCNOON', set: 'pasture', desc: 'Snap in and hold: everything stops, a big gold question mark over his shoulders; the light beside him has not moved or dimmed',
    cam: {pos: [[0, [-1.5, 1.1, 5.0]], [7, [-0.9, 0.82, 3.7]], [50, [-0.8, 0.8, 3.5]]], look: [0.5, 0.3, -0.2], fov: 44},
    pas: PAS({name: 1, haze: 0.3, wide: 3.2}),
    signs: [tag([[2, [0.1, 0.8, 0.1]], [9, [0.1, 1.22, 0.1]]], [[0, ''], [3, '?']], 'gold', 0.4, 0.5)],
    cast: [AB({emo: 'love', shake: [[0, 1], [5, 0]], up: 0.1, fo: 2})], focus: null},
  // 10 "Then, aloud:" (Genesis 17:18, "And Abraham said to God")
  {id: 's10_aloud', frames: 30, light: 'RCNOON', set: 'pasture', desc: 'He lifts his head off the ground and pushes up; his eyes go past the light, out across the pasture',
    cam: {pos: [[0, [-0.8, 0.8, 3.6]], [30, [-0.6, 0.85, 3.3]]], look: [[0, [0.5, 0.6, -0.1]], [30, [0.5, 0.78, -0.1]]], fov: 40},
    pas: PAS({name: 1, haze: 0.3, wide: 3.2}),
    cast: [AB({emo: 'love', emo2: 'attentive', mix: [[6, 0], [11, 1]], up: [[0, 0.1], [20, 1]], gaze: [[0, [0.4, 0.2]], [22, [0.8, -0.3]]]})], focus: null},
  // 11 Abraham ALOUD (Genesis 17:18) "Oh, that Ishmael might live before You!" lips move
  {id: 's11a_ishmael', frames: 42, light: 'RCNOON', set: 'pasture', desc: 'On his knees before the light, speaking aloud now, an open hand stretched out toward the far side of the pasture',
    cam: {pos: [[0, [-0.7, 1.15, 3.9]], [42, [-0.45, 1.2, 3.4]]], look: [[0, [0.2, 1.0, -0.1]], [42, [0.25, 1.02, -0.1]]], fov: 38},
    pas: PAS({name: 1, haze: 0.3, wide: 3.2}),
    cast: [AK({talk: true, emo: 'anxious', arms: 'heart', armTo: 'reach', armT: [[2, 0], [14, 1]], gaze: [[0, [0.6, -0.4]], [42, [0.8, -0.2]]], headPitch: -0.04})], focus: null},
  {id: 's11b_boy', frames: 40, light: 'RCNOON', set: 'pasture', desc: 'From far out on the pasture, long lens: the boy in the foreground, busy with his goat and unaware; behind him, small, the old man on his knees beside the shaft of light, his hand stretched this way, still speaking',
    cam: {pos: [[0, C11], [40, [14.3, 1.55, -8.85]]], look: [[0, [4.4, 1.05, -2.5]], [40, [4.4, 1.1, -2.5]]], fov: 20},
    pas: PAS({name: 1, wide: 3.2, canaan: false, goat: b11.pas.goat, goatPull: [[0, 1], [18, 1.4], [40, 0.9]], rope: b11.pas.rope}),
    cast: [A('ishmael', ISH2, {rot: b11.rot, s: 1.25, emo: 'stern', arms: 'reach', lean: [[0, -0.6], [18, -1.2], [40, -0.6]], gaze: [0.7, 0.2]}),
      AK({talk: true, emo: 'anxious', arms: 'reach', gaze: [0.6, -0.2]})], focus: null},
  // 12 "God says no: Sarah will bear a son, Isaac." (Genesis 17:19, reported) the empty cradle; nobody is addressed here but Abraham
  {id: 's12a_son', frames: 38, light: 'RCNOON', set: 'pasture', desc: 'The tent door again: the empty cradle basket in the shade of the awning, light gathering on it',
    cam: {pos: [[0, campAt(1.2, 9.4, 1.7)], [38, campAt(0.9, 8.2, 1.45)]], look: [[0, campAt(-0.7, 2.8, 0.8)], [38, campAt(-0.8, 2.8, 0.6)]], fov: 42},
    pas: PAS({glow: 0, name: 1, noFlock: true, cradle: [[0, 0.3], [24, 1]]}), cast: [], focus: null},
  {id: 's12b_isaac', frames: 40, light: 'RCNOON', set: 'pasture', desc: 'Close on the basket: a clay tag writes itself on its side, letter by letter: ISAAC',
    cam: {pos: [[0, CRADLE(0.95, 0.9, 3.0)], [40, CRADLE(0.85, 0.7, 2.5)]], look: [[0, CRADLE(0.4)], [40, CRADLE(0.44)]], fov: 38},
    pas: PAS({glow: 0, name: 1, noFlock: true, cradle: 1}),
    signs: [tag(CRADLE(0.7, 0.1, 0.36), [[0, ''], [5, 'I'], [9, 'IS'], [13, 'ISA'], [17, 'ISAA'], [21, 'ISAAC']], 'clay', 0.44, 0.15)], cast: [], focus: null},
  // 13 God's voice (Genesis 17:20) "And as for Ishmael, I have heard you."
  {id: 's13a_heard', frames: 40, light: 'RCNOON', set: 'pasture', desc: 'From out on the pasture: the shaft of light still stands by the kneeling old man, far behind; a second pool of the same light opens on the grass round the boy, and the goat stops pulling',
    cam: {pos: [[0, C13], [40, [14.1, 1.65, -9.0]]], look: [[0, [4.4, 1.15, -2.5]], [40, [4.4, 1.25, -2.5]]], fov: 23},
    pas: PAS({name: 1, wide: 3.4, canaan: false, pool2P: [ISH2[0], ISH2[2]], pool2K: [[3, 0], [26, 1]], goat: b13.pas.goat, goatPull: [[0, 1], [22, 0]], rope: b13.pas.rope}),
    cast: [A('ishmael', ISH2, {rot: b13.rot, s: 1.25, emo: 'stern', emo2: 'wide', mix: [[20, 0], [26, 1]], arms: 'reach', lean: [[0, -0.7], [24, 0]], gaze: [[0, [0.7, 0.2]], [28, [0, -0.7]]], headPitch: [[22, 0], [32, -0.06]]}),
      AK({emo: 'attentive', arms: 'reach', gaze: [0.6, -0.4]})], focus: null},
  {id: 's13b_settles', frames: 38, light: 'RCNOON', set: 'pasture', desc: 'Close, the light beside him: his outstretched hand comes down, the laughing is gone and his face settles',
    cam: {pos: [[0, [-1.3, 1.12, 4.7]], [38, [-1.0, 1.15, 4.2]]], look: [[0, [0.55, 1.0, -0.15]], [38, [0.55, 1.02, -0.15]]], fov: 44},
    pas: PAS({name: 1, haze: 0.3, wide: 3.4}),
    cast: [AK({emo: 'attentive', emo2: 'reverent', mix: [[22, 0], [30, 1]], arms: 'reach', armTo: 'heart', armT: [[3, 0], [22, 1]], gaze: [[0, [0.7, -0.3]], [24, [0.5, -0.6]]], headPitch: [[18, -0.04], [32, 0.06]]})], focus: null},
  // 14 "The covenant sign, circumcision, marks every male in his house." (Genesis 17:10-11, 22-23) exterior only; no badge
  {id: 's14a_lifts', frames: 38, light: 'RCNOON', set: 'pasture', desc: 'The light lifts away, up into the sky (verse 22); he watches it go from his knees, then gets a foot under him',
    cam: {pos: [[0, [-1.3, 0.7, 4.9]], [38, [-1.5, 0.75, 5.5]]], look: [[0, [0.6, 1.5, -0.3]], [38, [0.6, 1.9, -0.3]]], fov: 52},
    pas: PAS({name: 1, glow: [[0, 1], [26, 0.7], [38, 0.25]], glowY: [[0, 2.6], [38, 15]], wide: [[0, 3.4], [38, 1.2]], haze: [[0, 0.3], [38, 0]]}),
    cast: [A('abram', A0, {rot: EAST, down: [[0, 1], [22, 1], [38, 0.35]], emo: 'reverent', emo2: 'attentive', mix: [[6, 0], [12, 1]], gaze: [[0, [0.5, -0.4]], [30, [0.5, -0.9]]], headPitch: [[0, 0.04], [30, -0.1]], arms: 'heart', armTo: 'down', armT: [[10, 0], [28, 1]]})], focus: null},
  {id: 's14b_household', frames: 40, light: 'RCNOON', set: 'pasture', desc: 'The camp, from beside the tent door: Abraham leads the men and boys of his household in a line toward the big tent, Ishmael right behind him',
    cam: {pos: [[0, campAt(3.6, 5.0, 1.6)], [40, campAt(3.9, 5.5, 1.7)]], look: [[0, campAt(-0.4, 9.4, 1.0)], [40, campAt(-0.4, 8.9, 1.0)]], fov: 50},
    pas: PAS({glow: 0, name: 1, noFlock: true, cradle: 0.5}),
    cast: HOUSE.map((w, i) => A(w, walkIn(i), {pose: 'walk', lin: true, rot: DOOR, emo: i === 0 ? 'reverent' : i % 3 === 1 ? 'anxious' : 'attentive', fo: i * 7, s: w === 'ishmael' ? 1.25 : w === 'crowd12' ? 1.05 : undefined, gaze: [0.2, 0.1], dusty: i === 0 ? 0.6 : undefined})), focus: null},
  {id: 's14c_flap', frames: 36, light: 'RCNOON', set: 'pasture', desc: 'Wide on the tent from outside: the last boy ducks in and the door flap comes down. Nothing inside is shown; the empty cradle waits by the door',
    cam: {pos: [[0, campAt(-1.8, 11.4, 2.0)], [36, campAt(-1.4, 10.2, 1.85)]], look: campAt(0.1, 2.2, 1.25), fov: 44},
    pas: PAS({glow: 0, name: 1, noFlock: true, cradle: 0.5, flap: [[6, 0], [26, 1]]}),
    cast: [A('crowd6', [[0, campAt(0.25, 3.7)], [10, campAt(0.2, 1.85)]], {pose: 'walk', lin: true, rot: DOOR, emo: 'anxious'})], focus: null},
  // 15 "The man who laughed obeys that same day." (Genesis 17:23)
  {id: 's15a_staff', frames: 32, light: 'RCNOON', set: 'pasture', desc: 'On the hill the staff still stands where it stuck, by the board ABRAHAM; the same high sun, its short shadow has hardly crept',
    cam: {pos: [[0, [2.6, 0.6, 2.0]], [32, [2.2, 0.75, 2.4]]], look: [[0, [0.55, 0.8, -1.9]], [32, [0.5, 0.85, -1.9]]], fov: 44},
    pas: PAS({glow: 0, name: 1, scat: 0.55, print: true}), cast: [], focus: null},
  {id: 's15b_obeys', frames: 34, light: 'RCNOON', set: 'pasture', desc: 'Abraham comes out of the tent into the same bright day and walks toward us, slow and steady, dust still on his robe',
    cam: {pos: [[0, campAt(-0.9, 9.0, 1.3)], [34, campAt(-0.7, 8.7, 1.35)]], look: campAt(0.1, 4.4, 1.3), follow: {i: 0, h: 1.3, lead: 3}, fov: 38} as any,
    pas: PAS({glow: 0, name: 1, noFlock: true, flap: 0.55, cradle: 0.4}),
    cast: [A('abram', OUTP, {pose: 'walk', lin: true, rot: OUT, emo: 'reverent', emo2: 'attentive', mix: [[10, 0], [16, 1]], gaze: [[0, [0, 0.3]], [20, [0.1, -0.1]]], dusty: 0.6})], dust: {who: 0, until: 34}, focus: null},
  // 16 "Later, Paul writes the promises were to Abraham and one Seed: Christ." (Galatians 3:16, interpretation, labelled in the picture)
  {id: 's16a_paul', frames: 42, light: 'RCAFT', set: 'pasture', desc: 'Afternoon: the line of small lights is back along the ridge; a scroll unrolls in the sky: PAUL, IN GALATIANS / SEE GALATIANS 3:16',
    cam: {pos: [[0, [4.2, 1.9, 9.5]], [42, [4.0, 2.3, 8.4]]], look: [[0, [2.6, 9, -50]], [42, [2.6, 13, -50]]], fov: 44},
    pas: PAS({glow: 0, name: 1, scat: 0.4, lights: 1, print: true, scrollK: [[4, 0], [26, 1]], scrollP: [3.6, 27, -50], scrollS: 6.2}), cast: [], focus: null},
  {id: 's16b_seed', frames: 43, light: 'RCAFT', set: 'pasture', desc: 'Pushing in: apart from the line of lights and high above it, one light kindles and grows brighter than all the rest; the ridge lights stay along the bottom, the scroll above',
    cam: {pos: [[0, [4.0, 2.3, 8.4]], [43, [3.8, 2.8, 7.0]]], look: [[0, [2.6, 13, -50]], [43, [1.7, 13.5, -50]]], fov: [[0, 44], [43, 38]]},
    pas: PAS({glow: 0, name: 1, scat: 0.4, lights: 1, seed: [[2, 0], [36, 0.85]], scrollK: 1, scrollP: [[0, [3.6, 27, -50]], [43, [1.9, 25.5, -50]]], scrollS: [[0, 6.2], [43, 5.2]]}), cast: [], focus: null},
  {id: 's16c_christ', frames: 42, light: 'RCAFT', set: 'pasture', desc: 'Sky over the ridge: the one bright light above the many small ones, under the scroll that names Paul and Galatians. No figure',
    cam: {pos: [[0, [3.8, 2.8, 7.0]], [42, [3.7, 3.0, 6.2]]], look: [[0, [1.7, 13.5, -50]], [42, [1.7, 13.9, -50]]], fov: [[0, 38], [42, 36]]},
    pas: PAS({glow: 0, name: 1, scat: 0.4, lights: 1, seed: [[0, 0.85], [30, 1]], scrollK: 1, scrollP: [1.9, 25.5, -50], scrollS: 5.2}), cast: [], focus: null},
  // 17 "The man who hit the dust as Abram gets up Abraham." LAST IMAGE (his rising is inferred)
  {id: 's17a_getsup', frames: 46, light: 'RCAFT', set: 'pasture', desc: 'Low, from the patch of flattened dusty grass with his face-print still in it: beyond it he pushes up off the ground by the name board, gets onto his knees, then stands to his full height and brushes the dust out of his beard',
    cam: {pos: [[0, [0.75, 0.3, 1.9]], [46, [0.65, 0.4, 2.3]]], look: [[0, [-0.75, 0.6, -1.4]], [14, [-0.75, 0.8, -1.4]], [36, [-0.8, 1.22, -1.5]]], fov: 50},
    pas: PAS({glow: 0, name: 1, scat: 0.5, lights: 1, print: true}),
    cast: [A('abram', BP, {rot: 0.5, pose: 'prone', pose2: 'stand', poseT: [[0, 0], [13, 0], [14, 1]], up: [[0, 0.55], [12, 1]], down: [[14, 1], [17, 1], [34, 0]], emo: 'attentive', emo2: 'compassion', mix: [[34, 0], [39, 1]], arms: 'down', armTo: 'brush', armT: [[34, 0], [40, 1], [43, 0.7], [46, 1]], gaze: [[0, [0.2, 0.5]], [32, [0.2, 0]]], dusty: [[0, 1], [46, 0.75]], headPitch: [[14, 0.08], [32, 0]]})], focus: null},
  {id: 's17b_abraham', frames: 47, light: 'RCAFT', set: 'pasture', desc: 'He sets his hand on the top of the board: ABRAHAM, the two new letters still gold; his staff beside it, the ridge lights behind',
    cam: {pos: [[0, [-0.2, 0.95, 3.7]], [47, [-0.3, 1.05, 3.1]]], look: [[0, [-0.55, 1.12, -1.8]], [47, [-0.6, 1.16, -1.8]]], fov: 46},
    pas: PAS({glow: 0, name: 1, scat: 0.5, lights: 1, print: true}),
    cast: [A('abram', BP, {rot: 0.5, emo: 'compassion', arms: 'down', armTo: 'rest', armT: [[4, 0], [20, 1]], holds: 'rest', gaze: [[0, [0.2, 0]], [14, [0.7, 0.3]], [34, [0.2, -0.2]]], dusty: 0.7})], focus: null},
  // 18 "Would you have laughed?" hold, then pull back; the comment question holds to the last frame
  {id: 's18_question', frames: 102, light: 'RCAFT', set: 'pasture', arrive: false, desc: 'His dusty, half-smiling face, eyes going up to the sky; then a slow pull back and up: the old man with his hand on his new name, the staff, the flock drifting back, the lights along the ridge. The comment question holds over the sky',
    cam: {pos: [[0, [-1.0, 1.45, 0.9]], [34, [-0.95, 1.5, 1.3]], [102, [-0.5, 2.0, 6.2]]], look: [[0, [-1.3, 1.3, -1.7]], [34, [-1.28, 1.25, -1.7]], [102, [-0.6, 2.9, -1.9]]], fov: [[0, 38], [34, 38], [102, 46]]},
    pas: PAS({glow: 0, name: 1, scat: [[0, 0.5], [102, 0.4]], calm: true, lights: 1, print: true}),
    cast: [A('abram', BP, {rot: 0.5, emo: 'compassion', emo2: 'love', mix: [[60, 0], [70, 1]], arms: 'rest', holds: 'rest', gaze: [[0, [0.2, -0.2]], [22, [0.1, -0.8]], [70, [0.1, -0.8]], [90, [0, 0]]], headPitch: [[10, 0], [26, -0.08]], dusty: 0.7})], focus: null},
];
const shots: Shot[] = raw.map((s) => ({xin: 6, ...s, cine: {hand: 0.03, ...(s.cine ?? {})}, rig: 'card' as const}));

export const Q103: Episode = {id: 'q103', shots, mouth: mouth as any, shapes: shapes as any};

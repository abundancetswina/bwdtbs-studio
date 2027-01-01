import {Episode, Shot, Act, V3} from '../Engine';
import {R_CITY, R_MARK} from '../../rc/Ridge';
import mouth0 from './q107_mouth.json';
import shapes0 from './q107_shapes.json';

// q107 He Haggled With God. God Never Said No. (Genesis 18:16-33), 1 Jan 2027. RC card look, Old Testament lane, biblical world only.
// Script work/q107/script.md with the Bible checker's fixes: the 17 voiced lines of q107_lines.json. Free Kokoro voices (narr_rc,
// abram, god). Timings fit episodes/q107_segs.json (30 fps, 1620 frames = 54.0 s; the voice ends at 52.98 s).
// Set `ridge` (rc/Ridge.tsx, new): the bare ridge east of Mamre, the plain of the Jordan far below with Sodom small on it.
// All the cameras that show the city look EAST (+z); there screen right is -x: the LORD's light stands to the right of Abraham,
// the city and the chalk "what if" graphics hang far off to his left.
// PICTURE RULES FROM THE BIBLE CHECK: (1) "the men" (18:16, 22) are never cards and never counted: one small hazy cluster of hooded
// cloaks seen from behind (`men` / `menP`), never lit, never facing us; on line 4 the light stands clearly apart from them. (2) The
// LORD's lines (4, 8, 13) are VOICE + LIGHT ONLY: the shaft of light is in frame from the first frame of s04a, s08a and s13a, it is the
// biggest thing there, and Abraham is small, off-centre, turned to it, mouth shut. (3) Ring, ticks, numbers and figure-marks are
// chalk drawings under a chalk heading WHAT IF…?, the marks in a dotted box with a "?"; a narrated "Yes" is a tick. (4) Line 8:
// Abraham breathes out, relieved (s08a), then dares to raise a finger again (end of s08b); the light stays steady. (5) The outcry
// (line 4) is abstract dark lines rising over the city; nothing inside it is shown; no smoke, fire or glow; the last image has only
// window lamps coming on. (6) Line 16: a scroll HEBREWS · THE NEW TESTAMENT · LATER shows only the words already spoken and then
// the plain note "them = all who come to God through Jesus"; no push-in on the city or the ring; Jesus is not drawn. (7) Hook:
// Abraham takes a step TOWARD the light; he never walks off. "Market day" = his hands miming a pair of scales, nothing else.
const A = (who: string, p: any, o: any = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
const mouth = mouth0 as any, shapes = shapes0 as any;
const TOL = -Math.PI / 2, TOC = Math.PI / 2;           // facing the light (-x) / facing the path, the men and the city (+x)
const AN: V3 = [-0.04, 0, -1.85];                      // where he stands to see them go, a hand on his planted staff
const AC: V3 = [-1.25, 0, -1.95];                      // "came near": two steps toward the light
const AC2: V3 = [-1.42, 0, -1.97];                     // half a step nearer still (line 10)
const ST: V3 = [0.55, -1.75, 0.07];                   // the planted staff [x, z, tilt]
const GL: [number, number] = [-2.3, -2.1];             // the light on the ridge [x, z]
const CX = R_CITY[0], CZ = R_CITY[2];
// Abraham never speaks unless a shot says so: `shut` (a truly closed mouth) is the default, AT() is his own voiced lines
const AB = (p: any, o: any = {}) => A('abram', p, {rot: TOL, emo: 'attentive', shut: true, ...o});
const AT = (p: any, o: any = {}) => A('abram', p, {rot: TOL, emo: 'sad', talk: true, ...o});
const tag = (p: any, text: any, kind: 'clay' | 'gold' | 'stone' | 'paper' = 'clay', w = 0.56, h = 0.22, o: any = {}) => ({p, w, h, text, kind, ...o});
const R = (o: any = {}) => ({glow: 1.1, glowP: GL, wide: 1.15, ...o});
// the chalk column as it stands after n answers
const CH = (n: number, o: any = {}) => ({head: 1, nums: n, ticks: n, marks: [50, 50, 45, 40, 30, 20, 10][n], ring: n ? 1 : 0, ...o});
// a look point 100 m from `pos`: `left` degrees to the left of due east (+z; screen left is +x), `pitch` degrees up
const aim = (pos: V3, left: number, pitch: number): V3 => { const a = left * Math.PI / 180, b = pitch * Math.PI / 180; return [pos[0] + 100 * Math.sin(a) * Math.cos(b), pos[1] + 100 * Math.sin(b), pos[2] + 100 * Math.cos(a) * Math.cos(b)]; };
// a camera line from p0 to p1 over n frames, looking `left` / `pitch` (each a number or [start, end])
const east = (n: number, p0: V3, p1: V3, left: number | [number, number], pitch: number | [number, number]) => { const l = Array.isArray(left) ? left : [left, left], q = Array.isArray(pitch) ? pitch : [pitch, pitch]; return {pos: [[0, p0], [n, p1]] as [number, V3][], look: [[0, aim(p0, l[0], q[0])], [n, aim(p1, l[1], q[1])]] as [number, V3][]}; };

const raw: Shot[] = [
  // 1 "An old man won't go home. He's about to haggle with God." HOOK (flash-forward of verses 22-24)
  {id: 's01a_stays', frames: 40, light: 'RCLATE', set: 'ridge', arrive: false, desc: 'Hook, frame 0: the white-bearded old man, big in frame, is ALREADY mid-step toward a shaft of gold light at the right of the frame, staff in one hand, the other hand coming up palm-out like a man about to name a price. The shaft stands in the right third of the frame from the first frame; the camera pushes in fast. Wind in the dry grass (fix round: the men are not in this frame; they are in s03-s05)',
    cam: {pos: [[0, [-1.43, 1.5, -5.5]], [10, [-1.48, 1.47, -4.6]], [40, [-1.6, 1.45, -4.35]]], look: [[0, [-1.43, 1.15, -1.9]], [40, [-1.75, 1.2, -1.95]]], fov: 46},
    rdg: R({glow: [[0, 1.1], [40, 1.3]], wide: 1.3, shaftK: 1.8}),
    cast: [AB([[0, [-1.0, 0, -1.88]], [40, [-1.5, 0, -1.97]]], {lin: true, rot: -2.75, pose: 'walk', holds: 'staff', arms: 'price', armTo: 'host', armT: [[0, 0], [8, 0.25], [16, 0], [26, 0.25], [36, 0]], gaze: [0.8, -0.1], headPitch: [[0, 0.02], [30, -0.04]]})], focus: null},
  {id: 's01b_staff', frames: 22, xin: 3, light: 'RCLATE', set: 'ridge', desc: 'Second beat: he drives the staff down beside him, a hand on it; it plants in the dust with a big puff by his sandals and his knees give a little with the weight of it',
    cam: {pos: [[0, [0.17, 0.55, -5.0]], [22, [0.14, 0.58, -4.6]]], look: [[0, [0.12, 0.72, -1.8]], [22, [0.12, 0.7, -1.8]]], fov: 42},
    rdg: R({glow: 1.25, wide: 1.3, staff: ST, staffY: [[0, 0.4], [5, 0.36], [8, -0.03]], puff: [ST[0], ST[1], 8], puffK: 1.7}),
    cast: [AB(AN, {rot: TOC, arms: 'rest', holds: 'rest', down: [[6, 0], [9, 0.09], [15, 0]], gaze: [0.6, 0.5]})], focus: null},
  {id: 's01c_fifty', frames: 38, xin: 3, light: 'RCLATE', set: 'ridge', desc: 'Over the crest: far below on the plain a tiny walled city; a big chalk-white "50" SLAMS onto the sky above it, then a chalk heading WHAT IF…? The old man at the right edge, a spread hand going up, eyebrows raised',
    cam: {...east(38, [-0.8, 2.7, -7.4], [-0.8, 2.6, -6.6], 0, [-8, -8.5]), fov: [[0, 38], [38, 34]]},
    rdg: R({bold: 1, solo: [[3, 0], [10, 1]], head: [[10, 0], [17, 1]]}),
    cast: [AB(AC, {rot: TOC, arms: 'down', armTo: 'five', armT: [[0, 0.3], [9, 1]], emo: 'confident', gaze: [-0.8, -0.6], headPitch: [[0, 0], [10, -0.08]]})], focus: null},
  // 2 "You see, this is Genesis. He's Abraham, promised a great nation by God." (18:18)
  {id: 's02a_genesis', frames: 46, light: 'RCLATE', set: 'ridge', desc: 'Whip-pull back and up to a high wide, looking west: the old man small on the crest beside his planted staff, the shaft of light next to him, the pale footpath running back across the plateau to dark trees small on a far rise. A stone plaque in the air: GENESIS, THE FIRST BOOK OF THE BIBLE',
    cam: {pos: [[0, [-0.7, 1.8, 2.6]], [46, [0.9, 7.2, 15.5]]], look: [[0, [-1.3, 1.2, -2]], [46, [-1.3, 1.9, -14]]], fov: 50},
    rdg: R({staff: ST, trees: true}), signs: [{p: [[0, [0.2, 3.0, -3]], [46, [1.2, 6.0, -7]]] as any, w: 2.8, h: 1.25, text: 'GENESIS\nTHE FIRST BOOK\nOF THE BIBLE', kind: 'stone'}],
    cast: [AB(AC, {arms: 'heart', gaze: [-0.7, -0.2], headPitch: [[0, 0], [30, 0.08]]})], focus: null},
  {id: 's02b_abraham', frames: 40, light: 'RCLATE', set: 'ridge', desc: 'The old man on the crest, the light at his side: a clay name tag pops over him: ABRAHAM. He lays a hand on his chest and bows his head toward the light',
    cam: {pos: [[0, [0.15, 1.5, 1.5]], [40, [-0.05, 1.5, 1.05]]], look: [-1.45, 1.42, -1.95], fov: 38},
    rdg: R({staff: ST}), signs: [tag([[8, [-1.25, 1.74, -1.93]], [14, [-1.25, 1.9, -1.93]]], [[0, ''], [8, 'ABRAHAM']], 'clay', 0.62, 0.17)],
    cast: [AB(AC, {arms: 'down', armTo: 'heart', armT: [[10, 0], [22, 1]], emo2: 'reverent', mix: [[22, 0], [26, 1]], headPitch: [[14, 0], [28, 0.1]], gaze: [-0.7, 0]})], focus: null},
  {id: 's02c_nation', frames: 48, xin: 3, light: 'RCLATE', set: 'ridge', desc: 'Low angle: above his head a fan of small tents spreads out and up like a family tree, a great nation; he looks up at it, eyes wide, hands opening; then it fades',
    cam: {pos: [[0, [0.9, 0.9, 2.5]], [48, [0.6, 0.85, 2.1]]], look: [[0, [-1.3, 1.65, -1.95]], [48, [-1.3, 1.8, -1.95]]], fov: 50},
    rdg: R({staff: ST, nationP: [-1.25, 2.82, -1.95], nation: [[2, 0], [30, 1]], nationA: [[0, 0], [3, 1], [38, 1], [47, 0]]}),
    cast: [AB(AC, {arms: 'heart', armTo: 'open', armT: [[14, 0], [26, 1]], emo2: 'wide', mix: [[12, 0], [16, 1]], gaze: [[0, [-0.5, 0]], [9, [-0.2, -1]]], headPitch: [[0, 0.06], [11, -0.1]]})], focus: null},
  // 3 "He's walking his guests out. Far below on the plain lies Sodom." (18:16; the plain from 13:12)
  {id: 's03a_walk', frames: 38, light: 'RCLATE', set: 'ridge', desc: 'A minute earlier, side-on across the plateau path: the old man walks his guests out, staff in one hand, the other showing the way like a host at his gate. Just ahead of him the hooded cloaks of the men, half out of frame in their own dust',
    cam: {pos: [[0, [4.7, 1.35, -12.1]], [38, [4.3, 1.4, -10.0]]], look: [[0, [-0.9, 1.05, -11.5]], [38, [-0.9, 1.05, -9.2]]], fov: 56},
    rdg: {menP: [[0, [-0.25, 0, -10.1]], [38, [-0.1, 0, -7.8]]] as any},
    cast: [AB([[0, [-0.95, 0, -12.5]], [38, [-0.78, 0, -10.2]]], {lin: true, rot: 0, pose: 'walk', holds: 'staff', arms: 'hold', armTo: 'host', armT: [[6, 0], [16, 1], [30, 1], [38, 0.5]], emo: 'confident', gaze: [0.6, 0]})], focus: null},
  {id: 's03b_crest', frames: 32, light: 'RCLATE', set: 'ridge', desc: 'The camera rises over the crest past a stone waymarker, SODOM and an arrow down: the ground falls away, the cloaks going small down the path, and far below a wide hazy plain, fields, a river, one small walled city',
    cam: {pos: [[0, [1.5, 0.9, -4.9]], [32, [1.15, 2.9, -2.4]]], look: [[0, [2.1, 0.8, -0.5]], [32, aim([1.15, 2.9, -2.4], 0, -13)]], fov: 46},
    rdg: {marker: true, men: [[0, 12], [32, 15]]}, cast: [], focus: null},
  {id: 's03c_sodom', frames: 36, light: 'RCLATE', set: 'ridge', desc: 'Long slow push out over the edge toward the small city on the plain: pale walls and towers, flat roofs, palms, the road to its gate. Nothing else',
    cam: {pos: [[0, [1.5, 2.8, -1.6]], [36, [1.7, 2.7, 0.0]]], look: [[0, [CX, -43, CZ]], [36, [CX, -44, CZ]]], fov: [[0, 26], [36, 19]]},
    rdg: {}, cast: [], focus: null},
  // 4 God's voice (18:20) "…the outcry against Sodom and Gomorrah is great…" VOICE + LIGHT ONLY
  {id: 's04a_outcry', frames: 48, light: 'RCLATE', set: 'ridge', desc: 'Wide on the crest: a soft gold shaft of light gathers out of the sky in the middle of the frame, the biggest thing in it, pulsing with the voice. The old man small at the left, staff in hand, turned to it, bowing his head. Far to the right, small and hazy down the path, the cloaks walk on, their backs to us, the light nowhere near them',
    cam: {pos: [[0, [-4.6, 1.5, -11.8]], [48, [-4.3, 1.6, -10.9]]], look: [[0, [-1.9, 2.0, -2.1]], [48, [-1.9, 2.25, -2.1]]], fov: 50},
    rdg: R({glow: [[0, 0.2], [7, 1.15]], men: [[0, 19], [48, 21.5]]}),
    cast: [AB(AN, {holds: 'staff', arms: 'hold', emo2: 'wide', mix: [[8, 0], [12, 1]], gaze: [[0, [-0.3, 0]], [10, [0.8, -0.5]]], headPitch: [[8, 0], [14, -0.06], [28, -0.06], [42, 0.1]], down: [[28, 0], [42, 0.1]], lean: [[10, 0], [20, 0.3]]})], focus: null},
  {id: 's04b_lines', frames: 48, light: 'RCLATE', set: 'ridge', desc: 'The shaft of light close on the right of the frame; past it, far out over the plain, thin dark lines rise from above the small city into the sky like sound made visible. Nothing inside the city is shown',
    cam: {...east(48, [-2.0, 2.6, -4.6], [-1.95, 2.6, -4.0], 2.5, [-9.5, -9]), fov: [[0, 40], [48, 37]]},
    rdg: R({glow: 1.15, outcry: [[0, 0], [30, 1]]}), cast: [], focus: null},
  // 5 "The men walk on. Abraham stays, and steps closer." (18:22-23)
  {id: 's05a_walkon', frames: 26, light: 'RCLATE', set: 'ridge', desc: 'Low at the crest, looking down the path: the knot of hooded cloaks goes on down the shoulder of the ridge toward the plain, getting small in its own dust',
    cam: {pos: [[0, [0.2, 0.55, -1.4]], [26, [0.15, 0.62, -0.7]]], look: [[0, [-1.1, -3.0, 24]], [26, [-1.2, -3.4, 26]]], fov: 44},
    rdg: {men: [[0, 22], [26, 24.5]]}, cast: [], focus: null},
  {id: 's05b_stays', frames: 30, light: 'RCLATE', set: 'ridge', desc: 'From below the crest, looking back up: he does not follow. He drives his staff into the dust and stands, a hand on it, watching them go; then his eyes turn to the light gathering at his side',
    cam: {pos: [[0, [2.0, 0.75, 0.95]], [30, [1.75, 0.8, 0.6]]], look: [[0, [0.1, 1.0, -1.8]], [30, [0.05, 1.06, -1.8]]], fov: 46},
    rdg: R({glow: [[0, 0.9], [30, 1.2]], staff: ST, staffY: [[0, 0.34], [4, 0.3], [7, -0.03]], puff: [ST[0], ST[1], 7]}),
    cast: [AB(AN, {rot: TOC, arms: 'rest', holds: 'rest', down: [[5, 0], [8, 0.08], [14, 0]], gaze: [[0, [0.7, 0.3]], [16, [0.7, 0.3]], [24, [-0.9, -0.2]]], headYaw: [[16, 0], [24, -0.8]]})], focus: null},
  {id: 's05c_steps', frames: 34, xin: 3, light: 'RCLATE', set: 'ridge', desc: 'Low and side-on: he lets go of the staff, turns, and takes one step, then another, toward the shaft of light, into the edge of its gold pool; a hand comes up to his chest',
    cam: {pos: [[0, [-0.5, 0.55, -6.6]], [34, [-0.8, 0.6, -6.0]]], look: [[0, [-0.45, 0.95, -1.9]], [34, [-1.1, 1.0, -1.9]]], fov: 48},
    rdg: R({glow: [[0, 1.1], [34, 1.3]], staff: ST}),
    cast: [AB([[0, AN], [6, AN], [24, AC], [34, AC]], {lin: true, rot: [[0, TOC], [3, TOC], [4, TOL]], pose: 'stand', pose2: 'walk', poseT: [[0, 0], [5, 0], [6, 1], [24, 1], [25, 0]], arms: 'down', armTo: 'heart', armT: [[23, 0], [32, 1]], gaze: [0.8, -0.2]})], focus: null},
  // 6 Abraham (18:23) "Would You also destroy the righteous with the wicked?" lips move
  {id: 's06a_would', frames: 48, xin: 3, light: 'RCLATE', set: 'ridge', desc: 'Close on Abraham, speaking to the light at the left of the frame: brows up and pleading, the hand leaving his chest and opening toward it',
    cam: {pos: [[0, [-0.4, 1.5, 0.75]], [48, [-0.58, 1.5, 0.38]]], look: [[0, [-1.32, 1.3, -1.95]], [48, [-1.34, 1.32, -1.95]]], fov: 36},
    rdg: R({glow: 1.2, staff: ST}),
    cast: [AT(AC, {arms: 'heart', armTo: 'reach', armT: [[8, 0], [20, 1], [38, 1], [47, 0.5]], lean: [[8, 0], [20, 0.5]], gaze: [-0.7, -0.3], headPitch: [[0, 0.03], [14, -0.05]]})], focus: null},
  {id: 's06b_righteous', frames: 52, xin: 3, light: 'RCLATE', set: 'ridge', desc: 'Wider, from behind the crest: he swings round and throws an open hand out toward the small city far below on the left ("the righteous"), then turns back to the light with both hands open ("with the wicked?")',
    cam: {...east(52, [-0.7, 2.5, -6.4], [-0.8, 2.5, -5.8], -0.8, -17), fov: 44},
    rdg: R({glow: 1.2, staff: ST}),
    cast: [AT(AC, {rot: [[0, TOC], [21, TOC], [22, TOL]], arms: 'reach', armTo: 'open', armT: [[22, 0], [30, 1]], gaze: [[0, [-0.8, 0.3]], [20, [-0.8, 0.3]], [24, [0.8, -0.3]]], lean: [[0, 0.3], [22, 0.3], [30, 0.6]]})], focus: null},
  // 7 "His opening number: suppose fifty are righteous." (18:24, narrated)
  {id: 's07a_hand', frames: 38, xin: 3, light: 'RCLATE', set: 'ridge', desc: 'He rocks on his heels and holds up one spread hand, five fingers, like a man naming his opening price; the corner of his mouth goes up',
    cam: {pos: [[0, [-0.2, 1.35, -5.5]], [38, [-0.35, 1.4, -5.05]]], look: [[0, [-1.15, 1.35, -1.9]], [38, [-1.18, 1.38, -1.9]]], fov: 40},
    rdg: R({staff: ST}),
    cast: [AB(AC, {arms: 'heart', armTo: 'five', armT: [[6, 0], [16, 1]], emo2: 'confident', mix: [[14, 0], [18, 1]], down: [[4, 0], [8, 0.07], [14, 0]], headPitch: [[8, 0.04], [16, -0.06]], gaze: [0.8, -0.3]})], focus: null},
  {id: 's07b_fifty', frames: 44, xin: 3, light: 'RCLATE', set: 'ridge', desc: 'Over the crest to the far city: the chalk heading WHAT IF…? and under it a chalk "50" lands in the air above the city; beside it a dotted chalk box of fifty small figure-marks with a "?". The old man at the right keeps his five fingers up, then the hand sinks to his chest as he waits',
    cam: {...east(44, [-0.8, 2.65, -7.0], [-0.8, 2.6, -6.5], 0, -9.2), fov: 44},
    rdg: R({staff: ST, head: [[0, 0], [6, 1]], nums: [[5, 0], [12, 1]], marks: 0, bold: 1.5}),
    cast: [AB(AC, {rot: TOC, arms: 'five', armTo: 'heart', armT: [[24, 0], [36, 1]], emo: 'confident', emo2: 'anxious', mix: [[26, 0], [30, 1]], gaze: [[0, [-0.8, -0.8]], [24, [-0.8, -0.8]], [32, [0.7, -0.2]]], headPitch: -0.06})], focus: null},
  // 8 God's voice (18:26) "…I will spare all the place for their sakes." VOICE + LIGHT ONLY, steady and warm
  {id: 's08a_spare', frames: 30, light: 'RCLATE', set: 'ridge', desc: 'From below the crest, wide: the shaft of gold light stands against the western sky, the biggest thing in frame, pulsing gently with the voice. The old man small to the right of it, turned to it: his shoulders drop as he lets out a long breath, relieved',
    cam: {pos: [[0, [-1.2, 1.0, 5.7]], [30, [-1.3, 1.05, 5.1]]], look: [[0, [-2.0, 1.7, -2.1]], [30, [-2.0, 1.85, -2.1]]], fov: 46},
    rdg: R({glow: 1.1, staff: ST}),
    cast: [AB(AC, {emo: 'anxious', emo2: 'love', mix: [[12, 0], [15, 1]], arms: 'heart', armTo: 'down', armT: [[12, 0], [24, 1]], down: [[10, 0], [15, 0.08], [24, 0.02]], lean: [[10, 0], [16, -0.35], [26, 0]], gaze: [-0.8, -0.4], headPitch: [[10, -0.05], [18, 0.08]]})], focus: null},
  {id: 's08b_ring', frames: 52, light: 'RCLATE', set: 'ridge', desc: 'From far back on the plateau: the shaft of gold light fills the right of the frame and pulses with the voice; the old man small beside it, turned to it. Far off on the left a dotted gold ring draws itself round the small city and a chalk tick lands beside the "50". He glances at it, easy now; then his eyebrows pinch, and one finger creeps up again toward the light',
    cam: {...east(52, [-1.2, 3.5, -10.2], [-1.2, 3.4, -9.6], -3, [-9.5, -9.2]), fov: 50},
    rdg: R({glow: 1.0, shaftK: 1.8, staff: ST, ...CH(1, {ticks: [[26, 0], [32, 1]], ring: [[2, 0], [24, 1]], marks: 0, bold: 1.75}), pulse: [[24, 0], [28, 0.5], [42, 0]]}),
    cast: [AB(AC, {emo: 'love', emo2: 'anxious', mix: [[35, 0], [38, 1]], arms: 'down', armTo: 'finger', armT: [[39, 0], [49, 1]], gaze: [[0, [0.8, -0.5]], [26, [0.8, -0.5]], [29, [-0.9, 0]], [34, [-0.9, 0]], [37, [0.8, -0.4]]], headYaw: [[26, 0], [29, -0.8], [34, -0.8], [37, 0]], down: [[36, 0], [40, 0.05], [46, 0]]})], focus: null},
  // 9 "So: forty-five? Yes. Forty? Yes." (18:28-29, narrated; each Yes is a tick)
  {id: 's09a_45', frames: 34, light: 'RCEVE', set: 'ridge', desc: 'Fast count. His finger is up, half an apology on his face; he looks round at the sky: the "50" is struck through and "45" chalks in under it, the figure-marks drop to forty-five; a tick; he nods, the light pulses',
    cam: {...east(34, [-0.8, 2.6, -6.5], [-0.8, 2.6, -6.2], -1.2, [-8.8, -9.2]), fov: 46},
    rdg: R({staff: ST, ...CH(1, {nums: [[8, 1], [14, 2]], ticks: [[27, 1], [32, 2]], marks: 0, bold: 1.5}), pulse: [[26, 0], [29, 1], [34, 0.2]]}),
    cast: [AB(AC, {rot: [[0, TOL], [5, TOL], [6, TOC]], arms: 'finger', armTo: 'heart', armT: [[16, 0], [24, 1]], emo: 'anxious', emo2: 'love', mix: [[29, 0], [31, 1]], gaze: [[0, [0.8, -0.3]], [5, [0.8, -0.3]], [7, [-0.8, -0.7]]], headPitch: [[26, -0.04], [30, 0.08], [34, 0]]})], focus: null},
  {id: 's09b_40', frames: 34, light: 'RCEVE', set: 'ridge', desc: 'Close on the chalk column in the sky, tilting down it: "45" is struck through, "40" chalks in, a tick lands; the dotted box of figure-marks shrinks to forty',
    cam: {...east(34, [-0.6, 2.6, -4.0], [-0.6, 2.6, -3.6], 3.2, [1.2, -0.6]), fov: 30},
    rdg: R({...CH(2, {nums: [[3, 2], [9, 3]], ticks: [[17, 2], [22, 3]], marks: [[7, 45], [8, 40]]})}), cast: [], focus: null},
  // 10 Abraham (18:30) "Let not the Lord be angry, and I will speak…" lips move
  {id: 's10a_angry', frames: 42, light: 'RCEVE', set: 'ridge', desc: 'Low and close: he takes half a step nearer the light and bows, knees first, then his back, then his head, both palms pressed down and out, eyes turned up as he speaks',
    cam: {pos: [[0, [-0.6, 1.05, 1.0]], [42, [-0.75, 1.1, 0.65]]], look: [[0, [-1.38, 1.22, -1.97]], [42, [-1.5, 1.16, -1.97]]], fov: 40},
    rdg: R({glow: 1.2, staff: ST}),
    cast: [AT([[0, AC], [8, AC2], [42, AC2]], {lin: true, pose: 'stand', pose2: 'walk', poseT: [[0, 1], [8, 1], [9, 0]], arms: 'heart', armTo: 'calm', armT: [[5, 0], [15, 1]], down: [[7, 0], [13, 0.1]], tip: [[11, 0], [21, 0.16]], headPitch: [[15, 0], [23, 0.1]], gaze: [-0.6, -0.9]})], focus: null},
  {id: 's10b_speak', frames: 44, xin: 3, light: 'RCEVE', set: 'ridge', desc: 'From beside the light, gold dust drifting across the lens: he straightens out of the bow and dares one raised finger on "and I will speak"',
    cam: {pos: [[0, [-3.1, 1.45, 0.25]], [44, [-2.9, 1.5, 0.0]]], look: [[0, [-1.42, 1.3, -1.97]], [44, [-1.42, 1.34, -1.97]]], fov: 38},
    rdg: R({glow: 1.1, staff: ST}),
    cast: [AT(AC2, {rot: -1.2, emo2: 'attentive', mix: [[16, 0], [20, 1]], arms: 'calm', armTo: 'finger', armT: [[14, 0], [23, 1]], down: [[0, 0.1], [12, 0]], tip: [[0, 0.16], [12, 0]], headPitch: [[0, 0.1], [12, -0.02]], gaze: [-0.5, -0.6]})], focus: null},
  // 11 "Thirty? Yes. Twenty? Yes. He bargains like it's market day." (18:30-31, narrated)
  {id: 's11a_count', frames: 46, light: 'RCEVE', set: 'ridge', desc: 'The chalk column grows down the sky: "30", a tick; "20", a tick; the figure-marks thin out. Each time the old man puts a finger up to the light first, then looks round to see the answer land',
    cam: {...east(46, [-0.8, 2.6, -6.6], [-0.8, 2.55, -6.25], -1, [-8.6, -9.6]), fov: 46},
    rdg: R({staff: ST, ...CH(3, {nums: [[4, 3], [10, 4], [22, 4], [28, 5]], ticks: [[13, 3], [18, 4], [35, 4], [40, 5]], marks: 0, bold: 1.5}), pulse: [[12, 0], [15, 1], [22, 0], [34, 0], [37, 1], [46, 0.2]]}),
    cast: [AB(AC, {rot: [[0, TOL], [11, TOL], [12, TOC], [19, TOC], [20, TOL], [32, TOL], [33, TOC]], arms: 'heart', armTo: 'finger', armT: [[0, 0.3], [4, 1], [12, 1], [17, 0], [19, 0], [23, 1], [33, 1], [39, 0]], emo: 'anxious', gaze: [[0, [0.8, -0.3]], [11, [0.8, -0.3]], [13, [-0.8, -0.7]], [19, [-0.8, -0.7]], [21, [0.8, -0.3]], [32, [0.8, -0.3]], [34, [-0.8, -0.7]]], headPitch: [[13, 0], [16, 0.07], [20, 0], [35, 0], [38, 0.07], [44, 0]]})], focus: null},
  {id: 's11b_market', frames: 50, light: 'RCEVE', set: 'ridge', desc: 'One comic beat: his two hands weigh the empty air like the pans of a scale, up and down, up and down, eyebrows working, head tipping with them. The light at the left of the frame stays steady and patient',
    cam: {pos: [[0, [-0.9, 1.35, 2.3]], [50, [-1.05, 1.4, 1.9]]], look: [[0, [-1.6, 1.3, -1.97]], [50, [-1.62, 1.32, -1.97]]], fov: 44},
    rdg: R({glow: 1.1, staff: ST}),
    cast: [AB(AC, {arms: 'scaleA', armTo: 'scaleB', armT: [[4, 0], [11, 1], [18, 0], [25, 1], [32, 0], [39, 1], [46, 0.5]], lean: [[4, 0.5], [11, -0.5], [18, 0.5], [25, -0.5], [32, 0.5], [39, -0.5], [46, 0]], emo: 'confident', emo2: 'attentive', mix: [[0, 0], [10, 0], [11, 1], [24, 1], [25, 0], [38, 0], [39, 1]], headPitch: [[4, 0.05], [11, -0.04], [18, 0.05], [25, -0.04], [32, 0.05], [39, -0.04]], gaze: [[4, [-0.6, 0.5]], [11, [0.6, 0.5]], [18, [-0.6, 0.5]], [25, [0.6, 0.5]], [32, [-0.6, 0.5]], [39, [0.6, 0.5]], [46, [-0.7, -0.3]]]})], focus: null},
  // 12 Abraham (18:32) "…I will speak but once more: Suppose ten should be found there?" lips move
  {id: 's12a_once', frames: 54, xin: 3, light: 'RCEVE', set: 'ridge', desc: 'Tight on his face as he speaks; on "once more" one finger comes up beside his head and he leans in',
    cam: {pos: [[0, [-0.75, 1.5, 0.4]], [54, [-0.85, 1.5, 0.12]]], look: [[0, [-1.58, 1.38, -1.97]], [54, [-1.6, 1.4, -1.97]]], fov: 42},
    rdg: R({glow: 1.2, staff: ST}),
    cast: [AT(AC2, {arms: 'heart', armTo: 'finger', armT: [[25, 0], [33, 1]], gaze: [-0.6, -0.5], headPitch: [[0, 0.04], [30, -0.04]], lean: [[24, 0], [34, 0.4]]})], focus: null},
  {id: 's12b_ten', frames: 62, xin: 3, light: 'RCEVE', set: 'ridge', desc: 'Wider, the shaft of light beside him: on "ten" the one finger becomes both hands held up and open, all ten fingers spread; he leans toward the light, then holds his breath',
    cam: {pos: [[0, [-1.9, 1.3, 1.35]], [62, [-1.75, 1.35, 0.95]]], look: [[0, [-1.45, 1.25, -1.97]], [62, [-1.45, 1.28, -1.97]]], fov: 44},
    rdg: R({glow: 1.15, staff: ST}),
    cast: [AT(AC2, {rot: -1.3, arms: 'finger', armTo: 'ten', armT: [[10, 0], [18, 1]], lean: [[10, 0.3], [20, 0.6], [56, 0.6], [62, 0.3]], down: [[40, 0], [50, 0.05]], gaze: [-0.3, -0.7], headPitch: [[0, -0.03], [50, -0.06]], emo2: 'anxious', mix: [[55, 0], [58, 1]]})], focus: null},
  // 13 God's voice (18:32) "I will not destroy it for the sake of ten." VOICE + LIGHT ONLY
  {id: 's13a_not', frames: 44, light: 'RCEVE', set: 'ridge', desc: 'Low and wide: the shaft of light fills the middle of the frame against the evening sky, pulsing with the voice. The old man small at its left, his ten fingers still up; the hands come slowly down to his chest and he bows, knees, back, head',
    cam: {pos: [[0, [-0.4, 0.9, -9.9]], [44, [-0.5, 1.0, -9.1]]], look: [[0, [-2.0, 1.8, -2.1]], [44, [-2.0, 2.0, -2.1]]], fov: 46},
    rdg: R({glow: 1.25, staff: ST, ...CH(5), chalkA: 0}),
    cast: [AB(AC2, {arms: 'ten', armTo: 'heart', armT: [[8, 0], [26, 1]], down: [[22, 0], [34, 0.12]], tip: [[26, 0], [38, 0.14]], headPitch: [[28, 0], [40, 0.12]], emo: 'anxious', emo2: 'reverent', mix: [[24, 0], [28, 1]], gaze: [0.7, -0.6]})], focus: null},
  {id: 's13b_ten', frames: 48, light: 'RCEVE', set: 'ridge', desc: 'The foot of the chalk column, just above the small city: "20" is struck through, "10" chalks in, a tick lands; only ten figure-marks are left in the dotted box. The dotted gold ring still holds round the city',
    cam: {...east(48, [-0.3, 2.6, -1.6], [-0.3, 2.55, -1.0], 2, [-11.3, -11.5]), fov: [[0, 32], [48, 29]]},
    rdg: R({...CH(5, {nums: [[21, 5], [27, 6]], ticks: [[31, 5], [36, 6]], marks: [[25, 20], [26, 10]]}), pulse: [[30, 0], [33, 1], [44, 0.3]]}), cast: [], focus: null},
  // 14 "Wait. Six asks. Six yeses. Not one no?"
  {id: 's14a_wait', frames: 52, light: 'RCEVE', set: 'ridge', arrive: false, desc: 'Snap in on the whole chalk column in the sky: 50, 45, 40, 30, 20, 10. The numbers swell one after another down the column; then the six ticks flash one after another',
    cam: {pos: [[0, [-0.6, 2.7, -5.5]], [8, [-0.4, 2.6, -1.4]], [52, [-0.4, 2.6, -1.0]]], look: [[0, aim([-0.6, 2.7, -5.5], 3, -2.6)], [8, aim([-0.4, 2.6, -1.4], 3, -2.6)], [52, aim([-0.4, 2.6, -1.0], 3, -2.8)]], fov: [[0, 46], [8, 35], [52, 34]]},
    rdg: R({...CH(6), bump: [[13, 0], [29, 6]], flash: [[32, 0], [50, 6]]}), cast: [], focus: null},
  {id: 's14b_fingers', frames: 26, xin: 3, light: 'RCEVE', set: 'ridge', desc: 'The old man stares at his own ten spread fingers, one hand, then the other, then up at the light; a gold question mark pops over his head',
    cam: {pos: [[0, [-0.3, 1.5, 1.2]], [26, [-0.45, 1.5, 0.9]]], look: [[0, [-1.7, 1.55, -1.97]], [26, [-1.72, 1.57, -1.97]]], fov: 40},
    rdg: R({staff: ST}), signs: [tag([[3, [-1.42, 1.8, -1.95]], [9, [-1.42, 2.02, -1.95]]], [[0, ''], [3, '?']], 'gold', 0.2, 0.26)],
    cast: [AB(AC2, {arms: 'ten', emo: 'wide', gaze: [[0, [-0.6, 0.5]], [8, [0.6, 0.5]], [17, [-0.5, -0.8]]], headPitch: [[0, 0.08], [13, 0.08], [20, -0.06]], lean: [[0, -0.2], [8, 0.2], [17, 0]]})], focus: null},
  // 15 "Centuries later, the Bible says of Jesus, God the Son:" a labelled scroll; no figure of Jesus
  {id: 's15a_later', frames: 46, xin: 3, light: 'RCEVE', set: 'ridge', desc: 'Wide from far back on the plateau as the evening deepens: the old man stands between the shaft of light on his right and the small far city on his left. The camera rises; the chalk numbers fade from the sky and his ten fingers come slowly down to his chest. (No scroll yet.)',
    cam: {...east(46, [-0.9, 3.3, -11.4], [-0.85, 4.6, -12.8], -1.5, [-9.5, -13.2]), fov: 44},
    rdg: R({glow: 1.0, staff: ST, ...CH(6, {chalkA: [[0, 1], [32, 0]]}), ringA: 0.9}),
    cast: [AB(AC2, {arms: 'ten', armTo: 'heart', armT: [[6, 0], [30, 1]], headPitch: [[16, 0], [36, 0.1]], down: [[26, 0], [40, 0.06]], gaze: [0.7, 0]})], focus: null},
  {id: 's15b_son', frames: 52, light: 'RCEVE', set: 'ridge', desc: 'Nearer and rising a little; late in the shot the scene dims and a scroll unrolls across the top of the frame: HEBREWS · THE NEW TESTAMENT · LATER. Under it the old man, a hand on his chest, lifts his face from the light to the sky; the light at his right, the small city far off at his left',
    cam: {...east(52, [-0.9, 3.6, -10.1], [-1.0, 3.7, -9.4], -2.2, -14.2), fov: 48},
    rdg: R({glow: [[0, 1.0], [36, 1.0], [49, 1.6]], staff: ST, ring: 1, ringA: 0.9, dim: [[36, 0], [49, 0.5]], scrollK: [[38, 0], [49, 1]], scrollY: 0.46, verse: 0}),
    cast: [AB(AC2, {arms: 'heart', armTo: 'open', armT: [[26, 0], [40, 1]], headPitch: [[0, 0.1], [20, 0.1], [34, -0.08]], gaze: [[0, [0.7, 0]], [20, [0.7, 0]], [34, [0.2, -1]]]})], focus: null},
  // 16 "…He always lives to make intercession for them." (Hebrews 7:25) whole words, only after they are spoken; then the plain note
  {id: 's16_lives', frames: 116, xin: 2, light: 'RCEVE', set: 'ridge', desc: 'The same frame, drifting slowly sideways (no push toward the city): on the scroll the verse writes itself in whole words as they are spoken, and with its last word a plain note appears under it and stays for 1.7 s: them = all who come to God through Jesus. Below, dimmed, the old man stands between the light and the far city and bows his head',
    cam: {...east(116, [-1.0, 3.7, -9.4], [-0.5, 3.85, -9.55], [-2.2, -4.0], -14.2), fov: 48},
    rdg: R({glow: 1.6, staff: ST, ring: 1, ringA: 0.9, dim: 0.5, scrollK: 1, scrollY: 0.46, verse: [[0, 0], [7, 1], [18, 2], [28, 3], [33, 4], [38, 5], [54, 6], [59, 7], [67, 8]], note: [[65, 0], [66, 1]]}),
    cast: [AB(AC2, {arms: 'open', armTo: 'heart', armT: [[8, 0], [24, 1]], headPitch: [[0, -0.08], [30, -0.06], [58, 0.1], [84, 0.1], [100, -0.06]], down: [[44, 0], [60, 0.1], [86, 0.1], [100, 0]], gaze: [[0, [0.2, -1]], [30, [0.2, -1]], [44, [0.7, 0.2]], [86, [0.7, 0.2]], [100, [0.8, -0.5]]]})], focus: null},
  // 17 "And on the ridge, the old man finally turns for home." (18:33) LAST IMAGE
  {id: 's17a_lifts', frames: 22, cut: true, light: 'RCBLUE', set: 'ridge', desc: 'Dusk, first stars, the hook\'s angle: the shaft of light lifts off the ridge and is gone; the old man, big in frame, watches it go up, then lets his hand fall from his chest',
    cam: {pos: [[0, [0.4, 1.35, -5.7]], [22, [0.3, 1.4, -5.3]]], look: [[0, [-1.35, 1.5, -1.95]], [22, [-1.5, 1.7, -1.95]]], fov: 50},
    rdg: R({staff: ST, glow: [[0, 1.1], [18, 0.4]], lift: [[1, 0], [19, 1]], ring: 1, ringA: 0.6, lamps: [[0, 0.2], [22, 0.4]]}),
    cast: [AB(AC2, {arms: 'heart', armTo: 'down', armT: [[12, 0], [21, 1]], gaze: [[0, [0.8, -0.2]], [16, [0.7, -1]]], headPitch: [[2, 0], [16, -0.12]]})], focus: null},
  {id: 's17b_turns', frames: 30, xin: 3, light: 'RCBLUE', set: 'ridge', desc: 'From behind the crest: he turns at last, walks the two steps back to his staff, lays a hand on it and pulls it out of the dust with a puff. Far beyond him the first lamps are coming on in the small city; the dotted gold ring is fading',
    cam: {...east(30, [0.15, 2.5, -6.7], [0.1, 2.5, -6.2], -3, -17.5), fov: 50},
    rdg: {staff: ST, staffY: [[18, -0.03], [24, 0.2]], puff: [ST[0], ST[1], 18], puffK: 1.6, ring: 1, ringA: [[0, 0.45], [26, 0]], lamps: [[0, 0.4], [30, 0.7]]},
    cast: [AB([[0, AC2], [3, AC2], [13, AN], [30, AN]], {lin: true, rot: [[0, TOL], [2, TOL], [3, TOC]], pose: 'stand', pose2: 'walk', poseT: [[0, 0], [3, 0], [4, 1], [13, 1], [14, 0]], holds: 'rest', arms: 'down', armTo: 'rest', armT: [[12, 0], [17, 1]], down: [[17, 0], [20, 0.08], [25, 0]], gaze: [[0, [-0.7, 0]], [24, [-0.7, 0]], [28, [-0.9, 0.4]]]})], focus: null},
  {id: 's17c_home', frames: 28, xin: 3, light: 'RCBLUE', set: 'ridge', desc: 'LAST IMAGE: staff in hand, the old man walks toward us up the path for home, the camera backing away before him; one look back over his shoulder. Behind him, far down on the darkening plain, the lamps of the small city come on one by one; the ring is gone; stars',
    cam: {...east(28, [0.3, 2.5, -6.4], [0.38, 2.55, -7.3], -0.5, [-17.5, -16]), fov: [[0, 46], [28, 36]]},
    rdg: {lamps: [[0, 0.7], [22, 1]]},
    cast: [AB([[0, [-0.04, 0, -1.95]], [28, [-0.08, 0, -3.05]]], {lin: true, rot: -3.0, pose: 'walk', holds: 'staff', arms: 'hold', emo: 'compassion', gaze: [[0, [0, 0.2]], [7, [0, 0.2]], [11, [-0.9, 0]], [17, [-0.9, 0]], [21, [0, 0.1]]], headYaw: [[7, 0], [11, -0.9], [17, -0.9], [21, 0]]})], focus: null},
];
const shots: Shot[] = raw.map((s) => ({xin: 6, ...s, cine: {hand: 0.03, ...(s.cine ?? {})}, rig: 'card' as const}));
void R_MARK; void CX;

export const Q107: Episode = {id: 'q107', shots, mouth: mouth as any, shapes: shapes as any};

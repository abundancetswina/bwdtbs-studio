import {Episode, Shot, Act, V3} from '../Engine';
import {hillY, onHill} from '../../rc/hill';
import mouth from './q108_mouth.json';
import shapes from './q108_shapes.json';

// q108 Clean Hands? Jesus Looks at the Heart. (Matthew 5:27-30), 1 Jan 2027. RC card look, gospel lane, biblical world only.
// Voiced lines: work/q108/lines.json (14 lines; narr_rc + jesus). Timings: episodes/q108_segs.json (30 fps). The voice ends at
// 50.08 s; the cut is 1560 frames = 52.0 s (the question card holds over the tail).
// Jesus speaks only line 5 (Matthew 5:28), line 8 (Matthew 5:29a) and line 13 (Matthew 5:8); His mouth moves only in s05a, s05b,
// s08a, s08c, s13a and s13b. Everyone else has `shut` in every shot.
// Bible-check picture rules: (1) the man with clean hands is OUR picture: the camera-fixed label A PICTURE is up in every shot he,
// the weed or the lane is in; he is never badged, never named and never in a frame with Jesus; no Pharisee and no woman anywhere.
// (2) The slab is carved with exactly ‘You shall not commit adultery.’; it is not in frame before line 3; the chalk tick lands on
// the plaster BESIDE it. (3) Line 8 stays on Jesus' face and the listeners; no harm is shown or suggested anywhere: line 9 is a
// whole hand, line 10 is eyes gently shut and hands behind his back, line 11 is a cord let go and a weed pulled up. (4) The lit
// doorway is always empty. (5) Jesus is seated, never from behind; line 12 is an ordinary teaching gesture toward the people in
// front of Him, mouth shut. (6) Line 13: light only, never a figure.
const A = (who: string, p: any, o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
const H = onHill;
const SG = 'sitg' as any, ATT = 'attentive' as any, WIDE = 'wide' as any, BACK = 'back' as any;
// ---------- labels fixed to the camera (rc/Temple.tsx TplTags) ----------
const PICT = {t: 'A PICTURE', u: -0.5, v: 0.88, w: 0.36, h: 0.2};
const PIC = {tags: [PICT]};
const SERMON = {t: "MATTHEW'S GOSPEL\nTHE SERMON ON THE MOUNT", u: 0, v: 0.78, w: 0.66, h: 0.2};
const KNEW = {t: 'THE COMMAND THEY KNEW', u: 0, v: 0.82, w: 0.62, h: 0.13};
const PLAIN = {t: 'IN PLAIN WORDS', u: 0.24, v: 0.7, w: 0.46, h: 0.17};
const HOW = {t: 'HOW THESE WORDS\nARE UNDERSTOOD', u: 0, v: 0.727, w: 0.6, h: 0.24};
const HOW2 = {t: 'HOW THESE WORDS\nARE UNDERSTOOD:', u: 0, v: 0.727, w: 0.6, h: 0.24};
const STRONG = {t: 'STRONG WORDS,\nDEADLY SERIOUS POINT', u: 0, v: 0.546, w: 0.72, h: 0.22, kind: 'clay' as const};
const REST = {t: "THE REST OF THE BIBLE:\nA CLEAN HEART IS GOD'S GIFT", u: 0, v: 0.715, w: 0.8, h: 0.24};
const EARLIER = {t: 'EARLIER IN THE SAME SERMON', u: 0, v: 0.82, w: 0.7, h: 0.12};
// ---------- the hillside (same rock, same card as q100-q106; mid-afternoon light this time) ----------
const JP: V3 = [0, hillY(0, -13.2) + 0.14, -13.2];
const JH = JP[1] + 1.08;
const JS = (o: Partial<Act> = {}) => A('jesus', JP, {pose: 'sit', emo: 'compassion', ...o});
const F4: [string, number, number][] = [['peter', -0.72, -12.1], ['john', 0.72, -12.0], ['andrew', -0.36, -11.0], ['james', 0.36, -10.9]];
const FISH = (ov: Record<string, Partial<Act>> = {}, base: Partial<Act> = {}): Act[] => F4.map(([w, x, z], i) =>
  A(w, H(x, z), {pose: SG, emo: ATT, shut: true, gaze: [(-x) * 0.25, -0.5], headPitch: -0.1, fo: i * 9, ...base, ...(ov[w] ?? {})}));
const SEATS: [string, number, number][] = [
  ['crowd1', -1.2, -9.4], ['crowd2', 1.2, -9.4], ['crowd5', 2.9, -9.2], ['crowd8', -2.6, -9.3],
  ['crowd3', -2.2, -8.0], ['crowd4', -0.75, -8.0], ['crowd9', 0.8, -8.0], ['crowd7', 2.2, -7.9], ['crowd10', -3.3, -7.7], ['crowd13', 3.3, -7.8],
  ['crowd6', -1.3, -6.6], ['crowd11', 1.4, -6.6], ['crowd14', -2.9, -6.4], ['man2', 3.0, -6.5],
  ['man1', -2.0, -5.2], ['woman', -0.7, -5.2], ['crowd12', 0.8, -5.2],
];
const CROWD = (ov: Record<string, Partial<Act>> = {}, only?: string[], base: (i: number) => Partial<Act> = () => ({})): Act[] => SEATS.filter(([w]) => !only || only.includes(w)).map(([w, x, z], i) =>
  A(w, H(x, z), {pose: SG, emo: i % 3 === 1 ? 'compassion' : ATT, shut: true, gaze: [(-x) * 0.12, -0.4], headPitch: -0.08, fo: i * 7, ...base(i), ...(ov[w] ?? {})}));
const DRESS = {dress: true};
// ---------- the man with clean hands (card `cleanman`; his big hands and the root are rc/Heart.tsx HrtProps) ----------
const MX = -0.6;
const M0: V3 = [MX, 0, -0.2];      // in the washing courtyard, left of the slab (which stays out of frame behind him)
const SX = (k: [number, V3][]): [number, V3][] => k.map(([f, p]) => [f, [p[0] + MX, p[1], p[2]]]); // camera keys written around x = 0, moved to where he stands
const MT: V3 = [3.35, 0, -2.05];   // under his chalk tick (the slab is high on the wall at x 1.55..2.75, y 1.66..2.38; the tick beside it at x 3.18, y 1.98)
const ML: V3 = [0.3, 0, 1.5];      // in the lane at dusk
const MAN = (p: any, o: Partial<Act> = {}) => A('cleanman', p, {arms: BACK, shut: true, smirk: 1, emo: 'confident', ...o} as any);
const LD: V3 = [-0.3, 0.72, 0.03], RD: V3 = [0.3, 0.72, 0.03]; // hands hanging at his sides (fingers down: roll = PI)
const PI = Math.PI;

const raw: Shot[] = [
  // 1 "A man holds up two spotless hands, sure he's kept the rule." HOOK
  {id: 's01_hook', frames: 110, light: 'RCDAY', set: 'wash', tpl: PIC,
    hrt: {hands: {at: M0, s: 0.86, splash: 1, l: [[0, [-0.19, 1.45, 0.6]], [3, [-0.2, 1.54, 0.7]], [7, [-0.19, 1.47, 0.6]], [44, [-0.19, 1.49, 0.6]], [62, [-0.5, 1.46, 0.5]], [84, [-0.36, 1.02, 0.16]], [110, [-0.33, 0.9, 0.12]]],
      r: [[0, [0.19, 1.45, 0.6]], [3, [0.2, 1.54, 0.7]], [7, [0.19, 1.47, 0.6]], [44, [0.19, 1.47, 0.6]], [62, [0.5, 1.46, 0.5]], [84, [0.36, 1.02, 0.16]], [110, [0.33, 0.9, 0.12]]],
      rollL: [[0, 0.25], [7, 0.1], [44, 0.16], [84, 1.2]], rollR: [[0, -0.25], [7, -0.1], [44, -0.16], [84, -1.2]], palmL: [[14, 1], [20, -1], [28, -1], [34, 1]], palmR: [[18, 1], [24, -1], [30, -1], [36, 1]],
      open: [[0, 0.8], [4, 1], [70, 1], [90, 0.55]], drip: [[0, 1], [70, 1], [100, 0.5]], shine: [[4, 0], [10, 1], [60, 1], [74, 0]]},
      root: {at: M0, y: 1.05, k: [[0, 0.5], [58, 0.5], [76, 1], [110, 1.18]], pulse: [[54, 0], [68, 1], [82, 0.45], [94, 1], [110, 0.6]]}},
    desc: 'HOOK, frame 0: low and close in a village washing courtyard (stone basin, water jar, cloths on a line): a man in a sunflower robe thrusts two freshly washed, dripping, spotless hands up at the camera, chin up, a proud closed smile between them; he flips them to show both sides. From f44 the camera pushes straight between the hands to his chest: a small dark root is drawn over his heart (by 2.5 s); it pulses, his smile slips and he glances down. Corner label: A PICTURE',
    cam: {pos: SX([[0, [0.1, 1.15, 1.35]], [44, [0.06, 1.16, 1.27]], [68, [0.03, 1.18, 1.12]], [110, [0.0, 1.18, 1.04]]]), look: SX([[0, [0, 1.38, -0.2]], [44, [0, 1.38, -0.2]], [68, [0.03, 1.09, -0.2]], [110, [0.03, 1.08, -0.2]]]), fov: [[0, 58], [44, 56], [68, 46], [110, 44]]}, arrive: 5,
    cast: [MAN(M0, {emo2: 'caught' as any, mix: [[72, 0], [78, 1]], smirk: [[0, 1], [68, 1], [84, -0.7]], gaze: [[0, [0, -0.3]], [62, [0, -0.3]], [78, [0.15, 0.9]]], headPitch: [[0, -0.12], [60, -0.12], [82, 0.14]], headYaw: [[0, -0.4], [22, 0.4], [44, 0], [110, 0.15]], lean: [[0, 0.5], [8, -0.3], [16, 0]]} as any)], focus: null},
  // 2 "On a hillside in Galilee, Jesus is teaching the crowd."
  {id: 's02a_hill', frames: 45, xin: 4, light: 'RCAFT', set: 'hill', gal: DRESS, tpl: {tags: [SERMON]},
    desc: 'Change of place: a Galilee hillside in afternoon light, seen from high beside the rock, swooping down over the seated crowds (His disciples close, the multitudes on the grass, faces turned up); a signpost GALILEE on the slope, the lake and boats beyond. Label: MATTHEW\'S GOSPEL / THE SERMON ON THE MOUNT',
    cam: {pos: [[0, [-4.6, 9.6, -18.4]], [45, [-2.6, 6.0, -15.4]]], look: [[0, [0, 2.2, -7.6]], [45, [0.2, 2.6, -8.8]]], fov: 48},
    signs: [{p: H(3.2, -4.0, 1.5), w: 1.3, h: 0.38, text: 'GALILEE', kind: 'wood'}],
    cast: [...FISH({}, {headPitch: [[0, -0.1], [24, -0.17], [45, -0.1]] as any}), ...CROWD({crowd9: {headYaw: [[6, 0], [22, -0.8], [40, 0]]}, crowd6: {headYaw: [[10, 0], [26, 0.7]]}})], focus: null},
  {id: 's02b_jesus', frames: 48, light: 'RCAFT', set: 'hill', gal: DRESS, scr: {fg: ['olive']},
    desc: 'Jesus seated on the rock, teaching, seen from low on the left through olive leaves: His hands open toward the people below as He looks across them; mouth closed (the narrator speaks); a wooden sign JESUS',
    cam: {pos: [[0, [-3.0, JH - 0.1, -9.9]], [48, [-2.2, JH - 0.3, -10.4]]], look: [[0, [0.1, JH - 0.4, -13.3]], [48, [0.1, JH - 0.4, -13.3]]], fov: 38},
    signs: [{p: [0.95, JH + 0.28, -13.6], w: 0.6, h: 0.2, text: 'JESUS', kind: 'wood'}],
    cast: [JS({shut: true, arms: 'down', armTo: 'toward' as any, armT: [[6, 0], [26, 1], [40, 0.6]], gaze: [[0, [-0.4, 0.4]], [48, [0.2, 0.4]]], headYaw: [[0, -0.4], [48, 0.2]], headPitch: [[14, 0], [30, 0.06]]})], focus: null},
  // 3 "They know this one of the Ten Commandments by heart." the slab; badge MATTHEW 5:27 (finish.json)
  {id: 's03a_slab', frames: 42, wipe: 3, light: 'RCDAY', set: 'wash', hrt: {bird: [[0, [3.5, 3.3, -2.2]], [13, [2.5, 2.47, -2.5]], [42, [2.5, 2.47, -2.5]]]}, tpl: {tags: [KNEW]},
    desc: 'A dark slate slab set in a plaster wall (the courtyard wall, nobody in frame), cut with pale letters, exactly: ‘You shall not commit adultery.’ The camera cranes down toward it past the stone basin and the cloths on the line; a sparrow lands on its frame. Label: THE COMMAND THEY KNEW',
    cam: {pos: [[0, [0.3, 1.0, 3.9]], [42, [1.3, 1.45, 2.6]]], look: [[0, [1.9, 1.75, -2.6]], [42, [2.1, 1.9, -2.6]]], fov: 46}, arrive: 8,
    cast: [], focus: null},
  {id: 's03b_words', frames: 42, wipe: 3, light: 'RCDAY', set: 'wash', hrt: {bird: [2.5, 2.47, -2.5]}, tpl: {tags: [KNEW]},
    desc: 'The slab head-on, slow push: the cut words sharp and whole; the sparrow hops on the frame above them',
    cam: {pos: [[0, [2.45, 1.75, 1.5]], [42, [2.2, 1.9, 0.95]]], look: [2.15, 2.0, -2.6], fov: 40}, arrive: 6,
    cast: [], focus: null},
  // 4 "Never done it. Clean hands. Tick." his thought; no badge
  {id: 's04_tick', frames: 59, wipe: 3, light: 'RCDAY', set: 'wash', tpl: PIC,
    hrt: {tick: [[44, 0], [47, 0.3], [53, 1]], hands: {at: MT, s: 0.8, chalk: true, l: [[0, LD], [24, LD], [32, [-0.36, 1.42, 0.16]], [40, [-0.36, 1.42, 0.16]], [44, [-0.26, 1.88, -0.45]], [47, [-0.14, 1.71, -0.45]], [53, [0.13, 2.04, -0.45]], [59, [-0.32, 1.55, 0.1]]],
      r: [[0, RD], [26, RD], [34, [0.36, 1.4, 0.16]], [59, [0.36, 1.36, 0.16]]], rollL: [[0, PI], [24, PI], [32, 0.15], [44, 0.1], [53, -0.2]], rollR: [[0, PI], [26, PI], [34, -0.15]], open: [[40, 1], [44, 0.35]], shine: [[30, 0], [36, 1], [42, 0]]}},
    desc: 'The man under the slab, which is set high in the wall: he shakes his head (never done it), holds up one clean palm and then the other (clean hands), then reaches up and chalks a big firm tick on the plaster BESIDE the cut words, never over them, and gives a small proud nod. Label: A PICTURE',
    cam: {pos: [[0, [2.85, 1.05, 1.75]], [59, [2.7, 1.15, 1.35]]], look: [[0, [2.6, 1.6, -2.6]], [59, [2.62, 1.62, -2.6]]], fov: 60}, arrive: 6,
    cast: [MAN(MT, {headYaw: [[4, 0], [8, -0.7], [13, 0.7], [18, -0.7], [23, 0], [42, -0.3], [59, 0]], gaze: [[0, [0, 0]], [40, [0, 0]], [44, [-0.3, -0.9]], [54, [0, -0.9]], [59, [0, 0]]], headPitch: [[40, 0], [45, -0.16], [53, -0.16], [56, 0.1], [59, -0.04]], smirk: [[0, 0.6], [30, 1]]} as any)], focus: null},
  // 5 Jesus (Matthew 5:28) "But I say to you that whoever looks at a woman to lust for her has already committed adultery with her in his heart."
  {id: 's05a_isay', frames: 60, wipe: 4, light: 'RCAFT', set: 'hill', gal: DRESS,
    desc: 'Jesus seated on the rock, front view from a little below, speaking calmly to the people in front of Him; one hand opens toward them as He speaks',
    cam: {pos: [[0, [0.7, JH - 0.35, -9.1]], [60, [0.3, JH - 0.3, -9.8]]], look: [0, JH - 0.32, -13.2], fov: 36},
    cast: [JS({talk: true, shutT: [[0, 1], [8, 1], [9, 0]], arms: 'down', armTo: 'extend' as any, armT: [[10, 0], [30, 1], [50, 0.7]], gaze: [[0, [0.2, 0.3]], [60, [-0.1, 0.3]]], headYaw: [[0, 0.25], [60, -0.15]]})], focus: null},
  {id: 's05b_whoever', frames: 60, xin: 3, light: 'RCAFT', set: 'hill', gal: DRESS, scr: {fg: ['grass']},
    desc: 'Closer, from the right and low in the grass: He goes on speaking, steady and kind, His open hand settling',
    cam: {pos: [[0, [1.9, JH - 0.5, -10.7]], [60, [1.45, JH - 0.42, -11.1]]], look: [0, JH - 0.22, -13.2], fov: 33},
    cast: [JS({talk: true, arms: 'extend' as any, armTo: 'open', armT: [[6, 0.3], [30, 1]], gaze: [[0, [0.3, 0.2]], [60, [0, 0.3]]], headYaw: [[0, 0.3], [60, 0]], headPitch: [[20, 0], [44, 0.05]]})], focus: null},
  {id: 's05c_already', frames: 48, wipe: 4, cine: {hand: 0.02}, light: 'RCDAY', set: 'wash', tpl: PIC,
    hrt: {tick: 1, hands: {at: MT, s: 0.8, l: [[0, [-0.4, 1.46, 0.22]], [14, [-0.4, 1.46, 0.22]], [34, [-0.36, 1.04, 0.14]], [48, [-0.36, 1.0, 0.14]]], r: [[0, [0.4, 1.46, 0.22]], [16, [0.4, 1.46, 0.22]], [38, [0.36, 1.03, 0.14]], [48, [0.36, 1.0, 0.14]]], rollL: [[0, 0.2], [14, 0.2], [34, 0.9]], rollR: [[0, -0.2], [16, -0.2], [38, -0.9]], open: [[14, 1], [34, 0.5]], shine: [[0, 1], [12, 1], [20, 0]]},
      root: {at: MT, y: 1.05, k: [[0, 0.5], [8, 0.5], [26, 1.05]], pulse: [[6, 0], [14, 1], [26, 0.5], [36, 1], [42, 0.5], [48, 1]]}},
    desc: 'On "has already": our picture. The man stands proud by his tick with both clean hands up; the small dark root over his heart swells and pulses; his smile goes, his eyes drop to it and his hands sink. Label: A PICTURE (no badge on him)',
    cam: {pos: [[0, [3.1, 1.3, 0.75]], [48, [3.25, 1.27, 0.3]]], look: [[0, [3.38, 1.24, -2.05]], [48, [3.38, 1.2, -2.05]]], fov: 42},
    cast: [MAN(MT, {emo2: 'caught' as any, mix: [[14, 0], [19, 1]], smirk: [[0, 1], [12, 1], [24, -0.6]], gaze: [[0, [0, -0.2]], [13, [0, -0.2]], [21, [0.15, 0.9]]], headPitch: [[0, -0.1], [13, -0.1], [23, 0.13], [48, 0.17]], lean: [[13, 0], [18, -0.4], [28, 0], [48, 0.25]]} as any)], focus: null},
  {id: 's05d_heart', frames: 53, xin: 3, cine: {hand: 0.02}, light: 'RCDAY', set: 'wash', tpl: PIC,
    hrt: {tick: 1, crumble: [[8, 0], [54, 0.97]], hands: {at: MT, s: 0.8, l: [[0, [-0.36, 1.0, 0.14]], [53, [-0.33, 0.86, 0.1]]], r: [[0, [0.36, 1.0, 0.14]], [53, [0.33, 0.86, 0.1]]], rollL: [[0, 0.9], [40, 2.2]], rollR: [[0, -0.9], [40, -2.2]], open: 0.5},
      root: {at: MT, y: 1.05, k: [[0, 1.05], [53, 1.2]], pulse: [[0, 0.6], [12, 1], [26, 0.5], [40, 1], [47, 0.5], [53, 1]]}},
    desc: 'On "in his heart": wider. The chalk tick above him flakes off the plaster and falls past him as dust; he looks up to watch it go, then back down at the root over his heart; his hands hang. Label: A PICTURE',
    cam: {pos: [[0, [4.1, 1.2, 1.4]], [70, [3.92, 1.26, 0.45]]], look: [[0, [3.7, 1.44, -2.05]], [70, [3.66, 1.38, -2.05]]], fov: 46},
    cast: [MAN(MT, {emo: 'caught' as any, smirk: -0.6, gaze: [[0, [0.15, 0.9]], [10, [0.15, 0.9]], [18, [-0.2, -0.9]], [30, [-0.2, -0.9]], [42, [0.15, 0.9]]], headYaw: [[10, 0], [18, -0.3], [30, -0.3], [42, 0]], headPitch: [[0, 0.15], [10, 0.15], [18, -0.18], [30, -0.14], [42, 0.14], [53, 0.18]]} as any)], focus: null},
  // 6 "Wait, a look? One that wants someone who isn't his?" the viewer's surprise; label IN PLAIN WORDS
  {id: 's06a_wait', frames: 43, light: 'RCDAY', set: 'wash', tpl: {tags: [PICT, PLAIN]},
    hrt: {hands: {at: MT, s: 0.8, l: [[0, [-0.33, 0.86, 0.1]], [10, [-0.33, 0.86, 0.1]], [20, [-0.37, 1.4, 0.22]], [43, [-0.37, 1.42, 0.22]]], r: RD, rollL: [[10, 2.2], [20, 0.2]], rollR: PI, palmL: [[24, 1], [29, -1], [34, -1], [39, 1]], open: [[10, 0.5], [20, 1]]},
      root: {at: MT, y: 1.05, k: 1.2, pulse: 0.5}},
    signs: [{p: [[2, [3.72, 1.55, -1.95]], [9, [3.72, 1.8, -1.95]], [43, [3.72, 1.84, -1.95]]], w: 0.24, h: 0.24, text: [[0, ''], [2, '?']], kind: 'gold', tilt: [[2, 0], [43, -0.12]]}],
    desc: 'Tight on him, off-centre: a gold question mark pops up beside his head; puzzled, he lifts one clean hand and looks at it, front and back. Labels: A PICTURE, IN PLAIN WORDS',
    cam: {pos: [[0, [3.65, 1.45, 0.95]], [43, [3.55, 1.45, 0.7]]], look: [[0, [3.38, 1.4, -2.05]], [43, [3.38, 1.4, -2.05]]], fov: 40}, arrive: false,
    cast: [MAN(MT, {emo: 'sad' as any, smirk: -0.25, gaze: [[0, [0.15, 0.9]], [8, [0.15, 0.9]], [18, [-0.9, -0.1]], [43, [-0.9, -0.1]]], headPitch: [[0, 0.14], [8, 0.14], [18, 0]], headYaw: [[8, 0], [18, -0.6]], lean: [[8, 0], [20, -0.5]]} as any)], focus: null},
  {id: 's06b_chest', frames: 41, xin: 3, light: 'RCDAY', set: 'wash', tpl: {tags: [PICT, PLAIN]},
    hrt: {hands: {at: MT, s: 0.8, l: [[0, [-0.3, 1.2, 0.3]], [26, [-0.3, 1.2, 0.3]], [38, [-0.4, 0.98, 0.18]]], r: [[0, [0.3, 1.2, 0.3]], [26, [0.3, 1.2, 0.3]], [38, [0.4, 0.98, 0.18]]], rollL: [[26, 0.2], [38, 1.0]], rollR: [[26, -0.2], [38, -1.0]], palmL: [[3, 1], [8, -1], [14, -1], [19, 1]], palmR: [[6, 1], [11, -1], [17, -1], [22, 1]], shine: [[0, 0.8], [22, 0.8], [28, 0]]},
      root: {at: MT, y: 1.05, k: 1.2, pulse: [[20, 0.4], [30, 1], [41, 0.6]]}},
    desc: 'From the other side, lower: he turns both spotless hands over, front and back (nothing on them), then his eyes go slowly down to his chest, where the dark root sits; the hands part. Labels: A PICTURE, IN PLAIN WORDS',
    cam: {pos: [[0, [3.05, 1.12, 0.4]], [41, [3.2, 1.16, 0.1]]], look: [[0, [3.5, 1.26, -2.05]], [41, [3.48, 1.22, -2.05]]], fov: 42},
    cast: [MAN(MT, {emo: 'sad' as any, emo2: 'caught' as any, mix: [[28, 0], [32, 1]], smirk: [[0, -0.25], [30, -0.7]], gaze: [[0, [-0.5, 0.5]], [10, [0.5, 0.5]], [20, [0, 0.5]], [30, [0.15, 0.95]]], headPitch: [[0, 0.08], [22, 0.08], [32, 0.17]], headYaw: [[0, -0.3], [10, 0.3], [22, 0]]} as any)], focus: null},
  // 7 "Picture a weed: under the wall, the root is already there." OUR picture; no badge
  {id: 's07a_weed', frames: 41, light: 'RCNOON', set: 'weed', tpl: PIC, hrt: {leaf: [[3, 0.15], [14, 1.2], [20, 1]], grow: 0.62},
    desc: 'A tidy house wall seen in section (swept floor and a mat inside, the lane outside): one small weed pops up by the wall; the camera drops to the ground line, where the earth is cut away. Label: A PICTURE',
    cam: {pos: [[0, [-2.4, 1.9, 5.0]], [41, [-1.2, 0.5, 3.8]]], look: [[0, [-0.2, 1.2, 0]], [41, [-0.45, 0.0, 0]]], fov: 46}, arrive: 8,
    cast: [], focus: null},
  {id: 's07b_root', frames: 50, xin: 4, light: 'RCNOON', set: 'weed', tpl: PIC, hrt: {leaf: 1, grow: [[0, 0.62], [44, 1]]},
    desc: 'Below the ground line: the weed\'s dark root has already gone down and under the wall\'s footing stones, and it creeps on into the house side; the camera follows it under the wall. Label: A PICTURE',
    cam: {pos: [[0, [-0.4, -0.05, 3.5]], [50, [0.45, -0.3, 2.7]]], look: [[0, [-0.35, -0.3, 0]], [50, [0.5, -0.52, 0]]], fov: 44}, arrive: 6,
    cast: [], focus: null},
  // 8 Jesus (Matthew 5:29a) "If your right eye causes you to sin, pluck it out and cast it from you; ..." His face and the listeners only
  {id: 's08a_if', frames: 48, wipe: 4, light: 'RCAFT', set: 'hill', gal: DRESS,
    desc: 'Jesus\' face, grave and kind, from the front left; He speaks; His hands rest low (no pointing, no gesture of harm)',
    cam: {pos: [[0, [-0.9, JH - 0.05, -10.3]], [48, [-0.6, JH - 0.05, -10.8]]], look: [0, JH - 0.17, -13.2], fov: 30},
    cast: [JS({talk: true, shut: true, noblink: true, emo: ATT, arms: 'down', gaze: [[0, [-0.2, 0.3]], [48, [0.05, 0.3]]], headYaw: [[0, -0.25], [48, 0]]})], focus: null},
  {id: 's08b_listen', frames: 36, xin: 4, light: 'RCAFT', set: 'hill', gal: DRESS, arrive: false,
    desc: 'People of the crowd standing at the edge of the slope, seen from the side in open grass: every one of them in profile, turned up the hill toward Him, eyes open, sober, still; one lowers his chin a little, one lays a hand on his chest; mouths closed; nobody looks at the lens',
    cam: {pos: [[0, [-3.6, hillY(0, -2.6) + 1.45, -2.9]], [36, [-3.2, hillY(0, -2.6) + 1.42, -3.0]]], look: [[0, [1.2, hillY(0, -2.6) + 1.2, -2.7]], [36, [1.1, hillY(0, -2.6) + 1.18, -2.72]]], fov: 42},
    cast: ([['man1', 1.7, -3.55, {headPitch: [[4, 0], [32, 0.1]]}], ['crowd7', 0.7, -3.0, {}], ['crowd13', 2.0, -2.5, {arms: 'down', armTo: 'heart', armT: [[4, 0], [34, 1]]}], ['man2', 0.9, -2.0, {headPitch: [[10, 0], [36, -0.06]]}], ['crowd11', 2.4, -1.55, {}]] as [string, number, number, Partial<Act>][]).map(([w, x, z, o], i) =>
      A(w, H(x, z), {pose: 'walk', rot: PI, shut: true, noblink: true, emo: ATT, gaze: [[0, [0.5, -0.5]], [36, [0.6, -0.6]]], headPitch: [[0, -0.04], [36, -0.08]], fo: i * 7, ...o} as any)), focus: null},
  {id: 's08c_cast', frames: 58, xin: 4, light: 'RCAFT', set: 'hill', gal: DRESS, scr: {fg: ['grass']},
    desc: 'Back on His face, closer, from the right: He goes on, the strong words said plainly and with care; a slow push-in; nothing else is shown',
    cam: {pos: [[0, [1.3, JH + 0.12, -10.4]], [58, [0.9, JH + 0.08, -10.9]]], look: [0, JH - 0.2, -13.2], fov: 32},
    cast: [JS({talk: true, shut: true, noblink: true, emo: ATT, arms: 'down', gaze: [[0, [0.25, 0.3]], [58, [0, 0.3]]], headYaw: [[0, 0.3], [58, 0.05]], headPitch: [[20, 0], [40, 0.05]]})], focus: null},
  // 9 "Jesus is not telling anyone to hurt their body." label HOW THESE WORDS ARE UNDERSTOOD
  {id: 's09a_whole', frames: 46, wipe: 4, cine: {hand: 0.02}, light: 'RCDUSK', set: 'lane', tpl: {tags: [PICT, HOW]},
    hrt: {hands: {at: ML, s: 0.8, l: [[0, LD], [8, LD], [22, [-0.36, 1.18, 0.26]], [46, [-0.36, 1.24, 0.26]]], r: RD, rollL: [[8, PI], [22, 0.25], [46, 0.1]], rollR: PI, palmL: [[26, 1], [31, -1], [36, -1], [41, 1]], open: [[22, 0.5], [30, 1], [40, 1], [46, 0.75]]}},
    desc: 'A village lane at dusk, a lit doorway far behind him (open, warm, empty). The man lifts his hand and turns it over: whole, unharmed; his shoulders ease. Labels: A PICTURE, HOW THESE WORDS ARE UNDERSTOOD',
    cam: {pos: [[0, [-0.75, 1.4, 5.2]], [46, [-0.55, 1.38, 4.7]]], look: [[0, [0.05, 1.3, 1.5]], [46, [0.05, 1.3, 1.5]]], fov: 42},
    cast: [MAN(ML, {emo: 'sad' as any, emo2: ATT, mix: [[28, 0], [32, 1]], smirk: [[0, -0.3], [26, -0.3], [40, 0.5]], gaze: [[0, [0, 0.2]], [10, [0, 0.2]], [22, [-0.8, 0.5]]], headYaw: [[10, 0], [22, -0.5], [46, -0.6]], headPitch: [[10, 0], [22, 0.1], [46, 0.04]]} as any)], focus: null},
  {id: 's09b_hand', frames: 44, xin: 3, light: 'RCDUSK', set: 'lane', tpl: {tags: [PICT, HOW]},
    hrt: {hands: {at: ML, s: 0.8, l: [[0, [-0.36, 1.22, 0.26]], [14, [-0.4, 1.42, 0.2]], [44, [-0.4, 1.44, 0.2]]], r: RD, rollL: 0.2, rollR: PI, open: [[14, 1], [20, 0.55], [26, 1], [32, 0.6], [38, 1]], shine: [[26, 0], [34, 0.8]]}},
    desc: 'Closer: the open hand beside his face, fingers flexing, nothing hurt, his eyes clear; he breathes out and gives a small nod. Labels stay',
    cam: {pos: [[0, [1.0, 1.45, 3.9]], [44, [0.85, 1.45, 3.6]]], look: [[0, [0.12, 1.36, 1.5]], [44, [0.12, 1.36, 1.5]]], fov: 38},
    cast: [MAN(ML, {emo: ATT, smirk: [[0, 0.5], [44, 0.7]], gaze: [[0, [-0.8, 0.3]], [18, [-0.8, 0]], [30, [0.2, 0]]], headYaw: [[0, -0.5], [20, -0.5], [32, 0.1]], headPitch: [[30, 0], [36, 0.1], [42, 0]]} as any)], focus: null},
  // 10 "It's widely understood as deliberate overstatement: a blind man can still want." label + STRONG WORDS, DEADLY SERIOUS POINT
  {id: 's10a_hide', frames: 48, light: 'RCDAY', set: 'wash', tpl: {tags: [PICT, HOW2, STRONG]},
    hrt: {hands: {at: M0, s: 0.8, l: [[0, [-0.3, 1.18, 0.3]], [22, [-0.3, 1.18, 0.3]], [34, [-0.36, 0.9, -0.06]], [40, [-0.1, 0.92, -0.1]]], r: [[0, [0.3, 1.18, 0.3]], [22, [0.3, 1.18, 0.3]], [34, [0.36, 0.9, -0.06]], [40, [0.1, 0.92, -0.1]]], rollL: [[22, 0.2], [34, 2.6]], rollR: [[22, -0.2], [34, -2.6]], open: [[22, 1], [34, 0.5]]},
      root: {at: M0, y: 1.05, k: 1.2, pulse: 0.5}},
    desc: 'The courtyard again. He looks at his two hands, has an idea (brows up), and whips both hands behind his back, out of sight. Labels: A PICTURE, HOW THESE WORDS ARE UNDERSTOOD: / STRONG WORDS, DEADLY SERIOUS POINT',
    cam: {pos: SX([[0, [0.8, 1.3, 2.55]], [48, [0.55, 1.3, 2.25]]]), look: SX([[0, [0, 1.32, -0.2]], [48, [0, 1.32, -0.2]]]), fov: 44},
    cast: [MAN(M0, {emo: 'sad' as any, emo2: 'confident', mix: [[16, 0], [20, 1]], smirk: [[0, -0.4], [16, -0.4], [24, 0.8]], gaze: [[0, [0, 0.8]], [14, [0, 0.8]], [20, [0, -0.2]]], headPitch: [[0, 0.14], [14, 0.14], [20, -0.08]], lean: [[30, 0], [36, 0.5], [44, 0]]} as any)], focus: null},
  {id: 's10b_shut', frames: 44, xin: 3, light: 'RCDAY', set: 'wash', tpl: {tags: [PICT, HOW2, STRONG]},
    hrt: {hands: {at: M0, s: 0.8, l: [-0.1, 0.92, -0.1], r: [0.1, 0.92, -0.1], rollL: 2.6, rollR: -2.6, open: 0.5}},
    desc: 'Closer, a little from the left: he gently shuts his eyes, lifts his chin and smiles, pleased with the fix (the smile is at the dodge); he rocks on his heels. Labels stay',
    cam: {pos: SX([[0, [-0.65, 1.42, 1.72]], [44, [-0.45, 1.42, 1.55]]]), look: SX([[0, [0.05, 1.37, -0.2]], [44, [0.05, 1.37, -0.2]]]), fov: 40},
    cast: [MAN(M0, {emo2: 'reverent', mix: [[5, 0], [9, 1]], smirk: [[0, 0.8], [14, 1.2]], headPitch: [[6, -0.08], [18, -0.16]], headYaw: [[0, 0.2], [44, 0.35]], lean: [[12, 0], [20, 0.5], [28, -0.4], [36, 0.3], [44, 0]]} as any)], focus: null},
  {id: 's10c_still', frames: 56, xin: 3, cine: {hand: 0.02}, light: 'RCDAY', set: 'wash', tpl: {tags: [PICT, HOW2, STRONG]},
    hrt: {hands: {at: M0, s: 0.8, l: [-0.1, 0.92, -0.1], r: [0.1, 0.92, -0.1], rollL: 2.6, rollR: -2.6, open: 0.5},
      root: {at: M0, y: 1.05, s: 0.9, k: [[0, 1.2], [56, 1.3]], pulse: [[8, 0.3], [20, 1], [30, 0.4], [40, 1], [48, 0.4], [56, 1]]}},
    desc: 'On "a blind man can still want": the camera tilts down from his shut eyes to his chest: the dark root is still there, exactly the same, and it pulses. One eye opens, he looks down, and the smile goes. Labels stay',
    cam: {pos: SX([[0, [0.45, 1.36, 2.25]], [22, [0.35, 1.24, 2.18]], [72, [0.26, 1.21, 1.7]]]), look: SX([[0, [0.03, 1.36, -0.2]], [22, [0.03, 1.2, -0.2]], [56, [0.03, 1.19, -0.2]]]), fov: 42},
    cast: [MAN(M0, {emo: 'reverent', emo2: 'caught' as any, mix: [[30, 0], [34, 1]], smirk: [[0, 1.2], [30, 1.0], [42, -0.7]], gaze: [[30, [0.15, 0.95]], [56, [0.15, 0.95]]], headPitch: [[0, -0.16], [28, -0.12], [38, 0.14]], headYaw: [[0, 0.3], [56, 0.1]]} as any)], focus: null},
  // 11 "The point: deal with sin at the root, whatever it costs." label HOW THESE WORDS ARE UNDERSTOOD stays
  {id: 's11a_away', frames: 40, light: 'RCDUSK', set: 'lane', tpl: {tags: [PICT, HOW]}, burst: {at: 21, p: [0.38, 0, -4.3]},
    hrt: {cord: [[0, [0.41, 0.8, -4.33]], [9, [0.41, 0.8, -4.33]], [21, [0.38, 0.035, -4.3]]], hands: {at: [[0, [0.8, 0, -4.4]], [22, [0.8, 0, -4.4]], [48, [0.62, 0, -3.1]]], s: 0.8, l: [[0, [-0.36, 0.86, 0.15]], [18, [-0.36, 0.86, 0.15]], [26, LD]], r: RD, rollL: [[0, 2.4], [18, 2.4], [26, PI]], rollR: PI, open: [[5, 0.15], [10, 1]]}},
    desc: 'The lane at dusk, by the lit doorway (open, warm, EMPTY: nobody and no shadow in it). He looks toward it, his fingers open and a knotted cord drops into the dust; he turns his head away and walks off toward us, not looking back. Labels: A PICTURE, HOW THESE WORDS ARE UNDERSTOOD',
    cam: {pos: [[0, [-0.7, 1.4, 0.4]], [40, [-0.5, 1.38, 1.0]]], look: [[0, [0.42, 1.25, -5.5]], [40, [0.5, 1.22, -5.0]]], fov: 40},
    cast: [MAN([[0, [0.8, 0, -4.4]], [22, [0.8, 0, -4.4]], [48, [0.62, 0, -3.1]]], {pose: 'stand' as any, pose2: 'walk', poseT: [[21, 0], [22, 1]], rot: -0.14, emo: 'sad' as any, emo2: ATT, mix: [[16, 0], [20, 1]], smirk: [[0, -0.5], [20, 0]], gaze: [[0, [-0.9, 0]], [12, [-0.9, 0.2]], [20, [0.5, 0]]], headYaw: [[0, -0.8], [12, -0.8], [21, 0.5]], headPitch: [[8, 0], [14, 0.1], [20, 0]]} as any)], focus: null},
  {id: 's11b_pulled', frames: 49, cine: {hand: 0.02}, light: 'RCNOON', set: 'weed', tpl: {tags: [PICT, HOW]}, hrt: {leaf: 1, grow: 1, pulled: [[3, 0], [27, 1]], near: true},
    desc: 'On "at the root": the house wall again. The weed comes up out of the ground root and all, soil flying, and lands on the lane beside the wall; in the cut earth the empty channel runs under the footing. Labels stay',
    cam: {pos: [[0, [-0.9, 1.3, 4.3]], [64, [-0.75, 0.7, 3.2]]], look: [[0, [-0.7, 0.0, 0]], [64, [-0.62, -0.28, 0]]], fov: 46}, arrive: 6,
    cast: [], focus: null},
  // 12 "A clean heart? Only Jesus can give what He asks for." caption THE REST OF THE BIBLE: A CLEAN HEART IS GOD'S GIFT (label, no badge)
  {id: 's12a_scrub', frames: 59, light: 'RCDAY', set: 'wash', tpl: {tags: [PICT, REST]},
    hrt: {hands: {at: M0, s: 0.8, l: [[0, [-0.1, 1.1, 0.12]], [5, [0.02, 0.98, 0.12]], [10, [-0.1, 1.1, 0.12]], [15, [0.02, 0.98, 0.12]], [20, [-0.1, 1.1, 0.12]], [25, [0.02, 0.98, 0.12]], [30, [-0.08, 1.08, 0.12]], [42, [-0.42, 1.08, 0.2]], [59, [-0.4, 1.0, 0.2]]],
      r: [[0, [0.16, 0.98, 0.14]], [5, [0.04, 1.1, 0.14]], [10, [0.16, 0.98, 0.14]], [15, [0.04, 1.1, 0.14]], [20, [0.16, 0.98, 0.14]], [25, [0.04, 1.1, 0.14]], [30, [0.14, 1.0, 0.14]], [42, [0.42, 1.08, 0.2]], [59, [0.4, 1.0, 0.2]]],
      rollL: [[0, -0.9], [30, -0.9], [42, 1.5]], rollR: [[0, 0.9], [30, 0.9], [42, -1.5]], palmL: [[0, -1], [30, -1], [36, 1]], palmR: [[0, -1], [30, -1], [36, 1]], open: [[30, 0.7], [42, 1]]},
      root: {at: M0, y: 1.05, k: 1.3, pulse: [[0, 0.5], [30, 0.5], [38, 1], [59, 0.6]]}},
    desc: 'He scrubs at his chest with both clean hands, hard; the root does not change at all. He stops, turns his empty palms out in a small shrug, and looks up. Labels: A PICTURE, THE REST OF THE BIBLE: A CLEAN HEART IS GOD\'S GIFT',
    cam: {pos: SX([[0, [-0.7, 1.25, 2.1]], [59, [-0.35, 1.28, 1.8]]]), look: SX([[0, [0.02, 1.2, -0.2]], [59, [0.02, 1.2, -0.2]]]), fov: 42},
    cast: [MAN(M0, {emo: 'anxious' as any, emo2: 'sad' as any, mix: [[30, 0], [34, 1]], smirk: -0.6, gaze: [[0, [0.1, 0.95]], [30, [0.1, 0.95]], [46, [0, -0.8]]], headPitch: [[0, 0.16], [30, 0.16], [46, -0.14]], lean: [[0, 0.3], [5, -0.3], [10, 0.3], [15, -0.3], [20, 0.3], [25, -0.3], [30, 0], [38, 0.4], [44, 0]]} as any)], focus: null},
  {id: 's12b_gives', frames: 40, wipe: 4, light: 'RCAFT', set: 'hill', gal: DRESS, scr: {fg: ['grass']}, tpl: {tags: [REST]},
    desc: 'The hillside: Jesus seated, teaching the crowd, one hand open in an ordinary teaching gesture toward the people in front of Him; mouth closed (the narrator speaks); no halo, no crown. The label stays',
    cam: {pos: [[0, [-2.4, JH - 0.75, -9.6]], [40, [-1.9, JH - 0.65, -10.0]]], look: [[0, [0, JH - 0.05, -13.2]], [40, [0, JH - 0.05, -13.2]]], fov: 36},
    cast: [JS({shut: true, arms: 'down', armTo: 'extend' as any, armT: [[4, 0], [24, 1]], gaze: [[0, [-0.3, 0.4]], [40, [-0.1, 0.5]]], headYaw: [[0, -0.3], [40, -0.1]], headPitch: [[10, 0], [28, 0.06]]})], focus: null},
  // 13 Jesus (Matthew 5:8) "Blessed are the pure in heart, For they shall see God." label EARLIER IN THE SAME SERMON
  {id: 's13a_blessed', frames: 56, xin: 3, light: 'RCAFT', set: 'hill', gal: DRESS, tpl: {tags: [EARLIER]},
    desc: 'Close on Jesus, warm, from the right front, speaking; His hand comes to His own chest on "pure in heart". Label: EARLIER IN THE SAME SERMON',
    cam: {pos: [[0, [1.1, JH - 0.1, -10.5]], [56, [0.75, JH - 0.08, -10.9]]], look: [0, JH - 0.2, -13.2], fov: 32},
    cast: [JS({talk: true, shutT: [[0, 1], [7, 1], [8, 0]], arms: 'open', armTo: 'heart', armT: [[16, 0], [38, 1]], gaze: [[0, [0.25, 0.3]], [56, [0, 0.2]]], headYaw: [[0, 0.3], [56, 0.05]]})], focus: null},
  {id: 's13b_see', frames: 48, xin: 4, light: 'RCAFT', set: 'hill', gal: DRESS, tpl: {tags: [EARLIER]},
    hrt: {glow: {p: [0.4, JH + 5.6, -34], s: 4.6, k: [[0, 0.15], [30, 0.85], [48, 0.95]]}},
    desc: 'On "For they shall see God": from low down the slope, Jesus small on the rock, still speaking, His face lifting; above the brow of the hill a soft warm light opens in the sky and grows (light only, no figure). The light is the biggest thing in the frame',
    cam: {pos: [[0, [0.35, JH - 1.35, -8.2]], [48, [0.2, JH - 1.2, -7.4]]], look: [[0, [0.1, JH + 0.25, -13.4]], [48, [0.1, JH + 0.4, -13.4]]], fov: 44},
    cast: [JS({talk: true, shutT: [[41, 0], [42, 1]], arms: 'heart', armTo: 'open', armT: [[6, 0], [26, 1]], gaze: [[0, [0, 0.2]], [30, [0, -0.5]]], headPitch: [[6, 0], [30, -0.12]]})], focus: null},
  // 14 "He lowers his spotless hands, and opens them, empty." the question card comes up over it (finish.json)
  {id: 's14a_lowers', frames: 52, wipe: 4, light: 'RCDAY', set: 'wash', tpl: PIC,
    hrt: {hands: {at: M0, s: 0.86, l: [[0, [-0.26, 1.58, 0.5]], [8, [-0.26, 1.58, 0.5]], [34, [-0.36, 1.08, 0.3]], [52, [-0.36, 1.04, 0.3]]], r: [[0, [0.26, 1.58, 0.5]], [10, [0.26, 1.58, 0.5]], [36, [0.36, 1.08, 0.3]], [52, [0.36, 1.04, 0.3]]],
      rollL: [[8, 0.1], [34, 0.5]], rollR: [[10, -0.1], [36, -0.5]], open: [[8, 1], [34, 0.6]], drip: [[0, 0.6], [40, 0.2]]},
      root: {at: M0, y: 1.05, k: 1.3, pulse: 0.5}},
    desc: 'LAST IMAGE, the frame-0 angle again: the two spotless hands are up in their proud pose, and he slowly lowers them; no smile now, his eyes follow them down. Label: A PICTURE',
    cam: {pos: SX([[0, [0.1, 1.12, 1.45]], [52, [0.05, 1.14, 1.6]]]), look: SX([[0, [0, 1.33, -0.2]], [52, [0, 1.3, -0.2]]]), fov: [[0, 56], [52, 54]]},
    cast: [MAN(M0, {emo: 'sad' as any, smirk: [[0, 0], [52, -0.2]], gaze: [[0, [0, -0.3]], [10, [0, -0.3]], [34, [0, 0.8]]], headPitch: [[0, -0.1], [10, -0.1], [34, 0.12]]} as any)], focus: null},
  {id: 's14b_opens', frames: 94, xin: 3, cine: {hand: 0.025}, light: 'RCDAY', set: 'wash', tpl: PIC,
    hrt: {hands: {at: M0, s: 0.86, l: [[0, [-0.36, 1.04, 0.3]], [22, [-0.38, 1.04, 0.42]], [94, [-0.4, 1.06, 0.44]]], r: [[0, [0.36, 1.04, 0.3]], [24, [0.38, 1.04, 0.42]], [94, [0.4, 1.06, 0.44]]],
      rollL: [[0, 0.5], [22, 1.75]], rollR: [[0, -0.5], [24, -1.75]], open: [[0, 0.6], [26, 1], [60, 1], [70, 0.88], [82, 1], [94, 0.9]], drip: [[0, 0.2], [30, 0]]},
      root: {at: M0, y: 1.05, k: 1.3, pulse: [[30, 0.5], [60, 0.3], [76, 0.9], [86, 0.4], [94, 0.9]]}, bird: [[30, [1.6, 3.7, -2.2]], [46, [-0.1, 3.4, -2.55]], [94, [-0.1, 3.4, -2.55]]]},
    desc: 'He turns the hands palm-up and opens them, empty, held out; then he lifts his face and looks up. Slow pull-back and rise over the courtyard (the basin, the cloths, a sparrow landing on the wall). The question card comes up over the scene',
    cam: {pos: SX([[0, [0.05, 1.14, 1.6]], [122, [0.52, 1.72, 3.06]]]), look: SX([[0, [0, 1.3, -0.2]], [122, [0, 1.34, -0.2]]]), fov: [[0, 54], [94, 50]]}, arrive: false,
    cast: [MAN(M0, {emo: 'sad' as any, emo2: ATT, mix: [[36, 0], [42, 1]], smirk: [[0, -0.2], [60, 0.1]], gaze: [[0, [0, 0.8]], [28, [0, 0.8]], [44, [0, -0.8]]], headPitch: [[0, 0.12], [28, 0.12], [46, -0.16]]} as any)], focus: null},
];
const shots: Shot[] = raw.map((s) => ({xin: 6, ...s, rig: 'card' as const}));

export const Q108: Episode = {id: 'q108', shots, mouth: mouth as any, shapes: shapes as any};

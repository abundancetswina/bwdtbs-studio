import {Episode, Shot, Act, V3} from '../Engine';
import {hillY, onHill} from '../../rc/hill';
import {pagePos} from '../../rc/Scribe';
import mouth from './q104_mouth.json';
import shapes from './q104_shapes.json';

// q104 Not One Pen-Stroke (Matthew 5:17-20), 30 Dec 2026. RC card look, life-of-Jesus lane, biblical world only.
// Script work/q104 (12 lines, Bible-checked; the old line 7 about verse 19 was cut); free Kokoro voices (narr_rc, jesus).
// Timings fit episodes/q104_segs.json (30 fps): the voice ends at 58.69 s, the cut is 1794 frames = 59.80 s.
// Jesus speaks only lines 4, 6 and 8 (Matthew 5:17, 5:18, 5:20), word for word; His mouth moves only in s04a, s04b, s06a, s08a, s08b.
// The Bible checker's picture fixes: the hook blows away the desk, ink pot, lamp and wall but NOT the hills and sky (the voice says
// "till heaven and earth pass away"); a THE LAW tag says which stroke; the page pictures carry A PICTURE and no badge; JOT is a real
// yod and TITTLE the corner stroke that tells dalet from resh; the scribe and the Pharisee are respected, careful men seen from the
// front with name cards; Jesus is never seen from behind; in line 8 the cut goes Jesus, the crowd's faces (He is not in frame), then
// a stone gateway filled with plain light and no figure; in line 11 the camera stands in the gateway looking out and He faces us on
// the path with the light on His face, labelled LATER IN THE NEW TESTAMENT. Staging never badged: the synagogue (the sermon itself
// is on the hill), the man who carries the scroll, the people on the benches, the man counting on his fingers.
const A = (who: string, p: any, o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
const H = onHill;
const SG = 'sitg' as any, ATT = 'attentive' as any;
const JP: V3 = [0, hillY(0, -13.2) + 0.14, -13.2];   // Jesus seated on the rock (same place and card as q100 / q102)
const JH = JP[1] + 1.08;                             // His head height when seated
const JS = (o: Partial<Act> = {}) => A('jesus', JP, {pose: 'sit', emo: 'compassion', ...o});
const F4: [string, number, number][] = [['peter', -0.72, -12.1], ['john', 0.72, -12.0], ['andrew', -0.36, -11.0], ['james', 0.36, -10.9]];
const FISH = (ov: Record<string, Partial<Act>> = {}, base: Partial<Act> = {}): Act[] => F4.map(([w, x, z], i) =>
  A(w, H(x, z), {pose: SG, emo: ATT, gaze: [(-x) * 0.25, -0.5], headPitch: -0.1, fo: i * 9, ...base, ...(ov[w] ?? {})}));
const SEATS: [string, number, number][] = [
  ['crowd1', -1.2, -9.4], ['crowd2', 1.2, -9.4], ['crowd5', 2.9, -9.2], ['crowd8', -2.6, -9.3],
  ['crowd3', -2.2, -8.0], ['crowd4', -0.75, -8.0], ['crowd9', 0.8, -8.0], ['crowd7', 2.2, -7.9], ['crowd10', -3.3, -7.7], ['crowd13', 3.3, -7.8],
  ['crowd6', -1.3, -6.6], ['crowd11', 1.4, -6.6], ['crowd14', -2.9, -6.4], ['man2', 3.0, -6.5],
  ['man1', -2.0, -5.2], ['woman', -0.7, -5.2], ['crowd12', 0.8, -5.2],
];
const EMO = [ATT, 'compassion', ATT, ATT, 'compassion', ATT] as const;
const CROWD = (ov: Record<string, Partial<Act>> = {}, only?: string[], base: Partial<Act> = {}): Act[] => SEATS.filter(([w]) => !only || only.includes(w)).map(([w, x, z], i) =>
  A(w, H(x, z), {pose: SG, emo: EMO[i % EMO.length] as any, gaze: [(-x) * 0.12, -0.4], headPitch: -0.08, fo: i * 7, ...base, ...(ov[w] ?? {})}));
const DRESS = {dress: true};
const HAND = {hand: 0.012};
// the macro page (macro units): the hero yod is the origin; the resh of "boqer" and the dalet of "echad" share the last line
const RESH = pagePos(6, 5, 2), DAL = pagePos(6, 7, 2), TIT: V3 = [DAL[0] + 0.19, 0, DAL[2] - 0.2], RESH_C: V3 = [RESH[0] + 0.17, 0, RESH[2] - 0.19];
const PIC = (p: V3, w = 0.2) => ({p, w, h: w * 0.29, text: 'A PICTURE', kind: 'paper' as const});
// the synagogue: cabinet on its platform (top y 0.3) at z -6.5, reading table at (0, -2.6), table top y 1.085
const TBL: V3 = [0, 1.09, -2.6];
const NAME = (t: string, p: V3, w = 0.62) => ({p, w, h: 0.2, text: t, kind: 'stone' as const});

const raw: Shot[] = [
  // 1 "This pen-stroke, Jesus says, stays till heaven and earth pass away." HOOK: frame 0 = the reed pen landing one wet stroke; on "stays" the desk blows away as dust
  {id: 's01_hook', frames: 112, light: 'RCDAY', set: 'desk', scr: {pen: [[0, [-0.05, 0.05, -0.09]], [4, [0.07, 0.05, -0.06]], [9, [0.0, 0.05, 0.1]], [15, [0.08, 0.14, 0.05]], [34, [0.2, 0.32, 0.03]], [45, [5, 6, -1.5]]], ink: [[0, 0.16], [3, 0.5], [9, 1]], wet: 1, glint: [[21, 0], [29, 1]], blow: [46, 30]},
    desc: 'Hook, extreme macro on a scribe\'s parchment: a reed pen lands and pulls ONE small wet black stroke, the lamp glinting on the ink; the pen lifts away; on "stays" the camera whips back and the desk, the ink pot, the lamp and the wall crumble to dust and blow away, while the stroke rises, lit, with the hills, the lake and the sky still standing behind it',
    cam: {pos: [[0, [0.75, 1.5, 1.45]], [12, [0.5, 1.1, 1.05]], [40, [0.36, 0.86, 0.84]], [46, [0.36, 0.86, 0.9]], [58, [0.4, 1.5, 3.6]], [74, [0.25, 0.52, 2.3]], [112, [0.1, 0.44, 1.8]]], look: [[0, [0.02, 0, 0]], [46, [0, 0.02, 0]], [58, [0, 0.3, -0.8]], [74, [0, 0.42, 0]], [112, [0, 0.4, 0]]], fov: [[0, 32], [46, 32], [58, 42], [112, 38]]},
    signs: [{p: [[22, [-0.07, 0.06, -0.3]], [27, [-0.07, 0.1, -0.33]]], w: 0.2, h: 0.075, text: [[0, ''], [22, 'THE LAW'], [50, '']], kind: 'clay'}, {p: [-0.1, 0.07, -0.2], w: 0.15, h: 0.044, kind: 'paper', text: [[0, 'A PICTURE'], [50, '']]}, {p: [[62, [-0.24, 0.9, 0.12]], [112, [-0.13, 0.68, 0.12]]], w: 0.26, h: 0.075, kind: 'paper', text: [[0, ''], [62, 'A PICTURE']]}],
    cast: [], focus: null},
  // 2 "In Matthew's Gospel, Jesus is teaching crowds on a Galilee hillside." (Matthew 5:1-2) first light on the hill, new angles
  {id: 's02a_hill', frames: 58, light: 'RCDAWN', set: 'hill', gal: DRESS, scr: {fg: ['olive']}, desc: 'First light on the Galilee hillside: a fast crane down from high on the left to Jesus seated on the rock, calm, mouth closed, His hands opening; a wooden sign JESUS, a signpost GALILEE up the slope; olive leaves in the near corner',
    cam: {pos: [[0, [-7.5, 9.6, -9.5]], [30, [-4.2, 5.0, -12.2]], [58, [-3.8, 4.8, -12.4]]], look: [[0, [0, 3.2, -13.4]], [30, [0, JH - 0.5, -13.7]], [58, [0, JH - 0.5, -13.7]]], fov: 40},
    signs: [{p: [0, JH + 0.6, -13.3], w: 0.66, h: 0.22, text: 'JESUS', kind: 'wood'}, {p: H(2.6, -15.2, 1.45), w: 1.2, h: 0.36, text: 'GALILEE', kind: 'wood'}],
    cast: [JS({arms: 'down', armTo: 'open', armT: [[20, 0], [44, 1]], gaze: [[0, [-0.2, 0.4]], [58, [0.2, 0.4]]], fo: 30})], focus: null},
  {id: 's02b_crowds', frames: 67, light: 'RCDAWN', set: 'hill', gal: DRESS, desc: 'From beside Him, low: a slow track along the people sitting on the grass, the fishermen in front, the crowds behind, faces turned up and listening, the lake and its boats beyond',
    cam: {pos: [[0, [-2.6, 5.5, -15.2]], [67, [1.6, 5.3, -15.0]]], look: [[0, [-0.8, 2.75, -8.5]], [67, [0.6, 2.75, -8.5]]], fov: 50},
    cast: [...FISH({}, {headPitch: [[0, -0.1], [30, -0.16], [67, -0.1]] as any}), ...CROWD({crowd4: {emo: ATT, emo2: 'compassion', mix: [[30, 0], [40, 1]]}, crowd9: {headYaw: [[10, 0], [30, 1], [50, 0]]}})], focus: null},
  // 3 "Is He scrapping Israel's Scriptures, the Law and the Prophets?" the viewer's question; the synagogue is a picture of the Scriptures Israel already had
  {id: 's03a_syn', frames: 46, light: 'RCIN', set: 'synagogue', scr: {doors: [[24, 0], [46, 0.3]], fg: ['lamp']}, cine: HAND, desc: 'A Galilean synagogue by lamp light: stone benches, columns, hanging lamps, dust in the shafts of first light; at the far end the wooden scroll cabinet between two lampstands; fast push down the hall as its doors begin to open; a paper label',
    cam: {pos: [[0, [1.0, 2.3, 9.6]], [46, [0.5, 1.95, 4.6]]], look: [[0, [0, 2.3, -6.3]], [46, [0, 2.0, -6.3]]], fov: 46},
    signs: [{p: [0, 3.85, -5.9], w: 2.5, h: 0.62, text: 'THE SCRIPTURES\nISRAEL ALREADY HAD', kind: 'paper'}],
    cast: [], focus: null},
  {id: 's03b_cab', frames: 51, light: 'RCIN', set: 'synagogue', scr: {doors: [[0, 0.3], [18, 1]], tags: [[0, 0], [6, 1], [10, 1], [18, 2]]}, cine: HAND, desc: 'The cabinet doors swing wide on rows of scrolls; clay tags THE LAW and THE PROPHETS; a gold question mark pops up over the cabinet',
    cam: {pos: [[0, [0.7, 2.0, 0.2]], [51, [0.35, 1.9, -0.9]]], look: [0, 1.95, -6.3], fov: 46},
    signs: [{p: [[30, [0, 3.4, -5.9]], [38, [0, 3.7, -5.9]], [51, [0, 3.75, -5.9]]], w: 0.62, h: 0.62, text: [[0, ''], [31, '?']], kind: 'gold'}],
    cast: [], focus: null},
  // 4 Jesus (Matthew 5:17) "Do not think that I came to destroy the Law or the Prophets. I did not come to destroy but to fulfill."
  {id: 's04a_think', frames: 58, light: 'RCDAWN', set: 'hill', gal: DRESS, desc: 'Jesus on the rock, speaking, calm, looking over the crowd; His hands open as He speaks',
    cam: {pos: [[0, [1.5, JH - 0.5, -10.4]], [58, [1.0, JH - 0.4, -10.9]]], look: [0, JH - 0.42, -13.2], fov: 35},
    cast: [JS({talk: true, arms: 'down', armTo: 'open', armT: [[8, 0], [34, 1]], gaze: [[0, [0.3, 0.3]], [58, [-0.2, 0.3]]], headYaw: [[0, 0.3], [58, -0.3]]})], focus: null},
  {id: 's04b_law', frames: 70, light: 'RCDAWN', set: 'hill', gal: DRESS, scr: {fg: ['grass']}, desc: 'Closer, from low on the other side through the grass: His face as He says it, one hand lifting',
    cam: {pos: [[0, [-1.35, JH - 0.95, -10.9]], [70, [-0.9, JH - 0.8, -11.3]]], look: [0, JH - 0.4, -13.2], fov: 33},
    cast: [JS({talk: true, arms: 'open', armTo: 'extend' as any, armT: [[10, 0], [36, 1]], gaze: [[0, [-0.3, 0.3]], [70, [0.2, 0.2]]], headYaw: [[0, -0.4], [40, 0.3], [70, 0]]})], focus: null},
  {id: 's04c_lift', frames: 43, light: 'RCIN', set: 'synagogue', scr: {doors: 1, tags: 2, scroll: false}, cine: HAND, desc: 'The question mark drops away; a young synagogue attendant (mouth closed) carries one scroll, whole, in both hands from the open cabinet down the step toward the reading table',
    cam: {pos: [[0, [1.7, 1.75, -1.0]], [43, [1.2, 1.65, -0.7]]], look: [[0, [0.2, 1.5, -5.6]], [43, [0.4, 1.35, -4.2]]], fov: 44},
    signs: [{p: [[0, [0, 3.75, -5.9]], [5, [0, 3.85, -5.9]], [18, [1.3, 0.5, -5.6]]], w: 0.62, h: 0.62, text: [[0, '?'], [19, '']], kind: 'gold', spin: [[4, 0], [18, 2.6]], tilt: [[4, 0], [18, 1.2]]}],
    cast: [A('winner', [[0, [0.45, 0.3, -5.55]], [9, [0.45, 0.3, -5.2]], [14, [0.47, 0.15, -4.95]], [19, [0.5, 0, -4.7]], [43, [0.72, 0, -3.5]]], {pose: 'walk', lin: true, arms: 'carry' as any, holds: 'scroll' as any, emo: ATT, gaze: [0, 0.5], headPitch: 0.1})], focus: null},
  {id: 's04d_open', frames: 47, light: 'RCIN', set: 'synagogue', scr: {doors: 1, tags: 2, scroll: TBL, unroll: [[3, 0.04], [42, 0.92]]}, cine: HAND, desc: 'He lays it on the reading table and it unrolls, column after column, in the light of the small lamp; he looks down at it with care',
    cam: {pos: [[0, [1.0, 2.1, -0.9]], [47, [0.55, 1.85, -1.3]]], look: [[0, [0, 1.25, -2.7]], [47, [0, 1.2, -2.7]]], fov: 40},
    cast: [A('winner', [0, 0, -3.3], {arms: 'carry' as any, armTo: 'offer', armT: [[2, 0], [20, 1]], emo: ATT, emo2: 'compassion', mix: [[24, 0], [34, 1]], gaze: [[0, [0, 0.9]], [47, [0.3, 0.9]]], headPitch: [[0, 0.1], [16, 0.24]]})], focus: null},
  // 5 "Picture a scribe's page. Jot: the smallest letter. Tittle: a tiny stroke." background, drawn and labelled A PICTURE, no badge
  {id: 's05a_scribe', frames: 51, light: 'RCIN', set: 'desk', scr: {real: true}, cine: HAND, desc: 'A scribe bent over his low table by one clay lamp, copying carefully with a reed pen, the ink pot by his hand; a paper label: A PICTURE',
    cam: {pos: [[0, [0.95, 1.45, 1.75]], [51, [0.5, 1.3, 1.25]]], look: [[0, [0, 0.92, -0.3]], [51, [0, 0.88, -0.3]]], fov: 40},
    signs: [{p: [0.62, 1.7, -1.25], w: 0.62, h: 0.18, text: 'A PICTURE', kind: 'paper'}],
    cast: [A('scribe', [0.08, 0, -0.56], {pose: 'sit', arms: 'write' as any, armTo: 'hold' as any, armT: [[0, 0], [12, 0.25], [24, 0], [36, 0.25], [48, 0]], holds: 'pen' as any, emo: ATT, gaze: [[0, [-0.2, 0.9]], [51, [0.2, 0.9]]], headPitch: [[0, 0.2], [26, 0.26], [51, 0.2]], lean: 1.2})], focus: null},
  {id: 's05b_jot', frames: 41, light: 'RCIN', set: 'desk', scr: {full: true, rings: [{p: [0, 0, 0], r: 0.2, k: [[6, 0], [13, 1]]}]}, desc: 'Macro on the page: the camera drops onto the smallest letter, a yod, ringed in gold; a clay tag: JOT',
    cam: {pos: [[0, [1.5, 1.6, 1.9]], [22, [0.32, 0.92, 1.0]], [41, [0.24, 0.86, 0.94]]], look: [[0, [0.5, 0, 0]], [22, [0, 0, 0]]], fov: 34},
    signs: [{p: [-0.02, 0.1, -0.33], w: 0.2, h: 0.085, text: [[0, ''], [9, 'JOT']], kind: 'clay'}, PIC([0.1, 0.06, 0.36])],
    cast: [], focus: null},
  {id: 's05c_tittle', frames: 42, light: 'RCIN', set: 'desk', scr: {full: true, rings: [{p: RESH_C, r: 0.1, k: [[1, 0], [6, 0.8], [14, 0.8], [18, 0]]}, {p: TIT, r: 0.11, k: [[18, 0], [25, 1]]}]}, desc: 'A glide along the last line from a resh with its round corner to a dalet: the tiny corner stroke that tells them apart, ringed in gold; a clay tag: TITTLE',
    cam: {pos: [[0, [RESH[0] + 0.5, 1.7, RESH[2] + 1.7]], [22, [DAL[0] + 0.4, 1.4, DAL[2] + 1.4]], [42, [DAL[0] + 0.32, 1.25, DAL[2] + 1.25]]], look: [[0, RESH], [22, [DAL[0], 0, DAL[2] - 0.06]]], fov: 34},
    signs: [{p: [DAL[0] - 0.1, 0.1, DAL[2] - 0.52], w: 0.3, h: 0.1, text: [[0, ''], [20, 'TITTLE']], kind: 'clay'}, PIC([DAL[0] + 0.16, 0.06, DAL[2] + 0.52], 0.26)],
    cast: [], focus: null},
  // 6 Jesus (Matthew 5:18) "For assuredly, I say to you, till heaven and earth pass away, one jot or one tittle will by no means pass from the law till all is fulfilled."
  {id: 's06a_assuredly', frames: 72, light: 'RCDAWN', set: 'hill', gal: DRESS, scr: {fg: ['olive']}, desc: 'Jesus from in front and a little above, speaking, one hand raised',
    cam: {pos: [[0, [0.5, JH + 0.5, -9.8]], [72, [0.2, JH + 0.2, -10.5]]], look: [0, JH - 0.45, -13.2], fov: 34},
    cast: [JS({talk: true, arms: 'down', armTo: 'bless', armT: [[10, 0], [40, 0.6], [72, 0.5]], gaze: [[0, [0.1, 0.4]], [72, [-0.1, 0.4]]], headYaw: [[0, 0.2], [72, -0.2]]})], focus: null},
  {id: 's06b_heaven', frames: 62, light: 'RCDAWN', set: 'hill', gal: DRESS, desc: 'Heaven and earth: from the hillside a slow tilt up from the lake and its boats, past the far shore, into the wide morning sky',
    cam: {pos: [[0, [0.6, 5.4, -4.5]], [62, [0.2, 6.2, -6.0]]], look: [[0, [0, 0.5, 30]], [62, [0, 26, 60]]], fov: 46}, arrive: 10,
    cast: [], focus: null},
  {id: 's06c_jot', frames: 38, light: 'RCIN', set: 'desk', scr: {full: true, lit: [[16, 0], [28, 0.8]], rings: [{p: [0, 0, 0], r: 0.2, k: [[18, 0], [26, 1]]}]}, desc: 'Macro glide along the line of ink, letter by letter, to the one small yod, which takes a gold edge',
    cam: {pos: [[0, [2.5, 1.3, 1.5]], [38, [0.3, 1.0, 1.15]]], look: [[0, [2.0, 0, 0.05]], [38, [0, 0, 0]]], fov: 34}, arrive: 8,
    cast: [], focus: null},
  {id: 's06d_tittle', frames: 50, light: 'RCIN', set: 'desk', scr: {full: true, rings: [{p: TIT, r: 0.11, k: [[16, 0], [24, 1]]}]}, desc: 'And on along the last line to the corner stroke of the dalet, ringed in gold; not one is missing',
    cam: {pos: [[0, [DAL[0] + 2.6, 1.3, DAL[2] + 1.5]], [28, [DAL[0] + 0.4, 1.3, DAL[2] + 1.3]], [50, [DAL[0] + 0.3, 1.15, DAL[2] + 1.15]]], look: [[0, [DAL[0] + 2.2, 0, DAL[2]]], [28, [DAL[0] + 0.02, 0, DAL[2] - 0.06]]], fov: 34}, arrive: 8,
    cast: [], focus: null},
  {id: 's06e_page', frames: 38, light: 'RCIN', set: 'desk', scr: {full: true, rest: true, cap: true}, desc: 'Rising off the page: every line whole, the pen lying still beside it in the lamp light',
    cam: {pos: [[0, [-1.2, 1.6, 2.6]], [38, [-2.0, 5.2, 6.4]]], look: [[0, [-1.5, 0, 0.6]], [38, [-2.3, 0, 0.2]]], fov: 36},
    cast: [], focus: null},
  {id: 's06f_last', frames: 44, light: 'RCIN', set: 'synagogue', scr: {doors: 1, tags: 2, scroll: TBL, unroll: [[0, 0.5], [34, 1]]}, cine: HAND, desc: 'The scroll on the reading table runs out to its very last column, every stroke in place',
    cam: {pos: [[0, [-1.0, 1.62, -1.5]], [44, [0.5, 1.56, -1.7]]], look: [[0, [-0.3, 1.1, -2.6]], [44, [0.25, 1.1, -2.6]]], fov: 36},
    cast: [], focus: null},
  // 7 "Scribes and Pharisees: known as the strictest law-keepers around." a fair picture: respected men, no villain framing
  {id: 's07a_two', frames: 50, light: 'RCIN', set: 'synagogue', scr: {doors: 1, scroll: false}, cine: HAND, desc: 'Two respected men before the open cabinet, seen from the front, grave kind faces: stone name cards SCRIBE and PHARISEE; the Pharisee holds a scroll in both hands',
    cam: {pos: [[0, [0.8, 2.1, 0.4]], [50, [0.35, 2.0, -0.8]]], look: [0, 0.85, -5.6], fov: 42},
    signs: [NAME('SCRIBE', [0.72, 2.42, -5.5]), NAME('PHARISEE', [-0.6, 2.6, -5.6], 0.8)],
    cast: [A('scribe', [0.72, 0.3, -5.5], {arms: 'heart', emo: 'compassion', gaze: [[0, [-0.2, 0]], [50, [0, 0]]], headPitch: [[0, 0], [30, 0.08]]}),
      A('pharisee', [-0.72, 0.3, -5.6], {arms: 'carry' as any, holds: 'scroll' as any, emo: 'reverent' as any, emo2: 'compassion', mix: [[16, 0], [26, 1]], gaze: [0.1, 0.3], headPitch: [[0, 0.16], [26, 0.02]]})], focus: null},
  {id: 's07b_bench', frames: 32, light: 'RCIN', set: 'synagogue', scr: {doors: 1, scroll: false}, cine: HAND, desc: 'On the stone benches between two columns the people watch the two men with respect: a nod, a hand on the heart',
    cam: {pos: [[0, [0.3, 1.5, -2.3]], [32, [0.5, 1.48, -3.0]]], look: [[0, [3.4, 1.32, -2.6]], [32, [3.4, 1.32, -3.0]]], fov: 44},
    cast: [A('crowd5', [3.15, 0.45, -3.55], {pose: 'sit', emo: 'compassion', gaze: [-0.5, 0], headPitch: [[0, 0], [14, 0.14], [26, 0]]}), A('crowd2', [3.15, 0.45, -2.85], {pose: 'sit', emo: ATT, arms: 'down', armTo: 'heart', armT: [[6, 0], [20, 1]], gaze: [-0.5, 0]}),
      A('crowd11', [3.15, 0.45, -2.15], {pose: 'sit', emo: ATT, emo2: 'compassion', mix: [[14, 0], [22, 1]], gaze: [-0.5, 0], headPitch: [[8, 0], [20, 0.12], [30, 0]]}),
      A('crowd3', [3.5, 0.9, -3.2], {pose: 'sit', emo: ATT, gaze: [-0.5, -0.2]}), A('crowd14', [3.5, 0.9, -2.5], {pose: 'sit', emo: 'compassion', gaze: [-0.5, -0.2], headPitch: [[4, 0], [18, 0.1], [28, 0]]})], focus: null},
  {id: 's07c_care', frames: 34, light: 'RCIN', set: 'synagogue', scr: {doors: 1, scroll: false}, cine: HAND, desc: 'Close: the Pharisee lifts the scroll back toward its shelf with both hands, head bowed; the scribe watches',
    cam: {pos: [[0, [-0.1, 1.95, -1.9]], [34, [-0.3, 1.95, -2.5]]], look: [-0.45, 1.56, -5.7], fov: 38},
    cast: [A('pharisee', [-0.72, 0.3, -5.6], {arms: 'carry' as any, armTo: 'offer', armT: [[4, 0], [24, 1]], holds: 'scroll' as any, emo: 'reverent' as any, gaze: [0.2, 0.2], headPitch: [[0, 0.02], [20, 0.18]]}),
      A('scribe', [0.55, 0.3, -5.9], {arms: 'heart', emo: 'compassion', gaze: [-0.5, 0]})], focus: null},
  // 8 Jesus (Matthew 5:20) "For I say to you, that unless your righteousness exceeds the righteousness of the scribes and Pharisees, you will by no means enter the kingdom of heaven."
  {id: 's08a_isay', frames: 66, light: 'RCDAWN', set: 'hill', gal: DRESS, desc: 'Jesus front-on, looking at the people in front of Him, speaking',
    cam: {pos: [[0, [-1.9, JH - 0.2, -10.2]], [66, [-1.3, JH - 0.25, -10.8]]], look: [0, JH - 0.42, -13.2], fov: 34},
    cast: [JS({talk: true, arms: 'open', gaze: [[0, [-0.3, 0.3]], [66, [0.1, 0.4]]], headYaw: [[0, -0.3], [66, 0.2]]})], focus: null},
  {id: 's08b_exceeds', frames: 64, light: 'RCDAWN', set: 'hill', gal: DRESS, desc: 'Close on Him, front-on; His hand rises on "exceeds"',
    cam: {pos: [[0, [0.7, JH - 0.35, -10.9]], [64, [0.4, JH - 0.3, -11.3]]], look: [0, JH - 0.32, -13.2], fov: 36},
    cast: [JS({talk: true, arms: 'open', armTo: 'bless', armT: [[14, 0], [34, 0.75], [64, 0.6]], gaze: [[0, [0.2, 0.2]], [64, [0, 0.3]]], headYaw: [[0, 0.3], [64, -0.1]]})], focus: null},
  {id: 's08c_them', frames: 69, light: 'RCIN', set: 'synagogue', scr: {doors: 1, scroll: false}, cine: HAND, desc: 'The two respected men again, nearer, side by side before the cabinet and its lamps, hands folded, mouths closed',
    cam: {pos: [[0, [-0.7, 2.0, 0.3]], [69, [-0.2, 2.05, -0.7]]], look: [0, 1.3, -5.7], fov: 40},
    signs: [NAME('SCRIBE', [0.52, 2.4, -5.5], 0.5), NAME('PHARISEE', [-0.42, 2.6, -5.9], 0.66)],
    cast: [A('scribe', [0.5, 0.3, -5.5], {arms: 'heart', emo: 'compassion', gaze: [[0, [-0.2, 0]], [69, [0.1, 0]]], headPitch: [[20, 0], [40, 0.08], [60, 0]]}),
      A('pharisee', [-0.5, 0.3, -5.9], {arms: 'pray', emo: 'compassion', emo2: 'reverent' as any, mix: [[36, 0], [46, 1]], gaze: [0.1, 0], headPitch: [[30, 0], [50, 0.1]]})], focus: null},
  {id: 's08d_faces', frames: 35, light: 'RCDAWN', set: 'hill', gal: DRESS, desc: 'The crowd from beside the rock, faces front-on, eyes wide, mouths shut (Jesus is not in the frame)',
    cam: {pos: [[0, [0.9, 5.3, -14.8]], [35, [0.5, 5.15, -14.4]]], look: [0, 2.75, -10.2], fov: 46},
    cast: [...FISH({}, {emo: ATT, emo2: 'wide' as any, mix: [[4, 0], [10, 1]]}), ...CROWD({}, undefined, {emo: ATT, emo2: 'wide' as any, mix: [[8, 0], [16, 1]]})], focus: null},
  {id: 's08e_gate', frames: 75, light: 'RCNIGHT', set: 'gate', scr: {gl: [[0, 0.55], [34, 1]]}, cine: HAND, desc: 'Before dawn, an ancient stone gateway at the top of a paved path, filled with plain warm light: light only, nobody in it, the path up to it empty; a steady push up the path',
    cam: {pos: [[0, [0.9, 1.3, 17]], [75, [0.25, 1.5, 6.5]]], look: [[0, [0, 3.9, -10]], [75, [0, 4.1, -10]]], fov: 44},
    cast: [], focus: null},
  // 9 "Wait, more than them?" the viewer's surprise; the man counting on his fingers is staging
  {id: 's09_wait', frames: 41, xin: 4, light: 'RCDAWN', set: 'hill', gal: DRESS, desc: 'On the hill a man counts on his fingers, frowning, mouth shut, then gives up and opens his empty hands; a gold question mark pops up in the sky beside him (not over anyone)',
    cam: {pos: [[0, [2.6, hillY(0, -8.9) + 1.3, -8.9]], [41, [2.4, hillY(0, -8.9) + 1.25, -8.7]]], look: [1.4, hillY(0, -6.6) + 0.72, -6.6], fov: 42}, arrive: 8,
    signs: [{p: [[4, [0.1, hillY(0, -5) + 0.8, -5.0]], [12, [0.1, hillY(0, -5) + 1.16, -5.0]], [41, [0.1, hillY(0, -5) + 1.2, -5.0]]], w: 0.5, h: 0.5, text: [[0, ''], [5, '?']], kind: 'gold'}],
    cast: [A('crowd11', H(1.4, -6.6), {pose: SG, arms: 'count' as any, armTo: 'offer', armT: [[25, 0], [32, 1]], emo: 'anxious', emo2: 'neutral', mix: [[26, 0], [30, 1]], gaze: [[0, [0.5, 0.2]], [24, [0.5, 0.2]], [32, [0, -0.3]]], headPitch: [[0, 0.1], [24, 0.1], [32, -0.06]], fo: 0}),
      ...CROWD({}, ['man2', 'man1'], {emo: ATT})], focus: null},
  // 10 "He scraps nothing. He lowers nothing. He fulfills it." three quick beats
  {id: 's10a_whole', frames: 30, light: 'RCIN', set: 'synagogue', scr: {doors: 1, tags: 2, scroll: TBL, unroll: 1}, cine: HAND, desc: 'Beat one: the scroll lies whole and open on the reading table in the lamp light',
    cam: {pos: [[0, [-0.9, 2.2, -1.0]], [30, [-0.6, 2.0, -1.3]]], look: [0, 1.12, -2.62], fov: 38}, arrive: 8,
    cast: [], focus: null},
  {id: 's10b_tall', frames: 30, light: 'RCNIGHT', set: 'gate', scr: {gl: 1}, cine: HAND, desc: 'Beat two: from low on the path the gateway stands exactly as tall and as bright as before',
    cam: {pos: [[0, [-1.5, 0.5, -0.6]], [30, [-1.2, 0.45, -1.5]]], look: [0, 4.3, -10], fov: 46}, arrive: 8,
    cast: [], focus: null},
  {id: 's10c_fulfils', frames: 28, light: 'RCDAWN', set: 'hill', gal: DRESS, desc: 'Beat three: Jesus, mouth closed, one hand open',
    cam: {pos: [[0, [-0.9, JH - 0.5, -10.7]], [28, [-0.7, JH - 0.45, -11.0]]], look: [0, JH - 0.48, -13.2], fov: 34}, arrive: 8,
    cast: [JS({arms: 'down', armTo: 'offer', armT: [[2, 0], [16, 1]], gaze: [0, 0.3]})], focus: null},
  // 11 "The New Testament adds: righteousness comes through faith in Him." narrated, no quote and no badge; the camera stands in the gateway looking out
  {id: 's11a_out', frames: 54, light: 'RCNIGHT', set: 'gate', scr: {gl: 1, out: true, fg: ['arch']}, cine: HAND, desc: 'From inside the gateway looking out: the dark arch frames the path; Jesus stands on it facing us, the light from the gate falling past the camera onto Him; a stone label: LATER IN THE NEW TESTAMENT',
    cam: {pos: [[0, [0.3, 3.5, -15.5]], [54, [0.2, 3.1, -12.6]]], look: [0, 1.7, -3.0], fov: 38},
    signs: [{p: [0, 3.1, -3.4], w: 1.9, h: 0.5, text: 'LATER IN THE\nNEW TESTAMENT', kind: 'stone'}],
    cast: [A('jesus', [0, 0, -3.0], {emo: 'compassion', arms: 'down', gaze: [0, -0.3]})], focus: null},
  {id: 's11b_him', frames: 54, light: 'RCNIGHT', set: 'gate', scr: {gl: 1, out: true}, cine: HAND, desc: 'Nearer, still looking out from the gate: Jesus faces us, the warm light on His face, His hand opening toward us; no halo, no crown',
    cam: {pos: [[0, [0.7, 2.3, -7.6]], [54, [0.4, 1.95, -6.2]]], look: [0, 1.25, -3.0], fov: 36},
    signs: [{p: [-0.05, 2.14, -2.8], w: 1.2, h: 0.33, text: 'LATER IN THE\nNEW TESTAMENT', kind: 'stone'}],
    cast: [A('jesus', [0, 0, -3.0], {emo: 'compassion', arms: 'down', armTo: 'offer', armT: [[6, 0], [30, 1]], gaze: [[0, [0.2, -0.1]], [54, [0, 0]]]})], focus: null},
  // 12 "That stroke still stands. Whose righteousness are you counting on?" the same macro as frame 0, dry; the question card sits over the last line
  {id: 's12a_stroke', frames: 48, light: 'RCIN', set: 'desk', scr: {}, desc: 'The same macro as the hook: the one small stroke alone and centred, dry and black on the parchment, the lamp light steady; a slow push',
    cam: {pos: [[0, [0.5, 1.1, 1.05]], [48, [0.36, 0.86, 0.84]]], look: [[0, [0.02, 0, 0]], [48, [0, 0.02, 0]]], fov: 32},
    cast: [], focus: null},
  {id: 's12b_page', frames: 94, light: 'RCIN', set: 'desk', scr: {full: true, rest: true, cap: true}, desc: 'A slow pull-back from the stroke to the whole page of the scroll, every line in place, the ink pot and the small lamp beside it',
    cam: {pos: [[0, [0.36, 0.86, 0.84]], [94, [-1.4, 13.5, 12.5]]], look: [[0, [0, 0.02, 0]], [94, [-2.2, 0, -1.4]]], fov: [[0, 32], [94, 40]]}, arrive: false,
    cast: [], focus: null},
];
const shots: Shot[] = raw.map((s) => ({xin: 6, ...s, rig: 'card' as const}));

export const Q104: Episode = {id: 'q104', shots, mouth: mouth as any, shapes: shapes as any};

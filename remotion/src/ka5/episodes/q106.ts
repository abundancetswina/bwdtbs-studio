import {Episode, Shot, Act, V3} from '../Engine';
import {hillY, onHill} from '../../rc/hill';
import {mapPos} from '../../rc/Temple';
import mouth from './q106_mouth.json';
import shapes from './q106_shapes.json';

// q106 Leave Your Gift at the Altar and Go (Matthew 5:21-26), 31 Dec 2026. RC card look, gospel lane, biblical world only.
// Voiced lines: work/q106/lines.json (12 lines; narr_rc + jesus). Timings: episodes/q106_segs.json (30 fps). The voice ends at
// 52.76 s; the cut is 1616 frames = 53.87 s.
// Jesus speaks only line 4 (Matthew 5:22) and line 8 (Matthew 5:23-24, one unbroken quote); His mouth moves only in s04a, s04c,
// s08a and s08g. Everyone else's mouth is closed in every shot.
// Bible-check picture rules: (1) the worshipper, the lamb, the brother, the door, the road, the map walker, the judge and the prison
// are THE PICTURE JESUS PAINTS: the camera-fixed corner label A PICTURE JESUS PAINTS is up in every such shot from frame 0 to the
// last frame; the map also carries BACKGROUND: DAYS ON FOOT. (2) The hillside crowd only listens. (3) The stone is carved with exactly
// "You shall not murder"; the tick stands beside it and fades, the carving never changes. (4) Jesus = the same card and rock as
// q100 / q102 / q104, never from behind; under Paul's line the label PAUL . 2 CORINTHIANS 5:18 / A LATER LETTER stays up.
// (6) The altar has a ramp and no steps, smoke and no sacrifice; the people at the altar are men; the last coin is one dull bronze coin.
// Cards always face the camera, so nobody is ever seen from behind: people walk toward the camera or across it (side view).
const A = (who: string, p: any, o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
const H = onHill;
const SG = 'sitg' as any, ATT = 'attentive' as any, WIDE = 'wide' as any, LAMB = 'lamb' as any, BASK = 'basket' as any;
const E = Math.PI / 2, Wd = -Math.PI / 2; // facing east (+x) / west (-x)
// ---- labels fixed to the camera (rc/Temple.tsx TplTags) ----
const TAG = {t: 'A PICTURE JESUS PAINTS'};
const PIC = {tags: [TAG]};
const DAYS = {t: 'BACKGROUND: DAYS ON FOOT', v: 0.672};
const PARA = {t: 'PARAPHRASE', u: 0, v: -0.211, w: 0.24, h: 0.2};
const PAULT = {t: 'PAUL · 2 CORINTHIANS 5:18\nA LATER LETTER', u: 0, v: 0.78, w: 0.66, h: 0.2};
const SERMON = {t: "MATTHEW'S GOSPEL\nTHE SERMON ON THE MOUNT", u: 0, v: 0.78, w: 0.66, h: 0.2};
const KNEW = {t: 'THE COMMAND THEY KNEW', u: 0, v: 0.8, w: 0.6, h: 0.13};
// ---- the hillside (same rock, same card as q100 / q102 / q104; high sun this time) ----
const JP: V3 = [0, hillY(0, -13.2) + 0.14, -13.2];
const JH = JP[1] + 1.08;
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
const CROWD = (ov: Record<string, Partial<Act>> = {}, only?: string[], base: (i: number) => Partial<Act> = () => ({})): Act[] => SEATS.filter(([w]) => !only || only.includes(w)).map(([w, x, z], i) =>
  A(w, H(x, z), {pose: SG, emo: i % 3 === 1 ? 'compassion' : ATT, gaze: [(-x) * 0.12, -0.4], headPitch: -0.08, fo: i * 7, ...base(i), ...(ov[w] ?? {})}));
const DRESS = {dress: true};
// ---- the altar court (rc/Temple.tsx): altar x -15.5..-8.5, the tie-rail at x -7.9, the gate at x +27; worshippers stream along x ----
const G0: V3 = [-7.54, 0, 0.32];   // where the worshipper stands at the altar's foot
const LH: V3 = [-6.95, 0, 0.87];   // where the lamb is left
const LEFT = {lamb: LH, lambDir: -1, rope: 1, ring: 1.2};
// a worshipper walking along x: from x0 at `v` metres per frame (negative = toward the altar)
const WK = (who: string, x0: number, z: number, v: number, F: number, o: Partial<Act> = {}): Act => A(who, [[0, [x0, 0, z]], [F, [x0 + v * F, 0, z]]], {pose: 'walk', lin: true, rot: v < 0 ? Wd : E, emo: ATT, ...o});
// someone who walks, then stops at frame `at` and turns to stare after the man going the wrong way
const STOP = (who: string, x0: number, z: number, v: number, at: number, F: number, pass: number, o: Partial<Act> = {}): Act => A(who, [[0, [x0, 0, z]], [at, [x0 + v * at, 0, z]], [F, [x0 + v * at, 0, z]]],
  {pose: 'walk', pose2: 'stand' as any, poseT: [[at - 1, 0], [at, 1]], lin: true, rot: Wd, emo: ATT, emo2: WIDE, mix: [[at, 0], [at + 4, 1]], gaze: [[at, [0.8, 0]], [pass, [0, 0]], [pass + 14, [-0.8, 0]]], headYaw: [[at, 0.8], [pass, 0], [pass + 14, -0.9]], ...o});
const RAILMEN = (o: Partial<Act> = {}): Act[] => [A('crowd9', [-7.5, 0, 2.6], {arms: 'carry' as any, holds: LAMB, emo: ATT, gaze: [0.5, 0], ...o}), A('crowd5', [-7.45, 0, 3.9], {arms: 'carry' as any, holds: BASK, emo: ATT, gaze: [0.5, 0], fo: 11, ...o})];
// the map walker: the same man, a hand high, on the parchment
const MT = (f: number) => (f <= 26 ? 0.03 + 0.27 * (f / 26) : 0.3 + 0.64 * ((f - 26) / 44));
const MK = [0, 6, 12, 18, 26, 34, 42, 50, 58, 64, 70];
const mp = (f: number, dx = 0, dy = 0, dz = 0): V3 => { const q = mapPos(MT(f)); return [q[0] + dx, dy, q[2] + dz]; };

const raw: Shot[] = [
  // 1 "Jesus pictures a worshipper leaving his gift at the altar and walking out." HOOK
  {id: 's01a_hook', frames: 56, light: 'RCDAY', set: 'altar', tpl: {...PIC, lamb: [-6.6, 0, 0.55], lambDir: -1, lambLook: [[0, 1], [22, 1], [30, -1]], rope: 1, ring: 1.2},
    desc: 'HOOK, frame 0: low at the foot of the great altar (its horns, the long ramp behind): a worshipper in a red robe is down on his knees beside a lamb, his hand on its rope, which is tied to a bronze ring; at f14 he lets go and stands, looks at the lamb once, and by f24 he has turned from the altar and is walking out; two men with their own gifts stare; the lamb looks after him. Corner label: A PICTURE JESUS PAINTS',
    cam: {pos: [[0, [-3.9, 0.35, -4.0]], [20, [-4.8, 0.6, -3.0]], [56, [-5.0, 1.0, -2.8]]], look: [[0, [-6.9, 0.85, 0.4]], [20, [-6.95, 1.2, 0.3]], [56, [-6.5, 1.3, -0.1]]], fov: [[0, 54], [56, 48]]}, arrive: 6,
    cast: [A('giver', [[0, [-7.2, -0.34, 0.15]], [13, [-7.2, -0.34, 0.15]], [21, [-7.2, 0, 0.15]], [23, [-7.2, 0, 0.15]], [56, [-6.2, 0, -0.75]]], {pose2: 'walk', poseT: [[22, 0], [23, 1]], rot: 2.3, down: [[0, 1], [13, 1], [21, 0]], arms: 'toward' as any, armTo: 'down', armT: [[13, 0], [21, 1]], lean: [[0, -2.6], [13, -2.6], [21, 0]], emo: 'sad', emo2: ATT, mix: [[20, 0], [24, 1]], shut: true,
        gaze: [[0, [-0.8, 0.8]], [18, [-0.8, 0.6]], [24, [-0.9, 0]]], headPitch: [[0, 0.3], [16, 0.2], [24, 0]], headYaw: [[0, 0.6], [17, 0.6], [25, -0.8]]} as any),
      ...RAILMEN({emo2: WIDE, mix: [[20, 0], [26, 1]]})], focus: null},
  {id: 's01b_out', frames: 68, xin: 4, light: 'RCDAY', set: 'altar', tpl: {...PIC, ...LEFT, lambLook: -1},
    desc: 'By 2.5 s, side-on: he strides out left to right AGAINST the stream of worshippers crossing right to left with lambs and baskets, behind him and in front of him, the only one going the wrong way; a man stops and turns to stare, a boy points; the lamb stands alone at the altar behind him',
    cam: {pos: [[0, [-5.3, 1.2, 7.6]], [68, [-3.0, 1.25, 7.2]]], look: [[0, [-5.3, 1.15, 0]], [68, [-3.0, 1.15, 0]]], fov: 50}, arrive: 8,
    cast: [WK('giver', -6.0, 0.1, 0.0632, 68, {emo: ATT, gaze: [0.4, 0], headPitch: -0.04, lean: 0.4}),
      STOP('crowd3', -4.2, -1.4, -0.05, 58, 68, 99, {arms: 'carry' as any, holds: LAMB, emo2: ATT, gaze: [0.3, 0], headYaw: 0}), WK('crowd13', -2.4, -2.6, -0.05, 68, {arms: 'carry' as any, holds: LAMB, fo: 9}), WK('crowd7', -1.6, -1.5, -0.05, 68, {arms: 'carry' as any, holds: BASK, fo: 5}),
      WK('crowd1', -3.2, -2.9, -0.05, 68, {arms: 'carry' as any, holds: LAMB, fo: 13}), STOP('crowd11', -5.0, -2.1, -0.05, 42, 68, 99, {arms: 'carry' as any, holds: BASK, emo2: ATT, gaze: [0.3, 0], headYaw: 0}), WK('strongman', 0.6, -1.3, -0.05, 68, {arms: 'carry' as any, holds: LAMB, fo: 8}), WK('potter', 2.2, -2.4, -0.05, 68, {arms: 'carry' as any, holds: BASK, fo: 2}),
      STOP('eliezer', -5.1, 1.9, -0.05, 40, 68, 99, {arms: 'carry' as any, holds: BASK, emo2: ATT, gaze: [0.3, 0], headYaw: 0}), WK('winner', -0.9, 2.0, -0.05, 68, {arms: 'carry' as any, holds: LAMB, fo: 6}), WK('man2', 1.7, 2.9, -0.05, 68, {fo: 3}),
      STOP('man1', -2.9, -3.5, -0.05, 14, 68, 34, {arms: 'carry' as any, holds: LAMB, gaze: [[14, [-0.8, 0]], [34, [0, 0]], [48, [0.8, 0]]], headYaw: [[14, -0.8], [34, 0], [48, 0.9]]}),
      STOP('crowd12', -0.9, -2.0, -0.05, 30, 68, 50, {arms: 'down', armTo: 'point', armT: [[34, 0], [42, 1]], gaze: [[30, [-0.8, 0]], [50, [0, 0]], [64, [0.8, 0]]], headYaw: [[30, -0.8], [50, 0], [64, 0.9]]}),
      ...RAILMEN({emo: WIDE, gaze: [0.8, 0]})], focus: null},
  // 2 "This is Matthew's Gospel, the Sermon on the Mount: Jesus on a Galilee hillside."
  {id: 's02a_hill', frames: 72, light: 'RCNOON', set: 'hill', gal: DRESS, scr: {fg: ['grass']}, tpl: {tags: [SERMON]},
    desc: 'Hard change of place: high noon on the green Galilee hillside; a fast crane down from high on the right to Jesus seated on the rock, calm, mouth closed, His hands opening; a wooden sign JESUS; label MATTHEW\'S GOSPEL / THE SERMON ON THE MOUNT',
    cam: {pos: [[0, [6.5, 9.2, -8.4]], [34, [3.5, JH + 1.5, -10.6]], [72, [2.9, JH + 0.9, -10.9]]], look: [[0, [0, 3.0, -13.4]], [34, [0, JH - 0.45, -13.5]], [72, [0, JH - 0.45, -13.5]]], fov: 40},
    signs: [{p: [-0.95, JH + 0.2, -13.5], w: 0.6, h: 0.2, text: 'JESUS', kind: 'wood'}],
    cast: [JS({shut: true, arms: 'down', armTo: 'open', armT: [[26, 0], [50, 1]], gaze: [[0, [0.3, 0.4]], [72, [-0.1, 0.4]]], headYaw: [[20, 0.3], [72, -0.2]], fo: 30})], focus: null},
  {id: 's02b_crowds', frames: 66, light: 'RCNOON', set: 'hill', gal: DRESS,
    desc: 'From above and behind the rock, craning down: His disciples close, the crowds on the grass, faces turned up and listening; a signpost GALILEE on the slope; the lake and its boats beyond',
    cam: {pos: [[0, [3.6, 8.8, -17.6]], [66, [2.0, 6.2, -15.6]]], look: [[0, [0.3, 2.4, -8.0]], [66, [0, 2.5, -8.6]]], fov: 48},
    signs: [{p: H(-3.3, -3.6, 1.5), w: 1.3, h: 0.38, text: 'GALILEE', kind: 'wood'}],
    cast: [...FISH({}, {headPitch: [[0, -0.1], [30, -0.16], [66, -0.1]] as any}), ...CROWD({crowd9: {headYaw: [[10, 0], [30, 0.8], [50, 0]]}})], focus: null},
  // 3 "The crowd's heard the command: do not murder."
  {id: 's03a_heard', frames: 30, light: 'RCNOON', set: 'hill', gal: DRESS, scr: {fg: ['grass']},
    desc: 'Low in the grass along the listeners: attentive faces, a few slow nods together (they know this command), mouths closed',
    cam: {pos: [[0, [-5.6, hillY(0, -9) + 1.7, -12.0]], [30, [-5.0, hillY(0, -9) + 1.7, -11.6]]], look: [[0, [0.4, hillY(0, -8.0) + 0.7, -8.0]], [30, [0.8, hillY(0, -8.0) + 0.7, -8.0]]], fov: 42}, arrive: 8,
    cast: CROWD({}, ['crowd1', 'crowd2', 'crowd5', 'crowd4', 'crowd9', 'crowd7', 'crowd13', 'crowd6', 'crowd11', 'man2', 'woman', 'crowd12', 'man1'], (i) => ({headPitch: [[2 + (i % 4) * 2, -0.08], [10 + (i % 4) * 2, 0.1], [18 + (i % 4) * 2, -0.08], [26 + (i % 4), 0.06]] as any})), focus: null},
  {id: 's03b_tablet', frames: 38, xin: 3, light: 'RCNOON', set: 'tablet', tpl: {tick: [[9, 0], [16, 1]], tags: [KNEW]},
    desc: 'A stone tablet standing on a rock ledge, carved with exactly: You shall not murder. A firm green tick pops up BESIDE the stone; push-in; label THE COMMAND THEY KNEW',
    cam: {pos: [[0, [1.2, 1.5, 5.6]], [38, [0.6, 1.45, 4.7]]], look: [0.45, 1.3, 0], fov: 48},
    cast: [], focus: null},
  // 4 Jesus (Matthew 5:22) "But I say to you that whoever is angry with his brother without a cause shall be in danger of the judgment. ..."
  {id: 's04a_isay', frames: 62, xin: 3, light: 'RCNOON', set: 'hill', gal: DRESS, scr: {fg: ['grass']},
    desc: 'Jesus on the rock, three-quarter front from low on the right, speaking calmly to the people before Him; His hands open as He speaks',
    cam: {pos: [[0, [2.3, JH - 0.55, -9.6]], [62, [1.6, JH - 0.45, -10.2]]], look: [0, JH - 0.3, -13.2], fov: 36},
    cast: [JS({talk: true, arms: 'down', armTo: 'open', armT: [[8, 0], [30, 1]], gaze: [[0, [0.3, 0.3]], [62, [-0.2, 0.3]]], headYaw: [[0, 0.3], [62, -0.2]]})], focus: null},
  {id: 's04b_brother', frames: 74, light: 'RCAFT', set: 'door', tpl: PIC,
    desc: 'The picture: a village doorway in Galilee. The man in the red robe, angry, fist clenched, turns away from his brother and stalks off down the lane (no blow is struck); his brother is left in the doorway, hurt, a hand half raised after him',
    cam: {pos: [[0, [1.6, 1.45, 5.4]], [74, [1.0, 1.4, 4.6]]], look: [[0, [0.7, 1.2, -1.0]], [74, [0.6, 1.2, -1.0]]], fov: 42},
    cast: [A('giver', [[0, [1.45, 0, -0.7]], [30, [1.45, 0, -0.7]], [74, [4.2, 0, -0.5]]], {pose2: 'walk', poseT: [[29, 0], [30, 1]], rot: E, arms: 'fist' as any, emo: 'stern', gaze: [[0, [-0.6, 0]], [18, [-0.6, 0]], [26, [0.7, 0]]], headYaw: [[0, -0.5], [16, -0.5], [28, 0.9]], lean: [[0, 0], [14, -0.6]]}),
      A('brother', [0, 0.1, -1.7], {emo: ATT, emo2: 'sad', mix: [[20, 0], [28, 1]], arms: 'down', armTo: 'extend' as any, armT: [[36, 0], [52, 0.7], [70, 0.2]], gaze: [[0, [0.6, 0]], [74, [0.9, 0.2]]], headPitch: [[40, 0], [70, 0.14]], headYaw: [[0, 0.4], [74, 0.7]]})], focus: null},
  {id: 's04c_danger', frames: 37, light: 'RCNOON', set: 'hill', gal: DRESS,
    desc: 'Jesus again, closer, from the left, still speaking; one hand lifts a little',
    cam: {pos: [[0, [-1.9, JH - 0.2, -10.3]], [37, [-1.5, JH - 0.2, -10.6]]], look: [0, JH - 0.3, -13.2], fov: 36},
    cast: [JS({talk: true, arms: 'open', armTo: 'bless', armT: [[4, 0], [24, 0.5]], gaze: [[0, [-0.3, 0.3]], [37, [0, 0.3]]], headYaw: [[0, -0.3], [37, 0.1]]})], focus: null},
  {id: 's04d_tick', frames: 37, xin: 3, light: 'RCNOON', set: 'tablet', tpl: {tick: 1, tags: [KNEW]},
    desc: 'The stone tablet again from the other side: the tick still beside it; the carved command sharp and whole',
    cam: {pos: [[0, [-0.7, 1.3, 5.3]], [37, [-0.2, 1.45, 4.7]]], look: [0.27, 1.3, 0], fov: 46},
    cast: [], focus: null},
  // 5 "Wait, anger? He paints a picture."
  {id: 's05a_wait', frames: 26, xin: 3, light: 'RCNOON', set: 'hill', gal: DRESS,
    desc: 'The crowd from beside the rock, listening, heads tipping a little together; a gold question mark pops up over the hillside (over nobody in particular)',
    cam: {pos: [[0, [-2.7, 5.7, -15.1]], [26, [-2.2, 5.3, -14.6]]], look: [-0.3, 2.9, -9.6], fov: 44}, arrive: 8,
    signs: [{p: [[3, H(0.2, -7.2, 1.5)], [10, H(0.2, -7.2, 2.1)], [26, H(0.2, -7.2, 2.15)]], w: 0.62, h: 0.62, text: [[0, ''], [3, '?']], kind: 'gold', tilt: [[3, 0], [26, -0.12]]}],
    cast: [...FISH(), ...CROWD({}, undefined, (i) => ({headYaw: [[4 + (i % 3) * 2, 0], [14 + (i % 3) * 2, i % 2 ? 0.7 : -0.7]] as any}))], focus: null},
  {id: 's05b_court', frames: 32, light: 'RCDAY', set: 'altar', tpl: PIC,
    desc: 'The picture opens: the temple court in Jerusalem from high on the south side, swooping down: pale stone, the great altar with its long ramp and rising smoke, the white and gold sanctuary, a stream of worshippers with lambs and baskets; among them one man in a red robe carrying a lamb',
    cam: {pos: [[0, [3, 9, 24]], [32, [-1, 6, 18]]], look: [[0, [-4.0, 1.6, 0]], [32, [-4.8, 2.0, 0]]], fov: 50}, arrive: 10,
    cast: [WK('giver', 0.6, 0.6, -0.046, 32, {arms: 'carry' as any, holds: LAMB}), WK('crowd3', -1.6, -1.2, -0.042, 32, {arms: 'carry' as any, holds: LAMB, fo: 4}), WK('crowd7', -3.2, 1.8, -0.042, 32, {arms: 'carry' as any, holds: BASK, fo: 9}),
      WK('crowd13', 2.2, 2.2, -0.042, 32, {arms: 'carry' as any, holds: LAMB, fo: 2}), WK('man2', 3.4, -0.6, -0.042, 32, {fo: 6}), WK('crowd1', -0.8, 2.8, -0.042, 32, {arms: 'carry' as any, holds: LAMB, fo: 8}),
      WK('crowd11', 1.4, -1.8, -0.042, 32, {arms: 'carry' as any, holds: BASK, fo: 3}), WK('man1', 4.6, 1.0, -0.042, 32, {arms: 'carry' as any, holds: LAMB, fo: 5}), WK('crowd2', 7, -0.8, -0.042, 32, {fo: 7}), WK('crowd6', 7.8, 0.6, -0.042, 32, {fo: 1}),
      WK('crowd10', 9.5, 1.6, -0.042, 32, {arms: 'carry' as any, holds: BASK, fo: 10}), WK('potter', 5.8, 2.4, -0.042, 32, {arms: 'carry' as any, holds: LAMB, fo: 12}), WK('eliezer', -4.4, -0.4, -0.042, 32, {arms: 'carry' as any, holds: BASK, fo: 11}),
      ...RAILMEN()], focus: null},
  // 6 "For a Galilean, that altar is days away." BACKGROUND, on a parchment map
  {id: 's06_map', frames: 70, light: 'RCIN', set: 'map', tpl: {tags: [TAG, DAYS], walk: MK.map((f) => [f, MT(f)]) as any, lamb: MK.map((f) => [f, mp(f, 0.085, 0, -0.05)]) as any, lambS: 0.085},
    desc: 'A parchment map by lamp light: GALILEE at the top, JERUSALEM and its temple at the bottom, a dotted road between. The camera drops from the whole map to the little man in red walking the road south with his lamb; the dots behind him turn red and three small campfires light one after another (nights on the way). Labels: A PICTURE JESUS PAINTS, BACKGROUND: DAYS ON FOOT',
    cam: {pos: [[0, [0.1, 3.9, 2.7]], ...MK.filter((f) => f >= 26).map((f) => [f, mp(f, 0.3, 0.8, 1.15)] as [number, V3])], look: [[0, [0, 0, 0.1]], ...MK.filter((f) => f >= 26).map((f) => [f, mp(f, 0.03, 0.06, -0.06)] as [number, V3])], fov: 40}, arrive: 8,
    cast: [A('giver', MK.map((f) => [f, mp(f)]), {pose: 'walk', lin: true, rot: 0, s: 0.085, emo: ATT})], focus: null},
  // 7 "Surely the gift comes first? The brother can wait?" the viewer's (and his) unspoken thought; mouth closed
  {id: 's07a_surely', frames: 38, light: 'RCDAY', set: 'altar', tpl: PIC,
    desc: 'At the altar\'s foot, close: he holds the lamb in both arms, looks down at it, then up at the altar one step away, a drop of sweat on his brow; other men with gifts behind him, the ramp beyond',
    cam: {pos: [[0, [-5.5, 1.45, -1.9]], [38, [-5.85, 1.45, -1.6]]], look: [-7.5, 1.28, 0.3], fov: 36},
    cast: [A('giver', G0, {arms: 'carry' as any, holds: LAMB, shut: true, emo: ATT, emo2: 'anxious', mix: [[14, 0], [18, 1]], gaze: [[0, [0, 0.9]], [10, [0, 0.9]], [18, [0.9, -0.3]], [38, [0.9, -0.3]]], headPitch: [[0, 0.18], [10, 0.18], [18, -0.06]], headYaw: [[10, 0], [18, 0.7]]}),
      ...RAILMEN()], focus: null},
  {id: 's07b_wait', frames: 39, light: 'RCDAY', set: 'altar', tpl: PIC,
    desc: 'Low from the other side, the altar towering over him: he half lifts the lamb toward it with a hopeful little smile, then glances back over his shoulder toward the long road home',
    cam: {pos: [[0, [-5.2, 0.55, 3.4]], [39, [-5.5, 0.7, 3.0]]], look: [[0, [-7.7, 1.75, 0.2]], [39, [-7.6, 1.7, 0.2]]], fov: 50},
    cast: [A('giver', G0, {arms: 'carry' as any, armTo: 'offer', armT: [[3, 0], [16, 0.8], [26, 0.8], [36, 0.3]], holds: LAMB, emo: 'compassion', emo2: 'anxious', mix: [[22, 0], [26, 1]], gaze: [[0, [-0.7, -0.4]], [18, [-0.7, -0.4]], [28, [0.9, 0]]], headPitch: [[0, -0.1], [18, -0.12], [28, 0]], headYaw: [[18, -0.5], [28, 0.9]], lean: [[3, 0], [16, -0.7], [28, 0]]})], focus: null},
  // 8 Jesus (Matthew 5:23-24), one unbroken quote, 14.7 s
  {id: 's08a_therefore', frames: 45, light: 'RCNOON', set: 'hill', gal: DRESS,
    desc: 'Jesus front-on, speaking, one hand held out toward the people sitting below',
    cam: {pos: [[0, [-0.6, JH + 0.2, -9.5]], [45, [-0.3, JH + 0.1, -10.0]]], look: [0, JH - 0.34, -13.2], fov: 36},
    cast: [JS({talk: true, arms: 'open', armTo: 'extend' as any, armT: [[10, 0], [30, 1]], gaze: [[0, [0.1, 0.4]], [45, [-0.1, 0.4]]], headYaw: [[0, 0.2], [45, -0.2]]})], focus: null},
  {id: 's08b_bring', frames: 45, light: 'RCDAY', set: 'altar', tpl: PIC,
    desc: 'The picture: he comes up to the altar with the lamb in his arms, the camera running backwards ahead of him; other worshippers with gifts beside and behind him, the east gate and the Mount of Olives beyond',
    cam: {pos: [[0, [-5.6, 1.35, -1.0]], [45, [-7.6, 1.4, -0.8]]], look: [[0, [-2.6, 1.2, 0.4]], [45, [-5.0, 1.2, 0.4]]], fov: 44},
    cast: [WK('giver', -2.6, 0.4, -0.0533, 45, {arms: 'carry' as any, holds: LAMB, emo: 'compassion', gaze: [-0.3, -0.2]}),
      WK('crowd1', -0.4, 1.7, -0.05, 45, {arms: 'carry' as any, holds: LAMB, fo: 5}), WK('crowd11', 0.9, -0.7, -0.05, 45, {arms: 'carry' as any, holds: BASK, fo: 9}), WK('man1', 2.6, 0.9, -0.05, 45, {arms: 'carry' as any, holds: LAMB, fo: 2}),
      WK('crowd7', 4.4, -0.2, -0.05, 45, {fo: 7}), WK('crowd13', 6.5, 1.6, -0.05, 45, {arms: 'carry' as any, holds: BASK, fo: 3}), WK('crowd4', 10, 0.4, -0.05, 45, {fo: 6}), WK('crowd12', 10.8, 1.2, -0.05, 45, {fo: 1})], focus: null},
  {id: 's08c_remember', frames: 50, light: 'RCDAY', set: 'altar', tpl: PIC,
    desc: 'On "and there remember" he stops dead, one step from the altar, the lamb still in his arms: his eyes go wide and far away; slow push-in on his face',
    cam: {pos: [[0, [-4.7, 1.45, -2.0]], [50, [-5.35, 1.45, -1.45]]], look: [[0, [-7.4, 0.98, 0.3]], [50, [-7.54, 1.0, 0.32]]], fov: 32},
    cast: [A('giver', [[0, [-7.22, 0, 0.32]], [8, G0]], {pose: 'walk', pose2: 'stand' as any, poseT: [[7, 0], [8, 1]], lin: true, rot: Wd, arms: 'carry' as any, holds: LAMB, emo: 'compassion', emo2: WIDE, mix: [[9, 0], [12, 1]], gaze: [[0, [0.3, -0.2]], [10, [0.3, -0.2]], [16, [-0.7, -0.5]]], headPitch: [[8, 0], [13, -0.14], [30, -0.08]], lean: [[8, 0], [12, -0.5], [24, 0]]}),
      WK('crowd13', -4.2, 2.4, -0.03, 50, {arms: 'carry' as any, holds: BASK, fo: 3})], focus: null},
  {id: 's08d_against', frames: 50, light: 'RCAFT', set: 'door', tpl: {tags: [TAG], mem: true},
    desc: 'What he remembers, in a soft remembered frame: his brother in the village doorway, hurt, looking down the lane after him, a hand coming up to his chest',
    cam: {pos: [[0, [0.55, 1.5, 3.5]], [50, [0.3, 1.5, 2.7]]], look: [0, 1.42, -1.7], fov: 34},
    cast: [A('brother', [0, 0.1, -1.7], {emo: 'sad', arms: 'down', armTo: 'heart', armT: [[10, 0], [34, 1]], gaze: [[0, [0.8, 0.1]], [50, [0.5, 0.5]]], headPitch: [[0, 0.02], [40, 0.16]], headYaw: [[0, 0.6], [50, 0.3]]})], focus: null},
  {id: 's08e_leave', frames: 68, light: 'RCDAY', set: 'altar', tpl: {...PIC, lamb: [[0, [-7.35, 0.9, 0.18]], [5, [-7.35, 0.9, 0.18]], [12, [-7.15, 0.45, 0.5]], [19, LH]], lambDir: -1, lambLook: [[26, 1], [54, 1], [62, -1]], rope: [[22, 0], [40, 1]], ring: 1.2},
    desc: 'On "leave your gift there before the altar": looking down at the altar\'s foot, he drops to his knees, lowers the lamb to the paving and ties its rope to a bronze ring on the rail (lamb, rope and ring in the middle of the frame); then he stands and looks down at it once; mouth closed',
    cam: {pos: [[0, [-4.6, 1.3, -2.6]], [50, [-4.75, 1.3, -2.45]], [68, [-4.3, 1.4, -2.9]]], look: [[0, [-7.2, 0.5, 0.6]], [20, [-7.2, 0.12, 0.6]], [68, [-7.2, 0.12, 0.6]]], fov: [[0, 40], [50, 40], [68, 50]]},
    cast: [A('giver', [[0, G0], [3, G0], [18, [-7.54, -0.34, 0.32]], [50, [-7.54, -0.34, 0.32]], [64, G0]], {shut: true, arms: 'carry' as any, armTo: 'toward' as any, armT: [[5, 0], [18, 1], [50, 1], [64, 0.2]], down: [[3, 0], [18, 1], [50, 1], [64, 0]], lean: [[3, 0], [18, -2.4], [50, -2.0], [64, 0]], emo: 'sad', emo2: ATT, mix: [[50, 0], [56, 1]], gaze: [[0, [-0.6, 0.8]], [68, [-0.8, 0.8]]], headPitch: [[0, 0.15], [18, 0.3], [50, 0.3], [64, 0.2]], headYaw: 0.5} as any),
      ...RAILMEN()], focus: null},
  {id: 's08f_go', frames: 42, light: 'RCDAY', set: 'altar', tpl: {...PIC, ...LEFT, lambLook: -1},
    desc: 'On "and go your way": from high across the court through a long lens, the one red robe walking out against the whole stream of worshippers; the lamb left tied at the altar behind him',
    cam: {pos: [[0, [-1.0, 3.4, -9.5]], [42, [1.4, 3.2, -9.0]]], look: [[0, [-5.2, 1.0, 0.3]], [42, [-2.6, 1.0, 0.3]]], fov: 30},
    cast: [WK('giver', -5.6, 0.2, 0.0643, 42, {emo: ATT, gaze: [0.4, 0]}),
      WK('crowd3', -3.6, 1.5, -0.042, 42, {arms: 'carry' as any, holds: LAMB, fo: 4}), WK('crowd7', -2.4, 1.0, -0.042, 42, {arms: 'carry' as any, holds: BASK, fo: 9}), WK('crowd13', -1.5, 2.6, -0.042, 42, {arms: 'carry' as any, holds: LAMB, fo: 2}),
      WK('man2', -0.6, 1.9, -0.042, 42, {fo: 6}), WK('crowd1', 0.4, 3.2, -0.042, 42, {arms: 'carry' as any, holds: LAMB, fo: 8}), WK('crowd11', 1.2, 2.0, -0.042, 42, {arms: 'carry' as any, holds: BASK, fo: 3}),
      WK('man1', 2.2, 1.1, -0.042, 42, {arms: 'carry' as any, holds: LAMB, fo: 5}), WK('potter', 3.2, 1.4, -0.042, 42, {arms: 'carry' as any, holds: LAMB, fo: 12}), WK('eliezer', -4.6, 3.2, -0.042, 42, {arms: 'carry' as any, holds: BASK, fo: 11}),
      WK('strongman', 4.0, 2.8, -0.042, 42, {fo: 1}), WK('winner', 0.2, 3.4, -0.042, 42, {arms: 'carry' as any, holds: BASK, fo: 10}), ...RAILMEN({gaze: [-0.8, 0]})], focus: null},
  {id: 's08g_first', frames: 45, light: 'RCNOON', set: 'hill', gal: DRESS, scr: {fg: ['grass']},
    desc: 'Jesus from low on the left, speaking; His hand comes to His chest on "be reconciled"',
    cam: {pos: [[0, [-2.2, JH - 0.45, -10.0]], [45, [-1.7, JH - 0.4, -10.4]]], look: [0, JH - 0.3, -13.2], fov: 36},
    cast: [JS({talk: true, arms: 'open', armTo: 'heart', armT: [[14, 0], [34, 1]], gaze: [[0, [-0.3, 0.2]], [45, [0.1, 0.3]]], headYaw: [[0, -0.3], [45, 0.2]]})], focus: null},
  {id: 's08h_reconciled', frames: 50, light: 'RCAFT', set: 'door', tpl: PIC,
    desc: 'On "to your brother": the village lane again; the man in red comes quickly up to the door, stops, and holds out an open hand to his brother, who looks up (we are not shown the answer)',
    cam: {pos: [[0, [1.9, 1.4, 5.2]], [50, [0.9, 1.4, 4.2]]], look: [[0, [1.4, 1.2, -1]], [50, [0.65, 1.2, -1.1]]], fov: 40},
    cast: [A('giver', [[0, [3.0, 0, -0.65]], [26, [1.35, 0, -0.75]], [50, [1.35, 0, -0.75]]], {pose: 'walk', pose2: 'stand' as any, poseT: [[25, 0], [26, 1]], lin: true, rot: Wd, arms: 'down', armTo: 'extend' as any, armT: [[27, 0], [40, 1]], emo: 'sad', emo2: ATT, mix: [[26, 0], [32, 1]], gaze: [[26, [-0.7, 0]], [50, [-0.7, 0]]], headYaw: [[26, 0], [34, -0.6]], headPitch: [[26, 0], [40, 0.08]]}),
      A('brother', [0, 0.1, -1.7], {emo: 'sad', emo2: ATT, mix: [[32, 0], [38, 1]], gaze: [[0, [0.2, 0.6]], [28, [0.2, 0.6]], [36, [0.8, 0]]], headPitch: [[0, 0.16], [28, 0.16], [38, 0]], headYaw: [[28, 0], [38, 0.7]]})], focus: null},
  {id: 's08i_offer', frames: 63, light: 'RCDAY', set: 'altar', tpl: {...PIC, ...LEFT, lambLook: [[0, -1], [40, -1], [48, 1]]},
    desc: 'On "and then come and offer your gift": the great altar head-on, its ramp to the side, the smoke rising before the white and gold sanctuary; the lamb waits at the rail among the other men\'s gifts; slow rise and push',
    cam: {pos: [[0, [0.5, 0.5, 1.0]], [63, [-1.6, 0.9, 1.2]]], look: [[0, [-12, 3.4, 2.4]], [63, [-12, 3.2, 2.2]]], fov: 56},
    cast: [A('crowd9', [-7.45, 0, -0.9], {arms: 'carry' as any, holds: LAMB, emo: ATT, gaze: [[0, [0, 0]], [20, [-0.7, 0.6]]], headYaw: [[10, 0], [22, -0.6]]}), A('crowd5', [-7.45, 0, 2.6], {arms: 'carry' as any, holds: BASK, emo: ATT, gaze: [[14, [0, 0]], [30, [0.7, 0.6]]], headYaw: [[20, 0], [32, 0.6]], fo: 11})], focus: null},
  // 9 "The gift waits. He takes the road."
  {id: 's09a_waits', frames: 31, light: 'RCDAY', set: 'altar', tpl: {...PIC, ...LEFT, lambLook: [[0, 1], [14, 1], [18, -1]]},
    desc: 'Beat one: the lamb alone at the altar\'s foot, its rope on the bronze ring, ears twitching, the smoke rising; it turns its head toward the gate',
    cam: {pos: [[0, [-5.5, 0.62, -0.8]], [31, [-5.85, 0.6, -0.45]]], look: [-6.95, 0.05, 0.87], fov: 38}, arrive: 8,
    cast: [], focus: null},
  {id: 's09b_road', frames: 32, light: 'RCAFT', set: 'road', tpl: PIC, dust: {who: 0, until: 32},
    desc: 'Beat two: the dusty road north in late light; the man in red, small and fast, alone, a signpost GALILEE ahead of him; the camera tracks beside him',
    cam: {pos: [[0, [1.8, 1.1, 6.6]], [32, [-0.8, 1.15, 6.1]]], look: [[0, [1.6, 1.15, 0.3]], [32, [-0.8, 1.15, 0.3]]], fov: 46}, arrive: 8,
    signs: [{p: [-0.9, 1.9, -2.6], w: 1.3, h: 0.38, text: 'GALILEE', kind: 'wood'}],
    cast: [WK('giver', 2.0, 0.3, -0.075, 32, {emo: ATT, gaze: [-0.4, 0], lean: 0.5})], focus: null},
  // 10 "Jesus says to settle quickly, before it reaches the judge." paraphrase of verse 25; badge MATTHEW 5:25-26 + PARAPHRASE
  {id: 's10a_way', frames: 36, light: 'RCDUSK', set: 'road', tpl: {tags: [TAG, PARA], cool: true},
    desc: 'Still His picture, at dusk: two men on the same road, side by side, stiff, not looking at each other',
    cam: {pos: [[0, [-2.6, 1.3, 5.6]], [36, [-4.2, 1.3, 5.0]]], look: [[0, [1.1, 1.3, 0.4]], [36, [-0.9, 1.3, 0.4]]], fov: 42}, arrive: 8,
    cast: [WK('man1', 0.9, 0.05, -0.055, 36, {emo: 'stern', gaze: [0.2, -0.5], headPitch: -0.06}), WK('crowd13', 1.35, 0.85, -0.055, 36, {emo: 'stern', gaze: [0.2, 0.5], headPitch: 0.06, fo: 7})], focus: null},
  {id: 's10b_judge', frames: 32, light: 'RCNIGHT', set: 'judge', tpl: {tags: [TAG, PARA], coin: true, fill: 1},
    desc: 'Where that road ends: a town-gate court after sunset. The judge sits on his stone seat on the dais, grave, mouth closed; an officer in olive stands by with a staff; right behind them the heavy iron-bound prison door in torch light',
    cam: {pos: [[0, [-1.9, 1.7, 3.4]], [32, [-1.3, 1.6, 2.6]]], look: [1.5, 1.25, -3.0], fov: 50}, arrive: 6,
    cast: [A('judge', [0, 0.5, -2.4], {pose: 'sit', emo: 'stern', arms: 'down', armTo: 'gesture', armT: [[8, 0], [22, 0.7]], gaze: [[0, [-0.2, 0]], [32, [0.3, 0]]], headPitch: [[6, 0], [20, 0.08]]}),
      A('eliezer', [2.05, 0, -2.5], {emo: 'stern', gaze: [-0.5, 0], holds: 'staff'})], focus: null},
  {id: 's10c_coin', frames: 32, light: 'RCNIGHT', set: 'judge', tpl: {tags: [TAG, PARA], coin: true, fill: 1},
    desc: 'Macro: the stone sill of the barred prison window; on it one small dull bronze coin (the last penny), torch light flickering across it',
    cam: {pos: [[0, [5.66, 1.44, -2.62]], [32, [5.52, 1.38, -2.84]]], look: [5.36, 1.275, -3.26], fov: 30}, arrive: 8,
    cast: [], focus: null},
  // 11 "Paul later writes: God reconciled us to Himself through Jesus Christ." narrated; label PAUL . 2 CORINTHIANS 5:18 / A LATER LETTER
  {id: 's11a_paul', frames: 62, light: 'RCIN', set: 'study', tpl: {tags: [PAULT]},
    desc: 'Years later: Paul at a table by an arched window at dusk, writing a letter with a reed pen by one clay lamp; he pauses and looks up. Label: PAUL . 2 CORINTHIANS 5:18 / A LATER LETTER',
    cam: {pos: [[0, [1.1, 1.3, 1.9]], [62, [0.6, 1.25, 1.45]]], look: [-0.05, 1.12, -0.5], fov: 40}, cine: {hand: 0.012},
    cast: [A('paul', [-0.12, 0.26, -0.66], {pose: 'sit', arms: 'write' as any, armTo: 'hold' as any, armT: [[0, 0], [10, 0.25], [20, 0], [30, 0.25], [40, 0], [48, 1]], holds: 'pen' as any, emo: ATT, shut: true, gaze: [[0, [-0.2, 0.9]], [40, [0.1, 0.9]], [50, [0.2, -0.2]]], headPitch: [[0, 0.22], [40, 0.24], [52, 0]], lean: [[0, 1.2], [40, 1.2], [52, 0.4]]})], focus: null},
  {id: 's11b_christ', frames: 59, light: 'RCNOON', set: 'hill', gal: DRESS, tpl: {tags: [PAULT]},
    desc: 'Jesus on the hillside from the front and a little above, mouth closed, His hands opening toward the people below (no halo, no crown); the PAUL label stays up, so the words are plainly Paul\'s',
    cam: {pos: [[0, [0.9, JH + 0.5, -9.6]], [59, [0.6, JH + 0.3, -10.2]]], look: [0, JH - 0.5, -13.2], fov: 36},
    cast: [JS({shut: true, emo: ATT, arms: 'down', armTo: 'toward' as any, armT: [[6, 0], [32, 1]], gaze: [[0, [0.1, 0.5]], [59, [0, 0.5]]], headPitch: [[0, 0], [30, 0.06]]})], focus: null},
  // 12 "His gift's still at the altar. Who do you need to see first?"
  {id: 's12a_still', frames: 45, light: 'RCGOLD', set: 'altar', tpl: {...PIC, ...LEFT, lambLook: [[0, -1], [26, -1], [32, 1]]},
    desc: 'Late light: the lamb still waiting at the altar\'s foot, the rope on the ring, looking toward the gate, then down',
    cam: {pos: [[0, [-5.0, 0.72, 2.4]], [45, [-5.4, 0.7, 2.1]]], look: [[0, [-7.0, 0.1, 0.8]], [45, [-7.0, 0.08, 0.8]]], fov: 40},
    cast: [], focus: null},
  {id: 's12b_last', frames: 84, light: 'RCGOLD', set: 'altar', tpl: {...PIC, ...LEFT, lambLook: -1},
    desc: 'The frame-0 camera again, pulling back and up: the lamb waiting at the altar\'s foot, the horns, the smoke, the ramp; other worshippers keep streaming in past it; nobody in red. The question card comes up',
    cam: {pos: [[0, [-4.9, 0.6, -3.0]], [84, [-2.6, 2.5, -6.0]]], look: [[0, [-7.3, 1.25, 0.5]], [84, [-7.6, 1.8, 0.6]]], fov: [[0, 48], [84, 52]]}, arrive: false,
    cast: [...RAILMEN(), WK('crowd3', -2.4, 0.4, -0.036, 84, {arms: 'carry' as any, holds: LAMB, fo: 4}), WK('crowd13', -0.4, 2.2, -0.036, 84, {arms: 'carry' as any, holds: BASK, fo: 2}), WK('man1', 0.6, -0.2, -0.036, 84, {arms: 'carry' as any, holds: LAMB, fo: 5}),
      WK('crowd1', 2.6, 1.4, -0.036, 84, {arms: 'carry' as any, holds: LAMB, fo: 8}), WK('crowd11', 4.2, 0.2, -0.036, 84, {arms: 'carry' as any, holds: BASK, fo: 3})], focus: null},
];
const shots: Shot[] = raw.map((s) => ({xin: 6, ...s, rig: 'card' as const}));

export const Q106: Episode = {id: 'q106', shots, mouth: mouth as any, shapes: shapes as any};

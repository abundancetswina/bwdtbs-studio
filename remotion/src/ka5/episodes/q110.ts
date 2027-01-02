import {Episode, Shot, Act, V3} from '../Engine';
import {hillY, onHill} from '../../rc/hill';
import type {MktArms} from '../../rc/Market';
import mouth from './q110_mouth.json';
import shapes from './q110_shapes.json';

// q110 He Swore on His Own Head. Over a Cracked Jar. (Matthew 5:31-37), 2 Jan 2027. RC card look, gospel lane, biblical world only.
// Voiced lines: work/q110/lines.json (16 lines; narr_rc + jesus). Word timings: work/q110/tools/words.json. The voice ends at
// 55.41 s; the cut is 1695 frames = 56.5 s (the question card holds over the tail).
// Jesus speaks only line 5 (Matthew 5:34-35), line 7 (5:36) and line 10 (5:37); His mouth moves only in s05a, s07, s10a and s10b.
// Everyone else, and He in every other shot, has `shut`.
// Bible-check picture rules: the seller, the buyer and the shoppers are OUR picture: the camera-fixed label A PICTURE is up in every
// market shot, they are never badged, named or in a frame with Jesus. Divorce is never shown: one rolled, tied certificate. Line 5:
// sky and land only, no figure and no literal throne. 2 Corinthians 1:19: nobody's mouth moves; the page shows only spoken words.
const A = (who: string, p: any, o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
const H = onHill, PI = Math.PI;
const SG = 'sitg' as any, ATT = 'attentive' as any, WIDE = 'wide' as any, BACK = 'back' as any, CAUGHT = 'caught' as any;
// ---------- labels fixed to the camera ----------
const PICT = {t: 'A PICTURE', u: -0.5, v: 0.88, w: 0.36, h: 0.2};
const PIC = {tags: [PICT]};
const SERMON = {t: "MATTHEW'S GOSPEL\nTHE SERMON ON THE MOUNT", u: 0, v: 0.78, w: 0.66, h: 0.2};
const PAUL = {t: 'PAUL', u: 0.06, v: 0.86, w: 0.3, h: 0.3};
// ---------- the hillside, early morning ----------
const JP: V3 = [0, hillY(0, -13.2) + 0.14, -13.2];
const JH = JP[1] + 1.08;
const JS = (o: Partial<Act> = {}) => A('jesus', JP, {pose: 'sit', emo: 'compassion', shut: true, ...o});
const JT = (o: Partial<Act> = {}) => A('jesus', JP, {pose: 'sit', emo: 'compassion', shut: true, noblink: true, talk: true, ...o}); // the lip-sync shapes win while He speaks; the rest mouth between words is closed
const F4: [string, number, number][] = [['peter', -0.72, -12.1], ['john', 0.72, -12.0], ['andrew', -0.36, -11.0], ['james', 0.36, -10.9]];
const FISH = (ov: Record<string, Partial<Act>> = {}): Act[] => F4.map(([w, x, z], i) => A(w, H(x, z), {pose: SG, emo: ATT, shut: true, gaze: [(-x) * 0.25, -0.5], headPitch: -0.1, fo: i * 9, ...(ov[w] ?? {})}));
const SEATS: [string, number, number][] = [['crowd1', -1.2, -9.4], ['crowd2', 1.2, -9.4], ['crowd5', 2.9, -9.2], ['crowd8', -2.6, -9.3], ['crowd3', -2.2, -8.0], ['crowd4', -0.75, -8.0], ['crowd9', 0.8, -8.0], ['crowd10', -3.3, -7.7], ['crowd6', -1.3, -6.6], ['crowd11', 1.4, -6.6], ['crowd14', -2.9, -6.4], ['man1', -2.0, -5.2], ['woman', -0.7, -5.2], ['crowd12', 0.8, -5.2]];
const CROWD = (ov: Record<string, Partial<Act>> = {}): Act[] => SEATS.map(([w, x, z], i) => A(w, H(x, z), {pose: SG, emo: i % 3 === 1 ? 'compassion' : ATT, shut: true, gaze: [(-x) * 0.12, -0.4], headPitch: -0.08, fo: i * 7, ...(ov[w] ?? {})}));
const DRESS = {dress: true};
// ---------- the seller (card `seller`, big hands from rc/Market.tsx) ----------
const SP: V3 = [0.12, 0.12, -0.24], SQ: V3 = [0.36, 0.12, -0.24]; // behind the counter; a little to the right in the evening
const SELL = (o: Partial<Act> = {}, p: any = SP) => A('seller', p, {arms: BACK, shut: true, smirk: 1, emo: 'confident', ...o});
const W = (x: number, y: number, z: number): V3 => [x - SP[0], y - SP[1], z - SP[2]], Q = (x: number, y: number, z: number): V3 => [x - SQ[0], y - SQ[1], z - SQ[2]];
const SA = (o: Partial<MktArms>, at: any = SP): MktArms => ({at, robe: '#1fa763', skin: '#e0ac80', s: 0.9, ...o});
const CR = W(0.23, 0.97, 0.47), CL = W(0.17, 0.98, 0.47); // a hand flat over the crack
const EL = W(-0.2, 1.0, 0.3), ER = W(0.58, 1.0, 0.3);           // elbows that reach round the jar, not through it
const RL = W(-0.2, 0.84, 0.05), RR = W(0.56, 0.84, 0.05);  // hands resting on the counter
// ---------- shoppers ----------
const BP: V3 = [-0.56, 0, 0.1]; // the buyer at the end of the counter, the jar between them, evening
// her walk in s14a: hands and shoulders follow the card's own walk cycle (distance walked / 1.24 m a cycle), then settle into s14b's first pose
const WP0: V3 = [-1.45, 0, -2.3], WN = 34;
const WK = Array.from({length: WN + 9}).map((_, f) => { const d = Math.hypot(BP[0] - WP0[0], BP[2] - WP0[2]) * Math.min(f, WN - 1) / WN, ph = d / 1.24 * PI * 2, w = f < WN - 1 ? 1 : Math.max(0, 1 - (f - WN + 1) / 7), sn = Math.sin(ph) * w, bob = (Math.pow(Math.abs(Math.sin(ph)), 0.7) - 0.5) * 0.0645 * (f < WN ? 1 : 0); return {f, sn, bob}; });
const WALK_ARMS: MktArms = {at: [[0, WP0], [WN, BP]], lin: true, robe: '#d9523e', skin: '#dca67a', s: 0.8, l: WK.map(({f, sn, bob}) => [f, [-0.3, 0.56 - bob + 0.05 * Math.abs(sn), 0.05 - 0.2 * sn]] as [number, V3]), r: WK.map(({f, sn, bob}) => [f, [0.3, 0.56 - bob + 0.05 * Math.abs(sn), 0.08 + 0.2 * sn]] as [number, V3]),
  shy: WK.map(({f, bob}) => [f, 1.13 - bob] as [number, number]), eR: [0.2, 0.84, 0.2], eRk: 0, palmL: -1, palmR: -1, openL: 0.5, openR: 0.4};
const SHOP = (who: string, p: any, o: Partial<Act> = {}) => A(who, p, {arms: BACK, shut: true, ...o});
const CLO: Record<string, [string, string]> = {buyer: ['#d9523e', '#dca67a'], crowd7: ['#c88a4a', '#d4a070'], crowd13: ['#4a7a8a', '#dcaa80'], crowd9: ['#9a9a7a', '#c8946a'], crowd11: ['#7a6a9a', '#e2b088']};
const AR = (who: string, at: any, o: Partial<MktArms>): MktArms => ({at, robe: CLO[who][0], skin: CLO[who][1], s: 0.76, face: true, ...o});
const FO_L: V3 = [0.13, 1.0, 0.15], FO_R: V3 = [-0.13, 0.93, 0.2], DN_L: V3 = [-0.3, 0.52, 0.06], DN_R: V3 = [0.3, 0.52, 0.06];
const FOLD = (who: string, at: any, o: Partial<MktArms> = {}) => AR(who, at, {l: FO_L, r: FO_R, palmL: -1, palmR: -1, openL: 0.3, openR: 0.3, el: 0.75, ...o});
const B1: V3 = [-0.28, 0, 2.3], M1: V3 = [0.16, 0, 3.1], M2: V3 = [0.6, 0, 2.4]; // the three, seen from behind the counter
const HA: V3 = [-2.22, 0, 1.4], HB: V3 = [-0.98, 0, 1.4]; // the handshake
const BUY = (r: any, o: Partial<MktArms> = {}): MktArms => ({at: BP, robe: '#d9523e', skin: '#dca67a', s: 0.8, l: [-0.3, 0.56, 0.05], r, eR: [0.2, 0.84, 0.2], palmL: -1, palmR: -1, openL: 0.5, openR: 0.5, ...o});

const raw: Shot[] = [
  // 1 "He swears by heaven, by earth, by his own head. He's selling a cracked jar." HOOK
  {id: 's01a_hook', frames: 46, light: 'RCDAY', set: 'market', tpl: PIC,
    mkt: {rot: 0, leak: [[0, 0.5], [46, 0.9]], jet: [[0, 0.12], [22, 0.12], [27, 1], [37, 1], [42, 0.3], [46, 0.3]], jetUp: 0.9, jetAt: [0.01, 0.29, 0.33], wob: [[22, 0], [26, 0.04], [30, -0.03], [34, 0.02], [38, 0]], wet: [[0, 0.5], [46, 0.85]], drip: 1, pud: 0.5,
      arms: [SA({l: [[0, W(-0.36, 1.5, 0.1)], [5, W(-0.36, 1.63, 0.14)], [12, W(-0.36, 1.58, 0.13)], [29, W(-0.36, 1.63, 0.14)], [37, CL], [46, CL]], r: [[0, CR], [33, CR], [42, W(0.66, 1.5, 0.2)], [46, W(0.66, 1.44, 0.24)]], eL: EL, eLk: [[28, 0], [36, 1]], eR: ER, eRk: [[34, 1], [41, 0]], palmL: [[29, 1], [33, -1]], palmR: -1, openL: 1, openR: [[24, 0.5], [28, 1]], dripR: [[35, 0], [39, 1]]})]},
    desc: 'HOOK, frame 0: a potter\'s stall in a sunny market lane. The seller (emerald robe, grey-streaked beard and wild grey hair) is mid-oath: one big hand flung up to heaven, the other clamped over the front of a tall jar, a proud closed smile, water already dripping. At f24-28 (0.9 s) water squirts out between his fingers in arcs; his eyes pop, and he switches hands: the raised hand slams down over the crack, the wet one comes off dripping. Corner label: A PICTURE',
    cam: {pos: [[0, [0.66, 1.2, 2.58]], [8, [0.32, 1.24, 2.56]], [24, [0.26, 1.24, 2.54]], [31, [0.2, 1.22, 2.4]], [46, [0.16, 1.22, 2.3]]], look: [[0, [0.1, 1.12, 0]], [24, [0.1, 1.13, 0]], [46, [0.14, 1.06, 0]]], fov: 52}, arrive: false,
    cast: [SELL({emo2: WIDE, mix: [[25, 0], [27, 1]], smirk: [[0, 1], [24, 1], [29, -0.8]], noblink: true, gaze: [[0, [0, -0.7]], [24, [0, -0.5]], [29, [0.1, 1]], [46, [0.1, 0.9]]], headPitch: [[0, -0.12], [24, -0.12], [30, 0.14]], headYaw: [[0, -0.5], [20, 0.2], [30, 0.2]], lean: [[0, -0.4], [22, -0.2], [30, 0.5], [40, -0.3], [46, 0]]})], focus: null},
  {id: 's01b_head', frames: 42, xin: 3, light: 'RCDAY', set: 'market', tpl: PIC,
    mkt: {rot: 0, leak: 0.9, jet: [[0, 0.3], [5, 0.12], [22, 0.12], [26, 0.8], [42, 0.7]], jetUp: 0.6, jetAt: [0.01, 0.29, 0.33], wet: [[0, 0.85], [42, 1]], drip: 1, pud: [[0, 0.55], [42, 0.65]],
      arms: [SA({l: CL, r: [[0, W(0.66, 1.44, 0.24)], [6, W(0.64, 1.02, 0.34)], [13, W(0.64, 0.98, 0.34)], [20, W(0.24, 1.82, -0.15)], [23, W(0.19, 1.73, -0.15)], [42, W(0.19, 1.735, -0.15)]], rollR: [[14, 0], [20, 0.75]], eL: EL, palmL: -1, palmR: -1, openL: [[22, 0.6], [26, 1]], openR: [[0, 1], [4, 0.4], [14, 0.4], [20, 1]], ptR: [[3, 0], [4, 1], [14, 1], [15, 0]], dripR: [[0, 1], [18, 0.7], [42, 0.5]]})]},
    desc: 'From the left and lower: the other hand now clamps the jar; the wet hand stabs a finger down at the ground (by earth), then slaps flat on top of his own grey head (by his own head), drops flying; the jar squirts again under his palm; he holds the smile',
    cam: {pos: [[0, [-0.55, 1.16, 2.15]], [42, [-0.36, 1.2, 1.9]]], look: [[0, [0.24, 1.06, 0]], [18, [0.22, 1.1, 0]], [42, [0.22, 1.1, 0]]], fov: 50},
    cast: [SELL({emo2: WIDE, mix: [[26, 0], [27, 1]], smirk: [[0, -0.5], [6, 0.8], [26, 0.9], [32, -0.5]], noblink: true, gaze: [[0, [0, 0.9]], [14, [0.4, 0.9]], [20, [0, -0.8]], [27, [0, 0]], [42, [0, 0.9]]], headPitch: [[0, 0.1], [14, 0.1], [21, 0], [24, 0.14], [30, 0.04]], lean: [[0, 0], [8, 0.5], [18, 0], [23, 0.3], [30, 0]]})], focus: null},
  {id: 's01c_crack', frames: 48, xin: 3, light: 'RCDAY', set: 'market', tpl: PIC,
    mkt: {rot: 0, leak: 1, jet: [[0, 0.5], [22, 0.45], [26, 0], [33, 0], [36, 1], [48, 0.85]], jetUp: [[0, 0.3], [30, 0.3], [36, 0.9]], jetAt: [[0, [0.0, 0.29, 0.26]], [48, [0.0, 0.29, 0.26]]], wob: [[33, 0], [36, 0.05], [40, -0.03], [44, 0]], wet: 1, drip: 1, pud: [[0, 0.65], [48, 0.78]],
      arms: [SA({l: [[0, CL], [4, CL], [13, W(-0.06, 0.96, 0.34)], [48, W(-0.07, 0.96, 0.33)]], r: [[0, W(0.66, 1.3, 0.3)], [14, W(0.5, 1.12, 0.46)], [24, W(0.29, 1.03, 0.46)], [34, W(0.29, 1.03, 0.46)], [40, W(0.64, 1.26, 0.44)]], eL: EL, eLk: [[4, 1], [13, 0]], palmL: -1, palmR: -1, openR: [[10, 1], [14, 0.4], [34, 0.4], [38, 1]], ptR: [[11, 0], [12, 1], [34, 1], [35, 0]], rollL: 0.2, dripR: [[34, 0], [38, 1]], dripL: 0.6})]},
    desc: 'The reveal, close: his hand slides off and there it is: a long black crack down the front of the jar with a chipped hole, water running out of it over the counter. He corks the hole with one finger, it holds for a moment (small smile), then it bursts out harder',
    cam: {pos: [[0, [0.46, 1.24, 2.1]], [30, [0.36, 1.18, 1.7]], [48, [0.34, 1.2, 1.8]]], look: [[0, [0.18, 1.1, 0]], [30, [0.18, 1.1, 0.1]], [48, [0.18, 1.1, 0.1]]], fov: 49},
    cast: [SELL({emo: 'sad' as any, emo2: WIDE, mix: [[34, 0], [35, 1]], smirk: [[0, -0.5], [20, -0.4], [29, 0.9], [34, 0.9], [38, -0.9]], noblink: true, gaze: [[0, [0.1, 0.9]], [26, [0.1, 0.9]], [30, [0, 0]], [34, [0, 0]], [38, [0, 0.9]]], headPitch: [[0, 0.14], [26, 0.14], [31, 0], [34, 0], [39, 0.12]], lean: [[14, 0], [26, 0.5], [34, 0.3], [39, -0.6], [48, -0.2]]})], focus: null},
  // 2 "Picture a market, in Jesus' day. Nobody's buying it."
  {id: 's02a_lane', frames: 54, light: 'RCDAY', set: 'market', tpl: PIC,
    mkt: {rot: [[0, 0], [20, 0], [40, PI]], leak: 1, jet: [[0, 0.5], [18, 0.3], [30, 0]], jetUp: 0.2, wet: 1, drip: 1, pud: [[0, 0.8], [54, 0.95]],
      arms: [SA({l: [[0, W(-0.1, 1.02, 0.38)], [20, W(-0.08, 1.02, 0.34)], [30, W(0.14, 1.06, 0.52)], [42, W(-0.08, 1.02, 0.3)]], r: [[0, W(0.5, 1.02, 0.38)], [20, W(0.48, 1.02, 0.34)], [30, W(0.5, 1.02, 0.12)], [42, W(0.48, 1.02, 0.3)]], palmL: -1, palmR: -1, openL: 0.5, openR: 0.5})]},
    desc: 'The camera cranes down past the striped awnings into a busy Galilean market lane (cloths on lines, baskets of fruit, cloth rolls, houses, hills) to the stall: the puddle on the ground is growing, and the seller sneaks the jar round so that the crack points at himself, all innocence; a man walks past with a glance and keeps walking',
    cam: {pos: [[0, [-2.3, 4.0, 4.3]], [34, [-0.95, 2.1, 3.9]], [54, [-0.7, 1.85, 3.7]]], look: [[0, [-0.5, 1.5, -3]], [34, [0.15, 1.05, 0.2]], [54, [0.18, 1.0, 0.3]]], fov: 46}, arrive: false,
    cast: [SELL({smirk: [[0, 0.3], [44, 1]], gaze: [[0, [-0.9, 0]], [20, [0.9, 0]], [42, [-0.5, -0.5]]], headYaw: [[0, -0.6], [18, 0.6], [42, -0.3]], headPitch: [[40, 0], [48, -0.1]]}),
      A('crowd9', [[0, [0.3, 0, 2.15]], [54, [1.75, 0, 2.15]]], {pose: 'walk', rot: PI / 2, lin: true, shut: true}), A('crowd14', [[0, [-1.9, 0, -5.6]], [54, [-1.75, 0, -4.4]]], {pose: 'walk', lin: true, shut: true, fo: 9}), A('crowd1', [-1.0, 0, -8.2], {shut: true, fo: 20}), A('crowd6', [-0.55, 0, -6.6], {shut: true, fo: 4})], focus: null},
  {id: 's02b_three', frames: 40, light: 'RCDAY', set: 'market', tpl: PIC,
    mkt: {rot: PI, leak: 1, wet: 1, drip: 1, pud: 1, arms: [FOLD('buyer', B1), FOLD('crowd13', M2), FOLD('crowd7', M1)]},
    desc: 'From behind the counter, over the jar (the crack now points at us and keeps running): three shoppers, arms folded, not impressed: the woman tilts her head at the puddle, the man in blue-grey shakes his head slowly, the tall one looks away',
    cam: {pos: [[0, [0.38, 1.72, -1.15]], [40, [0.24, 1.66, -0.95]]], look: [[0, [0.17, 1.12, 2.0]], [40, [0.17, 1.1, 2.0]]], fov: 44},
    cast: [SHOP('buyer', B1, {headYaw: [[4, 0], [14, -0.7], [40, -0.5]], gaze: [[0, [0, 0]], [12, [0.2, 0.9]], [28, [0.2, 0.9]], [34, [0, 0]]], lean: [[4, 0], [16, 0.6]]}), SHOP('crowd13', M2, {emo: 'stern', headYaw: [[4, 0], [10, 0.8], [17, -0.8], [24, 0.8], [31, 0]]}), SHOP('crowd7', M1, {gaze: [[0, [0, 0.2]], [18, [0, 0.2]], [26, [1, -0.3]]], headYaw: [[16, 0], [27, 0.9]], lean: [[16, 0], [30, 0.4]]})], focus: null},
  // 3 "This is Matthew's Gospel, the Sermon on the Mount. Jesus is teaching on a Galilee hillside."
  {id: 's03a_galilee', frames: 50, light: 'RCLATE', set: 'aloft', tpl: {tags: [SERMON]},
    desc: 'Change of place: early light over the land of Galilee from the air: fields, white villages, the lake with small boats; the camera glides down toward the near hills. Label: MATTHEW\'S GOSPEL / THE SERMON ON THE MOUNT',
    cam: {pos: [[0, [-8, 44, 6]], [50, [-2, 31, -14]]], look: [[0, [0, 0, -72]], [50, [0, 4, -84]]], fov: 52}, arrive: false, mkt: {}, cast: [], focus: null},
  {id: 's03b_crowd', frames: 48, light: 'RCDAWN', set: 'hill', gal: DRESS,
    desc: 'The hillside in early morning light, from the left, just above the seated listeners, tracking across them: faces turned up to Jesus on the rock beyond; the lake side glows. Sign GALILEE',
    cam: {pos: [[0, [-4.1, hillY(0, -6.4) + 2.3, -5.9]], [48, [-2.5, hillY(0, -7.4) + 2.0, -6.9]]], look: [[0, [0.3, hillY(0, -11) + 0.7, -11.6]], [48, [0.3, hillY(0, -11.6) + 0.85, -12.2]]], fov: 40},
    signs: [{p: H(1.75, -14.2, 1.95), w: 1.2, h: 0.36, text: 'GALILEE', kind: 'wood'}],
    cast: [JS({arms: 'down', armTo: 'open', armT: [[6, 0], [28, 1]], gaze: [0.3, 0.3]}), ...FISH({john: {headYaw: [[8, 0], [22, -0.6], [40, 0]]}, peter: {headPitch: [[14, -0.1], [24, 0.04], [34, -0.1]]}}), ...CROWD({crowd6: {headYaw: [[10, 0], [26, 0.6]]}, crowd2: {headYaw: [[4, 0.3], [24, -0.5]]}, crowd5: {headPitch: [[10, -0.1], [20, 0.06], [30, -0.1]]}, crowd9: {headYaw: [[14, 0], [30, 0.6]]}}).filter((a) => !['crowd1', 'crowd3', 'crowd8'].includes(a.who))], focus: null},
  {id: 's03c_jesus', frames: 58, xin: 3, light: 'RCDAWN', set: 'hill', gal: DRESS, scr: {fg: ['olive']},
    desc: 'Jesus seated on the rock, teaching, from the left and below; His hands open toward the people; mouth closed (the narrator speaks). Sign JESUS',
    cam: {pos: [[0, [-2.5, JH - 0.55, -10.2]], [58, [-1.7, JH - 0.45, -10.6]]], look: [[0, [0.1, JH - 0.3, -13.2]], [58, [0.05, JH - 0.3, -13.2]]], fov: 36},
    signs: [{p: [0.72, JH + 0.5, -13.6], w: 0.56, h: 0.19, text: 'JESUS', kind: 'wood'}],
    cast: [JS({arms: 'open', armTo: 'toward' as any, armT: [[6, 0], [24, 1], [44, 0.4]], gaze: [[0, [-0.5, 0.3]], [30, [0.4, 0.4]], [58, [0, 0.3]]], headYaw: [[0, -0.5], [30, 0.4], [58, 0]], headPitch: [[14, 0], [26, 0.08], [40, 0]]})], focus: null},
  // 4 "He's just spoken about divorce. Marriage matters to Him. Now, every other promise."
  {id: 's04a_paper', frames: 55, light: 'RCDAWN', set: 'hill', gal: DRESS, mkt: {roll: {p: [0.53, hillY(0, -14) + 0.61, -13.25], r: -0.3, s: 0.72}},
    desc: 'A rolled certificate, tied shut with a red cord and seal, lying on a flat stone beside the rock (no couple shown); beyond it Jesus looks down at it, grave, then lifts His eyes',
    cam: {pos: [[0, [0.7, JH - 0.2, -10.2]], [55, [0.5, JH - 0.16, -10.45]]], look: [[0, [0.28, JH - 0.42, -13.1]], [55, [0.28, JH - 0.4, -13.1]]], fov: 49},
    cast: [JS({emo: 'sad', gaze: [[0, [0.6, 0.9]], [34, [0.6, 0.9]], [46, [0.3, 0]]], headYaw: [[0, 0.5], [34, 0.5], [48, 0.1]], headPitch: [[0, 0.12], [34, 0.12], [46, -0.02]], arms: 'down'})], focus: null},
  {id: 's04b_heart', frames: 45, xin: 3, light: 'RCDAWN', set: 'hill', gal: DRESS, scr: {fg: ['grass']},
    desc: 'On "Marriage matters to Him": Jesus from the front left, a little closer; His hand comes to His heart; mouth closed',
    cam: {pos: [[0, [-1.2, JH - 0.35, -10.5]], [45, [-0.85, JH - 0.3, -10.9]]], look: [0.05, JH - 0.26, -13.2], fov: 34},
    cast: [JS({arms: 'down', armTo: 'heart', armT: [[3, 0], [18, 1]], gaze: [[0, [0.3, 0]], [30, [-0.3, 0.2]]], headYaw: [[0, 0.2], [32, -0.4]], headPitch: [[14, 0], [24, 0.09], [36, 0.02]]})], focus: null},
  {id: 's04c_promise', frames: 44, light: 'RCDAY', set: 'market', tpl: PIC,
    mkt: {jar: false, arms: [AR('crowd9', HA, {l: DN_L, r: [[0, [0.34, 0.8, 0.12]], [8, [0.6, 1.02, 0.14]], [14, [0.6, 1.14, 0.14]], [19, [0.6, 0.98, 0.14]], [24, [0.6, 1.12, 0.14]], [29, [0.6, 0.99, 0.14]], [34, [0.6, 1.05, 0.14]]], palmR: 1, openR: [[6, 1], [11, 0.45]], el: 3, s: 0.84}), AR('crowd11', HB, {r: DN_R, l: [[0, [-0.34, 0.8, 0.12]], [8, [-0.6, 1.02, 0.19]], [14, [-0.6, 1.14, 0.19]], [19, [-0.6, 0.98, 0.19]], [24, [-0.6, 1.12, 0.19]], [29, [-0.6, 0.99, 0.19]], [34, [-0.6, 1.05, 0.19]]], palmL: -1, openL: [[6, 1], [11, 0.3]], el: 3, s: 0.84})]},
    desc: 'On "every other promise": two men in the market lane reach out and shake hands on a deal, twice, hard, looking each other in the eye. Label: A PICTURE',
    cam: {pos: [[0, [-1.95, 1.4, 4.75]], [44, [-1.7, 1.32, 4.45]]], look: [[0, [-1.6, 1.1, 1.4]], [44, [-1.6, 1.08, 1.4]]], fov: 53},
    cast: [SHOP('crowd9', HA, {emo: 'confident', smirk: [[0, 0.2], [20, 0.9]], gaze: [1, 0], headYaw: 0.8, headPitch: [[12, 0], [19, 0.1], [24, 0], [29, 0.1], [34, 0]]}), SHOP('crowd11', HB, {emo: 'confident', smirk: [[0, 0.2], [20, 0.9]], gaze: [-1, 0], headYaw: 0.8, headPitch: [[12, 0], [19, 0.1], [24, 0], [29, 0.1], [34, 0]], lean: [[0, 0.3], [10, -0.3]]})], focus: null},
  // 5 Jesus (Matthew 5:34-35)
  {id: 's05a_isay', frames: 74, light: 'RCDAWN', set: 'hill', gal: DRESS,
    desc: 'Jesus, front view, seated on the rock, speaking calmly and plainly; one hand lifts, flat, on "do not swear at all"',
    cam: {pos: [[0, [-0.1, JH - 0.5, -9.5]], [74, [-0.4, JH - 0.35, -10.5]]], look: [0, JH - 0.27, -13.2], fov: 35},
    cast: [JT({arms: 'down', armTo: 'calm' as any, armT: [[24, 0], [38, 1], [62, 0.8]], gaze: [[0, [0.3, 0.2]], [40, [-0.1, 0.1]]], headYaw: [[0, 0.3], [30, 0], [54, -0.2], [66, 0.1]], headPitch: [[28, 0], [40, 0.06], [56, 0]]})], focus: null},
  {id: 's05b_heaven', frames: 100, xin: 5, light: 'RCLATE', set: 'aloft', mkt: {high: true},
    desc: 'On "heaven": nothing but sky: the camera flies forward between tall sunlit clouds, a line of birds crosses, shafts of light beyond. No figure, no throne',
    cam: {pos: [[0, [3, 60, 8]], [100, [-3, 68, -36]]], look: [[0, [0, 72, -60]], [100, [-9, 82, -120]]], fov: 50}, arrive: false, cast: [], focus: null},
  {id: 's05c_earth', frames: 80, xin: 5, light: 'RCLATE', set: 'aloft', mkt: {high: true},
    desc: 'On "the earth": the camera drops out of the cloud and the land opens below: fields, hills, villages, the lake shining; it sinks toward it. No figure, no footstool',
    cam: {pos: [[0, [4, 78, 0]], [85, [-6, 28, 14]]], look: [[0, [0, 20, -66]], [30, [0, 0, -56]], [85, [-3, 0, -36]]], fov: 52}, arrive: false, cast: [], focus: null},
  // 6 "So heaven's taken. Earth's taken. What about his own head?"
  {id: 's06a_taken', frames: 61, light: 'RCDAY', set: 'market', tpl: {tags: [{...PICT, u: 0.52, v: 0.36}]},
    mkt: {rot: PI, leak: 0.6, wet: 1, drip: 1, pud: 1, board: true, strike: [[[22, 0], [29, 1]], [[46, 0], [53, 1]], 0],
      arms: [SA({l: [[0, W(-0.32, 1.6, 0.1)], [8, W(-0.34, 1.86, 0.16)], [22, W(-0.34, 1.86, 0.16)], [32, W(-0.22, 1.02, 0.2)], [38, W(-0.22, 0.98, 0.24)], [48, W(-0.22, 0.98, 0.24)], [58, W(-0.3, 1.24, 0.2)]], r: [[0, RR], [48, RR], [58, W(0.6, 1.24, 0.2)]], ptL: [[0, 1], [48, 1], [49, 0]], openL: [[48, 0.4], [56, 1]], palmL: [[0, -1], [48, -1], [54, 1]], palmR: [[0, -1], [48, -1], [54, 1]], rollL: [[46, 0], [58, 0.5]], rollR: [[46, 0], [58, -0.5]], openR: [[46, 0.5], [56, 1]]})]},
    desc: 'The seller under a plank hung from his awning with his oaths on it: BY HEAVEN! BY EARTH! BY MY HEAD! He points up at the sky: a chalk line slashes through BY HEAVEN. He points at the ground: BY EARTH is struck out too. He looks at us, palms up. Label: A PICTURE',
    cam: {pos: [[0, [0.5, 1.05, 3.05]], [61, [0.25, 1.08, 2.75]]], look: [[0, [0.2, 1.52, 0]], [61, [0.2, 1.53, 0]]], fov: 50},
    cast: [SELL({smirk: [[0, 0.8], [22, 0.8], [30, -0.6], [38, 0.3], [47, 0.3], [54, -0.9]], gaze: [[0, [-0.1, -1]], [24, [0.1, -1]], [34, [-0.3, 1]], [46, [-0.3, 1]], [52, [0.1, -1]], [60, [0, 0]]], headPitch: [[0, -0.16], [26, -0.16], [35, 0.14], [45, 0.14], [51, -0.16], [60, 0]], lean: [[22, 0], [28, 0.4], [36, -0.3], [48, 0], [56, 0.3]]})], focus: null},
  {id: 's06b_ownhead', frames: 37, xin: 3, light: 'RCDAY', set: 'market', tpl: PIC,
    mkt: {rot: PI, leak: 0.6, wet: 1, drip: 1, pud: 1, arms: [SA({l: [[0, W(-0.38, 1.3, 0.2)], [16, RL]], r: [[0, W(0.6, 1.36, 0.2)], [12, W(0.5, 1.6, -0.08)], [18, W(0.41, 1.6, -0.1)], [24, W(0.49, 1.6, -0.08)], [30, W(0.41, 1.6, -0.1)], [37, W(0.42, 1.6, -0.1)]], rollR: 1.0, palmL: -1, palmR: -1, openL: 0.5, openR: 0.4, ptR: [[5, 0], [6, 1]], el: 0.2})]},
    desc: 'Closer: an idea. His eyebrows go up, he taps a finger twice against his own grey head and smiles at us, hopeful',
    cam: {pos: [[0, [-0.2, 1.42, 1.95]], [37, [-0.06, 1.44, 1.65]]], look: [[0, [0.2, 1.47, -0.24]], [37, [0.2, 1.48, -0.24]]], fov: 47},
    cast: [SELL({emo: 'sad' as any, emo2: WIDE, mix: [[7, 0], [8, 1]], smirk: [[0, -0.6], [6, -0.4], [16, 1]], noblink: true, gaze: [[0, [0, 0.4]], [9, [0.5, -0.6]], [20, [0, 0]]], headYaw: [[0, 0], [14, -0.5], [37, -0.3]], headPitch: [[4, 0.1], [10, -0.08], [37, 0]]})], focus: null},
  // 7 Jesus (Matthew 5:36)
  {id: 's07_hair', frames: 84, xin: 4, light: 'RCDAWN', set: 'hill', gal: DRESS, scr: {fg: ['grass']},
    desc: 'Jesus, front view, speaking, kind and a little wry: one hand lifts two fingers as if holding up a single hair, then opens',
    cam: {pos: [[0, [0.2, JH - 0.66, -9.8]], [84, [0.08, JH - 0.56, -10.4]]], look: [-0.04, JH - 0.14, -13.2], fov: 35},
    cast: [JT({arms: 'down', armTo: 'finger' as any, armT: [[14, 0], [28, 1], [44, 1], [60, 0.2], [84, 0.1]], gaze: [[0, [-0.2, 0.1]], [26, [0.5, -0.1]], [46, [0, 0.1]]], headYaw: [[0, -0.3], [26, 0.3], [50, -0.1]], headPitch: [[50, 0], [62, 0.07], [74, 0]]})], focus: null},
  // 8 "The seller checks. Still grey."
  {id: 's08_grey', frames: 54, xin: 4, light: 'RCDAY', set: 'market', tpl: PIC,
    mkt: {rot: PI, leak: 0.6, wet: 1, drip: 1, pud: 1, lock: {from: [SP[0] + 0.05, 1.715, -0.16], to: [[0, [0.2, 1.76, -0.13]], [7, [0.2, 1.76, -0.13]], [17, [0.2, 1.4, 0.0]], [34, [0.2, 1.42, 0.0]], [38, [0.2, 1.37, 0]], [42, [0.14, 1.66, -0.13]], [45, [0.17, 1.55, -0.13]], [48, [0.15, 1.6, -0.13]]], k: [[4, 0], [7, 0.6], [14, 1]]},
      arms: [SA({l: RL, r: [[0, W(0.5, 1.3, 0.1)], [6, W(0.27, 1.79, -0.1)], [17, W(0.24, 1.36, 0.03)], [34, W(0.24, 1.38, 0.03)], [38, W(0.24, 1.33, 0.03)], [43, W(0.5, 1.0, 0.1)], [54, RR]], palmL: -1, palmR: -1, openR: [[0, 0.8], [6, 0.25], [38, 0.25], [43, 0.8]], openL: 0.5, el: 0.2, s: 0.82})]},
    desc: 'Tight on the seller: he grabs a lock of his own hair, pulls it straight down in front of his nose and goes cross-eyed at it: grey, every strand. He lets go, it springs up, his face falls. Label: A PICTURE',
    cam: {pos: [[0, [0.35, 1.5, 1.5]], [54, [0.24, 1.49, 1.22]]], look: [[0, [0.15, 1.5, -0.24]], [54, [0.15, 1.48, -0.24]]], fov: 40},
    cast: [SELL({emo: ATT, emo2: 'sad' as any, mix: [[32, 0], [33, 1]], smirk: [[0, 0.4], [26, 0], [36, -1]], noblink: true, gaze: [[0, [0.4, -0.9]], [8, [0.3, -0.9]], [17, [0.5, 1]], [34, [0.5, 1]], [44, [0, 0.1]]], headPitch: [[0, -0.05], [18, 0.1], [34, 0.1], [42, 0.14], [54, 0.08]], lean: [[30, 0], [40, 0.35]]})], focus: null},
  // 9 "Wait. Then how does anyone believe you?"
  {id: 's09_wait', frames: 62, xin: 3, light: 'RCDAY', set: 'market', tpl: PIC,
    mkt: {rot: PI, leak: 1, wet: 1, drip: 1, pud: 1, arms: [AR('crowd7', [0.44, 0, 1.7], {l: [[0, FO_L], [3, FO_L], [10, [-0.24, 1.14, 0.34]], [22, [-0.24, 1.14, 0.34]], [34, FO_L]], r: FO_R, palmL: [[3, -1], [9, 1], [24, 1], [30, -1]], palmR: -1, openL: [[3, 0.3], [9, 1], [24, 1], [32, 0.3]], openR: 0.3, el: 0.75}), FOLD('buyer', [-0.06, 0, 2.6])]},
    desc: 'From behind the counter: the tall shopper lifts a flat palm (wait), then folds his arms and raises his eyebrows, head on one side; behind him the woman looks from him to the seller. Label: A PICTURE',
    cam: {pos: [[0, [-0.15, 1.5, -0.75]], [62, [0.05, 1.5, -0.45]]], look: [[0, [0.36, 1.04, 1.9]], [62, [0.33, 1.02, 1.9]]], fov: 46},
    cast: [SHOP('crowd7', [0.44, 0, 1.7], {emo: 'neutral', emo2: ATT, mix: [[6, 0], [7, 1]], gaze: [[0, [-0.4, 0.3]], [34, [-0.4, 0.2]], [40, [-0.4, 0]]], headYaw: [[0, 0], [10, 0.3], [36, -0.9], [62, -0.7]], lean: [[2, 0], [10, 0.5], [30, 0], [42, -0.5]], headPitch: [[36, 0], [44, 0.08], [52, 0]]}), SHOP('buyer', [-0.06, 0, 2.6], {emo: ATT, gaze: [[0, [1, 0]], [34, [1, 0]], [42, [0, 0.2]]], headYaw: [[0, 0.8], [34, 0.8], [44, 0]]})], focus: null},
  // 10 Jesus (Matthew 5:37)
  {id: 's10a_yes', frames: 48, xin: 4, light: 'RCDAWN', set: 'hill', gal: DRESS,
    desc: 'Jesus, front view, close, speaking: on "Yes" His open hand comes forward',
    cam: {pos: [[0, [0.14, JH - 0.24, -10.0]], [48, [-0.05, JH - 0.2, -10.6]]], look: [0, JH - 0.24, -13.2], fov: 35},
    cast: [JT({arms: 'down', armTo: 'open', armT: [[6, 0], [20, 1], [30, 0.6], [44, 1]], gaze: [[0, [0.2, 0.1]], [48, [0, 0.1]]], headYaw: [[0, 0.3], [48, 0]], headPitch: [[16, 0], [22, 0.08], [30, 0], [36, 0.08], [44, 0]]})], focus: null},
  {id: 's10b_no', frames: 44, xin: 3, light: 'RCDAWN', set: 'hill', gal: DRESS, scr: {fg: ['olive']},
    desc: 'From the left, a little wider: "your No, No": a small level shake of the head, the hand settles flat',
    cam: {pos: [[0, [-1.5, JH - 0.42, -10.2]], [44, [-1.1, JH - 0.36, -10.5]]], look: [0.03, JH - 0.24, -13.2], fov: 35},
    cast: [JT({arms: 'open', armTo: 'calm' as any, armT: [[2, 0], [16, 1]], gaze: [[0, [-0.1, 0.1]], [44, [0, 0.2]]], headYaw: [[4, -0.2], [12, 0.5], [20, -0.5], [28, 0.2], [36, 0]]})], focus: null},
  // 11 "No bigger words. Just true ones."
  {id: 's11_tags', frames: 59, xin: 3, light: 'RCDAY', set: 'market', tpl: PIC,
    mkt: {rot: PI, leak: 0.6, wet: 1, drip: 1, pud: 1, board: true, tags: true, strike: [1, 1, [[0, 0], [5, 1]]], fall: [[7, 0], [30, 1]],
      arms: [SA({l: [[0, RL], [8, RL], [14, W(-0.34, 1.5, 0.1)], [34, W(-0.34, 1.4, 0.1)], [50, RL]], r: [[0, RR], [8, RR], [14, W(0.62, 1.5, 0.1)], [34, W(0.62, 1.4, 0.1)], [50, RR]], palmL: [[8, -1], [13, 1], [36, 1], [44, -1]], palmR: [[8, -1], [13, 1], [36, 1], [44, -1]], openL: [[8, 0.5], [13, 1], [50, 0.5]], openR: [[8, 0.5], [13, 1], [50, 0.5]]})]},
    desc: 'BY MY HEAD! is struck out too, a cord snaps, and the big plank swings down and crashes out of the picture; behind it hang two plain clay tags: YES and NO. The seller ducks, then looks up at them. Label: A PICTURE',
    cam: {pos: [[0, [0.05, 1.3, 2.95]], [59, [0.16, 1.45, 2.5]]], look: [[0, [0.2, 1.62, 0]], [59, [0.2, 1.68, 0]]], fov: 48},
    cast: [SELL({emo: 'sad' as any, emo2: WIDE, mix: [[7, 0], [8, 1]], smirk: [[0, -0.6], [36, -0.4], [52, 0.5]], noblink: true, gaze: [[0, [0.1, -1]], [18, [0.3, 0.6]], [32, [0.1, -1]]], headPitch: [[0, -0.14], [8, -0.1], [15, 0.16], [26, 0.12], [38, -0.14]]} , [[0, SP], [8, SP], [15, [SP[0], 0.0, SP[2]]], [28, [SP[0], 0.0, SP[2]]], [42, SP]])], focus: null},
  // 12 "But who's ever kept every yes? Later, Paul writes about Jesus:"
  {id: 's12a_who', frames: 59, light: 'RCDAY', set: 'market', tpl: PIC,
    mkt: {rot: PI, leak: 0.8, wet: 1, drip: 1, pud: 1, arms: [FOLD('buyer', [-0.26, 0, 2.3], {r: [[0, FO_R], [26, FO_R], [40, [-0.02, 1.06, 0.22]], [59, [-0.02, 1.07, 0.22]]], openR: [[26, 0.3], [40, 1]], l: [[0, FO_L], [26, FO_L], [42, [0.02, 0.84, 0.14]]]}), FOLD('crowd7', [0.44, 0, 2.5], {l: [[0, FO_L], [22, FO_L], [36, [-0.17, 1.3, 0.2]], [44, [-0.15, 1.33, 0.2]], [52, [-0.18, 1.29, 0.2]], [59, [-0.16, 1.32, 0.2]]], eL: [0.34, 0.98, -0.24], eLk: [[22, 0], [36, 1]], openL: [[24, 0.3], [34, 0.7]]}), FOLD('crowd13', [0.12, 0, 3.25])]},
    desc: 'The three who were judging him: they look at each other, and one by one their eyes drop: the tall one puts a hand to his cheek, the woman lays a hand on her chest. Label: A PICTURE',
    cam: {pos: [[0, [0.66, 1.62, -0.95]], [59, [0.4, 1.56, -0.45]]], look: [[0, [0.17, 1.08, 2.0]], [59, [0.17, 1.08, 2.0]]], fov: 43},
    cast: [SHOP('buyer', [-0.26, 0, 2.3], {emo2: CAUGHT, mix: [[28, 0], [29, 1]], gaze: [[0, [0, 0]], [10, [1, -0.2]], [24, [1, -0.2]], [34, [0, 1]]], headYaw: [[2, 0], [11, 0.8], [24, 0.8], [35, 0]], headPitch: [[26, 0], [40, 0.16]], smirk: [[0, 0], [36, -0.5]]}), SHOP('crowd7', [0.44, 0, 2.5], {emo2: CAUGHT, mix: [[22, 0], [23, 1]], gaze: [[0, [0, 0]], [9, [-1, 0.1]], [20, [-1, 0.1]], [32, [0.6, 0.8]]], headYaw: [[0, 0], [10, -0.9], [20, -0.9], [34, 0.5]], headPitch: [[22, 0], [36, 0.14]], smirk: [[0, 0], [30, -0.6]]}), SHOP('crowd13', [0.12, 0, 3.25], {emo: 'neutral', emo2: 'sad' as any, mix: [[34, 0], [35, 1]], gaze: [[0, [-0.6, 0]], [16, [0.7, 0]], [34, [0, 1]]], headYaw: [[0, -0.5], [16, 0.6], [36, 0]], headPitch: [[32, 0], [46, 0.16]]})], focus: null},
  {id: 's12b_paul', frames: 52, light: 'RCDAWN', set: 'nook', tpl: {tags: [PAUL]},
    mkt: {arms: [{at: [0.05, 0.2, -0.5], robe: '#7a6a52', skin: '#e2b48a', s: 0.78, shy: 0.74, pen: true, l: [-0.24, 0.62, 0.62], r: [[0, [0.02, 0.63, 0.66]], [5, [0.07, 0.62, 0.66]], [10, [0.12, 0.63, 0.66]], [14, [0.14, 0.62, 0.66]], [22, [0.27, 0.82, 0.5]], [34, [0.27, 0.82, 0.5]], [41, [-0.02, 0.63, 0.68]], [47, [0.06, 0.62, 0.68]], [52, [0.12, 0.63, 0.68]]], eL: [-0.42, 0.6, 0.3], eR: [0.42, 0.6, 0.3], palmL: -1, palmR: -1, openL: 0.9, openR: 0.15}]},
    desc: 'Later: a plain green-plastered corner upstairs, daylight from a small high window, scrolls in a niche: Paul at a table, writing with a reed pen; he stops, looks up into the light, and writes on. Label: PAUL',
    cam: {pos: [[0, [0.85, 1.55, 2.9]], [52, [0.45, 1.42, 2.4]]], look: [[0, [0, 0.98, -0.5]], [52, [0, 0.96, -0.5]]], fov: 42},
    cast: [A('paul', [0.05, 0.2, -0.5], {pose: 'sit', shut: true, emo: ATT, arms: BACK, gaze: [[0, [0.2, 0.9]], [14, [0.2, 0.9]], [22, [-0.7, -0.7]], [34, [-0.7, -0.7]], [44, [0.2, 0.9]]], headPitch: [[0, 0.14], [14, 0.14], [23, -0.1], [34, -0.1], [44, 0.14]], headYaw: [[14, 0], [24, -0.5], [34, -0.5], [44, 0.1]]})], focus: null},
  // 13 2 Corinthians 1:19 (the narrator reads; nobody's mouth moves)
  {id: 's13a_page', frames: 96, xin: 2, light: 'RCDAWN', set: 'nook',
    mkt: {page: {lines: ['“…the Son of God,', 'Jesus Christ …', 'was not Yes', 'and No,'], w: [[4, '“…the'], [9, 'Son'], [14, 'of'], [17, 'God,'], [28, 'Jesus'], [39, 'Christ'], [48, '…'], [54, 'was'], [59, 'not'], [66, 'Yes'], [77, 'and'], [80, 'No,']]}},
    desc: 'The page on the slanted writing board: the words appear in ink only as they are spoken, the reed pen following: “…the Son of God, / Jesus Christ … / was not Yes / and No,',
    cam: {pos: [[0, [0.2, 1.78, 2.0]], [48, [-0.0, 1.72, 1.86]], [96, [-0.14, 1.64, 1.78]]], look: [[0, [-0.06, 1.0, 0.16]], [48, [-0.06, 0.99, 0.16]], [96, [-0.06, 0.98, 0.16]]], fov: 41}, arrive: 8, cast: [], focus: null},
  {id: 's13b_him', frames: 44, cut: true, light: 'RCDAWN', set: 'hill', gal: DRESS, mkt: {glow: {p: [0.7, JH + 0.9, -19], s: 2.6, k: [[0, 0.4], [26, 1]]}},
    desc: 'On "in Him was Yes": Jesus, front view, seated, the morning light growing behind Him (light only); He looks up and opens His hands; mouth closed',
    cam: {pos: [[0, [-0.75, JH - 0.6, -9.3]], [44, [-0.5, JH - 0.52, -10.0]]], look: [[0, [0.15, JH - 0.1, -13.2]], [44, [0.15, JH - 0.08, -13.2]]], fov: 38},
    cast: [JS({arms: 'heart', armTo: 'open', armT: [[2, 0], [22, 1]], gaze: [[0, [0.3, 0.2]], [20, [0.3, -0.5]]], headPitch: [[2, 0.05], [22, -0.1]], headYaw: 0.3})], focus: null},
  // 14 "Back at the stall, a buyer asks: is it cracked?"
  {id: 's14a_back', frames: 46, light: 'RCGOLD', set: 'market', tpl: PIC,
    mkt: {evening: true, rot: PI, leak: 0.6, wet: 1, drip: 1, pud: 1, arms: [SA({l: Q(0.0, 0.86, 0.1), r: Q(0.86, 0.84, 0.05), palmL: -1, palmR: -1, openL: 0.5, openR: 0.5}, SQ), WALK_ARMS]},
    desc: 'The market again, late gold light: the seller alone behind his counter, chin down; the woman comes back along the lane and stops at the jar; he straightens up. Label: A PICTURE',
    cam: {pos: [[0, [-0.7, 1.95, 4.5]], [46, [-0.3, 1.6, 3.9]]], look: [[0, [-0.2, 0.95, 0.2]], [46, [-0.12, 0.98, 0.2]]], fov: 45},
    cast: [SELL({emo: 'sad' as any, emo2: ATT, mix: [[24, 0], [25, 1]], smirk: -0.4, gaze: [[0, [0, 0.9]], [22, [0, 0.9]], [28, [-0.9, 0]]], headPitch: [[0, 0.16], [22, 0.16], [30, 0]], headYaw: [[22, 0], [30, -0.7]]}, SQ), A('buyer', [[0, WP0], [WN, BP], [46, BP]], {arms: BACK, pose: 'walk', pose2: 'stand' as any, poseT: [[33, 0], [34, 1]], rot: 0.35, shut: true, gaze: [0.8, 0.2], headYaw: [[30, 0], [40, 0.7]], lin: true})], focus: null},
  {id: 's14b_asks', frames: 28, xin: 3, light: 'RCGOLD', set: 'market', tpl: PIC,
    mkt: {evening: true, rot: PI, leak: 0.6, wet: 1, drip: 1, pud: 1, arms: [SA({l: [[0, Q(0.02, 1.0, 0.24)], [14, Q(-0.02, 1.02, 0.28)]], r: Q(0.5, 1.02, 0.26), palmL: -1, palmR: -1, openL: 0.5, openR: 0.5}, SQ), BUY([[0, [0.3, 0.56, 0.08]], [8, [0.39, 0.98, 0.26]], [14, [0.44, 0.96, 0.28]], [18, [0.4, 0.965, 0.27]], [22, [0.44, 0.96, 0.28]], [28, [0.43, 0.96, 0.28]]], {ptR: [[2, 0], [3, 1]], eRk: [[0, 0], [8, 1]], openR: 0.4})]},
    desc: 'Closer: her finger goes out to the jar; her eyebrows ask; his two hands tighten on it and his eyes slide away. Label: A PICTURE',
    cam: {pos: [[0, [-0.22, 1.45, 3.3]], [28, [-0.16, 1.42, 3.1]]], look: [[0, [-0.11, 1.1, 0.1]], [28, [-0.1, 1.1, 0.1]]], fov: 46},
    cast: [SELL({emo: CAUGHT, smirk: [[0, -0.2], [16, -0.8]], gaze: [[0, [-0.8, 0.1]], [13, [-0.8, 0.1]], [19, [1, -0.2]]], headYaw: [[0, -0.6], [12, -0.6], [20, 0.6]]}, SQ), A('buyer', BP, {arms: BACK, shut: true, emo: ATT, gaze: [[0, [0.9, 0.6]], [12, [0.9, 0.6]], [18, [0.9, -0.3]]], headYaw: [[0, 0.5], [28, 0.8]], lean: [[2, 0], [12, 0.6]]})], focus: null},
  // 15 "The seller breathes out. Yes."
  {id: 's15a_breath', frames: 30, xin: 3, light: 'RCGOLD', set: 'market', tpl: PIC,
    mkt: {evening: true, rot: PI, leak: 0.6, wet: 1, drip: 1, pud: 1, arms: [SA({l: Q(0.0, 1.02, 0.28), r: Q(0.5, 1.02, 0.28), palmL: -1, palmR: -1, openL: 0.5, openR: 0.5, shy: [[0, 1.13], [7, 1.2], [11, 1.2], [26, 1.03]]}, [[0, SQ], [7, [SQ[0], 0.15, SQ[2]]], [11, [SQ[0], 0.15, SQ[2]]], [26, [SQ[0], 0.06, SQ[2]]]])]},
    desc: 'The seller, close: his shoulders go up with a long breath, and then everything drops: shoulders, chin, the act. His hands stay on the jar. Label: A PICTURE',
    cam: {pos: [[0, [0.85, 1.42, 1.85]], [30, [0.74, 1.4, 1.62]]], look: [[0, [0.36, 1.36, -0.2]], [30, [0.36, 1.32, -0.2]]], fov: 42}, arrive: false,
    cast: [SELL({emo: CAUGHT, emo2: 'sad' as any, mix: [[11, 0], [12, 1]], smirk: [[0, -0.8], [14, -0.3], [28, 0.1]], gaze: [[0, [0.6, 0]], [10, [0, -0.5]], [22, [-0.3, 0.6]]], headPitch: [[0, 0], [7, -0.14], [11, -0.14], [26, 0.16]], noblink: true}, [[0, SQ], [7, [SQ[0], 0.15, SQ[2]]], [11, [SQ[0], 0.15, SQ[2]]], [26, [SQ[0], 0.06, SQ[2]]]])], focus: null},
  {id: 's15b_yes', frames: 52, xin: 3, light: 'RCGOLD', set: 'market', tpl: PIC,
    mkt: {evening: true, rot: [[0, PI], [5, PI], [24, 5.72]], leak: [[0, 0.6], [24, 1]], wet: 1, drip: 1, pud: 1, arms: [SA({l: [[0, Q(-0.09, 1.0, 0.2)], [5, Q(-0.09, 1.0, 0.2)], [24, Q(-0.1, 0.98, 0.34)], [29, Q(-0.11, 0.98, 0.34)], [40, Q(0.02, 0.86, 0.02)]], eL: Q(-0.24, 1.08, 0.02), eLk: [[0, 1], [29, 1], [40, 0]], r: [[0, Q(0.47, 1.02, 0.46)], [5, Q(0.47, 1.02, 0.46)], [24, Q(0.5, 1.0, 0.06)], [29, Q(0.52, 1.0, 0.12)], [41, Q(0.9, 1.1, 0.16)]], palmL: [[0, -1]], palmR: [[0, -1], [29, -1], [37, 1]], openL: 0.6, openR: [[29, 0.5], [38, 1]]}, SQ), BUY([[0, [0.43, 0.96, 0.28]], [9, [0.25, 0.84, 0.24]], [30, [0.25, 0.86, 0.24]], [44, [0.08, 0.98, 0.14]]], {ptR: [[9, 1], [10, 0]], eRk: [[30, 1], [44, 0.75]], openR: [[10, 0.4], [34, 0.9]]})]},
    desc: 'PAYOFF: on "Yes" he nods once and turns the jar round on the counter until the whole crack faces her, water running, and takes his hands off it. She looks at the crack, then at him, and smiles. Label: A PICTURE',
    cam: {pos: [[0, [-0.06, 1.38, 3.1]], [52, [-0.22, 1.36, 2.85]]], look: [[0, [-0.09, 1.08, 0.1]], [24, [-0.08, 1.1, 0.1]], [40, [-0.07, 1.16, 0.1]], [52, [-0.07, 1.16, 0.1]]], fov: 48},
    cast: [SELL({emo: 'sad' as any, emo2: 'confident', mix: [[40, 0], [41, 1]], smirk: [[0, 0], [30, 0.1], [46, 0.9]], gaze: [[0, [-0.9, 0.1]], [10, [-0.4, 1]], [26, [-0.4, 1]], [33, [-0.9, 0]]], headPitch: [[3, 0], [8, 0.18], [13, 0.06], [26, 0.1], [34, 0]], headYaw: [[0, -0.6], [12, -0.2], [26, -0.2], [34, -0.7]]}, SQ), A('buyer', BP, {arms: BACK, shut: true, emo: ATT, emo2: 'compassion', mix: [[33, 0], [34, 1]], smirk: [[0, 0], [30, 0], [42, 1.1]], gaze: [[0, [0.9, 0]], [14, [0.9, 0.8]], [28, [0.9, 0.8]], [34, [0.9, -0.3]]], headYaw: 0.7, headPitch: [[10, 0], [18, 0.1], [30, 0.08], [36, -0.03]], lean: [[8, 0], [18, 0.5], [34, 0.2]]})], focus: null},
  // 16 "Which yes do you still owe someone?" the question card comes up over it (finish.json)
  {id: 's16_between', frames: 55, xin: 2, rollIdx: 29, light: 'RCGOLD', set: 'market', tpl: PIC,
    mkt: {evening: true, rot: 5.72, leak: 1, wet: 1, drip: 1, pud: 1, arms: [SA({l: Q(0.02, 0.86, 0.02), r: [[0, Q(0.9, 1.1, 0.16)], [20, Q(0.86, 0.9, 0.06)]], palmL: -1, palmR: [[4, 1], [12, -1]], openL: 0.6, openR: [[4, 1], [14, 0.6]]}, SQ), BUY([[0, [0.08, 0.98, 0.14]], [14, [0.08, 0.98, 0.14]], [30, [0.53, 1.04, 0.2]], [75, [0.53, 1.04, 0.2]]], {eRk: [[0, 0.75], [20, 1]], openR: 0.9})]},
    desc: 'LAST IMAGE: the sun is low over the lane; the cracked jar stands between them, its crack in plain sight, the water still running into the puddle; she lays her hand on it; they smile at each other. Slow pull-back; the question card holds to the last frame',
    cam: {pos: [[0, [-0.22, 1.36, 2.85]], [75, [-0.1, 1.7, 4.1]]], look: [[0, [-0.07, 1.16, 0.1]], [75, [-0.08, 1.22, 0.1]]], fov: [[0, 48], [55, 46]]}, arrive: false,
    cast: [SELL({fo: 52, smirk: 0.9, gaze: [[0, [-0.9, 0]], [24, [-0.5, 0.8]], [44, [-0.9, 0]]], headYaw: -0.7, headPitch: [[16, 0], [26, 0.1], [40, 0]]}, SQ), A('buyer', BP, {arms: BACK, shut: true, fo: 52, emo: 'compassion', smirk: 1.1, gaze: [[0, [0.9, -0.3]], [18, [0.9, 0.6]], [36, [0.9, -0.3]]], headYaw: 0.7, lean: 0.2, headPitch: [[12, -0.03], [24, 0.1], [40, 0]]})], focus: null},
];
const shots: Shot[] = raw.map((s) => ({xin: 6, ...s, rig: 'card' as const}));

export const Q110: Episode = {id: 'q110', shots, mouth: mouth as any, shapes: shapes as any};

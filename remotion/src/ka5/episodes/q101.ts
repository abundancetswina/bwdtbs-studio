import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q101_mouth.json';
import shapes from './q101_shapes.json';

// q101 Nobody Said Her Name (Genesis 16:1-16), 29 Dec 2026. RC card look, Old Testament lane, biblical world only.
// Script work/q101/script.md (story writer agent) with the Bible checker's fixes: the 18 lines of q101_lines.json. Free Kokoro voices
// (narr_rc, angel, hagar). Timings fit episodes/q101_segs.json (30 fps, 1790 frames; the voice ends at 57.13 s).
// The Angel of the LORD is LIGHT ONLY (set `spring`, options glow / glowY): never a figure, a face or a card. God the Father is not shown.
// The Angel speaks Genesis 16:8, 16:9 and part of 16:11; Hagar speaks 16:8 and 16:13, word for word. Sarai and Abram never speak.
// Staging, never badged as Scripture: the MAID tag (their own words for her, Genesis 16:2, 5, 6), the bundle and water skin, the
// old-picture asides (labelled BEFORE SHE RAN / THEIR WORDS), the footprints and the far line of figures (a picture of 16:10),
// the stone marker (the text only says the well "was called" Beer Lahai Roi), the walk back (16:15 implies it), and the John 4
// aside (interpretation, labelled MANY CHRISTIANS SEE; Jesus says nothing). No blow or harsh act is shown.
const A = (who: string, p: any, o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
const HK: V3 = [-3.7, 0, 15.75];                    // where Hagar sinks down by the spring (pool centre -4, 14)
const TOPOOL = Math.atan2(-4 - HK[0], 14 - HK[2]);   // she faces the water and the light
const HG = (o: Partial<Act> = {}, p: any = HK) => A('hagar', p, {rot: TOPOOL, pose: 'kneel', emo: 'sad', ...o} as any);
const BUNDLE: V3 = [-2.75, 0, 16.2];
const TRAIL: [number, number, number, number][] = [[0, -60, 0, 9.4], [0, 9.4, -3.0, 15.7]];   // her footprints: down the road, then off to the water
const SP = (o: any = {}) => ({bundle: BUNDLE, prints: TRAIL, ...o});
const tag = (p: any, text: any, kind: 'clay' | 'gold' = 'clay', w = 0.56, h = 0.22, lin = false) => ({p, w, h, text, kind, lin});
const withTag = (k: [number, V3][], dy = 2.02, dx = 0): any => k.map(([f, p]) => [f, [p[0] + dx, p[1] + dy, p[2]]]);
const SHUR = {p: [1.75, 1.02, 4.17] as V3, w: 0.82, h: 0.62, text: 'THE WAY\nTO SHUR', kind: 'stone' as const, r: 0};
const BEER = {p: [-1.88, 0.76, 11.72] as V3, w: 0.86, h: 0.62, text: 'BEER\nLAHAI ROI', kind: 'stone' as const, r: Math.PI - 0.12};
// the old-picture aside (labelled): a strip of awning at (40, -31.6); Sarai, Abram and Hagar stand in front of it
const AS = {sarai: [39.4, 0, -29.3] as V3, abram: [40.7, 0, -29.8] as V3, hagar: [40.05, 0, -30.6] as V3};
const LBL = (t: string, y = 2.75, w = 1.5, z = -30.2): any => ({p: [40.05, y, z], w, h: 0.26, text: t, kind: 'paper'});
// the second well (John 4 aside): Jesus seated on the edge of the well, the woman with her jar
const JW: V3 = [59.45, 0, 31.02], WW: V3 = [60.6, 0, 31.5];
const JS = (o: Partial<Act> = {}) => A('jesus', JW, {pose: 'sit', emo: 'compassion', rot: 0.6, gaze: [0.5, -0.1], ...o} as any);

const H1: [number, V3][] = [[0, [0.25, 0, 2.5]], [44, [0.9, 0, 6.3]]], H2: [number, V3][] = [[0, [0.9, 0, 6.3]], [44, [1.5, 0, 9.6]]], H3: [number, V3][] = [[0, [1.5, 0, 9.6]], [43, [2.0, 0, 12.4]]];
const R4: [number, V3][] = [[0, [-0.2, 0, -16]], [32, [-0.1, 0, -14.1]]];
const R6: [number, V3][] = [[0, [0.1, 0, -1.6]], [46, [0, 0, 5.6]]];
const BACK: [number, V3][] = [[0, [-0.5, 0, 12.6]], [50, [0, 0, 9.4]], [118, [0, 0, 6.0]]];   // the walk back up the road

const raw: Shot[] = [
  // 1 "A pregnant Egyptian maid flees Abram's camp, and nobody's said her name." HOOK: frame 0 = she is already hurrying away
  {id: 's01a_flees', frames: 44, light: 'RCDAWN', set: 'camp', cine: {hand: 0.03}, desc: 'Hook, dawn: wide on the camp, then a fast push in on Hagar already fleeing the goat-hair tent toward us, leaning into her run, bundle on her back, water skin in her hand; Abram and Sarai small by the tent, not pointing',
    cam: {pos: [[0, [2.7, 2.2, 13.6]], [30, [1.9, 1.25, 10.4]], [44, [1.75, 1.15, 9.8]]], follow: {i: 0, h: 1.2, lead: 3}, fov: 46} as any,
    cast: [A('hagar', H1, {pose: 'run', lin: true, rot: 0.18, emo: 'anxious', holds: 'bundleB', arms: 'hold', gaze: [0, 0.1], tears: 0.8, lean: 1.1} as any),
      A('abram', [-1.9, 0, -0.4], {emo: 'neutral', gaze: [0.3, 0]}), A('sarai', [-2.8, 0, -0.9], {emo: 'attentive', gaze: [0.2, 0]})], focus: null, dust: {who: 0, until: 44}},
  {id: 's01b_peg', frames: 44, light: 'RCDAWN', set: 'camp', cine: {hand: 0.03}, desc: 'Second beat, low from the side: she passes the last tent of the camp; a clay tag travels with her: MAID',
    cam: {pos: [[0, [-1.0, 0.55, 10.6]], [44, [-0.2, 0.75, 13.4]]], follow: {i: 0, h: 1.25, lead: 3}, fov: 44} as any,
    signs: [tag(withTag(H2, 2.05), 'MAID', 'clay', 0.56, 0.22, true)],
    cast: [A('hagar', H2, {pose: 'run', lin: true, rot: 0.18, emo: 'anxious', holds: 'bundleB', lean: 0.8, arms: 'hold', gaze: [[0, [0, 0.1]], [20, [-0.7, 0]], [36, [0, 0.1]]], tears: 1} as any)], focus: null, dust: {who: 0, until: 44}},
  {id: 's01c_face', frames: 43, light: 'RCDAWN', set: 'camp', cine: {hand: 0.025}, desc: 'Close on her face as she goes, eyes wet, a glance back at the camp; the tag reads only MAID',
    cam: {pos: [[0, [2.3, 1.38, 12.4]], [43, [2.85, 1.42, 15.3]]], follow: {i: 0, h: 1.34, lead: 2}, fov: 34} as any,
    signs: [tag(withTag(H3, 1.97), 'MAID', 'clay', 0.46, 0.18, true)],
    cast: [A('hagar', H3, {pose: 'walk', lin: true, rot: 0.18, emo: 'sad', holds: 'bundleB', arms: 'hold', gaze: [[0, [0, 0]], [16, [0.7, 0]], [30, [0, 0.2]]], tears: 1} as any)], focus: null},
  // 2 "You see, this is Genesis, the Bible's first book." back to the start, in daylight
  {id: 's02a_genesis', frames: 41, light: 'RCDAY', set: 'camp', cine: {hand: 0.03}, desc: 'Earlier, by day: crane up beside the tent; a stone plaque GENESIS, THE BIBLE\'S FIRST BOOK; Abram and Sarai at the tent door, the maid at her work by the water jar',
    cam: {pos: [[0, [-6.6, 1.3, 5.6]], [41, [-7.6, 3.6, 7.0]]], look: [[0, [-0.9, 1.5, -0.6]], [41, [-0.7, 1.9, -0.6]]], fov: 46},
    signs: [{p: [-0.6, 3.25, -0.8], w: 1.9, h: 0.86, text: "GENESIS\nTHE BIBLE'S\nFIRST BOOK", kind: 'stone'}],
    cast: [A('abram', [-1.5, 0, -0.9], {emo: 'attentive', gaze: [0.4, 0]}), A('sarai', [-0.6, 0, -0.5], {emo: 'sad', gaze: [-0.4, 0.2]}), A('hagar', [0.5, 0, -0.2], {emo: 'attentive', arms: 'hold', gaze: [-0.3, 0.3]})], focus: null},
  {id: 's02b_names', frames: 41, light: 'RCDAY', set: 'camp', cine: {hand: 0.03}, desc: 'From a little above: name boards over the two at the tent door, ABRAM and SARAI. Over the young woman in front, a clay tag: MAID',
    cam: {pos: [[0, [1.6, 2.2, 6.5]], [41, [1.1, 2.3, 5.7]]], look: [-0.95, 1.2, -0.5], fov: 45},
    signs: [{p: [-1.4, 1.95, 0.2], w: 0.62, h: 0.23, text: 'ABRAM', kind: 'stone'}, {p: [-0.6, 1.95, 0.5], w: 0.6, h: 0.23, text: 'SARAI', kind: 'stone'}, tag([[0, [0.32, 1.7, 1.37]], [10, [0.32, 2.0, 1.37]]], [[0, ''], [8, 'MAID']])],
    cast: [A('abram', [-1.4, 0, 0.2], {emo: 'attentive', gaze: [0.4, 0]}), A('sarai', [-0.6, 0, 0.5], {emo: 'attentive', gaze: [-0.4, 0]}), A('hagar', [0.32, 0, 1.37], {emo: 'sad', arms: 'hold', gaze: [0, 0.4], headPitch: 0.08})], focus: null},
  // 3 "Ten childless years in Canaan, so Sarai gives Abram her maid as a wife." (Genesis 16:1-3)
  {id: 's03a_years', frames: 43, light: 'RCDAY', set: 'camp', cine: {hand: 0.03}, desc: 'The empty cradle just inside the tent; Sarai beside it, sad; a stone tag: 10 YEARS IN CANAAN',
    cam: {pos: [[0, [-0.1, 1.6, 3.0]], [43, [-0.6, 1.5, 2.2]]], look: [-1.9, 0.9, -2.4], fov: 46},
    signs: [{p: [-1.5, 2.25, -0.9], w: 0.95, h: 0.4, text: '10 YEARS\nIN CANAAN', kind: 'stone'}],
    cast: [A('sarai', [-1.25, 0, -1.55], {emo: 'sad', rot: -1.6, gaze: [-0.6, 0.6], headPitch: 0.14, arms: 'clutch'})], focus: null},
  {id: 's03b_gives', frames: 44, light: 'RCDAY', set: 'camp', cine: {hand: 0.03}, desc: 'Sarai brings her maid to Abram: the young woman steps in, eyes down, and stands beside him',
    cam: {pos: [[0, [-0.7, 1.45, 5.1]], [44, [-1.0, 1.42, 4.3]]], look: [-1.0, 1.3, -0.4], fov: 48},
    cast: [A('abram', [-1.75, 0, -0.5], {emo: 'attentive', rot: 0.8, gaze: [0.5, 0]}),
      A('sarai', [-1.05, 0, -1.2], {emo: 'sad', rot: 0.9, arms: 'down', armTo: 'offer', armT: [[4, 0], [20, 1]], gaze: [[0, [0.5, 0]], [28, [-0.5, 0]]]}),
      A('hagar', [[0, [0.0, 0, 0.15]], [22, [-0.4, 0, -0.1]]], {pose: 'walk', lin: true, rot: -1.2, emo: 'anxious', gaze: [0, 0.5], headPitch: 0.1} as any)], focus: null},
  {id: 's03c_wife', frames: 45, light: 'RCDAY', set: 'camp', cine: {hand: 0.025}, desc: 'Closer: the maid beside old Abram, eyes on the ground. Her tag still says MAID',
    cam: {pos: [[0, [0.6, 1.42, 3.6]], [45, [0.3, 1.45, 2.9]]], look: [-0.35, 1.38, -0.3], fov: 42},
    signs: [tag([0.0, 2.0, -0.2], 'MAID', 'clay', 0.5, 0.2)],
    cast: [A('abram', [-0.75, 0, -0.6], {emo: 'attentive', gaze: [0.4, 0.1]}), A('hagar', [0.0, 0, -0.2], {emo: 'anxious', emo2: 'sad', mix: [[18, 0], [26, 1]], gaze: [0, 0.6], headPitch: 0.12, arms: 'clutch'})], focus: null},
  // 4 "She conceives, and looks down on Sarai." (Genesis 16:4) on the road; then the memory, drawn as an old picture
  {id: 's04a_road', frames: 32, light: 'RCDAY', set: 'spring', spring: {prints: [[-0.2, -60, -0.2, -16.6]]}, desc: 'NEW SET, blazing day: the rocky road through the wilderness; she walks toward us, one hand at her middle, footprints behind her, buttes on the horizon',
    cam: {pos: [[0, [0.9, 0.85, -11.2]], [32, [1.0, 1.0, -9.6]]], follow: {i: 0, h: 1.22, lead: 3}, fov: 46} as any,
    signs: [tag(withTag(R4, 2.02), 'MAID', 'clay', 0.52, 0.2, true)],
    cast: [A('hagar', R4, {pose: 'walk', lin: true, rot: 0.05, emo: 'sad', holds: 'bundle', arms: 'heart', gaze: [0, 0.4], headPitch: 0.1} as any)], focus: null},
  {id: 's04b_memory', frames: 32, light: 'RCSEPIA', set: 'spring', spring: {aside: true}, desc: 'An aside drawn like an old picture, labelled BEFORE SHE RAN: the maid, now with child, chin up; Sarai lower, hurt',
    cam: {pos: [[0, [40.4, 1.45, -23.4]], [32, [40.1, 1.45, -24.2]]], look: [39.95, 1.45, -29.6], fov: 46},
    signs: [LBL('BEFORE SHE RAN', 2.5, 1.5, -30.0)],
    cast: [A('hagar', [40.55, 0, -29.9], {emo: 'confident', rot: -0.9, headPitch: -0.1, gaze: [-0.5, 0.5], arms: 'heart'}), A('sarai', [39.35, 0, -29.1], {emo: 'sad', rot: 0.9, gaze: [0.5, -0.3], headPitch: 0.12, lean: -0.6})], focus: null},
  // 5 "Sarai blames Abram, and Abram says: her maid, her call." (Genesis 16:5-6) reported, no speech
  {id: 's05a_blames', frames: 46, light: 'RCSEPIA', set: 'spring', spring: {aside: true}, desc: 'Old picture: Sarai turns to Abram, one hand out; he looks startled; the maid waits behind them, eyes down',
    cam: {pos: [[0, [39.5, 1.45, -24.6]], [46, [40.0, 1.42, -25.3]]], look: [40.05, 1.38, -29.8], fov: 46},
    signs: [LBL('BEFORE SHE RAN', 2.62)],
    cast: [A('sarai', AS.sarai, {emo: 'stern', rot: 1.1, arms: 'down', armTo: 'gesture', armT: [[4, 0], [16, 1], [30, 0.5], [40, 1]], gaze: [0.6, 0]}),
      A('abram', AS.abram, {emo: 'attentive', emo2: 'awe', mix: [[10, 0], [18, 1]], rot: -1.1, gaze: [-0.6, 0], lean: [[10, 0], [22, 0.8]]}),
      A('hagar', AS.hagar, {emo: 'anxious', gaze: [0, 0.6], headPitch: 0.12, arms: 'clutch', s: 0.96})], focus: null},
  {id: 's05b_hercall', frames: 51, light: 'RCSEPIA', set: 'spring', spring: {aside: true}, desc: 'Old picture: Abram turns both palms up and steps back; beside him the maid watches the decision pass over her head',
    cam: {pos: [[0, [40.7, 1.42, -24.6]], [51, [40.5, 1.45, -24.0]]], look: [40.5, 1.4, -29.9], fov: 46},
    cast: [A('abram', [[0, AS.abram], [14, AS.abram], [34, [41.0, 0, -30.05]]], {emo: 'anxious', rot: -0.9, arms: 'down', armTo: 'open', armT: [[4, 0], [16, 1]], gaze: [[0, [-0.6, 0]], [30, [-0.2, 0.3]]], lean: [[14, 0], [34, 0.7]]}),
      A('hagar', [39.8, 0, -30.4], {emo: 'anxious', emo2: 'sad', mix: [[26, 0], [34, 1]], gaze: [[0, [0.4, 0]], [34, [0, 0.6]]], headPitch: [[20, 0], [40, 0.14]], arms: 'clutch', s: 0.96})], focus: null},
  // 6 "Sarai turns harsh, and the maid runs into the wilderness." (Genesis 16:6) only her leaving is shown
  {id: 's06a_runs', frames: 46, light: 'RCDAY', set: 'spring', spring: {prints: [[0.1, -60, 0.1, -2]]}, desc: 'The real road again: she hurries past a stone road marker, THE WAY TO SHUR, dust at her heels',
    cam: {pos: [[0, [0.5, 1.05, 9.6]], [46, [-0.1, 1.2, 10.9]]], look: [[0, [0.9, 1.15, 3.6]], [46, [0.55, 1.2, 5.2]]], fov: 46},
    signs: [SHUR],
    cast: [A('hagar', R6, {pose: 'run', lin: true, rot: 0, emo: 'anxious', holds: 'bundle', arms: 'hold', tears: 1, gaze: [0, 0.2]} as any)], focus: null, dust: {who: 0, until: 46}},
  {id: 's06b_wild', frames: 51, light: 'RCDAY', set: 'spring', spring: {prints: [[0, -60, 0, 6]]}, desc: 'High and wide: one small figure on a long road, a line of footprints, rock and sand to the horizon; far ahead, a patch of green',
    cam: {pos: [[0, [5.6, 6.6, -4.6]], [51, [7.2, 9.0, -8.4]]], look: [[0, [0, 0.6, 7.0]], [51, [-0.6, 0.4, 9.5]]], fov: 50},
    cast: [A('hagar', [[0, [0, 0, 5.6]], [51, [-0.2, 0, 9.6]]], {pose: 'run', lin: true, rot: 0, emo: 'anxious', holds: 'bundle', arms: 'hold'} as any)], focus: null, dust: {who: 0, until: 51}},
  // 7 "By a desert spring, the Angel of the LORD finds her." (Genesis 16:7) a light, never a figure
  {id: 's07a_spring', frames: 43, light: 'RCGOLD', set: 'spring', spring: SP({ripple: 0.3}), desc: 'Late light: a small spring ringed with stones, reeds, a lone acacia; she has sunk down by the water, spent, her bundle and water skin beside her',
    cam: {pos: [[0, [-1.3, 1.9, 9.6]], [43, [-2.1, 1.25, 10.9]]], look: [[0, [-3.9, 0.7, 14.6]], [43, [-3.8, 0.85, 15.2]]], fov: 44},
    cast: [HG({emo: 'sad', headPitch: 0.3, lean: 1.2, gaze: [0, 0.7], tears: 1, arms: 'clutch'})], focus: null},
  {id: 's07b_light', frames: 47, light: 'RCGOLD', set: 'spring', spring: SP({glow: [[0, 0.1], [34, 1]], glowY: [[0, 15], [42, 1.7]], ripple: [[20, 0.3], [44, 1]]}), desc: 'Low angle, big sky: a soft warm light comes down out of the sky over the water (light only); her face lifts to it',
    cam: {pos: [[0, [-2.8, 0.5, 10.2]], [47, [-3.0, 0.6, 10.9]]], look: [[0, [-3.8, 1.42, 15.2]], [47, [-3.8, 1.2, 15.2]]], fov: 52},
    cast: [HG({emo: 'sad', emo2: 'awe', mix: [[24, 0], [34, 1]], headPitch: [[18, 0.3], [36, -0.06]], lean: [[18, 1.2], [36, 0]], gaze: [[18, [0, 0.7]], [36, [0.2, -0.7]]], tears: 1})], focus: null, bloom: 0.2},
  // 8 the Angel (Genesis 16:8) "Hagar, Sarai's maid, where have you come from, and where are you going?"
  {id: 's08a_hagar', frames: 55, light: 'RCGOLD', set: 'spring', spring: SP({glow: [[0, 0.6], [12, 0.85]], glowY: 1.6, glowC: '#ffd27a', warm: true, ripple: 1}), desc: 'The light over the water speaks her name: the clay MAID tag turns to a gold one, HAGAR; one gasp, then she listens, mouth closed, the warm light on her face',
    cam: {pos: [[0, [-2.7, 1.0, 10.2]], [55, [-2.9, 1.06, 10.8]]], look: [-3.9, 1.15, 15.2], fov: 34},
    signs: [tag([-3.7, 1.7, 15.75], [[0, 'MAID'], [12, '']], 'clay', 0.5, 0.2), tag([[10, [-3.7, 1.62, 15.75]], [18, [-3.7, 1.74, 15.75]]], [[0, ''], [12, 'HAGAR']], 'gold', 0.66, 0.25)],
    cast: [HG({emo: 'surprised', emo2: 'attentive', mix: [[9, 0], [10, 1]], gaze: [[0, [0.3, -0.4]], [14, [0.4, -0.6]], [55, [0.5, -0.7]]], headPitch: [[0, 0.04], [14, -0.06]], tears: 0.8, arms: 'down', armTo: 'heart', armT: [[14, 0], [28, 1]]})], focus: null, bloom: 0.2},
  {id: 's08b_where', frames: 60, light: 'RCGOLD', set: 'spring', spring: SP({glow: 0.75, glowY: 1.8, glowC: '#ffd27a', warm: true, ripple: 1}), desc: 'From the road: her footprints lead off the road to the spring; the camera follows them to the pool, the shaft of light and the small kneeling figure',
    cam: {pos: [[0, [1.9, 2.2, 8.2]], [60, [2.6, 2.7, 10.6]]], look: [[0, [0, 0.3, 9.6]], [30, [-3.6, 1.2, 14.8]], [60, [-3.7, 1.5, 14.9]]], fov: 46},
    signs: [tag([-3.7, 1.9, 15.75], 'HAGAR', 'gold', 0.72, 0.27)],
    cast: [HG({emo: 'attentive', gaze: [0.4, -0.6], headPitch: -0.05, arms: 'heart'})], focus: null, bloom: 0.2},
  // 9 "Wait, in this chapter Sarai and Abram never say her name." their exact words on signs; nobody points at her
  {id: 's09a_wait', frames: 30, xin: 3, light: 'RCGOLD', set: 'spring', arrive: false, spring: SP({glow: 0.6, glowY: 2.6, glowC: '#ffd27a', warm: true}), desc: 'Snap close: her startled face under the gold name HAGAR',
    cam: {pos: [[0, [-2.4, 1.1, 12.4]], [6, [-2.8, 1.13, 13.35]], [30, [-2.85, 1.14, 13.5]]], look: [-3.7, 1.06, 15.75], fov: 32},
    signs: [tag([-3.7, 1.57, 15.75], 'HAGAR', 'gold', 0.5, 0.18)],
    cast: [HG({emo: 'awe', gaze: [[0, [0.3, -0.6]], [14, [0, 0]], [30, [0.3, -0.5]]], headPitch: -0.04, arms: 'heart'})], focus: null},
  {id: 's09b_words', frames: 38, light: 'RCSEPIA', set: 'spring', spring: {aside: true}, desc: 'Old picture, labelled THEIR WORDS: over Sarai a paper sign “MY MAID” (Genesis 16:2, 5), over Abram “YOUR MAID” (Genesis 16:6); arms down, looking at each other',
    cam: {pos: [[0, [39.8, 1.5, -22.6]], [38, [40.1, 1.5, -23.4]]], look: [40.08, 1.56, -29.6], fov: 46},
    signs: [LBL('THEIR WORDS', 3.06, 1.2, -29.6),
      {p: [39.4, 2.42, -29.3], w: 1.0, h: 0.34, text: [[0, ''], [5, '“MY MAID”']] as any, kind: 'paper'}, {p: [39.4, 2.1, -29.3], w: 0.86, h: 0.17, text: [[0, ''], [5, 'GENESIS 16:2, 5']] as any, kind: 'stone'},
      {p: [40.75, 2.36, -29.8], w: 1.16, h: 0.34, text: [[0, ''], [17, '“YOUR MAID”']] as any, kind: 'paper'}, {p: [40.75, 2.04, -29.8], w: 0.78, h: 0.17, text: [[0, ''], [17, 'GENESIS 16:6']] as any, kind: 'stone'}],
    cast: [A('sarai', AS.sarai, {emo: 'attentive', rot: 0.9, gaze: [0.5, 0]}), A('abram', AS.abram, {emo: 'attentive', rot: -0.9, gaze: [-0.5, 0], fo: 11})], focus: null},
  {id: 's09c_name', frames: 30, light: 'RCGOLD', set: 'spring', spring: SP({glow: [[0, 0.8], [30, 1.1]], glowY: 2.2, ripple: 0.6}), desc: 'Back at the spring, low: the gold name HAGAR shining in the light above her',
    cam: {pos: [[0, [-2.5, 0.65, 11.9]], [30, [-2.8, 0.75, 12.6]]], look: [-3.7, 1.22, 15.75], fov: 40},
    signs: [tag([-3.7, 1.86, 15.75], 'HAGAR', 'gold', 0.95, 0.36)],
    cast: [HG({emo: 'awe', emo2: 'sad', mix: [[14, 0], [22, 1]], gaze: [[0, [0.3, -0.6]], [30, [0.1, 0.3]]], headPitch: [[10, -0.04], [28, 0.1]], arms: 'heart'})], focus: null, bloom: 0.2},
  // 10 Hagar (Genesis 16:8) "I am fleeing from the presence of my mistress Sarai."
  {id: 's10a_fleeing', frames: 44, light: 'RCGOLD', set: 'spring', spring: SP({glow: 0.7, glowY: 2.5}), desc: 'Close on Hagar as she answers, eyes down toward the water, tears',
    cam: {pos: [[0, [-2.2, 1.08, 12.7]], [44, [-2.6, 1.1, 13.5]]], look: [-3.7, 1.12, 15.75], fov: 32},
    cast: [HG({talk: true, emo: 'sad', gaze: [[0, [0.2, 0.6]], [30, [0.3, 0.2]], [44, [0.1, 0.6]]], headPitch: 0.1, tears: 1, arms: 'down'})], focus: null},
  {id: 's10b_mistress', frames: 44, light: 'RCGOLD', set: 'spring', spring: SP({glow: 0.7, glowY: 2.5, ripple: 0.4}), desc: 'From the road side: she speaks toward the light over the pool, reeds and the old acacia behind her',
    cam: {pos: [[0, [0.9, 1.3, 13.6]], [44, [0.2, 1.36, 14.2]]], look: [[0, [-3.75, 1.16, 15.5]], [44, [-3.8, 1.18, 15.4]]], fov: 36},
    cast: [HG({talk: true, emo: 'sad', gaze: [[0, [0.5, 0.3]], [44, [0.5, -0.2]]], headPitch: 0.06, tears: 1, arms: 'clutch'})], focus: null},
  // 11 the Angel (Genesis 16:9) "Return to your mistress, and submit yourself under her hand."
  {id: 's11a_return', frames: 56, light: 'RCGOLD', set: 'spring', spring: SP({glow: [[0, 0.5], [10, 0.8]], glowY: 1.5, glowC: '#ffd27a', ripple: 1}), desc: 'Low angle: the light brightens over the water as the words are spoken; she listens, eyes wide, then her face falls',
    cam: {pos: [[0, [-2.7, 0.45, 10.9]], [56, [-3.0, 0.5, 11.6]]], look: [-3.8, 1.14, 15.0], fov: 50},
    cast: [HG({emo: 'awe', emo2: 'sad', mix: [[26, 0], [34, 1]], gaze: [[0, [0.2, -0.7]], [30, [0.2, -0.5]], [50, [0, 0.4]]], headPitch: [[28, -0.05], [50, 0.12]], arms: 'heart'})], focus: null, bloom: 0.2},
  {id: 's11b_roadback', frames: 30, light: 'RCGOLD', set: 'spring', spring: SP({}), desc: 'The camera turns from the marker for Shur to the road she came by, her own footprints leading back',
    cam: {pos: [[0, [0.5, 1.35, 8.4]], [30, [1.0, 1.9, 9.6]]], look: [[0, [1.7, 1.0, 4.0]], [30, [-0.2, 0.5, -9]]], fov: 46},
    signs: [SHUR], cast: [], focus: null},
  {id: 's11c_hard', frames: 29, light: 'RCGOLD', set: 'spring', spring: SP({glow: 1.2, glowY: 2.5, ripple: 0.6}), desc: 'Her face: eyes shut, a tear; the light stays close, warm',
    cam: {pos: [[0, [-2.75, 1.1, 13.3]], [29, [-2.95, 1.12, 13.8]]], look: [-3.7, 1.14, 15.75], fov: 30},
    cast: [HG({emo: 'sad', emo2: 'reverent', mix: [[10, 0], [16, 1]], headPitch: 0.12, gaze: [0, 0.5], tears: 1, arms: 'clutch'})], focus: null},
  // 12 "Hard words, with a promise: descendants too many to count." (Genesis 16:10) a picture: footprints multiplying
  {id: 's12a_promise', frames: 43, light: 'RCGOLD', set: 'spring', spring: SP({glow: 1, glowY: 3.4, fan: [[6, 0], [43, 0.2]], ripple: 0.6}), desc: 'From above: her head lifts; round the spring her one line of footprints starts to multiply across the sand',
    cam: {pos: [[0, [-1.2, 3.0, 9.9]], [43, [-0.5, 3.9, 8.6]]], look: [[0, [-3.8, 0.7, 14.8]], [43, [-3.9, 0.5, 15.2]]], fov: 48},
    cast: [HG({emo: 'sad', emo2: 'awe', mix: [[14, 0], [22, 1]], headPitch: [[10, 0.12], [26, -0.05]], gaze: [[10, [0, 0.5]], [26, [0.2, -0.5]]], arms: 'clutch'})], focus: null},
  {id: 's12b_many', frames: 49, light: 'RCDUSK', set: 'spring', spring: SP({glow: 0.9, glowY: 3.6, fan: [[0, 0.2], [38, 1]], sun: [-62, 17, 205]}), desc: 'Dusk, wide: trails of footprints fan out to the horizon, and along it a long line of small far figures appears against the low sun',
    cam: {pos: [[0, [0.8, 2.0, 3.6]], [49, [1.5, 3.3, -3.2]]], look: [[0, [-3.4, 1.6, 14]], [49, [-3.2, 2.4, 16]]], fov: 46},
    cast: [HG({emo: 'awe', gaze: [0.2, -0.4], arms: 'clutch'})], focus: null, bloom: 0.2},
  // 13 "A son, too: Ishmael, meaning God hears." (Genesis 16:11)
  {id: 's13_ishmael', frames: 65, light: 'RCDUSK', set: 'spring', spring: SP({glow: 0.8, glowY: 3.6, ripple: 0.4}), desc: 'Her hands at her middle; a clay tag writes itself above her, ISHMAEL, and a gold one under it: = GOD HEARS',
    cam: {pos: [[0, [-2.0, 1.05, 11.7]], [26, [-2.4, 1.15, 12.3]], [65, [-2.7, 1.25, 12.8]]], look: [[0, [-3.7, 1.25, 15.75]], [65, [-3.7, 1.36, 15.75]]], fov: 42},
    signs: [{p: [[20, [-3.7, 1.9, 15.75]], [28, [-3.7, 2.02, 15.75]]] as any, w: 0.84, h: 0.28, text: [[0, ''], [22, 'ISHMAEL']] as any, kind: 'clay'}, {p: [-3.7, 1.72, 15.75], w: 0.84, h: 0.23, text: [[0, ''], [42, '= GOD HEARS']] as any, kind: 'gold'}],
    cast: [HG({emo: 'awe', emo2: 'compassion', mix: [[30, 0], [40, 1]], gaze: [[0, [0.2, -0.4]], [24, [0, 0.6]], [50, [0.2, -0.4]]], headPitch: [[10, -0.04], [24, 0.1], [50, -0.04]], arms: 'clutch'})], focus: null},
  // 14 the Angel (Genesis 16:11) "…the LORD has heard your affliction."
  {id: 's14a_heard', frames: 36, light: 'RCDUSK', set: 'spring', spring: SP({glow: [[0, 0.55], [10, 0.8]], glowY: [[0, 2.6], [32, 1.25]], glowC: '#ffd27a', ripple: 1.4}), desc: 'From above the pool: the light lowers to her eye level; rings spread on the water',
    cam: {pos: [[0, [-2.1, 2.7, 11.2]], [36, [-2.5, 2.3, 11.9]]], look: [[0, [-3.9, 0.55, 14.5]], [36, [-3.85, 0.7, 14.8]]], fov: 44},
    cast: [HG({emo: 'compassion', emo2: 'sad', mix: [[14, 0], [20, 1]], gaze: [0.2, -0.3], tears: [[12, 0], [24, 1]], arms: 'clutch'})], focus: null, bloom: 0.22},
  {id: 's14b_rest', frames: 37, light: 'RCDUSK', set: 'spring', spring: SP({glow: 1.3, glowY: 1.25, ripple: 1}), desc: 'Close: tears, then her shoulders drop and her eyes close; the first rest in the film',
    cam: {pos: [[0, [-2.85, 1.1, 13.4]], [37, [-3.05, 1.13, 13.95]]], look: [-3.7, 1.13, 15.75], fov: 30},
    cast: [HG({emo: 'sad', emo2: 'love', mix: [[14, 0], [20, 1]], headPitch: [[10, 0.08], [26, 0]], lean: [[10, 0.6], [26, 0]], tears: [[0, 1], [37, 0.5]], arms: 'heart', armTo: 'down', armT: [[16, 0], [30, 1]]})], focus: null, bloom: 0.2},
  // 15 "So Hagar names the LORD: You-Are-the-God-Who-Sees." (Genesis 16:13)
  {id: 's15a_stands', frames: 39, light: 'RCDUSK', set: 'spring', spring: SP({glow: 1, glowY: 2.6, ripple: 0.6}), desc: 'She is on her feet, face lit by the light, hands opening',
    cam: {pos: [[0, [-2.4, 0.75, 11.8]], [39, [-2.8, 0.9, 12.6]]], look: [-3.7, 1.45, 15.75], fov: 40},
    signs: [tag([-3.7, 2.12, 15.75], 'HAGAR', 'gold', 0.6, 0.22)],
    cast: [HG({pose: undefined, emo: 'awe', emo2: 'compassion', mix: [[22, 0], [30, 1]], gaze: [0.2, -0.7], headPitch: -0.08, arms: 'down', armTo: 'open', armT: [[6, 0], [24, 1]]})], focus: null, bloom: 0.2},
  {id: 's15b_name', frames: 46, light: 'RCDUSK', set: 'spring', spring: SP({glow: 1, glowY: 4.3, ripple: 0.6}), desc: 'Low and wide: the name she gives builds in gold above the spring, line by line: YOU-ARE- / THE-GOD- / WHO-SEES',
    cam: {pos: [[0, [-1.5, 0.7, 9.6]], [46, [-1.9, 0.9, 10.6]]], look: [[0, [-3.8, 1.8, 14.6]], [46, [-3.8, 1.6, 14.6]]], fov: 56},
    signs: ['YOU-ARE-', 'THE-GOD-', 'WHO-SEES'].map((t, i) => ({p: [[4 + i * 12, [-3.6, 3.1 - i * 0.47, 14]], [10 + i * 12, [-3.6, 3.38 - i * 0.47, 14]]] as any, w: 1.5, h: 0.41, text: [[0, ''], [4 + i * 12, t]] as any, kind: 'gold' as const})),
    cast: [HG({pose: undefined, emo: 'joy', gaze: [0.2, -0.7], headPitch: -0.1, arms: 'open', armTo: 'bless', armT: [[4, 0], [20, 1]]})], focus: null, bloom: 0.2},
  // 16 Hagar (Genesis 16:13) "Have I also here seen Him who sees me?"
  {id: 's16a_seen', frames: 36, light: 'RCDUSK', set: 'spring', spring: SP({glow: 1, glowY: 2.6}), desc: 'Close on Hagar speaking, eyes wide, looking up into the light',
    cam: {pos: [[0, [-2.6, 1.32, 13.0]], [36, [-2.85, 1.36, 13.5]]], look: [-3.7, 1.42, 15.75], fov: 30},
    cast: [HG({pose: undefined, talk: true, emo: 'surprised', gaze: [[0, [0.2, -0.7]], [36, [0.3, -0.6]]], headPitch: -0.08, arms: 'down'})], focus: null, bloom: 0.2},
  {id: 's16b_seesme', frames: 38, light: 'RCDUSK', set: 'spring', spring: SP({glow: 1.1, glowY: 2.2, ripple: 1}), desc: 'Low across the water: the pool shining in the foreground, Hagar beyond it, hand on her heart, still speaking',
    cam: {pos: [[0, [-3.5, 0.35, 11.4]], [38, [-3.7, 0.46, 11.9]]], look: [-3.8, 1.25, 15.2], fov: 46},
    cast: [HG({pose: undefined, talk: true, emo: 'surprised', emo2: 'compassion', mix: [[26, 0], [32, 1]], gaze: [0.1, -0.6], headPitch: -0.06, arms: 'heart'})], focus: null, bloom: 0.2},
  // 17 "Many Christians see that same care in Jesus, God the Son, at another well." interpretation, labelled; Jesus says nothing
  {id: 's17a_another', frames: 42, light: 'RCSEPIA', set: 'spring', spring: {well2: true}, desc: 'An aside drawn like an old picture, labelled MANY CHRISTIANS SEE / JOHN 4: another well, by a town; Jesus seated on its edge as a woman comes with her water jar',
    cam: {pos: [[0, [61.0, 2.2, 38.2]], [42, [60.5, 1.9, 36.6]]], look: [60.0, 1.2, 30.6], fov: 46},
    signs: [{p: [60, 2.82, 30.4], w: 2.3, h: 0.4, text: 'MANY CHRISTIANS SEE', kind: 'paper'}, {p: [60, 2.36, 30.4], w: 0.9, h: 0.32, text: 'JOHN 4', kind: 'stone'}],
    cast: [JS(), A('woman', [[0, [62.2, 0, 32.4]], [28, WW]], {pose: 'walk', lin: true, rot: -1.1, emo: 'attentive', gaze: [-0.4, 0.2]} as any)], focus: null},
  {id: 's17b_well', frames: 45, light: 'RCSEPIA', set: 'spring', spring: {well2: true}, desc: 'Old picture, closer: He sits by the well, looking at her kindly; her face changes',
    cam: {pos: [[0, [60.4, 1.35, 36.4]], [45, [60.1, 1.35, 35.8]]], look: [60.02, 1.15, 31.2], fov: 44},
    signs: [{p: [60.02, 2.24, 30.9], w: 1.5, h: 0.26, text: 'MANY CHRISTIANS SEE', kind: 'paper'}, {p: [60.02, 1.95, 30.9], w: 0.6, h: 0.22, text: 'JOHN 4', kind: 'stone'}],
    cast: [JS(), A('woman', WW, {emo: 'awe', emo2: 'compassion', mix: [[22, 0], [30, 1]], rot: -1.0, gaze: [-0.5, 0.3], arms: 'heart'})], focus: null},
  {id: 's17c_care', frames: 44, light: 'RCSEPIA', set: 'spring', spring: {well2: true}, desc: 'Old picture: His face, calm and kind, by the well (no words)',
    cam: {pos: [[0, [58.6, 1.12, 34.0]], [44, [58.9, 1.1, 33.4]]], look: [59.45, 1.08, 31.02], fov: 32},
    signs: [{p: [59.45, 1.56, 30.7], w: 0.86, h: 0.15, text: 'MANY CHRISTIANS SEE', kind: 'paper'}],
    cast: [JS({rot: 0.3, gaze: [[0, [0.4, -0.1]], [44, [0.2, -0.1]]]})], focus: null},
  // 18 "The one they called a maid leaves a well named for Him." (Genesis 16:14) last image
  {id: 's18a_well', frames: 43, light: 'RCDUSK', set: 'spring', spring: {prints: TRAIL, beer: true, glow: [[0, 0.5], [43, 0.2]], glowY: [[0, 3], [43, 10]], ripple: 0.4, sun: [-11, 17, 208]}, desc: 'Dusk: a stone marker by the spring, BEER LAHAI ROI; beside it Hagar, bundle on her back again, looks at the well, at peace',
    cam: {pos: [[0, [-2.1, 0.95, 7.6]], [43, [-1.6, 1.15, 6.6]]], look: [[0, [-1.4, 1.0, 12.3]], [43, [-1.3, 1.05, 12.5]]], fov: 44},
    signs: [BEER, tag([-0.3, 2.05, 13.6], 'HAGAR', 'gold', 0.6, 0.22)],
    cast: [A('hagar', [-0.3, 0, 13.6], {emo: 'compassion', holds: 'bundle', arms: 'hold', rot: -2.4, gaze: [-0.5, 0.3]} as any)], focus: null, bloom: 0.2},
  {id: 's18b_back', frames: 118, light: 'RCDUSK', set: 'spring', arrive: false, spring: {prints: TRAIL, beer: true, glow: 0.15, glowY: 12, sun: [-11, 17, 208]}, desc: 'She walks back up the road toward us under her own name, the well and its marker behind her; fast pull back and up to a wide dusk silhouette, the low sun over the wilderness. The comment question holds over the sky',
    cam: {pos: [[0, [0.5, 1.3, 7.6]], [34, [0.8, 1.5, 4.6]], [70, [1.2, 2.6, -2.0]], [118, [1.5, 3.3, -6.4]]], look: [[0, [-1.2, 1.3, 12.3]], [34, [-1.0, 1.4, 11.5]], [70, [-0.9, 1.9, 11]], [118, [-1.3, 2.3, 12.5]]], fov: [[0, 44], [70, 46], [118, 42]]},
    signs: [BEER, tag(withTag(BACK, 2.05), 'HAGAR', 'gold', 0.6, 0.22, true)],
    cast: [A('hagar', BACK, {pose: 'walk', lin: true, rot: Math.PI, emo: 'compassion', holds: 'bundle', arms: 'hold', gaze: [0, -0.1]} as any)], focus: null, bloom: 0.2},
];
const shots: Shot[] = raw.map((s) => ({xin: 6, ...s, rig: 'card' as const}));

export const Q101: Episode = {id: 'q101', shots, mouth: mouth as any, shapes: shapes as any};

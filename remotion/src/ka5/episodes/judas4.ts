import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './judas4_mouth.json';
import shapes from './judas4_shapes.json';

// Judas v4 (26 Dec 2026, sprint test, never post as is): "The Thirty Coins Nobody Would Take Back", script work/rc_scripts/judas_v3.md
// (Bible-checked: 11/11 NKJV quotes exact, fixes applied). Matthew 26:14-16, 20-25; 27:3-8. Free Kokoro voices (work/judas4).
// Timings fit work/judas4/segs.json (30 fps, 1907 frames). God the Father never shown; Judas' death is not shown or told.
const A = (who: string, p: any, o: Partial<Act> = {}): Act => ({who, p, rot: 0, emo: 'neutral', ...o} as any);
// court: the priests stand behind the silver table (z = -1.2)
const PRIESTS = (o: Partial<Act> = {}, emo = 'stern') => [A('caiaphas', [0, 0, -1.95], {emo, ...o}), A('priest', [-1.15, 0, -1.85], {emo, rot: 0.3}), A('priest3', [1.15, 0, -1.85], {emo: 'neutral', rot: -0.3})];
// upper room: Jesus and the twelve at the low table
const J: V3 = [0, 0, -2.05], JU: V3 = [1.55, 0, -2.0];
const TWELVE = (emo = 'neutral', arms?: string): Act[] => [A('john', [-0.8, 0, -2.05], {pose: 'sit', rot: 0.3, emo, arms}), A('peter', [-1.65, 0, -2.0], {pose: 'sit', rot: 0.4, emo, arms}),
  A('james', [0.8, 0, -2.05], {pose: 'sit', rot: -0.3, emo, arms}), A('thomas', [-2.15, 0, -0.2], {pose: 'sit', rot: Math.PI / 2, emo, arms}), A('matthew', [2.15, 0, -0.2], {pose: 'sit', rot: -Math.PI / 2, emo, arms}),
  A('andrew', [-2.15, 0, 0.7], {pose: 'sit', rot: Math.PI / 2, emo, arms}), A('philip', [2.15, 0, 0.7], {pose: 'sit', rot: -Math.PI / 2, emo, arms}), A('bartholomew', [-2.5, 0, -2.0], {pose: 'sit', rot: 0.5, emo, arms}),
  A('simon', [2.35, 0, -2.0], {pose: 'sit', rot: -0.5, emo, arms}), A('thaddaeus', [2.15, 0, 1.5], {pose: 'sit', rot: -Math.PI / 2, emo, arms}), A('jamesa', [-2.15, 0, 1.5], {pose: 'sit', rot: Math.PI / 2, emo, arms})];
const SUPPER = (jesus: Partial<Act> = {}, judas: Partial<Act> = {}, emo = 'neutral', arms?: string) => [A('jesus', J, {pose: 'sit', emo: 'compassion', ...jesus}), A('judas', JU, {pose: 'sit', rot: -0.5, emo: 'anxious', holds: 'pouch', ...judas}), ...TWELVE(emo, arms)];

const raw: Shot[] = [
  // 1 "Judas walks into the chief priests' room to sell Jesus." HOOK: frame 0 = him already striding in under the HIGH PRIEST sign, the priests look up
  {id: 's01_walkin', frames: 93, light: 'RCIN', set: 'court', desc: 'Hook: Judas strides into the high priest\'s courtyard under the HIGH PRIEST sign; the priests look up from the table',
    cam: {pos: [[0, [2.6, 1.5, -1.5]], [93, [2.0, 1.4, -0.9]]], follow: {i: 3, h: 1.1, lead: 3}, fov: 44} as any,
    signs: [{p: [0.4, 2.7, 6.0], w: 1.9, h: 0.46, text: 'HIGH PRIEST', kind: 'stone'}],
    cast: [...PRIESTS({}, 'surprised'), A('judas', [[0, [1.25, 0, 3.0]], [62, [0.35, 0, 0.7]]], {pose: 'walk', lin: true, rot: Math.PI, emo: 'stern', holds: 'pouch'})], focus: null, bloom: 0.18},
  // 2 "You see, he's one of Jesus' twelve." Flash-back: Jesus and the twelve walking a country road, Judas at the end with the money bag
  {id: 's02_twelve', frames: 51, light: 'RCDAY', set: 'field', desc: 'Jesus and the twelve walking toward camera on a country road; whip-pan along the line to Judas at the end with the money bag',
    cam: {pos: [[0, [-2.6, 1.35, 0.7]], [51, [2.6, 1.3, 0.1]]], look: [[0, [-2.6, 1.1, -4.5]], [51, [3.0, 1.1, -3.8]]], fov: 44},
    cast: ['jesus', 'peter', 'john', 'james', 'andrew', 'philip', 'bartholomew', 'thomas', 'matthew', 'simon', 'thaddaeus', 'jamesa', 'judas'].map((w, i) => {
      const x = -3.2 + i * 0.53, z0 = -5.7 + (i % 2) * 0.35; return A(w, [[0, [x, 0, z0]], [51, [x, 0, z0 + 1.5]]], {pose: 'walk', lin: true, rot: 0, emo: w === 'jesus' ? 'compassion' : w === 'judas' ? 'neutral' : 'joy', holds: w === 'judas' ? 'pouch' : undefined}); }), focus: null, bloom: 0.12},
  // 3 Judas (Matthew 26:15) "What are you willing to give me if I deliver Him to you?"
  {id: 's03_offer', frames: 89, light: 'RCIN', set: 'court', desc: 'Judas leans over the table toward the priests, palms out; the table lamp burns between them',
    cam: {pos: [[0, [0.75, 1.1, -1.95]], [89, [0.6, 1.08, -1.75]]], look: [0.1, 1.25, -0.25], fov: 42},
    cast: [A('judas', [0.1, 0, -0.25], {rot: Math.PI, talk: true, emo: 'anxious', emo2: 'stern', mix: [[30, 0], [60, 1]], arms: 'down', armTo: 'open', armT: [[25, 0], [45, 0.8]], holds: 'pouch'})], focus: [0.1, 1.35, -0.25], ap: 0.008, blur: 0.016, bloom: 0.2},
  // 4 "Matthew 26, verse 15: 'And they counted out to him thirty pieces of silver.'" macro: coins drop one by one
  {id: 's04_count', frames: 142, light: 'RCIN', set: 'court', coins: {p: [0, 0.53, -1.2], t0: 6, dt: 4.2}, desc: 'Top-down macro: the silver pours from the bag onto the table, coin by coin, a counter ticking 1 to 30',
    cam: {pos: [[0, [0.12, 1.45, -0.72]], [142, [0.08, 1.2, -0.86]]], look: [[0, [0.1, 0.55, -1.18]], [142, [0.06, 0.53, -1.2]]], fov: 44},
    signs: [{p: [0.15, 0.535, -1.37], w: 0.16, h: 0.1, r: 0, tilt: -1.5708, kind: 'paper', text: [[0, '0'], ...Array.from({length: 30}, (_, i) => [Math.round(6 + i * 4.2 + 9), String(i + 1)] as [number, string])] as any}],
    cast: [], focus: [0.05, 0.56, -1.2], ap: 0.01, blur: 0.02, bloom: 0.1},
  // 5 "Worst negotiator in Jerusalem." quick zoom out: a tiny pile on a big table, Judas sweeps it up
  {id: 's05_tiny', frames: 54, light: 'RCIN', set: 'court', pile: [0, 0.53, -1.2], desc: 'Quick zoom out: the tiny pile of silver on the big table; Judas reaches for it, the priests smirk',
    cam: {pos: [[0, [0.35, 1.0, -0.2]], [14, [1.3, 2.0, 1.6]], [54, [1.6, 2.3, 2.2]]], look: [[0, [0.05, 0.6, -1.2]], [54, [0.05, 0.9, -1.1]]], fov: 44},
    cast: [...PRIESTS({}, 'joy'), A('judas', [0.3, 0, -0.3], {rot: Math.PI, emo: 'stern', arms: 'down', armTo: 'reach', armT: [[10, 0], [30, 1]], holds: 'pouch'})], focus: null, bloom: 0.15},
  // 6 "At supper, Jesus says:"
  {id: 's06_supper', frames: 38, light: 'RCIN', set: 'upper', desc: 'The upper room: Jesus and the twelve at the low table, lamps glowing',
    cam: {pos: [[0, [-0.9, 2.2, 4.4]], [38, [-0.2, 1.7, 3.6]]], look: [0, 1.0, -1.7], fov: 46}, cast: SUPPER(), focus: null, bloom: 0.14},
  // 7 Jesus (Matthew 26:21) "Assuredly, I say to you, one of you will betray Me."
  {id: 's07_betray', frames: 107, light: 'RCIN', set: 'upper', desc: 'Close on Jesus, calm and sorrowful, hand to His chest on "one of you"',
    cam: {pos: [[0, [0.6, 1.1, 0.5]], [50, [0.4, 1.08, 0.2]], [62, [0.0, 1.06, -0.15]], [107, [-0.05, 1.05, -0.35]]], look: [[0, [0, 0.85, -2.05]], [107, [0, 0.8, -2.05]]], fov: 37},
    cast: [A('jesus', J, {pose: 'sit', talk: true, emo: 'compassion', emo2: 'sad', mix: [[40, 0], [80, 1]], arms: 'down', armTo: 'heart', armT: [[40, 0], [60, 0.9]]})], focus: [0, 1.0, -2.05], ap: 0.008, blur: 0.016, bloom: 0.14},
  // 8 "Matthew 26, verse 21." every disciple frozen mid-bite, shocked
  {id: 's08_frozen', frames: 58, light: 'RCIN', set: 'upper', desc: 'The disciples freeze mid-bite, shocked',
    cam: {pos: [[0, [-1.3, 1.3, 1.0]], [58, [-0.95, 1.25, 0.65]]], look: [-1.0, 0.95, -2.0], fov: 46}, cast: SUPPER({emo: 'sad'}, {}, 'surprised'), focus: null, bloom: 0.14},
  // 9 'Each asks, "Lord, is it I?"' the camera spins round the table, each disciple points at his own chest
  {id: 's09_isitI', frames: 43, light: 'RCIN', set: 'upper', desc: 'Camera swings round the table like a clock hand; every disciple points at his own chest: Lord, is it I?',
    cam: {pos: [[0, [-2.0, 1.35, 0.7]], [21, [0, 1.4, 1.1]], [43, [1.9, 1.35, 0.6]]], look: [0, 0.95, -1.8], fov: 48}, cast: SUPPER({emo: 'sad'}, {arms: 'clutch'}, 'surprised', 'heart'), focus: null, bloom: 0.14},
  // 10 "Judas swaps one word." the spin stops on Judas, hand on the bag; LORD floats over the others
  {id: 's10_swap', frames: 38, light: 'RCIN', set: 'upper', desc: 'The spin stops on Judas, one hand on the money bag; the word LORD hangs over the other disciples',
    cam: {pos: [[0, [2.0, 1.15, 0.05]], [38, [1.78, 1.08, -0.4]]], look: [1.4, 0.95, -2.0], fov: 44},
    signs: [{p: [0.3, 1.7, -2.15], w: 0.6, h: 0.22, text: 'LORD', kind: 'paper'}], cast: SUPPER({emo: 'sad'}, {arms: 'clutch', emo: 'anxious'}, 'surprised'), focus: null, bloom: 0.14},
  // 11 Judas (Matthew 26:25) "Rabbi, is it I?"
  {id: 's11_rabbi', frames: 43, light: 'RCIN', set: 'upper', desc: 'Close on Judas, a small forced smile; RABBI hangs beside him',
    cam: {pos: [[0, [1.75, 1.08, 0.25]], [43, [1.7, 1.06, -0.05]]], look: [1.55, 0.82, -2.0], fov: 37},
    signs: [{p: [1.68, 1.33, -2.1], w: 0.38, h: 0.14, text: 'RABBI', kind: 'paper'}],
    cast: [A('judas', JU, {pose: 'sit', rot: -0.4, talk: true, emo: 'anxious', gaze: [[0, [0.3, 0]], [25, [-0.4, 0.1]]], holds: 'pouch', arms: 'clutch'})], focus: [1.55, 1.0, -2.0], ap: 0.008, blur: 0.016, bloom: 0.14},
  // 12 Jesus (Matthew 26:25) "You have said it."
  {id: 's12_said', frames: 32, light: 'RCIN', set: 'upper', desc: 'Over Judas\' shoulder: Jesus looks straight at him, steady and sad',
    cam: {pos: [[0, [2.55, 1.15, -0.75]], [32, [2.48, 1.12, -0.88]]], look: [0.55, 0.88, -2.05], fov: 44},
    cast: [A('jesus', J, {pose: 'sit', talk: true, rot: 1.25, emo: 'sad', gaze: [0.8, 0]}), A('judas', JU, {pose: 'sit', rot: -1.25, emo: 'anxious', gaze: [-0.6, 0.1], holds: 'pouch', arms: 'clutch'})], focus: [0.2, 1.0, -2.05], ap: 0.008, blur: 0.016, bloom: 0.14},
  // 13 "Matthew 26, verse 25."
  {id: 's13_two', frames: 62, light: 'RCIN', set: 'upper', desc: 'The two-shot holds; slow push in',
    cam: {pos: [[0, [2.45, 1.13, -0.9]], [62, [2.25, 1.1, -1.15]]], look: [0.6, 0.86, -2.05], fov: 44},
    cast: [A('jesus', J, {pose: 'sit', rot: 1.25, emo: 'sad', gaze: [0.8, 0]}), A('judas', JU, {pose: 'sit', rot: -1.25, emo: 'anxious', gaze: [-0.6, 0.1], holds: 'pouch', arms: 'clutch'})], focus: [0.2, 1.0, -2.05], ap: 0.008, blur: 0.016, bloom: 0.14},
  // 14 "Small word. Many readers see a tell." snap zoom on Judas swallowing
  {id: 's14_tell', frames: 52, light: 'RCIN', set: 'upper', desc: 'Snap zoom onto Judas swallowing hard, the RABBI label beside him',
    cam: {pos: [[0, [2.3, 1.12, -0.4]], [7, [1.82, 1.02, -1.05]], [52, [1.78, 1.0, -1.15]]], look: [1.55, 0.95, -2.0], fov: 40}, arrive: false,
    signs: [{p: [1.95, 1.45, -2.15], w: 0.5, h: 0.18, text: 'RABBI', kind: 'paper'}],
    cast: [A('judas', JU, {pose: 'sit', rot: -0.4, emo: 'anxious', gaze: [[0, [0.4, 0]], [20, [-0.5, 0.2]], [40, [0.3, -0.1]]], holds: 'pouch', arms: 'clutch', headPitch: [[0, 0], [20, 0.06], [30, 0]]})], focus: [1.55, 1.0, -2.0], ap: 0.008, blur: 0.016, bloom: 0.14},
  // 15 "By morning Jesus is condemned. Judas runs back." dawn street, Judas running toward camera clutching the bag
  {id: 's15_run', frames: 88, light: 'RCDAWN', set: 'jstreet', desc: 'Dawn: Judas runs up the street clutching the money bag, the camera racing ahead of him',
    cam: {pos: [[0, [0.6, 1.5, 0.2]], [88, [0.5, 1.4, 3.6]]], look: [[0, [0.1, 1.25, -6]], [88, [0.1, 1.2, 1.4]]], fov: 44},
    cast: [A('judas', [[0, [0.1, 0, -6]], [88, [0.1, 0, 1.4]]], {pose: 'run', lin: true, rot: 0, emo: 'anxious', holds: 'pouch'})], focus: null, bloom: 0.12},
  // 16 "Wait, he's bringing the money back?" he stops and holds the bag out; a question mark pops over his head
  {id: 's16_wait', frames: 45, light: 'RCDAWN', set: 'jstreet', desc: 'Judas stops dead and holds the bag out at arm\'s length; a ? pops over his head',
    cam: {pos: [[0, [0.45, 1.45, 3.7]], [45, [0.35, 1.4, 3.35]]], look: [0.1, 1.3, 1.6], fov: 42},
    signs: [{p: [[0, [0.35, 1.5, 1.6]], [6, [0.38, 1.82, 1.6]], [45, [0.38, 1.8, 1.6]]], w: 0.24, h: 0.24, text: '?', kind: 'paper'}],
    cast: [A('judas', [0.1, 0, 1.6], {rot: 0, emo: 'anxious', arms: 'down', armTo: 'offer', armT: [[0, 0], [10, 1]], holds: 'pouch'})], focus: null, bloom: 0.12},
  // 17 Judas (Matthew 27:4) "I have sinned by betraying innocent blood."
  {id: 's17_sinned', frames: 85, light: 'RCIN', set: 'court', desc: 'Back at the same table: Judas holds the bag out to the priests, arm shaking',
    cam: {pos: [[0, [2.1, 1.4, 0.7]], [85, [1.8, 1.35, 0.35]]], look: [0.05, 1.2, -1.0], fov: 44},
    cast: [...PRIESTS({}, 'stern'), A('judas', [0.25, 0, -0.3], {rot: Math.PI, talk: true, emo: 'sad', arms: 'offer', holds: 'pouch', lean: [[0, 0], [40, 0.3]]})], focus: [0.25, 1.4, -0.3], ap: 0.006, blur: 0.012, bloom: 0.15},
  // 18 Chief priest (Matthew 27:4) "What is that to us? You see to it!"
  {id: 's18_tous', frames: 76, light: 'RCIN', set: 'court', desc: 'A chief priest waves him off without even looking up',
    cam: {pos: [[0, [-0.75, 1.45, -0.45]], [76, [-0.85, 1.42, -0.7]]], look: [-1.15, 1.35, -1.85], fov: 38},
    cast: [A('priest', [-1.15, 0, -1.85], {rot: 0.3, talk: true, emo: 'stern', arms: 'down', armTo: 'gesture', armT: [[10, 0], [25, 1], [40, 0.4], [55, 1]], gaze: [0, -0.4]})], focus: [-1.15, 1.4, -1.85], ap: 0.008, blur: 0.016, bloom: 0.15},
  // 19 "Matthew 27, verse 4."
  {id: 's19_ref', frames: 50, light: 'RCIN', set: 'court', desc: 'Wider: the priests turn away; Judas stands alone with the bag',
    cam: {pos: [[0, [1.3, 1.45, 1.1]], [50, [1.1, 1.4, 0.8]]], look: [-0.2, 1.15, -1.0], fov: 44},
    cast: [...PRIESTS({rot: 0.5}, 'neutral'), A('judas', [0.25, 0, -0.3], {rot: Math.PI, emo: 'sad', holds: 'pouch'})], focus: null, bloom: 0.15},
  // 20 "The temple doesn't take returns." the NO RETURNS sign, tilt down to Judas
  {id: 's20_noreturns', frames: 52, light: 'RCIN', set: 'court', desc: 'A NO RETURNS sign behind the priests; tilt down to Judas\' face',
    cam: {pos: [[0, [0.7, 1.7, 1.3]], [52, [0.6, 1.5, 1.0]]], look: [[0, [0.6, 1.8, -2.4]], [24, [0.6, 1.75, -2.4]], [52, [0.25, 1.35, -0.3]]], fov: 42},
    signs: [{p: [0.6, 1.8, -2.45], w: 1.15, h: 0.4, text: 'NO RETURNS', kind: 'wood', r: 0}],
    cast: [...PRIESTS({}, 'stern'), A('judas', [0.25, 0, -0.3], {rot: Math.PI, emo: 'sad', holds: 'pouch'})], focus: null, bloom: 0.15},
  // 21 "He throws the silver down in the temple." low on the temple floor: the bag bursts, coins spray past the lens
  {id: 's21_throw', frames: 56, light: 'RCIN', set: 'temple', spray: {o: [0.3, 0.9, -1.3], at: 12, dir: Math.PI}, desc: 'Temple treasury hall: Judas hurls the bag down; it bursts and thirty coins spray and roll across the stone floor toward the lens',
    cam: {pos: [[0, [0.7, 0.18, -3.4]], [56, [0.6, 0.15, -3.7]]], look: [[0, [0.3, 0.95, -1.0]], [56, [0.3, 0.6, -1.4]]], fov: 52},
    cast: [A('judas', [0.3, 0, -1.0], {rot: Math.PI, emo: 'sad', emo2: 'anxious', mix: [[0, 0], [20, 1]], arms: 'fist', armTo: 'reach', armT: [[4, 0], [12, 1]], holds: undefined})], focus: null, bloom: 0.12},
  // 22 "The priests pick up their own payment." three priests on their knees gathering coins
  {id: 's22_pickup', frames: 52, light: 'RCIN', set: 'temple', spray: {o: [0.3, 1.3, 0.6], at: -400, dir: Math.PI}, desc: 'Wide: three priests in fine robes on their knees, gathering the coins off the floor',
    cam: {pos: [[0, [2.6, 2.1, 1.6]], [52, [2.1, 1.75, 0.9]]], look: [0.3, 0.45, -2.3], fov: 46},
    cast: [A('caiaphas', [-0.5, 0, -2.2], {pose: 'sit', rot: 0.4, emo: 'stern', arms: 'gather'}), A('priest', [0.6, 0, -1.8], {pose: 'sit', rot: -0.3, emo: 'neutral', arms: 'gather'}), A('priest3', [1.2, 0, -2.9], {pose: 'sit', rot: -0.6, emo: 'stern', arms: 'gather'})], focus: null, bloom: 0.12},
  // 23 'It's "the price of blood." Not treasury money.' a priest's hand stops above the treasury chest and pulls back
  {id: 's23_treasury', frames: 67, light: 'RCIN', set: 'temple', desc: 'At the TREASURY chest a priest reaches to drop the silver in, stops, and pulls his hand back',
    cam: {pos: [[0, [1.5, 1.45, -2.3]], [67, [1.75, 1.38, -2.8]]], look: [2.1, 1.25, -4.6], fov: 44},
    cast: [A('caiaphas', [1.15, 0, -3.95], {rot: Math.PI / 2, emo: 'stern', emo2: 'surprised', mix: [[25, 0], [40, 1]], arms: 'reach', armTo: 'down', armT: [[25, 0], [45, 1]]})], focus: null, bloom: 0.12},
  // 24 "Matthew 27, verse 6."
  {id: 's24_ref', frames: 51, light: 'RCIN', set: 'temple', desc: 'The priests confer by the chest, frowning at the silver',
    cam: {pos: [[0, [0.6, 1.5, -1.2]], [51, [0.8, 1.45, -1.6]]], look: [1.3, 1.2, -4.0], fov: 46},
    cast: [A('caiaphas', [1.15, 0, -3.95], {rot: 0.5, emo: 'stern'}), A('priest', [0.4, 0, -3.5], {rot: 0.8, emo: 'neutral'}), A('priest3', [2.0, 0, -3.4], {rot: -0.6, emo: 'stern'})], focus: null, bloom: 0.12},
  // 25 "Wait, the buyers say their own money's too dirty?" snap zoom on a priest holding the money at arm's length
  {id: 's25_dirty', frames: 64, light: 'RCIN', set: 'temple', desc: 'Snap zoom: a priest holds the money at arm\'s length, nose wrinkled',
    cam: {pos: [[0, [0.9, 1.45, -1.2]], [8, [0.6, 1.42, -2.15]], [64, [0.56, 1.4, -2.25]]], look: [0.4, 1.38, -3.5], fov: 40}, arrive: false,
    cast: [A('priest', [0.4, 0, -3.5], {rot: 0.3, emo: 'stern', emo2: 'surprised', mix: [[10, 0], [24, 1]], arms: 'reach', holds: 'pouch', lean: -0.4})], focus: [0.4, 1.4, -3.5], ap: 0.008, blur: 0.016, bloom: 0.12},
  // 26 'They buy "the potter's field, to bury strangers in."' a dusty field outside the city, broken pottery, an old wheel; crane up
  {id: 's26_field', frames: 78, light: 'RCDAY', set: 'field', desc: 'The potter\'s field outside the city: clay shards, an old potter\'s wheel; crane up and back',
    cam: {pos: [[0, [0.6, 1.5, 4.6]], [78, [0.9, 5.2, 8.6]]], look: [[0, [0, 0.8, 0]], [78, [0, 0.3, -2.0]]], fov: 46},
    cast: [A('caiaphas', [-0.8, 0, -0.4], {rot: 0.4, emo: 'stern'}), A('priest', [-1.6, 0, -0.9], {rot: 0.5, emo: 'neutral'}), A('potter', [0.4, 0, -0.2], {rot: -0.5, emo: 'joy'})], focus: null, bloom: 0.1},
  // 27 "Matthew 27, verse 7."
  {id: 's27_ref', frames: 52, light: 'RCDAY', set: 'field', desc: 'The potter beside his sign: POTTER\'S FIELD; the priests look the ground over',
    cam: {pos: [[0, [1.4, 1.5, 2.6]], [52, [1.15, 1.45, 2.2]]], look: [-0.2, 1.05, -0.6], fov: 44},
    signs: [{p: [1.45, 1.25, -1.3], w: 1.3, h: 0.36, text: "POTTER'S FIELD", kind: 'wood', r: -0.25}],
    cast: [A('caiaphas', [-0.8, 0, -0.4], {rot: 0.4, emo: 'stern'}), A('priest', [-1.6, 0, -0.9], {rot: 0.5, emo: 'neutral'}), A('potter', [0.4, 0, -0.2], {rot: -0.5, emo: 'joy', arms: 'open'})], focus: null, bloom: 0.1},
  // 28 "You see, Judas can hand back the coins, but not the sale." a receipt flutters down onto the coins on the temple floor
  {id: 's28_receipt', frames: 87, light: 'RCIN', set: 'temple', spray: {o: [0.3, 1.3, 1.0], at: -400, dir: Math.PI}, desc: 'A cartoon receipt "1 FRIEND / 30 SILVER / FINAL SALE" flutters down and lands on the scattered coins',
    cam: {pos: [[0, [1.05, 2.05, 0.1]], [87, [0.65, 0.75, -0.75]]], look: [[0, [0.3, 1.85, -2.0]], [70, [0.3, 0.2, -2.0]], [87, [0.3, 0.06, -2.0]]], fov: 50},
    signs: [{p: [[0, [0.3, 2.2, -2.0]], [25, [0.45, 1.5, -2.0]], [50, [0.15, 0.8, -2.0]], [75, [0.32, 0.12, -2.0]], [87, [0.3, 0.03, -2.0]]], w: 0.42, h: 0.6, text: '1 FRIEND\n30 SILVER\nFINAL SALE', kind: 'paper',
      tilt: [[0, 0.2], [25, -0.3], [50, 0.35], [75, -1.2], [87, -1.55]], spin: [[0, -0.4], [25, 0.4], [50, -0.35], [75, 0.1], [87, 0]]}],
    cast: [], focus: null, bloom: 0.12},
  // 29 "And the silver that bought a friend buys dirt for strangers." the bag goes into the potter's hand as FIELD OF BLOOD is hammered in; fast pull back
  {id: 's29_end', frames: 102, light: 'RCDAY', set: 'field', desc: 'A priest drops the money bag into the potter\'s hand while a FIELD OF BLOOD sign is hammered in behind them; fast pull back to a wide of the field and the city',
    cam: {pos: [[0, [0.35, 1.4, 2.0]], [40, [0.45, 1.6, 2.9]], [102, [1.6, 4.8, 10.5]]], look: [[0, [0, 1.15, -0.4]], [102, [0, 0.6, -2.0]]], fov: 46},
    signs: [{p: [[0, [0, 2.0, -1.8]], [18, [0, 2.0, -1.8]], [22, [0, 1.9, -1.8]], [40, [0, 1.9, -1.8]], [44, [0, 1.82, -1.8]]], w: 1.3, h: 0.42, text: 'FIELD OF BLOOD', kind: 'wood', r: 0}],
    cast: [A('caiaphas', [-0.6, 0, 0], {rot: 0.5, emo: 'stern', arms: 'offer', armTo: 'down', armT: [[20, 0], [36, 1]], holds: 'pouch'}), A('potter', [0.6, 0, 0.1], {rot: -0.5, emo: 'joy', arms: 'reach'})], focus: null, bloom: 0.1},
];
const shots: Shot[] = raw.map((s) => ({...s, rig: 'card' as const}));

export const JUDAS4: Episode = {id: 'judas4', shots, mouth: mouth as any, shapes: shapes as any};

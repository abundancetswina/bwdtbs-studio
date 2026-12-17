import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q67_mouth.json';

// Genesis: Cain and Abel (Genesis 4:1-10; Hebrews 12:24). Timings fit q67_segs.json (30 fps).
// The killing is never shown (only before, and Abel's staff lying in the field after). God the Father is only soft light (`beam`).
const PI = Math.PI;
const PAST = {k: 'pasture' as const, p: [20, 0, 0] as V3};
const GRAIN = {k: 'grain' as const, p: [20, 0, -2.2] as V3};
const CROOK = {k: 'crook' as const, p: [20.1, 0.02, 0.3] as V3, r: 0.35};
const sheep = (x: number, z: number, r: number, s = 1.45) => ({k: 'lamb' as const, p: [x, 0, z] as V3, r, s});
const beam = (x: number, z: number) => ({k: 'beam' as const, p: [x, 0, z] as V3});
const CA: V3 = [19.15, 0, -0.6], AA: V3 = [21.05, 0, -0.6]; // the two altars: Cain's, Abel's
const ALT = [PAST, {k: 'altar' as const, p: CA}, {k: 'sheaf' as const, p: [18.95, 0.64, -0.6] as V3, r: 0.4}, {k: 'altar' as const, p: AA}, {k: 'lamb' as const, p: [21.25, 0.65, -0.55] as V3, r: -0.4, s: 0.75}];
const cain = (o: Partial<Act> = {}): Act => ({who: 'cain', p: [20, 0, 0.4], rot: 0, emo: 'stern', ...o});
const abel = (o: Partial<Act> = {}): Act => ({who: 'abel', p: [20, 0, 0.4], rot: 0, emo: 'joy', ...o});

const shots: Shot[] = [
  {id: 's01_firstborn', frames: 56, light: 'GOLD', set: 'wild', props: [PAST, {k: 'bundle', p: [20.02, 0.55, 0.72], s: 1.15}], desc: 'Hook "The first child born in the Bible": Eve kneels with her newborn son, Adam beside her',
    cam: {pos: [[0, [20.4, 1.5, 6.0]], [56, [20.35, 1.4, 5.3]]], look: [[0, [20.2, 1.35, 0.3]], [56, [20.2, 1.3, 0.3]]], fov: 38},
    cast: [{who: 'eve', p: [19.75, 0, 0.3], rot: 0.35, pose: 'kneel', emo: 'love', headPitch: 0.25, arms: 'offer'}, {who: 'adam', p: [20.75, 0, 0.1], rot: -0.6, pose: 'kneel', emo: 'joy', headPitch: 0.15}], focus: null},
  {id: 's02_brother', frames: 55, light: 'SUNSET', set: 'wild', props: [PAST, sheep(21.6, -2.4, -0.6)], desc: '"killed his own brother": grown Cain, close and dark-eyed, his brother Abel with a sheep behind him',
    cam: {pos: [[0, [20.0, 1.6, 4.3]], [55, [19.98, 1.6, 3.8]]], look: [[0, [20.15, 1.5, 0]], [55, [20.15, 1.52, 0]]], fov: 38},
    cast: [cain({p: [19.85, 0, 0.5], rot: 0.15, gaze: [0.7, 0]}), abel({p: [20.95, 0, -2.5], rot: 0.5, holds: 'staff'})], focus: null},
  {id: 's03_farmer', frames: 41, light: 'DAY', set: 'wild', props: [GRAIN, {k: 'sheaf', p: [20.55, 0, 0.75], s: 1.1}], desc: '"Cain is a farmer": Cain at the edge of his ripe grain field',
    cam: {pos: [[0, [20.4, 1.45, 4.6]], [41, [20.3, 1.45, 4.2]]], look: [20.05, 1.1, 0.2], fov: 38}, cast: [cain({emo: 'confident', p: [19.9, 0, 0.5], rot: 0.15, arms: 'gesture'})], focus: null},
  {id: 's04_shepherd', frames: 43, light: 'DAY', set: 'wild', props: [PAST, sheep(20.85, -0.7, -2.6, 1.25), sheep(19.35, -0.5, -0.4, 1.25), sheep(21.7, -1.2, 3.5)], desc: '"Abel is a shepherd": Abel among his sheep, staff in hand',
    cam: {pos: [[0, [19.8, 1.4, 5.7]], [43, [19.85, 1.4, 5.2]]], look: [[0, [20.05, 1.0, 0.2]], [43, [20.05, 1.0, 0.2]]], fov: 38}, cast: [abel({p: [20.05, 0, 0.2], holds: 'staff', headPitch: 0.1})], focus: null},
  {id: 's05_sons', frames: 55, light: 'GOLD', set: 'wild', props: [PAST], desc: '"They\'re Adam and Eve\'s sons": the family together',
    cam: {pos: [[0, [20, 1.6, 7.9]], [55, [20, 1.55, 7.3]]], look: [[0, [20, 1.25, 0]], [55, [20, 1.25, 0]]], fov: 38},
    cast: [{who: 'adam', p: [19.65, 0, -0.35], rot: 0.15, emo: 'joy'}, {who: 'eve', p: [20.35, 0, -0.35], rot: -0.15, emo: 'joy'}, cain({p: [19.0, 0, 0.3], rot: 0.35, emo: 'neutral'}), abel({p: [21.0, 0, 0.3], rot: -0.35})], focus: null},
  {id: 's06_offering', frames: 51, light: 'GOLD', set: 'wild', props: ALT, desc: '"Both bring God an offering": two stone altars, grain on one, a firstborn lamb at the other; the brothers stand behind',
    cam: {pos: [[0, [20.1, 2.0, 8.0]], [51, [20.1, 1.8, 7.3]]], look: [[0, [20.1, 1.1, -0.7]], [51, [20.1, 1.1, -0.7]]], fov: 40},
    cast: [cain({p: [19.25, 0, -1.5], rot: 0.1, emo: 'neutral', arms: 'pray'}), abel({p: [20.95, 0, -1.5], rot: -0.1, emo: 'compassion', arms: 'pray'})], focus: null},
  {id: 's07_accepts', frames: 58, light: 'GOLD', set: 'wild', props: [...ALT, beam(21.0, -1.6)], desc: '"God accepts only Abel\'s": soft light falls on Abel and his altar',
    cam: {pos: [[0, [20.5, 1.5, 4.6]], [58, [20.6, 1.6, 4.0]]], look: [[0, [20.98, 1.25, -1.2]], [58, [20.98, 1.35, -1.2]]], fov: 38},
    cast: [abel({p: [20.9, 0, -1.5], rot: -0.15, emo: 'surprised', emo2: 'joy', mix: [[10, 0], [35, 1]], headPitch: [[0, 0], [30, -0.25]], arms: 'pray'})], focus: null, bloom: 0.25},
  {id: 's08_furious', frames: 55, light: 'SUNSET', set: 'wild', props: ALT, desc: '"and Cain is furious": Cain, close, brows down, beside his own altar',
    cam: {pos: [[0, [19.6, 1.55, 2.6]], [55, [19.55, 1.55, 1.8]]], look: [[0, [19.25, 1.5, -1.5]], [55, [19.25, 1.55, -1.5]]], fov: 34},
    cast: [cain({p: [19.25, 0, -1.5], rot: 0.15, emo: 'neutral', emo2: 'stern', mix: [[0, 0], [14, 1]], headPitch: 0.1, arms: 'clutch', gaze: [0.5, 0]})], focus: null},
  {id: 's09_warns', frames: 97, light: 'SUNSET', set: 'wild', props: [PAST, beam(21.0, -0.9)], desc: '"So God warns him. Genesis 4, verse 7": light falls beside Cain; he turns toward it (no figure)',
    cam: {pos: [[0, [20.2, 1.5, 6.6]], [97, [20.3, 1.55, 5.6]]], look: [20.3, 1.45, -0.2], fov: 40},
    cast: [cain({p: [19.55, 0, 0.1], rot: [[0, -0.5], [40, 0.95]], emo: 'stern', emo2: 'anxious', mix: [[20, 0], [60, 1]], headPitch: [[20, 0], [60, -0.15]]})], focus: null, bloom: 0.24},
  {id: 's10_door', frames: 51, light: 'SUNSET', set: 'village', life: false, desc: 'Genesis 4:7 "sin lies at the door": a dark doorway, long shadows, slow push in (a picture of the warning)',
    cam: {pos: [[0, [-14.9, 1.35, 2.2]], [51, [-15.2, 1.2, 0.3]]], look: [[0, [-15.2, 1.15, -2.9]], [51, [-15.3, 1.05, -2.9]]], fov: 38}, cast: [], focus: null},
  {id: 's11_desire', frames: 51, light: 'SUNSET', set: 'wild', props: [PAST], desc: '"And its desire is for you": close on Cain, torn, eyes moving',
    cam: {pos: [[0, [20.35, 1.62, 2.5]], [51, [20.25, 1.62, 2.1]]], look: [20, 1.56, 0.4], fov: 34},
    cast: [cain({rot: 0.1, emo: 'anxious', gaze: [[0, [-0.6, 0]], [25, [0.6, 0.1]], [51, [0, 0]]], arms: 'clutch'})], focus: null},
  {id: 's12_rule', frames: 54, light: 'GOLD', set: 'wild', props: [PAST, beam(20.0, 0.1)], desc: '"but you should rule over it": Cain stands in the light; he still has a choice',
    cam: {pos: [[0, [19.4, 1.1, 5.6]], [54, [19.5, 1.2, 5.0]]], look: [20, 1.3, 0.2], fov: 38},
    cast: [cain({p: [20, 0, 0.1], rot: -0.1, emo: 'anxious', headPitch: [[0, 0.1], [40, -0.2]], arms: 'down'})], focus: null, bloom: 0.24},
  {id: 's13_listen', frames: 47, light: 'SUNSET', set: 'wild', props: [PAST, beam(21.6, -2.2)], desc: '"Cain doesn\'t listen": he walks away from the light, toward us, face hard',
    cam: {pos: [[0, [19.8, 1.5, 5.2]], [47, [19.75, 1.5, 4.9]]], look: [[0, [20.35, 1.35, -0.4]], [47, [20.0, 1.4, 0.6]]], fov: 38},
    cast: [cain({p: [[0, [20.6, 0, -1.0]], [47, [20.0, 0, 0.9]]], rot: -0.3, pose: 'walk', emo: 'stern'})], focus: null},
  {id: 's14_field', frames: 34, light: 'SUNSET', set: 'wild', props: [GRAIN, PAST], desc: '"In the field": from behind, the two brothers walk out along the grain',
    cam: {pos: [[0, [19.8, 1.9, 7.2]], [34, [19.8, 1.9, 6.9]]], look: [20.1, 1.1, 0.3], fov: 38},
    cast: [abel({p: [[0, [19.7, 0, 2.4]], [34, [19.75, 0, 1.6]]], rot: PI - 0.05, pose: 'walk', holds: 'staff'}), cain({p: [[0, [20.6, 0, 2.8]], [34, [20.55, 0, 2.0]]], rot: PI + 0.1, pose: 'walk', fo: 8})], focus: null},
  {id: 's15_staff', frames: 44, light: 'GOLD', set: 'wild', props: [PAST, CROOK, sheep(20.75, -1.5, -2.7, 1.3)], desc: '"he kills Abel" (not shown): only Abel\'s staff, dropped in the grass, and one sheep waiting',
    cam: {pos: [[0, [20.0, 2.2, 5.0]], [44, [20.05, 1.9, 4.4]]], look: [[0, [20.15, 0.45, -0.2]], [44, [20.15, 0.4, -0.1]]], fov: 38}, cast: [], focus: null},
  {id: 's16_asks', frames: 62, light: 'SUNSET', set: 'wild', props: [PAST, beam(20.6, -2.0)], desc: '"Then God asks, in verse 9": light falls behind Cain as he hurries away; he stops',
    cam: {pos: [[0, [19.9, 1.4, 5.4]], [62, [19.95, 1.45, 4.6]]], look: [20.05, 1.35, 0], fov: 38},
    cast: [cain({p: [[0, [20.15, 0, -0.1]], [30, [20.0, 0, 0.7]]], rot: -0.1, pose: 'walk', pose2: 'stand', poseT: [[22, 0], [32, 1]], emo: 'stern', emo2: 'anxious', mix: [[26, 0], [40, 1]]})], focus: null, bloom: 0.24},
  {id: 's17_where', frames: 48, light: 'SUNSET', set: 'wild', props: [PAST, beam(20.9, -1.9)], desc: '"Where is Abel your brother?": over Cain\'s shoulder, the light',
    cam: {pos: [[0, [19.5, 1.75, 4.9]], [48, [19.55, 1.75, 4.4]]], look: [[0, [20.3, 1.5, -1.6]], [48, [20.3, 1.5, -1.6]]], fov: 40},
    cast: [cain({p: [19.85, 0, 0.9], rot: 2.2, emo: 'anxious'})], focus: null, bloom: 0.24},
  {id: 's18_keeper', frames: 91, light: 'SUNSET', set: 'wild', props: [PAST], desc: 'Genesis 4:9 "I do not know. Am I my brother\'s keeper?": Cain answers, arms wide, defiant',
    cam: {pos: [[0, [20.5, 1.6, 3.3]], [91, [20.35, 1.6, 2.55]]], look: [[0, [20, 1.42, 0.3]], [91, [20, 1.5, 0.3]]], fov: 36},
    cast: [cain({p: [20, 0, 0.3], rot: 0.25, talk: true, emo: 'anxious', emo2: 'stern', mix: [[30, 0], [48, 1]], gaze: [[0, [-0.6, 0.2]], [36, [-0.5, 0]], [48, [0.1, 0]]], arms: 'down', armTo: 'open', armT: [[36, 0], [54, 0.75]]})], focus: null},
  {id: 's19_knows', frames: 83, light: 'SUNSET', set: 'wild', props: [PAST, beam(20.0, 0)], desc: '"But God already knows. Verse 10": from high above, Cain stands small in the light',
    cam: {pos: [[0, [20.6, 4.6, 6.6]], [83, [20.4, 5.2, 6.2]]], look: [20, 0.8, 0], fov: 38},
    cast: [cain({p: [20, 0, 0], rot: 0.2, emo: 'anxious', headPitch: [[0, 0], [40, 0.25]], arms: 'clutch'})], focus: null, bloom: 0.24},
  {id: 's20_voice', frames: 58, light: 'GOLD', set: 'wild', props: [PAST, CROOK], desc: 'Genesis 4:10 "The voice of your brother\'s blood": low over the field to the fallen staff (no blood shown)',
    cam: {pos: [[0, [19.2, 1.6, 5.2]], [58, [19.5, 1.2, 4.5]]], look: [[0, [20.15, 0.4, 0]], [58, [20.15, 0.3, 0.1]]], fov: 38}, cast: [], focus: null},
  {id: 's21_ground', frames: 59, light: 'GOLD', set: 'wild', props: [PAST, CROOK, beam(20.1, 0.2)], desc: '"cries out to Me from the ground": light rests on the staff and the camera rises',
    cam: {pos: [[0, [20.6, 1.5, 4.4]], [59, [20.4, 2.6, 5.6]]], look: [[0, [20.1, 0.4, 0]], [59, [20.1, 1.3, -0.4]]], fov: 40}, cast: [], focus: null, bloom: 0.26},
  {id: 's22_jesus', frames: 74, light: 'GOLD', set: 'wild', props: [PAST], desc: '"Centuries later, Jesus, God the Son": Jesus walks toward us in warm light',
    cam: {pos: [[0, [20.5, 1.5, 4.9]], [74, [20.4, 1.55, 3.7]]], look: [[0, [20.0, 1.35, -0.6]], [74, [20.0, 1.5, 0.5]]], fov: 38},
    cast: [{who: 'jesus', p: [[0, [19.8, 0, -1.3]], [74, [20.0, 0, 0.5]]], rot: 0.15, pose: 'walk', emo: 'compassion'}], focus: null, bloom: 0.22},
  {id: 's23_cross', frames: 66, light: 'SUNSET', set: 'wild', props: [{k: 'cross', p: [20, 0, -8], s: 1.15, r: 0.15}], desc: '"gave His blood for us": an empty cross against the evening sky, far off',
    cam: {pos: [[0, [20.7, 0.8, 4.4]], [66, [20.55, 0.85, 3.4]]], look: [20, 2.5, -8], fov: 34}, cast: [], focus: null, bloom: 0.24},
  {id: 's24_hebrews', frames: 86, light: 'NIGHT', set: 'room', lamp: 1.6, props: [{k: 'note', p: [1.36, 0.37, -1.55], s: 1.7, r: 0.1}], desc: '"Hebrews 12, verse 24 says": a believer reads the letter by lamplight',
    cam: {pos: [[0, [2.0, 1.4, 3.2]], [86, [1.8, 1.3, 2.5]]], look: [[0, [0.9, 0.95, -1.4]], [86, [0.86, 0.95, -1.4]]], fov: 38},
    cast: [{who: 'elder', p: [0.5, 0, -1.3], rot: 0.9, pose: 'kneel', emo: 'compassion', headPitch: 0.25, arms: 'gesture'}], focus: null},
  {id: 's25_better', frames: 66, light: 'GOLD', set: 'wild', props: [PAST], desc: 'Hebrews 12:24 "speaks better things than that of Abel": close on Jesus, hand to His heart',
    cam: {pos: [[0, [19.6, 1.6, 2.9]], [66, [19.65, 1.6, 2.4]]], look: [20, 1.56, 0.4], fov: 34},
    cast: [{who: 'jesus', p: [20, 0, 0.4], rot: -0.15, emo: 'compassion', emo2: 'love', mix: [[5, 0], [45, 1]], arms: 'down', armTo: 'heart', armT: [[4, 0], [32, 1]]}], focus: [20, 1.6, 0.4], ap: 0.007, blur: 0.014, bloom: 0.2},
  {id: 's26_justice', frames: 70, light: 'GOLD', set: 'wild', props: [PAST, CROOK, sheep(19.85, -0.8, -0.4, 1.3)], desc: '"Abel\'s blood cried out for justice": Abel\'s sheep stands by the staff in the last light',
    cam: {pos: [[0, [20.8, 1.7, 5.4]], [70, [20.6, 1.5, 4.8]]], look: [[0, [20.15, 0.5, -0.2]], [70, [20.15, 0.5, -0.2]]], fov: 38}, cast: [], focus: null},
  {id: 's27_forgive', frames: 75, light: 'GOLD', set: 'wild', props: [PAST], desc: '"Jesus\' blood offers forgiveness": Jesus bends to a man on his knees and reaches out to him',
    cam: {pos: [[0, [20.1, 1.5, 5.4]], [75, [20.1, 1.35, 4.7]]], look: [20.1, 1.05, 0.2], fov: 38},
    cast: [{who: 'jesus', p: [19.6, 0, 0.1], rot: 0.85, emo: 'love', lean: 0.12, headPitch: 0.2, arms: 'down', armTo: 'offer', armT: [[5, 0], [35, 1]]}, {who: 'villager', p: [20.75, 0, 0.35], rot: -0.95, pose: 'kneel', emo: 'sad', emo2: 'joy', mix: [[30, 0], [60, 1]], headPitch: [[20, 0.2], [55, -0.2]], arms: 'pray'}], focus: null, bloom: 0.22},
  {id: 's28_yourdoor', frames: 61, light: 'GOLD', set: 'village', life: false, desc: '"What\'s waiting at your door today?": the same door in warm light, Jesus standing beside it',
    cam: {pos: [[0, [-13.9, 1.45, 3.2]], [61, [-14.1, 1.45, 2.5]]], look: [[0, [-14.6, 1.3, -2.4]], [61, [-14.6, 1.35, -2.4]]], fov: 38},
    cast: [{who: 'jesus', p: [-14.35, 0, -1.9], rot: 0.15, emo: 'love', arms: 'down', armTo: 'offer', armT: [[8, 0], [36, 1]]}], focus: null, bloom: 0.22},
  {id: 's29_end', frames: 95, light: 'SUNSET', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [95, [0.0, 1.61, 1.7]]], look: [[0, [1.3, 1.5, 0.1]], [95, [1.3, 1.62, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [60, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];

export const Q67: Episode = {id: 'q67', shots, mouth: mouth as any};

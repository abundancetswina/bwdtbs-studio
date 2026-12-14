import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q55_mouth.json';

// The Bible never says "love the sinner, hate the sin" (Mark 2:15-17; Romans 12:9; Romans 5:8), 60.0 s. Timings fit q55_segs.json (30 fps).
// Levi's dinner in the room set (a floor meal with bread, jar and cup); the complaint outside in the village; Augustine (elder) writing by lamplight.
// No cross is shown (no graphic violence): the cross line is told over Jesus at sunset.
const PI = Math.PI;
const MEAL = [{k: 'bread' as const, p: [-0.55, 0, 0.2] as V3}, {k: 'jar' as const, p: [-0.05, 0, 0.35] as V3}, {k: 'cup' as const, p: [-0.3, 0, 0.0] as V3}, {k: 'bread' as const, p: [0.0, 0, 0.05] as V3, s: 0.8}];
const LETTER = [{k: 'note' as const, p: [1.1, 0.365, -1.55] as V3}, {k: 'book' as const, p: [1.45, 0.36, -1.85] as V3, s: 0.8}];
const JS: V3 = [-0.3, 0, -0.6];
const diners: Act[] = [
  {who: 'villager', p: [-1.3, 0, 0.1], rot: PI / 2, pose: 'kneel', emo: 'joy'},
  {who: 'beggar', p: [0.7, 0, 0.1], rot: -PI / 2, pose: 'kneel', emo: 'joy'},
  {who: 'andrew', p: [-0.9, 0, 0.9], rot: 2.43, pose: 'kneel', emo: 'neutral'},
  {who: 'servant', p: [0.3, 0, 0.9], rot: -2.43, pose: 'kneel', emo: 'joy'},
];
const jesus = (o: Partial<Act> = {}): Act => ({who: 'jesus', p: JS, rot: 0, pose: 'kneel', emo: 'joy', ...o});
const JW: V3 = [1.5, 0, 1.2];
const AUG: V3 = [-1.7, 0, -1.5];

const shots: Shot[] = [
  {id: 's01_village', frames: 120, light: 'GOLD', set: 'village', desc: 'Hook (myth card) "Love the sinner, hate the sin. It\'s not in the Bible.": slow push down the village street toward the houses',
    cam: {pos: [[0, [-3.2, 1.8, 4.6]], [120, [-1.6, 1.6, 3.6]]], look: [[0, [-1.0, 1.5, -3.0]], [120, [0.2, 1.4, -3.0]]], fov: 42}, cast: [], focus: null},
  {id: 's02_who', frames: 52, light: 'NIGHT', set: 'room', lamp: 1, props: [{k: 'book', p: [-1.7, 0.18, -1.0]}], desc: '"So who said it?": an old man writing alone by lamplight at night (a teaser for Augustine)',
    cam: {pos: [[0, [0.0, 1.6, 4.0]], [52, [-0.3, 1.55, 3.6]]], look: [-1.7, 0.9, -1.5], fov: 38},
    cast: [{who: 'elder', p: AUG, rot: 0.2, pose: 'sit', emo: 'neutral', headPitch: 0.2}], focus: null},
  {id: 's03_dinner', frames: 156, light: 'GOLD', set: 'room', lamp: 1, props: MEAL, desc: 'Mark 2:15 "dining in Levi\'s house" with "tax collectors and sinners": wide on Jesus sharing a floor meal with a crowd of guests',
    cam: {pos: [[0, [0.2, 1.75, 4.6]], [156, [0.0, 1.55, 3.7]]], look: [[0, [-0.3, 0.8, -0.2]], [156, [-0.3, 0.75, -0.3]]], fov: 40},
    cast: [jesus({arms: [[0, 'down'], [60, 'offer'], [120, 'down']]}), ...diners], focus: null},
  {id: 's04_complain', frames: 125, light: 'GOLD', set: 'village', desc: 'Mark 2:16 religious leaders complain to His disciples: an elder points and frowns at Peter outside',
    cam: {pos: [[0, [1.0, 1.55, 4.6]], [125, [0.9, 1.55, 4.1]]], look: [0.75, 1.45, 0.55], fov: 40},
    cast: [{who: 'elder', p: [0.2, 0, 0.6], rot: 0.9, emo: 'stern', arms: [[0, 'down'], [25, 'point']]},
      {who: 'peter', p: [1.3, 0, 0.5], rot: -1.3, emo: 'surprised', emo2: 'anxious', mix: [[30, 0], [90, 1]]}],
    focus: [0.7, 1.55, 0.6], ap: 0.004},
  {id: 's05_repent', frames: 137, light: 'GOLD', set: 'room', lamp: 1, props: MEAL, desc: 'Mark 2:17 "I did not come to call the righteous, but sinners, to repentance": close on Jesus at the meal, speaking',
    cam: {pos: [[0, [-0.3, 1.5, 1.8]], [137, [-0.3, 1.45, 1.45]]], look: [-0.3, 1.15, -0.6], fov: 36},
    cast: [jesus({talk: true, emo: 'compassion', arms: [[0, 'down'], [50, 'gesture']]}), ...diners], focus: [-0.3, 1.15, -0.6], ap: 0.006, blur: 0.012},
  {id: 's06_welcome', frames: 100, light: 'GOLD', set: 'room', lamp: 1, props: MEAL, desc: '"He welcomes sinners, and calls them out of sin.": side view, Jesus offers bread to the beggar, who smiles',
    cam: {pos: [[0, [2.2, 1.6, 2.8]], [100, [2.0, 1.55, 2.5]]], look: [0.1, 0.95, -0.3], fov: 40},
    cast: [jesus({rot: 0.7, emo: 'love', arms: 'offer'}), ...diners], focus: [0.2, 1.0, -0.2], ap: 0.004},
  {id: 's07_paul', frames: 102, light: 'NIGHT', set: 'room', lamp: 1, props: LETTER, desc: '"The apostle Paul writes in Romans 12, verse 9": a letter and a book by lamplight, slow push',
    cam: {pos: [[0, [-0.2, 1.3, 0.8]], [102, [0.2, 1.2, 0.4]]], look: [1.25, 0.5, -1.8], fov: 40}, cast: [], focus: null},
  {id: 's08_abhor', frames: 94, light: 'NIGHT', set: 'room', lamp: [[0, 1], [94, 1.2]], props: LETTER, desc: 'Romans 12:9 "Abhor what is evil. Cling to what is good.": the quiet lamp-lit room at night, the letter on the table',
    cam: {pos: [[0, [0.0, 1.6, 4.2]], [94, [0.3, 1.5, 3.4]]], look: [1.0, 0.9, -1.8], fov: 38}, cast: [], focus: null},
  {id: 's09_rom5', frames: 65, light: 'SUNSET', set: 'wild', desc: '"And Romans 5, verse 8": Jesus walks alone through the wilderness at sunset',
    cam: {pos: [[0, [1.6, 1.4, 4.6]], [65, [1.8, 1.45, 4.2]]], look: [[0, [-0.6, 1.4, 1.2]], [65, [0.6, 1.5, 1.2]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [-0.8, 0, 1.2]], [65, [0.6, 0, 1.2]]], rot: PI / 2, pose: 'walk', emo: 'confident'}],
    focus: [[0, [-0.8, 1.5, 1.2]], [65, [0.6, 1.5, 1.2]]], ap: 0.003},
  {id: 's10_love', frames: 197, light: 'SUNSET', set: 'wild', desc: 'Romans 5:8 "while we were still sinners, Christ died for us": low angle, Jesus stands still and looks toward us, love in His face',
    cam: {pos: [[0, [2.6, 0.75, 4.6]], [197, [2.1, 0.95, 3.5]]], look: [[0, [1.5, 1.5, 1.2]], [197, [1.5, 1.7, 1.2]]], fov: 38},
    cast: [{who: 'jesus', p: JW, rot: 0.4, emo: 'compassion', emo2: 'love', mix: [[30, 0], [150, 1]], arms: [[0, 'down'], [120, 'heart']]}],
    focus: [1.5, 1.6, 1.2], ap: 0.004, bloom: 0.26},
  {id: 's11_augustine', frames: 238, light: 'NIGHT', set: 'room', lamp: 1, props: [{k: 'book', p: [-1.7, 0.18, -1.0]}], desc: '"Augustine, a church leader about 1,600 years ago, wrote of loving people while hating their sins": an old church leader sits writing by lamplight',
    cam: {pos: [[0, [0.6, 1.5, 2.4]], [238, [-0.2, 1.35, 1.2]]], look: [[0, [-1.5, 0.9, -1.4]], [238, [-1.65, 0.95, -1.4]]], fov: 36},
    cast: [{who: 'elder', p: AUG, rot: 0.2, pose: 'sit', emo: 'neutral', emo2: 'compassion', mix: [[60, 0], [200, 1]], headPitch: 0.2, arms: [[0, 'down'], [40, 'gesture']]}],
    focus: [-1.7, 0.95, -1.5], ap: 0.004},
  {id: 's12_verse', frames: 120, light: 'GOLD', set: 'room', lamp: 1, props: MEAL, desc: '"The idea fits the Bible. The slogan just isn\'t a verse.": back at Levi\'s table, high angle over Jesus and the guests',
    cam: {pos: [[0, [2.4, 3.3, 1.8]], [120, [2.1, 3.0, 1.5]]], look: [-0.3, 0.6, -0.3], fov: 40}, cast: [jesus({emo: 'joy', arms: 'offer'}), ...diners], focus: null},
  {id: 's13_cross', frames: 187, light: 'SUNSET', set: 'wild', desc: '"At the cross, Jesus, God the Son... He died for them.": Jesus against the sunset sky, arms opening wide (no cross shown)',
    cam: {pos: [[0, [1.7, 1.2, 4.8]], [187, [1.6, 1.0, 3.4]]], look: [[0, [1.5, 1.5, 1.2]], [187, [1.5, 1.7, 1.2]]], fov: 38},
    cast: [{who: 'jesus', p: JW, rot: 0.05, emo: 'love', arms: [[0, 'down'], [90, 'open']]}], focus: [1.5, 1.6, 1.2], ap: 0.004, bloom: 0.3},
  {id: 's14_end', frames: 107, light: 'SUNSET', dusk: true, life: false, desc: 'Closing image: Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [107, [0.05, 1.62, 1.55]]], look: [[0, [1.3, 1.5, 0.1]], [107, [1.3, 1.64, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [70, 'offer']]}],
    focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];

export const Q55: Episode = {id: 'q55', shots, mouth: mouth as any};

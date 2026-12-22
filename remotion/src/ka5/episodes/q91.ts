import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q91_mouth.json';
import shapes from './q91_shapes.json';

// A family leaves in the night (Matthew 2:13-23; Matthew 25:35). Timings fit q91_segs.json (30 fps). Rig v7 on every shot with people.
// Opening and present-day part (classroom) are modern and introduced by the narrator ("Today, in a classroom" / "Back in the classroom").
// Kagiso (newlearner, new 22 Dec 2026), Sipho (learner) and Thandi (learnergirl) are fictional; Jesus has no modern lines.
// Herod's violence (2:16-18) is not shown. The angel is a messenger (white robe, soft light), never God the Father.
const BOOK = (x: number, z = -0.72) => ({k: 'book' as const, p: [x, 0.665, z] as V3, s: 0.7});
const kagiso = (o: Partial<Act> = {}): Act => ({who: 'newlearner', p: [0, 0, -1.3], rot: 0, pose: 'sit', emo: 'neutral', headPitch: 0.35, ...o});
const sipho = (o: Partial<Act> = {}): Act => ({who: 'learner', p: [2.1, 0, -1.3], rot: 0, pose: 'sit', emo: 'neutral', headPitch: 0.2, ...o});
const thandi = (o: Partial<Act> = {}): Act => ({who: 'learnergirl', p: [-2.1, 0, -1.3], rot: 0.2, pose: 'sit', emo: 'neutral', headPitch: 0.15, ...o});
// the house (room set) at night: Joseph asleep, resting on his knees on the sleeping mat (x -1.7), head bowed; Mary resting on her knees with the young Child beside her
const joseph = (o: Partial<Act> = {}): Act => ({who: 'joseph', p: [-1.6, 0.18, -1.45], rot: 0.5, pose: 'kneel', emo: 'reverent' as any, headPitch: 0.6, ...o});
const mary = (o: Partial<Act> = {}): Act => ({who: 'mary', p: [0.2, 0, -1.3], rot: 0.1, pose: 'kneel', emo: 'reverent' as any, headPitch: 0.4, ...o});
const child = (o: Partial<Act> = {}): Act => ({who: 'childjesus', p: [0.75, 0, -1.0], rot: -0.2, emo: 'neutral', headPitch: 0.3, ...o});
const angel = (o: Partial<Act> = {}): Act => ({who: 'angel', p: [0.0, 0, 0.2], rot: -2.39, emo: 'compassion', ...o});
const walkX = (who: string, x0: number, x1: number, z: number, n: number, o: Partial<Act> = {}): Act => ({who, p: [[0, [x0, 0, z]], [n, [x1, 0, z]]], rot: x1 > x0 ? Math.PI / 2 : -Math.PI / 2, pose: 'walk', emo: 'neutral', lin: true, ...o} as any);

const raw: Shot[] = [
  {id: 's01_new', frames: 120, light: 'DAY', set: 'classroom', props: [BOOK(2.1), BOOK(-2.1)], desc: 'Hook "Today, in a classroom, a new boy sits down.": close on Kagiso at a bare desk, eyes down',
    cam: {pos: [[0, [0.35, 1.28, 0.95]], [120, [0.33, 1.28, 0.8]]], look: [0, 1.3, -1.3], fov: 38},
    cast: [kagiso({emo: 'neutral', emo2: 'anxious', mix: [[20, 0], [90, 0.6]], headPitch: [[0, 0.1], [60, 0.45]]})], focus: [0, 1.1, -1.3], ap: 0.006, blur: 0.012},
  {id: 's02_notice', frames: 119, light: 'DAY', set: 'classroom', props: [BOOK(2.1), BOOK(-2.1)], desc: '"No bag, no pen, no books. Everyone notices.": wide, the two classmates have books on their desks; they glance at the empty desk between them',
    cam: {pos: [[0, [3.9, 1.45, 1.5]], [119, [3.7, 1.45, 1.3]]], look: [[0, [-0.5, 0.95, -1.3]], [119, [-0.5, 0.95, -1.3]]], fov: 48},
    cast: [kagiso(), sipho({rot: [[0, 0], [40, -0.6]], gaze: [-0.3, 0]} as any), thandi({rot: [[0, 0.2], [50, 0.7]]} as any)], focus: null},
  {id: 's03_sleep', frames: 111, light: 'NIGHT', set: 'room', lamp: 0.9, desc: '"Matthew 2. The wise men have gone.": a house at night by a low lamp; Joseph asleep sitting by the wall; Mary and the young Child rest nearby',
    cam: {pos: [[0, [-0.7, 1.35, 3.3]], [111, [-0.7, 1.3, 3.0]]], look: [[0, [-0.7, 0.75, -1.4]], [111, [-0.7, 0.75, -1.4]]], fov: 54},
    cast: [joseph(), mary(), child()], focus: null},
  {id: 's04_angel', frames: 129, light: 'NIGHT', set: 'room', lamp: 1.1, desc: '"An angel speaks to Joseph, Mary\'s husband, in a dream. Verse 13:": an angel in white stands over the sleeping Joseph, soft light around him',
    cam: {pos: [[0, [-2.7, 1.45, -0.1]], [129, [-2.5, 1.45, -0.05]]], look: [[0, [-0.3, 1.25, 0.0]], [129, [-0.3, 1.3, 0.0]]], fov: 46},
    cast: [joseph(), angel({emo: 'compassion', arms: 'down', armTo: 'bless', armT: [[30, 0], [80, 0.7]]})], focus: null, bloom: 0.28},
  {id: 's05_arise', frames: 121, light: 'NIGHT', set: 'room', lamp: 1.1, desc: 'Matthew 2:13 "...Arise, take the young Child and His mother, flee to Egypt,": close on the angel, urgent and kind',
    cam: {pos: [[0, [-1.35, 1.6, -1.05]], [121, [-1.25, 1.6, -0.95]]], look: [0.0, 1.72, 0.2], fov: 40},
    cast: [angel({emo: 'compassion', emo2: 'stern', mix: [[40, 0], [100, 0.4]]}), joseph()], focus: [-0.2, 1.75, 0.5], ap: 0.006, blur: 0.012, bloom: 0.26},
  {id: 's06_wake', frames: 150, light: 'NIGHT', set: 'room', lamp: 1.0, desc: '"...for Herod will seek the young Child to destroy Him.": Joseph wakes and looks across at the sleeping Child and Mary',
    cam: {pos: [[0, [0.0, 1.05, 0.7]], [150, [-0.1, 1.05, 0.55]]], look: [-1.6, 0.95, -1.45], fov: 40},
    cast: [joseph({emo: 'surprised', emo2: 'anxious', mix: [[10, 0], [70, 0.7]], headPitch: [[0, 0.6], [30, 0.0]], rot: [[0, 0.5], [70, 1.1]]} as any), child({headPitch: 0.45})], focus: [-1.1, 1.0, -1.2], ap: 0.006, blur: 0.012},
  {id: 's07_go', frames: 105, light: 'NIGHT', set: 'room', lamp: 1.2, props: [{k: 'bundle', p: [-0.4, 0, -0.6]}], desc: '"Joseph doesn\'t wait for morning. Verse 14:": Joseph is up; he gently wakes Mary, a travel bundle ready by the door',
    cam: {pos: [[0, [1.6, 1.45, 2.3]], [105, [1.5, 1.45, 2.0]]], look: [0.0, 1.0, -1.0], fov: 44},
    cast: [{who: 'joseph', p: [-0.5, 0, -0.8], rot: 1.0, emo: 'anxious', arms: 'down', armTo: 'offer', armT: [[20, 0], [60, 0.7]]}, mary({emo: 'surprised', headPitch: [[0, 0.4], [40, -0.1]], rot: -0.6} as any), child()], focus: null},
  {id: 's08_night', frames: 154, light: 'NIGHT', set: 'wild', props: [{k: 'donkey', p: [4.4, 0, 1.2], o: 1}], desc: 'Matthew 2:14 "When he arose, he took the young Child and His mother by night and departed for Egypt...": the family walks through the dark desert, Joseph leading the donkey',
    cam: {pos: [[0, [4.4, 1.5, 12]], [154, [9.0, 1.55, 12]]], look: [[0, [4.4, 1.2, 1.8]], [154, [9.0, 1.2, 1.8]]], fov: 46},
    cast: [walkX('joseph', 5.6, 10.2, 1.6, 154, {emo: 'anxious'}), walkX('mary', 3.3, 7.9, 2.1, 154, {emo: 'neutral'}), walkX('childjesus', 2.6, 7.2, 2.4, 154, {emo: 'neutral'})], focus: null},
  {id: 's09_far', frames: 130, light: 'GOLD', set: 'wild', props: [{k: 'tent', p: [-1.6, 0, -2.4], r: 0.3, s: 1.2}, {k: 'donkey', p: [2.6, 0, -2.0]}], desc: '"Jesus, God the Son, now a child far from home.": a quiet camp in a foreign land; the young Child sits close to Mary, Joseph watches over them',
    cam: {pos: [[0, [0.75, 1.1, 3.4]], [130, [0.7, 1.1, 3.0]]], look: [[0, [0.7, 0.85, -0.7]], [130, [0.7, 0.85, -0.7]]], fov: 44},
    cast: [{who: 'mary', p: [0.0, 0, -0.8], rot: 0.3, pose: 'sit', emo: 'love', headPitch: 0.2}, {who: 'childjesus', p: [0.6, 0, -0.5], rot: 0.0, pose: 'sit', emo: 'neutral', emo2: 'joy', mix: [[30, 0], [100, 0.5]], headPitch: 0.0}, {who: 'joseph', p: [1.5, 0, -1.2], rot: -0.4, emo: 'compassion'}], focus: [0.6, 0.8, -0.5], ap: 0.006, blur: 0.012, bloom: 0.14},
  {id: 's10_nazareth', frames: 151, light: 'GOLD', set: 'village', desc: '"When Herod dies, Joseph settles them in a small town called Nazareth, in Galilee.": the family walks into a small town street in the warm light',
    cam: {pos: [[0, [1.2, 1.5, 4.6]], [151, [1.2, 1.5, 3.8]]], look: [[0, [1.2, 1.2, -0.6]], [151, [1.2, 1.25, 0.3]]], fov: 40},
    cast: [{who: 'joseph', p: [[0, [0.6, 0, -2.2]], [151, [0.6, 0, 0.2]]], rot: 0, pose: 'walk', emo: 'joy', lin: true} as any, {who: 'mary', p: [[0, [1.6, 0, -2.4]], [151, [1.6, 0, 0.0]]], rot: 0, pose: 'walk', emo: 'joy', lin: true} as any, {who: 'childjesus', p: [[0, [2.2, 0, -2.0]], [151, [2.2, 0, 0.4]]], rot: 0, pose: 'walk', emo: 'joy', lin: true} as any, {who: 'villwoman', p: [-0.9, 0, 0.6], rot: 1.4, emo: 'joy'}], focus: null},
  {id: 's11_back', frames: 91, light: 'DAY', set: 'classroom', props: [BOOK(2.1), BOOK(-2.1)], desc: '"Back in the classroom, Kagiso has nothing.": Sipho looks from his own books to Kagiso\'s bare desk',
    cam: {pos: [[0, [2.6, 1.4, 2.2]], [91, [2.55, 1.4, 2.0]]], look: [1.7, 1.0, -1.3], fov: 46},
    cast: [sipho({rot: [[0, 0], [40, -0.8]], emo: 'neutral', emo2: 'compassion', mix: [[30, 0], [80, 0.6]], headPitch: [[0, 0.4], [40, 0.1]]} as any), kagiso()], focus: [2.1, 1.1, -1.3], ap: 0.005, blur: 0.012},
  {id: 's12_here', frames: 48, light: 'DAY', set: 'classroom', props: [BOOK(-2.1), BOOK(1.55)], desc: 'Sipho: "Here. I\'ve got two." He slides a book across to Kagiso',
    cam: {pos: [[0, [1.6, 1.22, 0.45]], [48, [1.62, 1.22, 0.35]]], look: [1.95, 1.12, -1.3], fov: 36},
    cast: [sipho({talk: true, emo: 'compassion', emo2: 'joy', mix: [[10, 0], [40, 0.4]], headPitch: 0.05, rot: -0.5, gaze: [-0.3, 0], arms: 'down', armTo: 'offer', armT: [[0, 0], [20, 0.8]]} as any), kagiso({rot: 0.5})], focus: [2.1, 1.15, -1.3], ap: 0.006, blur: 0.012},
  {id: 's13_jesus', frames: 101, light: 'GOLD', set: 'village', desc: '"Jesus said, in Matthew 25, verse 35:": Jesus, grown, teaching His disciples in the village street, one open-hand gesture',
    cam: {pos: [[0, [-0.2, 1.62, 1.25]], [101, [-0.05, 1.62, 1.1]]], look: [1.3, 1.58, 0.1], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.64, emo: 'compassion', emo2: 'love', mix: [[10, 0], [70, 0.6]], arms: 'down', armTo: 'open', armT: [[10, 0], [45, 1]]}, {who: 'peter', p: [-0.2, 0, 1.5], rot: 2.32, emo: 'neutral'}, {who: 'john', p: [0.5, 0, 2.0], rot: 2.74, emo: 'compassion'}], focus: [1.3, 1.6, 0.1], ap: 0.007, blur: 0.014, bloom: 0.12},
  {id: 's14_took', frames: 80, light: 'DAY', set: 'classroom', props: [BOOK(2.1), BOOK(-2.1), BOOK(0.0)], desc: 'Matthew 25:35 "...I was a stranger and you took Me in...": close on Kagiso, a book now on his desk, he looks up and smiles',
    cam: {pos: [[0, [0.35, 1.2, 0.75]], [80, [0.33, 1.2, 0.62]]], look: [0, 1.08, -1.3], fov: 36},
    cast: [kagiso({emo: 'neutral', emo2: 'joy', mix: [[10, 0], [55, 0.8]], headPitch: [[0, 0.4], [35, 0.05]], rot: [[0, 0], [40, 0.4]]} as any)], focus: [0, 1.1, -1.3], ap: 0.006, blur: 0.012},
  {id: 's15_near', frames: 67, light: 'DAY', set: 'classroom', props: [BOOK(2.1), BOOK(-2.1), BOOK(0.0)], desc: '"Who is the stranger near you?": wide, Sipho and Kagiso turned toward each other, Thandi watching',
    cam: {pos: [[0, [1.0, 1.6, 5.5]], [67, [1.0, 1.58, 5.2]]], look: [[0, [1.0, 0.95, -1.2]], [67, [1.0, 0.95, -1.2]]], fov: 50},
    cast: [kagiso({rot: 0.5, emo: 'joy', headPitch: 0.05}), sipho({rot: -0.6, emo: 'joy', headPitch: 0.05}), thandi({rot: 0.6, emo: 'compassion'})], focus: null},
  {id: 's16_end', frames: 104, light: 'DAY', set: 'classroom', props: [BOOK(2.1), BOOK(-2.1), BOOK(0.0)], desc: 'Closing image (back to the opening desk): the once-bare desk with its book; Kagiso reads (Follow card added in finishing)',
    cam: {pos: [[0, [0.0, 1.5, 1.6]], [104, [0.0, 1.45, 1.2]]], look: [[0, [0, 0.95, -1.1]], [104, [0, 0.95, -1.1]]], fov: 40},
    cast: [kagiso({emo: 'joy', headPitch: 0.45})], focus: null},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q91: Episode = {id: 'q91', shots, mouth: mouth as any, shapes: shapes as any};

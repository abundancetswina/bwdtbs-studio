import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q88_mouth.json';
import shapes from './q88_shapes.json';

// The names we might leave out (Matthew 1:1-17; Joshua 2; Ruth 1). Timings fit q88_segs.json (30 fps). Rig v6 on every shot with people.
// Rahab and Ruth are shown separately (they lived generations apart). Rahab's scarlet cord (Joshua 2:18) hangs from her house; no battle shown.
// Present-day part (from s14) is introduced by the narrator ("Now come to today"); Thandi (learnergirl) is fictional; Jesus has no modern lines.
const BOOK = {k: 'book' as const, p: [1.36, 0.37, -1.55] as V3, s: 1.1, r: 0.1};
const elder = (o: Partial<Act> = {}): Act => ({who: 'elder', p: [0.5, 0, -1.3], rot: 0.9, pose: 'kneel', emo: 'compassion', headPitch: 0.25, arms: 'gesture', ...o});
const CORD = {k: 'cord' as const, p: [-13.5, 2.62, -2.84] as V3};
const rahab = (o: Partial<Act> = {}): Act => ({who: 'rahab', p: [-14.2, 0, -2.1], rot: 0.25, emo: 'neutral', ...o});
const GRAIN = [{k: 'grain' as const, p: [-30, 0, -1.2] as V3}, {k: 'sheaf' as const, p: [-29.2, 0, 0.6] as V3, r: 0.6}];
const ruth = (o: Partial<Act> = {}): Act => ({who: 'ruth', p: [-30, 0, 0.2], rot: 0.3, emo: 'neutral', ...o});
const TREE = {k: 'famtree' as const, p: [0, 0.7, -0.78] as V3, r: 0};
const thandi = (o: Partial<Act> = {}): Act => ({who: 'learnergirl', p: [0, 0, -1.3], rot: 0, pose: 'sit', emo: 'sad', headPitch: 0.35, ...o});

const raw: Shot[] = [
  {id: 's01_skip', frames: 126, light: 'NIGHT', set: 'room', lamp: 1.6, props: [BOOK], desc: 'Hook "Most people skip the first page of the New Testament. Don\'t.": an old reader opens the book by lamplight',
    cam: {pos: [[0, [2.4, 1.5, 3.6]], [126, [2.0, 1.4, 2.8]]], look: [[0, [0.9, 0.95, -1.4]], [126, [0.9, 0.9, -1.4]]], fov: 38},
    cast: [elder({emo: 'neutral', emo2: 'surprised', mix: [[40, 0], [110, 0.5]]})], focus: null},
  {id: 's02_tree', frames: 147, light: 'NIGHT', set: 'room', lamp: 1.6, props: [BOOK], desc: '"Matthew\'s Gospel opens with a family tree. Matthew 1, verse 1": over his shoulder onto the open book, his hand following the lines',
    cam: {pos: [[0, [2.3, 1.35, 1.2]], [147, [2.1, 1.28, 0.75]]], look: [[0, [1.0, 0.7, -1.45]], [147, [1.05, 0.65, -1.5]]], fov: 38},
    cast: [elder({arms: 'point', headPitch: 0.35})], focus: null},
  {id: 's03_reads', frames: 80, light: 'NIGHT', set: 'room', lamp: 1.6, props: [BOOK], desc: 'Matthew 1:1 "The book of the genealogy of Jesus Christ": close on the reader\'s face in the lamplight, wonder growing',
    cam: {pos: [[0, [1.45, 1.05, 1.05]], [80, [1.35, 1.03, 0.7]]], look: [0.5, 0.92, -1.3], fov: 34},
    cast: [elder({emo: 'compassion', emo2: 'joy', mix: [[10, 0], [70, 0.7]], headPitch: 0.2})], focus: null},
  {id: 's04_son', frames: 80, light: 'GOLD', set: 'village', desc: '"the Son of David, the Son of Abraham": Jesus walks toward us down the village street',
    cam: {pos: [[0, [1.0, 1.5, 5.4]], [80, [0.9, 1.55, 4.3]]], look: [[0, [0.6, 1.35, -0.4]], [80, [0.6, 1.5, 0.6]]], fov: 38},
    cast: [{who: 'jesus', p: [[0, [0.5, 0, -0.8]], [80, [0.6, 0, 0.9]]], rot: 0.05, pose: 'walk', emo: 'compassion'}], focus: null, bloom: 0.2},
  {id: 's05_names', frames: 105, light: 'GOLD', set: 'village', desc: '"Then name after name, for generations": young and old walk the village street, the camera rising over them',
    cam: {pos: [[0, [-6.5, 1.8, 5.0]], [105, [-4.5, 3.6, 6.0]]], look: [[0, [-2.5, 1.1, 0.3]], [105, [-2, 0.9, 0.3]]], fov: 40},
    cast: [{who: 'elder', p: [[0, [-6.2, 0, 0.0]], [105, [-3.9, 0, 0.0]]], rot: 1.5, pose: 'walk', emo: 'joy'}, {who: 'villager', p: [[0, [-5.0, 0, 0.8]], [105, [-2.6, 0, 0.8]]], rot: 1.5, pose: 'walk', emo: 'neutral'},
      {who: 'villwoman', p: [[0, [-3.6, 0, 0.1]], [105, [-1.3, 0, 0.1]]], rot: 1.5, pose: 'walk', emo: 'joy'}, {who: 'child', p: [[0, [-3.0, 0, 0.75]], [105, [-0.6, 0, 0.75]]], rot: 1.5, pose: 'walk', emo: 'joy'}], focus: null},
  {id: 's06_stops', frames: 69, light: 'NIGHT', set: 'room', lamp: 1.6, props: [BOOK], desc: '"But verse 5 names two women": high and close, the reader\'s finger stops on the page',
    cam: {pos: [[0, [2.0, 1.2, -0.1]], [69, [1.92, 1.14, -0.35]]], look: [1.15, 0.55, -1.5], fov: 36},
    cast: [elder({arms: 'point', headPitch: 0.4})], focus: null},
  {id: 's07_rahab', frames: 70, light: 'SUNSET', set: 'village', dusk: true, life: false, props: [CORD], desc: 'Matthew 1:5 "Salmon begot Boaz by Rahab": Rahab at her house in Jericho at dusk, a scarlet cord hanging from the roof',
    cam: {pos: [[0, [-14.9, 1.5, 1.9]], [70, [-14.75, 1.6, 1.3]]], look: [[0, [-13.95, 1.7, -2.4]], [70, [-13.95, 1.8, -2.4]]], fov: 40},
    cast: [rahab({emo: 'neutral', headPitch: -0.05})], focus: null},
  {id: 's08_ruth', frames: 71, light: 'GOLD', set: 'wild', props: GRAIN, desc: '"Boaz begot Obed by Ruth": Ruth among the standing grain in warm light',
    cam: {pos: [[0, [-29.2, 1.45, 3.7]], [71, [-29.4, 1.45, 3.0]]], look: [[0, [-30, 1.25, 0.1]], [71, [-30, 1.3, 0.1]]], fov: 38},
    cast: [ruth({emo: 'neutral', emo2: 'joy', mix: [[10, 0], [60, 0.5]], arms: 'clutch'})], focus: null, bloom: 0.2},
  {id: 's09_past', frames: 92, light: 'SUNSET', set: 'village', dusk: true, life: false, props: [CORD], desc: '"Rahab was a woman of Jericho, outside Israel, with a past": close on Rahab, thoughtful',
    cam: {pos: [[0, [-13.8, 1.6, -0.25]], [92, [-13.85, 1.6, -0.6]]], look: [-14.2, 1.56, -2.1], fov: 34},
    cast: [rahab({rot: 0.15, emo: 'sad', emo2: 'neutral', mix: [[20, 0], [80, 0.6]], headPitch: 0.12, gaze: [-0.2, -0.1]})], focus: [-14.2, 1.58, -2.1], ap: 0.006, blur: 0.012},
  {id: 's10_trusted', frames: 96, light: 'SUNSET', set: 'village', dusk: true, life: false, props: [CORD, {k: 'warm', p: [-14.0, 2.4, -0.9]}], desc: '"She trusted Israel\'s God": Rahab lifts her face, hand to her heart',
    cam: {pos: [[0, [-14.7, 1.55, -0.2]], [96, [-14.65, 1.58, -0.6]]], look: [-14.2, 1.62, -2.1], fov: 34},
    cast: [rahab({rot: 0.4, emo: 'neutral', emo2: 'joy', mix: [[10, 0], [70, 1]], headPitch: [[0, 0.05], [50, -0.22]], arms: 'down', armTo: 'heart', armT: [[8, 0], [45, 1]]})], focus: [-14.2, 1.6, -2.1], ap: 0.006, blur: 0.012, bloom: 0.15},
  {id: 's11_glean', frames: 108, light: 'GOLD', set: 'wild', props: GRAIN, desc: '"Ruth was a widow from Moab who chose God\'s people": Ruth kneels in the field gathering grain, then looks up',
    cam: {pos: [[0, [-31.0, 1.25, 2.9]], [108, [-30.8, 1.25, 2.4]]], look: [[0, [-30, 0.85, 0.2]], [108, [-30, 0.95, 0.2]]], fov: 38},
    cast: [ruth({pose: 'kneel', rot: -0.35, emo: 'neutral', emo2: 'joy', mix: [[40, 0], [100, 0.8]], headPitch: [[0, 0.35], [60, -0.05]], arms: 'reach'})], focus: null, bloom: 0.2},
  {id: 's12_family', frames: 120, light: 'NIGHT', set: 'room', lamp: 1.6, props: [BOOK], desc: '"Both became family of Jesus. God didn\'t leave them out.": the reader looks up from the page and smiles',
    cam: {pos: [[0, [-0.4, 1.4, 2.6]], [120, [-0.2, 1.35, 2.0]]], look: [[0, [0.7, 0.95, -1.4]], [120, [0.6, 0.95, -1.4]]], fov: 38},
    cast: [elder({rot: 0.5, emo: 'compassion', emo2: 'joy', mix: [[20, 0], [90, 1]], headPitch: [[0, 0.3], [50, 0]], arms: 'open'})], focus: null},
  {id: 's13_came', frames: 120, light: 'GOLD', set: 'village', desc: '"Jesus, God the Son, came for people just like them": Jesus welcomes a poor man walking up to Him',
    cam: {pos: [[0, [1.6, 1.5, 5.6]], [120, [1.45, 1.45, 4.6]]], look: [[0, [1.2, 1.3, 0.2]], [120, [1.2, 1.3, 0.2]]], fov: 40},
    cast: [{who: 'jesus', p: [0.6, 0, 0.2], rot: 0.8, emo: 'love', arms: [[0, 'open'], [70, 'offer']]},
      {who: 'beggar', p: [[0, [3.0, 0, 0.7]], [70, [1.55, 0, 0.4]]], rot: -1.2, pose: 'walk', pose2: 'stand', poseT: [[60, 0], [76, 1]], emo: 'sad', emo2: 'joy', mix: [[70, 0], [115, 1]]}], focus: null, bloom: 0.2},
  {id: 's14_today', frames: 86, light: 'DAY', set: 'classroom', props: [TREE], desc: '"Now come to today. Thandi is drawing her family tree for class": a modern classroom; Thandi at her desk with her family-tree poster',
    cam: {pos: [[0, [0.5, 1.6, 4.4]], [86, [0.35, 1.5, 3.6]]], look: [[0, [0, 0.95, -0.9]], [86, [0, 0.9, -0.9]]], fov: 40},
    cast: [thandi({emo: 'neutral', emo2: 'sad', mix: [[20, 0], [80, 0.6]]})], focus: null},
  {id: 's15_empty', frames: 90, light: 'DAY', set: 'classroom', props: [TREE], desc: '"One branch stays empty": close, Thandi looks down at the one empty box on her poster',
    cam: {pos: [[0, [0.55, 1.35, 0.45]], [90, [0.48, 1.3, 0.2]]], look: [0, 0.9, -0.95], fov: 36},
    cast: [thandi({emo: 'sad', emo2: 'anxious', mix: [[10, 0], [70, 0.5]], headPitch: 0.4})], focus: null},
  {id: 's16_not', frames: 43, light: 'DAY', set: 'classroom', props: [TREE], desc: 'Thandi: "I\'m not putting him on it."',
    cam: {pos: [[0, [-0.45, 1.25, 0.75]], [43, [-0.42, 1.25, 0.6]]], look: [0, 1.12, -1.3], fov: 34},
    cast: [thandi({talk: true, emo: 'stern', emo2: 'sad', mix: [[0, 0], [40, 0.4]], headPitch: 0.05, gaze: [-0.25, -0.1]})], focus: [0, 1.15, -1.3], ap: 0.006, blur: 0.012},
  {id: 's17_whose', frames: 71, light: 'DAY', set: 'classroom', props: [TREE], desc: '"Whose name would you leave out today?": from above, the poster with its one empty box',
    cam: {pos: [[0, [0.1, 1.6, -0.45]], [71, [0.08, 1.38, -0.55]]], look: [0.04, 0.7, -0.8], fov: 36},
    cast: [thandi({emo: 'sad', headPitch: 0.4})], focus: null},
  {id: 's18_end', frames: 169, light: 'SUNSET', set: 'village', dusk: true, life: false, desc: '"Next, Joseph\'s hard choice. Follow...": Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [169, [0.0, 1.61, 1.7]]], look: [[0, [1.3, 1.5, 0.1]], [169, [1.3, 1.62, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [110, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v6' as const} : s));

export const Q88: Episode = {id: 'q88', shots, mouth: mouth as any, shapes: shapes as any};

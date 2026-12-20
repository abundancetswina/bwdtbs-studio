import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q89_mouth.json';
import shapes from './q89_shapes.json';

// Joseph changes his plan (Matthew 1:18-25). Timings fit q89_segs.json (30 fps). Rig v7 on every shot with people.
// The angel appears to Joseph in a dream (1:20) as a person in white with soft light; God the Father is never shown. The Holy Spirit only as warm light.
// Opening and present-day part (classroom) are modern; the narrator introduces the modern part ("Now, today"). Sipho (learner) and Thandi (learnergirl) are fictional; Jesus has no modern lines.
const sipho = (o: Partial<Act> = {}): Act => ({who: 'learner', p: [2.1, 0, -1.3], rot: 0, pose: 'sit', emo: 'neutral', holds: 'phone', arms: 'clutch', headPitch: 0.35, ...o});
const thandi = (o: Partial<Act> = {}): Act => ({who: 'learnergirl', p: [0, 0, -1.3], rot: 0, pose: 'sit', emo: 'anxious', headPitch: 0.3, ...o});
const joseph = (o: Partial<Act> = {}): Act => ({who: 'joseph', p: [0.5, 0, 0.5], rot: 1.89, emo: 'neutral', ...o});
const mary = (o: Partial<Act> = {}): Act => ({who: 'mary', p: [1.4, 0, 0.2], rot: -1.25, emo: 'neutral', ...o});
const WOOD = {k: 'wood' as const, p: [-0.3, 0, 1.0] as V3, r: 0.4};

const raw: Shot[] = [
  {id: 's01_tap', frames: 138, light: 'DAY', set: 'classroom', desc: 'Hook "One tap, and the whole class sees that screenshot. Hold that thought.": a modern classroom; Sipho at his desk, thumb over his phone',
    cam: {pos: [[0, [2.85, 1.42, 0.6]], [138, [2.72, 1.4, 0.3]]], look: [[0, [2.1, 1.25, -1.2]], [138, [2.1, 1.25, -1.2]]], fov: 38},
    cast: [sipho({emo: 'neutral', emo2: 'anxious', mix: [[40, 0], [120, 0.5]]}), thandi({emo: 'sad', headPitch: 0.4})], focus: [2.1, 1.0, -1.15], ap: 0.006, blur: 0.012},
  {id: 's02_joseph', frames: 82, light: 'GOLD', set: 'village', props: [WOOD], desc: '"Matthew 1. Joseph learns that Mary, his bride-to-be,": Joseph in the village street with his firewood; Mary walks up to him',
    cam: {pos: [[0, [1.6, 1.5, 3.9]], [82, [1.4, 1.5, 3.4]]], look: [[0, [0.8, 1.25, 0.4]], [82, [0.9, 1.3, 0.35]]], fov: 40},
    cast: [joseph({rot: [[0, 0.2], [50, 0.8]], emo: 'joy'}), mary({p: [[0, [2.4, 0, 0.6]], [55, [1.4, 0, 0.2]]], pose: 'walk', pose2: 'stand', poseT: [[45, 0], [60, 1]], rot: -0.6, lin: true} as any)], focus: null},
  {id: 's03_child', frames: 86, light: 'GOLD', set: 'village', props: [WOOD], desc: '"is expecting a child": close on Joseph as he hears it; his face falls',
    cam: {pos: [[0, [1.75, 1.62, 1.6]], [86, [1.6, 1.62, 1.45]]], look: [0.5, 1.55, 0.5], fov: 34},
    cast: [joseph({rot: 0.9, emo: 'surprised', emo2: 'sad', mix: [[10, 0], [70, 0.8]]}), mary({rot: -1.0, emo: 'compassion'})], focus: [0.5, 1.6, 0.5], ap: 0.007, blur: 0.014},
  {id: 's04_spirit', frames: 119, light: 'GOLD', set: 'village', props: [{k: 'warm', p: [1.4, 2.4, 1.0]}], desc: '"Matthew says it\'s from the Holy Spirit. Joseph doesn\'t know yet.": Mary alone in warm light, hand on her heart, at peace',
    cam: {pos: [[0, [0.9, 1.55, 2.2]], [119, [0.95, 1.55, 1.8]]], look: [1.4, 1.48, 0.2], fov: 36},
    cast: [mary({rot: -0.25, emo: 'reverent' as any, emo2: 'love', mix: [[30, 0], [100, 0.6]], arms: 'down', armTo: 'heart', armT: [[10, 0], [50, 1]]})], focus: [1.4, 1.5, 0.2], ap: 0.007, blur: 0.014, bloom: 0.22},
  {id: 's05_public', frames: 122, light: 'GOLD', set: 'village', desc: '"He could shame her in public. Matthew 1, verse 19": Joseph stands at the edge of the busy street, people passing, thinking',
    cam: {pos: [[0, [3.4, 1.7, 4.2]], [122, [3.0, 1.75, 3.6]]], look: [[0, [0.6, 1.3, 0.4]], [122, [0.6, 1.35, 0.4]]], fov: 42},
    cast: [joseph({rot: 0.4, emo: 'anxious', headPitch: 0.15}), {who: 'villager', p: [[0, [-1.5, 0, -0.8]], [122, [2.6, 0, -0.9]]], rot: Math.PI / 2, pose: 'walk', emo: 'neutral', lin: true} as any, {who: 'villwoman', p: [[0, [3.0, 0, -1.6]], [122, [-0.8, 0, -1.7]]], rot: -Math.PI / 2, pose: 'walk', emo: 'neutral', lin: true} as any], focus: null},
  {id: 's06_night', frames: 113, light: 'NIGHT', set: 'room', lamp: 1.6, desc: 'Matthew 1:19 "Then Joseph her husband, being a just man,": that night Joseph kneels alone by the lamp, thinking',
    cam: {pos: [[0, [2.4, 1.45, 3.4]], [113, [2.1, 1.38, 2.7]]], look: [[0, [0.6, 0.95, -1.3]], [113, [0.6, 0.92, -1.3]]], fov: 38},
    cast: [joseph({p: [0.5, 0, -1.3], rot: 0.9, pose: 'kneel', emo: 'sad', headPitch: 0.25})], focus: null},
  {id: 's07_decides', frames: 128, light: 'NIGHT', set: 'room', lamp: 1.6, desc: '"and not wanting to make her a public example, was minded to put her away secretly": close on Joseph; he decides, quietly',
    cam: {pos: [[0, [1.45, 1.08, 1.05]], [128, [1.35, 1.05, 0.7]]], look: [0.5, 0.95, -1.3], fov: 34},
    cast: [joseph({p: [0.5, 0, -1.3], rot: 0.9, pose: 'kneel', emo: 'sad', emo2: 'compassion', mix: [[30, 0], [110, 0.7]], headPitch: [[0, 0.3], [90, 0.1]]})], focus: [0.5, 1.0, -1.3], ap: 0.007, blur: 0.014},
  {id: 's08_dream', frames: 115, light: 'NIGHT', set: 'room', lamp: 0.9, props: [{k: 'warm', p: [-0.9, 2.4, -1.0]}], desc: '"In a dream, an angel speaks. Verse 21": Joseph asleep where he knelt, head bowed; an angel in white stands in soft light',
    cam: {pos: [[0, [2.1, 1.5, 0.8]], [115, [1.9, 1.5, 0.6]]], look: [[0, [-0.05, 1.15, -0.9]], [115, [-0.05, 1.25, -0.9]]], fov: 42},
    cast: [joseph({p: [0.5, 0, -1.3], rot: 0.9, pose: 'kneel', emo: 'reverent' as any, headPitch: 0.5}), {who: 'angel', p: [-0.4, 0, -0.6], rot: 1.6, emo: 'compassion'}], focus: null, bloom: 0.2},
  {id: 's09_name', frames: 107, light: 'NIGHT', set: 'room', lamp: 0.9, props: [{k: 'warm', p: [-0.9, 2.4, -1.0]}], desc: 'Matthew 1:21 "And she will bring forth a Son, and you shall call His name JESUS,": the angel, one open-hand gesture, toward Joseph',
    cam: {pos: [[0, [0.85, 1.72, -0.05]], [107, [0.75, 1.72, -0.15]]], look: [-0.4, 1.72, -0.6], fov: 36},
    cast: [{who: 'angel', p: [-0.4, 0, -0.6], rot: 1.6, emo: 'compassion', emo2: 'love', mix: [[10, 0], [70, 0.6]], arms: 'down', armTo: 'offer', armT: [[10, 0], [45, 1]]}, joseph({p: [0.5, 0, -1.3], rot: 0.9, pose: 'kneel', emo: 'reverent' as any, headPitch: 0.5})], focus: [-0.4, 1.75, -0.6], ap: 0.007, blur: 0.014, bloom: 0.2},
  {id: 's10_wakes', frames: 112, light: 'NIGHT', set: 'room', lamp: 1.6, desc: '"for He will save His people from their sins.": Joseph lifts his head, wonder and peace on his face',
    cam: {pos: [[0, [1.45, 1.1, 0.95]], [112, [1.38, 1.08, 0.7]]], look: [0.5, 1.0, -1.3], fov: 34},
    cast: [joseph({p: [0.5, 0, -1.3], rot: 0.9, pose: 'kneel', emo: 'surprised', emo2: 'joy', mix: [[30, 0], [100, 0.7]], headPitch: [[0, 0.5], [45, -0.05]]})], focus: [0.5, 1.05, -1.3], ap: 0.007, blur: 0.014},
  {id: 's11_together', frames: 108, light: 'SUNSET', set: 'village', dusk: true, life: false, desc: '"So Joseph takes Mary as his wife.": Joseph and Mary walk side by side down the village street at sunset',
    cam: {pos: [[0, [1.0, 1.5, 4.6]], [108, [1.0, 1.5, 3.8]]], look: [[0, [0.9, 1.3, 0.0]], [108, [0.9, 1.3, 1.0]]], fov: 40},
    cast: [{who: 'joseph', p: [[0, [0.6, 0, -1.6]], [108, [0.6, 0, 0.9]]], rot: 0, pose: 'walk', emo: 'joy', lin: true} as any, {who: 'mary', p: [[0, [1.25, 0, -1.6]], [108, [1.25, 0, 0.9]]], rot: 0, pose: 'walk', emo: 'love', lin: true} as any], focus: null},
  {id: 's12_immanuel', frames: 119, light: 'GOLD', set: 'village', desc: '"Verse 23 says His name Immanuel means God with us.": Jesus, grown, walks among the people in the village',
    cam: {pos: [[0, [1.2, 1.5, 4.2]], [119, [1.2, 1.55, 3.4]]], look: [[0, [1.2, 1.35, -0.6]], [119, [1.2, 1.45, 0.4]]], fov: 38},
    cast: [{who: 'jesus', p: [[0, [1.2, 0, -1.4]], [119, [1.2, 0, 0.6]]], rot: 0, pose: 'walk', emo: 'love', lin: true} as any, {who: 'child', p: [0.3, 0, 0.9], rot: 1.0, emo: 'joy'}, {who: 'villwoman', p: [2.2, 0, 0.6], rot: -1.2, emo: 'joy'}], focus: null, bloom: 0.18},
  {id: 's13_today', frames: 81, light: 'DAY', set: 'classroom', desc: '"Now, today. Thandi sent a message to the wrong group.": back in the classroom; Thandi at her desk, embarrassed, hand over her face',
    cam: {pos: [[0, [0.4, 1.4, 1.6]], [81, [0.3, 1.35, 1.3]]], look: [[0, [0, 1.0, -1.2]], [81, [0, 1.0, -1.2]]], fov: 40},
    cast: [thandi({emo: 'anxious', emo2: 'sad', mix: [[10, 0], [70, 0.6]], headPitch: 0.45}), sipho({rot: -0.2})], focus: null},
  {id: 's14_screenshot', frames: 94, light: 'DAY', set: 'classroom', desc: '"Sipho has the screenshot.": close on Sipho looking down at the phone in his hands',
    cam: {pos: [[0, [1.55, 1.3, 0.3]], [94, [1.6, 1.28, 0.1]]], look: [2.1, 1.0, -1.25], fov: 36},
    cast: [sipho({emo: 'neutral', emo2: 'anxious', mix: [[20, 0], [80, 0.5]], headPitch: 0.4})], focus: [2.1, 1.05, -1.25], ap: 0.006, blur: 0.012},
  {id: 's15_talk', frames: 56, light: 'DAY', set: 'classroom', desc: 'Sipho: "Maybe I should talk to her first."',
    cam: {pos: [[0, [1.55, 1.22, 0.4]], [56, [1.58, 1.22, 0.3]]], look: [2.1, 1.12, -1.3], fov: 34},
    cast: [sipho({talk: true, emo: 'compassion', headPitch: 0.05, rot: -0.35, gaze: [-0.3, 0]}), thandi()], focus: [2.1, 1.15, -1.3], ap: 0.006, blur: 0.012},
  {id: 's16_beside', frames: 77, light: 'DAY', set: 'classroom', desc: '"What would you do if she were sitting beside you?": wide, the two learners a desk apart; Sipho lowers the phone and looks across at Thandi',
    cam: {pos: [[0, [1.05, 1.6, 4.3]], [77, [1.05, 1.55, 3.8]]], look: [[0, [1.05, 0.95, -1.2]], [77, [1.05, 0.95, -1.2]]], fov: 52},
    cast: [sipho({rot: [[0, 0], [40, -0.7]], emo: 'compassion', headPitch: 0.1, arms: [[0, 'clutch'], [50, 'down']], holds: undefined} as any), thandi({emo: 'sad'})], focus: null},
  {id: 's17_end', frames: 97, light: 'DAY', set: 'classroom', desc: 'Closing image (back to the opening object): Sipho turns toward Thandi, the phone put away (Follow card added in finishing)',
    cam: {pos: [[0, [1.05, 1.45, 2.7]], [97, [1.05, 1.4, 2.3]]], look: [[0, [1.05, 1.0, -1.3]], [97, [1.05, 1.0, -1.3]]], fov: 50},
    cast: [sipho({rot: -0.7, emo: 'compassion', emo2: 'joy', mix: [[20, 0], [90, 0.4]], headPitch: 0.05, arms: 'down', holds: undefined} as any), thandi({rot: 0.4, emo: 'sad', emo2: 'neutral', mix: [[40, 0], [90, 0.5]], headPitch: 0.15})], focus: null},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v7' as const} : s));

export const Q89: Episode = {id: 'q89', shots, mouth: mouth as any, shapes: shapes as any};

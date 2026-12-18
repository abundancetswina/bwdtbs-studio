import {Episode, Shot, Act, V3} from '../Engine';
import mouth from './q95_mouth.json';
import shapes from './q95_shapes.json';

// The star they were promised (Numbers 24:15-19; Revelation 22:16), gospel lane opener. Timings fit q95_segs.json (30 fps). Rig v6 on every shot with people.
// Balak (king of Moab) = 'ruler'; Balaam = 'balaam'. God the Father only as soft light (`beam`). The star is a sign in the sky, never a figure.
// Present-day part (from s14) is introduced by the narrator ("Now come to today"); Ayesha is fictional; Jesus has no modern lines.
const beam = (x: number, z: number) => ({k: 'beam' as const, p: [x, 0, z] as V3});
const TENTS = Array.from({length: 26}).map((_, i) => ({k: 'tent' as const, p: [13 + (i % 7) * 2.4 + ((i * 37) % 10) / 10, 0, -7 - Math.floor(i / 7) * 3.4 - ((i * 53) % 10) / 8] as V3, r: (i * 0.7) % 1.5, s: 1 + ((i * 29) % 10) / 25}));
const STAR = (x: number, y: number, z: number, s = 2.4) => ({k: 'star' as const, p: [x, y, z] as V3, s});
const COINS = {k: 'coins' as const, p: [20.55, 0.01, 0.75] as V3, s: 1.3};
const balaam = (o: Partial<Act> = {}): Act => ({who: 'balaam', p: [20, 0, 0], rot: 0, emo: 'neutral', ...o});
const balak = (o: Partial<Act> = {}): Act => ({who: 'ruler', p: [21.1, 0, 0.3], rot: -0.9, emo: 'confident', ...o});

const raw: Shot[] = [
  {id: 's01_paid', frames: 75, light: 'SUNSET', set: 'wild', props: [COINS, ...TENTS], desc: 'Hook "A king offered to pay him to curse Israel": King Balak holds out his hands over a spill of coins to Balaam',
    cam: {pos: [[0, [20.55, 1.55, 5.2]], [75, [20.5, 1.5, 4.6]]], look: [[0, [20.5, 1.3, 0.2]], [75, [20.5, 1.35, 0.2]]], fov: 38},
    cast: [balaam({p: [20.1, 0, 0.1], rot: 0.9, emo: 'neutral', emo2: 'anxious', mix: [[20, 0], [60, 0.6]]}), balak({p: [20.95, 0, 0.3], arms: 'offer', lean: 0.06})], focus: null},
  {id: 's02_blessed', frames: 72, light: 'SUNSET', set: 'wild', props: [...TENTS, beam(19.9, -0.2)], desc: '"He blessed them instead": Balaam turns to the camp below and lifts his hands in blessing; light falls on him',
    cam: {pos: [[0, [21.9, 1.6, 2.6]], [72, [21.7, 1.6, 2.2]]], look: [[0, [19.9, 2.05, -0.4]], [72, [19.9, 2.1, -0.4]]], fov: 38},
    cast: [balaam({p: [19.9, 0, -0.2], rot: [[0, 0.8], [30, 2.6]], emo: 'surprised', arms: 'down', armTo: 'bless', armT: [[20, 0], [50, 1]]})], focus: null, bloom: 0.24},
  {id: 's03_camp', frames: 78, light: 'GOLD', set: 'wild', props: TENTS, desc: '"In Numbers, the Bible\'s fourth book": high over the plains, the tents of Israel\'s camp spread out below',
    cam: {pos: [[0, [19.0, 7.5, 6.0]], [78, [19.8, 7.0, 4.6]]], look: [[0, [20.0, 0, -12]], [78, [20.5, 0, -13]]], fov: 42}, cast: [], focus: null},
  {id: 's04_looks', frames: 77, light: 'GOLD', set: 'wild', props: TENTS, desc: '"the prophet Balaam looks down at Israel\'s tents": over Balaam\'s shoulder toward the camp',
    cam: {pos: [[0, [18.9, 1.75, 2.6]], [77, [19.1, 1.8, 2.2]]], look: [[0, [20.3, 1.2, -6]], [77, [20.6, 1.0, -7]]], fov: 40},
    cast: [balaam({p: [19.7, 0, 0.3], rot: 2.95, emo: 'neutral'})], focus: null},
  {id: 's05_curse', frames: 78, light: 'SUNSET', set: 'wild', props: TENTS, desc: '"Moab\'s king wants a curse": Balak, close, points at the camp, stern',
    cam: {pos: [[0, [21.9, 1.6, 2.6]], [78, [21.8, 1.62, 2.1]]], look: [21.1, 1.6, 0.3], fov: 34},
    cast: [balak({rot: 0.5, emo: 'stern', arms: 'point', gaze: [-0.3, 0]})], focus: null},
  {id: 's06_words', frames: 105, light: 'SUNSET', set: 'wild', props: [...TENTS, beam(19.9, 0)], desc: '"God gives other words. Numbers 24, verse 17": soft light falls on Balaam, Balak behind him; Balaam looks up',
    cam: {pos: [[0, [19.3, 1.5, 4.6]], [105, [19.45, 1.55, 3.9]]], look: [[0, [20.2, 1.4, 0]], [105, [20.0, 1.5, 0]]], fov: 38},
    cast: [balaam({p: [19.9, 0, 0], rot: 0.2, emo: 'surprised', emo2: 'joy', mix: [[40, 0], [90, 0.5]], headPitch: [[20, 0], [70, -0.25]]}), balak({p: [20.85, 0, -1.0], rot: -0.6, emo: 'stern', emo2: 'surprised', mix: [[40, 0], [80, 1]]})], focus: null, bloom: 0.24},
  {id: 's07_isee', frames: 125, light: 'SUNSET', set: 'wild', props: [...TENTS, {k: 'warm', p: [20.3, 2.4, 1.4]}], desc: 'Numbers 24:17 "I see Him, but not now": Balaam speaks, eyes far away, one hand raised',
    cam: {pos: [[0, [20.55, 1.62, 2.6]], [125, [20.45, 1.63, 2.1]]], look: [19.9, 1.62, 0], fov: 34},
    cast: [balaam({p: [19.9, 0, 0], rot: 0.35, talk: true, emo: 'surprised', emo2: 'joy', mix: [[30, 0], [110, 0.5]], gaze: [0.2, 0.25], arms: 'down', armTo: 'reach', armT: [[30, 0], [80, 0.8]]})], focus: [19.9, 1.65, 0], ap: 0.007, blur: 0.012, bloom: 0.22},
  {id: 's08_star', frames: 128, light: 'NIGHT', set: 'wild', props: [...TENTS, STAR(20.5, 13, -34)], desc: '"A Star shall come out of Jacob; A Scepter shall rise out of Israel": night over the camp; one bright star above it, Balaam watching small in the foreground',
    cam: {pos: [[0, [18.8, 1.2, 4.6]], [128, [19.0, 1.0, 3.6]]], look: [[0, [20.0, 3.0, -12]], [128, [20.3, 5.5, -20]]], fov: 44},
    cast: [balaam({p: [19.5, 0, 1.0], rot: 3.0, talk: true, emo: 'joy', headPitch: -0.3})], focus: null, bloom: 0.3},
  {id: 's09_readers', frames: 143, light: 'NIGHT', set: 'room', lamp: 1.6, props: [{k: 'book', p: [1.36, 0.37, -1.55], s: 1.1, r: 0.1}], desc: '"Some ancient Jewish readers, and Christians since, heard a coming King here": an old reader studies the scroll by lamplight',
    cam: {pos: [[0, [2.0, 1.4, 3.2]], [143, [1.75, 1.3, 2.4]]], look: [[0, [0.9, 0.95, -1.4]], [143, [0.86, 0.95, -1.4]]], fov: 38},
    cast: [{who: 'elder', p: [0.5, 0, -1.3], rot: 0.9, pose: 'kneel', emo: 'compassion', emo2: 'joy', mix: [[60, 0], [130, 0.6]], headPitch: 0.25, arms: 'gesture'}], focus: null},
  {id: 's10_town', frames: 139, light: 'NIGHT', set: 'village', dusk: true, life: false, props: [STAR(2, 16, -40, 3)], desc: '"At the end of the Bible, Jesus says, in Revelation 22, verse 16": a small town asleep under one bright star',
    cam: {pos: [[0, [1.0, 1.4, 5.0]], [139, [1.0, 1.2, 4.2]]], look: [[0, [1.0, 3.0, -6]], [139, [1.2, 5.5, -10]]], fov: 44}, cast: [], focus: null, bloom: 0.3},
  {id: 's11_morning', frames: 139, light: 'GOLD', set: 'wild', props: [], desc: 'Revelation 22:16 "I am the Root and the Offspring of David, the Bright and Morning Star": close on Jesus, hand to His heart',
    cam: {pos: [[0, [19.6, 1.6, 2.9]], [139, [19.65, 1.6, 2.3]]], look: [20, 1.56, 0.4], fov: 34},
    cast: [{who: 'jesus', p: [20, 0, 0.4], rot: -0.15, emo: 'compassion', emo2: 'love', mix: [[5, 0], [60, 1]], arms: 'down', armTo: 'heart', armT: [[6, 0], [45, 1]]}], focus: [20, 1.6, 0.4], ap: 0.007, blur: 0.014, bloom: 0.2},
  {id: 's12_came', frames: 120, light: 'NIGHT', set: 'wild', props: [STAR(20.4, 12, -30, 2)], desc: '"God kept His word. Jesus, God the Son, came.": Jesus walks toward us in the evening light, the star above',
    cam: {pos: [[0, [20.5, 1.4, 5.2]], [120, [20.4, 1.5, 3.9]]], look: [[0, [20.0, 1.6, -0.8]], [120, [20.0, 1.55, 0.4]]], fov: 40},
    cast: [{who: 'jesus', p: [[0, [19.8, 0, -1.6]], [120, [20.0, 0, 0.4]]], rot: 0.15, pose: 'walk', emo: 'love'}], focus: null, bloom: 0.26},
  {id: 's13_today', frames: 87, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: '"Now come to today": a modern bedroom at night; Ayesha sits on the bed with her phone',
    cam: {pos: [[0, [0.3, 1.55, 5.4]], [87, [0.25, 1.45, 4.7]]], look: [[0, [0, 0.95, -0.6]], [87, [0.05, 0.95, -0.4]]], fov: 40},
    cast: [{who: 'ayesha', p: [0.1, 0, 0.1], rot: 0.2, emo: 'sad', holds: 'phone', arms: 'clutch', headPitch: 0.25}], focus: null},
  {id: 's14_months', frames: 84, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: '"Ayesha has prayed about one thing for months. Nothing has changed.": close, she checks the phone again, sighs',
    cam: {pos: [[0, [0.75, 1.5, 2.3]], [84, [0.7, 1.5, 2.0]]], look: [0.1, 1.38, 0.1], fov: 34},
    cast: [{who: 'ayesha', p: [0.1, 0, 0.1], rot: 0.35, emo: 'sad', emo2: 'anxious', mix: [[0, 0], [60, 0.5]], holds: 'phone', arms: 'clutch', headPitch: [[0, 0.3], [50, 0.1]]}], focus: [0.1, 1.45, 0.1], ap: 0.006, blur: 0.012},
  {id: 's15_forgot', frames: 60, light: 'NIGHT', set: 'bedroom', lamp: 1.3, desc: 'Ayesha: "Maybe God forgot me." She lowers the phone',
    cam: {pos: [[0, [-0.35, 1.5, 2.25]], [60, [-0.3, 1.5, 2.0]]], look: [0.1, 1.38, 0.1], fov: 34},
    cast: [{who: 'ayesha', p: [0.1, 0, 0.1], rot: -0.25, talk: true, emo: 'sad', holds: 'phone', arms: 'clutch', headPitch: 0.05, gaze: [-0.2, -0.1]}], focus: [0.1, 1.45, 0.1], ap: 0.006, blur: 0.012},
  {id: 's16_window', frames: 84, light: 'NIGHT', set: 'street', props: [], desc: '"That promise took centuries. God still kept it.": Ayesha steps out into the night street and looks up',
    cam: {pos: [[0, [0.4, 1.4, 5.6]], [84, [0.3, 1.3, 4.6]]], look: [[0, [-0.4, 1.5, 0]], [30, [-0.4, 1.6, 0]], [84, [-0.2, 5, -3]]], fov: 42},
    cast: [{who: 'ayesha', p: [[0, [-0.6, 0, -0.4]], [40, [-0.4, 0, 0.6]]], rot: [[0, 0.3], [50, 3.0]], pose: 'walk', pose2: 'stand', poseT: [[34, 0], [48, 1]], emo: 'sad', emo2: 'neutral', mix: [[40, 0], [80, 1]], headPitch: [[45, 0], [80, -0.35]]}], focus: null, bloom: 0.25},
  {id: 's17_wait', frames: 75, light: 'NIGHT', set: 'street', props: [], desc: '"How would you wait today?": close on Ayesha under the night sky, face lifted',
    cam: {pos: [[0, [-0.1, 1.35, 2.4]], [75, [-0.15, 1.35, 2.0]]], look: [[0, [-0.4, 1.9, 0.6]], [75, [-0.4, 1.6, 0.6]]], fov: 38},
    cast: [{who: 'ayesha', p: [-0.4, 0, 0.6], rot: 0.15, emo: 'neutral', emo2: 'compassion', mix: [[10, 0], [60, 1]], headPitch: -0.3, holds: 'phone', arms: 'down'}], focus: null, bloom: 0.24},
  {id: 's18_end', frames: 137, light: 'SUNSET', set: 'village', dusk: true, life: false, desc: '"Next, Matthew chapter 1. Follow...": Jesus at sunset, open arms, slow push in (Follow card added in finishing)',
    cam: {pos: [[0, [-0.4, 1.55, 2.2]], [137, [0.0, 1.61, 1.7]]], look: [[0, [1.3, 1.5, 0.1]], [140, [1.3, 1.62, 0.1]]], fov: 36},
    cast: [{who: 'jesus', p: [1.3, 0, 0.1], rot: -0.74, emo: 'love', gaze: [0, 0], headPitch: 0, arms: [[0, 'open'], [90, 'offer']]}], focus: [1.3, 1.62, 0.1], ap: 0.008, bloom: 0.32},
];
const shots: Shot[] = raw.map((s) => (s.cast.length ? {...s, rig: 'v6' as const} : s));

export const Q95: Episode = {id: 'q95', shots, mouth: mouth as any, shapes: shapes as any};
